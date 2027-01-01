// Python week 41, day 6 — review of the week, the project (the report of the night: the same numbers in seconds, and a desk for two hundred visitors), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10: 46 tests, and 61 wrong programs against play.py and against the tests. The waiting is counted and calculated, and our own work was measured on a desktop computer.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: تقرير الليل، بالأرقام نفسها في ثوانٍ', 'Project: the report of the night, with the same numbers in seconds'),
  goal: B('تأخذ برنامجاً صحيحاً وبطيئاً، وتجعله سريعاً دون أن يتغير فيه رقم: ثلاثة أسئلة بدل سبعة وأربعين ألفاً، وذاكرة لا تكبر، ولا مربع. ثم يعرضه مكتب لمئتي زائر معاً، لكل منهم ما يحق له فقط. ثم تختبر نفسك في الأسبوع كله.',
    'You take a program that is right and slow, and make it fast without changing a number in it: three questions in place of forty-seven thousand, a memory that does not grow, and no square. Then a desk shows it to two hundred visitors together, and to each only what this person may see. Then test yourself on the whole week.'),
  review: [
    B('قِس قبل أن تلمس. ضاعف البيانات: إذا تضاعف الوقت فهو خط، وإذا صار أربعة أضعاف فهو مربع.', 'Measure before you touch anything. Double the data: if the time doubles, it is a line, and if it becomes four times as much, it is a square.'),
    B('الـ profiler يقول أين يذهب وقت برنامجك، و`py-spy dump` يقول أين يقف الآن. والتخمين يخطئ غالباً.', 'A profiler says where the time of your program goes, and `py-spy dump` says where it stands now. A guess is mostly wrong.'),
    B('القاموس والـ `set` و`bisect` والكومة والنافذة تأخذ الحلقة من داخل الحلقة. والطريقة البطيئة تبقى حَكَماً.', 'A dictionary, a `set`, `bisect`, a heap and a window take the loop out of the loop. The slow way stays as the judge.'),
    B('من ينتظر من؟ المعالج، أم القرص، أم الجار؟ وماذا يبقى في الذاكرة، ومن يمسكه؟ ولمن الحد بين جزأين؟', 'Who waits for whom: the processor, the disk or a neighbour? What stays in the memory, and who holds it? And to which part does an edge belong?'),
    B('لا تسأل، ثم اسأل مرة عن الكل، ثم اجعل السؤال رخيصاً. والـ cache في الآخر، وفي مفتاحه كل ما يغيّر الجواب.', 'Do not ask. Then ask once for everything. Then make the question cheap. The cache comes last, and all that changes the answer is in its key.'),
    B('الأسبوع كله في جملة: السريع سهل، والسريع بالأرقام نفسها هو العمل.', 'The whole week in a sentence: fast is easy, and fast with the same numbers is the work.')
  ],
  project: B(`**تقرير الليل.** كل ليلة يقرأ برنامج ملف كل الطلبات، ويكتب الصفحة التي تفتحها هدى في الثامنة. وهو صحيح حتى آخر هللة. ومنذ كبر المتجر لم يعد جاهزاً في الثامنة. يجب أن يصير سريعاً **دون أن يتغير فيه رقم واحد**. ثم يريد مئتان من الفروع أن يروه في اللحظة نفسها.

في البيانات أدناه \`slow.py\`، أي البرنامج كما هو. ليس مكتوباً بشكل سيئ: كل دالة قصيرة، وكل اسم جيد، وهو يمر بتجاربه. فيه سبعة أسطر غالية، وواحد منها فقط يبدو كذلك.

ضع \`slow.py\` و\`play.py\` ومعهما \`once.py\` من اليوم 5 في مجلد جديد. وأنت تكتب \`night.py\`. يلعب \`play.py\` دور الملف وقاعدة البيانات والبنك والساعة والزوار، ويعدّ ما تسألهم عنه. لا تحتاج إلى إنترنت.

\`\`\`
uv add --dev pytest
python play.py slow
python play.py --profile slow
\`\`\`

**ابدأ بهذين الأمرين، وبقلم.** الأول يبين كم يكلف \`slow.py\`. والثاني هو الـ profiler، مع 1,000 سطر. قارنهما: نحو 20 ثانية من انتظار قاعدة البيانات والبنك، وأقل من عُشر ثانية في الـ profile. **الـ profiler لا يرى أغلى جزء أصلاً**، لأن \`play.py\` لا ينتظر حقاً، بل يعدّ فقط. وفي المتجر الحقيقي كنت ستراه سطراً واحداً: \`execute\` أو \`recv\`.

**الجزء الأول: \`report(lines, db, bank)\`**

يعطي \`lines\` أسطر الملف واحداً بعد الآخر، مرتبة بالوقت: \`number,time,customer,product,pieces,each,currency\`. تستطيع أن تمر عليه مرة واحدة فقط. والتقرير قاموس:

| المفتاح | ما هو |
|---|---|
| \`lines\` و\`bad\` | كم سطراً سليماً، وكم مكسوراً. والسطر الفارغ ليس هذا ولا ذاك |
| \`months\` | \`[month, halalas]\` بالترتيب |
| \`best\` | \`[name, halalas]\` لأفضل عشرة منتجات. والمتساوية بالاسم |
| \`stopped\` | طلبات عملاء في قائمة الإيقاف |
| \`cheap\` | بيعت بالريال بأقل من السعر الذي كان سارياً في ذلك اليوم |
| \`twice\` | \`[السابق, هذا]\`: اشترى العميل نفسه الشيء نفسه خلال عشر دقائق |

الثلاثة الأخيرة هي \`{"found": …, "first": […]}\`: كم يوجد، وأول عشرين منها.

ما المكسور بالضبط؟ وما الرخيص؟ وما الساري؟ **\`slow.py\` يقرر.** هو بطيء، لكنه الحَكَم. ويقارنك \`play.py\` به على 300 ملف صغير، فيها الحدود أكثر مما في الحياة.

**الحدود**، لملف بأي طول:

1. 10 أسئلة إلى قاعدة البيانات على الأكثر.
2. تأخذ \`bank.rates(pairs)\` حتى 50 زوجاً من \`(day, currency)\` في رحلة واحدة. لا تسأل عن الزوج نفسه مرتين أبداً، ولا تزد على رحلة لكل 500 سطر، ومعها اثنتان.
3. لا يكون الملف كله في الذاكرة أبداً. ومع 8 أضعاف الأسطر تبقى القمة مكانها.
4. مع 8 أضعاف الأسطر يأخذ نحو 8 أضعاف الوقت، لا 64 ضعفاً.
5. إذا كان البنك واقفاً، خرج خطؤه من \`report\`. لا نصف تقرير، ولا سعر مخترع.

**الجزء الثاني: \`Desk(make, clock)\`**

تصنع \`await make(branch, language, full)\` صفحة، ببطء. و\`full\` هي الصفحة التي فيها الربح. تكتب دالتين:

| | ماذا تفعل |
|---|---|
| \`await desk.page(person, branch, language)\` | تعطي الصفحة. وفي \`person\` ‏\`name\` و\`role\` و\`branch\` |
| \`desk.changed(branch)\` | صحّح أحدهم شيئاً: من الآن لا صفحة قديمة لهذا الفرع |

1. من دوره \`owner\` يرى كل فرع، ومعه الربح. وغيره يرى فرعه فقط، بلا ربح. وإلا \`PermissionError\`، حتى لو كانت الصفحة جاهزة.
2. من يسأل عن الصفحة نفسها في اللحظة نفسها ينتظر العمل نفسه. وبائعان في فرع واحد لهما صفحة واحدة.
3. الصفحة طازجة حتى 60 ثانية. وحتى 600 تُعرض فوراً، وتُصنع جديدة بعدها. وبعد ذلك ينتظر الزائر. ويجوز أن يزيد كل عمر بمقدار العُشر.
4. الخطأ لا يُحفظ أبداً. ومن يغادر لا يوقف العمل لغيره.
5. الصفحات التي لن يسأل عنها أحد لا تبقى في الذاكرة.

**وهناك فخ يأخذ أكثر الوقت:** أن تجعله سريعاً أولاً، وتقارن لاحقاً. عندها فيه ثلاثة تغييرات، ورقم واحد مختلف، ولا تعرف من أي منها. فغيّر **شيئاً واحداً**، وشغّل \`python play.py --until 2\`، ثم التالي.

**اعمل بهذا الترتيب:**

1. انسخ \`slow.py\` إلى \`night.py\`. ‏\`python play.py --until 2\` أخضر. أبقه أخضر من الآن.
2. ما يُسأل في حلقة: قاعدة البيانات أولاً، ثم البنك. التجربة 3.
3. لا تحفظ الملف بعد الآن. هذا يقلب البرنامج: بدل خمس حلقات متتالية، حلقة واحدة. التجربة 4.
4. ما بقي من المربعات. التجربة 5، ثم 6.
5. المكتب: التجارب 7 إلى 9، ثم اليوم الطويل.

**ثم في الواقع:** خذ أبطأ برنامج عندك في العمل، وافعل به الشيء نفسه. اكتب تكاليفه قبل أن تلمسه. وأبقِ القديم حَكَماً.`,
`**The report of the night.** Each night a program reads the file with all orders, and writes the page that Huda opens at eight. It is right to the last halala. And since the shop has grown, it is not ready at eight. Somebody has to make it fast **without changing a single number in it**. Then two hundred people of the branches want to see it at the same moment.

In the data below is \`slow.py\`, the program as it is. It is not badly written: each function is short, each name is good, and it passes its trials. Seven lines in it are expensive, and only one of them looks like it.

Put \`slow.py\`, \`play.py\` and \`once.py\` of day 5 into a new folder. You write \`night.py\`. \`play.py\` plays the file, the database, the bank, the clock and the visitors, and counts what you ask them. You need no internet.

\`\`\`
uv add --dev pytest
python play.py slow
python play.py --profile slow
\`\`\`

**Begin with these two commands, and with a pencil.** The first one shows what \`slow.py\` costs. The second one is the profiler, with 1,000 lines. Compare them: about 20 seconds of waiting for the database and the bank, and less than a tenth of a second in the profile. **The profiler does not see the most expensive part at all**, because \`play.py\` does not really wait, it only counts. In the real shop you would see it as one line: \`execute\`, or \`recv\`.

**Part 1: \`report(lines, db, bank)\`**

\`lines\` gives one line of the file after the other, in the order of time: \`number,time,customer,product,pieces,each,currency\`. You can only walk through it once. The report is a dictionary:

| Key | What it is |
|---|---|
| \`lines\`, \`bad\` | how many good lines, and how many broken ones. An empty line is neither |
| \`months\` | \`[month, halalas]\`, in order |
| \`best\` | \`[name, halalas]\` of the ten best products. Equal ones by name |
| \`stopped\` | orders of customers who are on the stop list |
| \`cheap\` | sold in SAR for less than the price that was valid on that day |
| \`twice\` | \`[the one before, this one]\`: the same customer bought the same thing within ten minutes |

The last three are \`{"found": …, "first": […]}\`: how many there are, and the first twenty.

What exactly is broken, or cheap, or valid? **\`slow.py\` decides.** It is slow, but it is the judge. \`play.py\` compares you with it on 300 small files, in which the edges are more frequent than in life.

**The limits**, for a file of any length:

1. At most 10 questions to the database.
2. \`bank.rates(pairs)\` takes up to 50 pairs of \`(day, currency)\` in one journey. Never ask for the same pair twice, and make at most one journey for each 500 lines, and two more.
3. The file is never in the memory. With 8 times as many lines the peak stays where it was.
4. With 8 times as many lines it takes about 8 times as long, and not 64 times.
5. If the bank is down, its error comes out of \`report\`. No half report, and no invented rate.

**Part 2: \`Desk(make, clock)\`**

\`await make(branch, language, full)\` makes a page, slowly. \`full\` is the page with the profit. You write two functions:

| | What it does |
|---|---|
| \`await desk.page(person, branch, language)\` | gives the page. \`person\` has \`name\`, \`role\` and \`branch\` |
| \`desk.changed(branch)\` | somebody has corrected something: from now on no old page of this branch |

1. An \`owner\` sees each branch, with the profit. All others see only their own branch, without it. Otherwise \`PermissionError\`, also if the page is already there.
2. Who asks for the same page at the same moment waits for the same work. Two sellers of one branch share their page.
3. Up to 60 seconds a page is fresh. Up to 600 it is shown at once, and a new one is made behind it. After that the visitor waits. Each age may be up to a tenth longer.
4. An error is never kept. And who leaves does not stop the work for the others.
5. Pages that nobody will ask for any more do not stay in the memory.

**There is a trap that costs the most time:** to make it fast first, and to compare later. Then three changes are in it, one number is another, and you do not know which of them it was. So change **one thing**, run \`python play.py --until 2\`, and only then the next one.

**Work in this order:**

1. Copy \`slow.py\` to \`night.py\`. \`python play.py --until 2\` is green. Keep it green from now on.
2. What is asked in a loop: the database first, and then the bank. Trial 3.
3. The file is not kept any more. This turns the program around: in place of five loops, one after the other, a single one. Trial 4.
4. What is left of the squares. Trial 5, and then 6.
5. The desk: trials 7 to 9, and then the long day.

**And then for real:** take the slowest program that you have at work, and do the same with it. Write down its costs before you touch it. Keep the old one as the judge.`),
  data: `# ----- slow.py -----
"""slow.py: the report of the night. Every number in it is right, and with the file of a large month it takes until the morning.

lines: the lines of orders.csv, one after the other, in the order of time: number,time,customer,product,pieces,each,currency
db: the database of the shop. bank: the rates of a bank, over the internet."""
import csv
from datetime import datetime, timedelta

FIELDS = ["number", "time", "customer", "product", "pieces", "each", "currency"]
MOST = 20


def report(lines, db, bank):
    rows, bad = [], 0
    for row in csv.DictReader(lines, FIELDS):
        try:
            if None in row or None in row.values() or row["currency"] not in ("SAR", "USD", "EUR"):
                raise ValueError("not a line of the shop")
            datetime.strptime(row["time"], "%Y-%m-%dT%H:%M:%S")
            if int(row["pieces"]) < 1 or float(row["each"]) < 0:
                raise ValueError("no such number")
            int(row["customer"])
            rows.append(row)
        except ValueError:
            bad += 1

    for row in rows:
        row["name"] = name_of(row["product"], db)
        row["halalas"] = in_halalas(row, bank)

    months = []
    for month in sorted({row["time"][:7] for row in rows}):
        months.append([month, sum(row["halalas"] for row in rows if row["time"][:7] == month)])

    products = []
    for name in {row["name"] for row in rows}:
        products.append([name, sum(row["halalas"] for row in rows if row["name"] == name)])
    best = sorted(products, key=lambda item: (-item[1], item[0]))[:10]

    stopped = [row["number"] for row in rows if int(row["customer"]) in [customer for (customer,) in db.execute("SELECT customer FROM stop_list")]]
    cheap = [row["number"] for row in rows if is_cheap(row, db)]
    twice = []
    for i, row in enumerate(rows):
        before = None
        for other in rows[:i]:
            if other["customer"] == row["customer"] and other["product"] == row["product"]:
                if when(row) - when(other) <= timedelta(minutes=10):
                    before = other                                             # the last one wins
        if before:
            twice.append([before["number"], row["number"]])

    return {"lines": len(rows), "bad": bad, "months": months, "best": best, "stopped": short(stopped), "cheap": short(cheap), "twice": short(twice)}


def short(found):
    return {"found": len(found), "first": found[:MOST]}


def when(row):
    return datetime.strptime(row["time"], "%Y-%m-%dT%H:%M:%S")


def name_of(product, db):
    row = db.execute("SELECT name FROM product WHERE id = ?", (product,)).fetchone()
    return row[0] if row else f"unknown ({product})"


def in_halalas(row, bank):
    """In SAR, with the rate of the day, rounded for each line."""
    rate = 1 if row["currency"] == "SAR" else bank.rate(row["time"][:10], row["currency"])
    return round(float(row["each"]) * 100 * int(row["pieces"]) * rate)


def is_cheap(row, db):
    """Sold in SAR for less than the price that was valid on this day? A price is valid from its day on, until the next one."""
    valid = None
    for since, halalas in db.execute("SELECT since, halalas FROM price WHERE product = ? ORDER BY since", (row["product"],)):
        if since <= row["time"][:10]:
            valid = halalas
    return row["currency"] == "SAR" and valid is not None and round(float(row["each"]) * 100) < valid

# ----- play.py -----
"""play.py: ten trials for your night.py. It plays the file, the database, the bank, the clock and two hundred visitors. No internet, and nothing to pay.
python play.py            only some trials: python play.py --until 3            the slow one, to see what it costs: python play.py slow
python play.py --profile slow        who takes the time, with 1,000 lines"""
import argparse
import asyncio
import cProfile
import gc
import importlib
import inspect
import logging
import math
import random
import sqlite3
import sys
import time
import tracemalloc
import weakref
from datetime import datetime, timedelta

import slow

SHOP = """
CREATE TABLE product (id TEXT PRIMARY KEY, name TEXT);
CREATE TABLE price (product TEXT, since TEXT, halalas INTEGER);
CREATE TABLE stop_list (customer INTEGER);
"""
NAMES = ["Coffee", "Grinder", "Filter", "Cup", "Kettle", "Scale"]
QUESTION, JOURNEY = 0.001, 0.08                                                # seconds: to the database in the next room, and to the bank
REPORT = {"lines", "bad", "months", "best", "stopped", "cheap", "twice"}


class Wrong(Exception):
    """Your program has done something that it should not do."""


class Down(Exception):
    """The neighbour does not answer."""


def check(right, message):
    if not right:
        raise Wrong(message)


class Bank:
    """One journey for each call. rate asks for one rate, and rates for up to fifty of them at once."""

    def __init__(self, down_at=None):
        self.journeys, self.asked, self.down_at = 0, [], down_at

    def rates(self, pairs):
        self.journeys += 1
        if self.journeys == self.down_at:
            raise Down("the bank does not answer")
        check(len(pairs) <= 50, f"the bank takes no more than 50 questions at once, and got {len(pairs)}")
        check(all(currency in ("USD", "EUR") for _, currency in pairs), "the bank was asked for a currency that it does not have. SAR needs no rate")
        self.asked += pairs
        return {(day, currency): {"USD": 3.75, "EUR": 4.0625}[currency] + int(day[-2:]) / 1000 for day, currency in pairs}

    def rate(self, day, currency):
        return self.rates([(day, currency)])[day, currency]


def shop(products=40, seed=1):
    chance, db = random.Random(seed), sqlite3.connect(":memory:")
    db.executescript(SHOP)
    for i in range(products):
        db.execute("INSERT INTO product VALUES (?, ?)", (f"P-{i:03}", f"{NAMES[i % 6]} {i // 6 + 1 if i % 7 else 1}"))      # two products may have the same name
        days = chance.sample(range(365), chance.randrange(5))
        db.executemany("INSERT INTO price VALUES (?, ?, ?)", [(f"P-{i:03}", str(datetime(2026, 6, 1) + timedelta(day))[:10], chance.randrange(1000, 9000)) for day in days])
    db.executemany("INSERT INTO stop_list VALUES (?)", [(chance.randrange(400),) for _ in range(12)])
    return db


def a_file(lines, seed=1, products=40, customers=400, days=60, bad=0.01):
    """The lines one after the other, and nobody holds the whole file."""
    chance, now, step, last = random.Random(seed), datetime(2026, 11, 1, 8), days * 86_400 / max(lines, 1), None
    for i in range(lines):
        now += timedelta(seconds=chance.choice([0, 1, round(chance.random() * 3 * step)]))
        customer, product = chance.randrange(customers), chance.randrange(products + 1)
        if last and chance.random() < 0.05:
            customer, product = last                                           # somebody has pressed the button twice
        last = customer, product
        line = f"A-{i},{now:%Y-%m-%dT%H:%M:%S},{customer},P-{product:03},{chance.randrange(1, 4)},{chance.randrange(1000, 9000) / 100:.2f},{chance.choice(['SAR'] * 8 + ['USD', 'EUR'])}"
        if chance.random() < bad:
            line = chance.choice([line.replace(",P-", ",,,P-"), line[:20], line.replace("SAR", "YEN").replace("USD", "YEN").replace("EUR", "YEN"), line.replace("2026-", "2026/"), line.replace(f",{customer},", ",Reem,"), "", line + ",more"])
        yield line + "\\n"


def count_questions(db):
    asked = []
    db.set_trace_callback(asked.append)
    return asked


def same(got, right, about):
    check(isinstance(got, dict) and set(got) == REPORT, f"{about}: the report has to have exactly {sorted(REPORT)}")
    for part in ("lines", "bad", "months", "best", "stopped", "cheap", "twice"):
        check(got[part] == right[part], f"{about}: {part} has to be\\n      {str(right[part])[:150]}\\n   and your report says\\n      {str(got[part])[:150]}")


# ----- the report -----
def by_hand(program):
    db, bank = sqlite3.connect(":memory:"), Bank()
    db.executescript(SHOP + """INSERT INTO product VALUES ('C1', 'Coffee'), ('C2', 'Coffee'), ('G1', 'Grinder');
        INSERT INTO price VALUES ('C1', '2026-12-02', 7000), ('C1', '2026-11-01', 6000), ('G1', '2027-01-01', 30000); INSERT INTO stop_list VALUES (7), (7);""")
    lines = """A-1,2026-11-30T23:55:00,5,C1,1,60.00,SAR
A-2,2026-12-01T00:05:00,5,C1,2,59.99,SAR
A-3,2026-12-01T00:15:01,5,C1,1,60.00,SAR
A-4,2026-12-02T09:00:00,7,C1,1,69.00,SAR
A-5,2026-12-02T09:00:00,7,C2,1,10.00,USD
A-6,2026-12-02T09:00:00,7,C1,1,70.00,SAR
this is not a line
A-7,2026-12-03T10:00:00,8,G1,0,310.00,SAR
A-8,2026-12-03T10:00:00,8,X9,1,310.00,SAR

A-0,2026-12-03T10:05:00,8,B7,1,1.00,SAR
A-9,2026-12-03T10:10:00,8,G1,1,1.00,SAR
"""
    got = program.report(iter(lines.splitlines(keepends=True)), db, bank)
    same(got, {"lines": 9, "bad": 2, "months": [["2026-11", 6000], ["2026-12", 66850]], "best": [["Coffee", 41650], ["unknown (X9)", 31000], ["Grinder", 100], ["unknown (B7)", 100]],
               "stopped": {"found": 3, "first": ["A-4", "A-5", "A-6"]}, "cheap": {"found": 2, "first": ["A-2", "A-4"]}, "twice": {"found": 2, "first": [["A-1", "A-2"], ["A-4", "A-6"]]}},
         "the file by hand")


def like_the_slow_one(program):
    for seed in range(300):
        chance = random.Random(seed)
        lines, db = list(a_file(chance.choice([0, 1, 5, 30, 60]), seed, products=chance.choice([2, 14]), customers=3, days=chance.choice([1, 40]), bad=0.1)), shop(12, seed)
        same(program.report(iter(lines), db, Bank()), slow.report(iter(lines), db, Bank()), f"file {seed} of 300 small files, against slow.py")


def few_questions(program):
    for lines in (1_000, 8_000):
        db, bank = shop(), Bank()
        asked = count_questions(db)
        program.report(a_file(lines), db, bank)
        wait = len(asked) * QUESTION + bank.journeys * JOURNEY
        print(f"   {lines:>6,} lines: {len(asked):>6,} questions to the database, {bank.journeys:>5,} journeys to the bank: {wait:,.1f} s of waiting")
        check(len(asked) <= 10, f"{lines:,} lines: 10 questions to the database are enough, however long the file is. You had {len(asked):,}, and most often: {max(set(asked), key=asked.count)[:80]}")
        check(len(set(bank.asked)) == len(bank.asked), f"the bank was asked {len(bank.asked):,} times for {len(set(bank.asked))} rates. They do not change, so ask once for each")
        check(bank.journeys <= 2 + lines / 500, f"{lines:,} lines: {bank.journeys} journeys to the bank. It takes up to 50 questions at once")


def small_memory(program):
    peaks = []
    for lines in (1_500, 12_000):
        db = shop()
        gc.collect()
        tracemalloc.start()
        try:
            program.report(a_file(lines), db, Bank())
            peaks.append(tracemalloc.get_traced_memory()[1] / 1e6)
        finally:
            tracemalloc.stop()
        print(f"   {lines:>6,} lines: {peaks[-1]:.1f} MB at the highest point")
    check(peaks[1] < peaks[0] + 1, f"with 8 times as many lines the memory went from {peaks[0]:.1f} to {peaks[1]:.1f} MB. Who holds the lines? The file of a year will not fit")


def best_time(program, lines, times):
    best = math.inf
    for _ in range(times):
        rows, db = list(a_file(lines)), shop()
        start = time.perf_counter()
        program.report(iter(rows), db, Bank())
        best = min(best, time.perf_counter() - start)
    return best


def no_square(program):
    for again in range(3):                                                     # a busy computer may spoil one look at the clock
        few = best_time(program, 1_000, 5)
        many = best_time(program, 8_000, 1 if few > 0.03 else 3)
        if many / few < 20:
            break
    print(f"   8 times as many lines took {many / few:.1f} times as long ({few * 1000:.0f} ms, {many * 1000:.0f} ms)")
    check(many / few < 20, f"8 times as many lines took {many / few:.0f} times as long. Somewhere a loop goes over all lines once more for each line")


def the_bank_is_down(program):
    lines = list(a_file(3_000))
    bank = Bank(down_at=2)
    try:
        got = program.report(iter(lines), shop(), bank)
    except Down:
        pass
    else:
        check(bank.journeys < 2, f"the bank did not answer, and your report says {got['lines']:,} lines as if all were well. Half a report is worse than none")
    same(program.report(iter(lines), shop(), Bank()), slow.report(iter(lines), shop(), Bank()), "the same file, once the bank is back")


# ----- the desk -----
HUDA, SARA, NOOR, SAMI = ({"name": name, "role": role, "branch": branch} for name, role, branch in
                          (("Huda", "owner", "Riyadh"), ("Sara", "seller", "Riyadh"), ("Noor", "seller", "Riyadh"), ("Sami", "seller", "Jeddah")))


class Page(str):
    """A text of which play.py can see whether somebody still holds it."""


class Office:
    """Makes the pages, slowly, out of numbers that change. While the gate is closed, no page gets ready."""

    def __init__(self, program):
        self.now, self.numbers, self.made, self.down, self.alive, self.gate = 0.0, {"Riyadh": 1, "Jeddah": 1}, [], False, weakref.WeakSet(), asyncio.Event()
        self.gate.set()
        self.desk = program.Desk(self.make, lambda: self.now)

    async def make(self, branch, language, full):
        number = self.numbers[branch]                                          # what is true at the beginning
        self.made.append((branch, language, full))
        await asyncio.sleep(0)
        await self.gate.wait()
        if self.down:
            raise Down("the database does not answer")
        page = Page(self.text(branch, language, full, number))
        self.alive.add(page)
        return page

    @staticmethod
    def text(branch, language, full, number):
        return f"{branch} ({language}), version {number}" + (", with the profit" if full else "")

    def right(self, person, branch, language):
        return self.text(branch, language, person["role"] == "owner", self.numbers[branch])

    async def ask(self, person, branch="Riyadh", language="en"):
        """A page that is not there within a second of real time is one for which the visitor has to wait."""
        try:
            return await asyncio.wait_for(self.desk.page(person, branch, language), 1)
        except TimeoutError:
            return "the visitor still waits"

    def change(self, branch):
        self.numbers[branch] += 1
        self.desk.changed(branch)


async def settle():
    for _ in range(20):
        await asyncio.sleep(0)


async def two_hundred_at_once(program):
    office = Office(program)
    visits = [(HUDA, "Riyadh", "en"), (SARA, "Riyadh", "en"), (NOOR, "Riyadh", "en"), (SAMI, "Jeddah", "ar")] * 50
    pages = await asyncio.gather(*(office.ask(*visit) for visit in visits))
    for visit, page in zip(visits, pages):
        check(page == office.right(*visit), f"{visit[0]['name']} ({visit[0]['role']}) asked for {visit[1]} in {visit[2]}, and got: {page}")
    print(f"   200 visitors at the same moment: {len(office.made)} pages were made")
    check(len(office.made) == 3, f"200 visitors need 3 different pages, and {len(office.made)} were made. Who waits for the same page can wait together, and Sara and Noor may see the same one")
    for branch, language in (("Riyadh", "en"), ("Riyadh", "ar")):
        try:
            page = await office.ask(SAMI, branch, language)
        except PermissionError:
            continue
        raise Wrong(f"Sami sells in Jeddah, asked for Riyadh, and got: {page}. This needs a PermissionError")
    check(len(office.made) == 3, "a page was made for somebody who may not see it")
    check(await office.ask(HUDA, "Jeddah", "en") == office.right(HUDA, "Jeddah", "en"), "Huda is the owner, and may see each branch")


async def a_page_grows_old(program):
    office = Office(program)
    first = await office.ask(SARA)
    office.numbers["Riyadh"] = 2                                               # nobody has told the desk
    office.now = 59
    check(await office.ask(SARA) == first and len(office.made) == 1, "a page of 59 seconds is fresh: show it, and make no new one")
    office.now = 70                                                            # up to a tenth longer is allowed, so not 61
    office.gate.clear()
    page = await office.ask(SARA)
    check(page == first, f"a page of 70 seconds is old, but usable: show it at once, and make a new one behind it. Here: {page}")
    await settle()
    check(len(office.made) == 2, f"after 70 seconds one new page has to be made behind the old one. There were {len(office.made) - 1}")
    office.gate.set()
    await settle()
    check(await office.ask(SARA) == office.right(SARA, "Riyadh", "en") and len(office.made) == 2, "the new page was ready, and the next visitor did not get it")
    office.now, office.down = 500, True
    check(await office.ask(SARA) == office.right(SARA, "Riyadh", "en"), "the database is down, and the page is 430 seconds old: it is still usable")
    await settle()
    office.now = 800
    for _ in range(2):
        try:
            page = await office.ask(SARA)
        except Down:
            await settle()
            continue
        raise Wrong(f"the page is 730 seconds old and the database is down: the visitor has to get the error, and not: {page}")
    office.down = False
    check(await office.ask(SARA) == office.right(SARA, "Riyadh", "en"), "the database is back, and the visitor still gets no page")
    office.now = 2_000
    office.gate.clear()
    leaves, stays = (asyncio.create_task(office.desk.page(SARA, "Riyadh", "en")) for _ in range(2))
    await settle()
    leaves.cancel()
    await settle()
    office.gate.set()
    await asyncio.wait([stays], timeout=1)
    check(stays.done() and not stays.cancelled() and not stays.exception(), "two waited for the same page, one of them left, and the other one got nothing")


async def a_change(program):
    office = Office(program)
    await office.ask(SARA), await office.ask(HUDA), await office.ask(SAMI, "Jeddah")
    made = len(office.made)
    office.change("Riyadh")
    for person in (SARA, HUDA):
        page = await office.ask(person)
        check(page == office.right(person, "Riyadh", "en"), f"desk.changed('Riyadh') was called, and {person['name']} still sees: {page}")
    await office.ask(SAMI, "Jeddah")
    check(len(office.made) == made + 2, "a change in Riyadh is no reason to make the page of Jeddah anew")
    office.change("Riyadh")
    office.gate.clear()
    early = asyncio.create_task(office.desk.page(SARA, "Riyadh", "en"))        # this page is being made out of the numbers of now …
    await settle()
    office.change("Riyadh")                                                    # … and in this moment they change
    late = asyncio.create_task(office.desk.page(NOOR, "Riyadh", "en"))
    await settle()
    office.gate.set()
    await asyncio.wait([early, late], timeout=1)
    check(late.done() and late.result() == office.right(NOOR, "Riyadh", "en"), "Noor asked after the change, and got a page that was begun before it")
    await settle()
    page = await office.ask(SARA)
    check(page == office.right(SARA, "Riyadh", "en"), f"a page that was begun before the change got ready after it, and is shown now as if it were new: {page}")


async def a_long_day(program):
    chance, office = random.Random(41), Office(program)
    told, visits, changes = {"Riyadh": [(0.0, 1)], "Jeddah": [(0.0, 1)]}, 0, 0
    for _ in range(6_000):
        office.now += chance.choice([0, 1, 5, 20])
        event = chance.random()
        if event < 0.05:
            branch = chance.choice(["Riyadh", "Jeddah"])
            office.change(branch)
            changes += 1
            told[branch].append((office.now, office.numbers[branch]))
        elif event < 0.06:
            office.down = not office.down
        else:
            person, branch, language = chance.choice([HUDA, SARA, NOOR, SAMI]), chance.choice(["Riyadh", "Jeddah"]), chance.choice(["en", "ar"])
            visits += 1
            may = person["role"] == "owner" or person["branch"] == branch
            try:
                page = await office.ask(person, branch, language)
            except PermissionError:
                check(not may, f"{person['name']} may see {branch}, and was sent away")
            except Down:
                check(may and office.down, "an error from a database that works")
            else:
                check(may, f"{person['name']} may not see {branch}, and got: {page}")
                check(page == office.right(person, branch, language), f"after {changes} changes {person['name']} asked for {branch} in {language}, and got: {page}. Right is: {office.right(person, branch, language)}")
        if chance.random() < 0.5:
            await settle()
    await settle()
    gc.collect()
    print(f"   {visits:,} visits, {changes} changes, {len(office.made):,} pages made, {len(office.alive)} still held")
    check(len(office.made) < visits * 0.6, f"{len(office.made):,} pages were made for {visits:,} visits. What helps one visitor has to help the next one")
    check(len(office.alive) <= 120, f"at the end of the day {len(office.alive)} pages are still held. Nobody will ask for the old ones any more")


TRIALS = {"a file by hand": by_hand, "300 small files": like_the_slow_one, "few questions": few_questions, "a small memory": small_memory, "no square": no_square,
          "the bank is down": the_bank_is_down, "two hundred at once": two_hundred_at_once, "a page grows old": a_page_grows_old, "a change": a_change, "a long day": a_long_day}


def profile(program):
    watcher, lines, db = cProfile.Profile(), list(a_file(1_000)), shop()
    watcher.runcall(program.report, iter(lines), db, Bank())
    watcher.print_stats("tottime")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("program", nargs="?", default="night")
    parser.add_argument("--until", type=int, default=len(TRIALS))
    parser.add_argument("--profile", metavar="PROGRAM")
    options = parser.parse_args()
    if options.profile:
        return profile(importlib.import_module(options.profile))
    logging.disable(logging.CRITICAL)
    program, good, chosen = importlib.import_module(options.program), 0, list(TRIALS.items())[:options.until]
    for number, (name, trial) in enumerate(chosen, 1):
        print(f"{number}. {name}", flush=True)
        try:
            if inspect.iscoroutinefunction(trial):
                check(hasattr(program, "Desk"), f"there is no Desk in {options.program}.py")
                asyncio.run(trial(program))
            else:
                trial(program)
            good += 1
        except Wrong as error:
            print(f"   WRONG: {error}")
        except Exception as error:
            print(f"   WRONG: your program stopped with {type(error).__name__}: {error}")
    print(f"{good} of {len(chosen)} trials")
    return 0 if good == len(chosen) else 1


if __name__ == "__main__":
    sys.exit(main())

# once.py: copy the one of day 5
# pytest.ini: two lines, [pytest] and pythonpath = .
# commands
python play.py
# expected answers (seconds and megabytes are those of our computer, all other numbers are the same with our solution)
1. a file by hand
2. 300 small files
3. few questions
    1,000 lines:      3 questions to the database,     2 journeys to the bank: 0.2 s of waiting
    8,000 lines:      3 questions to the database,     8 journeys to the bank: 0.6 s of waiting
4. a small memory
    1,500 lines: 1.0 MB at the highest point
   12,000 lines: 1.3 MB at the highest point
5. no square
   8 times as many lines took 7.8 times as long (12 ms, 96 ms)
6. the bank is down
7. two hundred at once
   200 visitors at the same moment: 3 pages were made
8. a page grows old
9. a change
10. a long day
   5,634 visits, 308 changes, 2,772 pages made, 71 still held
10 of 10 trials`,
  doneIf: [
    B('`play.py` يقول `10 of 10 trials`.', '`play.py` says `10 of 10 trials`.'),
    B('عندك ورقة فيها أرقام `slow.py` قبل أن تلمسه، وأرقام `night.py` بعده: الأسئلة والرحلات والثواني والذاكرة.', 'You have a page with the numbers of `slow.py` before you touched anything, and those of `night.py` after it: questions, journeys, seconds and memory.'),
    B('في اختباراتك واحد يقارن `night.py` مع `slow.py` على ملفات عشوائية، وواحد يعدّ الأسئلة، وواحد فيه ملف أطول من جزء واحد.', 'Among your tests one compares `night.py` with `slow.py` on random files, one counts the questions, and one has a file that is longer than a single part.'),
    B('تستطيع أن تقول لكل من الأسطر السبعة الغالية: كم كان يكلف، وكم يكلف الآن.', 'For each of the seven expensive lines you can say what it cost before, and what it costs now.'),
    B('حذفت `self.versions[branch]` من المفتاح لحظة، ورأيت أي تجربة تصير حمراء. ثم أعدته.', 'You have taken `self.versions[branch]` out of the key for a moment, and have seen which trial goes red. Then you have put it back.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 46 اختباراً في ثانيتين، ثم \`play.py\` في نحو ست: 10 تجارب من 10. ثم كتبنا 61 برنامجاً خاطئاً عمداً، في كل منها تغيير واحد. يكشفها \`play.py\` كلها، والاختبارات أيضاً.

**قبل وبعد، مع ملف من 16,000 سطر:**

| | \`slow.py\` | \`night.py\` |
|---|---|---|
| أسئلة إلى قاعدة البيانات | 47,487 | 3 |
| رحلات إلى البنك | 3,146 | 16 |
| انتظارها (1 و80 ميلي ثانية لكل منها، محسوب) | 299 ثانية | 1.3 |
| عملنا نحن (مقيس على جهازنا) | 15 ثانية | 0.24 |
| أعلى ذاكرة | تكبر مع الملف | نحو 1 MB |

انظر إلى السطرين في الوسط. من بدأ بالـ profiler كان سيصلح 15 ثانية من 314، بعمل كثير. والبنك وحده كان 252 منها. **أولاً من ينتظر من، ثم الـ profiler.**

**الأسطر السبعة الغالية في \`slow.py\`:**

1. \`bank.rate(…)\` لكل سطر: 3,146 رحلة من أجل 67 سعراً مختلفاً.
2. \`name_of\`: سؤال لكل سطر، والمنتجات 40 فقط.
3. \`[customer for … in db.execute(…)]\` داخل قائمة: تُجلب قائمة الإيقاف كلها من جديد لكل سطر.
4. \`is_cheap\`: سؤال لكل سطر، ومرور على كل الأسعار.
5. \`rows.append(row)\`: الملف كله في الذاكرة، كقواميس.
6. \`for other in rows[:i]\`: المربع الحقيقي. وهو ينسخ القائمة كل مرة أيضاً.
7. \`sum(… for row in rows if …)\` لكل شهر ولكل منتج. ما دامت المنتجات أربعين فليست هذه كارثة. ومع أربعة آلاف ستكون.

**اقرأه بهذا الترتيب:** أولاً \`report\`، ففيها العمل كله في حلقة واحدة. ثم \`Rates\` و\`Prices\` و\`Lately\` و\`Short\`، ولكل منها فكرة واحدة. ثم \`read\`، والمكتب في الآخر.

لاحظ:

- **\`batched(read(…), 1000)\`** هي قلب الحل. البنك يريد أسئلة كثيرة معاً، والذاكرة تريد أسطراً قليلة. وجزء من 1,000 سطر يكفي للاثنين: انظر أولاً أي الأسعار يحتاج إليها، ثم اسأل مرة، ثم احسب.
- **\`Lately\` هي \`OrderedDict\`.** الأقدم في الأمام، فلا تنظر إلا إلى الأمام. و\`pop\` قبل الإضافة مهمة: وإلا احتفظ من عاد بمكانه القديم، ولم يُرمَ من وراءه أبداً.
- **\`datetime.strptime\` ما زالت هناك.** ‏\`fromisoformat\` أسرع، لكنها تقبل أشكالاً أكثر، مثل \`2026-12-01\`. عندها يصير سطر يعدّه الحَكَم مكسوراً سطراً سليماً. الوقت لا يستحق رقماً مختلفاً.
- **التقريب هو تقريب \`slow.py\`** حرفاً بحرف: \`round(each * 100 * pieces * rate)\` لكل سطر. بترتيب آخر تختلف الهللة الأخيرة أحياناً.
- **\`names.get(product) or f"unknown …"\`** تأتي قبل الجمع، فقد يكون لمنتجين الاسم نفسه.
- **في المكتب ثلاثة أفكار:** من يحق له، وما الذي يغيّر الجواب، وإصدار الفرع. والباقي يفعله \`once.py\`.
- **\`changed\` لا تحذف شيئاً.** ترفع رقماً في المفتاح. والصفحة التي تُصنع في هذه اللحظة تجهز تحت الرقم القديم، ولن يسأل عنه أحد. والإصدارات القديمة تُرمى حين تزيد الصفحات على مئة.

**وما لم نره حتى جرّبنا:**

1. مرّت تسعة من البرامج الخاطئة من اختباراتنا في البداية. في أربعة منها كان الترتيب وحده خطأ، وكانت بيانات اختبارنا مرتبة أصلاً. **البيانات المرتبة بطبيعتها لا تختبر شيئاً.**
2. اثنان من التسعة لا يظهران إلا مع ملف فيه أكثر من 1,000 سطر. وكان في اختبارنا 840، أي جزء واحد فقط. من يعمل بالأجزاء يختبر بجزأين.
3. طلب \`play.py\` صفحة جديدة بعد 61 ثانية، ففشل حلنا نحن: يضيف \`once.py\` إلى كل عمر حتى العُشر، عمداً. والحد في الاختبار يحتاج إلى السعة نفسها التي في البرنامج.

**بعض البرامج الخاطئة، وما قاله \`play.py\` عنها:**

- **السعر نفسه مرتين في جزء واحد.** «سُئل البنك 216 مرة عن 60 سعراً. وهي لا تتغير، فاسأل عن كل منها مرة.» كان الـ cache موجوداً، لكن أسئلة الجزء كلها كُتبت قبل أول جواب.
- **البنك واقف، والسعر 3.75.** «لم يجب البنك، ويقول تقريرك 2,964 سطراً كأن كل شيء بخير. نصف تقرير أسوأ من لا شيء.»
- **\`bisect_left\` بدل \`bisect_right\`.** في اليوم الذي يتغير فيه السعر يُؤخذ القديم. وفي كل الأيام الأخرى كل شيء صحيح.
- **السعر مقطوع لا مقرّب.** ظهر الخطأ في الملف 157 من 300. باليد ما كنت ستجده.
- **أحدث سعر لكل الأيام.** يتغير تقرير الشهر الماضي حين يرفع أحدهم سعراً اليوم.
- **لا يخرج شيء من النافذة أبداً.** قهوة كل شهر من العميل نفسه تصير «مرتين خلال عشر دقائق».
- **الاسم في المفتاح.** «يحتاج 200 زائر إلى 3 صفحات مختلفة، وصُنعت 4.» واحدة زائدة فقط هنا. ومع خمسين بائعاً تصير خمسين.
- **لا أحد ينظر إلى الفرع.** «سامي يبيع في جدة، وسأل عن الرياض، وحصل على: …» كانت الصفحة جاهزة، فأُعطيت بسرعة.
- **التغيير يمسح الصفحة فقط.** «سألت نور بعد التغيير، وحصلت على صفحة بدأت قبله.» وكانت كل التجارب الأخرى خضراء.
- **لا يُرمى شيء أبداً.** «في آخر اليوم ما زالت 400 صفحة محفوظة.» وما كان أي زائر ليلاحظ.

**وما ليس فيه:** عمليات كثيرة. أخذ 400,000 سطر 12 ثانية هنا، ولا أحد ينتظر ذلك ليلاً. وإذا صارت عشرين مليوناً يوماً، فسيساعد \`parts.py\` من اليوم 4، لكن انتبه عندها إلى \`twice\`: قد يقف الزوج على جانبي الحد. والمكتب يصلح لنسخة واحدة من الخادم. ومع نسخ كثيرة يجب أن تصل \`changed\` إليها كلها: ضع الإصدار في قاعدة البيانات. والأسعار تُقرأ مرة في البداية. فإذا غيّر أحدهم سعراً والتقرير يعمل، ظهر في التقرير التالي.`,
`The solution below was tried as it is: 46 tests in two seconds, and then \`play.py\`, which takes about six: 10 trials of 10. Then we wrote 61 programs that are wrong on purpose, with one change in each. \`play.py\` finds every one of them, and so do the tests.

**Before and after, with a file of 16,000 lines:**

| | \`slow.py\` | \`night.py\` |
|---|---|---|
| questions to the database | 47,487 | 3 |
| journeys to the bank | 3,146 | 16 |
| waiting for them (1 ms and 80 ms each, calculated) | 299 s | 1.3 s |
| our own work (measured on our computer) | 15 s | 0.24 s |
| the highest memory | grows with the file | about 1 MB |

Look at the two lines in the middle. Whoever had begun with the profiler would have repaired 15 of 314 seconds, with much work. The bank alone was 252 of them. **First who waits for whom, and then the profiler.**

**The seven expensive lines of \`slow.py\`:**

1. \`bank.rate(…)\` for each line: 3,146 journeys for 67 different rates.
2. \`name_of\`: one question for each line, and there are only 40 products.
3. \`[customer for … in db.execute(…)]\` inside of a list: the whole stop list is fetched anew for each line.
4. \`is_cheap\`: one question for each line, and a walk through all prices.
5. \`rows.append(row)\`: the whole file in the memory, as dictionaries.
6. \`for other in rows[:i]\`: the real square. It also copies the list each time.
7. \`sum(… for row in rows if …)\` for each month and each product. As long as there are forty products, this is no catastrophe. With four thousand it would be.

**Read it in this order:** first \`report\`, where the whole work stands in a single loop. Then \`Rates\`, \`Prices\`, \`Lately\` and \`Short\`, of which each has one thought. \`read\` comes next, and the desk at the end.

Notice:

- **\`batched(read(…), 1000)\`** is the heart of it. The bank wants many questions at once, and the memory wants few lines. A part of 1,000 lines is enough for both: first look which rates it needs, then ask once, then calculate.
- **\`Lately\` is an \`OrderedDict\`.** The oldest stand in front, so only the front has to be looked at. \`pop\` before the new entry is important: otherwise somebody who comes again keeps the old place, and those behind are never thrown out.
- **\`datetime.strptime\` is still there.** \`fromisoformat\` is faster, but takes more kinds of text, such as \`2026-12-01\`. Then a line that the judge calls broken would be a good one. The time is not worth a changed number.
- **The rounding is that of \`slow.py\`**, letter by letter: \`round(each * 100 * pieces * rate)\`, for each line. In another order the last halala is sometimes another one.
- **\`names.get(product) or f"unknown …"\`** comes before the sum, as two products may have the same name.
- **The desk has three lines of thought:** who may see it, what changes the answer, and the version of the branch. The rest is done by \`once.py\`.
- **\`changed\` deletes nothing.** It raises a number that is in the key. A page that is being made at this moment gets ready under the old number, and nobody asks for that one any more. Old versions are thrown out when there are more than a hundred pages.

**What we did not see until we tried it:**

1. Nine of the wrong programs got through our own tests at first. In four of them only the order was wrong, and our test data had been in the right order already. **Data that is tidy by nature tests nothing.**
2. Two of the nine showed themselves only with a file of more than 1,000 lines. Our test had 840, and so only one part. Whoever works in parts has to test with two of them.
3. \`play.py\` demanded a new page after 61 seconds, and our own solution failed: \`once.py\` adds up to a tenth to each age, on purpose. A limit in a test needs the same room as the program.

**Some of the wrong programs, and what \`play.py\` said about them:**

- **The same rate twice in one part.** “The bank was asked 216 times for 60 rates. They do not change, so ask once for each.” The cache was there, but all questions of a part were written down before the first answer.
- **The bank is down, and the rate is 3.75.** “The bank did not answer, and your report says 2,964 lines as if all were well. Half a report is worse than none.”
- **\`bisect_left\` in place of \`bisect_right\`.** On the day on which a price changes, the old one is still taken. On all other days everything is right.
- **The price is cut and not rounded.** It went wrong in file 157 of 300. By hand you would not have found it.
- **The newest price for all days.** A report about last month changes when somebody raises a price today.
- **Nothing ever leaves the window.** A coffee each month from the same customer is “twice within ten minutes”.
- **The name is in the key.** “200 visitors need 3 different pages, and 4 were made.” It is only one more here. With fifty sellers it would be fifty.
- **No look at the branch.** “Sami sells in Jeddah, asked for Riyadh, and got: …” The page was there already, so it was given out quickly.
- **A change only forgets the page.** “Noor asked after the change, and got a page that was begun before it.” All other trials were green.
- **Nothing is ever thrown away.** “At the end of the day 400 pages are still held.” No single visitor would have noticed it.

**What is not in it:** several processes. 400,000 lines took 12 seconds here, and nobody waits for that at night. If one day it is twenty million, \`parts.py\` of day 4 helps, but then \`twice\` needs care: a pair may stand on both sides of an edge. The desk is good for one copy of the server. With several of them, \`changed\` has to reach all: put the version into the database. And the prices are read once at the beginning. If somebody changes one while the report is running, it is in the next report.`),
  solutionCode: `# ----- night.py -----
"""night.py: the same report in seconds, and a desk that shows it to many people at once."""
import csv
from bisect import bisect_right
from collections import Counter, OrderedDict, defaultdict
from datetime import datetime, timedelta
from heapq import nsmallest
from itertools import batched

from once import Once

COLUMNS, MOST, PART, TEN = 7, 20, 1000, timedelta(minutes=10)


class Prices:
    """All prices, read once: for each product its days in order, and next to them the prices."""

    def __init__(self, db):
        self.days, self.halalas = defaultdict(list), defaultdict(list)
        for product, since, halalas in db.execute("SELECT product, since, halalas FROM price ORDER BY since"):
            self.days[product].append(since)
            self.halalas[product].append(halalas)

    def on(self, product, day):
        at = bisect_right(self.days[product], day) if product in self.days else 0
        return self.halalas[product][at - 1] if at else None


class Rates:
    """Asks the bank for what is missing, for many lines at once, and never for the same thing twice."""

    def __init__(self, bank):
        self.bank, self.known = bank, {}

    def learn(self, rows):
        missing = list(dict.fromkeys(pair for row in rows if row[6] != "SAR" and (pair := (row[1][:10], row[6])) not in self.known))
        for part in batched(missing, 50):
            self.known |= self.bank.rates(list(part))

    def of(self, row):
        return 1 if row[6] == "SAR" else self.known[row[1][:10], row[6]]


class Lately:
    """Who bought what in the last ten minutes? Older ones go, so it stays small."""

    def __init__(self):
        self.seen = OrderedDict()

    def before(self, row, now):
        while self.seen and now - next(iter(self.seen.values()))[1] > TEN:
            self.seen.popitem(last=False)
        key = row[2], row[3]
        before = self.seen.pop(key, None)                                      # take it out, so that the new one stands at the end
        self.seen[key] = row[0], now
        return before and before[0]


class Short:
    """How many there are, and the first twenty of them."""

    def __init__(self):
        self.found, self.first = 0, []

    def add(self, item):
        self.found += 1
        if len(self.first) < MOST:
            self.first.append(item)


def read(lines, counted):
    for row in csv.reader(lines):
        if not row:
            continue                                                           # DictReader leaves out empty lines as well
        try:
            if len(row) != COLUMNS or row[6] not in ("SAR", "USD", "EUR"):
                raise ValueError("not a line of the shop")
            now, pieces, each, customer = datetime.strptime(row[1], "%Y-%m-%dT%H:%M:%S"), int(row[4]), float(row[5]), int(row[2])
            if pieces < 1 or each < 0:
                raise ValueError("no such number")
        except ValueError:
            counted["bad"] += 1
            continue
        counted["lines"] += 1
        yield row, now, pieces, each, customer


def report(lines, db, bank):
    names, stop_list = dict(db.execute("SELECT id, name FROM product")), {customer for (customer,) in db.execute("SELECT customer FROM stop_list")}
    prices, rates, lately = Prices(db), Rates(bank), Lately()
    counted, months, products, stopped, cheap, twice = Counter(), Counter(), Counter(), Short(), Short(), Short()
    for part in batched(read(lines, counted), PART):                           # one part is in the memory, and never the whole file
        rates.learn(row for row, *_ in part)
        for row, now, pieces, each, customer in part:
            number, day, product = row[0], row[1][:10], row[3]
            halalas = round(each * 100 * pieces * rates.of(row))
            months[day[:7]] += halalas
            products[names.get(product) or f"unknown ({product})"] += halalas
            if customer in stop_list:
                stopped.add(number)
            if row[6] == "SAR" and (valid := prices.on(product, day)) is not None and round(each * 100) < valid:
                cheap.add(number)
            if before := lately.before(row, now):
                twice.add([before, number])
    best = nsmallest(10, products.items(), key=lambda item: (-item[1], item[0]))
    return {"lines": counted["lines"], "bad": counted["bad"], "months": [list(item) for item in sorted(months.items())], "best": [list(item) for item in best],
            "stopped": vars(stopped), "cheap": vars(cheap), "twice": vars(twice)}


class Desk:
    """Shows the pages. make(branch, language, full) is slow: full is the page for the owner, with what the others may not see."""

    def __init__(self, make, clock, good=60, usable=600):
        self.make, self.versions = make, Counter()
        self.kept = Once(good, usable, most=100, clock=clock)

    async def page(self, person, branch, language):
        full = person["role"] == "owner"
        if not full and person["branch"] != branch:
            raise PermissionError(f"{person['name']} may not see {branch}")
        key = branch, language, full, self.versions[branch]                    # all that changes the answer, and nothing else
        return await self.kept.get(key, lambda: self.make(branch, language, full))

    def changed(self, branch):
        """A page that is being made at this moment gets ready under the old number, and nobody asks for that one any more."""
        self.versions[branch] += 1

# ----- tests/test_night.py -----
import asyncio
import random
import sqlite3
import tracemalloc

import pytest

import night
import slow

TABLES = """CREATE TABLE product (id TEXT PRIMARY KEY, name TEXT); CREATE TABLE price (product TEXT, since TEXT, halalas INTEGER); CREATE TABLE stop_list (customer INTEGER);
INSERT INTO product VALUES ('C1', 'Coffee'), ('C2', 'Coffee'), ('G1', 'Grinder'); INSERT INTO stop_list VALUES (7);
INSERT INTO price VALUES ('C1', '2026-12-10', 8000), ('C1', '2026-12-01', 7000), ('G1', '2026-12-05', 30000), ('C2', '2026-12-01', 115);"""


class Bank:
    def __init__(self, broken=False):
        self.broken, self.journeys = broken, []

    def rates(self, pairs):
        if self.broken and self.journeys:
            raise ConnectionError("no answer")
        assert 0 < len(pairs) <= 50
        self.journeys.append(list(pairs))
        return {(day, currency): {"USD": 3.75, "EUR": 4.25}[currency] + int(day[-2:]) / 1000 for day, currency in pairs}

    def rate(self, day, currency):
        return self.rates([(day, currency)])[day, currency]


@pytest.fixture
def db():
    db = sqlite3.connect(":memory:")
    db.executescript(TABLES)
    yield db
    db.close()


def line(number=1, time="2026-12-01T10:00:00", customer=5, product="C1", pieces=1, each="70.00", currency="SAR"):
    return f"A-{number},{time},{customer},{product},{pieces},{each},{currency}\\n"


def made(db, *lines, bank=None):
    return night.report(iter(lines), db, bank or Bank())


# ----- the report -----
def test_an_empty_file(db):
    nothing = {"found": 0, "first": []}
    assert made(db) == {"lines": 0, "bad": 0, "months": [], "best": [], "stopped": nothing, "cheap": nothing, "twice": nothing}


@pytest.mark.parametrize("broken", ["hello\\n", "A-1,2026-12-01\\n", line().replace(",C1", ",,C1"), line(time="2026/12/01T10:00:00"), line(time="2026-12-32T10:00:00"), line(customer="Reem"), line()[:-1] + ",more\\n",
                                    line(pieces=0), line(pieces="two"), line(each="-1"), line(each="free"), line(currency="YEN")])
def test_a_broken_line_is_counted_and_nothing_else(db, broken):
    said = made(db, line(1), broken, line(2, customer=6))
    assert (said["lines"], said["bad"], said["months"]) == (2, 1, [["2026-12", 14000]])


def test_an_empty_line_is_not_even_broken(db):
    assert made(db, line(), "\\n", "\\n")["bad"] == 0


def test_products_with_one_name_count_together_and_unknown_ones_are_named(db):
    said = made(db, line(1, product="G1", each="140"), line(2, product="C1"), line(3, product="X"), line(4, product="C2"))
    assert said["best"] == [["Coffee", 14000], ["Grinder", 14000], ["unknown (X)", 7000]], "equal ones by name"


def test_only_the_ten_best(db):
    best = made(db, *(line(i, product=f"N{i:02}", each=i + 1) for i in range(12)))["best"]
    assert len(best) == 10 and best[0] == ["unknown (N11)", 1200] and best[-1] == ["unknown (N02)", 300]


@pytest.mark.parametrize("day, each, cheap", [("2026-12-01", "69.99", 1), ("2026-12-01", "70.00", 0), ("2026-12-09", "75.00", 0), ("2026-12-10", "75.00", 1), ("2026-11-30", "1.00", 0), ("2027-01-15", "79.99", 1)])
def test_the_price_that_was_valid_on_the_day(db, day, each, cheap):
    assert made(db, line(time=f"{day}T10:00:00", each=each))["cheap"] == {"found": cheap, "first": ["A-1"] * cheap}


def test_a_price_in_dollars_is_not_compared(db):
    assert made(db, line(each="1", currency="USD"))["cheap"]["found"] == 0


@pytest.mark.parametrize("second, twice", [(line(2, "2026-12-01T10:10:00"), 1), (line(2, "2026-12-01T10:10:01"), 0), (line(2), 1), (line(2, customer=6), 0), (line(2, product="C2"), 0)])
def test_twice_within_ten_minutes(db, second, twice):
    assert made(db, line(1), second)["twice"] == {"found": twice, "first": [["A-1", "A-2"]] * twice}


def test_a_price_is_rounded_before_it_is_compared(db):
    assert 1.15 * 100 < 115 and made(db, line(product="C2", each="1.15"))["cheap"]["found"] == 0


def test_months_are_in_order_whatever_was_sold(db):
    assert made(db, line(1, "2026-12-31T23:59:59"), line(2, "2027-01-01T00:00:00", each="900"), line(3, "2027-01-02T00:00:00"))["months"] == [["2026-12", 7000], ["2027-01", 97000]]


def test_one_who_comes_again_does_not_hold_the_window_open(db):
    lines = [line(1, "2026-12-01T10:00:00"), line(2, "2026-12-01T10:01:00", customer=6), line(3, "2026-12-01T10:09:00"), line(4, "2026-12-01T10:12:00", customer=6)]
    assert made(db, *lines)["twice"]["first"] == [["A-1", "A-3"]]


def test_three_times_in_a_row_and_others_in_between(db):
    lines = [line(1, "2026-12-01T10:00:00"), line(2, "2026-12-01T10:08:00"), line(3, "2026-12-01T10:09:00", customer=8), line(4, "2026-12-01T10:16:00"), line(5, "2026-12-01T10:19:00", customer=8)]
    assert made(db, *lines)["twice"]["first"] == [["A-1", "A-2"], ["A-2", "A-4"], ["A-3", "A-5"]]


def test_all_are_counted_and_twenty_are_shown(db):
    assert made(db, *(line(i, customer=7) for i in range(30)))["stopped"] == {"found": 30, "first": [f"A-{i}" for i in range(20)]}


def test_the_same_as_the_slow_one(db):
    for seed in range(60):
        chance, lines, minute = random.Random(seed), [], 0
        for i in range(40):
            minute += chance.choice([0, 1, 5, 11, 700])
            lines.append(line(i, f"2026-12-{1 + minute // 1440:02}T{minute // 60 % 24:02}:{minute % 60:02}:00", chance.choice([5, 7]), chance.choice(["C1", "C2", "G1", "X"]), chance.randrange(3),
                              chance.choice(["70", "75.5", "300", "x"]), chance.choice(["SAR", "SAR", "USD", "EUR"])))
        assert made(db, *lines) == slow.report(iter(lines), db, Bank()), seed


def test_each_rate_is_asked_once_and_many_together(db):
    bank, asked = Bank(), []
    db.set_trace_callback(asked.append)
    lines = 2 * [line(i, f"2026-{1 + i // 28 % 12:02}-{1 + i % 28:02}T10:00:00", currency=currency) for i in range(280) for currency in ("USD", "EUR", "SAR")]
    made(db, *lines, bank=bank)
    pairs = [pair for journey in bank.journeys for pair in journey]
    assert len(pairs) == len(set(pairs)) == 560 and len(bank.journeys) <= 14 and len(asked) <= 5


def test_an_error_of_the_bank_comes_out(db):
    with pytest.raises(ConnectionError):
        made(db, *(line(i, f"2026-{1 + i // 28:02}-{1 + i % 28:02}T10:00:00", currency="USD") for i in range(200)), bank=Bank(broken=True))


def test_the_file_is_never_in_the_memory(db):
    def peak(many):
        tracemalloc.start()
        try:
            night.report((line(i, f"2026-12-{1 + i * 28 // many:02}T{i * 672 // many % 24:02}:00:00", i) for i in range(many)), db, Bank())
            return tracemalloc.get_traced_memory()[1]
        finally:
            tracemalloc.stop()
    assert peak(8_000) < peak(2_000) + 500_000


# ----- the desk -----
OWNER, SELLER, OTHER = {"name": "Huda", "role": "owner", "branch": "Riyadh"}, {"name": "Sara", "role": "seller", "branch": "Riyadh"}, {"name": "Noor", "role": "seller", "branch": "Riyadh"}


class Office:
    def __init__(self):
        self.now, self.number, self.made, self.broken, self.gate = 0.0, 1, [], False, asyncio.Event()
        self.gate.set()
        self.desk = night.Desk(self.make, lambda: self.now)

    async def make(self, branch, language, full):
        number = self.number
        self.made.append((branch, language, full))
        await self.gate.wait()
        if self.broken:
            raise OSError("down")
        return branch, language, full, number

    async def page(self, person=SELLER, branch="Riyadh", language="en"):
        return await asyncio.wait_for(self.desk.page(person, branch, language), 2)


async def settle():
    for _ in range(10):
        await asyncio.sleep(0)


def in_the_office(test):
    def run():
        async def inside():                                                    # the Office needs a loop that is running
            await test(Office())
        asyncio.run(inside())
    run.__name__ = test.__name__
    return run


@in_the_office
async def test_each_sees_only_what_is_allowed(office):
    assert await office.page(OWNER) == ("Riyadh", "en", True, 1) and await office.page(SELLER) == ("Riyadh", "en", False, 1)
    await office.page(OWNER, "Jeddah")
    with pytest.raises(PermissionError):
        await office.page(SELLER, "Jeddah")
    assert len(office.made) == 3


@in_the_office
async def test_language_is_in_the_key_and_the_name_is_not(office):
    assert (await office.page(SELLER, language="ar"))[1] == "ar" and (await office.page(SELLER))[1] == "en"
    await office.page(OTHER)
    assert len(office.made) == 2


@in_the_office
async def test_many_at_once_wait_for_one_page(office):
    assert len(set(await asyncio.gather(*(office.page() for _ in range(50))))) == 1 and len(office.made) == 1


@in_the_office
async def test_an_old_page_now_and_a_new_one_behind_it(office):
    await office.page()
    office.now, office.number = 70, 2
    office.gate.clear()
    assert (await office.page())[3] == 1
    office.gate.set()
    await settle()
    assert (await office.page())[3] == 2 and len(office.made) == 2


@in_the_office
async def test_while_it_is_broken_an_old_page_is_good_enough_but_not_for_ever(office):
    await office.page()
    office.now, office.broken = 590, True
    assert (await office.page())[3] == 1
    await settle()
    office.now = 700
    with pytest.raises(OSError):
        await office.page()
    await settle()
    office.broken = False
    assert await office.page()


@in_the_office
async def test_after_a_change_nobody_sees_the_old_page(office):
    await office.page()
    await office.page(OWNER, "Jeddah")
    office.number = 2
    office.desk.changed("Riyadh")
    assert (await office.page())[3] == 2 and (await office.page(OWNER))[3] == 2
    await office.page(OWNER, "Jeddah")
    assert office.made.count(("Jeddah", "en", True)) == 1


@in_the_office
async def test_a_page_that_was_begun_before_the_change(office):
    office.gate.clear()
    early = asyncio.create_task(office.page())
    await settle()
    office.number = 2
    office.desk.changed("Riyadh")
    late = asyncio.create_task(office.page(OTHER))
    await settle()
    office.gate.set()
    await early
    assert (await late)[3] == 2 and (await office.page())[3] == 2


@in_the_office
async def test_one_who_leaves_does_not_stop_the_others(office):
    office.gate.clear()
    leaves, stays = asyncio.create_task(office.desk.page(SELLER, "Riyadh", "en")), asyncio.create_task(office.page(OTHER))
    await settle()
    leaves.cancel()
    await settle()
    office.gate.set()
    assert (await stays)[3] == 1


@in_the_office
async def test_old_pages_are_thrown_away(office):
    for _ in range(500):
        office.desk.changed("Riyadh")
        await office.page()
    assert len(office.desk.kept.kept) <= 100`,
  pitfalls: [
    B('بدأت بالـ profiler، فرأيت `strptime` في الأعلى، وقضيت يوماً في كتابة قارئ أسرع للتاريخ. وصار التقرير أسرع بأربع ثوانٍ من خمس دقائق. عدّ أولاً ما تنتظره من غيرك. الـ profiler لمن يعمل، لا لمن ينتظر.', 'You began with the profiler, saw `strptime` at the top, and spent a day on a faster reader for dates. The report became four seconds faster, out of five minutes. First count what you wait for. A profiler is for one who works, and not for one who waits.'),
    B('غيّرت كل شيء في مساء واحد، فصار سريعاً، ومجموع ديسمبر أقل بـ 0.01 ريال. ثم بحثت ثلاثة أيام عن هللة. غيّر شيئاً واحداً، وقارن بالقديم، ثم التالي. التجربة الثانية تأخذ ثانية.', 'You changed everything in one evening, and it was fast, and the total of December was 0.01 SAR less. Then you looked for one halala for three days. Change one thing, compare with the old one, and then the next. Trial 2 takes a second.'),
    B('حذفت `slow.py` بعد أن نجح الجديد، فهو لم يعد مفيداً. بعد شهرين أضاف أحدهم خصماً إلى `night.py`، ولم يعد أحد يعرف ما الصحيح. القديم هو التعريف. مكانه مجلد الاختبارات، ويتغير معه حين تتغير القاعدة.', 'You deleted `slow.py` when the new one worked, as it was of no more use. Two months later somebody added a discount to `night.py`, and nobody knew any more what was right. The old one is the definition. Its place is the folder with the tests, and it changes as well when a rule changes.'),
    B('وضعت الصفحة في cache ونسيت `full` في المفتاح. كل الاختبارات كانت بحساب هدى. وأول بائع فتح الصفحة بعدها رأى ربح المتجر. جرّب كل cache بشخصين مختلفين، ومن له الأكثر يسأل أولاً.', 'You put the page into a cache, and forgot `full` in the key. All tests used the account of Huda. The first seller who opened the page after that saw the profit of the shop. Try each cache with two different people, and let the one who may see more ask first.')
  ],
  test: [
    Q(B('تضاعفت الأسطر، وصار الوقت أربعة أضعاف. ماذا تبحث عنه في الكود؟', 'The lines doubled, and the time became four times as long. What do you look for in the code?'), [
      B('حلقة داخل حلقة، وقد تكون مختبئة في كلمة', 'a loop in a loop, and it may hide in a word'),
      B('قراءة الملف نفسه مرتين من القرص في البداية', 'the same file that is read twice from the disk at the start'),
      B('مكتبة تُحمّل من جديد مع كل سطر جديد', 'a library that is loaded anew with each new line'),
      B('فرزاً واحداً للقائمة كلها قبل الطباعة', 'a single sorting of the whole list before it is printed')
    ], B('أربعة أضعاف تعني كل سطر مع كل سطر. والحلقة الثانية قد تكون `in` مع قائمة أو `insert(0, …)`.', 'Four times means each line against each line. The second loop can be `in` with a list, or `insert(0, …)`.')),
    T(B('ألفا سطر في 0.05 ثانية، والوقت ينمو مع المربع. كم ثانية لمليون سطر؟ اكتب ما يطبعه الكود.\n\n```python\ntimes = 1_000_000 // 2_000\nprint(round(0.05 * times * times))\n```', 'Two thousand lines in 0.05 seconds, and the time grows with the square. How many seconds for a million? Write what the code prints.\n\n```python\ntimes = 1_000_000 // 2_000\nprint(round(0.05 * times * times))\n```'), ['12500', '12,500'], B('500 ضعف من الأسطر، و250,000 ضعف من الوقت: نحو ثلاث ساعات ونصف. تعرف هذا اليوم، لا في الليلة التي يصل فيها الملف الكبير.', '500 times as many lines, and 250,000 times as long: about three and a half hours. You know this today, and not in the night in which the large file arrives.'), {}),
    Q(B('ضاعف عمر من 10 أسطر إلى 20، فبقي الوقت كما هو. ماذا نعرف؟', 'Omar doubled from 10 lines to 20, and the time stayed the same. What do we know?'), [
      B('لا شيء، فقد قاس بداية البرنامج فقط', 'nothing, as only the start of the program was measured'),
      B('الوقت لا يعتمد على عدد الأسطر أبداً', 'the time does not depend on the number of lines at all'),
      B('البرنامج يمر على كل سطر مرة واحدة', 'the program walks over each line exactly once'),
      B('الفرز هو ما يأخذ الوقت في البرنامج', 'it is the sorting that takes the time in this program')
    ], B('ابدأ بحجم يأخذ عشرات من أجزاء الألف من الثانية على الأقل، ثم انظر إلى الخطوة من `2n` إلى `4n`.', 'Begin with a size that takes some tens of milliseconds at least, and then look at the step from `2n` to `4n`.')),
    T(B('جولات الطريقتين بالثواني. متى نقول «أسرع»؟ اكتب ما يطبعه الكود.\n\n```python\nold = [2.1, 2.4, 2.2]\nnew = [1.9, 2.3, 2.0]\nprint("faster" if max(new) < min(old) else "unknown")\n```', 'The rounds of the two ways, in seconds. When do we say “faster”? Write what the code prints.\n\n```python\nold = [2.1, 2.4, 2.2]\nnew = [1.9, 2.3, 2.0]\nprint("faster" if max(new) < min(old) else "unknown")\n```'), ['unknown'], B('أبطأ جولة للجديد (2.3) ليست أسرع من أسرع جولة للقديم (2.1). الأرقام تتداخل، فقل: لا نعرف.', 'The slowest round of the new one (2.3) is not faster than the fastest of the old one (2.1). They overlap, so say: we do not know.'), {}),
    Q(B('كم تحتاج الدالة نفسها من الوقت؟ أي رقم من عشر جولات تأخذ؟', 'How much time does the function itself need? Which number of ten rounds do you take?'), [
      B('الأسرع', 'the fastest'),
      B('الأبطأ', 'the slowest'),
      B('متوسط الكل', 'the average of all'),
      B('الجولة الأولى', 'the first round')
    ], B('البرامج الأخرى تبطئك ولا تسرّعك. أما سؤال «كم ينتظر العميل؟» فيحتاج إلى الوسط والحالات البطيئة.', 'Other programs can slow you down, and cannot speed you up. But “how long does the customer wait?” needs the middle and the slow cases.')),
    T(B('الرسم يأخذ 6 ثوانٍ من 150. ما أقصى ما يمكن أن تكسبه منه، بالمئة؟ اكتب ما يطبعه الكود.\n\n```python\nchart, total = 6, 150\nprint(chart * 100 // total)\n```', 'The chart takes 6 seconds of 150. What is the most that you can win with it, in percent? Write what the code prints.\n\n```python\nchart, total = 6, 150\nprint(chart * 100 // total)\n```'), ['4'], B('هذا هو السقف، حتى لو صار الرسم بلا وقت. اكتبه قبل أن تبدأ، فقد يوفر عليك أسبوعاً.', 'This is the ceiling, even if the chart took no time at all. Write it down before you begin, and it may save you a week.'), {}),
    Q(B('التقرير يأخذ 180 ثانية، و176 منها انتظار لقاعدة البيانات. ماذا يعطيك معالج أسرع مرتين؟', 'The report takes 180 seconds, and for 176 of them it waits for the database. What does a processor give you that is twice as fast?'), [
      B('نحو ثانيتين', 'about two seconds'),
      B('نصف الوقت، أي 90 ثانية', 'half of the time, so 90 seconds'),
      B('نحو دقيقة واحدة', 'about one minute'),
      B('أربعة أضعاف السرعة', 'four times the speed')
    ], B('يعمل المعالج 4 ثوانٍ فقط، فتصير 2. من ينتظر لا يفيده أن يفكر أسرع.', 'The processor only works for 4 seconds, which become 2. Who waits has no use of thinking faster.')),
    Q(B('تريد الدالة التي تعمل بنفسها أكثر من غيرها. بأي عمود ترتّب جدول `cProfile`؟', 'You want the function that works most by itself. By which column do you sort the table of `cProfile`?'), [
      B('`tottime`', '`tottime`'),
      B('`cumtime`', '`cumtime`'),
      B('`ncalls`', '`ncalls`'),
      B('`filename`', '`filename`')
    ], B('`cumtime` فيه وقت كل من استدعتهم، ولهذا تقف `main` في أعلاه دائماً.', '`cumtime` has the time of all that it has called in it, which is why `main` always stands at its top.')),
    Q(B('دالة `clean` في أعلى الجدول: 25,200 استدعاء، وعندنا 200 اسم فقط. ماذا تفعل؟', 'The function `clean` is at the top: 25,200 calls, and we only have 200 names. What do you do?'), [
      B('أصعد إلى من يستدعيها', 'I go up to those who call it'),
      B('أكتبها من جديد بلا تعبيرات نمطية', 'I write it anew, without regular expressions'),
      B('أوزّعها على ستة معالجات معاً', 'I share it out among six processors'),
      B('أحذفها، فالأسماء نظيفة في الغالب', 'I delete it, as the names are mostly clean')
    ], B('الرقم أكبر بكثير من عدد الأشياء. تنظيف كل اسم مرة يكفي، و`clean` نفسها لا نلمسها.', 'The number is far larger than the number of things. It is enough to clean each name once, and `clean` itself stays as it is.')),
    T(B('كم مرة عملت `clean`؟ اكتب ما يطبعه الكود.\n\n```python\ncalls = 0\ndef clean(name):\n    global calls\n    calls += 1\n    return name.strip().lower()\nprices = ["Coffee", "Mug", "Brava"]\nfor name in ["mug ", "brava"]:\n    [price for price in prices if clean(price) == clean(name)]\nprint(calls)\n```', 'How often did `clean` work? Write what the code prints.\n\n```python\ncalls = 0\ndef clean(name):\n    global calls\n    calls += 1\n    return name.strip().lower()\nprices = ["Coffee", "Mug", "Brava"]\nfor name in ["mug ", "brava"]:\n    [price for price in prices if clean(price) == clean(name)]\nprint(calls)\n```'), ['12'], B('اسمان × ثلاثة أسعار × تنظيفان = 12. مع التنظيف قبل الحلقة: 5 فقط.', 'Two names × three prices × two cleanups = 12. With the cleaning before the loop it would be 5.'), {}),
    Q(B('الدالة الصغيرة `vat` تأخذ 19% في جدول `cProfile`. ماذا تفعل قبل أن تغيّرها؟', 'The small function `vat` takes 19% in the table of `cProfile`. What do you do before you change it?'), [
      B('أقيس وقتها بالساعة بلا مراقب', 'I measure it with the clock, and without the watcher'),
      B('أنسخ سطرها في كل مكان يستدعيها', 'I copy its line into each place from which it is called'),
      B('أشغّل المراقب مدة أطول، فيصير دقيقاً', 'I let the watcher run for longer, and so it gets exact'),
      B('أكتبها بلغة C، فهي تُستدعى كثيراً', 'I write it in C, as it is called so very often')
    ], B('كتابة الدخول والخروج تأخذ أطول من عمل الدالة. في قياسنا: 6% بالساعة، و19% بالمراقب.', 'To write down the entry and the exit takes longer than the work itself. We measured 6% with the clock, and 19% with the watcher.')),
    Q(B('مئة صورة في ثلث ثانية أعطت نتيجتين مختلفتين في مرتين. ما السبب؟', 'Photos of a program that runs for a third of a second gave two different results. Why?'), [
      B('العينة صغيرة جداً', 'the sample is very small'),
      B('البرنامج يغيّر ترتيب أسطره', 'the program changes the order of its lines'),
      B('الصور تبطئ الدوال الصغيرة', 'the photos slow the small functions down'),
      B('المعالج يسخن في المرة الأولى', 'the processor gets warm in the first run')
    ], B('كأي عينة: عدد قليل من الصور يعطي مدى واسعاً. دعه يعمل نصف دقيقة.', 'As with any sample: a few photos give a wide range. Let it run for half a minute.')),
    Q(B('خمس صور بـ `py-spy dump`: السطر نفسه، و`active` في كل مرة. ما الأقرب؟', 'Five photos with `py-spy dump`: the same line, and `active` each time. What is most likely?'), [
      B('حلقة بلا نهاية، أو عمل كبير', 'a loop without an end, or one large call'),
      B('انتظار جار لم يرد، وبلا `timeout`', 'a wait for a neighbour, without a `timeout`'),
      B('خيطان ينتظر كل منهما قفل الآخر', 'two threads that wait for each other'),
      B('برنامج انتهى ولم يُغلق بعد', 'a program that has ended, but is not closed')
    ], B('`active` تعني أنه يعمل. من ينتظر يظهر `idle`.', '`active` means that it works. One who waits shows up as `idle`.')),
    O(B('الساعة الثالثة ليلاً، والعامل واقف. رتّب ما تفعله.', 'It is three o\'clock at night, and the worker stands still. Put in order what you do.'), [
      B('أجد رقم البرنامج الذي يعمل الآن', 'I find the number of the program that is running'),
      B('ألتقط خمس صور، وبينها ثوانٍ', 'I take five photos, with some seconds in between'),
      B('أقرأ أعمق سطر من ملفاتنا في كل صورة', 'I read the deepest line of our own files in each of them'),
      B('أشغّل العامل من جديد', 'I start the worker again'),
      B('أضيف `timeout` إلى ذلك السطر، وأختبره', 'I add a `timeout` to that line, and test it')
    ], B('الصورة قبل إعادة التشغيل، وإلا ضاع السبب. وإعادة التشغيل وحدها تعني أن تعود غداً في الثالثة.', 'The photos come before the new start, or else the reason is gone. And a new start alone means that you are back at three tomorrow.')),
    Q(B('`left.pop(0)` داخل حلقة على قائمة طويلة بطيء. ما البديل؟', '`left.pop(0)` in a loop over a long list is slow. What do you take in its place?'), [
      B('`deque` و`popleft()`', 'a `deque` and `popleft()`'),
      B('`set` و`remove()`', 'a `set` and `remove()`'),
      B('`tuple` و`left[1:]`', 'a `tuple` and `left[1:]`'),
      B('`sorted` و`pop()`', '`sorted` and `pop()`')
    ], B('`pop(0)` تحرّك كل من خلفها خطوة. و`left[1:]` تنسخ القائمة كلها في كل مرة.', '`pop(0)` moves everybody behind it by one place. And `left[1:]` copies the whole list each time.')),
    T(B('رقم العميل مكتوب مرتين. اكتب ما يطبعه الكود: الخصم في الحلقة القديمة، ثم في القاموس.\n\n```python\nrows = [(7, 10), (9, 0), (7, 15)]\nprint(next(d for n, d in rows if n == 7), dict(rows)[7])\n```', 'A customer is written down twice. Write what the code prints: the discount of the old loop, and then that of the dictionary.\n\n```python\nrows = [(7, 10), (9, 0), (7, 15)]\nprint(next(d for n, d in rows if n == 7), dict(rows)[7])\n```'), ['10 15'], B('الحلقة تأخذ الأول، والقاموس يحفظ الأخير. المكرر خطأ في البيانات، فليقل البرنامج إنه موجود.', 'The loop takes the first one, and a dictionary keeps the last. It is a mistake in the data, so let the program say that it is there twice.'), {}),
    T(B('ثلاثة أيام في القائمة. كم طلباً من اليوم 2 إلى اليوم 3، مع اليومين؟ اكتب ما يطبعه الكود.\n\n```python\nfrom bisect import bisect_left, bisect_right\ndays = [1, 2, 2, 3, 3, 3]\nprint(bisect_right(days, 3) - bisect_left(days, 2))\n```', 'How many orders are there from day 2 to day 3, with both of them? Write what the code prints.\n\n```python\nfrom bisect import bisect_left, bisect_right\ndays = [1, 2, 2, 3, 3, 3]\nprint(bisect_right(days, 3) - bisect_left(days, 2))\n```'), ['5'], B('من `left` للأول إلى `right` للأخير. مع `left` في الطرفين يضيع اليوم الأخير كله، ويبقى 2.', 'From `left` for the first to `right` for the last. With `left` at both ends the whole last day is missing, and 2 are left.'), {}),
    Q(B('تقرير ديسمبر ينقص يوماً، ولم يصرخ أحد. أي اختبار كان سيجده؟', 'The report of December lacks a day, and nothing cried out. Which test would have found it?'), [
      B('مقارنة مع البطيئة عند الأطراف', 'a comparison with the slow way, at all edges'),
      B('تشغيله على مليون طلب من منتصف الشهر', 'a run with a million orders of the middle of the month'),
      B('اختبار أن النتيجة ليست قائمة فارغة', 'a test that the result is not an empty list'),
      B('قياس وقته مرتين، بارداً ثم دافئاً', 'two measurements of its time, cold and warm')
    ], B('الخطأ يسكن في الأطراف، والوسط صحيح دائماً. والبطيئة الواضحة هي الحَكَم.', 'The mistake lives at the edges, and the middle is always right. The slow and clear way is the judge.')),
    T(B('نحتفظ بثلاثة أكبر فقط. من يقف في المقدمة؟ اكتب ما يطبعه الكود.\n\n```python\nimport heapq\nbest = []\nfor amount in [40, 10, 70, 20, 60]:\n    heapq.heappush(best, amount)\n    if len(best) > 3:\n        heapq.heappop(best)\nprint(best[0])\n```', 'We only keep the three largest. Which one stands in front? Write what the code prints.\n\n```python\nimport heapq\nbest = []\nfor amount in [40, 10, 70, 20, 60]:\n    heapq.heappush(best, amount)\n    if len(best) > 3:\n        heapq.heappop(best)\nprint(best[0])\n```'), ['40'], B('الأكبر ثلاثة هي 70 و60 و40، وأصغرها في المقدمة. الجديد يُقارن به وحده.', 'The three largest are 70, 60 and 40, and the smallest of them stands in front. A new one is only compared with that.'), {}),
    Q(B('قائمة «أكبر عشرة» نجحت شهراً، ثم توقفت بـ `TypeError: \'<\' not supported`. ما الذي حدث؟', 'The list of “the ten largest” worked for a month, and then stopped with `TypeError: \'<\' not supported`. What happened?'), [
      B('تساوى مبلغان، فقورن القاموسان بعدهما', 'two amounts were equal, so the dictionaries behind them were compared'),
      B('وصل مبلغ بالدولار بين مبالغ بالريال', 'an amount in dollars arrived between amounts in riyals, and was not converted'),
      B('امتلأت الكومة، فلا مكان للحادي عشر', 'the heap was full, and there was no place for number eleven'),
      B('جاء الطلب متأخراً بعد ساعة من وقته', 'an order came an hour late, and the heap had already been closed')
    ], B('رقم متسلسل في وسط الصف يحسم التساوي. والاختبار الذي كان ناقصاً: شيئان متساويان.', 'A running number in the middle of the row settles it. The test that was missing: two equal things.')),
    T(B('كم مرة قُرئ تاريخ فعلاً؟ اكتب ما يطبعه الكود.\n\n```python\nfrom functools import lru_cache\n@lru_cache\ndef day(text):\n    return int(text[-2:])\nfor text in ["2026-12-01", "2026-12-02"] * 500:\n    day(text)\nprint(day.cache_info().misses)\n```', 'How often was a date really read? Write what the code prints.\n\n```python\nfrom functools import lru_cache\n@lru_cache\ndef day(text):\n    return int(text[-2:])\nfor text in ["2026-12-01", "2026-12-02"] * 500:\n    day(text)\nprint(day.cache_info().misses)\n```'), ['2'], B('ألف سؤال وجوابان مختلفان. هذا هو المكان المناسب للحفظ: أسئلة كثيرة وأجوبة قليلة.', 'A thousand questions, and two different answers. This is the right place for keeping: many questions and few answers.'), {}),
    Q(B('متى لا تضع `@lru_cache` فوق دالة؟', 'When do you not put `@lru_cache` above a function?'), [
      B('إذا كان الجواب يعتمد على الساعة أو على ملف', 'if the answer depends on the clock or on a file'),
      B('إذا كانت الدالة تُستدعى أكثر من ألف مرة', 'if the function is called more than a thousand times'),
      B('إذا كان لها أكثر من معطى واحد', 'if it has more than a single argument'),
      B('إذا كانت تعيد نصاً لا رقماً', 'if it gives back a text and not a number')
    ], B('ما ليس في المعطيات يتغير دون أن يعرف الـ cache، فيصير الجواب القديم كذبة.', 'What is not in the arguments changes without the cache knowing, and the old answer becomes a lie.')),
    Q(B('ملف CSV حجمه 400 ميغابايت، والذاكرة 8 غيغابايت. هل يكفي أن تقرأه بـ `csv.DictReader` في قائمة؟', 'A CSV file has 400 megabytes, and the memory 8 gigabytes. Is it safe to read it into a list with `csv.DictReader`?'), [
      B('لا أعرف حتى أزن سطراً وأضرب في العدد', 'I do not know until I weigh a row, and multiply'),
      B('نعم، فالملف أصغر من الذاكرة بعشرين مرة', 'yes, as the file is twenty times smaller than that'),
      B('نعم، فـ Python يضغط النصوص في القوائم', 'yes, as Python packs the texts that are in lists'),
      B('لا، فالقائمة لا تقبل أكثر من مليون سطر', 'no, as a list takes a million rows at the most')
    ], B('حجم الملف على القرص ليس حجمه في Python، فكل رقم وكل قاموس له غلافه.', 'The size of a file on the disk is not its size in Python: each number and each dictionary has its wrapping.')),
    T(B('يزن الطلب 266 بايتاً في قاموس. كم غيغابايت لعشرة ملايين؟ اكتب ما يطبعه الكود.\n\n```python\nprint(266 * 10_000_000 / 1e9)\n```', 'An order weighs 266 bytes in a dictionary. How many gigabytes are ten million? Write what the code prints.\n\n```python\nprint(266 * 10_000_000 / 1e9)\n```'), ['2.66'], B('عملية ضرب واحدة قبل أن تبدأ. وفي أعمدة `array` كانت 19 بايتاً للطلب: أقل من 0.2 غيغابايت.', 'A single multiplication before you begin. In columns of an `array` an order had 19 bytes: less than 0.2 gigabytes.'), {}),
    Q(B('ماذا تقول أول أسطر `after.compare_to(before, "lineno")`؟', 'What do the first lines of `after.compare_to(before, "lineno")` tell you?'), [
      B('أين صُنع ما بقي في الذاكرة', 'where that was made which is left'),
      B('من يمسك الأشياء الآن بالضبط', 'who exactly is holding these things now'),
      B('أي الأسطر كانت الأبطأ', 'which of the lines were the slowest ones'),
      B('كم ذاكرة بقيت في الجهاز', 'how much memory the computer has left')
    ], B('السطر الذي صنعها ليس دائماً من يمسكها، لكنه يقودك إليه.', 'The line that made them is not always the one who holds them, but it leads you there.')),
    Q(B('قسّمت ملفاً بين ست عمليات. لمن السطر الذي يمر به الحد؟', 'You share a file out among six processes. To which part does a line belong that lies across an edge?'), [
      B('للجزء الذي يبدأ فيه السطر', 'to the part in which the line begins'),
      B('للجزء الذي ينتهي فيه السطر', 'to the part in which the line ends'),
      B('لكليهما، ثم يُحذف المكرر', 'to both, and doubles are taken out later'),
      B('للعملية الأولى التي تصل إليه', 'to the process that gets there first')
    ], B('قاعدة واحدة يعرفها الطرفان، فلا يضيع سطر ولا يُحسب مرتين.', 'One rule that both sides know, so no line is lost and none is counted twice.')),
    T(B('طلب في أول فبراير، في أي الأشهر يُحسب؟ اكتب ما يطبعه الكود.\n\n```python\nday = "2026-02-01"\nmonths = [("2026-01-01", "2026-02-01"), ("2026-02-01", "2026-03-01")]\nprint(sum(start <= day <= end for start, end in months), sum(start <= day < end for start, end in months))\n```', 'An order on the first of February: in how many months is it counted? Write what the code prints.\n\n```python\nday = "2026-02-01"\nmonths = [("2026-01-01", "2026-02-01"), ("2026-02-01", "2026-03-01")]\nprint(sum(start <= day <= end for start, end in months), sum(start <= day < end for start, end in months))\n```'), ['2 1'], B('مع الطرفين يُحسب مرتين، وهذا ما يفعله `BETWEEN`. من البداية إلى ما قبل النهاية: مرة واحدة.', 'With both ends it is counted twice, and this is what `BETWEEN` does. From the start up to just before the end: once.'), {}),
    Q(B('الوقت على الحائط 30 ثانية، والمعالج والقرص والجيران كلهم هادئون. ما الأقرب؟', '30 seconds on the wall, and processor, disk and neighbours are all quiet. What is most likely?'), [
      B('قفل، أو `sleep`، أو دور في طابور', 'a lock, a `sleep`, or a turn in a queue'),
      B('ملف أكبر من أن تسعه الذاكرة', 'a file that is too large for the memory'),
      B('حلقة داخل حلقة لم ينتبه لها أحد', 'a loop in a loop that nobody has noticed'),
      B('فهرس ناقص في قاعدة البيانات', 'an index that is missing in the database')
    ], B('ينتظر شيئاً لم تقسه. و`py-spy dump` يقول أين يقف.', 'It waits for something that you have not measured. `py-spy dump` says where it stands.')),
    Q(B('لماذا كان أبطأ حين أرسل عمر أربعمئة سؤال معاً في العمل؟', 'Omar sent four hundred questions together, and at work it became slower. Why?'), [
      B('القاعدة مشبعة، فطال الطابور', 'the database was saturated, so the queue grew'),
      B('الخيوط لا تعمل إلا على جهاز واحد', 'threads only work as long as there is a single computer'),
      B('الأسئلة وصلت بترتيب مختلف في كل مرة', 'the questions arrived in another order each time'),
      B('كل خيط حمّل Python كاملاً من جديد', 'each of the threads loaded the whole of Python anew')
    ], B('من يعمل طوال الوقت لا يعمل أسرع إذا زاد الواقفون أمامه. اسأل أقل، لا أكثر معاً.', 'One who works all the time does not work faster when more people stand in front of the door. Ask less, and not more at once.')),
    T(B('كم ثانية من الانتظار، إذا أخذ كل سؤال 120 جزءاً من ألف؟ اكتب ما يطبعه الكود: واحد لكل سطر، ثم 500 معاً.\n\n```python\nfrom math import ceil\nprint([ceil(4000 / size) * 120 // 1000 for size in (1, 500)])\n```', 'How many seconds of waiting, if each question takes 120 thousandths? Write what the code prints: one for each line, and then 500 at once.\n\n```python\nfrom math import ceil\nprint([ceil(4000 / size) * 120 // 1000 for size in (1, 500)])\n```'), ['[480, 0]'], B('480 ثانية هي 8 دقائق. و8 أسئلة أقل من ثانية، والقسمة `//` تقطع الباقي.', '480 seconds are 8 minutes. 8 questions are less than one second, and `//` cuts off the rest.'), { sp: 0 }),
    Q(B('نُقلت قاعدة البيانات إلى بلد آخر، ولم يتغير سطر، وصارت الصفحة 25 ثانية. ما الذي كان يجب أن يعدّه أحد قبل النقل؟', 'The database moved to another country, no line was changed, and the page took 25 seconds. What should somebody have counted before?'), [
      B('الأسئلة التي ترسلها الصفحة', 'the questions that the page sends'),
      B('الأسطر التي في أكبر جدول', 'the rows in the largest table'),
      B('المستخدمين في ساعة الذروة', 'the people in the busiest hour'),
      B('الأعمدة التي في كل جواب', 'the columns in each answer')
    ], B('210 أسئلة × رحلة طويلة. على الجهاز نفسه كانت موجودة أيضاً، لكن الطريق كان قصيراً.', '210 questions × a long road. They had been there before as well, but the road had been short.')),
    Q(B('مفتاح الـ cache فيه اسم الشخص أيضاً. ما عيبه؟', 'The name of the person is in the key of the cache as well. What is bad about it?'), [
      B('لا يفيد أحد أحداً، فلكل شخص نسخة', 'nobody helps anybody, as each one has a copy'),
      B('قد يرى أحدهم ما لا يحق له أن يراه', 'somebody may see what this person must not see'),
      B('الأسماء العربية لا تصلح مفاتيح', 'names with Arabic letters cannot be keys'),
      B('يعيش الجواب أطول من عمره المكتوب', 'an answer lives longer than its age says')
    ], B('النتيجة صحيحة، لكن بلا فائدة. ضع في المفتاح ما يحق له أن يراه، لا اسمه.', 'It is right, and of no use. Put into the key what the person may see, and not who it is.')),
    Q(B('تغيّر شكل الجواب في النسخة الجديدة من الكود. ماذا تفعل بالـ cache؟', 'The shape of the answer changes with the new version of the code. What do you do about the cache?'), [
      B('أرفع رقم النسخة الذي في المفتاح', 'I raise the version that is in the key'),
      B('أنتظر حتى ينتهي عمر كل الأجوبة', 'I wait until all the answers are too old'),
      B('أطيل عمر الأجوبة حتى يستقر الكود', 'I make them live longer, until all is calm'),
      B('لا شيء، فالمفاتيح لم تتغير', 'nothing, as the keys are still the same')
    ], B('وإلا وجد الكود الجديد أجوبة بالشكل القديم. المفتاح `v4` لا يلتقي بـ `v3`.', 'Otherwise the new code finds answers in the old shape. A key with `v4` never meets one with `v3`.')),
    T(B('عشرة زوار في اللحظة نفسها. اكتب ما يطبعه الكود: كم مرة عُمل الشيء؟\n\n```python\nimport asyncio\nmade, under_way = [], {}\nasync def work():\n    made.append(1)\n    await asyncio.sleep(0)\nasync def page(key):\n    if key not in under_way:\n        under_way[key] = asyncio.create_task(work())\n    await asyncio.shield(under_way[key])\nasync def main():\n    await asyncio.gather(*(page("riyadh") for _ in range(10)))\nasyncio.run(main())\nprint(len(made))\n```', 'Ten visitors at the same moment. Write what the code prints: how often was the work done?\n\n```python\nimport asyncio\nmade, under_way = [], {}\nasync def work():\n    made.append(1)\n    await asyncio.sleep(0)\nasync def page(key):\n    if key not in under_way:\n        under_way[key] = asyncio.create_task(work())\n    await asyncio.shield(under_way[key])\nasync def main():\n    await asyncio.gather(*(page("riyadh") for _ in range(10)))\nasyncio.run(main())\nprint(len(made))\n```'), ['1'], B('الأول يبدأ العمل، والتسعة يجدونه في `under_way` وينتظرون معه.', 'The first one starts the work, and the other nine find it in `under_way` and wait for it.'), {}),
    Q(B('البنك واقف منذ ساعتين، و`usable` خمس دقائق. ماذا يرى الزائر؟', 'The bank has been down for two hours, and `usable` is five minutes. What does a visitor see?'), [
      B('خطأ واضحاً، فلا جواب يصلح', 'a clear error, as no answer is good enough'),
      B('السعر القديم، بلا كلمة عن عمره', 'the old rate, without a word about its age'),
      B('آخر سعر مضروباً في الفرق', 'the last rate, with a guess on top of it'),
      B('صفراً، حتى يعود البنك', 'a zero, until the bank is there again')
    ], B('بعد حد ما، لا جواب أفضل من جواب خاطئ. وصاحب المتجر يقرر الحد، لا المبرمج.', 'After some limit no answer is better than a wrong one. The owner of the shop sets the limit, and not the programmer.')),
    O(B('رتّب طرق التخفيف من الأولى إلى الأخيرة.', 'Put the ways to ask less in order, from the first to the last.'), [
      B('لا تسأل: هل نحتاجه أصلاً؟', 'Do not ask: do we need it at all?'),
      B('اسأل مرة واحدة عن الكل', 'Ask once for everything'),
      B('اجعل السؤال رخيصاً: فهرس وأعمدة أقل', 'Make the question cheap: an index, and fewer columns'),
      B('احفظ الجواب', 'Keep the answer')
    ], B('الـ cache في الآخر، فهو الوحيد الذي يستطيع أن يكذب.', 'The cache comes last, as it is the only one that can lie.')),
    Q(B('`slow.py`: نحو 300 ثانية من الانتظار و15 ثانية من العمل. ماذا يرى الـ profiler في `play.py` من الانتظار؟', '`slow.py`: about 300 seconds of waiting, and 15 of work. How much of the waiting does the profiler see in `play.py`?'), [
      B('لا شيء، فهو هناك محسوب لا منتظَر', 'nothing, as it is calculated there and not waited for'),
      B('كله، في سطر باسم `execute`', 'all of it, in a line with the name `execute`'),
      B('نصفه، لأنه يلتقط صوراً', 'half of it, as it only takes photos'),
      B('ما للبنك فقط، لأنه الأطول', 'only that of the bank, as it is the longest')
    ], B('لهذا تبدأ بعدّ الأسئلة وضربها في طول الطريق. وفي المتجر الحقيقي كنت ستراه سطراً واحداً.', 'This is why you begin with counting the questions, and multiply by the length of the road. In the real shop you would see it as one line.')),
    Q(B('لماذا تقرأ `night.py` الأسطر أجزاءً من ألف سطر؟', 'Why does `night.py` read the lines in parts of a thousand?'), [
      B('يُسأل البنك عن الكثير معاً، والذاكرة تبقى صغيرة', 'the bank is asked for many at once, and the memory stays small'),
      B('قاعدة البيانات لا تقبل أكثر من ألف سؤال في الليلة', 'the database does not take more than a thousand questions a night'),
      B('الملف لا يُقرأ إلا بأجزاء متساوية الطول دائماً', 'a file can only be read in parts that all have the same length'),
      B('كل جزء يذهب إلى معالج، فتعمل ستة معاً', 'each part goes to a processor of its own, so that six work together')
    ], B('سطر واحد في كل مرة يعني رحلة لكل سطر، والملف كله يعني ذاكرة تكبر معه. الجزء يرضي الاثنين.', 'One line at a time means a journey for each line, and the whole file means a memory that grows with it. A part is good for both.')),
    T(B('شراءان خلال عشر دقائق، ثم ثالث. لماذا `pop` أولاً؟ اكتب ما يطبعه الكود: من في المقدمة؟\n\n```python\nfrom collections import OrderedDict\nseen = OrderedDict(reem=1, fahad=2)\nseen.pop("reem")\nseen["reem"] = 3\nprint(next(iter(seen)))\n```', 'Why `pop` first? Write what the code prints: who stands in front?\n\n```python\nfrom collections import OrderedDict\nseen = OrderedDict(reem=1, fahad=2)\nseen.pop("reem")\nseen["reem"] = 3\nprint(next(iter(seen)))\n```'), ['fahad'], B('بلا `pop` تبقى ريم في المقدمة بوقتها الجديد، ولا يخرج فهد خلفها أبداً.', 'Without `pop` Reem stays in front with the new time, and Fahad behind is never thrown out.'), {}),
    Q(B('صُحّح سعر أثناء صنع صفحة الرياض. كيف لا تصل الصفحة القديمة إلى أحد بعده؟', 'A price is corrected while the page of Riyadh is being made. How does the old page reach nobody after that?'), [
      B('رقم نسخة الفرع في المفتاح يرتفع', 'the version of the branch in the key goes up'),
      B('يُلغى العمل الجاري في كل الفروع', 'the work is cancelled for all of the branches'),
      B('تُمسح الصفحة المحفوظة، وهذا يكفي', 'the page that is kept is deleted, and that is all'),
      B('ينتظر الجميع حتى ينتهي عمرها', 'everybody waits until it is too old')
    ], B('تنتهي الصفحة تحت الرقم القديم، ولا يسأل عنه أحد. أما المسح وحده فتعود بعده القديمة حين تصل.', 'It gets ready under the old number, and nobody asks for that any more. If it is only deleted, the old one comes back when it arrives.')),
    Q(B('لماذا يبقى `slow.py` في مجلد الاختبارات بعد أن نجح `night.py`؟', 'Why does `slow.py` stay in the folder with the tests when `night.py` works?'), [
      B('هو الحَكَم على كل تغيير', 'it is the judge of each change'),
      B('يعمل بدلاً منه إذا وقف البنك', 'it runs in its place when the bank is down'),
      B('أسرع مع الملفات الصغيرة جداً', 'it is the faster one with very small files'),
      B('حذفه يمسح تاريخه من git', 'its history in git is gone if it is deleted')
    ], B('مقارنة على 300 ملف صغير عشوائي وجدت خطأ في الملف 157 وحده. باليد ما كان أحد سيجده.', 'A comparison on 300 small random files found a mistake that only showed in number 157. Nobody would have found it by hand.')),
    Q(B('البنك واقف أثناء التقرير. ماذا تفعل `report`؟', 'The bank is down during the report. What does `report` do?'), [
      B('تترك خطأه يخرج، بلا نصف تقرير', 'it lets the error out, and there is no half report'),
      B('تأخذ 3.75 لكل العملات وتكمل', 'it takes 3.75 for all currencies, and goes on'),
      B('تترك أسطر العملات الأجنبية وتكمل', 'it leaves out the lines in foreign money'),
      B('تكتب التقرير وتعدّ ما ينقص `bad`', 'it writes the report, and counts them as `bad`')
    ], B('تقرير يبدو كاملاً وهو ليس كذلك أسوأ من لا تقرير، فهدى ستصدقه.', 'A report that looks complete and is not is worse than none, as Huda will believe it.'))
  ]
};
