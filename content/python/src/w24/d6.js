// Python week 24, day 6 — review, the project of six months (the desk of a shop: an API, a worker, n8n, HTTPS, a backup, and a release that goes back by itself), test bank.
// Checked 2026-12-30 with Docker 29.10.1, Compose 5.8.1, python:3.14-slim, n8n 2.42.5 and Caddy 2.10: 25 tests on Windows and Linux, twenty-two changes on purpose each caught; deployed, broken, gone back, backed up and restored on our own computer. Not on a rented server. 2027-01-01: the worker notes a signal in a list (no Event: a signal handler must not touch a lock), and its stop was measured again.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الأشهر الستة: مكتب المتجر', 'The project of six months: the desk of a shop'),
  goal: B('تجمع ما تعلمته في برنامج واحد يعمل وحده: يستقبل الطلبات، ويرسل تقرير كل صباح عبر n8n، ويُنشر بأمر، ويعود إن فشل. ثم تختبر نفسك.', 'You put what you have learned into one program that works by itself: it takes orders, sends a report each morning through n8n, is deployed with one command, and goes back if it fails. Then test yourself.'),
  review: [
    B('الصورة فيها كل ما يحتاجه البرنامج، ولا سر فيها. والإعدادات تأتي عند التشغيل، وما نقص منها يوقف البداية.', 'An image has all that the program needs, and no secret. The settings come at the start, and a missing one stops it.'),
    B('ما يندر تغييره أولاً في Dockerfile، و`CMD` بأقواس، ومستخدم ليس `root`.', 'In a Dockerfile, what rarely changes comes first; `CMD` is in brackets, and the user is not `root`.'),
    B('في compose الاسم هو العنوان، والبيانات في volume، والمنافذ لـ Caddy وحده.', 'In compose the name is the address, the data is on a volume, and only Caddy has ports.'),
    B('الفحص الذي لم تره يفشل لا تعرف هل يعمل. والنسخة التي لم تستعدها لا تعرف هل تنفع.', 'If you never saw a check fail, you do not know whether it works. If you never restored a backup, you do not know whether it helps.'),
    B('رقم واحد من Git إلى الصورة إلى `/health`، ولا يُستعمل مرتين. والرجوع أمر واحد.', 'One number goes from Git to the image to `/health`, and is never used twice. Going back is one command.'),
    B('العمل ينتهي حين يعمل بدونك: حسابات باسم صاحبها، وملفات، واختبار قبول.', 'Work is finished when it goes on without you: accounts in the name of the owner, files, and a test for the acceptance.')
  ],
  project: B('**المشروع: `shop/`**. متجر صغير يبيع من موقعه ومن الواتساب. وكل صباح ينسخ شخص طلبات أمس إلى Excel ويرسل المجموع. تبني له مكتباً يعمل وحده.\n\n**ماذا يفعل؟**\n\n1. **الواجهة**: `POST /orders` بمفتاح في `X-API-Key`، والمبلغ بالهللات. الطلب نفسه مرتين يُحفظ مرة: `201` ثم `200`. و`GET /reports/{day}`.\n2. **العامل**: كل دقيقة نبضة. وبعد السابعة صباحاً بتوقيت الرياض يصنع تقرير أمس مرة واحدة، ويرسله إلى Webhook في n8n، ويعيد المحاولة حتى يصل.\n3. **`/health`** مفتوحة: `200` إن كانت القاعدة تجيب وعامل **هذه النسخة** ينبض، وإلا `503`.\n4. **الإعدادات** من البيئة. وما نقص يوقف البداية، وكل المشكلات معاً.\n5. **نسخة احتياطية** تُفحص بعد أخذها، وأمر يستعيدها.\n6. أربع خدمات في `compose.yaml`: الواجهة، والعامل، وn8n، وCaddy. و`deploy.sh` ينشر نسخة ويعود وحده.\n7. workflow يفحص عند كل رفع، ويبني صورة عند كل رقم.\n\n**ومعك `demo.py`**: يومان من حياة المتجر في ثانية واحدة، بساعة منه هو، بلا خادم ولا Docker. اقرأه أولاً: هو يخبرك بأسماء الدوال وما يتوقعه. وحين يساوي ناتجك الناتج المتوقع، يكون قلب المشروع سليماً.\n\n**اعمل بهذا الترتيب:**\n\n1. ارسم على ورقة أربعة مربعات وأسهماً: من ينادي من؟ وأين تُحفظ البيانات؟\n2. `settings.py` و`store.py` مع اختباراتهما.\n3. `api.py` ثم `worker.py`. الساعة وسيط (`now`)، فلا ينتظر أي اختبار صباحاً حقيقياً.\n4. شغّل `demo.py` حتى يطابق.\n5. `backup.py` و`restore.py`.\n6. الآن Docker: الصورة، ثم `compose.yaml`، ثم HTTPS المحلي.\n7. `deploy.sh`، **واكسر نسخة عمداً**.\n8. GitHub، وREADME، واستعادة والساعة في يدك.\n\n**وليس عندك خادم؟** كل هذا يعمل على جهازك. والخادم خطوة تضيفها حين يأتي أول من يحتاج إليه.',
    '**The project: `shop/`**. A small shop sells on its site and through WhatsApp. Each morning somebody copies the orders of yesterday into Excel, and sends the sum. You build a desk for it that works by itself.\n\n**What does it do?**\n\n1. **The API**: `POST /orders` with a key in `X-API-Key`, and the amount in halalas. The same order twice is stored once: `201`, and then `200`. And `GET /reports/{day}`.\n2. **The worker**: a heartbeat each minute. After seven in the morning, by the time of Riyadh, it makes the report of yesterday once, sends it to a Webhook in n8n, and tries again until it arrives.\n3. **`/health`** is open: `200` if the database answers and the worker of **this version** has a heartbeat, and otherwise `503`.\n4. **The settings** come from the environment. A missing one stops the start, with all of the problems at once.\n5. **A backup** that is checked after it was made, and a command that restores it.\n6. Four services in `compose.yaml`: the API, the worker, n8n and Caddy. `deploy.sh` deploys a version, and goes back by itself.\n7. A workflow that checks at each push, and builds an image for each version number.\n\n**You get `demo.py`**: two days in the life of the shop within a second, with a clock of its own, without a server and without Docker. Read it first: it tells you the names of the functions, and what it expects. When your output is the expected one, the heart of the project is sound.\n\n**Work in this order:**\n\n1. Draw four boxes and some arrows on paper: who calls whom? Where is the data stored?\n2. `settings.py` and `store.py`, with their tests.\n3. `api.py`, and then `worker.py`. The clock is an argument (`now`), so no test waits for a real morning.\n4. Run `demo.py` until it fits.\n5. `backup.py` and `restore.py`.\n6. Now Docker: the image, then `compose.yaml`, then HTTPS on your own computer.\n7. `deploy.sh`, **and break a version on purpose**.\n8. GitHub, a README, and a restore with a watch in your hand.\n\n**You have no server?** All of this works on your own computer. The server is a step that you add when the first person needs it.'),
  data: `# ----- demo.py -----
"""python demo.py: two days of the shop in a second, with a clock of our own; no server and no Docker."""

import logging
import tempfile
from datetime import datetime
from pathlib import Path

from fastapi.testclient import TestClient

from app.api import make_app
from app.backup import backup
from app.settings import load
from app.worker import tick

logging.disable()  # the refusal of n8n below is on purpose
folder = Path(tempfile.mkdtemp())
settings = load({"SHOP_KEY": "demo-" * 8, "SHOP_DB": str(folder / "shop.db"), "SHOP_VERSION": "1.0.0", "SHOP_WEBHOOK": "x"})
now = datetime(2027, 1, 4, 9, 0, tzinfo=settings.zone)
sent: list[str] = []


def n8n(_: object, report: dict[str, object]) -> None:
    if now.hour == 7:
        raise ConnectionError("n8n is down")
    sent.append(f"{report['day']}: {report['orders']} orders, {report['total_sar']:.2f} SAR, best {report['best_city']}")


with TestClient(make_app(settings, lambda: now), headers={"X-API-Key": settings.key}) as api:
    print("before the worker runs:", api.get("/health").status_code)
    tick(settings, now, n8n)
    print("after its first round: ", api.get("/health").json())
    for reference, city, total in (("A-1042", "Jeddah", 23000), ("A-1043", "Riyadh", 11550), ("A-1042", "Jeddah", 23000)):
        answer = api.post("/orders", json={"reference": reference, "city": city, "total": total})
        print(reference, answer.status_code, answer.json()["state"])
    print("without the key:", api.post("/orders", json={}, headers={"X-API-Key": "guess"}).status_code)
    for hour in (6, 7, 8, 9):  # the next morning
        now = datetime(2027, 1, 5, hour, 0, tzinfo=settings.zone)
        tick(settings, now, n8n)
        print(f"{hour:02}:00", "report:", api.get("/reports/2027-01-04").status_code, "| n8n has:", sent)
    now = datetime(2027, 1, 5, 9, 4, tzinfo=settings.zone)
    print("four minutes without a beat:", api.get("/health").status_code, api.get("/health").json()["worker"])
print("backup:", backup(settings.db, folder / "copies", now)[1], "orders")

# commands
python demo.py
# expected answers
before the worker runs: 503
after its first round:  {'status': 'ok', 'worker': 'ok', 'version': '1.0.0'}
A-1042 201 saved
A-1043 201 saved
A-1042 200 known already
without the key: 401
06:00 report: 404 | n8n has: ['2027-01-03: 0 orders, 0.00 SAR, best None']
07:00 report: 200 | n8n has: ['2027-01-03: 0 orders, 0.00 SAR, best None']
08:00 report: 200 | n8n has: ['2027-01-03: 0 orders, 0.00 SAR, best None', '2027-01-04: 2 orders, 345.50 SAR, best Jeddah']
09:00 report: 200 | n8n has: ['2027-01-03: 0 orders, 0.00 SAR, best None', '2027-01-04: 2 orders, 345.50 SAR, best Jeddah']
four minutes without a beat: 503 silent
backup: 2 orders`,
  doneIf: [
    B('ناتج `demo.py` يساوي المتوقع، و`python check.py` كله أخضر.', 'The output of `demo.py` is the one expected, and all of `python check.py` is green.'),
    B('`./deploy.sh 1.0.0` على مجلد جديد نسخته من GitHub، و`/health` تجيب بـ 200 عبر HTTPS.', '`./deploy.sh 1.0.0` works in a new folder that you cloned from GitHub, and `/health` answers 200 over HTTPS.'),
    B('نشرت نسخة مكسورة عمداً، فعاد إلى ما قبلها وحده، ورقم الخروج 1.', 'You deployed a version that was broken on purpose, and it went back to the one before by itself, with the exit code 1.'),
    B('أوقفت n8n في وقت التقرير، ثم شغّلته، فوصل التقرير مرة واحدة.', 'You stopped n8n at the time of the report, started it again, and the report arrived once.'),
    B('مسحت الطلبات واستعدتها من نسخة، والمدة مكتوبة في README.', 'You removed the orders and restored them from a backup, and the README says how long it took.'),
    B('شخص آخر شغّل `demo.py` بالـ README وحده، دون أن يسألك.', 'Somebody else ran `demo.py` with the README alone, and asked you nothing.')
  ],
  solution: B('الحل أدناه جُرّب كما هو: 25 اختباراً على ويندوز وعلى لينكس، و22 خطأ أدخلناها عمداً، واحداً في كل مرة، وكشفها اختبار كلها. ثم عمل كاملاً في Docker على جهازنا، مع n8n وCaddy. ولم نجربه على خادم مستأجر.\n\n**ماذا علّمنا التشغيل الحقيقي؟** أربعة أشياء لم نجدها بالقراءة:\n\n1. **الفحص كان يكذب.** أول نسخة مكسورة نُشرت بنجاح، لأن نبضة النسخة القديمة كانت حديثة. صارت النبضة مع رقم النسخة، ومعها اختبار: `test_the_beat_of_the_old_version_does_not_count`.\n2. **على ويندوز ينقص `tzdata`** في بيئة جديدة، فتفشل `Asia/Riyadh`. لذلك السطر الأخير في `requirements-dev.txt`.\n3. **Git Bash يغير المسارات**: `/data/backups` صارت `C:/Program Files/Git/…`. لذلك يعرف `app.backup` مكانه وحده. وإن كتبت مساراً، فاكتب قبله `MSYS_NO_PATHCONV=1`.\n4. **أول تقرير فارغ.** في أول تشغيل بعد السابعة يصنع العامل تقرير أمس، ولا طلبات فيه. تركناه: يوم بلا طلبات خبر أيضاً، وصمت العامل عطل.\n\n**اقرأ الحل بهذا الترتيب:** `app/worker.py` أولاً، فدالة `tick` هي فكرة المشروع كله: تعمل في أي وقت، وأي عدد من المرات، والعمل يُنجز مرة. ثم `app/store.py`، ثم الاختبارات، فهي تروي المشروع كقصة. ثم `compose.yaml` و`deploy.sh`.\n\n**وماذا بعد؟** أضف شيئاً واحداً يحتاجه متجر تعرفه: تنبيه حين ينقص المخزون، أو تقرير أسبوعي. وفي الأشهر القادمة تعود إلى هذا المشروع: PostgreSQL، ومراقبة أعمق، واختبارات في متصفح.',
    'The solution below was tried as it is: 25 tests on Windows and on Linux, and 22 mistakes that we put in on purpose, one at a time; a test caught each of them. Then all of it ran in Docker on our own computer, with n8n and Caddy. We did not try it on a rented server.\n\n**What did the real run teach us?** Four things that we had not found by reading:\n\n1. **The check did not tell the truth.** The first broken version was deployed with success, because the heartbeat of the old version was still fresh. Now the heartbeat has the version number, and there is a test for it: `test_the_beat_of_the_old_version_does_not_count`.\n2. **On Windows `tzdata` is missing** in a new environment, and `Asia/Riyadh` fails. That is why there is a last line in `requirements-dev.txt`.\n3. **Git Bash changes paths**: `/data/backups` became `C:/Program Files/Git/…`. That is why `app.backup` knows its place by itself. If you type a path, put `MSYS_NO_PATHCONV=1` before it.\n4. **The first report is empty.** At a first start after seven, the worker makes the report of yesterday, and there are no orders in it. We left it so: a day without orders is news too, and a silent worker is a failure.\n\n**Read the solution in this order:** `app/worker.py` first, because the function `tick` is the idea of the whole project: it runs at any time and any number of times, and the work is done once. Then `app/store.py`, and then the tests, which tell the project as a story. Then `compose.yaml` and `deploy.sh`.\n\n**And what comes next?** Add one thing that a shop you know needs: a warning when the stock is low, or a weekly report. In the coming months you come back to this project: PostgreSQL, a deeper look at what runs, and tests in a browser.'),
  solutionCode: `# ----- README.md -----
# Shop desk

Takes the orders of a small shop, and each morning at seven sends the report of yesterday to the people through n8n.

## See it in a second

    pip install -r requirements-dev.txt
    python demo.py

Two days of the shop with a clock of its own: no server, no Docker, no key.

## Run it

    cp .env.example .env          # and fill it in; the file says how to make a secret
    ./deploy.sh 1.0.0             # on Windows: in Git Bash
    curl -k https://localhost/health

In n8n (https://n8n.localhost): a Webhook node with POST, the path \`shop-report\`, and Header Auth with the name
\`X-Shop-Key\` and the value of \`SHOP_WEBHOOK_KEY\`. After it comes the channel of your people. Publish the workflow.

## Look after it

- \`python check.py\`: format, lint, types and tests. GitHub runs it at each push.
- \`./deploy.sh 1.1.0\`: a backup, the new version, and back to the old one if it is not healthy within 90 seconds.
- A backup now: \`docker compose exec -T api python -m app.backup\`
- Restore: \`docker compose stop api worker\`, then
  \`docker compose run --rm --no-deps api python -m app.restore /data/backups/NAME.db\`, then \`docker compose up -d --wait\`.

## What it does not do

One shop and one server. No payments and no customers' names or phones. n8n has to be backed up on its own.

# ----- app/__init__.py -----
"""The morning desk of a shop: takes orders, and reports each morning about the day before."""

# ----- app/settings.py -----
"""All settings come from the environment. Something missing stops the program at the start, and says what."""

import os
from collections.abc import Mapping
from dataclasses import dataclass, field
from pathlib import Path
from zoneinfo import ZoneInfo


@dataclass(frozen=True)
class Settings:
    key: str = field(repr=False)  # so that it never shows in a log
    db: Path
    version: str
    report_at: str
    zone: ZoneInfo
    webhook: str
    webhook_key: str = field(repr=False)


def load(env: Mapping[str, str] = os.environ) -> Settings:
    problems = []
    key = env.get("SHOP_KEY", "")
    if len(key) < 32:
        problems.append("SHOP_KEY is missing or shorter than 32 characters")
    db = Path(env.get("SHOP_DB", "data/shop.db"))
    if not db.parent.is_dir():
        problems.append(f"SHOP_DB: there is no folder {db.parent}")
    report_at = env.get("SHOP_REPORT_AT", "07:00")
    hours, _, minutes = report_at.partition(":")
    if not (len(report_at) == 5 and hours.isdigit() and minutes.isdigit() and int(hours) < 24 and int(minutes) < 60):
        problems.append(f"SHOP_REPORT_AT: {report_at!r} is not a time such as 07:00")
    if problems:
        raise SystemExit("The settings are not complete:\\n- " + "\\n- ".join(problems))
    return Settings(
        key=key,
        db=db,
        version=env.get("SHOP_VERSION", "dev"),
        report_at=report_at,
        zone=ZoneInfo(env.get("SHOP_ZONE", "Asia/Riyadh")),
        webhook=env.get("SHOP_WEBHOOK", ""),
        webhook_key=env.get("SHOP_WEBHOOK_KEY", ""),
    )

# ----- app/store.py -----
"""The database: one SQLite file that the API and the worker share."""

import json
import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path
from typing import TypedDict

TABLES = """
CREATE TABLE IF NOT EXISTS orders (
    reference TEXT PRIMARY KEY, day TEXT NOT NULL, city TEXT NOT NULL,
    total INTEGER NOT NULL CHECK (total > 0));
CREATE INDEX IF NOT EXISTS orders_day ON orders (day);
CREATE TABLE IF NOT EXISTS reports (day TEXT PRIMARY KEY, body TEXT NOT NULL, told INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS beats (version TEXT PRIMARY KEY, at REAL NOT NULL);
"""


class Report(TypedDict):
    day: str
    orders: int
    total_sar: float
    best_city: str | None


@contextmanager
def connect(path: Path) -> Iterator[sqlite3.Connection]:
    db = sqlite3.connect(path, timeout=10)  # two programs write: wait for your turn
    try:
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA journal_mode = WAL")  # reading goes on while the other one writes
        db.executescript(TABLES)
        with db:
            yield db
    finally:
        db.close()


def add_order(db: sqlite3.Connection, reference: str, day: str, city: str, total: int) -> bool:
    """Save an order once; False if we have it already."""
    done = db.execute("INSERT INTO orders VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING", (reference, day, city, total))
    return done.rowcount == 1


def make_report(db: sqlite3.Connection, day: str) -> Report:
    count, total = db.execute("SELECT COUNT(*), COALESCE(SUM(total), 0) FROM orders WHERE day = ?", (day,)).fetchone()
    best = db.execute(
        "SELECT city FROM orders WHERE day = ? GROUP BY city ORDER BY SUM(total) DESC, city LIMIT 1", (day,)
    ).fetchone()
    return {"day": day, "orders": count, "total_sar": total / 100, "best_city": best["city"] if best else None}


def save_report(db: sqlite3.Connection, report: Report) -> None:
    db.execute("INSERT INTO reports (day, body) VALUES (?, ?) ON CONFLICT DO NOTHING", (report["day"], json.dumps(report)))


def read_report(db: sqlite3.Connection, day: str) -> Report | None:
    row = db.execute("SELECT body FROM reports WHERE day = ?", (day,)).fetchone()
    return json.loads(row["body"]) if row else None


def not_told(db: sqlite3.Connection) -> list[Report]:
    return [json.loads(row["body"]) for row in db.execute("SELECT body FROM reports WHERE told = 0 ORDER BY day")]


def told(db: sqlite3.Connection, day: str) -> None:
    db.execute("UPDATE reports SET told = 1 WHERE day = ?", (day,))


def beat(db: sqlite3.Connection, version: str, now: datetime) -> None:
    """The worker of this version is alive. Without the version, a dead worker hides behind the last beat of the old one."""
    db.execute("INSERT INTO beats VALUES (?, ?) ON CONFLICT DO UPDATE SET at = excluded.at", (version, now.timestamp()))


def seconds_since_beat(db: sqlite3.Connection, version: str, now: datetime) -> float | None:
    row = db.execute("SELECT at FROM beats WHERE version = ?", (version,)).fetchone()
    return now.timestamp() - row["at"] if row else None

# ----- app/api.py -----
"""The door for other programs: orders come in, and reports go out."""

import secrets
from collections.abc import Callable
from datetime import date, datetime
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException, Response
from pydantic import BaseModel, Field

from app.settings import Settings, load
from app.store import Report, add_order, connect, read_report, seconds_since_beat

SILENT = 180  # the worker beats each minute; after three it is called silent


class Order(BaseModel):
    reference: str = Field(pattern=r"^[A-Z]-\\d{4,10}$")
    city: str = Field(min_length=2, max_length=60)
    total: int = Field(gt=0, le=100_000_00, description="In halalas: 230 riyals are 23000.")


def make_app(settings: Settings, now: Callable[[], datetime] | None = None) -> FastAPI:
    clock = now or (lambda: datetime.now(settings.zone))
    app = FastAPI(title="Shop desk", version=settings.version)

    def key_is_right(x_api_key: Annotated[str, Header()] = "") -> None:
        if not secrets.compare_digest(x_api_key.encode(), settings.key.encode()):
            raise HTTPException(401, "a right X-API-Key is needed")

    @app.post("/orders", status_code=201, dependencies=[Depends(key_is_right)])
    def new_order(order: Order, response: Response) -> dict[str, str]:
        with connect(settings.db) as db:
            if not add_order(db, order.reference, clock().date().isoformat(), order.city, order.total):
                response.status_code = 200
                return {"reference": order.reference, "state": "known already"}
        return {"reference": order.reference, "state": "saved"}

    @app.get("/reports/{day}", dependencies=[Depends(key_is_right)])
    def report(day: date) -> Report:
        with connect(settings.db) as db:
            found = read_report(db, day.isoformat())
        if found is None:
            raise HTTPException(404, "no report for this day")
        return found

    @app.get("/health")
    def health(response: Response) -> dict[str, str]:
        """Open, so it says little: is the database there, and does the worker still beat?"""
        try:
            with connect(settings.db) as db:
                silent = seconds_since_beat(db, settings.version, clock())
        except Exception:  # noqa: BLE001 - whatever it is, the answer is the same
            response.status_code = 503
            return {"status": "down", "database": "no answer", "version": settings.version}
        worker = "ok" if silent is not None and silent < SILENT else "silent"
        response.status_code = 200 if worker == "ok" else 503
        return {"status": "ok" if worker == "ok" else "down", "worker": worker, "version": settings.version}

    return app


def main() -> FastAPI:
    """For the server: uvicorn --factory app.api:main"""
    return make_app(load())

# ----- app/worker.py -----
"""Runs all the time: beats each minute, makes the report of yesterday once, and tells n8n about it."""

import json
import logging
import signal
import time
import urllib.request
from collections.abc import Callable
from datetime import datetime, timedelta

from app.settings import Settings, load
from app.store import Report, beat, connect, make_report, not_told, read_report, save_report, told

log = logging.getLogger("worker")


def tell(settings: Settings, report: Report) -> None:
    request = urllib.request.Request(  # noqa: S310 - the address is ours
        settings.webhook,
        data=json.dumps(report).encode(),
        headers={"Content-Type": "application/json", "X-Shop-Key": settings.webhook_key},
    )
    urllib.request.urlopen(request, timeout=20).close()  # noqa: S310


def tick(settings: Settings, now: datetime, send: Callable[[Settings, Report], None] = tell) -> None:
    """One round. It can run at any time and any number of times, and the work is done once."""
    with connect(settings.db) as db:
        beat(db, settings.version, now)
        yesterday = (now.date() - timedelta(days=1)).isoformat()
        if now.strftime("%H:%M") >= settings.report_at and read_report(db, yesterday) is None:
            save_report(db, make_report(db, yesterday))
            log.info("report for %s is ready", yesterday)
        waiting = not_told(db) if settings.webhook else []
    for report in waiting:  # outside of the transaction: the network can be slow
        try:
            send(settings, report)
        except OSError as error:
            log.warning("n8n did not take the report of %s: %s", report["day"], error)
            return  # the next round tries again
        with connect(settings.db) as db:
            told(db, report["day"])


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
    settings = load()
    stop: list[int] = []  # a signal only adds its number here: no lock, and so no Event
    for name in (signal.SIGTERM, signal.SIGINT):  # docker stop sends SIGTERM
        signal.signal(name, lambda number, _: stop.append(number))
    log.info("started, version %s, report at %s", settings.version, settings.report_at)
    while not stop:
        try:
            tick(settings, datetime.now(settings.zone))
        except Exception:
            log.exception("this round failed; the next one comes in a minute")
        next_round = time.monotonic() + 60
        while not stop and time.monotonic() < next_round:
            time.sleep(0.5)
    log.info("stopped")


if __name__ == "__main__":
    main()

# ----- app/backup.py -----
"""python -m app.backup [folder]: a dated copy, checked by opening it; the last 14 stay.

Without a folder the copies go next to the database, into backups/.
"""

import os
import sqlite3
import sys
from contextlib import closing
from datetime import datetime
from pathlib import Path

KEEP = 14


def backup(db: Path, folder: Path, now: datetime) -> tuple[Path, int]:
    """Copy while the others go on writing; return the file and how many orders are in it."""
    if not db.is_file():
        raise FileNotFoundError(f"there is no database {db}")
    folder.mkdir(parents=True, exist_ok=True)
    target = folder / f"shop-{now:%Y-%m-%d-%H%M%S}.db"
    with closing(sqlite3.connect(db)) as source:
        source.execute("VACUUM INTO ?", (str(target),))
    with closing(sqlite3.connect(target)) as copy:  # a copy that nobody opened is only a hope
        if copy.execute("PRAGMA integrity_check").fetchone()[0] != "ok":
            raise RuntimeError(f"{target} is damaged")
        count = copy.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
    for old in sorted(folder.glob("shop-*.db"))[:-KEEP]:
        old.unlink()
    return target, count


if __name__ == "__main__":
    database = Path(os.environ.get("SHOP_DB", "data/shop.db"))
    path, orders = backup(database, Path(sys.argv[1]) if len(sys.argv) > 1 else database.parent / "backups", datetime.now())
    print(f"{path}: {orders} orders")

# ----- app/restore.py -----
"""python -m app.restore FILE: puts a backup back into the database. Stop the API and the worker first."""

import os
import sqlite3
import sys
from contextlib import closing
from pathlib import Path


def restore(copy: Path, db: Path) -> int:
    """SQLite writes the pages itself, so nothing of the old -wal file is left to spoil the result."""
    if not copy.is_file():
        raise FileNotFoundError(f"there is no backup {copy}")
    with closing(sqlite3.connect(copy)) as source, closing(sqlite3.connect(db)) as target:
        if source.execute("PRAGMA integrity_check").fetchone()[0] != "ok":
            raise RuntimeError(f"{copy} is damaged; the database was not touched")
        source.backup(target)
        count: int = target.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
        return count


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    database = Path(os.environ.get("SHOP_DB", "data/shop.db"))
    print(f"{database}: {restore(Path(sys.argv[1]), database)} orders are back")

# ----- tests/test_shop.py -----
import logging
import sqlite3
from contextlib import closing
from datetime import datetime, timedelta

import pytest
from fastapi.testclient import TestClient

from app.api import make_app
from app.backup import KEEP, backup
from app.restore import restore
from app.settings import load
from app.store import connect, not_told
from app.worker import tick

KEY = "k" * 32
ORDER = {"reference": "A-1042", "city": "Jeddah", "total": 23000}


class Shop:
    """The whole program on a table: settings, a clock that we set, the API, and an n8n that writes down what it gets."""

    def __init__(self, folder):
        self.settings = load({"SHOP_KEY": KEY, "SHOP_DB": str(folder / "shop.db"), "SHOP_VERSION": "2.0.0", "SHOP_WEBHOOK": "x"})
        self.now = datetime(2027, 1, 4, 9, 0, tzinfo=self.settings.zone)
        self.got = []
        self.n8n_is_down = False
        self.api = TestClient(make_app(self.settings, lambda: self.now), headers={"X-API-Key": KEY})

    def send(self, _, report):
        if self.n8n_is_down:
            raise ConnectionError("down")
        self.got.append(report)

    def round(self):
        tick(self.settings, self.now, self.send)


@pytest.fixture
def shop(tmp_path):
    return Shop(tmp_path)


# settings


def test_all_problems_come_at_once(tmp_path):
    with pytest.raises(SystemExit) as stop:
        load({"SHOP_KEY": "short", "SHOP_DB": str(tmp_path / "no" / "shop.db"), "SHOP_REPORT_AT": "7"})
    assert [name in str(stop.value) for name in ("SHOP_KEY", "SHOP_DB", "SHOP_REPORT_AT")] == [True] * 3


@pytest.mark.parametrize("time", ["24:00", "07:60", "7:00", "0700", "ab:cd"])
def test_a_wrong_time_stops_the_start(tmp_path, time):
    with pytest.raises(SystemExit, match="not a time"):
        load({"SHOP_KEY": KEY, "SHOP_DB": str(tmp_path / "shop.db"), "SHOP_REPORT_AT": time})


def test_the_keys_never_show(tmp_path):
    settings = load({"SHOP_KEY": KEY, "SHOP_DB": str(tmp_path / "shop.db"), "SHOP_WEBHOOK_KEY": "hook-secret"})
    assert KEY not in repr(settings)
    assert "hook-secret" not in repr(settings)


# the API


def test_an_order_is_saved_once(shop):
    first, second = shop.api.post("/orders", json=ORDER), shop.api.post("/orders", json=ORDER)
    assert (first.status_code, second.status_code) == (201, 200)
    with connect(shop.settings.db) as db:
        assert [tuple(row) for row in db.execute("SELECT * FROM orders")] == [("A-1042", "2027-01-04", "Jeddah", 23000)]


@pytest.mark.parametrize("way", [("post", "/orders"), ("get", "/reports/2027-01-04")])
def test_without_the_key_nothing_opens(shop, way):
    assert shop.api.request(*way, headers={"X-API-Key": "guess"}).status_code == 401


@pytest.mark.parametrize("wrong", [{"reference": "1042"}, {"city": ""}, {"total": 0}, {"total": -5}])
def test_a_wrong_order_is_refused(shop, wrong):
    assert shop.api.post("/orders", json=ORDER | wrong).status_code == 422


# health


def test_health_needs_a_beat_and_no_key(shop):
    shop.api.headers.pop("X-API-Key")
    assert shop.api.get("/health").status_code == 503
    shop.round()
    assert shop.api.get("/health").json() == {"status": "ok", "worker": "ok", "version": "2.0.0"}
    shop.now += timedelta(minutes=3)
    assert shop.api.get("/health").status_code == 503


def test_the_beat_of_the_old_version_does_not_count(shop):
    shop.round()
    newer = load({"SHOP_KEY": KEY, "SHOP_DB": str(shop.settings.db), "SHOP_VERSION": "2.1.0"})
    assert TestClient(make_app(newer, lambda: shop.now)).get("/health").status_code == 503


def test_health_without_a_database(shop):
    shop.settings.db.write_text("this is no database, only a text that is long enough to be read" * 20)
    answer = shop.api.get("/health")
    assert (answer.status_code, answer.json()["status"]) == (503, "down")


# the worker


def test_the_report_waits_for_its_time_and_comes_once(shop):
    shop.api.post("/orders", json=ORDER)
    shop.api.post("/orders", json={"reference": "A-1043", "city": "Riyadh", "total": 11550})
    shop.now = datetime(2027, 1, 5, 6, 59, tzinfo=shop.settings.zone)
    shop.round()
    assert shop.got == []
    for _ in range(3):
        shop.now += timedelta(minutes=1)
        shop.round()
    assert shop.got == [{"day": "2027-01-04", "orders": 2, "total_sar": 345.5, "best_city": "Jeddah"}]
    assert shop.api.get("/reports/2027-01-04").json() == shop.got[0]


def test_a_day_without_orders_has_a_report_too(shop):
    shop.round()
    assert shop.got == [{"day": "2027-01-03", "orders": 0, "total_sar": 0.0, "best_city": None}]


def test_what_n8n_did_not_take_is_sent_later(shop, caplog):
    shop.n8n_is_down = True
    with caplog.at_level(logging.WARNING):
        shop.round()
    assert "n8n did not take" in caplog.text
    shop.n8n_is_down = False
    shop.round()
    shop.round()
    assert len(shop.got) == 1


def test_without_an_address_nothing_is_sent_and_nothing_is_lost(shop):
    quiet = load({"SHOP_KEY": KEY, "SHOP_DB": str(shop.settings.db)})
    tick(quiet, shop.now, shop.send)
    with connect(shop.settings.db) as db:
        assert (shop.got, len(not_told(db))) == ([], 1)


# backup and restore


def test_a_backup_brings_the_orders_back(shop, tmp_path):
    shop.api.post("/orders", json=ORDER)
    copy, count = backup(shop.settings.db, tmp_path / "copies", shop.now)
    with connect(shop.settings.db) as db:
        db.execute("DELETE FROM orders")
    assert (count, restore(copy, shop.settings.db)) == (1, 1)
    assert shop.api.post("/orders", json=ORDER).json()["state"] == "known already"


def test_only_the_last_copies_stay(shop, tmp_path):
    shop.round()
    names = [backup(shop.settings.db, tmp_path / "copies", shop.now + timedelta(days=n))[0].name for n in range(KEEP + 3)]
    assert sorted(path.name for path in (tmp_path / "copies").iterdir()) == names[-KEEP:]


def test_a_missing_file_is_an_error_and_not_an_empty_copy(tmp_path):
    with pytest.raises(FileNotFoundError):
        backup(tmp_path / "shop.db", tmp_path, datetime(2027, 1, 4))
    with pytest.raises(FileNotFoundError):
        restore(tmp_path / "no.db", tmp_path / "shop.db")


def test_a_damaged_copy_is_refused(shop, tmp_path):
    shop.api.post("/orders", json=ORDER)
    bad = tmp_path / "bad.db"
    bad.write_bytes(b"no database" * 500)
    with pytest.raises(sqlite3.DatabaseError):
        restore(bad, shop.settings.db)
    with closing(sqlite3.connect(shop.settings.db)) as db:
        assert db.execute("SELECT COUNT(*) FROM orders").fetchone()[0] == 1

# ----- check.py -----
"""All of the checks, in one command: python check.py"""

import subprocess
import sys

CHECKS = {
    "format": ["ruff", "format", "--check", "."],
    "lint": ["ruff", "check", "."],
    "types": ["mypy"],
    "tests": ["pytest", "-q"],
}

failed = []
for name, command in CHECKS.items():
    print("==", name, flush=True)
    if subprocess.run([sys.executable, "-m", *command], check=False).returncode:  # noqa: S603 - our own list
        failed.append(name)
print("FAILED: " + ", ".join(failed) if failed else "all of the checks passed")
sys.exit(bool(failed))

# ----- pyproject.toml -----
[tool.pytest.ini_options]
pythonpath = ["."]
testpaths = ["tests"]

[tool.ruff]
line-length = 130

[tool.ruff.lint]
extend-select = ["I", "S", "BLE"]
per-file-ignores = {"tests/*" = ["S101"]}

[tool.mypy]
files = ["app"]
strict = true

# ----- requirements.txt -----
fastapi==0.165.0
uvicorn==0.54.0

# ----- requirements-dev.txt -----
-r requirements.txt
httpx2==2.12.0
mypy==2.5.0
pytest==9.1.1
ruff==0.17.8
tzdata==2026.5; sys_platform == "win32"

# ----- Dockerfile -----
FROM python:3.14-slim

# output shows at once in docker logs
ENV PYTHONUNBUFFERED=1
WORKDIR /srv

# a user of its own, who owns only the data folder
RUN useradd --system --uid 10001 shop && mkdir /data && chown shop /data

# what rarely changes comes first: this layer is built again only if requirements.txt changes
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ app/

ARG VERSION=dev
ENV SHOP_VERSION=$VERSION SHOP_DB=/data/shop.db
USER shop
EXPOSE 8000
CMD ["uvicorn", "--factory", "app.api:main", "--host", "0.0.0.0", "--port", "8000"]

# ----- .dockerignore -----
# everything stays outside, except what the image needs
*
!requirements.txt
!app/
**/__pycache__

# ----- compose.yaml -----
x-logs: &logs
  driver: local # keeps a few files and throws the oldest away; the default keeps everything

services:
  api:
    image: \${IMAGE:-shop}:\${VERSION:-dev}
    build:
      context: .
      args:
        VERSION: \${VERSION:-dev}
    env_file: .env
    volumes:
      - data:/data
    restart: unless-stopped
    logging: *logs
    healthcheck:
      test: ["CMD", "python", "-c", "import urllib.request as u; u.urlopen('http://127.0.0.1:8000/health', timeout=3)"]
      interval: 15s
      timeout: 5s
      retries: 3
      start_period: 20s
      start_interval: 2s

  worker:
    image: \${IMAGE:-shop}:\${VERSION:-dev}
    command: ["python", "-m", "app.worker"]
    env_file: .env
    volumes:
      - data:/data
    restart: unless-stopped
    logging: *logs

  n8n:
    image: docker.n8n.io/n8nio/n8n:2.42.5
    environment:
      N8N_ENCRYPTION_KEY: \${N8N_ENCRYPTION_KEY:?set it in .env}
      WEBHOOK_URL: https://\${N8N_SITE:-n8n.localhost}/
      GENERIC_TIMEZONE: Asia/Riyadh
    volumes:
      - n8n:/home/node/.n8n
    restart: unless-stopped
    logging: *logs

  caddy:
    image: caddy:2.10-alpine
    ports:
      - "\${HTTP_PORT:-80}:80"
      - "\${HTTPS_PORT:-443}:443"
    environment:
      SITE: \${SITE:-localhost}
      N8N_SITE: \${N8N_SITE:-n8n.localhost}
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy:/data
    restart: unless-stopped
    logging: *logs

volumes:
  data:
  n8n:
  caddy:

# ----- Caddyfile -----
{$SITE} {
	reverse_proxy api:8000
}

{$N8N_SITE} {
	reverse_proxy n8n:5678
}

# ----- .env.example -----
# copy to .env, fill in, and never commit .env
# a new secret:  python -c "import secrets; print(secrets.token_urlsafe(32))"
SHOP_KEY=
SHOP_WEBHOOK=http://n8n:5678/webhook/shop-report
SHOP_WEBHOOK_KEY=
N8N_ENCRYPTION_KEY=
# on a server: shop.example.com and n8n.example.com, with a DNS record for each
SITE=localhost
N8N_SITE=n8n.localhost

# ----- .gitignore -----
.env
.deployed
__pycache__/
.*_cache/
.venv/
data/
copies/
*.log

# ----- deploy.sh -----
#!/bin/sh
# ./deploy.sh 1.4.0      starts this version, and goes back to the one before if it does not become healthy
set -eu
cd "$(dirname "$0")"
new="\${1:?which version? for example: ./deploy.sh 1.4.0}"
old="$(cat .deployed 2>/dev/null || true)"

export VERSION="$new"
image="$(docker compose config --images api | head -n 1)"
docker image inspect "$image" >/dev/null 2>&1 || docker compose pull api || docker compose build api

if [ -n "$old" ]; then
    VERSION="$old" docker compose exec -T api python -m app.backup     # before anything changes
fi

if docker compose up -d --wait --wait-timeout 90; then
    echo "$new" > .deployed
    echo "running: $new"
    exit 0
fi

docker compose logs --tail 20 api worker
if [ -n "$old" ]; then
    echo "$new did not become healthy; going back to $old"
    VERSION="$old" docker compose up -d --wait --wait-timeout 90
fi
exit 1

# ----- .github/workflows/ci.yml -----
name: checks and image
on:
  push:
    branches: [main]
    tags: ["v*"]
  pull_request:

permissions:
  contents: read

jobs:
  checks:
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.14"
          cache: pip
      - run: pip install -r requirements-dev.txt
      - run: python check.py

  image:
    needs: checks
    if: startsWith(github.ref, 'refs/tags/v')
    runs-on: ubuntu-24.04
    timeout-minutes: 15
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v7
      - uses: docker/login-action@v4
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - name: Build and push
        env:
          IMAGE: ghcr.io/\${{ github.repository }}
          TAG: \${{ github.ref_name }}
        run: |
          version="\${TAG#v}"                                          # v1.4.0 -> 1.4.0
          image="$(echo "$IMAGE" | tr '[:upper:]' '[:lower:]'):$version"  # capitals are not allowed here
          docker build --build-arg VERSION="$version" -t "$image" .
          docker push "$image"

# ----- .github/dependabot.yml -----
version: 2
updates:
  - package-ecosystem: pip
    directory: /
    schedule: { interval: weekly }
    groups:
      python: { patterns: ["*"] }
  - package-ecosystem: docker
    directory: /
    schedule: { interval: weekly }
  - package-ecosystem: github-actions
    directory: /
    schedule: { interval: weekly }`,
  pitfalls: [
    B('بدأت بـ Docker. كل خطأ في بايثون صار يحتاج إلى بناء وتشغيل. ابنِ القلب واختباراته أولاً، ثم ضعه في صندوق.', 'You started with Docker. Now each mistake in Python needs a build and a start. Build the heart and its tests first, and then put it into a box.'),
    B('كتبت `if hour == 7` في العامل. كان الخادم يُعاد تشغيله في السابعة، فلم يأت تقرير ذلك اليوم أبداً. اسأل: هل فات الوقت، وهل ينقص التقرير؟', 'You wrote `if hour == 7` into the worker. The server was starting again at seven, and the report of that day never came. Ask: is it past the time, and is the report missing?'),
    B('استعملت `datetime.now()` بلا منطقة زمنية. الحاوية تعمل بتوقيت UTC، فطلبات ما بعد منتصف الليل في الرياض دخلت في يوم أمس.', 'You used `datetime.now()` without a time zone. The container runs on UTC, so the orders after midnight in Riyadh went into the day before.'),
    B('جربت النشر الناجح فقط. فأول مرة احتجت فيها إلى الرجوع كانت أول مرة يعمل فيها ذلك الكود.', 'You tried only the release that works. The first time that you needed the way back was the first time that this code ran.')
  ],
  test: [
    Q(B('ما الفرق بين الصورة والحاوية؟', 'What is the difference between an image and a container?'), [B('الحاوية تشغيل واحد من الصورة', 'A container is one run of an image'), B('الصورة نسخة احتياطية من الحاوية', 'An image is a backup of a container'), B('الحاوية هي الصورة بعد ضغطها', 'A container is an image after it was packed'), B('لا فرق، اسمان لشيء واحد', 'None; two names for one thing')], B('من الصورة الواحدة تشغل الواجهة والعامل معاً. والصورة لا تتغير، والحاوية تبدأ وتنتهي.', 'From one image you run the API and the worker together. The image does not change, and containers start and end.')),
    Q(B('كتبت ملفاً داخل الحاوية خارج أي volume، ثم `docker compose down` و`up`. أين الملف؟', 'You wrote a file inside the container, outside of any volume. Then came `docker compose down` and `up`. Where is the file?'), [B('ضاع مع الحاوية القديمة', 'It is gone with the old container'), B('في الصورة، فهي تحفظ التغييرات', 'In the image, which keeps the changes'), B('في مجلد المشروع على جهازك', 'In the project folder on your computer'), B('في مكانه داخل الحاوية الجديدة', 'In its place, in the new container')], B('down يحذف الحاوية وكل ما كُتب فيها. لذلك تكتب البيانات في volume، مثل /data في المشروع.', 'The command down removes the container and all that was written into it. That is why data goes to a volume, such as /data in the project.')),
    Q(B('كل بناء يعيد `pip install` مع أن المكتبات لم تتغير. أين العيب غالباً؟', 'Each build runs `pip install` again, although the libraries did not change. Where is the fault, most likely?'), [B('`COPY . .` قبل `pip install`', '`COPY . .` comes before `pip install`'), B('`requirements.txt` بلا أرقام', '`requirements.txt` has no numbers'), B('الصورة الأساسية كبيرة', 'The base image is large'), B('السطر `USER` في آخر الملف', 'The `USER` line is at the end')], B('أي ملف يتغير في COPY . . يغير طبقته، وكل ما بعدها يُبنى من جديد. انسخ requirements.txt وحده أولاً.', 'Any file that changes in COPY . . changes its layer, and all that follows is built again. Copy requirements.txt alone first.')),
    Q(B('لماذا `USER shop` في Dockerfile؟', 'Why is there a `USER shop` in the Dockerfile?'), [B('لتقل صلاحيات من يخترق البرنامج', 'So that a break-in has fewer rights'), B('ليعرف السجل اسم المتجر', 'So that the log knows the shop'), B('لأن `pip` لا يعمل بـ `root`', 'Because `pip` does not run as `root`'), B('ليدخل العميل إلى الحاوية', 'So that the customer can log in')], B('إن وُجد خطأ في البرنامج فمن يستغله يملك صلاحيات هذا المستخدم فقط: يكتب في /data، ولا يغير الكود.', 'If there is a hole in the program, whoever uses it has only the rights of this user: they can write to /data, and cannot change the code.')),
    Q(B('الخدمة تستمع إلى `0.0.0.0:8000` ولا `ports` لها في compose. من يصل إليها؟', 'A service listens on `0.0.0.0:8000`, and has no `ports` in compose. Who can reach it?'), [B('خدمات compose الأخرى فقط', 'Only the other services of compose'), B('كل من على الإنترنت، فالعنوان مفتوح', 'Everybody on the internet; the address is open'), B('جهازك عبر `localhost`', 'Your computer, through `localhost`'), B('لا أحد، حتى الخدمات الأخرى', 'Nobody, not even the other services')], B('0.0.0.0 يعني كل عناوين الحاوية، وهي داخل شبكة compose. ولا يخرج شيء إلى الجهاز أو العالم إلا بـ ports.', 'The address 0.0.0.0 means all addresses of the container, and these are inside the network of compose. Nothing gets out to the computer or the world without ports.')),
    Q(B('رقم الخروج 1، والحاوية تعيد التشغيل كل ثوان. ما أول أمر؟', 'The exit code is 1, and the container starts again every few seconds. What is the first command?'), ['`docker compose logs worker`', '`docker compose down -v`', '`docker compose build`', '`docker compose restart`'], B('الرقم 1 خطأ في البرنامج، وسببه مكتوب في السجل: غالباً إعداد ناقص. وdown -v يحذف البيانات ولا يصلح شيئاً.', 'The number 1 is an error in the program, and the log says why: most often a setting is missing. And down -v deletes the data, and repairs nothing.')),
    Q(B('أين **لا** يجوز أن يكون `SHOP_KEY` أبداً؟', 'Where must `SHOP_KEY` **never** be?'), [B('في Dockerfile', 'In the Dockerfile'), B('في `.env` على الخادم', 'In `.env` on the server'), B('في مدير كلمات السر', 'In a password manager'), B('في بيئة الحاوية عند التشغيل', 'In the environment of the running container')], B('ما في Dockerfile يدخل الصورة وتاريخها، ويدخل Git. والثلاثة الأخرى أماكنه الصحيحة.', 'What is in the Dockerfile goes into the image and its history, and into Git. The other three are the right places.')),
    Q(B('`docker compose config` نافع. لماذا لا تلصق ناتجه في issue؟', '`docker compose config` is useful. Why do you not paste its output into an issue?'), [B('فيه قيم الأسرار من `.env`', 'It has the secrets of `.env` in it'), B('لأنه طويل جداً ولا يقرؤه أحد', 'It is very long, and nobody reads it'), B('لأنه يختلف من نظام إلى آخر', 'It differs from system to system'), B('فيه عنوان بريدك في Docker', 'It has your Docker mail address')], B('هو يضع القيم مكان المتغيرات، ثم يطبع. ومع -q يفحص ولا يطبع شيئاً، وهو ما تحتاجه في الفحوص.', 'It puts the values in the place of the variables, and then prints. With -q it checks and prints nothing, which is what you want in checks.')),
    Q(B('العامل يموت عند البداية. أي تصميم لـ `/health` يلاحظ ذلك فور النشر؟', 'The worker dies at the start. Which design of `/health` notices that right after the release?'), [B('يبحث عن نبضة بالنسخة نفسها', 'It looks for a heartbeat of the same version'), B('يبحث عن أي نبضة في آخر ثلاث دقائق', 'It looks for any heartbeat in the last three minutes'), B('يعيد 200 ما دامت الواجهة تعمل', 'It returns 200 as long as the API runs'), B('يعد الطلبات المحفوظة اليوم', 'It counts the orders of today')], B('«أي نبضة» خدعتنا فعلاً: نبضة النسخة السابقة كانت من ثوان، فنُشرت المكسورة. والنسخة الجديدة يجب أن تنبض بنفسها.', '“Any heartbeat” really fooled us: that of the old version was seconds old, and the broken one was deployed. The new version has to show its own.')),
    Q(B('لماذا لا ينادي `/health` الخاص بنا خدمة n8n؟', 'Why does our `/health` not call n8n?'), [B('تعطل n8n لا يعني أن متجرنا تعطل', 'If n8n is down, our shop is not'), B('n8n لا يجيب عن طلبات بايثون', 'n8n does not answer requests of Python'), B('الفحص لا يستطيع أن ينادي الشبكة', 'A check cannot use the network'), B('n8n يفحص نفسه ويخبرنا بكل عطل', 'n8n checks itself, and tells us about it')], B('لو ربطناه به لعادت كل نشرة إلى الخلف حين يتوقف n8n دقيقة، وتوقفت الطلبات معه. والتقرير ينتظر ويُرسل لاحقاً.', 'If they were tied together, each release would go back when n8n stops for a minute, and the orders would stop with it. The report waits, and is sent later.')),
    Q(B('كان الخادم مطفأً من السادسة إلى التاسعة صباحاً. متى يأتي تقرير أمس؟', 'The server was off from six to nine in the morning. When does the report of yesterday come?'), [B('بعد التاسعة بدقيقة تقريباً', 'About a minute after nine'), B('في السابعة من اليوم التالي', 'At seven on the next day'), B('لا يأتي، ففات وقته', 'It does not; its time is over'), B('حين يطلبه أحد من الواجهة', 'When somebody asks the API for it')], B('الجولة تسأل: هل فاتت السابعة، وهل ينقص تقرير أمس؟ فأول جولة بعد العودة تجد الجواب نعم مرتين.', 'The round asks: is it past seven, and is the report of yesterday missing? The first round after the return finds a yes twice.')),
    Q(B('وصل التقرير إلى n8n، وانقطع التيار قبل أن نكتب `told = 1`. ماذا يحدث بعد العودة؟', 'The report reached n8n, and the power went off before we wrote `told = 1`. What happens after the return?'), [B('يُرسل مرة ثانية', 'It is sent a second time'), B('يضيع، ولا يُرسل أبداً', 'It is lost, and never sent'), B('يرفضه n8n لأنه مكرر', 'n8n refuses it, because it is a copy'), B('لا شيء، فقد وصل', 'Nothing, because it arrived')], B('نختار «مرة على الأقل»: التكرار أهون من الضياع. ومن أراد مرة واحدة تماماً يحفظ اليوم في n8n ويتجاهل المكرر.', 'We chose “at least once”: twice is better than never. If you want exactly once, n8n stores the day and ignores the second one.')),
    Q(B('لماذا نرسل إلى n8n **خارج** معاملة القاعدة؟', 'Why do we send to n8n **outside** of the transaction of the database?'), [B('كي لا ينتظر من يكتب الشبكة', 'So that other writers do not wait for the network'), B('لأن SQLite لا يسمح بالشبكة', 'Because SQLite does not allow a network'), B('كي يصل التقرير قبل حفظه', 'So that the report arrives before it is stored'), B('لأن المعاملة تحذف النص', 'Because a transaction deletes the text')], B('معاملة مفتوحة عشرين ثانية تعني أن كل طلب جديد ينتظر. احفظ وأغلق، ثم أرسل، ثم افتح لحظة لتكتب النتيجة.', 'A transaction that is open for twenty seconds means that each new order waits. Store and close, then send, and then open for a moment to write the result.')),
    Q(B('متى تنتقل من SQLite إلى PostgreSQL في هذا المشروع؟', 'When do you move this project from SQLite to PostgreSQL?'), [B('حين تعمل الواجهة على خادمين', 'When the API runs on two servers'), B('حين يصل المتجر إلى ألف طلب', 'When the shop has a thousand orders'), B('قبل أول نشر، دائماً', 'Before the first release, always'), B('حين تحتاج إلى نسخة احتياطية', 'When you need a backup')], B('ملف SQLite على جهاز واحد. وألف طلب، بل مئات الآلاف، لا تزعجه. والخادم الثاني هو ما يحتاج إلى قاعدة عبر الشبكة.', 'An SQLite file is on one computer. A thousand orders do not disturb it, and neither do hundreds of thousands. It is the second server that needs a database over the network.')),
    Q(B('أخذت نسخة كل ليلة إلى المجلد نفسه على الخادم. ما الذي **لا** تحميك منه؟', 'You make a backup each night into a folder on the same server. What does it **not** protect you from?'), [B('ضياع الخادم كله', 'Losing the whole server'), B('طلب حُذف بالخطأ أمس', 'An order that was deleted by mistake'), B('نشرة أفسدت جدولاً', 'A release that spoiled a table'), B('عمود امتلأ بقيم خاطئة', 'A column full of wrong values')], B('النسخة والأصل على قرص واحد، فيضيعان معاً. خذها كل يوم إلى جهاز آخر، ويفضل أن يأتي هو ليأخذها.', 'The copy and the original are on one disk, and are lost together. Take it to another computer each day; best if that one comes to fetch it.')),
    Q(B('ماذا يفعل `VACUUM INTO` ولا يضمنه `cp`؟', 'What does `VACUUM INTO` do that `cp` does not promise?'), [B('نسخة سليمة والبرنامج يكتب', 'A sound copy while the program writes'), B('نسخة مشفرة بكلمة سر', 'A copy that is encrypted'), B('نسخة على خادم آخر', 'A copy on another server'), B('نسخة تتحدث وحدها كل ساعة', 'A copy that updates itself each hour')], B('SQLite تكتب صورة كاملة للحظة واحدة. أما cp فقد ينسخ نصف الملف قبل كتابة ونصفه بعدها.', 'SQLite writes a whole picture of one moment. With cp, half of the file can be from before a write, and half from after it.')),
    Q(B('الاسم `shop.example.com` ما زال يشير إلى خادم قديم. شغّلت Caddy على الجديد. ماذا يحدث؟', 'The name `shop.example.com` still leads to an old server. You start Caddy on the new one. What happens?'), [B('لا يحصل على شهادة، ويعيد المحاولة', 'It gets no certificate, and tries again'), B('يغير سجل DNS بنفسه', 'It changes the DNS record by itself'), B('يعمل بلا تشفير حتى يصل السجل', 'It works without encryption until then'), B('يأخذ الشهادة من الخادم القديم', 'It takes the certificate of the old server')], B('الجهة تتأكد أن الاسم يصل إلى هذا الخادم. فأصلح السجل أولاً، لأن المحاولات الكثيرة تصل إلى حد أسبوعي.', 'The office makes sure that the name leads to this server. So repair the record first, because many tries reach a weekly limit.')),
    Q(B('ماذا يضيف HTTPS إلى واجهة فيها مفتاح؟', 'What does HTTPS add to an API that has a key?'), [B('لا يرى أحد المفتاح في الطريق', 'Nobody sees the key on the way'), B('يعرف من هو صاحب المفتاح', 'It knows who owns the key'), B('يمنع الطلبات الكثيرة', 'It stops too many requests'), B('يغني عن المفتاح', 'It takes the place of the key')], B('بدونه يقرأ من في الشبكة رأس X-API-Key كما هو. ولا يسأل HTTPS من أنت: ذلك عمل المفتاح.', 'Without it, anybody on the network reads the header X-API-Key as it is. HTTPS does not ask who you are: that is the job of the key.')),
    Q(B('`deploy.sh` يأخذ النسخة الاحتياطية **بعد** تجهيز الصورة و**قبل** التشغيل. لماذا؟', '`deploy.sh` makes the backup **after** the image is ready and **before** the start. Why?'), [B('كي يكون آخر ما قبل التغيير', 'So that it is the last thing before the change'), B('لأن الصورة تحتاج إلى البيانات', 'Because the image needs the data'), B('كي تدخل النسخة في الصورة', 'So that the copy goes into the image'), B('لأن البناء يحذف القاعدة', 'Because a build deletes the database')], B('النسخة تحمي من النشرة، فتؤخذ في آخر لحظة. والبناء قد يأخذ دقائق أو يفشل، ولا يلمس شيئاً، فيأتي قبلها.', 'The backup protects against the release, so it is made at the last moment. A build can take minutes or fail, and touches nothing, so it comes before.')),
    Q(B('النسخة الجديدة حذفت العمود `city` ثم ظهر فيها خطأ. لماذا لا يكفي `./deploy.sh` بالرقم القديم؟', 'The new version removed the column `city`, and then showed a mistake. Why is `./deploy.sh` with the old number not enough?'), [B('الكود القديم يطلب عموداً غير موجود', 'The old code asks for a column that is gone'), B('الصورة القديمة حُذفت مع النشر', 'The old image was deleted by the release'), B('`.deployed` يقبل أرقاماً تكبر فقط', '`.deployed` only takes numbers that grow'), B('Docker لا يعود إلى رقم أصغر', 'Docker does not go to a lower number')], B('الكود يعود، والقاعدة لا تعود معه. لذلك تضيف أولاً، وتحذف في نشرة وحدها بعد أن تطمئن.', 'The code goes back, and the database does not go with it. So you add first, and remove in a release of its own, when you are sure.')),
    Q(B('ما الذي يجعل التنبيه مزعجاً حتى يغلقه صاحبه؟', 'What makes a warning so annoying that its owner turns it off?'), [B('رسالة عند كل فشل عابر', 'A message at each short failure'), B('رسالة عند العودة فيها المدة', 'A message when it is back, with the time'), B('أنه يعمل على جهاز آخر', 'That it runs on another computer'), B('أنه ينتظر فشلين متتاليين', 'That it waits for two failures in a row')], B('الشبكة تفقد طلباً أحياناً. فشلان متتاليان، ورسالة واحدة لكل عطل، فتبقى كل رسالة تستحق القراءة.', 'A network loses a request now and then. Two failures in a row and one message for each breakdown, and every message stays worth reading.')),
    Q(B('طلب دمج اختباراته حمراء، وصاحبه يقول: «تعمل عندي». ما الخطوة؟', 'The checks of a pull request are red, and its author says: “it works on my computer”. What is the next step?'), [B('اقرأ أول خطأ في السجل', 'Read the first error in the log'), B('أعد التشغيل حتى يخضر', 'Run it again until it is green'), B('ادمج، فالمهم أنه يعمل', 'Merge it; what counts is that it works'), B('احذف الاختبار الذي يفشل', 'Delete the test that fails')], B('الجهاز النظيف يعرف شيئاً لا يعرفه جهازه: مكتبة لم تُكتب، أو حرف كبير في اسم. وأول خطأ يقول أيها.', 'The clean computer knows something that theirs does not: a library that was not written down, or a capital in a name. The first error says which.')),
    Q(B('لماذا `permissions: contents: read` في أعلى الـ workflow؟', 'Why is there a `permissions: contents: read` at the top of the workflow?'), [B('كي لا يملك أي عمل أكثر مما يحتاج', 'So that no job can do more than it needs'), B('كي تعمل الفحوص بسرعة أكبر', 'So that the checks run faster'), B('كي يقرأ العميل السجل', 'So that the customer can read the log'), B('لأن المستودع الخاص يطلبها', 'Because private repositories ask for it')], B('إن كان في مكتبة أو action كود سيئ، فهو يعمل بهذه الصلاحيات. القراءة فقط تجعل أسوأ ما يستطيعه أقل.', 'If a library or an action has bad code in it, that code runs with these permissions. Reading only makes the worst that it can do smaller.')),
    Q(B('أي رقم يصل إلى العميل حين يسأل «أي نسخة عندي؟»', 'A customer asks “which version do I have?” Where does the answer come from?'), [B('من `/health`، وهو رقم الصورة', 'From `/health`: the number of the image'), B('من تاريخ آخر commit عندك', 'From the date of your last commit'), B('من اسم الفرع في GitHub', 'From the name of the branch at GitHub'), B('من ملف `requirements.txt`', 'From the file `requirements.txt`')], B('الرقم دخل الصورة عند البناء بـ ARG VERSION، والواجهة تعرضه. فالجواب مما يعمل فعلاً، لا مما تظن أنه يعمل.', 'The number went into the image at the build with ARG VERSION, and the API shows it. So the answer comes from what is really running, and not from what you believe is running.')),
    Q(B('في اختبارات المشروع نمرر `now` بأنفسنا. ما الذي نكسبه؟', 'In the tests of the project we hand in `now` ourselves. What do we gain?'), [B('نجرب صباح الغد في لحظة', 'We try tomorrow morning in a moment'), B('يعمل البرنامج أسرع عند العميل', 'The program runs faster for the customer'), B('لا نحتاج إلى منطقة زمنية', 'We need no time zone'), B('تصير الساعة في الحاوية أدق', 'The clock in the container is more exact')], B('الاختبار يضع الساعة 6:59 ثم 7:00 ثم اليوم التالي، ولا ينتظر. وفي العمل الحقيقي تمرر main الساعة الحقيقية.', 'A test sets the clock to 6:59, then to 7:00, then to the next day, and does not wait. In real work, main hands in the real clock.')),
    Q(B('الطلب نفسه وصل مرتين، فأعادت الواجهة 201 ثم 200. لماذا ليس خطأ 409؟', 'The same order arrived twice, and the API returned 201 and then 200. Why not the error 409?'), [B('من يعيد المحاولة يريد أن يطمئن', 'Whoever tries again wants to be sure'), B('الرمز 409 لا يعمل مع POST', 'The code 409 does not work with POST'), B('لأن SQLite يخفي التكرار عنا', 'Because SQLite hides the copy from us'), B('كي يُحفظ الطلبان معاً', 'So that both orders are stored')], B('انقطع الاتصال بعد الحفظ، فأعاد الموقع الإرسال. الجواب «عندنا» يوقفه بسلام، والخطأ يجعله يعيد أو يقلق إنساناً.', 'The connection broke after the order was stored, and the site sent it again. “We have it” ends that in peace; an error makes it try again, or worries a person.')),
    Q(B('لماذا المبلغ بالهللات عدداً صحيحاً في القاعدة؟', 'Why is the amount in the database a whole number of halalas?'), [B('الجمع يبقى دقيقاً بلا كسور', 'Sums stay exact, without fractions'), B('الأعداد الصحيحة تُطبع أجمل', 'Whole numbers look better in print'), B('SQLite لا يحفظ الكسور', 'SQLite does not store fractions'), B('n8n لا يقرأ إلا أعداداً صحيحة', 'n8n reads only whole numbers')], B('الكسر العشري في float تقريب، ومع ألف طلب يظهر فرق. تحفظ وتجمع بالهللات، وتقسم على مئة عند العرض فقط.', 'A decimal fraction in a float is only near, and with a thousand orders a difference shows. Store and add in halalas, and divide by a hundred only when you show it.'), null),
    Q(B('طلبت من شخص أن يشغّل مشروعك بالـ README وحده، وسألك سؤالاً. ماذا تفعل؟', 'You ask somebody to run your project with the README alone, and they ask you a question. What do you do?'), [B('تكتب الجواب في README', 'Write the answer into the README'), B('تجيبه، ثم تكمل', 'Answer it, and go on'), B('تقول له: اقرأ الكود', 'Tell them to read the code'), B('تختار شخصاً يعرف Docker', 'Choose somebody who knows Docker')], B('سؤاله هو سطر ناقص، والعميل القادم سيسأله وأنت غير موجود. لذلك تجرب مع غريب، لا مع نفسك.', 'The question is a missing line, and the next customer will ask it when you are not there. That is why you try with a stranger, and not with yourself.')),
    Q(B('أي سطر في العرض يمنع أكثر الخلافات؟', 'Which line of an offer prevents most quarrels?'), [B('كيف نعرف معاً أن العمل انتهى', 'How we both know that it is finished'), B('أسماء المكتبات التي ستستعملها', 'The names of the libraries that you will use'), B('عدد سنوات خبرتك', 'How many years you have worked'), B('رسم جميل للنظام', 'A nice drawing of the system')], B('بدون نهاية مكتوبة يبقى كل طلب جديد «جزءاً من الاتفاق». واختبار القبول يجيب عنه الاثنان بالجواب نفسه.', 'Without a written end, each new wish is “a part of the agreement”. A test for the acceptance gets the same answer from both of you.')),
    Q(B('نموذج لغوي يصنف الطلبات في هذا المشروع، والخدمة توقفت. ما السلوك الصحيح؟ (الأسبوع 23)', 'A language model sorts the orders in this project, and its service is down. What is right? (week 23)'), [B('يُحفظ الطلب، ويصنفه إنسان لاحقاً', 'The order is stored, and a person sorts it later'), B('يُرفض الطلب بالرمز 503', 'The order is refused with the code 503'), B('يعيد العامل المحاولة بلا نهاية', 'The worker tries again forever'), B('يُصنف كآخر طلب قبله', 'It gets the kind of the order before it')], B('الطلب مال، والتصنيف راحة. فلا يوقف الثاني الأول أبداً. وله طريق بلا نموذج، ومعه السبب.', 'The order is money, and the sorting is a comfort. The second one never stops the first. There is a way without the model, and the reason goes with it.')),
    Q(B('أضفت حقلاً جديداً إلى `POST /orders`. كيف لا تكسر المتجر الذي يستعمل الواجهة؟ (الأسبوع 21)', 'You add a new field to `POST /orders`. How do you not break the shop that uses the API? (week 21)'), [B('تجعله اختيارياً بقيمة افتراضية', 'Make it optional, with a default'), B('تخبرهم، ثم تجعله لازماً في اليوم نفسه', 'Tell them, and make it required on the same day'), B('تغير اسم `/orders`', 'Change the name of `/orders`'), B('تعيد 200 حتى لو نقص', 'Return 200 even if it is missing')], B('من يرسل بلا الحقل يبقى سليماً. وهي قاعدة الجداول نفسها: وسّع أولاً، ثم ضيّق حين ينتقل الجميع.', 'Those who send without the field stay well. It is the same rule as for tables: widen first, and narrow when everybody has moved.')),
    T(B('ما الأمر الذي يحذف الحاويات **والبيانات** معاً؟ (اكتبه كاملاً)', 'Which command removes the containers **and the data**? (type all of it)'), ['docker compose down -v', 'docker compose down --volumes', 'docker-compose down -v'], B('الحرف -v يحذف volumes. تكتبه على مشروع تجربة فقط، وتقرأه مرتين قبل Enter.', 'The -v removes the volumes. Type it only on a trial project, and read it twice before you press Enter.')),
    T(B('الحاوية قُتلت بالإشارة 9. ما رقم الخروج؟', 'The container was killed by signal 9. What is the exit code?'), ['137'], B('128 + 9 = 137. إما لم تتوقف حين طُلب منها، وإما انتهت الذاكرة. واسأل docker inspect عن OOMKilled.', '128 + 9 = 137. Either it did not stop when it was asked to, or the memory ran out. Ask docker inspect about OOMKilled.'), null, 'print(128 + 9)'),
    T(B('العامل يحتاج إلى عنوان الواجهة داخل compose. اسم الخدمة `api` والمنفذ 8000. اكتب العنوان كاملاً لـ `/health`.', 'The worker needs the address of the API inside compose. The service is `api`, and the port is 8000. Type the full address of `/health`.'), ['http://api:8000/health', 'http://api:8000/health/'], B('اسم الخدمة هو العنوان، وبـ http لا https: داخل شبكة compose لا يمر الكلام بـ Caddy.', 'The name of the service is the address, with http and not https: inside the network of compose nothing goes through Caddy.')),
    T(B('أي وسيط في `docker compose up -d` ينتظر حتى تصير الخدمات بخير؟', 'Which option of `docker compose up -d` waits until the services are well?'), ['--wait', 'docker compose up -d --wait', '-- wait'], B('الوسيط --wait، ومعه --wait-timeout 90. ويفشل الأمر إن لم تصر بخير، فيعرف deploy.sh أن يعود.', 'The option --wait, with --wait-timeout 90. The command fails if they do not get well, and so deploy.sh knows that it has to go back.')),
    T(B('المتغير `N8N_ENCRYPTION_KEY` لازم. أكمل ليتوقف compose إن نقص: `${N8N_ENCRYPTION_KEY__set it in .env}` (علامتان مكان `__`)', 'The variable `N8N_ENCRYPTION_KEY` is needed. Complete it, so that compose stops if it is missing: `${N8N_ENCRYPTION_KEY__set it in .env}` (two signs in the place of `__`)'), [':?'], B('العلامتان :? توقفان الأمر وتطبعان رسالتك. و:- تعطي قيمة بدلاً منها، وهذا خطر مع الأسرار.', 'The signs :? stop the command and print your message. With :- there is a value in its place, and that is dangerous for secrets.')),
    T(B('ما السطر الذي يجعل العمل `image` ينتظر نجاح `checks` في الـ workflow؟', 'Which line lets the job `image` wait for the success of `checks` in the workflow?'), ['needs: checks', 'needs: [checks]', 'needs:checks'], B('بدونه يبدأ العملان معاً. ومعه يُتخطى الثاني إن فشل الأول، فلا تُرفع صورة لم تنجح فحوصها.', 'Without it both start together. With it, the second one is skipped if the first one fails, so no image is pushed whose checks did not pass.')),
    T(B('عندك `1.4.2` وأضفت ميزة لا تكسر شيئاً. ما الرقم القادم؟', 'You have `1.4.2`, and add a feature that breaks nothing. What is the next number?'), ['1.5.0', 'v1.5.0'], B('ميزة تزيد الأوسط وتصفر الأخير. والإصلاح 1.4.3، وما يكسر القديم 2.0.0.', 'A feature adds to the middle number, and makes the last one zero. A repair is 1.4.3, and what breaks the old is 2.0.0.')),
    T(B('تقسم 1,000 ريال: 30% و40% والباقي عند القبول. كم ريالاً الدفعة الأخيرة؟', 'You divide 1,000 riyals: 30%, 40%, and the rest at the acceptance. How many riyals is the last payment?'), ['300', '300.00'], B('30 + 40 = 70، فالباقي 30%، أي 300 ريال. واربط كل دفعة بنتيجة يراها العميل، لا بتاريخ.', '30 + 40 = 70, so 30% are left, and that is 300 riyals. Tie each payment to a result that the customer sees, and not to a date.'), null, 'print(1000 - 1000 * 30 // 100 - 1000 * 40 // 100)'),
    O(B('رتّب طريق طلب جديد من المتجر إلى القاعدة.', 'Put the way of a new order from the shop to the database in order.'), [B('Caddy يفك التشفير', 'Caddy takes off the encryption'), B('الواجهة تفحص المفتاح', 'The API checks the key'), B('Pydantic يفحص الشكل', 'Pydantic checks the shape'), B('SQLite يحفظه مرة واحدة', 'SQLite stores it once'), B('الجواب 201', 'The answer 201')], B('الأرخص أولاً: من لا يملك المفتاح لا يصل إلى القاعدة. والجواب بعد الحفظ، لا قبله، فمعناه «عندنا».', 'The cheapest check comes first: without the key nobody gets to the database. The answer comes after storing, and not before, because it means “we have it”.')),
    O(B('رتّب ما تفعله حين يصل تنبيه: الموقع لا يجيب.', 'A warning arrives: the site does not answer. Put what you do in order.'), [B('`docker compose ps`', '`docker compose ps`'), B('`docker compose logs --since 15m`', '`docker compose logs --since 15m`'), B('أعد النسخة السابقة إن بدأ مع نشرة', 'Go back to the version before, if it began with a release'), B('أخبر العميل: ماذا، ومنذ متى', 'Tell the customer: what, and since when'), B('اكتب اختباراً يمنع عودته', 'Write a test that stops it from coming back')], B('انظر قبل أن تلمس، وأعد الخدمة قبل أن تصلح السبب، ثم اجعل الخطأ لا يعود. فالعودة إلى نسخة سليمة أسرع من إصلاح تحت الضغط.', 'Look before you touch, bring the service back before you repair the cause, and then stop the mistake from coming back. Going back to a good version is quicker than a repair under pressure.')),
    O(B('رتّب بناء المشروع كما نصحنا.', 'Put the building of the project in the order that we suggested.'), [B('رسم على ورقة', 'A drawing on paper'), B('القلب واختباراته، بلا شبكة', 'The heart and its tests, without a network'), B('الصورة و`compose.yaml`', 'The image and `compose.yaml`'), B('نشرة مكسورة عمداً', 'A release that is broken on purpose'), B('شخص آخر يشغّله', 'Somebody else runs it')], B('كل خطوة تقف على ما قبلها. فالخطأ في القلب يُكشف في ثانية هناك، وفي دقائق داخل Docker.', 'Each step stands on the one before. A mistake in the heart shows within a second there, and within minutes inside of Docker.'))
  ]
};
