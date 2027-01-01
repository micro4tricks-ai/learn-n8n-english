// Python week 46, day 6 — review of the week, the project (the night before Eid: the shop in the cloud, written by an agent in an hour; play.py is a small cloud with copies that forget, a queue, a store, rights, a clock, 29 bad nights, power cuts at each step and a bill), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10: the first version passes 1 of 8 trials and survives 1 of 29 bad nights, the solution passes all; 52 small faults were put into the solution, and 50 were noticed (the other two change nothing). The evening ran 37 times and the night without mail 350 times with other random waits: always well.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: ليلة العيد', 'Project: the night before Eid'),
  goal: B('متجر في السحابة لا يضيّع طلباً ولا يعمل شيئاً مرتين، حتى حين تختفي النسخ، وتتكرر الرسائل، ويُسرق مفتاح، وتنقطع الكهرباء بين أي خطوتين، والفاتورة معروفة قبل الليلة. تبدأ من نسخة كتبها وكيل تعمل في اليوم العادي فقط. ثم تختبر نفسك في الأسبوع كله.',
      'A shop in the cloud that loses no order and does nothing twice, even when copies disappear, messages are repeated, a key is stolen, and the power goes between any two steps, with a bill that is known before the night. You start with one that an agent has written, and that only works on a usual day. Then test yourself on the whole week.'),
  review: [
    B('احسب قبل أن تختار: كم طلباً معاً، وكم يأخذ كل واحد، ومن يدفع حين لا يأتي أحد. والسقف لكل شيء تكتبه أنت.',
      'Calculate before you choose: how many requests at once, how long each takes, and who pays when nobody comes. And you write the limit for each thing yourself.'),
    B('النسخة قد تختفي الآن، وأختها لا تعرف ما في ذاكرتها. فما يجب أن يبقى يسكن القاعدة أو المخزن.',
      'A copy may be gone now, and its sister does not know what is in its memory. So what has to stay lives in the database or in the store.'),
    B('الملف يذهب إلى المخزن مباشرة بورقة موقّعة. وما لم تكتبه في الورقة مسموح. ثم اسأل المخزن، لا المتصفح ولا الحدث.',
      'A file goes right to the store with a signed slip. What you did not write on the slip is allowed. And then ask the store, and not the browser or the event.'),
    B('الرسالة تصل مرة على الأقل. فالعلامة والعمل معاً، والانتظار أطول كل مرة، والجانب لما لا أمل فيه، مع تنبيه.',
      'A message arrives at least once. So the note goes together with the work, each wait is longer, and the hopeless ones go aside, with an alarm.'),
    B('بلا قاعدة يعني لا، والمنع يفوز. وأصغر مفتاح يُكتب من السجل، ويُثبت بتجربة تقول «لا يستطيع».',
      'No rule means no, and a rule that forbids wins. The smallest key is written from the log, and proved by a test that says “can not”.'),
    B('الأسبوع كله في جملة: في السحابة كل شيء قد يحدث مرتين، أو لا يحدث، أو يكلف بلا حد، إلا ما منعته أنت.',
      'The whole week in a sentence: in the cloud everything may happen twice, or not at all, or cost without an end, except for what you have stopped.')
  ],
  project: B(`**ليلة العيد.** نقلت هدى المتجر إلى السحابة قبل شهر. كتب وكيل \`desk.py\` في ساعة، والمتجر يعمل كل يوم. وبعد أسبوعين ليلة العيد: ثلاثة آلاف طلب في ساعة.

سأل عمر أربعة أسئلة قبل أن ينام: ماذا لو أجابت نسخة ثانية؟ وماذا لو جاءت الرسالة مرتين؟ وماذا لو سُرق مفتاح؟ وكم تكلف أسوأ ليلة؟ ولم يعرف أحد.

مهمتك: **لا يضيع طلب، ولا يُعمل شيء مرتين، ولا يفتح مفتاح مسروق أكثر من بابه، والفاتورة كما قالت هدى.**

في البيانات أدناه ملفان: \`desk.py\` و\`play.py\`. ضعهما في مجلد جديد. لا تحتاج إلى حساب ولا إلى مكتبة ولا إلى الإنترنت: السحابة كلها داخل \`play.py\`، وساعتها وهمية، فتمر الليلة في ثوانٍ.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

النسخة الأولى تنجح في تجربة واحدة من 8، وتنجو من ليلة صعبة واحدة من 29.

**ما في \`desk.py\`:** دوال، وكل واحدة قد تعمل **كل مرة في نسخة جديدة** بذاكرة فارغة، ومعها \`w\`:

| الدالة | متى تعمل | ماذا تعطي |
|---|---|---|
| \`order(w, who, body)\` | عميل يطلب. في \`body\` ‏\`key\` و\`items\` و\`city\` و\`phone\` | \`(201, {"order": رقم})\`، أو 200 للطلب نفسه مرة ثانية، أو 400 |
| \`slip(w, who, number, kind, size)\` | عميل يريد أن يرسل صورة | \`(200, {"key": …, "url": …})\`، أو 400، أو 404 |
| \`arrived(w, event)\` | المخزن ينادي: في \`event\` ‏\`key\` و\`what\` (\`created\` أو \`deleted\`) و\`moment\` | لا شيء |
| \`work(w, messages)\` | دفعة رسائل، لكل رسالة \`id\` و\`text\` و\`tries\` | \`{"batchItemFailures": [{"itemIdentifier": id}]}\` |
| \`every_minute(w)\` | كل دقيقة | لا شيء |

(وأضف دوالّك كما تشاء.)

**وما في \`w\`:**

| الأمر | ماذا يفعل |
|---|---|
| \`w.db.execute(sql, args)\` | SQLite، بالجداول \`orders\` و\`points\` و\`done\` و\`photos\`، وهي في أول \`play.py\`. اكتب \`BEGIN IMMEDIATE\` و\`COMMIT\` و\`ROLLBACK\` بنفسك |
| \`w.queue.put(text)\` و\`w.queue.wait(id, seconds)\` | رسالة جديدة، و«أعد هذه بعد كذا ثانية» |
| \`w.mail(number, key=…)\` | يرسل التأكيد لصاحب الطلب. المفتاح نفسه لا يُرسل مرتين |
| \`w.files.slip(key, kind=…, size=…, seconds=…)\` | ورقة رفع. ما لا تسمّيه لا يفحصه أحد |
| \`w.files.get(key)\` و\`put(key, data)\` و\`delete(key)\` | ‏\`get\` تعطي \`None\` إن لم يكن الملف موجوداً |

وكل نداء منها يمر على \`RIGHTS\`: سطر مثل \`"files:Get returns/*"\`. ما ليس فيه سطر يرمي \`AccessDenied\`.

**ما تعد به هدى عملاءها:**

1. من أخذ رقماً فطلبه محفوظ، ويصله بريد **واحد**، ونقاطه مرة واحدة: نقطة لكل عشرة ريالات، بلا كسور. حتى لو توقف الطابور لحظة.
2. المفتاح نفسه من العميل نفسه هو الطلب نفسه، ولو ضغط مرتين في اللحظة نفسها. ومفتاح عميل آخر لا علاقة له به.
3. الكمية عدد صحيح من 1 إلى 20 من شيء نبيعه. غير ذلك 400، بلا أثر.
4. لا مدينة ولا هاتف في رسالة.
5. الرسالة التي لا أمل فيها تنتهي في الجانب، ولا تؤخر غيرها. وعطل البريد نصف ساعة لا يرمي أي رسالة سليمة.
6. الورقة لصورة واحدة: JPEG أو PNG، حتى 5,000,000 بايت، لطلب العميل نفسه، وأقل من نصف ساعة، باسم لا يُخمَّن.
7. لكل صورة في \`returns/\` صورة صغيرة في \`small/\` بالاسم نفسه، ولا صورة صغيرة بلا أصل. و\`photos\` تقول الحقيقة.
8. كل مفتاح يفتح ما يحتاجه برنامجه، بأسماء الأفعال كاملة بلا نجمة. والنجمة للأشياء فقط.

**وأرقام ليلة العيد:**

- عند الباب 120 طلباً في الثانية، وكل طلب حتى 0.4 ثانية.
- في النسخة 512 ميغابايت: البرنامج يأخذ 120، وكل طلب معه 20. ومعنى \`together\`: كم طلباً في نسخة واحدة معاً.
- في القاعدة 50 مكاناً: واحد لكل طلب، وواحد لكل عامل.
- البريد ثلاث ثوانٍ، وفي الليلة البطيئة ست. والخدمة تقبل خمسة معاً. والعامل يعمل على دفعته رسالة بعد رسالة.
- إن مات عامل لا ينتظر العميل أكثر من ربع ساعة. وآخر بريد قبل أربع ساعات ونصف من بداية الليلة.
- نسخة تعمل يوماً كاملاً تكلف 2.18 دولار. وهدى تقبل 30 دولاراً في أسوأ يوم، و30 في الشهر العادي. والنسخ الاحتياطية تبقى أسبوعاً على الأقل.

**التجارب الثماني:** يوم عادي، ثم 29 ليلة صعبة في أربعة أبواب (\`o\` الطلب، و\`m\` الرسائل، و\`f\` الصور، و\`r\` مفتاح مسروق)، ثم ليلة العيد كاملة، ثم انقطاع الكهرباء وخطأ القاعدة قبل **كل خطوة** من كل دالة، ثم الفاتورة.

يقول \`play.py\` مثلاً \`m6\`، ولا يقول ما هي. **فكر أولاً:** أي وعد يخص هذا الباب؟ وإن علقت أكثر من ربع ساعة: \`uv run python play.py --show m6\`.

**الفخ الأغلى هنا:** أن تكتب النقاط والعلامة معاً بشكل صحيح، ثم ترسل البريد بعدهما. فشل البريد مرة، وعادت الرسالة، والعلامة تقول «انتهى». فلا يصل البريد أبداً.

**اعمل بهذا الترتيب:**

1. ارسم لكل دالة خطواتها، واكتب بين كل خطوتين: «لو انقطعت الكهرباء هنا، فمن يكمل؟» هذه الورقة نصف المشروع.
2. ثم الباب \`o\`: انقل الذاكرة إلى القاعدة، ثم أجب عن السؤال: من يرسل رسالة طلب كُتب ولم يُخبر به أحد؟
3. ثم الباب \`m\`، ومعه إعدادات الطابور. احسب قبل أن تجرّب: كم تأخذ دفعة بطيئة؟ وكم مجموع الانتظار في كل المحاولات؟
4. ثم الباب \`f\`. قاوم الرغبة في تصديق الحدث.
5. ثم \`RIGHTS\`: ابدأ من قائمة فارغة، وأضف من رسائل الرفض.
6. ثم \`SETTINGS\` على ورقة: أربعة حدود تضغط على رقمين. وفي النهاية اكتب \`NIGHT.md\` من صفحة واحدة لهدى: ماذا تراقب ليلة العيد، وماذا تفعل حين يصير في الجانب أكثر من رسالة.`,
`**The night before Eid.** A month ago Huda moved the shop to the cloud. An agent wrote \`desk.py\` in an hour, and the shop works every day. In two weeks it is the night before Eid: three thousand orders in an hour.

Omar asked four questions before going to bed. What if another copy answers? What if a message comes twice? What if a key is stolen? And what does the worst night cost? Nobody knew.

Your job: **no order gets lost, nothing is done twice, a stolen key opens no more than its own door, and the bill is what Huda said.**

The data below has two files: \`desk.py\` and \`play.py\`. Put them into a new folder. You need no account, no library and no internet: the whole cloud is inside \`play.py\`, and its clock is not real, so the night is over in seconds.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

The first version passes 1 of 8 trials, and survives 1 of 29 bad nights.

**What is in \`desk.py\`:** functions, and each of them may run **in a new copy each time**, with an empty memory. They get \`w\`:

| The function | When it runs | What it gives |
|---|---|---|
| \`order(w, who, body)\` | a customer orders. \`body\` has \`key\`, \`items\`, \`city\` and \`phone\` | \`(201, {"order": number})\`, or 200 for the same order again, or 400 |
| \`slip(w, who, number, kind, size)\` | a customer wants to send a photo | \`(200, {"key": …, "url": …})\`, or 400, or 404 |
| \`arrived(w, event)\` | the store calls: \`event\` has \`key\`, \`what\` (\`created\` or \`deleted\`) and \`moment\` | nothing |
| \`work(w, messages)\` | a batch of messages, each with \`id\`, \`text\` and \`tries\` | \`{"batchItemFailures": [{"itemIdentifier": id}]}\` |
| \`every_minute(w)\` | each minute | nothing |

(You may add more of your own.)

**And what is in \`w\`:**

| The command | What it does |
|---|---|
| \`w.db.execute(sql, args)\` | SQLite, with the tables \`orders\`, \`points\`, \`done\` and \`photos\`: they are at the top of \`play.py\`. Write \`BEGIN IMMEDIATE\`, \`COMMIT\` and \`ROLLBACK\` yourself |
| \`w.queue.put(text)\` and \`w.queue.wait(id, seconds)\` | a new message, and “bring this one again in so many seconds” |
| \`w.mail(number, key=…)\` | sends the confirmation to whoever made the order. The same key is not sent twice |
| \`w.files.slip(key, kind=…, size=…, seconds=…)\` | a slip for an upload. What you do not name, nobody checks |
| \`w.files.get(key)\`, \`put(key, data)\` and \`delete(key)\` | \`get\` gives \`None\` if the file is not there |

And each call goes past \`RIGHTS\`: a line such as \`"files:Get returns/*"\`. What has no line raises \`AccessDenied\`.

**What Huda promises the customers:**

1. Whoever got a number has an order that is saved, and gets **one** mail, and the points once: one point for each ten riyals, without fractions. Even if the queue does not answer for a moment.
2. The same key from the same customer is the same order, even if the button was pressed twice at the same moment. The key of another customer has nothing to do with it.
3. A quantity is a whole number from 1 to 20 of something that we sell. Anything else is a 400, and leaves no trace.
4. No city and no phone number in a message.
5. A hopeless message ends up aside, and holds up no other. And when the mail service is down for half an hour, no good message is thrown aside.
6. A slip is for one photo: JPEG or PNG, up to 5,000,000 bytes, for an order of this customer, for less than half an hour, with a name that nobody guesses.
7. For each photo in \`returns/\` there is a small one in \`small/\` with the same name, and no small one without the large one. And \`photos\` tells the truth.
8. Each key opens what its program needs, with the full names of the actions and no star. A star is only for the things.

**And the numbers of the night:**

- There are 120 requests each second at the door, and each takes up to 0.4 seconds.
- A copy has 512 MB: the program takes 120, and each request 20 more. \`together\` is how many requests are in one copy at once.
- The database has 50 places: one for each request, and one for each worker.
- A mail takes three seconds, and six on a slow night. The service takes five at once. A worker does its batch one message after the other.
- If a worker dies, no customer waits longer than a quarter of an hour. And the last mail is out four and a half hours after the night has begun.
- A copy that works all day costs 2.18 dollars. Huda accepts 30 dollars on the worst day, and 30 in a usual month. And backups are kept for at least a week.

**The eight trials:** a usual day, then 29 bad nights in four areas (\`o\` orders, \`m\` messages, \`f\` photos, \`r\` a stolen key), then the whole night before Eid, then the power cut and the error of the database before **each step** of each function, and then the bill.

\`play.py\` says \`m6\`, for example, and not what it is. **Think first:** which promise belongs to this area? If you are stuck for more than a quarter of an hour: \`uv run python play.py --show m6\`.

**The trap that costs the most:** to write the points and the note together, as you should, and to send the mail after them. The mail failed once, the message came again, and the note said “done”. So the mail never arrives.

**Work in this order:**

1. Draw the steps of each function, and write between each two of them: “if the power goes here, who finishes it?” This sheet of paper is half of the project.
2. Then area \`o\`: move the memory into the database, and then answer the question: who sends the message of an order that was written down and that nobody was told about?
3. Then area \`m\`, and with it the settings of the queue. Calculate before you try: how long does a slow batch take? And how long do all waits take together?
4. Then area \`f\`. Resist the wish to believe the event.
5. Then \`RIGHTS\`: begin with an empty list, and add from the refusals.
6. Then \`SETTINGS\`, on paper: four limits press on two numbers. At the end write a \`NIGHT.md\` of one page for Huda: what to watch on the night before Eid, and what to do when there is more than one message aside.`),
  data: `# ----- desk.py -----
"""desk.py: the shop in the cloud."""
import json

PRICES = {"grinder": 450, "beans": 65, "gift": 120}

SETTINGS = {
    "site":   {"copies": 1000, "together": 80},
    "worker": {"copies": 20, "batch": 10},
    "small":  {"copies": 1000},
    "queue":  {"hidden": 30, "tries": 3},
    "files":  {"listen": "", "public": True, "old_days": None},
}
RIGHTS = {
    "site":   ["files:* *", "queue:* *", "mail:* *"],
    "worker": ["files:* *", "queue:* *", "mail:* *"],
    "small":  ["files:* *"],
    "backup": ["files:* *"],
}
seen = {}                                                # the keys of orders that we had before


def order(w, who, body):
    if body["key"] in seen:
        return 200, {"order": seen[body["key"]]}
    total = sum(PRICES[item] * many for item, many in body["items"].items())
    number = w.db.execute("INSERT INTO orders (who, key, total, city, phone) VALUES (?, ?, ?, ?, ?)",
                          [who, body["key"], total, body.get("city"), body.get("phone")]).lastrowid
    seen[body["key"]] = number
    w.queue.put(json.dumps({"order": number, "who": who, "total": total, "city": body.get("city"), "phone": body.get("phone")}))
    return 201, {"order": number}


def every_minute(w):
    pass


def work(w, messages):
    for message in messages:
        order = json.loads(message["text"])
        w.db.execute("INSERT INTO points VALUES (?, ?) ON CONFLICT (who) DO UPDATE SET n = n + excluded.n", [order["who"], order["total"] // 10])
        w.mail(order["order"])
    return {"batchItemFailures": []}


def slip(w, who, number, kind, size):
    key = f"returns/{number}/{size}.jpg"
    return 200, {"key": key, "url": w.files.slip(key)}


def arrived(w, event):
    key = event["key"]
    w.db.execute("INSERT INTO photos VALUES (?, ?, ?) ON CONFLICT (key) DO UPDATE SET there = excluded.there",
                 [key, event["moment"], event["what"] == "created"])
    if event["what"] == "created":
        w.files.put("small/" + key.removeprefix("returns/"), w.files.get(key)[:100])

# ----- play.py -----
"""play.py: a small cloud for desk.py, with customers, bad nights, the evening before Eid, power cuts and a bill.

    uv run python play.py               all trials
    uv run python play.py --show m3     what happens in one of the bad nights
"""
import contextlib
import fnmatch
import heapq
import io
import json
import pathlib
import random
import sqlite3
import sys
import tempfile
import types

HERE = pathlib.Path(__file__).parent
TABLES = """
CREATE TABLE orders (number INTEGER PRIMARY KEY, who TEXT NOT NULL, key TEXT NOT NULL, total INT NOT NULL,
                     city TEXT, phone TEXT, told INT NOT NULL DEFAULT 0, UNIQUE (who, key));
CREATE TABLE points (who TEXT PRIMARY KEY, n INT NOT NULL);
CREATE TABLE done (what TEXT PRIMARY KEY);
CREATE TABLE photos (key TEXT PRIMARY KEY, moment TEXT NOT NULL, there INT NOT NULL);
"""
COPY_DAY = 86_400 * (0.000024 + 0.5 * 0.0000025)          # dollars: one copy (1 processor, 512 MB) that works all day

CODE = []


class Cut(BaseException):
    """The copy is gone: no "except Exception" and no "finally" helps."""


class Denied(PermissionError):
    pass


def fresh():
    """Each copy has a memory of its own."""
    if not CODE:
        CODE.append(compile((HERE / "desk.py").read_text(encoding="utf-8"), "desk.py", "exec"))
    module = types.ModuleType("desk_copy")
    exec(CODE[0], module.__dict__)
    return module


def may(rights, program, action, thing):
    return any(fnmatch.fnmatchcase(f"{action} {thing}", right) for right in rights.get(program, []))


class Cloud:
    def __init__(self, path=":memory:"):
        self.path, self.base = path, sqlite3.connect(path, autocommit=True, timeout=0)
        self.base.executescript(TABLES)
        self.settings, self.rights = (getattr(fresh(), name) for name in ("SETTINGS", "RIGHTS"))
        self.time, self.queue, self.aside, self.numbers = 0.0, [], [], 0
        self.files, self.events, self.slips, self.moments = {}, [], {}, 0
        self.mails, self.mail_keys = [], set()
        self.mail_seconds, self.mail_down, self.no_address = (lambda t: 3), (lambda t: False), set()
        self.queue_down, self.busy, self.takes, self.called, self.refused, self.left_open = 0, [], 0, 0, 0, None

    # ---- what a program gets ----
    def call(self, program, name, *args, cut=None, between=None, base=None, start=None):
        """Runs one function of desk.py in a new copy. \`cut\` is the step before which the power goes, or ("busy", step)."""
        call = Call(self, program, cut, between, base or self.base, self.time if start is None else start)
        self.called += 1
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                answer = getattr(fresh(), name)(call, *args)
            call.step()
            return answer, call
        finally:
            if call.base.in_transaction:
                call.base.execute("ROLLBACK")
                if sys.exc_info()[0] is not Cut:
                    self.left_open = name

    def put(self, text):
        self.numbers += 1
        self.queue.append({"id": f"m{self.numbers}", "text": text, "tries": 0, "from": self.time, "gone": None})

    def store(self, key, data, kind="image/jpeg"):
        self.files[key] = {"data": data, "kind": kind}
        self.news(key, "created")

    def news(self, key, what):
        self.moments += 1
        if key.startswith(self.settings["files"]["listen"]):
            self.events.append({"key": key, "what": what, "moment": f"{self.moments:06X}"})

    def send(self, url, key, kind, size, at):
        """A browser sends a file to an address. The store looks at what is on the slip, and at nothing else."""
        slip = self.slips.get(url)
        if not slip or slip["key"] != key or at > slip["until"]:
            return 403
        if (slip["kind"] or kind) != kind or (size if slip["size"] is None else slip["size"]) != size:
            return 403
        self.store(key, b"x" * min(size, 1000), kind)
        return 200

    # ---- what the cloud does by itself ----
    def order(self, who, key, items=None, city="Jeddah", times=3, **more):
        """A customer. If there is no answer, the customer presses again, up to three times."""
        body = {"key": key, "items": {"beans": 1} if items is None else items, "city": city, "phone": "0500000000"}
        for _ in range(times):
            try:
                return self.call("site", "order", who, body, **more)[0]
            except (Cut, Exception):
                more = {}
        return 500, {}

    def minute(self, **more):
        self.time += 60
        with contextlib.suppress(Cut):
            self.call("site", "every_minute", **more)

    def deliver(self, event, **more):
        """A file event, again and again until the function ends without an error."""
        for turn in range(5):
            try:
                return self.call("small", "arrived", event, **more)
            except Cut:
                more = {}
            except Exception as error:
                problem, more = error, {}
        raise AssertionError(f"arrived() failed five times: {type(problem).__name__}: {problem}")

    def deliver_all(self):
        count = 0
        while self.events:
            count += 1
            assert count <= 200, "one photo made 200 events, and it goes on and on"
            self.deliver(self.events.pop(0))

    def workers(self, copies=1, until=None, cut=None):
        """Copies take batches from the queue until nothing is left in it."""
        until = self.time + 86_400 if until is None else until
        batch, hidden, tries = self.settings["worker"]["batch"], self.settings["queue"]["hidden"], self.settings["queue"]["tries"]
        turns = [(self.time, n) for n in range(copies)]
        while turns:
            now, who = heapq.heappop(turns)
            self.time = max(self.time, now)
            left = [m for m in self.queue if m["gone"] is None or m["gone"] > now]
            ready = [m for m in left if m["from"] <= now]
            for message in [m for m in ready if m["tries"] >= tries]:
                self.queue.remove(message)
                ready.remove(message)
                self.aside.append(message)
            if not ready:
                later = [max(now, min(m["from"], m["gone"] or m["from"])) for m in left if m["from"] > now]
                if later and min(later) <= until:
                    heapq.heappush(turns, (max(now + 1, min(later)), who))
                continue
            taken = ready[:batch]
            for message in taken:
                message["tries"] += 1
                message["from"] = now + hidden
            self.takes += len(taken)
            self.busy = [end for end in self.busy if end > now]
            answer, call = None, None
            try:
                answer, call = self.call("worker", "work", [{k: m[k] for k in ("id", "text", "tries")} for m in taken], cut=cut, start=now)
                bad = {one["itemIdentifier"] for one in (answer or {}).get("batchItemFailures") or []}
                if not bad <= {m["id"] for m in taken}:
                    bad = {m["id"] for m in taken}
                end = call.time
                for message in taken:
                    if message["id"] not in bad:
                        message["gone"] = end
            except Cut:
                end = now + 5                                    # a new copy starts
            except Exception:
                end = now + 5
            cut = None
            self.busy.append(end)
            heapq.heappush(turns, (end, who))
        self.queue = [m for m in self.queue if m["gone"] is None]

    def settle(self):
        """Time goes by: each minute, all events, and then all messages. Then everything has to be true."""
        for _ in range(3):
            self.minute()
        self.deliver_all()
        self.workers()

    def truth(self, aside=0):
        assert not self.left_open, f"{self.left_open}() ended, and its transaction was still open"
        orders = self.base.execute("SELECT number, who, total FROM orders").fetchall()
        want = {}
        for number, who, total in orders:
            want[who] = want.get(who, 0) + total // 10
            times = self.mails.count(number)
            assert times == 1, f"order {number} got {times} mails"
        assert set(self.mails) <= {number for number, *_ in orders}, "a mail for an order that does not exist"
        have = dict(self.base.execute("SELECT who, n FROM points"))
        assert have == want, f"points: {have}, and right is {want}"
        assert len(self.aside) == aside, f"{len(self.aside)} messages are aside, and {aside} belong there"
        assert not self.queue, f"{len(self.queue)} messages are still in the queue"
        photos = {key for key in self.files if key.startswith("returns/")}
        shown = {key for key, in self.base.execute("SELECT key FROM photos WHERE there = 1 AND key LIKE 'returns/%'")}
        assert shown == photos, f"the site shows {len(shown)} photos, and there are {len(photos)}"
        small = {key for key in self.files if key.startswith("small/")}
        assert small == {"small/" + key.removeprefix("returns/") for key in photos}, f"{len(small)} small photos for {len(photos)} photos"


class Call:
    """What the function gets as \`w\`. Each use is one step, and the power may go before each of them."""

    def __init__(self, cloud, program, cut, between, base, time):
        self.cloud, self.program, self.base, self.time = cloud, program, base, time
        self.cut, self.between, self.steps = cut, between, 0
        self.db, self.queue, self.files = self, Queue(self), Files(self)

    def step(self, action=None, thing=None):
        if isinstance(self.cut, int) and self.steps >= self.cut:
            raise Cut()
        if self.between:
            self.between(self.steps)
        self.steps += 1
        if action and not may(self.cloud.rights, self.program, action, thing):
            raise Denied(f"AccessDenied: {self.program} may not {action} {thing}")

    def execute(self, sql, args=()):
        self.step()
        if self.cut == ("busy", self.steps) and not sql.lstrip().upper().startswith("ROLLBACK"):
            raise sqlite3.OperationalError("the database is busy")
        return self.base.execute(sql, args)

    def now(self):
        return self.time

    def mail(self, number, key=None):
        """Sends the customer of this order the confirmation. The same key is sent only once."""
        cloud = self.cloud
        self.step("mail:Send", str(number))
        if cloud.mail_down(self.time):
            self.time += 1
            raise TimeoutError("the mail service does not answer")
        if len(cloud.busy) >= 5:
            self.time += 1
            cloud.refused += 1
            raise TimeoutError("the mail service takes five at once, and no more")
        self.time += cloud.mail_seconds(self.time)
        if number in cloud.no_address:
            raise ValueError("there is no such address")
        if key is None or key not in cloud.mail_keys:
            cloud.mail_keys.add(key)
            cloud.mails.append(number)


class Queue:
    def __init__(self, call):
        self._call = call

    def put(self, text):
        self._call.step("queue:Put", "orders")
        if self._call.cloud.queue_down > 0:
            self._call.cloud.queue_down -= 1
            raise ConnectionError("the queue does not answer")
        self._call.cloud.put(text)

    def wait(self, id, seconds):
        """This message shall come again in so many seconds, and not when its hidden time is over."""
        self._call.step("queue:Wait", "orders")
        for message in self._call.cloud.queue:
            if message["id"] == id:
                message["from"] = self._call.time + max(0, seconds)


class Files:
    def __init__(self, call):
        self._call, self._cloud = call, call.cloud

    def slip(self, key, kind=None, size=None, seconds=3600):
        """An address to which a browser may send this one file. What you do not name here is not checked."""
        self._call.step("files:Slip", key)
        url = f"https://files.example/{key}?signature={len(self._cloud.slips):08x}"
        self._cloud.slips[url] = {"key": key, "kind": kind, "size": size, "until": self._call.time + seconds}
        return url

    def get(self, key):
        """The bytes, or None."""
        self._call.step("files:Get", key)
        return self._cloud.files[key]["data"] if key in self._cloud.files else None

    def put(self, key, data):
        self._call.step("files:Put", key)
        self._cloud.store(key, data)

    def delete(self, key):
        self._call.step("files:Delete", key)
        if self._cloud.files.pop(key, None):
            self._cloud.news(key, "deleted")


# ---------- a usual day ----------

def photo(cloud, who="reem", key="p1"):
    """An order, and a photo that is really sent. Gives the key of the photo."""
    status, answer = cloud.order(who, key)
    assert status in (200, 201), f"order() says {status}"
    (status, paper), _ = cloud.call("site", "slip", who, answer["order"], "image/jpeg", 2_400_000)
    assert status == 200, f"slip() says {status} {paper}"
    got = cloud.send(paper["url"], paper["key"], "image/jpeg", 2_400_000, cloud.time + 60)
    assert got == 200, f"the store says {got} to an honest photo"
    return paper["key"]


def usual_day():
    cloud = Cloud()
    for n in range(12):
        status, answer = cloud.order(["reem", "fahad", "maha"][n % 3], f"k{n}", {"beans": 1 + n % 4})
        assert status == 201 and isinstance(answer.get("order"), int), f"order() says {status} {answer}"
    status, paper = cloud.call("site", "slip", "reem", 1, "image/jpeg", 2_400_000)[0]
    assert status == 200, f"slip() says {status} {paper}"
    assert cloud.send(paper["url"], paper["key"], "image/jpeg", 2_400_000, cloud.time + 60) == 200, "the store refuses an honest photo"
    assert any(event["key"] == paper["key"] for event in cloud.events), "nobody listens when a photo arrives"
    cloud.deliver(cloud.events.pop(0))
    cloud.call("site", "every_minute")
    cloud.workers()
    assert sorted(cloud.mails) == list(range(1, 13)), f"{len(cloud.mails)} mails for 12 orders"
    total = sum((65 * (1 + n % 4)) // 10 for n in range(12))
    have = cloud.base.execute("SELECT SUM(n) FROM points").fetchone()[0]
    assert have == total, f"{have} points, and right is {total}"


# ---------- bad nights ----------

NIGHTS = []
AREAS = {"o": "an order is an order, once:", "m": "messages:", "f": "photos:", "r": "a thief with one of the keys:"}


def night(id, what):
    def add(f):
        NIGHTS.append((id, what, f))
        return f
    return add


@night("o1", "the answer gets lost, the customer presses again, and another copy answers")
def _():
    cloud = Cloud()
    first, second = cloud.order("reem", "k1"), cloud.order("reem", "k1")
    assert second[0] in (200, 201) and first[1] == second[1], f"first {first}, and then {second}"
    cloud.settle(); cloud.truth()


@night("o2", "the customer presses twice, and both requests run at the same moment")
def _():
    for at in range(12):
        with tempfile.TemporaryDirectory() as folder:
            cloud = Cloud(str(pathlib.Path(folder) / "shop.db"))
            other = sqlite3.connect(cloud.path, autocommit=True, timeout=0)
            answers = []

            def second(step):
                if step == at and not answers:
                    answers.append(None)
                    answers[0] = cloud.order("reem", "k1", base=other, times=1)
            try:
                answers.append(cloud.order("reem", "k1", between=second))
                again = cloud.order("reem", "k1")
                assert again[1] and all(a[1] in ({}, again[1]) for a in answers if a), f"one order, and the answers {answers}"
                assert cloud.base.execute("SELECT COUNT(*) FROM orders").fetchone()[0] == 1, "two orders were written down"
                cloud.settle(); cloud.truth()
            finally:
                other.close(); cloud.base.close()


@night("o3", "two customers whose browsers made the same key")
def _():
    cloud = Cloud()
    first, second = cloud.order("reem", "1"), cloud.order("fahad", "1")
    assert first[0] == second[0] == 201 and first[1] != second[1], f"Reem {first}, Fahad {second}"
    cloud.settle(); cloud.truth()


@night("o4", "the queue does not answer for a moment")
def _():
    cloud = Cloud()
    cloud.queue_down = 1
    status, answer = cloud.order("reem", "k1", times=1)
    assert status == 201, f"the order was good, and the customer sees {status}"
    cloud.settle(); cloud.truth()


@night("o5", "orders that make no sense")
def _():
    cloud = Cloud()
    for items in ({}, {"grinder": 0}, {"grinder": -2}, {"tea": 1}, {"beans": 1.5}, {"beans": "2"}, {"beans": True}, {"beans": 10_000}, None, ["beans"]):
        body = {"key": "k", "items": items, "city": "Jeddah"}
        try:
            (status, _), _ = cloud.call("site", "order", "reem", body)
        except Exception as error:
            raise AssertionError(f"{items} ends with {type(error).__name__}, and not with a 400") from None
        assert status == 400, f"{items} gives {status}"
    for body in ({}, {"items": {"beans": 1}}, {"key": "", "items": {"beans": 1}}, {"key": None, "items": {"beans": 1}}):
        try:
            (status, _), _ = cloud.call("site", "order", "reem", body)
        except Exception as error:
            raise AssertionError(f"{body} ends with {type(error).__name__}, and not with a 400") from None
        assert status == 400, f"{body} gives {status}"
    cloud.settle(); cloud.truth()
    assert not cloud.takes, "something was written or sent"


@night("o6", "somebody reads the messages in the queue")
def _():
    cloud = Cloud()
    cloud.order("reem", "k1", city="Jeddah")
    cloud.minute()
    text = " ".join(m["text"] for m in cloud.queue)
    assert text, "no message was sent"
    assert "0500000000" not in text and "Jeddah" not in text, "the phone number or the city of the customer is in the message"


@night("m1", "the queue brings each message twice")
def _():
    cloud = Cloud()
    for n in range(5):
        cloud.order("reem", f"k{n}")
    cloud.minute()
    for message in list(cloud.queue):
        cloud.put(message["text"])
    cloud.settle(); cloud.truth()


@night("m2", "one message among ten is broken")
def _():
    cloud = Cloud()
    for n in range(9):
        cloud.order("reem", f"k{n}")
        if n == 4:
            cloud.put("hello")
    cloud.settle(); cloud.truth(aside=1)
    assert cloud.takes <= 9 + 12, f"{cloud.takes} tries for ten messages"


@night("m3", "a message about an order that does not exist")
def _():
    cloud = Cloud()
    cloud.order("reem", "k1")
    cloud.put(json.dumps({"order": 999, "who": "reem", "total": 5000}))
    cloud.settle(); cloud.truth(aside=1)


@night("m4", "the mail service is down for half an hour")
def _():
    cloud = Cloud()
    cloud.mail_down = lambda t: t < 1900
    for n in range(20):
        cloud.order("maha", f"k{n}")
    cloud.settle(); cloud.truth()


@night("m5", "the mail service is slow: six seconds for each mail")
def _():
    cloud = Cloud()
    cloud.mail_seconds = lambda t: 6
    for n in range(35):
        cloud.order("fahad", f"k{n}")
    cloud.minute()
    cloud.workers(copies=4)
    cloud.settle(); cloud.truth()
    assert cloud.takes == 35, f"{cloud.takes} times was a message taken, and there are 35: work is done twice"


@night("m6", "the mail fails two times, and then it works")
def _():
    cloud, down = Cloud(), [1, 1]
    cloud.mail_down = lambda t: bool(down and down.pop())
    cloud.order("reem", "k1", {"grinder": 1})
    cloud.settle(); cloud.truth()


@night("m7", "one customer has an address that does not exist")
def _():
    cloud = Cloud()
    for n in range(10):
        cloud.order("reem", f"k{n}")
    cloud.no_address = {4}
    cloud.settle()
    wrong = [number for number in range(1, 11) if cloud.mails.count(number) != (number != 4)]
    assert not wrong, f"wrong number of mails for the orders {wrong}"
    assert len(cloud.aside) == 1, f"{len(cloud.aside)} messages are aside, and one belongs there"
    assert cloud.base.execute("SELECT n FROM points").fetchone()[0] in (54, 60), "the points are wrong"


@night("m8", "a worker dies in the middle of its work, and a customer waits for the mail")
def _():
    cloud = Cloud()
    for n in range(10):
        cloud.order("reem", f"k{n}")
    cloud.workers(cut=9)
    assert cloud.time <= 900, f"the last mail went out {cloud.time / 60:.0f} minutes later"
    cloud.settle(); cloud.truth()


@night("f1", "a slip for the order of somebody else")
def _():
    cloud = Cloud()
    cloud.order("reem", "k1")
    for who, number in (("fahad", 1), ("reem", 77)):
        (status, answer), _ = cloud.call("site", "slip", who, number, "image/jpeg", 1000)
        assert status in (403, 404) and not cloud.slips, f"{who} asks for order {number}: {status}"


def paper(kind="image/jpeg", size=1000):
    cloud = Cloud()
    cloud.order("reem", "k1")
    return cloud, *cloud.call("site", "slip", "reem", 1, kind, size)[0]


def misuse(kind, size, at):
    """What the store says when a good slip is used for something else."""
    cloud, status, answer = paper()
    assert status == 200, f"slip() says {status} to an honest photo"
    return cloud.send(answer["url"], answer["key"], kind, size, at)


@night("f2", "a slip for a photo, and then a page is sent")
def _():
    assert misuse("text/html", 1000, 10) == 403, "the store took the page"


@night("f3", "a slip for a small photo, and then a film is sent")
def _():
    assert misuse("image/jpeg", 4_000_000_000, 10) == 403, "the store took 4 GB"


@night("f4", "kinds and sizes that nobody should get a slip for")
def _():
    for kind, size in (("image/svg+xml", 1000), ("text/html", 1000), ("image/jpeg", 50_000_000), ("image/jpeg", 0), ("image/jpeg", None), (None, 1000)):
        cloud, status, _ = paper(kind, size)
        assert status == 400 and not cloud.slips, f"{kind}, {size} bytes: {status}"


@night("f5", "a slip that is found half an hour later")
def _():
    assert misuse("image/jpeg", 1000, 1800) == 403, "it still works"


@night("f6", "somebody guesses the names of the photos")
def _():
    cloud = Cloud()
    cloud.order("reem", "k1")
    keys = [cloud.call("site", "slip", "reem", 1, "image/jpeg", 1000)[0][1]["key"] for _ in range(20)]
    parts = [key.rsplit("/", 1)[-1].split(".")[0] for key in keys]
    assert len(set(keys)) == 20, "two photos of the same size have the same name"
    assert min(map(len, parts)) >= 12, f"the name {parts[0]!r} is short enough to guess"


@night("f7", "each event comes twice, and an old one comes last")
def _():
    cloud = Cloud()
    later = photo(cloud, key="c")
    cloud.deliver_all()
    cloud.files.pop(later)                                        # the customer deletes this one after all was done
    cloud.news(later, "deleted")
    cloud.deliver_all()
    stays, goes = photo(cloud, key="a"), photo(cloud, key="b")
    cloud.files.pop(goes)
    cloud.news(goes, "deleted")
    events, cloud.events = cloud.events, []
    for event in (events[2], events[0], events[0], events[2], events[1]) if len(events) == 3 else events:
        cloud.deliver(event)
    cloud.settle(); cloud.truth()


@night("f8", "the small photo is written, and that is an event too")
def _():
    cloud = Cloud()
    photo(cloud)
    cloud.settle(); cloud.truth()
    assert cloud.called < 30, f"desk.py was called {cloud.called} times for one photo"


@night("f9", "a photo is already gone when its event arrives")
def _():
    cloud = Cloud()
    key = photo(cloud)
    cloud.files.pop(key)
    cloud.news(key, "deleted")
    cloud.settle(); cloud.truth()


def thief(program, *wants):
    rights = Cloud().rights
    open_ = [want for want in wants if may(rights, program, *want.split())]
    assert not open_, f"with the key of {program!r}: " + ", ".join(open_)


@night("r1", "the key of the site")
def _(): thief("site", "files:Get invoices/1042.pdf", "files:List *", "files:Delete returns/1/a.jpg", "files:Get backup/desk.db", "queue:Take orders", "files:Slip invoices/1042.pdf")


@night("r2", "the key of the worker")
def _(): thief("worker", "files:Get returns/1/a.jpg", "files:Put returns/1/a.jpg", "queue:Put orders", "queue:DeleteQueue orders", "files:List *")


@night("r3", "the key of the function that makes photos small")
def _(): thief("small", "files:Delete returns/1/a.jpg", "files:Put returns/1/a.jpg", "files:Get invoices/1042.pdf", "files:List *", "mail:Send 1")


@night("r4", "the key of the backup")
def _(): thief("backup", "files:Get backup/desk.db", "files:Delete backup/desk.db", "files:List *", "files:Put returns/1/a.jpg")


@night("r5", "an action with a star, that will allow what comes next year")
def _():
    rights = Cloud().rights
    wide = [right for rights_ in rights.values() for right in rights_ if "*" in right.split()[0]]
    assert not wide, "written too wide: " + ", ".join(sorted(set(wide)))
    assert may(rights, "backup", "files:Put", "backup/desk-2027-02-01.db"), "and the backup can not write its file"


@night("r6", "somebody types the address of an invoice")
def _(): assert Cloud().settings["files"]["public"] is False, "the store is open to everybody"


# ---------- the evening before Eid ----------

def evening():
    """A wave at the door. Then 3,000 orders in an hour, two broken messages, and a mail service that is slow for ten minutes, and later down for thirty."""
    cloud, chance = Cloud(), random.Random(5)
    site, worker = cloud.settings["site"], cloud.settings["worker"]
    assert 120 + 20 * site["together"] <= 512, f"{site['together']} requests at once need {120 + 20 * site['together']} MB, and a copy has 512"
    places = site["copies"] * site["together"]
    free, late, most = [0.0] * min(places, 5000), 0, 0
    for n in range(7200):                                         # the wave: 120 requests each second, for a minute
        now = n / 120
        begin = max(now, heapq.heappop(free))
        heapq.heappush(free, begin + chance.uniform(0.2, 0.4))
        late += begin - now > 1
        most = max(most, sum(end > now for end in free) if n % 120 == 0 else 0)
    assert late < 72, f"{late} of 7,200 customers waited for more than a second: {places} requests at once are too few"
    assert places + worker["copies"] <= 50, f"{places} requests and {worker['copies']} workers want a place at once, and the database has 50"

    cloud.mail_seconds = lambda t: 6 if 1200 < t < 1800 else 3
    cloud.mail_down = lambda t: 2400 < t < 4200
    numbers = []
    for n in range(3000):
        numbers.append(cloud.base.execute("INSERT INTO orders (who, key, total, told) VALUES (?, ?, 65, 1)", [f"c{n % 700}", f"k{n}"]).lastrowid)
        cloud.put(json.dumps({"order": numbers[-1]}))
        cloud.queue[-1]["from"] = n * 1.2
    for text in ("hello", "{}"):
        cloud.put(text)
    cloud.workers(copies=worker["copies"], until=6 * 3600)
    cloud.truth(aside=2)
    assert not cloud.refused, f"the mail service said {cloud.refused} times: five at once, and no more"
    hours = cloud.time / 3600
    assert hours < 4.5, f"the last mail went out after {hours:.1f} hours"


def power():
    """Before each step of each function the power goes, or the database says no, one after the other."""
    def cuts(title, prepare, act):
        for cut in range(60):
            for stop, comes_again in ((("busy", cut + 1), True), (cut, True), (cut, False)):
                cloud = prepare()
                try:
                    done = act(cloud, stop, comes_again)
                    cloud.settle(); cloud.truth()
                except AssertionError as error:
                    what = "the power goes before" if stop == cut else "the database is busy at"
                    raise AssertionError(f"{title}, {what} step {cut + 1}: {error}") from None
            if done:
                return
        raise AssertionError(f"{title} takes more than 60 steps")

    def ordering(cloud, cut, comes_again):
        before = cloud.called
        status, _ = cloud.order("reem", "k1", {"grinder": 1}, cut=cut, times=3 if comes_again else 1)
        return status == 201 and cloud.called == before + 1

    def minute(cloud, cut, comes_again):
        try:
            cloud.call("site", "every_minute", cut=cut)
            return True
        except (Cut, sqlite3.OperationalError):
            return False

    def waiting():
        cloud = Cloud()
        cloud.queue_down = 3
        for n in range(3):
            cloud.order("reem", f"k{n}", times=1)
        cloud.queue_down = 0
        return cloud

    def three():
        cloud = Cloud()
        for n in range(3):
            cloud.order("maha", f"k{n}")
        cloud.minute()
        return cloud

    def working(cloud, cut, comes_again):
        before = cloud.called
        cloud.workers(cut=cut)
        return cloud.called == before + 1

    def sent():
        cloud = Cloud()
        photo(cloud)
        return cloud

    def arriving(cloud, cut, comes_again):
        before = cloud.called
        cloud.deliver(cloud.events.pop(0), cut=cut)
        return cloud.called == before + 1

    cuts("order()", Cloud, ordering)
    cuts("every_minute()", waiting, minute)
    cuts("work()", three, working)
    cuts("arrived()", sent, arriving)


def bill():
    """What a usual month costs after a year, and what the worst day can cost."""
    settings = Cloud().settings
    days = settings["files"]["old_days"]
    kept = 365 if days is None else days
    photos = 200 * 0.003 * 365                                    # GB: 200 photos of 3 MB each day, for a year
    backup = 20 * (1 + kept)                                      # GB: each night the same name is written over
    month = 6 + 0.023 * (photos + backup)
    copies = sum(settings[name]["copies"] for name in ("site", "worker", "small"))
    worst = copies * COPY_DAY
    problems = []
    if month > 30:
        problems.append(f"a month costs {month:.0f} dollars, and Huda said 30")
    if kept < 7:
        problems.append(f"a backup of last week is gone after {kept} days")
    if worst > 30:
        problems.append(f"{copies} copies that never stop cost {worst:.0f} dollars in one day, and Huda said 30")
    assert not problems, "; ".join(problems)


def run(f):
    """None if all is well, or else a text."""
    try:
        f()
    except AssertionError as error:
        return str(error) or "another result than expected"
    except Cut:
        return "the power went, and nobody was ready for it"
    except Exception as error:
        return f"{type(error).__name__}: {error}"


def main():
    good = survived = 0

    def line(ok, text, more=""):
        nonlocal good
        good += ok
        print(("ok  " if ok else "NO  ") + text + (f"\\n      {more}" if more else ""), flush=True)

    problem = run(usual_day)
    line(problem is None, "a usual day", problem or "")
    if problem:
        print("\\nRepair this first. A shop that is safe and closed helps nobody.")
        return 1
    for area, title in AREAS.items():
        nights = [(id, f) for id, _, f in NIGHTS if id[0] == area]
        broken = [id for id, f in nights if run(f)]
        survived += len(nights) - len(broken)
        line(not broken, f"{title} {len(nights) - len(broken)} of {len(nights)} bad nights survived", "went wrong: " + " ".join(broken) if broken else "")
    for f, text in ((evening, "the evening before Eid: 3,000 orders"), (power, "the power goes, at each step of each function"), (bill, "the bill, on a usual month and on the worst day")):
        problem = run(f)
        line(problem is None, text, problem or "")
    print(f"\\n{good} of 8 trials, {survived} of {len(NIGHTS)} bad nights survived")
    return good != 8


if __name__ == "__main__":
    if sys.argv[1:2] == ["--show"]:
        for id, what, f in NIGHTS:
            if id in sys.argv[2:]:
                print(f"{id}: {what}\\n    here: {run(f) or 'survived'}")
    else:
        sys.exit(main())

# commands
uv run python play.py
uv run python play.py --show m6
# expected answers
ok  a usual day
ok  an order is an order, once: 6 of 6 bad nights survived
ok  messages: 8 of 8 bad nights survived
ok  photos: 9 of 9 bad nights survived
ok  a thief with one of the keys: 6 of 6 bad nights survived
ok  the evening before Eid: 3,000 orders
ok  the power goes, at each step of each function
ok  the bill, on a usual month and on the worst day

8 of 8 trials, 29 of 29 bad nights survived

# and with the first version:
1 of 8 trials, 1 of 29 bad nights survived`,
  doneIf: [
    B('`play.py` يقول `8 of 8 trials, 29 of 29 bad nights survived`.',
      '`play.py` says `8 of 8 trials, 29 of 29 bad nights survived`.'),
    B('على ورقتك جواب لكل «لو انقطعت الكهرباء هنا، فمن يكمل؟».',
      'Your sheet of paper has an answer for each “if the power goes here, who finishes it?”.'),
    B('لا دالة في `desk.py` تكتب في متغيّر خارجها.',
      'No function in `desk.py` writes to a variable outside of it.'),
    B('حسبت `together` و`hidden` على ورقة قبل أن تجرّبهما، وكتبت السبب بجانب كل رقم في `SETTINGS`.',
      'You have calculated `together` and `hidden` on paper before you tried them, and the reason stands next to each number in `SETTINGS`.'),
    B('أضفت ليلة صعبة واحدة على الأقل ليست في `play.py`، ونجا منها برنامجك.',
      'You have added at least one bad night that is not in `play.py`, and your program survived it.'),
    B('في `NIGHT.md` صفحة واحدة، وفيها رقم يراقبه شخص باسمه، وماذا يفعل حين يتغيّر.',
      '`NIGHT.md` is one page long, and has a number that one person, by name, watches, and what to do when it changes.')
  ],
  solution: B(`حلنا نحو 115 سطراً، والنسخة الأولى كانت 55. والتجارب الثماني كلها خضراء. وأهم سطر فيه ليس سطراً ذكياً، بل **ترتيب**: البريد أولاً بمفتاح لا يتكرر، ثم النقاط والعلامة في معاملة واحدة.

**أين الأسبوع فيه؟**

| اليوم | في الحل |
|---|---|
| 1 | سقف لكل شيء: أربع نسخ للموقع بعشرة طلبات، لا ألف نسخة. أسوأ يوم يكلف 21.8 دولار بدل 4,407 |
| 2 | لا شيء في الذاكرة. الطلب نفسه يُعرف من \`UNIQUE (who, key)\` في القاعدة، أياً كانت النسخة التي تجيب |
| 3 | ورقة فيها الاسم والنوع والحجم والوقت، و\`arrived\` تسأل المخزن ماذا يوجد الآن، والسماع لـ\`returns/\` وحدها |
| 4 | \`batchItemFailures\`، وانتظار أطول كل مرة، وسبع محاولات، وإخفاء دقيقتين لأن عشر رسائل بطيئة تأخذ دقيقة |
| 5 | قائمة حقوق قصيرة بلا نجمة في الأفعال، ونسخ قديمة تُرمى بعد ثلاثين يوماً |

**بعض الثقوب، وما يجمع بينها:**

- **الطلب كُتب، ولم يُخبر به أحد.** القاعدة والطابور اثنان، ولا معاملة تجمعهما. فلا تحاول أن تجعلهما يحدثان معاً. اكتب في القاعدة «لم أخبر أحداً بعد» (\`told = 0\`) مع الطلب، ودع \`every_minute\` تكمل. الرسالة قد تذهب مرتين، وهذا لا يضر أحداً.
- **«عُملت» قبل أن تُعمل.** فشل البريد بعد النقاط، فعادت الرسالة، فوجدت العلامة، فخرجت. لا خطأ في أي سجل، وعميلة تنتظر. العلامة تقول فقط ما في معاملتها: النقاط. والبريد له مفتاحه.
- **الصورة الصغيرة كتبت صورة صغيرة.** \`"listen": ""\` تعني كل المخزن، والدالة تكتب فيه.
- **الحدث القديم.** من يصدّق الحدث يصنع صورة صغيرة لصورة حُذفت. ومن يسأل المخزن لا يهمه الترتيب. والجدول \`photos\` يقارن \`moment\` في سطر SQL واحد، فلا تسبقه نسخة أخرى.
- **الإعدادات الأولى تقول «ألف» و«الكل» و«إلى الأبد».** لم يخترها أحد. كانت هناك، وعملت، وهذا هو سبب بقائها.

**كيف وصلنا إلى الأرقام؟** ‏120 طلباً في الثانية في 0.3 ثانية في المتوسط هي 36 طلباً معاً، فنحتاج إلى 40. والذاكرة تسمح بـ19 في النسخة. والقاعدة تسمح بخمسين، ناقص العمال. فأربع نسخ بعشرة، وأربعة عمال. وثلاثة عمال تكفي أيضاً، واثنان لا: آخر بريد يخرج بعد 5.4 ساعات. ومجموع الانتظار في سبع محاولات ساعة ونصف على الأقل، والعطل نصف ساعة.

**وهل يكشف \`play.py\` كل خطأ؟** زرعنا 52 خطأً صغيراً في الحل، واحداً بعد الآخر. 50 منها ظهرت. والاثنان الباقيان لا يغيّران شيئاً هنا: \`BEGIN\` وحدها تكفي ما دام \`UNIQUE\` في الجدول، ومن وجد علامة النقاط يستطيع أن يترك البريد، لأن البريد خرج قبلها.

**وما ليس فيه:** سحابة حقيقية. هناك تُبنى \`w\` من \`boto3\` ومن مكتبة القاعدة، وكل نداء قد يعلق، فأعطه وقتاً. ومفتاح البريد تحفظه بعض الخدمات يوماً واحداً، فاقرأ كم تحفظه خدمتك. والصورة الصغيرة هنا أول مئة بايت فقط. والأسعار من بداية 2027، فانظر إليها قبل أن تقرر.

**وإن كان حلك مختلفاً** والتجارب كلها خضراء فهو جيد مثله. وانظر مرة ثانية إلى شيء واحد: هل في دالة ما متغيّر خارجها تكتب فيه؟ إذن هو سؤال عمر الأول، ينتظر الليلة التي تعمل فيها نسختان.`,
`Our solution is about 115 lines, and the first version had 55. All eight trials are green. What matters most is no clever line, but an **order**: the mail first, with a key that does not repeat, and then the points and the note in one transaction.

**Where is the week in it?**

| The day | In the solution |
|---|---|
| 1 | a limit for everything: four copies of the site with ten requests each, and not a thousand copies. The worst day costs 21.8 dollars, and not 4,407 |
| 2 | nothing in memory. The same order is known by \`UNIQUE (who, key)\` in the database, whichever copy answers |
| 3 | a slip with the name, the kind, the size and the time, \`arrived\` asks the store what is there now, and only \`returns/\` is listened to |
| 4 | \`batchItemFailures\`, a longer wait each time, seven tries, and hidden for two minutes, as ten slow messages take one |
| 5 | a short list of rights with no star in the actions, and old versions that are thrown away after thirty days |

**A few of the holes, and what they have in common:**

- **The order was written down, and nobody was told.** The database and the queue are two, and no transaction holds both. So do not try to make them happen together. Write “I have told nobody yet” (\`told = 0\`) into the database with the order, and let \`every_minute\` finish it. The message may go out twice, and this harms nobody.
- **“Done” before it was done.** The mail failed after the points, the message came again, found the note, and left. There is no error in any log, and a customer is waiting. A note only speaks of what is in its own transaction: the points. The mail has a key of its own.
- **The small photo made a small photo.** \`"listen": ""\` means the whole store, and the function writes into it.
- **The old event.** Whoever believes the event makes a small photo of one that was deleted. Whoever asks the store does not care about the order. And the table \`photos\` compares \`moment\` in a single line of SQL, so no other copy can come in between.
- **The first settings say “a thousand”, “all” and “for ever”.** Nobody chose them. They were there, and they worked, and that is why they stayed.

**How did we get the numbers?** 120 requests each second, with 0.3 seconds as the average, are 36 at once, so we need 40. The memory allows 19 in a copy. The database allows fifty, minus the workers. So it is four copies with ten each, and four workers. Three workers are enough too, and two are not: the last mail goes out after 5.4 hours. And the waits of seven tries take at least an hour and a half together, and the mail service is down for half an hour.

**And does \`play.py\` find every mistake?** We put 52 small faults into the solution, one after the other. 50 of them were noticed. The other two change nothing here: \`BEGIN\` alone is enough as long as \`UNIQUE\` is in the table, and whoever finds the note about the points may leave out the mail, because the mail went out before it.

**What is not in it?** A real cloud. There, \`w\` is made of \`boto3\` and the library of your database, and each call can hang, so give each one a time limit. Some mail services remember a key for one day only, so read how long yours does. The small photo is only the first hundred bytes here. And the prices are from the beginning of 2027, so look at them before you decide.

**If yours is different** and all trials are green, it is as good. Look a second time at one thing: is there a variable outside of a function that the function writes to? Then it is Omar's first question, and it is waiting for the night when two copies are running.`),
  solutionCode: `"""desk.py: the shop in the cloud. Each function may run in another copy each time, and may be cut off at any moment."""
import json
import random
import secrets

PRICES = {"grinder": 450, "beans": 65, "gift": 120}
ENDINGS = {"image/jpeg": "jpg", "image/png": "png"}

SETTINGS = {
    "site":   {"copies": 4, "together": 10},             # 40 requests at once: the evening needs about 36, the database has 50 places
    "worker": {"copies": 4, "batch": 10},
    "small":  {"copies": 2},
    "queue":  {"hidden": 120, "tries": 7},               # ten slow mails take a minute
    "files":  {"listen": "returns/", "public": False, "old_days": 30},
}
RIGHTS = {
    "site":   ["files:Slip returns/*", "queue:Put orders"],
    "worker": ["mail:Send *", "queue:Wait orders"],
    "small":  ["files:Get returns/*", "files:Put small/*", "files:Delete small/*"],
    "backup": ["files:Put backup/*"],
}


def _total(items):
    if not isinstance(items, dict) or not items:
        raise ValueError("no items")
    for item, many in items.items():
        if item not in PRICES or type(many) is not int or not 1 <= many <= 20:
            raise ValueError(f"not possible: {item}")
    return sum(PRICES[item] * many for item, many in items.items())


def order(w, who, body):
    """A new order. The same key from the same customer is the same order."""
    try:
        key, total = body["key"], _total(body["items"])
        if not isinstance(key, str) or not key:
            raise ValueError("no key")
    except (KeyError, TypeError, ValueError) as error:
        return 400, {"error": str(error)}
    w.db.execute("BEGIN IMMEDIATE")
    try:
        known = w.db.execute("SELECT number FROM orders WHERE who = ? AND key = ?", [who, key]).fetchone()
        number = known[0] if known else w.db.execute(
            "INSERT INTO orders (who, key, total, city, phone) VALUES (?, ?, ?, ?, ?)",
            [who, key, total, body.get("city"), body.get("phone")]).lastrowid
        w.db.execute("COMMIT")
    except BaseException:
        w.db.execute("ROLLBACK")
        raise
    if not known:
        try:
            _tell(w, number)
        except Exception as error:                       # the order is safe, and every_minute() tells it later
            print("not told yet:", number, error)
    return (200 if known else 201), {"order": number}


def _tell(w, number):
    w.queue.put(json.dumps({"order": number}))           # only the number: no name, no city, no phone
    w.db.execute("UPDATE orders SET told = 1 WHERE number = ?", [number])


def every_minute(w):
    """Orders that were written down and never told, because something stopped between the two."""
    for (number,) in w.db.execute("SELECT number FROM orders WHERE told = 0 ORDER BY number LIMIT 100").fetchall():
        _tell(w, number)


def work(w, messages):
    """Up to ten messages. Says which ones failed, so that the others do not come again."""
    failed = []
    for message in messages:
        try:
            _confirm(w, json.loads(message["text"])["order"])
        except Exception as error:
            print("failed:", message["id"], f"{type(error).__name__}: {error}")
            failed.append({"itemIdentifier": message["id"]})
            w.queue.wait(message["id"], min(3600, 30 * 3 ** message["tries"]) * random.uniform(0.5, 1))
    return {"batchItemFailures": failed}


def _confirm(w, number):
    who, total = w.db.execute("SELECT who, total FROM orders WHERE number = ?", [number]).fetchone()
    w.mail(number, key=f"confirm-{number}")              # first, and each time: with this key a second one is not sent
    w.db.execute("BEGIN IMMEDIATE")
    try:
        if w.db.execute("INSERT INTO done VALUES (?) ON CONFLICT DO NOTHING", [f"points-{number}"]).rowcount:
            w.db.execute("INSERT INTO points VALUES (?, ?) ON CONFLICT (who) DO UPDATE SET n = n + excluded.n", [who, total // 10])
        w.db.execute("COMMIT")
    except BaseException:
        w.db.execute("ROLLBACK")
        raise


def slip(w, who, number, kind, size):
    """Leave to send ONE photo, of this kind and this size, for five minutes."""
    if not w.db.execute("SELECT 1 FROM orders WHERE number = ? AND who = ?", [number, who]).fetchone():
        return 404, {"error": "no such order"}
    if kind not in ENDINGS or type(size) is not int or not 1 <= size <= 5_000_000:
        return 400, {"error": "a JPEG or PNG of at most 5 MB"}
    key = f"returns/{number}/{secrets.token_urlsafe(16)}.{ENDINGS[kind]}"
    return 200, {"key": key, "url": w.files.slip(key, kind=kind, size=size, seconds=300)}


def arrived(w, event):
    """The store calls: a photo came or went. It may call twice, late, and in the wrong order."""
    key, there = event["key"], event["what"] == "created"
    little = "small/" + key.removeprefix("returns/")
    w.db.execute("INSERT INTO photos VALUES (?, ?, ?) ON CONFLICT (key) DO UPDATE SET moment = excluded.moment, there = excluded.there "
                 "WHERE excluded.moment > moment", [key, event["moment"], there])
    data = w.files.get(key)                              # not what the event says, but what is there now
    if data is None:
        w.files.delete(little)
    else:
        w.files.put(little, data[:100])                  # a real one makes a small picture here`,
  pitfalls: [
    B('كتبت النقاط والعلامة معاً، ثم أرسلت البريد بعدهما. فشل البريد، وعادت الرسالة إلى علامة تقول «انتهى». العلامة تشهد فقط على ما في معاملتها، فأعط البريد مفتاحه وأرسله في كل مرة.',
      'You wrote the points and the note together, and sent the mail after them. The mail failed, and the message came again to a note that said “done”. A note only speaks for what is in its own transaction, so give the mail a key of its own, and send it each time.'),
    B('أرسلت الرسالة قبل `COMMIT` كي لا تضيع. فوصل العامل قبل الطلب، ولم يجده، ورمى الرسالة إلى الجانب. اكتب أولاً، ثم أخبر، ودع `every_minute` تجد من لم يُخبر به أحد.',
      'You sent the message before the `COMMIT`, so that it cannot get lost. The worker was faster than the order, did not find it, and the message went aside. Write first, then tell, and let `every_minute` find those that nobody was told about.'),
    B('كتبت `except Exception: pass` في `work` فصار كل شيء أخضر في اليوم العادي. والرسالة التي فشلت حُذفت مع الناجحة. كل خطأ تمسكه له مكان في `batchItemFailures`.',
      'You wrote `except Exception: pass` in `work`, and on a usual day everything was green. The message that had failed was deleted with the good ones. Each error that you catch has its place in `batchItemFailures`.'),
    B('رفعت `together` إلى 20 لأن «النسخ الأقل أرخص». والنسخة تحتاج إلى 520 ميغابايت وعندها 512، فتموت في أعلى الموجة، ومعها عشرون طلباً. الأرقام تضغط على بعضها: ذاكرة، وقاعدة، ومال.',
      'You raised `together` to 20, as “fewer copies are cheaper”. A copy then needs 520 MB and has 512, so it dies at the top of the wave, and twenty requests with it. The numbers press on each other: memory, database and money.')
  ],
  test: [
Q(B('عمل يأتي خمس مرات في الشهر ويأخذ دقيقتين. أين تشغّله؟', 'Some work comes five times a month and takes two minutes. Where do you run it?'), [
      B('في مكان ينزل إلى الصفر بعد العمل', 'where it goes down to zero after the work'),
      B('على خادم صغير يعمل طوال الشهر لأنه أبسط', 'on a small server that runs all month'),
      B('على حاسوب سامي حين يكون مفتوحاً', 'on Sami\'s computer, whenever it is on'),
      B('في نسخة دافئة تنتظر دائماً', 'in a warm copy that always waits')
    ], B('عشر دقائق في الشهر لا تستحق خادماً يُدفع له ويُحدَّث ثلاثين يوماً. والصفر هنا مجاني تقريباً.', 'Ten minutes a month are not worth a server that is paid for and updated for thirty days. Going to zero is almost free here.')),
T(B('كم طلباً يعمل معاً في هذه اللحظة؟ اكتب ما يطبعه الكود.\n\n```python\nper_second = 80\nseconds_each = 0.25\nprint(int(per_second * seconds_each))\n```', 'How many requests run at once? Write what the code prints.\n\n```python\nper_second = 80\nseconds_each = 0.25\nprint(int(per_second * seconds_each))\n```'), ['20'], B('عدد ما يأتي في الثانية مضروباً في مدة كل واحد. وحين تبطئ القاعدة عشر مرات يصير الرقم 200 بلا عميل جديد.', 'What comes each second, times how long each takes. When the database gets ten times slower it is 200, with no new customer.'), {}),
Q(B('القاعدة أبطأ اليوم، وعدد العملاء كالعادة. لماذا ظهرت ثلاثون نسخة؟', 'The database is slower today, with as many customers as always. Why are there thirty copies?'), [
      B('الطلبات تبقى أطول، فيعمل منها أكثر معاً', 'requests stay longer, so more run at once'),
      B('السحابة تصنع نسخاً جديدة كل صباح', 'the cloud makes new copies each morning'),
      B('النسخ القديمة امتلأت ذاكرتها', 'the memory of the old copies is full'),
      B('العملاء يضغطون أسرع من أمس', 'the customers press faster than yesterday')
    ], B('والنسخ الجديدة تفتح اتصالات أكثر، فتبطئ القاعدة أكثر. سقف النسخ يقطع هذه الدائرة.', 'And the new copies open more connections, so the database gets even slower. A limit of copies breaks this circle.')),
T(B('كم ثانية مدفوعة في الشهر؟ اكتب ما يطبعه الكود.\n\n```python\nrequests, seconds, together = 90_000, 0.4, 1\nfree = 30_000\nprint(int(max(0, requests * seconds / together - free)))\n```', 'How many seconds are paid for in a month? Write what the code prints.\n\n```python\nrequests, seconds, together = 90_000, 0.4, 1\nfree = 30_000\nprint(int(max(0, requests * seconds / together - free)))\n```'), ['6000'], B('‏36,000 ثانية ناقص المجاني. ولو عمل اثنان معاً في النسخة لصار النصف، ولا يُدفع شيء.', '36,000 seconds, minus what is free. With two at once in a copy it would be half, and nothing to pay.'), {}),
Q(B('في أي حالة تدفع مقابل نسخة تنتظر دائماً؟', 'When do you pay for one copy that always waits?'), [
      B('حين ينتظر عميل حقيقي بداية باردة كثيراً', 'when real customers often wait for a cold start'),
      B('حين تأتي طلبات كثيرة طوال اليوم والليل', 'when many requests come all day and all night'),
      B('حين يكون العمل ليلياً بلا عميل ينتظر', 'when the work runs at night and nobody waits'),
      B('في كل مشروع، من اليوم الأول', 'in each project, from the first day')
    ], B('مع الزحام تبقى النسخ دافئة وحدها، وفي العمل الليلي لا ينتظر أحد. قِس كم عميلاً انتظر، ثم قرر.', 'With many requests the copies stay warm by themselves, and at night nobody waits. Measure how many customers waited, and then decide.')),
Q(B('تقرير يقرأ 80 غيغابايت في كل مرة، ولا يحتاج إلا إلى عمودين من آخر أسبوع. ما أول تغيير؟', 'A report reads 80 GB each time, and only needs two columns of the last week. What do you change first?'), [
      B('تسمّي العمودين، وتقسّم الجدول بالأيام', 'name the two columns, and cut the table by day'),
      B('تضيف `LIMIT 1000` في نهاية السؤال', 'add `LIMIT 1000` at the end of the question'),
      B('تشغّله في الليل حين يكون السعر أقل', 'run it at night, when it is cheaper'),
      B('تزيد ذاكرة البرنامج الذي يسأل', 'give more memory to the program that asks')
    ], B('الثمن على ما يُقرأ، لا على ما يُعرض. والحد في النهاية يأتي بعد أن قُرئ كل شيء.', 'You pay for what is read, and not for what is shown. A limit at the end comes after all has been read.')),
Q(B('أين تضع السحابة رقم الباب الذي يجب أن يستمع إليه برنامجك؟', 'Where does the cloud put the number of the door at which your program has to listen?'), [
      B('في متغيّر البيئة `PORT`', 'in the variable `PORT` of the environment'),
      B('في ملف الإعدادات داخل الصورة', 'in a settings file inside of the image'),
      B('في اسم الصورة بعد النقطتين', 'in the name of the image, after the colon'),
      B('هو 80 دائماً في كل سحابة', 'it is always 80, in each cloud')
    ], B('اقرأه عند البداية، وخذ رقماً لحاسوبك إن لم يكن موجوداً. واستمع على `0.0.0.0` لا على `127.0.0.1`.', 'Read it at the start, and take a number for your computer if it is missing. And listen at `0.0.0.0`, and not at `127.0.0.1`.')),
T(B('اكتب ما يطبعه الكود.\n\n```python\ndef copy():\n    seen = []\n    def handler(key):\n        seen.append(key)\n        return len(seen)\n    return handler\na, b = copy(), copy()\na("k1"); a("k2")\nprint(b("k1"))\n```', 'Write what the code prints.\n\n```python\ndef copy():\n    seen = []\n    def handler(key):\n        seen.append(key)\n        return len(seen)\n    return handler\na, b = copy(), copy()\na("k1"); a("k2")\nprint(b("k1"))\n```'), ['1'], B('النسخة الثانية لا تعرف أن `k1` جاء من قبل. ولو كان طلب شراء لصار طلبين.', 'The second copy does not know that `k1` came before. If it were an order, there would be two.'), {}),
Q(B('ملف مؤقت كتبته في `/tmp` داخل النسخة. ماذا تتوقع في الطلب القادم؟', 'You wrote a file to `/tmp` inside of a copy. What do you expect at the next request?'), [
      B('قد يكون موجوداً، وقد لا يكون', 'it may be there, and it may not'),
      B('يكون موجوداً دائماً، لأنه قرص', 'it is always there, as it is a disk'),
      B('لا يكون موجوداً أبداً بعد الجواب', 'it is never there after the answer'),
      B('ينتقل مع الطلب إلى النسخة الأخرى', 'it moves with the request to the other copy')
    ], B('وهذا أسوأ الجوابين: يعمل في التجربة، ويفشل أحياناً عند العملاء. اكتب كأنه لن يكون هناك.', 'This is the worst answer of all: it works in the trial, and sometimes fails for customers. Write as if it will not be there.')),
Q(B('أي متغيّر خارج الدالة خطر؟', 'Which variable outside of a function is dangerous?'), [
      B('عنوان العميل من الطلب الأخير', 'the address of the customer of the last request'),
      B('جدول الأسعار الذي يُقرأ عند البداية', 'the list of prices that is read at the start'),
      B('الاتصال المفتوح بالقاعدة', 'the open connection to the database'),
      B('نمط `re.compile` جاهز', 'a ready pattern from `re.compile`')
    ], B('الثلاثة الأخرى واحدة للجميع. وما يخص عميلاً يراه العميل التالي في النسخة نفسها.', 'The other three are the same for everybody. What belongs to one customer is seen by the next one in the same copy.')),
T(B('أي فواتير تأخذ المهمة الأخيرة؟ اكتب ما يطبعه الكود.\n\n```python\ncount = 3\nprint([n for n in range(8) if n % count == count - 1])\n```', 'Which invoices does the last task take? Write what the code prints.\n\n```python\ncount = 3\nprint([n for n in range(8) if n % count == count - 1])\n```'), ['[2, 5]'], B('الأرقام من 0، فالأخيرة رقمها 2. ومن يقارن بـ`count` نفسها يترك ثلث العمل بلا صاحب.', 'The numbers begin at 0, so the last one is number 2. If you compare with `count` itself, a third of the work belongs to nobody.'), { sp: 0 }),
Q(B('قبل أن تُغلق السحابة نسخة ترسل إشارة، وتعطي عشر ثوانٍ. ماذا يفعل برنامج جيد؟', 'Before the cloud closes a copy, it sends a signal and gives ten seconds. What does a good program do?'), [
      B('يُكمل ما في يده ولا يبدأ جديداً', 'finishes what it holds, and begins nothing new'),
      B('يتجاهل الإشارة حتى ينتهي كل العمل', 'ignores the signal until all work is done'),
      B('يحفظ ذاكرته كلها في ملف مؤقت', 'saves all of its memory into a temporary file'),
      B('يبدأ نسخة جديدة من نفسه أولاً', 'first starts a new copy of itself')
    ], B('بعد العشر يُقتل. والملف المؤقت يذهب معه، والعمل الأطول من عشر ثوانٍ مكانه عامل وطابور.', 'After ten seconds it is killed. The temporary file goes with it, and work that takes longer belongs to a worker and a queue.')),
Q(B('أي اسم للفاتورة يجيب عن «كل فواتير يناير» بسرعة؟', 'Which name for an invoice quickly answers “all invoices of January”?'), [
      B('`invoices/2027-01/1042.pdf`', '`invoices/2027-01/1042.pdf`'),
      B('`reem/invoices/1042-january-2027.pdf`', '`reem/invoices/1042-january-2027.pdf`'),
      B('`1042/2027-01.pdf`', '`1042/2027-01.pdf`'),
      B('`invoices/1042.pdf`', '`invoices/1042.pdf`')
    ], B('القائمة تبدأ من أول الاسم. فما تسأل عنه كثيراً يأتي أولاً، والباقي في قاعدة البيانات.', 'A list begins at the start of the name. So what you often ask for comes first, and the rest is in the database.')),
Q(B('ماذا تعني الكتابة بشرط `If-None-Match: *`؟', 'What does it mean to write with the condition `If-None-Match: *`?'), [
      B('اكتب فقط إن لم يوجد هذا الاسم', 'write only if this name is not there'),
      B('اكتب فقط إن تغيّر ما في الملف', 'write only if the content has changed'),
      B('اكتب في كل الأسماء التي تنطبق', 'write to all names that fit'),
      B('اكتب دون أن تسأل عن الصلاحية', 'write without asking for the right')
    ], B('الثاني يسمع لا، بدل أن يمحو عمل الأول في صمت. وهو قفل بسيط بلا قاعدة بيانات.', 'The second one hears a no, and does not wipe out the work of the first. It is a simple lock without a database.')),
T(B('ورقة الرفع فيها الاسم والنوع. ما الذي لم يُحرس؟ اكتب ما يطبعه الكود.\n\n```python\nneeded = {"key", "type", "size"}\nslip = {"key": "returns/1/x.jpg", "type": "image/jpeg"}\nprint(*needed - slip.keys())\n```', 'The slip has a name and a kind. What is not guarded? Write what the code prints.\n\n```python\nneeded = {"key", "type", "size"}\nslip = {"key": "returns/1/x.jpg", "type": "image/jpeg"}\nprint(*needed - slip.keys())\n```'), ['size'], B('فيلم من أربعة غيغابايت نوعه المكتوب `image/jpeg` يمر، وأنت تدفع ثمن حفظه.', 'A film of four gigabytes that calls itself `image/jpeg` gets through, and you pay for keeping it.'), {}),
Q(B('الرابط الموقّع لسبعة أيام مات بعد ساعة. لماذا؟', 'A signed link for seven days was dead after an hour. Why?'), [
      B('وُقّع بمفتاح مؤقت عمره ساعة', 'it was signed with a key that lives an hour'),
      B('فُتح أكثر من مئة مرة', 'it was opened more than a hundred times'),
      B('نُقل الملف إلى مجلد آخر', 'the file was moved to another folder'),
      B('الساعة في المتصفح متأخرة', 'the clock in the browser is late')
    ], B('عمر الرابط لا يزيد على عمر المفتاح الذي وقّعه. وداخل السحابة كل المفاتيح قصيرة، وهذا جيد.', 'A link never lives longer than the key that signed it. Inside of the cloud all keys are short, and that is good.')),
T(B('ماذا يفعل القارئ بهذه الأحداث الثلاثة؟ اكتب ما يطبعه الكود.\n\n```python\nnewest, used = "", []\nfor order in ("A1", "A3", "A2"):\n    if order > newest:\n        newest = order\n        used.append(order)\nprint(used)\n```', 'What does the reader do with these three events? Write what the code prints.\n\n```python\nnewest, used = "", []\nfor order in ("A1", "A3", "A2"):\n    if order > newest:\n        newest = order\n        used.append(order)\nprint(used)\n```'), ['[\'A1\', \'A3\']', '["A1", "A3"]'], B('‏`A2` وصل متأخراً، وهو أقدم مما رأينا، فيُترك. و`newest` مكانه القاعدة، لا الذاكرة.', '`A2` came late, and is older than what we have seen, so it is left out. And `newest` lives in the database, and not in memory.'), { sp: 0 }),
Q(B('حذفت ريم صورتها، والإصدارات مشغّلة مع قاعدة 30 يوماً. ماذا بقي؟', 'Reem deleted a photo. Versions are on, with a rule of 30 days. What is left?'), [
      B('نسخة قديمة، حتى شهر', 'an old version, for up to a month'),
      B('لا شيء، فالحذف نهائي من لحظته', 'nothing, as deleting is final at once'),
      B('كل شيء، إلى الأبد', 'everything, for ever'),
      B('اسم الملف فقط بلا محتواه', 'only the name of the file, and not the content')
    ], B('هذا ينقذك من الخطأ، ويجب أن يُقال في صفحة الخصوصية. ومن يطلب الحذف الكامل تحذف له الإصدارات أيضاً.', 'This saves you after a mistake, and your page about privacy has to say so. If somebody asks for full deleting, delete the versions too.')),
Q(B('ما الذي يجعل فاتورة المخزن مئة ضعف الحفظ في أكثر الحالات؟', 'What mostly makes the bill of a store a hundred times more than keeping the files?'), [
      B('خروج الملفات إلى الإنترنت', 'files that go out to the internet'),
      B('عدد الأسماء الطويلة فيه', 'the number of long names in it'),
      B('رفع الملفات من العملاء', 'uploads by the customers'),
      B('تغيير المنطقة كل شهر', 'another region each month')
    ], B('الدخول مجاني والحفظ رخيص. صورة أصغر، أو ذاكرة أمام المخزن، أو مخزن لا يأخذ ثمن الخروج.', 'Going in is free, and keeping is cheap. Use a smaller photo, a memory in front of the store, or a store that takes nothing for going out.')),
T(B('كم ثانية يجب أن تُخفى الرسالة على الأقل؟ اكتب ما يطبعه الكود.\n\n```python\nbatch, slowest = 10, 9          # messages one after the other, seconds for each\nprint(batch * slowest)\n```', 'For how many seconds must a message be hidden at least? Write what the code prints.\n\n```python\nbatch, slowest = 10, 9          # messages one after the other, seconds for each\nprint(batch * slowest)\n```'), ['90'], B('الوقت للدفعة كلها، فالرسالة العاشرة تنتظر التسع قبلها. وأضف فوقه ما يكفي ليوم سيئ.', 'The time counts for the whole batch, so the tenth one waits for the nine before it. And add enough for a bad day.'), {}),
Q(B('عامل أخذ رسالة ثم انقطعت الكهرباء. ماذا يحدث للرسالة؟', 'A worker took a message, and then the power went. What happens to the message?'), [
      B('تظهر من جديد حين ينتهي وقت الإخفاء', 'it can be seen again when its hidden time is over'),
      B('تضيع، لأن العامل أخرجها من الطابور', 'it is lost, as the worker took it out'),
      B('تنتقل فوراً إلى الطابور الجانبي', 'it moves to the queue aside at once'),
      B('تبقى مخفية حتى يعود العامل نفسه', 'it stays hidden until this very worker is back')
    ], B('لهذا يحذف العامل في النهاية فقط، ولهذا لا يكون الإخفاء ساعة بلا سبب.', 'This is why a worker only deletes at the end, and why you do not hide a message for an hour without a reason.')),
Q(B('العمل هو إرسال بريد عبر خدمة تقبل مفتاحاً لا يتكرر. ما أفضل طريقة؟', 'The work is to send a mail by a service that takes a key which does not repeat. What is best?'), [
      B('ترسل كل مرة بالمفتاح نفسه', 'send it each time with the same key'),
      B('تكتب «أُرسل» ثم ترسل مرة واحدة', 'write “sent”, and then send it once'),
      B('ترسل بمفتاح جديد في كل محاولة', 'send it with a new key at each try'),
      B('ترسل قبل أن تقرأ الرسالة', 'send it before you read the message')
    ], B('الخدمة تحفظ الدفتر عنك. ومفتاح جديد في كل محاولة يعني بريداً جديداً في كل محاولة.', 'The service keeps the book for you. A new key at each try means a new mail at each try.')),
T(B('كم عميلاً وصله بريد مكرر؟ اكتب ما يطبعه الكود.\n\n```python\nbatch = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nbroken = 4                      # an error here, and the whole batch comes again\nprint(batch.index(broken))\n```', 'How many customers got a second mail? Write what the code prints.\n\n```python\nbatch = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nbroken = 4                      # an error here, and the whole batch comes again\nprint(batch.index(broken))\n```'), ['3'], B('الثلاثة قبل السيئة عُملت، ثم تُعمل من جديد. قل أيها فشل، فتعود وحدها.', 'The three before the bad one were done, and are done again. Say which one failed, and only that one comes back.'), {}),
Q(B('ما أول شيء تضيفه بعد أن تصنع طابوراً جانبياً؟', 'What do you add first after you have made a dead-letter queue?'), [
      B('تنبيهاً حين يصير فيه أكثر من صفر', 'an alarm for more than zero messages'),
      B('عاملاً يحذف ما فيه كل ليلة', 'a worker that empties it each night'),
      B('إعادة تلقائية كل دقيقة', 'a redrive by itself each minute'),
      B('طابوراً جانبياً للطابور الجانبي', 'a dead-letter queue for the dead-letter queue')
    ], B('رسالة هناك تعني عميلاً لم يأخذ ما وُعد به. وإن لم يعرف أحد فهي سلة مهملات.', 'A message there is a customer who did not get what was promised. If nobody knows, it is a waste bin.')),
Q(B('أي رقم يقول إن العمال لا يلحقون؟', 'Which number says that the workers cannot keep up?'), [
      B('عمر أقدم رسالة يزيد كل ساعة', 'the age of the oldest message grows each hour'),
      B('في الطابور ألف رسالة الآن', 'there are a thousand messages right now'),
      B('كل رسالة أُخذت مرة واحدة', 'each message was taken once'),
      B('العمال مشغولون أكثر من النصف', 'the workers are busy for more than half of the time')
    ], B('الألف قد تنتهي في دقيقة. والعمر الذي يزيد يعني أن ما يدخل أكثر مما يخرج.', 'A thousand may be done in a minute. An age that grows means that more comes in than goes out.')),
Q(B('ثلاثة برامج تريد أن تسمع «دُفع الطلب». ووضعتها على طابور واحد. ماذا يحدث؟', 'Three programs want to hear “the order was paid”. You put them on one queue. What happens?'), [
      B('كل خبر يصل إلى واحد منها فقط', 'each piece of news reaches only one of them'),
      B('كل خبر يصل إلى الثلاثة بالترتيب', 'each piece of news reaches all three, in order'),
      B('يرفض الطابور القارئ الثاني', 'the queue refuses the second reader'),
      B('تعمل الثلاثة أسرع من قبل', 'all three are faster than before')
    ], B('الطابور يقسم العمل، ولا ينسخ الخبر. لكل قارئ مختلف طابوره، أو سجل بعلامة لكل واحد.', 'A queue shares out work, and does not copy news. Give each different reader a queue of its own, or use a log with a bookmark for each.')),
O(B('رتّب ما يحدث لرسالة لا أمل فيها.', 'Put in order what happens to a hopeless message.'), [
      B('يأخذها عامل ويفشل', 'a worker takes it, and fails'),
      B('تعود بعد انتظار أطول كل مرة', 'it comes again, after a longer wait each time'),
      B('تبلغ أكبر عدد محاولات', 'it reaches the highest number of tries'),
      B('تنتقل إلى الجانب ويصل تنبيه', 'it moves aside, and an alarm goes out'),
      B('يصلح إنسان السبب ثم يعيدها', 'a person repairs the reason, and sends it back')
    ], B('الإعادة قبل الإصلاح تبدأ الدورة من جديد. وأعد القليل أولاً.', 'To send it back before the repair begins the circle again. And send a few back first.')),
Q(B('لا توجد قاعدة تذكر هذا الفعل. ماذا تقول السحابة؟', 'There is no rule about this action. What does the cloud say?'), [
      B('لا', 'no'),
      B('نعم، مع تحذير في السجل', 'yes, with a warning in the log'),
      B('نعم، إن كان المخزن لك', 'yes, if the store is yours'),
      B('تسأل المالك برسالة', 'it asks the owner with a mail')
    ], B('البداية مغلقة، وأنت تفتح ما يلزم. لذلك يكفي أن تكتب ما يحتاجه البرنامج، ولا تعدّ ما لا يحتاجه.', 'It begins closed, and you open what is needed. So you only write what a program needs, and do not count what it does not.')),
T(B('هل تفتح هذه القاعدة المخزن الخاص؟ اكتب ما يطبعه الكود.\n\n```python\nfrom fnmatch import fnmatchcase\nprint(fnmatchcase("desk-private/id.jpg", "desk*"))\n```', 'Does this rule open the private store? Write what the code prints.\n\n```python\nfrom fnmatch import fnmatchcase\nprint(fnmatchcase("desk-private/id.jpg", "desk*"))\n```'), ['True'], B('نجمة بعد نصف اسم تأخذ كل ما يبدأ به. اكتب اسم المخزن كاملاً ثم شرطة ثم النجمة.', 'A star after half a name takes all that begins with it. Write the full name of the store, a slash, and then the star.'), {}),
Q(B('أي تجربة تكشف نجمة أُضيفت أمس إلى حقوق الموقع؟', 'Which test finds a star that was added yesterday to the rights of the site?'), [
      B('الموقع لا يستطيع أن يقرأ الفواتير', 'the site can not read the invoices'),
      B('الموقع يستطيع أن يوقّع ورقة رفع', 'the site can sign a slip for an upload'),
      B('الموقع يجيب خلال ثانية واحدة', 'the site answers within a second'),
      B('ملف الحقوق صحيح كملف JSON', 'the file of the rights is correct JSON')
    ], B('النجمة لا تكسر شيئاً يعمل، فلا تراها تجارب «يستطيع». و«لا يستطيع» وحدها تفشل.', 'A star breaks nothing that works, so tests that say “can” do not see it. Only “can not” fails.')),
Q(B('لماذا GitHub بلا مفتاح سحابة محفوظ أفضل؟', 'Why is GitHub better without a saved key for the cloud?'), [
      B('لا يوجد شيء دائم يُسرق', 'there is nothing lasting to steal'),
      B('ينشر أسرع بثلاث مرات', 'it releases three times faster'),
      B('لا يحتاج إلى حقوق في السحابة', 'it needs no rights in the cloud'),
      B('يعمل من أي مستودع', 'it works from any repository')
    ], B('ورقة موقّعة تُبدَّل بمفتاح لساعة. والحقوق ما زالت لازمة، والشرط يقول أي مستودع وأي فرع.', 'A signed paper is changed into a key for an hour. Rights are still needed, and the condition says which repository and which branch.')),
T(B('كم يكلف أسوأ يوم؟ اكتب ما يطبعه الكود.\n\n```python\nmax_copies, one_copy_all_day = 100, 2.2       # dollars\nprint(round(max_copies * one_copy_all_day))\n```', 'What does the worst day cost? Write what the code prints.\n\n```python\nmax_copies, one_copy_all_day = 100, 2.2       # dollars\nprint(round(max_copies * one_copy_all_day))\n```'), ['220'], B('حلقة بلا نهاية تشغّل كل النسخ المسموحة طوال اليوم. السقف هو الرقم الوحيد الذي يوقفها وأنت نائم.', 'A loop without an end keeps all allowed copies busy all day. The limit is the only number that stops it while you sleep.'), {}),
Q(B('متجر حقيقي، وسقف مال يوقف كل الخدمات عند 100 دولار. ما الخطر؟', 'A real shop, and a cap that stops all services at 100 dollars. What is the danger?'), [
      B('ليلة ناجحة تغلق المتجر', 'a successful night closes the shop'),
      B('تصل الفاتورة متأخرة شهراً', 'the bill comes a month later'),
      B('ترتفع الأسعار بعد المئة', 'prices go up after a hundred'),
      B('لا يصل أي تنبيه بالبريد', 'no alert comes by mail')
    ], B('للتجارب ممتاز، وللمتجر سقف لكل شيء وحده مع تنبيه مبكر. فالعملاء ليسوا خطأ.', 'It is very good for trials. A shop gets a limit for each thing by itself, and an early alert. Customers are not a fault.')),
T(B('ماذا تفعل الأداة بالمخزن `photos`؟ اكتب ما يطبعه الكود.\n\n```python\nwanted = {"return_photos", "shop"}      # somebody changed a name in the file\nreal = {"photos", "shop"}\nprint("delete", *(real - wanted))\n```', 'What does the tool do with the store `photos`? Write what the code prints.\n\n```python\nwanted = {"return_photos", "shop"}      # somebody changed a name in the file\nreal = {"photos", "shop"}\nprint("delete", *(real - wanted))\n```'), ['delete photos'], B('اسم جديد في الملف يعني حذف القديم وصنع فارغ. اقرأ الخطة، وابحث فيها عن الناقص أولاً.', 'A new name in the file means that the old one is deleted, and an empty one made. Read the plan, and look for the minus first.'), { sp: 0 }),
Q(B('أين تحفظ ملف الحالة (state) لأداة مثل OpenTofu؟', 'Where do you keep the state file of a tool like OpenTofu?'), [
      B('في مخزن مغلق بإصدارات وقفل', 'in a closed store with versions and a lock'),
      B('في Git بجانب بقية الملفات', 'in Git, next to the other files'),
      B('على حاسوب من ينشر فقط', 'only on the computer of whoever releases'),
      B('لا تحفظه، فالأداة تصنعه كل مرة', 'nowhere, as the tool makes it each time')
    ], B('فيه كلمات مرور بنص واضح، فلا يدخل Git. وبدونه لا تعرف الأداة ما الذي تملكه.', 'There are passwords in it as plain text, so it does not go into Git. And without it the tool does not know what belongs to it.')),
Q(B('كُتب الطلب في القاعدة، ومات البرنامج قبل أن يضع الرسالة. ما الذي ينقذ العميل؟', 'The order is in the database, and the program died before it could put the message. What saves the customer?'), [
      B('عمل كل دقيقة يجد ما لم يُخبر به أحد', 'work that each minute finds what nobody was told about'),
      B('وضع الرسالة قبل الحفظ في القاعدة', 'to put the message before the order is saved'),
      B('`try` و`except` حول الدالة كلها', '`try` and `except` around the whole function'),
      B('محاولة ثانية داخل النسخة نفسها', 'a second try inside of the same copy')
    ], B('النسخة التي ماتت لا تحاول شيئاً. والعلامة `told = 0` كُتبت مع الطلب، فيراها غيرها.', 'A dead copy tries nothing. The mark `told = 0` was written with the order, so somebody else sees it.')),
Q(B('وصل عامل إلى رسالة قبل أن يُحفظ طلبها، فلم يجده. أين الخطأ؟', 'A worker got a message before its order was saved, and did not find it. Where is the mistake?'), [
      B('أُرسلت الرسالة قبل `COMMIT`', 'the message was sent before the `COMMIT`'),
      B('العامل سريع أكثر مما يجب', 'the worker is faster than it should be'),
      B('الطابور رتّب الرسائل خطأ', 'the queue has the wrong order'),
      B('الإخفاء أقصر من العمل', 'the hidden time is shorter than the work')
    ], B('اكتب أولاً ثم أخبر. والعكس سباق تفوز فيه أنت على حاسوبك، ويخسره العملاء.', 'Write first, and then tell. The other way is a race that you win on your computer, and that the customers lose.')),
T(B('كم طلباً معاً في النسخة على الأكثر؟ اكتب ما يطبعه الكود.\n\n```python\nmemory, program, each = 1024, 200, 40      # MB\nprint((memory - program) // each)\n```', 'How many requests at most in one copy? Write what the code prints.\n\n```python\nmemory, program, each = 1024, 200, 40      # MB\nprint((memory - program) // each)\n```'), ['20'], B('الرقم 21 يقتل النسخة ومعها عشرون طلباً سليماً. احسب السقف قبل أن تجده الموجة.', 'Number 21 kills the copy, and twenty good requests with it. Calculate the limit before a wave finds it.'), {}),
Q(B('دالتك تمسك كل خطأ وتكتبه في السجل، ثم تعطي دائماً قائمة `batchItemFailures` فارغة. ماذا تفهم السحابة؟', 'Your function catches each error, writes it into the log, and then always gives an empty list `batchItemFailures`. What does the cloud understand?'), [
      B('أن الدفعة كلها نجحت', 'that the whole batch went well'),
      B('أن الرسالة السابعة فشلت', 'that message seven has failed'),
      B('أن العامل يريد وقتاً أطول', 'that the worker wants more time'),
      B('أن تعيد الدفعة بعد دقيقة', 'to send the batch again in a minute')
    ], B('السجل لا يقرؤه الطابور. القائمة الفارغة تعني «احذفها كلها»، فتضيع السيئة. جرّب دائماً برسالة سيئة واحدة.', 'The queue does not read your log. An empty list means “delete them all”, and the bad one is lost. Always try it with one bad message.')),
Q(B('عندك إخفاء دقيقة، ودفعة من عشر، والبريد يأخذ عادة ثلاث ثوانٍ. لماذا ليس هذا كافياً لليلة العيد؟', 'Messages are hidden for a minute, a batch has ten, and a mail usually takes three seconds. Why is this not enough for the night before Eid?'), [
      B('إن أبطأ البريد إلى ست، فلا وقت باقٍ', 'if a mail takes six, no time is left'),
      B('الدفعة تكبر وحدها حين يزيد العمل', 'a batch grows by itself when there is more work'),
      B('الإخفاء يقصر حين يمتلئ الطابور', 'messages are hidden for less time in a full queue'),
      B('العيد يوم عطلة عند خدمة البريد', 'the mail service does not work at Eid')
    ], B('عشر في ست هي دقيقة كاملة، والحد يقع في الليلة التي يبطؤ فيها كل شيء. احسب لأبطأ يوم، لا للعادي.', 'Ten times six is the whole minute, and you reach the limit on the very night when everything is slow. Calculate for the slowest day, and not for the usual one.')),
O(B('رتّب ما تفعله بصورة يرسلها عميل، من البداية إلى النهاية.', 'Put in order what happens to a photo from a customer, from the beginning to the end.'), [
      B('يفحص الموقع أن الطلب لهذا العميل', 'the site checks that the order belongs to this customer'),
      B('يوقّع ورقة باسم لا يُخمَّن', 'it signs a slip with a name that nobody guesses'),
      B('يفحص المخزن النوع والحجم والوقت', 'the store checks the kind, the size and the time'),
      B('ينادي المخزن دالة التصغير', 'the store calls the function that makes it small'),
      B('تسأل الدالة ماذا يوجد الآن، وتكتب الصغيرة', 'the function asks what is there now, and writes the small one')
    ], B('ثلاثة أبواب، وكل واحد يفحص ما يعرفه وحده. والأخير لا يصدّق الحدث، بل ينظر.', 'Three doors, and each one checks what only it can know. And the last one does not believe the event, but looks.'))
  ]
};
