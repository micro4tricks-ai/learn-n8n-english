// Python week 32, day 6 — review of the week, the project of month 8 (the price lists of four suppliers for twelve Sundays, against the truth), test bank for weeks 29 to 32.
// Checked 2026-12-31 with Python 3.14.10, psycopg 3.3.11, openpyxl 3.1.5, polars 2.2.0, duckdb 2.0.1 and PostgreSQL 16.15: 88 tests, 96 changes on purpose.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الشهر: قوائم الموردين', 'The project of the month: the suppliers’ price lists'),
  goal: B('تبني برنامجاً يستقبل كل أحد قوائم أسعار من أربعة موردين، لكل منهم شكله وأخطاؤه، ويقول لصاحب المتجر: من الأرخص لكل صنف؟ ثم يعيش اثني عشر أسبوعاً من المتاعب، ويطابق الحقيقة في كل أسبوع. ثم تختبر نفسك في الشهر كله.',
    'You build a program that takes the price lists of four suppliers each Sunday, each with a form and mistakes of its own, and tells the owner of a shop who is the cheapest for each product. Then it lives through twelve weeks of trouble, and agrees with the truth in every one of them. Then test yourself on the whole month.'),
  review: [
    B('انظر إلى الملف قبل أن تحكم عليه. وقُل «79% لها هاتف»، لا «البيانات سيئة». لكل رقم حد وصاحب وتاريخ.', 'Look at the file before you judge it. Say “79% have a phone”, and not “the data is bad”. Each number has a limit, an owner and a history.'),
    B('القواعد في مكان واحد، بأسماء يفهمها الناس، ومع كل قاعدة ما يحدث حين تُخالف. ولكل قاعدة صف يجب أن ترفضه.', 'The rules are in one place, with names that people understand, and each says what happens when it is broken. For each there is a row that it has to refuse.'),
    B('الاتفاق مع المصدر ملف: الأعمدة والعملة والضريبة والوحدة. ما ليس فيه لا نخمّنه، بل نسأل عنه.', 'The agreement with the source is a file: columns, currency, VAT and unit. What is not in it we do not guess: we ask.'),
    B('المسموح ليس دائماً معقولاً. قارن الصنف بنفسه، واحجز الغريب، ويبقى السعر الأخير حتى يقرر إنسان.', 'What is allowed is not always believable. Compare a product with itself, hold what is strange, and keep the last price until a person decides.'),
    B('المتشابه ليس متطابقاً: مفتاح مبسّط، ثم درجة، ثم إنسان لما بينهما. والتصحيح بيانات أيضاً، ومعه سببه.', 'Alike is not the same: a simple key, then a score, and then a person for what lies between. A correction is data, too, with its reason.'),
    B('الشهر كله في جملة: محرك يناسب الحجم، وقاعدة ترفض الخطأ، وخط يُعاد بلا خوف، وأرقام تُصدَّق.', 'The whole month in a sentence: an engine that fits the size, a database that refuses mistakes, a pipeline that runs again without fear, and numbers that can be believed.')
  ],
  project: B(`**مشروع الشهر: قوائم الموردين**. متجر يبيع أربعين صنفاً، ويشتريها من أربعة موردين. وكل أحد يرسل كل منهم قائمة أسعاره. وصاحب المتجر يريد ورقة واحدة: من الأرخص لكل صنف، وبكم؟

الأسعار في الورقة ستُشترى بها بضاعة. فسعر خطأ واحد يكلّف مالاً، وسعر صحيح ناقص يكلّف مالاً أيضاً.

ومعك \`play.py\`: يلعب دور الموردين الأربعة اثني عشر أسبوعاً، بكل ما قرأته هذا الأسبوع من أخطاء. ويلعب أيضاً دور هدى، التي تقرر حين يسألها برنامجك. وفي كل أسبوع يقارن ورقتك بالأسعار الحقيقية التي يعرفها هو. **إن اختلف صنف واحد قال لك أيها.**

\`\`\`
uv add "psycopg[binary]" openpyxl polars duckdb
uv add --dev pytest
docker start shop-db
docker exec shop-db createdb -U postgres prices_practice
docker exec shop-db createdb -U postgres prices_test
\`\`\`

ثم العنوانان في البيئة (\`$env:DATABASE_URL = "..."\` في PowerShell، و\`export\` في لينكس وماك):

- \`DATABASE_URL\`: \`postgresql://postgres:practice@127.0.0.1:5440/prices_practice\`
- \`TEST_DATABASE_URL\`: العنوان نفسه، وآخره \`prices_test\`

**\`play.py\` يمسح القاعدة قبل أن يبدأ**، ويمسح معها المجلدات \`inbox\` و\`raw\` و\`out\`. لذلك يرفض أي قاعدة لا ينتهي اسمها بـ \`_practice\`.

**ما اتُّفق عليه مع الموردين** (قوائمهم في \`inbox/<المورد>/<اليوم>\`):

| المورد | الملف | السعر | الوحدات |
|---|---|---|---|
| \`najd\` | CSV بترميز \`utf-8-sig\`، والسعر \`1,250.50\` | ريال بلا ضريبة، في \`unit price\`، ومن أبريل في \`price SAR\` | \`piece\` و\`carton\` |
| \`gulf\` | Excel، **بلا باركود**، والأسماء كما يحلو لهم | ريال **مع** الضريبة | \`PC\` و\`CTN\` |
| \`abha\` | JSON | **هللات** بلا ضريبة | \`piece\` و\`carton\` |
| \`redsea\` | CSV بترميز \`cp1252\`، والفاصل \`;\`، والسعر \`1.250,50\` | **دولار** بلا ضريبة | \`pc\` أو \`pcs\`، و\`ctn\` |

وأصنافك أنت في \`catalogue.csv\`: \`sku\` و\`name\` و\`barcode\` و\`pack\` (كم قطعة في الكرتون).

**القواعد التي قررها صاحب المتجر:**

1. السعر ريال **للقطعة**، بلا ضريبة، برقمين بعد الفاصلة. والدولار 3.75.
2. السعر صالح 21 يوماً. بعدها لا نعد به أحداً.
3. سطر خطأ لا يدخل، والباقي يدخل. وإن كان أكثر من 10% من الأسطر خطأ، أو تحركت أسعار كثيرة معاً، فلا يُستعمل من الملف شيء.
4. سعر مسموح لكنه غريب ينتظر إنساناً، ويبقى السعر السابق. ولا يُسأل أحد عن الشيء نفسه مرتين، ولا أكثر من 45 سؤالاً في الأسابيع كلها.
5. الرسالة إلى المورد فقط حين يوجد ما يصلحه. ولا يظهر فيها سعر مورد آخر أبداً.
6. آخر ملف في اليوم هو الصحيح: \`2026-04-26-2.csv\` يحل محل \`2026-04-26.csv\`.

**ما يحتاج إليه \`play.py\` منك، والباقي حر:**

- \`sunday.py --day 2026-03-01\`: يأخذ كل ما وصل حتى هذا اليوم. ينتهي بـ 0، أو بـ 1 إن لم يرسل أحدهم شيئاً.
- \`desk.py waiting.csv\`: يكتب الأسئلة. أعمدتها \`kind\` و\`id\` و\`supplier\` و\`day\` و\`code\` و\`name\` و\`sku\` و\`last\` و\`price\` و\`guess\` و\`answer\` و\`who\` و\`why\`. والنوع \`kind\` إما \`price\` وجوابه \`right\` أو \`wrong\`، وإما \`product\` وجوابه رقم الصنف أو \`none\`.
- \`desk.py waiting.csv --answers\`: يأخذ الأجوبة.
- \`report.py --day 2026-03-01\`: يكتب \`out/best.csv\` بالأعمدة \`sku\` و\`name\` و\`supplier\` و\`price\` و\`day\`، ورسالة \`out/letters/najd-2026-03-01.txt\` لمن يحتاج إليها.

**اعمل بهذا الترتيب:**

1. شغّل \`play.py\` الآن، قبل أن تكتب شيئاً. سيكتب قوائم الأحد الأول ثم يتوقف، لأن \`sunday.py\` غير موجود. **افتح القوائم الأربع وانظر إليها**، كما في اليوم الأول.
2. \`contracts/\`: ملف TOML لكل مورد. ثم \`contract.py\`: يقرأ أي ملف كما يقول اتفاقه، ويعطي شكلاً واحداً. بلا قاعدة.
3. \`match.py\`: أي صنف من أصنافنا هذا الاسم؟ وهل هذا السعر معقول؟ دوال صغيرة، ولها جدول أمثلة.
4. \`tables.sql\` و\`store.py\`: ملف واحد، كله أو لا شيء، ومرتان مثل مرة.
5. \`sunday.py\` ثم \`desk.py\` ثم \`report.py\`.
6. \`play.py\`. اقرأ أول فرق، واكتب له اختباراً، ثم أصلحه.

**وإن أردت أكثر:** أضف مورداً خامساً من عندك. إن احتجت إلى سطر Python واحد من أجله، فابحث عن الاتفاق الذي بقي داخل الكود.`,
`**The project of the month: the suppliers’ price lists**. A shop sells forty products, and buys them from four suppliers. Each Sunday each of them sends a price list. The owner of the shop wants a single sheet: who is the cheapest for each product, and at what price?

Goods will be bought at the prices on that sheet. So one wrong price costs money, and a right price that is missing costs money, too.

You get \`play.py\`: it plays the four suppliers for twelve weeks, with all of the mistakes that you read about this week. It also plays Huda, who decides when your program asks her. Each week it compares your sheet with the real prices, which it knows itself. **If a single product is different, it tells you which.**

\`\`\`
uv add "psycopg[binary]" openpyxl polars duckdb
uv add --dev pytest
docker start shop-db
docker exec shop-db createdb -U postgres prices_practice
docker exec shop-db createdb -U postgres prices_test
\`\`\`

Then the two addresses in the environment (\`$env:DATABASE_URL = "..."\` in PowerShell, and \`export\` on Linux and a Mac):

- \`DATABASE_URL\`: \`postgresql://postgres:practice@127.0.0.1:5440/prices_practice\`
- \`TEST_DATABASE_URL\`: the same address, with \`prices_test\` at its end

**\`play.py\` empties the database before it begins**, together with the folders \`inbox\`, \`raw\` and \`out\`. And so it refuses any database whose name does not end in \`_practice\`.

**What was agreed on with the suppliers** (their lists are in \`inbox/<supplier>/<day>\`):

| The supplier | The file | The price | The units |
|---|---|---|---|
| \`najd\` | CSV in \`utf-8-sig\`, with prices like \`1,250.50\` | Riyals without VAT, in \`unit price\`, and from April in \`price SAR\` | \`piece\` and \`carton\` |
| \`gulf\` | Excel, **with no barcode**, and names as they please | Riyals **with** VAT | \`PC\` and \`CTN\` |
| \`abha\` | JSON | **Halalas** without VAT | \`piece\` and \`carton\` |
| \`redsea\` | CSV in \`cp1252\`, with a \`;\` between the cells, and prices like \`1.250,50\` | **Dollars** without VAT | \`pc\` or \`pcs\`, and \`ctn\` |

Your own products are in \`catalogue.csv\`: \`sku\`, \`name\`, \`barcode\` and \`pack\` (how many pieces are in a carton).

**The rules that the owner of the shop decided:**

1. A price is riyals **for a piece**, without VAT, with two digits after the point. A dollar is 3.75.
2. A price is valid for 21 days. After that we promise it to nobody.
3. A wrong line does not go in, and the rest does. If more than 10% of the lines are wrong, or many prices move at once, nothing of the file is used.
4. A price that is allowed but strange waits for a person, and the one before it stays. Nobody is asked the same thing twice, and there are no more than 45 questions in all of the weeks.
5. A supplier gets a letter only when there is something to repair. It never shows the price of another supplier.
6. The last file of a day is the right one: \`2026-04-26-2.csv\` takes the place of \`2026-04-26.csv\`.

**What \`play.py\` needs from you, and the rest is free:**

- \`sunday.py --day 2026-03-01\`: takes all that has come up to this day. It ends with 0, or with 1 if somebody has sent nothing.
- \`desk.py waiting.csv\`: writes the questions, with the columns \`kind\`, \`id\`, \`supplier\`, \`day\`, \`code\`, \`name\`, \`sku\`, \`last\`, \`price\`, \`guess\`, \`answer\`, \`who\` and \`why\`. The \`kind\` is \`price\`, and its answer \`right\` or \`wrong\`, or it is \`product\`, and its answer the number of a product or \`none\`.
- \`desk.py waiting.csv --answers\`: takes the answers.
- \`report.py --day 2026-03-01\`: writes \`out/best.csv\` with the columns \`sku\`, \`name\`, \`supplier\`, \`price\` and \`day\`, and a letter such as \`out/letters/najd-2026-03-01.txt\` for each who needs one.

**Work in this order:**

1. Run \`play.py\` now, before you write anything. It writes the lists of the first Sunday and then stops, as there is no \`sunday.py\`. **Open the four lists and look at them**, as on the first day.
2. \`contracts/\`: a TOML file for each supplier. Then \`contract.py\`: it reads any file as its contract says, and returns a single form. There is no database in it.
3. \`match.py\`: which of our products does this name mean? And is this price believable? Small functions, with a table of examples.
4. \`tables.sql\` and \`store.py\`: one file, all of it or nothing, and twice is the same as once.
5. \`sunday.py\`, then \`desk.py\`, and then \`report.py\`.
6. \`play.py\`. Read the first difference, write a test for it, and then repair it.

**If you want more:** add a fifth supplier of your own. If you need a single line of Python for it, look for the agreement that has stayed inside the code.`),
  data: `# ----- play.py -----
"""play.py: four suppliers and twelve Sundays, with everything that goes wrong in real life. Needs DATABASE_URL, and wipes that database.
It uses only: sunday.py --day, desk.py FILE, desk.py FILE --answers, report.py --day, and the files in inbox/, out/best.csv and out/letters/."""
import csv
import json
import os
import random
import re
import shutil
import subprocess
import sys
from collections import defaultdict
from datetime import date, timedelta
from decimal import Decimal
from pathlib import Path

import psycopg
from openpyxl import Workbook

HOME, SUNDAYS = Path(__file__).parent, [date(2026, 3, 1) + timedelta(weeks=n) for n in range(12)]
GOODS = {"Basmati rice": (["1 kg", "5 kg", "10 kg"], 8), "Sunflower oil": (["0.75 l", "1.5 l", "2.9 l"], 9), "White sugar": (["1 kg", "2 kg", "10 kg"], 4), "Wheat flour": (["1 kg", "2 kg", "10 kg"], 3),
         "Black tea": (["100 bags", "200 bags"], 14), "Green tea": (["25 bags", "100 bags"], 9), "Tomato paste": (["135 g", "220 g"], 2), "Tuna in oil": (["100 g", "170 g"], 5), "Red lentils": (["500 g", "1 kg"], 6),
         "Chickpeas": (["400 g", "1 kg"], 4), "Corn flakes": (["375 g", "500 g"], 12), "Oat flakes": (["500 g", "1 kg"], 9), "Table salt": (["700 g", "1 kg"], 1), "Long life milk": (["200 ml", "1 l"], 2),
         "Milk powder": (["900 g", "2.25 kg"], 38), "Pasta penne": (["400 g", "500 g"], 4), "Pasta spaghetti": (["400 g", "500 g"], 4), "Honey": (["250 g", "1 kg"], 27)}
FLOUR = "Wheat flour"
random_ = random.Random(32)
catalogue = [{"sku": f"P-{n:03}", "name": f"{name} {size}", "barcode": f"6281000{n:06}", "pack": random_.choice([6, 12, 24])}
             for n, (name, size) in enumerate(((name, size) for name, (sizes, _) in GOODS.items() for size in sizes), 1)]
BY_SKU = {p["sku"]: p for p in catalogue}
SUPPLIERS = {"najd": 32, "gulf": 30, "abha": 34, "redsea": 28}


def start_price(product: dict) -> Decimal:
    name = re.match(r"\\D+", product["name"])[0].strip()
    return Decimal(GOODS[name][1]) * (1 + GOODS[name][0].index(product["name"][len(name) + 1:])) * Decimal("1.37")


class Supplier:
    """Knows its real prices, and writes them down in its own way."""

    def __init__(self, name: str, count: int) -> None:
        self.name, self.valid = name, {}
        self.goods = {p["sku"]: f"{name[0].upper()}{n:03}" for n, p in enumerate(random_.sample(catalogue, count), 101)}
        self.price = {sku: (start_price(BY_SKU[sku]) * Decimal(random_.uniform(0.9, 1.2))).quantize(Decimal("0.01")) for sku in self.goods}
        self.carton = {sku for sku in self.goods if random_.random() < 0.3}
        self.names = {sku: self.write_name(BY_SKU[sku]["name"]) for sku in self.goods}

    def write_name(self, name: str) -> str:
        if self.name != "gulf":
            return name
        *what, amount, unit = name.split()
        style = random_.randrange(5)
        joined = f"{amount}{unit}".upper() if unit != "bags" else f"{amount} bags"
        return [f"{' '.join(what)} {joined}", f"{' '.join(reversed(what)).upper()} {joined}", f"{joined} {' '.join(what)}", f"{' '.join(what)[:-1]} {joined}", f"{' '.join(what)} premium {amount} {unit}"][style]

    def move(self, week: int) -> None:
        for sku in self.price:
            jump = Decimal("1.30") if week == 6 and BY_SKU[sku]["name"].startswith(FLOUR) else 1
            self.price[sku] = (self.price[sku] * jump * Decimal(random_.uniform(0.98, 1.03))).quantize(Decimal("0.01"))

    def lines(self) -> list[dict]:
        rows = []
        for sku, code in self.goods.items():
            unit = "carton" if sku in self.carton else "piece"
            rows.append({"sku": sku, "code": code, "name": self.names[sku], "barcode": BY_SKU[sku]["barcode"], "unit": unit, "price": self.price[sku] * (BY_SKU[sku]["pack"] if unit == "carton" else 1), "wrong": ""})
        rows += [{"sku": None, "code": f"X{n}", "name": name, "barcode": f"9990000{n:06}", "unit": "piece", "price": Decimal(20 + n), "wrong": ""} for n, name in enumerate(["Garden hose 20 m", "Batteries AA 4 pieces"])]
        random_.shuffle(rows)
        return rows


def spoil(rows: list[dict], count: int, change, wrong: str = "price") -> None:
    for row in random_.sample([r for r in rows if r["sku"] and not r["wrong"] and not BY_SKU[r["sku"]]["name"].startswith(FLOUR)], count):
        row |= {"wrong": wrong} | change(row)


def write(supplier: Supplier, rows: list[dict], day: date, week: int, suffix: str = "", text=None) -> None:
    folder = HOME / "inbox" / supplier.name
    folder.mkdir(parents=True, exist_ok=True)
    text = text or (lambda price: price if isinstance(price, str) else f"{price:.2f}")
    if supplier.name == "najd":
        price = "unit price" if week < 5 else "price SAR" if week != 8 else "PRICE (new)"
        out = [["item", "description", "barcode", "unit", price]] + [[r["code"], r["name"], r["barcode"], r["unit"], text(r["price"]) if isinstance(r["price"], str) else f"{r['price']:,.2f}"] for r in rows]
        with (folder / f"{day}{suffix}.csv").open("w", encoding="utf-8-sig", newline="") as file:
            csv.writer(file).writerows(out)
    elif supplier.name == "gulf":
        book = Workbook()
        book.active.append(["Code", "Product", "UOM", "Price"] + (["Origin"] if week >= 3 else []))
        for r in rows:
            price = r["price"] if isinstance(r["price"], str) else float(round(r["price"] * Decimal("1.15"), 2))
            book.active.append([r["code"], r["name"], {"piece": "PC", "carton": "CTN"}.get(r["unit"], r["unit"]), price] + (["TR"] if week >= 3 else []))
        book.save(folder / f"{day}{suffix}.xlsx")
    elif supplier.name == "abha":
        items = [{"id": r["code"], "title": r["name"], "gtin": r["barcode"], "unit": r["unit"], "halalas": r["price"] if isinstance(r["price"], str) else int(r["price"] * 100) if week != 11 else float(r["price"])} for r in rows]
        (folder / f"{day}{suffix}.json").write_text(json.dumps({"items": items}), encoding="utf-8")
    else:
        dollars = [["ref", "article", "ean", "unit", "price"]] + [[r["code"], r["name"], r["barcode"], {"piece": "pc", "carton": "ctn"}[r["unit"]], f"{r['price'] / Decimal('3.75'):.2f}".replace(".", "," if week != 8 else ".")] for r in rows]
        with (folder / f"{day}{suffix}.csv").open("w", encoding="cp1252", newline="") as file:
            csv.writer(file, delimiter=";").writerows(dollars)


def faults(name: str, week: int, rows: list[dict], supplier: Supplier) -> tuple[bool, bool]:
    """Spoils the lines of this week. Returns: may the file be used? Should there be a letter?"""
    tenth, piece = lambda r: {"price": r["price"] / 10}, lambda r: {"price": r["price"] / BY_SKU[r["sku"]]["pack"]}     # too cheap: these would win
    pack, vat = lambda r: {"price": r["price"] * BY_SKU[r["sku"]]["pack"]}, lambda r: {"price": r["price"] * Decimal("1.15")}
    if (name, week) == ("najd", 2):
        spoil(rows, 1, tenth)
        spoil(rows, 1, lambda r: {"price": "-5.00"})
        spoil(rows, 1, lambda r: {"price": "on request"})
    elif (name, week) == ("gulf", 3):
        spoil(rows, 2, piece)
    elif (name, week) == ("redsea", 5):
        spoil(rows, 3, vat)
    elif (name, week) == ("abha", 6):
        for row in rows[: len(rows) * 6 // 10]:
            row["unit"] = "pcs"
        return False, True
    elif (name, week) == ("gulf", 7):                              # an old number, and now it is another product
        old, new = random_.choice([s for s in supplier.goods if not BY_SKU[s]["name"].startswith(FLOUR)]), next(p["sku"] for p in catalogue if p["sku"] not in supplier.goods)
        row = next(r for r in rows if r["sku"] == old)
        supplier.goods[new], supplier.price[new], supplier.names[new] = supplier.goods.pop(old), (supplier.price.pop(old) * 2).quantize(Decimal("0.01")), BY_SKU[new]["name"] + " new"
        supplier.carton.discard(new)
        row |= {"sku": new, "name": supplier.names[new], "unit": "piece", "price": supplier.price[new]}
        return True, False
    elif (name, week) in (("najd", 8), ("redsea", 8), ("abha", 11)):
        return False, True
    elif (name, week) == ("najd", 9):
        spoil(rows, 3, pack)
    elif (name, week) == ("abha", 12):
        first = next(r for r in rows if r["sku"])                  # the same item twice: which of the two is right?
        first["wrong"] = "twice"
        rows.append(dict(first))
        spoil(rows, 1, lambda r: {"price": "0"})
        return True, True
    else:
        return True, False
    return True, True


def run(*command: str, ok: tuple[int, ...] = (0,)) -> str:
    done = subprocess.run([sys.executable, *command], cwd=HOME, capture_output=True, text=True, encoding="utf-8", env=os.environ | {"PYTHONUTF8": "1"})
    if done.returncode not in ok:
        sys.exit(f"{' '.join(command)} ended with {done.returncode}\\n{done.stdout}{done.stderr}")
    return done.stdout


class Huda:
    """The person who decides. She calls the supplier, so she knows the truth, and she remembers what she was asked before."""

    def __init__(self) -> None:
        self.asked, self.for_nothing, self.seen = 0, 0, set()

    def answer(self, path: Path, truth: dict) -> None:
        with path.open(encoding="utf-8-sig", newline="") as file:
            rows = list(csv.DictReader(file))
        for row in rows:
            key = (row["kind"], row["supplier"], row["sku"] or (row["code"], row["name"]), row["price"])
            if key in self.seen:
                sys.exit(f"Huda: I have answered this before: {key}")
            self.seen.add(key)
            self.asked += 1
            if row["kind"] == "price":
                real = truth[row["supplier"], row["day"]].get(row["sku"])
                if real is None:
                    sys.exit(f"Huda: {row['supplier']} does not sell {row['sku']} {row['name']} on {row['day']}. Whose price is {row['price']}?")
                right = abs(Decimal(row["price"]) - real) <= Decimal("0.03")
                self.for_nothing += right
                row |= {"answer": "right" if right else "wrong", "who": "Huda", "why": "asked by phone"}
            else:
                row |= {"answer": truth["names"].get((row["supplier"], row["name"])) or "none", "who": "Huda", "why": "looked at the picture"}
        if rows:
            with path.open("w", encoding="utf-8-sig", newline="") as file:
                writer = csv.DictWriter(file, list(rows[0]))
                writer.writeheader()
                writer.writerows(rows)


def compare(day: date, suppliers: dict[str, Supplier]) -> list[str]:
    with (HOME / "out" / "best.csv").open(encoding="utf-8-sig", newline="") as file:
        yours = {row["sku"]: row for row in csv.DictReader(file)}
    problems = []
    for sku in BY_SKU:
        offers = {s.name: s.valid[sku][1] for s in suppliers.values() if sku in s.valid and (day - s.valid[sku][0]).days <= 21}
        row = yours.get(sku) or {"supplier": "", "price": ""}
        if not offers and row["supplier"]:
            problems.append(f"{sku}: you say {row['supplier']} {row['price']}, and nobody has a valid price")
        elif offers and (row["supplier"] not in offers or abs(Decimal(row["price"]) - offers[row["supplier"]]) > Decimal("0.03") or offers[row["supplier"]] > min(offers.values()) + Decimal("0.03")):
            problems.append(f"{sku} {BY_SKU[sku]['name']}: you say {row['supplier'] or 'nobody'} {row['price']}, and the offers are {', '.join(f'{k} {v:.2f}' for k, v in sorted(offers.items(), key=lambda o: o[1]))}")
    return problems


def main() -> None:
    url = os.environ["DATABASE_URL"]
    if not url.split("?")[0].endswith("_practice"):
        sys.exit("play.py wipes its database, so the name has to end in _practice")
    with psycopg.connect(url, autocommit=True) as conn:
        conn.execute("drop schema public cascade")
        conn.execute("create schema public")
    for folder in ("inbox", "raw", "out"):
        shutil.rmtree(HOME / folder, ignore_errors=True)
    (HOME / "out").mkdir()
    with (HOME / "catalogue.csv").open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, list(catalogue[0]))
        writer.writeheader()
        writer.writerows(catalogue)
    suppliers, huda, truth, late, good_weeks = {name: Supplier(name, count) for name, count in SUPPLIERS.items()}, Huda(), {"names": {}}, None, 0
    for week, day in enumerate(SUNDAYS, 1):
        letters, silent = {}, {"redsea"} if week >= 9 else set()
        for name, supplier in suppliers.items():
            supplier.move(week)
            if name in silent:
                letters[name] = True
                continue
            rows = supplier.lines()
            usable, letters[name] = faults(name, week, rows, supplier)
            truth[name, str(day)] = dict(supplier.price)
            truth["names"] |= {(name, r["name"]): r["sku"] for r in rows}
            valid = {r["sku"]: (day, supplier.price[r["sku"]]) for r in rows if r["sku"] and not r["wrong"]} if usable else {}
            if (name, week) == ("abha", 4):                        # this list comes a week later, together with the next one
                late, letters[name] = (rows, day, valid), True
                continue
            if late and name == "abha":
                write(supplier, late[0], late[1], 4)
                supplier.valid |= late[2]
                late = None
            supplier.valid |= valid
            write(supplier, rows, day, week)
        ok = (0, 1)                                                # 1: somebody has sent nothing
        run("sunday.py", "--day", str(day), ok=ok)
        if week == 9:                                              # najd has seen the mistake, and sends a second file before anybody has decided
            rows = suppliers["najd"].lines()
            suppliers["najd"].valid |= {r["sku"]: (day, suppliers["najd"].price[r["sku"]]) for r in rows if r["sku"]}
            write(suppliers["najd"], rows, day, week, suffix="-2")
            letters["najd"] = False
            run("sunday.py", "--day", str(day), ok=ok)
        if week in (3, 10):                                        # somebody was not sure whether it had run
            run("sunday.py", "--day", str(day), ok=ok)
        run("desk.py", "waiting.csv")
        before = huda.asked
        huda.answer(HOME / "waiting.csv", truth)
        run("desk.py", "waiting.csv", "--answers")
        said = run("report.py", "--day", str(day))
        problems = compare(day, suppliers)
        for name, expected in letters.items():
            if (HOME / "out" / "letters" / f"{name}-{day}.txt").exists() != expected:
                problems.append(f"{name}: " + ("there should be a letter" if expected else "there is a letter, and nothing was wrong"))
        good_weeks += not problems
        print(f"week {week:2}  {day}  {said.splitlines()[0]}, {huda.asked - before} questions: {'the same as the truth' if not problems else f'{len(problems)} PROBLEMS'}")
        for problem in problems[:5]:
            print("   ", problem)
    print("\\nreport.py says at the end:\\n" + said.rstrip())
    print(f"\\n{good_weeks} of 12 weeks are right. Huda had {huda.asked} questions, {huda.for_nothing} of them for nothing.")
    if huda.asked > 45:
        print("That is too many: she has stopped reading them.")
    sys.exit(good_weeks < 12 or huda.asked > 45)


if __name__ == "__main__":
    main()

# commands
python play.py
# expected answers
week  1  2026-03-01  40 of 40 products have a price, 16 questions: the same as the truth
week  2  2026-03-08  40 of 40 products have a price, 1 questions: the same as the truth
week  3  2026-03-15  40 of 40 products have a price, 2 questions: the same as the truth
week  4  2026-03-22  40 of 40 products have a price, 0 questions: the same as the truth
week  5  2026-03-29  40 of 40 products have a price, 2 questions: the same as the truth
week  6  2026-04-05  40 of 40 products have a price, 6 questions: the same as the truth
week  7  2026-04-12  40 of 40 products have a price, 4 questions: the same as the truth
week  8  2026-04-19  40 of 40 products have a price, 0 questions: the same as the truth
week  9  2026-04-26  40 of 40 products have a price, 0 questions: the same as the truth
week 10  2026-05-03  40 of 40 products have a price, 0 questions: the same as the truth
week 11  2026-05-10  40 of 40 products have a price, 0 questions: the same as the truth
week 12  2026-05-17  40 of 40 products have a price, 0 questions: the same as the truth

report.py says at the end:
40 of 40 products have a price
abha      34 products,  +5.3 % since the first list
gulf      31 products,  +5.3 % since the first list
najd      32 products,  +9.7 % since the first list
redsea    28 products,  +2.9 % since the first list

12 of 12 weeks are right. Huda had 31 questions, 9 of them for nothing.`,
  doneIf: [
    B('`play.py` يقول `12 of 12 weeks are right`، وهدى لم تُسأل أكثر من 45 مرة.', '`play.py` says `12 of 12 weeks are right`, and Huda was not asked more than 45 times.'),
    B('شغّلت `sunday.py` لليوم نفسه ثلاث مرات، ولم يتغير صف واحد، ولم يظهر سؤال جديد.', 'You ran `sunday.py` for the same day three times: not one row changed, and there was no new question.'),
    B('غيّرت اسم عمود في إحدى القوائم بيدك، فقالت الرسالة أي عمود ينقص، وبقيت أسعار الأسبوع الماضي.', 'You changed the name of a column in one of the lists by hand: the letter said which column is missing, and the prices of last week stayed.'),
    B('لأي سعر في `best.csv` تستطيع أن تفتح الملف الذي جاء منه، وتضع إصبعك على السطر.', 'For any price in `best.csv` you can open the file that it came from, and put your finger on the line.'),
    B('أوقفت أخذ القوائم من جديد بعد جواب هدى، ورأيت ما يحدث (عندنا: أسبوعان صحيحان فقط من 12، و66 سؤالاً). ثم أعدته.', 'You turned off the part that takes the lists again after an answer, and saw what happens (with ours, only 2 of 12 weeks were right, with 66 questions). Then you turned it on again.'),
    B('لا يوجد في كود Python اسم أي مورد. كل ما يخص مورداً في ملف اتفاقه.', 'No supplier is named anywhere in the Python code. All that is special about one is in its contract.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو على PostgreSQL 16: 88 اختباراً في أقل من دقيقة، ثم \`play.py\` كاملاً في نحو دقيقة: 12 أسبوعاً من 12، و31 سؤالاً لهدى. ثم غيّرنا الكود عمداً 96 مرة لنرى هل تكشف الاختبارات كل تغيير. وكشفتها كلها.

**اقرأه بهذا الترتيب:** \`contracts/\`، ثم الدالة \`read\` في \`contract.py\`، ثم \`store.py\` من الدالة \`take\`، ثم \`desk.py\`، ثم \`tests/test_store.py\`.

ولاحظ:

- **أربعة موردين، ولا اسم منهم في الكود.** العملة والضريبة والفاصلة والوحدات كلها في ملفات TOML. وتغيير اسم عمود سطر في ملف، يراجعه من لا يبرمج.
- **معاملة داخل معاملة.** الداخلية تأخذ الملف كله أو لا شيء، والخارجية تحفظ خبره: وصل، ورُفض، ولماذا. فالرسالة تجد ما تقوله.
- **المفتاح في \`links\` هو الرقم مع الاسم.** في الأسبوع السابع أعطى \`gulf\` رقماً قديماً لصنف آخر. جرّبنا الرقم وحده: سألت هدى عندها: «هذا المورد لا يبيع ملح الطعام. لمن هذا السعر؟»
- **\`5 kg\` و\`10 kg\` لا يتشابهان أبداً.** الدالة \`suggest\` تقارن الأرقام أولاً، ثم تعطي الدرجة للكلمات.
- **\`unique (supplier, sku, price)\` في \`held\`:** السعر نفسه لا يُسأل عنه مرتين، حتى لو أرسله المورد كل أسبوع. وإن قالت هدى «خطأ» صار سطراً مرفوضاً في رسالته.
- **الجواب يغيّر ما بعده.** لذلك يأخذ \`desk.py\` القوائم من يوم السؤال مرة أخرى، بالترتيب. وهذا آمن فقط لأن مرتين مثل مرة.
- **1.15 له حد ضيق جداً (0.012).** السوق نفسه يتحرك قرب 15% أحياناً. وعمله الأول هنا أن يسمّي السبب: حين حذفناه بقيت الأسابيع صحيحة، لأن الحد 1.14 يمسك تلك الأسعار، لكن هدى قرأت «سبب غير معروف».
- **الحد 1.14 ليس من الهواء.** جرّبنا غيره: مع 5 مرّ في الأسبوع الخامس سعر فيه الضريبة، لأن السوق تحرك معه فلم تعد النسبة 1.15 بالضبط، فصارت الورقة خطأ. ومع 1.05 سُئلت هدى سؤالين أكثر فقط، لأن أسعار \`play.py\` هادئة. أسعارك ليست كذلك: احسب الحد من تاريخك أنت، كما في اليوم الرابع.
- **القسمة قبل التقريب، والتقريب مرة واحدة.** سعر الكرتون مع الضريبة يُقسم على 1.15 ثم على 24، ثم يُقرّب. ولو قرّبنا في كل خطوة لضاعت هللات.
- **الأوسط يقول لماذا رُفض الملف.** حين تتحرك أسعار كثيرة معاً، يُحسب أوسط الحركة: 100 تعني هللات، و3.75 تعني دولاراً.

**خطآن وقعنا فيهما نحن:**

- كتبنا \`select from files where …\` بلا أعمدة، لنعرف هل يوجد صف. فأعاد \`fetchone\` صفاً فارغاً \`()\`، وPython تعدّه \`False\`. فقال البرنامج عن كل مورد: لم يرسل شيئاً. اكتب \`select 1\`.
- تغيير واحد من التغييرات المتعمدة نجح في كل الاختبارات. ولما نظرنا، كان هو الصحيح ونحن المخطئين: مورد أرسل تصحيحاً لا يُفتح، ولم تصله أي رسالة. الآن تصله، وله اختبار.

**ما ليس فيه:** سعر خطأ يبعد 5% فقط عن الصحيح يمر، ولن يكشفه أي حد. لا يكشفه إلا الواقع: خذ كل شهر عشرين سعراً بالصدفة، وقارنها بالفواتير. وسعر الدولار مكتوب في الكود لأنه ثابت في السعودية. مع عملة أخرى يصير جدولاً له تاريخ.`,
`The solution below was tried as it is on PostgreSQL 16: 88 tests, in less than a minute, and then the whole of \`play.py\` in about a minute: 12 weeks of 12, and 31 questions for Huda. Then we changed the code on purpose 96 times, to see whether the tests notice each change. They noticed each of them.

**Read it in this order:** \`contracts/\`, then the function \`read\` in \`contract.py\`, then \`store.py\` from the function \`take\`, then \`desk.py\`, and then \`tests/test_store.py\`.

Notice:

- **Four suppliers, and not one of them is named in the code.** The currency, the VAT, the decimal point and the units are all in TOML files. A new name for a column is a line in a file, and somebody who does not program can check it.
- **A transaction inside a transaction.** The inner one takes all of the file or nothing, and the outer one keeps the news: it came, it was refused, and why. So the letter has something to say.
- **The key in \`links\` is the number together with the name.** In week 7 \`gulf\` gives an old number to another product. We tried the number alone: then Huda asked, “this supplier does not sell table salt. Whose price is this?”
- **\`5 kg\` and \`10 kg\` are never alike.** The function \`suggest\` compares the numbers first, and gives its score to the words after that.
- **\`unique (supplier, sku, price)\` in \`held\`:** nobody is asked about the same price twice, even if the supplier sends it each week. If Huda says “wrong”, it becomes a refused line in the letter.
- **An answer changes what comes after it.** That is why \`desk.py\` takes the lists from that day on once more, in order. It is safe only because twice is the same as once.
- **1.15 has a very tight limit (0.012).** The market itself sometimes moves by nearly 15%. Its main work here is to name the cause: when we took it out, the weeks were still right, as 1.14 holds those prices, but Huda read “no known cause”.
- **The limit 1.14 is not out of the air.** We tried others: with 5, a price with VAT got through in week 5, as the market had moved as well and it was no longer exactly 1.15, and the sheet was wrong. With 1.05, Huda got only two questions more, as the prices in \`play.py\` are calm. Yours are not: work the limit out from your own history, as on day 4.
- **Divide before you round, and round once.** The price of a carton with VAT is divided by 1.15, then by 24, and then rounded. Rounding at each step loses halalas.
- **The median says why a file was refused.** When many prices move at once, we take the median of the moves: 100 means halalas, and 3.75 means dollars.

**Two mistakes that we made ourselves:**

- We wrote \`select from files where …\` without any columns, to see whether there is a row. The \`fetchone\` returned an empty row, \`()\`, and Python takes that for \`False\`. So the program said of each supplier that nothing had come. Write \`select 1\`.
- One of the changes on purpose passed all of the tests. When we looked, the change was right, and we were wrong: a supplier who sent a correction that could not be opened got no letter at all. Now there is one, with a test.

**What is not in it:** a wrong price that is only 5% away from the right one gets through, and no limit will find it. Only reality does: take twenty prices by chance each month, and compare them with the invoices. And the price of the dollar is written in the code, as it is fixed in Saudi Arabia. With another currency it becomes a table with dates.`),
  solutionCode: `# ----- tables.sql -----
create table if not exists products (
    sku text primary key, name text not null, barcode text not null unique, pack integer not null check (pack > 0));

create table if not exists files (                      -- what arrived, and what became of it
    id bigint generated always as identity primary key,
    supplier text not null, day date not null, path text not null, sha256 text not null,
    state text not null check (state in ('taken', 'refused', 'replaced')),
    lines integer not null, why text not null, at timestamptz not null default now(),   -- since when it is in this state
    unique (supplier, day, sha256));

create table if not exists refused (                    -- the lines that a supplier has to look at
    file bigint not null references files on delete cascade, line integer not null, code text not null, why text not null,
    primary key (file, line));

create table if not exists links (                      -- which product of ours does a supplier mean?
    id bigint generated always as identity primary key,
    supplier text not null, code text not null, name_key text not null, name text not null, day date not null,
    sku text references products, guess text not null,
    state text not null check (state in ('waiting', 'known', 'not ours')), who text, why text,
    unique (supplier, code, name_key),                  -- a code with another name is another question
    check ((state = 'known') = (sku is not null)));

create table if not exists prices (                     -- riyals for one piece, without VAT
    supplier text not null, sku text not null references products, day date not null,
    price numeric(12, 2) not null check (price > 0),
    primary key (supplier, sku, day));

create table if not exists held (                       -- prices that a person has to decide about: each of them once
    id bigint generated always as identity primary key,
    supplier text not null, sku text not null references products, day date not null,
    price numeric(12, 2) not null, last numeric(12, 2) not null, guess text not null,
    decision text check (decision in ('right', 'wrong')), who text, why text,
    unique (supplier, sku, price),
    check ((decision is null) = (who is null)));

# ----- contracts/najd.toml -----
supplier = "najd"
owner = "Najd Foods, sales office"
most_refused = 0.10                            # above this share, nothing of the file is used
file = { kind = "csv", encoding = "utf-8-sig", separator = ",", point = "." }
price = { currency = "SAR", vat = false }
units = { piece = ["piece"], carton = ["carton"] }

[columns]                                      # our name = the names that we agreed on, since March and since April
code = ["item"]
name = ["description"]
barcode = ["barcode"]
unit = ["unit"]
price = ["unit price", "price SAR"]

# ----- contracts/gulf.toml -----
supplier = "gulf"
owner = "Gulf Trade, Mr. Rashid"
most_refused = 0.10
file = { kind = "xlsx", point = "." }
price = { currency = "SAR", vat = true }       # their prices are with VAT, and ours are without
units = { piece = ["PC"], carton = ["CTN"] }

[columns]                                      # no barcode: we have to find the product by its name
code = ["Code"]
name = ["Product"]
unit = ["UOM"]
price = ["Price"]

# ----- contracts/abha.toml -----
supplier = "abha"
owner = "Abha Market, IT department"
most_refused = 0.10
file = { kind = "json", point = "." }
price = { currency = "SAR", vat = false, divide = 100 }      # halalas
units = { piece = ["piece"], carton = ["carton"] }

[columns]
code = ["id"]
name = ["title"]
barcode = ["gtin"]
unit = ["unit"]
price = ["halalas"]

# ----- contracts/redsea.toml -----
supplier = "redsea"
owner = "Red Sea Import, export desk"
most_refused = 0.10
file = { kind = "csv", encoding = "cp1252", separator = ";", point = "," }
price = { currency = "USD", vat = false }
units = { piece = ["pc", "pcs"], carton = ["ctn"] }

[columns]
code = ["ref"]
name = ["article"]
barcode = ["ean"]
unit = ["unit"]
price = ["price"]

# ----- contract.py -----
"""contract.py: reads the file of a supplier as its contract says. No database, and no catalogue."""
import csv
import io
import json
import re
import tomllib
from collections import Counter
from dataclasses import dataclass
from decimal import Decimal
from pathlib import Path

from openpyxl import load_workbook

RATES = {"SAR": Decimal(1), "USD": Decimal("3.75")}
VAT = Decimal("1.15")
MORE = "(more cells)"


class FileRefused(Exception):
    """Nothing of this file may be used. The text is written for the supplier."""


@dataclass(frozen=True)
class Line:
    number: int                                                    # as the supplier sees it
    code: str
    name: str
    barcode: str
    unit: str                                                      # piece or carton
    price: Decimal                                                 # riyals for that unit, without VAT


@dataclass(frozen=True)
class Content:
    lines: list[Line]
    refused: list[tuple[int, str, str]]                            # line, code, why
    total: int


def load_contracts(folder: Path) -> dict[str, dict]:
    return {path.stem: tomllib.loads(path.read_text(encoding="utf-8")) for path in sorted(folder.glob("*.toml"))}


def rows(data: bytes, file: dict) -> list[tuple[int, dict[str, str]]]:
    """Every kind of file becomes the same: the number of the line, and texts by the name of the column."""
    if file["kind"] == "csv":
        reader = csv.DictReader(io.StringIO(data.decode(file["encoding"]), newline=""), delimiter=file["separator"], restkey=MORE)
        found = [(reader.line_num, row) for row in reader]
    elif file["kind"] == "xlsx":
        table = list(load_workbook(io.BytesIO(data), read_only=True, data_only=True).worksheets[0].iter_rows(values_only=True))
        found = [(n, dict(zip(map(str, table[0]), row))) for n, row in enumerate(table[1:], 2) if any(cell is not None for cell in row)] if table else []
    else:
        found = list(enumerate(json.loads(data)["items"], 1))
    return [(n, {str(k).strip(): "" if v is None else str(v).strip() for k, v in row.items()}) for n, row in found]


def number(text: str, point: str) -> Decimal | None:
    p, other = re.escape(point), re.escape("," if point == "." else ".")
    if not re.fullmatch(rf"(\\d{{1,3}}({other}\\d{{3}})+|\\d+)({p}\\d+)?", text):
        return None
    return Decimal(re.sub(other, "", text).replace(point, "."))


def read(data: bytes, contract: dict) -> Content:
    try:
        found = rows(data, contract["file"])
    except Exception as error:                                     # a broken file can fail in many ways, and they all mean the same
        raise FileRefused(f"we cannot open it as {contract['file']['kind']} ({type(error).__name__})") from error
    if not found:
        raise FileRefused("there are no lines in it")
    header, names = list(dict.fromkeys(name for _, row in found for name in row)), {}
    for ours, agreed in contract["columns"].items():
        hits = [name for name in header if name in agreed]
        if len(hits) != 1:
            raise FileRefused(f"we agreed on a column {' or '.join(map(repr, agreed))}, and found {', '.join(header)}")
        names[ours] = hits[0]
    units = {word: unit for unit, words in contract["units"].items() for word in words}
    factor = RATES[contract["price"]["currency"]] / contract["price"].get("divide", 1) / (VAT if contract["price"]["vat"] else 1)
    times = Counter(row.get(names["code"], "") for _, row in found)
    lines, refused = [], []
    for n, row in found:
        code, name, barcode, unit, price = (row.get(names[key], "") if key in names else "" for key in ("code", "name", "barcode", "unit", "price"))
        amount = number(price, contract["file"]["point"])
        why = ("there are more cells than columns" if MORE in row                     # 1,250.00 without quotation marks is two cells
               else "there is no item number" if not code else f"the item number is there {times[code]} times" if times[code] > 1
               else f"unit {unit!r}, and we agreed on {' or '.join(units)}" if unit not in units
               else f"price {price!r} is not a number as we agreed on" if amount is None else "the price is 0" if amount == 0 else "")
        if why:
            refused.append((n, code, why))
        else:
            lines.append(Line(n, code, name, barcode, units[unit], amount * factor))
    if len(refused) > contract["most_refused"] * len(found):
        raise FileRefused(f"{len(refused)} of {len(found)} lines are wrong. The first is line {refused[0][0]}: {refused[0][2]}")
    return Content(lines, refused, len(found))

# ----- match.py -----
"""match.py: which of our products does this name mean? And: is this price believable?"""
import re
from collections.abc import Iterable
from decimal import Decimal
from difflib import SequenceMatcher
from math import log

SAME = {"kgs": "kg", "kilo": "kg", "gr": "g", "gm": "g", "ltr": "l", "liter": "l", "litre": "l"}
SURE, POSSIBLE = 0.95, 0.60
LIMIT = 1.14                                                       # how far a price may move from one list to the next
KNOWN = {10: "a point in the wrong place", 100: "halalas or riyals", 1.15: "with or without VAT", 3.75: "dollars or riyals"}


def words(name: str) -> list[str]:
    return sorted(SAME.get(word, word) for word in re.findall(r"\\d+(?:\\.\\d+)?|[^\\W\\d_]+", name.casefold()))


def name_key(name: str) -> str:
    return " ".join(words(name))


def suggest(name: str, products: Iterable[tuple[str, str]]) -> list[tuple[float, str]]:
    """The three best as (score, sku). 5 kg and 10 kg are never alike, whatever the letters say."""
    def numbers(text: str) -> list[str]:
        return [word for word in words(text) if word[0].isdigit()]
    scores = [(round(SequenceMatcher(None, name_key(name), name_key(ours)).ratio(), 2), sku) for sku, ours in products if numbers(ours) == numbers(name)]
    return sorted((s for s in scores if s[0] >= POSSIBLE), key=lambda s: (-s[0], s[1]))[:3]


def sure(found: list[tuple[float, str]]) -> bool:
    return bool(found) and found[0][0] >= SURE and (len(found) == 1 or found[1][0] < SURE)


def cause(last: Decimal, price: Decimal, pack: int) -> str:
    """Why did it move like this? Empty, if no known mistake looks like it. For 1.15 we are strict, as real prices move like that, too."""
    moved = abs(log(price / last))
    causes = KNOWN | ({pack: f"a piece or a carton of {pack}"} if pack > 1 else {})
    nearest = min(causes, key=lambda factor: abs(moved - log(factor)))
    return causes[nearest] if abs(moved - log(nearest)) < (0.012 if nearest < 1.5 else 0.06) else ""


def believable(last: Decimal, price: Decimal) -> bool:
    return abs(log(price / last)) <= log(LIMIT)

# ----- store.py -----
"""store.py: one file, taken as a whole or not at all. Taking it again changes nothing."""
import hashlib
from collections import Counter
from datetime import date
from decimal import Decimal
from pathlib import Path
from statistics import median

import psycopg

from contract import Content, FileRefused, read
from match import believable, cause, name_key, suggest, sure

TABLES = Path(__file__).with_name("tables.sql")
MOST_HELD = 0.25                                                   # when so many prices move at once, it is the file, and not the market
CENT = Decimal("0.01")


def link(conn: psycopg.Connection, supplier: str, day: date, content: Content) -> dict[int, str]:
    """The number of the line -> our product. What we cannot be sure of waits in \`links\`."""
    products = conn.execute("select sku, name, barcode from products").fetchall()
    by_barcode = {barcode: sku for sku, _, barcode in products}
    known = {(code, key): sku for code, key, sku in conn.execute("select code, name_key, sku from links where supplier = %s", (supplier,))}
    found = {}
    for line in content.lines:
        key = (line.code, name_key(line.name))
        if line.barcode in by_barcode:
            sku = by_barcode[line.barcode]
        elif key in known:
            sku = known[key]
        else:                                                      # a person sees each of them once, even if nothing of ours is like it
            best = suggest(line.name, [(sku, name) for sku, name, _ in products])
            state, sku = ("known", best[0][1]) if sure(best) else ("waiting", None)
            conn.execute("insert into links (supplier, code, name_key, name, day, sku, guess, state) values (%s, %s, %s, %s, %s, %s, %s, %s)",
                         (supplier, *key, line.name, day, sku, " | ".join(f"{sku} {score}" for score, sku in best), state))
        if sku:
            found[line.number] = sku
    return found


def judge(conn: psycopg.Connection, supplier: str, day: date, content: Content, skus: dict[int, str]) -> tuple[list, list, list]:
    """Prices to take, prices to hold, and lines of which a person has said that they are wrong."""
    packs = dict(conn.execute("select sku, pack from products").fetchall())
    last = dict(conn.execute("select distinct on (sku) sku, price from prices where supplier = %s and day < %s order by sku, day desc", (supplier, day)).fetchall())
    decided = {(sku, price): decision for sku, price, decision in conn.execute("select sku, price, decision from held where supplier = %s", (supplier,))}
    twice = {sku for sku, times in Counter(skus.values()).items() if times > 1}
    take, hold, wrong = [], [], []
    for line in content.lines:
        sku = skus.get(line.number)
        if not sku:
            continue
        exact = line.price / (packs[sku] if line.unit == "carton" else 1)
        price, before = exact.quantize(CENT), last.get(sku)
        decision, guess = decided.get((sku, price)), cause(before, exact, packs[sku]) if before else ""
        if sku in twice or price <= 0:
            wrong.append((line.number, line.code, "two lines are the same product of ours" if sku in twice else "the price of a piece is 0"))
        elif decision == "wrong":
            wrong.append((line.number, line.code, f"we get {price} for a piece, and it was {before} before{f' ({guess}?)' if guess else ''}"))
        elif decision == "right" or before is None or (believable(before, exact) and not guess):
            take.append((supplier, sku, day, price))
        else:
            hold.append((supplier, sku, day, price, before, guess or "no known cause"))
    if len(hold) > max(2, MOST_HELD * len(take + hold)):            # one or two in a short list are just that
        middle = median(price / before for *_, price, before, _ in hold)
        raise FileRefused(f"{len(hold)} of {len(take + hold)} prices are far from those of the last list ({cause(Decimal(1), middle, 1) or 'we do not know why'})")
    return take, hold, wrong


def take(conn: psycopg.Connection, contract: dict, day: date, path: Path) -> str:
    """Returns the state of the file. In one transaction, and one file of a supplier at a time."""
    supplier, data = contract["supplier"], path.read_bytes()
    sha = hashlib.sha256(data).hexdigest()
    with conn.transaction():
        conn.execute("select pg_advisory_xact_lock(hashtext(%s))", (supplier,))
        state, why, total, wrong = "taken", "", 0, []
        try:
            with conn.transaction():                               # a refused file leaves nothing behind
                content = read(data, contract)
                total = content.total
                good, hold, wrong = judge(conn, supplier, day, content, link(conn, supplier, day, content))
                wrong = sorted(content.refused + wrong)
                conn.execute("delete from prices where (supplier, day) = (%s, %s)", (supplier, day))
                conn.execute("delete from held where (supplier, day) = (%s, %s) and decision is null", (supplier, day))
                with conn.cursor() as cur:
                    cur.executemany("insert into prices values (%s, %s, %s, %s)", good)
                    cur.executemany("insert into held (supplier, sku, day, price, last, guess) values (%s, %s, %s, %s, %s, %s) on conflict (supplier, sku, price) do nothing", hold)
                    cur.execute("update files set state = 'replaced' where (supplier, day, state) = (%s, %s, 'taken') and sha256 <> %s", (supplier, day, sha))
        except FileRefused as error:
            state, why = "refused", str(error)
        file = conn.execute("""insert into files (supplier, day, path, sha256, state, lines, why) values (%s, %s, %s, %s, %s, %s, %s)
                               on conflict (supplier, day, sha256) do update set state = excluded.state, why = excluded.why, lines = excluded.lines, path = excluded.path,
                                   at = case when files.state = excluded.state then files.at else now() end
                               returning id""", (supplier, day, str(path), sha, state, total, why)).fetchone()[0]
        conn.execute("delete from refused where file = %s", (file,))
        with conn.cursor() as cur:
            cur.executemany("insert into refused values (%s, %s, %s, %s)", [(file, *row) for row in wrong])
    return state


def replay(conn: psycopg.Connection, contracts: dict[str, dict], supplier: str, start: date) -> int:
    """Take the files from this day on once more, in their order: what a person has decided changes what comes after it."""
    files = conn.execute("select day, path from files where supplier = %s and day >= %s and state = 'taken' order by day", (supplier, start)).fetchall()
    for day, path in files:
        take(conn, contracts[supplier], day, Path(path))
    return len(files)

# ----- sunday.py -----
"""sunday.py: takes what the suppliers have sent.     python sunday.py --day 2026-03-01     (again, whenever you like)"""
import argparse
import csv
import hashlib
import os
import shutil
from datetime import date
from pathlib import Path

import psycopg

from contract import load_contracts
from store import TABLES, take

HERE = Path(__file__).parent


def prepare(conn: psycopg.Connection, catalogue: Path) -> None:
    conn.execute(TABLES.read_text(encoding="utf-8"))
    with catalogue.open(encoding="utf-8", newline="") as file, conn.cursor() as cur:
        cur.executemany("""insert into products (sku, name, barcode, pack) values (%(sku)s, %(name)s, %(barcode)s, %(pack)s)
                           on conflict (sku) do update set name = excluded.name, barcode = excluded.barcode, pack = excluded.pack""", list(csv.DictReader(file)))


def newest(folder: Path) -> dict[date, Path]:
    """The last file of each day counts: 2026-04-26-2.csv is a correction of 2026-04-26.csv."""
    files = sorted((path for path in folder.glob("*") if path.is_file()), key=lambda path: (len(path.stem), path.stem))
    return dict(sorted({date.fromisoformat(path.stem[:10]): path for path in files}.items()))


def keep(path: Path, supplier: str, raw: Path) -> tuple[Path, str]:
    """A copy that nobody touches, named after its content."""
    sha = hashlib.sha256(path.read_bytes()).hexdigest()
    copy = raw / supplier / f"{path.stem}-{sha[:10]}{path.suffix}"
    if not copy.exists():
        copy.parent.mkdir(parents=True, exist_ok=True)
        half = copy.with_suffix(".half")
        shutil.copyfile(path, half)
        os.replace(half, copy)
    return copy, sha


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--day", type=date.fromisoformat, required=True)
    parser.add_argument("--home", type=Path, default=HERE, help="where the folders inbox, raw and contracts are")
    args = parser.parse_args()
    contracts, missing = load_contracts(args.home / "contracts"), 0
    with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
        prepare(conn, args.home / "catalogue.csv")
        for supplier, contract in contracts.items():
            for day, path in newest(args.home / "inbox" / supplier).items():
                if day > args.day:
                    continue
                copy, sha = keep(path, supplier, args.home / "raw")
                known = conn.execute("select state from files where (supplier, day, sha256) = (%s, %s, %s)", (supplier, day, sha)).fetchone()
                if known is None or known[0] != "taken":           # a refused file gets another try: its contract may have changed
                    print(f"{supplier} {day}: {take(conn, contract, day, copy)}")
            if not conn.execute("select 1 from files where (supplier, day) = (%s, %s)", (supplier, args.day)).fetchone():
                print(f"{supplier} {args.day}: no file")
                missing += 1
    return 1 if missing else 0


if __name__ == "__main__":
    raise SystemExit(main())

# ----- desk.py -----
"""desk.py: the questions for a person.     python desk.py waiting.csv     and, when it is filled in,     python desk.py waiting.csv --answers"""
import argparse
import csv
import os
from pathlib import Path

import psycopg
from psycopg.rows import dict_row

from contract import load_contracts
from store import replay

COLUMNS = ["kind", "id", "supplier", "day", "code", "name", "sku", "last", "price", "guess", "answer", "who", "why"]
WAITING = """
select 'price' as kind, h.id, h.supplier, h.day, '' as code, p.name, h.sku, h.last, h.price, h.guess from held h join products p using (sku) where h.decision is null
union all
select 'product', id, supplier, day, code, name, '', null, null, guess from links where state = 'waiting'
order by day, supplier, kind, id"""


def ask(conn: psycopg.Connection, path: Path) -> int:
    with conn.cursor(row_factory=dict_row) as cur, path.open("w", encoding="utf-8-sig", newline="") as file:
        rows = cur.execute(WAITING).fetchall()
        writer = csv.DictWriter(file, COLUMNS, restval="")
        writer.writeheader()
        writer.writerows(rows)
    return len(rows)


def answer(conn: psycopg.Connection, path: Path, contracts: dict[str, dict]) -> tuple[int, list[str]]:
    """All answers of the file, and then everything that comes after them, in one transaction."""
    start, problems, done = {}, [], 0
    with path.open(encoding="utf-8-sig", newline="") as file:
        rows = [row for row in csv.DictReader(file) if row["answer"].strip()]
    with conn.transaction():
        for row in rows:
            said, who = row["answer"].strip(), row["who"].strip()
            if row["kind"] == "price" and said in ("right", "wrong") and who:
                sql, values = "update held set decision = %s, who = %s, why = %s where id = %s and decision is null returning supplier, day", (said, who, row["why"], row["id"])
            elif row["kind"] == "product" and who and (said == "none" or conn.execute("select 1 from products where sku = %s", (said,)).fetchone()):
                sku, state = (None, "not ours") if said == "none" else (said, "known")
                sql, values = "update links set sku = %s, state = %s, who = %s, why = %s where id = %s and state = 'waiting' returning supplier, day", (sku, state, who, row["why"], row["id"])
            else:
                problems.append(f"{row['kind']} {row['id']}: cannot use {said!r}" if who else f"{row['kind']} {row['id']}: who says so?")
                continue
            found = conn.execute(sql, values).fetchone()
            if found is None:
                problems.append(f"{row['kind']} {row['id']}: is not waiting any more")
                continue
            supplier, day = found
            start[supplier], done = min(day, start.get(supplier, day)), done + 1
        for supplier, day in start.items():
            replay(conn, contracts, supplier, day)
    return done, problems


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("file", type=Path)
    parser.add_argument("--answers", action="store_true")
    parser.add_argument("--home", type=Path, default=Path(__file__).parent)
    args = parser.parse_args()
    with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
        if not args.answers:
            print(f"{ask(conn, args.file)} questions: {args.file}")
            return 0
        done, problems = answer(conn, args.file, load_contracts(args.home / "contracts"))
        print(f"{done} answers", *problems, sep="\\n")
        return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())

# ----- report.py -----
"""report.py: the best prices, a letter to each supplier with mistakes, and how good each of them is.     python report.py --day 2026-03-01"""
import argparse
import csv
import os
from collections import defaultdict
from datetime import date
from pathlib import Path

import duckdb
import polars as pl
import psycopg
from psycopg.rows import dict_row

from contract import load_contracts

VALID = 21                                                         # days: after that we do not promise the price to anybody
BEST = """
with valid as (
    select distinct on (supplier, sku) supplier, sku, price, day from prices where day <= %(day)s order by supplier, sku, day desc)
select distinct on (p.sku) p.sku, p.name, v.supplier, v.price, v.day
from products p left join valid v on v.sku = p.sku and v.day >= %(day)s - %(valid)s
order by p.sku, v.price, v.supplier"""
QUALITY = """
select f.supplier, count(*) as files, count(*) filter (where f.state = 'refused') as files_refused, sum(f.lines) as lines,
       (select count(*) from refused r join files g on g.id = r.file where g.supplier = f.supplier) as lines_refused,
       (select count(*) from held h where h.supplier = f.supplier) as asked, (select count(*) from held h where h.supplier = f.supplier and decision = 'right') as asked_for_nothing
from files f where f.day <= %(day)s group by f.supplier order by f.supplier"""


def places(numbers: list[int], most: int = 5) -> str:
    return ", ".join(map(str, sorted(numbers)[:most])) + (f" and {len(numbers) - most} more" if len(numbers) > most else "")


def letter(contract: dict, day: date, file: dict | None, refused: list[dict]) -> str:
    """Empty, if there is nothing to repair. In the words of the contract, and never with a price of somebody else."""
    head = f"To: {contract['owner']}\\nThe price list of {day}\\n\\n"
    if file is None:
        return head + "We have received no file. Your last prices are used for up to three weeks.\\n"
    if file["state"] == "refused":
        return head + f"We used nothing of your file: {file['why']}.\\nYour last prices are used for up to three weeks. Please send the file again.\\n"
    if not refused:
        return ""
    groups = defaultdict(list)
    for row in refused:
        groups[row["why"]].append(row)
    lines = [f"- line {places([row['line'] for row in rows])} (item {', '.join(dict.fromkeys(row['code'] or '?' for row in rows[:3]))}): {why}" for why, rows in sorted(groups.items(), key=lambda g: -len(g[1]))]
    return head + f"We used {file['lines'] - len(refused)} of your {file['lines']} lines. For these we keep the last price:\\n\\n" + "\\n".join(lines) + "\\n\\nPlease correct them in the next list.\\n"


def write(path: Path, rows: list[dict]) -> None:
    with path.open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.DictWriter(file, list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def trend(out: Path) -> list[tuple]:
    """How far has each supplier moved since the first list? The middle of all products, so that one jump does not decide."""
    return duckdb.sql(f"""
        with moved as (select supplier, sku, arg_max(price, day) / arg_min(price, day) as factor from read_parquet('{(out / "prices.parquet").as_posix()}') group by all)
        select supplier, count(*) as products, round(100 * (median(factor) - 1), 1) as percent from moved group by supplier order by supplier""").fetchall()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--day", type=date.fromisoformat, required=True)
    parser.add_argument("--home", type=Path, default=Path(__file__).parent)
    args = parser.parse_args()
    out = args.home / "out"
    (out / "letters").mkdir(parents=True, exist_ok=True)
    with psycopg.connect(os.environ["DATABASE_URL"], row_factory=dict_row) as conn:
        best = conn.execute(BEST, {"day": args.day, "valid": VALID}).fetchall()
        write(out / "best.csv", best)
        for supplier, contract in load_contracts(args.home / "contracts").items():
            file = conn.execute("select * from files where (supplier, day) = (%s, %s) order by at desc limit 1", (supplier, args.day)).fetchone()
            refused = conn.execute("select * from refused where file = %s order by line", (file["id"],)).fetchall() if file else []
            path, text = out / "letters" / f"{supplier}-{args.day}.txt", letter(contract, args.day, file, refused)
            path.write_text(text, encoding="utf-8") if text else path.unlink(missing_ok=True)
        quality = conn.execute(QUALITY, {"day": args.day}).fetchall()
        history = conn.execute("select supplier, sku, day, price::float8 as price from prices where day <= %s order by supplier, sku, day", (args.day,)).fetchall()
    if quality:
        write(out / "quality.csv", quality)
    print(f"{sum(row['supplier'] is not None for row in best)} of {len(best)} products have a price")
    if history:
        pl.DataFrame(history).write_parquet(out / "prices.parquet")
        for supplier, products, percent in trend(out):
            print(f"{supplier:8} {products:3} products, {percent:+5.1f} % since the first list")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

# ----- tests/conftest.py -----
import csv
import io
import os
import sys
from datetime import date
from pathlib import Path

import psycopg
import pytest

HOME = Path(__file__).parents[1]
sys.path.insert(0, str(HOME))
from contract import load_contracts  # noqa: E402
from store import TABLES, take  # noqa: E402

PRODUCTS = [("P-1", "Basmati rice 5 kg", "111", 4), ("P-2", "Basmati rice 10 kg", "222", 2), ("P-3", "White sugar 1 kg", "333", 10), ("P-4", "Black tea 100 bags", "444", 24), ("P-5", "Honey 250 g", "555", 12)]


@pytest.fixture
def contracts():
    return load_contracts(HOME / "contracts")


@pytest.fixture
def url():
    url = os.environ["TEST_DATABASE_URL"]
    assert url.split("?")[0].endswith("_test"), "the tests wipe this database"
    with psycopg.connect(url, autocommit=True) as conn:
        conn.execute("drop schema public cascade")
        conn.execute("create schema public")
        conn.execute(TABLES.read_text(encoding="utf-8"))
        with conn.cursor() as cur:
            cur.executemany("insert into products values (%s, %s, %s, %s)", PRODUCTS)
    return url


@pytest.fixture
def conn(url):
    with psycopg.connect(url, autocommit=True) as conn:
        yield conn


def najd(*rows, header=("item", "description", "barcode", "unit", "unit price")) -> bytes:
    """rows: (code, barcode, unit, price), and the name is that of the product"""
    names = {barcode: name for _, name, barcode, _ in PRODUCTS}
    text = io.StringIO()
    csv.writer(text).writerows([header, *[(code, names.get(barcode, f"thing {code}"), barcode, unit, *price) for code, barcode, unit, *price in rows]])
    return text.getvalue().encode("utf-8-sig")


def day(n: int) -> date:
    return date(2026, 3, n)


@pytest.fixture
def send(conn, contracts, tmp_path):
    """send("najd", 1, data) takes the file as sunday.py would do, and returns its state."""
    def send(supplier, n, data, name=""):
        path = tmp_path / f"{supplier}-{day(n)}{name}"
        path.write_bytes(data)
        return take(conn, contracts[supplier], day(n), path)
    return send


@pytest.fixture
def prices(conn):
    return lambda supplier="najd": {(sku, d.day): str(price) for sku, d, price in conn.execute("select sku, day, price from prices where supplier = %s", (supplier,))}

# ----- tests/test_contract.py -----
import io
import json
from decimal import Decimal

import pytest
from conftest import najd
from contract import FileRefused, number, read
from openpyxl import Workbook

GOOD = [(f"N{n}", str(n), "piece", "2.50") for n in range(20)]


def xlsx(*rows) -> bytes:
    book, data = Workbook(), io.BytesIO()
    for row in rows:
        book.active.append(row)
    book.save(data)
    return data.getvalue()


@pytest.mark.parametrize("text, point, want", [("1,250.50", ".", "1250.50"), ("42,50", ",", "42.50"), ("1.250,5", ",", "1250.5"), ("7", ".", "7"), ("42,50", ".", None), ("12.50", ",", None),
                                               ("-5", ".", None), ("", ".", None), ("on request", ".", None), ("NaN", ".", None), ("1250", ",", "1250"), ("1,2,3", ".", None), ("1250,000.5", ".", None)])
def test_number(text, point, want):
    assert number(text, point) == (Decimal(want) if want else None)


def test_najd_and_its_lines(contracts):
    content = read(najd(("A", "111", "piece", "21.50"), ("B", "333", "carton", "1,055.00"), *GOOD), contracts["najd"])
    assert [(line.number, line.code, line.barcode, line.unit, line.price) for line in content.lines[:2]] == [(2, "A", "111", "piece", Decimal("21.50")), (3, "B", "333", "carton", Decimal("1055.00"))]
    assert content.total == 22 and content.refused == []


@pytest.mark.parametrize("header", ["price SAR", " unit price "])
def test_the_other_name_that_we_agreed_on(contracts, header):
    assert read(najd(*GOOD, header=("item", "description", "barcode", "unit", header)), contracts["najd"]).lines[0].price == Decimal("2.50")


@pytest.mark.parametrize("header, seen", [(("item", "description", "barcode", "unit", "PRICE (new)"), "PRICE"), (("item", "description", "barcode", "unit", "unit price", "price SAR"), "found")])
def test_no_column_or_two_of_them_stop_the_file(contracts, header, seen):
    with pytest.raises(FileRefused, match=seen):
        read(najd(*GOOD, header=header), contracts["najd"])


@pytest.mark.parametrize("row, why", [(("", "1", "piece", "2"), "no item number"), (("Z", "1", "pcs", "2"), "unit 'pcs'"), (("Z", "1", "piece", "2,50"), "not a number"), (("Z", "1", "piece", "0.00"), "price is 0"),
                                      (("Z", "1", "piece", "1", "250.00"), "more cells")])
def test_a_wrong_line_is_refused_with_its_reason(contracts, row, why):
    content = read(najd(*GOOD, row), contracts["najd"])
    assert len(content.lines) == 20 and len(content.refused) == 1
    assert content.refused[0][:2] == (22, row[0]) and why in content.refused[0][2]


def test_spaces_around_a_value_do_not_matter(contracts):
    assert read(najd(("A ", "111", " piece", " 21.50 ")), contracts["najd"]).lines[0].price == Decimal("21.50")


def test_the_same_item_twice_refuses_both(contracts):
    content = read(najd(*GOOD, ("Z", "1", "piece", "2"), ("Z", "1", "piece", "3")), contracts["najd"])
    assert [(n, why) for n, _, why in content.refused] == [(22, "the item number is there 2 times"), (23, "the item number is there 2 times")]


def test_exactly_the_limit_is_fine_and_one_more_is_not(contracts):
    bad = [(f"B{n}", "1", "pcs", "1") for n in range(3)]
    assert len(read(najd(*GOOD[:18], *bad[:2]), contracts["najd"]).lines) == 18
    with pytest.raises(FileRefused, match="3 of 21 lines are wrong. The first is line 20: unit 'pcs'"):
        read(najd(*GOOD[:18], *bad), contracts["najd"])


def test_gulf_is_excel_with_vat(contracts):
    content = read(xlsx(["Code", "Product", "UOM", "Price", "Origin"], ["G1", "Rice 5KG", "PC", 24.73, "TR"], [None] * 5, [7, "Tea", "CTN", 115, "TR"]), contracts["gulf"])
    assert [(line.number, line.code, line.unit, round(line.price, 2)) for line in content.lines] == [(2, "G1", "piece", Decimal("21.50")), (4, "7", "carton", Decimal("100.00"))]


def test_abha_is_json_in_halalas(contracts):
    content = read(json.dumps({"items": [{"id": "A1", "title": "Honey", "gtin": "555", "unit": "piece", "halalas": 3710}]}).encode(), contracts["abha"])
    assert (content.lines[0].number, content.lines[0].price) == (1, Decimal("37.1"))


def test_redsea_is_in_dollars_with_a_comma(contracts):
    content = read("ref;article;ean;unit;price\\r\\nR1;Café;1;pcs;1.000,40\\r\\n".encode("cp1252"), contracts["redsea"])
    assert (content.lines[0].name, content.lines[0].price) == ("Café", Decimal("3751.5"))


@pytest.mark.parametrize("supplier, data", [("gulf", b"not excel"), ("abha", b"{"), ("abha", b"[]"), ("najd", b"\\xff\\xfe\\x00"), ("najd", b""), ("gulf", xlsx()), ("abha", b'{"items": []}')])
def test_a_file_that_nobody_can_open(contracts, supplier, data):
    with pytest.raises(FileRefused, match="cannot open|no lines"):
        read(data, contracts[supplier])

# ----- tests/test_match.py -----
from decimal import Decimal

import pytest
from conftest import PRODUCTS
from match import believable, cause, name_key, suggest, sure

NAMES = [(sku, name) for sku, name, *_ in PRODUCTS]


@pytest.mark.parametrize("name", ["RICE BASMATI 5KG", "5kg basmati  rice", "Basmati-Rice, 5 Kgs", "Basmati rice 5 kilo"])
def test_the_same_product_written_differently(name):
    assert name_key(name) == name_key("Basmati rice 5 kg")
    assert sure(suggest(name, NAMES)) and suggest(name, NAMES)[0][1] == "P-1"


def test_another_size_is_another_product():
    assert [sku for _, sku in suggest("Basmati rice 10 kg", NAMES)] == ["P-2"]
    assert suggest("Basmati rice 1 kg", NAMES) == [] and suggest("Basmati rice", NAMES) == [] and suggest("Basmati rice 0.5 kg", NAMES) == []


def test_a_point_belongs_to_the_number():
    assert suggest("Sunflower oil 5.1 l", [("P-1", "Sunflower oil 1.5 l")]) == []


def test_near_is_a_question_and_far_is_nothing():
    near = suggest("Basmati rice premium 5 kg", NAMES)
    assert near and not sure(near) and suggest("Garden hose 5 m", NAMES) == []


def test_two_that_are_equally_good_are_not_sure():
    twins = [("P-8", "Milk 1 l"), ("P-7", "MILK 1L")]
    assert suggest("milk 1 l", twins) == [(1.0, "P-7"), (1.0, "P-8")] and not sure(suggest("milk 1 l", twins))
    assert len(suggest("milk 1 l", [(f"P-{n}", "milk 1 l") for n in range(9)])) == 3 and not sure([])


@pytest.mark.parametrize("last, price, pack, want", [("7.25", "72.5", 12, "point"), ("72.5", "7.40", 12, "point"), ("20", "23", 1, "VAT"), ("23", "20", 1, "VAT"), ("20", "22.5", 1, ""), ("20", "23.5", 1, ""), ("20", "490", 24, "carton of 24"),
                                                     ("20", "490", 1, ""), ("20", "76", 12, "dollars"), ("20", "2000", 12, "halalas"), ("20", "20", 12, ""), ("20", "30", 12, ""), ("20", "20", 1, "")])
def test_cause(last, price, pack, want):
    got = cause(Decimal(last), Decimal(price), pack)
    assert want in got and bool(want) == bool(got)


def test_believable_is_the_same_up_and_down():
    assert believable(Decimal(100), Decimal("113.9")) and not believable(Decimal(100), Decimal("114.1"))
    assert believable(Decimal("113.9"), Decimal(100)) and not believable(Decimal("114.1"), Decimal(100))

# ----- tests/test_store.py -----
import io
import threading

import psycopg
import pytest
from conftest import day, najd
from openpyxl import Workbook
from store import replay, take

FIVE = [("N1", "111", "piece", "20.00"), ("N2", "222", "piece", "40.00"), ("N3", "333", "carton", "50.00"), ("N4", "444", "piece", "15.00"), ("N5", "555", "piece", "30.00")]


def but(rows, **prices):
    """The same list, with other prices for some of the items."""
    return najd(*[(code, barcode, unit, prices.get(code, price)) for code, barcode, unit, price in rows])


def gulf(*rows) -> bytes:
    book, data = Workbook(), io.BytesIO()
    for row in [("Code", "Product", "UOM", "Price"), *rows]:
        book.active.append(row)
    book.save(data)
    return data.getvalue()


def held(conn):
    return [(sku, d.day, str(price), str(last), guess) for sku, d, price, last, guess in conn.execute("select sku, day, price, last, guess from held where decision is null order by day, sku")]


def files(conn):
    return [(d.day, state) for d, state in conn.execute("select day, state from files order by day, id")]


def test_the_first_list_is_taken_and_a_carton_becomes_pieces(send, prices):
    assert send("najd", 1, but(FIVE)) == "taken"
    assert prices() == {("P-1", 1): "20.00", ("P-2", 1): "40.00", ("P-3", 1): "5.00", ("P-4", 1): "15.00", ("P-5", 1): "30.00"}


def test_the_same_file_twice_changes_nothing(send, prices, conn):
    send("najd", 1, but(FIVE))
    send("najd", 8, but(FIVE, N1="200.00"))
    before = prices(), held(conn), files(conn)
    assert send("najd", 8, but(FIVE, N1="200.00")) == "taken"
    assert (prices(), held(conn), files(conn)) == before


def test_a_strange_price_waits_and_the_last_one_stays(send, prices, conn):
    send("najd", 1, but(FIVE))
    send("najd", 8, but(FIVE, N1="200.00", N2="41.00"))
    assert held(conn) == [("P-1", 8, "200.00", "20.00", "a point in the wrong place")]
    assert ("P-1", 8) not in prices() and prices()["P-2", 8] == "41.00"


def test_vat_is_suspicious_although_it_is_a_small_step(send, conn):
    send("najd", 1, but(FIVE))
    send("najd", 8, but(FIVE, N1="22.70", N5="34.20"))
    assert [(row[0], row[4]) for row in held(conn)] == [("P-5", "with or without VAT")]


def test_when_most_prices_move_it_is_the_file(send, prices, conn):
    send("najd", 1, but(FIVE))
    assert send("najd", 8, but(FIVE, N1="2000", N2="4040", N4="1530")) == "refused"
    assert "3 of 5 prices" in conn.execute("select why from files where state = 'refused'").fetchone()[0] and "halalas" in conn.execute("select why from files where state = 'refused'").fetchone()[0]
    assert held(conn) == [] and {d for _, d in prices()} == {1}


def test_a_refused_file_leaves_no_question_behind(send, conn):
    assert send("gulf", 1, gulf(("G1", "Basmati premium rice 5 kg", "PC", 23), ("G2", "Tea", "BOX", 1))) == "refused"
    assert conn.execute("select count(*) from links").fetchone()[0] == 0
    assert "unit 'BOX'" in conn.execute("select why from files").fetchone()[0]


def test_the_same_when_it_is_refused_because_of_its_prices(send, conn):
    send("najd", 1, but(FIVE))
    new = ("N6", "777", "piece", "9.00")
    assert send("najd", 8, najd(*[(code, barcode, unit, "900.00") for code, barcode, unit, _ in FIVE], new)) == "refused"
    assert conn.execute("select count(*) from links").fetchone()[0] == 0


def test_a_piece_that_costs_nothing(send, prices, conn):
    send("najd", 1, najd(*FIVE[:3], ("N4", "444", "carton", "0.10")))
    assert ("P-4", 1) not in prices() and conn.execute("select line, why from refused").fetchall() == [(5, "the price of a piece is 0")]


def test_the_lines_that_were_refused_are_kept_for_the_letter(send, conn):
    more = [(f"X{n}", str(n), "piece", "5") for n in range(10)]
    send("najd", 1, najd(*FIVE, *more, ("N9", "1", "piece", "soon")))
    assert conn.execute("select line, code, why from refused").fetchall() == [(17, "N9", "price 'soon' is not a number as we agreed on")]
    send("najd", 1, najd(*FIVE, *more, ("N9", "1", "piece", "soon")))
    assert conn.execute("select count(*) from refused").fetchone()[0] == 1


def test_two_lines_for_one_product_are_both_refused(send, prices, conn):
    send("najd", 1, najd(*FIVE, ("N7", "111", "piece", "21.00")))
    assert {row[0] for row in conn.execute("select line from refused")} == {2, 7} and ("P-1", 1) not in prices() and len(prices()) == 4


def test_a_correction_for_the_same_day_replaces_the_first(send, prices, conn):
    send("najd", 1, but(FIVE))
    send("najd", 8, but(FIVE, N1="200.00", N2="41.00"))
    send("najd", 8, but(FIVE[:4], N1="21.00"), name="-2")
    assert held(conn) == [] and files(conn) == [(1, "taken"), (8, "replaced"), (8, "taken")]
    assert prices()["P-1", 8] == "21.00" and prices()["P-2", 8] == "40.00" and ("P-5", 8) not in prices()


def test_a_correction_is_compared_with_the_last_list_and_not_with_the_first_try(send, conn):
    send("najd", 1, but(FIVE))
    send("najd", 8, but(FIVE, N1="22.50"))
    send("najd", 8, but(FIVE, N1="25.00"), name="-2")
    assert held(conn) == [("P-1", 8, "25.00", "20.00", "no known cause")]


def test_a_bad_correction_does_not_take_away_the_first(send, prices):
    send("najd", 1, but(FIVE))
    assert send("najd", 1, b"", name="-2") == "refused" and len(prices()) == 5


def test_a_list_that_comes_late_is_compared_with_what_was_before_it(send, prices, conn):
    send("najd", 1, but(FIVE))
    send("najd", 15, but(FIVE, N1="22.50"))
    send("najd", 8, but(FIVE, N1="18.00"))                         # near the 20.00 before it, and far from the 22.50 after it
    assert held(conn) == [] and (prices()["P-1", 8], prices()["P-1", 15]) == ("18.00", "22.50")


def test_names_without_a_barcode(send, prices, conn):
    rows = [("G1", "RICE BASMATI 5KG", "PC", 23), ("G2", "Basmati premium rice 10 kg", "PC", 46), ("G3", "Garden hose", "PC", 5)]
    send("gulf", 1, gulf(*rows))
    assert prices("gulf") == {("P-1", 1): "20.00"}
    assert [(code, state) for code, state in conn.execute("select code, state from links order by code")] == [("G1", "known"), ("G2", "waiting"), ("G3", "waiting")]
    assert conn.execute("select guess from links where code = 'G2'").fetchone()[0].startswith("P-2 0.")
    send("gulf", 8, gulf(*rows))
    assert conn.execute("select count(*) from links").fetchone()[0] == 3, "nobody is asked twice"


def test_an_old_number_with_another_name_is_another_product(send, prices, conn):
    send("gulf", 1, gulf(("G1", "Basmati rice 5 kg", "PC", 23)))
    send("gulf", 8, gulf(("G1", "White sugar 1 kg", "PC", 5.75)))
    assert prices("gulf") == {("P-1", 1): "20.00", ("P-3", 8): "5.00"} and conn.execute("select count(*) from links").fetchone()[0] == 2


def test_a_barcode_that_is_new_is_looked_up_by_its_name(send, prices):
    send("redsea", 1, "ref;article;ean;unit;price\\r\\nR1;Honey 250 g;999;pc;8,00\\r\\n".encode())
    assert prices("redsea") == {("P-5", 1): "30.00"}


def decide(conn, sku, decision):
    conn.execute("update held set decision = %s, who = 'Huda', why = '' where sku = %s", (decision, sku))


def test_right_and_wrong_and_what_comes_after_them(send, prices, conn, contracts):
    send("najd", 1, but(FIVE))
    send("najd", 8, but(FIVE, N1="30.00", N2="400.00"))
    send("najd", 15, but(FIVE, N1="31.00", N2="400.00"))
    assert [row[:2] for row in held(conn)] == [("P-1", 8), ("P-2", 8), ("P-1", 15)]
    decide(conn, "P-2", "wrong")
    conn.execute("update held set decision = 'right', who = 'Huda', why = '' where sku = 'P-1' and day = '2026-03-08'")
    assert replay(conn, contracts, "najd", day(8)) == 2
    assert (prices()["P-1", 8], prices()["P-1", 15]) == ("30.00", "31.00") and held(conn) == []
    assert ("P-2", 15) not in prices() and conn.execute("select count(*) from refused where why like 'we get 400.00 for a piece, and it was 40.00 before (a point%'").fetchone()[0] == 2


def test_only_from_that_day_on_and_only_what_was_taken(send, conn, contracts):
    send("najd", 1, but(FIVE))
    send("najd", 8, but(FIVE, N1="21"))
    send("najd", 8, but(FIVE), name="-2")
    send("najd", 15, b"")
    assert replay(conn, contracts, "najd", day(2)) == 1 and files(conn) == [(1, "taken"), (8, "replaced"), (8, "taken"), (15, "refused")]


def test_a_failure_in_the_middle_leaves_everything_as_it_was(send, prices, conn, contracts, monkeypatch):
    send("najd", 1, but(FIVE))
    conn.execute("alter table prices add check (price <> 41)")
    with pytest.raises(psycopg.errors.CheckViolation):
        send("najd", 1, but(FIVE, N2="41"), name="-2")
    assert prices()["P-2", 1] == "40.00" and files(conn) == [(1, "taken")]


def test_two_at_the_same_time_wait_for_each_other(send, conn, contracts, url, tmp_path):
    send("najd", 1, but(FIVE))
    path, errors = tmp_path / "x", []
    path.write_bytes(but(FIVE, N1="200.00"))

    def one():
        try:
            with psycopg.connect(url, autocommit=True) as mine:
                take(mine, contracts["najd"], day(8), path)
        except Exception as error:
            errors.append(error)
    threads = [threading.Thread(target=one) for _ in range(6)]
    [t.start() for t in threads]
    [t.join() for t in threads]
    assert errors == [] and len(held(conn)) == 1 and files(conn) == [(1, "taken"), (8, "taken")]

# ----- tests/test_programs.py -----
import csv
import os
import shutil
import subprocess
import sys

import pytest
from conftest import HOME, PRODUCTS, najd
from report import letter, places

NAJD = [("N1", "111", "piece", "20.00"), ("N2", "222", "piece", "40.00"), ("N3", "333", "piece", "5.00"), ("N4", "444", "piece", "15.00"), ("N5", "555", "piece", "30.00")]


@pytest.fixture
def home(tmp_path):
    shutil.copytree(HOME / "contracts", tmp_path / "contracts")
    for name in ("gulf", "abha"):
        (tmp_path / "contracts" / f"{name}.toml").unlink()
    write(tmp_path / "catalogue.csv", [dict(zip(("sku", "name", "barcode", "pack"), row)) for row in PRODUCTS])
    return tmp_path


def write(path, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def table(path):
    with path.open(encoding="utf-8-sig", newline="") as file:
        return list(csv.DictReader(file))


@pytest.fixture
def run(url, home):
    def run(program, *words):
        done = subprocess.run([sys.executable, str(HOME / f"{program}.py"), *map(str, words), "--home", str(home)], capture_output=True, text=True, encoding="utf-8", env=os.environ | {"DATABASE_URL": url, "PYTHONUTF8": "1"})
        assert "Traceback" not in done.stderr, done.stderr
        return done.returncode, done.stdout
    return run


def put(home, supplier, name, data):
    path = home / "inbox" / supplier / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)


def test_a_sunday_from_the_inbox_to_the_best_price(run, home):
    put(home, "najd", "2026-03-01.csv", najd(*NAJD))
    assert run("sunday", "--day", "2026-03-01") == (1, "najd 2026-03-01: taken\\nredsea 2026-03-01: no file\\n")
    put(home, "redsea", "2026-03-01.csv", b"ref;article;ean;unit;price\\r\\nR1;Rice;111;pc;5,00\\r\\nR2;Tea;444;pc;5,00\\r\\n")
    assert run("sunday", "--day", "2026-03-01") == (0, "redsea 2026-03-01: taken\\n")
    assert run("report", "--day", "2026-03-01")[1].startswith("5 of 5 products")
    assert {row["sku"]: (row["supplier"], row["price"]) for row in table(home / "out" / "best.csv")} == {"P-1": ("redsea", "18.75"), "P-2": ("najd", "40.00"), "P-3": ("najd", "5.00"), "P-4": ("najd", "15.00"), "P-5": ("najd", "30.00")}
    assert list((home / "out" / "letters").iterdir()) == []
    assert len(list((home / "raw" / "najd").iterdir())) == 1


def test_a_price_is_valid_for_three_weeks(run, home):
    put(home, "najd", "2026-03-01.csv", najd(*NAJD))
    run("sunday", "--day", "2026-03-01")
    for day, count in (("2026-03-22", 5), ("2026-03-23", 0), ("2026-02-28", 0)):
        assert run("report", "--day", day)[1].startswith(f"{count} of 5"), day


def test_files_of_the_future_wait_and_the_last_correction_counts(run, home):
    put(home, "najd", "2026-03-08.csv", najd(*NAJD))
    assert run("sunday", "--day", "2026-03-01") == (1, "najd 2026-03-01: no file\\nredsea 2026-03-01: no file\\n")
    put(home, "najd", "2026-03-08-2.csv", najd(*NAJD[:3]))
    put(home, "najd", "2026-03-08-10.csv", najd(*NAJD[:4]))
    assert run("sunday", "--day", "2026-03-08")[1].count("taken") == 1
    assert run("report", "--day", "2026-03-08")[1].startswith("4 of 5")


def test_a_refused_file_gets_another_try_when_the_contract_has_changed(run, home):
    put(home, "najd", "2026-03-01.csv", najd(*NAJD, header=("item", "description", "barcode", "unit", "net price")))
    assert "refused" in run("sunday", "--day", "2026-03-01")[1] and "refused" in run("sunday", "--day", "2026-03-01")[1]
    run("report", "--day", "2026-03-01")
    text = (home / "out" / "letters" / "najd-2026-03-01.txt").read_text(encoding="utf-8")
    assert text.startswith("To: Najd Foods") and "net price" in text and "used nothing" in text
    path = home / "contracts" / "najd.toml"
    path.write_text(path.read_text(encoding="utf-8").replace('"price SAR"', '"net price"'), encoding="utf-8")
    assert "taken" in run("sunday", "--day", "2026-03-01")[1]
    run("report", "--day", "2026-03-01")
    assert not (home / "out" / "letters" / "najd-2026-03-01.txt").exists(), "the old letter is not true any more"


def test_questions_go_out_and_answers_come_back(run, home):
    put(home, "najd", "2026-03-01.csv", najd(*NAJD))
    put(home, "najd", "2026-03-08.csv", najd(("N1", "111", "piece", "30.00"), *NAJD[1:], ("N6", "777", "piece", "9.00")))
    run("sunday", "--day", "2026-03-08")
    path = home / "waiting.csv"
    assert run("desk", path)[1].startswith("2 questions")
    price, product = rows = table(path)
    assert (price["kind"], price["sku"], price["last"], price["price"]) == ("price", "P-1", "20.00", "30.00") and (product["kind"], product["code"]) == ("product", "N6")
    price["answer"], product["answer"], product["who"] = "right", "P-99", "Huda"
    write(path, rows)
    code, said = run("desk", path, "--answers")
    assert code == 1 and "0 answers" in said and "who says so?" in said and "cannot use 'P-99'" in said
    price |= {"who": "Huda", "why": "asked"}
    product["answer"] = "none"
    write(path, rows)
    assert run("desk", path, "--answers") == (0, "2 answers\\n")
    code, said = run("desk", path, "--answers")
    assert code == 1 and said.count("not waiting any more") == 2
    assert run("desk", path)[1].startswith("0 questions")
    run("report", "--day", "2026-03-08")
    assert table(home / "out" / "best.csv")[0]["price"] == "30.00"
    quality = table(home / "out" / "quality.csv")[0]
    assert (quality["files"], quality["lines"], quality["asked"], quality["asked_for_nothing"]) == ("2", "11", "1", "1")


def test_several_answers_and_the_lists_after_them(run, home):
    put(home, "najd", "2026-03-01.csv", najd(*NAJD[:4]))
    put(home, "najd", "2026-03-08.csv", najd(("N1", "111", "piece", "30.00"), *NAJD[1:4], ("N6", "777", "piece", "9.00")))
    put(home, "najd", "2026-03-15.csv", najd(("N1", "111", "piece", "31.00"), ("N2", "222", "piece", "400.00"), *NAJD[2:4], ("N6", "777", "piece", "9.50")))
    run("sunday", "--day", "2026-03-15")
    path = home / "waiting.csv"
    run("desk", path)
    rows = table(path)
    assert [(row["kind"], row["day"], row["sku"]) for row in rows] == [("price", "2026-03-08", "P-1"), ("product", "2026-03-08", ""), ("price", "2026-03-15", "P-1"), ("price", "2026-03-15", "P-2")]
    for row, answer in zip(rows, ("right", "P-5", "", "wrong")):
        row |= {"answer": answer, "who": "Huda"}
    write(path, rows)
    assert run("desk", path, "--answers") == (0, "3 answers\\n")
    assert run("desk", path)[1].startswith("0 questions"), "after 30.00, the 31.00 is not strange any more"
    run("report", "--day", "2026-03-15")
    assert [(row["price"], row["day"]) for row in table(home / "out" / "best.csv")] == [("31.00", "2026-03-15"), ("40.00", "2026-03-08"), ("5.00", "2026-03-15"), ("15.00", "2026-03-15"), ("9.50", "2026-03-15")]
    quality = table(home / "out" / "quality.csv")[0]
    assert (quality["asked"], quality["asked_for_nothing"]) == ("2", "1")


def test_a_second_file_that_is_broken_and_a_third_that_is_the_first(run, home):
    put(home, "najd", "2026-03-01.csv", najd(*NAJD))
    run("sunday", "--day", "2026-03-01")
    put(home, "najd", "2026-03-01-2.csv", b"")
    run("sunday", "--day", "2026-03-01")
    assert run("report", "--day", "2026-03-01")[1].startswith("5 of 5")
    letter = home / "out" / "letters" / "najd-2026-03-01.txt"
    assert "there are no lines in it" in letter.read_text(encoding="utf-8"), "nobody would tell them otherwise"
    put(home, "najd", "2026-03-01-3.csv", najd(*NAJD[:4], *[(f"X{n}", str(n), "piece", "5") for n in range(10)], ("N9", "1", "piece", "soon")))
    run("sunday", "--day", "2026-03-01")
    run("report", "--day", "2026-03-01")
    assert "'soon'" in letter.read_text(encoding="utf-8")
    put(home, "najd", "2026-03-01-4.csv", najd(*NAJD))
    assert "najd 2026-03-01: taken" in run("sunday", "--day", "2026-03-01")[1]
    assert run("report", "--day", "2026-03-01")[1].startswith("5 of 5") and not letter.exists()


def test_an_answer_does_not_hide_a_broken_file(run, home):
    put(home, "najd", "2026-03-01.csv", najd(*NAJD))
    put(home, "najd", "2026-03-08.csv", najd(("N1", "111", "piece", "30.00"), *NAJD[1:]))
    run("sunday", "--day", "2026-03-08")
    put(home, "najd", "2026-03-08-2.csv", b"")
    run("sunday", "--day", "2026-03-08")
    path = home / "waiting.csv"
    run("desk", path)
    write(path, [row | {"answer": "right", "who": "Huda"} for row in table(path)])
    assert run("desk", path, "--answers") == (0, "1 answers\\n")
    run("report", "--day", "2026-03-08")
    assert "there are no lines in it" in (home / "out" / "letters" / "najd-2026-03-08.txt").read_text(encoding="utf-8")


def test_a_letter_groups_by_reason_and_says_nothing_else():
    contract, file = {"owner": "Najd"}, {"state": "taken", "lines": 40, "why": ""}
    rows = [{"line": n, "code": f"N{n}", "why": "unit 'pcs'"} for n in (9, 3, 4, 5, 6, 7, 8)] + [{"line": 2, "code": "", "why": "there is no item number"}]
    text = letter(contract, "2026-03-01", file, rows)
    assert "We used 32 of your 40 lines" in text and "- line 3, 4, 5, 6, 7 and 2 more (item N9, N3, N4): unit 'pcs'\\n- line 2 (item ?): there is no item number" in text
    assert letter(contract, "2026-03-01", file, []) == "" and "received no file" in letter(contract, "2026-03-01", None, [])
    assert places([3, 1, 2]) == "1, 2, 3"`,
  pitfalls: [
    B('سطر لا يعرف برنامجك صنفه فتركه بصمت. الورقة تبدو سليمة، والعرض الأرخص غير موجود فيها، ولا أحد يعرف. ما لا تعرفه يصير سؤالاً، لا فراغاً.', 'Your program did not know the product of a line, and left it out quietly. The sheet looks fine, the cheapest offer is not on it, and nobody knows. What you do not know becomes a question, and not a gap.'),
    B('ربطت الصنف برقمه عند المورد وحده. وفي الأسبوع السابع أعطى مورد رقماً قديماً لصنف آخر، فصار الأرز بسعر العسل. الرقم مع الاسم هو المفتاح.', 'You tied a product to its number at the supplier, and to nothing else. In week 7 a supplier gives an old number to another product, and the rice gets the price of the honey. The key is the number together with the name.'),
    B('حفظت جواب هدى ولم تُعد أخذ القوائم التي بعده. كل ما قورن بالسعر القديم حُكم عليه حكماً خاطئاً، ويبقى كذلك.', 'You saved the answer of Huda, and did not take the later lists again. All that was compared with the old price was judged wrongly, and stays that way.'),
    B('أرسلت رسالة كل أحد إلى الجميع: «كل شيء سليم». بعد شهر لا يفتحها أحد، ومنها التي فيها خطأ.', 'You sent a letter to everybody each Sunday: “all is fine”. After a month nobody opens them, and that includes the one with a mistake in it.')
  ],
  test: [
    Q(B('وصلك ملف لم تره من قبل. ما أول شيء تفعله؟', 'You get a file that you have never seen. What do you do first?'), [B('أصف كل عمود كما هو', 'Describe each column as it is'), B('أكتب قواعد لكل عمود', 'Write rules for each column'), B('أحمّله إلى قاعدة البيانات', 'Load it into the database'), B('أحذف الأسطر الفارغة منه', 'Delete the empty lines in it')], B('كم فارغاً، وكم مختلفاً، وأصغر وأكبر قيمة، وأي أشكال. القواعد تأتي مما تراه، لا مما تتخيله.', 'How many are empty, how many differ, the smallest and the largest, and which forms there are. Rules come from what you see, and not from what you imagine.')),
    Q(B('عمود `id` فيه 996 قيمة مختلفة في 1000 صف. ماذا يعني هذا؟', 'A column `id` has 996 different values in 1000 rows. What does it mean?'), [B('ليس مفتاحاً للصف', 'It is not a key of the row'), B('فيه أربع قيم فارغة حتماً', 'Four of its values must be empty'), B('الملف ناقص أربعة صفوف', 'Four rows of the file are missing'), B('نوعه نص لا رقم', 'Its type is text, and not a number')], B('ربما تكررت قيم، وربما فيه فارغ. في الحالتين لا يدلك على صف واحد، فلا تربط به قبل أن تعرف السبب.', 'Some values may be there twice, or some may be empty. Either way it does not lead to a single row, so do not join on it before you know why.')),
    Q(B('ربع العملاء مولودون في `1990-01-01`. ما التفسير الأقرب؟', 'A quarter of the customers were born on `1990-01-01`. What is the likely reason?'), [B('النموذج لا يقبل حقلاً فارغاً', 'The form does not accept an empty field'), B('المصدر يستعمل توقيتاً آخر', 'The source uses another time zone'), B('ملف Excel غيّر شكل التواريخ', 'Excel changed the form of the dates'), B('الصفوف مكررة، فتُحذف كلها', 'The rows are doubles, and have to go')], B('فراغ متنكر: كتب الناس أي تاريخ ليكملوا. عُدّها فارغة، واطلب أن يصير الحقل اختيارياً.', 'It is an empty value in disguise: people wrote any date, to get on. Count them as empty, and ask for the field to become optional.')),
    Q(B('كمال الهاتف 90%. هل هذا جيد؟', 'The completeness of the phone is 90%. Is that good?'), [B('حسب ما سنفعله بالهاتف', 'It depends on what the phone is for'), B('نعم، لأنه فوق 80%', 'Yes, as it is above 80%'), B('لا، المطلوب 100% دائماً', 'No, it always has to be 100%'), B('نعم، إن كان متوسط كل المقاييس أعلى منه', 'Yes, if the average of all of the measures is higher')], B('يكفي لرسالة تسويق، ولا يكفي لتوصيل طلب. الحد يأتي من الاستعمال، ومعه صاحب وتاريخ.', 'It is enough for a marketing message, and not for a delivery. The limit comes from the use, with an owner and a history next to it.')),
    Q(B('عدد الأسطر المرفوضة نزل من 90 إلى 10. هل تحسّن المورد؟', 'The count of refused lines fell from 90 to 10. Has the supplier become better?'), [B('أنظر أولاً كم سطراً أرسل', 'First see how many lines were sent'), B('نعم، تحسّن تسع مرات', 'Yes, nine times better'), B('لا، فما زالت هناك أخطاء', 'No, as there are still mistakes'), B('لا أعرف قبل أن يمر عام كامل', 'Nobody knows until a whole year has passed')], B('إن أرسل 100 سطر بدل 1000 فالنسبة 9% ثم 10%. العدد يقول كم العمل، والنسبة تقول كيف الجودة.', 'If it was 100 lines and not 1000, the share went from 9% to 10%. The count says how much work there is, and the share how good it is.')),
    Q(B('قاعدة لم ترفض شيئاً منذ عام. ماذا تفعل؟', 'A rule has refused nothing for a year. What do you do?'), [B('أعطيها صفاً يجب أن ترفضه', 'Give it a row that it has to refuse'), B('أحذفها، فلا أحد يحتاج إليها', 'Delete it, as nobody needs it'), B('أتركها، فالبيانات نظيفة', 'Leave it, as the data is clean'), B('أجعلها أشد حتى ترفض شيئاً', 'Make it tighter, until it refuses something')], B('من الخارج لا فرق بين بيانات نظيفة وقاعدة معطلة. اختبار صغير يقول لك أيهما.', 'From outside, clean data and a broken rule look the same. A small test tells you which of them it is.')),
    Q(B('أين تكتب ماذا يحدث حين تُخالف القاعدة: رفض السطر، أم ملاحظة، أم رفض الملف؟', 'Where do you write what happens when a rule is broken: refuse the line, make a note, or refuse the file?'), [B('بجانب القاعدة نفسها', 'Next to the rule itself'), B('في كل برنامج يستعمل القاعدة', 'In each program that uses the rule'), B('في رسالة الخطأ', 'In the text of the error'), B('في دليل الموظف الجديد', 'In the guide for new employees')], B('هذا قرار صاحب العمل، لا المبرمج. وحين يكون في مكان واحد يستطيع أن يقرأه ويغيّره.', 'It is a decision of the business, and not of the programmer. In one place, the owner can read it and change it.')),
    Q(B('60 سطراً من 100 فيها الخطأ نفسه، والحد 10%. ما أفضل تصرف؟', '60 of 100 lines have the same mistake, and the limit is 10%. What is the best thing to do?'), [B('أرفض الملف كله', 'Refuse the whole file'), B('آخذ الأسطر الأربعين السليمة', 'Take the forty good lines'), B('أصلح الستين بنفسي وأكمل', 'Repair the sixty myself, and go on'), B('أحذف القاعدة، فهي شديدة', 'Delete the rule, as it is too tight')], B('هذا ليس خطأ كتابة، بل تغيّر في الملف. وربما الأربعون خطأ أيضاً ولم تلاحظ. أسعار الأسبوع الماضي أسلم.', 'That is no typing mistake: the file has changed. The other forty may be wrong, too, and you have not noticed. The prices of last week are safer.')),
    Q(B('رُفض الملف كله. ماذا يبقى في قاعدة البيانات؟', 'The whole file was refused. What stays in the database?'), [B('أنه وصل، ولماذا رُفض', 'That it came, and why it was refused'), B('لا شيء، كأنه لم يصل', 'Nothing, as if it had never come'), B('الأسطر السليمة منه وحدها', 'Only the good lines that were in it'), B('أسعاره كلها، مع علامة «مشكوك فيه»', 'All of its prices, with a mark that says “in doubt”')], B('معاملة داخل معاملة: الداخلية تلغي كل ما أُخذ منه، والخارجية تحفظ خبره. وبدون الخبر لا رسالة.', 'It is a transaction inside another: the inner one takes back all that came from it, and the outer one keeps the news. Without the news there is no letter.')),
    Q(B('مورد يرسل أسعاره مع الضريبة، والباقون بدونها. أين تقسم على 1.15؟', 'One supplier sends prices with VAT, and the others without. Where do you divide by 1.15?'), [B('حيث يُقرأ ملفه، كما يقول اتفاقه', 'Where its file is read, as its contract says'), B('في التقرير، قبل أن يُطبع', 'In the report, before it is printed'), B('في كل استعلام يقارن الأسعار', 'In each query that compares prices'), B('بأمر `update` على الجدول كل مساء أحد', 'With an `update` of the table on each Sunday evening')], B('بعد القراءة يوجد شكل واحد فقط: ريال للقطعة بلا ضريبة. ولا أحد بعدها يحتاج إلى أن يتذكر.', 'After the reading there is only one form: riyals for a piece, without VAT. Nobody after it has to remember anything.')),
    Q(B('كان العمود `unit price` فصار `PRICE (new)`. ماذا يفعل برنامجك؟', 'The column was `unit price`, and now it is `PRICE (new)`. What does your program do?'), [B('يرفض الملف ويسمّي العمود الناقص', 'It refuses the file, and names the missing column'), B('يأخذ العمود الذي اسمه يشبه القديم أكثر', 'It takes the column whose name is most like the old one'), B('يأخذ العمود الخامس، كما كان', 'It takes the fifth column, as before'), B('يكتب صفراً مكان السعر', 'It writes a zero for the price')], B('ربما صار السعر مع الضريبة، ولهذا كتب «جديد». الاسم الجديد سؤال للمورد، ثم سطر في الاتفاق.', 'Perhaps the price is with VAT now, and that is why it says “new”. A new name is a question for the supplier, and then a line in the contract.')),
    Q(B('أضاف المورد عموداً لا تعرفه: `Origin`. ماذا يحدث للملف؟', 'The supplier added a column that you do not know: `Origin`. What happens to the file?'), [B('يُؤخذ، ونلاحظ العمود الجديد', 'It is taken, and the new column is noted'), B('يُرفض حتى نغيّر الاتفاق', 'It is refused until the contract is changed'), B('يُؤخذ، ونضيف العمود إلى جدولنا وحده', 'It is taken, and our table gets the column by itself'), B('يُحذف العمود من ملف المورد', 'The column is deleted in the file of the supplier')], B('ما نحتاج إليه موجود كله، فلا شيء انكسر. لكن سجّله: العمود الجديد قد يسبق تغييراً أكبر.', 'All that we need is there, so nothing broke. But write it down: a new column may come before a larger change.')),
    Q(B('سطر CSV فيه خلايا أكثر من الأعمدة، والسعر فيه `1`. ماذا حدث على الأغلب؟', 'A line of a CSV file has more cells than columns, and its price is `1`. What has probably happened?'), [B('السعر `1,250.00` كُتب بلا علامات اقتباس', 'A price of `1,250.00` was written without quotation marks'), B('المورد خفّض السعر إلى ريال واحد', 'The supplier lowered the price to a single riyal'), B('الملف بترميز غير الذي في الاتفاق', 'The file has another encoding than the one that was agreed on'), B('السطر فيه صنفان، لكل منهما سعر', 'There are two products on the line, each with a price')], B('الفاصلة قسمت الرقم إلى خليتين. ومن يقرأ العمود الخامس وحده يشتري بريال. لذلك يُرفض السطر.', 'The comma cut the number into two cells. Whoever reads only the fifth column buys for one riyal. That is why the line is refused.'), `import csv, io
row = next(csv.reader(io.StringIO("N1,Rice,111,piece,1,250.00")))
print("A price of 1,250.00 was written without quotation marks" if row[4:] == ["1", "250.00"] else "?")`),
    Q(B('`"1.250,50"`، والاتفاق يقول: الفاصلة هي العلامة العشرية. كم السعر؟', 'It says `"1.250,50"`, and the contract says that the comma is the decimal point. What is the price?'), [B('1250.50', '1250.50'), B('1.25', '1.25'), B('1.2505', '1.2505'), B('125050', '125050')], B('النقطة هنا تفصل الآلاف. لا تخمّن من الرقم نفسه: `1.250` قد تكون ألفاً أو واحداً وربعاً. الاتفاق يقرر.', 'The point divides the thousands here. Do not guess from the number: a `1.250` may be a thousand, or one and a quarter. The contract decides.'), 'print(f\'{float("1.250,50".replace(".", "").replace(",", ".")):.2f}\')'),
    Q(B('ما الذي لا يُكتب في رسالة إلى مورد أبداً؟', 'What is never written in a letter to a supplier?'), [B('سعر مورد آخر', 'The price of another supplier'), B('رقم السطر في ملفه', 'The number of the line in its file'), B('الأسعار التي سنستعملها الآن', 'Which prices we use for now'), B('ما الذي اتفقنا عليه', 'What we had agreed on')], B('الباقي يساعده على الإصلاح. أما أسعار غيره فأسرارهم، وخطأ كهذا يفقدك الاثنين.', 'The rest helps with the repair. But the prices of others are their secrets, and a mistake like that costs you both of them.')),
    Q(B('الرسالة تخرج كل أحد، وفيها غالباً: «كل شيء سليم». ما العيب؟', 'The letter goes out each Sunday, and mostly says “all is fine”. What is wrong with that?'), [B('يتوقفون عن فتحها', 'People stop opening it'), B('تكلّف مالاً كثيراً', 'It costs a lot of money'), B('لا شيء، فالأدب مطلوب', 'Nothing, as it is polite'), B('تكشف أسعارنا للموردين', 'It shows our prices to the suppliers')], B('وفي اليوم الذي فيه خطأ تبقى مغلقة. رسالة نادرة تُقرأ.', 'And on the day when there is a mistake in it, it stays closed. A letter that is rare is read.')),
    Q(B('سكر بسعر 57.50، والأسبوع الماضي 5.75. كل القواعد قبلته. أي فحص يكشفه؟', 'Sugar costs 57.50, and it was 5.75 last week. All of the rules accepted it. Which check finds it?'), [B('مقارنته بسعره السابق', 'Comparing it with its own last price'), B('مقارنته بمتوسط كل الأصناف', 'Comparing it with the mean of all products'), B('حد أعلى واحد لكل الأسعار', 'A single upper limit for all prices'), B('التأكد أنه رقم بمنزلتين', 'Making sure that it has two decimals')], B('بين الزعفران والعسل يبدو 57.50 عادياً. وبجانب سعره هو: عشرة أضعاف بالضبط، أي فاصلة في غير مكانها.', 'Between saffron and honey, 57.50 looks normal. Next to its own price it is exactly ten times as much: a point in the wrong place.')),
    Q(B('كرتون فيه 24 قطعة. السعر الجديد للقطعة 24 ضعف القديم. ما السؤال الذي تكتبه للإنسان؟', 'There are 24 pieces in a carton. The new price of a piece is 24 times the old one. Which question do you write for the person?'), [B('قطعة أم كرتون من 24؟', 'A piece, or a carton of 24?'), B('هل توافق على هذا السعر؟', 'Do you agree with this price?'), B('هل المورد غاضب منا؟', 'Is the supplier angry with us?'), B('هل نحذف هذا الصنف؟', 'Shall we delete this product?')], B('شكل الخطأ يدل على سببه. وسؤال فيه السبب يُجاب عنه في عشر ثوان، لا بمكالمة طويلة.', 'The shape of a mistake points at its cause. A question that names the cause is answered in ten seconds, and not with a long call.')),
    Q(B('سعر غريب ينتظر قراراً. ماذا يستعمل التقرير اليوم؟', 'A strange price is waiting for a decision. What does the report use today?'), [B('السعر السابق، ما دام صالحاً', 'The price before it, while that is valid'), B('السعر الجديد، مع علامة استفهام', 'The new price, with a question mark'), B('متوسط السعرين القديم والجديد', 'The mean of the old price and the new'), B('لا سعر، حتى يأتي القرار', 'No price, until the decision comes')], B('والمتجر يبيع كالمعتاد. فإن مرّت ثلاثة أسابيع بلا قرار خرج السعر القديم أيضاً، لأننا لا نعد به بعدها.', 'And the shop goes on selling. If three weeks go by without a decision, the old price is gone, too, as we promise it no longer than that.')),
    Q(B('قالت هدى اليوم إن سعراً انتظر أسبوعين «صحيح». ماذا يفعل البرنامج؟', 'Today Huda said “right” about a price that has waited for two weeks. What does the program do?'), [B('يأخذ قائمته وما بعدها من جديد', 'It takes that list and the later ones again'), B('يضع السعر بتاريخ اليوم', 'It puts the price in, with the date of today'), B('يحفظ الجواب وينتظر القائمة القادمة', 'It saves the answer, and waits for the next list'), B('يحذف السعر السابق من التاريخ', 'It deletes the price before it from the history')], B('القوائم التالية قورنت بسعر قديم. ولأن أخذ الملف مرتين مثل مرة، فالإعادة بالترتيب آمنة.', 'The later lists were compared with a price that was too old. As taking a file twice is the same as once, doing it again in order is safe.')),
    Q(B('برنامجك يسأل 60 سؤالاً كل أسبوع، و55 منها بلا داع. ما الخطر الأكبر؟', 'Your program asks 60 questions each week, 55 of them for nothing. What is the greatest danger?'), [B('أن يجيب الإنسان «صحيح» بلا قراءة', 'The person answers “right” without reading'), B('أن يمتلئ جدول الأسئلة', 'The table of the questions gets full'), B('أن يبطؤ البرنامج يوم الأحد', 'The program gets slow on a Sunday'), B('أن يعرف الموردون بالأسئلة', 'The suppliers learn about the questions')], B('وحينها يمر الخطأ ومعه توقيع. وسّع الحد قليلاً، واحسب ما يكلّفه الخطأ وما يكلّفه السؤال.', 'And then the mistake gets through with a signature on it. Make the limit a little wider, and count what a mistake costs, and what a question does.')),
    Q(B('الرقم `G110` عند المورد كان أرزاً، وهذا الأسبوع اسمه عسل. ماذا تفعل؟', 'At the supplier the number `G110` was rice, and this week its name is honey. What do you do?'), [B('أعامله كصنف لم أره', 'Treat it as a product that I have never seen'), B('أبقيه أرزاً، فالرقم هو المفتاح', 'Keep it as rice, as the number is the key'), B('أغيّر اسم الأرز في قائمتي', 'Change the name of the rice in my catalogue'), B('أرفض ملف المورد كله', 'Refuse the whole file of the supplier')], B('الموردون يعيدون استعمال الأرقام. المفتاح هو الرقم مع الاسم، وتغيّر أحدهما سؤال جديد.', 'Suppliers use their numbers again. The key is the number together with the name, and when one of them changes, it is a new question.')),
    Q(B('`Basmati rice 5 kg` و`Basmati rice 10 kg` متشابهان بدرجة عالية جداً. كيف لا تخلط بينهما؟', '`Basmati rice 5 kg` and `Basmati rice 10 kg` have a very high score. How do you keep them apart?'), [B('أقارن الأرقام أولاً، وحدها', 'Compare the numbers first, by themselves'), B('أرفع حد التشابه إلى 0.99', 'Raise the limit of the score to 0.99'), B('أحذف الأرقام قبل المقارنة', 'Delete the numbers before comparing'), B('أقارن أول كلمة من الاسم فقط', 'Compare only the first word of the name')], B('حرف واحد فرّق بينهما، وهو أهم حرف. الأرقام تتساوى أو لا، ثم تُعطى الدرجة لبقية الكلمات.', 'They differ in very few letters, and those matter most. The numbers are equal or they are not, and then the score is for the other words.')),
    Q(B('زوج درجته 0.75: لا هو مؤكد ولا هو بعيد. من يقرر؟', 'A pair has a score of 0.75: it is not sure, and not far off either. Who decides?'), [B('إنسان، مرة واحدة، ويُحفظ جوابه', 'A person, once, and the answer is kept'), B('البرنامج، فالدرجة فوق النصف', 'The program, as the score is above a half'), B('لا أحد، ويُترك السطر', 'Nobody, and the line is left out'), B('نموذج لغوي، ولا يراجعه أحد بعده', 'A language model, and nobody looks at it after that')], B('فوق 0.95 يقرر البرنامج، وتحت 0.60 لا يقترح شيئاً. وما بينهما عمل دقيقة، ثم لا يُسأل عنه ثانية.', 'Above 0.95 the program decides, and below 0.60 it has nothing to suggest. What lies between is the work of a minute, and is never asked again.')),
    Q(B('سطر لا يشبه أي صنف عندك. ما أسوأ ما تفعله به؟', 'A line is like none of your products. What is the worst that you can do with it?'), [B('أتركه بصمت', 'Leave it out quietly'), B('أسأل عنه إنساناً', 'Ask a person about it'), B('أكتبه في قائمة المنتظر', 'Write it into the list of what waits'), B('أحفظ أننا لا نبيعه', 'Save that we do not sell it')], B('قد يكون عرضاً جديداً أرخص، ولن يعرف أحد. كل سطر له مصير مكتوب: مأخوذ أو مرفوض أو ينتظر.', 'It may be a new and cheaper offer, and nobody would know. Each line has a fate that is written down: taken, refused, or waiting.')),
    Q(B('مدينة عميل مكتوبة خطأ عند المصدر. أين يعيش التصحيح ليبقى؟', 'The city of a customer is wrong at the source. Where does the correction live, so that it stays?'), [B('في جدول تصحيحات، بسببه وصاحبه', 'In a table of corrections, with its reason and its author'), B('في الجدول النظيف، بأمر `update` واحد', 'In the clean table, with a single `update` command'), B('في الملف الخام، بعد نسخه', 'In the raw file, after making a copy of it'), B('في الكود، بشرط على رقم العميل', 'In the code, with an `if` for that customer')], B('الجدول النظيف يُبنى من جديد، والخام لا يُمس. والتصحيح يعمل في كل مرة، ويتوقف إن صحح المصدر نفسه.', 'The clean table is built again, and the raw data is never touched. A correction is used each time, and stops when the source puts it right.')),
    Q(B('248 سطراً مرفوضاً هذا الشهر. من أين تبدأ؟', 'There are 248 refused lines this month. Where do you begin?'), [B('أعدّها حسب المصدر والقاعدة', 'Count them by source and by rule'), B('أصلحها من الأول إلى الأخير', 'Repair them from the first to the last'), B('أصلح أكبر مبلغ فيها', 'Repair the largest amount among them'), B('أخفف القاعدة التي رفضت أكثر', 'Relax the rule that refused the most')], B('غالباً سببان يصنعان معظمها. أصلحهما عند المصدر، فلا تعود الشهر القادم.', 'Mostly, two causes make nearly all of them. Repair those at the source, and they are not back next month.')),
    Q(B('شغّلت `sunday.py` مرتين لأنك لم تكن متأكداً. ما الذي يجعل هذا بلا ضرر؟', 'You ran `sunday.py` twice, as you were not sure. What makes that harmless?'), [B('بصمة محتوى الملف محفوظة', 'A fingerprint of the file’s content is saved'), B('الملف يُحذف بعد أول مرة', 'The file is deleted after the first time'), B('البرنامج يسأل قبل أن يبدأ', 'The program asks before it begins'), B('القاعدة تقبل السطر مرتين', 'The database accepts a line twice')], B('المحتوى نفسه لليوم نفسه أُخذ من قبل، فلا شيء يحدث. وملف مصحَّح له بصمة أخرى، فيحل محل الأول.', 'The same content for the same day has been taken, so nothing happens. A corrected file has another fingerprint, and takes the place of the first.')),
    Q(B('أسعار نصف القائمة ارتفعت 15% بالضبط في أسبوع واحد. ماذا تفعل؟', 'Half of the prices on a list went up by exactly 15% in a week. What do you do?'), [B('أوقف الملف وأسأل عن الضريبة', 'Stop the file, and ask about VAT'), B('أسأل عن كل صنف وحده', 'Ask about each product by itself'), B('آخذها، فالسوق يرتفع', 'Take them, as the market goes up'), B('أقسمها على 1.15 وأكمل', 'Divide them by 1.15, and go on')], B('حين يتحرك الكثير معاً فالسبب في الملف. سؤال واحد للمورد أفضل من عشرين لهدى، والتخمين أسوأ منهما.', 'When many move together, the cause is in the file. One question for the supplier is better than twenty for Huda, and guessing is worse than both.')),
    Q(B('خطأ من هذه لا يكشفه أي فحص في مشروع هذا الأسبوع. أيها؟', 'One of these mistakes is found by no check in the project of this week. Which one?'), [B('سعر 21.90 كُتب 20.90', 'A price of 21.90 that was written as 20.90'), B('الصنف نفسه في سطرين بسعرين', 'The same product on two lines with two prices'), B('سعر بالهللات في عمود الريال', 'A price in halalas in a column of riyals'), B('وحدة لم نتفق عليها', 'A unit that we did not agree on')], B('خطوة صغيرة ومعقولة تماماً. لا يكشفها إلا الواقع: عيّنة بالصدفة، ومكالمة، ومقارنة بالفاتورة.', 'It is a small step, and quite believable. Only reality finds it: a sample by chance, a call, and a look at the invoice.')),
    Q(B('خمسة ملايين صف في ملف Parquet، والسؤال تجميع واحد، وفريقك يعرف SQL. بأي أداة تبدأ؟', 'There are five million rows in a Parquet file, the question is a single group, and your team knows SQL. Which tool do you begin with?'), [B('DuckDB على الملف مباشرة', 'DuckDB, straight on the file'), B('حلقة Python سطراً سطراً', 'A loop in Python, line by line'), B('PostgreSQL، بعد تحميل الملف كله', 'PostgreSQL, after loading all of the file'), B('جدول Excel محوري', 'A pivot table in Excel')], B('تقرأ الأعمدة المطلوبة وحدها، ولا خادم ولا تحميل. وPostgreSQL لبيانات يكتب فيها كثيرون معاً.', 'It reads only the columns that you need, with no server and no loading. PostgreSQL is for data that many people write to at once.')),
    Q(B('أي قاعدة من هذه مكانها جدول PostgreSQL نفسه، لا البرنامج؟', 'Which of these rules belongs in the PostgreSQL table itself, and not in the program?'), [B('سعر واحد للمورد والصنف واليوم', 'One price for each supplier, product and day'), B('السعر لا يبعد عن سابقه 14%', 'A price is within 14% of the one before it'), B('الاسم يشبه صنفاً بدرجة 0.95', 'A name is like a product with a score of 0.95'), B('الرسالة لا تخرج إلا لسبب', 'A letter goes out only for a reason')], B('مفتاح أساسي من ثلاثة أعمدة، فلا يستطيع أي برنامج أن يخالفه. والباقي أحكام تتغير، ومكانها الكود واختباراته.', 'It is a primary key of three columns, so no program can break it. The others are judgements that change, and they belong in code with tests.')),
    T(B('كرتون من 24 قطعة سعره 276 ريالاً **مع** الضريبة. كم سعر القطعة بلا ضريبة؟', 'A carton of 24 pieces costs 276 riyals **with** VAT. What does a piece cost without VAT?'), ['10', '10.00', '10.0'], B('276 على 1.15 يساوي 240، وعلى 24 يساوي 10. وقرّب مرة واحدة، في الآخر.', '276 divided by 1.15 is 240, and divided by 24 it is 10. Round only once, at the end.'), null, 'print(round(276 / 1.15 / 24))'),
    T(B('السعر السابق 20، والجديد 75. فتّش عن العملة: ما الرقم الذي ضُرب فيه السعر؟', 'The last price was 20, and the new one is 75. Think of the currency: by which number was the price multiplied?'), ['3.75'], B('هو سعر الدولار بالريال. ربما كُتب الريال كأنه دولار، فضربناه نحن مرة لا داعي لها.', 'It is the price of a dollar in riyals. Perhaps they wrote riyals where we expect dollars, and we multiplied once too often.'), null, 'print(75 / 20)'),
    T(B('ماذا يطبع هذا؟\n\n```\nprint(" ".join(sorted("RICE Basmati 5 kg".casefold().split())))\n```', 'What does this print?\n\n```\nprint(" ".join(sorted("RICE Basmati 5 kg".casefold().split())))\n```'), ['5 basmati kg rice'], B('الأرقام قبل الحروف، ثم الترتيب الأبجدي. فمهما كان ترتيب الكلمات في الأصل، المفتاح واحد.', 'Digits come before letters, and then it is the alphabet. Whatever the order of the words was, the key is the same.'), null, 'print(" ".join(sorted("RICE Basmati 5 kg".casefold().split())))'),
    T(B('ماذا يطبع هذا؟\n\n```\nimport pandas as pd\nt = pd.DataFrame({"sku": ["a", "b", "a"], "price": [10, 50, 12]})\nbefore = t.groupby("sku")["price"].shift()\nprint((t["price"] / before).max())\n```', 'What does this print?\n\n```\nimport pandas as pd\nt = pd.DataFrame({"sku": ["a", "b", "a"], "price": [10, 50, 12]})\nbefore = t.groupby("sku")["price"].shift()\nprint((t["price"] / before).max())\n```'), ['1.2'], B('لكل صنف سابقه هو. الصنف a صعد من 10 إلى 12، والصنف b ليس له سابق، فلا يُحسب.', 'Each product has a price before it of its own. The a went from 10 to 12, and the b has none before it, so it does not count.'), null, 'import pandas as pd\nt = pd.DataFrame({"sku": ["a", "b", "a"], "price": [10, 50, 12]})\nbefore = t.groupby("sku")["price"].shift()\nprint((t["price"] / before).max())'),
    T(B('أكمل، لتأخذ آخر سعر لكل صنف في PostgreSQL: ‏`select distinct ____ (sku) sku, price from prices order by sku, day desc`', 'Complete it, to get the last price of each product in PostgreSQL: `select distinct ____ (sku) sku, price from prices order by sku, day desc`'), ['on'], B('يبقي أول صف لكل صنف حسب الترتيب، والترتيب يبدأ بالأحدث. بلا `day desc` تأخذ أي يوم.', 'It keeps the first row of each product in that order, and the order begins with the newest. Without the `day desc` it is any day.')),
    T(B('أكمل، ليعطي pandera كل الأخطاء مرة واحدة لا أولها فقط: ‏`schema.validate(table, ____=True)`', 'Complete it, so that pandera gives all of the mistakes at once, and not only the first: `schema.validate(table, ____=True)`'), ['lazy'], B('فتذهب إلى المورد رسالة واحدة فيها كل شيء، لا رسالة لكل خطأ.', 'So the supplier gets a single letter with everything in it, and not one for each mistake.')),
    T(B('ماذا يطبع هذا؟\n\n```\nfrom statistics import median\nfactors = [1.02, 0.99, 1.01, 10.0, 1.03]\nprint(median(factors))\n```', 'What does this print?\n\n```\nfrom statistics import median\nfactors = [1.02, 0.99, 1.01, 10.0, 1.03]\nprint(median(factors))\n```'), ['1.02'], B('المتوسط 2.81، أي ارتفاع 181%، بسبب صنف واحد. والأوسط يقول الحقيقة: نحو 2%.', 'The mean is 2.81, a rise of 181%, because of a single product. The median tells the truth: about 2%.'), null, 'from statistics import median\nprint(median([1.02, 0.99, 1.01, 10.0, 1.03]))'),
    O(B('رتّب رحلة قائمة أسعار، من وصولها حتى الورقة.', 'Put the way of a price list in order, from its arrival to the sheet.'), [B('أحفظ نسخة لا يلمسها أحد', 'Keep a copy that nobody touches'), B('أقرؤها كما يقول الاتفاق', 'Read it as the contract says'), B('أجد صنفنا لكل سطر', 'Find our product for each line'), B('أقارن السعر بسابقه', 'Compare the price with the one before'), B('أختار الأرخص بين الصالح', 'Choose the cheapest of the valid ones')], B('كل خطوة تفترض أن التي قبلها تمت. لا تستطيع أن تقارن سعراً قبل أن تعرف لأي صنف هو.', 'Each step takes it for granted that the one before is done. You cannot compare a price before you know which product it is for.')),
    O(B('رتّب إضافة مورد خامس.', 'Put in order how to add a fifth supplier.'), [B('أفتح قائمة منه وأنظر إليها', 'Open one of its lists, and look at it'), B('أسأله عن العملة والضريبة والوحدة', 'Ask it about currency, VAT and unit'), B('أكتب ملف الاتفاق', 'Write the contract'), B('أجرّب القائمة على قاعدة تجربة', 'Try the list on a practice database'), B('أستقبل قوائمه كل أحد', 'Take its lists each Sunday')], B('لا سطر Python في الطريق كله. وإن احتجت إليه فشيء من الاتفاق ما زال في الكود.', 'There is not a line of Python on the way. If you need one, a part of the agreement is still in the code.')),
    O(B('رتّب من الأغلى إلى الأرخص: أين يُكتشف سعر خطأ؟', 'Where is a wrong price found? Put these in order, from the most expensive to the cheapest.'), [B('عند العميل، بعد البيع', 'By the customer, after the sale'), B('في تقرير آخر الشهر', 'In the report at the end of the month'), B('حين يصل الملف', 'When the file arrives'), B('حين يكتبه المورد', 'When the supplier writes it')], B('كل خطوة إلى الوراء توفّر مالاً. لذلك تستحق الرسالة إلى المورد وقتك أكثر من أي إصلاح.', 'Each step back saves money. That is why the letter to the supplier is worth your time more than any repair.'))
  ]
};
