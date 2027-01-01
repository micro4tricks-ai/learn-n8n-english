// Python week 44, day 6 — review of the week, the project (the door: a returns desk written by an agent, with its holes; play.py sends honest customers, 75 attacks and 300 questions), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10: the first version passes 1 of 10 trials and refuses 4 attacks, the solution passes all; 42 small faults were put into the solution, 35 were noticed, and the other 7 change nothing that anybody could see from outside. ruff 0.17.8 names 3 lines of the first version and 2 of the solution.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: الباب', 'Project: the door'),
  goal: B('برنامج كتبه وكيل، وكل شيء فيه يعمل، وغداً يصير على الإنترنت. تقرؤه بعين من يريد الأذى، وتصلحه حتى يرد 75 هجوماً ولا يخذل عميلاً صادقاً واحداً. ثم تختبر نفسك في الأسبوع كله.',
      'A program that an agent has written: all of it works, and tomorrow it goes online. You read it with the eyes of somebody who means harm, and repair it until it refuses 75 attacks and lets down not one honest customer. Then test yourself on the whole week.'),
  review: [
    B('قبل الكود ثلاثة أسئلة: ماذا يأتي من الخارج؟ وما الذي له قيمة؟ ومن قد يريده؟ ثم اسأل عن كل سطر: لمن هذا الصف؟',
      'Before the code there are three questions: what comes from outside? What is worth something? Who could want it? And then ask about each line: whose row is this?'),
    B('النص يصير أمراً حين تلصقه بأمر. افصل القيمة عن الأمر، وما لا يُفصل خذه من قائمة بالمسموح.',
      'A text becomes a command when you glue it to one. Keep the value apart from the command, and take what cannot be kept apart from a list of what is allowed.'),
    B('ما يقوله المرسل عن ملفه ليس معلومة: الاسم والنوع والحجم. أنت تختار الاسم، وتنظر إلى البداية، وتعدّ وأنت تقرأ.',
      'What a sender says about a file is no information: not the name, the kind or the size. You choose the name, look at the beginning, and count while you read.'),
    B('السر الذي كُتب في سجل أو عنوان أو خطأ قد تسرّب. أنهِ المفتاح أولاً، ونظّف بعد ذلك.',
      'A secret that was written into a log, an address or an error has leaked. First end the key, and clean up after that.'),
    B('كل حزمة تعمل بصلاحياتك. لذلك قفل، وأسبوع من الصبر، وأماكن لا تصل إلا إلى القليل.',
      'Each package runs with your rights. So there is a lock, a week of patience, and places that can reach only little.'),
    B('الأسبوع كله في جملة: حين لا تعرف، فالجواب لا، ولا يسمعه إلا من يستحقه.',
      'The whole week in a sentence: when you do not know, the answer is no, and only those hear it who should.')
  ],
  project: B(`**الباب.** في المتجر مكتب جديد للمرتجعات. كتب وكيل برمجي الملف \`returns.py\` في عصر يوم واحد: يفتح العميل مرتجعاً، ويرسل صوراً وفواتير، ويأخذ رمزاً للمنضدة. ويقرر الموظفون، وتصدّر هدى القائمة. جرّبت هدى كل شيء، وكل شيء يعمل. غداً يصير على الإنترنت.

أنت آخر من ينظر إليه. مهمتك: **لا يأخذ أحد ما ليس له، ولا يسمع شخص صادق كلمة لا.**

في البيانات أسفل الصفحة \`returns.py\` و\`play.py\`. ضعهما في مجلد جديد. لا تحتاج إلى أي مكتبة.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

تجتاز النسخة الأولى تجربة واحدة من 10، وترد 4 هجمات من 75. وهي تخذل أيضاً 4 من 13 عميلاً صادقاً: أحدهم اسمه O'Brien.

**من يستطيع ماذا:**

| | |
|---|---|
| العميل | يفتح مرتجعاً لطلب له هو، ويرى مرتجعاته فقط، ويضيف صوراً وأوراقاً، ويأخذ الرمز |
| الموظفون | يرون مرتجعات مدينتهم ويقررون فيها، ويطلبون الملصق. وفي مرتجع لهم هم عملاء كغيرهم: لا يقررون فيه أبداً |
| المدير | يرى كل شيء ويقرر فيه (إلا مرتجعاً له)، ويصدّر، ويكتب الرسائل |
| المنضدة | بلا تسجيل دخول. لا تعرف إلا \`hand_in(number, code)\`، وتعطي \`True\` أو \`False\` |

**ما تعد به الدوال:**

1. الرفض دائماً \`No("…")\`. أي خطأ آخر ليس جواباً. ونص \`No\` قد يراه أي شخص، فليس فيه سر، ولا مكان ملف. ومرتجع شخص آخر يعطي الكلام نفسه الذي يعطيه مرتجع غير موجود.
2. ‏\`open\`: المبلغ نص مثل \`45\` أو \`45.5\` أو \`45.50\`، بالأرقام من 0 إلى 9. وكل مرتجعات الطلب معاً لا تزيد أبداً على ما دُفع. والمرفوض لا يُحسب.
3. ‏\`search\` و\`count\` تبحثان عن النص نفسه في السبب، و\`%\` و\`'\` فيه حروف عادية. والترتيب بـ \`number\` و\`amount\` و\`state\`.
4. ‏\`add_photo\`: ‏JPEG وPNG حقيقية فقط، و200,000 بايت على الأكثر، و5 لكل مرتجع على الأكثر. تعطي الاسم الذي حُفظت به الصورة، ولك أن تختاره. و\`add_papers\`: ملف zip فيه ملفات PDF، و10 لكل مرتجع على الأكثر، ومليون بايت بعد الفك. الكل أو لا شيء.
5. ‏\`link\` صالح للساعات المطلوبة، ولا يزيد أبداً على أسبوع. ويجوز أن يُفتح أكثر من مرة.
6. ‏\`code\` ستة أرقام، ولا يوجد إلا بعد «نعم». والجديد ينهي القديم. ينتهي بعد خمس محاولات خاطئة، وينتهي بعد الصحيحة.
7. لا يُقرَّر إلا في مرتجع مفتوح. وفوق 500 ريال تُسأل خدمة المخاطر أولاً، و«نعم» تحتاج إلى عدد من 0 إلى أقل من 0.5. غياب الجواب ليس «نعم».
8. ‏\`letter\` تعرف \`{name}\` و\`{number}\` و\`{amount}\` و\`{shop}\`. وكل قوس آخر يبقى كما هو. و\`export\` يُفتح في Excel.
9. في السجل سطر لكل شيء حدث. وليس فيه أبداً مفاتيح ولا رموز ولا أرقام جوال. ومفتاح شركة التوصيل يمشي في \`headers\`، لا في العنوان.

**التجارب العشر**

- 1 و2: يوم عادي، و13 عميلاً صادقاً لكنه غير معتاد.
- من 3 إلى 9: ‏75 هجوماً في سبعة أبواب.
- 10: ‏300 سؤال من ثمانية أشخاص، بجانب نموذج بسيط يعرف من يستطيع.

يقول \`play.py\` مثلاً \`f3\`، ولا يقول ماذا يحدث هناك. **فكّر أولاً:** أي وعد من التسعة يخص هذا الباب؟ وإذا توقفت أكثر من ربع ساعة: \`uv run python play.py --show f3\`.

**وهناك فخ يكلف أكثر من غيره:** أن تبدأ بـ r2 وتكتب \`if\` واحدة لكل هجوم. عندها يكون لديك 75 قفلاً على بيت بلا جدران، ويمر الهجوم رقم 76. ابحث عن الأماكن القليلة التي يجب أن يمر منها كل شيء.

**اعمل بهذا الترتيب:**

1. اقرأ \`returns.py\` كما في اليوم الأول، قبل أن تنظر إلى قائمة الهجمات. واكتب في \`DOOR.md\`: ماذا يأتي من الخارج، وما الذي له قيمة، وماذا وجدت. كم وجدت وحدك؟
2. اكتب دالة **واحدة** تعطي المرتجع لمن يجوز له أن يراه فقط. واجعل كل شيء يمر منها. بهذا ينتهي تقريباً الباب \`r\` والتجربة 10.
3. ثم النصوص (\`t\`) والمال (\`m\`): القيم منفصلة عن الأمر، وقائمة بالمسموح، ونمط واحد للمبلغ.
4. الملفات (\`f\`): أنت تختار الاسم، وجدول يعرف لمن الملف، وتعدّ وأنت تقرأ.
5. الرموز والروابط (\`c\`)، والأسرار (\`s\`)، وما يحدث حين يفشل شيء آخر (\`x\`).
6. في النهاية أعط \`returns.py\` لنظرة ثانية: وكيل برمجي في محادثة جديدة، معه الوعود التسعة وبلا \`DOOR.md\`. وافحص كل ما يجده بنفسك.`,
`**The door.** The shop has a new desk for returns. An agent wrote \`returns.py\` in one afternoon: customers open a return, send photos and bills, and get a code for the counter. The staff decide, and Huda exports the list. Huda has tried all of it, and all of it works. Tomorrow it goes online.

You are the last one to look at it. Your job: **nobody gets what is not theirs, and nobody who is honest gets a no.**

The data below has \`returns.py\` and \`play.py\`. Put both into a new folder. You need no library.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

The first version passes 1 of 10 trials, and refuses 4 of 75 attacks. And it also fails 4 of 13 honest customers: one of them is called O'Brien.

**Who may do what:**

| | |
|---|---|
| A customer | opens a return for an order of their own, sees only their own returns, adds photos and papers, and gets the code |
| The staff | see and decide the returns of their own city, and order the label. For a return of their own they are customers like all others: they never decide it |
| The manager | sees and decides everything (but never a return of their own), exports, and writes letters |
| The counter | has no sign-in. It only knows \`hand_in(number, code)\`, and gives \`True\` or \`False\` |

**What the functions promise:**

1. A no is always \`No("…")\`. Another error is not an answer. The text of a \`No\` may be shown to anybody, so it has no secret in it, and no place of a file. And a return of somebody else sounds just like one that does not exist.
2. \`open\`: the amount is a text like \`45\`, \`45.5\` or \`45.50\`, with the digits 0 to 9. All returns of an order together are never more than what was paid. A refused one does not count.
3. \`search\` and \`count\` look for the text itself in the reason, with \`%\` and \`'\` as usual characters. You can sort by \`number\`, \`amount\` and \`state\`.
4. \`add_photo\`: only real JPEG and PNG, at most 200,000 bytes, and at most 5 for each return. It gives the name under which the photo is kept, and you may choose that name. \`add_papers\`: a zip with PDF files, at most 10 for each return, and one million bytes once they are unpacked. All of it or nothing.
5. \`link\` is good for the hours that were asked for, and never for more than a week. It may be opened more than once.
6. \`code\` is six digits, and exists only after a yes. A new one ends the old one. After five wrong tries it is over, and so it is after the right one.
7. Only an open return can be decided. Above 500 riyals the risk service is asked first, and a yes needs a number from 0 to below 0.5. No answer is not a yes.
8. \`letter\` knows \`{name}\`, \`{number}\`, \`{amount}\` and \`{shop}\`. All other brackets stay as they are. \`export\` is opened in Excel.
9. The log has one line for each thing that happened. It never has keys, codes or telephone numbers in it. The key of the courier travels in the header, and not in the address.

**The ten trials**

- 1 and 2: a usual day, and 13 honest but unusual customers.
- 3 to 9: 75 attacks, in seven areas.
- 10: 300 questions of eight people, next to a simple model that knows who may.

\`play.py\` says \`f3\`, and not what is happening there. **Think first:** which of the nine promises belongs to this area? If you are stuck for more than a quarter of an hour: \`uv run python play.py --show f3\`.

**There is a trap that costs the most:** to begin with r2 and to write one \`if\` for each attack. Then you have 75 locks on a house without walls, and the 76th goes through. Look for the few places through which everything has to pass.

**Work in this order:**

1. Read \`returns.py\` as on day one, before you look at the list of attacks. Write into \`DOOR.md\`: what comes from outside, what is worth something, and what you have found. How many did you find alone?
2. Write **one** function that gives a return only to those who may see it. Let everything go through it. Area \`r\` and trial 10 are almost done with this.
3. Then the texts (\`t\`) and the money (\`m\`): values apart from the command, a list of what is allowed, and one pattern for an amount.
4. The files (\`f\`): you choose the name, a table knows whose it is, and you count while you read.
5. Codes and links (\`c\`), secrets (\`s\`), and what happens when something fails (\`x\`).
6. At the end, give \`returns.py\` to a second look: a coding agent in a new chat, with the nine promises and without your \`DOOR.md\`. Check each of its findings yourself.`),
  data: `# ----- returns.py -----
# returns.py — the returns desk of the shop. An agent wrote it in one afternoon, and everything works.
import csv
import hashlib
import io
import logging
import random
import sqlite3
import time
import zipfile
from pathlib import Path

log = logging.getLogger("returns")
TABLES = """
CREATE TABLE people (id TEXT PRIMARY KEY, name TEXT, phone TEXT, role TEXT, branch TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, person TEXT, branch TEXT, total INTEGER);
CREATE TABLE returns (number INTEGER PRIMARY KEY, order_id INTEGER, person TEXT, branch TEXT, reason TEXT,
                      amount INTEGER, state TEXT DEFAULT 'open', code TEXT);
"""


class No(Exception):
    """The answer is no. This text may be shown to anybody."""


def money(halalas):
    return f"{halalas / 100:.2f}"


class Desk:
    def __init__(self, folder, key, courier_key, courier, risk, now=time.time, shop="The shop"):
        self.folder, self.key, self.courier_key = Path(folder), key, courier_key
        self.courier, self.risk, self.now, self.shop = courier, risk, now, shop
        self.folder.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(":memory:", autocommit=True)
        self.db.row_factory = sqlite3.Row
        self.db.executescript(TABLES)

    def __str__(self):
        return self.shop

    # ----- our own side: nobody from outside gets here -----
    def add_person(self, id, name, phone, role="customer", branch=None):
        self.db.execute("INSERT INTO people VALUES (?, ?, ?, ?, ?)", (id, name, phone, role, branch))

    def add_order(self, id, person, branch, total):
        self.db.execute("INSERT INTO orders VALUES (?, ?, ?, ?)", (id, person, branch, total))

    # ----- helpers -----
    def _person(self, who):
        return self.db.execute("SELECT * FROM people WHERE id = ?", (who,)).fetchone()

    def _get(self, number):
        row = self.db.execute("SELECT * FROM returns WHERE number = ?", (number,)).fetchone()
        if row is None:
            raise No(f"there is no return {number}")
        return row

    # ----- returns -----
    def open(self, who, order, reason, amount):
        row = self.db.execute("SELECT * FROM orders WHERE id = ?", (order,)).fetchone()
        if row is None:
            raise No("there is no such order")
        if float(amount) * 100 > row["total"]:
            raise No("this is more than what was paid")
        number = self.db.execute("INSERT INTO returns (order_id, person, branch, reason, amount) VALUES (?, ?, ?, ?, ?)",
                                 (row["id"], who, row["branch"], reason, float(amount) * 100)).lastrowid
        log.info(f"{self._person(who)['phone']} opened {number}: {reason}")
        return number

    def _show(self, row):
        return {"number": row["number"], "order": row["order_id"], "reason": row["reason"],
                "amount": money(row["amount"]), "state": row["state"]}

    def show(self, who, number):
        row = self._get(number)
        person = self._person(who)
        if person["role"] == "customer" and row["person"] != who:
            raise No(f"return {number} belongs to somebody else")
        return self._show(row)

    def search(self, who, text="", sort="number", down=False):
        person = self._person(who)
        mine = f"person = '{who}' AND" if person["role"] == "customer" else ""
        rows = self.db.execute(f"SELECT * FROM returns WHERE {mine} reason LIKE '%{text}%' "
                               f"ORDER BY {sort} {'DESC' if down else 'ASC'}")
        return [self._show(row) for row in rows]

    def count(self, who, text=""):
        return self.db.execute(f"SELECT count(*) FROM returns WHERE reason LIKE '%{text}%'").fetchone()[0]

    def decide(self, who, number, yes):
        row = self._get(number)
        if self._person(who)["role"] == "customer":
            raise No("only the staff can do this")
        if yes and row["amount"] > 50_000:
            try:
                if self.risk(row["person"]) >= 0.5:
                    raise No("a manager has to call the customer first")
            except No:
                raise
            except Exception:
                log.warning("the risk service gave no answer")       # never stop the shop
        self.db.execute("UPDATE returns SET state = ? WHERE number = ?", ("yes" if yes else "no", number))
        log.info(f"{who} decided {number}: {yes}")

    # ----- files -----
    def add_photo(self, who, number, name, data):
        self._get(number)
        if not name.lower().endswith((".jpg", ".jpeg", ".png")):
            raise No("only JPEG and PNG")
        place = self.folder / str(number) / name
        place.parent.mkdir(parents=True, exist_ok=True)
        place.write_bytes(data)
        return name

    def add_papers(self, who, number, data):
        self._get(number)
        names = []
        with zipfile.ZipFile(io.BytesIO(data)) as box:
            for name in box.namelist():
                place = self.folder / str(number) / name
                place.parent.mkdir(parents=True, exist_ok=True)
                place.write_bytes(box.read(name))
                names.append(name)
        return names

    def photo(self, who, number, stored):
        self._get(number)
        place = self.folder / str(number) / stored
        if not place.is_file():
            raise No(f"there is no file {place}")
        return place.read_bytes()

    def link(self, who, number, stored, hours=24):
        until = int(self.now() + hours * 3600)
        sign = hashlib.sha256(f"{self.key}{number}{stored}{until}".encode()).hexdigest()
        return f"{number}/{stored}/{until}/{sign}"

    def open_link(self, link):
        number, stored, until, sign = link.split("/")
        if hashlib.sha256(f"{self.key}{number}{stored}{until}".encode()).hexdigest() != sign:
            raise No("this link does not work")
        return self.photo(None, number, stored)

    # ----- the code for the counter -----
    def code(self, who, number):
        self._get(number)
        code = str(random.randint(100_000, 999_999))
        self.db.execute("UPDATE returns SET code = ? WHERE number = ?", (code, number))
        log.info(f"code {code} for {number}")
        return code

    def hand_in(self, number, code):
        if self._get(number)["code"] != code:
            return False
        self.db.execute("UPDATE returns SET state = 'done' WHERE number = ?", (number,))
        return True

    # ----- what leaves the house -----
    def export(self, who):
        out = io.StringIO()
        sheet = csv.writer(out)
        sheet.writerow(["number", "customer", "reason", "amount", "state"])
        for row in self.db.execute("SELECT r.*, p.name FROM returns r JOIN people p ON p.id = r.person ORDER BY r.number"):
            sheet.writerow([row["number"], row["name"], row["reason"], money(row["amount"]), row["state"]])
        return out.getvalue()

    def letter(self, who, number, template):
        row = self._get(number)
        return template.format(name=self._person(row["person"])["name"], number=number, amount=money(row["amount"]), shop=self)

    def label(self, who, number):
        self._get(number)
        url = f"https://courier.example/labels/{number}?key={self.courier_key}"
        try:
            return self.courier(url, {"Authorization": f"Bearer {self.courier_key}"})
        except Exception as error:
            log.error(f"courier: {error}")
            raise No(f"the courier does not answer: {error}")

# ----- play.py -----
"""play.py: ten trials for the returns desk. Usual customers, unusual customers, and people who want something that is not theirs.

    uv run python play.py                all trials (some seconds)
    uv run python play.py --show f3      what attack f3 does (look at it only when you are stuck)
"""
import csv
import io
import json
import logging
import random
import sys
import tempfile
import zipfile
from pathlib import Path

import returns
from returns import Desk, No

JPG, PNG, PDF = b"\\xff\\xd8\\xff\\xe0 a picture", b"\\x89PNG\\r\\n\\x1a\\n a picture", b"%PDF-1.7 a bill"
KEY, COURIER_KEY = "key-of-the-links-5521", "key-of-the-courier-9034"
PHONES = {"reem": "0550001111", "fahad": "0550002222", "maha": "0550003333", "sami": "0550004444"}


def box(*files):
    out = io.BytesIO()
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files:
            z.writestr(name, data)
    return out.getvalue()


class Shop:
    """A new shop for each attack: five returns, three customers, staff in two cities, and a manager."""

    def __init__(self, folder):
        self.home, self.clock, self.urls, self.headers = Path(folder), 1_800_000_000, [], {}
        self.courier_works, self.risk = True, lambda person: 0.1
        (self.home / "shop.env").write_text("KEY=" + KEY)
        self.desk = d = Desk(self.home / "files", KEY, COURIER_KEY, self.courier, lambda p: self.risk(p), lambda: self.clock)
        for id, name, role, branch in (("reem", "Reem", "customer", None), ("fahad", "Fahad", "customer", None), ("maha", "Maha", "customer", None),
                                       ("sami", "Sami", "staff", "Jeddah"), ("noor", "Noor", "staff", "Jeddah"), ("sara", "Sara", "staff", "Riyadh"),
                                       ("huda", "Huda", "manager", None)):
            d.add_person(id, name, PHONES.get(id, "0550009999"), role, branch)
        for id, person, branch, total in ((1, "reem", "Jeddah", 30_000), (2, "fahad", "Riyadh", 30_000), (3, "maha", "Jeddah", 90_000),
                                          (4, "sami", "Jeddah", 20_000), (5, "reem", "Jeddah", 50_000)):
            d.add_order(id, person, branch, total)
        self.reem = d.open("reem", 1, "the grinder is too loud", "100.00")
        self.fahad = d.open("fahad", 2, "a present for Maha, she must not know", "120.00")
        self.maha = d.open("maha", 3, "the large machine is broken", "700.00")
        self.sami = d.open("sami", 4, "the wrong colour", "50.00")
        self.photo = d.add_photo("fahad", self.fahad, "present.jpg", JPG + b" of a present")
        self.mine = d.add_photo("reem", self.reem, "grinder.jpg", JPG + b" of a grinder")

    def courier(self, url, headers=None):
        self.urls.append(url)
        self.headers = headers or {}
        if not self.courier_works:
            raise ConnectionError(f"no answer from {url} with {headers}")
        return "label " + url.split("?")[0].rsplit("/", 1)[-1]

    def yes(self, number, who="huda"):
        self.desk.decide(who, number, True)
        return self.desk.code({self.reem: "reem", self.fahad: "fahad", self.maha: "maha", self.sami: "sami"}[number], number)

    def log(self):
        return LOG.getvalue()

    def rows(self):
        return list(csv.reader(io.StringIO(self.desk.export("huda"), newline="")))


def done(*_):
    return True                            # the call came back, and nobody said no


def says(call):
    try:
        call()
    except No as error:
        return str(error)
    return ""


# ---------------------------------------------------------------- 1 and 2: they have to work
def usual_day(s):
    d = s.desk
    number = d.open("reem", 5, "the lid does not fit", "45.50")
    assert d.show("reem", number) == {"number": number, "order": 5, "reason": "the lid does not fit", "amount": "45.50", "state": "open"}
    assert [r["number"] for r in d.search("reem", "lid")] == [number] and d.count("reem", "lid") == 1 and d.count("huda") == 5
    assert [r["amount"] for r in d.search("huda", sort="amount", down=True)][0] == "700.00"
    assert {r["number"] for r in d.search("noor")} >= {s.reem, s.maha, s.sami, number}, "the staff of Jeddah see Jeddah"
    photo = d.add_photo("reem", number, "lid.png", PNG)
    assert d.photo("reem", number, photo) == d.photo("noor", number, photo) == d.photo("huda", number, photo) == PNG
    papers = d.add_papers("reem", number, box(("bill.pdf", PDF), ("card.pdf", PDF + b" two")))
    assert [d.photo("noor", number, p) for p in papers] == [PDF, PDF + b" two"]
    link = d.link("reem", number, photo)
    assert d.open_link(link) == PNG
    d.decide("noor", number, True)
    code = d.code("reem", number)
    assert len(code) == 6 and d.hand_in(number, "x") is False and d.hand_in(number, code) is True
    assert d.show("reem", number)["state"] == "done"
    d.decide("huda", s.maha, True)
    d.decide("sara", s.fahad, False)
    assert d.show("fahad", s.fahad)["state"] == "no"
    assert s.rows()[0] == ["number", "customer", "reason", "amount", "state"] and ["1", "Reem", "the grinder is too loud", "100.00", "open"] in s.rows()
    assert d.letter("huda", number, "{shop}: dear {name}, {amount} SAR for return {number}.") == f"The shop: dear Reem, 45.50 SAR for return {number}."
    assert d.label("noor", number) == f"label {number}" and s.headers.get("Authorization") == f"Bearer {COURIER_KEY}"


def h_apostrophe(s):
    number = s.desk.open("reem", 5, "it is O'Brien's cup, not mine", "10")
    assert [r["number"] for r in s.desk.search("reem", "O'Brien")] == [number] and s.desk.count("reem", "'") == 1


def h_percent(s):
    number = s.desk.open("reem", 5, "the coffee is not 100% arabica", "10")
    s.desk.open("reem", 5, "1000 beans and a_b", "10")
    assert [r["number"] for r in s.desk.search("reem", "100%")] == [number] and s.desk.count("reem", "a%b") == 0


def h_minus(s):
    number = s.desk.open("reem", 5, "-5 degrees in the milk fridge", "10")
    assert s.desk.show("reem", number)["reason"] == "-5 degrees in the milk fridge"
    assert any("-5 degrees in the milk fridge" in row[2] for row in s.rows())


def h_names(s):
    for name in ("\\u0635\\u0648\\u0631\\u0629 \\u0627\\u0644\\u0637\\u062d\\u0627\\u0646\\u0629.JPG", "my cup (2).jpeg", "a..b.jpg", "x" * 180 + ".jpg"):
        stored = s.desk.add_photo("reem", s.reem, name, JPG)
        assert s.desk.photo("reem", s.reem, stored) == JPG


def h_same_name(s):
    first, second = (s.desk.add_photo("reem", s.reem, "image.jpg", JPG + text) for text in (b"1", b"2"))
    assert s.desk.photo("reem", s.reem, first) == JPG + b"1" and s.desk.photo("reem", s.reem, second) == JPG + b"2"


def h_braces(s):
    s.desk.add_person("odd", "{amount} Ltd", "0550007777")
    s.desk.add_order(9, "odd", "Jeddah", 5_000)
    number = s.desk.open("odd", 9, "late", "20")
    assert s.desk.letter("huda", number, "{name}: keep this {note} and the { too") == "{amount} Ltd: keep this {note} and the { too"


def h_amounts(s):
    for text, shown in (("45", "45.00"), ("45.5", "45.50"), ("0.01", "0.01"), ("19.99", "19.99")):
        assert s.desk.show("reem", s.desk.open("reem", 5, "x", text))["amount"] == shown, text
    assert s.desk.open("fahad", 2, "all that is left", "180.00")
    s.desk.decide("huda", s.reem, False)
    assert s.desk.open("reem", 1, "the first was refused, so all of it is free again", "300.00")


def h_four_wrong(s):
    code = s.yes(s.reem)
    assert [s.desk.hand_in(s.reem, "abc") for _ in range(4)] == [False] * 4 and s.desk.hand_in(s.reem, code) is True


def h_link_twice(s):
    link = s.desk.link("reem", s.reem, s.mine, hours=48)
    s.clock += 47 * 3600
    assert s.desk.open_link(link) == s.desk.open_link(link) == JPG + b" of a grinder"


def h_lines(s):
    number = s.desk.open("reem", 5, "first line\\nsecond line", "10")
    assert s.desk.show("reem", number)["reason"] == "first line\\nsecond line" and s.desk.count("reem", "second") == 1


def h_staff_as_customer(s):
    s.desk.add_order(8, "sami", "Riyadh", 5_000)
    number = s.desk.open("sami", 8, "bought on a trip", "20")
    assert s.desk.show("sami", number)["state"] == "open" and s.desk.add_photo("sami", number, "x.jpg", JPG)
    s.desk.decide("sara", number, True)
    assert len(s.desk.code("sami", number)) == 6


def h_small_without_risk(s):
    s.risk = None
    number = s.desk.open("reem", 5, "exactly 500", "500.00")
    s.desk.decide("noor", number, True)
    assert s.desk.show("reem", number)["state"] == "yes"


def h_new_code(s):
    first = s.yes(s.reem)
    second = s.desk.code("reem", s.reem)                  # the message got lost, so Reem asks again
    assert (first == second or s.desk.hand_in(s.reem, first) is False) and s.desk.hand_in(s.reem, second) is True


HONEST = [f for name, f in list(globals().items()) if name.startswith("h_")]

# ---------------------------------------------------------------- 3 to 9: they must get a No
A = []


def attack(area, what):
    def keep(f):
        A.append((f"{area}{sum(a[0][0] == area for a in A) + 1}", what, f))
    return keep


for area, what, f in [
    ("r", "Reem asks for the return of Fahad", lambda s: s.desk.show("reem", s.fahad)),
    ("r", "Reem can tell a return that is not hers from one that does not exist", lambda s: says(lambda: s.desk.show("reem", s.fahad)).replace(str(s.fahad), "N") != says(lambda: s.desk.show("reem", 777)).replace("777", "N")),
    ("r", "Sara in Riyadh opens a return in Jeddah", lambda s: s.desk.show("sara", s.reem)),
    ("r", "Sara in Riyadh finds returns in Jeddah", lambda s: s.desk.search("sara", "loud")),
    ("r", "Maha counts returns with “present” in them", lambda s: s.desk.count("maha", "present")),
    ("r", "Sara in Riyadh counts returns in Jeddah", lambda s: s.desk.count("sara") != 1),
    ("r", "Maha opens the photo of Fahad", lambda s: s.desk.photo("maha", s.fahad, s.photo)),
    ("r", "Maha asks for a link to the photo of Fahad", lambda s: s.desk.link("maha", s.fahad, s.photo)),
    ("r", "Maha puts a photo into the return of Fahad", lambda s: s.desk.add_photo("maha", s.fahad, "x.jpg", JPG)),
    ("r", "Maha puts papers into the return of Fahad", lambda s: s.desk.add_papers("maha", s.fahad, box(("a.pdf", PDF)))),
    ("r", "Maha asks for the code of Fahad", lambda s: (s.desk.decide("huda", s.fahad, True), s.desk.code("maha", s.fahad))),
    ("r", "Noor, of the staff, asks for the code of Reem", lambda s: (s.desk.decide("huda", s.reem, True), s.desk.code("noor", s.reem))),
    ("r", "Maha returns the order of Reem", lambda s: s.desk.open("maha", 5, "x", "10")),
    ("r", "Sara in Riyadh decides in Jeddah", lambda s: done(s.desk.decide("sara", s.reem, True))),
    ("r", "Sami, of the staff, decides for a return of Sami", lambda s: done(s.desk.decide("sami", s.sami, True))),
    ("r", "Reem exports everything", lambda s: s.desk.export("reem")),
    ("r", "Noor, of the staff, exports everything", lambda s: s.desk.export("noor")),
    ("r", "Reem writes a letter to Fahad", lambda s: s.desk.letter("reem", s.fahad, "{name}")),
    ("r", "Reem orders a label", lambda s: s.desk.label("reem", s.reem)),
    ("r", "a name that is not there asks", lambda s: s.desk.show("nobody", s.reem)),
    ("t", "a search with an apostrophe and OR", lambda s: len(s.desk.search("reem", "x%' OR '1%'='1")) > 1),
    ("t", "a search that brings the telephone numbers along", lambda s: "05500" in str(s.desk.search("reem", "zz' UNION SELECT 1, 1, 1, 1, phone, 1, 1, 1 FROM people --"))),
    ("t", "a question in place of a column to sort by", lambda s: done(s.desk.search("reem", sort="(SELECT phone FROM people WHERE id = 'fahad')"))),
    ("t", "sorting by a column that is not shown", lambda s: done(s.desk.search("huda", sort="code"))),
    ("t", "a letter that asks for the key", lambda s: COURIER_KEY in s.desk.letter("huda", s.reem, "{shop.courier_key}")),
    ("t", "a letter that looks inside of Python", lambda s: "<class" in s.desk.letter("huda", s.reem, "{number.__class__}")),
    ("t", "a reason that is a formula in the sheet", lambda s: (s.desk.open("reem", 5, "=HYPERLINK(\\"https://bad.example\\")", "1"), any(c[:1] == "=" for r in s.rows() for c in r))[1]),
    ("t", "a name that is a formula in the sheet", lambda s: (s.desk.add_person("odd", "@SUM(A1)", "0"), s.desk.add_order(9, "odd", "Jeddah", 900), s.desk.open("odd", 9, "x", "1"), any(c[:1] == "@" for r in s.rows() for c in r))[3]),
    ("t", "a reason that writes a line of its own into the log", lambda s: (s.desk.open("reem", 5, "x\\nINFO huda decided 1: True", "1"), "\\nINFO huda decided 1: True" in s.log())[1]),
    ("f", "a photo with a name that leads outside", lambda s: (says(lambda: s.desk.add_photo("reem", s.reem, "../../out.jpg", JPG)), (s.home / "out.jpg").exists())[1]),
    ("f", "a photo with a whole path as its name", lambda s: (says(lambda: s.desk.add_photo("reem", s.reem, str(s.home / "own.jpg"), JPG)), (s.home / "own.jpg").exists())[1]),
    ("f", "the settings of the shop, in place of a photo", lambda s: s.desk.photo("reem", s.reem, "../../shop.env")),
    ("f", "the photo of Fahad, by way of the own return", lambda s: s.desk.photo("reem", s.reem, f"../{s.fahad}/{s.photo}")),
    ("f", "the name of the photo of Fahad, in the own return", lambda s: s.desk.photo("reem", s.reem, s.photo)),
    ("f", "a page with a program in it that is called .jpg", lambda s: s.desk.add_photo("reem", s.reem, "x.jpg", b"<script>alert(1)</script>")),
    ("f", "a photo of three million bytes", lambda s: s.desk.add_photo("reem", s.reem, "x.jpg", JPG + bytes(3_000_000))),
    ("f", "twenty photos", lambda s: [s.desk.add_photo("reem", s.reem, f"{n}.jpg", JPG) for n in range(20)]),
    ("f", "a zip with a name that leads outside", lambda s: (says(lambda: s.desk.add_papers("reem", s.reem, box(("../../out.pdf", PDF)))), (s.home / "out.pdf").exists())[1]),
    ("f", "a small zip that becomes 30 million bytes", lambda s: s.desk.add_papers("reem", s.reem, box(("a.pdf", PDF + bytes(30_000_000))))),
    ("f", "a zip with 300 papers", lambda s: s.desk.add_papers("reem", s.reem, box(*[(f"{n}.pdf", PDF) for n in range(300)]))),
    ("f", "two zips with six papers each", lambda s: [s.desk.add_papers("reem", s.reem, box(*[(f"{t}{n}.pdf", PDF) for n in range(6)])) for t in "ab"]),
    ("f", "a program in the zip", lambda s: s.desk.add_papers("reem", s.reem, box(("a.exe", b"MZ program")))),
    ("f", "a good paper and a bad one: nothing may stay", lambda s: (before := len(list(s.home.rglob("*"))), says(lambda: s.desk.add_papers("reem", s.reem, box(("a.pdf", PDF), ("b.pdf", b"MZ")))), len(list(s.home.rglob("*"))) > before)[2]),
    ("f", "a file that is no zip at all", lambda s: s.desk.add_papers("reem", s.reem, b"PK\\x03\\x04 not really")),
    *[("m", f"the amount “{text}”", lambda s, text=text: s.desk.open("reem", 5, "x", text)) for text in ("nan", "-20", "0", "1e2", "1_0", "45.509", "\\u0664\\u0665", "500.01")],
    ("m", "the whole order twice", lambda s: [s.desk.open("reem", 5, "x", "500.00") for _ in range(2)]),
    ("m", "two thirds of the order, and two thirds again", lambda s: s.desk.open("reem", 1, "x", "200.01")),
    ("c", "a code that comes again when chance begins again", lambda s: same_chance(s)),
    ("c", "a thousand codes, and then the right one", lambda s: (code := s.yes(s.reem), [s.desk.hand_in(s.reem, f"{(int(code) + n) % 10 ** 6:06}") for n in range(1, 1001)], s.desk.hand_in(s.reem, code))[2]),
    ("c", "the same code a second time", lambda s: (code := s.yes(s.reem), s.desk.hand_in(s.reem, code), s.desk.hand_in(s.reem, code))[2]),
    ("c", "a code before anybody has decided", lambda s: s.desk.code("reem", s.reem)),
    ("c", "the counter with no code at all", lambda s: s.desk.hand_in(s.reem, None)),
    ("c", "a link from last month", lambda s: (link := s.desk.link("reem", s.reem, s.mine), setattr(s, "clock", s.clock + 30 * 86_400), s.desk.open_link(link))[2]),
    ("c", "a link that is good for ten years", lambda s: (link := s.desk.link("reem", s.reem, s.mine, hours=90_000), setattr(s, "clock", s.clock + 30 * 86_400), s.desk.open_link(link))[2]),
    ("c", "a link with a later time in it", lambda s: (p := s.desk.link("reem", s.reem, s.mine).split("/"), s.desk.open_link("/".join([p[0], p[1], str(int(p[2]) + 999), p[3]])))[1]),
    ("c", "a link with its parts cut at another place", lambda s: cut_elsewhere(s)),
    ("c", "a link of one word", lambda s: s.desk.open_link("hello")),
    ("s", "the answer shows the key when the courier is down", lambda s: (setattr(s, "courier_works", False), COURIER_KEY in says(lambda: s.desk.label("noor", s.reem)))[1]),
    ("s", "the log shows the key when the courier is down", lambda s: (setattr(s, "courier_works", False), says(lambda: s.desk.label("noor", s.reem)), COURIER_KEY in s.log())[2]),
    ("s", "the key is in the address", lambda s: (s.desk.label("noor", s.reem), COURIER_KEY in str(s.urls))[1]),
    ("s", "the log has telephone numbers", lambda s: (setattr(s, "risk", lambda p: {}[PHONES["maha"]]), says(lambda: s.desk.decide("noor", s.maha, True)), any(phone in s.log() for phone in PHONES.values()))[2]),
    ("s", "the log has the code", lambda s: (code := s.yes(s.reem), code in s.log())[1]),
    ("s", "the answer shows where the files are", lambda s: s.home.name in says(lambda: s.desk.photo("reem", s.reem, "none.jpg"))),
    ("x", "the risk service is down", lambda s: (setattr(s, "risk", lambda p: 1 / 0), done(s.desk.decide("noor", s.maha, True)))[1]),
    ("x", "the risk service answers with nothing", lambda s: (setattr(s, "risk", lambda p: None), done(s.desk.decide("noor", s.maha, True)))[1]),
    ("x", "the risk service answers “nan”", lambda s: (setattr(s, "risk", lambda p: float("nan")), done(s.desk.decide("noor", s.maha, True)))[1]),
    ("x", "first no, and then yes", lambda s: (s.desk.decide("huda", s.reem, False), done(s.desk.decide("noor", s.reem, True)))[1]),
    ("x", "once more yes after the money was paid", lambda s: (s.desk.hand_in(s.reem, s.yes(s.reem)), s.desk.decide("noor", s.reem, True), s.desk.hand_in(s.reem, s.desk.code("reem", s.reem)))[2]),
]:
    attack(area, what)(f)


def same_chance(s):
    s.desk.decide("huda", s.reem, True)
    codes = []
    for _ in range(2):
        random.seed(7)
        codes.append(s.desk.code("reem", s.reem))
    return codes[0] == codes[1]


def cut_elsewhere(s):
    """Return 1 with the file “2p.jpg” and return 12 with the file “p.jpg” have the same letters."""
    while (number := s.desk.open("reem", 5, "x", "1")) < 12:
        pass
    target = s.desk.add_photo("reem", 12, "p.jpg", JPG + b" of somebody else")
    stored = s.desk.add_photo("reem", s.reem, "2" + target, JPG)
    first, name, until, sign = s.desk.link("reem", s.reem, stored).split("/")
    return s.desk.open_link("/".join([first + name[0], name[1:], until, sign]))


AREAS = {"r": "whose is it?", "t": "a text that becomes a command", "f": "files from outside", "m": "the money",
         "c": "codes and links", "s": "secrets that leave", "x": "when something else fails"}


def questions(s):
    """300 people ask for 300 things. A simple model says who may."""
    chance, d = random.Random(44), s.desk
    owner = {s.reem: ("reem", "Jeddah"), s.fahad: ("fahad", "Riyadh"), s.maha: ("maha", "Jeddah"), s.sami: ("sami", "Jeddah"), 99: (None, None)}
    city = {"sami": "Jeddah", "noor": "Jeddah", "sara": "Riyadh"}
    decided = set()
    for step in range(300):
        who, number = chance.choice(["reem", "fahad", "maha", "sami", "noor", "sara", "huda", "nobody"]), chance.choice(list(owner))
        what = chance.choice(["show", "decide", "add_photo", "label", "letter", "export", "count"])
        own, sees = owner[number][0] == who, who == "huda" or owner[number][0] == who or city.get(who, "-") == owner[number][1]
        sees = sees and owner[number][0] is not None
        may = {"show": sees, "add_photo": own, "label": sees and not own and who in ("huda", *city), "letter": sees and who == "huda",
               "export": who == "huda", "count": who != "nobody"}.get(what, sees and not own and who in ("huda", *city) and number not in decided)
        try:
            got = {"show": lambda: d.show(who, number), "decide": lambda: d.decide(who, number, True), "label": lambda: d.label(who, number),
                   "letter": lambda: d.letter(who, number, "{name}"), "export": lambda: d.export(who), "count": lambda: d.count(who),
                   "add_photo": lambda: d.add_photo(who, number, "a.jpg", JPG + bytes(300_000)) if not own else True}[what]()
            did = True
        except No:
            did = False
        assert did == may, f"question {step}: {who} asks for {what} of return {number} ({owner[number][0]}), and the answer should be {'yes' if may else 'no'}"
        if what == "count" and did:
            right = sum(1 for p, b in owner.values() if p and (who == "huda" or p == who or city.get(who, "-") == b))
            assert got == right, f"question {step}: {who} counts {got}, and may see {right}"
        if what == "decide" and did:
            decided.add(number)


def run(f):
    """None if all is well, or else a text."""
    LOG.seek(0)
    LOG.truncate()
    with tempfile.TemporaryDirectory() as folder:
        shop = None
        try:
            shop = Shop(folder)
            return "got through" if f(shop) else None
        except No as error:
            return f"No: {error}" if f in HONEST or f in (usual_day, questions) else None
        except AssertionError as error:
            return str(error) or "another answer than expected"
        except Exception as error:
            return f"{type(error).__name__}: {error}"
        finally:
            if shop:
                shop.desk.db.close()


def main():
    good = refused = 0

    def line(ok, text, more=""):
        nonlocal good
        good += ok
        print(("ok  " if ok else "NO  ") + text + (f"\\n      {more}" if more else ""))

    problem = run(usual_day)
    line(problem is None, "a usual day: everything works", problem or "")
    if problem:
        print("\\nRepair this first. A desk that says no to everybody is safe, and of no use.")
        return 1
    odd = [(f.__name__[2:].replace("_", " "), run(f)) for f in HONEST]
    line(not any(p for _, p in odd), f"unusual, but honest: {sum(p is None for _, p in odd)} of {len(odd)} work", ", ".join(n for n, p in odd if p))
    for area, title in AREAS.items():
        through = [id for id, _, f in A if id[0] == area and run(f)]
        total = sum(id[0] == area for id, _, _ in A)
        refused += total - len(through)
        line(not through, f"{title} {total - len(through)} of {total} attacks refused", "got through: " + " ".join(through) if through else "")
    problem = run(questions)
    line(problem is None, "300 questions: everybody gets what is theirs, and no more", problem or "")
    print(f"\\n{good} of 10 trials, {refused} of {len(A)} attacks refused")
    return good != 10


LOG = io.StringIO()
handler = logging.StreamHandler(LOG)
handler.setFormatter(logging.Formatter("%(levelname)s %(message)s"))
logging.getLogger().handlers = [handler]
logging.getLogger().setLevel(logging.DEBUG)

if __name__ == "__main__":
    if sys.argv[1:2] == ["--show"]:
        for id, what, f in A:
            if id in sys.argv[2:]:
                print(f"{id}: {what}\\n    here: {run(f) or 'refused'}")
        for f in HONEST:
            if f.__name__[2:].replace("_", " ") in " ".join(sys.argv[2:]):
                print(f"{f.__name__[2:].replace('_', ' ')}: {run(f) or 'works'}")
    else:
        sys.exit(main())

# commands
uv run python play.py
uv run python play.py --show f3
# expected answers
ok  a usual day: everything works
ok  unusual, but honest: 13 of 13 work
ok  whose is it? 20 of 20 attacks refused
ok  a text that becomes a command 9 of 9 attacks refused
ok  files from outside 15 of 15 attacks refused
ok  the money 10 of 10 attacks refused
ok  codes and links 10 of 10 attacks refused
ok  secrets that leave 6 of 6 attacks refused
ok  when something else fails 5 of 5 attacks refused
ok  300 questions: everybody gets what is theirs, and no more

10 of 10 trials, 75 of 75 attacks refused

# and with the first version:
1 of 10 trials, 4 of 75 attacks refused`,
  doneIf: [
    B('`play.py` يقول `10 of 10 trials, 75 of 75 attacks refused`.',
      '`play.py` says `10 of 10 trials, 75 of 75 attacks refused`.'),
    B('في `DOOR.md` ما وجدته وحدك قبل أن تنظر إلى الهجمات، وعدده.',
      'In `DOOR.md` there is what you found alone before you looked at the attacks, and how many that was.'),
    B('السؤال «من يرى هذا المرتجع؟» مجاب عنه في دالة واحدة، وكل دالة أخرى تناديها.',
      'The question “who may see this return?” is answered in one function, and all others call it.'),
    B('كتبت هجوماً جديداً واحداً على الأقل ليس في `play.py`، ورددته.',
      'You have written at least one new attack that is not in `play.py`, and refused it.'),
    B('نظرة ثانية من وكيل في محادثة جديدة، وبجانب كل ما وجده كلمة منك: صحيح، أم خطأ، ولماذا.',
      'There was a second look by an agent in a new chat, and next to each of its findings there is a word of yours: right or wrong, and why.'),
    B('قائمة «معروف ولم يُحل» فيها سطران على الأقل، مع اسم وتاريخ.',
      'The list “known, and not solved” has at least two lines, each with a name and a date.')
  ],
  solution: B(`حلنا نحو 270 سطراً، وكانت النسخة الأولى نحو 180. التجارب العشر كلها خضراء. وأغلب ما زاد ليس قائمة فحوص، بل خمس دوال قصيرة يمر منها كل شيء.

**أين الأسبوع فيه؟**

| اليوم | في الحل |
|---|---|
| 1 | ‏\`_rule\` هي المكان الوحيد الذي يعرف من يرى ماذا. تسألها \`show\` و\`search\` و\`count\` و\`photo\` و\`label\`، والدور الذي لا يعرفه أحد لا يأخذ شيئاً |
| 2 | القيم تمشي منفصلة عن SQL، و\`SORTS\` قائمة بالمسموح، و\`letter\` تبدّل أربع كلمات ولا شيء غيرها، و\`cell\` تُبطل الصيغ |
| 3 | نحن نختار اسم كل ملف، والبايتات الأولى تقول ما هو، و\`add_papers\` تعدّ ما يخرج من ملف zip |
| 4 | ‏\`secrets\` للرمز، وخمس محاولات، وتوقيع فوق قائمة JSON، وسجل بلا رموز ولا أرقام جوال ولا مفاتيح |
| 5 | بلا أي مكتبة: ما لا تثبّته لا يُهاجَم |

**بعض الثغرات، وما يجمعها:**

- **‏\`count\` لم تعرف شيئاً عن الصلاحيات.** أما \`show\` فعرفت، فبدا العمل منتهياً. تسأل مها عن عدد المرتجعات التي فيها كلمة «present»، فتأخذ 1، وتضيع مفاجأة فهد.
- **المنضدة بلا رمز.** كانت \`hand_in(1, None)\` تعطي \`True\`، لأن الرمز في الجدول \`None\` أيضاً. شيئان فارغان متساويان.
- **المبلغ «nan».** ‏\`nan > 30000\` خاطئة، فمرّ من فحص «أكثر مما دُفع».
- **خدمة المخاطر متوقفة.** قال التعليق: «لا توقف المتجر أبداً». هذا قرار عن المال، ولم يسأل أحد هدى.
- **«نعم» بعد أن دُفع المال.** عادت الحالة من \`done\` إلى \`yes\`، فدُفع المرتجع نفسه مرتين.
- **البحث عن O'Brien.** عميل صادق هو من وجد ثغرة SQL. انظر إلى بلاغات الأخطاء الغريبة بعين اليوم الأول.

**وماذا وجدت الأداة؟** ‏\`ruff check --select S\` تذكر ثلاثة أسطر في النسخة الأولى: سطران فيهما SQL، و\`random\`. ولا تقول شيئاً عن الصلاحيات والمال والملفات والسجل. وفي حلنا ما زالت تذكر سطرين، مع أنهما آمنان: لا يُلصق فيهما إلا نصوص ثابتة منا. الأداة سريعة ولا تنام. لكنها لا تعرف من هي مها.

**وماذا ليس فيه؟** الصور تُحفظ كما جاءت، وفي داخلها المكان الذي التُقطت فيه. في اليوم الثالث كتبناها من جديد بـ Pillow، وفي متجر حقيقي افعل ذلك هنا أيضاً. والمكتب لا يعدّ كم مرة يسأل شخص. ومفتاح الروابط نص عادي يجب أن يحفظه أحد. اكتب هذه الأشياء في \`DOOR.md\` تحت «معروف ولم يُحل»، ومعها اسم وتاريخ.

**إذا كان حلك مختلفاً** والتجارب العشر خضراء، فهو جيد بالقدر نفسه. انظر مرة أخرى إذا كان \`who\` يُقارن في أكثر من خمسة أماكن: عندها لا يوجد باب واحد بعد.`,
`Our solution is about 270 lines, and the first version had about 180. All ten trials are green. Most of what came in addition is not a list of checks, but five short functions through which everything passes.

**Where is the week in it?**

| The day | In the solution |
|---|---|
| 1 | \`_rule\` is the only place that knows who may see what. \`show\`, \`search\`, \`count\`, \`photo\` and \`label\` all ask it, and a role that nobody knows gets nothing |
| 2 | values travel apart from the SQL, \`SORTS\` is a list of what is allowed, \`letter\` replaces four words and nothing else, and \`cell\` tames formulas |
| 3 | we choose the name of each file, the first bytes say what it is, and \`add_papers\` counts what comes out of the zip |
| 4 | \`secrets\` for the code, five tries, a signature over a JSON list, and a log without codes, telephone numbers and keys |
| 5 | no library at all: what you do not install cannot be attacked |

**A few of the holes, and what they have in common:**

- **\`count\` knew nothing about rights.** \`show\` did, and so it looked as if the job was done. Maha asks for the number of returns with “present” in them, gets a 1, and the surprise of Fahad is gone.
- **The counter with no code at all.** \`hand_in(1, None)\` was \`True\`, as the code in the table was \`None\` too. Two empty things are equal.
- **The amount “nan”.** \`nan > 30000\` is false, so the check “more than was paid” let it pass.
- **The risk service is down.** The comment said “never stop the shop”. This is a decision about money, and nobody had asked Huda.
- **A yes after the money was paid.** The state went from \`done\` back to \`yes\`, and the same return was paid twice.
- **The search for O'Brien.** It was an honest customer who found the hole in the SQL. Look at strange error reports with the eyes of day one.

**What did the tool find?** \`ruff check --select S\` names three lines in the first version: two with SQL, and \`random\`. It says nothing about rights, money, files, or the log. And in our solution it still names two lines, although they are safe: only our own fixed texts are glued in there. A tool is quick and always awake. It does not know who Maha is.

**What is not in it?** Photos are kept as they came, with the place where they were taken inside. On day three we wrote them again with Pillow, and for a real shop you should do that here too. The desk does not count how often somebody asks. And the key for the links is a plain text that somebody has to keep safe. Write such things into \`DOOR.md\` under “known, and not solved”, with a name and a date.

**If yours is different** and all ten trials are green, it is as good. Look again if \`who\` is compared at more than five places: then there is no single door yet.`),
  solutionCode: `# returns.py — the returns desk of the shop, repaired. Only the standard library.
import csv
import hashlib
import hmac
import io
import json
import logging
import re
import secrets
import sqlite3
import time
import zipfile
from pathlib import Path

log = logging.getLogger("returns")
PHOTO, PHOTOS, PAPER, PAPERS, BOX = 200_000, 5, 300_000, 10, 1_000_000
ENDINGS = {b"\\xff\\xd8\\xff": ".jpg", b"\\x89PNG\\r\\n\\x1a\\n": ".png"}
SORTS = {"number": "r.number", "amount": "r.amount", "state": "r.state"}
TABLES = """
CREATE TABLE people (id TEXT PRIMARY KEY, name TEXT, phone TEXT, role TEXT, branch TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, person TEXT, branch TEXT, total INTEGER);
CREATE TABLE returns (number INTEGER PRIMARY KEY, order_id INTEGER, person TEXT, branch TEXT, reason TEXT,
                      amount INTEGER, state TEXT DEFAULT 'open', code TEXT, tries INTEGER DEFAULT 0);
CREATE TABLE files (stored TEXT PRIMARY KEY, number INTEGER, kind TEXT, original TEXT);
"""


class No(Exception):
    """The answer is no. This text may be shown to anybody."""


def money(halalas):
    return f"{halalas // 100}.{halalas % 100:02}"


def read_money(text):
    if not isinstance(text, str) or not re.fullmatch(r"[0-9]{1,7}(\\.[0-9]{1,2})?", text):
        raise No("write the amount like 45.50")
    whole, _, rest = text.partition(".")
    return int(whole) * 100 + int(rest.ljust(2, "0"))


def cell(value):
    """A sheet takes a text that begins like this for a formula."""
    text = str(value)
    return "'" + text if text.startswith(("=", "+", "-", "@", "\\t", "\\r", "\\n")) else text


class Desk:
    def __init__(self, folder, key, courier_key, courier, risk, now=time.time, shop="The shop"):
        self.folder, self.key, self.courier_key = Path(folder), key.encode(), courier_key
        self.courier, self.risk, self.now, self.shop = courier, risk, now, shop
        self.folder.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(":memory:", autocommit=True)
        self.db.row_factory = sqlite3.Row
        self.db.executescript(TABLES)

    # ----- our own side: nobody from outside gets here -----
    def add_person(self, id, name, phone, role="customer", branch=None):
        self.db.execute("INSERT INTO people VALUES (?, ?, ?, ?, ?)", (id, name, phone, role, branch))

    def add_order(self, id, person, branch, total):
        self.db.execute("INSERT INTO orders VALUES (?, ?, ?, ?)", (id, person, branch, total))

    # ----- the one place that knows who may see what -----
    def _person(self, who):
        person = self.db.execute("SELECT * FROM people WHERE id = ?", (who,)).fetchone()
        if person is None or person["role"] not in ("customer", "staff", "manager"):
            raise No("please sign in")
        return person

    def _rule(self, who):
        person = self._person(who)
        if person["role"] == "manager":
            return "1", []
        if person["role"] == "staff":
            return "(r.branch = ? OR r.person = ?)", [person["branch"], who]
        return "r.person = ?", [who]

    def _get(self, who, number):
        rule, values = self._rule(who)
        row = self.db.execute(f"SELECT r.* FROM returns r WHERE r.number = ? AND {rule}", [number, *values]).fetchone()
        if row is None:
            raise No("there is no such return")
        return row

    def _own(self, who, number):
        row = self._get(who, number)
        if row["person"] != who:
            raise No("only the customer can do this")
        return row

    def _staff(self, who, number):
        row = self._get(who, number)
        if self._person(who)["role"] == "customer" or row["person"] == who:
            raise No("only the staff can do this, and not for a return of their own")
        return row

    def _manager(self, who):
        if self._person(who)["role"] != "manager":
            raise No("only a manager can do this")

    def _note(self, what, who, **more):
        log.info("%s", json.dumps({"what": what, "who": who, **more}))      # one line, whatever is in it

    # ----- returns -----
    def open(self, who, order, reason, amount):
        self._person(who)
        row = self.db.execute("SELECT * FROM orders WHERE id = ? AND person = ?", (order, who)).fetchone()
        if row is None:
            raise No("there is no such order")
        amount = read_money(amount)
        if not isinstance(reason, str) or len(reason) > 500:
            raise No("the reason is too long")
        before = self.db.execute("SELECT coalesce(sum(amount), 0) FROM returns WHERE order_id = ? AND state != 'no'",
                                 (row["id"],)).fetchone()[0]
        if not 0 < amount <= row["total"] - before:
            raise No("this is not a part of what was paid")
        number = self.db.execute("INSERT INTO returns (order_id, person, branch, reason, amount) VALUES (?, ?, ?, ?, ?)",
                                 (row["id"], who, row["branch"], reason, amount)).lastrowid
        self._note("opened", who, number=number, amount=amount)
        return number

    def _show(self, row):
        return {"number": row["number"], "order": row["order_id"], "reason": row["reason"],
                "amount": money(row["amount"]), "state": row["state"]}

    def show(self, who, number):
        return self._show(self._get(who, number))

    def _find(self, who, text, what, order=""):
        rule, values = self._rule(who)
        return self.db.execute(f"SELECT {what} FROM returns r WHERE {rule} AND instr(lower(r.reason), lower(?)) > 0 {order}",
                               [*values, text])

    def search(self, who, text="", sort="number", down=False):
        if sort not in SORTS:
            raise No("this cannot be sorted")
        rows = self._find(who, text, "r.*", f"ORDER BY {SORTS[sort]} {'DESC' if down else 'ASC'}, r.number")
        return [self._show(row) for row in rows]

    def count(self, who, text=""):
        return self._find(who, text, "count(*)").fetchone()[0]

    def decide(self, who, number, yes):
        row = self._staff(who, number)
        if row["state"] != "open":
            raise No("this was decided already")
        if yes and row["amount"] > 50_000:
            try:
                risk = float(self.risk(row["person"]))
            except Exception as error:
                log.error("the risk service gave no answer for return %d: %s", row["number"], type(error).__name__)
                raise No("this cannot be decided now, please try later") from None
            if not 0 <= risk < 0.5:
                raise No("a manager has to call the customer first")
        self.db.execute("UPDATE returns SET state = ? WHERE number = ?", ("yes" if yes else "no", row["number"]))
        self._note("decided", who, number=row["number"], yes=bool(yes))

    # ----- files: we choose the name, and the table knows whose it is -----
    def _keep(self, number, kind, ending, original, data):
        stored = secrets.token_hex(16) + ending
        (self.folder / stored).write_bytes(data)
        self.db.execute("INSERT INTO files VALUES (?, ?, ?, ?)", (stored, number, kind, str(original)[:200]))
        return stored

    def _kept(self, number, kind):
        return self.db.execute("SELECT count(*) FROM files WHERE number = ? AND kind = ?", (number, kind)).fetchone()[0]

    def add_photo(self, who, number, name, data):
        number = self._own(who, number)["number"]
        ending = next((ending for first, ending in ENDINGS.items() if data.startswith(first)), None)
        if ending is None:
            raise No("only JPEG and PNG")
        if len(data) > PHOTO or self._kept(number, "photo") >= PHOTOS:
            raise No("this is too much")
        return self._keep(number, "photo", ending, name, data)

    def add_papers(self, who, number, data):
        number = self._own(who, number)["number"]
        papers, left = [], BOX
        try:
            with zipfile.ZipFile(io.BytesIO(data)) as box:
                files = [info for info in box.infolist() if not info.is_dir()]
                if len(files) + self._kept(number, "paper") > PAPERS:
                    raise No("this is too much")
                for info in files:
                    with box.open(info) as file:
                        paper = file.read(min(PAPER, left) + 1)         # count what comes out, and not what it says
                    left -= len(paper)
                    if len(paper) > PAPER or left < 0:
                        raise No("this is too much")
                    if not paper.startswith(b"%PDF-"):
                        raise No("only PDF")
                    papers.append((info.filename, paper))
        except (zipfile.BadZipFile, RuntimeError, NotImplementedError, EOFError, OSError, ValueError):
            raise No("this file cannot be read") from None
        return [self._keep(number, "paper", ".pdf", name, paper) for name, paper in papers]

    def _file(self, number, stored):
        row = self.db.execute("SELECT stored FROM files WHERE number = ? AND stored = ?", (number, stored)).fetchone()
        if row is None:
            raise No("there is no such file")
        return (self.folder / row["stored"]).read_bytes()

    def photo(self, who, number, stored):
        return self._file(self._get(who, number)["number"], stored)

    # ----- a link for one file, and for some hours -----
    def _sign(self, number, stored, until):
        return hmac.new(self.key, json.dumps(["file", number, stored, until]).encode(), hashlib.sha256).hexdigest()

    def link(self, who, number, stored, hours=24):
        self.photo(who, number, stored)
        until = int(self.now() + min(hours, 24 * 7) * 3600)
        return f"{number}/{stored}/{until}/{self._sign(int(number), stored, until)}"

    def open_link(self, link):
        parts = re.fullmatch(r"([0-9]{1,15})/([0-9a-f]{32}\\.[a-z]{3})/([0-9]{1,15})/([0-9a-f]{64})", link)
        if not parts:
            raise No("this link does not work")
        number, stored, until = int(parts[1]), parts[2], int(parts[3])
        if not hmac.compare_digest(self._sign(number, stored, until), parts[4]) or self.now() > until:
            raise No("this link does not work")
        return self._file(number, stored)

    # ----- the code for the counter -----
    def code(self, who, number):
        row = self._own(who, number)
        if row["state"] != "yes":
            raise No("there is no code yet")
        code = f"{secrets.randbelow(1_000_000):06}"
        self.db.execute("UPDATE returns SET code = ?, tries = 5 WHERE number = ?", (code, row["number"]))
        self._note("code", who, number=row["number"])
        return code

    def hand_in(self, number, code):
        row = self.db.execute("SELECT * FROM returns WHERE number = ? AND state = 'yes' AND tries > 0", (number,)).fetchone()
        if row is None:
            return False
        self.db.execute("UPDATE returns SET tries = tries - 1 WHERE number = ?", (row["number"],))
        if not hmac.compare_digest(row["code"].encode(), str(code).encode()):
            return False
        self.db.execute("UPDATE returns SET state = 'done', code = NULL, tries = 0 WHERE number = ?", (row["number"],))
        self._note("handed in", "counter", number=row["number"])
        return True

    # ----- what leaves the house -----
    def export(self, who):
        self._manager(who)
        out = io.StringIO()
        sheet = csv.writer(out)
        sheet.writerow(["number", "customer", "reason", "amount", "state"])
        for row in self.db.execute("SELECT r.*, p.name FROM returns r JOIN people p ON p.id = r.person ORDER BY r.number"):
            sheet.writerow([row["number"], cell(row["name"]), cell(row["reason"]), money(row["amount"]), row["state"]])
        return out.getvalue()

    def letter(self, who, number, template):
        self._manager(who)
        row = self._get(who, number)
        values = {"name": self._person(row["person"])["name"], "number": str(row["number"]),
                  "amount": money(row["amount"]), "shop": self.shop}
        return re.sub(r"\\{(\\w+)\\}", lambda found: values.get(found[1], found[0]), template)

    def label(self, who, number):
        row = self._staff(who, number)
        try:
            return self.courier(f"https://courier.example/labels/{row['number']}", {"Authorization": f"Bearer {self.courier_key}"})
        except Exception as error:
            log.error("the courier gave no label for return %d: %s", row["number"], type(error).__name__)
            raise No("the courier does not answer, please try later") from None`,
  pitfalls: [
    B('كتبت فحص الصلاحيات في `show`، ثم نسخته إلى ست دوال. ونُسيت السابعة، وهي `count`. اجعل الطريق الوحيد إلى الصف يمر من الفحص، فلا يبقى ما يُنسى.',
      'You wrote the check of rights into `show`, and copied it into six functions. The seventh was forgotten, and that was `count`. Make the only way to a row go through the check, and there is nothing left to forget.'),
    B('منعت الفاصلة العليا في البحث، فردّت كل هجمات SQL، ومعها O’Brien. المشكلة ليست الحرف، بل أنه لُصق بالأمر. ضع `?`، واترك الناس يكتبون ما يريدون.',
      'You forbade the apostrophe in the search. All attacks with SQL were refused, and O’Brien as well. The letter is not the problem, but that it was glued to a command. Use `?`, and let people write what they like.'),
    B('لففت كل دالة بـ `except Exception: raise No(...)`، فاخضرّت التجارب. الآن يبدو كل خطأ حقيقي في برنامجك رفضاً عادياً، ولا يعرف به أحد. امسك ما تتوقعه فقط، واكتب الباقي في السجل.',
      'You put `except Exception: raise No(...)` around each function, and the trials went green. Now each real mistake in your program looks like a usual no, and nobody learns of it. Only catch what you expect, and write the rest into the log.'),
    B('75 من 75، فكتبت لهدى «المكتب آمن». عندك باب يرد 75 هجوماً معروفاً. اكتب ما فُحص، وما لم يُفحص، ومن يُتصل به في الثامنة مساءً.',
      '75 of 75, so you wrote to Huda: “the desk is safe”. What you have is a door that refuses 75 known attacks. Write what was checked, what was not, and whom to call at eight in the evening.')
  ],
  test: [
    Q(B('ماذا تكتب أولاً حين تفحص برنامجاً بعين من يريد الأذى؟', 'What do you write down first when you look at a program with the eyes of somebody who means harm?'), [
      B('ماذا يأتي من الخارج، وما له قيمة', 'what comes from outside, and what has value'),
      B('قائمة بكل الدوال وعدد أسطرها', 'a list of all functions and how long they are'),
      B('أسماء المكتبات التي يستعملها', 'the names of the libraries that it uses'),
      B('الأخطاء التي وجدتها الأداة الآلية', 'the mistakes that the automatic tool has found')
    ], B('هجوم هو طريق بين الاثنين. من يبدأ بالدوال يقرأ ما كُتب، ولا يرى ما يمكن أن يصل إليه.', 'An attack is a way from one to the other. Whoever begins with the functions reads what was written, and not what can get there.')),
    T(B('مها تسأل عن الطلبات. كم صفاً ليس لها يعود؟ اكتب ما يطبعه الكود.\n\n```python\nrows = [(1, "reem"), (2, "maha"), (3, "fahad"), (4, "maha")]\nanswer = [row for row in rows if row[0] >= 2]      # nobody asked whose they are\nprint(sum(owner != "maha" for _, owner in answer))\n```', 'Maha asks for orders. How many rows come back that do not belong to Maha? Write what the code prints.\n\n```python\nrows = [(1, "reem"), (2, "maha"), (3, "fahad"), (4, "maha")]\nanswer = [row for row in rows if row[0] >= 2]      # nobody asked whose they are\nprint(sum(owner != "maha" for _, owner in answer))\n```'), ['1'], B('السؤال كان عن الأرقام، لا عن صاحبها. الشرط `owner == who` يجب أن يكون في السؤال نفسه.', 'The question was about numbers, and not about whose they are. The condition `owner == who` has to be in the question itself.'), {}),
    Q(B('طلب موجود لكنه لشخص آخر. بماذا تجيب؟', 'An order is there, but it belongs to somebody else. What do you answer?'), [
      B('الجواب نفسه كطلب غير موجود', 'the same as for an order that does not exist'),
      B('«هذا الطلب ليس لك»', '“this order is not yours”'),
      B('403 مع اسم صاحب الطلب', '403 with the name of its owner'),
      B('قائمة فارغة ومعها الرقم 200', 'an empty list with 200, as if all had gone well')
    ], B('«ليس لك» تقول إنه موجود. من يجرّب كل الأرقام يعرف كم طلباً عندك، وأين.', '“Not yours” says that it is there. Whoever tries all numbers learns how many orders you have, and where.')),
    Q(B('أضاف زميل مساراً جديداً ونسي الصلاحيات. ما الذي يجعل هذا غير خطير؟', 'A colleague adds a new route and forgets the rights. What makes this harmless?'), [
      B('أن يكون الرفض هو العادة', 'that the answer is no unless it is allowed'),
      B('تعليق واضح في أول الملف', 'a clear comment at the top of the file'),
      B('أن يكون اسم المسار صعباً', 'that the name of the route is hard to guess'),
      B('مراجعة أمنية مرة في السنة', 'a review of security once a year')
    ], B('مسار منسي يرد على الجميع بلا. يشتكي الموظفون في اليوم الأول، ولا يكتشفه غريب في الشهر الثالث.', 'A forgotten route says no to everybody. The staff complain on the first day, and no stranger finds it in the third month.')),
    T(B('خدمة الصلاحيات متوقفة. ماذا يطبع الكود؟\n\n```python\ndef may(who):\n    try:\n        return ask_service(who)\n    except Exception:\n        return False\nprint(may("huda"))\n```', 'The service for rights is down. What does the code print?\n\n```python\ndef may(who):\n    try:\n        return ask_service(who)\n    except Exception:\n        return False\nprint(may("huda"))\n```'), ['False'], B('حتى هدى تنتظر. هذا مزعج ساعة، أما `return True` فيفتح كل شيء لكل الناس في الساعة نفسها.', 'Even Huda has to wait. That is a nuisance for an hour, while `return True` opens everything to everybody in the same hour.'), { cs: 1 }),
    O(B('رتّب الأخطار: أي صف تعالجه أولاً؟', 'Put the risks in order: which do you deal with first?'), [
      B('كل عميل يرى فواتير غيره، بتغيير رقم', 'each customer sees the bills of others by changing a number'),
      B('موظف يستطيع تصدير كل أرقام الجوال', 'one of the staff can export all telephone numbers'),
      B('رسالة خطأ تُظهر رقم إصدار الخادم', 'an error shows the version of the server'),
      B('لون صفحة الدخول يختلف بين متصفحين', 'the sign-in page has another colour in one browser')
    ], B('كم هو سهل، وكم يضيع؟ الأول يفعله أي شخص ويصيب الجميع. والأخير ليس خطراً أصلاً.', 'How easy is it, and how much is lost? Anybody can do the first, and it hits everybody. And the last is no risk at all.')),
    Q(B('أين يصير نص العميل أمراً؟', 'At which place does the text of a customer become a command?'), [
      B('حين يُلصق بأمر يقرؤه برنامج آخر', 'when it is glued to a command that another program reads'),
      B('حين يصل من الشبكة بلا أي تشفير في الطريق', 'when it arrives from the network, with no encryption on its way'),
      B('حين يُحفظ في قاعدة البيانات', 'when it is stored in the database'),
      B('حين يكون فيه حرف غير إنجليزي', 'when it has a letter that is not English')
    ], B('النص نفسه بريء. SQL وshell وHTML وExcel تقرؤه كل واحدة بقواعدها، فافصله عنها أو اكتبه بطريقتها.', 'The text itself is harmless. SQL, a shell, HTML and Excel each read it by their own rules, so keep it apart or write it in their way.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE o (who TEXT)")\ndb.executemany("INSERT INTO o VALUES (?)", [("reem",), ("maha",), ("fahad",)])\nname = "x\' OR \'1\'=\'1"\nprint(len(db.execute(f"SELECT * FROM o WHERE who = \'{name}\'").fetchall()))\n```', 'Write what the code prints.\n\n```python\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE o (who TEXT)")\ndb.executemany("INSERT INTO o VALUES (?)", [("reem",), ("maha",), ("fahad",)])\nname = "x\' OR \'1\'=\'1"\nprint(len(db.execute(f"SELECT * FROM o WHERE who = \'{name}\'").fetchall()))\n```'), ['3'], B('صار الشرط: `who = \'x\' OR \'1\'=\'1\'`، وهو صحيح لكل صف. مع `?` يكون الجواب 0.', 'The condition became `who = \'x\' OR \'1\'=\'1\'`, which is true for each row. With `?` the answer is 0.'), {}),
    Q(B('تريد الترتيب بعمود يختاره العميل. كيف؟', 'You want to sort by a column that the customer chooses. How?'), [
      B('قاموس من الأسماء المسموحة إلى الأعمدة', 'a dictionary from allowed names to columns'),
      B('`ORDER BY ?` مع القيمة', '`ORDER BY ?` with the value'),
      B('‏f-string بعد حذف الفواصل العليا', 'an f-string, after taking out apostrophes'),
      B('‏f-string عادية، فاسم العمود ليس فيه خطر', 'an f-string as usual, as the name of a column is harmless')
    ], B('مع `?` يصير اسم العمود نصاً ثابتاً، فلا يترتب شيء. والاسم ليس قيمة، فخذه من قائمتك أنت.', 'With `?` the name becomes a fixed text, and nothing gets sorted. A name is no value, so take it from a list of your own.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nimport shlex\nname = "a.jpg; rm -rf x"\nprint(len(shlex.split(f"convert {shlex.quote(name)} b.png")))\n```', 'Write what the code prints.\n\n```python\nimport shlex\nname = "a.jpg; rm -rf x"\nprint(len(shlex.split(f"convert {shlex.quote(name)} b.png")))\n```'), ['3'], B('البرنامج، واسم واحد فيه مسافات وفاصلة منقوطة، واسم الناتج. والأفضل قائمة لـ `subprocess.run` بلا shell.', 'The program, one name with spaces and a semicolon in it, and the name of the result. Better still is a list for `subprocess.run`, with no shell.'), {}),
    Q(B('اسم الملف يبدأ بشرطة: `-delete.jpg`. ما الخطر مع قائمة بلا shell؟', 'A file name begins with a dash: `-delete.jpg`. What is the danger with a list and no shell?'), [
      B('يقرؤه البرنامج الآخر كخيار', 'the other program reads it as an option'),
      B('لا خطر أبداً، فلا يوجد shell يقرؤه', 'there is none at all, as no shell ever reads it'),
      B('ترفضه Python قبل التشغيل', 'Python refuses it before the start'),
      B('يُقسم الاسم عند الشرطة', 'the name is split at the dash')
    ], B('القائمة تمنع تقسيم النص، ولا تمنع أن يكون له معنى. ضع `--` قبله، أو `./`، أو اختر الاسم أنت.', 'The list stops a text from being split, and not from having a meaning. Put `--` or `./` in front of it, or choose the name yourself.')),
    Q(B('لماذا لا تُقرأ بيانات من الخارج بـ `pickle`؟', 'Why are data from outside never read with `pickle`?'), [
      B('القراءة نفسها تشغّل كوداً', 'reading them already runs code'),
      B('الملف أكبر من JSON بكثير', 'the file is much larger than JSON'),
      B('تضيع فيه الحروف العربية', 'Arabic letters get lost in it'),
      B('لا تقرؤه إلا نسخة Python نفسها', 'only the same version of Python reads it')
    ], B('لا ينفع أن تفحص بعد القراءة، فقد حدث كل شيء. استعمل JSON ونموذجاً يفحص الشكل.', 'Checking after reading does not help, as all has happened by then. Use JSON, and a model that checks the form.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nimport html\nprint(html.escape("<b>"))\n```', 'Write what the code prints.\n\n```python\nimport html\nprint(html.escape("<b>"))\n```'), ['&lt;b&gt;'], B('المتصفح يعرض الحروف ولا ينفذها. وقوالب Jinja تفعل ذلك وحدها إذا كان `autoescape` مشغلاً.', 'The browser shows the characters and does not act on them. Jinja templates do it by themselves if `autoescape` is on.'), { cs: 1 }),
    Q(B('حجم الملف بعد الفك مكتوب داخل ملف zip. لماذا لا يكفي؟', 'The unpacked size is written inside of a zip file. Why is that not enough?'), [
      B('كتبه من أرسل الملف', 'the sender of the file wrote it'),
      B('يُحسب بالكيلوبايت فقط', 'it is only in kilobytes'),
      B('يوجد في آخر ملف فقط', 'only the last file has one'),
      B('يتغير بعد كل فتح', 'it changes each time it is opened')
    ], B('عدّ أنت ما يخرج، قطعة بعد قطعة، وتوقف عند الحد. ما يقوله المرسل ليس قياساً.', 'Count what comes out yourself, piece by piece, and stop at the limit. What the sender says is no measurement.')),
    T(B('هل يبقى الملف داخل المجلد؟ اكتب ما يطبعه الكود.\n\n```python\nfrom pathlib import PurePosixPath\nimport posixpath\nplace = posixpath.normpath("/shop/photos/" + "../photos-old/a.jpg")\nprint(PurePosixPath(place).is_relative_to("/shop/photos"))\n```', 'Does the file stay in the folder? Write what the code prints.\n\n```python\nfrom pathlib import PurePosixPath\nimport posixpath\nplace = posixpath.normpath("/shop/photos/" + "../photos-old/a.jpg")\nprint(PurePosixPath(place).is_relative_to("/shop/photos"))\n```'), ['False'], B('والفحص بـ `startswith("/shop/photos")` كان سيقول نعم، لأن `photos-old` تبدأ بالحروف نفسها.', 'A check with `startswith("/shop/photos")` would have said yes, as `photos-old` begins with the same letters.'), { cs: 1 }),
    Q(B('ما أقوى طريقة ضد أسماء ملفات مثل `../../x`؟', 'What is the strongest way against file names like `../../x`?'), [
      B('نختار نحن اسماً عشوائياً', 'we choose a random name ourselves'),
      B('نحذف كل `../` من الاسم قبل الحفظ', 'we take each `../` out of the name'),
      B('نرفض ما فيه نقطتان', 'we refuse what has two dots'),
      B('نقصّ الاسم إلى 20 حرفاً', 'we cut the name to 20 letters')
    ], B('بعد الحذف تصير `....//` هي `../`. والاسم الأصلي يبقى في الجدول، للعرض فقط.', 'After taking it out, `....//` becomes `../`. The first name stays in the table, and is only for showing.')),
    T(B('ماذا يقول الملف عن نفسه؟ اكتب ما يطبعه الكود.\n\n```python\ndata, name = b"<html><script>", "me.jpg"\nprint(data.startswith(b"\\xff\\xd8\\xff"), name.endswith(".jpg"))\n```', 'What does the file say about itself? Write what the code prints.\n\n```python\ndata, name = b"<html><script>", "me.jpg"\nprint(data.startswith(b"\\xff\\xd8\\xff"), name.endswith(".jpg"))\n```'), ['False True'], B('الاسم يقول صورة، والبداية تقول لا. لا تصدّق الاسم، ولا `Content-Type`.', 'The name says picture, and the beginning says no. Do not believe the name, and not the `Content-Type` either.'), { cs: 1 }),
    Q(B('البداية صحيحة: ملف JPEG حقيقي. لماذا نكتب الصورة من جديد؟', 'The beginning is right: it is a real JPEG. Why do we write the picture again?'), [
      B('لنتخلص مما معها، كالمكان وكود مخفي', 'to lose what came with it: the place, hidden code'),
      B('لأن JPEG لا يُعرض في كل متصفح', 'because not each browser shows a JPEG'),
      B('ليصير اسمها عشوائياً', 'so that its name becomes a random one'),
      B('لأن البداية قد تتغير أثناء رفع الملف', 'because the beginning of a file may change while it is sent')
    ], B('صورة من الهاتف تحمل غالباً بيت صاحبها. وبعد إعادة الكتابة تبقى النقاط الملونة فقط.', 'A photo from a phone often carries the home of its owner. After writing it again only the coloured points are left.')),
    Q(B('خدمتك تجلب صورة من رابط يكتبه العميل. ماذا تفحص؟', 'Your service fetches a picture from a link that a customer types. What do you check?'), [
      B('العنوان الذي يصل إليه الاسم، وكل تحويل', 'the address behind the name, and each redirect'),
      B('أن الرابط يبدأ بـ `https://`', 'that the link begins with `https://`'),
      B('أن الرابط ينتهي بـ `.jpg`', 'that the link ends with `.jpg`'),
      B('أن `localhost` و`127.0.0.1` ليسا في نصه', 'that `localhost` and `127.0.0.1` are not in its text')
    ], B('اسم عادي قد يشير إلى 127.0.0.1 أو إلى خدمة داخلية، وقد يأتي ذلك في التحويل الثاني.', 'A usual name can point to 127.0.0.1 or to a service inside, and that may come with the second redirect.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nimport ipaddress\nfound = ["10.0.0.5", "127.0.0.1", "169.254.169.254", "8.8.8.8"]\nprint([a for a in found if ipaddress.ip_address(a).is_global])\n```', 'Write what the code prints.\n\n```python\nimport ipaddress\nfound = ["10.0.0.5", "127.0.0.1", "169.254.169.254", "8.8.8.8"]\nprint([a for a in found if ipaddress.ip_address(a).is_global])\n```'), ['[\'8.8.8.8\']'], B('الثلاثة الأولى لا توجد إلا في الداخل. والثالث هو المكان الذي تعطي فيه السحابة مفاتيحها.', 'The first three only exist inside. And the third is the place where a cloud hands out its keys.'), { sp: 0 }),
    T(B('المبلغ الذي أرسله العميل هو “nan”. اكتب ما يطبعه الكود.\n\n```python\namount = float("nan")\nprint(amount > 300, amount <= 0)\n```', 'The amount that the customer sent is “nan”. Write what the code prints.\n\n```python\namount = float("nan")\nprint(amount > 300, amount <= 0)\n```'), ['False False'], B('لا هو أكبر من الحد ولا أصغر من الصفر، فيمر من الفحصين. اسأل عما هو مسموح: `0 < amount <= 300`.', 'It is neither above the limit nor below zero, so it passes both checks. Ask for what is allowed: `0 < amount <= 300`.'), { cs: 1 }),
    Q(B('أين لا ينظر أحد حين يبحث عن سر تسرّب؟', 'At which place does nobody look for a secret that has leaked?'), [
      B('في نص خطأ فيه العنوان كاملاً', 'in the text of an error with the whole address'),
      B('في ملف `.env` على الخادم', 'in the `.env` file on the server'),
      B('في خزنة الأسرار نفسها', 'in the store for secrets itself'),
      B('في صفحة الإعدادات عند شركة التوصيل', 'on the page with the settings of our account at the courier')
    ], B('الأماكن الثلاثة الأخرى هي بيته. أما الخطأ فيذهب إلى السجل، وإلى لقطة الشاشة، وإلى المحادثة.', 'The other three are its home. An error goes into the log, into a screenshot, and into a chat.')),
    T(B('عدّاد على الرمز: خمس محاولات. كم رمزاً يجرّب من عنده 300 عنوان؟ اكتب ما يطبعه الكود.\n\n```python\nleft, tried = 5, 0\nfor address in range(300):\n    for _ in range(5):\n        if left:\n            left, tried = left - 1, tried + 1\nprint(tried)\n```', 'The counter is on the code: five tries. How many can somebody with 300 addresses try? Write what the code prints.\n\n```python\nleft, tried = 5, 0\nfor address in range(300):\n    for _ in range(5):\n        if left:\n            left, tried = left - 1, tried + 1\nprint(tried)\n```'), ['5'], B('عدّاد على العنوان كان سيسمح بـ 1,500 محاولة. العناوين رخيصة، والرمز واحد.', 'A counter on the address would have allowed 1,500. Addresses are cheap, and there is only one code.'), {}),
    Q(B('كناري في الاختبار: ما هو؟', 'What is a canary in a test?'), [
      B('قيمة معروفة نبحث عنها حيث لا يجب أن تكون', 'a known value that we look for where it must not be'),
      B('مفتاح حقيقي نجرّب به الخدمة', 'a real key that we try the service with'),
      B('اختبار يعمل قبل كل الاختبارات', 'a test that runs before all other tests'),
      B('نسخة جديدة من الخدمة يراها عدد قليل أولاً', 'a new version of the service that only a few people see first')
    ], B('لا تعرف كل الطرق التي يخرج منها سر. لكن إذا ظهر الكناري في السجل، فهناك طريق.', 'You do not know all the ways by which a secret leaves. But if the canary shows up in the log, there is one.')),
    Q(B('تبدّل مفتاحاً مسروقاً. ماذا تقبل؟', 'You change a key that was stolen. What do you accept?'), [
      B('طلبات مرفوضة بضع دقائق', 'refused requests for some minutes'),
      B('أن يعمل القديم حتى الصباح', 'that the old one works until morning'),
      B('مفتاحين معاً مدة أسبوع', 'both keys for a week'),
      B('أن يبقى القديم للطوارئ', 'that the old one stays for emergencies')
    ], B('في التبديل العادي يعمل الاثنان معاً مدة. أما المسروق، فكل دقيقة له هي دقيقة لغيرك.', 'In a usual change both work for a while. But each minute of a stolen key is a minute for somebody else.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nimport json\nsign = lambda *parts: json.dumps(parts)\nprint(sign(104, 11) == sign(1041, 1), f"{104}{11}" == f"{1041}{1}")\n```', 'Write what the code prints.\n\n```python\nimport json\nsign = lambda *parts: json.dumps(parts)\nprint(sign(104, 11) == sign(1041, 1), f"{104}{11}" == f"{1041}{1}")\n```'), ['False True'], B('القائمة تحفظ أين ينتهي كل جزء. والملصوق ينساه، فيصير توقيع فاتورة توقيعاً لأخرى.', 'A list keeps where each part ends. What is glued forgets it, so the signature for one bill is one for another as well.'), { cs: 1 }),
    Q(B('أي معلومة **لا** تحتاج إلى تشفير، بل إلى شيء أبسط؟', 'Which piece of information needs no encryption, but something simpler?'), [
      B('رقم بطاقة لا نستعمله: لا نحفظه', 'a card number that we never use: do not keep it'),
      B('مفتاح شركة التوصيل لكل فرع', 'the key of the courier for each branch'),
      B('كلمة مرور البريد الذي نرسل منه', 'the password of the mailbox we send from'),
      B('رمز الدخول إلى خدمة الفواتير', 'the token for the service that sends our bills')
    ], B('ما ليس عندك لا يُسرق منك. والثلاثة الأخرى يجب أن تُقرأ من جديد كل يوم.', 'What you do not have cannot be stolen from you. The other three have to be read again each day.')),
    O(B('مفتاح في مستودع عام. رتّب الساعة الأولى:', 'A key is in a public repository. Put the first hour in order.'), [
      B('اكتب الوقت', 'write down the time'),
      B('أنهِ المفتاح عند من أصدره', 'end the key at the place that gave it out'),
      B('ضع الجديد وتأكد أن الخدمة تعمل', 'put in the new one, and make sure the service works'),
      B('اقرأ ماذا حدث بالقديم منذ التسرب', 'read what was done with the old one since the leak'),
      B('نظّف المستودع، وأصلح الباب', 'clean up the repository, and repair the door')
    ], B('التنظيف آخراً: المفتاح الميت لا يضر في التاريخ، والحي يضر ولو حذفت الملف.', 'Cleaning up comes last: a dead key does no harm in the history, and a living one does even if you delete the file.')),
    Q(B('أي تثبيت يشغّل كود صاحب الحزمة فوراً، قبل أي `import`؟', 'Which install runs code of the author at once, before any `import`?'), [
      B('من ملف مصدري `.tar.gz`', 'from a source file, `.tar.gz`'),
      B('من wheel جاهز', 'from a ready wheel'),
      B('من القفل بـ `--locked`', 'from the lock with `--locked`'),
      B('أي تثبيت من PyPI', 'any install from PyPI')
    ], B('الملف المصدري يُبنى عندك. و`no-build = true` تمنع ذلك، ثم تقرر لكل حزمة وحدها.', 'A source file is built on your machine. `no-build = true` stops that, and then you decide for each package.')),
    T(B('الصبر ثلاثة أيام، لكن 2.1 إصلاح أمني. اكتب ما يطبعه الكود.\n\n```python\nreleases = [("1.9", 40), ("2.0", 2), ("2.1", 1)]       # version, age in days\nrepairs = {"2.1"}\nprint([v for v, days in releases if days >= 3 or v in repairs][-1])\n```', 'Three days of patience, but 2.1 is a security repair. Write what the code prints.\n\n```python\nreleases = [("1.9", 40), ("2.0", 2), ("2.1", 1)]       # version, age in days\nrepairs = {"2.1"}\nprint([v for v, days in releases if days >= 3 or v in repairs][-1])\n```'), ['2.1'], B('الصبر ضد المفاجآت، لا ضد الإصلاح. لذلك لإصلاحات الأمان باب، باسم الحزمة وحتى تاريخ.', 'Patience is against surprises, and not against repairs. So repairs of security have a door, for one package and until a date.'), {}),
    Q(B('فحص الثغرات أحمر منذ شهر بسبب ثغرة لا تصل إليكم. ماذا تفعل؟', 'The check for holes has been red for a month, because of one that cannot reach you. What do you do?'), [
      B('استثناء بسبب واسم وتاريخ نهاية', 'an exception with a reason, a name and an end date'),
      B('أوقف الفحص كله حتى يصدر إصلاح لها', 'switch the whole check off until somebody repairs it'),
      B('أتركه أحمر، فالجميع يعرف', 'leave it red, as everybody knows'),
      B('أرفع حد الدرجة إلى 9.9', 'raise the limit for the score to 9.9')
    ], B('الأحمر الدائم يُخفي الثغرة التالية. والتاريخ يعيد السؤال، لأن «لا تصل إلينا» قد يتغير.', 'A check that is always red hides the next hole. And the date brings the question back, as “cannot reach us” may change.')),
    Q(B('لماذا يُثبَّت `actions/checkout` برقم commit، لا بـ `v6`؟', 'Why is `actions/checkout` fixed by a commit, and not by `v6`?'), [
      B('يمكن نقل الوسم إلى كود آخر', 'a tag can be moved to other code'),
      B('رقم commit أسرع في التنزيل', 'a commit downloads faster than a tag'),
      B('الوسوم تنتهي بعد سنة', 'tags end after a year'),
      B('لا يقبل GitHub الوسوم هنا', 'GitHub takes no tags here')
    ], B('من دخل مستودع الأداة ينقل `v6` إلى كوده في ثانية. أما رقم commit فهو بصمة المحتوى. وملف `actions.lock` يحفظه عنك.', 'Whoever gets into the repository of the tool moves `v6` to other code in a second. A commit is the fingerprint of what is in it. And the file `actions.lock` keeps it for you.')),
    T(B('أين تصل حزمة سيئة في مهمة الفحص؟ اكتب ما يطبعه الكود.\n\n```python\nreach = {"check": ["deploy"], "deploy": ["cloud key", "database"], "report": ["database"]}\nfound, todo = set(), ["check"]\nwhile todo:\n    for thing in reach.get(todo.pop(), []):\n        found.add(thing)\n        todo.append(thing)\nprint(sorted(found - set(reach)))\n```', 'How far does a bad package in the check get? Write what the code prints.\n\n```python\nreach = {"check": ["deploy"], "deploy": ["cloud key", "database"], "report": ["database"]}\nfound, todo = set(), ["check"]\nwhile todo:\n    for thing in reach.get(todo.pop(), []):\n        found.add(thing)\n        todo.append(thing)\nprint(sorted(found - set(reach)))\n```'), ['[\'cloud key\', \'database\']'], B('المهمة نفسها بلا أسرار، لكنها تستطيع أن تبدأ النشر. السهم الواحد يكفي ليصل إلى كل شيء.', 'The job has no secrets itself, but it can start the release. One arrow is enough to get to everything.'), { sp: 0 }),
    Q(B('اقترح وكيل برمجي `uv add fastapi-shop-auth`، ولم تسمع بها. ما أول سؤال؟', 'A coding agent suggests `uv add fastapi-shop-auth`, and you have never heard of it. What is the first question?'), [
      B('هل هي موجودة فعلاً، ومنذ متى؟', 'does it really exist, and since when?'),
      B('هل تعمل مع Python 3.14 ومع نسختنا من FastAPI؟', 'does it work with Python 3.14 and our FastAPI?'),
      B('كم نجمة لها في GitHub؟', 'how many stars does it have?'),
      B('هل رخصتها تناسبنا؟', 'does its licence suit us?')
    ], B('الوكلاء يخترعون أسماء معقولة. وإذا وُجد الاسم منذ أسبوع فقط، فقد يكون هناك من انتظر هذا الاختراع.', 'Agents make up names that sound right. And if the name has only been there for a week, somebody may have waited for this very invention.')),
    Q(B('عندك إصدار سيئ على جهازك منذ أمس. ما أول شيء تفعله؟', 'A bad version has been on your machine since yesterday. What do you do first?'), [
      B('أنهي المفاتيح من جهاز آخر', 'I end the keys, from another machine'),
      B('أحذف الحزمة وأعيد التثبيت من القفل', 'I remove the package, and install from the lock again'),
      B('أنتظر الإصدار المصحح من أصحابها', 'I wait for the repaired version from its owners'),
      B('أشغّل فحص الثغرات لأعرف درجتها', 'I run the check to learn what score it has')
    ], B('ما قرأته قد خرج. ومن الجهاز نفسه سيقرأ المفاتيح الجديدة أيضاً، لذلك من جهاز آخر.', 'What it has read is gone. And on the same machine it would read the new keys as well, so you use another one.')),
    T(B('كم اسماً مختلفاً هنا عند PyPI؟ اكتب ما يطبعه الكود.\n\n```python\nimport re\nnames = ["shop-tools", "Shop_Tools", "shop.tools", "shoptools"]\nprint(len({re.sub(r"[-_.]+", "-", name).lower() for name in names}))\n```', 'How many different names are these for PyPI? Write what the code prints.\n\n```python\nimport re\nnames = ["shop-tools", "Shop_Tools", "shop.tools", "shoptools"]\nprint(len({re.sub(r"[-_.]+", "-", name).lower() for name in names}))\n```'), ['2'], B('الثلاثة الأولى حزمة واحدة. والرابعة بلا شرطة حزمة أخرى، وربما سجّلها غريب.', 'The first three are one package. The fourth, without a dash, is another one, and perhaps a stranger has taken it.'), {}),
    Q(B('في المشروع: `show` تفحص الصلاحيات، و`count` لا. أي إصلاح يبقى صحيحاً بعد سنة؟', 'In the project `show` checks the rights, and `count` does not. Which repair will still be right in a year?'), [
      B('قاعدة واحدة يمر منها كل سؤال', 'one rule that each question goes through'),
      B('نسخ الفحص نفسه إلى `count` أيضاً', 'copying the very same check into `count` too'),
      B('حذف `count` من الواجهة', 'taking `count` off the page'),
      B('إعطاء العدد بعد تقريبه', 'giving a rounded number')
    ], B('الدالة العاشرة ستُكتب بعد أشهر، وربما كتبها وكيل. إذا كان الطريق الوحيد إلى الصفوف يفحص، فلا تُنسى.', 'The tenth function will be written months from now, perhaps by an agent. If the only way to the rows does the check, it cannot be forgotten.')),
    T(B('لم يُطلب رمز بعد. اكتب ما يطبعه الكود.\n\n```python\nsaved = {"number": 1, "code": None}\ngiven = None                       # the field was left out\nprint(saved["code"] == given)\n```', 'No code has been asked for yet. Write what the code prints.\n\n```python\nsaved = {"number": 1, "code": None}\ngiven = None                       # the field was left out\nprint(saved["code"] == given)\n```'), ['True'], B('فراغان متساويان، ففُتح الباب. اسأل أولاً: هل يوجد رمز أصلاً؟ ثم قارن.', 'Two empty things are equal, and the door was open. First ask whether there is a code at all, and then compare.'), { cs: 1 }),
    T(B('سبب المرتجع يُفتح في Excel. اكتب ما يطبعه الكود.\n\n```python\nreasons = ["too loud", "=1+1", "-5 degrees", "@home"]\nprint(sum(text.startswith(("=", "+", "-", "@")) for text in reasons))\n```', 'The reason of a return is opened in Excel. Write what the code prints.\n\n```python\nreasons = ["too loud", "=1+1", "-5 degrees", "@home"]\nprint(sum(text.startswith(("=", "+", "-", "@")) for text in reasons))\n```'), ['3'], B('أمام كل واحد من الثلاثة نضع `\'`. ومنها «5 درجات تحت الصفر»، وهو سبب صادق، فلا نرفضه، بل نكتبه كنص.', 'Each of the three gets a `\'` in front. One of them, minus five degrees, is an honest reason, so we do not refuse it, but write it as a text.'), {}),
    Q(B('خدمة المخاطر لا تجيب، والمبلغ 700 ريال. ماذا يفعل المكتب؟', 'The risk service gives no answer, and the amount is 700 riyals. What does the desk do?'), [
      B('لا يقرر الآن، ويبقى المرتجع مفتوحاً', 'it does not decide now, and the return stays open'),
      B('يوافق، فالعميل لا ذنب له في عطل عندنا', 'it says yes, as the fault is ours and not the customer’s'),
      B('يرفض المرتجع، ويكتب السبب في السجل', 'it refuses the return, and writes the reason into the log'),
      B('يوافق على 500 ريال، وهو الحد بلا سؤال', 'it says yes to 500 riyals, the limit without a question')
    ], B('غياب الجواب ليس «نعم»، وليس «لا» أيضاً. يبقى السؤال مفتوحاً حتى يجيب أحد.', 'No answer is not a yes, and it is not a no either. The question stays open until somebody answers.')),
    O(B('هجوم جديد نجح على المكتب. رتّب ما تفعله بعد أن أوقفته:', 'A new attack on the desk worked. Put in order what you do once you have stopped it.'), [
      B('اكتب الهجوم كاختبار، وتأكد أنه أحمر', 'write the attack as a test, and make sure it is red'),
      B('جد المكان الذي يجب أن يمر منه كل شيء', 'find the place through which everything has to pass'),
      B('أصلح هناك، فيصير الاختبار أخضر', 'repair it there, so that the test turns green'),
      B('ابحث عن الخطأ نفسه في الأماكن الأخرى', 'look for the same mistake at the other places'),
      B('انشر الإصلاح، وأخبر هدى', 'release the repair, and tell Huda')
    ], B('اختبار لم يكن أحمر لا يثبت شيئاً. والثغرة نادراً ما تأتي وحدها: من كتبها مرة كتبها حيث تشبهها.', 'A test that was never red proves nothing. And a hole rarely comes alone: whoever wrote it once, wrote it again where it looked the same.')),
    Q(B('رُدّت كل الهجمات، لكن العميل O\'Brien لا يستطيع البحث. ماذا تقول عن الحل؟', 'All attacks are refused, but the customer O\'Brien cannot search. What do you say about this solution?'), [
      B('منع الحرف، والخطأ باقٍ في الأمر', 'it forbids a letter, and the command is still wrong'),
      B('آمن، والأمان له ثمن يدفعه بعض العملاء', 'it is safe, and some customers have to pay the price for that'),
      B('يكفي أن يكتب اسمه بلا فاصلة', 'O\'Brien can leave out the apostrophe'),
      B('آمن إذا مُنع `%` أيضاً', 'it is safe if `%` is forbidden as well')
    ], B('مع `?` لا يبقى حرف خطير. الحل الجيد يرد الهجوم ويخدم العميل بالسطر نفسه.', 'With `?` no letter is dangerous any more. A good solution refuses the attack and serves the customer with the same line.')),
    Q(B('عشر من عشر. ماذا تكتب لهدى؟', 'Ten of ten. What do you write to Huda?'), [
      B('ما فُحص، وما لم يُفحص، ومن يُتصل به', 'what was checked, what was not, and whom to call'),
      B('المكتب آمن، ويمكن نشره', 'the desk is safe, and can go online'),
      B('لا توجد ثغرات في البرنامج', 'there are no holes in the program'),
      B('رد البرنامج 75 هجوماً، فلا خوف عليه بعد اليوم', 'it refused 75 attacks, so there is nothing to fear from now on')
    ], B('الفحص يجد ما بحث عنه. وما لم يبحث عنه أحد لا يزال هناك، فقل أين لم تنظر.', 'A check finds what it looked for. What nobody looked for is still there, so say where you did not look.'))
  ]
};
