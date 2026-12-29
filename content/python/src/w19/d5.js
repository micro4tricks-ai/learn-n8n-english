// Python week 19, day 5 — several tables: merge with checks, rows that found no match, concat of many files, handing over (Excel, CSV, JSON, SQL), speed and memory.
// Checked 2026-12-30 on Python 3.14 with pandas 3.0.6 and openpyxl 3.1.5.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const DATA = `import pandas as pd

orders = pd.DataFrame({"order": [1, 2, 3, 4], "email": ["sara@example.com", "omar@example.com", "sara@example.com", "new@example.com"],
                       "sku": ["PEN", "BAG", "DESK", "PEN"], "quantity": [10, 1, 1, 2]})
products = pd.DataFrame({"sku": ["PEN", "BAG", "DESK", "LAMP"], "price": [5.5, 130.0, 1249.99, 89.0]})
customers = pd.DataFrame({"email": ["sara@example.com", "omar@example.com", "huda@example.com"], "city": ["Riyadh", "Jeddah", "Abha"]})
`;
module.exports = {
  title: B('أكثر من جدول، والتسليم', 'More than one table, and handing over'),
  goal: B('تدمج جداول بلا أن تضيع صفوف أو تتضاعف، وتجمع ملفات أشهر كثيرة، وتسلم الناتج بالشكل الذي يحتاج إليه صاحبه.',
    'You join tables without losing or doubling rows, put the files of many months together, and hand over the result in the shape that its reader needs.'),
  learn: [
    L(B('`merge`: وهي `JOIN` التي تعرفها', '`merge`: the `JOIN` that you know'),
      B('```\norders.merge(products, on="sku", how="left")\n```\n\n- **`how="left"`** كل صفوف الأول، ولو بلا مقابل. وهي ما تريده غالباً: لا تريد أن يضيع طلب.\n- **`how="inner"`** ما له مقابل في الطرفين فقط، و**هي الافتراضية**. طلب عميله غير مسجل يختفي بصمت.\n- `how="outer"` كل شيء من الطرفين.\n- أسماء مختلفة: `left_on="customer_id", right_on="id"`.\n- عمود بالاسم نفسه في الطرفين يصير `name_x` و`name_y`. سمّهما أنت: `suffixes=("_order", "_product")`.\n\n**خطران يفسدان كل تقرير:**\n\n1. **صفوف تضيع**: بـ `inner`.\n2. **صفوف تتضاعف**: صنف مكتوب مرتين في جدول الأسعار، فكل طلب له يظهر مرتين، والمجموع يكبر ولا أحد يعرف لماذا.\n\nو**`validate="many_to_one"`** تحميك من الثاني: ترفض الدمج إن تكرر المفتاح في الجدول الأيمن. ضعها في كل `merge` تقريباً. ومعها تأكد من عدد الصفوف قبل الدمج وبعده.',
        '```\norders.merge(products, on="sku", how="left")\n```\n\n- **`how="left"`** is all rows of the first, even with no match. It is what you mostly want: no order should be lost.\n- **`how="inner"`** is only what has a match on both sides, and **is the default**. An order whose customer is not on file disappears with no sound.\n- `how="outer"` is everything from both sides.\n- Different names: `left_on="customer_id", right_on="id"`.\n- A column with the same name on both sides becomes `name_x` and `name_y`. Name them yourself: `suffixes=("_order", "_product")`.\n\n**Two dangers that spoil every report:**\n\n1. **Rows get lost**: with `inner`.\n2. **Rows get doubled**: an item is written twice in the price table, so each of its orders shows twice, and the total grows and nobody knows why.\n\n**`validate="many_to_one"`** protects you from the second: it refuses the merge if the key is there twice in the right table. Put it in nearly every `merge`. With it, check the number of rows before and after.'),
      DATA + `
full = orders.merge(products, on="sku", how="left", validate="many_to_one")
full["total"] = full["quantity"] * full["price"]
print(full)
print("inner keeps", len(orders.merge(customers, on="email")), "of", len(orders), "orders")

twice = pd.concat([products, pd.DataFrame({"sku": ["PEN"], "price": [6.0]})])      # a new price, next to the old one
wrong = orders.merge(twice, on="sku", how="left")
print("rows:", len(orders), "->", len(wrong))
try:
    orders.merge(twice, on="sku", how="left", validate="many_to_one")
except pd.errors.MergeError as error:
    print("MergeError:", str(error)[:66])`,
      B('`merge` بلا `how`، ثم تقرير فيه مجموع أقل من النظام. اكتب `how` دائماً، ولو أردت `inner`.', '`merge` with no `how`, and then a report whose total is less than that of the system. Always write the `how`, even if you want `inner`.'), { run: 1 }),
    L(B('من لم يجد مقابلاً؟', 'Who found no match?'),
      B('**`indicator=True`** تضيف عموداً `_merge` يقول من أين جاء كل صف: `both` أو `left_only` أو `right_only`.\n\n```\nm = orders.merge(customers, on="email", how="left", indicator=True)\nmissing = m[m["_merge"] == "left_only"]\n```\n\nوبها تجيب عن أسئلة مهمة:\n\n- طلبات عملاؤها غير مسجلين.\n- أصناف لم يبعها أحد: `right_only` بـ `how="outer"`.\n- **مطابقة كشفين**: ما في النظام وليس في البنك، وما في البنك وليس في النظام، وما في الاثنين بمبلغ مختلف. وهو عمل يأخذ من المحاسبين أياماً.\n\n**وإن لم يتطابق شيء أبداً** فانظر إلى المفتاح: `"1007"` نص، و`1007` رقم. وقد ترفض pandas ذلك بخطأ واضح. أو مسافة: `"PEN "`. أو حروف: `Sara@` و`sara@`. نظف المفتاح في الطرفين بالدالة نفسها.\n\nوللسؤال البسيط «هل هو موجود هناك؟» لا تحتاج إلى دمج: `orders[~orders["email"].isin(customers["email"])]`.',
        '**`indicator=True`** adds a column `_merge` that says where each row came from: `both`, `left_only` or `right_only`.\n\n```\nm = orders.merge(customers, on="email", how="left", indicator=True)\nmissing = m[m["_merge"] == "left_only"]\n```\n\nIt answers important questions:\n\n- Orders whose customers are not on file.\n- Items that nobody bought: `right_only` with `how="outer"`.\n- **Matching two statements**: what is in the system and not at the bank, what is at the bank and not in the system, and what is in both with another amount. It is work that takes accountants days.\n\n**If nothing matches at all**, look at the key: `"1007"` is a text, and `1007` a number. pandas may refuse that with a clear error. Or a space: `"PEN "`. Or letters: `Sara@` and `sara@`. Clean the key on both sides with the same function.\n\nFor the simple question “is it there?” you need no merge: `orders[~orders["email"].isin(customers["email"])]`.'),
      `import pandas as pd

system = pd.DataFrame({"invoice": ["F-1", "F-2", "F-3", "F-4"], "amount": [100.0, 250.5, 80.0, 60.0]})
bank = pd.DataFrame({"ref": ["f-1 ", "F-3", "F-4", "F-9"], "paid": [100.0, 80.0, 66.0, 40.0]})
bank["invoice"] = bank["ref"].str.strip().str.upper()

m = system.merge(bank.drop(columns="ref"), on="invoice", how="outer", indicator=True, validate="one_to_one")
print(m)
print("not paid:    ", m.loc[m["_merge"] == "left_only", "invoice"].tolist())
print("who paid it? ", m.loc[m["_merge"] == "right_only", "invoice"].tolist())
both = m[m["_merge"] == "both"]
print("another sum: ", both.loc[(both["amount"] - both["paid"]).abs() > 0.005, ["invoice", "amount", "paid"]].values.tolist())
try:
    pd.DataFrame({"id": [7]}).merge(pd.DataFrame({"id": ["7"]}), on="id")
except ValueError as error:
    print("ValueError:", str(error)[:52])`,
      B('مقارنة مبلغين بـ `==`. `0.1 + 0.2` لا تساوي `0.3`، فتظهر فروق لا وجود لها. قارن بهامش، أو بالهللات.', 'Comparing two amounts with `==`. `0.1 + 0.2` is not `0.3`, so you see differences that are not there. Compare with a margin, or in halalas.'), { run: 1 }),
    L(B('`concat`: ملفات كثيرة في جدول واحد', '`concat`: many files in one table'),
      B('اثنا عشر ملفاً، ملف لكل شهر، بالأعمدة نفسها:\n\n```\nparts = [pd.read_csv(p, dtype=TYPES).assign(source=p.name)\n         for p in sorted(Path("sales").glob("*.csv"))]\ndf = pd.concat(parts, ignore_index=True)\n```\n\n- **`ignore_index=True`** ترقم من جديد. وبدونها يتكرر الرقم 0 اثنتي عشرة مرة، و`loc[0]` تعيد اثني عشر صفاً.\n- **عمود `source`** يخبرك من أي ملف جاء كل صف. سطر واحد يوفر ساعة حين تجد رقماً غريباً.\n- **اجمع في قائمة ثم `concat` مرة واحدة.** أما `df = pd.concat([df, part])` داخل الحلقة فتنسخ كل شيء كل مرة، وتبطئ مع كل ملف.\n\n**والأعمدة تُطابق بالاسم.** ملف كتب `Total` وآخر `total`؟ يصير عندك عمودان نصفهما ناقص، **بلا خطأ**. افحص أعمدة كل ملف قبل الجمع:\n\n```\nif set(part.columns) != EXPECTED: ...\n```\n\nو`merge` تضيف **أعمدة** (جدول بجانب جدول)، و`concat` تضيف **صفوفاً** (جدول تحت جدول).',
        'Twelve files, one for each month, with the same columns:\n\n```\nparts = [pd.read_csv(p, dtype=TYPES).assign(source=p.name)\n         for p in sorted(Path("sales").glob("*.csv"))]\ndf = pd.concat(parts, ignore_index=True)\n```\n\n- **`ignore_index=True`** numbers the rows again. Without it the number 0 is there twelve times, and `loc[0]` returns twelve rows.\n- **The `source` column** tells you which file each row came from. One line saves you an hour when you find a strange number.\n- **Collect in a list, and then `concat` once.** But `df = pd.concat([df, part])` inside the loop copies everything each time, and gets slower with each file.\n\n**Columns are matched by name.** One file has `Total`, and another `total`? You get two columns that are each half missing, **with no error**. Check the columns of each file before you put them together:\n\n```\nif set(part.columns) != EXPECTED: ...\n```\n\n`merge` adds **columns** (a table next to a table), and `concat` adds **rows** (a table below a table).'),
      `import tempfile
from pathlib import Path
import pandas as pd

folder = Path(tempfile.mkdtemp())
(folder / "2027-01.csv").write_text("order,total\\n1,10\\n2,20\\n", encoding="utf-8")
(folder / "2027-02.csv").write_text("order,total\\n3,30\\n", encoding="utf-8")
(folder / "2027-03.csv").write_text("order,Total\\n4,40\\n", encoding="utf-8")

def load(folder, expected=("order", "total")):
    parts, bad = [], []
    for path in sorted(folder.glob("*.csv")):
        part = pd.read_csv(path)
        if tuple(part.columns) != expected:
            bad.append(f"{path.name}: {list(part.columns)}")
            continue
        parts.append(part.assign(source=path.stem))
    return pd.concat(parts, ignore_index=True), bad

df, bad = load(folder)
print(df)
print("not loaded:", bad)

careless = pd.concat([pd.read_csv(p) for p in sorted(folder.glob("*.csv"))])
print(careless)`,
      B('جمع الملفات بلا فحص الأعمدة. ملف مارس صار كله في عمود آخر، والمجموع نقص شهراً، ولم يظهر أي خطأ.', 'Putting the files together without checking the columns. All of March went into another column, the total lost a month, and no error showed.'), { run: 1 }),
    L(B('التسليم: لمن، وبأي شكل؟', 'Handing over: to whom, and in which shape?'),
      B('- **لإنسان**: Excel. `df.to_excel("report.xlsx", index=False)`، ولأكثر من ورقة `pd.ExcelWriter`. ثم نسقه بـ `openpyxl` كالأسبوع العاشر: عناوين، وعرض أعمدة، وأشكال أرقام.\n- **لإنسان يفتح CSV في Excel**: `to_csv("file.csv", index=False, encoding="utf-8-sig")`، وإلا صارت العربية رموزاً.\n- **لبرنامج آخر**: CSV بترميز `utf-8`. والتاريخ بشكل `date_format="%Y-%m-%d"`.\n- **لصفحة ويب**: `df.to_json(orient="records", force_ascii=False, date_format="iso")` قائمة قواميس. ولقاموس في بايثون `df.to_dict("records")`.\n- **لقاعدة بيانات**: `df.to_sql("orders", db, if_exists="append", index=False)`. و`"replace"` **تحذف الجدول كله وتنشئ غيره**، بلا قيوده وفهارسه. فاحذرها.\n- **لتحليلك القادم**: Parquet. أصغر وأسرع، ويحفظ الأنواع. ويحتاج إلى مكتبة `pyarrow`.\n\n**`index=False`** في كل ملف، وإلا ظهر عمود أرقام بلا اسم يسأل عنه الجميع. إلا إن كان الفهرس له معنى.\n\nوالتقريب في آخر خطوة: `df.round(2)` عند الكتابة، لا قبل الحساب.',
        '- **For a person**: Excel. `df.to_excel("report.xlsx", index=False)`, and `pd.ExcelWriter` for more than one sheet. Then make it look good with `openpyxl`, as in week 10: headings, column widths and number formats.\n- **For a person who opens a CSV in Excel**: `to_csv("file.csv", index=False, encoding="utf-8-sig")`, or Arabic text turns into signs.\n- **For another program**: a CSV in `utf-8`, with dates by `date_format="%Y-%m-%d"`.\n- **For a web page**: `df.to_json(orient="records", force_ascii=False, date_format="iso")`, a list of dictionaries. For a dictionary in Python there is `df.to_dict("records")`.\n- **For a database**: `df.to_sql("orders", db, if_exists="append", index=False)`. `"replace"` **drops the whole table and makes another one**, without its rules and indexes. Beware of it.\n- **For your next analysis**: Parquet. It is smaller and faster, and keeps the types. It needs the library `pyarrow`.\n\n**`index=False`** in each file, or there is a column of numbers with no name that everybody asks about. Unless the index means something.\n\nRound in the last step: `df.round(2)` when you write, and not before you count.'),
      `import io, json, sqlite3
import pandas as pd

df = pd.DataFrame({"day": pd.to_datetime(["2027-01-04", "2027-01-05"]), "city": ["Riyadh", "Al Khobar"], "total": [10.126, 20.0]})

print(df.to_csv())                                                    # the nameless column
print(df.round(2).to_csv(index=False, date_format="%Y-%m-%d"))
print(json.loads(df.round(2).to_json(orient="records", date_format="iso"))[0])

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE sales (day TEXT NOT NULL, city TEXT, total REAL CHECK (total > 0))")
rows = df.assign(day=df["day"].dt.strftime("%Y-%m-%d"))
rows.to_sql("sales", db, if_exists="append", index=False)
print(db.execute("SELECT count(*), sum(total) FROM sales").fetchone())
print(rows.to_dict("records")[1])`,
      B('`to_sql(..., if_exists="replace")` على جدول حقيقي «لتحديثه». حُذف الجدول بمفتاحه وقيوده، وصار جدولاً بلا قواعد.', '`to_sql(..., if_exists="replace")` on a real table, “to update it”. The table is gone with its key and its rules, and is now one with no rules at all.'), { run: 1 }),
    L(B('السرعة والذاكرة', 'Speed and memory'),
      B('ملف فيه مليون صف. أين يذهب الوقت؟\n\n1. **الحلقات.** `for i, row in df.iterrows()` هي الأبطأ. ثم `apply(..., axis=1)`، وهي حلقة أيضاً. والحساب على الأعمدة أسرع مئات المرات. قس بنفسك في المثال.\n2. **القراءة.** `usecols` للأعمدة اللازمة، و`dtype` بدل التخمين. واحفظ الملف الذي تقرؤه كل يوم بـ Parquet.\n3. **`concat` داخل حلقة.**\n\n**والذاكرة:** `df.memory_usage(deep=True).sum() / 1e6` بالميغابايت.\n\n- عمود نص فيه قيم قليلة تتكرر (مدينة، حالة): `astype("category")` توفر كثيراً.\n- اقرأ على أجزاء: `for part in pd.read_csv(path, chunksize=100_000)`، ولخص كل جزء، ثم اجمع الملخصات.\n- وإن ضاق بك الجهاز فالبيانات مكانها قاعدة. `GROUP BY` في SQL لا تحمل شيئاً في ذاكرتك.\n\nوقد تسمع بـ **Polars** و**DuckDB**: أسرع في الملفات الكبيرة. وكل ما تعلمته هنا ينفعك فيهما، ولا تحتاج إليهما حتى تشعر بالبطء.\n\n**ولا تسرّع ما لا يبطئ.** تقرير يأخذ أربع ثوان مرة في اليوم لا يحتاج إلى شيء.',
        'A file with a million rows. Where does the time go?\n\n1. **Loops.** `for i, row in df.iterrows()` is the slowest. Then comes `apply(..., axis=1)`, which is a loop too. Counting on columns is hundreds of times faster. Measure it yourself in the example.\n2. **Reading.** `usecols` for the columns that you need, and `dtype` in place of guessing. Keep a file that you read every day as Parquet.\n3. **`concat` inside a loop.**\n\n**Memory:** `df.memory_usage(deep=True).sum() / 1e6` is in megabytes.\n\n- A text column with a few values that repeat (a city, a state): `astype("category")` saves a lot.\n- Read in parts: `for part in pd.read_csv(path, chunksize=100_000)`, sum up each part, and then put the summaries together.\n- If your computer is too small, the place of the data is a database. A `GROUP BY` in SQL loads nothing into your memory.\n\nYou may hear of **Polars** and **DuckDB**: they are faster with large files. All that you learned here helps you with them, and you do not need them until you feel that it is slow.\n\n**Do not speed up what is not slow.** A report that takes four seconds once a day needs nothing.'),
      `import io, time
import numpy as np
import pandas as pd

rng = np.random.default_rng(7)
df = pd.DataFrame({"city": rng.choice(["Riyadh", "Jeddah", "Abha"], 6_000), "quantity": rng.integers(1, 9, 6_000), "price": rng.integers(5, 500, 6_000)})

def clock(name, work):
    start = time.perf_counter()
    result = work()
    print(f"{name:<9}{(time.perf_counter() - start) * 1000:9.1f} ms   {result}")

clock("iterrows", lambda: sum(row["quantity"] * row["price"] for _, row in df.iterrows()))
clock("columns", lambda: (df["quantity"] * df["price"]).sum())

as_text = df["city"].astype(object).memory_usage(deep=True)
print("category takes", round(df["city"].astype("category").memory_usage(deep=True) / as_text * 100), "% of the memory")

text = io.StringIO(df.to_csv(index=False))
total = {}
for part in pd.read_csv(text, chunksize=2_000):                 # only 2000 rows in memory at a time
    for city, value in (part["quantity"] * part["price"]).groupby(part["city"]).sum().items():
        total[city] = total.get(city, 0) + int(value)
print(sum(total.values()), "from the parts")`,
      B('`iterrows` لأن «المنطق معقد». اكتبه بـ `np.select` أو بـ `where`، أو استخرج الصفوف القليلة الصعبة وعالجها وحدها.', '`iterrows` because “the logic is complicated”. Write it with `np.select` or `where`, or take the few hard rows out and work on them alone.'), { run: 1 })
  ],
  practice: [
    P('ادمج جدولين بلا `how`، واطبع عدد الصفوف قبل وبعد.', 'Merge two tables with no `how`, and print the number of rows before and after.', 'إن نقصت، اعرف أي صفوف ضاعت بـ `indicator=True`.', 'If there are fewer, find out which rows were lost with `indicator=True`.'),
    P('كرر مفتاحاً في الجدول الأيمن، وادمج، ثم أضف `validate`.', 'Put a key into the right table twice, merge, and then add `validate`.', 'مجموع أكبر من الحقيقة، ثم `MergeError` يحميك منه.', 'A total greater than the truth, and then a `MergeError` that protects you from it.'),
    P('اجمع ثلاثة ملفات CSV حقيقية بعمود `source`.', 'Put three real CSV files together, with a `source` column.', '`df["source"].value_counts()` تعطيك عدد صفوف كل ملف.', '`df["source"].value_counts()` gives you the number of rows of each file.'),
    P('اكتب ملف CSV فيه اسم عربي بـ `utf-8` ثم بـ `utf-8-sig`، وافتح الاثنين في Excel.', 'Write a CSV with an Arabic name in `utf-8`, and then in `utf-8-sig`, and open both in Excel.', 'الثاني يظهر صحيحاً.', 'The second one shows well.'),
    P('قس `iterrows` والحساب على الأعمدة في جهازك.', 'Measure `iterrows` and counting on the columns on your computer.', 'الفرق مئات المرات. والأرقام تختلف من جهاز إلى آخر.', 'The difference is hundreds of times. The numbers differ from one computer to the next.'),
    P('اكتب تقريراً من ورقتين بـ `pd.ExcelWriter` وافتحه.', 'Write a report of two sheets with `pd.ExcelWriter`, and open it.', 'انظر إلى قالب الكود الأول في هذا اليوم.', 'See the first code template of this day.')
  ],
  drills: [
    D(B('اكتب `price_orders(orders, products)` تعيد الطلبات كلها بترتيبها ومعها عمود `total` (الكمية في السعر) فقط، بلا عمود السعر. صنف بلا سعر يكون `total` عنده ناقصاً. وإن تكرر صنف في `products` فارفع `ValueError` فيه أرقام الأصناف المكررة.', 'Write `price_orders(orders, products)` that returns all of the orders in their order, with only a `total` column added (the quantity times the price), and with no price column. An item with no price has a missing `total`. If an item is in `products` twice, raise a `ValueError` that has the repeated items in it.'),
      'import pandas as pd\n\n\ndef price_orders(orders, products):\n    full = orders.merge(products)\n    full["total"] = full["quantity"] * full["price"]\n    return full\n',
      { test: 'orders = pd.DataFrame({"order": [3, 1, 2], "sku": ["PEN", "GONE", "BAG"], "quantity": [2, 1, 3]})\nproducts = pd.DataFrame({"sku": ["BAG", "PEN"], "name": ["Bag", "Pen"], "price": [10.0, 5.5]})\ngot = price_orders(orders, products)\nassert list(got.columns) == ["order", "sku", "quantity", "total"], list(got.columns)\nassert got["order"].tolist() == [3, 1, 2] and got["total"].fillna(-1).tolist() == [11, -1, 30], got\nassert list(orders.columns) == ["order", "sku", "quantity"]\ntry:\n    price_orders(orders, pd.concat([products, products.head(1)]))\n    ok = False\nexcept ValueError as error:\n    ok = "BAG" in str(error) and "PEN" not in str(error)\nassert ok' },
      [B('ادمج مع `products[["sku", "price"]]` فقط، بـ `how="left"`.', 'Merge with only `products[["sku", "price"]]`, and `how="left"`.'), B('`products.loc[products.duplicated("sku"), "sku"].unique()`', '`products.loc[products.duplicated("sku"), "sku"].unique()`')],
      'import pandas as pd\n\n\ndef price_orders(orders, products):\n    twice = products.loc[products.duplicated("sku"), "sku"].unique()\n    if len(twice):\n        raise ValueError("more than one price: " + ", ".join(twice))\n    full = orders.merge(products[["sku", "price"]], on="sku", how="left")\n    full["total"] = full["quantity"] * full["price"]\n    return full.drop(columns="price")\n'),
    D(B('اكتب `reconcile(system, bank)` تطابق جدولين عموداهما `invoice` و`amount`، وتعيد قاموساً: `only_system` و`only_bank` قائمتا أرقام، و`different` قائمة ثلاثيات `(invoice, مبلغ النظام, مبلغ البنك)`. كلها مرتبة بالرقم. ورقم الفاتورة قد يأتي بمسافات وبأي حالة حروف. والفرق حتى 0.01 مقبول.', 'Write `reconcile(system, bank)` that matches two tables with the columns `invoice` and `amount`, and returns a dictionary: `only_system` and `only_bank`, lists of numbers, and `different`, a list of triples `(invoice, amount in the system, amount at the bank)`. All are sorted by the number. An invoice number may come with spaces, and in any letter case. A difference of up to 0.01 is fine.'),
      'import pandas as pd\n\n\ndef reconcile(system, bank):\n    m = system.merge(bank, on="invoice")\n    return {"only_system": [], "only_bank": [], "different": m.values.tolist()}\n',
      { test: 'system = pd.DataFrame({"invoice": ["F-2", "F-1", "F-3", "F-5"], "amount": [20.0, 10.0, 0.3, 50.0]})\nbank = pd.DataFrame({"invoice": [" f-1", "F-3", "F-9 ", "f-5"], "amount": [10.0, 0.1 + 0.2, 90.0, 5.0]})\ngot = reconcile(system, bank)\nassert got == {"only_system": ["F-2"], "only_bank": ["F-9"], "different": [("F-5", 50.0, 5.0)]}, got\nassert bank["invoice"][0] == " f-1", "the original changed"\nassert reconcile(system, system) == {"only_system": [], "only_bank": [], "different": []}' },
      [B('دالة `key(df)` تعيد `df.assign(invoice=df["invoice"].str.strip().str.upper())` للطرفين.', 'A function `key(df)` that returns `df.assign(invoice=df["invoice"].str.strip().str.upper())`, for both sides.'), B('`how="outer", indicator=True, suffixes=("_s", "_b")`، و`outer` ترتب بالمفتاح.', '`how="outer", indicator=True, suffixes=("_s", "_b")`, and `outer` sorts by the key.')],
      'import pandas as pd\n\n\ndef key(df):\n    return df.assign(invoice=df["invoice"].str.strip().str.upper())\n\n\ndef reconcile(system, bank):\n    m = key(system).merge(key(bank), on="invoice", how="outer", indicator=True, suffixes=("_s", "_b")).sort_values("invoice")\n    different = m[(m["_merge"] == "both") & ((m["amount_s"] - m["amount_b"]).abs() > 0.01)]\n    return {\n        "only_system": m.loc[m["_merge"] == "left_only", "invoice"].tolist(),\n        "only_bank": m.loc[m["_merge"] == "right_only", "invoice"].tolist(),\n        "different": list(zip(different["invoice"], different["amount_s"], different["amount_b"])),\n    }\n'),
    D(B('اكتب `load_all(texts)` تأخذ قاموساً من اسم الملف إلى نص CSV، وتعيد جدولاً واحداً بفهرس من 0 وعمود `source`. أسماء الأعمدة في الملفات تختلف في حالة الحروف والمسافات، فوحّدها. وملف ينقصه عمود من `order` و`total` يرفع `ValueError` فيه اسم الملف. والأعمدة الزائدة تُترك.', 'Write `load_all(texts)` that takes a dictionary from the file name to a CSV text, and returns one table with an index from 0 and a `source` column. The names of the columns differ between the files in letter case and spaces, so make them the same. A file that lacks one of the columns `order` and `total` raises a `ValueError` with the name of the file in it. Extra columns are left out.'),
      'import io\nimport pandas as pd\n\n\ndef load_all(texts):\n    df = pd.DataFrame()\n    for name, text in texts.items():\n        df = pd.concat([df, pd.read_csv(io.StringIO(text))])\n    return df\n',
      { test: 'got = load_all({"jan.csv": "Order, Total \\n1,10\\n2,20\\n", "feb.csv": "note,order,TOTAL\\nx,3,30\\n"})\nassert list(got.columns) == ["order", "total", "source"], list(got.columns)\nassert got.values.tolist() == [[1, 10, "jan.csv"], [2, 20, "jan.csv"], [3, 30, "feb.csv"]] and got.index.tolist() == [0, 1, 2], got\ntry:\n    load_all({"jan.csv": "order,total\\n1,1\\n", "mar.csv": "order,sum\\n1,1\\n"})\n    ok = False\nexcept ValueError as error:\n    ok = "mar.csv" in str(error)\nassert ok' },
      [B('`part.columns = part.columns.str.strip().str.lower()`', '`part.columns = part.columns.str.strip().str.lower()`'), B('اجمع في قائمة، و`concat` مرة واحدة في الآخر.', 'Collect in a list, and `concat` once at the end.')],
      'import io\nimport pandas as pd\n\nNEEDED = ["order", "total"]\n\n\ndef load_all(texts):\n    parts = []\n    for name, text in texts.items():\n        part = pd.read_csv(io.StringIO(text))\n        part.columns = part.columns.str.strip().str.lower()\n        missing = [column for column in NEEDED if column not in part.columns]\n        if missing:\n            raise ValueError(f"{name}: no column {missing}")\n        parts.append(part[NEEDED].assign(source=name))\n    return pd.concat(parts, ignore_index=True)\n'),
    D(B('هذه الدالة صحيحة وبطيئة. اكتبها بلا حلقات ولا `apply` ولا `iterrows`، بالناتج نفسه: الشحن مجاني فوق 500، و15 للرياض، و25 لغيرها. والمجموع بعد خصم 10% لعملاء `vip` **قبل** النظر إلى حد الشحن.', 'This function is right and slow. Write it with no loops, no `apply` and no `iterrows`, with the same result: delivery is free over 500, 15 for Riyadh, and 25 for the others. The sum is after a discount of 10% for `vip` customers, **before** looking at the limit for delivery.'),
      'import numpy as np\nimport pandas as pd\n\n\ndef to_pay(df):\n    out = []\n    for _, row in df.iterrows():\n        total = row["total"] * 0.9 if row["vip"] else row["total"]\n        ship = 0 if total > 500 else 15 if row["city"] == "Riyadh" else 25\n        out.append(round(total + ship, 2))\n    return pd.Series(out, index=df.index)\n',
      { test: 'df = pd.DataFrame({"total": [600.0, 550, 100, 100, 500, 555.56], "vip": [False, True, True, False, False, True], "city": ["Abha", "Riyadh", "Abha", "Riyadh", "Riyadh", "Abha"]}, index=[9, 8, 7, 6, 5, 4])\ngot = to_pay(df)\nassert got.tolist() == [600, 510, 115, 115, 515, 500.0], got.tolist()\nassert got.index.tolist() == [9, 8, 7, 6, 5, 4]\nnames = to_pay.__code__.co_names\nassert "iterrows" not in names and "apply" not in names and "itertuples" not in names, "no loops"' },
      [B('`total = df["total"].where(~df["vip"], df["total"] * 0.9)`', '`total = df["total"].where(~df["vip"], df["total"] * 0.9)`'), B('`np.select([total > 500, df["city"] == "Riyadh"], [0, 15], default=25)`', '`np.select([total > 500, df["city"] == "Riyadh"], [0, 15], default=25)`')],
      'import numpy as np\nimport pandas as pd\n\n\ndef to_pay(df):\n    total = df["total"].where(~df["vip"], df["total"] * 0.9)\n    ship = np.select([total > 500, df["city"] == "Riyadh"], [0, 15], default=25)\n    return (total + ship).round(2)\n'),
    D(B('اكتب `for_page(df)` تجهز بيانات لوحة الأسبوع الخامس عشر: تعيد **نص JSON** فيه `months` (قائمة `{"month": "2027-01", "total": 12.5}` مرتبة، والأشهر الفارغة صفر) و`cities` (قائمة `{"city", "total"}` من الأعلى). المبالغ مقربة إلى رقمين. وفي النص لا يظهر `NaN` ولا أرقام numpy.', 'Write `for_page(df)` that prepares the data of the dashboard of week 15: it returns a **JSON text** with `months` (a sorted list of `{"month": "2027-01", "total": 12.5}`, with a zero for empty months) and `cities` (a list of `{"city", "total"}` from the highest). The amounts are rounded to two digits. The text has no `NaN` in it, and no numpy numbers.'),
      'import json\nimport pandas as pd\n\n\ndef for_page(df):\n    return json.dumps({"months": df.groupby("day")["total"].sum(), "cities": []})\n',
      { test: 'df = pd.DataFrame({"day": pd.to_datetime(["2027-03-09", "2027-01-31", "2027-01-01"]), "city": ["Abha", "Taif", "Taif"], "total": [10, 0.106, 3]})\ntext = for_page(df)\nassert type(text) is str, type(text)\ngot = json.loads(text)\nassert got["months"] == [{"month": "2027-01", "total": 3.11}, {"month": "2027-02", "total": 0}, {"month": "2027-03", "total": 10}], got["months"]\nassert got["cities"] == [{"city": "Abha", "total": 10}, {"city": "Taif", "total": 3.11}], got["cities"]\nassert json.loads(for_page(df.assign(city=[chr(1575), "Taif", "Taif"])))["cities"][0]["city"] == chr(1575)' },
      [B('`resample("ME").sum()` ثم `index.strftime("%Y-%m")`.', '`resample("ME").sum()`, and then `index.strftime("%Y-%m")`.'), B('`.to_dict("records")` تعطي أعداد بايثون عادية تقبلها `json.dumps`.', '`.to_dict("records")` gives plain Python numbers, which `json.dumps` takes.')],
      'import json\nimport pandas as pd\n\n\ndef for_page(df):\n    monthly = df.set_index("day")["total"].resample("ME").sum().round(2)\n    months = pd.DataFrame({"month": monthly.index.strftime("%Y-%m"), "total": monthly.to_numpy()})\n    cities = df.groupby("city", as_index=False)["total"].sum().sort_values("total", ascending=False).round(2)\n    return json.dumps({"months": months.to_dict("records"), "cities": cities.to_dict("records")}, ensure_ascii=False)\n')
  ],
  code: [
    C(B('تقرير Excel بورقتين، منسق', 'An Excel report with two sheets that looks good'), `import tempfile
from pathlib import Path
import pandas as pd

def write_report(sheets, path):
    with pd.ExcelWriter(path, engine="openpyxl") as book:
        for name, table in sheets.items():
            table.round(2).to_excel(book, sheet_name=name, index=False, freeze_panes=(1, 0))
            sheet = book.sheets[name]
            for number, column in enumerate(table.columns, start=1):
                longest = max([len(str(column)), *table[column].astype(str).str.len()])
                sheet.column_dimensions[sheet.cell(1, number).column_letter].width = min(longest + 3, 40)
                if pd.api.types.is_float_dtype(table[column]):
                    for row in range(2, len(table) + 2):
                        sheet.cell(row, number).number_format = "#,##0.00"

cities = pd.DataFrame({"city": ["Riyadh", "Al Khobar"], "sales": [125000.456, 9000.0]})
detail = pd.DataFrame({"order": [1, 2], "total": [100.0, 25.5]})
path = Path(tempfile.mkdtemp()) / "report.xlsx"
write_report({"Cities": cities, "Orders": detail}, path)
print(pd.read_excel(path, sheet_name=None)["Cities"])        # every sheet, as a dictionary`, {}),
    C(B('ملف أكبر من الذاكرة: لخّص على أجزاء', 'A file larger than the memory: sum up in parts'), `import io
import pandas as pd

def summary(source, size=100_000):
    """Totals by city of a file of any size. Only one part is in memory at a time."""
    parts = []
    for part in pd.read_csv(source, chunksize=size, usecols=["city", "total"], dtype={"city": "str"}):
        parts.append(part.groupby("city")["total"].agg(["sum", "count"]))
    both = pd.concat(parts).groupby(level=0).sum()               # the sums of the sums
    both["mean"] = both["sum"] / both["count"]                   # never the mean of the means
    return both.sort_values("sum", ascending=False)

text = "city,total,note\\n" + "\\n".join(f"{'Riyadh' if i % 3 else 'Abha'},{i},x" for i in range(1, 11))
print(summary(io.StringIO(text), size=4))`)
  ],
  words: [
    W('to merge tables', 'يدمج جدولين بعمود مشترك', 'to join two tables by a shared column', 'Merge the tables by `sku`.'),
    W('to concatenate', 'يضع جدولاً تحت جدول', 'to put one table below another', 'Concatenate the twelve monthly files.'),
    W('to reconcile', 'يطابق كشفين ويفسر الفروق', 'to match two statements and explain the differences', 'We reconcile the system with the bank each month.'),
    W('unmatched', 'بلا مقابل في الجدول الآخر', 'with no partner in the other table', 'Three unmatched payments are left.'),
    W('to hand over', 'يسلّم العمل لمن يحتاج إليه', 'to give finished work to those who need it', 'We hand over the report on Sunday.'),
    W('memory usage', 'ما يأخذه البرنامج من الذاكرة', 'how much memory something takes', 'The memory usage of a category is small.')
  ],
  read: [
    R('pandas: merge, join, concatenate and compare', 'https://pandas.pydata.org/docs/user_guide/merging.html', 'اقرأ concat وmerge.', 'Read concat and merge.'),
    R('pandas: scaling to large datasets', 'https://pandas.pydata.org/docs/user_guide/scale.html', 'قصيرة، حين يصير ملفك كبيراً.', 'Short, for when your file gets large.')
  ],
  challenge: B('طابق كشفين حقيقيين عندك أو عند من تعرف: مشتريات وفواتير، أو نظام وبنك. اكتب القوائم الثلاث: ما هنا فقط، وما هناك فقط، والمبالغ المختلفة. وابحث عن سبب واحد يفسر أكثر الفروق.',
    'Match two real statements, of yours or of someone you know: purchases and invoices, or a system and a bank. Write the three lists: only here, only there, and with another amount. Look for a single reason that explains most of the differences.'),
  quiz: [
    Q(B('عندك 1000 طلب، وبعد `merge` مع جدول الأسعار صارت 1040. ما السبب؟', 'You have 1000 orders, and after a `merge` with the price table there are 1040. What is the reason?'), [B('أصناف مكررة في جدول الأسعار', 'Items with two prices in it'), B('أصناف بلا سعر في الجدول', 'Items with no price anywhere in that table'), B('`how="left"` تضيف صفوفاً فارغة', '`how="left"` adds empty rows'), B('طلبات بكمية أكبر من واحد', 'Orders with a quantity over one')], B('كل طلب يأخذ صفاً لكل مقابل. و`validate="many_to_one"` كانت ستوقفك.', 'Each order gets a row for each match. `validate="many_to_one"` would have stopped you.')),
    Q(B('`orders.merge(customers, on="email")` بلا `how`. ما الذي يضيع؟', '`orders.merge(customers, on="email")` with no `how`. What gets lost?'), [B('الطلبات التي بلا عميل مسجل', 'Orders with no customer on file'), B('لا شيء، فالافتراضي `left`', 'Nothing, as the default is `left`'), B('العملاء المكررون فقط', 'Only the customers that are there twice'), B('الأعمدة المكررة الاسم', 'Columns with the same name')], B('الافتراضي `inner`: ما له مقابل في الطرفين فقط.', 'The default is `inner`: only what has a match on both sides.')),
    Q(B('كيف تعرف الدفعات التي في البنك وليست في النظام؟', 'How do you find the payments that are at the bank and not in the system?'), [B('`how="outer"` مع `indicator=True`', '`how="outer"` with `indicator=True`'), B('`how="inner"` مع `validate`', '`how="inner"` with `validate`'), B('`concat` للجدولين ثم `sum`', '`concat` of both, and then a `sum`'), B('`merge` ثم `dropna()`', '`merge`, and then `dropna()`')], B('عمود `_merge` يقول `left_only` أو `right_only` أو `both`.', 'The `_merge` column says `left_only`, `right_only` or `both`.')),
    Q(B('جمعت 12 ملفاً، وعمود `total` نصفه ناقص. ما أول ما تفحصه؟', 'You put 12 files together, and half of the column `total` is missing. What do you check first?'), [B('اسم العمود في كل ملف', 'The column name in each file'), B('ترتيب الملفات في القائمة', 'The order of the files in the list'), B('`ignore_index=True`', '`ignore_index=True`'), B('حجم الذاكرة', 'The size of the memory')], B('`Total` و`total` عمودان عند pandas، ولا يظهر أي خطأ.', '`Total` and `total` are two columns for pandas, and no error shows.')),
    Q(B('ما خطر `to_sql("orders", db, if_exists="replace")`؟', 'What is the danger of `to_sql("orders", db, if_exists="replace")`?'), [B('يحذف الجدول بقيوده وينشئ غيره', 'It drops the table with all its rules'), B('يضيف الصفوف مرتين إلى الجدول', 'It adds the rows to the table two times'), B('يغير الصفوف التي تغيرت فقط', 'It only changes those rows that are different'), B('يرفض الكتابة إن وُجد الجدول', 'It refuses to write if the table is there')], B('المفتاح والقيود والفهارس كلها تذهب. استعمل `append`، أو `UPSERT` من الأسبوع الماضي.', 'The key, the rules and the indexes are all gone. Use `append`, or the `UPSERT` of last week.')),
    Q(B('تقرير يأخذ أربع ثوان مرة كل صباح، وفيه `iterrows`. ماذا تفعل؟', 'A report takes four seconds each morning, and has an `iterrows` in it. What do you do?'), [B('تتركه، فلا أحد ينتظره', 'Nothing: nobody waits for it'), B('تعيد كتابته بـ Polars', 'Write it again with Polars'), B('تقرأ الملف على أجزاء', 'Read the file in parts'), B('تشتري جهازاً أسرع', 'Buy a faster computer')], B('السرعة تعالج مشكلة. وهنا لا مشكلة، وكل تغيير فيه خطر خطأ جديد.', 'Speed repairs a problem. There is none here, and each change may bring a new mistake.')),
    T(B('أي معامل في `merge` يرفض المفتاح المكرر؟ اكتب اسمه.', 'Which parameter of `merge` refuses a key that is there twice? Write its name.'), ['validate', 'validate=', 'validate="many_to_one"', "validate='many_to_one'"], B('`validate="many_to_one"` ترفع `MergeError` بدل أن تضاعف صفوفك بصمت.', '`validate="many_to_one"` raises a `MergeError`, in place of doubling your rows with no sound.')),
    T(B('أي ترميز تكتبه في `to_csv` ليفتح Excel العربية صحيحة؟', 'Which encoding do you write in `to_csv` so that Excel opens Arabic text well?'), ['utf-8-sig', 'utf_8_sig', '"utf-8-sig"', 'encoding="utf-8-sig"'], B('العلامة في أول الملف تخبر Excel أنه UTF-8.', 'The mark at the start of the file tells Excel that it is UTF-8.')),
    O(B('رتّب خطوات مطابقة كشفين.', 'Put in order the steps of matching two statements.'), [B('قراءة الملفين بأنواع مكتوبة', 'Read both files, with the types written down'), B('تنظيف المفتاح في الطرفين بالدالة نفسها', 'Clean the key on both sides with the same function'), B('التأكد أن المفتاح لا يتكرر', 'Check that no key is there twice'), B('`merge` بـ `outer` و`indicator`', 'A `merge` with `outer` and `indicator`'), B('ثلاث قوائم: هنا فقط، وهناك فقط، ومبلغ مختلف', 'Three lists: only here, only there, and another amount')], B('مفتاح غير نظيف يملأ القوائم بفروق غير حقيقية.', 'A key that is not clean fills the lists with differences that are not real.'))
  ]
};
