// Python week 19, day 6 — review, a project (a year of sales in twelve dirty files: loading, cleaning with a log, questions, an Excel report, the data for the board of week 15), test bank.
// Checked 2026-12-30 on Python 3.14 with pandas 3.0.6: the tests, the year against the known truth, report.xlsx read back, and orders.csv opened by the board of week 15 with the same total.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار', 'Review, project and test'),
  goal: B('تأخذ سنة من المبيعات في اثني عشر ملفاً وسخاً وتخرج منها تقريراً يطابق الحقيقة، ثم تختبر نفسك في الأسبوع كله.', 'Take a year of sales in twelve dirty files, and make a report out of it that agrees with the truth. Then test yourself on the whole week.'),
  review: [
    B('انظر قبل أن تحسب: `info()` و`describe()` و`value_counts()` و`isna().sum()`.', 'Look before you count: `info()`, `describe()`, `value_counts()` and `isna().sum()`.'),
    B('للتعديل `df.loc[صفوف, عمود] = ...` في قوس واحد، والشروط بـ `&` و`|` و`~` وكل شرط في قوسين.', 'You change with `df.loc[rows, column] = ...` in one pair of brackets, and conditions use `&`, `|` and `~`, each in brackets.'),
    B('`errors="coerce"` يتبعها دائماً سطر يطبع ما لم يُفهم.', 'After `errors="coerce"` there is always a line that prints what was not understood.'),
    B('`aggfunc="sum"` و`how="left"` و`validate="many_to_one"` تُكتب كل مرة، ولا تُترك للافتراضي.', '`aggfunc="sum"`, `how="left"` and `validate="many_to_one"` are written each time, and not left to the default.'),
    B('مجموع المجموعات يساوي مجموع الجدول، وسجل التنظيف يجمع.', 'The sum of the groups is the sum of the table, and the cleaning log adds up.'),
    B('كل رقم معه: من كم؟ ومقارنة بماذا؟', 'Each number comes with: out of how many, and compared with what?')
  ],
  project: B('**المشروع: سنة من المبيعات** (`year/`). اثنا عشر ملفاً من أربعة فروع، كتبها أناس مختلفون. المطلوب تقرير السنة، وكل رقم فيه تستطيع أن تدافع عنه.\n\nالملف `make_sales.py` في البيانات أدناه **يصنع الملفات الوسخة**، ومعها `truth.json`: المجاميع الصحيحة. كل ما فيها مخترع. وفي الحياة لا يأتيك أحد بالحقيقة، فاستفد منها هنا: إن اختلف رقمك فالخطأ في تنظيفك.\n\nشغّله وافتح ثلاثة ملفات بعينك قبل أن تكتب شيئاً. ثم اكتب:\n\n1. **`clean.py`**: `load(folder)` تجمع الملفات نصوصاً، وترفض ملفاً بأعمدة أخرى. و`clean(raw, products)` تعيد ثلاثة: الجدول النظيف، والصفوف التي يراجعها إنسان، والسجل.\n2. **`analyze.py`**: دوال صغيرة، كل منها سؤال: `monthly` و`by` و`customers` و`quiet` (عملاء جيدون توقفوا) و`facts` (ست جمل للصفحة الأولى).\n3. **`year.py`**: الأمر الواحد. يكتب `report.xlsx` بسبع أوراق، و`check.csv`، و`orders.csv` بأعمدة لوحة الأسبوع الخامس عشر، و`data.json`.\n4. **`test_year.py`**: السنة كلها أمام الحقيقة، وكل قاعدة وحدها بصفوف قليلة.\n\n**ما ستجده في الملفات:**\n\n- تاريخان: أشهر بشكل `04/01/2026` وأشهر بشكل `2026-02-04`.\n- مدن بكتابات كثيرة: `RUH` و`Riyad` و`Khobar`.\n- مبالغ فيها `SAR` وفواصل، ومبالغ ناقصة، ومبالغ نُسيت فيها النقطة: `13000` بدل `130.00`.\n- سطر مجموع في آخر كل ملف، وطلبات تجربة، وملف عناوينه مختلفة.\n- وآخر يوم في كل شهر مكرر في ملف الشهر التالي.\n- وكمية سالبة: قطعة رجعت. **هذه صحيحة، فلا تحذفها.**\n\n**القرارات** (اكتبها قبل الكود، فهي التي يسألك عنها المدير):\n\n- المبلغ الصحيح هو الكمية في سعر القائمة. والناقص يُملأ منها، والمختلف يُملأ منها **ويُكتب في** `check.csv`.\n- مدينة لا تعرفها، أو تاريخ لا يُقرأ، أو صنف بلا سعر: **يقف البرنامج** ويذكر أرقام الطلبات. لا تخمن.',
    '**The project: a year of sales** (`year/`). Twelve files from four branches, typed by different people. You want the report of the year, and to be able to defend each number in it.\n\nThe file `make_sales.py` in the data below **makes the dirty files**, and with them `truth.json`: the right totals. All of it is made up. In real life nobody brings you the truth, so make use of it here: if your number differs, the mistake is in your cleaning.\n\nRun it, and open three of the files with your own eyes before you write anything. Then write:\n\n1. **`clean.py`**: `load(folder)` puts the files together as texts, and refuses a file with other columns. `clean(raw, products)` returns three things: the clean table, the rows for a person to look at, and the log.\n2. **`analyze.py`**: small functions that are each one question: `monthly`, `by`, `customers`, `quiet` (good customers who stopped) and `facts` (six sentences for the first page).\n3. **`year.py`**: the one command. It writes `report.xlsx` with seven sheets, `check.csv`, `orders.csv` with the columns of the board of week 15, and `data.json`.\n4. **`test_year.py`**: the whole year against the truth, and each rule alone with a few rows.\n\n**What you will find in the files:**\n\n- Two kinds of dates: months shaped `04/01/2026`, and months shaped `2026-02-04`.\n- Cities in many spellings: `RUH`, `Riyad` and `Khobar`.\n- Amounts with `SAR` and commas, missing amounts, and amounts where the point was forgotten: `13000` in place of `130.00`.\n- A total line at the end of each file, test orders, and a file with other headings.\n- The last day of each month is in the file of the next month too.\n- A negative quantity: a piece that came back. **It is right, so do not drop it.**\n\n**The decisions** (write them before the code, as your manager will ask about them):\n\n- The right amount is the quantity times the list price. A missing one is filled from it, and a different one is filled from it **and written to** `check.csv`.\n- A city that you do not know, a date that cannot be read, or an item with no price: **the program stops** and names the order numbers. Do not guess.'),
  data: `# ----- make_sales.py -----
"""Makes a year of sales as shops really send it: twelve files, with mistakes in them. All of it is made up.

python make_sales.py      writes raw/ (12 months + products.csv) and truth.json, the right answer
"""
import csv
import json
import random
from datetime import date, timedelta
from pathlib import Path

PRODUCTS = [("PEN", "Pen", "Paper", 5.5), ("PAD", "Notebook", "Paper", 12), ("A4", "Paper A4", "Paper", 18.5), ("BAG", "Backpack", "Bags", 130),
            ("LAMP", "Desk lamp", "Furniture", 89), ("CHAIR", "Chair", "Furniture", 420), ("DESK", "Desk", "Furniture", 1249.99)]
CITIES = {"Riyadh": ["Riyadh", " riyadh", "RUH", "Riyad"], "Jeddah": ["Jeddah", "jeddah ", "Jedda"],
          "Al Khobar": ["Al Khobar", "Khobar", "al  khobar"], "Abha": ["Abha", "ABHA"]}
BUSY = [0.8, 0.8, 1.0, 0.9, 1.0, 0.8, 0.7, 1.5, 1.6, 1.0, 1.1, 1.2]          # August and September: back to school


def pick(rng, items, weights):
    return rng.choices(items, weights)[0]


def orders(rng):
    number, day = 1000, date(2026, 1, 1)
    while day.year == 2026:
        for _ in range(int(rng.random() * 7 * BUSY[day.month - 1])):
            number += 1
            sku, _, _, price = pick(rng, PRODUCTS, [30, 22, 18, 14, 9, 5, 2])
            quantity = 1 + int(rng.random() * (12 if price < 20 else 2))
            if rng.random() < 0.02:
                quantity = -1                                              # one piece came back
            customer = f"C{1 + int(rng.random() ** 2 * 180):03}"           # a few customers buy a lot
            yield {"order": number, "day": day, "city": pick(rng, list(CITIES), [45, 30, 15, 10]), "customer": customer,
                   "sku": sku, "quantity": quantity, "total": round(price * quantity, 2)}
        day += timedelta(days=1)


def dirty(rng, row):
    """The same order as someone typed it."""
    total = f"{row['total']:,.2f}" + (" SAR" if rng.random() < 0.3 else "")
    chance = rng.random()
    if chance < 0.03:
        total = pick(rng, ["", "-", "n/a"], [1, 1, 1])
    elif chance < 0.04:
        total = f"{row['total'] * 100:.0f}"                                # the point was forgotten
    day = row["day"].strftime("%d/%m/%Y" if row["day"].month % 2 else "%Y-%m-%d")
    return [row["order"], day, pick(rng, CITIES[row["city"]], [80, 8, 8, 4][:len(CITIES[row["city"]])]), row["customer"], row["sku"], row["quantity"], total]


def main(folder=Path(".")):
    rng = random.Random(2026)
    raw = folder / "raw"
    raw.mkdir(parents=True, exist_ok=True)
    rows = list(orders(rng))
    for month in range(1, 13):
        mine = [row for row in rows if row["day"].month == month]
        lines = [dirty(rng, row) for row in mine]
        if month > 1:                                                      # the last day of the month before is in this file too
            last = date(2026, month, 1) - timedelta(days=1)
            lines = [dirty(rng, row) for row in rows if row["day"] == last] + lines
        if month in (3, 7):
            lines.insert(5, [f"T{month}", lines[0][1], "Riyadh", "C001", "TEST", 1, "1.00"])
        head = ["order", "day", "city", "customer", "sku", "quantity", "total"]
        if month == 10:
            head = ["Order", " Day", "City", "Customer", "SKU", "Quantity", "Total (SAR)"]
        lines.append(["Total", "", "", "", "", "", f"{sum(row['total'] for row in mine):,.2f}"])
        with open(raw / f"2026-{month:02}.csv", "w", encoding="utf-8", newline="") as file:
            csv.writer(file).writerows([head, *lines])
    with open(raw / "products.csv", "w", encoding="utf-8", newline="") as file:
        csv.writer(file).writerows([["sku", "product", "family", "price"], *PRODUCTS])
    months = {f"2026-{m:02}": round(sum(r["total"] for r in rows if r["day"].month == m), 2) for m in range(1, 13)}
    cities = {city: round(sum(r["total"] for r in rows if r["city"] == city), 2) for city in CITIES}
    (folder / "truth.json").write_text(json.dumps({"orders": len(rows), "months": months, "cities": cities}, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
    print("raw/ is ready: 12 files and products.csv")

# commands
python make_sales.py
python test_year.py
python year.py raw

# expected answers
raw/ is ready: 12 files and products.csv
ok test_the_whole_year_agrees_with_the_truth
ok test_two_shapes_of_dates_and_five_spellings
ok test_amounts
ok test_what_is_dropped
ok test_it_stops_and_does_not_guess
ok test_the_questions
all tests passed
rows in the files                               1193
total lines at the end of a file                 -12
test orders                                       -2
orders that are in two files                     -28
orders left                                     1151
  with no amount, filled from the price list      36
  with another amount, see check.csv              16

Sales of 168,968.16 SAR in 1151 orders from 177 customers.
The middle order is 74.00 SAR and the mean is 146.80: a few large orders pull it up.
The best month is 2026-08: 21,442.99 SAR, 1.5 times an ordinary month.
Desk makes 25.2% of the sales with 2% of the orders.
24 customers of 177 bring half of the money. 12 good ones have not bought for 90 days.
25 pieces came back, for 1,867.49 SAR.

  month  orders    sales  change
2026-01      58  7,749.5       -
2026-02      66  8,042.5     3.8
2026-03      94 16,644.0   107.0
2026-04      76 20,243.4    21.6
2026-05      88  9,981.0   -50.7
2026-06      66  9,352.5    -6.3
2026-07      76  9,383.5     0.3
2026-08     166 21,443.0   128.5
2026-09     146 19,825.0    -7.5
2026-10      80  9,326.0   -53.0
2026-11      94 19,504.9   109.1
2026-12     141 17,473.0   -10.4`,
  doneIf: [
    B('الناتج يطابق المتوقع، ومجاميع الأشهر والمدن هي التي في `truth.json`.', 'The output matches the expected one, and the totals of the months and cities are those of `truth.json`.'),
    B('شرحت لغيرك كل سطر في السجل: لماذا صارت 1193 صفاً 1151 طلباً.', 'You explained each line of the log to someone: why 1193 rows became 1151 orders.'),
    B('أضفت بيدك مدينة خاطئة في أحد الملفات، فوقف البرنامج وذكر رقم الطلب.', 'You put a wrong city into one of the files by hand, and the program stopped and named the order.'),
    B('فتحت `report.xlsx` ورأيت الأوراق السبع بأرقام منسقة وعناوين ثابتة.', 'You opened `report.xlsx`, and saw the seven sheets with tidy numbers and headings that stay in place.'),
    B('وضعت `orders.csv` في لوحة الأسبوع الخامس عشر، فأظهرت المجموع نفسه.', 'You put `orders.csv` into the board of week 15, and it showed the same total.'),
    B('أجبت من البيانات: لماذا مبيعات أبريل ضعف مايو وطلباته أقل؟', 'You answered from the data: why are the sales of April twice those of May, with fewer orders?')
  ],
  solution: B('**كل شيء نص أولاً.** `load` تقرأ بـ `dtype="str"`، فلا تخمن pandas شيئاً، ولا يضيع ما كتبه الناس. والتحويل يحدث في مكان واحد وبعد أن حُذفت أسطر المجموع.\n\n**الترتيب ليس صدفة.** أسطر المجموع أولاً، لأن رقمها `Total` يتكرر في كل ملف. ثم التجارب، ثم المكرر. والمكرر يُكشف برقم الطلب وحده: النسختان كتبهما شخصان، فالمدينة مرة `RUH` ومرة `Riyadh`، ولا تتطابق الصفوف كلها.\n\n**الأخطاء نوعان.** ما له قاعدة تصلحه نصلحه ونكتبه في السجل. وما ليس له قاعدة يوقف البرنامج. الأسوأ من الوقوف تقرير صحيح الشكل ناقص مدينة.\n\n**`check.csv` للإنسان.** ستة عشر مبلغاً يخالف القائمة، وكلها أكبر بمئة مرة. من يعرف الفرع يؤكد في دقيقة. ولو جمعتها كما هي لزادت المبيعات أكثر من مئة ألف.\n\n**أبريل ومايو.** اقسم على المنتج: عشرة مكاتب بيعت في أبريل، ومكتب واحد في مايو. قليل من الطلبات الكبيرة يحرك الشهر، فلا تبنِ على «نمو أبريل» خطة. ولهذا في الصفحة الأولى الوسيط بجانب المتوسط.\n\n**والفحص الأول** يقارن بالحقيقة كلها. وبقية الفحوص صغيرة: إن انكسر شيء قالت لك أي قاعدة.\n\nوللمزيد: قارن مبيعات كل مدينة في نصفي السنة، أو أضف عمود الربح إن كان عندك سعر الشراء.',
    '**Everything is a text at first.** `load` reads with `dtype="str"`, so pandas guesses nothing, and what people typed is not lost. The turning into types happens in one place, after the total lines are gone.\n\n**The order is no accident.** First the total lines, as their number `Total` repeats in each file. Then the tests, and then the repeats. A repeat is found by the order number alone: two people typed the two copies, so the city is `RUH` in one and `Riyadh` in the other, and the whole rows do not match.\n\n**There are two kinds of mistakes.** What a rule can repair we repair, and write in the log. What has no rule stops the program. Worse than stopping is a report that looks right and lacks a city.\n\n**`check.csv` is for a person.** Sixteen amounts differ from the list, and each is a hundred times too large. Someone who knows the branch confirms it in a minute. If you had added them up as they are, the sales would have grown by more than a hundred thousand.\n\n**April and May.** Split by product: ten desks were sold in April, and one in May. A few large orders move the month, so do not build a plan on “the growth of April”. This is why the first page has the median next to the mean.\n\n**The first test** compares with the whole truth. The other tests are small: if something breaks, they tell you which rule.\n\nFor more: compare the sales of each city in the two halves of the year, or add a profit column if you have the buying price.'),
  solutionCode: `# ----- clean.py -----
"""From twelve dirty files to one table that you can trust, with a log of all that was changed."""
from pathlib import Path

import pandas as pd

COLUMNS = ["order", "day", "city", "customer", "sku", "quantity", "total"]
CITIES = {"Ruh": "Riyadh", "Riyad": "Riyadh", "Jedda": "Jeddah", "Khobar": "Al Khobar"}
KNOWN = ["Riyadh", "Jeddah", "Al Khobar", "Abha"]


def load(folder):
    """All months in one table. Everything stays a text here; a file with other columns stops the program."""
    parts = []
    for path in sorted(Path(folder).glob("20??-??.csv")):
        part = pd.read_csv(path, dtype="str", keep_default_na=False)
        part.columns = part.columns.str.strip().str.lower().str.replace(r"\\s*\\(.*\\)$", "", regex=True)
        if list(part.columns) != COLUMNS:
            raise ValueError(f"{path.name}: the columns are {list(part.columns)}")
        parts.append(part.assign(source=path.stem))
    if not parts:
        raise ValueError(f"no month files in {folder}")
    return pd.concat(parts, ignore_index=True)


def to_day(text):
    day = pd.to_datetime(text, format="%d/%m/%Y", errors="coerce")
    return day.fillna(pd.to_datetime(text, format="%Y-%m-%d", errors="coerce"))


def clean(raw, products):
    """Returns the good orders, the rows for a person to look at, and the log."""
    log = [("rows in the files", len(raw))]

    def drop(df, bad, why):
        log.append((why, -int(bad.sum())))
        return df[~bad]

    df = drop(raw, raw["order"] == "Total", "total lines at the end of a file")
    df = drop(df, df["sku"] == "TEST", "test orders")
    df = drop(df, df.duplicated("order"), "orders that are in two files")
    log.append(("orders left", len(df)))

    df = df.assign(
        order=pd.to_numeric(df["order"]),
        day=to_day(df["day"]),
        city=df["city"].str.strip().str.replace(r"\\s+", " ", regex=True).str.title().replace(CITIES),
        quantity=pd.to_numeric(df["quantity"]),
        written=pd.to_numeric(df["total"].str.replace(r"[,\\sA-Z]", "", regex=True), errors="coerce"),
    )
    df = df.merge(products, on="sku", how="left", validate="many_to_one")
    df["total"] = (df["quantity"] * df["price"]).round(2)            # the price list decides

    problems = {
        "a day that nobody can read": df["day"].isna(),
        "a city that is not in the list": ~df["city"].isin(KNOWN),
        "an item with no price": df["price"].isna(),
    }
    for why, bad in problems.items():
        if bad.any():
            raise ValueError(f"{why}: orders {df.loc[bad, 'order'].head(5).tolist()}")

    empty = df["written"].isna()
    other = ~empty & ((df["written"] - df["total"]).abs() > 0.01)
    log += [("  with no amount, filled from the price list", int(empty.sum())), ("  with another amount, see check.csv", int(other.sum()))]
    check = df.loc[other, ["order", "source", "sku", "quantity", "written", "total"]]
    return df.drop(columns=["written"]).reset_index(drop=True), check, log

# ----- analyze.py -----
"""The questions about the year. Each function takes the clean table and returns a small one."""
import pandas as pd


def monthly(df):
    out = df.set_index("day").resample("ME").agg(orders=("total", "size"), sales=("total", "sum"))
    out["change"] = (out["sales"].pct_change() * 100).round(1)
    out["average_3"] = out["sales"].rolling(3).mean().round(2)
    return out.rename_axis("month").reset_index().assign(month=lambda table: table["month"].dt.strftime("%Y-%m"))


def by(df, column):
    """Sales, the number of orders and the share of the whole for each value of a column."""
    out = df.groupby(column, as_index=False).agg(orders=("total", "size"), sales=("total", "sum"))
    out["share"] = (out["sales"] / out["sales"].sum() * 100).round(1)
    return out.sort_values("sales", ascending=False).reset_index(drop=True)


def customers(df):
    out = df.groupby("customer", as_index=False).agg(orders=("order", "size"), sales=("total", "sum"), first=("day", "min"), last=("day", "max"))
    out = out.sort_values("sales", ascending=False).reset_index(drop=True)
    out["running"] = (out["sales"].cumsum() / out["sales"].sum() * 100).round(1)
    return out


def quiet(df, days=90):
    """Good customers who stopped: five orders or more, and none in the last days of the table."""
    table = customers(df)
    limit = df["day"].max() - pd.Timedelta(days=days)
    return table[(table["orders"] >= 5) & (table["last"] < limit)].reset_index(drop=True)


def facts(df):
    """The numbers for the first page. Each one comes with what it is compared with."""
    months, people, items = monthly(df), customers(df), by(df, "product")
    best = months.loc[months["sales"].idxmax()]
    half = int((people["running"] < 50).sum()) + 1
    back = df[df["quantity"] < 0]
    return [
        f"Sales of {df['total'].sum():,.2f} SAR in {len(df)} orders from {len(people)} customers.",
        f"The middle order is {df['total'].median():,.2f} SAR and the mean is {df['total'].mean():,.2f}: a few large orders pull it up.",
        f"The best month is {best['month']}: {best['sales']:,.2f} SAR, {best['sales'] / months['sales'].mean():.1f} times an ordinary month.",
        f"{items.loc[0, 'product']} makes {items.loc[0, 'share']}% of the sales with {items.loc[0, 'orders'] / len(df):.0%} of the orders.",
        f"{half} customers of {len(people)} bring half of the money. {len(quiet(df))} good ones have not bought for 90 days.",
        f"{len(back)} pieces came back, for {-back['total'].sum():,.2f} SAR.",
    ]

# ----- year.py -----
"""The year in one command.

python year.py raw       reads the files of raw/ and writes out/: report.xlsx, orders.csv, check.csv and data.json
"""
import json
import sys
from pathlib import Path

import pandas as pd

from analyze import by, customers, facts, monthly, quiet
from clean import clean, load


def write_excel(sheets, path):
    with pd.ExcelWriter(path, engine="openpyxl") as book:
        for name, table in sheets.items():
            table = table.copy()
            for column in table.select_dtypes("datetime"):
                table[column] = table[column].dt.date
            table.round(2).to_excel(book, sheet_name=name, index=False, freeze_panes=(1, 0))
            sheet = book.sheets[name]
            for number, column in enumerate(table.columns, start=1):
                longest = max([len(column), *table[column].astype("str").str.len()])
                sheet.column_dimensions[sheet.cell(1, number).column_letter].width = min(longest + 4, 90)
                if pd.api.types.is_float_dtype(table[column]):
                    for row in range(2, len(table) + 2):
                        sheet.cell(row, number).number_format = "#,##0.00"


def main(raw="raw", out="out"):
    out = Path(out)
    out.mkdir(exist_ok=True)
    df, check, log = clean(load(raw), pd.read_csv(Path(raw) / "products.csv"))
    for why, count in log:
        print(f"{why:<46}{count:>6}")

    lines = facts(df)
    write_excel({"Summary": pd.DataFrame({"The year": lines}), "Months": monthly(df), "Cities": by(df, "city"), "Products": by(df, "product"),
                 "Customers": customers(df), "Stopped": quiet(df), "Cleaning": pd.DataFrame(log, columns=["step", "rows"])}, out / "report.xlsx")
    check.to_csv(out / "check.csv", index=False)
    board = df.rename(columns={"day": "date", "quantity": "qty"})[["date", "order", "customer", "city", "product", "qty", "price"]]
    board.to_csv(out / "orders.csv", index=False, encoding="utf-8", date_format="%Y-%m-%d")     # the columns of the board of week 15
    months = monthly(df)[["month", "sales"]].round(2).to_dict("records")
    data = {"months": months, "cities": by(df, "city").round(2).to_dict("records"), "facts": lines}
    (out / "data.json").write_text(json.dumps(data, ensure_ascii=False, indent=1, allow_nan=False), encoding="utf-8")

    print()
    print("\\n".join(lines))
    print()
    print(monthly(df)[["month", "orders", "sales", "change"]].to_string(index=False, na_rep="-", float_format="{:,.1f}".format))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        main(*sys.argv[1:])
    except (ValueError, OSError) as error:
        sys.exit(f"Stopped: {error}")

# ----- test_year.py -----
"""python test_year.py"""
import json
import tempfile
from pathlib import Path

import pandas as pd

import make_sales
from analyze import by, customers, monthly, quiet
from clean import COLUMNS, clean, load

PRODUCTS = pd.DataFrame({"sku": ["PEN", "BAG"], "product": ["Pen", "Backpack"], "family": ["Paper", "Bags"], "price": [5.5, 130.0]})


def raw(*rows):
    """A few lines as load() returns them. What is not given is a good value."""
    good = {"order": "1", "day": "04/01/2026", "city": "Riyadh", "customer": "C001", "sku": "PEN", "quantity": "2", "total": "11.00", "source": "2026-01"}
    return pd.DataFrame([good | row for row in rows])


def table(*rows):
    df = pd.DataFrame(rows, columns=["day", "customer", "total"])
    return df.assign(day=pd.to_datetime(df["day"]), order=range(len(df)))


def refused(work, part):
    try:
        work()
    except ValueError as error:
        assert part in str(error), error
        return
    raise AssertionError(f"not refused: {part}")


def test_the_whole_year_agrees_with_the_truth():
    with tempfile.TemporaryDirectory() as folder:
        make_sales.main(Path(folder))
        truth = json.loads((Path(folder) / "truth.json").read_text(encoding="utf-8"))
        df, check, log = clean(load(Path(folder) / "raw"), pd.read_csv(Path(folder) / "raw" / "products.csv"))
    assert len(df) == truth["orders"] and df["order"].is_unique
    months = monthly(df)
    assert dict(zip(months["month"], months["sales"].round(2))) == truth["months"]
    cities = by(df, "city")
    assert dict(zip(cities["city"], cities["sales"].round(2))) == truth["cities"]
    assert log[0][1] + sum(count for _, count in log[1:4]) == log[4][1] == len(df)      # the log adds up


def test_two_shapes_of_dates_and_five_spellings():
    df, _, _ = clean(raw({"order": "1", "day": "04/01/2026", "city": " riyadh"}, {"order": "2", "day": "2026-01-04", "city": "RUH"},
                         {"order": "3", "city": "al   khobar"}), PRODUCTS)
    assert df["day"].dt.strftime("%m-%d").tolist() == ["01-04"] * 3
    assert df["city"].tolist() == ["Riyadh", "Riyadh", "Al Khobar"]


def test_amounts():
    df, check, _ = clean(raw({"order": "1", "total": ""}, {"order": "2", "total": "1100"}, {"order": "3", "total": " 11.00 SAR"},
                             {"order": "4", "sku": "BAG", "quantity": "10", "total": "1,300.00"}, {"order": "5", "quantity": "-1", "total": "-5.50"}), PRODUCTS)
    assert df["total"].tolist() == [11, 11, 11, 1300, -5.5]
    assert check[["order", "written", "total"]].values.tolist() == [[2, 1100, 11]]


def test_what_is_dropped():
    df, _, log = clean(raw({}, {"source": "2026-02"}, {"order": "T1", "sku": "TEST"}, {"order": "Total", "day": "", "city": "", "sku": "", "quantity": ""}), PRODUCTS)
    assert df["order"].tolist() == [1] and [count for _, count in log[:5]] == [4, -1, -1, -1, 1]


def test_it_stops_and_does_not_guess():
    refused(lambda: clean(raw({"order": "7", "city": "Mars"}), PRODUCTS), "city that is not in the list: orders [7]")
    refused(lambda: clean(raw({"order": "8", "day": "31/02/2026"}), PRODUCTS), "orders [8]")
    refused(lambda: clean(raw({"order": "9", "sku": "GONE"}), PRODUCTS), "no price")
    with tempfile.TemporaryDirectory() as folder:
        refused(lambda: load(folder), "no month files")
        (Path(folder) / "2026-01.csv").write_text(",".join(COLUMNS[:-1]) + "\\n", encoding="utf-8")
        refused(lambda: load(folder), "2026-01.csv")


def test_the_questions():
    df = table(("2026-01-05", "A", 100), ("2026-01-20", "B", 50), ("2026-03-02", "A", 300))
    months = monthly(df)
    assert months["sales"].tolist() == [150, 0, 300] and months["orders"].tolist() == [2, 0, 1]      # February is there
    assert by(df, "customer").values.tolist() == [["A", 2, 400, 88.9], ["B", 1, 50, 11.1]]
    assert customers(df)["running"].tolist() == [88.9, 100.0]
    many = table(*[("2026-01-0%d" % n, "A", 1) for n in range(1, 6)], ("2026-06-01", "B", 1))
    assert quiet(many)["customer"].tolist() == ["A"] and quiet(many, days=200).empty


if __name__ == "__main__":
    for name, test in list(globals().items()):
        if name.startswith("test_"):
            test()
            print("ok", name)
    print("all tests passed")`,
  pitfalls: [
    B('حذف الكميات السالبة مع «الأخطاء». المرتجع حقيقي، وبدونه مبيعاتك أكبر من المال الذي في الصندوق.', 'Dropping the negative quantities with the “mistakes”. A return is real, and without it your sales are greater than the money in the till.'),
    B('`drop_duplicates()` بلا اسم العمود. لا تجد شيئاً تقريباً، لأن النسختين كُتبتا بشكلين.', '`drop_duplicates()` with no column name. It finds nearly nothing, as the two copies were typed in two ways.'),
    B('`to_datetime` بلا `format` على العمود كله. `04/01/2026` قد يصير الأول من أبريل، ولا يظهر خطأ.', '`to_datetime` with no `format` on the whole column. `04/01/2026` may become the 1st of April, and no error shows.'),
    B('تعديل ملفات `raw/` بيدك لتنجح الفحوص. الملف الأصلي لا يُلمس، والإصلاح مكانه الكود.', 'Changing the files in `raw/` by hand to make the tests pass. The original is never touched, and the place of a repair is the code.')
  ],
  test: [
    Q(B('أي سؤال يحتاج إلى SQL أكثر من pandas؟', 'Which question suits SQL more than pandas?'), [B('مجموع الشهر من جدول فيه 200 مليون صف', 'A month’s total from a table with 200 million rows'), B('ما الذي في هذا الملف الذي وصلني الآن من الفرع؟', 'What is in this file that a branch has just sent me?'), B('هل أسماء المدن في الملف مكتوبة بشكل واحد؟', 'Are the city names in the file spelled the same way?'), B('كيف أحول أعمدة الأشهر في الملف إلى صفوف؟', 'How do I turn the month columns of the file into rows?')], B('القاعدة تجمع في مكانها، وتعيد صفاً. وpandas تحتاج إلى حمل كل شيء.', 'The database adds up in its place, and returns one row. pandas has to load everything.')),
    Q(B('`type(df[["price"]])` ماذا تعطي؟', 'What does `type(df[["price"]])` give?'), [B('`DataFrame`', '`DataFrame`'), B('`Series`', '`Series`'), B('`list`', '`list`'), B('`ndarray`', '`ndarray`')], B('قوسان مزدوجان: جدول فيه عمود واحد. وقوس واحد: `Series`.', 'Two pairs of brackets: a table with one column. One pair: a `Series`.')),
    Q(B('أي سطر يعطيك عدد الناقص في كل عمود؟', 'Which line gives you the number of missing values in each column?'), [B('`df.isna().sum()`', '`df.isna().sum()`'), B('`df.dropna().sum()`', '`df.dropna().sum()`'), B('`df.count().sum()`', '`df.count().sum()`'), B('`df == None`', '`df == None`')], B('`isna` جدول من `True` و`False`، و`sum` تعد `True` في كل عمود.', '`isna` is a table of `True` and `False`, and `sum` counts the `True` in each column.')),
    Q(B('صف جُعل فهرسه `order` بـ `set_index`. كيف تصل إلى الطلب 1007؟', 'The index was made `order` with `set_index`. How do you get to order 1007?'), [B('`df.loc[1007]`', '`df.loc[1007]`'), B('`df.iloc[1007]`', '`df.iloc[1007]`'), B('`df[1007]`', '`df[1007]`'), B('`df.order(1007)`', '`df.order(1007)`')], B('`loc` بالاسم. و`iloc[1007]` الصف الثامن بعد الألف، وقد لا يوجد.', '`loc` goes by name. `iloc[1007]` is the row in place 1008, which may not be there.')),
    Q(B('بعد `df[df["total"] > 0]` الفهرس `[0, 2, 5]`. كيف تجعله `[0, 1, 2]`؟', 'After `df[df["total"] > 0]` the index is `[0, 2, 5]`. How do you make it `[0, 1, 2]`?'), [B('`reset_index(drop=True)`', '`reset_index(drop=True)`'), B('`sort_index()`', '`sort_index()`'), B('`set_index("total")`', '`set_index("total")`'), B('`reindex([0, 1, 2])`', '`reindex([0, 1, 2])`')], B('وبلا `drop=True` يصير الفهرس القديم عموداً اسمه `index`.', 'Without `drop=True`, the old index becomes a column named `index`.')),
    Q(B('كتبت `df[(df["a"] > 1) & df["b"] == 2]` فجاءت صفوف غريبة. ما الخطأ؟', 'You wrote `df[(df["a"] > 1) & df["b"] == 2]`, and got strange rows. What is wrong?'), [B('الشرط الثاني بلا قوسين', 'The second one has no brackets'), B('يجب أن تكون `and` لا `&`', 'It has to be `and`, and not `&`'), B('العمود `b` ليس رقماً', 'The column `b` holds no numbers'), B('ينقصها `.loc` في البداية', 'It needs a `.loc` at the start')], B('`&` أقوى من `==`، فحُسب `(...) & df["b"]` أولاً ثم قورن بـ 2.', '`&` is stronger than `==`, so `(...) & df["b"]` was worked out first, and then compared with 2.')),
    Q(B('أي شرط يعطي الصفوف التي ليس فيها مدينة؟', 'Which condition gives the rows with no city?'), [B('`df["city"].isna()`', '`df["city"].isna()`'), B('`df["city"] == None`', '`df["city"] == None`'), B('`~df["city"]`', '`~df["city"]`'), B('`df["city"] == "NaN"`', '`df["city"] == "NaN"`')], B('الناقص لا يساوي شيئاً، ولا نفسه. اسأل عنه بـ `isna`.', 'A missing value equals nothing, not even itself. Ask about it with `isna`.')),
    Q(B('`np.where(df["age"] >= 18, "adult", "child")` والعمر ناقص في صف. ما قيمته؟', '`np.where(df["age"] >= 18, "adult", "child")`, and a row has no age. What does it get?'), [B('`"child"`', '`"child"`'), B('`"adult"`', '`"adult"`'), B('`NaN`', '`NaN`'), B('خطأ `ValueError`', 'A `ValueError`')], B('الشرط `False` مع الناقص. فاجعل الناقص أول شرط في `np.select`.', 'The condition is `False` for a missing value. So make the missing ones the first condition of an `np.select`.'), 'import numpy as np, pandas as pd\nprint("\\"" + str(np.where(pd.Series([None, 20.0]) >= 18, "adult", "child")[0]) + "\\"")'),
    Q(B('`pd.cut(x, [0, 100, 1000])`: في أي شريحة تقع 100 تماماً؟', '`pd.cut(x, [0, 100, 1000])`: in which band is exactly 100?'), [B('الأولى `(0, 100]`', 'The first, `(0, 100]`'), B('الثانية `(100, 1000]`', 'The second, `(100, 1000]`'), B('الاثنتين معاً', 'In both of them'), B('لا شيء، وتصير `NaN`', 'In none, so it is a `NaN`')], B('الحد الأيمن داخل. ولهذا 0 تماماً تصير `NaN` هنا.', 'The right limit is in the band. This is why exactly 0 becomes a `NaN` here.')),
    Q(B('أي سطر يضيف عمود الشهر بلا أن يغير `df`؟', 'Which line adds a month column without changing `df`?'), [B('`new = df.assign(month=pd.col("day").dt.month)`', '`new = df.assign(month=pd.col("day").dt.month)`'), B('`df["month"] = df["day"].dt.month`', '`df["month"] = df["day"].dt.month`'), B('`df.insert(0, "month", df["day"].dt.month)`', '`df.insert(0, "month", df["day"].dt.month)`'), B('`df.loc[:, "month"] = df["day"].dt.month`', '`df.loc[:, "month"] = df["day"].dt.month`')], B('`assign` تعيد جدولاً جديداً. والثلاثة الأخرى تغير `df` نفسه.', '`assign` returns a new table. The other three change `df` itself.')),
    Q(B('إجابة على الإنترنت من 2021 تحذر من `SettingWithCopyWarning`. ماذا تفعل بها في pandas 3؟', 'An answer on the internet from 2021 warns about the `SettingWithCopyWarning`. What do you do with it in pandas 3?'), [B('لا شيء، زال مع الإصدار 3', 'Nothing: it is gone since version 3'), B('تضع `.copy()` بعد كل سطر', 'Put a `.copy()` after each line'), B('توقف كل التحذيرات في البرنامج', 'Turn off all warnings in the program'), B('ترجع إلى الإصدار 2', 'Go back to version 2')], B('كل تصفية تتصرف كنسخة الآن. وانظر دائماً إلى تاريخ الإجابة.', 'Each filter behaves like a copy now. Always look at the date of an answer.')),
    Q(B('`str.contains("a.b")` تطابق أي نص؟', 'Which text does `str.contains("a.b")` match?'), [B('`axb` و`a.b` معاً', '`axb` and `a.b`'), B('`a.b` وحدها، بالنقطة', 'Only `a.b`, with a dot'), B('`A.B` بحروف كبيرة', '`A.B` in capital letters'), B('`ab` بلا نقطة', '`ab` with no dot')], B('النص نمط Regex. و`regex=False` تجعله نصاً عادياً.', 'The text is a Regex pattern. `regex=False` makes it plain text.')),
    Q(B('حقل الخصم فارغ لمن لا خصم له. ما الصحيح؟', 'The discount field is empty for those with no discount. What is right?'), [B('`fillna(0)`', '`fillna(0)`'), B('`dropna()`', '`dropna()`'), B('`ffill()`', '`ffill()`'), B('`fillna(mean)`', '`fillna(mean)`')], B('الفارغ هنا معناه صفر. وقبل أي ملء، اسأل ماذا يعني الفارغ.', 'Empty means zero here. Before you fill anything, ask what empty means.')),
    Q(B('مبلغ `"1,250.50 SAR"` إلى رقم. ما الأصح؟', 'The amount `"1,250.50 SAR"` has to become a number. What is right?'), [B('تنظيف النص ثم `to_numeric`', 'Clean the text, and then `to_numeric`'), B('`astype("float64")` مباشرة', '`astype("float64")` directly'), B('`to_numeric` ثم تنظيف النص', '`to_numeric`, and then clean the text'), B('`str.extract("1")`', '`str.extract("1")`')], B('الفاصلة و`SAR` تمنعان التحويل. ومع `coerce` قبل التنظيف يصير كله `NaN`.', 'The comma and the `SAR` stop it. With `coerce` before cleaning, all of it becomes a `NaN`.')),
    Q(B('النسختان من الطلب نفسه: مدينة `RUH` ومدينة `Riyadh`. ما الذي يكشفهما؟', 'Two copies of one order have the cities `RUH` and `Riyadh`. What finds them?'), [B('`duplicated("order")`', '`duplicated("order")`'), B('`duplicated()`', '`duplicated()`'), B('`duplicated("city")`', '`duplicated("city")`'), B('`nunique()`', '`nunique()`')], B('المفتاح رقم الطلب. و`duplicated()` تريد أن تتطابق كل الأعمدة.', 'The key is the order number. `duplicated()` wants every column to match.')),
    Q(B('ماذا تعرض `df[df.duplicated("order", keep=False)]`؟', 'What does `df[df.duplicated("order", keep=False)]` show?'), [B('كل نسخ الطلبات المكررة', 'All copies of repeated orders'), B('أول نسخة من كل طلب', 'The first copy of each order'), B('الطلبات التي لا تتكرر', 'The orders that are there only once'), B('النسخ الزائدة فقط', 'Only the extra copies')], B('ابدأ بها لترى النسخ جنباً إلى جنب قبل أن تحذف.', 'Start with it, to see the copies next to each other before you drop any.')),
    Q(B('مشروعك وجد مدينة لا يعرفها. لماذا يقف بدل أن يحذف الصف؟', 'Your project found a city that it does not know. Why does it stop, and not drop the row?'), [B('الحذف يخفي مبيعات بلا أن يعلم أحد', 'Dropping would hide sales, and nobody would know'), B('لأن `replace` لا تقبل اسماً جديداً', 'Because `replace` does not take a new name'), B('لأن الصف الواحد يبطئ التجميع', 'Because one such row slows the grouping down'), B('لأن Excel يرفض الأسماء الغريبة', 'Because Excel refuses names that it does not know')], B('فرع جديد افتُتح هذا الشهر مثلاً. إضافة سطر إلى القاموس تأخذ دقيقة.', 'It may be a new branch that opened this month. Adding a line to the dictionary takes a minute.')),
    Q(B('طلبات مرتجعة بكمية سالبة. ما الصحيح في مجموع المبيعات؟', 'There are returned orders with a negative quantity. What is right for the sales total?'), [B('تبقى، فتنقص المجموع', 'They stay in the total'), B('تُحذف لأنها أخطاء', 'They are dropped as mistakes'), B('تُحول إلى موجبة بـ `abs()`', 'They are made positive with `abs()`'), B('تُستبدل بصفر', 'They are replaced by a zero')], B('المال رجع إلى العميل. واذكرها وحدها في التقرير أيضاً.', 'The money went back to the customer. Give them a line of their own in the report too.')),
    Q(B('`groupby("city")["note"].count()` تعطي أقل من عدد الطلبات. لماذا؟', '`groupby("city")["note"].count()` gives less than the number of orders. Why?'), [B('تعد الملاحظات الموجودة فقط', 'It counts notes, and not rows'), B('تعد الملاحظات المختلفة فقط', 'It only counts the different notes'), B('تتجاهل المدن الصغيرة', 'It leaves out small cities'), B('تعد من الصفر', 'It counts from zero')], B('لعدد الصفوف استعمل `size`. وللمختلف `nunique`.', 'Use `size` for the number of rows, and `nunique` for the different ones.')),
    Q(B('ما الذي يعطي ترتيب كل طلب داخل مدينته؟', 'What gives the place of each order in its own city?'), [B('`groupby("city")["total"].rank(ascending=False)`', '`groupby("city")["total"].rank(ascending=False)`'), B('`sort_values(["city", "total"]).index`', '`sort_values(["city", "total"]).index`'), B('`groupby("city")["total"].max().rank()`', '`groupby("city")["total"].max().rank()`'), B('`df["total"].rank(method="dense")`', '`df["total"].rank(method="dense")`')], B('`rank` بعد `groupby` تبدأ من 1 في كل مدينة. والأخيرة ترتب الجدول كله.', '`rank` after a `groupby` starts from 1 in each city. The last one ranks the whole table.')),
    Q(B('كيف تعرف أول طلب لكل عميل في جدول مرتب بالتاريخ؟', 'The table is sorted by date. How do you find the first order of each customer?'), [B('`groupby("customer").cumcount() == 0`', '`groupby("customer").cumcount() == 0`'), B('`groupby("customer").size() == 1`', '`groupby("customer").size() == 1`'), B('`df["customer"].rank() == 1`', '`df["customer"].rank() == 1`'), B('`df["customer"].isna().cumsum() == 0`', '`df["customer"].isna().cumsum() == 0`')], B('`cumcount` ترقم صفوف كل مجموعة من 0. و`size() == 1` من اشترى مرة واحدة فقط.', '`cumcount` numbers the rows of each group from 0. `size() == 1` is who bought only once.')),
    Q(B('جدول أرسله المدير فيه عمود لكل شهر. لماذا تحوله بـ `melt` أولاً؟', 'Your manager sent a table with a column for each month. Why do you `melt` it first?'), [B('ليصير الشهر عموداً تجمع به وترتب', 'So that the month is a column to group and sort by'), B('ليصير الملف أصغر عند حفظه على القرص', 'So that the file gets smaller when you save it'), B('لأن `sum` لا تعمل على أكثر من عمود واحد', 'Because `sum` does not work on more than one column'), B('لأن Excel لا يفتح جدولاً عريضاً مثله', 'Because Excel does not open such a wide table')], B('صف لكل حقيقة. ثم حوّله إلى محوري في آخر خطوة للعرض.', 'One row for each fact. Then turn it into a pivot in the last step, for showing.')),
    Q(B('`monthly.pct_change()` أعطت `inf`. ما السبب؟', '`monthly.pct_change()` gave `inf`. What is the reason?'), [B('الشهر السابق صفر', 'The month before is zero'), B('الشهر الحالي صفر', 'This month is zero'), B('الشهر السابق ناقص', 'The month before is missing'), B('النمو أكبر من 1000%', 'The growth is over 1000%')], B('القسمة على صفر. اكتب «جديد» مكانها، فلا معنى لنسبة من لا شيء.', 'It divides by zero. Write “new” in its place, as a percentage of nothing means nothing.')),
    Q(B('في مشروعك أبريل ضعف مايو في المبيعات وأقل منه في الطلبات. ما أول سؤال؟', 'In your project April has twice the sales of May, and fewer orders. What do you ask first?'), [B('أي المنتجات صنعت الفرق؟', 'Which products made the difference?'), B('كم صفاً حُذف من ملف مايو؟', 'How many rows did May lose in cleaning?'), B('هل نوقف الإعلان في مايو؟', 'Should we stop the May advert?'), B('كم سيصير أبريل القادم؟', 'How much will next April be?')], B('قسّم الفرق على بُعد. وهنا كان السبب بضعة مكاتب بـ 1249.99.', 'Split the difference by one side. Here the reason was a few desks at 1249.99.')),
    Q(B('المتوسط 146.80 والوسيط 74. ماذا تقول للمدير؟', 'The mean is 146.80 and the median 74. What do you tell your manager?'), [B('الطلب المعتاد نحو 74، وقليل من الكبار يرفع المتوسط', 'A usual order is about 74, and a few large ones raise the mean'), B('الطلب المعتاد نحو 147، والوسيط فيه خطأ في الحساب', 'A usual order is about 147, and the median has a mistake'), B('نصف الطلبات أكبر من 146.80 ونصفها أصغر منها', 'Half of the orders are over 146.80, and half are below'), B('الطلبات تتناقص منذ بداية السنة حتى آخرها', 'The orders have been getting smaller since January')], B('نصف الطلبات تحت الوسيط. والمتوسط يتأثر بكل مكتب يُباع.', 'Half of the orders are below the median. The mean moves with each desk that is sold.')),
    Q(B('ارتفعت نسبة النجاح في كل قسم وانخفضت في المجموع. كيف؟', 'The share of success went up in each department, and down in the total. How?'), [B('كبر القسم ذو النسبة الأقل', 'The lower department grew'), B('خطأ في الجمع حتماً', 'There must be a mistake in the adding'), B('تكررت صفوف في الجدول', 'Rows are in the table twice'), B('حُسب الوسيط لا المتوسط', 'The median was used, and not the mean')], B('مفارقة سمبسون. لا تحكم على المجموع قبل أن تقسمه.', 'It is Simpson’s paradox. Do not judge the total before you split it.')),
    Q(B('ماذا تفعل `validate="many_to_one"`؟', 'What does `validate="many_to_one"` do?'), [B('ترفض مفتاحاً مكرراً في الأيمن', 'It refuses a repeated key on the right'), B('تحذف المكرر من الجدول الأيمن', 'It drops the repeats of the right table'), B('ترفض طلباً بلا مقابل في الأيمن', 'It refuses an order that has no match'), B('تصلح نوع المفتاح في الطرفين', 'It repairs the type of the key on both sides')], B('ترفع `MergeError`. ومن بلا مقابل تكشفه بـ `indicator=True`.', 'It raises a `MergeError`. Those with no match you find with `indicator=True`.')),
    Q(B('الدمج لم يطابق أي صف، والمفتاحان يبدوان متشابهين. ما أول ما تفحصه؟', 'A merge matched no row at all, and the two keys look alike. What do you check first?'), [B('الأنواع والمسافات وحالة الحروف', 'Types, spaces and letter case'), B('عدد الأعمدة في كل جدول', 'The number of columns in each table'), B('ترتيب الصفوف في الجدولين', 'The order of the rows in both tables'), B('إصدار pandas على جهازك', 'The version of pandas on your computer')], B('`"PEN "` و`"PEN"`، أو `1007` و`"1007"`. اطبع `repr` لأول قيمة من كل طرف.', '`"PEN "` and `"PEN"`, or `1007` and `"1007"`. Print the `repr` of the first value of each side.')),
    Q(B('لماذا تجمع الأجزاء في قائمة ثم `concat` مرة واحدة؟', 'Why do you collect the parts in a list, and `concat` once?'), [B('لأن `concat` تنسخ كل شيء في كل مرة', 'Each `concat` copies everything'), B('لأن `concat` لا تعمل داخل حلقة', 'Because `concat` does not work in a loop'), B('لأن القائمة تحذف المكرر', 'Because a list drops the repeated rows'), B('لأن القائمة تحفظ أسماء الأعمدة', 'Because a list keeps the column names')], B('مع مئة ملف تنسخ الأول مئة مرة. وفي النهاية مرة واحدة تكفي.', 'With a hundred files you copy the first one a hundred times. Once at the end is enough.')),
    Q(B('ملف CSV سيفتحه موظف في Excel وفيه أسماء عربية. ما الذي تكتبه؟', 'A CSV with Arabic names will be opened in Excel by an employee. What do you write?'), [B('`encoding="utf-8-sig"` و`index=False`', '`encoding="utf-8-sig"` and `index=False`'), B('`encoding="ascii"` و`index=False`', '`encoding="ascii"` and `index=False`'), B('`encoding="utf-8"` و`header=False`', '`encoding="utf-8"` and `header=False`'), B('`encoding="utf-16"` و`index=True`', '`encoding="utf-16"` and `index=True`')], B('العلامة في أول الملف تخبر Excel بالترميز، وبلا عمود أرقام لا يعرف أحد معناه.', 'The mark at the start tells Excel the encoding, and there is no column of numbers that nobody understands.')),
    Q(B('أي سطر أسرع على مليون صف؟', 'Which line is faster on a million rows?'), [B('`(df["q"] * df["p"]).sum()`', '`(df["q"] * df["p"]).sum()`'), B('`df.apply(lambda r: r["q"] * r["p"], axis=1).sum()`', '`df.apply(lambda r: r["q"] * r["p"], axis=1).sum()`'), B('`sum(r["q"] * r["p"] for _, r in df.iterrows())`', '`sum(r["q"] * r["p"] for _, r in df.iterrows())`'), B('`sum(q * p for q, p in zip(df["q"], df["p"]))`', '`sum(q * p for q, p in zip(df["q"], df["p"]))`')], B('الحساب على الأعمدة كله في كود سريع داخل المكتبة. والبقية حلقات بايثون.', 'Counting on columns is all in fast code inside the library. The others are Python loops.')),
    T(B('أي دالة تعرض الأعمدة وأنواعها وعدد القيم الموجودة؟', 'Which method shows the columns, their types, and how many values are there?'), ['info', 'info()', 'df.info()', '.info()'], B('أول ما تكتبه بعد القراءة، ومعها `head()` لترى الصفوف.', 'The first thing that you write after reading, with `head()`.')),
    T(B('أي دالة تعد كل قيمة في عمود المدن وكم مرة؟', 'Which method counts each value of the city column, and how often it is there?'), ['value_counts', 'value_counts()', '.value_counts()', 'df["city"].value_counts()'], B('بها ترى `riyadh` و`Riyad` بجانب `Riyadh`.', 'With it you see `riyadh` and `Riyad` next to `Riyadh`.')),
    T(B('أي معامل في `groupby` يبقي الصفوف التي مدينتها ناقصة؟ اكتبه مع قيمته.', 'Which parameter of `groupby` keeps the rows whose city is missing? Write it with its value.'), ['dropna=False', 'dropna = False', 'dropna=false'], B('وبدونه تسقط بصمت، ولا يساوي مجموع المجموعات مجموع الجدول.', 'Without it they fall out with no sound, and the groups do not add up to the table.')),
    T(B('ما الدالة التي يستعملها `pivot_table` إن لم تكتب `aggfunc`؟ اكتبها بالإنجليزية.', 'Which function does `pivot_table` use if you write no `aggfunc`?'), ['mean', '"mean"', 'the mean', 'average'], B('المتوسط. ولهذا تُكتب `aggfunc="sum"` كل مرة.', 'The mean. This is why you write `aggfunc="sum"` each time.')),
    T(B('أي رمز تعطيه لـ `resample` لتجمع حسب نهاية الشهر في pandas 3؟', 'Which code do you give `resample` to group by the end of the month in pandas 3?'), ['ME', '"ME"', "'ME'", 'resample("ME")'], B('وفي الشروح القديمة `"M"`، ولم تعد pandas 3 تقبلها.', 'In older lessons it is `"M"`, which is no longer accepted.')),
    T(B('ماذا يطبع هذا؟\n\n```\ns = pd.Series([10, None, 30])\nprint(s.mean())\n```', 'What does this print?\n\n```\ns = pd.Series([10, None, 30])\nprint(s.mean())\n```'), ['20.0', '20'], B('الناقص لا يدخل في الحساب: 40 على 2، لا على 3.', 'The missing one is left out: 40 over 2, and not over 3.'), {}, 'import pandas as pd\nprint(pd.Series([10, None, 30]).mean())'),
    T(B('ماذا يطبع هذا؟\n\n```\na = pd.DataFrame({"k": [1, 1, 2]})\nb = pd.DataFrame({"k": [1, 1, 3]})\nprint(len(a.merge(b, on="k")))\n```', 'What does this print?\n\n```\na = pd.DataFrame({"k": [1, 1, 2]})\nb = pd.DataFrame({"k": [1, 1, 3]})\nprint(len(a.merge(b, on="k")))\n```'), ['4', 'four'], B('كل 1 في الأول يقابل كل 1 في الثاني: اثنان في اثنين. و2 و3 بلا مقابل.', 'Each 1 of the first matches each 1 of the second: two times two. The 2 and the 3 have no match.'), {}, 'import pandas as pd\nprint(len(pd.DataFrame({"k": [1, 1, 2]}).merge(pd.DataFrame({"k": [1, 1, 3]}), on="k")))'),
    T(B('أي عمود تضيفه `merge` مع `indicator=True`؟ اكتب اسمه.', 'Which column does `merge` add with `indicator=True`? Write its name.'), ['_merge', '"_merge"'], B('قيمه `both` و`left_only` و`right_only`، فتعرف من أين جاء كل صف.', 'Its values are `both`, `left_only` and `right_only`.')),
    T(B('أي قيمة لـ `if_exists` في `to_sql` تضيف الصفوف إلى الجدول الموجود؟', 'Which value of `if_exists` in `to_sql` adds the rows to the table that is there?'), ['append', '"append"', "'append'", 'if_exists="append"'], B('أما `replace` فتحذف الجدول كله بمفتاحه وقيوده.', 'But `replace` drops the table with its key and its rules.')),
    O(B('رتّب ما يفعله `clean` في مشروعك.', 'Put in order what `clean` does in your project.'), [B('حذف أسطر المجموع والتجارب', 'Drop the total lines and the tests'), B('حذف الطلبات المكررة برقمها', 'Drop the orders that are there twice, by number'), B('تحويل النصوص إلى أرقام وتواريخ ومدن', 'Turn the texts into numbers, dates and cities'), B('جلب السعر من القائمة بـ `merge`', 'Get the price from the list with a `merge`'), B('الوقوف إن بقي ما لا يُفهم', 'Stop if something is left that is not understood'), B('مقارنة المكتوب بالمحسوب', 'Compare what is written with what was worked out')], B('سطر المجموع ليس طلباً، فلو بقي لأوقف التحويل. والمقارنة تحتاج إلى السعر أولاً.', 'A total line is no order, and would break the turning into types if it stayed. The comparing needs the price first.')),
    O(B('رتّب خطوات تقرير يثق به غيرك.', 'Put in order the steps of a report that others trust.'), [B('فهم معنى كل عمود من صاحبه', 'Learn from the owner what each column means'), B('تنظيف بسجل يجمع', 'Clean, with a log that adds up'), B('مجاميع تُقارن برقم من مصدر آخر', 'Compare totals with a number from another source'), B('تقسيم الفرق لتعرف سببه', 'Split a difference to find its reason'), B('جمل قصيرة بأرقام ومقارنات', 'Short sentences with numbers and comparisons')], B('الجملة في الصفحة الأولى آخر ما يُكتب، وأول ما يُقرأ.', 'The sentence on the first page is written last, and read first.'))
  ]
};
