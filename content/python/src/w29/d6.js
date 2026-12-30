// Python week 29, day 6 — review of the week, the project (the sales report of a year, with three engines that have to agree), test bank.
// Checked 2026-12-30 with Python 3.14.10, pandas 3.0.6, Polars 2.2.0, DuckDB 2.0.1, pyarrow 27.0.0 and pytest 9.2.0: 43 tests, 54 changes on purpose (50 caught; the other four do not change any answer).
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المشروع: تقرير سنة بثلاثة محركات', 'The project: the report of a year, with three engines'),
  goal: B('تبني تقريراً من نحو تسعمئة ألف طلب، فيه كل فخ من فخاخ الأسبوع، وتكتبه بـ pandas وPolars وDuckDB، وتثبت أن الثلاثة تتفق في كل صف. ثم تختبر نفسك.', 'You build a report from some nine hundred thousand orders, with every trap of this week in them, write it in pandas, Polars and DuckDB, and prove that the three agree in every row. Then test yourself.'),
  review: [
    B('الصفوف تلتقي بالأسماء، والمفتاح الناقص يلتقي بالمفتاح الناقص. احذفه قبل الدمج، واكتب `validate`.', 'Rows meet by their names, and a missing key meets a missing key. Drop it before the merge, and write a `validate`.'),
    B('قل بصوت عالٍ: صف لكل ماذا؟ ثم قارن المجموع قبل كل دمج وبعده.', 'Say it aloud: one row for each what? Then compare the total before and after each merge.'),
    B('`merge_asof` لسعر ذلك اليوم، وبداية داخلة ونهاية خارجة لكل فترة.', 'A `merge_asof` for the price of that day, and for each period a start that is in and an end that is out.'),
    B('سبعة صفوف ليست سبعة أيام. ابنِ التقويم أولاً، ثم املأ البيع بصفر، والسعر بآخر قيمة.', 'Seven rows are not seven days. Build the calendar first, and then fill sales with zero, and prices with the last value.'),
    B('قس، ثم غيّر أبطأ خطوة وحدها، ثم أثبت أن الناتج لم يتغير.', 'Measure, then change the slowest step and only that, and then prove that the result is the same.'),
    B('الفرق بين الأدوات في المعنى: المفتاح الناقص، و`null` في الفلتر، والترتيب بعد التجميع.', 'The tools differ in meaning: the missing key, the `null` in a filter, the order after a group.')
  ],
  project: B(`**المشروع: محرك تقرير المبيعات**. سلسلة فيها 12 فرعاً، وسنة كاملة من الطلبات. المدير يريد تقريراً واحداً، وأنت تكتبه ثلاث مرات: بـ pandas وPolars وDuckDB. فإن اتفقت الثلاثة في كل صف، فالرقم يستحق الثقة.

\`\`\`
uv add pandas polars duckdb pyarrow
uv add --dev pytest
python make_sales.py
python engine.py pandas
python engine.py compare --times
\`\`\`

**البيانات** يصنعها \`make_sales.py\` في مجلد \`data/\`، وهي نفسها على كل حاسوب:

- \`sales/month=2026-01/part-0.parquet\` وهكذا: رقم الطلب، ووقته **بتوقيت UTC**، والفرع، والصنف، والكمية، والعميل.
- \`prices.csv\`: السعر بالهللات، ومن أي يوم يسري.
- \`offers.csv\`: خصم بالمئة. يوم \`stop\` ليس من العرض.
- \`shops.csv\`: الفرع ومنطقته ويوم افتتاحه.

**الجداول الخمسة:**

1. **\`facts\`**: كم صفاً وصل، وكم طلباً أُرسل مرتين، وكم خارج السنة، وكم بلا سعر، وكم بلا عميل، والمجموع.
2. **\`monthly\`**: لكل شهر ومنطقة: الطلبات والقطع والمبلغ.
3. **\`top\`**: أفضل ثلاثة أصناف في كل منطقة. وعند التعادل يسبق الرقم الأصغر.
4. **\`quiet\`**: لكل فرع: كم يوماً بلا بيع منذ افتتاحه، وأطول فترة متصلة.
5. **\`cohorts\`**: لكل شهر أول شراء: كم عميلاً عاد بعد شهر، وبعد شهرين، وهكذا.

**القواعد:**

- اليوم والسنة بتوقيت الرياض، لا UTC.
- الطلب الذي أُرسل مرتين يُحسب مرة.
- السعر سعر ذلك اليوم. وما بيع قبل أن يكون له سعر يُعد في \`facts\` ولا يدخل المجموع.
- الخصم يُقرّب إلى الأسفل **لقطعة واحدة**، ثم يُضرب في الكمية. والمرتجع كميته سالبة.
- المال أعداد صحيحة بالهللات، من أول سطر إلى آخره.

**الملفات:** \`shape.py\` (أسماء الجداول وأعمدتها وفحوصها)، و\`with_pandas.py\` و\`with_polars.py\` و\`with_duckdb.py\` (في كل منها \`report(folder)\`)، و\`engine.py\` (الأمر والمقارنة)، و\`tests/test_report.py\`.

**اعمل بهذا الترتيب:**

1. اختبار واحد بجدول من خمسة طلبات حسبت جوابه بيدك، ثم \`load\` في pandas حتى ينجح.
2. بقية الجداول الخمسة في pandas، ومع كل منها اختبارها.
3. قارن بالمتوقع أدناه. وابدأ من \`facts\`: إن اختلف عدد منها، فكل ما بعده مختلف.
4. اجعل كل اختبار يعمل على قائمة محركات. أضف Polars ثم DuckDB.
5. \`compare\`: تقارن كل صف، وتقول أين أول فرق.
6. قس بـ \`cProfile\`. أين يذهب وقت نسخة pandas؟ أصلح أبطأ سطر وحده.

**وإن أردت أكثر:** أخرج الجداول الخمسة إلى ملف Excel، لكل جدول ورقة، كما فعلت في الأسبوع 19.`,
`**The project: the sales report engine**. A chain with 12 shops, and a whole year of orders. The manager wants one report, and you write it three times: in pandas, in Polars and in DuckDB. If the three agree in every row, the number deserves to be trusted.

\`\`\`
uv add pandas polars duckdb pyarrow
uv add --dev pytest
python make_sales.py
python engine.py pandas
python engine.py compare --times
\`\`\`

**The data** is made by \`make_sales.py\` in a folder \`data/\`, and is the same on every computer:

- \`sales/month=2026-01/part-0.parquet\` and so on: the number of the order, its time **in UTC**, the shop, the item, the quantity, the customer.
- \`prices.csv\`: the price in halalas, and the day from which it holds.
- \`offers.csv\`: a discount in per cent. The day \`stop\` is not a part of the offer.
- \`shops.csv\`: the shop, its region, and the day it opened.

**The five tables:**

1. **\`facts\`**: how many rows arrived, how many orders were sent twice, were outside of the year, had no price, had no customer, and the total.
2. **\`monthly\`**: for each month and region: orders, units and money.
3. **\`top\`**: the best three items in each region. In a tie, the smaller number comes first.
4. **\`quiet\`**: for each shop: the days without a sale since it opened, and the longest stretch of them.
5. **\`cohorts\`**: for each month of a first purchase: how many customers came back a month later, two months later, and so on.

**The rules:**

- The day and the year are those of Riyadh, not of UTC.
- An order that was sent twice counts once.
- The price is the price of that day. What was sold before it had a price is counted in \`facts\`, and is not in the total.
- The discount is rounded down **for one piece**, and then multiplied by the quantity. What was returned has a negative quantity.
- Money is whole halalas, from the first line to the last.

**The files:** \`shape.py\` (the names of the tables, their columns and their checks), \`with_pandas.py\`, \`with_polars.py\` and \`with_duckdb.py\` (each has a \`report(folder)\`), \`engine.py\` (the command and the comparison), and \`tests/test_report.py\`.

**Work in this order:**

1. One test, with a table of five orders whose answer you worked out by hand, and then the \`load\` in pandas until it passes.
2. The rest of the five tables in pandas, each with its test.
3. Compare with the expected output below. Begin with \`facts\`: if one of those numbers differs, everything after it does.
4. Let each test run on a list of engines. Add Polars, and then DuckDB.
5. \`compare\`: it compares every row, and says where the first difference is.
6. Measure with \`cProfile\`. Where does the time of the pandas version go? Correct the slowest line, and only that.

**If you want more:** write the five tables to an Excel file, with a sheet for each, as you did in week 19.`),
  data: `# ----- make_sales.py -----
"""Makes a year of sales in data/:  python make_sales.py [rows]
All of it is made up, and it is the same on every computer."""
import shutil
import sys
from pathlib import Path

import numpy as np
import pandas as pd

ROWS = int(sys.argv[1]) if len(sys.argv) > 1 else 1_000_000
DATA = Path("data")


def dice(name: int, sides: int) -> np.ndarray:
    """One number from 0 to sides - 1 for each row. Another name gives other numbers."""
    x = (np.arange(ROWS, dtype=np.uint64) + np.uint64(name << 40)) * np.uint64(0x9E3779B97F4A7C15)
    x = (x ^ (x >> np.uint64(30))) * np.uint64(0xBF58476D1CE4E5B9)
    x = (x ^ (x >> np.uint64(27))) * np.uint64(0x94D049BB133111EB)
    return ((x ^ (x >> np.uint64(31))) % np.uint64(sides)).astype("int64")


shops = pd.DataFrame({
    "shop": [f"S{n:02}" for n in range(1, 13)],
    "region": ["Riyadh", "Makkah", "Eastern", "Asir"] * 3,
    "opened": ["2026-01-01"] * 9 + ["2026-04-15", "2026-06-01", "2026-09-10"],
})
offers = pd.DataFrame({
    "offer": ["RAMADAN", "NATIONAL DAY", "NOVEMBER"], "percent": [15, 20, 25],
    "start": ["2026-02-18", "2026-09-20", "2026-11-25"], "stop": ["2026-03-20", "2026-09-26", "2026-11-30"],
})
prices = []
for n in range(1, 151):
    first = 350 + (n * 7919) % 24_000                                   # in halalas
    begins = "2026-02-01" if n % 50 == 0 else "2026-01-01"               # three items were sold before they had a price
    prices += [(f"{n:04}", begins, first), (f"{n:04}", f"2026-{3 + n % 4:02}-{1 + n % 28:02}", first * 107 // 100)]
    if n % 3 == 0:
        prices.append((f"{n:04}", f"2026-{8 + n % 4:02}-{1 + n % 27:02}", first * 98 // 100))
prices = pd.DataFrame(prices, columns=["sku", "since", "halalas"])

minute = dice(1, 365 * 24 * 60 + 120)                                   # a little beyond the end of the year, too
at = np.datetime64("2025-12-31T21:00") + minute.astype("timedelta64[m]")
day = (minute // (24 * 60)).clip(max=364)
newest = 60 * (day + 60)
customer = newest - newest * dice(2, 1000) ** 3 // 1_000_000_000   # mostly people who came not long ago
sales = pd.DataFrame({
    "order_id": 9_007_199_254_740_993 + 2 * np.arange(ROWS), "at_utc": at,
    "shop": shops["shop"].to_numpy()[dice(3, 12)],
    "sku": np.char.zfill((1 + dice(4, 150) * dice(5, 151) // 150).astype(str), 4),
    "qty": np.where(dice(6, 70) == 0, -1, 1 + dice(7, 100) ** 2 // 2500),
    "customer": pd.Series(customer).map(lambda c: f"C{c}").where(dice(8, 33) > 0),
})
local = sales["at_utc"] + pd.Timedelta(hours=3)
opened = pd.to_datetime(sales["shop"].map(shops.set_index("shop")["opened"]))
closed = ((sales["shop"] == "S05") & local.between("2026-05-10", "2026-05-22 23:59")
          | (sales["shop"] == "S09") & local.between("2026-07-01", "2026-07-04 23:59")
          | (sales["shop"] == "S02") & (local.dt.dayofweek == 4) & (local.dt.month >= 10))
sales = sales[(local >= opened) & ~closed]

shutil.rmtree(DATA, ignore_errors=True)
DATA.mkdir()
for name, table in {"shops": shops, "offers": offers, "prices": prices}.items():
    table.to_csv(DATA / f"{name}.csv", index=False)
sales = sales.assign(month=sales["at_utc"].dt.strftime("%Y-%m"))
for month, part in sales.groupby("month"):
    folder = DATA / "sales" / f"month={month}"
    folder.mkdir(parents=True)
    part.drop(columns="month").to_parquet(folder / "part-0.parquet", index=False)
july = sales[sales["month"] == "2026-07"].drop(columns="month")
july.iloc[: len(july) // 3].to_parquet(DATA / "sales" / "month=2026-07" / "part-1.parquet", index=False)   # sent twice
print(f"made {len(sales):,} orders in {sales['month'].nunique()} months, and sent a part of July again")

# commands
python make_sales.py
python engine.py pandas
python engine.py compare
# expected answers
made 878,103 orders in 13 months, and sent a part of July again
halalas             227,124,891.85 SAR
no customer                 26,655
no price                       659
outside the year               224
rows                       903,776
sent twice                  25,673

            Asir  Eastern   Makkah   Riyadh
month                                      
2026-01  3600653  3655358  3593647  5306947
2026-02  3015402  3053912  3044549  4551053
2026-03  3334745  3282072  3336223  4940046
2026-04  3612341  3589408  4568668  5395523
2026-05  3743126  3719720  5622569  4807229
2026-06  3618724  5493232  5577805  5667804
2026-07  3900975  5764705  5747015  5500527
2026-08  3842192  5804078  5777643  5800377
2026-09  4807100  5295872  5178756  5145280
2026-10  5728768  5684884  5278326  5595139
2026-11  5071444  5162607  4892190  5119102
2026-12  5555831  5509143  5291450  5540733

the best items:
  Asir     0003, 0006, 0002
  Eastern  0003, 0006, 0002
  Makkah   0003, 0006, 0002
  Riyadh   0003, 0006, 0002

days without an order:
  S05: 13, at most 13 together
  S09: 4, at most 4 together
  S02: 13, at most 1 together

who came back, in per cent (the first six months):
          1   2   3   4   5   6
first                          
2026-01  87  79  70  62  56  52
2026-02  94  84  74  63  59  52
2026-03  94  83  71  63  58  52
2026-04  93  82  70  62  56  52
2026-05  93  81  71  61  54  49
2026-06  93  80  70  61  53  51
pandas and polars: all 156 rows are the same
pandas and duckdb: all 156 rows are the same`,
  doneIf: [
    B('ناتج `python engine.py pandas` يساوي المتوقع، رقماً برقم.', 'The output of `python engine.py pandas` is the expected one, number by number.'),
    B('`python engine.py compare` تقول إن الصفوف كلها متطابقة، مرتين.', '`python engine.py compare` says twice that all rows are the same.'),
    B('كل اختبار يعمل على المحركات الثلاثة، وجوابه محسوب باليد لا منسوخ من الناتج.', 'Each test runs on all three engines, and its answer was worked out by hand and not copied from the output.'),
    B('غيّرت `<` إلى `<=` في نهاية العرض، ففشل اختبار.', 'You changed the `<` at the end of an offer to `<=`, and a test failed.'),
    B('عندك جدول بأوقات كل محرك، وتعرف أي سطر كان الأبطأ في pandas.', 'You have a table with the time of each engine, and you know which line was the slowest in pandas.'),
    B('تستطيع أن تقول للمدير كم طلباً لم يدخل المجموع، ولماذا.', 'You can tell the manager how many orders are not in the total, and why.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 43 اختباراً، والمحركات الثلاثة تتفق في 156 صفاً. وغيّرنا الكود عمداً 54 مرة، فكشفت الاختبارات 50 منها. أما الأربع الباقية فلا تغيّر أي جواب على هذه البيانات، مثل حذف الصف المكرر كله بدل الحذف برقم الطلب.

**اقرأ الحل بهذا الترتيب:** \`shape.py\` (ما الوعد؟)، ثم \`load\` في \`with_pandas.py\`، ثم الملفين الآخرين بجانبه، ثم \`engine.py\`.

ولاحظ:

- **سطر واحد كان يأخذ أكثر من نصف الوقت.** أول نسخة من pandas احتاجت 8 ثوان، منها 5.4 في \`dt.strftime("%Y-%m")\` على نحو 900 ألف صف. في السنة 365 يوماً فقط، فكتبنا 365 نصاً، ووزّعناها بـ \`map\`. صار التقرير كله في 2.4 ثانية. ولم يكن أحد ليخمّن هذا السطر، وجده \`cProfile\`.
- **الأوقات على الحاسوب نفسه:** pandas نحو 2.4 ثانية، وPolars نحو 1.2، وDuckDB نحو 1.2. الفرق هنا ثانية واحدة، ولا يستحق وحده أن تنقل تقريراً يعمل. وقِس على حاسوبك أنت.
- **\`check_rules\` جاءت من تجربة.** وضعنا عرضين في اليوم نفسه. pandas وPolars رفضتا، و**DuckDB عدّت الطلب مرتين بلا أي خطأ**. ولو كان للصنف سعران من اليوم نفسه، لأخذ كل محرك ما يشاء. فالسؤال الذي له جوابان يوقف التقرير قبل أن يبدأ.
- **\`tidy\` تحاسب الجميع:** ما وصل، ناقص ما استُبعد، يجب أن يساوي ما في التقرير. هذا السطر وحده يكشف دمجاً أضاع صفوفاً.
- **رقم الطلب أكبر من \`2**53\`.** لو صار \`float\` في الطريق، لالتقى رقمان مختلفان. وفي الاختبارات طلبان كهذين.
- **\`check_sortedness=False\` في Polars:** مع \`by\` لا تستطيع أن تتأكد من الترتيب فتحذّر. نحن رتبنا الجدولين قبلها بسطر، فقلنا لها ذلك.
- **\`.df()\` تعطي مجاميع DuckDB كأعداد عشرية**، و\`tidy\` تعيدها أعداداً صحيحة. المبالغ هنا أصغر بكثير من \`2**53\`، فلا يضيع شيء. وما قد يكبر، اكتب له \`::bigint\` في السؤال.
- **الاختبار بأعداد عشوائية** يصنع 400 طلب ثماني مرات، فيها أيام على حدود السنة وأصناف بلا سعر، ويطلب شيئاً واحداً: أن يتفق الثلاثة.

**ما ليس فيه:** إن أُرسل الطلب نفسه مرتين **بمحتوى مختلف**، فلا قاعدة هنا تقول أيهما الصحيح. اسأل صاحب النظام عن وقت آخر تعديل، وخذ الأحدث.`,
`The solution below was tried as it is: 43 tests, and the three engines agree in 156 rows. We changed the code on purpose 54 times, and the tests caught 50 of them. The other four do not change any answer with this data, such as dropping whole rows that are the same instead of dropping by the number of the order.

**Read the solution in this order:** \`shape.py\` (what is the promise?), then the \`load\` in \`with_pandas.py\`, then the two other files next to it, and then \`engine.py\`.

Notice:

- **A single line took more than half of the time.** The first version in pandas needed 8 seconds, and 5.4 of them were in a \`dt.strftime("%Y-%m")\` on some 900 thousand rows. A year has only 365 days, so we wrote 365 texts, and handed them out with a \`map\`. The whole report now takes 2.4 seconds. Nobody would have guessed that line, it was found by \`cProfile\`.
- **The times on the same computer:** pandas about 2.4 seconds, Polars about 1.2, DuckDB about 1.2. The difference is one second here, and that alone is no reason to move a report that works. Measure on your own computer.
- **\`check_rules\` came from a trial.** We put two offers on the same day. pandas and Polars refused, and **DuckDB counted the order twice, without any error**. If an item had two prices from the same day, each engine would take whichever it likes. So a question with two answers stops the report before it starts.
- **\`tidy\` holds all of them to account:** what arrived, less what was left out, has to be what is in the report. That line alone finds a merge that lost rows.
- **The number of an order is above \`2**53\`.** If it became a \`float\` on the way, two different numbers would meet. There are two such orders in the tests.
- **\`check_sortedness=False\` in Polars:** with a \`by\` it cannot make sure of the order, and warns. We sorted both tables one line above, and tell it so.
- **\`.df()\` gives the sums of DuckDB as decimal numbers**, and \`tidy\` turns them back into whole ones. The amounts here are far below \`2**53\`, so nothing gets lost. For what may grow, write a \`::bigint\` in the question.
- **The test with random orders** makes 400 orders, eight times, with days at the edges of the year and items without a price, and asks for one thing: that the three agree.

**What is not in it:** if the same order is sent twice **with different content**, no rule here says which one is right. Ask the owner of the system for the time of the last change, and take the newest.`),
  solutionCode: `# ----- shape.py -----
"""What every engine has to return: the names, the columns and the order of five tables."""
from pathlib import Path

import pandas as pd

YEAR = ("2026-01-01", "2027-01-01")        # by the clock of Riyadh; the end is not a part of it
HOURS = 3                                  # Riyadh is three hours ahead of UTC, all year round

TABLES = {                                 # name: (columns, how many of the first ones are the key)
    "facts": (["fact", "value"], 1),
    "monthly": (["month", "region", "orders", "units", "halalas"], 2),
    "top": (["region", "place", "sku", "halalas"], 2),
    "quiet": (["shop", "empty_days", "longest"], 1),
    "cohorts": (["first", "age", "customers"], 2),
}


def check_rules(folder: Path) -> None:
    """Stop when the small tables have two answers for one question: each engine would pick another one."""
    for name, key in {"shops": ["shop"], "prices": ["sku", "since"]}.items():
        table = pd.read_csv(folder / f"{name}.csv", dtype="str")
        if table.duplicated(key).any():
            raise ValueError(f"{name}.csv: {table[table.duplicated(key)].iloc[0][key].tolist()} is there twice")
    offers = pd.read_csv(folder / "offers.csv", dtype="str").sort_values("start")
    if (offers["start"] < offers["stop"].shift()).any():
        raise ValueError("offers.csv: two offers on the same day")


def tidy(tables: dict[str, pd.DataFrame]) -> dict[str, pd.DataFrame]:
    """The same columns, types and order for all, and a key that points at one row. After this they can be compared."""
    done = {}
    for name, (columns, keys) in TABLES.items():
        table = tables[name][columns]
        if table.isna().any(axis=None):
            raise ValueError(f"{name}: a value is missing")
        if table.duplicated(columns[:keys]).any():
            raise ValueError(f"{name}: {columns[:keys]} is there more than once")
        kinds = {c: "str" if c in ("fact", "month", "region", "sku", "shop", "first") else "int64" for c in columns}
        done[name] = table.astype(kinds).sort_values(columns[:keys], ignore_index=True)
    facts = done["facts"].set_index("fact")["value"]
    kept = facts["rows"] - facts["sent twice"] - facts["outside the year"] - facts["no price"]
    if kept != done["monthly"]["orders"].sum():
        raise ValueError(f"{kept} orders should be in the report, and {done['monthly']['orders'].sum()} are")
    return done

# ----- with_pandas.py -----
"""The report in pandas."""
from pathlib import Path

import pandas as pd

from shape import HOURS, YEAR


def load(folder: Path) -> tuple[pd.DataFrame, pd.DataFrame, dict[str, int]]:
    """One row for each order of the year that has a price, one row for each shop, and what was left out."""
    sales = pd.read_parquet(folder / "sales", columns=["order_id", "at_utc", "shop", "sku", "qty", "customer"])
    prices = pd.read_csv(folder / "prices.csv", dtype={"sku": "str"}, parse_dates=["since"])
    offers = pd.read_csv(folder / "offers.csv", parse_dates=["start", "stop"])
    shops = pd.read_csv(folder / "shops.csv", parse_dates=["opened"])

    facts = {"rows": len(sales)}
    sales = sales.drop_duplicates("order_id")
    facts["sent twice"] = facts["rows"] - len(sales)
    sales["day"] = (sales["at_utc"] + pd.Timedelta(hours=HOURS)).dt.normalize()
    inside = (sales["day"] >= YEAR[0]) & (sales["day"] < YEAR[1])
    facts["outside the year"] = int((~inside).sum())

    t = sales[inside].sort_values("day")
    t = pd.merge_asof(t, prices.sort_values("since").rename(columns={"halalas": "price"}),
                      left_on="day", right_on="since", by="sku")
    facts["no price"] = int(t["price"].isna().sum())
    t = t.dropna(subset=["price"])

    days = pd.DataFrame({"day": pd.date_range(*YEAR, inclusive="left")})
    off = days.merge(offers, how="cross")
    off = off[(off["day"] >= off["start"]) & (off["day"] < off["stop"])].set_index("day")["percent"]
    percent = t["day"].map(off).fillna(0).astype("int64")
    t["halalas"] = t["price"].astype("int64") * (100 - percent) // 100 * t["qty"]     # round one piece, then multiply

    t = t.merge(shops[["shop", "region"]], on="shop", how="left", validate="many_to_one")
    t["month"] = t["day"].map(days.set_index("day", drop=False)["day"].dt.strftime("%Y-%m"))   # 365 texts, not a million
    facts["no customer"] = int(t["customer"].isna().sum())
    return t, shops, facts


def monthly(t: pd.DataFrame) -> pd.DataFrame:
    return t.groupby(["month", "region"], as_index=False).agg(
        orders=("order_id", "size"), units=("qty", "sum"), halalas=("halalas", "sum"))


def top(t: pd.DataFrame, n: int = 3) -> pd.DataFrame:
    totals = t.groupby(["region", "sku"], as_index=False)["halalas"].sum()
    totals = totals.sort_values(["region", "halalas", "sku"], ascending=[True, False, True])
    totals["place"] = totals.groupby("region").cumcount() + 1
    return totals[totals["place"] <= n]


def quiet(t: pd.DataFrame, shops: pd.DataFrame) -> pd.DataFrame:
    """Days without an order since the shop opened: how many, and the longest stretch."""
    days = pd.DataFrame({"day": pd.date_range(*YEAR, inclusive="left")})
    all_days = shops[["shop", "opened"]].merge(days, how="cross")
    all_days = all_days[all_days["day"] >= all_days["opened"]]
    sold = t[["shop", "day"]].drop_duplicates().assign(sold=1)
    all_days = all_days.merge(sold, on=["shop", "day"], how="left").sort_values(["shop", "day"])
    all_days["empty"] = all_days["sold"].isna().astype("int64")
    all_days["stretch"] = all_days.groupby("shop")["sold"].transform(lambda s: s.notna().cumsum())
    lengths = all_days.groupby(["shop", "stretch"], as_index=False)["empty"].sum()
    return lengths.groupby("shop", as_index=False).agg(empty_days=("empty", "sum"), longest=("empty", "max"))


def cohorts(t: pd.DataFrame) -> pd.DataFrame:
    known = t.dropna(subset=["customer"])[["customer", "day"]]
    number = known["day"].dt.year * 12 + known["day"].dt.month - 1
    first = number.groupby(known["customer"]).transform("min")
    seen = pd.DataFrame({"customer": known["customer"], "n": first, "age": number - first}).drop_duplicates()
    table = seen.groupby(["n", "age"], as_index=False).agg(customers=("customer", "size"))
    return table.assign(first=[f"{n // 12}-{n % 12 + 1:02}" for n in table["n"]])


def report(folder: Path) -> dict[str, pd.DataFrame]:
    t, shops, facts = load(folder)
    facts["halalas"] = int(t["halalas"].sum())
    return {"facts": pd.DataFrame(facts.items(), columns=["fact", "value"]), "monthly": monthly(t), "top": top(t),
            "quiet": quiet(t, shops), "cohorts": cohorts(t)}

# ----- with_polars.py -----
"""The same report in Polars. Nothing is read before the first collect()."""
from datetime import date
from pathlib import Path

import pandas as pd
import polars as pl

from shape import HOURS, YEAR

START, END = (date.fromisoformat(d) for d in YEAR)
DAYS = pl.select(day=pl.date_range(START, END, closed="left"))


def load(folder: Path) -> tuple[pl.DataFrame, pl.DataFrame, dict[str, int]]:
    """One row for each order of the year that has a price, one row for each shop, and what was left out."""
    sales = (pl.scan_parquet(folder / "sales" / "**" / "*.parquet", hive_partitioning=False)
             .select("order_id", "at_utc", "shop", "sku", "qty", "customer"))
    dated = sales.unique("order_id").with_columns(day=pl.col("at_utc").dt.offset_by(f"{HOURS}h").dt.date())
    prices = pl.read_csv(folder / "prices.csv", schema_overrides={"sku": pl.String}, try_parse_dates=True)
    offers = pl.read_csv(folder / "offers.csv", try_parse_dates=True)
    shops = pl.read_csv(folder / "shops.csv", try_parse_dates=True)

    off = (DAYS.join(offers, how="cross")
           .filter(pl.col("day") >= pl.col("start"), pl.col("day") < pl.col("stop")).select("day", "percent"))
    inside = pl.col("day").is_between(START, END, closed="left")
    t = (dated.filter(inside).sort("day")
         .join_asof(prices.lazy().sort("since").rename({"halalas": "price"}), left_on="day", right_on="since", by="sku",
                    check_sortedness=False)                            # both were sorted one line above
         .join(off.lazy(), on="day", how="left", validate="m:1")
         .join(shops.lazy().select("shop", "region"), on="shop", how="left", validate="m:1")
         .with_columns(halalas=pl.col("price") * (100 - pl.col("percent").fill_null(0)) // 100 * pl.col("qty"),
                       month=pl.col("day").dt.strftime("%Y-%m"))
         .select("order_id", "day", "month", "shop", "region", "sku", "qty", "customer", "halalas"))
    rows, unique, found = pl.collect_all([sales.select(pl.len()), dated.select(pl.len(), inside.sum().alias("in")), t])
    kept = found.drop_nulls("halalas")
    facts = {"rows": rows.item(), "sent twice": rows.item() - unique["len"].item(),
             "outside the year": unique["len"].item() - unique["in"].item(), "no price": found.height - kept.height,
             "no customer": kept["customer"].null_count(), "halalas": kept["halalas"].sum()}
    return kept, shops, facts


def quiet(t: pl.DataFrame, shops: pl.DataFrame) -> pl.DataFrame:
    sold = t.select("shop", "day").unique().with_columns(sold=pl.lit(1))
    all_days = (shops.select("shop", "opened").join(DAYS, how="cross").filter(pl.col("day") >= pl.col("opened"))
                .join(sold, on=["shop", "day"], how="left").sort("shop", "day")
                .with_columns(stretch=pl.col("sold").is_not_null().cum_sum().over("shop"), empty=pl.col("sold").is_null()))
    return (all_days.group_by("shop", "stretch").agg(pl.col("empty").sum())
            .group_by("shop").agg(empty_days=pl.col("empty").sum(), longest=pl.col("empty").max()))


def cohorts(t: pl.DataFrame) -> pl.DataFrame:
    n = pl.col("day").dt.year() * 12 + pl.col("day").dt.month().cast(pl.Int32) - 1
    return (t.drop_nulls("customer").select("customer", n=n).unique()
            .with_columns(start=pl.col("n").min().over("customer"))
            .group_by("start", age=pl.col("n") - pl.col("start")).agg(customers=pl.len())
            .with_columns(first=pl.format("{}-{}", pl.col("start") // 12,
                                          (pl.col("start") % 12 + 1).cast(pl.String).str.zfill(2))))


def report(folder: Path) -> dict[str, pd.DataFrame]:
    t, shops, facts = load(folder)
    tables = {
        "monthly": t.group_by("month", "region").agg(
            orders=pl.len(), units=pl.col("qty").sum(), halalas=pl.col("halalas").sum()),
        "top": (t.group_by("region", "sku").agg(pl.col("halalas").sum())
                .sort("region", "halalas", "sku", descending=[False, True, False])
                .with_columns(place=pl.int_range(1, pl.len() + 1).over("region")).filter(pl.col("place") <= 3)),
        "quiet": quiet(t, shops), "cohorts": cohorts(t)}
    done = {name: pd.DataFrame(table.to_dict(as_series=False)) for name, table in tables.items()}
    return done | {"facts": pd.DataFrame(facts.items(), columns=["fact", "value"])}

# ----- with_duckdb.py -----
"""The same report in SQL, asked of the files directly."""
from pathlib import Path

import duckdb
import pandas as pd

from shape import HOURS, YEAR

LOAD = f"""
create view raw as select order_id, at_utc, shop, sku, qty, customer
    from read_parquet(getvariable('data') || '/sales/*/*.parquet', hive_partitioning = false);
create view prices as from read_csv(getvariable('data') || '/prices.csv', types = {{'sku': 'varchar'}});
create view offers as from read_csv(getvariable('data') || '/offers.csv');
create view shops  as from read_csv(getvariable('data') || '/shops.csv');
create view days   as select unnest(range(date '{YEAR[0]}', date '{YEAR[1]}', interval 1 day))::date as day;

create table dated as
    select *, (at_utc + interval {HOURS} hour)::date as day from raw
    qualify row_number() over (partition by order_id) = 1;

create table found as
    select s.*, r.region, strftime(s.day, '%Y-%m') as month,
           p.halalas * (100 - coalesce(o.percent, 0)) // 100 * s.qty as halalas
    from dated s
    asof left join prices p on s.sku = p.sku and s.day >= p.since
    left join offers o on s.day >= o.start and s.day < o.stop
    left join shops r on s.shop = r.shop
    where s.day >= '{YEAR[0]}' and s.day < '{YEAR[1]}';

create view t as from found where halalas is not null;
"""

TABLES = {
    "facts": """
        select unnest(['rows', 'sent twice', 'outside the year', 'no price', 'no customer', 'halalas']) as fact,
               unnest([n, n - u, u - f, f - k, k - c, h]) as value
        from (select count(*) n from raw), (select count(*) u from dated), (select count(*) f from found),
             (select count(*) k, count(customer) c, sum(halalas) h from t)""",
    "monthly": """
        select month, region, count(*) as orders, sum(qty) as units, sum(halalas) as halalas from t group by all""",
    "top": """
        select region, sku, sum(halalas) as halalas,
               row_number() over (partition by region order by sum(halalas) desc, sku) as place
        from t group by region, sku qualify place <= 3""",
    "quiet": """
        with all_days as (
            select s.shop, d.day, x.shop is null as empty
            from shops s join days d on d.day >= s.opened
            left join (select distinct shop, day from t) x on x.shop = s.shop and x.day = d.day),
        stretches as (
            select shop, empty, count(*) filter (not empty) over (partition by shop order by day) as stretch from all_days),
        lengths as (select shop, stretch, count(*) filter (empty) as days from stretches group by all)
        select shop, sum(days) as empty_days, max(days) as longest from lengths group by shop""",
    "cohorts": """
        with seen as (select distinct customer, date_trunc('month', day) as month from t where customer is not null),
        aged as (select customer, month, min(month) over (partition by customer) as start from seen)
        select strftime(start, '%Y-%m') as first, date_diff('month', start, month) as age, count(*) as customers
        from aged group by all""",
}


def report(folder: Path) -> dict[str, pd.DataFrame]:
    with duckdb.connect() as con:
        con.execute("set variable data = ?", [folder.as_posix()]).fetchall()
        for part in LOAD.split(";"):
            if part.strip():
                con.execute(part).fetchall()
        return {name: con.sql(question).df() for name, question in TABLES.items()}

# ----- engine.py -----
"""The sales report of a year.
    python engine.py pandas|polars|duckdb     prints the report, and writes its tables to out/
    python engine.py compare [--times]        runs all three, and compares every row"""
import argparse
import sys
from importlib import import_module
from pathlib import Path
from time import perf_counter

import pandas as pd

from shape import TABLES, check_rules, tidy

ENGINES = ("pandas", "polars", "duckdb")


def run(engine: str, folder: Path) -> dict[str, pd.DataFrame]:
    check_rules(folder)
    return tidy(import_module(f"with_{engine}").report(folder))


def show(tables: dict[str, pd.DataFrame]) -> None:
    facts = tables["facts"].set_index("fact")["value"]
    for name, value in facts.items():
        print(f"{name:<18}{value / 100:>16,.2f} SAR" if name == "halalas" else f"{name:<18}{value:>16,}")
    monthly = tables["monthly"].assign(sar=lambda t: (t["halalas"] / 100).round().astype("int64"))
    print("\\n" + monthly.pivot(index="month", columns="region", values="sar").rename_axis(columns=None).to_string())
    print("\\nthe best items:")
    for region, best in tables["top"].groupby("region"):
        print(f"  {region:<9}" + ", ".join(best["sku"]))
    quiet = tables["quiet"].query("empty_days > 0").sort_values(["longest", "shop"], ascending=[False, True])
    print("\\ndays without an order:")
    for row in quiet.itertuples():
        print(f"  {row.shop}: {row.empty_days}, at most {row.longest} together")
    cohorts = tables["cohorts"].pivot(index="first", columns="age", values="customers")
    share = (cohorts.div(cohorts[0], axis=0) * 100).round().astype("Int64")
    print("\\nwho came back, in per cent (the first six months):")
    print(share.iloc[:6, 1:7].rename_axis(columns=None).to_string())


def differences(one: dict[str, pd.DataFrame], other: dict[str, pd.DataFrame]) -> list[str]:
    """What is not the same, with the key of the first row that differs."""
    found = []
    for name, (columns, keys) in TABLES.items():
        both = one[name].merge(other[name], on=columns, how="outer", indicator=True)
        odd = both[both["_merge"] != "both"]
        if len(odd):
            found.append(f"{name}: {len(odd)} rows, the first at {odd.iloc[0][columns[:keys]].tolist()}")
    return found


def compare(folder: Path, times: bool = False) -> int:
    results = {}
    for engine in ENGINES:
        start = perf_counter()
        results[engine] = run(engine, folder)
        if times:
            print(f"{engine:<8}{perf_counter() - start:>7.2f} s", file=sys.stderr)
    code = 0
    for engine in ENGINES[1:]:
        found = differences(results["pandas"], results[engine])
        rows = sum(map(len, results[engine].values()))
        print(f"pandas and {engine}:", "; ".join(found) if found else f"all {rows} rows are the same")
        code = code or int(bool(found))
    return code


def main() -> int:
    parser = argparse.ArgumentParser(description="The sales report of a year.")
    parser.add_argument("engine", choices=[*ENGINES, "compare"])
    parser.add_argument("--data", type=Path, default=Path("data"))
    parser.add_argument("--out", type=Path, default=Path("out"))
    parser.add_argument("--times", action="store_true", help="with compare: print how long each one took")
    args = parser.parse_args()
    if args.engine == "compare":
        return compare(args.data, args.times)
    tables = run(args.engine, args.data)
    args.out.mkdir(exist_ok=True)
    for name, table in tables.items():
        table.to_parquet(args.out / f"{name}.parquet", index=False)
    show(tables)
    return 0


if __name__ == "__main__":
    sys.exit(main())

# ----- tests/test_report.py -----
"""Small tables with answers worked out by hand. Every test runs on all three engines."""
from pathlib import Path

import numpy as np
import pandas as pd
import pytest

from engine import ENGINES, compare, differences, run

SHOPS = "shop,region,opened\\nS1,Riyadh,2026-01-01\\nS2,Makkah,2026-12-28\\n"
OFFERS = "offer,percent,start,stop\\nSPRING,15,2026-03-10,2026-03-12\\n"
PRICES = "sku,since,halalas\\n0007,2026-01-01,1001\\n0007,2026-06-01,2000\\n0008,2026-02-01,500\\n"
engines = pytest.mark.parametrize("engine", ENGINES)


def write(folder: Path, orders: list[tuple], offers: str = OFFERS, prices: str = PRICES) -> Path:
    """orders: (order_id, at_utc, shop, sku, qty, customer). Each month gets its own folder."""
    for name, text in {"shops": SHOPS, "offers": offers, "prices": prices}.items():
        (folder / f"{name}.csv").write_text(text, encoding="utf-8")
    sales = pd.DataFrame(orders, columns=["order_id", "at_utc", "shop", "sku", "qty", "customer"])
    sales = sales.astype({"at_utc": "datetime64[us]", "customer": "str"})
    for number, (month, part) in enumerate(sales.groupby(sales["at_utc"].dt.strftime("%Y-%m"))):
        place = folder / "sales" / f"month={month}"
        place.mkdir(parents=True)
        part.to_parquet(place / f"part-{number}.parquet", index=False)
    return folder


def facts(tables: dict[str, pd.DataFrame]) -> dict[str, int]:
    return dict(tables["facts"].itertuples(index=False, name=None))


def rows(tables: dict[str, pd.DataFrame], name: str) -> list[tuple]:
    return list(tables[name].itertuples(index=False, name=None))


@engines
def test_the_year_is_the_year_of_riyadh(tmp_path, engine):
    got = run(engine, write(tmp_path, [
        (1, "2025-12-31 20:59", "S1", "0007", 1, "A"),      # 23:59 on the last day of 2025
        (2, "2025-12-31 21:00", "S1", "0007", 1, "A"),      # midnight: the first minute of 2026
        (3, "2026-01-31 21:00", "S1", "0007", 1, "A"),      # already February
        (4, "2026-12-31 20:59", "S1", "0007", 1, "A"),
        (5, "2026-12-31 21:00", "S1", "0007", 1, "A"),      # 2027
    ]))
    assert facts(got)["outside the year"] == 2
    assert [row[0] for row in rows(got, "monthly")] == ["2026-01", "2026-02", "2026-12"]


@engines
def test_an_order_that_was_sent_twice_counts_once_and_long_numbers_stay_apart(tmp_path, engine):
    big = 9_007_199_254_740_993                             # as a float this is the same number as the one before it
    got = run(engine, write(tmp_path, [
        (big, "2026-01-05 10:00", "S1", "0007", 1, "A"), (big, "2026-01-05 10:00", "S1", "0007", 1, "A"),
        (big - 1, "2026-01-05 10:00", "S1", "0007", 1, "A")]))
    assert facts(got)["sent twice"] == 1
    assert rows(got, "monthly") == [("2026-01", "Riyadh", 2, 2, 2002)]


@engines
def test_the_price_of_that_day(tmp_path, engine):
    got = run(engine, write(tmp_path, [
        (1, "2026-05-31 20:59", "S1", "0007", 1, "A"),      # 31 May: the old price
        (2, "2026-05-31 21:00", "S1", "0007", 1, "A"),      # 1 June: the new one, from its first minute
        (3, "2026-01-05 10:00", "S1", "0008", 1, "A"),      # sold before it had a price
        (4, "2026-01-05 10:00", "S1", "0099", 1, "A"),      # an item that nobody knows
    ]))
    assert facts(got)["no price"] == 2
    assert [row[-1] for row in rows(got, "monthly")] == [1001, 2000]


@engines
def test_an_offer_is_rounded_for_one_piece_and_ends_before_its_last_day(tmp_path, engine):
    got = run(engine, write(tmp_path, [
        (1, "2026-03-10 09:00", "S1", "0007", 3, "A"),      # 85% of 1001 is 850.85, so 850 for each of the three
        (2, "2026-03-12 09:00", "S1", "0007", 1, "A"),      # the offer has ended
    ]))
    assert facts(got)["halalas"] == 3 * 850 + 1001


@engines
def test_what_came_back_is_taken_off_with_the_same_rounding(tmp_path, engine):
    got = run(engine, write(tmp_path, [
        (1, "2026-03-10 09:00", "S1", "0007", 1, "A"), (2, "2026-03-11 09:00", "S1", "0007", -1, "A")]))
    assert rows(got, "monthly") == [("2026-03", "Riyadh", 2, 0, 0)]


@engines
def test_the_best_three_and_what_happens_in_a_tie(tmp_path, engine):
    prices = "sku,since,halalas\\n" + "".join(f"{sku},2026-01-01,{h}\\n" for sku, h in
                                             [("0004", 100), ("0003", 100), ("0002", 100), ("0001", 50), ("0009", 900)])
    got = run(engine, write(tmp_path, [(n, "2026-01-05 10:00", "S1", sku, 1, "A") for n, sku in
                                       enumerate(["0004", "0003", "0002", "0001", "0009"])], prices=prices))
    assert [row[1:3] for row in rows(got, "top")] == [(1, "0009"), (2, "0002"), (3, "0003")]


@engines
def test_quiet_days_start_when_the_shop_opens(tmp_path, engine):
    got = run(engine, write(tmp_path, [                     # S2 opened on the 28th, and has four days in this year
        (1, "2026-12-29 10:00", "S2", "0007", 1, "A"), (2, "2026-12-29 11:00", "S2", "0007", 1, "A"),
        (3, "2026-01-01 10:00", "S1", "0007", 1, "A"), (4, "2026-01-11 10:00", "S1", "0007", 1, "A")]))
    assert rows(got, "quiet") == [("S1", 363, 354), ("S2", 3, 2)]


@engines
def test_who_came_back(tmp_path, engine):
    got = run(engine, write(tmp_path, [
        (1, "2026-01-05 10:00", "S1", "0007", 1, "A"), (2, "2026-01-06 10:00", "S1", "0007", 1, "A"),
        (3, "2026-03-05 10:00", "S1", "0007", 1, "A"), (4, "2026-01-07 10:00", "S1", "0007", 1, "B"),
        (5, "2026-12-07 10:00", "S1", "0007", 1, "C"), (6, "2026-12-07 10:00", "S1", "0007", 1, None)]))
    assert rows(got, "cohorts") == [("2026-01", 0, 2), ("2026-01", 2, 1), ("2026-12", 0, 1)]
    assert facts(got)["no customer"] == 1


@engines
@pytest.mark.parametrize("change, message", [
    ({"offers": OFFERS + "EXTRA,5,2026-03-11,2026-03-20\\n"}, "two offers on the same day"),
    ({"prices": PRICES + "0007,2026-06-01,2100\\n"}, r"prices.csv: \\['0007', '2026-06-01'\\] is there twice"),
])
def test_rules_with_two_answers_stop_the_report(tmp_path, engine, change, message):
    with pytest.raises(ValueError, match=message):
        run(engine, write(tmp_path, [(1, "2026-03-11 09:00", "S1", "0007", 1, "A")], **change))


@engines
def test_a_shop_that_is_not_in_the_list_stops_the_report(tmp_path, engine):
    with pytest.raises(ValueError):
        run(engine, write(tmp_path, [(1, "2026-03-11 09:00", "S9", "0007", 1, "A"),
                                     (2, "2026-03-11 09:00", "S1", "0007", 1, "A")]))


@pytest.mark.parametrize("seed", range(8))
def test_the_three_agree_on_made_up_orders(tmp_path, seed, capsys):
    rng = np.random.default_rng(seed)
    n = 400
    minutes = rng.integers(-600, 366 * 24 * 60, n)
    orders = [(int(rng.integers(0, 300)), None, None, None, None, None) for _ in range(n)]
    known = {}                                              # the same number is always the same order
    for (number, *_), minute in zip(orders, minutes):
        known.setdefault(number, (
            number, pd.Timestamp("2025-12-31 21:00") + pd.Timedelta(minutes=int(minute)), str(rng.choice(["S1", "S2"])),
            str(rng.choice(["0007", "0008", "0099"], p=[.5, .4, .1])), int(rng.integers(-2, 5)),
            None if rng.random() < .1 else f"C{rng.integers(0, 40)}"))
    folder = write(tmp_path, [known[number] for number, *_ in orders])
    assert compare(folder) == 0, capsys.readouterr().out


def test_a_difference_is_found_and_named(tmp_path):
    one = run("pandas", write(tmp_path, [(1, "2026-03-11 09:00", "S1", "0007", 1, "A")]))
    other = {name: table.copy() for name, table in one.items()}
    assert differences(one, other) == []
    other["monthly"].loc[0, "halalas"] += 1
    assert differences(one, other) == ["monthly: 2 rows, the first at ['2026-03', 'Riyadh']"]


def test_compare_ends_with_1_when_one_engine_says_something_else(tmp_path, monkeypatch, capsys):
    folder = write(tmp_path, [(1, "2026-03-11 09:00", "S1", "0007", 1, "A")])

    def one_is_wrong(engine: str, place: Path) -> dict[str, pd.DataFrame]:
        tables = run(engine, place)
        if engine == "polars":
            tables["quiet"].loc[0, "longest"] += 1
        return tables

    monkeypatch.setattr("engine.run", one_is_wrong)
    assert compare(folder) == 1
    assert "pandas and polars: quiet: 2 rows, the first at ['S1']" in capsys.readouterr().out`,
  pitfalls: [
    B('جمعت بتوقيت UTC. المجموع السنوي صحيح تقريباً، لكن مبيعات الساعات الثلاث بعد منتصف كل ليلة ذهبت إلى اليوم السابق. ولاحظها مدير فرع واحد، لأن تقرير صندوقه لا يطابق تقريرك.', 'You added it up in UTC. The total of the year is nearly right, but the sales of the three hours after each midnight went to the day before. A single shop manager noticed, because the report of the till did not match yours.'),
    B('قارنت المجموع الكلي وحده بين الأداتين، فتطابق. وكان هناك شهران فيهما فرق متعاكس. قارن كل صف، ثم ابتسم.', 'You compared only the grand total of the two tools, and it was the same. In two of the months there was a difference, one up and one down. Compare every row, and then smile.'),
    B('حذفت الطلبات التي بلا سعر بـ `dropna` ولم تقل لأحد. بعد شهر سألك المحاسب عن 659 طلباً. ما تستبعده جزء من التقرير، فاكتب عدده فيه.', 'You dropped the orders without a price with a `dropna`, and told nobody. A month later the accountant asked you about 659 orders. What you leave out is a part of the report, so write the number into it.'),
    B('حسبت الأيام الهادئة من أول يناير لكل فرع. فظهر الفرع الذي افتُتح في سبتمبر بأكثر من 250 يوماً بلا بيع، وسُئل مديره لماذا. التقويم يبدأ يوم الافتتاح.', 'You counted the quiet days from the first of January for every shop. The one that opened in September showed more than 250 days without a sale, and its manager was asked why. The calendar begins on the day of the opening.')
  ],
  test: [
    T(B('ماذا يطبع هذا؟\n\n```\na = pd.Series([10, 20], index=["Riyadh", "Jeddah"])\nb = pd.Series([1, 2], index=["Jeddah", "Riyadh"])\nprint((a + b)["Riyadh"])\n```', 'What does this print?\n\n```\na = pd.Series([10, 20], index=["Riyadh", "Jeddah"])\nb = pd.Series([1, 2], index=["Jeddah", "Riyadh"])\nprint((a + b)["Riyadh"])\n```'), ['12'], B('يلتقي الصفان بالاسم لا بالمكان: 10 مع 2، لأن الاثنين اسمهما Riyadh.', 'The rows meet by their name, not by their place: 10 with 2, since both are called Riyadh.'), null, 'import pandas as pd\na = pd.Series([10, 20], index=["Riyadh", "Jeddah"])\nb = pd.Series([1, 2], index=["Jeddah", "Riyadh"])\nprint((a + b)["Riyadh"])'),
    Q(B('تريد أن تجعل كل كمية سالبة صفراً في الجدول نفسه. أي سطر يفعلها في pandas 3؟', 'You want each negative quantity in the table itself to become zero. Which line does it in pandas 3?'), ['`df.loc[df["qty"] < 0, "qty"] = 0`', '`df[df["qty"] < 0]["qty"] = 0`', '`df["qty"][df["qty"] < 0] = 0`', '`df.query("qty < 0")["qty"] = 0`'], B('خطوة واحدة على الجدول نفسه. أما البقية فتكتب في نسخة تختفي بعد السطر.', 'It is a single step on the table itself. The others write into a copy that is gone after the line.')),
    Q(B('مجموع التقرير حسب المدينة أقل من مجموع الجدول. ولا خطأ. ما أول ما تفحصه؟', 'The total of the report by city is below the total of the table, without an error. What do you check first?'), [B('صفوفاً بلا مدينة', 'Rows without a city'), B('مدينة مكررة في القائمة', 'A city that is in the list twice'), B('ترتيب الصفوف', 'The order of the rows'), B('أسماء مدن طويلة', 'Long city names')], B('تحذف groupby المفاتيح الناقصة بصمت، ومع dropna=False تظهر في سطر وحدها.', 'A groupby silently drops the missing keys, and with dropna=False they show up in a line of their own.')),
    T(B('ماذا يطبع هذا؟\n\n```\ns = pd.Series([1, None, 3], dtype="Int64")\nprint((s > 1).sum())\n```', 'What does this print?\n\n```\ns = pd.Series([1, None, 3], dtype="Int64")\nprint((s > 1).sum())\n```'), ['1'], B('الثلاثة وحدها أكبر من واحد. والناقص يبقى <NA> في المقارنة، والجمع يتخطاه.', 'Only the three is above one. The missing one stays <NA> in the comparison, and the sum skips it.'), null, 'import pandas as pd\ns = pd.Series([1, None, 3], dtype="Int64")\nprint((s > 1).sum())'),
    Q(B('ما الذي تضمنه `validate="many_to_one"` في الدمج؟', 'What does a `validate="many_to_one"` in a merge make sure of?'), [B('لا مفتاح مكرر في الجدول الأيمن', 'No key is in the right table twice'), B('لكل صف في الأيسر شريك في الأيمن', 'Each row on the left finds a partner'), B('لا قيم ناقصة في الجدولين معاً', 'There are no missing values in either'), B('نوع المفتاح واحد في الجدولين', 'The key has the same type in both')], B('فلا يتكاثر أي صف. أما الصف الذي بلا شريك فاكشفه بـ indicator أو بعدّ الناقص.', 'So no row can multiply. A row without a partner is found with an indicator, or by counting what is missing.')),
    Q(B('`assert_frame_equal` فشلت، والجدولان يُطبعان متطابقين تماماً. ما السبب الأقرب؟', 'An `assert_frame_equal` failed, and the two tables look exactly the same when printed. What is the most likely reason?'), [B('نوع عمود أو أسماء الصفوف', 'The type of a column, or the index'), B('عدد الصفوف مختلف بين الجدولين', 'They have different numbers of rows'), B('الدالة لا تقارن إلا الأعداد الصحيحة', 'It compares only whole numbers'), B('الجدولان أكبر من أن يُقارنا هكذا', 'They are too large for it')], B('مثل str مقابل object، أو 0 و1 و2 مقابل 5 و7 و9. اقرأ الرسالة، ففيها موضع الفرق.', 'Like a str against an object, or 0, 1, 2 against 5, 7, 9. Read the message, it says where the difference is.')),
    T(B('ماذا يطبع هذا؟\n\n```\nprint(int(float(9007199254740993)))\n```', 'What does this print?\n\n```\nprint(int(float(9007199254740993)))\n```'), ['9007199254740992'], B('فوق 2**53 لا يتسع float لكل عدد صحيح. فأرقام الطلبات الطويلة لا تمر به أبداً.', 'Above 2**53 a float has no room for every whole number. So long order numbers must never go through one.'), null, 'print(int(float(9007199254740993)))'),
    Q(B('بعد دمج `how="left"` صار عمود الكمية من `int64` إلى `float64`. لماذا؟', 'After a merge with `how="left"`, the quantity went from `int64` to `float64`. Why?'), [B('بعض الصفوف لم تجد شريكاً', 'Some rows found no partner'), B('الدمج يحوّل كل عدد دائماً', 'A merge always converts numbers'), B('الأعداد كانت أكبر مما يتسع له النوع', 'The numbers were too large'), B('المفتاح كان نصاً في الجدولين', 'The key was a text in both')], B('مكان الناقص يحتاج إلى NaN، وهي عدد عشري. عدّ الناقص أولاً، ثم اختر Int64 أو أصلح الدمج.', 'The gap needs a NaN, and that is a decimal number. Count the missing ones first, and then choose an Int64, or repair the merge.')),

    Q(B('طلبات قائمة أصنافها فارغة اختفت من الجدول. من فعل ذلك؟', 'Orders whose list of items was empty are gone from the table. What did that?'), ['`json_normalize(data, record_path="items")`', '`df.explode("items")`', '`pd.json_normalize(data, max_level=1)`', '`df.set_index("order_id").explode("items")`'], B('تعطي صفاً لكل عنصر، فلا عنصر لا صف. أما explode في pandas فتُبقي صفاً فيه NaN.', 'It gives a row for each element, so no element means no row. An explode in pandas keeps a row with a NaN.')),
    Q(B('سعر جديد يسري من 1 يونيو، وطلب في 1 يونيو. أي سعر تعطيه `merge_asof` بإعداداتها الأصلية؟', 'A new price holds from 1 June, and there is an order on 1 June. Which price does a `merge_asof` give with its defaults?'), [B('السعر الجديد', 'The new price'), B('السعر القديم', 'The old price'), B('قيمة ناقصة NaN', 'A missing value'), B('صفين، لكل سعر صف', 'Two rows, one for each')], B('التاريخ المساوي مقبول. ولو أردت غيره تكتب allow_exact_matches=False.', 'An equal date counts. If you want it otherwise, write an allow_exact_matches=False.'), "import pandas as pd\no = pd.DataFrame({'d': pd.to_datetime(['2026-06-01'])})\np = pd.DataFrame({'d': pd.to_datetime(['2026-01-01', '2026-06-01']), 'price': ['old', 'new']})\nprint('The', pd.merge_asof(o, p, on='d')['price'][0], 'price')"),
    T(B('أكمل: لا تقبل قراءة أقدم من ساعة: ‏`pd.merge_asof(a, b, on="t", ____=pd.Timedelta("1h"))`', 'Complete it: do not accept a reading that is older than an hour: `pd.merge_asof(a, b, on="t", ____=pd.Timedelta("1h"))`'), ['tolerance'], B('وما لا يجد شريكاً في هذه المدة يأخذ قيمة ناقصة، لا قيمة قديمة.', 'What finds no partner within that time gets a missing value, and not an old one.')),
    Q(B('1000 طلب، دُمجت مع جدول العملاء `how="left"`، فخرج 1015 صفاً. ما السبب؟', '1000 orders were merged with the customers, `how="left"`, and 1015 rows came out. What is the reason?'), [B('عملاء مكررون في جدولهم', 'Customers listed twice'), B('طلبات بلا عميل', 'Orders without a customer'), B('عملاء بلا طلبات', 'Customers without any orders'), B('طلبات مكررة في الجدول الأصلي', 'Orders that were there twice')], B('كل طلب يأخذ صفاً لكل شريك يجده. والعميل الذي بلا طلبات لا يدخل مع left.', 'Each order gets a row for each partner that it finds. A customer without orders does not come in with a left.')),
    Q(B('للطلب دفعات كثيرة، وشحنات كثيرة. تريد مجموع كل منهما لكل طلب. كيف؟', 'An order has many payments and many shipments. You want the total of each for every order. How?'), [B('اجمع كلاً منهما وحده ثم ادمج', 'Add up each one alone, then merge'), B('ادمج الثلاثة ثم اجمع', 'Merge all three, then add up'), B('ادمج ثم احذف الصفوف المتشابهة', 'Merge, then drop the rows that look the same'), B('ادمج بـ `how="outer"` ثم اجمع', 'Merge with `how="outer"`, then add')], B('دفعتان وثلاث شحنات تعطي ستة صفوف بعد الدمج. وحذف المتشابه يحذف دفعتين متساويتين حقيقيتين.', 'Two payments and three shipments give six rows after a merge. And dropping what looks the same also drops two real payments of the same amount.')),
    T(B('أكمل: ضع صفراً في الخلايا الفارغة: ‏`df.pivot_table(index="city", columns="month", values="sar", aggfunc="sum", ____=0)`', 'Complete it: put a zero into the empty cells: `df.pivot_table(index="city", columns="month", values="sar", aggfunc="sum", ____=0)`'), ['fill_value'], B('والصفر هنا صحيح لأنه مجموع. أما في متوسط فالفراغ أصدق من الصفر.', 'A zero is right here, because it is a sum. For a mean, an empty cell is more honest than a zero.')),
    Q(B('لماذا نكتب الفترة: البداية داخلة، والنهاية خارجة؟', 'Why do we write a period with its start in it, and its end out of it?'), [B('التالية تبدأ حيث تنتهي هذه', 'The next one begins right there'), B('لأن pandas لا تقبل غير ذلك', 'pandas accepts nothing else'), B('كي يكون العرض أقصر بيوم', 'It makes the offer one day shorter'), B('لأن المقارنة بـ <= أبطأ', 'A comparison with <= is slower')], B('فلا يوم في الفترتين معاً، ولا دقيقة بينهما، وطول الفترة هو الفرق بين التاريخين.', 'So no day is in both, no minute falls between them, and the length is the difference of the two dates.')),
    Q(B('متى تتقاطع الفترتان a وb، والنهاية خارجة؟', 'When do the periods a and b overlap, if the end is out of it?'), ['`a.start < b.stop and b.start < a.stop`', '`a.start < b.start and a.stop < b.stop`', '`a.start == b.start or a.stop == b.stop`', '`a.stop < b.start or b.stop < a.start`'], B('كل منهما تبدأ قبل أن تنتهي الأخرى. والشرط الذي فيه a.stop < b.start هو عكسها: لا تلتقيان.', 'Each of them begins before the other one ends. The one with a.stop < b.start says the opposite: they do not meet.')),

    Q(B('في الجدول صف لكل يوم فيه بيع فقط. ماذا تجمع `rolling(7).sum()`؟', 'The table has a row only for days with a sale. What does a `rolling(7).sum()` add up?'), [B('آخر سبعة أيام فيها بيع', 'The last seven days that had a sale'), B('آخر سبعة أيام في التقويم', 'The last seven days of the calendar'), B('أسبوعاً يبدأ يوم الأحد', 'A week that begins on a Sunday'), B('سبعة أيام قبل اليوم الحالي', 'The seven days before the current one')], B('وقد تمتد على شهر. للأيام الحقيقية: rolling("7D")، أو تقويم كامل أولاً.', 'They can stretch over a month. For real days, use a rolling("7D"), or build the whole calendar first.')),
    T(B('ماذا يطبع هذا؟\n\n```\ns = pd.Series([1, 2, 3, 4])\nprint(int(s.rolling(3).sum().iloc[-1]))\n```', 'What does this print?\n\n```\ns = pd.Series([1, 2, 3, 4])\nprint(int(s.rolling(3).sum().iloc[-1]))\n```'), ['9'], B('آخر نافذة فيها 2 و3 و4. وأول نتيجتين NaN، لأن النافذة لم تمتلئ بعد.', 'The last window holds 2, 3 and 4. The first two results are NaN, because the window was not full yet.'), null, 'import pandas as pd\ns = pd.Series([1, 2, 3, 4])\nprint(int(s.rolling(3).sum().iloc[-1]))'),
    Q(B('رتبت المبيعات بالفرع ثم اليوم، وحسبت `df["sar"].rolling(7).mean()`. أين الخطأ؟', 'You sorted the sales by shop and then by day, and computed `df["sar"].rolling(7).mean()`. What is wrong?'), [B('النافذة تخلط فرعين', 'The window mixes two shops'), B('المتوسط لا يعمل على الأعداد الصحيحة', 'A mean does not work with whole numbers'), B('يجب الترتيب باليوم ثم الفرع', 'It has to be sorted by day, then by shop'), B('النافذة سبعة تحتاج إلى سبعة فروع على الأقل', 'A window of seven needs seven shops')], B('النافذة لا تعرف الفروع. اكتب groupby("shop") قبلها، فتبدأ من جديد مع كل فرع.', 'The window knows nothing of shops. Write a groupby("shop") before it, and it starts anew with each one.')),
    Q(B('كمّلت التقويم بـ `reindex`. أي عمود تملأ أيامه الجديدة بصفر؟', 'You completed the calendar with a `reindex`. In which column do the new days get a zero?'), [B('مبيعات فرع كان مفتوحاً', 'The sales of an open shop'), B('سعر الصنف في ذلك اليوم', 'The price of an item on that day'), B('المخزون في آخر اليوم', 'The stock at the end of the day'), B('درجة حرارة لم تُقرأ', 'A temperature that was not read')], B('لا صف يعني لا بيع، وهذا صفر حقيقي. السعر والمخزون يبقيان كآخر قيمة، والحرارة غير معروفة.', 'No row means no sale, and that is a real zero. Price and stock stay at their last value, and the temperature is not known.')),
    T(B('ماذا يطبع هذا؟\n\n```\nx = pd.Series([1, 1, 0, 1])\nprint(*x.ne(x.shift()).cumsum())\n```', 'What does this print?\n\n```\nx = pd.Series([1, 1, 0, 1])\nprint(*x.ne(x.shift()).cumsum())\n```'), ['1 1 2 3'], B('رقم جديد كلما تغيرت القيمة. فكل مجموعة متصلة تأخذ رقماً، وتعدها groupby.', 'A new number each time the value changes. So each stretch gets a number, and a groupby can count it.'), null, 'import pandas as pd\nx = pd.Series([1, 1, 0, 1])\nprint(*x.ne(x.shift()).cumsum())'),
    Q(B('في جدول الأفواج، آخر شهر فيه 12% والبقية نحو 60%. اليوم هو الثالث من الشهر. ماذا تقول للمدير؟', 'In the cohort table the last month shows 12%, and the others about 60%. Today is the third of the month. What do you tell the manager?'), [B('الشهر لم ينتهِ، فلا تقارنه', 'The month is not over yet'), B('العملاء بدؤوا يتركوننا', 'The customers have begun to leave us'), B('في الحساب خطأ، والرقم يجب أن يكون 60%', 'The sum is wrong, it has to be 60%'), B('الفوج الأخير أصغر من غيره', 'The last cohort is smaller than the others')], B('ثلاثة أيام لا تُقارن بثلاثين. احذف الشهر الناقص من الجدول، أو ضع عليه علامة.', 'Three days cannot be compared with thirty. Leave the unfinished month out of the table, or mark it.')),
    Q(B('على ماذا تقسم لتحصل على نسبة من عاد في الشهر الثالث؟', 'By what do you divide to get the share of those who came back in the third month?'), [B('عدد الفوج كله', 'The size of the whole cohort'), B('من عادوا في الشهر الثاني', 'Those who came back in the second month'), B('كل عملاء الشهر الثالث', 'All the customers of the third month'), B('كل العملاء منذ البداية', 'All customers since the beginning')], B('السؤال: من كل مئة بدؤوا معاً، كم بقي؟ فالمقام ثابت في الصف كله.', 'The question is: of each hundred who began together, how many are left? So the number below the line is the same in the whole row.')),
    O(B('رتّب خطوات جدول الأفواج.', 'Put the steps of the cohort table in order.'), [B('احذف الطلبات التي بلا عميل', 'Drop the orders without a customer'), B('أول شهر شراء لكل عميل', 'The first month of a purchase, for each customer'), B('عمر كل طلب بالأشهر', 'The age of each order, in months'), B('عميل واحد مرة واحدة في كل عمر', 'Each customer once for each age'), B('اقسم على عمود العمر صفر', 'Divide by the column of age zero')], B('العد قبل حذف المكرر يعدّ الطلبات لا العملاء، فتخرج نسب فوق 100%.', 'Counting before the doubles are gone counts orders and not customers, and gives shares above 100%.')),

    Q(B('قاس `cProfile` التقرير: 8 ثوان، منها 5.4 في سطر واحد. ماذا تفعل؟', 'A `cProfile` of the report says: 8 seconds, 5.4 of them in a single line. What do you do?'), [B('أغيّر ذلك السطر وأقيس ثانية', 'Change that line, and measure again'), B('أنقل التقرير كله إلى Polars', 'Move the whole report to Polars'), B('أشغّل التقرير على خيوط كثيرة', 'Run the report on many threads'), B('أغيّر أنواع كل الأعمدة أولاً', 'Change the types of all columns first')], B('تغيير واحد في مكانه. وبعد القياس الثاني قد يكون الأبطأ سطراً آخر، أو لا تحتاج إلى المزيد.', 'One change, in the right place. After the second measurement the slowest may be another line, or you may need no more.')),
    Q(B('مليون صف، فيها 365 يوماً مختلفاً، و`dt.strftime` بطيئة. ما الإصلاح؟', 'A million rows with 365 different days, and the `dt.strftime` is slow. What is the remedy?'), [B('اكتب نص كل يوم مرة، ثم `map`', 'One text for each day, then a `map`'), B('استعمل `apply` مع `strftime`', 'Use an `apply` with a `strftime`'), B('حوّل العمود إلى `category` بعد الكتابة', 'Turn the column into a `category` afterwards'), B('قسّم الجدول إلى عشر قطع', 'Split the table into ten pieces')], B('العمل الغالي 365 مرة بدل مليون. والفكرة نفسها لكل دالة بطيئة على قيم تتكرر.', 'The expensive work happens 365 times and not a million. The same idea serves each slow function on values that repeat.')),
    Q(B('كميات بين -5 و300. ما أصغر نوع آمن؟', 'Quantities from -5 to 300. What is the smallest type that is safe?'), ['`int16`', '`int8`', '`uint8`', '`uint16`'], B('int8 تقف عند 127، والأنواع التي بلا إشارة لا تعرف السالب. واترك مكاناً للضرب بعد ذلك.', 'An int8 stops at 127, and the unsigned ones know no negative numbers. Leave some room for multiplying, too.')),
    T(B('ماذا يطبع هذا؟\n\n```\ns = pd.Series(["Abha", "Taif"], dtype="category")\nprint(s[s == "Abha"].value_counts()["Taif"])\n```', 'What does this print?\n\n```\ns = pd.Series(["Abha", "Taif"], dtype="category")\nprint(s[s == "Abha"].value_counts()["Taif"])\n```'), ['0'], B('الفلتر يحذف الصفوف ولا يحذف الفئات. فتظهر Taif بصفر، حتى تكتب cat.remove_unused_categories().', 'A filter removes the rows, and not the categories. So Taif shows up with a zero, until you write a cat.remove_unused_categories().'), null, 'import pandas as pd\ns = pd.Series(["Abha", "Taif"], dtype="category")\nprint(s[s == "Abha"].value_counts()["Taif"])'),
    Q(B('رقم الصنف `0007` بقي سليماً في Parquet، وصار 7 من CSV. لماذا؟', 'The item number `0007` stayed whole in Parquet, and became 7 from a CSV. Why?'), [B('Parquet يحفظ نوع كل عمود', 'Parquet stores the type of each column'), B('CSV يحذف الأصفار عند الكتابة', 'A CSV drops the zeros when it is written'), B('Parquet يحوّل كل شيء إلى نص', 'Parquet turns everything into text'), B('pandas تقرأ CSV بمحرك أقدم', 'pandas reads a CSV with an older engine')], B('في CSV كل شيء نص، والقارئ يخمّن. لهذا نكتب dtype={"sku": "str"} مع كل CSV.', 'In a CSV everything is text, and the reader guesses. That is why we write a dtype={"sku": "str"} for each CSV.')),
    Q(B('شُغّل العمل الليلي مرتين، فتضاعف شهر في مجلد Parquet المقسّم. ما الذي ينقص `to_parquet`؟', 'The nightly job ran twice, and a month doubled in the partitioned Parquet folder. What does the `to_parquet` lack?'), ['`existing_data_behavior="delete_matching"`', '`partition_cols=["month", "day", "run_id"]`', '`row_group_size=100_000, compression="zstd"`', '`index=False`'], B('يحذف القسم الذي يُكتب من جديد، ويترك بقية الأشهر. وبدونه يُضاف ملف بجانب القديم.', 'It deletes the part that is being written again, and leaves the other months. Without it, a file is added next to the old one.')),
    Q(B('لخّصت ملفاً ضخماً قطعة قطعة. أي رقم لا يصح أن تجمعه من القطع؟', 'You summed up a huge file piece by piece. Which number must not be added up from the pieces?'), [B('العملاء المختلفون', 'The different customers'), B('مجموع المبالغ', 'The sum of the amounts'), B('عدد الطلبات', 'The number of orders'), B('أكبر مبلغ في طلب واحد', 'The largest amount in one order')], B('العميل نفسه قد يظهر في قطعتين. احفظ الأسماء في مجموعة واحدة، أو دع DuckDB تعد.', 'The same customer may be in two pieces. Keep the names in a single set, or let DuckDB count.')),
    T(B('أكمل: اقرأ الملف قطعاً: ‏`for part in pd.read_csv(path, ____=100_000):`', 'Complete it: read the file in pieces: `for part in pd.read_csv(path, ____=100_000):`'), ['chunksize'], B('كل قطعة جدول عادي. لخّصها، واحتفظ بالملخص وحده، ثم اجمع الملخصات.', 'Each piece is an ordinary table. Sum it up, keep only the summary, and then add up the summaries.')),

    Q(B('ماذا تعطيك `pl.scan_parquet("sales/*.parquet")`؟', 'What does a `pl.scan_parquet("sales/*.parquet")` give you?'), [B('خطة، ولم يُقرأ أي صف بعد', 'A plan, and no row was read yet'), B('الجدول كله في الذاكرة', 'The whole table, in memory'), B('أول ألف صف للتجربة', 'The first thousand rows, to try'), B('قائمة بأسماء الملفات فقط', 'Only a list of the file names')], B('عند collect() ترى Polars الخطة كلها، فتقرأ الأعمدة والصفوف التي يحتاجها السؤال.', 'At the collect() Polars sees the whole plan, and reads the columns and rows that the question needs.')),
    Q(B('طلبات بلا بريد، وعملاء بلا بريد، ودمج بالبريد. من يجعلهم يلتقون؟', 'Orders without an e-mail, customers without an e-mail, and a join by e-mail. Which one lets them meet?'), [B('pandas وحدها', 'Only pandas'), B('DuckDB وحدها', 'Only DuckDB'), B('الثلاثة كلها', 'All three of them'), B('Polars وDuckDB', 'Polars and DuckDB')], B('في SQL الناقص لا يساوي الناقص، وPolars مثلها. وهذا أول فرق يظهر عند نقل تقرير.', 'In SQL a missing value is not equal to a missing one, and Polars does the same. It is the first difference to show when a report moves.')),
    T(B('أكمل: أضف عموداً في Polars: ‏`df.____(total=pl.col("qty") * pl.col("price"))`', 'Complete it: add a column in Polars: `df.____(total=pl.col("qty") * pl.col("price"))`'), ['with_columns'], B('وتعطي جدولاً جديداً، فاحفظ الناتج في متغير. الأصل لا يتغير أبداً.', 'It gives a new table, so keep the result in a variable. The old one never changes.')),
    T(B('أكمل سؤال DuckDB دون أن تعيد كتابة الأعمدة: ‏`select city, month, sum(sar) from t group by ____`', 'Complete the question for DuckDB without writing the columns again: `select city, month, sum(sar) from t group by ____`'), ['all'], B('تجمّع بكل عمود ليس داخل دالة تجميع. فلا تنسى عموداً حين تضيف واحداً.', 'It groups by each column that is not in an aggregate. So you do not forget one when you add another.')),
    Q(B('تقرير أسبوعي من 5000 صف، يعمل في خُمس ثانية بـ pandas. هل تنقله إلى Polars؟', 'A weekly report on 5000 rows takes a fifth of a second in pandas. Do you move it to Polars?'), [B('لا، فلا شيء نكسبه', 'No, there is nothing to gain'), B('نعم، لأن Polars أحدث', 'Yes, Polars is newer'), B('نعم، فالبيانات ستكبر يوماً', 'Yes, the data will grow one day'), B('نعم، لكن دون اختبارات', 'Yes, but without any tests')], B('النقل عمل ومخاطرة، والمكسب أجزاء من ثانية كل أسبوع. انقل حين يؤلمك الوقت أو الذاكرة.', 'A move is work and a risk, for a fraction of a second each week. Move when the time or the memory hurts.')),
    Q(B('محركان، والمجموع الكلي واحد. كيف تثبت أن التقريرين متطابقان؟', 'Two engines, and the same grand total. How do you prove that the reports are the same?'), [B('أقارن كل صف بمفتاحه', 'Compare every row'), B('المجموع الواحد يكفي', 'The same total is enough'), B('أقارن أول عشرة صفوف', 'Compare the first ten rows'), B('أقارن عدد الصفوف', 'Compare the number of rows')], B('فرقان متعاكسان يختفيان في المجموع. ادمج الجدولين outer مع indicator، واطبع أول صف مختلف.', 'Two opposite differences vanish in a total. Merge the tables as an outer with an indicator, and print the first row that differs.')),
    Q(B('المحركان يختلفان بهللة واحدة في بعض الصفوف. ما الإصلاح؟', 'The two engines differ by one halala in some of the rows. What is the remedy?'), [B('هللات صحيحة وتقريب واحد', 'Whole halalas, one rounding rule'), B('أقارن مع هامش ريال', 'Compare with a tolerance of one riyal'), B('أقرّب المجموع في النهاية فقط', 'Round only the total, at the end'), B('آخذ متوسط المحركين', 'Take the mean of the two')], B('الفرق يأتي من أعداد عشرية، أو من تقريب في مكانين مختلفين. والهامش يخفي أخطاء حقيقية.', 'The difference comes from decimal numbers, or from rounding in two different places. A tolerance hides real mistakes.')),
    O(B('رتّب خطة Polars الكسولة.', 'Put the lazy plan of Polars in order.'), ['`pl.scan_parquet(...)`', '`.filter(...)`', '`.group_by(...)`', '`.agg(...)`', '`.sort(...)`', '`.collect()`'], B('ولا يُقرأ شيء قبل آخر سطر. والترتيب ضروري، لأن التجميع لا يعد بترتيب.', 'Nothing is read before the last line. The sort is needed, because a group promises no order.')),

    Q(B('طلب وقته `2026-12-31 21:30` بتوقيت UTC. إلى أي يوم ينتمي في الرياض؟', 'An order has the time `2026-12-31 21:30` in UTC. To which day does it belong in Riyadh?'), ['2027-01-01', '2026-12-31', '2026-12-30', '2027-01-02'], B('الرياض تسبق UTC بثلاث ساعات طوال السنة، فالساعة هناك 00:30 من السنة الجديدة.', 'Riyadh is three hours ahead of UTC all year round, so it is 00:30 there, in the new year.'), "import pandas as pd\nprint((pd.Timestamp('2026-12-31 21:30') + pd.Timedelta(hours=3)).date())"),
    T(B('سعر القطعة 1001 هللة، وخصم 15%، وثلاث قطع. ماذا يطبع هذا؟\n\n```\nprint(1001 * 85 // 100 * 3)\n```', 'A piece costs 1001 halalas, less 15%, and there are three of them. What does this print?\n\n```\nprint(1001 * 85 // 100 * 3)\n```'), ['2550'], B('القطعة 850 بعد التقريب، ثم ضرب ثلاثة. ولو ضربت أولاً لخرج 2552.', 'A piece is 850 after rounding, and then times three. Multiplying first would give 2552.'), null, 'print(1001 * 85 // 100 * 3)'),
    T(B('مرتجع: قطعة واحدة سالبة. ماذا يطبع هذا؟\n\n```\nprint(-1001 * 85 // 100)\n```', 'Something came back: one piece, negative. What does this print?\n\n```\nprint(-1001 * 85 // 100)\n```'), ['-851'], B('القسمة // تنزل دائماً، فيعيد المتجر 851 لقطعة بيعت بـ 850. لهذا نقرّب السعر، ثم نضرب في الكمية.', 'A // always goes down, so the shop gives back 851 for a piece that it sold for 850. That is why we round the price, and then multiply by the quantity.'), null, 'print(-1001 * 85 // 100)'),
    Q(B('فرع افتُتح في 1 يونيو، والتقرير يقول 151 يوماً بلا بيع. ما الخطأ؟', 'A shop opened on 1 June, and the report says 151 days without a sale. What is wrong?'), [B('تقويمه يبدأ قبل افتتاحه', 'Its calendar begins too early'), B('مبيعاته لم تُقرأ', 'Its sales were not read'), B('الدمج كرر أيامه', 'The merge doubled its days'), B('التوقيت بـ UTC لا بالرياض', 'The times are in UTC')], B('من أول يناير إلى آخر مايو 151 يوماً. تقويم كل فرع يبدأ من يوم افتتاحه.', 'From the first of January to the end of May there are 151 days. The calendar of each shop begins on the day it opened.'))
  ]
};
