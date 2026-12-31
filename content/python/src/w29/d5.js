// Python week 29, day 5 — Polars and DuckDB: expressions, what they refuse and pandas lets through, a plan before the work, SQL on files, and moving over with a proof.
// Checked 2026-12-30 with Python 3.14.10, Polars 2.2.0, DuckDB 2.0.1 and pandas 3.0.6 here, and with Polars 1.33.1 and DuckDB 1.5.1 in the page (there Polars cannot scan files, so those examples are only shown). Times: a laptop with six cores.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('Polars وDuckDB: متى، وكيف تنتقل بأمان؟', 'Polars and DuckDB: when, and how do you move safely?'),
  goal: B('تكتب التقرير نفسه بأداتين أسرع، وتعرف أين تختلفان عن pandas في المعنى لا في الكتابة فقط، وتثبت أن الأرقام لم تتغير.',
    'You write the same report with two faster tools, know where they differ from pandas in meaning and not only in spelling, and prove that the numbers have not changed.'),
  learn: [
    L(B('Polars: جملة تصف العمود', 'Polars: a sentence that describes the column'),
      B('**Polars** مكتبة جداول كُتبت بلغة Rust، وتعمل على كل أنوية المعالج معاً. لا تكتب فيها `df["a"] * 2`، بل **تعبيراً** (expression): وصفاً لعمود، لم يُحسب بعد:\n\n```\nimport polars as pl\n\npl.col("qty") * pl.col("price")\n```\n\nوتضعه في واحد من أربعة أماكن:\n\n| المكان | ماذا يفعل |\n|---|---|\n| `df.with_columns(total=...)` | يضيف أعمدة |\n| `df.select(...)` | يبقي هذه الأعمدة فقط |\n| `df.filter(...)` | يختار صفوفاً |\n| `df.group_by("city").agg(...)` | رقم لكل مجموعة |\n\nوالتعبير نفسه يصلح في الأربعة. ومعه:\n\n- `pl.when(شرط).then(قيمة).otherwise(قيمة)` بدلاً من `np.select`. والنص هنا اسم عمود، فالكلمة نفسها تُكتب `pl.lit("big")`.\n- `.over("city")` هي `transform`: رقم المجموعة بجانب كل صف.\n- `pl.len()` عدد الصفوف.\n- داخل `agg` تستطيع أن تفلتر: `pl.col("total").filter(pl.col("paid")).sum()`.\n\n**لا يوجد index.** لا محاذاة، ولا `reset_index`، ولا أسماء صفوف مكررة. نصف مفاجآت اليوم الأول لا وجود لها هنا.\n\n**فخ البداية:** الأعمدة في `with_columns` واحدة تُحسب **معاً**، فلا يرى أحدها الآخر. عمود يعتمد على عمود جديد يحتاج إلى `with_columns` ثانية.',
        '**Polars** is a library for tables that is written in Rust, and works on all cores of the processor together. You do not write `df["a"] * 2` in it, but an **expression**: the description of a column that has not been worked out yet:\n\n```\nimport polars as pl\n\npl.col("qty") * pl.col("price")\n```\n\nYou put it into one of four places:\n\n| The place | What it does |\n|---|---|\n| `df.with_columns(total=...)` | adds columns |\n| `df.select(...)` | keeps only these columns |\n| `df.filter(...)` | chooses rows |\n| `df.group_by("city").agg(...)` | a number for each group |\n\nThe same expression fits into all four. Along with it:\n\n- `pl.when(condition).then(value).otherwise(value)`, in place of `np.select`. A text here is the name of a column, so the word itself is written `pl.lit("big")`.\n- `.over("city")` is the `transform`: the number of the group next to each row.\n- `pl.len()` is the number of rows.\n- Inside an `agg` you can filter: `pl.col("total").filter(pl.col("paid")).sum()`.\n\n**There is no index.** No alignment, no `reset_index`, no repeated row names. Half of the surprises of day one do not exist here.\n\n**The trap for beginners:** the columns in one `with_columns` are worked out **together**, so none of them can see another. A column that needs a new column needs a second `with_columns`.'),
      `import polars as pl

df = pl.DataFrame({"city": ["Riyadh", "Abha", "Riyadh", "Abha"], "qty": [2, 1, 3, 4], "price": [10, 50, 10, 5], "paid": [True, True, False, True]})
df = df.with_columns(total=pl.col("qty") * pl.col("price"))
df = df.with_columns(share=(pl.col("total") / pl.col("total").sum().over("city")).round(2),
                     size=pl.when(pl.col("total") >= 30).then(pl.lit("big")).otherwise(pl.lit("small")))
print(df.drop("qty", "price"))

report = (df.group_by("city")
          .agg(pl.len().alias("orders"), pl.col("total").sum(), paid=pl.col("total").filter(pl.col("paid")).sum())
          .sort("total", descending=True))
print(report.to_dicts())

try:
    df.with_columns(double=pl.col("total") * 2, four=pl.col("double") * 2)
except pl.exceptions.ColumnNotFoundError as error:
    print("ColumnNotFoundError:", str(error).splitlines()[0][:32])`,
      B('`.then("paid")`: ظن أنها الكلمة، وهي اسم عمود. وُجد في الجدول عمود اسمه `paid`، فلم يظهر خطأ، وامتلأ العمود بـ `true` و`false`.', '`.then("paid")`: they thought that it is the word, and it is the name of a column. The table had a column called `paid`, so there was no error, and the result was full of `true` and `false`.'), { run: 1 }),
    L(B('ليست pandas بأسماء أخرى', 'It is not pandas with other names'),
      B('نقل سطر سطراً يعطي أحياناً رقماً آخر بلا خطأ. هذه الفروق، وقد جُرّبت كلها:\n\n| السؤال | pandas | Polars |\n|---|---|---|\n| الناقص | `NaN` | `null`، و`NaN` شيء آخر |\n| `col != 1` لصف ناقص | يدخل | لا يدخل |\n| مجموع فيه `NaN` | يتجاهله | الناتج `NaN` |\n| دمج ناقص مع ناقص | يلتقيان | لا يلتقيان |\n| مجموعة الناقص في التجميع | تُحذف | تبقى |\n| قائمة فارغة في `explode` | صف ناقص | لا صف (من 2.0) |\n| ترتيب المجموعات | مرتبة بالاسم | **بلا ترتيب** |\n| ترتيب الصفوف بعد `join` | ترتيب الأول | **غير مضمون** |\n\n**الترتيب أخطرها.** تعمل الأنوية معاً، ومن انتهى أولاً يكتب أولاً. فقد ترى الترتيب الذي تريده ألف مرة، ثم لا تراه. اكتب دائماً `.sort(...)` في الآخر، أو `maintain_order="left"` في الدمج. والنسخة 2.0 (‏2026) وسّعت هذا، فكود قديم قد يتغير ترتيبه.\n\n**وما ترفضه Polars فائدة لك:**\n\n- نص مع رقم: خطأ، لا تخمين.\n- `cast(pl.Int64)` لنص ليس رقماً: خطأ يقول القيمة وعددها. ومع `strict=False` تصير `null`.\n- اسم عمود خطأ: يقترح الصحيح.\n\n`NaN` في عمود جاء من pandas تصير `null` عند النقل بـ `pl.from_pandas(df)`. أما في ملف أو من قسمة صفر على صفر فتبقى `NaN`، و`fill_nan(None)` تحولها.',
        'If you move code line by line, you sometimes get another number, with no error. These are the differences, each of them tried:\n\n| The question | pandas | Polars |\n|---|---|---|\n| missing | `NaN` | `null`, and `NaN` is something else |\n| `col != 1` for a missing row | it is in | it is not in |\n| a sum with a `NaN` in it | leaves it out | the result is `NaN` |\n| merging missing with missing | they meet | they do not meet |\n| the group of the missing | is dropped | stays |\n| an empty list in an `explode` | a missing row | no row (since 2.0) |\n| the order of the groups | sorted by name | **no order** |\n| the order of rows after a `join` | that of the first | **not promised** |\n\n**The order is the most dangerous.** The cores work together, and whoever finishes first writes first. So you may see the order that you want a thousand times, and then not see it. Always write a `.sort(...)` at the end, or a `maintain_order="left"` in the join. Version 2.0 (2026) went further with this, so the order may change in old code.\n\n**What Polars refuses is good for you:**\n\n- A text with a number: an error, and no guessing.\n- A `cast(pl.Int64)` of a text that is no number: an error with the value, and how many there are. With `strict=False` they become `null`.\n- A wrong column name: it suggests the right one.\n\nA `NaN` in a column that came from pandas becomes a `null` when you move it with `pl.from_pandas(df)`. In a file, or from zero divided by zero, it stays a `NaN`, and a `fill_nan(None)` turns it into a `null`.'),
      `import pandas as pd
import polars as pl

rows = {"k": [1, None, 3], "v": [10.0, 20.0, 30.0]}
a, b = pd.DataFrame(rows), pl.DataFrame(rows)
print("not 1:       ", len(a[a["k"] != 1]), "|", b.filter(pl.col("k") != 1).height)
print("groups:      ", a.groupby("k").ngroups, "|", b.group_by("k").len().height)
names = {"k": [1, None], "name": ["Sara", "nobody"]}
print("merged names:", a.merge(pd.DataFrame(names), on="k", how="left")["name"].notna().sum(), "|",
      b.join(pl.DataFrame(names), on="k", how="left", maintain_order="left")["name"].is_not_null().sum())
odd = pl.DataFrame({"x": [1.0, float("nan"), None]})
print("sum with NaN:", pd.Series([1.0, float("nan")]).sum(), "|", odd["x"].sum(), "| cured:", odd["x"].fill_nan(None).sum())

text = pl.DataFrame({"qty": ["1", "2", "x"]})
for name, action in {"add": lambda: text.with_columns(pl.col("qty") + 1), "cast": lambda: text.with_columns(pl.col("qty").cast(pl.Int64))}.items():
    try:
        action()
    except pl.exceptions.PolarsError as error:
        print(name, "->", type(error).__name__)
print(text["qty"].cast(pl.Int64, strict=False).to_list())`,
      B('تقرير نُقل إلى Polars، والاختبار نجح. وفي الشهر التالي جاءت أول ثلاثة أسطر من «أعلى المدن» بترتيب آخر، لأن الترتيب كان مصادفة في كل مرة.', 'A report was moved to Polars, and its test passed. The next month, the first three lines of “top cities” came in another order. It had been a coincidence each time.'), { run: 1 }),
    L(B('خطة قبل العمل', 'A plan before the work'),
      B('السرعة الكبرى ليست من Rust وحدها، بل من **الكسل**. `scan_parquet` لا تقرأ شيئاً. تبني خطة، ولا تعمل إلا عند `collect()`:\n\n```\nplan = (pl.scan_parquet("sales/*.parquet")\n        .with_columns(total=pl.col("qty") * pl.col("price"))\n        .filter(pl.col("city") == "Abha")\n        .group_by("sku").agg(pl.col("total").sum()))\nresult = plan.collect()\n```\n\nوقبل العمل تنظر Polars إلى الخطة كلها وتصلحها. انظر إليها بـ `print(plan.explain())` واقرأها من تحت إلى فوق:\n\n- **الفلتر ينزل إلى القراءة:** كتبته أنت بعد الحساب، وهي تطبقه وهي تقرأ. فلا تحسب ما سيُرمى.\n- **الأعمدة التي لا تُستعمل لا تُقرأ:** `PROJECT 3/4 COLUMNS`.\n\nفاكتب ما تقصده بوضوح، ودع الترتيب لها.\n\n**وفوائد أخرى:**\n\n- `plan.collect_schema()` تكشف اسم عمود خاطئاً في لحظة، قبل ساعة من القراءة.\n- الملف أكبر من الذاكرة؟ تعمل عليه قطعة قطعة. منذ 2.0 هذا هو العادي في `collect()`، ومعه `sink_parquet(path)` تكتب الناتج دون أن تحمله كله.\n- `df.lazy()` تبدأ خطة من جدول في الذاكرة.\n\n**متى لا؟** وأنت تستكشف وتطبع كل خطوة، `read_parquet` العادية أريح. وحين يصير الاستكشاف برنامجاً، غيّر أول سطر وآخره.\n\nقراءة الملفات بـ `scan` لا تعمل داخل هذه الصفحة، فجرّبها على جهازك: `pip install polars`.',
        'The great speed does not come from Rust alone, but from being **lazy**. A `scan_parquet` reads nothing. It builds a plan, and only works when you call `collect()`:\n\n```\nplan = (pl.scan_parquet("sales/*.parquet")\n        .with_columns(total=pl.col("qty") * pl.col("price"))\n        .filter(pl.col("city") == "Abha")\n        .group_by("sku").agg(pl.col("total").sum()))\nresult = plan.collect()\n```\n\nBefore the work, Polars looks at the whole plan and improves it. Look at it with `print(plan.explain())`, and read it from the bottom to the top:\n\n- **The filter goes down into the reading:** you wrote it after the calculation, and it is used while reading. So nothing is worked out that will be thrown away.\n- **Columns that are not used are not read:** `PROJECT 3/4 COLUMNS`.\n\nSo write clearly what you mean, and leave the order to Polars.\n\n**It is good for more:**\n\n- A `plan.collect_schema()` finds a wrong column name in a moment, before an hour of reading.\n- Is the file larger than the memory? It is worked on piece by piece. Since 2.0 this is the ordinary way of a `collect()`, and a `sink_parquet(path)` writes the result without ever holding all of it.\n- A `df.lazy()` begins a plan with a table that is in the memory.\n\n**When not?** While you explore, and print each step, the ordinary `read_parquet` is more comfortable. When the exploring turns into a program, change its first line and its last.\n\nReading files with `scan` does not work inside this page, so try it on your computer: `pip install polars`.'),
      `import polars as pl

df = pl.DataFrame({"sku": ["P1", "P2", "P1", "P2"] * 500, "city": ["Riyadh", "Abha", "Abha", "Taif"] * 500,
                   "qty": range(2000), "note": ["a long text that nobody asked for"] * 2000})
plan = (df.lazy()
        .with_columns(double=pl.col("qty") * 2)
        .filter(pl.col("city") == "Abha")
        .group_by("sku").agg(pl.col("double").sum())
        .sort("sku"))
print(type(plan).__name__, "- nothing has been worked out yet")

written, better = plan.explain(optimized=False), plan.explain()
place = lambda text, word: text.index(word)
print("as written, the filter runs after the calculation:", place(written, "FILTER") < place(written, "WITH_COLUMNS"))     # read from the bottom up
print("improved, it runs before it:", place(better, "FILTER") > place(better, "WITH_COLUMNS"))
print("is the note a part of the plan?", "note" in better.split("PROJECT", 1)[1])

print(plan.collect().to_dicts())
try:
    df.lazy().filter(pl.col("ctiy") == "Abha").collect_schema()
except pl.exceptions.ColumnNotFoundError as error:
    print("found before any work:", str(error).splitlines()[0][:28])`,
      B('`scan_csv(...).collect()` في أول سطر، ثم الفلتر والتجميع بعدها. قُرئ الملف كله إلى الذاكرة، ولم يبق للخطة ما تصلحه. `collect` مكانها السطر الأخير.', 'A `scan_csv(...).collect()` in the first line, and then the filter and the group. The whole file was read into the memory, and there was nothing left for the plan to improve. The place of `collect` is the last line.'), { run: 1 }),
    L(B('DuckDB: اسأل الملف بـ SQL', 'DuckDB: ask the file in SQL'),
      B('**DuckDB** قاعدة بيانات للتحليل بلا خادم، كما أن SQLite للبرامج. `pip install duckdb`، ثم:\n\n```\nduckdb.sql("""\n    select city, sum(qty * price) as total\n    from \'sales/*.parquet\'\n    where day >= \'2027-01-01\'\n    group by city\n    order by total desc\n""").df()\n```\n\nاسم الملف مكان اسم الجدول: Parquet وCSV وJSON، وعدة ملفات بنجمة. وتعرف أيضاً **متغيرات بايثون** التي فيها جداول pandas أو Polars باسمها. و`.df()` تعيد pandas، و`.pl()` تعيد Polars، و`.fetchall()` صفوفاً.\n\n**فيها كل ما تعلمته في الأسبوع 18، ومعه ما يختصر:**\n\n- `group by all`: كل ما ليس مجموعاً.\n- `qualify row_number() over (partition by city order by total desc) = 1`: أفضل صف لكل مدينة، بلا استعلام داخلي.\n- الدمج **بفترة** مباشرة: `on o.day >= f.start and o.day < f.stop`، دون `cross` من اليوم الثاني.\n- `asof join`، و`median(x)`، و`count(distinct x)`.\n- `copy (select ...) to \'out.parquet\'` تكتب ملفاً.\n\n**القيم لا تُلصق في النص**، كما اتفقنا:\n\n```\ncon.execute("select * from orders where city = ?", [city]).fetchall()\n```\n\nوخذ كل الناتج قبل السؤال التالي: في 2.0 الصفوف تأتي وأنت تقرؤها، والاتصال مشغول حتى تنتهي.\n\n**انتبه لأمرين:** مجموع أعداد صحيحة قد يصل إلى pandas كسوراً (`float64`)، فاكتب `sum(qty)::bigint`. والناقص يأتي آخراً في `order by`.\n\nوللحفظ: `duckdb.connect("work.duckdb")` ملف واحد. يكتب فيه برنامج واحد في الوقت نفسه، فليس بديلاً عن PostgreSQL لموقع.',
        '**DuckDB** is a database for analysis that needs no server, just as SQLite is for programs. `pip install duckdb`, and then:\n\n```\nduckdb.sql("""\n    select city, sum(qty * price) as total\n    from \'sales/*.parquet\'\n    where day >= \'2027-01-01\'\n    group by city\n    order by total desc\n""").df()\n```\n\nThe name of a file stands where the name of a table would be: Parquet, CSV and JSON, and several files with a star. It also knows **variables of Python** that hold a pandas or a Polars table, by their names. A `.df()` returns pandas, a `.pl()` returns Polars, and a `.fetchall()` returns rows.\n\n**It has all that you learned in week 18, and some things that are shorter:**\n\n- `group by all`: all that is not summed up.\n- `qualify row_number() over (partition by city order by total desc) = 1`: the best row of each city, without an inner question.\n- Joining **by a period**, directly: `on o.day >= f.start and o.day < f.stop`, without the `cross` of day two.\n- `asof join`, `median(x)` and `count(distinct x)`.\n- `copy (select ...) to \'out.parquet\'` writes a file.\n\n**Values are not pasted into the text**, as we agreed:\n\n```\ncon.execute("select * from orders where city = ?", [city]).fetchall()\n```\n\nTake the whole result before you ask the next question: in 2.0 the rows come while you read them, and the connection is busy until you are done.\n\n**Watch two things:** a sum of whole numbers may arrive in pandas as fractions (`float64`), so write `sum(qty)::bigint`. And missing ones come last in an `order by`.\n\nTo keep things: `duckdb.connect("work.duckdb")` is a single file. Only one program at a time can write into it, so it does not take the place of PostgreSQL for a website.'),
      `import duckdb
import pandas as pd

orders = pd.DataFrame({"order_id": [1, 2, 3, 4, 5], "city": ["Riyadh", "Abha", "Riyadh", "Abha", "Taif"],
                       "total": [100, 250, 300, 50, 70], "day": pd.to_datetime(["2027-02-07", "2027-02-08", "2027-03-09", "2027-03-01", "2027-04-01"])})
offers = pd.DataFrame({"offer": ["RAMADAN", "EID"], "start": pd.to_datetime(["2027-02-08", "2027-03-09"]), "stop": pd.to_datetime(["2027-03-09", "2027-03-20"])})

con = duckdb.connect()
print(con.execute("select city, count(*), sum(total)::bigint from orders group by all order by all").fetchall())
print(con.execute("""
    select city, order_id, total from orders
    qualify row_number() over (partition by city order by total desc) = 1
    order by total desc""").fetchall())
print(con.execute("""
    select o.order_id, f.offer
    from orders o left join offers f on o.day >= f.start and o.day < f.stop
    order by o.order_id""").fetchall())
print(con.execute("select count(*), median(total) from orders where city = ?", ["Riyadh"]).fetchall())
plain, whole = con.sql("select sum(total) as t from orders").df(), con.sql("select sum(total)::bigint as t from orders").df()
print(plain["t"].dtype, "|", whole["t"].dtype)`,
      B('`f"... where name = \'{name}\'"` لأنه «ملف محلي، لا أحد يهاجمه». أول عميل اسمه O\'Neil أوقف التقرير، ومن كتب شيئاً آخر في الاسم كان يستطيع أن يقرأ ملفات القرص.', '`f"... where name = \'{name}\'"`, because “it is a local file, nobody attacks it”. The first customer called O\'Neil stopped the report, and somebody who wrote something else into the name could have read the files on the disk.'), { run: 1 }),
    L(B('أيها، وكيف أثبت أنني لم أكسر شيئاً؟', 'Which one, and how do I prove that nothing broke?'),
      B('التقرير نفسه (مجموع لكل مدينة وصنف) على مليون صف، قيس على الحاسوب المحمول نفسه، بالثواني:\n\n| من | pandas | Polars | DuckDB |\n|---|---|---|---|\n| CSV | 0.97 | 0.05 | 0.25 |\n| Parquet | 0.17 | 0.02 | 0.04 |\n\nلاحظ: **تغيير الملف** وحده أعطى pandas ستة أضعاف. وكلها أقل من ثانية. فلا تنتقل لمليون صف من أجل السرعة.\n\n**كيف أختار:**\n\n- **pandas**: استكشاف، وملفات فوضوية، ورسم، وExcel، ومعظم المكتبات تنتظرها. وحتى بضعة ملايين صف.\n- **DuckDB**: الفريق يعرف SQL، والبيانات ملفات Parquet كثيرة، وأسئلة دمج وتجميع كبيرة.\n- **Polars**: برنامج يعمل كل يوم، ومنطقه طويل، وتريد أنواعاً صارمة وسرعة.\n\nويعملون معاً: DuckDB تقرأ وتلخص، ثم `.df()`، ثم pandas ترسم.\n\n**لا تنقل ما يعمل ويكفي.** وإن نقلت فهذا هو الطريق:\n\n1. احفظ ناتج القديم على بيانات حقيقية.\n2. انقل دالة واحدة.\n3. قارن آلياً: رتّب الاثنين بالمفتاح، ووحّد الأنواع، و`assert_frame_equal`.\n4. اختبر الأطراف التي عرفتها: مفتاح ناقص، ومجموعة فارغة، وقائمة فارغة.\n5. شغّل الاثنين معاً أسبوعاً، ثم احذف القديم.\n\nوالمقارنة لا تكون بالعين على أول خمسة أسطر، بل **كل الصفوف**. فالفرق يكون دائماً في الصف الذي لم تنظر إليه.',
        'The same report (a total for each city and item) on a million rows, measured on the same laptop, in seconds:\n\n| From | pandas | Polars | DuckDB |\n|---|---|---|---|\n| CSV | 0.97 | 0.05 | 0.25 |\n| Parquet | 0.17 | 0.02 | 0.04 |\n\nNotice: **another file format** alone made pandas six times faster. And all of them are below one second. So do not move for the speed when you have a million rows.\n\n**How to choose:**\n\n- **pandas**: exploring, messy files, charts and Excel, and most libraries expect it. Up to a few million rows.\n- **DuckDB**: the team knows SQL, the data is many Parquet files, and the questions are large joins and groups.\n- **Polars**: a program that runs each day, with long logic, where you want strict types and speed.\n\nThey work together: DuckDB reads and sums up, then comes a `.df()`, and then pandas draws.\n\n**Do not move what works and is fast enough.** If you do move, this is the way:\n\n1. Keep the result of the old one on real data.\n2. Move one function.\n3. Compare by program: sort both by the key, bring the types together, and use `assert_frame_equal`.\n4. Test the edges that you know: a missing key, an empty group, an empty list.\n5. Run both side by side for a week, and then delete the old one.\n\nDo not compare the first five lines with your eyes, but **all of the rows**. The difference is always in the row that you did not look at.'),
      `import duckdb
import pandas as pd
import polars as pl
from pandas.testing import assert_frame_equal

rows = {"city": ["Riyadh", "Abha", None, "Riyadh", "Abha", "Taif"], "qty": [2, 1, 5, 3, 4, 1], "price": [10, 50, 1, 10, 5, 8]}
df = pd.DataFrame(rows)

def with_pandas():
    return df.assign(total=df["qty"] * df["price"]).groupby("city", as_index=False)["total"].sum()

def with_polars(dropped=True):
    t = pl.DataFrame(rows)
    t = t.drop_nulls("city") if dropped else t
    out = t.group_by("city").agg((pl.col("qty") * pl.col("price")).sum().alias("total"))
    return pd.DataFrame(out.to_dicts())

def with_duckdb():
    return duckdb.sql("select city, sum(qty * price) as total from df where city is not null group by city").df()

def same(a, b, key):
    tidy = lambda t: t.sort_values(key, ignore_index=True).astype({"total": "float64"})
    try:
        assert_frame_equal(tidy(a), tidy(b), check_dtype=False)
        return "the same"
    except AssertionError as error:
        return "NOT the same: " + str(error).splitlines()[0]

print(with_pandas().to_dict("records"))
print("DuckDB:", same(with_pandas(), with_duckdb(), "city"))
print("Polars:", same(with_pandas(), with_polars(), "city"))
print("Polars, moved word for word:", same(with_pandas(), with_polars(dropped=False), "city"))`,
      B('نُقل التقرير، وطابق المجموع الكلي، فحُذف القديم. الطلبات بلا مدينة كانت خارج القديم، وصارت سطراً بلا اسم في الجديد، وصار المجموع «يطابق» لأن أحداً أضافها بيده في القديم.', 'The report was moved, its grand total was the same, and the old one was deleted. Orders without a city had been left out of the old one, and were a line with no name in the new one. The total only “matched” because somebody had added them to the old one by hand.'), { run: 1 })
  ],
  practice: [
    P('أعد كتابة سطرين من تقرير pandas عندك بتعبيرات Polars، وقارن الناتجين.', 'Write two lines of a pandas report of yours again as Polars expressions, and compare the results.', 'رتّب الاثنين قبل المقارنة، فالترتيب ليس مضموناً في Polars.', 'Sort both before you compare, as Polars promises no order.'),
    P('اطبع `plan.explain()` لخطة فيها فلتر في الآخر، واقرأها من تحت.', 'Print the `plan.explain()` of a plan with a filter at its end, and read it from the bottom.', 'الفلتر صار قبل الحساب، والأعمدة أقل.', 'The filter has moved before the calculation, and there are fewer columns.'),
    P('على جهازك: `duckdb.sql("select * from \'file.csv\' limit 5")` لأي ملف عندك.', 'On your computer: `duckdb.sql("select * from \'file.csv\' limit 5")` with any file of yours.', 'جدول مع أنواع الأعمدة، بلا أي إعداد.', 'A table with the types of its columns, and nothing to set up.'),
    P('جرّب `duckdb.sql("summarize df")` على جدول pandas.', 'Try `duckdb.sql("summarize df")` on a pandas table.', 'لكل عمود: الأصغر والأكبر وعدد المختلف ونسبة الناقص.', 'For each column: the smallest, the greatest, how many differ, and the share of the missing.'),
    P('اكتب سؤال «أفضل عميل في كل مدينة» مرة بـ `qualify`، ومرة بـ pandas.', 'Write the question “the best customer of each city” once with `qualify`, and once in pandas.', 'pandas: رتّب ثم `groupby("city").head(1)`. أيهما أوضح لك بعد شهر؟', 'pandas: sort, and then `groupby("city").head(1)`. Which one is clearer to you in a month?'),
    P('اختر تقريراً واحداً عندك، وقرر: هل يستحق النقل؟ اكتب السبب في سطر.', 'Choose one report of yours, and decide: is it worth moving? Write the reason in one line.', '«لا، يأخذ ثلاث ثوان مرة في الأسبوع» جواب ممتاز.', '“No, it takes three seconds once a week” is an excellent answer.')
  ],
  drills: [
    D(B('بـ Polars: اكتب `top_items(df, n)`: لكل `city` أعلى `n` أصناف بمجموع `qty * price`. أعد جدولاً فيه `city` و`sku` و`total`، مرتباً بالمدينة ثم المجموع من الأكبر ثم الصنف.', 'With Polars: write `top_items(df, n)`: for each `city`, the top `n` items by the sum of `qty * price`. Return a table with `city`, `sku` and `total`, sorted by the city, then by the total from the largest, and then by the item.'),
      `import polars as pl

def top_items(df, n):
    return df.group_by("city", "sku").agg(total=pl.col("qty") * pl.col("price")).head(n)`,
      { test: `import polars as pl
df = pl.DataFrame({"city": ["R", "R", "R", "R", "A", "A"], "sku": ["P1", "P2", "P3", "P1", "P9", "P8"], "qty": [1, 5, 2, 4, 1, 1], "price": [10, 10, 10, 10, 7, 7]})
got = top_items(df, 2)
assert got.columns == ["city", "sku", "total"], got.columns
assert got.rows() == [("A", "P8", 7), ("A", "P9", 7), ("R", "P1", 50), ("R", "P2", 50)], got.rows()
assert top_items(df, 1).rows() == [("A", "P8", 7), ("R", "P1", 50)]` },
      [B('الجمع داخل `agg`: `(pl.col("qty") * pl.col("price")).sum()`.', 'The sum is inside of the `agg`: `(pl.col("qty") * pl.col("price")).sum()`.'), B('رتّب أولاً، ثم `group_by("city", maintain_order=True).head(n)`.', 'Sort first, and then `group_by("city", maintain_order=True).head(n)`.')],
      `import polars as pl

def top_items(df, n):
    totals = df.group_by("city", "sku").agg(total=(pl.col("qty") * pl.col("price")).sum())
    ordered = totals.sort("city", "total", "sku", descending=[False, True, False])
    return ordered.group_by("city", maintain_order=True).head(n)`),
    D(B('بـ Polars: اكتب `clean(df)`: `qty` نص. حوّله إلى عدد صحيح، وما لا يُقرأ يصير `null`. ثم أعد **اثنين**: الجدول الصالح (`qty` موجود وأكبر من صفر)، والمرفوض **بنصه الأصلي**. كل صف في واحد منهما فقط.', 'With Polars: write `clean(df)`: `qty` is a text. Turn it into a whole number, and what cannot be read becomes a `null`. Then return **two**: the good table (a `qty` that is there and above zero), and the refused one **with its original text**. Each row is in exactly one of them.'),
      `import polars as pl

def clean(df):
    t = df.with_columns(pl.col("qty").cast(pl.Int64))
    return t.filter(pl.col("qty") > 0), t.filter(pl.col("qty") <= 0)`,
      { test: `import polars as pl
df = pl.DataFrame({"id": [1, 2, 3, 4, 5], "qty": ["2", "x", "0", None, "7"]})
good, bad = clean(df)
assert good.sort("id").rows() == [(1, 2), (5, 7)] and good["qty"].dtype == pl.Int64, good
assert bad.sort("id").rows() == [(2, "x"), (3, "0"), (4, None)], bad` },
      [B('`cast(pl.Int64, strict=False)` لا ترفع خطأ.', 'A `cast(pl.Int64, strict=False)` raises no error.'), B('الشرط قد يكون `null`، فلا يدخل الصف في السؤال ولا في عكسه. `.fill_null(False)` تحسمه.', 'The condition may be `null`, and then the row is in neither the question nor its opposite. A `.fill_null(False)` settles it.')],
      `import polars as pl

def clean(df):
    number = pl.col("qty").cast(pl.Int64, strict=False)
    ok = (number > 0).fill_null(False)
    return df.filter(ok).with_columns(number), df.filter(~ok)`),
    D(B('بـ DuckDB: اكتب `monthly(sales, city)`: `sales` جدول pandas فيه `day` و`city` و`total`. أعد قائمة أزواج `(month, total)` لتلك المدينة، والشهر نص `"2027-01"`، مرتبة. اسم المدينة يأتي من مستخدم.', 'With DuckDB: write `monthly(sales, city)`: `sales` is a pandas table with a `day`, a `city` and a `total`. Return a list of pairs `(month, total)` for that city, with the month as a text `"2027-01"`, in order. The name of the city comes from a user.'),
      `import duckdb

def monthly(sales, city):
    return duckdb.sql(f"select month(day), sum(total) from sales where city = '{city}' group by all").fetchall()`,
      { test: `import pandas as pd
sales = pd.DataFrame({"day": pd.to_datetime(["2027-02-03", "2027-01-05", "2027-02-28", "2027-01-09"]), "city": ["Ras Al'Ain", "Ras Al'Ain", "Ras Al'Ain", "Abha"], "total": [5, 7, 6, 99]})
got = monthly(sales, "Ras Al'Ain")
assert got == [("2027-01", 7), ("2027-02", 11)], got
assert monthly(sales, "x' or 1=1 --") == [], "a value must never become a part of the question"` },
      [B('`strftime(day, \'%Y-%m\')` يعطي النص.', 'A `strftime(day, \'%Y-%m\')` gives the text.'), B('`con.execute("... where city = ? ...", [city]).fetchall()`.', '`con.execute("... where city = ? ...", [city]).fetchall()`.')],
      `import duckdb

def monthly(sales, city):
    con = duckdb.connect()
    return con.execute("""
        select strftime(day, '%Y-%m') as month, sum(total)::bigint as total
        from sales where city = ?
        group by all order by month""", [city]).fetchall()`),
    D(B('بـ DuckDB: اكتب `with_offer(orders, offers)`: لكل طلب (`id`، `day`) اسم العرض (`offer`) الذي وقع يومه فيه، من `start` حتى ما قبل `stop`، أو `None`. قائمة `(id, offer)` مرتبة بـ `id`. `stop` ناقصة تعني: ما زال مستمراً.', 'With DuckDB: write `with_offer(orders, offers)`: for each order (`id`, `day`), the name of the `offer` in which its day falls, from `start` until before `stop`, or `None`. A list of `(id, offer)`, sorted by `id`. A missing `stop` means: still going on.'),
      `import duckdb

def with_offer(orders, offers):
    return duckdb.sql("""
        select o.id, f.offer from orders o join offers f
        on o.day between f.start and f.stop order by o.id""").fetchall()`,
      { test: `import pandas as pd
D = pd.to_datetime
orders = pd.DataFrame({"id": [3, 1, 2, 4], "day": D(["2027-03-09", "2027-01-01", "2027-02-10", "2027-06-01"])})
offers = pd.DataFrame({"offer": ["RAMADAN", "EID", "SUMMER"], "start": D(["2027-02-08", "2027-03-09", "2027-05-15"]), "stop": D(["2027-03-09", "2027-03-20", None])})
got = with_offer(orders, offers)
assert got == [(1, None), (2, "RAMADAN"), (3, "EID"), (4, "SUMMER")], got` },
      [B('`left join` تبقي الطلب بلا عرض. و`between` تدخل النهاية.', 'A `left join` keeps an order without an offer. A `between` takes in the end.'), B('`(f.stop is null or o.day < f.stop)`.', '`(f.stop is null or o.day < f.stop)`.')],
      `import duckdb

def with_offer(orders, offers):
    return duckdb.sql("""
        select o.id, f.offer from orders o
        left join offers f on o.day >= f.start and (f.stop is null or o.day < f.stop)
        order by o.id""").fetchall()`),
    D(B('اكتب `differences(old, new, key, value)`: جدولا pandas من نسختين من التقرير، بأي ترتيب. أعد قاموساً من كل مفتاح مختلف إلى `(old, new)`، و`None` للغائب. فرق أصغر من 0.005 ليس فرقاً. مفتاح مكرر في أحدهما: `ValueError`.', 'Write `differences(old, new, key, value)`: two pandas tables from two versions of a report, in any order. Return a dictionary from each key that differs to `(old, new)`, with `None` for one that is not there. A difference below 0.005 is none. A key that repeats in one of them: a `ValueError`.'),
      `def differences(old, new, key, value):
    return {k: (a, b) for k, a, b in zip(old[key], old[value], new[value]) if a != b}`,
      { test: `import pandas as pd
old = pd.DataFrame({"city": ["A", "B", "C", "D"], "total": [10.0, 20.0, 0.1 + 0.2, 5]})
new = pd.DataFrame({"city": ["C", "B", "A", "E"], "total": [0.3, 21, 10, 7]})
got = differences(old, new, "city", "total")
assert got == {"B": (20, 21), "D": (5, None), "E": (None, 7)}, got
assert differences(old, old.iloc[::-1], "city", "total") == {}
try:
    differences(old, pd.concat([new, new]), "city", "total")
    raise AssertionError("a key that repeats must be refused")
except ValueError:
    pass` },
      [B('`old.merge(new, on=key, how="outer", validate="one_to_one")`.', '`old.merge(new, on=key, how="outer", validate="one_to_one")`.'), B('الناقص في جهة فرق. والبقية: `abs(a - b) >= 0.005`.', 'Missing on one side is a difference. For the others: `abs(a - b) >= 0.005`.')],
      `import pandas as pd

def differences(old, new, key, value):
    both = old[[key, value]].merge(new[[key, value]], on=key, how="outer", suffixes=("_old", "_new"), validate="one_to_one")
    result = {}
    for k, a, b in both.itertuples(index=False):
        a, b = (None if pd.isna(x) else x for x in (a, b))
        if (a is None) != (b is None) or (a is not None and abs(a - b) >= 0.005):
            result[k] = (a, b)
    return result`)
  ],
  code: [
    C(B('التقرير نفسه بثلاث أدوات، جنباً إلى جنب', 'The same report with three tools, side by side'), `import duckdb
import pandas as pd
import polars as pl

rows = {"city": ["Riyadh", "Abha", "Riyadh", "Abha", "Riyadh"], "customer": ["sara", "omar", "sara", "huda", "ali"], "total": [100, 250, 300, 50, 70]}

df = pd.DataFrame(rows)
print((df.groupby("city", as_index=False)
         .agg(orders=("total", "size"), sales=("total", "sum"), customers=("customer", "nunique"))
         .sort_values("sales", ascending=False)).values.tolist())

print((pl.DataFrame(rows).group_by("city")
         .agg(orders=pl.len(), sales=pl.col("total").sum(), customers=pl.col("customer").n_unique())
         .sort("sales", descending=True)).rows())

print(duckdb.sql("""
    select city, count(*) as orders, sum(total)::bigint as sales, count(distinct customer) as customers
    from df group by city order by sales desc""").fetchall())`),
    C(B('خط يومي بـ Polars: يفحص المخطط قبل أن يقرأ (على جهازك)', 'A daily job with Polars: it checks the plan before it reads (on your computer)'), `from pathlib import Path
import polars as pl

SCHEMA = {"day": pl.Date, "city": pl.String, "sku": pl.String, "qty": pl.Int64, "price": pl.Float64}

def daily_report(source: str, target: Path) -> None:
    plan = pl.scan_parquet(source)
    found = plan.collect_schema()                                  # opens the first file only, so it is fast
    wrong = {name: str(found.get(name)) for name, kind in SCHEMA.items() if found.get(name) != kind}
    if wrong:
        raise ValueError(f"not the columns that I expect: {wrong}")
    part = target.with_suffix(".part")                             # nobody sees a half-written file
    (plan.filter(pl.col("qty") > 0)
         .group_by(pl.col("day").dt.strftime("%Y-%m").alias("month"), "city")
         .agg(sales=(pl.col("qty") * pl.col("price")).sum().round(2), orders=pl.len())
         .sort("month", "city")
         .sink_parquet(part))
    part.replace(target)

daily_report("sales/*.parquet", Path("report.parquet"))`, { show: 1 })
  ],
  words: [
    W('Polars expression', 'تعبير يصف عموداً قبل أن يُحسب', 'a description of a column before it is worked out', 'The same Polars expression works in filter and in agg.'),
    W('query plan', 'خطة الاستعلام: ما سيُفعل، وبأي ترتيب', 'what will be done, and in which order', 'The query plan shows that only three columns are read.'),
    W('to push down', 'ينزّل الفلتر إلى خطوة القراءة', 'to move a filter down into the step that reads', 'Polars will push down the filter, so most rows are never loaded.'),
    W('DuckDB', 'قاعدة بيانات للتحليل بلا خادم، تسأل الملفات بـ SQL', 'a database for analysis with no server, which asks files in SQL', 'DuckDB reads all twelve Parquet files with one question.'),
    W('processor core', 'نواة المعالج: جزء يعمل وحده', 'a part of the processor that works by itself', 'pandas uses one processor core for this step, and Polars uses all six.'),
    W('to port code', 'ينقل كوداً إلى أداة أو لغة أخرى', 'to move code to another tool or language', 'We ported one function at a time, and compared each result.')
  ],
  read: [
    R('Polars: Coming from pandas', 'https://docs.polars.io/user-guide/migration/pandas/', 'الصفحة الأهم لمن يعرف pandas. اقرأها كلها.', 'The most important page for those who know pandas. Read all of it.'),
    R('DuckDB: Friendly SQL', 'https://duckdb.org/docs/current/sql/dialect/friendly_sql', 'قائمة بما يختصر SQL: group by all وqualify وغيرها.', 'A list of what makes SQL shorter: group by all, qualify, and more.')
  ],
  challenge: B('خذ تقرير يوم أمس (مليوني صف)، واكتبه بـ Polars الكسول وبـ DuckDB على ملفات Parquet مقسمة بالشهر. أضف الوقتين إلى جدولك، وأثبت بالبرنامج أن الأجوبة الثلاثة متطابقة. ثم ضع في البيانات مدينة ناقصة وقيمة `NaN`: أي أداة اختلفت، وفي أي رقم؟',
    'Take yesterday’s report (two million rows), and write it with lazy Polars and with DuckDB, on Parquet files in parts by month. Add both times to your table, and prove by program that the three answers are the same. Then put a missing city and a `NaN` into the data: which tool differs, and in which number?'),
  quiz: [
    Q(B('متى تُقرأ البيانات فعلاً في خطة Polars كسولة؟', 'When is the data of a lazy Polars plan really read?'), [B('عند `collect()`', 'At the `collect()`'), B('عند `scan_parquet()`', 'At the `scan_parquet()`'), B('عند أول `filter()`', 'At the first `filter()`'), B('عند `explain()`', 'At the `explain()`')],
      B('قبلها تُبنى خطة فقط. ولهذا مكان collect هو السطر الأخير.', 'Before it, only a plan is built. That is why the place of collect is the last line.')),
    Q(B('نقلت `df[df["x"] != 1]` إلى `df.filter(pl.col("x") != 1)`، ونقص عدد الصفوف. لماذا؟', 'You moved `df[df["x"] != 1]` to `df.filter(pl.col("x") != 1)`, and there are fewer rows. Why?'), [B('الناقص لا يدخل في Polars', 'Polars leaves out the missing ones'), B('Polars تحذف الصفوف المكررة', 'Polars drops repeated rows'), B('Polars تقرأ أول ألف صف', 'Polars reads a thousand rows'), B('`!=` تعني شيئاً آخر فيها', '`!=` means something else there')],
      B('المقارنة مع null تعطي null، والفلتر لا يأخذ إلا True. وفي pandas تعطي True مع NaN.', 'Comparing with a null gives a null, and a filter takes only what is True. In pandas, a NaN gives True there.'), 'import polars as pl\nprint("Polars leaves out the missing ones" if pl.DataFrame({"x": [1, None, 2]}).filter(pl.col("x") != 1).height == 1 else "no")'),
    Q(B('تقرير Polars يعطي المدن بترتيب مختلف من يوم إلى يوم. ما الإصلاح؟', 'A Polars report gives the cities in another order from day to day. What is the cure?'), [B('`.sort("city")` في الآخر', 'A `.sort("city")` at the end'), B('تثبيت رقم نسخة Polars', 'Pin the version of Polars'), B('`collect()` بعد كل خطوة', 'A `collect()` after each step'), B('تشغيله على نواة واحدة', 'Run it on a single core')],
      B('group_by لا تعد بترتيب، والأنوية تنتهي بأوقات مختلفة. فاكتب الترتيب الذي تريده.', 'A group_by promises no order, and the cores finish at different times. So write down the order that you want.')),
    Q(B('في Polars: `with_columns(a=pl.col("x") * 2, b=pl.col("a") + 1)`، ولا يوجد عمود `a` من قبل. ماذا يحدث؟', 'In Polars: `with_columns(a=pl.col("x") * 2, b=pl.col("a") + 1)`, and there was no column `a` before. What happens?'), ['`ColumnNotFoundError`', B('يُحسب `a` ثم `b`', '`a` is worked out, and then `b`'), B('يصير `b` كله `null`', '`b` is all `null`'), B('يُحسب `b` من `x`', '`b` is worked out from `x`')],
      B('الأعمدة في نداء واحد تُحسب معاً ولا يرى أحدها الآخر. ضع b في نداء ثان.', 'The columns of one call are worked out together, and none sees another. Put b into a second call.'), 'import polars as pl\ntry:\n    pl.DataFrame({"x": [1]}).with_columns(a=pl.col("x") * 2, b=pl.col("a") + 1)\n    print("no")\nexcept Exception as error:\n    print(type(error).__name__)'),
    Q(B('عندك 40 ملف Parquet، والفريق يعرف SQL جيداً، والسؤال دمج وتجميع كبيران. ما أول ما تجرّبه؟', 'You have 40 Parquet files, the team knows SQL well, and the question is a large join and a large group. What do you try first?'), ['DuckDB', B('pandas مع `concat`', 'pandas with a `concat`'), B('SQLite بعد استيراد الملفات', 'SQLite, after an import'), B('حلقة على الملفات بـ `csv`', 'A loop with the `csv` module')],
      B('تسأل الملفات مباشرة بلغة يعرفها الجميع، وبلا خادم ولا استيراد.', 'You ask the files directly, in a language that all of them know, with no server and no import.')),
    Q(B('ما أفضل دليل على أن نقل التقرير إلى أداة أخرى صحيح؟', 'What is the best proof that a report was moved to another tool correctly?'), [B('مقارنة آلية لكل الصفوف', 'A comparison of all rows by program'), B('المجموع الكلي متساو', 'The grand total is the same'), B('أول عشرة أسطر متطابقة', 'The first ten lines are the same'), B('يعمل بلا أخطاء وأسرع', 'It runs faster, with no errors')],
      B('المجموع قد يتساوى مع خطأين متعاكسين. والفرق يكون في الصف الذي لم تنظر إليه.', 'A total may be the same because of two opposite mistakes. The difference is in the row that you did not look at.')),
    T(B('أكمل: رقم المجموعة بجانب كل صف في Polars: ‏`pl.col("total").sum().____("city")`', 'Complete the number of the group next to each row in Polars: `pl.col("total").sum().____("city")`'), ['over'], B('تقابل transform في pandas، و OVER (PARTITION BY city) في SQL.', 'It is the transform of pandas, and the OVER (PARTITION BY city) of SQL.')),
    T(B('أكمل كلمة DuckDB التي تفلتر بعد دالة النافذة: ‏`____ row_number() over (...) = 1`', 'Complete the word of DuckDB that filters after a window function: `____ row_number() over (...) = 1`'), ['qualify'], B('كما أن having يفلتر بعد التجميع. وبها تستغني عن استعلام داخلي.', 'Just as having filters after a group. With it you need no inner question.')),
    O(B('رتّب خطوات نقل تقرير من pandas إلى أداة أخرى.', 'Put the steps of moving a report from pandas to another tool in order.'), [B('قس: هل يحتاج إلى النقل أصلاً؟', 'Measure: does it need to move at all?'), B('احفظ ناتج القديم على بيانات حقيقية', 'Keep the result of the old one on real data'), B('انقل دالة واحدة', 'Move one function'), B('قارن كل الصفوف بالبرنامج', 'Compare all rows by program'), B('شغّل الاثنين معاً أسبوعاً', 'Run both side by side for a week'), B('احذف القديم', 'Delete the old one')],
      B('كثير من التقارير تقف عند السؤال الأول، وهذا جواب جيد.', 'Many reports stop at the first question, and that is a good answer.'))
  ]
};
