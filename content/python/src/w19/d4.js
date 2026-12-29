// Python week 19, day 4 — grouping: groupby with several numbers, columns next to the rows (transform), pivot tables, time (resample, growth), percentages and averages that lie.
// Checked 2026-12-30 on Python 3.14 with pandas 3.0.6.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const DATA = `import pandas as pd

df = pd.DataFrame({
    "day": pd.to_datetime(["2027-01-03", "2027-01-08", "2027-01-15", "2027-03-02", "2027-03-20", "2027-03-26"]),
    "city": ["Riyadh", "Jeddah", "Riyadh", "Abha", "Jeddah", "Riyadh"],
    "product": ["Desk", "Pen", "Pen", "Desk", "Bag", "Pen"],
    "customer": ["Sara", "Omar", "Sara", "Huda", "Omar", "Ali"],
    "total": [2400, 35, 60, 1800, 390, 25],
})
`;
module.exports = {
  title: B('التجميع والجداول المحورية والزمن', 'Grouping, pivot tables and time'),
  goal: B('تلخص آلاف الصفوف بأي بُعد: مدينة أو منتج أو شهر، وتقارن الفترات، وتعرف متى يكذب المتوسط والنسبة.',
    'You sum up thousands of rows by any side: city, product or month. You compare periods, and know when a mean and a percentage lie.'),
  learn: [
    L(B('`groupby`: قسّم، احسب، اجمع', '`groupby`: split, count, put together'),
      B('`GROUP BY` من الأسبوع الماضي، بثلاث خطوات: قسم الصفوف مجموعات، واحسب لكل مجموعة، واجمع النتائج في جدول.\n\n```\ndf.groupby("city")["total"].sum()\n```\n\n**ولعدة أرقام معاً** اكتب اسماً لكل رقم:\n\n```\ndf.groupby("city", as_index=False).agg(\n    orders=("total", "size"),\n    sales=("total", "sum"),\n    customers=("customer", "nunique"),\n)\n```\n\nالاسم = (العمود، الدالة). وهذا أوضح شكل، وأسماؤه جاهزة للتقرير.\n\n- **`as_index=False`** تبقي المدينة عموداً عادياً. وبدونها تصير هي الفهرس.\n- **`size`** تعد الصفوف، و**`count`** تعد القيم الموجودة، و**`nunique`** تعد المختلف.\n- بأكثر من عمود: `groupby(["city", "product"])`.\n- والناقص في عمود التجميع **يسقط بصمت**. `groupby("city", dropna=False)` تبقيه مجموعة.\n- والمجموعات تُرتب بالاسم. ورتب بعدها بالمبلغ إن أردت.\n\n**وتأكد دائماً:** مجموع المجموعات يساوي مجموع الجدول. وإن اختلف فقد سقط شيء، وهو غالباً الناقص.',
        'It is the `GROUP BY` of last week, in three steps: split the rows into groups, count for each group, and put the results together in a table.\n\n```\ndf.groupby("city")["total"].sum()\n```\n\n**For several numbers together** you write a name for each number:\n\n```\ndf.groupby("city", as_index=False).agg(\n    orders=("total", "size"),\n    sales=("total", "sum"),\n    customers=("customer", "nunique"),\n)\n```\n\nThe name = (the column, the function). It is the clearest shape, and its names are ready for the report.\n\n- **`as_index=False`** keeps the city as a plain column. Without it, it becomes the index.\n- **`size`** counts rows, **`count`** counts the values that are there, and **`nunique`** counts the different ones.\n- By more than one column: `groupby(["city", "product"])`.\n- A missing value in the column you group by **falls out with no sound**. `groupby("city", dropna=False)` keeps it as a group.\n- The groups are sorted by name. Sort by the amount afterwards if you like.\n\n**Always check:** the sum of the groups is the sum of the table. If it differs, something fell out, and mostly that is the missing ones.'),
      DATA + `
by_city = df.groupby("city", as_index=False).agg(
    orders=("total", "size"), sales=("total", "sum"), largest=("total", "max"), customers=("customer", "nunique"),
).sort_values("sales", ascending=False)
print(by_city)
assert by_city["sales"].sum() == df["total"].sum()

print(df.groupby(["city", "product"])["total"].sum())

df.loc[0, "city"] = None                              # the largest order has no city now
print(df.groupby("city")["total"].sum().sum(), "of", df["total"].sum())
print(df.groupby("city", dropna=False)["total"].sum().to_dict())`,
      B('`count` لعد الطلبات وفي العمود ناقص. تعد القيم الموجودة فقط، فينقص عدد الطلبات. لعدد الصفوف `size`.', '`count` for the number of orders, when the column has missing values. It only counts the values that are there, so there are too few orders. The number of rows is `size`.'), { run: 1 }),
    L(B('رقم المجموعة بجانب كل صف: `transform`', 'The number of the group next to each row: `transform`'),
      B('«ما نسبة هذا الطلب من مبيعات مدينته؟» تحتاج إلى مجموع المدينة **في كل صف**. و`agg` تعطيك صفاً لكل مدينة. أما **`transform`** فتعيد عموداً بطول الجدول نفسه:\n\n```\ndf["city_total"] = df.groupby("city")["total"].transform("sum")\ndf["share"] = df["total"] / df["city_total"]\n```\n\nهي دوال النافذة في SQL: `SUM(total) OVER (PARTITION BY city)`.\n\nوأخواتها:\n\n- `groupby("city")["total"].rank(ascending=False)`: مرتبة الطلب داخل مدينته.\n- `groupby("customer").cumcount() + 1`: هذا الطلب رقم كم لهذا العميل؟ رتب بالتاريخ أولاً.\n- `groupby("city")["total"].cumsum()`: المتراكم في كل مدينة.\n- `groupby("customer")["day"].diff()`: كم مضى منذ طلبه السابق؟\n\n**وأعلى صفين في كل مدينة** سؤال تحتاج إليه كل أسبوع: رتب ثم `groupby("city").head(2)`.\n\nو`groupby(...).filter(lambda g: len(g) >= 2)` تبقي صفوف المجموعات التي تحقق شرطاً: عملاء اشتروا مرتين أو أكثر.',
        '“What share of the sales of its city is this order?” needs the total of the city **on each row**. `agg` gives you one row for each city. But **`transform`** returns a column as long as the table itself:\n\n```\ndf["city_total"] = df.groupby("city")["total"].transform("sum")\ndf["share"] = df["total"] / df["city_total"]\n```\n\nThese are the window functions of SQL: `SUM(total) OVER (PARTITION BY city)`.\n\nIts relatives:\n\n- `groupby("city")["total"].rank(ascending=False)`: the place of the order in its city.\n- `groupby("customer").cumcount() + 1`: which order of this customer is it? Sort by date first.\n- `groupby("city")["total"].cumsum()`: the running total in each city.\n- `groupby("customer")["day"].diff()`: how long is it since their last order?\n\n**The top two rows of each city** is a question that you need every week: sort, and then `groupby("city").head(2)`.\n\n`groupby(...).filter(lambda g: len(g) >= 2)` keeps the rows of the groups that meet a condition: customers who bought twice or more.'),
      DATA + `
df["share"] = (df["total"] / df.groupby("city")["total"].transform("sum") * 100).round(1)
df["place"] = df.groupby("city")["total"].rank(ascending=False).astype(int)
print(df[["city", "product", "total", "share", "place"]])

df = df.sort_values("day")
df["order_no"] = df.groupby("customer").cumcount() + 1
df["days_since"] = df.groupby("customer")["day"].diff().dt.days
print(df.loc[df["order_no"] > 1, ["customer", "order_no", "days_since"]])

print(df.sort_values("total", ascending=False).groupby("city").head(1)[["city", "product", "total"]])
print(df.groupby("customer").filter(lambda g: len(g) >= 2)["customer"].unique().tolist())`,
      B('حساب المجموع بـ `agg` ثم دمجه مع الجدول لتصل إلى النسبة. يعمل، وهو سطران زائدان ومكان لخطأ. `transform` سطر واحد.', 'Counting the total with `agg`, and then joining it to the table to get the share. It works, but it is two lines too many and a place for a mistake. `transform` is one line.'), { run: 1 }),
    L(B('الجدول المحوري', 'The pivot table'),
      B('تعرفه من Excel: مدن في الصفوف، ومنتجات في الأعمدة، ومجموع في كل خلية.\n\n```\ndf.pivot_table(index="city", columns="product", values="total",\n               aggfunc="sum", fill_value=0, margins=True)\n```\n\n- **اكتب `aggfunc="sum"`**، فالافتراضي هو **المتوسط**. خطأ شائع جداً، والأرقام تبدو معقولة.\n- `fill_value=0` بدل `NaN` حيث لا مبيعات.\n- `margins=True` تضيف صف المجموع وعموده باسم `All`. وغير الاسم بـ `margins_name="Total"`.\n\nو**`melt`** عكسها: ملف وصلك فيه عمود لكل شهر (`Jan` و`Feb` و`Mar`)، وأنت تريد صفاً لكل شهر. الجداول **الطويلة** (صف لكل حقيقة) أسهل في كل حساب، والعريضة للعرض على الناس.\n\n```\nwide.melt(id_vars="city", var_name="month", value_name="total")\n```\n\nو`pd.crosstab(df["city"], df["product"])` تعد فقط، ومع `normalize="index"` تعطي نسباً في كل صف.\n\n**القاعدة:** احسب على الطويل، وحوّل إلى محوري في آخر خطوة قبل العرض.',
        'You know it from Excel: cities in the rows, products in the columns, and a total in each cell.\n\n```\ndf.pivot_table(index="city", columns="product", values="total",\n               aggfunc="sum", fill_value=0, margins=True)\n```\n\n- **Write `aggfunc="sum"`**, as the default is the **mean**. It is a very common mistake, and the numbers look fine.\n- `fill_value=0` in place of `NaN` where there are no sales.\n- `margins=True` adds a total row and column with the name `All`. Change the name with `margins_name="Total"`.\n\n**`melt`** is the opposite: you were given a file that has a column for each month (`Jan`, `Feb` and `Mar`), and you want a row for each month. **Long** tables (one row for each fact) are easier in all counting, and wide ones are for showing to people.\n\n```\nwide.melt(id_vars="city", var_name="month", value_name="total")\n```\n\n`pd.crosstab(df["city"], df["product"])` only counts, and gives percentages in each row with `normalize="index"`.\n\n**The rule:** count on the long one, and turn it into a pivot in the last step before you show it.'),
      DATA + `
table = df.pivot_table(index="city", columns="product", values="total", aggfunc="sum",
                       fill_value=0, margins=True, margins_name="Total")
print(table)
print("without aggfunc:", df.pivot_table(index="city", values="total")["total"].to_dict())

wide = pd.DataFrame({"city": ["Riyadh", "Abha"], "Jan": [100, 20], "Feb": [150, None]})
long = wide.melt(id_vars="city", var_name="month", value_name="total")
print(long)
print(pd.crosstab(df["city"], df["product"], normalize="index").round(2))`,
      B('`pivot_table` بلا `aggfunc`. ترى 828 للرياض وتظنه مجموعاً، وهو متوسط ثلاثة طلبات.', '`pivot_table` with no `aggfunc`. You see 828 for Riyadh and think that it is a total, and it is the mean of three orders.'), { run: 1 }),
    L(B('الزمن: أشهر وأسابيع ومقارنة', 'Time: months, weeks and comparing'),
      B('عمود تاريخ حقيقي يفتح لك:\n\n```\nmonthly = df.set_index("day")["total"].resample("ME").sum()\n```\n\n**`resample`** تجمع حسب الزمن: `"D"` يوم، و`"W-SAT"` أسبوع ينتهي يوم السبت، و`"ME"` نهاية الشهر، و`"QE"` الربع، و`"YE"` السنة. وفي شروح قديمة ترى `"M"`، وقد حلت محلها `"ME"`.\n\n**وفرقها عن `groupby` بالشهر مهم:** فبراير بلا مبيعات. `groupby` تحذفه من الجدول، فيبدو مارس بعد يناير مباشرة. و`resample` تكتبه صفراً. والرسم يحتاج إلى الصفر.\n\n**والمقارنة:**\n\n- `monthly.shift(1)` الشهر السابق، و`shift(12)` الشهر نفسه من العام الماضي. قارن رمضان برمضان والصيف بالصيف.\n- `monthly.pct_change()` نسبة التغير. ومن الصفر إلى أي شيء تعطي `inf`.\n- `rolling(7).mean()` متوسط آخر سبعة أيام، فيختفي أثر نهاية الأسبوع.\n\n**والشهر الناقص:** اليوم 10 مارس، ومبيعات مارس «انخفضت 70%». لم تنخفض، فالشهر لم ينته. احذف الشهر الحالي، أو قارن أول عشرة أيام بأول عشرة أيام.',
        'A real date column opens this for you:\n\n```\nmonthly = df.set_index("day")["total"].resample("ME").sum()\n```\n\n**`resample`** groups by time: `"D"` is a day, `"W-SAT"` a week that ends on Saturday, `"ME"` the end of the month, `"QE"` the quarter, and `"YE"` the year. In older lessons you see `"M"`, and `"ME"` took its place.\n\n**Its difference from a `groupby` by month matters:** February has no sales. `groupby` leaves it out of the table, so March seems to come right after January. `resample` writes a zero. A chart needs that zero.\n\n**Comparing:**\n\n- `monthly.shift(1)` is the month before, and `shift(12)` the same month of last year. Compare Ramadan with Ramadan, and summer with summer.\n- `monthly.pct_change()` is the change as a share. From zero to anything it gives `inf`.\n- `rolling(7).mean()` is the mean of the last seven days, in which the weekend no longer shows.\n\n**The month that is not over:** it is the 10th of March, and the sales of March “fell by 70%”. They did not fall: the month is not over. Leave the current month out, or compare the first ten days with the first ten days.'),
      DATA + `
monthly = df.set_index("day")["total"].resample("ME").sum()
print(monthly)
print("groupby:", df.groupby(df["day"].dt.strftime("%Y-%m"))["total"].sum().to_dict())
print("change %:", (monthly.pct_change() * 100).round(1).tolist())

days = pd.date_range("2027-01-01", periods=14, freq="D")
sales = pd.Series([10, 90, 50, 50, 50, 50, 50] * 2, index=days)         # Friday is low and Saturday is high
print(sales.rolling(7).mean().dropna().unique().tolist())
print(sales.resample("W-SAT").sum().to_dict())
same_days = sales["2027-01-08":"2027-01-10"].sum() / sales["2027-01-01":"2027-01-03"].sum() - 1
print(f"the first three days of both weeks: {same_days:+.0%}")`,
      B('تقرير يوم 5 من الشهر يقول إن الشهر «الأسوأ في السنة». كل شهر هو الأسوأ في يومه الخامس.', 'A report on the 5th that says that the month is “the worst of the year”. Every month is the worst on its fifth day.'), { run: 1 }),
    L(B('أرقام صحيحة تقول شيئاً خاطئاً', 'Right numbers that say something wrong'),
      B('الحساب بلا خطأ، والجملة غير صحيحة. أربع حالات تراها كل شهر:\n\n1. **المتوسط مع قيمة ضخمة.** متوسط الطلب 785 ونصف الطلبات أقل من 100. **الوسيط** (`median`) يقول ما يدفعه عميل عادي. اذكرهما معاً حين يختلفان.\n2. **متوسط المتوسطات.** الرياض متوسطها 100 من ألف طلب، وأبها 500 من طلبين. متوسطهما ليس 300. اجمع المبالغ واقسم على مجموع الطلبات.\n3. **نسبة من عدد صغير.** «نمو 200% في أبها»: من طلب إلى ثلاثة. اكتب العدد بجانب كل نسبة.\n4. **الاتجاه ينقلب عند التقسيم.** ارتفعت نسبة النجاح في كل قسم، وانخفضت في المجموع، لأن القسم الصعب كبر. تسمى **مفارقة سمبسون**، وهي في المثال. فقسّم قبل أن تحكم.\n\n**وما يحدث معاً ليس سبباً.** زادت المبيعات في أسبوع الإعلان، وكان أيضاً أسبوع الراتب.\n\nالقاعدة العملية: كل رقم في تقريرك معه **من كم؟** و**مقارنة بماذا؟**',
        'The count has no mistake, and the sentence is not true. Four cases that you see each month:\n\n1. **The mean with a huge value.** The mean order is 785, and half of the orders are below 100. **The median** (`median`) says what an ordinary customer pays. Give both when they differ.\n2. **The mean of means.** Riyadh has a mean of 100 from a thousand orders, and Abha 500 from two. Their mean is not 300. Add up the amounts, and divide by all of the orders.\n3. **A percentage of a small number.** “A growth of 200% in Abha”: from one order to three. Write the number next to each percentage.\n4. **The direction turns when you split.** The share of success went up in each department, and went down in the total, because the hard department grew. It is called **Simpson’s paradox**, and is in the example. So split before you judge.\n\n**What happens together is not a reason.** Sales went up in the week of the advert, which was also the week of the salaries.\n\nThe working rule: each number in your report comes with **out of how many?** and **compared with what?**'),
      DATA + `
print("mean:", df["total"].mean(), "median:", df["total"].median())

cities = pd.DataFrame({"city": ["Riyadh", "Abha"], "orders": [1000, 2], "mean": [100, 500]})
print("mean of means:", cities["mean"].mean(),
      "| the real one:", round((cities["orders"] * cities["mean"]).sum() / cities["orders"].sum(), 2))

calls = pd.DataFrame({"year": [2026, 2026, 2027, 2027], "kind": ["easy", "hard", "easy", "hard"],
                      "calls": [900, 100, 300, 700], "solved": [810, 30, 285, 280]})
calls["rate"] = calls["solved"] / calls["calls"]
print(calls.pivot_table(index="kind", columns="year", values="rate", aggfunc="sum"))       # both went up
total = calls.groupby("year")[["calls", "solved"]].sum()
print((total["solved"] / total["calls"]).to_dict())                                      # and the total went down`,
      B('جمع عمود النسب، أو أخذ متوسطه. النسبة تُحسب من مجموعين: مجموع البسط على مجموع المقام.', 'Adding up a column of percentages, or taking its mean. A percentage is worked out from two totals: the sum of the parts over the sum of the wholes.'), { run: 1 })
  ],
  practice: [
    P('اكتب `agg` فيها أربعة أرقام بأسمائها لبياناتك، وتأكد أن مجموع المجموعات يساوي مجموع الجدول.', 'Write an `agg` with four named numbers for your data, and check that the sum of the groups is the sum of the table.', 'إن اختلف، جرّب `dropna=False` وابحث عن المجموعة الناقصة.', 'If it differs, try `dropna=False` and look for the group with no name.'),
    P('احسب نسبة كل صف من مجموعته بـ `transform`، ثم تأكد أن نسب كل مجموعة تجمع 100.', 'Work out the share of each row in its group with `transform`, and then check that the shares of each group add up to 100.', '`df.groupby("city")["share"].sum()`، وقد ترى 99.9 من التقريب.', '`df.groupby("city")["share"].sum()`. You may see 99.9 from rounding.'),
    P('اكتب جدولاً محورياً بلا `aggfunc`، ثم معها، وقارن خلية واحدة بيدك.', 'Write a pivot table without `aggfunc`, and then with it, and compare one cell by hand.', 'الأولى متوسط، والثانية مجموع.', 'The first is a mean, and the second a sum.'),
    P('جمّع بالشهر بـ `groupby` ثم بـ `resample` في بيانات فيها شهر بلا مبيعات.', 'Group by month with `groupby`, and then with `resample`, in data that has a month with no sales.', 'الشهر الفارغ في الثانية وحدها.', 'The empty month is only in the second.'),
    P('خذ خبراً فيه نسبة مئوية، واكتب: من كم؟ ومقارنة بماذا؟', 'Take a news item with a percentage in it, and write: out of how many, and compared with what?', 'غالباً لا يقول الخبر أحدهما.', 'Mostly the news leaves out one of the two.'),
    P('احسب المتوسط والوسيط لعمود مبالغ حقيقي.', 'Work out the mean and the median of a real amount column.', 'إن كان المتوسط ضعف الوسيط، فقليل من الصفوف يحمل أكثر المال.', 'If the mean is twice the median, a few rows hold most of the money.')
  ],
  drills: [
    D(B('اكتب `by_city(df)` تعيد جدولاً أعمدته `city` و`orders` (عدد الصفوف) و`sales` (المجموع) و`share` (النسبة من الكل، مقربة إلى رقم)، مرتباً من الأعلى مبيعاً، بفهرس من 0. والصفوف بلا مدينة تظهر باسم `(none)`.', 'Write `by_city(df)` that returns a table with the columns `city`, `orders` (the number of rows), `sales` (the sum) and `share` (the percentage of all, rounded to one digit), from the best sales, with an index from 0. The rows with no city show with the name `(none)`.'),
      'import pandas as pd\n\n\ndef by_city(df):\n    return df.groupby("city")["total"].sum()\n',
      { test: 'df = pd.DataFrame({"city": ["Abha", None, "Taif", "Abha", None], "total": [10.0, 50, 30, None, 10]})\ngot = by_city(df)\nassert list(got.columns) == ["city", "orders", "sales", "share"], list(got.columns)\nassert got.values.tolist() == [["(none)", 2, 60, 60.0], ["Taif", 1, 30, 30.0], ["Abha", 2, 10, 10.0]], got\nassert got.index.tolist() == [0, 1, 2] and df["city"].isna().sum() == 2' },
      [B('`df.assign(city=df["city"].fillna("(none)"))` أولاً.', 'First `df.assign(city=df["city"].fillna("(none)"))`.'), B('`.agg(orders=("total", "size"), sales=("total", "sum"))` مع `as_index=False`.', '`.agg(orders=("total", "size"), sales=("total", "sum"))`, with `as_index=False`.')],
      'import pandas as pd\n\n\ndef by_city(df):\n    named = df.assign(city=df["city"].fillna("(none)"))\n    out = named.groupby("city", as_index=False).agg(orders=("total", "size"), sales=("total", "sum"))\n    out["share"] = (out["sales"] / out["sales"].sum() * 100).round(1)\n    return out.sort_values("sales", ascending=False).reset_index(drop=True)\n'),
    D(B('اكتب `best_sellers(df, n)` تعيد أعلى `n` منتجات في كل مدينة، حسب **مجموع** `total`. المنتج قد يتكرر في صفوف كثيرة. الناتج أعمدته `city` و`product` و`total`، مرتب بالمدينة أبجدياً ثم من الأعلى، بفهرس من 0.', 'Write `best_sellers(df, n)` that returns the top `n` products of each city, by the **sum** of `total`. A product may be in many rows. The result has the columns `city`, `product` and `total`, sorted by the city in ABC order and then from the highest, with an index from 0.'),
      'import pandas as pd\n\n\ndef best_sellers(df, n):\n    return df.sort_values("total").groupby("city").head(n)\n',
      { test: 'df = pd.DataFrame({"city": ["R", "R", "R", "R", "A", "R"], "product": ["pen", "bag", "pen", "desk", "pen", "pen"], "total": [40, 90, 40, 100, 5, 30]})\ngot = best_sellers(df, 2)\nassert got.values.tolist() == [["A", "pen", 5], ["R", "pen", 110], ["R", "desk", 100]], got\nassert list(got.columns) == ["city", "product", "total"] and got.index.tolist() == [0, 1, 2]\nassert best_sellers(df, 1)["product"].tolist() == ["pen", "pen"]' },
      [B('جمّع أولاً بالمدينة والمنتج، ثم خذ الأعلى.', 'First group by the city and the product, and then take the top.'), B('`sort_values(["city", "total"], ascending=[True, False]).groupby("city").head(n)`', '`sort_values(["city", "total"], ascending=[True, False]).groupby("city").head(n)`')],
      'import pandas as pd\n\n\ndef best_sellers(df, n):\n    sums = df.groupby(["city", "product"], as_index=False)["total"].sum()\n    top = sums.sort_values(["city", "total"], ascending=[True, False]).groupby("city").head(n)\n    return top.reset_index(drop=True)\n'),
    D(B('اكتب `new_or_back(df)` تعيد جدولاً فهرسه الشهر نصاً (`2027-01`) وعموداه `new` و`back`: مجموع `total` من **أول** طلب لكل عميل، ومجموع ما جاء بعده. والصفوف قد لا تكون مرتبة بالتاريخ. وحيث لا مبيعات اكتب 0.', 'Write `new_or_back(df)` that returns a table whose index is the month as a text (`2027-01`), with the two columns `new` and `back`: the sum of `total` from the **first** order of each customer, and the sum of what came after. The rows may not be sorted by date. Write a 0 where there are no sales.'),
      'import numpy as np\nimport pandas as pd\n\n\ndef new_or_back(df):\n    return df.groupby("customer")["total"].sum()\n',
      { test: 'df = pd.DataFrame({"day": pd.to_datetime(["2027-02-10", "2027-01-05", "2027-01-20", "2027-02-01", "2027-03-03"]), "customer": ["Sara", "Sara", "Omar", "Huda", "Sara"], "total": [70, 100, 50, 30, 5]})\ngot = new_or_back(df)\nassert got.index.tolist() == ["2027-01", "2027-02", "2027-03"], got\nassert got["new"].tolist() == [150, 30, 0] and got["back"].tolist() == [0, 70, 5], got\nassert sorted(got.columns) == ["back", "new"]' },
      [B('رتب بالتاريخ، ثم `groupby("customer").cumcount()`: الصفر أول طلب.', 'Sort by date, and then `groupby("customer").cumcount()`: a zero is the first order.'), B('ثم `pivot_table(index="month", columns="kind", values="total", aggfunc="sum", fill_value=0)`.', 'Then `pivot_table(index="month", columns="kind", values="total", aggfunc="sum", fill_value=0)`.')],
      'import numpy as np\nimport pandas as pd\n\n\ndef new_or_back(df):\n    rows = df.sort_values("day")\n    first = rows.groupby("customer").cumcount() == 0\n    rows = rows.assign(month=rows["day"].dt.strftime("%Y-%m"), kind=np.where(first, "new", "back"))\n    return rows.pivot_table(index="month", columns="kind", values="total", aggfunc="sum", fill_value=0)\n'),
    D(B('اكتب `growth(df, today)` تعيد قائمة أزواج `(شهر, نسبة)`: تغير مبيعات كل شهر عن الشهر السابق، نسبة مئوية مقربة إلى رقم. الأشهر الفارغة تُحسب صفراً. والشهر الأول ليس فيه مقارنة فلا يظهر. وإن كان السابق صفراً فالنسبة `None`. **والشهر الذي لم ينته عند `today` لا يظهر.**', 'Write `growth(df, today)` that returns a list of pairs `(month, percentage)`: the change of the sales of each month from the month before, as a percentage rounded to one digit. Empty months count as zero. The first month has nothing to compare with, so it does not show. If the month before is zero, the percentage is `None`. **The month that is not over on the day `today` does not show.**'),
      'import pandas as pd\n\n\ndef growth(df, today):\n    monthly = df.groupby(df["day"].dt.month)["total"].sum()\n    return list(monthly.pct_change().items())\n',
      { test: 'df = pd.DataFrame({"day": pd.to_datetime(["2026-12-05", "2027-01-31", "2027-01-01", "2027-03-15", "2027-04-02", "2027-05-01"]), "total": [200, 100, 150, 80, 60, 1]})\ngot = growth(df, "2027-05-10")\nassert got == [("2027-01", 25.0), ("2027-02", -100.0), ("2027-03", None), ("2027-04", -25.0)], got\nassert growth(df, "2027-04-30")[-1][0] == "2027-03" and growth(df, "2027-06-01")[-1] == ("2027-05", -98.3), growth(df, "2027-06-01")' },
      [B('`resample("ME").sum()` تعطي فهرساً هو آخر يوم في كل شهر.', '`resample("ME").sum()` gives an index that is the last day of each month.'), B('أبقِ ما `monthly.index < today`، ثم مر على الأزواج المتتالية.', 'Keep what has `monthly.index < today`, and then go over the pairs that follow each other.')],
      'import pandas as pd\n\n\ndef growth(df, today):\n    monthly = df.set_index("day")["total"].resample("ME").sum()\n    monthly = monthly[monthly.index < today]\n    out = []\n    for before, (month, now) in zip(monthly, list(monthly.items())[1:]):\n        out.append((month.strftime("%Y-%m"), round(float((now / before - 1) * 100), 1) if before else None))\n    return out\n'),
    D(B('جدول فيه صف لكل فرع وشهر: `branch` و`month` و`visits` و`orders`. اكتب `conversion(df)` تعيد قاموساً من الفرع إلى نسبة الطلبات من الزيارات **لكل المدة**، مقربة إلى رقم، ومعها المفتاح `"all"` للكل. لا تأخذ متوسط النسب. وفرع بلا زيارات نسبته `0.0`.', 'A table has one row for each branch and month: `branch`, `month`, `visits` and `orders`. Write `conversion(df)` that returns a dictionary from the branch to the percentage of orders out of visits **for the whole time**, rounded to one digit, and with the key `"all"` for everything. Do not take the mean of the percentages. A branch with no visits has `0.0`.'),
      'import pandas as pd\n\n\ndef conversion(df):\n    rate = df["orders"] / df["visits"] * 100\n    return rate.groupby(df["branch"]).mean().round(1).to_dict()\n',
      { test: 'df = pd.DataFrame({"branch": ["A", "A", "B", "C"], "month": [1, 2, 1, 1], "visits": [1000, 10, 100, 0], "orders": [100, 10, 5, 0]})\ngot = conversion(df)\nassert got == {"A": 10.9, "B": 5.0, "C": 0.0, "all": 10.4}, got\nassert conversion(df[df["branch"] == "B"]) == {"B": 5.0, "all": 5.0}' },
      [B('اجمع العمودين لكل فرع أولاً: `groupby("branch")[["visits", "orders"]].sum()`.', 'First add up both columns for each branch: `groupby("branch")[["visits", "orders"]].sum()`.'), B('`sums.loc["all"] = sums.sum()`، ثم اقسم، ثم `fillna(0)`: صفر على صفر `NaN`.', '`sums.loc["all"] = sums.sum()`, then divide, and then `fillna(0)`: zero over zero is a `NaN`.')],
      'import pandas as pd\n\n\ndef conversion(df):\n    sums = df.groupby("branch")[["visits", "orders"]].sum()\n    sums.loc["all"] = sums.sum()\n    return (sums["orders"] / sums["visits"] * 100).fillna(0).round(1).to_dict()\n')
  ],
  code: [
    C(B('تقرير شهري: الشهر وما قبله والتغير', 'A monthly report: this month, the one before, and the change'), `import pandas as pd

def compare(df, month, by):
    """Two months side by side, with the number of orders next to each percentage."""
    period = df["day"].dt.to_period("M")
    now, before = pd.Period(month), pd.Period(month) - 1
    rows = df.assign(when=period)[period.isin([now, before])]
    table = rows.pivot_table(index=by, columns="when", values="total", aggfunc=["sum", "size"], fill_value=0)
    out = pd.DataFrame({"before": table["sum"].get(before, 0), "now": table["sum"].get(now, 0),
                        "orders": table["size"].get(now, 0)})
    out["change"] = [f"{b and (n / b - 1) * 100:+.0f}%" if b else "new" for b, n in zip(out["before"], out["now"])]
    return out.sort_values("now", ascending=False)

df = pd.DataFrame({"day": pd.to_datetime(["2027-01-03", "2027-01-08", "2027-02-02", "2027-02-05", "2027-02-09", "2026-02-01"]),
                   "city": ["Riyadh", "Jeddah", "Riyadh", "Abha", "Riyadh", "Riyadh"], "total": [200, 80, 150, 40, 100, 9999]})
print(compare(df, "2027-02", "city"))`),
    C(B('مجموعات العملاء: متى عادوا؟', 'Groups of customers: when did they come back?'), `import pandas as pd

df = pd.DataFrame({"customer": ["Sara", "Omar", "Sara", "Huda", "Sara", "Omar", "Huda", "Ali"],
                   "day": pd.to_datetime(["2027-01-05", "2027-01-20", "2027-02-01", "2027-02-10", "2027-03-01", "2027-03-05", "2027-03-09", "2027-03-30"])})
month = df["day"].dt.to_period("M")
start = month.groupby(df["customer"]).transform("min")          # the month of the first order of each customer
age = (month - start).map(lambda gap: gap.n)                    # how many months later
came = df.groupby([start.rename("started"), age.rename("months later")])["customer"].nunique().unstack(fill_value=0)
print(came)                                                     # one line for each starting month`)
  ],
  words: [
    W('aggregation', 'تلخيص صفوف كثيرة في رقم', 'making one number out of many rows', 'The aggregation here is a sum.'),
    W('pivot table', 'جدول محوري: بُعد في الصفوف وبُعد في الأعمدة', 'a table with one side in the rows and another in the columns', 'Put the cities in the rows of the pivot table.'),
    W('wide table', 'جدول عريض: عمود لكل شهر أو منتج', 'a table with a column for each month or product', 'A wide table is for showing and not for counting.'),
    W('to resample', 'يجمع بيانات زمنية على فترات أخرى', 'to group data over time into other periods', 'Resample the days into months.'),
    W('growth rate', 'نسبة النمو عن فترة سابقة', 'the change from an earlier period, as a share', 'The growth rate of a small number says little.'),
    W('misleading', 'مضلل، يوحي بما ليس صحيحاً', 'making you believe what is not true', 'The mean is misleading here.')
  ],
  read: [
    R('pandas: group by', 'https://pandas.pydata.org/docs/user_guide/groupby.html', 'اقرأ Named aggregation وTransformation.', 'Read Named aggregation and Transformation.'),
    R('pandas: reshaping and pivot tables', 'https://pandas.pydata.org/docs/user_guide/reshaping.html', 'اقرأ pivot_table وmelt.', 'Read pivot_table and melt.')
  ],
  challenge: B('اكتب ثلاث جمل عن بياناتك يفهمها مدير مشغول، كل جملة فيها رقم. ثم اسأل نفسك عن كل جملة: من كم؟ ومقارنة بماذا؟ وهل يقول الوسيط الشيء نفسه؟ أصلح ما لا يصمد.',
    'Write three sentences about your data that a busy manager understands, each with a number in it. Then ask of each one: out of how many, compared with what, and does the median say the same? Repair what does not hold.'),
  quiz: [
    Q(B('مجموع المبيعات في `groupby("city")` أقل من مجموع الجدول. ما أول ما تفحصه؟', 'The sales in a `groupby("city")` add up to less than the table. What do you check first?'), [B('صفوف بلا مدينة', 'Rows that have no city'), B('مدن مكررة الاسم', 'Cities with the same name'), B('ترتيب الصفوف', 'The order of the rows'), B('طلبات بمبلغ صفر', 'Orders with a zero amount')], B('الناقص في عمود التجميع يسقط بصمت. `dropna=False` تظهره.', 'A missing value in the column you group by falls out with no sound. `dropna=False` shows it.')),
    Q(B('تريد مجموع المدينة مكتوباً في كل صف من صفوفها. ماذا تستعمل؟', 'You want the total of the city written on each of its rows. What do you use?'), [B('`transform("sum")`', '`transform("sum")`'), B('`agg("sum")`', '`agg("sum")`'), B('`cumsum()`', '`cumsum()`'), B('`filter("sum")`', '`filter("sum")`')], B('`transform` تعيد عموداً بطول الجدول. و`agg` تعيد صفاً لكل مدينة.', '`transform` returns a column as long as the table. `agg` returns one row for each city.')),
    Q(B('كتبت `pivot_table(index="city", values="total")` فقط. ما الذي في الخلايا؟', 'You only wrote `pivot_table(index="city", values="total")`. What is in the cells?'), [B('متوسط المبالغ', 'The mean of the amounts'), B('مجموع المبالغ', 'The sum of the amounts'), B('عدد الصفوف', 'The number of rows'), B('أكبر مبلغ', 'The greatest amount')], B('المتوسط هو الافتراضي. اكتب `aggfunc="sum"` دائماً، ولو كنت تعرف.', 'The mean is the default. Always write `aggfunc="sum"`, even if you know it.')),
    Q(B('لماذا `resample("ME")` أفضل من `groupby` بنص الشهر لرسم المبيعات؟', 'Why is `resample("ME")` better than a `groupby` by the month text for a sales chart?'), [B('الشهر بلا مبيعات يظهر صفراً', 'A month with no sales shows as a zero'), B('ترتب الأشهر من الأعلى مبيعاً', 'It sorts the months by their sales'), B('تعمل مع التاريخ المكتوب نصاً', 'It works with dates that are texts'), B('تحذف الشهر الذي لم ينته', 'It drops the month that is not over')], B('شهر ساقط من الجدول يجعل الخط يقفز فوقه كأن شيئاً لم يحدث.', 'With a month that is gone from the table, the line jumps over it as if nothing had happened.')),
    Q(B('فرع نسبته 100% من 3 زيارات، وفرع نسبته 10% من 1000. ما نسبة الفرعين معاً؟', 'A branch has 100% of 3 visits, and another 10% of 1000. What do the two have together?'), [B('10.3%', '10.3%'), B('55%', '55%'), B('110%', '110%'), B('33.3%', '33.3%')], B('103 طلبات من 1003 زيارات. و55% متوسط النسبتين، وهو رقم بلا معنى.', '103 orders out of 1003 visits. 55% is the mean of the two percentages, and means nothing.'), 'print(f"{(3 + 100) / 1003 * 100:.1f}%")'),
    Q(B('اليوم 8 مارس، والتقرير يقول إن مبيعات مارس أقل من فبراير بـ 75%. ما الأدق؟', 'It is the 8th of March, and the report says that March is 75% below February. What is fair?'), [B('مقارنة أول أسبوع بأول أسبوع', 'Compare the first weeks of both'), B('ضرب مبيعات مارس في أربعة', 'Multiply the sales of March by four'), B('تنبيه المدير إلى الانخفاض', 'Warn the manager about the fall'), B('مقارنة مارس بمتوسط السنة', 'Compare March with the mean of the year')], B('فترتان بالطول نفسه. والضرب في أربعة يفترض أن كل الأسابيع متشابهة، وأسبوع الراتب ليس كغيره.', 'Two periods of the same length. Multiplying by four takes all weeks to be alike, and the week of the salaries is not.')),
    T(B('المبالغ 10 و20 و30 و40 و900. ما الوسيط؟', 'The amounts are 10, 20, 30, 40 and 900. What is the median?'), ['30', '30.0'], B('التي في المنتصف بعد الترتيب. والمتوسط 200، ولا يشبه أي طلب منها.', 'The one in the middle after sorting. The mean is 200, and looks like none of the orders.'), {}, 'import statistics\nprint(statistics.median([10, 20, 30, 40, 900]))'),
    T(B('أي دالة تحول أعمدة الأشهر `Jan` و`Feb` إلى صفوف؟', 'Which method turns the month columns `Jan` and `Feb` into rows?'), ['melt', 'melt()', '.melt()', 'pd.melt'], B('من الشكل العريض إلى الطويل. وعكسها `pivot_table`.', 'From the wide shape to the long one. The opposite is `pivot_table`.')),
    O(B('رتّب خطوات «أعلى منتجين في كل مدينة».', 'Put in order the steps of “the top two products of each city”.'), [B('حذف الصفوف بلا مبلغ', 'Drop the rows with no amount'), B('التجميع بالمدينة والمنتج مع المجموع', 'Group by city and product, with the sum'), B('الترتيب بالمدينة ثم بالمجموع من الأكبر', 'Sort by city, and then by the sum from the greatest'), B('`groupby("city").head(2)`', '`groupby("city").head(2)`')], B('لو أخذت الأعلى قبل الجمع لحصلت على أكبر طلبين، لا أكثر منتجين مبيعاً.', 'If you took the top before adding up, you would get the two largest orders, and not the two best products.'))
  ]
};
