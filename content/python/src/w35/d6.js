// Python week 35, day 6 — review of the week, the project (a delivery desk: two servers, two workers and three vans on one database, and ten trials that break things), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10, FastAPI 0.170.9 and 0.165: 80 tests, 132 changes on purpose, 22 wrong programs against play.py.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: مكتب التوصيل', 'Project: the delivery desk'),
  goal: B('تجمع أدوات الأسبوع في تطبيق يعمل فيه كثيرون في اللحظة نفسها: خادمان وعاملان وثلاث سيارات على قاعدة واحدة. ثم يعيش عشر تجارب من المتاعب: زر ضُغط عشر مرات، وعامل مات في المنتصف، وطابعة مريضة، وهاتف دخل نفقاً. ثم تختبر نفسك في الأسبوع كله.',
    'You put the tools of the week together into an app where many are at work at the same moment: two servers, two workers and three vans on one database. Then it lives through ten trials of trouble: a button that is pressed ten times, a worker that dies in the middle, a printer that is ill, and a phone in a tunnel. Then test yourself on the whole week.'),
  review: [
    B('القواعد في `desk.py`، والرموز عند الباب. إن ناداها سكربت وبقيت صحيحة، فهي في مكانها.', 'The rules are in `desk.py`, and the codes are at the door. If a script calls a rule and it is still right, it is in the right place.'),
    B('الإعدادات تُقرأ مرة واحدة قبل أول طلب، وتظهر أخطاؤها معاً. والاتصال لطلب واحد، ويعود في `finally`.', 'Settings are read once, before the first request, and their mistakes appear together. A connection is for one request, and goes back in a `finally`.'),
    B('كلمة السر بصمة بطيئة. والتصريح القصير يقرؤه الجميع ولا يُسحب، والطويل يعمل مرة واحدة. و«هل هذا له؟» جزء من البحث.', 'A password is a slow hash. A short pass can be read by anybody and cannot be taken back, and a long one works once. “Is it theirs?” is a part of the search.'),
    B('الوظيفة صف في معاملة الطرد نفسها، وتُعار لمدة، وقد تعمل مرتين: اجعل الثانية بلا ضرر.', 'A job is a row in the same transaction as the parcel. It is lent for a time, and it may run twice: make the second time harmless.'),
    B('من يتكلم؟ إن كان الخادم وحده فالجواب SSE، ولكل خبر رقم. والأخبار في جدول تراه كل الخوادم.', 'Who speaks? If it is only the server, the answer is SSE, with a number for each piece of news. The news is in a table that all servers can see.'),
    B('رقم لكل طلب، والزائر يُقرأ من اليمين، وسطران في الدفتر لكل فعل مهم. والجواب تزيد فيه ولا تبدّله.', 'A number for each request, the visitor is read from the right, and there are two rows in the audit for whatever matters. To an answer you add, and you do not replace.')
  ],
  project: B(`**مكتب التوصيل**. المتجر يُدخل طرداً فيُطبع له ملصق. والمكتب يضعه في سيارة. والسيارة تقول: سُلّم، أو عاد. وكل شاشة ترى الخبر في لحظته. عندك من الأيام الخمسة عشرة ملفات جاهزة ومجرّبة. والمطلوب اليوم ثلاثة تجمعها:

- \`desk.py\`: القواعد والخطوات، ولا كلمة فيه عن الويب.
- \`app.py\`: الباب، وفيه \`create_app(settings)\`.
- \`worker.py\`: يطبع الملصقات، ويكتب التقارير، ويقرأ رسائل السيارات.

الصعب هنا ليس أي قطعة وحدها، بل **ما يلتقي في اللحظة نفسها**: خادمان، وعاملان، وثلاث سيارات، وقاعدة واحدة. زر ضُغط عشر مرات، نصفها عند خادم ونصفها عند الآخر. وعامل مات بعد أن طُبع الملصق وقبل أن يكتبه. وهاتف دخل نفقاً ثم عاد، ويريد ما فاته.

ومعك \`play.py\`: يشغّل برامجك كلها، ويلعب دور الطابعة، ثم يكسر شيئاً في كل تجربة من عشر. لا يقرأ كودك، بل يسأل من الباب مثل أي زبون: **هل بقي الطرد واحداً؟ هل رأى متجر ما ليس له؟ هل ضاع خبر؟**

ضع \`play.py\` في مجلد جديد مع الملفات العشرة التي تحته في القائمة. وهو ينسخها مع ملفاتك إلى مجلد \`play\` ويعمل هناك، ويمسح هذا المجلد في كل مرة. ويحتاج إلى المنافذ 8411 و8412 و8413 و8414 و8419.

\`\`\`
uv add "fastapi[standard]" argon2-cffi pyjwt requests
uv add --dev pytest
\`\`\`

**القواعد:**

1. الطرد ووظيفة ملصقه وخبره: كلها معاً، أو لا شيء.
2. المتجر يرى ما هو له، وما لغيره \`404\` كأنه لم يكن. والمكتب يرى الكل، وهو وحده يرسل السيارات ويقرأ الدفتر.
3. الطرد \`waiting\`، ثم \`on the way\`، ثم \`delivered\` أو \`came back\`. والذي عاد قد يخرج من جديد. وكل انتقال آخر \`409\`.
4. الوظيفة قد تعمل مرتين، أو عند عاملين معاً. فلتكن الثانية بلا ضرر: ملصق واحد، وخبر واحد.
5. السيارة تتكلم عن طرودها فقط. ورسالة خاطئة لا توقف ما بعدها.
6. في الدفتر كل دخول وكل إرسال سيارة، نجح أو رُفض. ولا كلمة سر ولا تصريح ولا مفتاح في السجل. ولا يقرأ متجر في خطأ وظيفته عنواناً من شبكتنا.
7. طلب أكبر من مليون بايت يُرفض بـ \`413\`.

**الأبواب:**

| الطلب | لمن | الجواب |
|---|---|---|
| \`POST /sign-in\` مع \`{email, password}\` | للجميع | \`{access, refresh, seconds}\` |
| \`POST /renew\` مع \`{refresh}\` | لمن معه التصريح الطويل | الشكل نفسه |
| \`POST /sign-out\` مع \`{refresh}\` | له أيضاً | \`204\` |
| \`POST /parcels\` مع \`{city, grams}\` | للمتجر | \`201\` والطرد |
| \`GET /parcels?after=…&limit=…\` | للمتجر وللمكتب | قائمة طرود |
| \`GET /parcels/7\` | لمن يراه | الطرد |
| \`POST /parcels/7/van\` مع \`{van}\` | للمكتب | الطرد |
| \`POST /reports\` | للمتجر وللمكتب | \`202\` و\`{job}\`، وترويسة \`Location\` |
| \`GET /jobs/…\` | لمن طلبها | ما تعيده \`jobs.look\` |
| \`GET /audit\` | للمكتب | أسطر الدفتر، والأحدث أولاً |
| \`POST /vans/messages\` مع \`[{number, parcel, state}]\` | لسيارة معها \`X-Van-Key\` | \`202\` |
| \`GET /live\` | للمتجر وللمكتب | بث SSE من \`live.follow\` |
| \`GET /health\` | للجميع | \`{"ok": true}\` |

الطرد في كل جواب قاموس فيه \`id\` و\`shop\` و\`city\` و\`grams\` و\`state\` و\`van\` و\`label\` و\`job\`. وقد تأتي مع \`POST /parcels\` ترويسة \`Idempotency-Key\`: المفتاح نفسه يعيد الطرد نفسه، ومع طرد آخر يعيد \`409\`.

**وما يحتاج إليه \`play.py\` غير الأبواب، والباقي حر:**

- جدول اسمه \`parcel\` فيه \`id\` و\`city\` و\`label\`. ووظيفة الملصق نوعها \`label\`، ورقم الطرد في بياناتها. والأخبار نوعان: \`parcel\` حين تتغير الحالة، و\`label\` حين يصل الملصق.
- الطابعة خدمة لغيرنا: \`POST {DESK_PRINTER}/labels\` مع \`{"parcel": 7, "city": "Jeddah"}\` وترويسة \`Idempotency-Key\`. تجيب بـ \`201\` و\`{"label": "L-1"}\`.
- نتيجة التقرير فيها \`parcels\`: كم طرداً يراه من طلبه.
- في رسالة السيارة \`number\` هو عدّاد الهاتف: الرسالة نفسها تحمل الرقم نفسه مهما تكرر إرسالها.
- \`python worker.py\` يعمل حتى توقفه، وقد يبدأ قبل الخادم.

**وهنا فخ لا تراه في كودك:** أبقِ اتصالاً واحداً بالقاعدة مفتوحاً من بداية الخادم إلى نهايته. حين يُغلق آخر اتصال تمسح SQLite ملفين بجانب القاعدة، وإن كان عامل قد قُتل في تلك اللحظة رأيت \`disk I/O error\`.

**اعمل بهذا الترتيب:**

1. على ورقة: طريق طرد واحد من الزر إلى «سُلّم». عند كل سهم اسأل: ماذا لو انقطع التيار هنا؟ ومن غيري قد يكون هنا الآن؟
2. \`desk.py\` واختباراته بلا ويب: \`create\` و\`find\` و\`all_of\` و\`send_out\`.
3. \`app.py\`: الدخول والتجديد والخروج، ثم الطرود. ومعه \`worker.py\` قصير لا يعمل شيئاً بعد: يصنع الجداول ثم ينام في حلقة. وشغّل \`python play.py --until 3\`.
4. الوظائف والدفتر وباب إرسال السيارة، ثم \`--until 5\`.
5. \`worker.py\`: الملصق أولاً، وطابعته في الاختبار دالة من عندك. ثم التقرير، ثم \`--until 7\`.
6. البث، ثم \`--until 8\`.
7. رسائل السيارات، ثم \`python play.py\` كاملاً.

وحين تفشل تجربة، اكتب لها اختباراً صغيراً قبل أن تصلحها: \`play.py\` يقول ماذا حدث، والاختبار يقول أين.

**وإن أردت أكثر:** صفحة HTML واحدة للمكتب، فيها القائمة وزر الإرسال والخبر في لحظته. ستحتاج إلى كوكي، لأن \`EventSource\` لا يرسل \`Authorization\`: ارجع إلى آخر درس في اليوم الثاني.`,
`**The delivery desk**. A shop brings a parcel, and a label is printed for it. The desk puts it into a van. The van says: delivered, or came back. And each screen sees the news at once. You have ten files from the five days, ready and tested. Today we want the three that put them together:

- \`desk.py\`: the rules and the steps, without a word about the web.
- \`app.py\`: the door, with \`create_app(settings)\` in it.
- \`worker.py\`: it prints the labels, writes the reports, and reads the messages of the vans.

What is hard here is not any part on its own. It is **what meets at the same moment**: two servers, two workers, three vans, and one database. A button that is pressed ten times, half of them at one server and half at the other. A worker that died after the label was printed, and before it could write it down. A phone that went into a tunnel, came out again, and wants what it has missed.

You get \`play.py\`: it starts all of your programs, plays the printer, and breaks something in each of ten trials. It does not read your code. It asks at the door, like any customer: **is there still only one parcel? Has a shop seen what is not its own? Was any news lost?**

Put \`play.py\` into a new folder, with the ten files that are listed below it. It copies them and your own files into a folder \`play\` and works there, and it wipes that folder each time. It needs the ports 8411, 8412, 8413, 8414 and 8419.

\`\`\`
uv add "fastapi[standard]" argon2-cffi pyjwt requests
uv add --dev pytest
\`\`\`

**The rules:**

1. The parcel, the job for its label, and its news: all of them together, or nothing.
2. A shop sees what is its own, and the rest is a \`404\`, as if it had never been. The desk sees everything, and only the desk sends out vans and reads the audit.
3. A parcel is \`waiting\`, then \`on the way\`, and then \`delivered\` or \`came back\`. What came back may go out again. Any other step is a \`409\`.
4. A job may run twice, or at two workers at once. So let the second time be harmless: one label, and one piece of news.
5. A van speaks only about its own parcels. A wrong message does not stop those behind it.
6. Each sign-in and each van that is sent out is in the audit, whether it worked or was refused. No password, no pass and no key is in the log. And no shop reads an address of our network in the error of its job.
7. A request of more than a million bytes is refused with a \`413\`.

**The doors:**

| The request | For whom | The answer |
|---|---|---|
| \`POST /sign-in\` with \`{email, password}\` | everybody | \`{access, refresh, seconds}\` |
| \`POST /renew\` with \`{refresh}\` | whoever has the long pass | the same shape |
| \`POST /sign-out\` with \`{refresh}\` | the same | \`204\` |
| \`POST /parcels\` with \`{city, grams}\` | a shop | \`201\` and the parcel |
| \`GET /parcels?after=…&limit=…\` | shops and the desk | a list of parcels |
| \`GET /parcels/7\` | whoever may see it | the parcel |
| \`POST /parcels/7/van\` with \`{van}\` | the desk | the parcel |
| \`POST /reports\` | shops and the desk | \`202\` and \`{job}\`, with a header \`Location\` |
| \`GET /jobs/…\` | whoever asked for it | what \`jobs.look\` returns |
| \`GET /audit\` | the desk | the rows of the audit, the newest first |
| \`POST /vans/messages\` with \`[{number, parcel, state}]\` | a van with its \`X-Van-Key\` | \`202\` |
| \`GET /live\` | shops and the desk | an SSE stream from \`live.follow\` |
| \`GET /health\` | everybody | \`{"ok": true}\` |

In each answer a parcel is a dictionary with \`id\`, \`shop\`, \`city\`, \`grams\`, \`state\`, \`van\`, \`label\` and \`job\`. A \`POST /parcels\` may come with a header \`Idempotency-Key\`: the same key returns the same parcel, and with another parcel it gets a \`409\`.

**What else \`play.py\` needs, and the rest is free:**

- A table with the name \`parcel\` that has \`id\`, \`city\` and \`label\`. The job for a label is of the kind \`label\`, with the number of the parcel in its data. There are two kinds of news: \`parcel\` when the state changes, and \`label\` when the label has come.
- The printer is a service of somebody else: \`POST {DESK_PRINTER}/labels\` with \`{"parcel": 7, "city": "Jeddah"}\` and a header \`Idempotency-Key\`. It answers with a \`201\` and \`{"label": "L-1"}\`.
- The result of a report has \`parcels\`: how many of them the one who asked can see.
- In a message from a van, \`number\` is the counter of the phone: the same message has the same number, however often it is sent.
- \`python worker.py\` runs until you stop it, and it may start before the server.

**There is a trap that you cannot see in your code:** keep one connection to the database open, from the start of the server to its end. When the last connection closes, SQLite clears away two files next to the database. If a worker was killed at that moment, you see a \`disk I/O error\`.

**Work in this order:**

1. On paper: the way of a single parcel, from the button to “delivered”. At each arrow ask: what if the power fails here? And who else may be here now?
2. \`desk.py\` and its tests, without the web: \`create\`, \`find\`, \`all_of\` and \`send_out\`.
3. \`app.py\`: signing in, renewing and signing out, and then the parcels. Next to it goes a short \`worker.py\` that does nothing yet: it makes the tables, and then sleeps in a loop. Run \`python play.py --until 3\`.
4. The jobs, the audit, and the door that sends out a van. Then \`--until 5\`.
5. \`worker.py\`: the label first, and in the test its printer is a function of your own. Then the report, and then \`--until 7\`.
6. The stream, and then \`--until 8\`.
7. The messages of the vans, and then the whole of \`python play.py\`.

When a trial fails, write a small test for it before you repair it: \`play.py\` says what has happened, and the test says where.

**If you want more:** a single HTML page for the desk, with the list, the button that sends a van, and the news as it comes. You will need a cookie, as \`EventSource\` cannot send an \`Authorization\`: go back to the last lesson of day 2.`),
  data: `# ----- play.py -----
"""play.py: ten trials for your delivery desk. It runs two servers and your workers on one database, plays the label printer itself, and breaks things.
python play.py            only some trials: python play.py --until 3            (about two minutes for all)"""
import argparse
import base64
import json
import os
import shutil
import signal
import socket
import sqlite3
import subprocess
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import requests

HERE, PLAY = Path(__file__).resolve().parent, Path(__file__).resolve().parent / "play"
FILES = ["settings.py", "problems.py", "database.py", "auth.py", "jobs.py", "ingest.py", "live.py", "front.py", "audit.py", "desk.py", "app.py", "serve.py", "worker.py"]
ONE, TWO, THREE, PRINTER = 8411, 8412, 8413, 8419
SECRET, PASSWORD = "only-for-the-play-0123456789-abcdefghij", "correct horse battery"
PEOPLE = {"amal@shop.test": ("shop", "amal"), "badr@shop.test": ("shop", "badr"), "desk@desk.test": ("desk", None)}


# ----- the printer: a service of somebody else -----
class Printer(BaseHTTPRequestHandler):
    asked: list[tuple[str, str]] = []                              # (key, city) of each request
    answered: list[str] = []
    labels: dict[str, str] = {}                                    # key: label
    slow, ill = 0.0, False

    def do_POST(self) -> None:
        slow, body, key = Printer.slow, json.loads(self.rfile.read(int(self.headers["Content-Length"]))), self.headers.get("Idempotency-Key", "")
        Printer.asked.append((key, body["city"]))
        if Printer.ill or body["city"] == "Atlantis":
            return self.say(503 if Printer.ill else 400, {"error": "no"})
        label = Printer.labels.setdefault(key or f"none {len(Printer.asked)}", f"L-{len(Printer.labels) + 1}")
        time.sleep(slow)
        self.say(201, {"label": label})
        Printer.answered.append(key)

    def say(self, status: int, body: dict) -> None:
        text = json.dumps(body).encode()
        try:
            self.send_response(status)
            self.send_header("Content-Length", str(len(text)))
            self.end_headers()
            self.wfile.write(text)
        except OSError:
            pass                                                   # the worker is dead: that was the plan

    def log_message(self, *args: object) -> None: ...


# ----- your programs -----
def environment(**more: str) -> dict[str, str]:
    clean = {name: value for name, value in os.environ.items() if not name.startswith("DESK_")}
    return clean | {"DESK_DATABASE": "desk.sqlite", "DESK_TOKEN_SECRET": SECRET, "DESK_PRINTER": f"http://127.0.0.1:{PRINTER}", "PYTHONUTF8": "1"} | more


class Program:
    def __init__(self, *command: str, log: str, **more: str) -> None:
        self.log = open(PLAY / log, "a", encoding="utf-8")
        self.run = subprocess.Popen([sys.executable, *command], cwd=PLAY, env=environment(**more), stdout=self.log, stderr=self.log, creationflags=getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0))

    def please_stop(self, seconds: float) -> bool:
        """What the server of a real company gets at each release: a polite signal, and a few seconds."""
        self.run.send_signal(getattr(signal, "CTRL_BREAK_EVENT", signal.SIGTERM))
        try:
            self.run.wait(seconds)
        except subprocess.TimeoutExpired:
            return False
        return True

    def kill(self) -> None:
        self.run.kill()
        self.run.wait()
        self.log.close()


def server(port: int, **more: str) -> Program:
    program = Program("serve.py", "--port", str(port), log=f"server {port}.log", **more)
    for _ in range(300):
        with socket.socket() as line:
            if line.connect_ex(("127.0.0.1", port)) == 0:
                return program
        if program.run.poll() is not None:
            break
        time.sleep(0.1)
    program.kill()
    raise SystemExit(f"\\nyour server does not start. See play/server {port}.log")


def worker() -> Program:
    return Program("worker.py", log="worker.log")


class Trial:
    def __init__(self) -> None:
        self.wrong: list[str] = []

    def check(self, right: bool, message: str) -> None:
        if not right:
            self.wrong.append(message)


def call(method: str, path: str, token: str = "", port: int = ONE, **more) -> requests.Response:
    headers = ({"Authorization": f"Bearer {token}"} if token else {}) | more.pop("headers", {})
    return requests.request(method, f"http://127.0.0.1:{port}{path}", headers=headers, timeout=20, **more)


def sign_in(email: str, password: str = PASSWORD, port: int = ONE) -> dict:
    answer = call("POST", "/sign-in", port=port, json={"email": email, "password": password})
    return answer.json() if answer.status_code == 200 else {"access": "", "refresh": ""}


def ask(sql: str, *values: object) -> list[tuple]:
    db = sqlite3.connect(PLAY / "desk.sqlite", timeout=10)
    try:
        with db:
            return db.execute(sql, values).fetchall()
    finally:
        db.close()


def until(question, seconds: float = 15) -> bool:
    end = time.monotonic() + seconds
    while time.monotonic() < end:
        if question():
            return True
        time.sleep(0.1)
    return False


def bring(token: str, city: str = "Jeddah", grams: int = 500, key: str | None = None, port: int = ONE) -> requests.Response:
    return call("POST", "/parcels", token, port, json={"city": city, "grams": grams}, headers={"Idempotency-Key": key} if key else {})


def busy() -> int:
    return ask("SELECT count(*) FROM job WHERE state IN ('new', 'running')")[0][0]


def time_passes(seconds: float) -> None:
    """We do not wait. We move what is written in the table."""
    ask("UPDATE job SET due = due - ?, lease_until = lease_until - ?", seconds, seconds)


def at_once(calls: list) -> list[requests.Response]:
    """Sends all of them while the database can be read and not written. So a program that looks first, and writes later, has looked by now: and all of them saw the same."""
    lock = sqlite3.connect(PLAY / "desk.sqlite", timeout=10, isolation_level=None)
    lock.execute("BEGIN IMMEDIATE")
    with ThreadPoolExecutor(len(calls)) as pool:
        answers = [pool.submit(one) for one in calls]
        time.sleep(1)
        lock.execute("ROLLBACK")
        lock.close()
        return [answer.result() for answer in answers]


class Listener(threading.Thread):
    def __init__(self, token: str, port: int, seen: str | None = None) -> None:
        super().__init__(daemon=True)
        self.events: list[tuple[str, str, dict]] = []
        self.answer = call("GET", "/live", token, port, stream=True, headers={"Last-Event-ID": seen} if seen else {})
        self.ended = False
        self.start()

    def run(self) -> None:
        event: dict[str, str] = {}
        try:
            for line in self.answer.iter_lines(chunk_size=1, decode_unicode=True):
                name, _, value = line.partition(": ")
                if line and name:
                    event[name] = value
                elif not line:
                    if "data" in event:
                        self.events.append((event.get("id", ""), event.get("event", ""), json.loads(event["data"])))
                    event = {}
        except (requests.RequestException, AttributeError, ValueError, OSError):
            pass
        self.ended = True

    def stop(self) -> None:
        self.answer.raw.close() if not self.ended else None


def trials():
    sys.path.insert(0, str(PLAY))

    yield "1. how your programs start"
    trial = Trial()
    for name, value, tell in (("DESK_TOKEN_SECRET", "", "DESK_TOKEN_SECRET"), ("DESK_TOKEN_SECRET", "short-one", "DESK_TOKEN_SECRET"), ("DESK_ACCESS_SECONDS", "a day", "DESK_ACCESS_SECONDS")):
        try:
            run = subprocess.run([sys.executable, "serve.py", "--port", str(THREE)], cwd=PLAY, env=environment(**{name: value}), capture_output=True, text=True, encoding="utf-8", timeout=30)
        except subprocess.TimeoutExpired:
            trial.check(False, f"your server starts with {name}={value!r}")
            continue
        trial.check(run.returncode != 0 and tell in run.stderr + run.stdout, f"with {name}={value!r}, your server does not say what is wrong")
        trial.check("Traceback" not in run.stderr, f"with {name}={value!r}, a person gets a traceback, and not a sentence")
        trial.check(SECRET not in run.stderr + run.stdout and "short-one" not in run.stderr + run.stdout, "the secret is on the screen")
    early = worker()                                               # nobody has promised that a server starts first
    until(lambda: (PLAY / "desk.sqlite").exists() or early.run.poll() is not None, 30)
    until(lambda: early.run.poll() is not None, 3)                 # it has found an empty database. Does it live?
    trial.check(early.run.poll() is None, "your worker started before the server, and fell. See play/worker.log")
    early.kill()
    yield trial

    Printer.asked, Printer.labels = [], {}
    printer = ThreadingHTTPServer(("127.0.0.1", PRINTER), Printer)
    threading.Thread(target=printer.serve_forever, daemon=True).start()
    programs = [server(ONE), server(TWO)]
    import auth                                                    # your own tools, to put people and vans into the database
    import database
    import ingest
    db = database.connect(PLAY / "desk.sqlite")
    for email, (role, shop) in PEOPLE.items():
        auth.add_person(db, email, PASSWORD, role, shop)
    keys = {name: ingest.add_device(db, name) for name in ("van 1", "van 2", "van 3")}
    db.close()

    try:
        yield "2. who are you?"
        trial = Trial()
        good = sign_in("Amal@shop.test ")
        trial.check(bool(good["access"]), "amal cannot sign in")
        answers, times = {}, {"amal@shop.test": [], "nobody@shop.test": []}
        for _ in range(6):                                         # in turns, and then the quickest of each: so a busy computer changes nothing
            for email in times:
                began = time.perf_counter()
                answer = call("POST", "/sign-in", json={"email": email, "password": "wrong"})
                times[email].append(time.perf_counter() - began)
                answers[email] = (answer.status_code, {name: value for name, value in answer.json().items() if name != "request"})
        trial.check(answers["amal@shop.test"][0] == 401, f"a wrong password gets {answers['amal@shop.test'][0]}")
        trial.check(answers["amal@shop.test"] == answers["nobody@shop.test"], "the answer tells a stranger which emails are ours")
        slow, fast = (min(times[email]) for email in times)
        trial.check(fast > slow * 0.4, f"{slow * 1000:.0f} ms for an email of ours and {fast * 1000:.0f} ms for a strange one: that tells it, too")
        from settings import Settings
        settings = Settings(database="desk.sqlite", token_secret=SECRET)
        amal = auth.Who(1, "shop", "amal")
        head, body, signature = good["access"].split(".") if good["access"].count(".") == 2 else ("", "", "")
        turn = lambda value: base64.urlsafe_b64encode(json.dumps(value).encode()).decode().rstrip("=")
        claims = json.loads(base64.urlsafe_b64decode(body + "=" * (-len(body) % 4))) if body else {}
        for what, token in {"no pass": "", "a pass that ran out": auth.make_pass(amal, settings, time.time() - 5000), "a pass that says role = desk now": f"{head}.{turn(claims | {'role': 'desk', 'shop': None})}.{signature}",
                            "a pass without a signature": f"{turn({'alg': 'none', 'typ': 'JWT'})}.{body}.", "a pass that somebody else has signed": auth.make_pass(amal, Settings(database="x", token_secret="another-secret-of-more-than-32-letters"), time.time())}.items():
            trial.check((status := call("GET", "/parcels", token).status_code) == 401, f"{what} gets {status}, and not 401")
        trial.check(call("GET", "/parcels", good["access"]).status_code == 200, "a good pass is refused")
        everything = json.dumps([ask(f"SELECT * FROM {name}") for (name,) in ask("SELECT name FROM sqlite_schema WHERE type = 'table' AND name NOT LIKE 'sqlite%'")])
        trial.check(PASSWORD not in everything and good["refresh"] not in everything, "a password or a long pass can be read in the database")
        yield trial

        yield "3. a long pass works once"
        trial = Trial()
        first, other = sign_in("amal@shop.test"), sign_in("amal@shop.test")
        renew = lambda token, port=ONE: call("POST", "/renew", port=port, json={"refresh": token})
        second = renew(first["refresh"])
        trial.check(second.status_code == 200 and call("GET", "/parcels", second.json()["access"]).status_code == 200, "renewing does not work")
        trial.check(renew(first["refresh"]).status_code == 401, "the same long pass works twice")
        trial.check(second.status_code != 200 or renew(second.json()["refresh"]).status_code == 401, "a used pass has come back, and the thief may go on renewing")
        third = renew(other["refresh"])
        trial.check(third.status_code == 200, "the other device of the same person was thrown out, too")
        if third.status_code == 200:
            call("POST", "/sign-out", json={"refresh": third.json()["refresh"]})
            trial.check(renew(third.json()["refresh"]).status_code == 401, "after signing out, the long pass still works")
        token = sign_in("badr@shop.test")["refresh"]
        right = sum(answer.status_code == 200 for answer in at_once([lambda port=port: renew(token, port) for port in (ONE, TWO) * 4]))
        trial.check(right == 1, f"eight requests at the same moment with one long pass, and {right} of them worked")
        yield trial

        amal, badr, desk = (sign_in(email)["access"] for email in PEOPLE)

        yield "4. it is not yours"
        trial = Trial()
        mine = bring(amal).json()
        yours = bring(badr, "Abha").json()
        for path in (f"/parcels/{mine['id']}", f"/jobs/{mine['job']}"):
            trial.check(call("GET", path, amal).status_code == 200, f"amal cannot see {path.split('/')[1]} of their own")
            trial.check((status := call("GET", path, badr).status_code) == 404, f"badr asks for something of amal in {path.split('/')[1]} and gets {status}, and not 404")
        trial.check([one["id"] for one in call("GET", "/parcels", badr).json()] == [yours["id"]], "the list of badr is not the list of badr")
        trial.check(len(call("GET", "/parcels", desk).json()) == 2, "the desk does not see all of the parcels")
        trial.check(call("POST", f"/parcels/{mine['id']}/van", amal, json={"van": "van 1"}).status_code == 403, "a shop can send out a van")
        trial.check(call("GET", "/audit", amal).status_code == 403, "a shop can read the audit")
        yield trial

        yield "5. the button that is pressed ten times"
        trial = Trial()
        answers = at_once([lambda port=port: bring(amal, "Taif", 900, "order-77", port) for port in (ONE, TWO) * 5])
        trial.check({answer.status_code for answer in answers} <= {200, 201}, f"the answers are {sorted({answer.status_code for answer in answers})}")
        trial.check(len({answer.json().get("id") for answer in answers}) == 1 and ask("SELECT count(*) FROM parcel WHERE city = 'Taif'") == [(1,)], "there is more than one parcel")
        trial.check(ask("SELECT count(*) FROM job WHERE kind = 'label' AND data LIKE ?", f'%{answers[0].json().get("id")}%')[0][0] == 1, "there is more than one job for its label")
        trial.check((status := bring(amal, "Hail", 900, "order-77").status_code) == 409, f"the same key for another parcel gets {status}, and not 409")
        trial.check(bring(badr, "Taif", 900, "order-77").json().get("shop") == "badr", "the key of amal has met the key of badr")
        yield trial

        yield "6. the worker dies in the middle"
        trial = Trial()
        Printer.slow = 4
        first = worker()
        trial.check(until(lambda: Printer.asked), "your worker does not ask the printer")
        first.kill()
        Printer.slow = 0
        trial.check(ask("SELECT count(*) FROM job WHERE state = 'running'") == [(1,)], "after the crash, no job is marked as running")
        time_passes(3600)
        programs += [worker(), worker()]
        trial.check(until(lambda: busy() == 0, 30), f"{busy()} jobs were never done")
        cities = [city for _, city in Printer.asked]
        trial.check(len(Printer.labels) == len({key for key, _ in Printer.asked}) == 4, f"4 parcels, and {len(Printer.labels)} labels were printed")
        trial.check(len(cities) == 5, f"5 questions to the printer were enough, and there were {len(cities)}")
        trial.check(all(label for (label,) in ask("SELECT label FROM parcel")), "a parcel has no label")
        told = lambda: ask("SELECT count(*) FROM event WHERE kind = 'label'")[0][0]
        before, asked, Printer.slow = told(), len(Printer.asked), 4
        bring(amal, "Qatif")
        until(lambda: len(Printer.asked) > asked)                  # now one worker waits for the printer. It is not dead, it is slow
        Printer.slow = 0
        time_passes(3600)                                          # its lease has run out, and the other one does the job
        until(lambda: busy() == 0, 10)
        until(lambda: len(Printer.answered) == len(Printer.asked), 10)
        time.sleep(1)                                              # and now the slow one has its answer, too
        trial.check(told() == before + 1, f"a slow worker and a quick one had the same job, and the news of its label came {told() - before} times")
        yield trial

        yield "7. the printer is ill, and one parcel is poison"
        trial = Trial()
        Printer.ill, before = True, len(Printer.asked)
        good = [bring(amal, "Yanbu").json() for _ in range(3)]
        poison = bring(amal, "Atlantis").json()
        until(lambda: len(Printer.asked) >= before + 4, 10)
        time.sleep(2)
        trial.check(len(Printer.asked) == before + 4, f"four jobs, and {len(Printer.asked) - before} questions within two seconds: give the printer some air")
        Printer.ill = False
        for _ in range(4):
            time_passes(3600)
            until(lambda: ask("SELECT count(*) FROM job WHERE state = 'running' OR (state = 'new' AND due < ?)", time.time()) == [(0,)], 10)
        states = [call("GET", f"/jobs/{one['job']}", amal).json() for one in good]
        trial.check([one["state"] for one in states] == ["done"] * 3, f"the good jobs are {[one['state'] for one in states]}")
        bad = call("GET", f"/jobs/{poison['job']}", amal).json()
        trial.check(bad["state"] == "failed" and bool(bad["error"]), f"the job that can never work is “{bad['state']}”, error: {bad['error']}")
        trial.check(str(PRINTER) not in str(bad["error"]), f"a shop can read where your printer is: {str(bad['error'])[:90]}")
        trial.check((tries := sum(city == "Atlantis" for _, city in Printer.asked)) <= 3, f"it was tried {tries} times")
        report = call("POST", "/reports", amal)
        trial.check(report.status_code == 202 and "/jobs/" in report.headers.get("Location", ""), "a report is not a 202 with a Location")
        trial.check(until(lambda: (call("GET", report.headers.get("Location", "/"), amal).json().get("result") or {}).get("parcels") == 7, 10), "the report does not come, or does not have 7 parcels")
        yield trial

        yield "8. the page that knows by itself"
        trial = Trial()
        listen, stranger = Listener(amal, ONE), Listener(badr, ONE)
        time.sleep(1)
        number = bring(amal, "Jazan", port=TWO).json()["id"]
        trial.check(until(lambda: len(listen.events) >= 2, 5), f"a parcel at the second server makes two events (waiting, label), and a listener at the first got {len(listen.events)}")
        trial.check(not stranger.events, "badr hears about the parcels of amal")
        listen.stop()
        stranger.stop()
        seen = listen.events[-1][0] if listen.events else "0"
        for _ in range(5):
            bring(amal, "Najran")
        until(lambda: busy() == 0)
        should = [str(number) for (number,) in ask("SELECT id FROM event WHERE shop = 'amal' AND id > ? ORDER BY id", int(seen or 0))]
        again = Listener(amal, TWO, seen)
        until(lambda: len(again.events) >= len(should), 5)
        time.sleep(0.5)
        trial.check([number for number, _, _ in again.events] == should, f"after a break, {len(should)} events were missed, and {len(again.events)} came")
        again.stop()
        short = server(THREE, DESK_ACCESS_SECONDS="2", DESK_PROXIES="127.0.0.0/8, 10.0.0.0/8")
        programs.append(short)
        ends = Listener(sign_in("amal@shop.test", port=THREE)["access"], THREE)
        trial.check(until(lambda: ends.ended, 8), "the pass has run out, and the stream goes on")
        old = server(THREE + 1)
        ends = Listener(amal, THREE + 1)
        time.sleep(0.5)
        trial.check(old.please_stop(12), "a new version comes, and the old server does not stop as long as somebody listens")
        old.kill()
        yield trial

        yield "9. three vans, and bad reception"
        trial = Trial()
        ids = [bring(amal, "Tabuk").json()["id"] for _ in range(6)]
        for number, van in zip(ids, ("van 1", "van 1", "van 1", "van 2", "van 2", "van 2")):
            call("POST", f"/parcels/{number}/van", desk, json={"van": van})
        until(lambda: busy() == 0)
        for program in programs[2:4]:
            program.kill()
        send = lambda van, messages: call("POST", "/vans/messages", json=messages, headers={"X-Van-Key": keys.get(van, van)})
        batch = [{"number": 1, "parcel": ids[0], "state": "delivered"}, {"number": 2, "parcel": ids[3], "state": "delivered"}, {"number": 3, "parcel": ids[0], "state": "came back"}, {"number": 4, "parcel": ids[1], "state": "came back"}]
        batch += [{"number": n, "parcel": 99999, "state": "delivered"} for n in range(5, 300)] + [{"number": 300, "parcel": ids[2], "state": "delivered"}]
        began = time.perf_counter()
        answer = send("van 1", batch)
        trial.check(answer.status_code == 202 and time.perf_counter() - began < 2, f"300 messages, no worker: {answer.status_code} after {time.perf_counter() - began:.1f} s")
        trial.check(ask("SELECT count(*) FROM message") == [(300,)], "the messages were not stored before the answer")
        send("van 1", batch)
        trial.check(ask("SELECT count(*) FROM message") == [(300,)], "the same messages came again, and were stored again")
        programs[2:4] = [worker(), worker()]
        until(lambda: busy() == 0)
        now = [call("GET", f"/parcels/{number}", desk).json()["state"] for number in ids]
        trial.check(now == ["delivered", "came back", "delivered", "on the way", "on the way", "on the way"], f"the parcels are {now}")
        call("POST", f"/parcels/{ids[1]}/van", desk, json={"van": "van 1"})    # it came back, and goes out again
        picture = lambda: {number: [*row] for number, *row in ask("SELECT parcel.id, parcel.label, (SELECT count(*) FROM event) FROM parcel") } | {f"state of {number}": call("GET", f"/parcels/{number}", desk).json()["state"] for number in ids}
        before = picture()
        ask("UPDATE job SET state = 'new', tries = 0, due = 0 WHERE state = 'done'")      # as if each worker had died after its work, and before it could say so
        until(lambda: busy() == 0, 30)
        after = picture()
        trial.check(after == before, f"all jobs ran a second time, and it was not harmless: {[(name, before[name], after[name]) for name in before if before[name] != after[name]][-1:]}")
        trial.check(send("van_guessed", batch[:1]).status_code == 401, "a guessed key opens the door")
        trial.check((status := requests.post(f"http://127.0.0.1:{ONE}/vans/messages", data=b"[" + b" " * 3_000_000 + b"]", headers={"X-Van-Key": keys["van 1"], "Content-Type": "application/json"}, timeout=20).status_code) == 413, f"3 megabytes in one request get {status}, and not 413")
        trial.check(call("POST", "/vans/messages", amal, json=batch[:1]).status_code == 401, "a person can speak as a van")
        ask("UPDATE device SET stopped = 1 WHERE name = 'van 3'")
        trial.check(send("van 3", batch[:1]).status_code == 401 and send("van 2", [{"number": 1, "parcel": ids[3], "state": "delivered"}]).status_code == 202, "van 3 was stolen: stop its key, and only that one")
        yield trial

        yield "10. what is written down"
        trial = Trial()
        answer = call("GET", "/parcels/99999", desk, headers={"X-Request-ID": "from-the-play-0001", "X-Forwarded-For": "6.6.6.6"})
        trial.check(answer.headers.get("X-Request-ID") == "from-the-play-0001" == answer.json().get("request"), "the number of the request is not in the header and in the error")
        trial.check(answer.headers.get("Content-Type", "").startswith("application/problem+json") and answer.json().get("status") == 404, "an error is not application/problem+json with a status")
        call("GET", "/parcels", sign_in("desk@desk.test", port=THREE)["access"], THREE, headers={"X-Request-ID": "from-the-play-0002", "X-Forwarded-For": "6.6.6.6, 203.0.113.9, 10.0.0.7"})
        time.sleep(0.5)
        logs = {port: (PLAY / f"server {port}.log").read_text(encoding="utf-8") for port in (ONE, TWO, THREE)}
        lines = {number: next((json.loads(line) for line in logs[port].splitlines() if number in line and line.startswith("{")), {}) for number, port in (("from-the-play-0001", ONE), ("from-the-play-0002", THREE))}
        trial.check(lines["from-the-play-0001"].get("visitor") == "127.0.0.1", f"anybody can write X-Forwarded-For, and you believed it: {lines['from-the-play-0001'].get('visitor')}")
        trial.check(lines["from-the-play-0002"].get("visitor") == "203.0.113.9", f"behind our own proxies the visitor is 203.0.113.9, and your log says {lines['from-the-play-0002'].get('visitor')}")
        trial.check(not any(secret in text for text in logs.values() for secret in (PASSWORD, SECRET, amal, *keys.values())), "a password, a pass or a key is in the log")
        call("POST", f"/parcels/{ids[0]}/van", desk, json={"van": "van 1"}, headers={"X-Request-ID": "from-the-play-0003"})
        rows = [(one["phase"], one["why"]) for one in reversed(call("GET", "/audit", desk).json()) if one["request"] == "from-the-play-0003"]
        trial.check([phase for phase, _ in rows] == ["asked", "refused"] and bool(rows[1][1]), f"a delivered parcel cannot be sent out again, and the audit says {rows}")
        for sql in ("DELETE FROM audit", "UPDATE audit SET who = 'nobody'"):
            try:
                ask(sql)
                trial.check(False, f"{sql}: the audit can be changed")
            except sqlite3.Error:
                pass
        yield trial
    finally:
        for program in programs:
            program.kill()
        printer.shutdown()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--until", type=int, default=10)
    last = parser.parse_args().until
    for port in (ONE, TWO, THREE, THREE + 1, PRINTER):
        with socket.socket() as line:
            if line.connect_ex(("127.0.0.1", port)) == 0:
                raise SystemExit(f"Something runs on port {port}. Stop it first: I start all of it myself.")
    missing = [name for name in FILES if not (HERE / name).exists()]
    if missing:
        raise SystemExit(f"Not here yet: {', '.join(missing)}")
    shutil.rmtree(PLAY, ignore_errors=True)
    PLAY.mkdir()
    for name in FILES:
        shutil.copy(HERE / name, PLAY)
    good, steps = 0, trials()
    for number, title in enumerate(steps, 1):
        print(f"{title:50}", end="", flush=True)
        trial = next(steps)
        good += not trial.wrong
        print("good" if not trial.wrong else "not yet")
        for line in trial.wrong[:4]:
            print("      ", line)
        if number == last:
            break
    steps.close()
    print(f"\\n{good} of {number} trials")
    raise SystemExit(good != number)

# settings.py: copy the one of day 1
# problems.py: copy the one of day 1
# database.py: copy the one of day 1
# auth.py: copy the one of day 2
# jobs.py: copy the one of day 3
# ingest.py: copy the one of day 3
# live.py: copy the one of day 4
# front.py: copy the one of day 5
# audit.py: copy the one of day 5
# serve.py: copy the one of day 5
# commands
python play.py
# expected answers
1. how your programs start                        good
2. who are you?                                   good
3. a long pass works once                         good
4. it is not yours                                good
5. the button that is pressed ten times           good
6. the worker dies in the middle                  good
7. the printer is ill, and one parcel is poison   good
8. the page that knows by itself                  good
9. three vans, and bad reception                  good
10. what is written down                          good

10 of 10 trials`,
  doneIf: [
    B('`play.py` يقول `10 of 10 trials`.', '`play.py` says `10 of 10 trials`.'),
    B('شغّلت الخادم والعامل بلا طابعة، وأدخلت طرداً: وصل الجواب فوراً، وبعد نحو دقيقة قال `/jobs/…` إنها `failed`. ورأى المكتب السبب، ولم يره المتجر.', 'You ran the server and the worker without a printer, and brought a parcel: the answer came at once, and after about a minute `/jobs/…` said `failed`. The desk saw the reason, and the shop did not.'),
    B('اختبارات `desk.py` و`app.py` تعمل بلا خادم وبلا طابعة، في ثوانٍ.', 'The tests of `desk.py` and `app.py` need no server and no printer, and take seconds.'),
    B('دخلت باسم متجر وبدّلت الرقم في الرابط: طرد غيرك وطرد لا وجود له يعطيان الجواب نفسه.', 'You signed in as a shop and changed the number in the address: the parcel of somebody else and a parcel that never was get the same answer.'),
    B('بحثت في ملفات `play/*.log` عن `correct horse` وعن `van_`، فلم تجد شيئاً.', 'You looked for `correct horse` and for `van_` in the files `play/*.log`, and found nothing.'),
    B('قرأ شخص آخر `/audit` بعد أن لعبت، وعرف منه من أرسل كل سيارة، وما الذي رُفض ولماذا.', 'Somebody else has read `/audit` after you had played, and knew who had sent out each van, and what was refused and why.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 80 اختباراً في أقل من دقيقة، ثم \`play.py\` كاملاً: 10 تجارب من 10. ثم غيّرنا الكود عمداً 132 مرة، في ملفات الحل الثلاثة وفي أدوات الأسبوع، وكشفت الاختبارات كل تغيير. وجرّبنا أيضاً 22 برنامجاً خاطئاً أمام \`play.py\`، فلم ينجح واحد منها.

**اقرأه بهذا الترتيب:** \`create\` في \`desk.py\` أولاً، ففيها الطرد ووظيفته وخبره في معاملة واحدة. ثم \`find\`، ثم \`_move\`. ثم \`label\` و\`van_says\`، وهما ما يفعله العامل. وبعد \`desk.py\` اقرأ \`app.py\`، ثم \`worker.py\`، ثم \`tests/test_desk.py\`. أما \`tests/test_tools.py\` فيحرس أدوات الأيام الماضية: شغّله حين تغيّر واحدة منها.

ولاحظ:

- **لا كلمة عن الويب في \`desk.py\`.** يناديه الباب، ويناديه العامل، وتناديه الاختبارات مباشرة. ولا يعرف أحد منهم هناك ما هو \`404\`.
- **\`find\` تسأل «لمن هو؟» داخل البحث.** طرد غيرك وطرد لا وجود له يخرجان من السطر نفسه، فجوابهما واحد. وحتى \`send_out\` تمر منها.
- **كل كتابة تأخذ القفل أولاً، ثم تنظر.** فعشر ضغطات عند خادمين تقف في صف واحد، والثانية تجد ما كتبته الأولى.
- **\`_move\` وحدها تغيّر الحالة، وهي التي تكتب الخبر.** لا طريق إلى حالة جديدة بلا خبر.
- **الطابعة تُسأل خارج المعاملة.** ثم يُكتب جوابها بشرط في الجملة نفسها: \`WHERE label IS NULL\`. من وصل ثانياً لا يكتب، ولا يخبر أحداً.
- **في \`van_says\` العلامة والحركة معاً.** \`handled\` تُكتب في المعاملة التي يتحرك فيها الطرد. فإن عملت الوظيفة مرة ثانية وجدت الرسائل معلّمة وتركتها.
- **الخادم والعامل يصنعان الجداول، كل منهما.** لا أحد يضمن من يبدأ أولاً.
- **المتجر يعرف أن وظيفته لم تنجح، والمكتب يعرف لماذا.** ففي نص الخطأ عنوان طابعتنا.

**وما لم نره حتى لعبنا به.** كانت الاختبارات كلها ناجحة، وكان \`play.py\` يقول 10 من 10. ثم جلسنا نستعمل البرنامج بأيدينا، فوجدنا ستة عيوب في حلنا نحن:

1. شغّلنا العامل قبل الخادم، فسقط: \`no such table: job\`.
2. شغّلنا أربعة برامج في اللحظة نفسها على ملف جديد، وأعدنا ذلك مرات، فكان يسقط واحد أحياناً: \`database is locked\`. سطر \`WAL\` يغيّر الملف نفسه في المرة الأولى، ولا ينتظر مهما كان \`timeout\`. لذلك تحاول \`connect\` أكثر من مرة.
3. طابعة بطيئة: انتهت إعارة العامل الأول، فأخذ الثاني وظيفته. كان الملصق واحداً، لكن الخبر جاء مرتين.
4. وظيفة سيارة عملت مرة ثانية بعد أن خرج الطرد من جديد، فأعادته رسالة قديمة.
5. سيارة سُرق هاتفها فأوقفنا مفتاحها، وظل المكتب يستطيع أن يضع فيها الطرود.
6. سأل متجر عن وظيفته الفاشلة، فقرأ عنوان الطابعة في شبكتنا.

كتبنا لكل واحد اختباراً يفشل، ثم أصلحناه. والدرس: الاختبارات تعرف ما خطر لك فقط. فحين تنجح كلها، اجلس نصف ساعة والعب ببرنامجك كأنك تريد كسره.

**من البرامج الخاطئة، وما قاله \`play.py\` فيها:**

- **ينظر إلى التصريح الطويل، ثم يعلّمه مستعملاً.** ثمانية طلبات في اللحظة نفسها بتصريح واحد، ونجحت الثمانية.
- **يجيب فوراً إن كان البريد غريباً.** 104 أجزاء من ألف من الثانية لبريد نعرفه، و13 لبريد لا نعرفه. من يقيس الوقت يعرف من له حساب عندنا.
- **لا يعطي الطابعة رقم الوظيفة.** مات العامل بعد الطباعة وقبل الكتابة، فصار عندنا 4 طرود و5 ملصقات.
- **يعيد المحاولة في الحال.** أربع وظائف سألت الطابعة المريضة 12 مرة في ثانيتين.
- **يبدأ قناة الأخبار من الآن دائماً.** انقطعت الشاشة لحظة، ففاتتها عشرة أخبار، ولم تعرف أن شيئاً فاتها.
- **يعطي المتجر نص الخطأ كما هو.** قرأ المتجر \`http://127.0.0.1:8419/labels\`، وهو عنوان طابعتنا.
- **يصدّق \`X-Forwarded-For\` من أي أحد.** كتب السجل أن الطلب جاء من \`6.6.6.6\`، وكل ما فعله الزائر سطر واحد في طلبه.

والبرنامج الأول نجح في البداية! كانت الطلبات الثمانية تصل واحداً بعد الآخر، فلا يظهر العيب. فصار \`play.py\` يمسك القاعدة ثانية كاملة، حتى تقف الثمانية معاً على الباب. ومرة قال \`play.py\` «ليس بعد» لبرنامج سليم، لأن الجهاز كان مشغولاً حين قاس وقت كلمة السر. الآن يقيس ست مرات بالتناوب ويأخذ الأسرع. فمن يكتب تجربة عليه أن يجرّب التجربة نفسها.

**ما ليس فيه:** لا حدّ لعدد مرات تجربة كلمة السر، وهذا في الأسبوع 44. ولا يمكن حذف طرد أو تعديله. وكل مستمع يسأل القاعدة كل 0.3 ثانية: هذا جيد لعشرات الشاشات، لا لآلاف. وجدول الأخبار يكبر إلى الأبد، فاحذف منه ما مر عليه أسبوع. وSQLite ملف على جهاز واحد: حين يصير خادماك على جهازين تحتاج إلى PostgreSQL. وأي عمود جديد بعد اليوم الأول يحتاج إلى ترحيل، كما في الأسبوع 30.`,
`The solution below was tried as it is: 80 tests in less than a minute, and then the whole of \`play.py\`: 10 trials of 10. Then we changed the code on purpose 132 times, in the three files of the solution and in the tools of the week, and the tests found each change. We also tried 22 wrong programs against \`play.py\`, and not one of them got through.

**Read it in this order:** \`create\` in \`desk.py\` first, as it has the parcel, its job and its news in one transaction. Then \`find\`, and then \`_move\`. Then \`label\` and \`van_says\`, which are what the worker does. After \`desk.py\` read \`app.py\`, then \`worker.py\`, and then \`tests/test_desk.py\`. The file \`tests/test_tools.py\` guards the tools of the days before: run it when you change one of them.

Notice:

- **There is not a word about the web in \`desk.py\`.** The door calls it, the worker calls it, and the tests call it directly. In there, nobody knows what a \`404\` is.
- **\`find\` asks “whose is it?” inside of the search.** The parcel of somebody else and a parcel that never was come out of the same line, so they get the same answer. Even \`send_out\` goes through it.
- **Whoever writes takes the lock first, and then looks.** So ten presses at two servers stand in one line, and the second finds what the first has written.
- **Only \`_move\` changes a state, and it also writes the news.** There is no way to a new state without the news.
- **The printer is asked outside of the transaction.** Then its answer is written with a condition in the same sentence: \`WHERE label IS NULL\`. Whoever comes second writes nothing, and tells nobody.
- **In \`van_says\` the mark and the move go together.** \`handled\` is written in the transaction in which the parcel moves. If the job runs a second time, it finds the messages marked and leaves them alone.
- **The server and the worker both make the tables.** Nobody can promise which of them starts first.
- **The shop knows that its job has not worked, and the desk knows why.** The text of the error has the address of our printer in it.

**What we did not see until we played with it.** All of the tests were good, and \`play.py\` said 10 of 10. Then we sat down and used the program by hand, and found six faults in our own solution:

1. We started the worker before the server, and it fell: \`no such table: job\`.
2. We started four programs at the same moment on a new file, again and again, and now and then one of them fell: \`database is locked\`. The line with \`WAL\` changes the file itself the first time, and it does not wait, whatever the \`timeout\` says. That is why \`connect\` tries more than once.
3. A slow printer: the lease of the first worker ran out, and the second took its job. There was one label, but the news came twice.
4. The job of a van ran a second time after the parcel had gone out again, and an old message brought it back.
5. The phone of a van was stolen and we stopped its key, and the desk could still put parcels into that van.
6. A shop asked about its failed job, and read the address of the printer in our network.

For each of them we wrote a test that failed, and then we repaired it. The lesson: tests know only what has come into your mind. So when all of them are good, sit down for half an hour and play with your program as if you wanted to break it.

**Some of the wrong programs, and what \`play.py\` said about them:**

- **It looks at the long pass, and then marks it as used.** Eight requests at the same moment with one pass, and all eight worked.
- **It answers at once if the email is strange.** 104 thousandths of a second for an email that we know, and 13 for one that we do not. Whoever measures the time learns who has an account with us.
- **It does not give the printer the number of the job.** The worker died after the printing and before the writing, and then there were 4 parcels and 5 labels.
- **It tries again at once.** Four jobs asked the ill printer 12 times within two seconds.
- **It always begins the stream of news from now on.** The screen was cut off for a moment and missed ten pieces of news, and it did not know that it had missed anything.
- **It gives the shop the text of the error as it is.** The shop could read \`http://127.0.0.1:8419/labels\`, and that is the address of our printer.
- **It believes \`X-Forwarded-For\` from anybody.** The log said that the request had come from \`6.6.6.6\`, and all that the visitor had done was to write one line into the request.

The first of these programs got through at the beginning! The eight requests arrived one after the other, so the fault did not show. Now \`play.py\` holds the database for a whole second, until all eight stand at the door together. And once \`play.py\` said “not yet” to a good program, as the computer was busy while it measured the time of a password. Now it measures six times, in turns, and takes the quickest. Whoever writes a trial has to try the trial itself.

**What is not in it:** there is no limit on how often somebody may try a password, and that is in week 44. A parcel cannot be deleted or changed. Each listener asks the database every 0.3 seconds: that is good for dozens of screens, and not for thousands. The table of the news grows for ever, so delete what is older than a week. SQLite is a file on one computer: on the day your two servers are on two computers, you need PostgreSQL. And any new column after the first day needs a migration, as in week 30.`),
  solutionCode: `# ----- desk.py -----
"""desk.py: the work of the delivery desk. Shops bring parcels, the desk puts them into vans, and the vans tell us what became of them. No web here."""
import json
import sqlite3
from collections.abc import Callable

import audit
import auth
import ingest
import jobs
import live
from auth import Who
from database import transaction
from jobs import Job
from problems import NotAllowed, NotThere, WrongState

SCHEMA = """
CREATE TABLE IF NOT EXISTS parcel (
    id INTEGER PRIMARY KEY, shop TEXT NOT NULL, city TEXT NOT NULL, grams INTEGER NOT NULL CHECK (grams > 0),
    state TEXT NOT NULL DEFAULT 'waiting' CHECK (state IN ('waiting', 'on the way', 'delivered', 'came back')),
    van TEXT, label TEXT, job TEXT, key TEXT, UNIQUE (shop, key)) STRICT;
"""
NEXT = {"waiting": {"on the way"}, "on the way": {"delivered", "came back"}, "came back": {"on the way"}, "delivered": set()}
SHOWN = ("id", "shop", "city", "grams", "state", "van", "label", "job")


def make_tables(db: sqlite3.Connection) -> None:
    """The servers and the workers all call it: nobody can promise which of them starts first."""
    for schema in (auth.SCHEMA, jobs.SCHEMA, ingest.SCHEMA, live.SCHEMA, audit.SCHEMA, SCHEMA):
        db.executescript(schema)


def _show(row: sqlite3.Row) -> dict:
    return {name: row[name] for name in SHOWN}


def _only_desk(who: Who) -> None:
    if who.role != "desk":
        raise NotAllowed("Only the desk can do this.")


def find(db: sqlite3.Connection, who: Who, number: int) -> dict:
    """The question “is it yours?” is a part of the search. What belongs to another shop is not there."""
    row = db.execute("SELECT * FROM parcel WHERE id = ? AND (? IS NULL OR shop = ?)", (number, who.shop, who.shop)).fetchone()
    if row is None:
        raise NotThere(f"There is no parcel {number}.")
    return _show(row)


def all_of(db: sqlite3.Connection, who: Who, after: int = 0, limit: int = 50) -> list[dict]:
    return [_show(row) for row in db.execute("SELECT * FROM parcel WHERE id > ? AND (? IS NULL OR shop = ?) ORDER BY id LIMIT ?", (after, who.shop, who.shop, limit))]


def create(db: sqlite3.Connection, who: Who, city: str, grams: int, key: str | None, now: float) -> dict:
    """The parcel, its job and its news: all three, or nothing."""
    if who.shop is None:
        raise NotAllowed("Only a shop can bring a parcel.")
    with transaction(db):
        old = db.execute("SELECT * FROM parcel WHERE shop = ? AND key = ?", (who.shop, key)).fetchone()
        if old:
            if (old["city"], old["grams"]) != (city, grams):
                raise WrongState("This Idempotency-Key was used for another parcel.")
            return _show(old)
        number = db.execute("INSERT INTO parcel (shop, city, grams, key) VALUES (?, ?, ?, ?)", (who.shop, city, grams, key)).lastrowid
        job = jobs.add(db, "label", {"parcel": number}, now, who.shop)
        db.execute("UPDATE parcel SET job = ? WHERE id = ?", (job, number))
        live.tell(db, "parcel", {"id": number, "state": "waiting"}, now, who.shop)
    return find(db, who, number)


def _move(db: sqlite3.Connection, parcel: sqlite3.Row | dict, state: str, now: float, van: str | None = None) -> None:
    if state not in NEXT[parcel["state"]]:
        raise WrongState(f"Parcel {parcel['id']} is “{parcel['state']}”, and cannot become “{state}”.")
    db.execute("UPDATE parcel SET state = ?, van = coalesce(?, van) WHERE id = ?", (state, van, parcel["id"]))
    live.tell(db, "parcel", {"id": parcel["id"], "state": state}, now, parcel["shop"])


def send_out(db: sqlite3.Connection, who: Who, number: int, van: str, now: float) -> dict:
    _only_desk(who)
    with transaction(db):
        if db.execute("SELECT 1 FROM device WHERE name = ? AND NOT stopped", (van,)).fetchone() is None:
            raise NotThere(f"There is no van “{van}” at work.")
        _move(db, find(db, who, number), "on the way", now, van)
    return find(db, who, number)


def order_report(db: sqlite3.Connection, who: Who, now: float) -> str:
    return jobs.add(db, "report", {"shop": who.shop}, now, who.shop)


def job(db: sqlite3.Connection, who: Who, number: str) -> dict:
    found = jobs.look(db, number)
    if found is None or (who.shop is not None and found["shop"] != who.shop):
        raise NotThere("There is no such job.")
    if who.shop is not None and found["error"]:
        found["error"] = "It has not worked so far. The desk can see why."     # the text itself names our machines
    return found


def read_audit(db: sqlite3.Connection, who: Who) -> list[dict]:
    _only_desk(who)
    return [dict(row) for row in db.execute("SELECT * FROM audit ORDER BY id DESC LIMIT 200")]


# ----- what the worker does -----
def label(db: sqlite3.Connection, job: Job, printer: Callable[[str, dict], str], clock: Callable[[], float]) -> dict:
    """The printer knows a job by its number: if we ask twice, it prints once. It may be slow, and then another worker has done this job meanwhile. So look again, in the sentence that writes."""
    parcel = db.execute("SELECT id, shop, city FROM parcel WHERE id = ?", (job.data["parcel"],)).fetchone()
    name = printer(job.id, {"parcel": parcel["id"], "city": parcel["city"]})
    with transaction(db):
        if db.execute("UPDATE parcel SET label = ? WHERE id = ? AND label IS NULL", (name, parcel["id"])).rowcount:
            live.tell(db, "label", {"id": parcel["id"], "label": name}, clock(), parcel["shop"])
    return {"label": name}


def report(db: sqlite3.Connection, job: Job) -> dict:
    counts = dict.fromkeys(NEXT, 0) | dict(db.execute("SELECT state, count(*) FROM parcel WHERE ? IS NULL OR shop = ? GROUP BY state", (job.data["shop"], job.data["shop"])).fetchall())
    return {"parcels": sum(counts.values()), **counts}


def van_says(db: sqlite3.Connection, job: Job, clock: Callable[[], float]) -> dict:
    """One message that makes no sense does not stop those behind it. And a van speaks only about its own parcels."""
    moved, refused, van, numbers = 0, {}, job.data["van"], job.data["numbers"]
    for done, number in enumerate(numbers):
        if done % 50 == 0:
            jobs.beat(db, job, done * 100 // len(numbers), clock())
        with transaction(db):                                      # the mark and the move, together: a job may run twice, and what it has done is not done again
            row = db.execute("UPDATE message SET handled = 1 WHERE device = ? AND number = ? AND NOT handled RETURNING data", (van, number)).fetchone()
            if row is None:
                continue
            message = json.loads(row["data"])
            parcel = db.execute("SELECT * FROM parcel WHERE id = ? AND van = ?", (message["parcel"], van)).fetchone()
            if parcel is None:
                refused[number] = "this parcel is not in this van"
            elif parcel["state"] != message["state"]:              # the driver has pressed twice: that is no mistake
                try:
                    _move(db, parcel, message["state"], clock())
                    moved += 1
                except WrongState as error:
                    refused[number] = str(error)
    return {"moved": moved, "refused": refused}

# ----- app.py -----
"""app.py: the door of the delivery desk. Each function is a few lines long: the work is in desk.py."""
import sqlite3
import time
from collections.abc import AsyncIterator, Iterator
from contextlib import asynccontextmanager
from typing import Annotated, Literal

from fastapi import Depends, FastAPI, Header, Query, Request, Response
from fastapi.sse import EventSourceResponse, ServerSentEvent
from pydantic import BaseModel, Field

import auth
import desk
import ingest
import jobs
import live
import problems
from audit import audited
from auth import Who
from database import connect, transaction
from front import Front
from settings import Settings, load_or_stop


class SignIn(BaseModel):
    email: str = Field(max_length=200)
    password: str = Field(max_length=200)


class Long(BaseModel):
    refresh: str = Field(max_length=200)


class Passes(BaseModel):
    access: str
    refresh: str
    seconds: int


class NewParcel(BaseModel):
    city: str = Field(min_length=2, max_length=60)
    grams: int = Field(gt=0, le=50_000)


class Van(BaseModel):
    van: str = Field(max_length=60)


class FromVan(BaseModel):
    number: int = Field(ge=1)
    parcel: int
    state: Literal["delivered", "came back"]


def create_app(settings: Settings | None = None) -> FastAPI:
    settings = settings or load_or_stop()

    @asynccontextmanager
    async def lifespan(app: FastAPI) -> AsyncIterator[None]:
        db = connect(settings.database)
        desk.make_tables(db)
        auth.nobody()                                              # slow the first time, so let it be now
        yield
        db.close()                                                 # open until here: when the last connection closes, SQLite clears its files away, and that goes wrong next to a worker that was just killed

    app = FastAPI(title="Delivery desk", lifespan=lifespan, max_body_size=1_000_000)           # FastAPI 0.164 or newer. Without it there is no limit at all
    app.add_middleware(Front)
    problems.install(app)

    def database() -> Iterator[sqlite3.Connection]:
        db = connect(settings.database)
        try:
            yield db
        finally:
            db.close()

    def who(request: Request, authorization: Annotated[str, Header()] = "") -> Who:
        kind, _, token = authorization.partition(" ")
        if kind.lower() != "bearer":
            raise problems.NotKnown("Sign in, and send: Authorization: Bearer …")
        found = auth.read_pass(token.strip(), settings)
        request.state.who = f"person {found.id}"
        return found

    def van(request: Request, db: Annotated[sqlite3.Connection, Depends(database)], x_van_key: Annotated[str, Header()] = "") -> str:
        name = ingest.device(db, x_van_key)
        request.state.who = f"device {name}"
        return name

    Database, Me, FromKey = Annotated[sqlite3.Connection, Depends(database)], Annotated[Who, Depends(who)], Annotated[str, Depends(van)]

    @app.get("/health")
    def health(db: Database) -> dict:
        return {"ok": db.execute("SELECT 1").fetchone()[0] == 1, "jobs waiting": db.execute("SELECT count(*) FROM job WHERE state = 'new'").fetchone()[0]}

    @app.post("/sign-in")
    def sign_in(body: SignIn, db: Database, request: Request) -> Passes:
        with audited(db, request.state.visitor, "sign in", auth.about(db, body.email)):
            me = auth.sign_in(db, body.email, body.password)
        return Passes(access=auth.make_pass(me, settings, time.time()), refresh=auth.start(db, me, settings, time.time()), seconds=settings.access_seconds)

    @app.post("/renew")
    def renew(body: Long, db: Database) -> Passes:
        me, refresh = auth.renew(db, body.refresh, settings, time.time())
        return Passes(access=auth.make_pass(me, settings, time.time()), refresh=refresh, seconds=settings.access_seconds)

    @app.post("/sign-out", status_code=204)
    def sign_out(body: Long, db: Database) -> None:
        auth.end(db, body.refresh)

    @app.post("/parcels", status_code=201)
    def bring(body: NewParcel, db: Database, me: Me, idempotency_key: Annotated[str | None, Header(max_length=100)] = None) -> dict:
        return desk.create(db, me, body.city, body.grams, idempotency_key, time.time())

    @app.get("/parcels")
    def parcels(db: Database, me: Me, after: int = 0, limit: Annotated[int, Query(ge=1, le=100)] = 50) -> list[dict]:
        return desk.all_of(db, me, after, limit)

    @app.get("/parcels/{number}")
    def parcel(number: int, db: Database, me: Me) -> dict:
        return desk.find(db, me, number)

    @app.post("/parcels/{number}/van")
    def send_out(number: int, body: Van, db: Database, me: Me) -> dict:
        with audited(db, f"person {me.id}", "send out", f"parcel {number}"):
            return desk.send_out(db, me, number, body.van, time.time())

    @app.post("/reports", status_code=202)
    def report(db: Database, me: Me, response: Response) -> dict:
        number = desk.order_report(db, me, time.time())
        response.headers["Location"] = f"/jobs/{number}"
        return {"job": number}

    @app.get("/jobs/{number}")
    def job(number: str, db: Database, me: Me) -> dict:
        return desk.job(db, me, number)

    @app.get("/audit")
    def read_audit(db: Database, me: Me) -> list[dict]:
        return desk.read_audit(db, me)

    @app.post("/vans/messages", status_code=202)
    def van_messages(body: Annotated[list[FromVan], Field(min_length=1, max_length=500)], db: Database, name: FromKey) -> dict:
        with transaction(db):                                      # stored, and the work is waiting: now we may say thank you
            new = ingest.keep(db, name, [message.model_dump() for message in body], time.time())
            if new:
                jobs.add(db, "van", {"van": name, "numbers": new}, time.time())
        return {"taken": len(new), "known already": len(body) - len(new)}

    @app.get("/live", response_class=EventSourceResponse)
    async def follow(me: Me, last_event_id: Annotated[int | None, Header()] = None) -> AsyncIterator[ServerSentEvent]:
        async for event in live.follow(lambda: connect(settings.database), me.shop, last_event_id, me.until):
            yield event

    return app

# ----- worker.py -----
"""worker.py: takes one job after the other. Start as many of them as you like, and stop them whenever you like: python worker.py"""
import time

import requests

import desk
import jobs
from database import connect
from settings import load_or_stop


class Printer:
    """The label printer: a service of somebody else."""

    def __init__(self, home: str) -> None:
        self.home, self.line = home, requests.Session()

    def __call__(self, number: str, label: dict) -> str:
        answer = self.line.post(f"{self.home}/labels", json=label, headers={"Idempotency-Key": number}, timeout=(3, 10))
        answer.raise_for_status()
        return answer.json()["label"]


def main() -> None:
    settings = load_or_stop()
    db, printer = connect(settings.database), Printer(settings.printer)
    desk.make_tables(db)
    work = {
        "label": lambda db, job: desk.label(db, job, printer, time.time),
        "report": desk.report,
        "van": lambda db, job: desk.van_says(db, job, time.time),
    }
    while True:
        if not jobs.step(db, work):
            time.sleep(0.2)


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass

# ----- tests/conftest.py -----
"""The real hasher takes a tenth of a second on purpose. Tests do not need that."""
import pytest
from argon2 import PasswordHasher

import auth


@pytest.fixture(autouse=True)
def fast_hasher(monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setattr(auth, "HASHER", PasswordHasher(time_cost=1, memory_cost=8, parallelism=1))
    auth.nobody.cache_clear()
    yield
    auth.nobody.cache_clear()

# ----- tests/test_desk.py -----
"""The delivery desk through its door: a real app and a real database, and no server."""
import json
import time
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

import auth
import desk
import ingest
import jobs
import live
import worker
from app import create_app
from database import connect
from settings import Settings


class Web:
    def __init__(self, folder: Path) -> None:
        self.settings = Settings(database=folder / "desk.sqlite", token_secret="s" * 40)
        self.client = TestClient(create_app(self.settings), raise_server_exceptions=False)

    def prepare(self) -> None:
        self.db, self.passes = connect(self.settings.database), {}
        for email, role, shop in (("amal@shop.test", "shop", "amal"), ("badr@shop.test", "shop", "badr"), ("desk@desk.test", "desk", None)):
            auth.add_person(self.db, email, f"password of {email}", role, shop)
            self.passes[email.split("@")[0]] = auth.make_pass(auth.sign_in(self.db, email, f"password of {email}"), self.settings, time.time())
        self.vans = {name: ingest.add_device(self.db, name) for name in ("van 1", "van 2")}

    def __call__(self, who: str, method: str, path: str, body: object = None, **headers: str):
        if who in self.passes:
            headers["Authorization"] = f"Bearer {self.passes[who]}"
        if who in self.vans:
            headers["X-Van-Key"] = self.vans[who]
        return self.client.request(method, path, json=body, headers={name.replace("_", "-"): value for name, value in headers.items()})

    def bring(self, who: str = "amal", city: str = "Jeddah", grams: int = 500, key: str | None = None):
        return self(who, "POST", "/parcels", {"city": city, "grams": grams}, **({"Idempotency_Key": key} if key else {}))

    def work(self) -> None:
        work = {"label": lambda db, job: desk.label(db, job, lambda number, label: f"L-{label['parcel']}", time.time), "report": desk.report, "van": lambda db, job: desk.van_says(db, job, time.time)}
        while jobs.step(self.db, work):
            pass

    def count(self, table: str) -> int:
        return self.db.execute(f"SELECT count(*) FROM {table}").fetchone()[0]


@pytest.fixture
def web(tmp_path: Path):
    made = Web(tmp_path)
    with made.client:
        made.prepare()
        yield made
        made.db.close()


def test_a_parcel_its_label_and_its_news(web: Web) -> None:
    answer = web.bring()
    assert answer.status_code == 201 and answer.json()["state"] == "waiting" and answer.json()["label"] is None
    web.work()
    assert web("amal", "GET", "/parcels/1").json()["label"] == "L-1"
    assert web("amal", "GET", f"/jobs/{answer.json()['job']}").json()["result"] == {"label": "L-1"}
    assert [(row["kind"], row["shop"], json.loads(row["data"])) for row in live.after(web.db, 0, None)] == [("parcel", "amal", {"id": 1, "state": "waiting"}), ("label", "amal", {"id": 1, "label": "L-1"})]


def test_a_worker_may_start_before_the_server(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    def nothing_to_do(seconds: float) -> None:
        raise KeyboardInterrupt

    for name, value in {"DESK_DATABASE": str(tmp_path / "new.sqlite"), "DESK_TOKEN_SECRET": "s" * 40}.items():
        monkeypatch.setenv(name, value)
    monkeypatch.setattr(worker.time, "sleep", nothing_to_do)
    with pytest.raises(KeyboardInterrupt):
        worker.main()


def test_all_three_or_nothing(web: Web, monkeypatch: pytest.MonkeyPatch, caplog: pytest.LogCaptureFixture) -> None:
    def broken(*args: object) -> int:
        raise OSError("the disk of desk-server-3 is full")

    monkeypatch.setattr(live, "tell", broken)
    answer = web.bring()
    assert (answer.status_code, web.count("parcel"), web.count("job")) == (500, 0, 0)
    assert "desk-server-3" not in answer.text and "desk-server-3" in caplog.text
    assert answer.headers["X-Request-ID"] == answer.json()["request"] and answer.json()["request"] in caplog.text


def test_a_label_that_is_asked_for_twice_is_written_once(web: Web) -> None:
    web.bring()
    asked = []

    def printer(number: str, label: dict) -> str:
        asked.append(number)
        return f"L-{len(asked)}"

    job = jobs.take(web.db, time.time())
    assert desk.label(web.db, job, printer, time.time) and desk.label(web.db, job, printer, time.time)
    assert asked == [job.id, job.id] and web("amal", "GET", "/parcels/1").json()["label"] == "L-1" and web.count("event") == 2


def test_a_slow_worker_and_a_fast_one_with_the_same_label(web: Web) -> None:
    """The printer needs so long that the lease runs out, and another worker does the job meanwhile. Then the slow one gets its answer, too."""
    web.bring()
    job = jobs.take(web.db, time.time())

    def slow_printer(number: str, label: dict) -> str:
        desk.label(web.db, job, lambda number, label: "L-1", time.time)
        return "L-1"

    assert desk.label(web.db, job, slow_printer, time.time) == {"label": "L-1"}
    assert [row["kind"] for row in live.after(web.db, 0, None)] == ["parcel", "label"], "one label, and one piece of news"


def test_who_asked_for_what_and_no_secret(web: Web, capsys: pytest.CaptureFixture[str]) -> None:
    web("amal", "GET", "/parcels/7"), web("van 1", "POST", "/vans/messages", [{"number": 1, "parcel": 1, "state": "delivered"}]), web.client.get("/health")
    said = capsys.readouterr().err
    assert [(line["who"], line["route"], line["status"]) for line in map(json.loads, said.splitlines())] == [("person 1", "/parcels/{number}", 404), ("device van 1", "/vans/messages", 202), (None, "/health", 200)]
    assert web.passes["amal"] not in said and web.vans["van 1"] not in said


def test_the_same_key(web: Web) -> None:
    first = web.bring(key="k-1").json()
    assert web.bring(key="k-1").json() == first and web.count("parcel") == web.count("job") == web.count("event") == 1
    assert web.bring(key="k-1", grams=501).status_code == web.bring(key="k-1", city="Abha").status_code == 409
    assert web.bring("badr", key="k-1").json()["shop"] == "badr"
    assert web.bring().json()["id"] != web.bring().json()["id"], "without a key, two are two"


def test_what_is_not_yours_is_not_there(web: Web) -> None:
    mine = web.bring().json()
    for path, nothing in ((f"/parcels/{mine['id']}", "/parcels/999"), (f"/jobs/{mine['job']}", "/jobs/999")):
        assert web("amal", "GET", path).status_code == web("desk", "GET", path).status_code == 200
        hidden, missing = web("badr", "GET", path), web("badr", "GET", nothing)
        assert hidden.status_code == missing.status_code == 404
        assert hidden.json()["detail"] == missing.json()["detail"].replace("999", str(mine["id"])), "it looks just like one that never was"


def test_lists(web: Web) -> None:
    for shop in ("amal", "badr", "amal", "amal"):
        web.bring(shop)
    ids = lambda who, query="": [one["id"] for one in web(who, "GET", f"/parcels{query}").json()]
    assert (ids("amal"), ids("badr"), ids("desk")) == ([1, 3, 4], [2], [1, 2, 3, 4])
    assert ids("amal", "?limit=2") == [1, 3] and ids("amal", "?after=3") == [4] and web("amal", "GET", "/parcels?limit=101").status_code == 422


@pytest.mark.parametrize(("who", "method", "path", "body"), [
    ("amal", "POST", "/parcels/1/van", {"van": "van 1"}), ("amal", "GET", "/audit", None), ("desk", "POST", "/parcels", {"city": "Abha", "grams": 5}),
])
def test_known_and_still_not_allowed(web: Web, who: str, method: str, path: str, body: object) -> None:
    web.bring()
    assert web(who, method, path, body).status_code == 403


@pytest.mark.parametrize(("method", "path", "body"), [
    ("GET", "/parcels", None), ("GET", "/parcels/1", None), ("POST", "/parcels", {"city": "Abha", "grams": 5}), ("POST", "/parcels/1/van", {"van": "van 1"}),
    ("POST", "/reports", None), ("GET", "/jobs/x", None), ("GET", "/audit", None), ("GET", "/live", None), ("POST", "/vans/messages", [{"number": 1, "parcel": 1, "state": "delivered"}]),
])
def test_no_door_without_a_pass(web: Web, method: str, path: str, body: object) -> None:
    answer = web("nobody", method, path, body)
    assert answer.status_code == 401 and answer.headers["WWW-Authenticate"] == "Bearer" and answer.json()["status"] == 401
    assert web("nobody", method, path, body, Authorization="Basic abc", X_Van_Key="guess").status_code == 401


def test_the_way_of_a_parcel(web: Web) -> None:
    web.bring()
    web.db.execute("UPDATE parcel SET state = 'came back'")
    assert web("desk", "POST", "/parcels/1/van", {"van": "van 9"}).status_code == 404 and web("desk", "GET", "/parcels/1").json()["state"] == "came back"
    assert web("desk", "POST", "/parcels/1/van", {"van": "van 2"}).json()["van"] == "van 2"
    assert [(row["shop"], json.loads(row["data"])["state"]) for row in live.after(web.db, 1, None)] == [("amal", "on the way")]
    for state in ("on the way", "delivered"):
        web.db.execute("UPDATE parcel SET state = ?", (state,))
        refused = web("desk", "POST", "/parcels/1/van", {"van": "van 1"})
        assert refused.status_code == 409 and state in refused.json()["detail"]
    assert web("desk", "GET", "/parcels/1").json()["van"] == "van 2"


def test_the_shape_of_a_mistake(web: Web) -> None:
    answer = web("amal", "POST", "/parcels", {"city": "J", "grams": 0})
    assert answer.status_code == 422 and set(answer.json()["fields"]) == {"city", "grams"} and answer.headers["content-type"] == "application/problem+json"
    assert web("amal", "GET", "/no/such/door").json()["status"] == 404 and web("amal", "DELETE", "/parcels").json()["status"] == 405


def test_signing_in_and_what_the_audit_keeps(web: Web) -> None:
    good = web.client.post("/sign-in", json={"email": "Amal@shop.test", "password": "password of amal@shop.test"})
    assert good.status_code == 200 and good.json()["seconds"] == 900
    assert web.client.get("/parcels", headers={"Authorization": f"bearer {good.json()['access']}"}).status_code == 200
    assert web.client.post("/sign-in", json={"email": "my-password-by-mistake", "password": "x"}).status_code == 401
    assert web.client.post("/sign-in", json={"email": "amal@shop.test", "password": "x" * 201}).status_code == 422, "a password of ten megabytes would keep us busy"
    rows = web("desk", "GET", "/audit").json()
    assert [(row["about"], row["phase"]) for row in rows] == [("an email that we do not know", "refused"), ("an email that we do not know", "asked"), ("person 1", "done"), ("person 1", "asked")]
    assert "my-password-by-mistake" not in json.dumps(rows)


def test_renew_and_leave(web: Web) -> None:
    first = web.client.post("/sign-in", json={"email": "amal@shop.test", "password": "password of amal@shop.test"}).json()
    second = web.client.post("/renew", json={"refresh": first["refresh"]}).json()
    assert web.client.get("/parcels", headers={"Authorization": f"Bearer {second['access']}"}).status_code == 200
    assert web.client.post("/sign-out", json={"refresh": second["refresh"]}).status_code == 204
    assert web.client.post("/renew", json={"refresh": second["refresh"]}).status_code == 401


def test_why_a_job_has_failed(web: Web) -> None:
    """The desk reads all of it. A shop does not learn the names of our machines."""
    number = web.bring().json()["job"]
    jobs.fail(web.db, jobs.take(web.db, time.time()), "ConnectionError: printer-3.desk.internal", time.time(), for_good=True)
    shown = web("amal", "GET", f"/jobs/{number}").json()
    assert shown["state"] == "failed" and shown["error"] and "printer-3" not in shown["error"]
    assert "printer-3" in web("desk", "GET", f"/jobs/{number}").json()["error"]


def test_who_sent_it_out(web: Web) -> None:
    web.bring()
    web("desk", "POST", "/parcels/1/van", {"van": "van 1"}, X_Request_ID="request-number-1")
    web("desk", "POST", "/parcels/1/van", {"van": "van 1"}, X_Request_ID="request-number-2")
    rows = [(row["request"], row["who"], row["about"], row["phase"]) for row in reversed(web("desk", "GET", "/audit").json())]
    assert rows == [(f"request-number-{n}", "person 3", "parcel 1", phase) for n, phase in ((1, "asked"), (1, "done"), (2, "asked"), (2, "refused"))]


def test_a_report_is_ordered_and_fetched(web: Web) -> None:
    for shop in ("amal", "amal", "badr"):
        web.bring(shop)
    web("desk", "POST", "/parcels/1/van", {"van": "van 1"})
    for who, parcels, waiting in (("amal", 2, 1), ("desk", 3, 2)):
        ordered = web(who, "POST", "/reports")
        assert ordered.status_code == 202 and ordered.headers["Location"] == f"/jobs/{ordered.json()['job']}"
        assert web(who, "GET", ordered.headers["Location"]).json()["state"] == "new"
        web.work()
        assert web(who, "GET", ordered.headers["Location"]).json()["result"] == {"parcels": parcels, "waiting": waiting, "on the way": 1, "delivered": 0, "came back": 0}


def test_the_vans_speak(web: Web) -> None:
    for van in ("van 1", "van 1", "van 2"):
        number = web.bring().json()["id"]
        web("desk", "POST", f"/parcels/{number}/van", {"van": van})
    batch = [{"number": 1, "parcel": 1, "state": "delivered"}, {"number": 2, "parcel": 3, "state": "delivered"}, {"number": 3, "parcel": 1, "state": "came back"}, {"number": 4, "parcel": 99, "state": "delivered"}, {"number": 5, "parcel": 2, "state": "came back"}]
    before = web.count("job")
    answer = web("van 1", "POST", "/vans/messages", batch)
    assert answer.status_code == 202 and answer.json() == {"taken": 5, "known already": 0} and web.count("message") == 5
    assert web("van 1", "POST", "/vans/messages", batch).json() == {"taken": 0, "known already": 5} and web.count("job") == before + 1
    web.work()
    assert [one["state"] for one in web("desk", "GET", "/parcels").json()] == ["delivered", "came back", "on the way"]
    result = json.loads(web.db.execute("SELECT result FROM job WHERE kind = 'van'").fetchone()[0])
    assert result["moved"] == 2 and set(result["refused"]) == {"2", "3", "4"} and "not in this van" in result["refused"]["2"] and "delivered" in result["refused"]["3"]


def test_the_work_for_a_van_may_run_twice(web: Web) -> None:
    web.bring()
    web("desk", "POST", "/parcels/1/van", {"van": "van 1"})
    web("van 1", "POST", "/vans/messages", [{"number": 1, "parcel": 1, "state": "delivered"}])
    web.work()
    web.db.execute("UPDATE job SET state = 'new' WHERE kind = 'van'")     # the worker died after its work, and before it could say so
    web.work()
    assert json.loads(web.db.execute("SELECT result FROM job WHERE kind = 'van'").fetchone()[0]) == {"moved": 0, "refused": {}}
    assert [json.loads(row["data"])["state"] for row in live.after(web.db, 0, None) if row["kind"] == "parcel"] == ["waiting", "on the way", "delivered"]


def test_an_old_message_does_not_move_what_went_out_again(web: Web) -> None:
    web.bring()
    web("desk", "POST", "/parcels/1/van", {"van": "van 1"})
    web("van 1", "POST", "/vans/messages", [{"number": 1, "parcel": 1, "state": "came back"}])
    web.work()
    assert web("desk", "POST", "/parcels/1/van", {"van": "van 1"}).json()["state"] == "on the way"
    web.db.execute("UPDATE job SET state = 'new' WHERE kind = 'van'")     # only now does the next worker find the job of the dead one
    web.work()
    assert web("desk", "GET", "/parcels/1").json()["state"] == "on the way"


def test_the_driver_presses_twice(web: Web) -> None:
    web.bring()
    web("desk", "POST", "/parcels/1/van", {"van": "van 1"})
    web("van 1", "POST", "/vans/messages", [{"number": n, "parcel": 1, "state": "delivered"} for n in (1, 2)])
    web.work()
    assert json.loads(web.db.execute("SELECT result FROM job WHERE kind = 'van'").fetchone()[0]) == {"moved": 1, "refused": {}}


def test_a_stolen_van_gets_no_parcel(web: Web) -> None:
    web.bring()
    web.db.execute("UPDATE device SET stopped = 1 WHERE name = 'van 1'")
    assert web("desk", "POST", "/parcels/1/van", {"van": "van 1"}).status_code == 404 and web("desk", "POST", "/parcels/1/van", {"van": "van 2"}).status_code == 200


def test_no_thank_you_without_the_work(web: Web, monkeypatch: pytest.MonkeyPatch) -> None:
    def broken(*args: object) -> str:
        raise OSError("the disk is full")

    monkeypatch.setattr(jobs, "add", broken)
    batch = [{"number": 1, "parcel": 1, "state": "delivered"}]
    assert web("van 1", "POST", "/vans/messages", batch).status_code == 500 and web.count("message") == 0
    monkeypatch.undo()
    assert web("van 1", "POST", "/vans/messages", batch).json() == {"taken": 1, "known already": 0}


def test_what_a_van_cannot_do(web: Web) -> None:
    good = {"number": 1, "parcel": 1, "state": "delivered"}
    for batch in ([], [good] * 501, [good | {"state": "lost"}], [good | {"number": 0}]):
        assert web("van 1", "POST", "/vans/messages", batch).status_code == 422
    assert web("amal", "POST", "/vans/messages", [good]).status_code == 401 and web("van 1", "GET", "/parcels").status_code == 401


def test_nobody_fills_the_memory(web: Web) -> None:
    large = b"[" + b" " * 1_100_000 + b"]"
    for body in (large, iter([large[:600_000], large[600_000:]])):             # the second one does not say how long it is
        assert web.client.post("/vans/messages", content=body, headers={"X-Van-Key": web.vans["van 1"], "Content-Type": "application/json"}).status_code == 413


def test_a_long_batch_shows_how_far_it_is(web: Web, monkeypatch: pytest.MonkeyPatch) -> None:
    web("van 1", "POST", "/vans/messages", [{"number": n, "parcel": 1, "state": "delivered"} for n in range(1, 201)])
    seen, beat = [], jobs.beat
    monkeypatch.setattr(jobs, "beat", lambda db, job, progress, now: (seen.append(progress), beat(db, job, progress, now)))
    web.work()
    assert seen == [0, 25, 50, 75]


def test_listening(web: Web) -> None:
    web.bring(), web.bring("badr"), web.bring()
    web.passes["amal"] = auth.make_pass(auth.Who(1, "shop", "amal"), web.settings.model_copy(update={"access_seconds": 3}), time.time())
    answer = web("amal", "GET", "/live", Last_Event_ID="1")
    assert answer.headers["content-type"].startswith("text/event-stream") and answer.headers["X-Request-ID"]
    assert [line for line in answer.text.splitlines() if line.startswith("id:")] == ["id: 1", "id: 3"], "and it ends with the pass"


def test_health_needs_no_pass(web: Web) -> None:
    web.bring()
    assert web.client.get("/health").json() == {"ok": True, "jobs waiting": 1}

# ----- tests/test_tools.py -----
"""The tools of days 1 to 5, each on its own. Run them when you change one."""
import asyncio
import json
import sqlite3
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from types import SimpleNamespace

import jwt
import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import ValidationError

import audit
import auth
import database
import ingest
import jobs
import live
import problems
import settings as settings_file
from database import connect, transaction
from front import REQUEST, Front
from problems import NotKnown, NotThere, Problem
from settings import Settings

SECRET = "s" * 40


@pytest.fixture
def db(tmp_path: Path):
    made = connect(tmp_path / "t.sqlite")
    for part in (auth, jobs, ingest, live, audit):
        made.executescript(part.SCHEMA)
    yield made
    made.close()


@pytest.fixture
def settings(tmp_path: Path) -> Settings:
    return Settings(database=tmp_path / "t.sqlite", token_secret=SECRET)


@pytest.fixture
def amal(db: sqlite3.Connection) -> auth.Who:
    auth.add_person(db, " Amal@shop.test", "right", "shop", "amal")
    return auth.sign_in(db, "amal@shop.test", "right")


def at_once(db: sqlite3.Connection, work: Callable[[sqlite3.Connection], object]) -> list[object]:
    """Eight of them, each with a connection of its own. Until we let go, all can read and nobody can write: whoever looks first and writes later has looked by now."""
    path = db.execute("PRAGMA database_list").fetchone()["file"]

    def one(_: int) -> object:
        own = connect(path)
        try:
            return work(own)
        except NotKnown:
            return None
        finally:
            own.close()

    db.execute("BEGIN IMMEDIATE")
    with ThreadPoolExecutor(8) as pool:
        answers = [pool.submit(one, n) for n in range(8)]
        time.sleep(0.3)
        db.execute("ROLLBACK")
        return [answer.result() for answer in answers]


# ----- settings -----
def test_all_mistakes_at_once_and_no_secret_on_the_screen(monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]) -> None:
    for name, value in {"DESK_DATABASE": " ", "DESK_TOKEN_SECRET": "too-short", "DESK_ACCESS_SECONDS": "a day", "DESK_ACESS_SECONDS": "60"}.items():
        monkeypatch.setenv(name, value)
    with pytest.raises(SystemExit) as stop:
        settings_file.load_or_stop()
    said = capsys.readouterr().err
    assert stop.value.code == 2 and len(said.splitlines()) == 4 and "too-short" not in said
    assert "DESK_DATABASE" in said and "DESK_TOKEN_SECRET" in said and "DESK_ACCESS_SECONDS" in said and "DESK_ACESS_SECONDS" in said


def test_a_good_start(settings: Settings) -> None:
    loaded = Settings.load({"DESK_DATABASE": "x.sqlite", "DESK_TOKEN_SECRET": SECRET, "DESK_REFRESH_DAYS": "7", "PATH": "/bin"})
    assert (loaded.refresh_days, loaded.access_seconds, loaded.proxies) == (7, 900, "") and SECRET not in repr(loaded)


def test_a_pass_of_a_day_is_too_long_and_the_error_hides_what_was_typed() -> None:
    with pytest.raises(ValidationError) as error:
        Settings.load({"DESK_DATABASE": "x.sqlite", "DESK_TOKEN_SECRET": "too-short", "DESK_ACCESS_SECONDS": "86400"})
    assert error.value.error_count() == 2 and "too-short" not in str(error.value)


# ----- problems -----
def test_a_new_kind_of_problem_has_the_code_of_its_parent() -> None:
    class Sold(problems.WrongState): ...
    app = FastAPI()
    problems.install(app)

    @app.get("/{kind}")
    def go(kind: str) -> None:
        raise {"sold": Sold, "missing": NotThere, "odd": Problem, "bug": ZeroDivisionError}[kind]("the text")

    web = TestClient(app, raise_server_exceptions=False)
    assert [web.get(f"/{kind}").status_code for kind in ("sold", "missing", "odd", "bug")] == [409, 404, 400, 500]
    assert web.get("/sold").json()["detail"] == "the text" and "the text" not in web.get("/bug").text
    assert web.get("/sold").headers["content-type"] == "application/problem+json"


# ----- database -----
def test_all_or_nothing_and_the_lock_from_the_first_line(db: sqlite3.Connection, tmp_path: Path) -> None:
    with pytest.raises(KeyboardInterrupt), transaction(db):
        live.tell(db, "x", {}, 0)
        raise KeyboardInterrupt
    assert live.last(db) == 0
    other = sqlite3.connect(tmp_path / "t.sqlite", timeout=0, isolation_level=None)
    with transaction(db), pytest.raises(sqlite3.OperationalError, match="locked"):
        other.execute("BEGIN IMMEDIATE")
    other.close()


def test_a_connection_as_a_server_needs_it(db: sqlite3.Connection) -> None:
    assert db.execute("PRAGMA journal_mode").fetchone()[0] == "wal", "whoever reads does not wait for the one who writes"
    with pytest.raises(sqlite3.IntegrityError, match="FOREIGN KEY"):
        ingest.keep(db, "a van that nobody knows", [{"number": 1}], 0)


def test_two_programs_open_a_new_file_at_the_same_moment(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    other, waits = sqlite3.connect(tmp_path / "new.sqlite", isolation_level=None), []
    other.executescript("CREATE TABLE x (n); BEGIN IMMEDIATE")
    monkeypatch.setattr(database.time, "sleep", waits.append)
    with pytest.raises(sqlite3.OperationalError, match="locked"):
        connect(tmp_path / "new.sqlite")
    assert 3 < sum(waits) < 10, "some seconds, and not for ever"
    monkeypatch.setattr(database.time, "sleep", lambda seconds: other.in_transaction and other.execute("COMMIT"))
    made = connect(tmp_path / "new.sqlite")
    assert made.execute("PRAGMA journal_mode").fetchone()[0] == "wal"
    made.close(), other.close()


# ----- who are you? -----
def test_signing_in(db: sqlite3.Connection, amal: auth.Who) -> None:
    assert (amal.role, amal.shop) == ("shop", "amal")
    said = []
    for email, password in (("amal@shop.test", "wrong"), ("nobody@shop.test", "right")):
        with pytest.raises(NotKnown) as error:
            auth.sign_in(db, email, password)
        said.append(str(error.value))
    assert said[0] == said[1], "nobody learns which emails are ours"
    assert "right" not in str([tuple(row) for row in db.execute("SELECT * FROM person")])
    assert auth.about(db, "AMAL@shop.test") == f"person {amal.id}" and "secret" not in auth.about(db, "my-secret-password")


def test_a_strange_email_costs_as_much_time_as_ours(db: sqlite3.Connection, amal: auth.Who, monkeypatch: pytest.MonkeyPatch) -> None:
    checked = []

    class Hasher(type(auth.HASHER)):
        def verify(self, hash: str, password: str) -> bool:
            checked.append(password)
            return super().verify(hash, password)

    monkeypatch.setattr(auth, "HASHER", Hasher(time_cost=1, memory_cost=8, parallelism=1))
    for email in ("amal@shop.test", "nobody@shop.test"):
        with pytest.raises(NotKnown):
            auth.sign_in(db, email, "wrong")
    assert len(checked) == 2


def test_an_old_hash_is_made_anew(db: sqlite3.Connection, amal: auth.Who, monkeypatch: pytest.MonkeyPatch) -> None:
    before = db.execute("SELECT password FROM person").fetchone()[0]
    monkeypatch.setattr(auth, "HASHER", type(auth.HASHER)(time_cost=2, memory_cost=16, parallelism=1))
    assert auth.sign_in(db, "amal@shop.test", "right") == amal
    after = db.execute("SELECT password FROM person").fetchone()[0]
    assert after != before and auth.sign_in(db, "amal@shop.test", "right") == amal
    assert db.execute("SELECT password FROM person").fetchone()[0] == after, "and only once"


def test_a_shop_person_without_a_shop_cannot_exist(db: sqlite3.Connection) -> None:
    with pytest.raises(sqlite3.IntegrityError):
        auth.add_person(db, "x@shop.test", "pw", "shop")
    with pytest.raises(sqlite3.IntegrityError):
        auth.add_person(db, "y@shop.test", "pw", "desk", "amal")


def test_a_pass_comes_back_as_it_was(settings: Settings, amal: auth.Who) -> None:
    now = time.time()
    who = auth.read_pass(auth.make_pass(amal, settings, now), settings)
    assert (who.id, who.role, who.shop, who.until) == (amal.id, "shop", "amal", int(now) + 900)


@pytest.mark.parametrize(("claims", "how"), [
    ({"exp": 1}, {}), ({"exp": None}, {}), ({"sub": None}, {}), ({"iss": "another program"}, {}), ({}, {"key": "t" * 40}), ({}, {"algorithm": "HS512"}), ({}, {"algorithm": "none", "key": ""}),
])
@pytest.mark.filterwarnings("ignore:The HMAC key")
def test_a_pass_that_is_not_good(settings: Settings, claims: dict, how: dict) -> None:
    good = {"iss": auth.ISSUER, "sub": "1", "role": "desk", "shop": None, "exp": time.time() + 60}
    token = jwt.encode({name: value for name, value in (good | claims).items() if value is not None or name == "shop"}, **({"key": SECRET, "algorithm": "HS256"} | how))
    with pytest.raises(NotKnown):
        auth.read_pass(token, settings)


def test_a_long_pass_works_once_and_a_thief_ends_it_for_both(db: sqlite3.Connection, settings: Settings, amal: auth.Who) -> None:
    first, phone = auth.start(db, amal, settings, 1000), auth.start(db, amal, settings, 1000)
    who, second = auth.renew(db, first, settings, 2000)
    assert who == amal and second != first
    for token in (first, second):
        with pytest.raises(NotKnown):
            auth.renew(db, token, settings, 3000)
    assert auth.renew(db, phone, settings, 3000)[0] == amal, "the phone has a family of its own"
    assert first not in str([tuple(row) for row in db.execute("SELECT * FROM refresh")])


def test_one_long_pass_at_the_same_moment(db: sqlite3.Connection, settings: Settings, amal: auth.Who) -> None:
    token = auth.start(db, amal, settings, 0)
    answers = at_once(db, lambda own: auth.renew(own, token, settings, 1))
    assert sum(answer is not None for answer in answers) == 1


def test_a_long_pass_ends(db: sqlite3.Connection, settings: Settings, amal: auth.Who) -> None:
    month = 30 * 86400
    good, old, left = (auth.start(db, amal, settings, 0) for _ in range(3))
    newer = auth.renew(db, left, settings, 1)[1]
    auth.end(db, left)                                             # the one that was used before: it ends the newer one, too
    for token, now in ((old, month), (newer, 2), ("never-made", 1)):
        with pytest.raises(NotKnown):
            auth.renew(db, token, settings, now)
    assert auth.renew(db, good, settings, month - 1)[0] == amal


# ----- jobs -----
def test_the_oldest_that_is_due_and_each_one_once(db: sqlite3.Connection) -> None:
    for kind, due in (("later", 50), ("second", 20), ("first", 10)):
        jobs.add(db, kind, {"n": due}, due)
    assert [(job.kind, job.data) for job in iter(lambda: jobs.take(db, 30), None)] == [("first", {"n": 10}), ("second", {"n": 20})]


def test_eight_workers_and_three_jobs(db: sqlite3.Connection) -> None:
    for n in range(3):
        jobs.add(db, "x", {"n": n}, 0)
    taken = [job.data["n"] for job in at_once(db, lambda own: jobs.take(own, 1)) if job]
    assert sorted(taken) == [0, 1, 2]


def test_a_dead_worker_loses_its_job(db: sqlite3.Connection) -> None:
    number = jobs.add(db, "x", {}, 0)
    dead = jobs.take(db, 0)
    assert jobs.take(db, jobs.LEASE - 1) is None
    jobs.beat(db, dead, 40, jobs.LEASE - 1)
    assert jobs.look(db, number)["progress"] == 40 and jobs.take(db, jobs.LEASE + 1) is None, "a sign of life makes the lease longer"
    alive = jobs.take(db, 2 * jobs.LEASE)
    assert alive.id == number and alive.tries == 2 and jobs.look(db, number)["progress"] == 0, "it begins again"
    for late in (lambda: jobs.finish(db, dead, {}), lambda: jobs.fail(db, dead, "x", 0), lambda: jobs.beat(db, dead, 1, 0)):
        with pytest.raises(jobs.Lost):
            late()
    jobs.finish(db, alive, {"ok": 1})
    assert jobs.look(db, number)["result"] == {"ok": 1} and jobs.take(db, 9e9) is None


def test_later_then_later_still_and_then_a_person(db: sqlite3.Connection) -> None:
    number, now, waits = jobs.add(db, "x", {}, 0), 0.0, []
    while (job := jobs.take(db, now)) is not None:
        jobs.fail(db, job, f"try {job.tries}", now)
        due = db.execute("SELECT due FROM job WHERE state = 'new'").fetchone()
        waits.append(due and due[0] - now)
        now = due[0] if due else now
    assert waits == [5, 60, None] and jobs.look(db, number)["state"] == "failed" and jobs.look(db, number)["error"] == "try 3"


def test_a_job_that_kills_its_worker_ends_too(db: sqlite3.Connection) -> None:
    number, now = jobs.add(db, "x", {}, 0), 0.0
    while jobs.take(db, now):
        now += jobs.LEASE + 1
    assert now == 3 * (jobs.LEASE + 1) and jobs.look(db, number)["state"] == "failed" and "died" in jobs.look(db, number)["error"]


def test_the_same_key_is_the_same_job(db: sqlite3.Connection) -> None:
    assert jobs.add(db, "x", {}, 0, key="a") == jobs.add(db, "x", {}, 0, key="a") != jobs.add(db, "x", {}, 0, key="b")
    assert jobs.add(db, "x", {}, 0) != jobs.add(db, "x", {}, 0)


def test_an_error_stays_with_its_job(db: sqlite3.Connection) -> None:
    numbers = [jobs.add(db, kind, {}, n) for n, kind in enumerate(("bad", "unknown", "good"))]

    def bad(db: sqlite3.Connection, job: jobs.Job) -> dict:
        raise ValueError("no paper")

    while jobs.step(db, {"bad": bad, "good": lambda db, job: {"n": 1}}, lambda: 4.0):
        pass
    bad_one, unknown, good = (jobs.look(db, number) for number in numbers)
    assert (bad_one["state"], bad_one["error"]) == ("new", "ValueError: no paper")
    assert jobs.step(db, {"bad": lambda db, job: {}}, lambda: 9.0) and jobs.look(db, numbers[0])["error"] is None, "it has worked, so there is no error any more"
    assert (unknown["state"], unknown["tries"]) == ("failed", 1), "trying again does not teach us how"
    assert (good["state"], good["progress"]) == ("done", 100)


def test_a_slow_worker_does_not_write_over_the_fast_one(db: sqlite3.Connection) -> None:
    number, clock = jobs.add(db, "x", {}, 0), [0.0]

    def slow(db: sqlite3.Connection, job: jobs.Job) -> dict:
        clock[0] = jobs.LEASE + 1
        jobs.finish(db, jobs.take(db, clock[0]), {"by": "the fast one"})
        return {"by": "the slow one"}

    assert jobs.step(db, {"x": slow}, lambda: clock[0]) and jobs.look(db, number)["result"] == {"by": "the fast one"}


# ----- machines -----
def test_a_device_has_a_key_of_its_own(db: sqlite3.Connection) -> None:
    one, two = ingest.add_device(db, "van 1"), ingest.add_device(db, "van 2")
    assert (ingest.device(db, one), ingest.device(db, two)) == ("van 1", "van 2")
    db.execute("UPDATE device SET stopped = 1 WHERE name = 'van 1'")
    with pytest.raises(NotKnown):
        ingest.device(db, one)
    new = ingest.add_device(db, "van 1")
    for key in (one, "", "van 1"):
        with pytest.raises(NotKnown):
            ingest.device(db, key)
    assert (ingest.device(db, new), ingest.device(db, two)) == ("van 1", "van 2") and new not in str([tuple(row) for row in db.execute("SELECT * FROM device")])


def test_only_new_numbers(db: sqlite3.Connection) -> None:
    ingest.add_device(db, "van 1"), ingest.add_device(db, "van 2")
    assert ingest.keep(db, "van 1", [{"number": 1}, {"number": 2}], 0) == [1, 2]
    assert ingest.keep(db, "van 1", [{"number": 2}, {"number": 3}, {"number": 3}], 0) == [3]
    assert ingest.keep(db, "van 2", [{"number": 1}], 0) == [1]


# ----- live -----
class Clock:
    """Time passes only when somebody sleeps. So a slow computer changes nothing."""

    def __init__(self) -> None:
        self.now = 0.0

    def time(self) -> float:
        return self.now

    async def sleep(self, seconds: float) -> None:
        self.now += seconds


@pytest.fixture
def hear(db: sqlite3.Connection, tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Callable[..., list[tuple]]:
    def listen(shop: str | None, seen: int | None, meanwhile: Callable[[], object] = lambda: None) -> list[tuple]:
        clock, opened, hello, place = Clock(), [], [], live.last(db) if seen is None else min(seen, live.last(db))
        monkeypatch.setattr(live, "time", clock)
        monkeypatch.setattr(live, "asyncio", SimpleNamespace(sleep=clock.sleep, to_thread=asyncio.to_thread))

        def open_db() -> sqlite3.Connection:
            opened.append(connect(tmp_path / "t.sqlite"))
            return opened[0]

        async def go() -> list[tuple]:
            heard = []
            async for event in live.follow(open_db, shop, seen, 0.1):
                if event.raw_data:
                    heard.append((event.id, event.event, json.loads(event.raw_data)))
                else:
                    hello.append(event.id)
                    meanwhile()
            return heard

        heard = asyncio.run(go())
        assert hello == [str(place)], "a number from the start, so that nothing is missed if the line breaks at once"
        with pytest.raises(sqlite3.ProgrammingError, match="closed"):
            opened[0].execute("SELECT 1")
        return heard
    return listen


def test_from_where_you_stopped(db: sqlite3.Connection, hear: Callable[..., list[tuple]], monkeypatch: pytest.MonkeyPatch) -> None:
    for n, shop in enumerate(("amal", "badr", "amal", None, "amal")):
        live.tell(db, "parcel", {"n": n}, 0, shop)
    assert hear("amal", 1) == [("3", "parcel", {"n": 2}), ("5", "parcel", {"n": 4})]
    assert [number for number, _, _ in hear(None, 0)] == ["1", "2", "3", "4", "5"]
    monkeypatch.setattr(live, "AT_ONCE", 2)
    assert [number for number, _, _ in hear(None, 0)] == ["1", "2", "3", "4", "5"], "a long break is made up for in several steps, without a wait"


def test_whoever_comes_new_hears_only_what_is_new(db: sqlite3.Connection, hear: Callable[..., list[tuple]]) -> None:
    live.tell(db, "parcel", {"n": 1}, 0)
    assert hear(None, None) == []
    assert [data for _, _, data in hear(None, None, lambda: live.tell(db, "parcel", {"n": 2}, 0))] == [{"n": 2}]


@pytest.mark.parametrize("seen", [7, 10**30])
def test_a_number_that_does_not_exist_yet(db: sqlite3.Connection, hear: Callable[..., list[tuple]], seen: int) -> None:
    """The table came back from a backup, or somebody made the number up. Nobody waits for event 8 in silence."""
    live.tell(db, "parcel", {"n": 1}, 0)
    assert [data for _, _, data in hear(None, seen, lambda: live.tell(db, "parcel", {"n": 2}, 0))] == [{"n": 2}]


# ----- around each request -----
@pytest.fixture
def front() -> tuple[TestClient, list[dict]]:
    app, lines = FastAPI(), []
    app.add_middleware(Front, write=lambda line: lines.append(json.loads(line)))

    @app.get("/parcels/{number}")
    def one(number: int) -> dict:
        return {"request": REQUEST.get(), "left": 1 // number}

    return TestClient(app, raise_server_exceptions=False), lines


def test_a_number_for_each_request(front: tuple[TestClient, list[dict]]) -> None:
    web, lines = front
    answer = web.get("/parcels/7", headers={"X-Request-ID": "from-the-proxy-1"})
    assert answer.headers["X-Request-ID"] == answer.json()["request"] == lines[0]["request"] == "from-the-proxy-1"
    assert (lines[0]["route"], lines[0]["status"], lines[0]["method"]) == ("/parcels/{number}", 200, "GET") and REQUEST.get() == "-"
    for bad in ("short", "x" * 65, 'evil"} {"who": "desk', "with space"):
        assert web.get("/parcels/7", headers={"X-Request-ID": bad}).headers["X-Request-ID"] != bad


def test_a_line_even_when_it_breaks(front: tuple[TestClient, list[dict]]) -> None:
    web, lines = front
    assert web.get("/parcels/0").status_code == 500 and web.get("/nothing").status_code == 404
    assert [(line["status"], line["route"]) for line in lines] == [(500, "/parcels/{number}"), (404, "no route")]


def test_a_stream_is_not_held_back() -> None:
    sent = []

    async def app(scope, receive, send) -> None:
        await send({"type": "http.response.start", "status": 200, "headers": []})
        for n in range(3):
            await send({"type": "http.response.body", "body": b"x", "more_body": n < 2})
            sent.append(len(out))

    out: list[dict] = []

    async def send(message: dict) -> None:
        out.append(message)

    asyncio.run(Front(app, write=lambda line: None)({"type": "http", "method": "GET", "headers": []}, None, send))
    assert sent == [2, 3, 4], "each piece is outside before the next one is made"


# ----- the audit -----
def test_two_rows_for_each(db: sqlite3.Connection) -> None:
    with audit.audited(db, "person 1", "send out", "parcel 7", lambda: 1.0):
        pass
    with pytest.raises(NotThere), audit.audited(db, "person 1", "send out", "parcel 8", lambda: 2.0):
        raise NotThere("There is no parcel 8.")
    with pytest.raises(OSError), audit.audited(db, "person 1", "send out", "parcel 9", lambda: 3.0):
        raise OSError("the disk is full")
    rows = [(row["about"], row["phase"], row["why"]) for row in db.execute("SELECT * FROM audit ORDER BY id")]
    assert rows == [("parcel 7", "asked", None), ("parcel 7", "done", None), ("parcel 8", "asked", None), ("parcel 8", "refused", "There is no parcel 8."), ("parcel 9", "asked", None), ("parcel 9", "broke", "OSError")]
    assert audit.open_ends(db) == []


def test_an_open_end_can_be_seen_and_nothing_can_be_changed(db: sqlite3.Connection) -> None:
    db.execute("INSERT INTO audit (at, request, who, what, about, phase) VALUES (1, 'r-1', 'person 1', 'send out', 'parcel 7', 'asked')")     # … and the power fails
    with audit.audited(db, "person 1", "send out", "parcel 7"):
        pass                                                       # they try again, and it works. But how did the first one end?
    assert [row["request"] for row in audit.open_ends(db)] == ["r-1"]
    for sql in ("DELETE FROM audit", "UPDATE audit SET who = 'nobody'"):
        with pytest.raises(sqlite3.IntegrityError, match="only added to"):
            db.execute(sql)`,
  pitfalls: [
    B('سألت الطابعة داخل دالة المسار. يوم تعطلت انتظر كل متجر عشر ثوانٍ، ثم ضغط مرة ثانية. اكتب الوظيفة وأجب، ودع العامل ينتظر.', 'You asked the printer inside of the request. On the day it was down each shop waited for ten seconds, and then pressed again. Write the job, answer, and let the worker do the waiting.'),
    B('بحثت بالرقم وحده، ثم كتبت `if parcel["shop"] != who.shop` في كل مسار. في المسار السابع نسيته، ولم يلاحظ أحد. ضع السؤال داخل البحث.', 'You searched by the number alone, and wrote an `if parcel["shop"] != who.shop` into each route. In the seventh you forgot it, and nobody noticed. Put the question into the search.'),
    B('سألت الطابعة داخل المعاملة. القفل لا يُفتح حتى تجيب، فوقف كل من يريد أن يكتب، عند الخادمين معاً. اسأل أولاً، ثم ابدأ المعاملة.', 'You asked the printer inside of the transaction. The lock is held until it answers, so everybody who wanted to write stood still, at both servers. Ask first, and then begin the transaction.'),
    B('قرأت الصف، ثم سألت الطابعة، ثم كتبت بحسب ما قرأته قبلها. في تلك الثواني كتب عامل آخر. اجعل الشرط في جملة الكتابة نفسها: `WHERE label IS NULL`.', 'You read the row, asked the printer, and then wrote by what you had read before. In those seconds another worker had written. Put the condition into the sentence that writes: `WHERE label IS NULL`.')
  ],
  test: [
    Q(B('أي سطر لا مكان له في `desk.py`؟', 'Which of these lines has no place in `desk.py`?'), [B('`raise HTTPException(409)`', '`raise HTTPException(409)`'), B('`raise WrongState("…")`', '`raise WrongState("…")`'), B('`with transaction(db):`', '`with transaction(db):`'), B('`if who.shop is None:`', '`if who.shop is None:`')], B('الرموز عند الباب وحده. السكربت الليلي ينادي `desk.py` أيضاً، ولا معنى عنده لرمز HTTP.', 'The codes live at the door only. The script of the night calls `desk.py` as well, and an HTTP code means nothing there.')),
    Q(B('فتح أحدهم اتصال SQLite واحداً في `lifespan`، وتستعمله كل الطلبات. ما الخطر؟', 'Somebody opened a single SQLite connection in the `lifespan`, and all requests use it. What is the danger?'), [B('طلبان معاً في معاملة واحدة', 'Two requests in one transaction'), B('فتح القاعدة مع كل طلب', 'The database is opened for each request'), B('ضياع الجداول عند الإيقاف', 'The tables are lost at the stop'), B('قراءة الإعدادات مرتين', 'The settings are read twice')], B('المعاملة للاتصال، لا للطلب. فإن تراجع أحدهما ضاع ما كتبه الآخر. اتصال واحد لكل طلب، وعمره عمر الطلب.', 'A transaction belongs to the connection, and not to the request. If one is rolled back, the work of the other is lost. Each request has a connection of its own, for as long as it lasts.')),
    Q(B('كتب أحدهم `DESK_PROXYS` بدل `DESK_PROXIES`، وبدأ الخادم بلا كلمة. ما الذي كان سيكشف الخطأ؟', 'Somebody wrote `DESK_PROXYS` in place of `DESK_PROXIES`, and the server started without a word. What would have shown the mistake?'), [B('رفض كل اسم `DESK_` لا نعرفه', 'To refuse a `DESK_` name that we do not know'), B('قراءة المتغير مع كل طلب جديد', 'To read the variable again with each request'), B('كتابة كل المتغيرات في السجل', 'To write all of the variables into the log'), B('حد أقصى لطول القيمة', 'A limit for the length of the value')], B('الاسم الخاطئ لا يقرؤه أحد، فتعمل القيمة الأصلية. و`extra="forbid"` يوقف الخادم ويقول الاسم. أما السجل فلا تُكتب فيه الأسرار.', 'Nobody reads the wrong name, so the default is used. With `extra="forbid"` the server stops, and says the name. And secrets do not belong into a log.')),
    T(B('يُرفع `NotThere()`. ما الرمز الذي يخرج؟\n\n```python\nclass NotThere(Problem): ...\n\nCODES = {Problem: 400, NotThere: 404}\ncode = next(c for k, c in CODES.items() if isinstance(error, k))\n```', 'A `NotThere()` is raised. Which code comes out?\n\n```python\nclass NotThere(Problem): ...\n\nCODES = {Problem: 400, NotThere: 404}\ncode = next(c for k, c in CODES.items() if isinstance(error, k))\n```'), ['400', '400 Bad Request'], B('`Problem` يأتي أولاً في القاموس، و`NotThere` نوع منه، فيقف البحث عنده. ضع الأنواع الدقيقة أولاً، أو ابحث عن أقرب نوع.', '`Problem` comes first in the dictionary, and `NotThere` is a kind of it, so the search stops there. Put the more exact kinds first, or look for the closest one.'), null, 'class Problem(Exception): ...\nclass NotThere(Problem): ...\nCODES = {Problem: 400, NotThere: 404}\nerror = NotThere()\nprint(next(c for k, c in CODES.items() if isinstance(error, k)))'),
    Q(B('اختبار ينجح وحده، ويفشل حين تعمل الاختبارات كلها. وفي الملف `app.dependency_overrides[now]`. أين تنظر؟', 'A test passes alone, and fails when all of the tests run. The file has `app.dependency_overrides[now]` in it. Where do you look?'), [B('تبديل تركه اختبار سابق', 'A replacement that an earlier test left behind'), B('الساعة الحقيقية في الخادم', 'The real clock of the server, and its time zone'), B('ترتيب المسارات في التطبيق', 'The order of the routes in the app'), B('سرعة الحاسوب في تلك اللحظة', 'The speed of the computer just then')], B('القاموس يعيش مع التطبيق، لا مع الاختبار. امسحه في fixture بعد كل اختبار، أو اصنع تطبيقاً جديداً لكل واحد.', 'The dictionary lives with the app, and not with the test. Clear it in a fixture after each test, or make a new app for each one.')),
    Q(B('طابعة الاختبارات تجيب دائماً بـ `201`. ما الذي لم تختبره بعد؟', 'The printer in your tests always answers with a `201`. What have you not tested yet?'), [B('ما تفعله حين لا تجيب', 'What you do when it does not answer'), B('أن الملصق يُكتب في صف الطرد', 'That the label is written into the row'), B('أن رقم الوظيفة يُرسل معها', 'That the number of the job is sent'), B('أن المتجر يرى ملصقه بعدها', 'That the shop can see its label')], B('الطابعة التي لا تمرض أبداً تخفي نصف كودك: المهلة، والمحاولة الثانية، و`failed`. اجعل طابعة الاختبار ترفض وتتأخر.', 'A printer that is never ill hides half of your code: the timeout, the second try, and `failed`. Let the printer of the tests refuse, and be late.')),
    T(B('مجمع فيه 10 اتصالات. و`/live` يأخذ واحداً بتبعية فيها `yield`، ويبث ساعات. كم مستمعاً يكفي حتى لا يبقى اتصال لأحد؟', 'A pool has 10 connections. `/live` takes one by a dependency with a `yield`, and streams for hours. How many listeners does it take until there is none left for anybody?'), ['10', 'ten'], B('التبعية لا تُغلق حتى ينتهي إرسال الجواب، والبث لا ينتهي. خذ الاتصال عند كل نظرة وأعده، أو افتح اتصالاً خارج المجمع.', 'The dependency is not closed before the whole answer is sent, and a stream does not end. Take a connection for each look and give it back, or open one outside of the pool.')),
    O(B('رتّب طريق خطأ `WrongState` من `desk.py` إلى من أرسل الطلب.', 'Put the way of a `WrongState` in order, from `desk.py` to whoever sent the request.'), [B('ترفعه الدالة في `desk.py`', 'The function in `desk.py` raises it'), B('تتراجع المعاملة عما كُتب', 'The transaction takes back what was written'), B('يكتب الدفتر `refused` مع السبب', 'The audit writes `refused`, with the reason'), B('يجد المعالج رمزه في `CODES`', 'The handler finds its code in `CODES`'), B('يخرج `409` مع جملة مفهومة', 'A `409` goes out, with a sentence for a person')], B('الخطأ يصعد من الداخل إلى الخارج، وكل طبقة تفعل ما يخصها. لذلك يقف الدفتر خارج المعاملة: لو كان داخلها لتراجع معها.', 'The error climbs from the inside out, and each layer does its own part. That is why the audit stands outside of the transaction: inside, it would be rolled back with it.')),
    Q(B('يطلب المدير أن ترسل لموظف كلمة سره القديمة بالبريد. ماذا تجيب؟', 'Your manager asks you to mail an employee their old password. What do you answer?'), [B('لا نعرفها: عندنا بصمتها فقط', 'We do not know it: we only have its hash'), B('نرسلها بعد أن نتأكد من البريد', 'We send it, once we have checked the address'), B('نفك البصمة بمفتاح الخادم', 'We decrypt the hash with the key of the server'), B('نرسل نصفها الأول فقط', 'We send only the first half of it')], B('نرسل رابطاً يعمل مرة واحدة لكتابة كلمة جديدة. والموقع الذي يستطيع أن يرسل لك كلمتك القديمة يحفظها نصاً.', 'We send a link that works once, to choose a new one. A site that can send you your old password keeps it as plain text.')),
    Q(B('رفعت جهد argon2 اليوم. متى يتغير صف كل حساب قديم؟', 'Today you made argon2 work harder. When does the row of each old account change?'), [B('عند أول دخول ناجح له', 'When its owner next signs in'), B('الليلة، بسكربت واحد', 'Tonight, with one script'), B('حين يبدأ الخادم من جديد', 'When the server starts again'), B('فور تغيير الرقم في الكود', 'As soon as the number in the code changes')], B('لا طريق من البصمة إلى الكلمة، فلا يستطيع سكربت أن يعيد حسابها. عند الدخول تكون الكلمة في يدك لحظة، و`check_needs_rehash` يقول إن الوقت حان.', 'There is no way from the hash back to the password, so no script can work it out anew. At the sign-in you have it for a moment, and `check_needs_rehash` says that it is time.')),
    Q(B('`/sign-in` يجيب في 2 مللي ثانية عن بريد غريب، وفي 90 عن بريد عندنا. والنص واحد. ماذا يكسب المهاجم؟', '`/sign-in` answers in 2 ms for a strange email, and in 90 for one of ours. The text is the same. What does an attacker gain?'), [B('قائمة بمن لهم حساب عندنا', 'A list of who has an account with us'), B('كلمات السر في وقت أقل', 'The passwords, in less time'), B('السر الذي يوقّع التصاريح', 'The secret that signs the passes'), B('عدد الخوادم وراء الوكيل', 'The number of servers behind the proxy')], B('يجرّب مليون بريد ويقيس الزمن. لذلك نحسب بصمة لحساب لا وجود له أيضاً، فيتساوى الوقتان.', 'They try a million addresses, and measure the time. That is why we work out a hash for an account that does not exist, too, and then both take as long.')),
    Q(B('مهاجم كتب في رأس التصريح `"alg": "none"` وحذف التوقيع. أي جزء يوقفه؟\n\n```python\njwt.decode(token, secret, algorithms=["HS256"],\n           issuer="delivery-desk", options={"require": ["exp"]})\n```', 'An attacker wrote `"alg": "none"` into the head of a pass, and took the signature away. Which part stops this?\n\n```python\njwt.decode(token, secret, algorithms=["HS256"],\n           issuer="delivery-desk", options={"require": ["exp"]})\n```'), [B('`algorithms=["HS256"]`', '`algorithms=["HS256"]`'), B('`issuer="delivery-desk"`', '`issuer="delivery-desk"`'), B('`options={"require": ["exp"]}`', '`options={"require": ["exp"]}`'), B('`token`', '`token`')], B('نحن نقول كيف يُفحص التصريح. ولو أخذنا الطريقة من رأسه لاختارها من كتبه. أما `issuer` و`exp` فيستطيع أي أحد أن يكتبهما.', 'We say how a pass is checked. If we took the way from its head, whoever wrote it would choose. An `issuer` and an `exp` can be written by anybody.')),
    Q(B('نُقل حساب من المكتب إلى متجر `amal` في 10:00. وتصريحه القصير صُنع في 9:55 لربع ساعة. ماذا يرى في 10:05؟', 'At 10:00 an account was moved from the desk to the shop `amal`. Its short pass was made at 9:55, for a quarter of an hour. What does it see at 10:05?'), [B('كل الطرود، حتى 10:10', 'All parcels, until 10:10'), B('طرود `amal` وحدها', 'Only the parcels of `amal`'), B('`401`، لأن الدور تغيّر', 'A `401`, as the role has changed'), B('ما أُدخل قبل 10:00', 'What was brought before 10:00')], B('الدور مكتوب في التصريح، ولا نسأل القاعدة. التغيير يصل مع التجديد. إن كان هذا كثيراً على باب خطير، فاسأل القاعدة عند ذلك الباب.', 'The role is written in the pass, and we do not ask the database. The change comes with the next renewal. If that is too long for a dangerous door, ask the database at that door.')),
    T(B('متجر `badr` يرسل `POST /parcels/2/van`، والطرد 2 له. لكن السيارات للمكتب وحده. أي رمز يعود؟', 'The shop `badr` sends `POST /parcels/2/van`, and parcel 2 is its own. But only the desk may use the vans. Which code comes back?'), ['403', '403 Forbidden'], B('نعرف من هو، والطرد طرده، والدور لا يسمح. أما `404` فلما ليس له، و`401` لمن لا نعرفه.', 'We know who it is, and the parcel is theirs, but the role does not allow it. A `404` is for what is not theirs, and a `401` for somebody whom we do not know.')),
    T(B('لحساب أمل ثلاثة أجهزة، وكل جهاز دخل وحده. وصل تصريح تجديد الهاتف مرتين. كم جهازاً يبقى في الداخل؟', 'The account of Amal has three devices, and each of them has signed in by itself. The refresh token of the phone came twice. How many devices stay signed in?'), ['2', 'two'], B('كل دخول بدأ عائلة، ونلغي عائلة الهاتف كلها. والجهازان الآخران لم يُسرق منهما شيء.', 'Each sign-in began a family, and we end the whole family of the phone. Nothing was stolen from the other two.')),
    O(B('انتهى التصريح القصير في برنامج يعمل جيداً. رتّب ما يفعله.', 'The short pass of a well-written program has run out. Put what it does in order.'), [B('يصل إليه `401`', 'It gets a `401`'), B('يرسل تصريح التجديد إلى `/renew`', 'It sends the refresh token to `/renew`'), B('يحفظ التصريحين الجديدين', 'It saves the two new passes'), B('يعيد طلبه مرة واحدة', 'It sends its request once more')], B('الحفظ قبل الإعادة: لو انقطع بينهما فالقديم مات والجديد ضاع. ومرة واحدة، وإلا دار إلى الأبد حين يُوقف الحساب.', 'It saves before it sends again: if it stopped in between, the old one would be dead and the new one lost. And only once, or it goes round for ever when an account was stopped.')),
    Q(B('أي هذه لا يذهب إلى الطابور، بل ينتظره الجواب؟', 'Which of these does not go into the queue, so that the answer waits for it?'), [B('هل توجد سيارة بهذا الاسم؟', 'Is there a van with this name?'), B('طباعة ملصق الطرد', 'Printing the label of a parcel'), B('تقرير الشهر لكل المتاجر', 'The report of the month for all shops'), B('رسالة للزبون: طردك في الطريق', 'A message: your parcel is on its way')], B('نتيجته تغيّر الجواب: `200` أو `404`. ما يحتاج إليه المنادي ليقرر لا يُؤجَّل، وما عداه يذهب إلى الجدول.', 'Its result changes the answer: a `200` or a `404`. What callers need in order to decide is not put off, and all the rest goes into the table.')),
    Q(B('`finish` تكتب النتيجة بشرط: `WHERE id = ? AND lease = ?`. ماذا يمنع الشرط الثاني؟', '`finish` writes the result on a condition: `WHERE id = ? AND lease = ?`. What does the second one prevent?'), [B('نتيجة عامل صارت وظيفته لغيره', 'The result of a worker that has lost its job'), B('أن يأخذ عاملان الوظيفة نفسها معاً', 'That two workers take the same job at once'), B('أن تُنفذ الوظيفة مرتين', 'That a job is done twice'), B('أن تضيع الوظيفة عند انقطاع التيار', 'That a job is lost when the power fails')], B('عامل نام دقيقة ثم قال «انتهيت» لا يكتب فوق نتيجة من أكمل بعده. أما التنفيذ مرتين فلا يمنعه شيء، لذلك نجعله بلا ضرر.', 'A worker that slept for a minute and then says “done” does not write over the result of the next one. Nothing prevents that a job is done twice, so we make it harmless.')),
    Q(B('طُبع الملصق، وانقطع الخط قبل أن يصل جواب الطابعة. ثم حاول العامل ثانية ومعه المفتاح نفسه. ماذا عندنا؟', 'The label was printed, and the line broke before the answer of the printer came. The worker tries again, with the same key. What do we have?'), [B('ملصق واحد في صف الطرد', 'One label, in the row of the parcel'), B('ملصقان لطرد واحد', 'Two labels for one parcel'), B('وظيفة `failed` بلا ملصق', 'A `failed` job, and no label'), B('طرد ينتظر من ينظر إليه', 'A parcel that waits for a person')], B('المفتاح هو رقم الوظيفة، فلا يتغير بين المحاولات. رأته الطابعة قبل قليل، فأعادت الملصق الأول. ولو صنعنا مفتاحاً لكل محاولة لطُبع اثنان.', 'The key is the number of the job, so it is the same for each try. The printer has seen it before, and returned the first label. With a new key for each try, it would have printed two.')),
    Q(B('وظيفة تقرأ ملفاً ضخماً، فيموت كل عامل يأخذها، ثم يُشغَّل من جديد. كيف صار الجدول بعد ساعة؟', 'A job reads a huge file. Each worker that takes it dies, and is started again. What does the table look like an hour later?'), [B('هي `failed`، والباقي أُنجز', 'It is `failed`, and the rest is done'), B('هي `running`، والباقي ينتظر', 'It is `running`, and the rest is waiting'), B('هي `new`، وتبدأ كل نصف دقيقة', 'It is `new`, and begins each half a minute'), B('هي `done`، ونتيجتها فارغة', 'It is `done`, and its result is empty')], B('عددنا المحاولة عند الأخذ، لا عند الفشل: فالميت لا يكتب خطأ. وبعد الثالثة يكتب `take` في الصف: `the worker died each time`.', 'We counted the try when it was taken, and not when it failed: who is dead writes no error. After the third one, `take` writes into the row: `the worker died each time`.')),
    Q(B('وصلت من `van 2` الرسائل 1 و2 و4. ماذا تعرف؟', 'The messages 1, 2 and 4 have come from `van 2`. What do you know?'), [B('الرسالة 3 لم تصل بعد', 'Message 3 has not come yet'), B('ساعة الجهاز متأخرة', 'The clock of the device is slow'), B('الرسالة 4 نسخة مكررة', 'Message 4 is a repeat'), B('الطرد 3 لم يُسلّم', 'Parcel 3 was not delivered')], B('الجهاز يعدّ رسائله بلا فجوات. فالفجوة خبر: شيء في الطريق، أو ضاع. اسأل عنه قبل أن تكتب تقرير اليوم.', 'The device counts its messages without gaps. So a gap is news: something is still on its way, or was lost. Ask for it before you write the report of the day.')),
    Q(B('في دفعة من `van 1` رسالة عن طرد في `van 2`. ماذا تفعل الوظيفة؟', 'A batch of `van 1` has a message about a parcel that is in `van 2`. What does the job do?'), [B('تكتب الرفض وتكمل الباقي', 'It writes down the refusal, and goes on'), B('تفشل، فيحاول عامل آخر', 'It fails, and then another worker tries'), B('تنقل الطرد إلى `van 1`', 'It moves the parcel to `van 1`'), B('تحذف الدفعة كلها', 'It deletes the whole batch')], B('المفتاح يقول من يتكلم، لا أن ما يقوله صحيح. ورسالة خاطئة واحدة لا تحبس 200 رسالة صحيحة وراءها.', 'The key says who is speaking, and not that it is true. And one wrong message does not hold back 200 good ones behind it.')),
    T(B('مدة الإعارة 30 ثانية. أخذ العامل الوظيفة عند الصفر، ونادى `beat` عند 20 وعند 40، ومات عند 47. بعد كم ثانية من موته يأخذها غيره؟', 'A lease lasts 30 seconds. A worker took the job at zero, called `beat` at 20 and at 40, and died at 47. How many seconds after that can another one take it?'), ['23', '23 s', '23 seconds'], B('آخر `beat` عند 40 مدّ الإعارة إلى 70، ثم 70 ناقص 47. إعارة أقصر تعيد الوظيفة أسرع، لكن عاملاً بطيئاً قد يخسرها وهو حي.', 'The last `beat` at 40 made the lease last until 70, and then it is 70 minus 47. A shorter lease brings the job back sooner, but a slow worker may lose it while it is alive.'), null, 'print(40 + 30 - 47)'),
    T(B('مع `202` تذهب ترويسة فيها عنوان الوظيفة: `/jobs/…`. ما اسمها؟', 'With a `202` goes a header that has the address of the job: `/jobs/…`. What is its name?'), ['Location', 'location'], B('اسم معروف في HTTP، يفهمه أي برنامج بلا شرح منك. ومن ينادينا يسأل هذا العنوان حتى تصير الحالة `done`.', 'It is a well-known name in HTTP, and any program understands it without your help. Whoever calls us asks at this address until the state is `done`.')),
    O(B('الطابعة مريضة في أول محاولة. رتّب حياة الملصق.', 'The printer is ill at the first try. Put the life of the label in order.'), [B('تُكتب الوظيفة مع الطرد', 'The job is written together with the parcel'), B('يأخذها عامل، وتُعد محاولة', 'A worker takes it, and one try is counted'), B('ترفض الطابعة، فتعود وموعدها بعد 5 ثوانٍ', 'The printer refuses, and it goes back: due in 5 seconds'), B('يأخذها عامل مرة ثانية', 'A worker takes it again'), B('يُكتب الملصق وخبره معاً', 'The label and its news are written together')], B('في كل لحظة هناك صف يقول ما بقي. اقطع التيار بين أي خطوتين: لا يضيع ملصق، وأسوأ ما يحدث محاولة زائدة.', 'At each moment there is a row that says what is left to do. Let the power fail between any two of these: no label is lost, and the worst is one more try.')),
    Q(B('200 شاشة تسأل كل عشر ثوانٍ، والجواب كل مرة قائمة بـ 3,000 طرد. ما أول ما تغيّره؟', '200 screens ask every ten seconds, and each answer is a list of 3,000 parcels. What do you change first?'), [B('السؤال: ما الجديد بعد رقمي؟', 'The question: what is new after my number?'), B('الخادم: جهاز أقوى مرتين', 'The server: a machine that is twice as strong'), B('الطريقة: WebSocket لكل شاشة', 'The way: a WebSocket for each of the screens'), B('الوقت: مرة كل عشر دقائق', 'The time: once every ten minutes')], B('مع `?after=120` يصير الجواب فارغاً في أكثر المرات، وسؤاله في القاعدة رخيص. سطر واحد يعطيك أكثر مما يعطيه خادم جديد.', 'With `?after=120` most of the answers are empty, and the database finds that out quickly. This one line gives you more than a new server would.')),
    Q(B('يكتب الزبون ملاحظة فيها سطر فارغ، وأنت تضعها كما هي بعد `data:` في بث SSE. ما الخطر؟', 'A customer writes a note with an empty line in it, and you put it as it is after `data:` in an SSE stream. What is the danger?'), [B('أن يكتب حدثاً باسمنا', 'An event in our name that we never wrote'), B('أن يُقطع البث عن الجميع', 'The stream is cut for all of the listeners'), B('أن تضيع المسافات من النص', 'The spaces of the text are lost'), B('أن يتحول الحدث إلى تعليق', 'The event turns into a comment')], B('السطر الفارغ ينهي الحدث، وما بعده يقرؤه المتصفح حدثاً جديداً. أرسل JSON: السطر الجديد فيه حرفان `\\n`. أو أعط كل سطر `data:` خاصة به.', 'An empty line ends an event, and the browser reads what follows as a new one. Send JSON, where a line break is the two letters `\\n`. Or give each line a `data:` of its own.')),
    Q(B('فتح أحدهم ثماني نوافذ من اللوحة على HTTP/1.1. ست تعمل، والسابعة لا تحمّل شيئاً، والخادم هادئ. لماذا؟', 'Somebody has eight windows of the board open, over HTTP/1.1. Six of them work, the seventh loads nothing, and the server is quiet. Why?'), [B('المتصفح يكتفي بستة خطوط للموقع', 'The browser opens six lines for a site, and no more'), B('uvicorn لا يقبل أكثر من ستة مستمعين', 'uvicorn does not take more than six listeners'), B('التصريح يعمل في ست نوافذ فقط', 'A pass works in six windows, and in no more than that'), B('القاعدة مقفلة منذ النافذة السادسة', 'The database is locked since the sixth window')], B('كل بث يأخذ خطاً ولا يعيده. ومع HTTP/2 تمر كلها في خط واحد. لذلك ضع أمام الخادم وكيلاً يتكلم HTTP/2.', 'Each stream takes a line, and does not give it back. With HTTP/2 all of them go through a single one. So put a proxy in front that speaks HTTP/2.')),
    Q(B('في `room.py` امتلأ طابور أحد المستمعين. ماذا يفعل الخادم؟', 'In `room.py`, the queue of one listener is full. What does the server do?'), [B('يغلق خط هذا المستمع', 'It closes the line of this listener'), B('ينتظر حتى يفرغ مكان في الطابور', 'It waits until there is room in the queue'), B('يحذف أقدم الرسائل بصمت', 'It drops the oldest messages in silence'), B('يضاعف طول الطابور', 'It makes the queue twice as long')], B('البطيء لا يوقف الباقين، ولا يملأ الذاكرة. ومن أُغلق خطه يعرف ذلك ويعود. أما الحذف بصمت فيترك شاشة خاطئة لا يعرف بها أحد.', 'One slow listener does not stop the others, and does not fill the memory. Whoever is out knows it, and comes back. To drop messages in silence leaves a wrong screen, and nobody knows.')),
    Q(B('الأخبار تصل إلى كل الخوادم عبر Redis pub/sub. لماذا نُبقي جدول `event`؟', 'The news gets to all servers by Redis pub/sub. Why do we keep the table `event`?'), [B('لمن كان بلا خط لحظة الخبر', 'For those who had no line at that moment'), B('لأن Redis لا يرسل JSON', 'Because Redis cannot send any JSON'), B('ليعمل البث بلا تصريح', 'So that the stream works without a pass'), B('ليصل الخبر قبل المعاملة', 'So that the news comes before the transaction')], B('pub/sub لا يتذكر: من فاته الخبر فاته. والجدول يتذكر، ومعه الرقم. فيقول الأول «هناك جديد»، ويقول الثاني ما هو.', 'pub/sub does not remember: what you missed is gone. The table does, and it has the number. So the first one says “there is something new”, and the second one says what.')),
    Q(B('مع كل نسخة جديدة ينقطع 4,000 مستمع في لحظة واحدة، ثم يقع الخادم الجديد. ما العلاج؟', 'At each release 4,000 listeners lose their line at one moment, and then the new server falls over. What is the cure?'), [B('يعود كل واحد بعد وقت عشوائي', 'Each of them comes back after a random time'), B('يعود الجميع معاً بعد خمس ثوانٍ', 'All of them come back after exactly five seconds'), B('ننشر النسخ في الليل فقط', 'We release new versions only at night'), B('نجعل الخادم الجديد أقوى', 'We give the new server more strength')], B('خمس ثوانٍ للجميع تؤخر الموجة ولا تكسرها. والوقت العشوائي ينشرها على نصف دقيقة، فيأخذهم الخادم واحداً بعد آخر.', 'Five seconds for all only moves the wave by five seconds. A random time spreads it over half a minute, and the server takes them one after the other.')),
    T(B('آخر رقم رآه متجر `amal` هو 41. وفي الجدول بعده: 42 لـ `badr`، و43 لـ `amal`، و44 لـ `badr`. كم حدثاً يصل إليه حين يعود؟', 'The last number that the shop `amal` has seen is 41. After it the table has 42 for `badr`, 43 for `amal`, and 44 for `badr`. How many events does it get when it comes back?'), ['1', 'one'], B('البحث يسأل سؤالين معاً: ما بعد رقمي، وما هو لي. فالبث باب مثل غيره، ومن نسي السؤال الثاني أسمع المتاجر أخبار بعضها.', 'The search asks both: what is after my number, and what is mine? A stream is a door like any other. Whoever forgets the second question lets the shops hear about each other.')),
    T(B('صُنع التصريح في 10:00 لمدة 900 ثانية، وفُتح البث به في 10:06. بعد كم دقيقة من فتحه ينتهي البث؟', 'A pass was made at 10:00 for 900 seconds, and a stream was opened with it at 10:06. How many minutes after its opening does the stream end?'), ['9', 'nine', '9 minutes'], B('البث ينتهي مع التصريح، في 10:15. ثم يعود المستمع بتصريح جديد وبآخر رقم رآه. ومن أُوقف حسابه لا يعود.', 'The stream ends with the pass, at 10:15. Then the listener comes back with a new pass, and with the last number that it saw. Whoever was stopped does not come back.'), null, 'print(900 // 60 - 6)'),
    Q(B('أي هذه الأعمال مكانه middleware، لا دالة ولا `Depends`؟', 'Which of these belongs into a middleware, and not into a function or a `Depends`?'), [B('سطر في السجل لكل طلب', 'A line in the log for each request'), B('من يحق له إرسال سيارة', 'Who is allowed to send out a van'), B('هل مفتاح السيارة صحيح', 'Whether the key of a van is right'), B('هل الطرد في الجدول', 'Whether a parcel is in the table')], B('ما يخص كل طلب، ولو رُفض أو لم يجد مساراً، يُكتب في طبقة حوله. والثلاثة الأخرى تخص بعض الأبواب فقط.', 'What belongs to each request, also to one that was refused or that found no route, goes into a layer around it. The other three belong to some of the doors only.')),
    Q(B('يقرأ لك زبون رقم الطلب من رسالة الخطأ: `6f2c9b1e`. ماذا تفعل به؟', 'A customer reads you the number of the request from an error: `6f2c9b1e`. What do you do with it?'), [B('أبحث عنه في السجل', 'Look for it in the log'), B('أفك تشفيره لأرى الخطأ', 'Decrypt it, to see the error'), B('أحذف به الطلب المكسور', 'Delete the broken request with it'), B('أعرف منه رقم الطرد', 'Work out the number of the parcel')], B('الرقم نفسه مكتوب مع كل سطر تركه هذا الطلب: المسار، ومن أرسله، والخطأ كاملاً. والزبون لم يقرأ أي سر.', 'The same number stands on each line that this request has left: the route, who sent it, and the whole error. And the customer has not read any secret.')),
    Q(B('فشل دخول أحدهم. ماذا يصح أن يُكتب عنه في الدفتر؟', 'A sign-in has failed. What may the audit say about it?'), [B('`person 3`، أو: بريد لا نعرفه', '`person 3`, or: a strange email'), B('البريد كما كُتب في الحقل تماماً', 'The email, as it was typed into the field'), B('أول ثلاثة أحرف من الكلمة', 'The first three letters of the password'), B('بصمة الكلمة التي جُرّبت', 'The hash of the password that was tried')], B('بعض الناس يكتب كلمة سره في حقل البريد. فما كُتب في الحقل لا يدخل الدفتر أبداً: إن عرفناه كتبنا رقم صاحبه، وإلا قلنا إننا لا نعرفه.', 'Some people type their password into the field for the email. So what was typed never gets into the audit: if we know it, we write the number of the person, and else we say that we do not.')),
    Q(B('الوكيل في حاوية عنوانها `172.18.0.5`، وكل زوارك في السجل من هذا العنوان. ماذا تكتب؟', 'The proxy is in a container with the address `172.18.0.5`, and in your log all visitors come from there. What do you write?'), [B('`DESK_PROXIES=172.18.0.0/16`', '`DESK_PROXIES=172.18.0.0/16`'), B('`DESK_PROXIES=*`', '`DESK_PROXIES=*`'), B('`DESK_PROXIES=127.0.0.1`', '`DESK_PROXIES=127.0.0.1`'), B('`DESK_PROXIES=0.0.0.0/0`', '`DESK_PROXIES=0.0.0.0/0`')], B('نصدّق شبكة حاوياتنا وحدها. والنجمة و`0.0.0.0/0` تصدّقان الجميع، فيكتب كل زائر العنوان الذي يريده.', 'We believe only the network of our containers. The star and `0.0.0.0/0` believe everybody, and then each visitor writes the address that they like.')),
    Q(B('في الدفتر `asked` لاسترداد 900 ريال، ولا سطر بعده. ماذا تعرف؟', 'The audit has an `asked` for a refund of 900 riyals, and no row after it. What do you know?'), [B('بدأ، ولا نعرف كيف انتهى', 'It began, and we do not know its end'), B('رُفض لأن المبلغ كبير جداً', 'It was refused, as the sum is too large'), B('نجح، فلا حاجة إلى سطر آخر', 'It worked, so no other row was needed'), B('ألغاه من طلبه', 'Whoever asked for it has cancelled it')], B('انقطع التيار أو مات البرنامج في المنتصف. انظر في جدول المال نفسه: هل خرج المبلغ؟ لهذا نكتب سطرين لا سطراً.', 'The power failed, or the program died in the middle. Look into the table of the money itself: has it gone out? This is what the two rows are for.')),
    Q(B('جوابك فيه `grams: 500`، وتريد أن تعطي كيلوغرامات. أي طريق لا يكسر أحداً؟', 'Your answer has `grams: 500`, and you want to give kilograms. Which way breaks nobody?'), [B('حقل `kg` جديد بجانب `grams`', 'A new field `kg`, next to `grams`'), B('`grams: 0.5` مع بريد للجميع', '`grams: 0.5`, and a mail to everybody'), B('`kg` مكان `grams` في عطلة', '`kg` in place of `grams`, over a weekend'), B('`grams` نص: `"0.5 kg"`', '`grams` as a text: `"0.5 kg"`')], B('من يقرأ `grams` لا يرى فرقاً، ومن يريد الجديد يجده. وأسوأ الثلاثة الأخرى وحدة جديدة في حقل قديم: لا خطأ يظهر، والأرقام كلها خاطئة.', 'Whoever reads `grams` sees no difference, and whoever wants the new one finds it. The worst of the others is a new unit in an old field: no error appears, and all of the numbers are wrong.')),
    T(B('فتح الاتصال `10.0.0.8`، ومعه `X-Forwarded-For: 5.5.5.5, 203.0.113.9, 10.0.0.7`. وكل وكلائنا في `10.0.0.0/8`. من الزائر؟', 'The connection was opened by `10.0.0.8`, with `X-Forwarded-For: 5.5.5.5, 203.0.113.9, 10.0.0.7`. All of our proxies are in `10.0.0.0/8`. Who is the visitor?'), ['203.0.113.9'], B('نقرأ من اليمين: `10.0.0.8` منا، و`10.0.0.7` منا، والتالي ليس منا. أما `5.5.5.5` فكتبه الزائر نفسه.', 'We read from the right: `10.0.0.8` is ours, `10.0.0.7` is ours, and the next one is not. The `5.5.5.5` was written by the visitor.'), null, 'import ipaddress\nours = ipaddress.ip_network("10.0.0.0/8")\nway = "5.5.5.5, 203.0.113.9, 10.0.0.7".split(", ") + ["10.0.0.8"]\nprint(next(a for a in reversed(way) if ipaddress.ip_address(a) not in ours))'),
    T(B('المسار القديم يعمل حتى نهاية يونيو. أي ترويسة في جوابه تقول هذا الموعد للبرامج؟', 'The old route works until the end of June. Which header in its answer tells programs that date?'), ['Sunset', 'sunset'], B('ترويسة `Deprecation` تقول منذ متى صار قديماً، و`Sunset` تقول متى يتوقف. وقليل من البرامج يقرؤهما، فعدّ من يناديك واكتب إليهم أيضاً.', '`Deprecation` says since when it is old, and `Sunset` says when it stops. Few programs read them, so count who calls you, and write to them as well.')),
    O(B('تريد أن تحذف مساراً قديماً. رتّب الخطوات.', 'You want to delete an old route. Put the steps in order.'), [B('يعمل المسار الجديد بجانبه', 'The new route works next to it'), B('يقول القديم `Deprecation` و`Sunset`', 'The old one says `Deprecation` and `Sunset`'), B('تعدّ من ينادي القديم، بالاسم', 'You count who calls the old one, by name'), B('تكتب إلى من بقي منهم', 'You write to those who are left'), B('يصير العدد صفراً فتحذفه', 'The count is zero, and you delete it')], B('الحذف آخر خطوة، ويقرره العدد لا الموعد. ومن يحذف في الموعد بلا عدّ يعرف من كان يستعمله من الشكاوى.', 'To delete is the last step, and the count decides, and not the date. Whoever deletes on the date without counting learns from the complaints who was still using it.')),
    Q(B('على خادم جديد بدأ العامل قبل التطبيق، وتوقف: `no such table: job`. ما العلاج؟', 'On a new machine the worker started before the server, and stopped: `no such table: job`. What is the cure?'), [B('يصنع كل برنامج ما نقص من الجداول', 'Each program makes the tables that are missing'), B('ينتظر العامل دقيقة كاملة قبل أن يبدأ', 'The worker waits for a whole minute at its start'), B('نكتب في الدليل: الخادم أولاً', 'The guide says: start the server first'), B('يتجاهل العامل هذا الخطأ ويكمل', 'The worker ignores this error, and goes on')], B('لا أحد يضمن الترتيب. و`CREATE TABLE IF NOT EXISTS` بلا ضرر إن عملت مرتين. هذا ما حدث لأول نسخة من حلنا نحن.', 'Nobody can promise an order. A `CREATE TABLE IF NOT EXISTS` does no harm when it runs twice. This is what happened to the first version of our own solution.')),
    Q(B('يقرأ المتجر في `/jobs/…`: الاتصال بـ `10.0.3.7:8419` مرفوض. ما الخطأ هنا؟', 'In `/jobs/…` a shop reads: `connection to 10.0.3.7:8419 refused`. What is wrong here?'), [B('غريب يعرف الآن عنوان طابعتنا', 'A stranger now knows where our printer is'), B('الرمز يجب أن يكون `500`', 'The code of the answer has to be a `500`'), B('الوظيفة يجب أن تُحذف بعد الفشل', 'The job has to be deleted when it has failed'), B('المتجر لا يحق له أن يرى وظيفته', 'The shop may not see its own job')], B('نص الخطأ للمكتب ولسجلنا. ويكفي المتجر: لم ينجح بعد، والمكتب يعرف السبب. أما حالة الوظيفة فيراها كما هي.', 'The text of the error is for the desk, and for our log. For the shop this is enough: it has not worked so far, and the desk knows why. The state of the job is shown as it is.')),
  ]
};
