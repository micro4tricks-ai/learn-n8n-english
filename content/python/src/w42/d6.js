// Python week 42, day 6 — review of the week, the project (the second courier: an old program taken apart without changing a letter, a new company, and the light goes out between any two steps), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10: 69 tests, and 61 wrong programs against play.py and against the tests.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: شركة التوصيل الثانية', 'Project: the second courier'),
  goal: B('تفكك برنامجاً قديماً لا يعرف أحد كل قواعده، دون أن يتغير حرف مما يفعله. ثم تضيف شركة تتكلم لغة أخرى، ولا يلاحظ ذلك إلا ملف واحد. ثم تقطع عنه الكهرباء في كل خطوة، ولا يُحجز طرد مرتين. ثم تختبر نفسك في الأسبوع كله.',
    'You take apart an old program whose rules nobody knows any more, without changing a letter of what it does. Then you add a company that speaks another language, and the order of the work never notices. Then you cut the power at each step, and no parcel is booked twice. Then test yourself on the whole week.'),
  review: [
    B('صورة للسلوك كما هو، بأخطائه، قبل أن تلمس شيئاً. الحدود تأتي من الأرقام المكتوبة في الكود.', 'A photo of the behaviour as it is, mistakes and all, before you touch anything. The edges come from the numbers in the code.'),
    B('اسأل «ما الذي يتغير؟» لا «أي نمط؟». غالباً يكفي قاموس فيه دوال، أو جدول حالات.', 'Ask “what varies?”, and not “which pattern?”. Mostly a dictionary with functions, or a table of states, is enough.'),
    B('كلمات غيرك وأخطاؤهم تقف عند الباب. والكلمة التي لا تعرفها توقف البرنامج، ولا تُخمَّن.', 'The words and the errors of others stop at the door. A word that you do not know stops the program, and is not guessed.'),
    B('البيانات خلف باب بكلمات العمل. من يبدأ العمل ينهيه، والخبر بعد الحفظ، والتقرير له طريقه.', 'The data is behind a door, in the words of the work. Whoever begins the work ends it, the news comes after the keeping, and a report has a road of its own.'),
    B('الأسهم تشير إلى القواعد، ولكل جدول صاحب، ومكان واحد يعرف الجميع. واختبار يحرس هذا كله.', 'The arrows point to the rules, each table has one owner, and one place knows everybody. And a test guards all of this.'),
    B('الأسبوع كله في جملة: رتّب الكود حيث يتغير، لا حيث هو قبيح.', 'The whole week in a sentence: tidy up where the code changes, and not where it is ugly.')
  ],
  project: B(`**شركة التوصيل الثانية.** كل ليلة يرسل برنامج طرود المتجر: يقرأ الطلبات، ويطلب من Swift رقماً، ويطبع الملصق، ويخبر العميل، ويحفظ الرسوم. يعمل منذ ثلاث سنين. والآن وقّعت هدى عقداً مع شركة ثانية، Camel، للطرود الثقيلة ولأقصى الجنوب. وCamel تتكلم لغة أخرى.

في البيانات أدناه \`old.py\`، البرنامج كما هو: دالة واحدة، 70 سطراً، وأسماء من حرف واحد. **لم يعد أحد يعرف كل قواعده.** هي في الكود فقط.

ضع \`old.py\` و\`play.py\` في مجلد جديد. تكتب أنت خمسة ملفات: \`rules.py\` و\`store.py\` و\`couriers.py\` و\`night.py\` و\`app.py\`. يمثّل \`play.py\` قاعدة البيانات والشركتين والطابعة والهاتف والكهرباء. لا تحتاج إلى إنترنت.

\`\`\`
uv init --bare
uv add --dev pytest
python play.py old
python play.py
\`\`\`

**ابدأ بالأمر الثالث.** يريك ماذا يفعل القديم حين يقع شيء: جواب ضاع يصنع طردين، ومن 185 انقطاعاً للكهرباء يترك 154 ضرراً. في الليالي الهادئة لم ير أحد هذا قط.

**ما الذي تكتبه**

\`build(db, *, swift, camel=None, printer, mail, now)\` في \`app.py\` تعطي دالة بلا معاملات. كل استدعاء لهذه الدالة ليلة واحدة.

| | ما هو |
|---|---|
| \`db\` | اتصال \`sqlite3\` مع \`autocommit=True\`. جداوله في \`SHOP\` أعلى \`play.py\`. ويجوز أن تضيف جداول لك |
| \`swift(method, path, body)\` | \`GET /parcels/A-1\` تعطي \`CREATED\` مع \`awb\`، أو \`UNKNOWN\`. و\`POST /parcels\` تجدها في \`old.py\`. **تقبل Swift الطلب نفسه مرتين، وتصنع طردين** |
| \`camel("new", …)\` | الحقول أدناه. و\`None\` تعني: لا توجد Camel الليلة |
| \`printer(text)\`، \`mail(to, text)\` | كما في \`old.py\`. وكل من الأربعة قد يرمي \`OSError\` |
| \`now()\` | الوقت |

**تريد Camel** ‏\`order_no\`، و\`town\` (الرياض \`RUH\`، جدة \`JED\`، الدمام \`DMM\`، أبها \`AHB\`، تبوك \`TUU\`)، و\`grams\`، و\`riyals\` و\`halalas\` (أعداد صحيحة، وصفر إذا كان مدفوعاً)، و\`tel\` ‏(\`009665…\`). وتجيب \`{"ok": 1, "no": 7701}\` أو \`{"ok": 0, "code": …}\`:

| \`code\` | المعنى | ماذا تفعل |
|---|---|---|
| 1، 2 | المدينة، الهاتف | مشكلة: \`city\`، \`phone\` |
| 3 | ليس الآن | حاول مرة أخرى، كما مع Swift |
| 4 | عندنا هذا الطلب من قبل | رقمه في \`no\`، كأنه جديد |
| أي رقم آخر | لا أحد يعرف | مشكلة: \`camel 17\` |

**القواعد**

1. بلا Camel، كل ليلة مثل ليلة البرنامج القديم إلى آخر حرف: ما تستلمه Swift، والملصقات، والرسائل، والجدولان. وثلاث محاولات، وترتيب الطلبات.
2. مع Camel، يذهب إليها ما زاد على 15 كغ، وكل ما هو لأبها وتبوك، حتى 60 كغ. والمدينة التي ليست عندها مشكلة: \`city\`. على الملصق \`CAMEL\`، وفي الرسالة \`Camel\`. ويبقى كل ما عدا ذلك.
3. يصير الطلب \`sent\` حين يُطبع ملصقه. ورسومه في \`ledger\` في اللحظة نفسها، ومرة واحدة فقط.
4. إذا لم تخرج رسالة، فالطرد مُرسل مع ذلك، ويُخبَر العميل في الليلة التالية. وإذا لم يكن في الطابعة ورق، ينتظر الطلب، وتستمر الطلبات الأخرى.
5. **قد تنقطع الكهرباء بين أي خطوتين.** في الليلة التالية يكتمل كل طلب: طرد واحد، ورسوم مرة واحدة، وملصق واحد على الأقل ورسالة واحدة على الأقل. ملصق ثانٍ أو رسالة ثانية بالرقم نفسه مسموح بعد ذلك، وطرد ثانٍ لا يجوز أبداً.
6. طلب سُئلت عنه شركة لا تُسأل عنه شركة أخرى أبداً، حتى لو جاءت Camel اليوم فقط. ولا يعود الاختيار حراً إلا إذا قالت الشركة لا، ثم صحّح أحدهم الطلب.

**الحدود**، ويفحصها \`play.py\` في نص ملفاتك:

| الملف | يجوز أن يعرف | هنا فقط |
|---|---|---|
| \`rules.py\` | لا أحد | الرسوم والتواريخ وأرقام الهاتف وأي شركة |
| \`store.py\` | \`rules\` | SQL |
| \`couriers.py\` | \`rules\` | كلمات الشركتين |
| \`night.py\` | \`rules\` | ترتيب العمل. ولا يعرف أي شركة باسمها |
| \`app.py\` | الجميع | \`build\`، وهي لا تبدأ شيئاً |

**هناك فخ يضيع فيه أكثر الوقت:** أن تبني الجديد وتفكك القديم في اليوم نفسه. ثم يختلف شيء، ولا تعرف هل هي الشركة الجديدة أم خطأ. فابدأ بـ Swift وحدها، حتى تصير التجربة 3 خضراء. ثم تأتي Camel، وعندها تكون صغيرة.

**اعمل بهذا الترتيب:**

1. اقرأ \`old.py\` وفي يدك قلم، واكتب كل قاعدة تجدها. ضع علامة على ما يفاجئك. هناك أربع على الأقل.
2. اكتب \`rules.py\` مع اختباراته، بلا قاعدة بيانات وبلا شركة.
3. اكتب \`couriers.py\` مع Swift فقط، ثم \`store.py\` و\`night.py\` و\`app.py\`. شغّل \`python play.py --until 3\`، واقرأ أول فرق.
4. أضف Camel: صنف واحد، وقاعدة، وسطران في \`app.py\`. إذا اضطررت إلى لمس \`night.py\` من أجلها، فهناك حد في المكان الخطأ.
5. والآن الكهرباء. اكتب على ورقة ما يقوله الجدول في كل خطوة، وماذا تعرف حين تستيقظ هناك. ثم التجارب من 5 إلى 8.`,
`**The second courier.** Each night a program sends the parcels of the shop: it reads the orders, asks Swift for a number, prints the label, tells the customer and keeps the fee. It has run for three years. Now Huda has a contract with a second company, Camel, for heavy parcels and for the far south. And Camel speaks another language.

In the data below is \`old.py\`, the program as it is: one function, 70 lines, names with one letter. **Nobody knows all of its rules any more.** They are only in the code.

Put \`old.py\` and \`play.py\` into a new folder. You write five files: \`rules.py\`, \`store.py\`, \`couriers.py\`, \`night.py\` and \`app.py\`. \`play.py\` plays the database, both companies, the printer, the telephone and the power. You need no internet.

\`\`\`
uv init --bare
uv add --dev pytest
python play.py old
python play.py
\`\`\`

**Begin with the third command.** It shows what the old program does when something goes wrong: a lost answer makes two parcels, and of 185 power failures 154 leave damage behind. On quiet nights nobody has ever seen this.

**What you write**

\`build(db, *, swift, camel=None, printer, mail, now)\` in \`app.py\` gives back a function without arguments. Each call of this function is one night.

| | What it is |
|---|---|
| \`db\` | a connection of \`sqlite3\` with \`autocommit=True\`. Its tables are in \`SHOP\` at the top of \`play.py\`. You may add tables of your own |
| \`swift(method, path, body)\` | \`GET /parcels/A-1\` gives \`CREATED\` with \`awb\`, or \`UNKNOWN\`. \`POST /parcels\` you find in \`old.py\`. **Swift takes the same order twice, and makes two parcels** |
| \`camel("new", …)\` | the fields are below. \`None\`: there is no Camel tonight |
| \`printer(text)\`, \`mail(to, text)\` | as in \`old.py\`. Each of the four can raise an \`OSError\` |
| \`now()\` | the time |

**Camel** wants \`order_no\`, \`town\` (Riyadh \`RUH\`, Jeddah \`JED\`, Dammam \`DMM\`, Abha \`AHB\`, Tabuk \`TUU\`), \`grams\`, \`riyals\` and \`halalas\` (whole numbers, 0 if it is paid) and \`tel\` (\`009665…\`). It answers \`{"ok": 1, "no": 7701}\` or \`{"ok": 0, "code": …}\`:

| \`code\` | What it means | What you do |
|---|---|---|
| 1, 2 | the town, the telephone | a problem: \`city\`, \`phone\` |
| 3 | not now | try again, as with Swift |
| 4 | we have this order already | its number is in \`no\`, as if it were new |
| any other | nobody knows | a problem: \`camel 17\` |

**The rules**

1. Without Camel each night is like one of the old program, to the last letter: what Swift gets, labels, messages, both tables. Three tries, and the order of the orders.
2. With Camel, parcels of more than 15 kg and all for Abha and Tabuk go there, up to 60 kg. A town that Camel does not have is a problem, \`city\`. On the label it says \`CAMEL\`, and in the message \`Camel\`. All the rest stays.
3. An order is \`sent\` when its label is printed. Its fee is in the \`ledger\` in the same moment, and only once.
4. If a message does not go out, the parcel is sent nevertheless, and the customer is told in the next night. If the printer has no paper, the order waits, and the others go on.
5. **The light may go out between any two steps.** In the next night each order is finished: one parcel, one fee, and at least one label and one message. A second label or message for the same number is allowed after that, and a second parcel never is.
6. An order that was asked for at one company is never asked for at another, even if Camel is new since today. Only if the company said no, and somebody has corrected the order, is the choice free again.

**The borders**, which \`play.py\` checks in the text of your files:

| The file | May know | Only here are |
|---|---|---|
| \`rules.py\` | nobody | fees, dates, telephone numbers, which company |
| \`store.py\` | \`rules\` | SQL |
| \`couriers.py\` | \`rules\` | the words of the companies |
| \`night.py\` | \`rules\` | the order of the work. It knows no company by name |
| \`app.py\` | all | \`build\`, which starts nothing |

**There is a trap that costs the most time:** to build the new one and to take the old one apart on the same day. Then something is different, and you do not know whether it is the new courier or a mistake. So first only Swift, until trial 3 is green. Camel comes after that, and then it is small.

**Work in this order:**

1. Read \`old.py\` with a pencil, and write down each rule that you find. Mark those that surprise you. There are at least four of them.
2. Write \`rules.py\` with its tests, without a database and without a company.
3. Write \`couriers.py\` with Swift only, \`store.py\`, \`night.py\` and \`app.py\`. Run \`python play.py --until 3\`, and read the first difference.
4. Add Camel: one class, one rule, and two lines in \`app.py\`. If you have to touch \`night.py\` for it, a border is at the wrong place.
5. Now the power. Write on paper what the table says at each step, and what you know when you wake up there. Then trials 5 to 8.`),
  data: `# ----- old.py -----
"""old.py: the parcels of the night, as Omar left them. It has run for three years, and nobody has ever complained."""
from datetime import timedelta


def night(db, swift, printer, mail, now):
    n = now()
    c = w = f = 0
    bad = []
    d = n.date()
    if n.hour >= 16:
        d = d + timedelta(1)
    if d.weekday() == 4:
        d = d + timedelta(1)
    for r in db.execute("SELECT number, customer, phone, city, grams, halalas, paid FROM orders WHERE state = 'ready' ORDER BY number").fetchall():
        p = r[2].replace(" ", "").replace("-", "")
        for x in ("+", "00", "966", "0"):
            if p.startswith(x):
                p = p[len(x):]
        if len(p) != 9 or p[0] != "5" or not (p.isascii() and p.isdigit()):
            db.execute("UPDATE orders SET state = 'problem', why = 'phone' WHERE number = ?", (r[0],))
            bad.append(r[0] + " phone")
            continue
        if r[4] <= 0 or r[4] > 30000:
            db.execute("UPDATE orders SET state = 'problem', why = 'weight' WHERE number = ?", (r[0],))
            bad.append(r[0] + " weight")
            continue
        city = r[3].strip().title()
        fee = 3000
        if city == "Riyadh":
            fee = 2000
        elif city == "Jeddah":
            fee = 2500
        if r[5] >= 50000:
            fee = 0
        kg = r[4] // 1000 + 1
        if kg > 5:
            fee += (kg - 5) * 300
        cod = 0
        if not r[6]:
            fee += max(500, round(r[5] / 100))
            cod = r[5] + fee
        a = None
        for i in range(3):
            try:
                a = swift("POST", "/parcels", {"ref": r[0], "to": city, "kg": r[4] / 1000, "cod": f"{cod / 100:.2f}", "mobile": "+966" + p})
            except OSError:
                a = None
                continue
            if a["status"] != "BUSY":
                break
            a = None
        if a is None:
            w += 1
            continue
        if a["status"] != "CREATED":
            db.execute("UPDATE orders SET state = 'problem', why = ? WHERE number = ?", (a["reason"].lower(), r[0]))
            bad.append(r[0] + " " + a["reason"].lower())
            continue
        t = "SWIFT  " + a["awb"] + "\\n" + r[0] + "  " + r[1][:20] + "\\n" + city + "  +966" + p + "\\nPickup " + str(d)
        if not r[6]:
            t += "  COD " + f"{cod / 100:.2f}" + " SAR"
        printer(t)
        m = "Order " + r[0] + " is on its way with Swift: " + a["awb"] + "."
        if not r[6]:
            m += " Please have " + f"{cod / 100:.2f}" + " SAR ready."
        mail("+966" + p, m)
        db.execute("UPDATE orders SET state = 'sent', tracking = ?, fee = ? WHERE number = ?", (a["awb"], fee, r[0]))
        db.execute("INSERT INTO ledger VALUES (?, ?, ?)", (str(n.date()), r[0], fee))
        c += 1
        f += fee
    mail("huda", f"Night of {n.date()}: {c} sent, {w} waiting, {len(bad)} problems{': ' + ', '.join(bad) if bad else ''}. Fees: {f / 100:.2f} SAR")

# ----- play.py -----
"""play.py: nine trials for your program. It plays the database, both companies, the printer, the telephone and the power. No internet, and nothing to pay.
python play.py            only some trials: python play.py --until 3            what the old one does when something goes wrong: python play.py old"""
import argparse
import ast
import copy
import importlib
import logging
import random
import re
import sqlite3
import sys
from datetime import datetime, timedelta
from pathlib import Path

import old

HERE = Path(__file__).resolve().parent
SHOP = """CREATE TABLE orders (number TEXT PRIMARY KEY, customer TEXT, phone TEXT, city TEXT, grams INTEGER, halalas INTEGER, paid INTEGER,
                     state TEXT NOT NULL DEFAULT 'ready', tracking TEXT, fee INTEGER, why TEXT) STRICT;
CREATE TABLE ledger (day TEXT, number TEXT, halalas INTEGER) STRICT;"""
MAY = {"rules": set(), "store": {"rules"}, "couriers": {"rules"}, "night": {"rules"}, "app": {"rules", "store", "couriers", "night"}}
TOWNS = {"RUH": "Riyadh", "JED": "Jeddah", "DMM": "Dammam", "AHB": "Abha", "TUU": "Tabuk"}


class Wrong(Exception):
    """Your program has done something that it should not do."""


class PowerOff(BaseException):
    """The light is out. Nobody can catch this and go on."""


def check(right, message):
    if not right:
        raise Wrong(message)


class Power:
    """Counts each step that leaves the program, and can go out before any of them."""

    def __init__(self):
        self.steps, self.out_at = 0, None

    def step(self):
        self.steps += 1
        if self.out_at is not None and self.steps >= self.out_at:
            raise PowerOff(f"at step {self.steps}")


class Swift:
    """Takes the same order twice, and makes two parcels of it. busy: how often an order has to be asked for. lost: it is done, and the answer never arrives."""
    FIELDS, CITIES = {"ref", "to", "kg", "cod", "mobile"}, {"Riyadh", "Jeddah", "Dammam", "Al-Khobar", "Abha", "Tabuk"}

    def __init__(self, power):
        self.power, self.parcels, self.busy, self.lost, self.down, self.refuse = power, [], {}, set(), False, {}

    def __call__(self, method, path, body=None):
        self.power.step()
        if self.down:
            raise OSError("no connection")
        if method == "GET" and re.fullmatch(r"/parcels/[\\w-]+", path) and body is None:
            answer = next(({"status": "CREATED", "awb": p["awb"]} for p in self.parcels if p["ref"] == path[9:]), {"status": "UNKNOWN"})
        else:
            check((method, path) == ("POST", "/parcels"), f"Swift does not know {method} {path}")
            check(isinstance(body, dict) and set(body) == self.FIELDS, f"Swift wants the fields {sorted(self.FIELDS)}, and got {body}")
            check(re.fullmatch(r"\\+9665\\d{8}", body["mobile"]) and isinstance(body["kg"], float) and 0 < body["kg"] <= 30 and re.fullmatch(r"\\d+\\.\\d\\d", body["cod"]), f"Swift does not understand {body}")
            if self.busy.get(body["ref"], 0) > 0:
                self.busy[body["ref"]] -= 1
                if self.busy[body["ref"]] % 2:
                    raise OSError("the time is up")
                return {"status": "BUSY"}
            if body["to"] not in self.CITIES or body["ref"] in self.refuse:
                return {"status": "REFUSED", "reason": self.refuse.get(body["ref"], "CITY")}
            self.parcels.append(body | {"awb": f"SW-{1001 + len(self.parcels)}"})
            answer = {"status": "CREATED", "awb": self.parcels[-1]["awb"]}
            if body["ref"] in self.lost:
                self.lost.discard(body["ref"])
                raise OSError("the time is up")
        self.power.step()                                                      # it is done over there, and we may never hear of it
        return answer


class Camel:
    """Knows its orders: the second time it says 4, and gives the number."""

    def __init__(self, power):
        self.power, self.parcels, self.busy, self.lost, self.down, self.refuse = power, [], {}, set(), False, {}

    def __call__(self, command, **words):
        self.power.step()
        if self.down:
            raise OSError("no connection")
        check(command == "new" and set(words) == {"order_no", "town", "grams", "riyals", "halalas", "tel"}, f"Camel does not understand {command} {words}")
        check(all(type(words[name]) is int for name in ("grams", "riyals", "halalas")) and 0 <= words["halalas"] < 100 and 0 < words["grams"] <= 60_000, f"Camel does not understand {words}")
        number = words["order_no"]
        if known := next((p for p in self.parcels if p["order_no"] == number), None):
            return {"ok": 0, "code": 4, "no": known["no"]}
        if self.busy.get(number, 0) > 0:
            self.busy[number] -= 1
            return {"ok": 0, "code": 3}
        if words["town"] not in TOWNS or not re.fullmatch(r"009665\\d{8}", words["tel"]) or number in self.refuse:
            return {"ok": 0, "code": self.refuse.get(number) or (2 if words["town"] in TOWNS else 1)}
        self.parcels.append(words | {"no": 7701 + len(self.parcels)})
        if number in self.lost:
            self.lost.discard(number)
            raise OSError("the time is up")
        self.power.step()
        return {"ok": 1, "no": self.parcels[-1]["no"]}


class WatchedCursor(sqlite3.Cursor):
    def execute(self, *words):
        self.connection.power.step()
        return super().execute(*words)

    def executemany(self, *words):
        self.connection.power.step()
        return super().executemany(*words)

    def executescript(self, *words):
        self.connection.power.step()
        return super().executescript(*words)


class Watched(sqlite3.Connection):
    """Each statement is a step, whether it goes through a cursor or not."""
    def cursor(self, factory=WatchedCursor): return super().cursor(factory)
    def execute(self, *words): return self.cursor().execute(*words)
    def executemany(self, *words): return self.cursor().executemany(*words)
    def executescript(self, *words): return self.cursor().executescript(*words)


class World:
    """One shop for one or several nights."""

    def __init__(self, orders, now=datetime(2027, 1, 4, 22, 30)):
        self.power, self.now = Power(), now
        self.db = sqlite3.connect(":memory:", autocommit=True, factory=Watched)
        self.db.power = self.power
        self.db.executescript(SHOP)
        self.db.executemany("INSERT INTO orders (number, customer, phone, city, grams, halalas, paid) VALUES (?, ?, ?, ?, ?, ?, ?)", orders)
        self.swift, self.camel = Swift(self.power), Camel(self.power)
        self.labels, self.messages, self.paper, self.deaf = [], [], True, set()

    def printer(self, text):
        self.power.step()
        if not self.paper:
            raise OSError("no paper")
        self.labels.append(text)
        self.power.step()

    def mail(self, to, text):
        self.power.step()
        if to in self.deaf or "everybody" in self.deaf:
            raise OSError("no line")
        self.messages.append((to, text))
        self.power.step()

    def run(self, build, camel=False, out_at=None):
        """One night. True if it came to its end, and False if the light went out."""
        self.power.steps, self.power.out_at = 0, out_at
        try:
            build(self.db, swift=self.swift, camel=self.camel if camel else None, printer=self.printer, mail=self.mail, now=lambda: self.now)()
            done = True
        except PowerOff:
            done = False
        self.power.out_at = None
        if self.db.in_transaction:
            check(not done, "the night is over, and a transaction is still open")
            self.db.execute("ROLLBACK")                                        # this is what a database does when it is opened again
        return done

    def rows(self):
        return self.db.execute("SELECT number, state, tracking, fee, why FROM orders ORDER BY number").fetchall()

    def ledger(self):
        return sorted(self.db.execute("SELECT day, number, halalas FROM ledger").fetchall())

    def parcels(self):
        """{order: all parcels that were made for it}"""
        found = {}
        for number, parcel in [*((p["ref"], ("SWIFT", p["awb"])) for p in self.swift.parcels), *((p["order_no"], ("CAMEL", str(p["no"]))) for p in self.camel.parcels)]:
            found.setdefault(number, []).append(parcel)
        return found


def some_orders(chance, most=8, cities=("Riyadh", "riyadh ", "JEDDAH", "Jeddah", "Dammam", "al-khobar", "Abha", "Tabuk", "Atlantis")):
    numbers = chance.sample(range(1, 40), chance.randrange(1, most + 1))
    phones = ("05{}", "+966 5{}", "009665{}", "9665{}", "5{}", "05-{}", "05{}", "05{}", "06{}", "05{}7", "٠٥{}", "05٠{:.7}")
    return [(f"A-{n}", chance.choice(["Reem", "Fahad", "Maha Abdulrahman Al-Qahtani", "Huda & Sons"]), chance.choice(phones).format(f"{chance.randrange(10 ** 8):08}"), chance.choice(cities),
             chance.choice([0, -5, 1, 999, 1000, 4999, 5000, 5001, 6000, 14_999, 15_000, 15_001, 29_999, 30_000, 30_001, 60_000, 60_001, chance.randrange(1, 12_000), chance.randrange(1, 12_000), chance.randrange(1, 12_000)]),
             chance.choice([0, 4950, 49_999, 50_000, 50_050, 60_150, chance.randrange(1000, 90_000), chance.randrange(1000, 90_000)]), chance.randrange(2)) for n in numbers]


GOOD = [("A-1", "Reem", "0501234567", "Riyadh", 1500, 12_000, 1), ("A-2", "Fahad", "0559876543", "Jeddah", 7200, 30_000, 0), ("A-3", "Maha", "0531112223", "Dammam", 900, 80_000, 0)]
FAR = ("A-4", "Noor", "0540001112", "Abha", 2000, 9000, 0)


def complete(world, when, numbers, most=2):
    """Each of these orders is out: one parcel, its label, the message, the right line in the table, and its fee once."""
    rows, parcels, ledger = {row[0]: row for row in world.rows()}, world.parcels(), [number for _, number, _ in world.ledger()]
    for number in numbers:
        mine = parcels.get(number, [])
        check(len(mine) == 1, f"{when}: {number} has {len(mine)} parcels with the companies: {mine}")
        company, tracking = mine[0]
        check(rows[number][1:3] == ("sent", tracking), f"{when}: the parcel of {number} is {tracking}, and the table says {rows[number][1:3]}")
        labels = [text for text in world.labels if f"\\n{number}  " in text]
        check(1 <= len(labels) <= most and all(text.startswith(f"{company}  {tracking}\\n") for text in labels), f"{when}: the labels of {number} are {labels}, and the parcel is {tracking}")
        told = [text for _, text in world.messages if f"Order {number} " in text]
        check(1 <= len(told) <= most and all(f"{company.title()}: {tracking}." in text for text in told), f"{when}: the customer of {number} was told: {told}")
        check(ledger.count(number) == 1, f"{when}: {number} is in the ledger {ledger.count(number)} times")


def borders(build):
    """Who knows whom, and whose words stand where"""
    for name, may in MAY.items():
        file = HERE / f"{name}.py"
        check(file.exists(), f"there is no {name}.py")
        tree = ast.parse(file.read_text("utf-8"))
        names = {part for node in ast.walk(tree) for part in ([a.name for a in node.names] if isinstance(node, ast.Import) else [node.module] if isinstance(node, ast.ImportFrom) else [])}
        check(not (extra := names & set(MAY) - may), f"{name}.py may not know {', '.join(sorted(extra))}")
        check("old" not in names, f"{name}.py needs old.py. It has to work without it")
        words = {node.value for node in ast.walk(tree) if isinstance(node, ast.Constant) and isinstance(node.value, str)} | {node.arg for node in ast.walk(tree) if isinstance(node, ast.keyword)}
        words |= {node.id for node in ast.walk(tree) if isinstance(node, ast.Name)} | {node.attr for node in ast.walk(tree) if isinstance(node, ast.Attribute)}
        if name != "store":
            sql = [word for word in words if re.search(r"\\b(SELECT .+ FROM|INSERT INTO|UPDATE \\w+ SET|DELETE FROM|CREATE TABLE|BEGIN|COMMIT)\\b", word, re.S)]
            check(not sql, f"there is SQL in {name}.py: {sql[:1]}. Only store.py knows the tables")
        if name != "couriers":
            theirs = words & {"awb", "BUSY", "CREATED", "UNKNOWN", "REFUSED", "ref", "cod", "order_no", "town", "RUH", "tel", "riyals", "POST", "GET"}
            check(not theirs, f"{name}.py uses the words of a company: {', '.join(sorted(theirs))}. They belong to couriers.py")
        if name in ("night", "store"):
            check(not (who := [word for word in words if re.search("swift|camel", word, re.I)]), f"{name}.py knows a company by its name: {who}. A third one would have to change it")
        if name == "rules":
            check(not names & {"sqlite3", "os", "json", "pathlib", "httpx", "logging"}, "rules.py touches the world outside")


def nothing_yet(build):
    """build puts together, and starts nothing"""
    world = World(GOOD)
    world.power.steps = 0
    run = build(world.db, swift=world.swift, camel=world.camel, printer=world.printer, mail=world.mail, now=lambda: check(False, "build has looked at the clock"))
    check(callable(run), "build has to give back a function for one night")
    check(world.power.steps == 0, f"build has already done {world.power.steps} things outside. It only puts the parts together")


def same_as_old(build):
    """300 nights, side by side with the old one"""
    for number in range(300):
        chance = random.Random(number)
        orders, now = some_orders(chance), datetime(2027, 1, 1) + timedelta(hours=chance.randrange(24 * 14))
        busy, refuse = {order[0]: chance.choice([0, 0, 0, 0, 1, 2, 3, 4]) for order in orders}, {order[0]: "BLOCKED" for order in orders if chance.random() < 0.05}
        seen = []
        for who in (build_old, build):
            world = World(orders, now)
            world.swift.busy, world.swift.refuse = dict(busy), dict(refuse)
            check(world.run(who), "the power went out, and nobody had planned that")
            seen.append({"parcels": world.swift.parcels, "labels": world.labels, "messages": world.messages, "orders": world.rows(), "ledger": world.ledger()})
        for what, right in seen[0].items():
            for want, got in zip([*right, None], [*seen[1][what], None]):
                check(want == got, f"night {number}, {what}:\\n      the old one {want!r}\\n      yours       {got!r}")


def second_courier(build):
    """300 nights with both companies. What does not change is still like the old one"""
    used = 0
    for number in range(300):
        chance = random.Random(1000 + number)
        orders = some_orders(chance)
        world, judge = World(orders), World([(n, c, p, "Dammam" if town.strip().title() in ("Abha", "Tabuk") else town, 29_999 if grams > 30_000 and grams <= 60_000 else grams, h, paid) for n, c, p, town, grams, h, paid in orders])
        world.camel.busy = {order[0]: chance.choice([0, 0, 1, 2, 3]) for order in orders}
        odd = {order[0] for order in orders if chance.random() < 0.05}
        world.camel.refuse = dict.fromkeys(odd, 17)
        busy = dict(world.camel.busy)
        world.run(build, camel=True)
        judge.run(build_old)
        rows, like, parcels = {row[0]: row for row in world.rows()}, {row[0]: row for row in judge.rows()}, world.parcels()
        for n, customer, _, town, grams, halalas, paid in orders:
            city, where = town.strip().title(), f"night {number}, order {n} ({town!r}, {grams} g)"
            to_camel = grams > 15_000 or city in ("Abha", "Tabuk")
            if like[n][4] in ("phone", "weight") or not to_camel:
                check(rows[n][1] == like[n][1] and rows[n][3:] == like[n][3:], f"{where} is {rows[n]}, and {like[n]} would be right")
                check(not any(p["order_no"] == n for p in world.camel.parcels), f"{where} is with Camel. That is only for more than 15 kg, and for Abha and Tabuk")
                continue
            check(not any(p["ref"] == n for p in world.swift.parcels), f"{where} is with Swift, and should be with Camel")
            if city not in TOWNS.values() or n in odd and busy[n] < 3:
                why = "city" if city not in TOWNS.values() else "camel 17"
                check(rows[n][1] == "problem" and rows[n][4] == why, f"{where}: this is a problem with the word {why!r}, and the table says {rows[n]}")
            elif busy[n] == 3:
                check(rows[n][1] == "ready" and n not in parcels, f"{where}: Camel was busy three times, so it waits. The table says {rows[n]}")
            else:
                used += 1
                complete(world, where, [n], most=1)
                parcel = next(p for p in world.camel.parcels if p["order_no"] == n)
                started = grams // 1000 + 1
                fee = (0 if halalas >= 50_000 else {"Riyadh": 2000, "Jeddah": 2500}.get(city, 3000)) + max(started - 5, 0) * 300 + (0 if paid else max(500, round(halalas / 100)))
                cash = 0 if paid else halalas + fee
                check((TOWNS[parcel["town"]], parcel["grams"], parcel["riyals"] * 100 + parcel["halalas"], rows[n][3]) == (city, grams, cash, fee), f"{where}: Camel got {parcel}, the fee is {rows[n][3]}. Right is {cash} halalas to collect, and a fee of {fee}")
                label = next(text for text in world.labels if f"\\n{n}  " in text).split("\\n")
                check(label[1:3] == [f"{n}  {customer[:20]}", f"{city}  +966{parcel['tel'][5:]}"] and label[3].startswith("Pickup ") and (f"COD {cash / 100:.2f} SAR" in label[3]) == (not paid), f"{where}: the label is {label}")
    print(f"   {used} parcels went with Camel")


def deaf_ears(build):
    """The printer has no paper, the telephone has no line, and the disk is full"""
    world = World(GOOD)
    world.deaf = {"+966501234567", "huda"}
    world.run(build)
    rows = {row[0]: row[1] for row in world.rows()}
    check(rows == {"A-1": "sent", "A-2": "sent", "A-3": "sent"}, f"one message did not go out, and now the orders are {rows}")
    world.deaf = set()
    world.run(build)
    complete(world, "the telephone works again in the second night", ["A-1", "A-2", "A-3"], most=1)
    world = World(GOOD)
    world.paper = False
    world.run(build)
    check(not [text for to, text in world.messages if to != "huda"], "there is no label on the parcel, and the customer was told that it is on its way")
    check(all(row[1] == "ready" for row in world.rows()), f"there is no label on any parcel, and the table says {world.rows()}")
    world.paper = True
    world.run(build)
    complete(world, "there is paper again in the second night", ["A-1", "A-2", "A-3"], most=1)
    for what in ("INSERT ON ledger", "UPDATE OF state ON orders"):
        world = World(GOOD)
        world.db.execute(f"CREATE TRIGGER full BEFORE {what} BEGIN SELECT raise(ABORT, 'the disk is full'); END")
        try:
            world.run(build)
        except sqlite3.Error:
            pass                                                               # the night may stop here. But it may not leave half of a work behind
        check(not world.db.in_transaction, "the disk was full, and a transaction is still open")
        world.db.execute("DROP TRIGGER full")
        world.run(build)
        complete(world, "the disk was full, and has room again", ["A-1", "A-2", "A-3"])


def lost_answers(build):
    """The parcel is booked, and the answer is lost"""
    for camel in (False, True):
        for nights in ([{"A-1", "A-3", "A-4"}], [{"A-1"}, {"A-2"}]):
            world = World([*GOOD, FAR])
            world.swift.lost, world.camel.lost = set().union(*nights), set().union(*nights)
            for _ in nights:
                world.run(build, camel=camel)
            complete(world, f"answers were lost{' (with both companies)' if camel else ''}", ["A-1", "A-2", "A-3", "A-4"], most=1)


def power_cuts(build, both=True):
    """The light goes out at each single step, and then the program is started again"""
    world = World([*GOOD, FAR])
    world.run(build, camel=both)
    steps, hurt = world.power.steps, {}
    chance = random.Random(7)
    plans = [[at] for at in range(1, steps + 1)] + [[chance.randrange(1, steps + 1) for _ in range(chance.randrange(2, 5))] for _ in range(150)]
    for plan in plans:
        world = World([*GOOD, FAR])
        for at in plan:
            world.run(build, camel=both, out_at=at)
        check(world.run(build, camel=both), "the program does not come to its end")
        try:
            complete(world, f"the light went out at step {', '.join(map(str, plan))} of {steps}", ["A-1", "A-2", "A-3", "A-4"], most=len(plan) + 1)
        except Wrong as error:
            hurt[str(plan)] = str(error)
    print(f"   {len(plans)} times, at {steps} different steps: {len(hurt)} went wrong")
    check(not hurt, next(iter(hurt.values()), ""))


def another_company(build):
    """Yesterday Swift was asked, and since today there is Camel"""
    world = World([*GOOD, FAR])
    world.run(build)
    steps = world.power.steps
    for at in range(1, steps + 1):
        world = World([*GOOD, FAR])
        world.run(build, out_at=at)
        world.run(build, camel=True)
        complete(world, f"the light went out at step {at}, and since today there is Camel", ["A-1", "A-2", "A-3", "A-4"])
    world = World([FAR, ("A-5", "Omar", "0567778889", "Riyadh", 40_000, 5000, 1)])
    world.camel.down = True
    world.run(build, camel=True)
    world.run(build)                                                           # one night without Camel
    world.camel.down = False
    world.run(build, camel=True)
    complete(world, "Camel was not there for two nights", ["A-4", "A-5"], most=1)


def a_quiet_night(build):
    """Nothing is new, so nothing happens. And somebody has corrected an order"""
    bad = ("A-6", "Sara", "0561112223", "Atlantis", 2000, 9000, 1)
    world = World([*GOOD, bad])
    world.db.execute("INSERT INTO orders VALUES ('A-0', 'Old', '0500000000', 'Riyadh', 100, 100, 1, 'sent', 'SW-1', 2000, NULL)")
    world.run(build, camel=True)
    before = copy.deepcopy((world.parcels(), world.labels, [m for m in world.messages if m[0] != "huda"], world.rows(), world.ledger()))
    world.run(build, camel=True)
    after = world.parcels(), world.labels, [m for m in world.messages if m[0] != "huda"], world.rows(), world.ledger()
    check(before == after, "the second night had nothing to do, and something has changed: " + str([a for b, a in zip(before, after) if b != a][:1])[:300])
    check(world.messages[-1] == ("huda", "Night of 2027-01-04: 0 sent, 0 waiting, 0 problems. Fees: 0.00 SAR"), f"Huda got: {world.messages[-1]}")
    world.db.execute("UPDATE orders SET city = 'Abha', state = 'ready', why = NULL WHERE number = 'A-6'")
    world.run(build, camel=True)
    complete(world, "Atlantis was corrected to Abha", ["A-6"], most=1)
    check(world.parcels()["A-6"][0][0] == "CAMEL", "Swift refused A-6. Now it is for Abha, and so it goes with Camel")


def build_old(db, *, swift, camel=None, printer, mail, now):
    return lambda: old.night(db, swift, printer, mail, now)


TRIALS = {"borders": borders, "nothing yet": nothing_yet, "300 nights like the old one": same_as_old, "the second courier": second_courier, "no paper, no line, no room": deaf_ears,
          "lost answers": lost_answers, "the light goes out": power_cuts, "another company since today": another_company, "a quiet night": a_quiet_night}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("program", nargs="?", default="app", choices=["app", "old"])
    parser.add_argument("--until", type=int, default=len(TRIALS))
    options = parser.parse_args()
    logging.disable(logging.CRITICAL)
    chosen, good = list(TRIALS.items())[:options.until], 0
    if options.program == "old":                                               # it has no borders, and knows one company
        chosen = [(name, trial) for name, trial in chosen if trial in (same_as_old, deaf_ears, lost_answers, power_cuts)]
    build = build_old if options.program == "old" else None
    for number, (name, trial) in enumerate(chosen, 1):
        print(f"{number}. {name}", flush=True)
        try:
            build = build or importlib.import_module("app").build
            trial(build)
            good += 1
        except Wrong as error:
            print(f"   WRONG: {error}")
        except (Exception, PowerOff) as error:
            print(f"   WRONG: your program stopped with {type(error).__name__}: {error}")
    print(f"{good} of {len(chosen)} trials")
    return 0 if good == len(chosen) else 1


if __name__ == "__main__":
    sys.exit(main())

# pytest.ini: two lines, [pytest] and pythonpath = .
# commands
python play.py
python play.py old
# expected answers (the number of steps depends on your program)
1. borders
2. nothing yet
3. 300 nights like the old one
4. the second courier
   258 parcels went with Camel
5. no paper, no line, no room
6. lost answers
7. the light goes out
   221 times, at 71 different steps: 0 went wrong
8. another company since today
9. a quiet night
9 of 9 trials

1. 300 nights like the old one
2. no paper, no line, no room
   WRONG: your program stopped with OSError: no line
3. lost answers
   WRONG: answers were lost: A-1 has 2 parcels with the companies: [('SWIFT', 'SW-1001'), ('SWIFT', 'SW-1002')]
4. the light goes out
   185 times, at 35 different steps: 154 went wrong
   WRONG: the light went out at step 3 of 35: A-1 has 2 parcels with the companies: [('SWIFT', 'SW-1001'), ('SWIFT', 'SW-1002')]
1 of 4 trials`,
  doneIf: [
    B('`play.py` يقول `9 of 9 trials`.', '`play.py` says `9 of 9 trials`.'),
    B('عندك قائمة بقواعد `old.py` كما وجدتها، وعلامة على أربع منها على الأقل تسأل عنها هدى، ولم تغيّر أياً منها.', 'You have a list of the rules of `old.py` as you found them, with a mark at four of them at least that you ask Huda about, and you have changed none of them.'),
    B('اختبارات `rules.py` تعمل بلا قاعدة بيانات وبلا شركة، وفيها كل حد: 15 و30 و60 كغ، و500 ريال، والساعة 16، والجمعة.', 'The tests of `rules.py` run without a database and without a company, and have each edge in them: 15, 30 and 60 kg, 500 SAR, 16 o’clock and Friday.'),
    B('تستطيع أن تقول لكل خطوة: ماذا يعرف الجدول إذا انقطعت الكهرباء هنا؟', 'For each step you can say: what does the table know if the power fails here?'),
    B('بدّلت مكان حفظ اسم الشركة وسؤالها لحظة، ورأيت أي تجربة تصير حمراء. ثم أعدته.', 'You have swapped keeping the name of the company and asking it for a moment, and have seen which trial goes red. Then you have put it back.')
  ],
  solution: B(`في حلنا خمسة ملفات، نحو 280 سطراً، أكثر من القديم وفيه 70. فماذا كسبنا؟ Camel صنف واحد من نحو 25 سطراً، وقاعدة في \`rules.py\`، وسطران في \`app.py\`. ولا يعرف \`night.py\` أنها موجودة. وكل قاعدة تُختبر في جزء من ألف من الثانية.

**ما يفاجئ في \`old.py\`، ويبقى:**

- ستة كيلوغرامات بالضبط تُدفع كسبعة، لأن الكود يقول \`// 1000 + 1\`.
- من 500 ريال التوصيل مجاني، لكن الكيلوغرامات الزائدة ليست مجانية، ولا رسوم الدفع نقداً.
- \`A-10\` يأتي قبل \`A-2\`، لأن الأرقام تُرتّب كنص.
- \`round(602.5)\` تعطي 602، و\`round(601.5)\` تعطي 602 أيضاً: تقرّب Python النصف إلى العدد الزوجي.

لم نغيّر شيئاً منها. كل واحدة سؤال لهدى، وتغيير وحده، في يوم آخر.

**الخطوات الأربع للطلب.** في جدولنا \`parcel\` مكتوب ما نعرفه:

| ما هو محفوظ | ماذا نعرف بعد انقطاع الكهرباء | ماذا نفعل |
|---|---|---|
| لا شيء | لم يُسأل أحد | نختار شركة، ونحفظ اسمها **قبل** أن يخرج السؤال |
| الشركة | ربما عندها الطرد، وربما لا | نسأل الشركة نفسها مرة أخرى. نسأل Swift أولاً بـ \`GET\`، وتقول Camel ‏4 |
| الشركة والرقم | الطرد موجود، وربما الملصق | نطبعه (مرة أخرى) |
| \`sent\` والرسوم | ربما لا يعرف العميل | نخبره (مرة أخرى) |

يُحفظ كل سطر قبل أن تبدأ الخطوة التالية. هذه هي الفكرة كلها، ولها صيغة عامة: **اكتب ما ستفعله في الخارج، ثم افعله، ثم اكتب ما نتج عنه.** في البرنامج \`BEGIN\` واحدة فقط، حيث يجب أن يتغير جدولان معاً: \`sent\` والـ \`ledger\`. وفي كل مكان آخر تكفي جملة واحدة، والجملة الواحدة تُحفظ دائماً كاملة.

**أين الأسبوع في هذا؟** الحَكَم هو \`old.py\` (اليوم 1). واختيار الشركة strategy في \`rules.py\`، والشركات في قاموس (اليوم 2). ولكل شركة مترجم، أخطاؤه كلماتنا: \`Later\` و\`Problem\` (اليوم 3). وفي \`Store\` دوال لخطوات العمل، لا \`filter\` (اليوم 4). و\`build\` هي المكان الوحيد الذي يعرف الجميع (اليوم 5).

**لماذا يحاول \`night.py\` ثلاث مرات، لا المترجم؟** لأن هذا قرار المتجر، وهو واحد لكل الشركات.

جربنا 61 برنامجاً خاطئاً، لنعرف هل تجد التجارب والاختبارات (69) الخطأ. كلتاهما تجد كل واحد منها. هذه بعضها، مع ما قيل:

- **ستة كيلوغرامات تُحسب ستة.** الإصلاح البديهي، وهو يغيّر الفواتير. «الليلة 3، الرسائل: القديم …، وبرنامجك …»
- **اسم الشركة يُكتب بعد الحجز.** «انقطعت الكهرباء عند الخطوة 59، ومنذ اليوم توجد Camel: للطلب A-4 طردان عند الشركتين.» وكانت كل التجارب الأخرى خضراء.
- **تُسأل الشركة التي تناسب اليوم.** الخطأ نفسه في مكان آخر: تُسأل القاعدة من جديد، ومنذ اليوم عندها جواب جديد.
- **تأخذ Swift الطلب مرة ثانية بلا نظر.** «ضاعت أجوبة: للطلب A-1 طردان.» والقديم يفعل هذا أيضاً.
- **تقول Camel ‏4، فتصير مشكلة.** الطرد موجود، والجدول يقول \`problem\`. ويتصل أحدهم بالعميل بلا سبب.
- **الطرد والـ ledger يُحفظان كل وحده.** «الطلب A-1 في الـ ledger ‏0 مرات.» وما كان أحد ليلاحظ قبل مارس.
- **الـ ledger أولاً.** «الطلب A-1 في الـ ledger مرتين.» العكس ليس أفضل: معاً هو الترتيب الصحيح الوحيد.
- **«أُخبر»، مع أن أحداً لم يسمع.** استمرت الليلة كما يجب. ولم يُخبَر العميل أبداً.
- **أي أرقام.** ‏\`isdigit()\` صحيحة للأرقام العربية أيضاً، وSwift لا تقبلها.
- **يُصنع الجدول أثناء البناء.** «فعلت \`build\` شيئاً واحداً في الخارج.» كان \`CREATE TABLE\` فقط. والتالي سيكون تسجيل دخول.

**إذا كان حلك مختلفاً** والتجارب التسع خضراء، فهو جيد مثله. ويستحق نظرة ثانية إذا كان في \`night.py\` شرط \`if\` فيه اسم شركة، أو كنت تمسك transaction وأنت تنتظر جواباً من الخارج.`,
`Our solution has five files with about 280 lines, more than the old one with 70. What did we get for it? Camel is one class of about 25 lines, one rule in \`rules.py\` and two lines in \`app.py\`. \`night.py\` does not know that it exists. And each rule can be tested in a thousandth of a second.

**What surprises in \`old.py\`, and stays:**

- exactly 6 kg are paid as 7, as it says \`// 1000 + 1\`.
- from 500 SAR on the delivery is free, but not the additional kilograms, and not the fee for cash.
- \`A-10\` comes before \`A-2\`, as numbers are sorted as text.
- \`round(602.5)\` is 602, and \`round(601.5)\` is 602 as well: Python rounds a half to the even number.

We have changed none of them. Each is a question for Huda, and a change of its own, on another day.

**The four steps of an order.** In our own table \`parcel\` stands what we know:

| What is kept | What we know after a power failure | What we do |
|---|---|---|
| nothing | nobody was asked | choose a company, and keep its name **before** the question goes out |
| the company | perhaps it has the parcel, perhaps not | ask the same one again. Swift is asked first with a \`GET\`, and Camel says 4 |
| the company and the number | the parcel is there, the label perhaps | print it (again) |
| \`sent\`, and the fee | the customer perhaps does not know | tell (again) |

Each row is kept before the next step begins. This is the whole idea, and it has a general form: **write down what you are about to do outside, then do it, and then write down what came of it.** There is only one \`BEGIN\` in the program, where two tables have to change together: \`sent\` and the \`ledger\`. Everywhere else one statement is enough, and a single statement is always kept as a whole.

**Where is the week in it?** The judge is \`old.py\` (day 1). The choice of a company is a strategy in \`rules.py\`, and the couriers stand in a dictionary (day 2). Each company has a translator, whose errors are our words: \`Later\` and \`Problem\` (day 3). \`Store\` has functions for the steps of the work, and no \`filter\` (day 4). \`build\` is the only place that knows everybody (day 5).

**Why does \`night.py\` try three times, and not the translator?** As this is a decision of the shop, and it is the same for each company.

With 61 wrong programs we have tried whether the trials and the 69 tests find a mistake. Both find each of them. Some of them, with what was said:

- **Six kilograms are six.** The obvious repair, and it changes invoices. “Night 3, messages: the old one …, yours …”
- **The name of the company is written down after the booking.** “The light went out at step 59, and since today there is Camel: A-4 has 2 parcels with the companies.” All other trials were green.
- **Whoever fits today is asked.** The same mistake in another place: the rule is asked again, and has a new answer since today.
- **Swift gets it again without a look.** “Answers were lost: A-1 has 2 parcels.” This is what the old one does as well.
- **Camel says 4, and that is a problem.** The parcel is there, and the table says \`problem\`. Somebody calls the customer for nothing.
- **Parcel and ledger are kept apart.** “A-1 is in the ledger 0 times.” Nobody would have noticed it before March.
- **The ledger first.** “A-1 is in the ledger 2 times.” It is no better the other way round: together is the only right order.
- **Told, although nobody heard it.** The night went on, as it should. And the customer was never told.
- **Any digits.** \`isdigit()\` is true for Arabic digits as well, and Swift does not take them.
- **The table is made while building.** “\`build\` has already done 1 things outside.” It was only a \`CREATE TABLE\`. The next one will be a login.

**If yours is different**, and all nine trials are green, it is as good. It is worth a second look if \`night.py\` has an \`if\` with the name of a company in it, or if you hold on to a transaction while you wait for an answer from outside.`),
  solutionCode: `# ----- rules.py -----
# rules.py: what the shop has decided. It knows no database, no company and no paper   No library needed
from dataclasses import dataclass
from datetime import date, datetime, timedelta

FIRST, FAR = {"Riyadh": 2000, "Jeddah": 2500}, 3000                            # halalas for a parcel of up to five kilograms
MOST = {"swift": 30_000, "camel": 60_000}                                      # grams


class Problem(Exception):
    """A person has to change something. The text is one word: phone, weight, city …"""


class Later(Exception):
    """Nobody answers now. It may work the next time, and perhaps it did work, and only the answer is lost."""


@dataclass(frozen=True)
class Order:
    number: str
    customer: str
    phone: str
    city: str
    grams: int
    halalas: int
    paid: bool


@dataclass(frozen=True)
class Parcel:
    """An order that may go out: the phone as nine digits, the city as we write it, and the money that is to be collected."""
    number: str
    name: str
    phone: str
    city: str
    grams: int
    fee: int
    cash: int | None                                                           # None: it is paid


def phone(text):
    digits = text.replace(" ", "").replace("-", "")
    for start in ("+", "00", "966", "0"):
        digits = digits.removeprefix(start)
    if len(digits) != 9 or digits[0] != "5" or not (digits.isascii() and digits.isdigit()):
        raise Problem("phone")
    return digits


def fee(city, grams, halalas, paid):
    start = 0 if halalas >= 50_000 else FIRST.get(city, FAR)
    started = grams // 1000 + 1                                                # exactly six kilograms count as seven. Nobody knows why, and it stays
    return start + max(started - 5, 0) * 300 + (0 if paid else max(500, round(halalas / 100)))


def courier_for(city, grams, there):
    return "camel" if "camel" in there and (grams > 15_000 or city in ("Abha", "Tabuk")) else "swift"


def prepare(order, there):
    """(the company, the parcel), or a Problem"""
    digits, city = phone(order.phone), order.city.strip().title()
    company = courier_for(city, order.grams, there)
    if not 0 < order.grams <= MOST[company]:
        raise Problem("weight")
    costs = fee(city, order.grams, order.halalas, order.paid)
    return company, Parcel(order.number, order.customer[:20], digits, city, order.grams, costs, None if order.paid else order.halalas + costs)


def pickup(now: datetime) -> date:
    day = now.date() + timedelta(now.hour >= 16)
    return day + timedelta(day.weekday() == 4)                                 # nobody comes on a Friday


def sar(halalas):
    return f"{halalas / 100:.2f} SAR"


def label(company, tracking, parcel, day):
    cash = "" if parcel.cash is None else f"  COD {sar(parcel.cash)}"
    return f"{company.upper()}  {tracking}\\n{parcel.number}  {parcel.name}\\n{parcel.city}  +966{parcel.phone}\\nPickup {day}{cash}"


def message(company, tracking, parcel):
    cash = "" if parcel.cash is None else f" Please have {sar(parcel.cash)} ready."
    return f"Order {parcel.number} is on its way with {company.title()}: {tracking}.{cash}"


def summary(day, fees, waiting, problems):
    return f"Night of {day}: {len(fees)} sent, {waiting} waiting, {len(problems)} problems{': ' + ', '.join(problems) if problems else ''}. Fees: {sar(sum(fees))}"

# ----- store.py -----
# store.py: what the night remembers. All of the SQL is here   No library needed
from contextlib import contextmanager

from rules import Order

OURS = """CREATE TABLE IF NOT EXISTS parcel (number TEXT PRIMARY KEY, company TEXT NOT NULL, tracking TEXT, told INTEGER NOT NULL DEFAULT 0) STRICT"""
ORDER = "SELECT number, customer, phone, city, grams, halalas, paid FROM orders"


class Store:
    def __init__(self, db):
        self.db = db

    def open(self):
        self.db.execute(OURS)

    @contextmanager
    def _together(self):
        self.db.execute("BEGIN IMMEDIATE")
        try:
            yield
        except BaseException:
            self.db.execute("ROLLBACK")
            raise
        self.db.execute("COMMIT")

    def _orders(self, more):
        return [Order(*row[:6], bool(row[6])) for row in self.db.execute(f"{ORDER} {more} ORDER BY number").fetchall()]

    def ready(self):
        return self._orders("WHERE state = 'ready'")

    def untold(self):
        """Sent, and the customer does not know it yet."""
        return self._orders("WHERE state = 'sent' AND number IN (SELECT number FROM parcel WHERE NOT told)")

    def asked(self, number):
        """(company, tracking or None), or None if nobody was ever asked for this order"""
        return self.db.execute("SELECT company, tracking FROM parcel WHERE number = ?", (number,)).fetchone()

    def will_ask(self, number, company):
        """Written down before the question goes out. After a power failure this is all that we know."""
        self.db.execute("INSERT INTO parcel (number, company) VALUES (?, ?)", (number, company))

    def booked(self, number, tracking):
        self.db.execute("UPDATE parcel SET tracking = ? WHERE number = ?", (tracking, number))

    def refused(self, number):
        """They do not have it. When it is corrected, it may go to any company."""
        self.db.execute("DELETE FROM parcel WHERE number = ?", (number,))

    def sent(self, number, tracking, fee, day):
        with self._together():                                                 # a parcel without its fee in the ledger, or a fee twice, is found in March
            self.db.execute("UPDATE orders SET state = 'sent', tracking = ?, fee = ? WHERE number = ?", (tracking, fee, number))
            self.db.execute("INSERT INTO ledger VALUES (?, ?, ?)", (str(day), number, fee))

    def told(self, number):
        self.db.execute("UPDATE parcel SET told = 1 WHERE number = ?", (number,))

    def problem(self, number, why):
        self.db.execute("UPDATE orders SET state = 'problem', why = ? WHERE number = ?", (why, number))

# ----- couriers.py -----
# couriers.py: the companies. Their words come in here, and go no further   No library needed
from decimal import Decimal

from rules import Later, Problem


class Swift:
    def __init__(self, ask):
        self.ask = ask

    def book(self, parcel):
        """The tracking number. The same order gives the same one, however often you ask."""
        said = self._say("GET", f"/parcels/{parcel.number}")                   # they take the same order twice. So look first
        if said["status"] == "UNKNOWN":
            cash = Decimal(parcel.cash or 0) / 100
            said = self._say("POST", "/parcels", {"ref": parcel.number, "to": parcel.city, "kg": parcel.grams / 1000, "cod": f"{cash:.2f}", "mobile": f"+966{parcel.phone}"})
        if said["status"] != "CREATED":
            raise Problem(said["reason"].lower())
        return said["awb"]

    def _say(self, *words):
        try:
            said = self.ask(*words)
        except OSError as error:
            raise Later(f"swift: {error}") from error
        if said["status"] == "BUSY":
            raise Later("swift is busy")
        return said


class Camel:
    TOWNS = {"Riyadh": "RUH", "Jeddah": "JED", "Dammam": "DMM", "Abha": "AHB", "Tabuk": "TUU"}
    CODES = {1: "city", 2: "phone"}

    def __init__(self, ask):
        self.ask = ask

    def book(self, parcel):
        if parcel.city not in self.TOWNS:
            raise Problem("city")
        riyals, halalas = divmod(parcel.cash or 0, 100)
        try:
            said = self.ask("new", order_no=parcel.number, town=self.TOWNS[parcel.city], grams=parcel.grams, riyals=riyals, halalas=halalas, tel=f"00966{parcel.phone}")
        except OSError as error:
            raise Later(f"camel: {error}") from error
        if said["ok"] or said["code"] == 4:                                    # 4: we have this order already, and here is its number
            return str(said["no"])
        if said["code"] == 3:
            raise Later("camel is busy")
        raise Problem(self.CODES.get(said["code"], f"camel {said['code']}"))

# ----- night.py -----
# night.py: the order of the work. It is given everything that it needs, and does not know who that is   No library needed
import logging

import rules

log, TRIES = logging.getLogger("night"), 3


class Night:
    def __init__(self, store, couriers, printer, mail, now):
        self.store, self.couriers, self.printer, self.mail, self.now = store, couriers, printer, mail, now

    def run(self):
        now, fees, waiting, problems = self.now(), [], 0, []
        self.store.open()
        for order in self.store.untold():                                      # left over from a night that was cut short
            self.tell(order)
        for order in self.store.ready():
            try:
                fees.append(self.send(order, now))
            except rules.Problem as problem:
                self.store.problem(order.number, str(problem))
                problems.append(f"{order.number} {problem}")
            except (rules.Later, OSError) as error:                            # a company or the printer. The others go on
                log.warning("%s waits: %s", order.number, error)
                waiting += 1
            else:
                self.tell(order)
        self.say("huda", rules.summary(now.date(), fees, waiting, problems))

    def send(self, order, now):
        """Each step is kept before the next one begins. So it can be cut off anywhere, and goes on from there."""
        asked, tracking = self.store.asked(order.number) or (None, None)
        company, parcel = rules.prepare(order, {asked} if asked else self.couriers)
        if not asked:
            self.store.will_ask(order.number, company)
        if not tracking:
            tracking = self.book(asked or company, parcel)                     # whoever was asked once is asked again, and nobody else
            self.store.booked(order.number, tracking)
        self.printer(rules.label(asked or company, tracking, parcel, rules.pickup(now)))
        self.store.sent(order.number, tracking, parcel.fee, now.date())
        return parcel.fee

    def book(self, company, parcel):
        if company not in self.couriers:
            raise rules.Later(f"{company} was asked already, and is not there tonight")
        for left in reversed(range(TRIES)):
            try:
                return self.couriers[company].book(parcel)
            except rules.Problem:
                self.store.refused(parcel.number)
                raise
            except rules.Later:
                if not left:
                    raise

    def tell(self, order):
        company, tracking = self.store.asked(order.number)
        _, parcel = rules.prepare(order, {company})
        if self.say(f"+966{parcel.phone}", rules.message(company, tracking, parcel)):
            self.store.told(order.number)

    def say(self, to, text):
        try:
            self.mail(to, text)
        except OSError as error:                                               # a message that did not go out stops no parcel
            log.warning("no message to %s: %s", to[-4:], error)
            return False
        return True

# ----- app.py -----
# app.py: the only place that knows everybody   No library needed
from couriers import Camel, Swift
from night import Night
from store import Store


def build(db, *, swift, camel=None, printer, mail, now):
    """Puts the parts together, and starts nothing. What comes back is called once in each night."""
    couriers = {"swift": Swift(swift)}
    if camel:
        couriers["camel"] = Camel(camel)
    return Night(Store(db), couriers, printer, mail, now).run

# ----- tests/test_shop.py -----
# tests/test_shop.py   uv add --dev pytest
import ast
import random
import re
import sqlite3
from datetime import date, datetime
from pathlib import Path

import pytest

import old
import rules
from app import build
from couriers import Camel, Swift
from night import Night
from rules import Later, Parcel, Problem
from store import Store

TABLES = """CREATE TABLE orders (number TEXT PRIMARY KEY, customer TEXT, phone TEXT, city TEXT, grams INTEGER, halalas INTEGER, paid INTEGER,
                     state TEXT NOT NULL DEFAULT 'ready', tracking TEXT, fee INTEGER, why TEXT) STRICT;
CREATE TABLE ledger (day TEXT, number TEXT, halalas INTEGER) STRICT;"""
REEM, FAHAD, MAHA = ("A-1", "Reem", "0501234567", "Riyadh", 1500, 12_000, 1), ("A-2", "Fahad", "0559876543", "Jeddah", 7200, 30_000, 0), ("A-3", "Maha", "0531112223", "Abha", 900, 80_000, 0)
PARCEL = Parcel("A-1", "Reem", "501234567", "Riyadh", 1500, 2000, 12_050)


class Out(BaseException):
    """The light is out."""


class Company:
    """A courier in our own words. It keeps its promise: the same order gives the same number."""

    def __init__(self, name, step=lambda: None):
        self.name, self.step, self.known, self.says = name, step, {}, []       # says: what it answers first, one after the other

    def book(self, parcel):
        self.step()
        if self.says and (trouble := self.says.pop(0)):
            raise trouble
        self.known.setdefault(parcel.number, f"{self.name}-{len(self.known) + 1}")
        self.step()
        return self.known[parcel.number]


class Shop:
    def __init__(self, *orders, now=datetime(2027, 1, 4, 22)):
        self.db, self.left, self.now = sqlite3.connect(":memory:", autocommit=True), None, now
        self.db.executescript(TABLES)
        self.db.executemany("INSERT INTO orders (number, customer, phone, city, grams, halalas, paid) VALUES (?, ?, ?, ?, ?, ?, ?)", orders)
        self.swift, self.camel = Company("S", self.step), Company("C", self.step)
        self.labels, self.messages, self.broken = [], [], set()

    def step(self):
        if self.left is not None:
            self.left -= 1
            if self.left < 0:
                raise Out

    def out(self, name, where, what):
        self.step()
        if name in self.broken:
            raise OSError(name)
        where.append(what)
        self.step()

    def run(self, both=False, out_at=None):
        self.left = out_at
        couriers = {"swift": self.swift} | ({"camel": self.camel} if both else {})
        try:
            Night(Store(self.db), couriers, lambda text: self.out("printer", self.labels, text), lambda to, text: self.out(to, self.messages, (to, text)), lambda: self.now).run()
            return True
        except Out:
            self.left = None
            return False

    def rows(self, what="number, state"):
        return self.db.execute(f"SELECT {what} FROM orders ORDER BY number").fetchall()

    def told(self):
        return [text.split()[1] for to, text in self.messages if to != "huda"]


# ----- rules: no database, no company

@pytest.mark.parametrize("text", ["0501234567", "+966 50 123 4567", "00966501234567", "966-501234567", "501234567"])
def test_a_phone(text):
    assert rules.phone(text) == "501234567"


@pytest.mark.parametrize("text", ["", "0601234567", "05012345678", "050123456", "5٠1234567", "05O1234567"])
def test_no_phone(text):
    with pytest.raises(Problem, match="^phone$"):
        rules.phone(text)


@pytest.mark.parametrize("city, grams, halalas, paid, right", [
    ("Riyadh", 1, 100, True, 2000), ("Jeddah", 1, 100, True, 2500), ("Abha", 1, 100, True, 3000),
    ("Riyadh", 4999, 100, True, 2000), ("Riyadh", 5000, 100, True, 2300), ("Riyadh", 6000, 100, True, 2600),
    ("Riyadh", 1, 49_999, True, 2000), ("Riyadh", 1, 50_000, True, 0), ("Riyadh", 5000, 50_000, True, 300),
    ("Riyadh", 1, 49_900, False, 2500), ("Riyadh", 1, 60_150, False, 602), ("Riyadh", 1, 60_250, False, 602)])
def test_the_fee(city, grams, halalas, paid, right):
    assert rules.fee(city, grams, halalas, paid) == right


@pytest.mark.parametrize("now, day", [("2027-01-04 15:59", "2027-01-04"), ("2027-01-04 16:00", "2027-01-05"), ("2027-01-07 15:00", "2027-01-07"), ("2027-01-07 16:00", "2027-01-09"), ("2027-01-08 01:00", "2027-01-09")])
def test_the_day_of_the_pickup(now, day):
    assert rules.pickup(datetime.fromisoformat(now)) == date.fromisoformat(day)


@pytest.mark.parametrize("city, grams, there, right", [("Riyadh", 15_000, {"swift", "camel"}, "swift"), ("Riyadh", 15_001, {"swift", "camel"}, "camel"), ("Abha", 1, {"swift", "camel"}, "camel"), ("Tabuk", 1, {"swift", "camel"}, "camel"), ("Abha", 15_001, {"swift"}, "swift")])
def test_which_company(city, grams, there, right):
    assert rules.courier_for(city, grams, there) == right


@pytest.mark.parametrize("grams, there, good", [(0, {"swift"}, False), (1, {"swift"}, True), (30_000, {"swift"}, True), (30_001, {"swift"}, False), (30_001, {"swift", "camel"}, True), (60_000, {"swift", "camel"}, True), (60_001, {"swift", "camel"}, False)])
def test_how_heavy(grams, there, good):
    order = rules.Order("A-1", "Reem", "0501234567", "Riyadh", grams, 100, True)
    if good:
        rules.prepare(order, there)
        return
    with pytest.raises(Problem, match="^weight$"):
        rules.prepare(order, there)


# ----- the companies: their words come in here, and go no further

def company(kind, *answers):
    asked, answers = [], list(answers)

    def ask(*words, **more):
        asked.append((*words, more) if more else words)
        said = answers.pop(0)
        if isinstance(said, Exception):
            raise said
        return said
    return kind(ask), asked


def test_swift_is_asked_what_it_has_before_it_gets_anything():
    swift, asked = company(Swift, {"status": "UNKNOWN"}, {"status": "CREATED", "awb": "SW-1"}, {"status": "CREATED", "awb": "SW-1"})
    assert swift.book(PARCEL) == swift.book(PARCEL) == "SW-1"
    assert asked == [("GET", "/parcels/A-1"), ("POST", "/parcels", {"ref": "A-1", "to": "Riyadh", "kg": 1.5, "cod": "120.50", "mobile": "+966501234567"}), ("GET", "/parcels/A-1")]


def test_camel_gets_its_own_words():
    camel, asked = company(Camel, {"ok": 1, "no": 77}, {"ok": 0, "code": 4, "no": 77})
    assert camel.book(PARCEL) == camel.book(PARCEL) == "77"
    assert asked[0] == ("new", {"order_no": "A-1", "town": "RUH", "grams": 1500, "riyals": 120, "halalas": 50, "tel": "00966501234567"})


@pytest.mark.parametrize("kind, answers, error, word", [
    (Swift, [OSError("x")], Later, None), (Swift, [{"status": "UNKNOWN"}, OSError("x")], Later, None), (Swift, [{"status": "UNKNOWN"}, {"status": "BUSY"}], Later, None), (Swift, [{"status": "UNKNOWN"}, {"status": "REFUSED", "reason": "CITY"}], Problem, "^city$"),
    (Camel, [OSError("x")], Later, None), (Camel, [{"ok": 0, "code": 3}], Later, None), (Camel, [{"ok": 0, "code": 1}], Problem, "^city$"), (Camel, [{"ok": 0, "code": 2}], Problem, "^phone$"), (Camel, [{"ok": 0, "code": 17}], Problem, "^camel 17$")])
def test_their_trouble_in_our_words(kind, answers, error, word):
    with pytest.raises(error, match=word):
        company(kind, *answers)[0].book(PARCEL)


def test_a_town_that_camel_does_not_have_is_not_even_asked_for():
    camel, asked = company(Camel)
    with pytest.raises(Problem, match="^city$"):
        camel.book(Parcel("A-1", "Reem", "501234567", "Atlantis", 1, 0, None))
    assert not asked


# ----- the night, with companies in our own words

def test_a_night():
    shop = Shop(REEM, FAHAD, MAHA)
    assert shop.run(both=True)
    assert shop.rows("number, state, tracking, fee") == [("A-1", "sent", "S-1", 2000), ("A-2", "sent", "S-2", 3900), ("A-3", "sent", "C-1", 800)]
    assert shop.labels[1:] == ["SWIFT  S-2\\nA-2  Fahad\\nJeddah  +966559876543\\nPickup 2027-01-05  COD 339.00 SAR", "CAMEL  C-1\\nA-3  Maha\\nAbha  +966531112223\\nPickup 2027-01-05  COD 808.00 SAR"]
    assert shop.messages[2:] == [("+966531112223", "Order A-3 is on its way with Camel: C-1. Please have 808.00 SAR ready."), ("huda", "Night of 2027-01-04: 3 sent, 0 waiting, 0 problems. Fees: 67.00 SAR")]
    assert shop.db.execute("SELECT * FROM ledger").fetchall() == [("2027-01-04", "A-1", 2000), ("2027-01-04", "A-2", 3900), ("2027-01-04", "A-3", 800)]
    shop.run(both=True)
    assert len(shop.labels) == len(shop.told()) == 3 and shop.messages[-1][1].startswith("Night of 2027-01-04: 0 sent, 0 waiting")


@pytest.mark.parametrize("fails, state", [(2, "sent"), (3, "ready")])
def test_three_tries(fails, state):
    shop = Shop(REEM, FAHAD)
    shop.swift.says = [Later("busy")] * fails
    shop.run()
    assert shop.rows() == [("A-1", state), ("A-2", "sent")]
    assert f"{2 if state == 'sent' else 1} sent, {0 if state == 'sent' else 1} waiting" in shop.messages[-1][1]


def test_a_problem_is_told_and_when_it_is_corrected_any_company_may_have_it():
    shop = Shop(REEM, FAHAD)
    shop.swift.says = [Problem("city")]
    shop.run(both=True)
    assert shop.rows("state, why") == [("problem", "city"), ("sent", None)] and "1 problems: A-1 city." in shop.messages[-1][1]
    shop.db.execute("UPDATE orders SET state = 'ready', city = 'Abha' WHERE number = 'A-1'")
    shop.run(both=True)
    assert "A-1" in shop.camel.known


def test_no_paper_and_no_line():
    shop = Shop(REEM, FAHAD)
    shop.broken = {"printer"}
    shop.run()
    assert shop.rows() == [("A-1", "ready"), ("A-2", "ready")] and shop.told() == []
    shop.broken = {"+966501234567", "huda"}
    shop.run()
    assert shop.rows() == [("A-1", "sent"), ("A-2", "sent")] and shop.told() == ["A-2"]
    shop.broken = set()
    shop.run()
    assert shop.told() == ["A-2", "A-1"] and len(shop.labels) == 2 and len(shop.swift.known) == 2


def test_whoever_was_asked_once_is_asked_again():
    shop = Shop(MAHA, ("A-4", "Omar", "0567778889", "Riyadh", 40_000, 5000, 1))
    shop.camel.says = [Later("the answer is lost")] * 6
    shop.run(both=True)
    shop.run()                                                                 # a night without Camel: nobody else may have them, and 40 kg are no problem
    assert shop.rows() == [("A-3", "ready"), ("A-4", "ready")] and not shop.swift.known
    shop.run(both=True)
    assert shop.rows() == [("A-3", "sent"), ("A-4", "sent")]


@pytest.mark.parametrize("first", [True, False])
def test_the_light_goes_out_at_each_step(first):
    at, done = 0, False
    while not done:
        shop = Shop(REEM, FAHAD, MAHA)
        done = shop.run(both=first, out_at=at)
        shop.run(both=True)
        assert sorted([*shop.swift.known, *shop.camel.known]) == ["A-1", "A-2", "A-3"], at
        assert {row[0] for row in shop.rows("state")} == {"sent"} and {row[0] for row in shop.rows("tracking")} == {*shop.swift.known.values(), *shop.camel.known.values()}, at
        assert set(shop.told()) == {"A-1", "A-2", "A-3"} and len(shop.told()) <= 4 and len(shop.labels) <= 4, at
        assert [n for n, in shop.db.execute("SELECT number FROM ledger ORDER BY number")] == ["A-1", "A-2", "A-3"], at
        at += 1
    assert at > 15


@pytest.mark.parametrize("what", ["INSERT ON ledger", "UPDATE OF state ON orders"])
def test_a_parcel_and_its_fee_are_kept_together(what):
    shop = Shop(REEM)
    shop.db.execute(f"CREATE TRIGGER full BEFORE {what} BEGIN SELECT raise(ABORT, 'the disk is full'); END")
    with pytest.raises(sqlite3.IntegrityError):
        shop.run()
    assert shop.rows() == [("A-1", "ready")] and not shop.db.in_transaction and not shop.db.execute("SELECT * FROM ledger").fetchall()


# ----- the borders

MAY = {"rules": set(), "store": {"rules"}, "couriers": {"rules"}, "night": {"rules"}, "app": {"store", "couriers", "night"}}


@pytest.mark.parametrize("name", MAY)
def test_who_knows_whom(name):
    text = (Path(rules.__file__).parent / f"{name}.py").read_text("utf-8")
    names = {part for node in ast.walk(ast.parse(text)) for part in ([a.name for a in node.names] if isinstance(node, ast.Import) else [node.module] if isinstance(node, ast.ImportFrom) else [])}
    assert names & {*MAY, "old"} <= MAY[name]
    assert name == "store" or not re.search(r"sqlite3|INSERT|UPDATE|DELETE|SELECT", text)
    assert name == "couriers" or not re.search(r"\\b(awb|order_no|BUSY|town)\\b", text)


def test_build_starts_nothing():
    assert callable(build(None, swift=None, printer=None, mail=None, now=None))


# ----- the old one is the judge

def test_like_the_old_one():
    for seed in range(150):
        chance = random.Random(seed)
        orders = [(f"A-{n}", chance.choice(["Reem", "Maha Abdulrahman Al-Qahtani"]), chance.choice(["0501234567", "+966 50-123-4567", "0601234567"]), chance.choice(["riyadh ", "Jeddah", "Abha", "Mars"]),
                   chance.choice([0, 999, 5000, 6000, 30_000, 30_001]), chance.choice([0, 49_999, 50_000, 60_150]), chance.randrange(2)) for n in chance.sample(range(1, 30), 5)]
        seen = []
        for who in ("old", "new"):
            shop, made, tries = Shop(*orders, now=datetime(2027, 1, 1 + seed % 14, seed % 24)), {}, {}

            def swift(method, path, body=None):
                if method == "GET":
                    return made.get(path[9:], {"status": "UNKNOWN"})
                tries[body["ref"]] = tries.get(body["ref"], 0) + 1
                if tries[body["ref"]] <= (seed + int(body["ref"][2:])) % 5:
                    return {"status": "BUSY"}
                if body["to"] == "Mars":
                    return {"status": "REFUSED", "reason": "CITY"}
                return made.setdefault(body["ref"], {"status": "CREATED", "awb": f"SW-{len(made)}", "sent": body}) | {}

            outside = shop.labels.append, lambda to, text: shop.messages.append((to, text)), lambda: shop.now
            if who == "old":
                old.night(shop.db, swift, *outside)
            else:
                Night(Store(shop.db), {"swift": Swift(swift)}, *outside).run()
            seen.append((shop.labels, shop.messages, shop.rows("*"), made, shop.db.execute("SELECT * FROM ledger").fetchall()))
        assert seen[0] == seen[1], seed`,
  pitfalls: [
    B('رأيت `// 1000 + 1`، وعرفت أنه خطأ، فأصلحته. الآن كل طرد من ستة كيلوغرامات بالضبط أرخص بثلاثة ريالات، والمحاسب يسأل. ربما هو خطأ. لكنه قرار هدى، وله commit وحده.', 'You saw `// 1000 + 1`, knew that it is a mistake, and repaired it. Now each parcel of exactly six kilograms costs three riyals less, and the accountant asks why. Perhaps it is a mistake. But it is a decision of Huda, with a commit of its own.'),
    B('وضعت الليلة كلها في transaction واحدة، فهذا «كله أو لا شيء». ثم انقطعت الكهرباء عند الطلب التاسع. عاد الجدول كله إلى البداية، وعند Swift ثمانية طرود لا يعرفها أحد. لا تعود الشركة بـ `ROLLBACK`.', 'You put the whole night into one transaction, as this is “all or nothing”. Then the power failed at the ninth order. The whole table went back to the beginning, and Swift has eight parcels that nobody knows about. A company does not come back with a `ROLLBACK`.'),
    B('جمعت `Swift` و`Camel` في صنف أب واحد فيه كل ما يتشابه. لكن الأولى تُسأل أولاً، والثانية تقول 4. فامتلأ الأب بشروط. تشابه سطرين ليس سبباً: المشترك بينهما هو الوعد `book`، لا الكود.', 'You put all that is alike in `Swift` and `Camel` into one parent class. But the first has to be asked before, and the second says 4. So the parent filled up with conditions. Two lines that look alike are no reason: what they share is the promise `book`, and not the code.'),
    B('عملت التجارب كلها، فحذفت `old.py` في اليوم نفسه ونشرت. اترك القديم أسبوعاً بجانب الجديد: يحسب الجديد ملصقاته ولا يرسل، وتقارن. الليالي الحقيقية فيها ما لم يفكر فيه `play.py`.', 'All trials were green, so you deleted `old.py` on the same day, and released. Leave the old one beside the new one for a week: the new one works out its labels and sends nothing, and you compare. Real nights have things in them that `play.py` has not thought of.')
  ],
  test: [
    Q(B('ملف فيه 2,000 سطر سيئ الشكل، ولم يتغير منذ سنتين. ماذا تفعل به؟', 'A file has 2,000 ugly lines, and has not changed for two years. What do you do with it?'), [
      B('أتركه كما هو', 'I leave it as it is'),
      B('أرتّبه قبل غيره', 'I tidy it up before all others'),
      B('أقسمه إلى عشرة ملفات', 'I cut it into ten files'),
      B('أعطيه لوكيل في الليل', 'I give it to an agent at night')
    ], B('الثمن هو ثمن التغيير. ما لا يتغير لا يكلف شيئاً، وترتيبه خطر بلا ربح.', 'The price is the price of changing. What does not change costs nothing, and to tidy it up is a risk without a gain.')),
    T(B('كم مرة تغيّر `orders.py` مع `fees.py` في الـ commit نفسه؟ اكتب ما يطبعه الكود.\n\n```python\ncommits = [{"orders", "fees"}, {"orders"}, {"fees", "orders", "web"}, {"web"}]\nprint(sum({"orders", "fees"} <= files for files in commits))\n```', 'How often did `orders.py` change in the same commit as `fees.py`? Write what the code prints.\n\n```python\ncommits = [{"orders", "fees"}, {"orders"}, {"fees", "orders", "web"}, {"web"}]\nprint(sum({"orders", "fees"} <= files for files in commits))\n```'), ['2'], B('كل تغيير في الرسوم جاء معه تغيير في الطلبات. جزء من معرفة الرسوم يعيش في الملف الآخر.', 'Each change of the fees came with one of the orders. A part of what is known about the fees lives in the other file.'), {}),
    Q(B('لماذا لم تجد 300 حالة عشوائية الخطأ `>= 20` بدل `> 20`؟', 'Why did 300 random cases not find the mistake `>= 20` in place of `> 20`?'), [
      B('الخطأ يعيش في الرقم 20 وحده', 'the mistake lives in the number 20 alone'),
      B('العدد 300 أقل من عدد الأسطر', '300 is less than the number of lines'),
      B('العشوائي لا يعطي أعداداً صحيحة', 'random does not give whole numbers'),
      B('الاختبار لا يرى الإشارة `>=`', 'a test does not see the sign `>=`')
    ], B('خذ الحدود من الكود نفسه: كل رقم فيه، والذي قبله، والذي بعده.', 'Take the edges out of the code itself: each number in it, the one before, and the one after.')),
    T(B('حالات كل القوائم معاً. اكتب ما يطبعه الكود.\n\n```python\nfrom itertools import product\ncities, weights, paid = ["Riyadh", "Abha", ""], [4, 5, 6, 0], [True, False]\nprint(len(list(product(cities, weights, paid))))\n```', 'The cases of all lists together. Write what the code prints.\n\n```python\nfrom itertools import product\ncities, weights, paid = ["Riyadh", "Abha", ""], [4, 5, 6, 0], [True, False]\nprint(len(list(product(cities, weights, paid))))\n```'), ['24'], B('3 × 4 × 2. الحالات رخيصة: آلاف منها في أقل من ثانية.', '3 × 4 × 2. Cases are cheap: thousands of them take less than a second.'), {}),
    T(B('الوقت قيمة افتراضية، ومرّر أحدهم الدالة لا جوابها. اكتب ما يطبعه الكود.\n\n```python\ndef late(hour, now=lambda: 9):\n    return now() > hour\nprint(late(12), late(12, now=lambda: 13))\n```', 'The time is a default value, and somebody handed over the function and not its answer. Write what the code prints.\n\n```python\ndef late(hour, now=lambda: 9):\n    return now() > hour\nprint(late(12), late(12, now=lambda: 13))\n```'), ['False True'], B('من يستدعي `late(12)` لا يلاحظ شيئاً، والاختبار يعطيها ساعة واقفة. هذا هو الـ seam.', 'Whoever calls `late(12)` notices nothing, and a test gives it a clock that stands still. This is the seam.'), {}),
    Q(B('وجدت خطأً في الدالة القديمة وأنت ترتّبها. ماذا تفعل اليوم؟', 'While tidying up you find a mistake in the old function. What do you do today?'), [
      B('أكتبه في قائمة، وأبقيه كما هو', 'I write it on a list, and keep it as it is'),
      B('أصلحه في الـ commit نفسه', 'I repair it in the same commit'),
      B('أصلحه، وأحدّث صورة السلوك', 'I repair it, and take the photo anew'),
      B('أحذف الحالة من الاختبارات', 'I delete this case from the tests')
    ], B('قد يعتمد عليه أحد. إصلاحه قرار لصاحبة المتجر، وله commit وحده.', 'Somebody may depend on it. To repair it is a decision for the owner of the shop, and has a commit of its own.')),
    Q(B('الجديد يعمل بجانب القديم، ووقع في الجديد خطأ. ماذا يرى العميل؟', 'The new one runs beside the old one, and falls with an error. What does the customer see?'), [
      B('جواب القديم، كالعادة', 'the answer of the old one, as always'),
      B('رسالة اعتذار قصيرة', 'a short message that says sorry'),
      B('صفحة الخطأ 500', 'the error page 500'),
      B('الجوابين معاً ليختار', 'both answers, to choose from')
    ], B('القديم يجيب، والجديد نسمعه فقط. خطؤه خبر لنا، وليس للعميل.', 'The old one answers, and we only listen to the new one. Its error is news for us, and not for the customer.')),
    Q(B('أي حارس يمنع وكيلاً برمجياً فعلاً من تغيير الاختبارات؟', 'What really stops a coding agent from changing the tests?'), [
      B('برنامج في CI يقرأ أسماء الملفات', 'a program in CI that reads the names of the files'),
      B('جملة واضحة جداً في وصف المهمة', 'a very clear sentence in the task'),
      B('نموذج أكبر وأغلى ثمناً من هذا', 'a model that is larger, and costs a lot more than this one'),
      B('تعليق في أعلى كل اختبار', 'a comment at the top of each test')
    ], B('الجملة طلب، والبرنامج حاجز. اكتب الاثنين، واعتمد على الثاني.', 'A sentence is a request, and a program is a fence. Write both, and rely on the second.')),
    Q(B('ما السؤال الأول قبل أن تختار نمطاً؟', 'What is the first question before you choose a pattern?'), [
      B('ما الذي يتغير، وما الذي يبقى؟', 'what varies, and what stays?'),
      B('أي نمط من الـ 23 يناسب هنا؟', 'which of the 23 patterns fits here?'),
      B('كم صنفاً سأحتاج إليه؟', 'how many classes will I need?'),
      B('ماذا تستعمل الشركات الكبيرة؟', 'what do large companies use?')
    ], B('ثم خذ أصغر أداة تفصل بينهما. في Python تكون غالباً دالة في قاموس.', 'Then take the smallest tool that keeps the two apart. In Python this is mostly a function in a dictionary.')),
    T(B('قاعدة مكوّنة من قواعد. اكتب ما يطبعه الكود.\n\n```python\ntenth = lambda total: total // 10\ngift = lambda total: 20 if total >= 100 else 0\nbest = lambda total: max(rule(total) for rule in (tenth, gift))\nprint(best(90), best(150), best(300))\n```', 'A rule that is made of rules. Write what the code prints.\n\n```python\ntenth = lambda total: total // 10\ngift = lambda total: 20 if total >= 100 else 0\nbest = lambda total: max(rule(total) for rule in (tenth, gift))\nprint(best(90), best(150), best(300))\n```'), ['9 20 30'], B('لأن القواعد دوال بالشكل نفسه، فالأفضل بينها دالة بالشكل نفسه أيضاً.', 'As all rules are functions of the same form, the best of them is a function of this form as well.'), {}),
    Q(B('لماذا لا تكتب `globals()[name]` مع اسم جاء من المستخدم؟', 'Why do you not write `globals()[name]` with a name that came from a user?'), [
      B('قد يستدعي دالة لم تقصد فتحها', 'it may call a function that you did not mean to open'),
      B('هي أبطأ من القاموس بكثير', 'it is far slower than a dictionary'),
      B('لا تعمل داخل دالة أخرى', 'it does not work inside of another function'),
      B('تغيّر أسماء الملف كلها', 'it changes all names of the file')
    ], B('الجدول الذي تكتبه أنت قائمة بما يجوز. و`globals()` فيه كل شيء.', 'A table of your own is a list of what is allowed. In `globals()` there is everything.')),
    T(B('جدول الحالات، وخطوة ليست فيه. اكتب ما يطبعه الكود.\n\n```python\ntable = {("paid", "pack"): "packed", ("packed", "send"): "sent"}\nstate = "paid"\nfor event in ("pack", "pay", "send"):\n    state = table.get((state, event), state)\nprint(state)\n```', 'The table of states, and a step that is not in it. Write what the code prints.\n\n```python\ntable = {("paid", "pack"): "packed", ("packed", "send"): "sent"}\nstate = "paid"\nfor event in ("pack", "pay", "send"):\n    state = table.get((state, event), state)\nprint(state)\n```'), ['sent'], B('`pay` في الحالة `packed` ليست في الجدول، فبقيت الحالة كما هي. وفي برنامج حقيقي نرمي خطأ، ولا نسكت.', '`pay` in the state `packed` is not in the table, so the state stayed. In a real program we raise an error, and do not keep silent.'), {}),
    Q(B('ما الذي يراه برنامج في جدول الحالات، ولا يراه أحد في الشروط؟', 'What does a program see in a table of states that nobody sees in conditions?'), [
      B('الأزواج التي لم يفكر فيها أحد', 'the pairs that nobody has thought of'),
      B('عدد الأسطر التي كُتبت في كل ملف', 'the number of lines that were written in each file'),
      B('من كتب كل قاعدة ومتى', 'who wrote each rule, and when'),
      B('الوقت الذي تأخذه كل خطوة', 'the time that each step takes')
    ], B('الشرط يقول ما فكر فيه كاتبه. أما الجدول فيمشي فيه برنامج على كل الأزواج.', 'A condition says what its author has thought of. Over a table a program walks through all pairs.')),
    Q(B('ماذا تحفظ لكي يعود السعر كما كان؟', 'What do you keep, so that a price can go back to what it was?'), [
      B('السعر القديم، لحظة التغيير', 'the old price, at the moment of the change'),
      B('الدالة التي غيّرته، بـ `pickle`', 'the function that changed it, with `pickle`'),
      B('نسخة من قاعدة البيانات كلها', 'a copy of the whole database'),
      B('لا شيء، فهو يُحسب عند العودة', 'nothing, as it is worked out on the way back')
    ], B('عند العودة قد يكون شخص آخر قد غيّره. فالقديم يُكتب حين تعرفه.', 'On the way back somebody else may have changed it. So write the old one down when you know it.')),
    O(B('رتّب ولادة تقرير جديد مع `@report`.', 'Put in order how a new report comes to life with `@report`.'), [
      B('تكتب الدالة في ملف جديد', 'You write the function in a new file'),
      B('يستورد أحد هذا الملف', 'Somebody imports this file'),
      B('يضع الـ decorator الاسم في الجدول', 'The decorator puts the name into the table'),
      B('يطلب أحد التقرير باسمه', 'Somebody asks for the report by its name'),
      B('يبحث البرنامج في الجدول ويستدعيها', 'The program looks into the table, and calls it')
    ], B('بلا الخطوة الثانية لا يوجد تقرير، ولا يوجد خطأ أيضاً.', 'Without the second step there is no report, and no error either.')),
    Q(B('في الاتفاق `Courier` معامل اسمه `reason_code`. ماذا يقول لك هذا؟', 'The agreement `Courier` has an argument named `reason_code`. What does this tell you?'), [
      B('تسربت كلمة من الشركة', 'a word of the company has leaked in'),
      B('الاتفاق كامل ومفصّل', 'the agreement is complete and detailed'),
      B('ينقصه نوع المعامل', 'the type of the argument is missing'),
      B('يجب أن يكون اختيارياً', 'it should be optional')
    ], B('اسأل: هل يفهمه من لم يسمع بهذه الشركة؟ الاتفاق بكلمات المتجر فقط.', 'Ask: does somebody understand it who has never heard of this company? The agreement is only in words of the shop.')),
    T(B('يرسلون كيلوغرامات كنص، ونريد غرامات كعدد صحيح. اكتب ما يطبعه الكود.\n\n```python\nfrom decimal import Decimal\nprint(int(Decimal("1.001") * 1000))\n```', 'They send kilograms as a text, and we want grams as a whole number. Write what the code prints.\n\n```python\nfrom decimal import Decimal\nprint(int(Decimal("1.001") * 1000))\n```'), ['1001'], B('مع `float` تصير هذه القيمة 1000، لا 1001. الترجمة في مكان واحد، وبـ `Decimal`.', 'With a `float` this value becomes 1000, and not 1001. The translation is at one place, and with a `Decimal`.'), {}),
    Q(B('وصلت كلمة `HELD_CUSTOMS`، ولا يعرفها أحد عندنا. ماذا يفعل المترجم؟', 'The word `HELD_CUSTOMS` arrives, and nobody here knows it. What does the translator do?'), [
      B('يتوقف، ويقول ما وصل بالضبط', 'it stops, and says exactly what has arrived'),
      B('يعطي «في الطريق»، فهو الأغلب', 'it gives “on the way”, as this is most likely'),
      B('يمررها كما هي إلى المتجر', 'it lets the word pass into the shop'),
      B('يتجاهل الطرد حتى الغد', 'it ignores the parcel until tomorrow')
    ], B('شخص يضيف سطراً إلى الجدول في دقيقتين. أما التخمين فيبقى شهوراً.', 'A person adds a line to the table in two minutes. A guess stays for months.')),
    Q(B('في أي حالة **لا** تترجم الخطأ إلى `Later`؟', 'In which case do you **not** translate an error into `Later`?'), [
      B('`KeyError` في كودنا نحن', 'a `KeyError` in our own code'),
      B('انتهى الوقت بلا جواب', 'the time was up without an answer'),
      B('الجواب 503', 'the answer 503'),
      B('الجواب 429', 'the answer 429')
    ], B('خطأ مطبعي عندنا لا يصلحه الانتظار. ترجم ما تعرفه فقط، ودع الباقي يسقط بصوت عالٍ.', 'To wait does not repair our own typing mistake. Only translate what you know, and let the rest fall loudly.')),
    T(B('أين يختفي السبب؟ اكتب ما يطبعه الكود.\n\n```python\ntry:\n    try:\n        {}["awb"]\n    except KeyError:\n        raise ValueError("a strange answer") from None\nexcept ValueError as error:\n    print(error.__cause__)\n```', 'Where does the reason disappear? Write what the code prints.\n\n```python\ntry:\n    try:\n        {}["awb"]\n    except KeyError:\n        raise ValueError("a strange answer") from None\nexcept ValueError as error:\n    print(error.__cause__)\n```'), ['None'], B('`from None` تحذف السبب من التقرير. اكتب `from error`، إلا إذا كان في الخطأ الداخلي سر.', '`from None` takes the reason out of the report. Write `from error`, unless there is a secret in the inner error.'), {}),
    Q(B('`Timed(Retry(api))`: يسقط الأول والثاني، وينجح الثالث، وكل منها 100 مللي ثانية. ماذا يقيس؟', '`Timed(Retry(api))`: the first and the second try fall, the third works, and each takes 100 milliseconds. What does it measure?'), [
      B('300 مرة واحدة', '300, once'),
      B('100 ثلاث مرات', '100, three times'),
      B('100 مرة واحدة', '100, once'),
      B('300 ثلاث مرات', '300, three times')
    ], B('الساعة في الخارج ترى ما انتظره العميل. ولترى كل محاولة ضعها في الداخل.', 'The clock outside sees what the customer waited for. To see each try, put it inside.')),
    Q(B('لماذا قسمنا كود الميزان إلى ثلاثة أجزاء؟', 'Why did we take the code for the scale apart into three parts?'), [
      B('ليُختبر القرار بلا جهاز', 'to test the decision without a device'),
      B('ليعمل الميزان أسرع', 'so that the scale works faster'),
      B('لأن المنفذ يقبل ثلاثة برامج', 'as the port takes three programs'),
      B('ليُكتب كل جزء بلغة أخرى', 'to write each part in another language')
    ], B('كل ما يحتاج إلى تفكير دالة عادية. وما يلمس الجهاز رقيق، فلا مكان فيه للخطأ.', 'All that needs thinking is an ordinary function. And what touches the device is thin, with no room for a mistake.')),
    Q(B('`get_all()` ثم حلقة `if` في الدالة التي تستدعيها. ما الأفضل؟', '`get_all()`, and then a loop with an `if` in the calling function. What is better?'), [
      B('دالة باسم السؤال: `owing_more_than`', 'a function named after the question: `owing_more_than`'),
      B('cache يحفظ جواب `get_all()` ساعة كاملة', 'a cache that keeps the answer of `get_all()` for an hour'),
      B('معامل `where` يأخذ نصاً من SQL', 'an argument `where` that takes a text with SQL'),
      B('حلقة أسرع مكتوبة في سطر واحد', 'a faster loop that is written in one line')
    ], B('القائمة التي فيها أسئلة العمل تُقرأ وتُفهم، والقاعدة تبحث بنفسها.', 'A list with the questions of the work can be read and understood, and the database does the searching.')),
    T(B('نسخة عند الدخول، ولا نسخة عند الخروج. اكتب ما يطبعه الكود.\n\n```python\nfrom copy import deepcopy\nkept = {}\ndef keep(name, account): kept[name] = deepcopy(account)\ndef of(name): return kept[name]\nkeep("Reem", {"owes": 5})\nof("Reem")["owes"] = 99\nprint(of("Reem")["owes"])\n```', 'A copy on the way in, and none on the way out. Write what the code prints.\n\n```python\nfrom copy import deepcopy\nkept = {}\ndef keep(name, account): kept[name] = deepcopy(account)\ndef of(name): return kept[name]\nkeep("Reem", {"owes": 5})\nof("Reem")["owes"] = 99\nprint(of("Reem")["owes"])\n```'), ['99'], B('تغيّر المحفوظ بلا `keep`. النسخة المزيفة تحتاج إلى `deepcopy` في الاتجاهين.', 'What is kept has changed without a `keep`. A fake needs the `deepcopy` in both directions.'), {}),
    Q(B('الاختبارات مع SQLite في مجلد مؤقت تأخذ ثانيتين. هل تكتب نسخة في الذاكرة؟', 'The tests with SQLite in a temporary folder take two seconds. Do you write a copy in the memory?'), [
      B('لا، فما لم يُكتب لا يكذب', 'no, as what was not written cannot lie'),
      B('نعم، فالنسخة أدق من القاعدة', 'yes, as the copy is more exact than the database'),
      B('نعم، فلا أحد يختبر مع قاعدة', 'yes, as nobody tests with a database'),
      B('لا، فالذاكرة لا تكفي لها', 'no, as the memory is not enough for it')
    ], B('النسخة ثمنها أن تبقى صادقة. ادفعه حين تكون القاعدة الحقيقية بطيئة فقط.', 'The price of a copy is to keep it honest. Only pay it when the real database is slow.')),
    Q(B('دالة صغيرة `take` فيها `db.commit()`. من يتضرر؟', 'A small function `take` has a `db.commit()` in it. Who is hurt?'), [
      B('من يستدعيها بين خطوتين', 'whoever calls it between two steps'),
      B('من يقرأ الجدول في الليل', 'whoever reads the table at night'),
      B('لا أحد، فالحفظ أكثر أماناً', 'nobody, as it is safer to keep'),
      B('من يستدعيها مرة واحدة فقط', 'whoever calls it only once')
    ], B('نصف عمله يُحفظ، ولا يعرف. من يبدأ العمل ينهيه، ولا أحد غيره.', 'One half of their work is kept, and they do not know. Whoever begins the work ends it, and nobody else.')),
    T(B('سؤالان في الحلقة لكل طلب، وواحد قبلها. اكتب ما يطبعه الكود.\n\n```python\nasked = []\nask = asked.append\nask("all orders")\nfor order in range(250):\n    ask("lines"); ask("customer")\nprint(len(asked))\n```', 'Two questions in the loop for each order, and one before it. Write what the code prints.\n\n```python\nasked = []\nask = asked.append\nask("all orders")\nfor order in range(250):\n    ask("lines"); ask("customer")\nprint(len(asked))\n```'), ['501'], B('العدد يكبر مع البيانات، وهذه هي العلامة. التقرير سؤال واحد بـ `JOIN`.', 'The number grows with the data, and this is the sign. A report is one question with a `JOIN`.'), {}),
    Q(B('التقارير تقرأ مباشرة بـ SQL. كيف تضمن أنها لا تكتب؟', 'The reports read directly with SQL. How do you make sure that they never write?'), [
      B('اتصال يسمح بالقراءة فقط', 'a connection that only allows reading'),
      B('تعليق في أعلى الملف', 'a comment at the top of the file'),
      B('أسماء دوال تبدأ بـ `get_`', 'names of functions that begin with `get_`'),
      B('اختبار مرة كل شهر', 'a test once in a month')
    ], B('دور له `SELECT` فقط، أو `mode=ro` في SQLite. عندها ترفض القاعدة نفسها.', 'A role that only has `SELECT`, or `mode=ro` in SQLite. Then the database itself refuses.')),
    Q(B('العميل وطلباته الـ 900 في aggregate واحد. ماذا يحدث؟', 'A customer and all 900 orders are one aggregate. What happens?'), [
      B('يُقرأ الكل لتغيير رقم هاتف', 'all are read to change a telephone number'),
      B('تُحفظ الطلبات كلها مرتين في الجدول', 'all of the orders are kept twice in the table'),
      B('لا يستطيع العميل أن يطلب أكثر', 'the customer cannot order any more'),
      B('تضيع القواعد على الأسطر', 'the rules about the lines are lost')
    ], B('وينتظر شخصان يعملان على طلبين مختلفين. اجعله صغيراً، وأشر إلى غيره برقمه.', 'And two people who work on two different orders wait for each other. Make it small, and point to others by their number.')),
    T(B('كم repository تحتاج إليه؟ واحد لكل مجموعة. اكتب ما يطبعه الكود.\n\n```python\nkept_with = {"order": "order", "line": "order", "gift_note": "order", "customer": "customer", "product": "product"}\nprint(len(set(kept_with.values())))\n```', 'How many repositories do you need? One for each group. Write what the code prints.\n\n```python\nkept_with = {"order": "order", "line": "order", "gift_note": "order", "customer": "customer", "product": "product"}\nprint(len(set(kept_with.values())))\n```'), ['3'], B('خمسة جداول، وثلاثة أبواب. لا يوجد `LineRepository`، فالسطر لا يُلمس إلا من خلال طلبه.', 'Five tables, and three doors. There is no `LineRepository`, as a line is only touched through its order.'), {}),
    Q(B('تحتاج القواعد إلى رسوم هذا الشهر، وهي في جدول. كيف تصل إليها؟', 'The rules need the fees of this month, which are in a table. How do they get them?'), [
      B('تُعطى لها كمعامل', 'they are handed over as an argument'),
      B('تستورد `store` داخل الدالة', 'they import `store` inside of the function'),
      B('تفتح اتصالاً خاصاً بها', 'they open a connection of their own'),
      B('تقرؤها من متغير عام', 'they read them from a global variable')
    ], B('القواعد لا تعرف من أين جاءت الأرقام، فتُختبر وتُستعمل في أي مكان.', 'The rules do not know where the numbers came from, and so they can be tested and used anywhere.')),
    T(B('هل في هذه الأسهم دائرة؟ اكتب ما يطبعه الكود.\n\n```python\nimport graphlib\narrows = {"rules": {"store"}, "store": {"rules"}, "web": {"rules"}}\ntry:\n    graphlib.TopologicalSorter(arrows).prepare()\n    print("no circle")\nexcept graphlib.CycleError:\n    print("circle")\n```', 'Is there a circle in these arrows? Write what the code prints.\n\n```python\nimport graphlib\narrows = {"rules": {"store"}, "store": {"rules"}, "web": {"rules"}}\ntry:\n    graphlib.TopologicalSorter(arrows).prepare()\n    print("no circle")\nexcept graphlib.CycleError:\n    print("circle")\n```'), ['circle'], B('`rules` و`store` صارا ملفاً واحداً في مكانين. لا يُختبر أحدهما وحده.', '`rules` and `store` have become one file at two places. Neither can be tested alone.'), {}),
    Q(B('جدول `stock` يكتب فيه ثلاثة أجزاء. ما أول خطوة؟', 'Three parts write into the table `stock`. What is the first step?'), [
      B('أعطيه صاحباً، والباقون يطلبون منه', 'I give it an owner, and the others ask there'),
      B('أصنع نسخة من الجدول لكل جزء منها', 'I make a copy of the table for each one of the parts'),
      B('أضع الأجزاء الثلاثة في ملف واحد', 'I put all three parts into one file'),
      B('أجعل كل جزء خدمة على الشبكة', 'I make each part a service on the network')
    ], B('عندها تُكتب القاعدة الجديدة في مكان واحد، وتصح للجميع.', 'Then a new rule is written at one place, and holds for everybody.')),
    Q(B('سعر المنتج في الكتالوج، وسعره في الطلب. لماذا عمودان؟', 'The price of a product in the catalogue, and its price in the order. Why two columns?'), [
      B('الثاني ما وعدنا به العميل يومها', 'the second is what we promised on that day'),
      B('القراءة من جدول واحد أسرع من اثنين', 'it is faster to read from one table than from two'),
      B('قاعدة البيانات تطلب ذلك', 'the database wants it like this'),
      B('ليكون الثاني نسخة احتياطية', 'the second one is a backup')
    ], B('رقمان متساويان اليوم، ولكل منهما صاحب. وإلا تغيرت فواتير الشهر الماضي مع السعر.', 'Two numbers that are equal today, and each has its owner. Otherwise the invoices of last month change with the price.')),
    Q(B('في أي مكان يُقرأ `os.environ`؟', 'At which place is `os.environ` read?'), [
      B('عند باب البرنامج، في مكان واحد', 'at the door of the program, at one place'),
      B('في كل ملف يحتاج إلى مفتاح', 'in each file that needs a key'),
      B('في أعلى الملفات، عند الاستيراد', 'at the top of the files, while importing'),
      B('داخل الدوال، عند كل استدعاء', 'inside of the functions, at each call')
    ], B('وعندها تُقال كل الإعدادات الناقصة معاً، قبل أن يبدأ العمل.', 'And then all settings that are missing are told together, before the work begins.')),
    T(B('أربع خدمات يجب أن تعمل معاً، وكل منها 90%. اكتب ما يطبعه الكود.\n\n```python\nworks = 1\nfor service in range(4):\n    works *= 0.9\nprint(round(works * 100))\n```', 'Four services have to work together, and each of them has 90%. Write what the code prints.\n\n```python\nworks = 1\nfor service in range(4):\n    works *= 0.9\nprint(round(works * 100))\n```'), ['66'], B('الثلث لا يعمل. ما يحتاج إلى الجميع أضعف من كل واحد منهم.', 'One third does not work. What needs all of them is weaker than each of them.'), {}),
    Q(B('ما الذي يجعل صفحة القرار مفيدة بعد سنة؟', 'What makes a decision record useful after a year?'), [
      B('لماذا، وما رفضناه، ومتى نعيد النظر', 'why, what we did not choose, and when we look again'),
      B('أسماء كل من حضر الاجتماع يومها', 'the names of all who were in the meeting that day'),
      B('رسم كبير لكل أجزاء البرنامج', 'a large drawing of all parts of the program'),
      B('تعديلها كلما تغيّر الرأي', 'to change it each time when we change our mind')
    ], B('الكود يقول ماذا. ولا يقول لماذا، ولا ما الذي جرّبتموه وتركتموه.', 'The code says what. It does not say why, nor what you tried and dropped.')),
    Q(B('ماذا تحفظ **قبل** أن تسأل شركة التوصيل؟', 'What do you keep **before** you ask the delivery company?'), [
      B('أي شركة سأسأل', 'which company I am about to ask'),
      B('رقم التتبع', 'the tracking number'),
      B('أن الطلب أُرسل', 'that the order is sent'),
      B('لا شيء، فلم يحدث شيء', 'nothing, as nothing has happened')
    ], B('بعد انقطاع الكهرباء هذا كل ما نعرفه: ربما عندها الطرد. فنسألها هي، لا غيرها.', 'After a power failure this is all that we know: perhaps they have the parcel. So we ask them, and nobody else.')),
    O(B('رتّب ما يحدث لطلب واحد.', 'Put in order what happens to a single order.'), [
      B('يُحفظ اسم الشركة', 'The name of the company is kept'),
      B('تعطي الشركة رقماً، ويُحفظ', 'The company gives a number, and it is kept'),
      B('يُطبع الملصق', 'The label is printed'),
      B('يصير `sent`، ورسومه معه', 'It becomes `sent`, together with its fee'),
      B('يُخبَر العميل', 'The customer is told')
    ], B('كل خطوة تُحفظ قبل التالية، فيمكن أن تنقطع الكهرباء في أي مكان.', 'Each step is kept before the next one, so the power may fail anywhere.')),
    T(B('تقبل Swift الطلب نفسه مرتين. ماذا يبقى إذا سألنا أولاً؟ اكتب ما يطبعه الكود.\n\n```python\nparcels = []\ndef book(order):\n    if order not in parcels:\n        parcels.append(order)\n    return parcels.index(order) + 1\nbook("A-1"); book("A-1"); book("A-2")\nprint(len(parcels))\n```', 'Swift takes the same order twice. What is left if we ask first? Write what the code prints.\n\n```python\nparcels = []\ndef book(order):\n    if order not in parcels:\n        parcels.append(order)\n    return parcels.index(order) + 1\nbook("A-1"); book("A-1"); book("A-2")\nprint(len(parcels))\n```'), ['2'], B('ثلاثة استدعاءات وطردان. المترجم يجعل الوعد صحيحاً، مع شركة لا تعد به.', 'Three calls and two parcels. The translator makes the promise true, with a company that does not make it.'), {}),
    Q(B('لماذا ملصق ثانٍ مسموح، وطرد ثانٍ لا؟', 'Why is a second label allowed, and a second parcel is not?'), [
      B('الملصق الثاني يُرمى، والطرد يُدفع ثمنه', 'a second label is thrown away, and a parcel is paid for'),
      B('الطابعة لا تستطيع أن تقول إنها طبعت', 'the printer has no way to say that it has printed'),
      B('الملصق يُطبع دائماً مرتين في الليلة', 'a label is always printed twice in a night anyway'),
      B('الطرد الثاني ترفضه قاعدة البيانات دائماً', 'a second parcel is always refused by the database itself')
    ], B('لا يمكن أن يكون كل شيء مرة واحدة بالضبط. فاختر أين يكون التكرار رخيصاً.', 'Not everything can happen exactly once. So choose where it is cheap if it happens twice.')),
    T(B('كيلوغرامات البرنامج القديم، لستة آلاف غرام بالضبط. اكتب ما يطبعه الكود.\n\n```python\ngrams = 6000\nprint(grams // 1000 + 1, -(-grams // 1000))\n```', 'The kilograms of the old program, for exactly six thousand grams. Write what the code prints.\n\n```python\ngrams = 6000\nprint(grams // 1000 + 1, -(-grams // 1000))\n```'), ['7 6'], B('القديم يحسب 7. والثاني «أصح»، ويغيّر الفواتير. هذا سؤال لهدى، في يوم آخر.', 'The old one counts 7. The second is “more right”, and changes the invoices. This is a question for Huda, on another day.'), {}),
    Q(B('أضفت الشركة الثانية، واضطررت إلى كتابة `if company == "camel"` في `night.py`. ماذا يعني هذا؟', 'You added the second company, and had to write an `if company == "camel"` into `night.py`. What does this mean?'), [
      B('شيء من كلماتها خرج من المترجم', 'something of theirs got past the translator'),
      B('البرنامج يحتاج إلى لغة أخرى', 'the program needs another language'),
      B('الشركة الثانية غير مناسبة', 'the second company does not fit'),
      B('لا شيء، فهذا هو المكان الصحيح', 'nothing, as this is the right place')
    ], B('الشركة الثالثة ستحتاج إلى `if` ثالث. انقل الفرق إلى المترجم، أو إلى القواعد إذا كان قرار المتجر.', 'The third company would need a third `if`. Move the difference into the translator, or into the rules if it is a decision of the shop.'))
  ]
};
