// Python week 19, day 1 — a first DataFrame: when pandas and when not, reading a CSV, looking before counting, columns and Series, loc and iloc, work on whole columns.
// Checked 2026-12-30 on Python 3.14 with pandas 3.0.6.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const DATA = `import io
import pandas as pd

CSV = """day,city,product,quantity,price
2027-01-04,Riyadh,Pen,10,5.5
2027-01-04,Jeddah,Bag,1,130
2027-01-05,Riyadh,Desk,2,1249.99
2027-01-05,Abha,Pen,3,5.5
2027-01-06,Jeddah,Pen,,5.5
"""
df = pd.read_csv(io.StringIO(CSV), parse_dates=["day"])
`;
module.exports = {
  title: B('جدول في متغير واحد', 'A table in one variable'),
  goal: B('تقرأ ملفاً إلى `DataFrame`، وتفحصه قبل أن تصدقه، وتختار منه أعمدة وصفوفاً، وتحسب على عمود كامل في سطر.',
    'You read a file into a `DataFrame`, look at it before you believe it, choose columns and rows of it, and count on a whole column in one line.'),
  learn: [
    L(B('متى pandas؟', 'When is it pandas?'),
      B('كتبت حلقات و`defaultdict` لتلخص ملف مبيعات، ثم `GROUP BY` في SQL. و**pandas** مكتبة لمن **يستكشف**: تقرأ، وتنظر، وتجرّب سؤالاً، ثم آخر، وكل سؤال سطر.\n\n- **حلقة عادية**: ملف صغير، أو كل صف يحتاج إلى قرار مختلف، أو برنامج لا تريد له مكتبة ثقيلة.\n- **SQL**: البيانات في قاعدة، وتكبر كل يوم، ويسألها أكثر من شخص. دع القاعدة تجمع، وخذ الناتج.\n- **pandas**: ملف CSV أو Excel أمامك، فيه أخطاء، وأنت لا تعرف بعد ما الذي فيه.\n\nوتعمل معاً: SQL تختار، وpandas تحلل، وopenpyxl ينسق.\n\nوالبيانات كلها في الذاكرة. مئات الآلاف من الصفوف سهلة، وعشرات الملايين تحتاج إلى قاعدة.\n\nفي جهازك: `pip install pandas`. وفي هذه الصفحة تُحمل وحدها عند أول تشغيل، فتأخذ وقتاً أطول. والاسم `pd` عادة عند الجميع.',
        'You wrote loops and a `defaultdict` to sum up a sales file, and then a `GROUP BY` in SQL. **pandas** is a library for those who **explore**: you read, look, try a question, and then another, and each question is one line.\n\n- **A plain loop**: a small file, or each row needs a different decision, or a program for which you do not want a heavy library.\n- **SQL**: the data is in a database, grows each day, and more than one person asks it. Let the database do the adding, and take the result.\n- **pandas**: there is a CSV or an Excel file in front of you, with mistakes in it, and you do not know yet what it holds.\n\nThey work together: SQL chooses, pandas analyses, and openpyxl makes it look good.\n\nAll of the data is in memory. Hundreds of thousands of rows are easy, and tens of millions need a database.\n\nOn your computer: `pip install pandas`. On this page it loads by itself at the first run, so that takes longer. The name `pd` is a habit that everyone has.'),
      DATA + `
print(df)
print(len(df), "rows,", df.shape[1], "columns")
print("total quantity:", df["quantity"].sum())
print(df.groupby("city")["quantity"].sum())`,
      B('pandas لقراءة ملف إعدادات أو لجمع عمود واحد من عشرين صفاً. `csv` و`sum` أسرع في الفتح، ولا تثبت شيئاً.', 'pandas to read a settings file, or to add up one column of twenty rows. `csv` and `sum` open faster, and there is nothing to install.'), { run: 1 }),
    L(B('انظر قبل أن تحسب', 'Look before you count'),
      B('أول خمس دقائق مع أي ملف، قبل أي مجموع:\n\n1. **`df.head()`** أول خمسة صفوف. و`df.sample(5)` خمسة من أي مكان، فأول الملف أنظف من وسطه.\n2. **`df.info()`** الأعمدة وأنواعها، وكم قيمة موجودة في كل عمود. **عمود المبلغ نوعه `str`؟** فيه نص في مكان ما.\n3. **`df.describe()`** أصغر قيمة وأكبرها والمتوسط. كمية سالبة؟ سعر مليون؟ تظهر هنا.\n4. **`df["city"].value_counts()`** كل قيمة وكم مرة. `Riyadh` و`riyadh` و`Riyad` ثلاث مدن عند البرنامج.\n5. **`df.isna().sum()`** كم قيمة ناقصة في كل عمود.\n\nثم اسأل صاحب الملف عما لا تفهمه: هل السعر مع الضريبة؟ وهل المرتجع بالسالب؟ لا يجيبك الملف عن هذا.\n\n**والأنواع التي سترى:** `int64` و`float64` للأرقام، و`str` للنصوص، و`datetime64` للتواريخ، و`bool`. وفي شروح قديمة ترى `object` مكان `str`: تغير ذلك في pandas 3.\n\nولاحظ: الكمية صارت `float64` مع أنها أعداد صحيحة. السبب قيمة ناقصة واحدة `NaN`، وهي عشرية.',
        'The first five minutes with any file, before any total:\n\n1. **`df.head()`** is the first five rows. `df.sample(5)` is five from anywhere, as the start of a file is cleaner than its middle.\n2. **`df.info()`** gives the columns, their types, and how many values each column has. **The amount column is a `str`?** There is a text in it somewhere.\n3. **`df.describe()`** gives the smallest, the greatest and the mean. A negative quantity? A price of a million? You see it here.\n4. **`df["city"].value_counts()`** gives each value and how many times it is there. `Riyadh`, `riyadh` and `Riyad` are three cities for a program.\n5. **`df.isna().sum()`** is how many values are missing in each column.\n\nThen ask the owner of the file about what you do not understand: is the tax in the price? Are returns negative? The file does not answer that.\n\n**The types that you will see:** `int64` and `float64` for numbers, `str` for texts, `datetime64` for dates, and `bool`. In older lessons you see `object` in place of `str`: that changed in pandas 3.\n\nLook: the quantity became a `float64`, although it has whole numbers. The reason is a single missing value, `NaN`, which is a fraction type.'),
      DATA + `
print(df.head(2))
print(df.dtypes)
print(df[["quantity", "price"]].describe().round(2))
print(df["city"].value_counts())
print(df.isna().sum().to_dict())`,
      B('الذهاب إلى الرسم والمجموع مباشرة. ثم تكتشف في الاجتماع أن شهراً كاملاً مكرر في الملف. خمس دقائق في البداية أرخص.', 'Going straight to the chart and the total. Then, in the meeting, you find out that a whole month is in the file twice. Five minutes at the start are cheaper.'), { run: 1 }),
    L(B('الأعمدة: الاسم والحساب', 'Columns: names and counting'),
      B('`df["price"]` عمود واحد، واسمه **`Series`**: قيم مع أرقام صفوفها. و`df[["city", "price"]]` (قوسان مزدوجان) جدول أصغر فيه عمودان.\n\n**والحساب على العمود كله**، بلا حلقة:\n\n```\ndf["total"] = df["quantity"] * df["price"]\n```\n\nيضرب كل صف في صفه. وهذا أسرع مئات المرات من حلقة `for`، لأن العمل كله في كود سريع داخل المكتبة.\n\n- `df["price"] * 1.15`: رقم مع كل القيم.\n- `df["price"] > 100`: عمود من `True` و`False`.\n- `df["total"].sum()` و`.mean()` و`.max()` و`.round(2)`.\n\n**و`NaN` تنتقل:** كمية ناقصة تعطي مجموعاً ناقصاً. أما `sum()` فتتجاهلها **بصمت**. مجموع بلا صف ناقص رقم أصغر من الحقيقة، فاعرف كم ناقصاً عندك قبل أن تعلنه.\n\n**`df.price` بالنقطة** تعمل أيضاً، لكنها تنكسر مع اسم فيه مسافة أو اسم مثل `size` و`count`. استعمل الأقواس.\n\n**والمال؟** هنا `float`، وهو جيد للتحليل والنسب. وللفواتير استعمل الهللات عدداً صحيحاً، كالأسبوع الماضي.',
        '`df["price"]` is one column, and is called a **`Series`**: values together with the numbers of their rows. `df[["city", "price"]]` (two pairs of brackets) is a smaller table with two columns.\n\n**You count on the whole column**, with no loop:\n\n```\ndf["total"] = df["quantity"] * df["price"]\n```\n\nIt multiplies each row with its own. That is hundreds of times faster than a `for` loop, as all of the work is done in fast code inside the library.\n\n- `df["price"] * 1.15`: a number with all of the values.\n- `df["price"] > 100`: a column of `True` and `False`.\n- `df["total"].sum()`, `.mean()`, `.max()` and `.round(2)`.\n\n**A `NaN` spreads:** a missing quantity gives a missing total. But `sum()` leaves it out **with no sound**. A total without the missing row is smaller than the truth, so know how many are missing before you announce it.\n\n**`df.price` with a dot** works too, but breaks with a name that has a space, or a name like `size` and `count`. Use the brackets.\n\n**And money?** Here it is a `float`, which is fine for analysis and percentages. For invoices use halalas as whole numbers, like last week.'),
      DATA + `
print(type(df["price"]).__name__, type(df[["price"]]).__name__)
df["total"] = df["quantity"] * df["price"]
df["with_vat"] = (df["total"] * 1.15).round(2)
print(df[["product", "total", "with_vat"]])
print("sum:", df["total"].sum(), "| rows left out:", df["total"].isna().sum())
print((df["price"] > 100).tolist(), (df["price"] > 100).sum(), "expensive rows")
print(round(df["total"].mean(), 2), df["total"].max(), df["product"].nunique(), df["city"].unique().tolist())`,
      B('`for i in range(len(df)): df["total"][i] = ...`. بطيء، وفي pandas 3 لا يغير الجدول أصلاً. فكر في الأعمدة، لا في الصفوف.', '`for i in range(len(df)): df["total"][i] = ...`. It is slow, and in pandas 3 it does not change the table at all. Think in columns, and not in rows.'), { run: 1 }),
    L(B('صف وخلية: `loc` و`iloc`', 'A row and a cell: `loc` and `iloc`'),
      B('الأرقام على يسار الجدول هي **الفهرس** (index): اسم لكل صف. وهو ليس المكان دائماً: بعد الترتيب والتصفية تبقى الأسماء مع صفوفها، 4 ثم 0 ثم 2.\n\n- **`df.loc[صف, عمود]`** بالاسم: `df.loc[2, "price"]`.\n- **`df.iloc[صف, عمود]`** بالمكان: `df.iloc[0]` أول صف، و`df.iloc[-1]` آخر صف.\n\n**فرق صغير يوقع كثيرين:** `loc[1:3]` تشمل 3، لأنها أسماء. و`iloc[1:3]` لا تشمل 3، كالقوائم.\n\nو**`loc` مع شرط** هي أكثر ما ستستعمله: `df.loc[df["city"] == "Abha", "price"]`. وبها **تعدّل** أيضاً:\n\n```\ndf.loc[df["city"] == "Abha", "price"] = 6\n```\n\nصف وعمود في قوس واحد. أما `df[شرط]["price"] = 6` بقوسين متتاليين، فتغير نسخة وتضيع، وتحذرك pandas برسالة `ChainedAssignmentError`.\n\nو`df.set_index("order")` تجعل عموداً هو الفهرس، فتكتب `df.loc[1007]`. و`df.reset_index(drop=True)` ترقم من جديد بعد التصفية.',
        'The numbers at the left of the table are the **index**: a name for each row. It is not always the place: after sorting and filtering the names stay with their rows, 4 and then 0 and then 2.\n\n- **`df.loc[row, column]`** by name: `df.loc[2, "price"]`.\n- **`df.iloc[row, column]`** by place: `df.iloc[0]` is the first row, and `df.iloc[-1]` is the last.\n\n**A small difference that catches many:** `loc[1:3]` has the 3 in it, as these are names. `iloc[1:3]` does not have the 3, like lists.\n\n**`loc` with a condition** is what you will use most: `df.loc[df["city"] == "Abha", "price"]`. With it you also **change** things:\n\n```\ndf.loc[df["city"] == "Abha", "price"] = 6\n```\n\nThe row and the column are in one pair of brackets. But `df[condition]["price"] = 6`, with two pairs after each other, changes a copy that is lost, and pandas warns you with a `ChainedAssignmentError`.\n\n`df.set_index("order")` makes a column the index, so you write `df.loc[1007]`. `df.reset_index(drop=True)` numbers the rows again after a filter.'),
      DATA + `
by_price = df.sort_values("price", ascending=False)
print(by_price[["product", "price"]].head(3))
print("iloc[0]:", by_price.iloc[0]["product"], "| loc[0]:", by_price.loc[0, "product"])
print(df.loc[1:3, "product"].tolist(), df.iloc[1:3]["product"].tolist())
df.loc[df["city"] == "Abha", "price"] = 6
print(df.loc[df["city"] == "Abha", ["city", "price"]])
clean = df[df["quantity"].notna()].reset_index(drop=True)
print(clean.index.tolist(), len(clean))`,
      B('`df.loc[0]` بعد الترتيب، ظناً أنها أول صف. هي الصف الذي **اسمه** 0، وقد يكون في الآخر. الأول `iloc[0]`.', '`df.loc[0]` after a sort, thinking that it is the first row. It is the row **named** 0, which may be the last one. The first is `iloc[0]`.'), { run: 1 }),
    L(B('قراءة الملفات كما هي في الواقع', 'Reading files as they are in real life'),
      B('`read_csv` تحمل عنك أكثر عمل الأسبوع العاشر، إذا أخبرتها:\n\n- **`dtype={"phone": "str"}`**: وإلا صار `0551234567` رقماً وضاع الصفر. وكذلك الرمز البريدي ورقم الصنف.\n- **`parse_dates=["day"]`** مع **`date_format="%d/%m/%Y"`**: وإلا قُرئ `04/01/2027` نيسان عند الأمريكيين.\n- **`sep=";"`** لملفات بعض الأنظمة، و**`thousands=","`** لـ `"1,250"`.\n- **`encoding="utf-8-sig"`** أو `"cp1256"` لملف عربي قديم.\n- **`usecols=[...]`** للأعمدة التي تحتاج إليها فقط، و**`nrows=1000`** لتجربة ملف ضخم.\n- **`na_values=["-", "لا يوجد"]`** ما يعد ناقصاً.\n\nو`pd.read_excel("file.xlsx", sheet_name="Sales", skiprows=2)` لملفات Excel، وتحتاج إلى `openpyxl`. و`pd.read_sql(سؤال, db)` من قاعدة بيانات. و`pd.DataFrame(قائمة قواميس)` من API.\n\n**والعادة:** اكتب الأنواع صراحة، ثم افحص `dtypes` مرة. ما يُترك للتخمين يخمَّن خطأ في الشهر الذي فيه قيمة غريبة.',
        '`read_csv` takes most of the work of week 10 off you, if you tell it:\n\n- **`dtype={"phone": "str"}`**: or `0551234567` becomes a number, and the zero is lost. The same goes for postal codes and item numbers.\n- **`parse_dates=["day"]`** with **`date_format="%d/%m/%Y"`**: or `04/01/2027` is read as April, as Americans do.\n- **`sep=";"`** for the files of some systems, and **`thousands=","`** for `"1,250"`.\n- **`encoding="utf-8-sig"`**, or `"cp1256"` for an old Arabic file.\n- **`usecols=[...]`** for only the columns that you need, and **`nrows=1000`** to try a huge file.\n- **`na_values=["-", "none"]`** for what counts as missing.\n\n`pd.read_excel("file.xlsx", sheet_name="Sales", skiprows=2)` is for Excel files, and needs `openpyxl`. `pd.read_sql(question, db)` reads from a database. `pd.DataFrame(list of dictionaries)` is for an API.\n\n**The habit:** write the types down, and then check the `dtypes` once. What is left to guessing is guessed wrong in the month that has a strange value.'),
      `import io
import pandas as pd

RAW = """order;phone;day;total;note
7;0551234567;04/01/2027;1,250.50;-
8;0559876543;05/01/2027;90;late
"""
guess = pd.read_csv(io.StringIO(RAW), sep=";")
print(guess.loc[0, "phone"], guess["total"].tolist(), guess["day"].dtype)

df = pd.read_csv(io.StringIO(RAW), sep=";", dtype={"phone": "str"}, thousands=",",
                 parse_dates=["day"], date_format="%d/%m/%Y", na_values=["-"])
print(df)
print(df["total"].sum(), df["day"].dt.month.tolist(), df["note"].isna().tolist())

api = [{"id": 1, "name": "Pen", "tags": ["blue"]}, {"id": 2, "name": "Bag"}]
print(pd.DataFrame(api))`,
      B('فتح CSV في Excel ثم حفظه «لإصلاحه». Excel يحذف الأصفار الأولى ويغير التواريخ، ولا يخبرك. اقرأ الملف الأصلي.', 'Opening a CSV in Excel and saving it “to repair it”. Excel drops the zeros at the start and changes the dates, and does not tell you. Read the original file.'), { run: 1 })
  ],
  practice: [
    P('ثبّت pandas في بيئة مشروع: `pip install pandas openpyxl`، ثم اقرأ أي CSV عندك واكتب `df.info()`.', 'Install pandas in the environment of a project: `pip install pandas openpyxl`. Then read any CSV of yours, and write `df.info()`.', 'انظر إلى العمود `Non-Null Count` وإلى الأنواع. هل عمود المبلغ `float64`؟', 'Look at the `Non-Null Count` column and at the types. Is the amount column a `float64`?'),
    P('أضف سطراً فيه `riyadh` بحرف صغير وانظر إلى `value_counts()`.', 'Add a line with `riyadh` in small letters, and look at `value_counts()`.', 'مدينة رابعة. لا يلاحظها أحد في الملف، وتظهر هنا في الحال.', 'A fourth city. Nobody notices it in the file, and here it shows at once.'),
    P('احذف القيمة الناقصة من الملف (ضع 4) وانظر إلى نوع `quantity`.', 'Fill in the missing value in the file (put a 4), and look at the type of `quantity`.', 'صار `int64`.', 'It became an `int64`.'),
    P('جرّب `df[df["city"] == "Abha"]["price"] = 9` ثم اطبع `df`.', 'Try `df[df["city"] == "Abha"]["price"] = 9`, and then print `df`.', 'تحذير، ولم يتغير شيء. اكتبها بـ `loc`.', 'A warning, and nothing changed. Write it with `loc`.'),
    P('اكتب بيدك على ورقة ناتج `df.loc[1:3]` و`df.iloc[1:3]` قبل أن تشغلهما.', 'Write by hand on paper what `df.loc[1:3]` and `df.iloc[1:3]` give, before you run them.', 'ثلاثة صفوف، ثم صفان.', 'Three rows, and then two.'),
    P('خذ ملفاً له صاحب، واكتب ثلاثة أسئلة لا يجيب عنها الملف.', 'Take a file that has an owner, and write three questions that the file does not answer.', 'مثل: هل المبلغ بعد الخصم؟ ومتى يُكتب الصف: عند الطلب أم عند الدفع؟', 'For example: is the amount after the discount? When is the row written, at the order or at the payment?')
  ],
  drills: [
    D(B('اكتب `look(df)` تعيد قاموساً: `rows` عدد الصفوف، و`missing` قاموس من اسم العمود إلى عدد الناقص **للأعمدة التي فيها ناقص فقط**، و`text` قائمة أسماء أعمدة النصوص. والأعداد `int` عادية.', 'Write `look(df)` that returns a dictionary: `rows`, the number of rows, `missing`, a dictionary from the name of a column to how many values are missing, **only for columns where some are**, and `text`, the list of the names of the text columns. The numbers are plain `int`.'),
      'import pandas as pd\n\n\ndef look(df):\n    return {"rows": df.size, "missing": df.isna().sum(), "text": []}\n',
      { test: 'df = pd.DataFrame({"name": ["Sara", None, "Omar"], "age": [30, None, None], "city": ["Abha", "Taif", "Abha"], "ok": [True, False, True]})\ngot = look(df)\nassert got == {"rows": 3, "missing": {"name": 1, "age": 2}, "text": ["name", "city"]}, got\nassert all(type(v) is int for v in got["missing"].values()) and type(got["rows"]) is int\nassert look(df[["ok"]]) == {"rows": 3, "missing": {}, "text": []}' },
      [B('`missing = df.isna().sum()` ثم `missing[missing > 0]`.', '`missing = df.isna().sum()`, and then `missing[missing > 0]`.'), B('`df.select_dtypes("str").columns.tolist()`، و`.to_dict()` تعطي أعداد بايثون.', '`df.select_dtypes("str").columns.tolist()`, and `.to_dict()` gives Python numbers.')],
      'import pandas as pd\n\n\ndef look(df):\n    missing = df.isna().sum()\n    return {\n        "rows": len(df),\n        "missing": missing[missing > 0].to_dict(),\n        "text": df.select_dtypes("str").columns.tolist(),\n    }\n'),
    D(B('اكتب `read_orders(text)` تقرأ ملفاً يفصل بـ `;`: `order` فهرس الجدول، و`phone` نص بأصفاره، و`day` تاريخ بشكل `04/01/2027` (اليوم أولاً)، و`total` رقم فيه فواصل آلاف. والعلامة `-` تعني ناقصاً.', 'Write `read_orders(text)` that reads a file separated by `;`: `order` is the index of the table, `phone` is a text with its zeros, `day` is a date shaped `04/01/2027` (the day first), and `total` is a number with commas for the thousands. The sign `-` means missing.'),
      'import io\nimport pandas as pd\n\n\ndef read_orders(text):\n    return pd.read_csv(io.StringIO(text))\n',
      { test: 'df = read_orders("order;phone;day;total\\n1007;0551234567;04/01/2027;1,250.50\\n1008;-;13/02/2027;90\\n1009;0550000001;01/12/2027;-\\n")\nassert df.index.tolist() == [1007, 1008, 1009] and list(df.columns) == ["phone", "day", "total"], (df.index, df.columns)\nassert df.loc[1007, "phone"] == "0551234567" and df["phone"].isna().tolist() == [False, True, False]\nassert df.loc[1007, "day"] == pd.Timestamp(2027, 1, 4) and df["day"].dt.month.tolist() == [1, 2, 12]\nassert df["total"].sum() == 1340.5 and df["total"].isna().sum() == 1' },
      [B('`sep=";"` و`index_col="order"` و`thousands=","` و`na_values=["-"]`.', '`sep=";"`, `index_col="order"`, `thousands=","` and `na_values=["-"]`.'), B('`parse_dates=["day"], date_format="%d/%m/%Y"`', '`parse_dates=["day"], date_format="%d/%m/%Y"`')],
      'import io\nimport pandas as pd\n\n\ndef read_orders(text):\n    return pd.read_csv(io.StringIO(text), sep=";", index_col="order", dtype={"phone": "str"}, thousands=",",\n                       na_values=["-"], parse_dates=["day"], date_format="%d/%m/%Y")\n'),
    D(B('اكتب `add_totals(df)` تعيد جدولاً **جديداً** فيه عمودان بعد الأصل: `total` (الكمية في السعر) و`share` (نسبة الصف من المجموع كله، مقربة إلى رقم واحد). والكمية الناقصة صفر. ولا يتغير الجدول الأصلي. وبلا حلقات.', 'Write `add_totals(df)` that returns a **new** table with two columns after the original ones: `total` (the quantity times the price) and `share` (the percentage of the row in the whole sum, rounded to one digit). A missing quantity is zero. The original table does not change. Use no loops.'),
      'import pandas as pd\n\n\ndef add_totals(df):\n    for i in range(len(df)):\n        df.loc[i, "total"] = df.loc[i, "quantity"] * df.loc[i, "price"]\n    return df\n',
      { test: 'df = pd.DataFrame({"quantity": [2, None, 1], "price": [30.0, 5.0, 40.0]}, index=[7, 3, 7])\ngot = add_totals(df)\nassert list(df.columns) == ["quantity", "price"] and df["quantity"].isna().sum() == 1, "the original changed"\nassert list(got.columns) == ["quantity", "price", "total", "share"], list(got.columns)\nassert got["total"].tolist() == [60, 0, 40] and got["share"].tolist() == [60.0, 0.0, 40.0], got\nassert got.index.tolist() == [7, 3, 7]\nassert add_totals(pd.DataFrame({"quantity": [1, 1, 1], "price": [1, 1, 1]}))["share"].tolist() == [33.3, 33.3, 33.3]' },
      [B('`total = df["quantity"].fillna(0) * df["price"]`', '`total = df["quantity"].fillna(0) * df["price"]`'), B('`df.assign(total=..., share=...)` تعيد جدولاً جديداً.', '`df.assign(total=..., share=...)` returns a new table.')],
      'import pandas as pd\n\n\ndef add_totals(df):\n    total = df["quantity"].fillna(0) * df["price"]\n    return df.assign(total=total, share=(total / total.sum() * 100).round(1))\n'),
    D(B('أصلح `raise_price(df, city, percent)`: ترفع سعر صفوف تلك المدينة بالنسبة، مقرباً إلى رقمين، في **الجدول نفسه**، وتعيد عدد الصفوف التي تغيرت. ومدينة غير موجودة تعيد 0. والصفوف الأخرى كما هي.', 'Repair `raise_price(df, city, percent)`: it raises the price of the rows of that city by the percentage, rounded to two digits, in **the table itself**, and returns how many rows changed. A city that is not there returns 0. The other rows stay as they are.'),
      'import pandas as pd\n\n\ndef raise_price(df, city, percent):\n    df[df["city"] == city]["price"] = df["price"] * percent\n    return len(df)\n',
      { test: 'df = pd.DataFrame({"city": ["Abha", "Taif", "Abha"], "price": [100.0, 50.0, 9.99]}, index=[5, 6, 9])\nassert raise_price(df, "Abha", 10) == 2\nassert df["price"].tolist() == [110.0, 50.0, 10.99], df["price"].tolist()\nn = raise_price(df, "Hail", 10)\nassert n == 0 and type(n) is int and df["price"].tolist() == [110.0, 50.0, 10.99]\nraise_price(df, "Taif", -50)\nassert df["price"].tolist() == [110.0, 25.0, 10.99]' },
      [B('`rows = df["city"] == city` ثم `df.loc[rows, "price"]`.', '`rows = df["city"] == city`, and then `df.loc[rows, "price"]`.'), B('`int(rows.sum())`', '`int(rows.sum())`')],
      'import pandas as pd\n\n\ndef raise_price(df, city, percent):\n    rows = df["city"] == city\n    df.loc[rows, "price"] = (df.loc[rows, "price"] * (1 + percent / 100)).round(2)\n    return int(rows.sum())\n'),
    D(B('اكتب `podium(df, column)` تعيد قائمة أسماء `name` لأعلى ثلاثة صفوف في العمود، من الأعلى. والقيم الناقصة لا تدخل. وعند التساوي يبقى ترتيب الملف. وقد يكون في الجدول أقل من ثلاثة. ولا يتغير الجدول.', 'Write `podium(df, column)` that returns the list of the `name` of the three highest rows in the column, from the highest. Missing values do not get in. Equal ones keep the order of the file. The table may have fewer than three rows. The table does not change.'),
      'import pandas as pd\n\n\ndef podium(df, column):\n    df = df.sort_values(column)\n    return [df.loc[0, "name"], df.loc[1, "name"], df.loc[2, "name"]]\n',
      { test: 'df = pd.DataFrame({"name": ["a", "b", "c", "d", "e"], "x": [5, None, 9, 5, 5], "y": [None, None, 3, None, None]})\nassert podium(df, "x") == ["c", "a", "d"], podium(df, "x")\nassert podium(df, "y") == ["c"]\nassert podium(df.head(0), "x") == []\nassert df["name"].tolist() == ["a", "b", "c", "d", "e"]\nassert podium(df.iloc[::-1], "x") == ["c", "e", "d"], "the order of the table that came in"' },
      [B('`dropna(subset=[column])` ثم `sort_values(..., kind="stable")`.', '`dropna(subset=[column])`, and then `sort_values(..., kind="stable")`.'), B('`.head(3)["name"].tolist()`', '`.head(3)["name"].tolist()`')],
      'import pandas as pd\n\n\ndef podium(df, column):\n    rows = df.dropna(subset=[column]).sort_values(column, ascending=False, kind="stable")\n    return rows.head(3)["name"].tolist()\n')
  ],
  code: [
    C(B('أول خمس دقائق مع ملف', 'The first five minutes with a file'), `import io
import pandas as pd

def first_look(df, most=5):
    """One line for each column: the type, what is missing, how many different values, and examples."""
    print(f"{len(df)} rows, {df.shape[1]} columns, {df.duplicated().sum()} repeated rows")
    for name in df.columns:
        column = df[name]
        if pd.api.types.is_numeric_dtype(column) or pd.api.types.is_datetime64_any_dtype(column):
            detail = f"{column.min()} to {column.max()}"
        else:
            detail = ", ".join(f"{value!r} x{count}" for value, count in column.value_counts().head(most).items())
        missing = f"{column.isna().sum()} missing" if column.isna().any() else ""
        print(f"  {name:<9}{str(column.dtype):<16}{column.nunique():>3} different  {missing:<11}{detail}")

first_look(pd.read_csv(io.StringIO("""day,city,total
2027-01-04,Riyadh,250
2027-01-05,riyadh,-40
2027-01-05,Jeddah,
2027-01-05,Jeddah,
"""), parse_dates=["day"]))`),
    C(B('من قاعدة البيانات إلى جدول', 'From the database into a table'), `import sqlite3
import pandas as pd

db = sqlite3.connect(":memory:")
db.executescript("""CREATE TABLE orders (id INTEGER PRIMARY KEY, day TEXT, city TEXT, halalas INTEGER);
INSERT INTO orders (day, city, halalas) VALUES ('2027-01-04', 'Riyadh', 125050), ('2027-01-05', 'Jeddah', 9000), ('2027-02-01', 'Riyadh', 4000);""")

# SQL chooses and filters; the values go with ?
df = pd.read_sql("SELECT id, day, city, halalas / 100.0 AS total FROM orders WHERE day >= ?", db,
                 params=("2027-01-01",), index_col="id", parse_dates=["day"])
print(df)
print(df["total"].sum(), df["day"].dt.month.nunique(), "months")`)
  ],
  words: [
    W('DataFrame', 'جدول كامل في pandas: صفوف وأعمدة لها أسماء', 'a whole table in pandas: rows, and columns with names', 'Read the file into a `DataFrame`.'),
    W('Series', 'عمود واحد من جدول، مع فهرسه', 'one column of a table, together with its index', '`df["price"]` is a `Series`.'),
    W('row index', 'أسماء الصفوف على يسار الجدول', 'the names of the rows at the left of the table', 'The row index stays with its row after a sort.'),
    W('dtype', 'نوع القيم في العمود', 'the type of the values in a column', 'The dtype of `total` is `float64`.'),
    W('NaN', 'علامة الخلية التي لا قيمة فيها', 'the sign of a cell that has no value', 'There is one `NaN` in `quantity`.'),
    W('vectorized', 'يعمل على العمود كله مرة واحدة بلا حلقة', 'working on the whole column at once, with no loop', 'The vectorized version is far faster.')
  ],
  read: [
    R('10 minutes to pandas', 'https://pandas.pydata.org/docs/user_guide/10min.html', 'اقرأ حتى Selection، واكتب الأمثلة بيدك.', 'Read up to Selection, and type the examples yourself.'),
    R('pandas: read_csv', 'https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html', 'للرجوع إليها. ابحث فيها عن المعامل الذي تحتاج إليه.', 'For looking things up. Search it for the parameter that you need.')
  ],
  challenge: B('خذ ملف CSV أو Excel حقيقياً لم تفتحه من قبل. اكتب في خمسة أسطر ما وجدته في أول خمس دقائق: كم صفاً، وما الناقص، وما القيم الغريبة، وما السؤال الذي ستسأله لصاحبه. ولا تحسب أي مجموع بعد.',
    'Take a real CSV or Excel file that you have never opened. Write in five lines what you found in the first five minutes: how many rows, what is missing, which values are strange, and which question you will ask its owner. Do not count any total yet.'),
  quiz: [
    Q(B('البيانات في Postgres، فيها 80 مليون صف، وتريد المجموع لكل شهر. ما الأفضل؟', 'The data is in Postgres, with 80 million rows, and you want the total of each month. What is best?'), [B('`GROUP BY` في القاعدة', 'A `GROUP BY` in the database'), B('`read_sql` للجدول كله ثم `groupby`', '`read_sql` of it all, and then `groupby`'), B('تصدير إلى CSV ثم `read_csv`', 'An export to CSV, and then `read_csv`'), B('حلقة `for` على كل الصفوف', 'A `for` loop over all rows')], B('دع القاعدة تجمع، وخذ اثني عشر صفاً. pandas تحمل كل شيء في الذاكرة.', 'Let the database add, and take twelve rows. pandas holds everything in memory.')),
    Q(B('عمود `total` نوعه `str`. ما الذي يعنيه؟', 'The column `total` is a `str`. What does that mean?'), [B('فيه قيمة ليست رقماً', 'It has a value that is no number'), B('الملف كبير جداً', 'The file is very large'), B('فيه قيم ناقصة فقط', 'It only has missing values'), B('هكذا تُقرأ المبالغ دائماً', 'Amounts are always read like that')], B('فاصلة آلاف، أو `SAR`، أو علامة `-`. وقيمة واحدة تكفي ليصير العمود كله نصاً.', 'A comma for the thousands, or `SAR`, or a `-` sign. One value is enough to turn the whole column into text.')),
    Q(B('لماذا صارت `quantity` من نوع `float64` وكلها أعداد صحيحة؟', 'Why is `quantity` a `float64` when all of it is whole numbers?'), [B('فيها قيمة ناقصة `NaN`', 'It has a missing value, `NaN`'), B('pandas لا تعرف `int`', 'pandas does not know `int`'), B('السعر فيه كسور', 'The price has fractions'), B('الملف من نوع CSV', 'The file is a CSV')], B('`NaN` قيمة عشرية، فتجر العمود كله معها ولو كانت واحدة.', 'A `NaN` is a fraction type, and pulls the whole column with it.')),
    Q(B('كيف تغير سعر صفوف أبها في الجدول؟', 'How do you change the price of the rows of Abha in the table?'), [B('`df.loc[df["city"] == "Abha", "price"] = 6`', '`df.loc[df["city"] == "Abha", "price"] = 6`'), B('`df[df["city"] == "Abha"]["price"] = 6`', '`df[df["city"] == "Abha"]["price"] = 6`'), B('`df["price"][df["city"] == "Abha"] = 6`', '`df["price"][df["city"] == "Abha"] = 6`'), B('`df.iloc[df["city"] == "Abha"].price = 6`', '`df.iloc[df["city"] == "Abha"].price = 6`')], B('الصف والعمود في قوس واحد. وقوسان متتاليان يغيران نسخة تضيع.', 'The row and the column are in one pair of brackets. Two pairs after each other change a copy that is lost.')),
    Q(B('بعد `sort_values`، ما الفرق بين `loc[0]` و`iloc[0]`؟', 'After a `sort_values`, what is the difference between `loc[0]` and `iloc[0]`?'), [B('الأولى بالاسم والثانية بالمكان', 'The first by name, the second by place'), B('الأولى بالمكان والثانية بالاسم', 'The first by place, the second by name'), B('الأولى صف، والثانية عمود كامل', 'The first is a row, the second a column'), B('لا فرق إذا كان الجدول مرتباً', 'None, if the table is sorted')], B('الاسم يبقى مع صفه بعد الترتيب. وأول صف دائماً `iloc[0]`.', 'The name stays with its row after a sort. The first row is always `iloc[0]`.')),
    Q(B('`df["total"].sum()` وفي العمود 40 قيمة ناقصة. ما الذي يعود؟', '`df["total"].sum()`, and the column has 40 missing values. What comes back?'), [B('مجموع الموجود، بلا أي تنبيه', 'The sum of the rest, with no notice'), B('`NaN`، لأن في العمود ناقصاً', '`NaN`, as some values are missing'), B('خطأ `ValueError` عن النقص', 'A `ValueError` about the missing ones'), B('المجموع بعد ملء النقص بالمتوسط', 'The sum, with the mean in the gaps')], B('ولهذا اكتب عدد الناقص بجانب كل مجموع تعلنه.', 'This is why you write the number of missing ones next to each total that you announce.')),
    T(B('أي معامل في `read_csv` يحفظ صفر `0551234567`؟ اكتب اسمه.', 'Which parameter of `read_csv` keeps the zero of `0551234567`? Write its name.'), ['dtype', 'dtype=', 'converters'], B('`dtype={"phone": "str"}`. الهاتف ليس رقماً: لا أحد يجمع الهواتف.', '`dtype={"phone": "str"}`. A phone is not a number: nobody adds up phones.')),
    T(B('`df` فيه 5 صفوف مرقمة من 0. كم صفاً في `df.loc[1:3]`؟', '`df` has 5 rows, numbered from 0. How many rows are in `df.loc[1:3]`?'), ['3', 'three'], B('الأسماء 1 و2 و3. و`iloc[1:3]` تعيد صفين فقط.', 'The names 1, 2 and 3. `iloc[1:3]` returns only two.')),
    O(B('رتّب أول عملك مع ملف جديد.', 'Put in order the start of your work with a new file.'), [B('`read_csv` مع كتابة الأنواع', '`read_csv`, with the types written down'), B('`info()`: الأنواع والناقص', '`info()`: the types and what is missing'), B('`describe()` و`value_counts()`: القيم الغريبة', '`describe()` and `value_counts()`: the strange values'), B('أسئلة لصاحب الملف', 'Questions for the owner of the file'), B('أول مجموع', 'The first total')], B('المجموع آخراً. رقم خاطئ أعلنته يصعب سحبه.', 'The total comes last. A wrong number that you announced is hard to take back.'))
  ]
};
