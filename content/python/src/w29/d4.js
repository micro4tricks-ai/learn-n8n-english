// Python week 29, day 4 — speed and memory: measure first, hard rules without loops, column types and their limits, Parquet, and data that is larger than the memory.
// Checked 2026-12-30 with Python 3.14.10, pandas 3.0.6 and pyarrow 27 here, and with pandas 3.0.2 and pyarrow 22 in the page. The times in the text were measured on a laptop with six cores.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أسرع، وبذاكرة أقل', 'Faster, and with less memory'),
  goal: B('تقيس قبل أن تغيّر، وتحوّل القاعدة الصعبة إلى أعمدة، وتختار أنواعاً لا تكسر أرقامك، وتخزن بشكل يُقرأ في لحظة، وتلخص ملفاً أكبر من ذاكرتك.',
    'You measure before you change anything, turn a hard rule into columns, choose types that do not break your numbers, store in a form that is read in a moment, and sum up a file that is larger than your memory.'),
  learn: [
    L(B('أين يذهب الوقت؟', 'Where does the time go?'),
      B('التقرير يأخذ أربعين ثانية. لا تخمّن: قس كل خطوة. أداة من ستة أسطر، كتبت مثلها في الأسبوع 25:\n\n```\n@contextmanager\ndef timed(name):\n    start = perf_counter()\n    yield\n    print(f"{name}: {perf_counter() - start:.2f} s")\n```\n\nوهذه أوقات قستها على حاسوب محمول، لجدول مبيعات من **مليون صف** وستة أعمدة:\n\n| الخطوة | ثانية |\n|---|---|\n| قراءة CSV (‏38 ميجابايت) | 1.06 |\n| قراءة CSV بـ `engine="pyarrow"` | 0.11 |\n| قراءة Parquet (‏9 ميجابايت) | 0.05 |\n| `groupby` بعمودين من النصوص | 0.12 |\n| ترتيب بعمودين | 0.51 |\n\nوضرب عمودين، لمئة ألف صف فقط:\n\n| الطريقة | ثانية |\n|---|---|\n| `iterrows` | 4.35 |\n| `apply(axis=1)` | 0.74 |\n| `itertuples` | 0.40 |\n| `zip` على عمودين | 0.014 |\n| `df["qty"] * df["price"]` | أقل من 0.001 |\n\n**ماذا تقول الأرقام؟** أكثر التقارير البطيئة بطيئة لسببين: قراءة نص، وحلقة على الصفوف. أصلح هذين ولن تحتاج غالباً إلى شيء آخر.\n\n**قواعد القياس:** قس على حجم حقيقي، فألف صف لا تقول شيئاً. وأعد القياس ثلاث مرات وخذ الأقل. وغيّر شيئاً واحداً في كل مرة. وأوقف العمل حين يصير الوقت مقبولاً.',
        'The report takes forty seconds. Do not guess: measure each step. The tool has six lines, and you wrote one like it in week 25:\n\n```\n@contextmanager\ndef timed(name):\n    start = perf_counter()\n    yield\n    print(f"{name}: {perf_counter() - start:.2f} s")\n```\n\nThese are times that were measured on a laptop, for a sales table with **a million rows** and six columns:\n\n| The step | Seconds |\n|---|---|\n| reading a CSV (38 MB) | 1.06 |\n| reading a CSV with `engine="pyarrow"` | 0.11 |\n| reading Parquet (9 MB) | 0.05 |\n| a `groupby` on two text columns | 0.12 |\n| sorting by two columns | 0.51 |\n\nAnd multiplying two columns, for only a hundred thousand rows:\n\n| The way | Seconds |\n|---|---|\n| `iterrows` | 4.35 |\n| `apply(axis=1)` | 0.74 |\n| `itertuples` | 0.40 |\n| `zip` over two columns | 0.014 |\n| `df["qty"] * df["price"]` | below 0.001 |\n\n**What do the numbers say?** Most slow reports are slow for two reasons: reading text, and a loop over the rows. Cure these two, and mostly you need nothing else.\n\n**The rules of measuring:** measure with a real size, as a thousand rows tell you nothing. Measure three times, and take the lowest. Change one thing at a time. And stop when the time is good enough.'),
      `from contextlib import contextmanager
from time import perf_counter
import numpy as np
import pandas as pd

times = {}

@contextmanager
def timed(name):
    start = perf_counter()
    yield
    times[name] = min(times.get(name, 9e9), perf_counter() - start)      # the lowest of several tries

r = np.random.default_rng(29)
df = pd.DataFrame({"qty": r.integers(1, 6, 20_000), "price": r.integers(100, 9000, 20_000) / 100})
for _ in range(3):
    with timed("apply"):
        a = df.apply(lambda row: row["qty"] * row["price"], axis=1)
    with timed("zip"):
        b = pd.Series([q * p for q, p in zip(df["qty"], df["price"])])
    with timed("columns"):
        c = df["qty"] * df["price"]

print("the same answer:", bool(np.allclose(a, c) and np.allclose(b, c)))
print("from slow to fast:", sorted(times, key=times.get, reverse=True))
print("columns more than 50 times faster than apply:", times["apply"] > 50 * times["columns"])`,
      B('أسبوع كامل في تحويل التقرير إلى مكتبة أسرع. صار 38 ثانية بدلاً من 40. الوقت كله كان في قراءة ملف Excel، ولم يقسه أحد.', 'A whole week went into moving the report to a faster library. It took 38 seconds in place of 40. All of the time was in reading an Excel file, and nobody had measured it.'), { run: 1 }),
    L(B('قاعدة صعبة بلا حلقة', 'A hard rule without a loop'),
      B('«المنطق معقد، فلا بد من `apply`». نادراً ما يصح هذا. اختر الأداة بشكل القاعدة:\n\n| القاعدة | الأداة |\n|---|---|\n| شروط بالترتيب، أول ما يصح يفوز | `np.select(conditions, choices, default)` |\n| من قيمة إلى قيمة | `s.map(dictionary)` |\n| من قيمتين أو ثلاث إلى قيمة | جدول صغير و`merge` |\n| شرائح أرقام | `pd.cut` |\n| شيء من الصف السابق | `groupby(...).shift()` |\n\n**القاعدة جدول، لا كود.** سعر الشحن حسب المنطقة والوزن: ضعه في جدول من ثمانية أسطر وادمجه. يقرؤه صاحب العمل، ويغيّره دون أن يلمس برنامجك.\n\n**ودالة بايثون لا بد منها؟** تنظيف اسم مدينة، أو تحليل رقم جوال. نادها على **القيم المختلفة** فقط:\n\n```\nnames = {raw: clean_city(raw) for raw in df["city"].unique()}\ndf["city"] = df["city"].map(names)\n```\n\nمليون صف فيها أربعون طريقة لكتابة المدينة تعني أربعين نداء، لا مليوناً. وهذه أنفع حيلة في الدرس.\n\n**انتبه مع `np.select`:** تُحسب كل الخيارات لكل الصفوف، ثم يُختار. فالقسمة على صفر في خيار لم يُختر تحدث أيضاً. و`NaN` في الشرط `False`، فيقع الصف في `default`. اجعل `default` قيمة تلفت النظر، كـ `"?"`، لا خياراً عادياً.\n\nو`map` تعطي `NaN` لما ليس في القاموس. اسأل عنه: `df.loc[new.isna(), "city"].unique()`.',
        '“The logic is complicated, so it has to be `apply`.” That is rarely true. Choose the tool by the shape of the rule:\n\n| The rule | The tool |\n|---|---|\n| conditions in order, the first true one wins | `np.select(conditions, choices, default)` |\n| from a value to a value | `s.map(dictionary)` |\n| from two or three values to a value | a small table and a `merge` |\n| bands of numbers | `pd.cut` |\n| something from the row before | `groupby(...).shift()` |\n\n**A rule is a table, and not code.** The price of shipping by region and weight: put it into a table of eight lines, and merge it. The owner of the business can read it, and change it without touching your program.\n\n**Does it really have to be a Python function?** Cleaning the name of a city, or reading a phone number. Call it for the **different values** only:\n\n```\nnames = {raw: clean_city(raw) for raw in df["city"].unique()}\ndf["city"] = df["city"].map(names)\n```\n\nA million rows with forty ways to write a city are forty calls, and not a million. This is the most useful trick of the lesson.\n\n**Careful with `np.select`:** all choices are worked out for all rows, and then one is chosen. So a division by zero in a choice that is not taken happens too. And a `NaN` in a condition is `False`, so the row falls into the `default`. Make the `default` a value that catches the eye, such as `"?"`, and not one of the ordinary choices.\n\nA `map` gives a `NaN` for what is not in the dictionary. Ask about it: `df.loc[new.isna(), "city"].unique()`.'),
      `import numpy as np
import pandas as pd

df = pd.DataFrame({"region": ["north", "south", "north", "west"], "kg": [0.5, 7, 30, None], "vip": [False, True, False, False],
                   "city": ["RUH", " riyadh", "RUH", "Jedda"]})
df["band"] = pd.cut(df["kg"], [0, 1, 10, 50], labels=["small", "medium", "large"]).astype("str")

rates = pd.DataFrame({"region": ["north", "north", "south", "south"], "band": ["small", "large", "small", "medium"], "sar": [15, 60, 20, 35]})
df = df.merge(rates, on=["region", "band"], how="left", validate="many_to_one")
df["kind"] = np.select([df["vip"], df["sar"].isna(), df["sar"] > 50], ["free", "ask us", "by truck"], default="by van")
print(df.drop(columns="city"))

calls = 0
def clean_city(raw):                                  # slow, and only Python can do it
    global calls
    calls += 1
    return {"ruh": "Riyadh", "jedda": "Jeddah"}.get(raw.strip().lower(), raw.strip().title())

many = pd.concat([df["city"]] * 25_000, ignore_index=True)
clean = many.map({raw: clean_city(raw) for raw in many.unique()})
print(len(many), "rows,", calls, "calls:", clean.value_counts().to_dict())`,
      B('`np.select(..., default="paid")`. كل صف لم يفهمه البرنامج صار «مدفوعاً»، ومنها فواتير لم تصل حالتها بعد. ظهر الأمر بعد شهرين.', '`np.select(..., default="paid")`. Each row that the program did not understand became “paid”, and among them were invoices whose state had not come yet. It showed after two months.'), { run: 1 }),
    L(B('نوع أصغر، وحدوده', 'A smaller type, and its limits'),
      B('الجدول يأكل الذاكرة. انظر أي عمود يأكلها: `df.memory_usage(deep=True)`. في جدول المليون صف: كل عمود أرقام 8 ميجابايت، وعمود المدينة 13.4.\n\n- **`category`** للنصوص القليلة المتكررة: المدينة من 13.4 إلى 1. لكن عمود ملاحظات كلها مختلفة **يكبر** بها، لأنها تحفظ القاموس والأرقام معاً. القاعدة: إن كانت القيم المختلفة أقل من نصف الصفوف.\n- **أعداد أصغر**: `int8` بايت واحد بدلاً من ثمانية.\n\n**وهنا الخطر.** `int8` تحمل من -128 إلى 127 فقط، ولا أحد يحذرك:\n\n```\npd.Series([300]).astype("int8")        # 44\npd.Series([100], dtype="int8") * 2     # -56\n```\n\nالرقم الأول **لُفّ** حول الحد بلا خطأ، والثاني تجاوزه عند الحساب. (المجموع `sum()` آمن، لأن pandas تجمع في `int64`.) إن أردت الأصغر فاسأل pandas أن تختار بعد أن ترى القيم: `pd.to_numeric(s, downcast="integer")`، واحسب بـ `int64`.\n\n**نصيحتي:** `category` للمتكرر، و`usecols` أو `columns=` كي لا تقرأ ما لا تحتاج إليه. هذان يكفيان في أكثر الحالات. واترك تصغير الأعداد لمن قاس ووجد أنه يحتاج إليه.\n\n**وفخ في `category`:** بعد الفلتر تبقى القيم التي ذهبت في القائمة. فتظهر «جدة: 0» في `value_counts`، وفي كل `groupby` تكتب فيه `observed=False`. `s.cat.remove_unused_categories()` تنظفها.\n\nوالمبالغ؟ بالهللات في `int64`، كما اتفقنا. لا `float32` أبداً: سبعة أرقام فقط، ومبلغ 1,234,567.89 يصير 1,234,567.875.',
        'The table eats up the memory. See which column does it: `df.memory_usage(deep=True)`. In the table with a million rows each column of numbers is 8 MB, and the column of the city is 13.4.\n\n- **`category`** for a few texts that repeat: the city goes from 13.4 to 1. But a column of notes that are all different gets **larger** by it, as it keeps the dictionary and the numbers too. The rule: if the different values are fewer than half of the rows.\n- **Smaller whole numbers**: an `int8` is one byte in place of eight.\n\n**Here is the danger.** An `int8` only holds from -128 to 127, and nobody warns you:\n\n```\npd.Series([300]).astype("int8")        # 44\npd.Series([100], dtype="int8") * 2     # -56\n```\n\nThe first number was **wrapped around** the limit with no error, and the second went over it while counting. (A `sum()` is safe, as pandas adds up in an `int64`.) If you want the smaller one, let pandas choose after it has seen the values: `pd.to_numeric(s, downcast="integer")`, and count in `int64`.\n\n**My advice:** a `category` for what repeats, and `usecols` or `columns=` so that you do not read what you do not need. These two are enough in most cases. Leave the smaller numbers to those who have measured, and found that they need them.\n\n**A trap in `category`:** after a filter, the values that are gone stay on the list. So “Jeddah: 0” shows up in a `value_counts`, and in each `groupby` with an `observed=False`. A `s.cat.remove_unused_categories()` cleans them out.\n\nAnd money? In halalas, as an `int64`, as we agreed. Never a `float32`: it has only seven digits, and an amount of 1,234,567.89 becomes 1,234,567.875.'),
      `import numpy as np
import pandas as pd

n = 50_000
df = pd.DataFrame({"city": ["Riyadh", "Jeddah", "Dammam", "Abha", "Taif"] * (n // 5), "note": [f"note number {i}" for i in range(n)], "qty": [i % 7 for i in range(n)]})
size = lambda s: s.memory_usage(index=False, deep=True)
for name in ("city", "note"):
    print(f"{name}: as category it is {size(df[name].astype('category')) / size(df[name]):.2f} of its size")
small = pd.to_numeric(df["qty"], downcast="integer")
print("qty:", df["qty"].dtype, "->", small.dtype, "|", size(df["qty"]) // size(small), "times smaller")

print("300 as int8:", pd.Series([300]).astype("int8")[0])
q = pd.Series([100, 2], dtype="int8")
print("times two:", (q * 2).tolist(), "| the sum:", q.sum())
print("pandas chooses for 300:", pd.to_numeric(pd.Series([1, 300]), downcast="integer").dtype)
print("float32:", float(np.float32(1_234_567.89)))

city = df["city"].astype("category")
only = city[city.isin(["Abha", "Taif"])]
print(only.value_counts().to_dict())
print(only.cat.remove_unused_categories().value_counts().to_dict())`,
      B('كمية المستودع في `int8` «لأنها لا تتجاوز المئة». في رمضان طلب فرع 150 كرتوناً، فظهرت -106، واعتبرها البرنامج مرتجعاً.', 'The quantity of the store was an `int8`, “as it is never above a hundred”. In Ramadan a shop ordered 150 boxes. It showed as -106, and the program took it for a return.'), { run: 1 }),
    L(B('Parquet: ملف يعرف أعمدته', 'Parquet: a file that knows its columns'),
      B('CSV نص: كل قراءة تحلل كل حرف، وتخمّن كل نوع، وتقرأ كل عمود. **Parquet** يخزن **الأعمدة** منفصلة ومضغوطة، ومعها أنواعها. وله ملخص يقول أصغر قيمة وأكبرها في كل جزء. فتستطيع أن تقول:\n\n```\npd.read_parquet("sales.parquet",\n                columns=["city", "halalas"],\n                filters=[("day", ">=", pd.Timestamp("2027-01-01"))])\n```\n\nولا يُقرأ من القرص إلا ما طلبت. ويحتاج إلى مكتبة `pyarrow`.\n\n**ومجلد مقسّم** حين يكبر الملف، ويأتي منه جزء كل شهر:\n\n```\ndf.to_parquet("sales", partition_cols=["month"], index=False,\n              existing_data_behavior="delete_matching")\n```\n\nيصنع `sales/month=2027-01/...`. وقراءة شهر واحد لا تفتح البقية.\n\n**والسطر الأخير مهم.** بدونه، تشغيل الشهر مرة ثانية **يضيف** ملفاً آخر بجانب الأول، فيتضاعف الشهر بلا خطأ. ومعه يُستبدل الشهر نفسه. (قاعدة عامة: كل عمل قد يُعاد يجب أن يعطي النتيجة نفسها.)\n\n**متى لا يصلح؟**\n\n- لإنسان يفتحه في Excel. أعطه xlsx.\n- لإضافة سطر كل دقيقة. الملف لا يُعدَّل، بل يُكتب كله. استعمل قاعدة بيانات.\n- لملايين الملفات الصغيرة. قسّم بشيء قيمه قليلة: الشهر، لا رقم العميل.\n\n**العادة التي تتبعها فرق البيانات:** الملف الخام كما وصل لا يُلمس، ثم نسخة منظفة Parquet يقرأ منها كل تقرير.',
        'A CSV is text: each time you read it, each character is parsed, each type is guessed, and each column is read. **Parquet** keeps the **columns** apart and compressed, along with their types. It has a summary with the smallest and the greatest value of each part. So you can say:\n\n```\npd.read_parquet("sales.parquet",\n                columns=["city", "halalas"],\n                filters=[("day", ">=", pd.Timestamp("2027-01-01"))])\n```\n\nOnly what you asked for is read from the disk. It needs the library `pyarrow`.\n\n**A folder in parts**, when the file gets large, and a piece of it comes each month:\n\n```\ndf.to_parquet("sales", partition_cols=["month"], index=False,\n              existing_data_behavior="delete_matching")\n```\n\nThis makes `sales/month=2027-01/...`. Reading one month does not open the others.\n\n**The last line matters.** Without it, running the month a second time **adds** another file next to the first, and the month is double, with no error. With it, that month is replaced. (A general rule: any job that may run again has to give the same result.)\n\n**When is it not right?**\n\n- For a person who opens it in Excel. Give them an xlsx.\n- For adding a line each minute. The file is not changed, but written as a whole. Use a database.\n- For millions of small files. Split by something with few values: the month, and not the number of the customer.\n\n**The habit of data teams:** the raw file stays untouched, just as it came, and next to it is a clean copy in Parquet, which all reports read.'),
      `import tempfile
from pathlib import Path
import pandas as pd
import pyarrow                                       # pandas needs it for Parquet

df = pd.DataFrame({"day": pd.date_range("2027-01-01", periods=9000, freq="15min"), "sku": ["0071", "0072", "0073"] * 3000,
                   "city": ["Riyadh", "Jeddah"] * 4500, "halalas": range(9000)})
df["month"] = df["day"].dt.strftime("%Y-%m")

with tempfile.TemporaryDirectory() as folder:
    folder = Path(folder)
    df.to_csv(folder / "sales.csv", index=False)
    df.to_parquet(folder / "sales.parquet", index=False)
    print("the CSV is", round((folder / "sales.csv").stat().st_size / (folder / "sales.parquet").stat().st_size), "times larger")
    from_csv, from_parquet = pd.read_csv(folder / "sales.csv"), pd.read_parquet(folder / "sales.parquet")
    print("CSV:    ", from_csv.loc[0, "sku"], from_csv["day"].dtype)
    print("Parquet:", from_parquet.loc[0, "sku"], from_parquet["day"].dtype)
    part = pd.read_parquet(folder / "sales.parquet", columns=["halalas"], filters=[("city", "==", "Jeddah"), ("month", "==", "2027-03")])
    print("only what I asked for:", part.shape)

    store = folder / "sales"
    df.to_parquet(store, partition_cols=["month"], index=False)
    print(sorted(p.name for p in store.iterdir()))
    march = df[df["month"] == "2027-03"]
    march.to_parquet(store, partition_cols=["month"], index=False)
    print("run again:", len(pd.read_parquet(store)) - len(df), "rows too many")
    march.to_parquet(store, partition_cols=["month"], index=False, existing_data_behavior="delete_matching")
    print("run again, with delete_matching:", len(pd.read_parquet(store)) - len(df))`,
      B('عمل ليلي يكتب شهراً في مجلد مقسّم. فشل مرة وأُعيد، فتضاعف نوفمبر. لم يلاحظ أحد حتى قورن بنوفمبر الذي بعده: «هبوط 50%».', 'A nightly job wrote a month into a folder in parts. It failed once and was run again, and November was double. Nobody saw it until the next November was compared with it: “down by 50%”.'), { run: 1 }),
    L(B('أكبر من الذاكرة: أي الأرقام تُجمع؟', 'Larger than the memory: which numbers add up?'),
      B('تقرأ الملف قطعة قطعة، وتلخص كل قطعة، ثم تلخص الملخصات. هذا ما عرفته في الأسبوع 19. والسؤال: **أي ملخص يصح جمعه؟**\n\n| الرقم | من كل قطعة | في الآخر |\n|---|---|---|\n| المجموع والعدد | `sum`، `size` | اجمعها |\n| الأصغر والأكبر | `min`، `max` | أصغرها وأكبرها |\n| **المتوسط** | المجموع **و**العدد | اقسم في الآخر فقط |\n| أعلى 10 طلبات | أعلى 10 من كل قطعة | أعلى 10 من الجميع |\n| **عدد العملاء المختلفين** | القيم نفسها، بلا تكرار | اجمعها وأزل التكرار |\n| **الوسيط** | لا يُجمع | عدّ كل قيمة، أو كل البيانات |\n\nمتوسط المتوسطات خطأ حين تختلف أحجام القطع، وآخر قطعة أصغر دائماً. وجمع «العملاء المختلفين» يعد من اشترى في قطعتين مرتين.\n\n**و«أعلى 10 مدن» ليست كأعلى 10 طلبات.** مدينة ليست في أعلى عشر في أي قطعة قد تكون الأولى في المجموع. فاجمع لكل المدن أولاً، ثم اختر.\n\n**الوسيط:** إن كانت القيم المختلفة قليلة (كميات، تقييمات) فعدّ كل قيمة في كل قطعة، واجمع العدادات، واستخرج الوسيط منها. وإن كانت كثيرة فأعط العمل لـ DuckDB غداً.\n\nوفي Parquet توجد القطع أيضاً:\n\n```\nwith pq.ParquetFile(path) as file:\n    for batch in file.iter_batches(batch_size=200_000, columns=[...]):\n        part = batch.to_pandas()\n```\n\n**والاختبار سهل:** ملف صغير تحسبه مرة كاملاً، ومرة بقطع من 3 صفوف. يجب أن يتطابق الجوابان. والقطع الصغيرة الغريبة تكشف أخطاء الجمع كلها.',
        'You read the file piece by piece, sum up each piece, and then sum up the summaries. You know this from week 19. The question is: **which summaries can be added up?**\n\n| The number | From each piece | At the end |\n|---|---|---|\n| total and count | `sum`, `size` | add them |\n| smallest and greatest | `min`, `max` | the smallest and the greatest of them |\n| **the mean** | the total **and** the count | divide only at the end |\n| the top 10 orders | the top 10 of each piece | the top 10 of them all |\n| **the number of different customers** | the values, each once | put them together, each once |\n| **the median** | cannot be added up | count each value, or take all of the data |\n\nA mean of means is wrong when the pieces differ in size, and the last piece is always smaller. If you add up “different customers”, somebody who bought in two pieces counts twice.\n\n**“The top 10 cities” is not like the top 10 orders.** A city that is in no piece among the first ten may be the first in total. So add up for all of the cities first, and then choose.\n\n**The median:** if there are few different values (quantities, ratings), count each value in each piece, add up the counters, and take the median out of them. If there are many, give the work to DuckDB tomorrow.\n\nParquet has pieces too:\n\n```\nwith pq.ParquetFile(path) as file:\n    for batch in file.iter_batches(batch_size=200_000, columns=[...]):\n        part = batch.to_pandas()\n```\n\n**The test is easy:** take a small file, work it out once as a whole, and once in pieces of 3 rows. Both answers have to be the same. Small, odd pieces find every mistake in the adding up.'),
      `import io
import pandas as pd

rows = [("Riyadh", "sara", 100), ("Riyadh", "omar", 300), ("Abha", "huda", 50), ("Riyadh", "sara", 200), ("Abha", "ali", 70), ("Abha", "huda", 90), ("Riyadh", "noor", 1000)]
text = pd.DataFrame(rows, columns=["city", "customer", "total"]).to_csv(index=False)

def by_city(pieces):
    sums, seen = [], []
    for part in pieces:
        sums.append(part.groupby("city")["total"].agg(["sum", "size", "max"]))
        seen.append(part[["city", "customer"]].drop_duplicates())
    all_sums = pd.concat(sums).groupby("city").agg(total=("sum", "sum"), orders=("size", "sum"), largest=("max", "max"))
    customers = pd.concat(seen).drop_duplicates().groupby("city").size()
    return all_sums.assign(mean=(all_sums["total"] / all_sums["orders"]).round(1), customers=customers)

whole = pd.read_csv(io.StringIO(text))
print(by_city([whole]))
for size in (1, 2, 3, 5):
    assert by_city(pd.read_csv(io.StringIO(text), chunksize=size)).equals(by_city([whole])), size
print("the same in pieces of 1, 2, 3 and 5")

pieces = [part["total"].mean() for part in pd.read_csv(io.StringIO(text), chunksize=3)]
print("mean of means:", round(sum(pieces) / len(pieces), 1), "| the mean:", round(whole["total"].mean(), 1))`,
      B('عدد العملاء المختلفين في السنة: جمع أعداد الشهور. خرج 48 ألفاً، والشركة كلها لها 9 آلاف. من يشتري كل شهر عُدّ اثنتي عشرة مرة.', 'The number of different customers in the year: the numbers of the months, added up. It came to 48 thousand, and the company has 9. Whoever buys each month was counted twelve times.'), { run: 1 })
  ],
  practice: [
    P('ضع `timed` حول كل خطوة في أبطأ تقرير عندك، واكتب الأوقات مرتبة.', 'Put `timed` around each step of your slowest report, and write down the times in order.', 'خطوة أو خطوتان تأخذان أكثر الوقت. ابدأ بالأولى فقط.', 'One or two steps take most of the time. Begin with the first, and only that.'),
    P('ابحث عن `apply(..., axis=1)` و`iterrows` في كودك. أي سطر من جدول «القاعدة والأداة» يناسب كلاً منها؟', 'Look for `apply(..., axis=1)` and `iterrows` in your code. Which line of the table “rule and tool” fits each?', 'أكثرها شروط بالترتيب، أو بحث في جدول.', 'Most of them are conditions in order, or a look into a table.'),
    P('حوّل قاعدة أسعار أو عمولة مكتوبة بـ `if` إلى جدول CSV صغير يُدمج.', 'Turn a rule about prices or commissions that is written with `if` into a small CSV table that is merged.', 'الناتج نفسه قبل التغيير وبعده، بـ `assert_frame_equal`.', 'The same result before and after the change, with an `assert_frame_equal`.'),
    P('اطبع `memory_usage(deep=True)` لأكبر جدول عندك، وجرّب `category` على أكبر عمود نص.', 'Print the `memory_usage(deep=True)` of your largest table, and try a `category` on its largest text column.', 'إن كانت القيم المختلفة قليلة صغر كثيراً. وإن كانت كلها مختلفة كبر.', 'If the different values are few, it gets much smaller. If they are all different, it gets larger.'),
    P('احفظ ملف CSV تقرؤه كثيراً بشكل Parquet، وقس القراءتين والحجمين.', 'Save a CSV that you read often as Parquet, and measure both the reading and the size.', 'أسرع وأصغر، والأنواع والأصفار في أول الأرقام باقية.', 'It is faster and smaller, and the types are kept, with the zeros at the start of numbers.'),
    P('شغّل خطوة تكتب في مجلد مقسّم مرتين، وعُد الصفوف بعد كل مرة.', 'Run a step that writes into a folder in parts twice, and count the rows after each.', 'مع `delete_matching` لا يتغير العدد. وبدونها يتضاعف.', 'With `delete_matching` the number does not change. Without it, it doubles.')
  ],
  drills: [
    D(B('اكتب `shipping(df)` بلا حلقة ولا `apply`: عمود جديد `fee`. بالترتيب: `vip` مجاناً 0، ثم الوزن `kg` ناقص أو غير موجب: -1 (يحتاج إلى إنسان)، ثم حتى 1 كيلو 15، ثم حتى 10 كيلو 30، وما فوقها 30 زائد 2 لكل كيلو بعد العشرة.', 'Write `shipping(df)` with no loop and no `apply`: a new column `fee`. In order: a `vip` is free, 0. Then a `kg` that is missing or not above zero: -1 (it needs a person). Then up to 1 kilo 15, then up to 10 kilos 30, and above that 30 and 2 more for each kilo after the ten.'),
      `import numpy as np

def shipping(df):
    fee = np.select([df["kg"] <= 1, df["kg"] <= 10], [15, 30], default=30 + 2 * (df["kg"] - 10))
    return df.assign(fee=fee)`,
      { test: `import pandas as pd
df = pd.DataFrame({"kg": [0.5, 1, 1.5, 10, 12, None, -3, None, 50], "vip": [False] * 7 + [True, True]})
got = shipping(df)["fee"].tolist()
assert got == [15, 15, 30, 30, 34, -1, -1, 0, 0], got
assert "fee" not in df` },
      [B('ضع `vip` أولاً، ثم `~(df["kg"] > 0)` التي تشمل الناقص.', 'Put `vip` first, and then `~(df["kg"] > 0)`, which takes in the missing ones.'), B('الأول الذي يصح يفوز، فالترتيب جزء من القاعدة.', 'The first that is true wins, so the order is a part of the rule.')],
      `import numpy as np

def shipping(df):
    kg = df["kg"]
    fee = np.select([df["vip"], ~(kg > 0), kg <= 1, kg <= 10], [0, -1, 15, 30], default=30 + 2 * (kg - 10))
    return df.assign(fee=fee)`),
    D(B('اكتب `map_once(series, function)`: عمود فيه ناتج `function` لكل قيمة، لكن الدالة تُنادى **مرة واحدة** لكل قيمة مختلفة، ولا تُنادى على الناقص (يبقى ناقصاً).', 'Write `map_once(series, function)`: a column with the result of `function` for each value, but the function is called **once** for each different value, and never for a missing one (which stays missing).'),
      `def map_once(series, function):
    return series.apply(function)`,
      { test: `import pandas as pd
calls = []
def slow(text):
    calls.append(text)
    return text.strip().title()
s = pd.Series([" abha", "taif", None, " abha", "taif", " abha"], index=list("uvwxyz"))
got = map_once(s, slow)
assert got.dropna().tolist() == ["Abha", "Taif", "Abha", "Taif", "Abha"], got.tolist()
assert got.isna().tolist() == [False, False, True, False, False, False] and got.index.tolist() == list("uvwxyz")
assert sorted(calls) == [" abha", "taif"], f"called {len(calls)} times: {calls}"` },
      [B('`series.dropna().unique()` هي القيم التي تحتاج إلى نداء.', 'The `series.dropna().unique()` is the values that need a call.'), B('ابنِ قاموساً ثم `series.map(...)`.', 'Build a dictionary, and then `series.map(...)`.')],
      `def map_once(series, function):
    return series.map({value: function(value) for value in series.dropna().unique()})`),
    D(B('اكتب `shrink(df)`: نسخة تحوّل كل عمود نص (`str`) قيمه المختلفة أقل من نصف الصفوف إلى `category`، وكل عمود أعداد صحيحة إلى أصغر نوع يحمل **كل** قيمه. البقية كما هي، والقيم لا تتغير.', 'Write `shrink(df)`: a copy in which each text column (`str`) whose different values are fewer than half of the rows becomes a `category`, and each column of whole numbers gets the smallest type that holds **all** of its values. The rest stays, and no value changes.'),
      `def shrink(df):
    for name in df.columns:
        if df[name].dtype == "int64":
            df[name] = df[name].astype("int8")
        else:
            df[name] = df[name].astype("category")
    return df`,
      { test: `import pandas as pd
df = pd.DataFrame({"city": ["Abha", "Taif", "Abha", "Abha", "Abha"], "note": list("abcde"), "qty": [1, 2, 3, 4, 5], "big": [1, 300, 2, 3, 70000], "price": [1.5, 2, 3, 4, 5]})
got = shrink(df)
assert {k: str(v) for k, v in got.dtypes.items()} == {"city": "category", "note": "str", "qty": "int8", "big": "int32", "price": "float64"}, got.dtypes.to_dict()
assert got.astype(df.dtypes.to_dict()).equals(df), "a value changed"
assert str(df["city"].dtype) == "str", "the original was changed"` },
      [B('`pd.to_numeric(column, downcast="integer")` تنظر إلى القيم قبل أن تختار.', 'A `pd.to_numeric(column, downcast="integer")` looks at the values before it chooses.'), B('`column.nunique() < len(df) / 2` هو الشرط، و`df.assign(**new)` تعطي جدولاً جديداً.', 'The condition is `column.nunique() < len(df) / 2`, and a `df.assign(**new)` gives a new table.')],
      `import pandas as pd

def shrink(df):
    new = {}
    for name, column in df.items():
        if pd.api.types.is_integer_dtype(column):
            new[name] = pd.to_numeric(column, downcast="integer")
        elif pd.api.types.is_string_dtype(column) and column.nunique() < len(df) / 2:
            new[name] = column.astype("category")
    return df.assign(**new)`),
    D(B('اكتب `summary(pieces)`: `pieces` جداول متتابعة فيها `customer` و`total`. أعد قاموساً: `orders` و`mean` (مقرب إلى رقمين) و`customers` (المختلفون) و`top` (أكبر ثلاثة مبالغ، من الأكبر). لا تحتفظ بالقطع كلها.', 'Write `summary(pieces)`: `pieces` are tables, one after the other, with a `customer` and a `total`. Return a dictionary: `orders`, `mean` (with two digits), `customers` (the different ones), and `top` (the three largest amounts, from the largest). Do not keep all of the pieces.'),
      `def summary(pieces):
    pieces = list(pieces)
    return {"orders": sum(len(p) for p in pieces),
            "mean": round(sum(p["total"].mean() for p in pieces) / len(pieces), 2),
            "customers": sum(p["customer"].nunique() for p in pieces),
            "top": sorted((p["total"].max() for p in pieces), reverse=True)[:3]}`,
      { test: `import pandas as pd
df = pd.DataFrame({"customer": list("abacabd"), "total": [10, 90, 80, 70, 5, 6, 1]})
right = {"orders": 7, "mean": 37.43, "customers": 4, "top": [90, 80, 70]}
for size in (1, 2, 3, 7):
    got = summary(df.iloc[i:i + size] for i in range(0, len(df), size))
    assert got == right, f"in pieces of {size}: {got}"` },
      [B('احمل أربعة أشياء: العدد، والمجموع، ومجموعة `set` للعملاء، وقائمة أكبر ثلاثة.', 'Carry four things: the count, the total, a `set` of customers, and a list of the largest three.'), B('`sorted(top + part["total"].tolist(), reverse=True)[:3]` بعد كل قطعة.', 'A `sorted(top + part["total"].tolist(), reverse=True)[:3]` after each piece.')],
      `def summary(pieces):
    orders, total, customers, top = 0, 0, set(), []
    for part in pieces:
        orders += len(part)
        total += part["total"].sum()
        customers.update(part["customer"].unique())
        top = sorted(top + part["total"].nlargest(3).tolist(), reverse=True)[:3]
    return {"orders": orders, "mean": round(float(total / orders), 2), "customers": len(customers), "top": top}`),
    D(B('اكتب `median_of(counts)`: `counts` قاموس من كل قيمة إلى عدد مرات ظهورها (جمعته من قطع كثيرة). أعد الوسيط دون أن تصنع قائمة بكل القيم. إن كان العدد زوجياً فمتوسط الاثنتين في الوسط.', 'Write `median_of(counts)`: `counts` is a dictionary from each value to how often it was there (added up from many pieces). Return the median, without making a list of all the values. If the number is even, it is the mean of the two in the middle.'),
      `def median_of(counts):
    values = sorted(counts)
    return values[len(values) // 2]`,
      { test: `assert median_of({5: 1, 1: 3, 2: 1}) == 1
assert median_of({1: 2, 4: 2}) == 2.5
assert median_of({3: 1}) == 3
assert median_of({1: 10**12, 2: 10**12 + 1}) == 2, "a million million values: no lists"
assert median_of({7: 5, 1: 2, 9: 3}) == 7` },
      [B('امش على القيم مرتبة، واجمع الأعداد حتى تصل إلى المكان المطلوب.', 'Walk over the sorted values, and add up the counts until you reach the place.'), B('المكانان: `(n - 1) // 2` و`n // 2`، ويتساويان حين يكون العدد فردياً.', 'The two places are `(n - 1) // 2` and `n // 2`, which are the same when the number is odd.')],
      `def median_of(counts):
    n = sum(counts.values())

    def at(place):
        passed = 0
        for value in sorted(counts):
            passed += counts[value]
            if place < passed:
                return value

    low, high = at((n - 1) // 2), at(n // 2)
    return low if low == high else (low + high) / 2`)
  ],
  code: [
    C(B('أين ذهبت الذاكرة والوقت؟ تقرير لأي سلسلة خطوات', 'Where did the memory and the time go? A report for any chain of steps'), `from time import perf_counter
import pandas as pd

def watch(df, *steps):
    """Runs the functions one after another, and prints rows, columns, megabytes and time for each."""
    print(f"{'step':<14}{'rows':>8}{'cols':>6}{'MB':>8}{'ms':>8}")
    for step in (lambda t: t, *steps):
        start = perf_counter()
        df = step(df)
        ms = (perf_counter() - start) * 1000
        name = "(start)" if step.__name__ == "<lambda>" else step.__name__
        print(f"{name:<14}{len(df):>8}{df.shape[1]:>6}{df.memory_usage(deep=True).sum() / 1e6:>8.2f}{ms:>8.1f}")
    return df

def only_paid(t): return t[t["paid"]]
def as_category(t): return t.assign(city=t["city"].astype("category"))
def by_city(t): return t.groupby("city", as_index=False, observed=True)["total"].sum()

n = 60_000
df = pd.DataFrame({"city": ["Riyadh", "Abha", "Taif"] * (n // 3), "paid": [True, True, False, True] * (n // 4), "total": range(n)})
print(watch(df, only_paid, as_category, by_city))`),
    C(B('من CSV كبير إلى Parquet، قطعة قطعة', 'From a large CSV to Parquet, piece by piece'), `import tempfile
from pathlib import Path
import pandas as pd
import pyarrow as pa
import pyarrow.parquet as pq

def csv_to_parquet(source, target, types, dates=(), size=200_000):
    """Never holds more than one piece in the memory. The schema of the first piece binds all of the others."""
    rows, writer = 0, None
    try:
        for part in pd.read_csv(source, dtype=types, parse_dates=list(dates), chunksize=size):
            table = pa.Table.from_pandas(part, schema=writer.schema if writer else None, preserve_index=False)
            writer = writer or pq.ParquetWriter(target, table.schema)
            writer.write_table(table)
            rows += len(part)
    finally:
        if writer:
            writer.close()
    return rows

with tempfile.TemporaryDirectory() as folder:
    source, target = Path(folder, "sales.csv"), Path(folder, "sales.parquet")
    pd.DataFrame({"sku": ["0071", "0072"] * 500, "qty": [1, None] * 500, "day": "2027-01-05"}).to_csv(source, index=False)
    print(csv_to_parquet(source, target, {"sku": "str", "qty": "Int64"}, ["day"], size=300), "rows")
    back = pd.read_parquet(target)
    print(len(back), back["sku"][0], back["qty"].dtype, back["qty"].isna().sum())`)
  ],
  words: [
    W('to time a step', 'يقيس كم أخذت خطوة من الوقت', 'to measure how long a step takes', 'Time each step before you change anything.'),
    W('rule table', 'قاعدة مكتوبة في جدول صغير بدلاً من الكود', 'a rule that is written in a small table, and not in the code', 'The shipping prices are a rule table that the owner can edit.'),
    W('integer overflow', 'تجاوز العدد لحد نوعه فيلتف إلى قيمة خاطئة', 'a number going over the limit of its type and turning into a wrong one', 'Because of an integer overflow, 150 boxes became -106.'),
    W('Parquet', 'صيغة ملف تخزن الأعمدة منفصلة ومعها أنواعها', 'a file format that keeps columns apart, with their types', 'The clean copy of the sales is one Parquet file for each month.'),
    W('data partition', 'قسم من البيانات في مجلد خاص به، كشهر واحد', 'a part of the data in a folder of its own, such as one month', 'The job replaces only the data partition of March.'),
    W('column store', 'تخزين يحفظ كل عمود وحده', 'storage that keeps each column by itself', 'A column store reads two columns without touching the other forty.')
  ],
  read: [
    R('pandas: Enhancing performance and scaling', 'https://pandas.pydata.org/docs/user_guide/scale.html', 'صفحة قصيرة: أعمدة أقل، وأنواع أفضل، وقطع.', 'A short page: fewer columns, better types, and pieces.'),
    R('pandas: read_parquet', 'https://pandas.pydata.org/docs/reference/api/pandas.read_parquet.html', 'انظر إلى columns وfilters، والأمثلة في الآخر.', 'Look at columns and filters, and the examples at the end.')
  ],
  challenge: B('اصنع جدولاً من مليوني صف بـ NumPy، واكتب التقرير نفسه بثلاث طرق: CSV كاملاً، وCSV قطعة قطعة، وParquet بأعمدة وفلتر. اكتب جدولاً: الوقت، وأكبر ذاكرة، وعدد الأسطر. ثم أجب: لو كان هذا عملك كل يوم فأيها تختار، ولو كان مرة في السنة؟',
    'Make a table of two million rows with NumPy, and write the same report in three ways: the CSV as a whole, the CSV piece by piece, and Parquet with columns and a filter. Write a table: the time, the largest memory, and the lines of code. Then answer: which one do you choose if you do this every day, and which if you do it once a year?'),
  quiz: [
    Q(B('التقرير بطيء. ما أول شيء تفعله؟', 'The report is slow. What do you do first?'), [B('أقيس كل خطوة', 'Measure each step'), B('أنقله إلى Polars', 'Move it to Polars'), B('أستبدل `apply` بحلقة', 'Turn `apply` into a loop'), B('أحول الأعداد إلى `int8`', 'Turn the numbers into `int8`')],
      B('الوقت غالباً في خطوة أو خطوتين، وكثيراً ما تكونان في غير ما تظن.', 'Mostly the time is in one or two steps, and often not in the ones that you think.')),
    Q(B('`pd.Series([300]).astype("int8")` — ماذا يحدث؟', '`pd.Series([300]).astype("int8")`: what happens?'), [B('يصير 44 بلا تحذير', 'It is 44, with no warning'), B('يرفع `OverflowError`', 'It raises an `OverflowError`'), B('يصير 127، أكبر قيمة', 'It is 127, the largest value'), B('يبقى 300 بنوع أكبر', 'It stays 300, in a larger type')],
      B('يلتف حول الحد: 300 ناقص 256. فاترك pandas تختار بـ downcast بعد أن ترى القيم.', 'It wraps around the limit: 300 less 256. So let pandas choose with a downcast, after it has seen the values.'), 'import pandas as pd\nprint(f"It is {pd.Series([300]).astype(\'int8\')[0]}, with no warning")'),
    Q(B('دالة بطيئة تنظف اسم المدينة، ومليون صف فيها 40 كتابة مختلفة. ما الأفضل؟', 'A slow function cleans the name of the city, and a million rows have 40 different spellings. What is best?'), [B('أناديها 40 مرة ثم `map`', 'Call it 40 times, and then `map`'), B('`df["city"].apply(clean)`', '`df["city"].apply(clean)`'), B('`iterrows` مع قاموس نتائج', '`iterrows` with a dictionary'), B('`chunksize` مع `apply`', '`chunksize` with an `apply`')],
      B('القيم المختلفة فقط تحتاج إلى نداء. والباقي بحث في قاموس، وهذا سريع.', 'Only the different values need a call. The rest is a look into a dictionary, which is fast.')),
    Q(B('أي رقم تستطيع أن تجمعه من ملخصات القطع مباشرة؟', 'Which number can you add up straight from the summaries of the pieces?'), [B('عدد الطلبات', 'The number of orders'), B('متوسط الطلب', 'The mean order'), B('عدد العملاء المختلفين', 'The different customers'), B('وسيط المبلغ', 'The median amount')],
      B('المتوسط يحتاج إلى المجموع والعدد، والعملاء إلى إزالة التكرار، والوسيط لا يُجمع.', 'A mean needs the total and the count, customers need each to count once, and a median does not add up.')),
    Q(B('عمل ليلي يكتب شهراً في مجلد Parquet مقسّم، وقد يُعاد تشغيله. ماذا يحتاج؟', 'A nightly job writes a month into a Parquet folder in parts, and may run again. What does it need?'), ['`existing_data_behavior="delete_matching"`', '`compression="gzip", compression_level=9`', '`index=False, coerce_timestamps="ms"`', '`engine="pyarrow", index=False`'],
      B('تستبدل الشهر نفسه. وبدونها يُضاف ملف ثان، ويتضاعف الشهر بلا خطأ.', 'It replaces that month. Without it, a second file is added, and the month is double with no error.')),
    Q(B('عمود ملاحظات، كل قيمة فيه مختلفة. ماذا تفعل به `category`؟', 'A column of notes, each of them different. What does a `category` do to it?'), [B('تزيد ذاكرته', 'It takes more memory'), B('تصغره كثيراً', 'It gets much smaller'), B('ترفع خطأ', 'It raises an error'), B('تقص النصوص الطويلة', 'It cuts long texts')],
      B('تحفظ كل النصوص في القاموس، وفوقها رقماً لكل صف. فلا توفير بلا تكرار.', 'It keeps all of the texts in the dictionary, and a number for each row on top. Where nothing repeats, nothing is saved.'), 'import pandas as pd\ns = pd.Series([f"note number {i}" for i in range(5000)])\nm = lambda x: x.memory_usage(index=False, deep=True)\nprint("It takes more memory" if m(s.astype("category")) > m(s) else "no")'),
    T(B('أكمل: اقرأ عمودين فقط من Parquet: ‏`pd.read_parquet(path, ____=["city", "qty"])`', 'Complete it: read only two columns from a Parquet file: `pd.read_parquet(path, ____=["city", "qty"])`'), ['columns'], B('وفي read_csv اسمها usecols. وهناك يُقرأ النص كله رغم ذلك.', 'In a read_csv it is called usecols, and there all of the text is read anyway.')),
    T(B('ماذا يطبع هذا؟\n\n```\nq = pd.Series([100], dtype="int8")\nprint((q * 2)[0])\n```', 'What does this print?\n\n```\nq = pd.Series([100], dtype="int8")\nprint((q * 2)[0])\n```'), ['-56'], B('200 أكبر من 127، فيلتف العدد: 200 ناقص 256. ولا خطأ يظهر.', '200 is above 127, so it wraps around: 200 less 256. No error shows.'), null, 'import pandas as pd\nq = pd.Series([100], dtype="int8")\nprint((q * 2)[0])'),
    O(B('رتّب خطوات تسريع تقرير.', 'Put the steps of making a report faster in order.'), [B('احفظ الناتج الحالي للمقارنة', 'Keep the current result, to compare with'), B('قس كل خطوة', 'Measure each step'), B('غيّر أبطأ خطوة وحدها', 'Change the slowest step, and only that'), B('تأكد أن الناتج لم يتغير', 'Make sure that the result is the same'), B('قس ثانية، وقف إن كان كافياً', 'Measure again, and stop if it is enough')],
      B('ناتج أسرع وخاطئ ليس تحسيناً. ولهذا يُحفظ القديم أولاً.', 'A faster result that is wrong is not better. That is why you keep the old one first.'))
  ]
};
