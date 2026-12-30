// Python week 19, day 2 — asking the table: conditions, sorting and tops, new columns from conditions, text and date columns, chains that read from top to bottom.
// Checked 2026-12-30 on Python 3.14 with pandas 3.0.6.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const DATA = `import pandas as pd

df = pd.DataFrame({
    "day": pd.to_datetime(["2027-01-03", "2027-01-08", "2027-01-15", "2027-02-02", "2027-02-20", "2027-02-26"]),
    "city": ["Riyadh", "Jeddah", "Riyadh", "Abha", "Jeddah", "Riyadh"],
    "product": ["Desk oak", "Pen blue", "Pen red", "Desk pine", "Bag", "Lamp"],
    "total": [2400.0, 35.0, 60.0, 1800.0, 390.0, None],
})
`;
module.exports = {
  title: B('اسأل الجدول', 'Ask the table'),
  goal: B('تصفي بشروط مركبة، وترتب، وتضيف أعمدة من شروط ومن نصوص وتواريخ، وتكتب ذلك كله في سلسلة يقرؤها غيرك.',
    'You filter with conditions put together, sort, add columns from conditions, texts and dates, and write all of it as a chain that others can read.'),
  learn: [
    L(B('التصفية: عمود من `True` و`False`', 'Filtering: a column of `True` and `False`'),
      B('الشرط على عمود يعطي عموداً من `True` و`False`، والجدول يأخذ الصفوف التي فيها `True`:\n\n```\nbig = df[df["total"] > 1000]\n```\n\n**ولجمع شرطين** لا تستعمل `and` و`or` و`not`، بل:\n\n- `&` و، و`|` أو، و`~` ليس.\n- **وكل شرط في قوسين**: `(df["total"] > 100) & (df["city"] == "Riyadh")`. ينسى الجميع الأقواس أول مرة، والخطأ الذي يظهر غامض: `The truth value of a Series is ambiguous`.\n\nوأدوات توفر عليك:\n\n- `df["city"].isin(["Riyadh", "Abha"])` بدلاً من سلسلة من «أو».\n- `df["total"].between(100, 500)` والطرفان داخلان.\n- `df["total"].isna()` و`.notna()`. لا تكتب `== None`.\n\n**والناقص لا يحقق أي شرط:** صف مبلغه ناقص ليس أكبر من 1000 وليس أصغر منها. فالمجموعتان معاً أقل من الكل، وهذا سؤال مقابلات مشهور.\n\nو`query("total > 100 and city == \'Riyadh\'")` تكتب الشرط نصاً، وهي أسهل قراءة لمن يعرف SQL. لكن لا تضع فيها نصاً من مستخدم.',
        'A condition on a column gives a column of `True` and `False`, and the table takes the rows that have `True`:\n\n```\nbig = df[df["total"] > 1000]\n```\n\n**To put two conditions together** you do not use `and`, `or` and `not`, but:\n\n- `&` for and, `|` for or, and `~` for not.\n- **Each condition goes in brackets**: `(df["total"] > 100) & (df["city"] == "Riyadh")`. Everyone forgets the brackets the first time, and the error is not clear: `The truth value of a Series is ambiguous`.\n\nTools that save you work:\n\n- `df["city"].isin(["Riyadh", "Abha"])` in place of a chain of “or”.\n- `df["total"].between(100, 500)`, with both ends in it.\n- `df["total"].isna()` and `.notna()`. Do not write `== None`.\n\n**A missing value meets no condition:** a row with no amount is not greater than 1000, and not smaller either. So the two groups together are fewer than all of the rows, and that is a well-known interview question.\n\n`query("total > 100 and city == \'Riyadh\'")` writes the condition as a text, and is easier to read for those who know SQL. But do not put a text from a user in it.'),
      DATA + `
print(df[(df["total"] > 50) & (df["city"] == "Riyadh")][["product", "total"]])
print(df[df["city"].isin(["Abha", "Jeddah"]) & ~df["product"].str.startswith("Pen")]["product"].tolist())
print(df[df["total"].between(35, 390)]["total"].tolist())
print("over 1000:", (df["total"] > 1000).sum(), "| 1000 or less:", (df["total"] <= 1000).sum(), "| rows:", len(df))
print(df.query("total > 1000 and city != 'Abha'")["product"].tolist())
try:
    df[df["total"] > 50 and df["city"] == "Riyadh"]
except ValueError as error:
    print("ValueError:", str(error)[:46])`,
      B('`df[df["total"] > 50 & df["city"] == "Riyadh"]` بلا أقواس. `&` أقوى من `>`، فتُحسب `50 & df["city"]` أولاً، والرسالة لا تدلك على السبب.', '`df[df["total"] > 50 & df["city"] == "Riyadh"]` with no brackets. `&` is stronger than `>`, so `50 & df["city"]` is worked out first, and the message does not point to the reason.'), { run: 1 }),
    L(B('الترتيب والأعلى', 'Sorting and the top'),
      B('- **`sort_values("total", ascending=False)`** من الأكبر. و`NaN` في الآخر دائماً.\n- **بأكثر من عمود**: `sort_values(["city", "total"], ascending=[True, False])`: المدن أبجدياً، والأكبر أولاً في كل مدينة.\n- **`nlargest(3, "total")`** أعلى ثلاثة في كلمة واحدة، وأسرع في جدول كبير. و`nsmallest` للأدنى.\n- **`rank()`** يعطي كل صف مرتبته. وعند التساوي: `method="min"` تعطي 1 و1 و3، و`"dense"` تعطي 1 و1 و2.\n- **`cumsum()`** المجموع المتراكم: أي خمس منتجات تصنع 80% من المبيعات؟\n\nوالترتيب **يعيد جدولاً جديداً**. اكتب `df = df.sort_values(...)`، وإلا ضاع الناتج.\n\nوالنصوص تُرتب بأرقام حروفها: `Zara` قبل `apple`. استعمل `key=lambda s: s.str.lower()`.\n\nوإذا كانت القيم لها ترتيب تعرفه أنت (صغير، وسط، كبير) فاجعلها `Categorical` مرتبة، كما في المثال. وإلا جاء `large` قبل `small`.',
        '- **`sort_values("total", ascending=False)`** from the greatest. A `NaN` is always at the end.\n- **By more than one column**: `sort_values(["city", "total"], ascending=[True, False])`: the cities in ABC order, and the greatest first in each city.\n- **`nlargest(3, "total")`** is the top three in one word, and faster in a large table. `nsmallest` is for the lowest.\n- **`rank()`** gives each row its place. For equal ones: `method="min"` gives 1, 1 and 3, and `"dense"` gives 1, 1 and 2.\n- **`cumsum()`** is the running total: which five products make 80% of the sales?\n\nSorting **returns a new table**. Write `df = df.sort_values(...)`, or the result is lost.\n\nTexts are sorted by the numbers of their letters: `Zara` comes before `apple`. Use `key=lambda s: s.str.lower()`.\n\nIf the values have an order that you know (small, medium, large), make them an ordered `Categorical`, as in the example. If not, `large` comes before `small`.'),
      DATA + `
print(df.sort_values(["city", "total"], ascending=[True, False])[["city", "total"]])
print(df.nlargest(2, "total")["product"].tolist())

s = pd.DataFrame({"name": ["Omar", "Sara", "Huda", "Ali"], "points": [90, 95, 95, 70]})
s["min"] = s["points"].rank(ascending=False, method="min").astype(int)
s["dense"] = s["points"].rank(ascending=False, method="dense").astype(int)
print(s.sort_values("points", ascending=False))

top = df.sort_values("total", ascending=False).dropna()
print((top["total"].cumsum() / top["total"].sum() * 100).round(1).tolist())

size = pd.Series(["large", "small", "medium"])
print(size.sort_values().tolist())
print(size.astype(pd.CategoricalDtype(["small", "medium", "large"], ordered=True)).sort_values().tolist())`,
      B('`df.sort_values("total")` في سطر وحده ثم `df.head(3)`، ظناً أنه مرتب. لم يُحفظ الناتج.', '`df.sort_values("total")` alone on a line, and then `df.head(3)`, thinking that it is sorted. The result was not kept.'), { run: 1 }),
    L(B('عمود جديد من شرط', 'A new column from a condition'),
      B('«كبير إن تجاوز ألفاً، وإلا صغير»: قرار لكل صف، وبلا حلقة.\n\n- **`where`**: `df["total"].where(df["total"] > 0, 0)` تبقي القيمة إن صح الشرط، وإلا تضع 0. وعكسها `mask`.\n- **`numpy.where(شرط, أ, ب)`** لخيارين.\n- **`numpy.select([شروط], [قيم], default=...)`** لأكثر. وأول شرط صحيح يفوز، كسلسلة `if` و`elif`.\n- **`pd.cut(عمود, حدود, labels=...)`** لتقسيم رقم إلى شرائح: أعمار، ومبالغ. والحد الأيمن داخل: `(0, 100]`.\n- **`map(قاموس)`** لترجمة القيم: `{"Riyadh": "Central"}`. وما ليس في القاموس يصير `NaN`، فافحصه بعدها: مدينة جديدة لا يعرفها قاموسك.\n\nو**`apply(دالة)`** تستدعي دالتك مع كل قيمة. وهي حلقة مخفية، فتبطئ مع الجداول الكبيرة. استعملها حين يكون المنطق معقداً ولا يمكن غيرها، لا في كل شيء.\n\nوعدد مجموعات قليل يتكرر كثيراً؟ `astype("category")` يوفر الذاكرة. وليس لازماً في البداية.',
        '“Large if it is over a thousand, and small if not”: a decision for each row, with no loop.\n\n- **`where`**: `df["total"].where(df["total"] > 0, 0)` keeps the value if the condition is true, and puts a 0 if not. `mask` is the opposite.\n- **`numpy.where(condition, a, b)`** for two choices.\n- **`numpy.select([conditions], [values], default=...)`** for more. The first true condition wins, like a chain of `if` and `elif`.\n- **`pd.cut(column, limits, labels=...)`** to cut a number into bands: ages, or amounts. The right limit is in the band: `(0, 100]`.\n- **`map(dictionary)`** to translate values: `{"Riyadh": "Central"}`. What is not in the dictionary becomes a `NaN`, so check afterwards: a new city that your dictionary does not know.\n\n**`apply(function)`** calls your function with each value. It is a hidden loop, and so gets slow with large tables. Use it when the logic is complicated and there is no other way, and not for everything.\n\nA few groups that repeat many times? `astype("category")` saves memory. You do not need it at the start.'),
      DATA + `
import numpy as np

df["size"] = np.where(df["total"] > 1000, "large", "small")
print(df[["total", "size"]].tail(3))           # look at the last one: no amount, and still "small"!

df["size"] = np.select([df["total"].isna(), df["total"] > 1000], ["unknown", "large"], default="small")
print(df["size"].value_counts().to_dict())

df["band"] = pd.cut(df["total"], [0, 100, 1000, 100_000], labels=["to 100", "to 1000", "more"])
print(df["band"].tolist())

region = {"Riyadh": "Central", "Jeddah": "West"}
df["region"] = df["city"].map(region)
print("cities with no region:", df.loc[df["region"].isna(), "city"].unique().tolist())
print(df["total"].where(df["total"] > 100, 0).tolist(), "<- the missing one became 0 too")`,
      B('`np.where(df["total"] > 1000, "large", "small")` وفي العمود ناقص. الناقص يصير `small` بصمت، لأن الشرط عنده `False`. عالج الناقص أولاً.', '`np.where(df["total"] > 1000, "large", "small")` on a column with missing values. They become `small` with no sound, as the condition is `False` for them. Deal with the missing ones first.'), { run: 1 }),
    L(B('أعمدة النصوص `.str` والتواريخ `.dt`', 'Text columns with `.str`, and dates with `.dt`'),
      B('كل ما تعرفه عن النصوص يعمل على عمود كامل بعد **`.str`**:\n\n- `.str.strip()` و`.lower()` و`.title()` و`.replace("SAR", "")`.\n- `.str.contains("desk", case=False, na=False)`. و`na=False` لازمة إن كان في العمود ناقص. والنص فيها **نمط Regex**: `contains(".")` تطابق كل شيء، فأضف `regex=False`.\n- `.str.split(" ").str[0]` أول كلمة. و`.str.extract(r"(\\d+)")` تستخرج بنمط، كالأسبوع السابع.\n- `.str.zfill(4)` و`.str.len()`.\n\nوالتواريخ بعد **`.dt`**:\n\n- `.dt.year` و`.month` و`.day` و`.day_name()` و`.dt.date`.\n- **`.dt.to_period("M")`** للشهر مع سنته: `2027-01`. أما `.dt.month` فتخلط يناير هذا العام بيناير الماضي.\n- الفرق بين عمودين تاريخ: `(df["paid"] - df["day"]).dt.days`.\n- والمقارنة مباشرة: `df["day"] >= "2027-02-01"`.\n\n`AttributeError: Can only use .str accessor with string values`؟ العمود ليس نصاً. و`.dt`؟ بقي التاريخ نصاً، فحوّله بـ `pd.to_datetime`.',
        'All that you know about texts works on a whole column after **`.str`**:\n\n- `.str.strip()`, `.lower()`, `.title()` and `.replace("SAR", "")`.\n- `.str.contains("desk", case=False, na=False)`. You need the `na=False` if the column has missing values. The text in it is a **Regex pattern**: `contains(".")` matches everything, so add `regex=False`.\n- `.str.split(" ").str[0]` is the first word. `.str.extract(r"(\\d+)")` takes something out with a pattern, as in week 7.\n- `.str.zfill(4)` and `.str.len()`.\n\nDates come after **`.dt`**:\n\n- `.dt.year`, `.month`, `.day`, `.day_name()` and `.dt.date`.\n- **`.dt.to_period("M")`** for the month with its year: `2027-01`. But `.dt.month` mixes this January with the last one.\n- The difference between two date columns: `(df["paid"] - df["day"]).dt.days`.\n- You compare directly: `df["day"] >= "2027-02-01"`.\n\n`AttributeError: Can only use .str accessor with string values`? The column is no text. And with `.dt`? The date is still a text, so turn it with `pd.to_datetime`.'),
      DATA + `
df["family"] = df["product"].str.split(" ").str[0]
print(df["family"].tolist())
print(df[df["product"].str.contains("PEN", case=False, na=False)]["product"].tolist())
print(df["product"].str.extract(r"(blue|red|oak|pine)$")[0].fillna("-").tolist())

df["month"] = df["day"].dt.to_period("M")
print(df["month"].astype(str).tolist())
print(df["day"].dt.day_name().tolist())
print("weekend rows:", df["day"].dt.dayofweek.isin([4, 5]).sum())     # 0 = Monday, so 4 and 5 are Friday and Saturday
print(len(df[df["day"] >= "2027-02-01"]), "rows from February;", (df["day"].max() - df["day"].min()).days, "days in the table")`,
      B('التجميع حسب `.dt.month` في بيانات سنتين. يناير 2026 ويناير 2027 يصيران رقماً واحداً، ويبدو الشهر رائعاً.', 'Grouping by `.dt.month` in data of two years. January 2026 and January 2027 become one number, and the month looks wonderful.'), { run: 1 }),
    L(B('سلسلة تُقرأ من فوق إلى تحت', 'A chain that you read from top to bottom'),
      B('عشرة أسطر كل منها يغير `df` تصعّب عليك أن تعرف حالته عند السطر السابع. و**السلسلة** تكتب الخطوات كوصفة، كل خطوة في سطر:\n\n```\nresult = (\n    df\n    .dropna(subset=["total"])\n    .assign(month=pd.col("day").dt.to_period("M"))\n    .sort_values("total", ascending=False)\n)\n```\n\n- القوسان الخارجيان يسمحان بالأسطر.\n- **`assign`** تضيف أعمدة وتعيد جدولاً جديداً. و**`pd.col("day")`** تعني «عمود day في الجدول كما وصل إلى هذه الخطوة»، وهي جديدة في pandas 3. وفي كود أقدم ترى `lambda d: d["day"]` للغرض نفسه.\n- **`pipe(دالة)`** تدخل دالتك في السلسلة.\n- ولتفحص خطوة، ضع `#` أمام ما بعدها.\n\n**والنسخ في pandas 3:** كل تصفية تتصرف كنسخة. تغيير `big` لا يغير `df` أبداً. في الإصدارات القديمة كان الأمر غير مضمون، ومعه تحذير `SettingWithCopyWarning` الذي تراه في كل المنتديات. ومع الإصدار 3 زال.\n\nسلسلة من خمس خطوات إلى ثمان جيدة. وعشرون خطوة تحتاج إلى أسماء في الطريق.',
        'With ten lines that each change `df`, it is hard to know its state at line seven. A **chain** writes the steps like a recipe, with each step on a line:\n\n```\nresult = (\n    df\n    .dropna(subset=["total"])\n    .assign(month=pd.col("day").dt.to_period("M"))\n    .sort_values("total", ascending=False)\n)\n```\n\n- The outer brackets allow the lines.\n- **`assign`** adds columns and returns a new table. **`pd.col("day")`** means “the column day of the table as it came to this step”, and is new in pandas 3. In older code you see `lambda d: d["day"]` for the same thing.\n- **`pipe(function)`** puts your own function into the chain.\n- To look at one step, put a `#` before those after it.\n\n**Copies in pandas 3:** each filter behaves like a copy. A change of `big` never changes `df`. In older versions you could not be sure, and got the `SettingWithCopyWarning` that you see in every forum. With version 3 it is gone.\n\nA chain of five to eight steps is good. Twenty steps need names on the way.'),
      DATA + `
def add_vat(table, rate=0.15):
    return table.assign(gross=(table["total"] * (1 + rate)).round(2))

result = (
    df
    .dropna(subset=["total"])
    .assign(month=pd.col("day").dt.to_period("M"), family=pd.col("product").str.split(" ").str[0])
    .query("family != 'Bag'")
    .pipe(add_vat)
    .sort_values("total", ascending=False)
    [["month", "city", "family", "gross"]]
    .reset_index(drop=True)
)
print(result)
print("the original still has", df.shape, "and", df["total"].isna().sum(), "missing")

big = df[df["total"] > 1000]
big["total"] = 0                     # a table of its own
print(big["total"].tolist(), df["total"].max())`,
      B('`inplace=True` في كل سطر. لا توفر ذاكرة في الغالب، وتكسر السلسلة لأنها تعيد `None`. أعد الإسناد إلى الاسم.', '`inplace=True` on every line. It mostly saves no memory, and it breaks a chain because it returns `None`. Assign to the name again.'), { run: 1 })
  ],
  practice: [
    P('اكتب شرطين بـ `and`، واقرأ الرسالة، ثم أصلحها بـ `&` وأقواس.', 'Write two conditions with `and`, read the message, and then repair it with `&` and brackets.', 'ستعرف `ambiguous` حين تراها بعد شهر.', 'You will know `ambiguous` when you see it a month from now.'),
    P('اعدد الصفوف الأكبر من 1000، والتي 1000 أو أقل، واجمعهما.', 'Count the rows over 1000, those of 1000 or less, and add the two.', 'المجموع أقل من `len(df)` بعدد الناقص.', 'The sum is less than `len(df)`, by the number of missing ones.'),
    P('أضف عمود `weekend` فيه `True` ليومي الجمعة والسبت.', 'Add a `weekend` column that has `True` for Friday and Saturday.', '`df["day"].dt.dayofweek.isin([4, 5])`. تأكد بـ `day_name()`.', '`df["day"].dt.dayofweek.isin([4, 5])`. Check it with `day_name()`.'),
    P('ابحث بـ `str.contains(".")` ثم أضف `regex=False`.', 'Search with `str.contains(".")`, and then add `regex=False`.', 'الأولى تطابق كل الصفوف. النقطة في Regex أي حرف.', 'The first one matches every row. A dot in a Regex is any letter.'),
    P('حوّل خمسة أسطر من كودك إلى سلسلة واحدة، ثم ضع `#` أمام آخر خطوتين وشغّل.', 'Turn five lines of your code into one chain, and then put a `#` before the last two steps and run it.', 'ترى الجدول كما هو في منتصف الطريق.', 'You see the table as it is in the middle of the way.'),
    P('افتح سؤالاً قديماً عن `SettingWithCopyWarning` في Stack Overflow واقرأ تاريخه.', 'Open an old question about the `SettingWithCopyWarning` on Stack Overflow, and look at its date.', 'أكثر الإجابات عن pandas كُتبت قبل الإصدار 3. انظر إلى التاريخ قبل أن تنسخ.', 'Most answers about pandas were written before version 3. Look at the date before you copy.')
  ],
  drills: [
    D(B('اكتب `late(df, today)` تعيد أسماء `customer` للفواتير المتأخرة، بلا تكرار ومرتبة أبجدياً. المتأخرة: `paid` فيها `False`، ومبلغها `total` أكبر من صفر، و`due` قبل اليوم. و`today` نص مثل `"2027-02-10"`.', 'Write `late(df, today)` that returns the `customer` names of the late invoices, with no repeats and in ABC order. A late one has `False` in `paid`, a `total` greater than zero, and a `due` before today. `today` is a text like `"2027-02-10"`.'),
      'import pandas as pd\n\n\ndef late(df, today):\n    rows = df[not df["paid"] and df["total"] > 0 and df["due"] < today]\n    return rows["customer"].tolist()\n',
      { test: 'df = pd.DataFrame({"customer": ["Sara", "Omar", "Abha Co", "Sara", "Huda", "Ali"], "paid": [False, True, False, False, False, False], "total": [100, 50, 20, 7, 0, 5],\n                   "due": pd.to_datetime(["2027-02-01", "2027-01-01", "2027-02-09", "2027-01-01", "2027-01-01", "2027-02-10"])})\nassert late(df, "2027-02-10") == ["Abha Co", "Sara"], late(df, "2027-02-10")\nassert late(df, "2026-01-01") == [] and late(df, "2027-02-11") == ["Abha Co", "Ali", "Sara"]' },
      [B('`~df["paid"]` بدل `not`، و`&` بدل `and`، وكل شرط في قوسين.', '`~df["paid"]` in place of `not`, `&` in place of `and`, and brackets around each condition.'), B('`sorted(rows["customer"].unique())`', '`sorted(rows["customer"].unique())`')],
      'import pandas as pd\n\n\ndef late(df, today):\n    rows = df[~df["paid"] & (df["total"] > 0) & (df["due"] < today)]\n    return sorted(rows["customer"].unique())\n'),
    D(B('اكتب `grade(df)` تعيد جدولاً جديداً فيه عمود `grade`: الدرجة 90 فأكثر `A`، و75 فأكثر `B`، و60 فأكثر `C`، وما دونها `F`، والناقصة `absent`. وبلا حلقات ولا `apply`. ولا يتغير الأصل.', 'Write `grade(df)` that returns a new table with a `grade` column: a `points` of 90 or more is an `A`, 75 or more a `B`, 60 or more a `C`, less than that an `F`, and a missing one is `absent`. Use no loops and no `apply`. The original does not change.'),
      'import numpy as np\nimport pandas as pd\n\n\ndef grade(df):\n    df["grade"] = np.where(df["points"] > 90, "A", "F")\n    return df\n',
      { test: 'df = pd.DataFrame({"points": [90, 89.5, 75, 60, 59, 0, None, 100]})\ngot = grade(df)\nassert got["grade"].tolist() == ["A", "B", "B", "C", "F", "F", "absent", "A"], got["grade"].tolist()\nassert list(df.columns) == ["points"], "the original changed"\nassert "apply" not in grade.__code__.co_names' },
      [B('`np.select(شروط, قيم, default="F")`، وأول شرط صحيح يفوز.', '`np.select(conditions, values, default="F")`, and the first true condition wins.'), B('ابدأ بشرط `isna()`.', 'Start with the `isna()` condition.')],
      'import numpy as np\nimport pandas as pd\n\n\ndef grade(df):\n    p = df["points"]\n    return df.assign(grade=np.select([p.isna(), p >= 90, p >= 75, p >= 60], ["absent", "A", "B", "C"], default="F"))\n'),
    D(B('اكتب `vital_few(df, percent)` تعيد أقل عدد من المنتجات، من الأعلى مبيعاً، يصل مجموعها إلى النسبة المطلوبة من `total` أو يتجاوزها. كل منتج صف واحد. مثال: المبيعات 50 و30 و15 و5، و80% تعيد أول اثنين.', 'Write `vital_few(df, percent)` that returns the smallest list of products, from the best sold, whose sum reaches the wanted percentage of `total` or passes it. Each product is one row. Example: with sales of 50, 30, 15 and 5, 80% returns the first two.'),
      'import pandas as pd\n\n\ndef vital_few(df, percent):\n    top = df.sort_values("total")\n    return top[top["total"].cumsum() <= percent]["product"].tolist()\n',
      { test: 'df = pd.DataFrame({"product": ["d", "a", "c", "b"], "total": [5, 50, 15, 30]})\nassert vital_few(df, 80) == ["a", "b"], vital_few(df, 80)\nassert vital_few(df, 81) == ["a", "b", "c"], vital_few(df, 81)\nassert vital_few(df, 10) == ["a"] and vital_few(df, 100) == ["a", "b", "c", "d"]\ndf2 = pd.DataFrame({"product": ["x", "y"], "total": [900, 300]})\nassert vital_few(df2, 75) == ["x"] and vital_few(df2, 76) == ["x", "y"]' },
      [B('احسب المتراكم **قبل** كل صف: `cumsum() - total`.', 'Work out the running total **before** each row: `cumsum() - total`.'), B('أبقِ الصف ما دام ما قبله لم يصل إلى الهدف.', 'Keep a row as long as what came before it has not reached the goal.')],
      'import pandas as pd\n\n\ndef vital_few(df, percent):\n    top = df.sort_values("total", ascending=False)\n    before = top["total"].cumsum() - top["total"]\n    return top[before < top["total"].sum() * percent / 100]["product"].tolist()\n'),
    D(B('عمود `item` فيه نصوص مثل `" PEN-0042 / blue "`. اكتب `split_item(df)` تعيد جدولاً جديداً بلا `item`، وفيه: `kind` (`pen` بحروف صغيرة)، و`number` (`42` عدد صحيح)، و`color` (`Blue`، والناقص `Unknown`). وقد لا يكون في النص لون.', 'The column `item` has texts like `" PEN-0042 / blue "`. Write `split_item(df)` that returns a new table without `item`, and with: `kind` (`pen` in small letters), `number` (`42` as a whole number) and `color` (`Blue`, or `Unknown` if it is missing). A text may have no color.'),
      'import pandas as pd\n\n\ndef split_item(df):\n    parts = df["item"].split("-")\n    return df.assign(kind=parts[0], number=parts[1])\n',
      { test: 'df = pd.DataFrame({"id": [1, 2, 3], "item": [" PEN-0042 / blue ", "Bag-7", "desk-110/ RED"]})\ngot = split_item(df)\nassert list(got.columns) == ["id", "kind", "number", "color"], list(got.columns)\nassert got["kind"].tolist() == ["pen", "bag", "desk"] and got["color"].tolist() == ["Blue", "Unknown", "Red"], got\nassert got["number"].tolist() == [42, 7, 110] and str(got["number"].dtype) == "int64", got["number"].dtype\nassert "item" in df.columns' },
      [B('`str.extract(r"^\\s*(\\w+)-(\\d+)(?:\\s*/\\s*(\\w+))?")` تعيد جدولاً بثلاثة أعمدة.', '`str.extract(r"^\\s*(\\w+)-(\\d+)(?:\\s*/\\s*(\\w+))?")` returns a table with three columns.'), B('الأعمدة أسماؤها 0 و1 و2. ثم `.str.lower()` و`.astype("int64")` و`.str.title().fillna(...)`.', 'The columns are named 0, 1 and 2. Then `.str.lower()`, `.astype("int64")` and `.str.title().fillna(...)`.')],
      'import pandas as pd\n\n\ndef split_item(df):\n    parts = df["item"].str.extract(r"^\\s*(\\w+)-(\\d+)(?:\\s*/\\s*(\\w+))?")\n    return df.drop(columns="item").assign(\n        kind=parts[0].str.lower(),\n        number=parts[1].astype("int64"),\n        color=parts[2].str.title().fillna("Unknown"),\n    )\n'),
    D(B('اكتب `report(df)` **سلسلة واحدة**: تحذف الصفوف التي `total` فيها ناقص أو سالب، وتضيف `month` نصاً مثل `2027-01`، وترتب بالشهر ثم بالمبلغ من الأكبر، وتعيد الأعمدة `month` و`city` و`total` فقط بفهرس جديد من 0. ولا يتغير الأصل.', 'Write `report(df)` as **one chain**: it drops the rows whose `total` is missing or negative, adds `month` as a text like `2027-01`, sorts by the month and then by the amount from the greatest, and returns only the columns `month`, `city` and `total`, with a new index from 0. The original does not change.'),
      'import pandas as pd\n\n\ndef report(df):\n    df.dropna(inplace=True)\n    df["month"] = df["day"].dt.month\n    df.sort_values("month")\n    return df\n',
      { test: 'df = pd.DataFrame({"day": pd.to_datetime(["2027-02-02", "2026-01-20", "2027-01-05", "2027-02-09", "2027-02-01"]), "city": ["a", "b", "c", "d", "e"], "note": [None] * 5, "total": [10, 5, None, 90, -4]})\ngot = report(df)\nassert list(got.columns) == ["month", "city", "total"] and got.index.tolist() == [0, 1, 2], got\nassert got["month"].tolist() == ["2026-01", "2027-02", "2027-02"] and got["city"].tolist() == ["b", "d", "a"], got\nassert df.shape == (5, 4) and "month" not in df.columns' },
      [B('`df[df["total"] >= 0]` تحذف السالب والناقص معاً: الناقص لا يحقق الشرط.', '`df[df["total"] >= 0]` drops the negative and the missing at once: a missing one does not meet the condition.'), B('`.assign(month=pd.col("day").dt.strftime("%Y-%m"))`', '`.assign(month=pd.col("day").dt.strftime("%Y-%m"))`')],
      'import pandas as pd\n\n\ndef report(df):\n    return (\n        df[df["total"] >= 0]\n        .assign(month=pd.col("day").dt.strftime("%Y-%m"))\n        .sort_values(["month", "total"], ascending=[True, False])\n        [["month", "city", "total"]]\n        .reset_index(drop=True)\n    )\n')
  ],
  code: [
    C(B('بحث من نموذج: شروط اختيارية', 'A search from a form: optional conditions'), `import pandas as pd

def search(df, text="", cities=(), low=None, high=None, since=None):
    """Only the conditions that were given are used. Start with all rows and take away."""
    keep = pd.Series(True, index=df.index)
    if text:
        keep &= df["product"].str.contains(text, case=False, na=False, regex=False)
    if cities:
        keep &= df["city"].isin(cities)
    if low is not None:
        keep &= df["total"] >= low
    if high is not None:
        keep &= df["total"] <= high
    if since:
        keep &= df["day"] >= since
    return df[keep]

df = pd.DataFrame({"day": pd.to_datetime(["2027-01-03", "2027-01-08", "2027-02-02"]), "city": ["Riyadh", "Jeddah", "Abha"],
                   "product": ["Desk (oak)", "Pen", "Desk pine"], "total": [2400, 35, 1800]})
print(search(df, text="desk", low=2000)["product"].tolist())
print(search(df, text="(")["product"].tolist())          # regex=False: a bracket is only a bracket
print(len(search(df)), len(search(df, cities=["Jeddah"], since="2027-01-09")))`),
    C(B('التغير عن الصف السابق', 'The change from the row before'), `import pandas as pd

df = pd.DataFrame({"month": ["2027-01", "2027-02", "2027-03", "2027-04"], "sales": [1000, 1250, 1000, 1500]})
df["before"] = df["sales"].shift(1)                       # sort by time first
df["change"] = df["sales"].diff()
df["percent"] = (df["sales"].pct_change() * 100).round(1)
df["average_3"] = df["sales"].rolling(3).mean().round(1)
print(df)
print("months that went down:", df.loc[df["change"] < 0, "month"].tolist())`)
  ],
  words: [
    W('boolean mask', 'عمود من True وFalse يختار الصفوف', 'a column of True and False that chooses rows', 'Filter the table with a boolean mask.'),
    W('to rank', 'يعطي كل قيمة مرتبتها', 'to give each value its place in the order', '`rank()` gives the best row the number 1.'),
    W('running total', 'مجموع يكبر صفاً بعد صف', 'a sum that grows row by row', 'The running total reaches 80% at the third product.'),
    W('price band', 'شريحة أسعار بين حدين', 'a range of prices between two limits', 'Most orders are in the lowest price band.'),
    W('chained steps', 'خطوات متتالية كل منها على ناتج ما قبلها', 'steps that each work on the result of the one before', 'Chained steps read like a recipe.'),
    W('ambiguous', 'له أكثر من معنى، فلا يُعرف المقصود', 'with more than one meaning, so that nobody can tell which', 'The truth value of a Series is ambiguous.')
  ],
  read: [
    R('pandas: indexing and selecting data', 'https://pandas.pydata.org/docs/user_guide/indexing.html', 'اقرأ Boolean indexing وIndexing with isin.', 'Read Boolean indexing and Indexing with isin.'),
    R('pandas: working with text data', 'https://pandas.pydata.org/docs/user_guide/text.html', 'اقرأ String methods والاستخراج بالأنماط.', 'Read String methods and extracting with patterns.')
  ],
  challenge: B('أعد كتابة تقرير من الأسبوع السابع أو العاشر، كتبته بحلقات و`defaultdict`، بسلسلة pandas واحدة. ثم قارن الناتجين رقماً رقماً. إن اختلفا فواحد منهما خطأ، فاعرف أيهما قبل أن تكمل.',
    'Write a report of week 7 or week 10 again, which you made with loops and a `defaultdict`, as one pandas chain. Then compare the two results number by number. If they differ, one of them is wrong, so find out which before you go on.'),
  quiz: [
    Q(B('كيف تختار صفوف الرياض التي مبلغها أكبر من 100؟', 'How do you choose the rows of Riyadh with an amount over 100?'), [B('`df[(df["city"] == "Riyadh") & (df["total"] > 100)]`', '`df[(df["city"] == "Riyadh") & (df["total"] > 100)]`'), B('`df[df["city"] == "Riyadh" & df["total"] > 100]`', '`df[df["city"] == "Riyadh" & df["total"] > 100]`'), B('`df[df["city"] == "Riyadh" and df["total"] > 100]`', '`df[df["city"] == "Riyadh" and df["total"] > 100]`'), B('`df[(df["city"] == "Riyadh"), (df["total"] > 100)]`', '`df[(df["city"] == "Riyadh"), (df["total"] > 100)]`')], B('`&` وكل شرط في قوسين. و`and` تريد جواباً واحداً، والعمود فيه أجوبة كثيرة.', '`&`, with brackets around each condition. `and` wants a single answer, and a column has many.')),
    Q(B('في العمود 100 صف: 40 أكبر من 1000، و55 تساويها أو أقل. أين الباقي؟', 'A column has 100 rows: 40 are over 1000, and 55 are 1000 or less. Where is the rest?'), [B('قيم ناقصة لا تحقق أي شرط', 'Missing values that meet no condition'), B('قيم سالبة لا تدخل المقارنة', 'Negative values that are not compared'), B('صفوف مكررة حُذفت وحدها', 'Repeated rows that were dropped'), B('قيم تساوي 1000 بالضبط', 'Values of exactly 1000')], B('`NaN > 1000` و`NaN <= 1000` كلاهما `False`. اعددها بـ `isna()`.', '`NaN > 1000` and `NaN <= 1000` are both `False`. Count them with `isna()`.')),
    Q(B('درجات 95 و95 و90. ماذا تعطي `rank(ascending=False, method="min")`؟', 'The points are 95, 95 and 90. What does `rank(ascending=False, method="min")` give?'), [B('1 و1 و3', '1, 1 and 3'), B('1 و1 و2', '1, 1 and 2'), B('1 و2 و3', '1, 2 and 3'), B('2 و2 و1', '2, 2 and 1')], B('اثنان في المركز الأول، فلا ثاني. و`"dense"` هي التي تعطي 1 و1 و2.', 'Two are in first place, so there is no second. `"dense"` is the one that gives 1, 1 and 2.')),
    Q(B('`df["city"].map(region)` وفي الجدول مدينة ليست في القاموس. ماذا يصير صفها؟', '`df["city"].map(region)`, and the table has a city that is not in the dictionary. What does its row get?'), [B('`NaN`، ولا تنبيه', '`NaN`, with no notice'), B('اسم المدينة كما هو', 'The city name as it is'), B('خطأ `KeyError`', 'A `KeyError`'), B('نص فارغ `""`', 'An empty text, `""`')], B('ولهذا تفحص `isna()` بعد كل `map`، وإلا سقطت المدينة من كل مجموع.', 'This is why you check `isna()` after each `map`, or the city falls out of every total.')),
    Q(B('بيانات ثلاث سنوات وتريد المبيعات لكل شهر. بم تجمع؟', 'The data is of three years, and you want the sales of each month. What do you group by?'), [B('`dt.to_period("M")`', '`dt.to_period("M")`'), B('`dt.month`', '`dt.month`'), B('`dt.day_name()`', '`dt.day_name()`'), B('`dt.strftime("%m")`', '`dt.strftime("%m")`')], B('الشهر مع سنته. وغيرها يجمع ثلاثة أشهر يناير في رقم واحد.', 'The month with its year. The others add three Januaries into one number.')),
    Q(B('`big = df[df["total"] > 1000]` ثم `big["total"] = 0` في pandas 3. ماذا يحدث لـ `df`؟', '`big = df[df["total"] > 1000]`, and then `big["total"] = 0`, in pandas 3. What happens to `df`?'), [B('لا يتغير، فـ `big` جدول مستقل', 'Nothing: `big` is a table of its own'), B('تصير مبالغه الكبيرة أصفاراً', 'Its large amounts become zeros'), B('تُحذف منه الصفوف الكبيرة', 'The large rows are dropped from it'), B('يتغير أحياناً حسب حجمه', 'It changes at times, by its size')], B('كل تصفية تتصرف كنسخة. والتحذير القديم `SettingWithCopyWarning` زال مع الإصدار 3.', 'Each filter behaves like a copy. The old `SettingWithCopyWarning` is gone since version 3.')),
    T(B('أي إشارة تعني «ليس» أمام شرط على عمود؟', 'Which sign means “not” before a condition on a column?'), ['~'], B('`df[~df["paid"]]` غير المدفوع. و`not` تعطي خطأ `ambiguous`.', '`df[~df["paid"]]` is what is not paid. `not` gives the `ambiguous` error.')),
    T(B('أي دالة تعيد أعلى خمسة صفوف في عمود `total` مباشرة؟ اكتب اسمها.', 'Which method gives the top five rows of the column `total` directly? Write its name.'), ['nlargest', 'nlargest()', '.nlargest()', 'nlargest(5, "total")', "nlargest(5, 'total')", 'df.nlargest(5, "total")'], B('`df.nlargest(5, "total")`، وللأدنى `nsmallest`.', '`df.nlargest(5, "total")`, and `nsmallest` for the lowest.')),
    O(B('رتّب خطوات سلسلة تعطي أعلى ثلاث فواتير في فبراير مع الضريبة.', 'Put in order the steps of a chain that gives the three highest invoices of February with tax.'), [B('الجدول كما قُرئ', 'The table as it was read'), B('حذف الصفوف بلا مبلغ', 'Drop the rows with no amount'), B('تصفية شهر فبراير', 'Filter the month of February'), B('إضافة عمود المبلغ مع الضريبة', 'Add the column of the amount with tax'), B('أعلى ثلاثة بـ `nlargest`', 'The top three, with `nlargest`')], B('قلل الصفوف أولاً ثم احسب، واختر الأعلى في الآخر. والأعلى قبل التصفية قد لا يكون فيه فبراير أصلاً.', 'Cut the rows first, then count, and choose the top at the end. A top before the filter may hold no February at all.'))
  ]
};
