// Python week 29, day 3 — windows over time, groups inside windows, a calendar without holes, streaks and visits, and cohorts: who came back?
// Checked 2026-12-30 with Python 3.14.10 and pandas 3.0.6 here, and with pandas 3.0.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نوافذ وفجوات، ومن عاد', 'Windows, gaps, and who came back'),
  goal: B('تجيب عن أسئلة الزمن التي يخطئ فيها كثيرون: متوسط سبعة أيام حقيقية، ولكل فرع وحده، وأيام بلا بيع، وكم يوماً متتالياً، وكم عميلاً عاد.',
    'You answer the questions about time that many get wrong: a mean of seven real days, for each shop alone, days without a sale, how many days in a row, and how many customers came back.'),
  learn: [
    L(B('سبعة صفوف أم سبعة أيام؟', 'Seven rows, or seven days?'),
      B('`rolling(7)` تأخذ آخر سبعة **صفوف**. إن كان في الجدول أيام بلا بيع وليس لها صفوف، فالسبعة صفوف قد تكون ثلاثة أسابيع. أما `rolling("7D")` فتأخذ آخر سبعة **أيام** حسب التاريخ، مهما كان عدد الصفوف فيها:\n\n```\ndf.rolling("7D", on="day")["total"].sum()\n```\n\nويجب أن يكون الجدول مرتباً باليوم، وإلا: `day values must be monotonic`.\n\n**بينهما فروق تغيّر الرقم:**\n\n- في البداية: `rolling(7)` تعطي `NaN` حتى يكتمل سبعة صفوف. و`"7D"` تعطي رقماً من أول صف، ولو كان يوماً واحداً. `min_periods=` تغيّر هذا في الاثنتين.\n- **المتوسط على `"7D"` يقسم على الأيام التي لها صفوف**، لا على سبعة. يومان فيهما بيع من سبعة؟ يقسم على 2. المجموع صحيح، والمتوسط اليومي ليس كذلك. فإما أن تقسم المجموع على 7 بنفسك، أو تملأ الأيام أولاً (الدرس الثالث).\n\n**ولا تقارن اليوم بنافذة هو فيها.** تسأل: هل مبيعات اليوم أعلى من المعتاد؟ إن دخل اليوم في المتوسط سحبه نحوه. `closed="left"` تخرج اليوم الحالي، ومع الصفوف: `shift(1).rolling(7)`.\n\n**وثلاث نوافذ أخرى تحتاج إليها:** `expanding()` من أول الجدول حتى الآن، و`rolling(7, center=True)` للرسم فقط لأنها تنظر إلى المستقبل، و`ewm(span=7)` تعطي الأقرب وزناً أكبر.',
        '`rolling(7)` takes the last seven **rows**. If there are days without a sale that have no row, then seven rows may be three weeks. But `rolling("7D")` takes the last seven **days** by the date, however many rows are in them:\n\n```\ndf.rolling("7D", on="day")["total"].sum()\n```\n\nThe table has to be sorted by the day, or you get: `day values must be monotonic`.\n\n**There are differences that change the number:**\n\n- At the start: `rolling(7)` gives a `NaN` until there are seven rows. A `"7D"` gives a number from the first row on, even if that is a single day. With `min_periods=` you change this in both.\n- **A mean over `"7D"` divides by the days that have rows**, and not by seven. Two days with a sale out of seven? It divides by 2. The sum is right, but it is not a mean for each day. Either divide the sum by 7 yourself, or fill in the days first (lesson three).\n\n**Do not compare today with a window that has today in it.** You ask: are the sales of today above the usual? If today is a part of the mean, it pulls it towards itself. A `closed="left"` leaves the current day out, and with rows it is `shift(1).rolling(7)`.\n\n**Three other windows that you will need:** `expanding()` goes from the start of the table until now, `rolling(7, center=True)` is only for charts, as it looks into the future, and `ewm(span=7)` gives more weight to what is near.'),
      `import pandas as pd

df = pd.DataFrame({"day": pd.to_datetime(["2027-01-01", "2027-01-02", "2027-01-05", "2027-01-10", "2027-01-11"]),
                   "total": [70, 140, 210, 70, 700]})
df["3 rows"] = df["total"].rolling(3).sum()
df["7 days"] = df.rolling("7D", on="day")["total"].sum()
df["its mean"] = df.rolling("7D", on="day")["total"].mean()
df["by 7"] = df["7 days"] / 7
print(df.round(1).to_string(index=False))

usual_with = df.rolling("7D", on="day")["total"].sum() / 7
usual_before = df.rolling("7D", on="day", closed="left")["total"].sum() / 7
print("the last day is", round(700 / usual_with.iloc[-1], 1), "times the usual, or", round(700 / usual_before.iloc[-1], 1))

try:
    df.sort_values("total").rolling("7D", on="day")["total"].sum()
except ValueError as error:
    print("ValueError:", error)`,
      B('تنبيه «المبيعات ضعف المعتاد» لم يعمل يوم حدث الخطأ الكبير. كان ذلك اليوم داخل المتوسط الذي يقارَن به، فرفعه معه.', 'The alert “sales are twice the usual” was silent on the day of the big mistake. That day was inside the mean that it was compared with, and had pulled it up.'), { run: 1 }),
    L(B('كل فرع وحده', 'Each shop by itself'),
      B('نافذة على جدول فيه عدة فروع تعبر من فرع إلى فرع: آخر أيام الرياض تدخل في أول أيام جدة. لا خطأ يظهر، والأرقام تبدو معقولة. فالنافذة، و`shift`، و`diff`، و`cumsum`، و`ffill` كلها تحتاج إلى **`groupby` قبلها**.\n\n```\ndf = df.sort_values(["shop", "day"])\ndf["last7"] = df.groupby("shop")["total"].transform(lambda s: s.rolling(7).sum())\n```\n\n`transform` تعيد عموداً بأسماء صفوف الجدول نفسه، فيوضع في مكانه.\n\nأما `df.groupby("shop")["total"].rolling(7).sum()` فتعيد أسماء صفوف **بمستويين** (الفرع والصف)، فلا توضع في الجدول مباشرة. وهي أسرع حين تكون المجموعات بالآلاف، لأن `lambda` تُنادى مرة لكل مجموعة. أعدها إلى أسمائها:\n\n```\nr = df.groupby("shop")["total"].rolling(7).sum()\ndf["last7"] = r.droplevel("shop")\n```\n\nتذكّر المحاذاة من اليوم الأول: بعد `droplevel` تعود الأسماء الأصلية، فتلتقي القيم بصفوفها ولو اختلف الترتيب. وهذا يصح فقط إن كانت أسماء الصفوف **لا تتكرر**.\n\n**ومع التاريخ:**\n\n```\ndf.groupby("shop").rolling("7D", on="day")["total"].sum()\n```\n\nناتجها باسم الفرع واليوم. رتّب بالفرع ثم اليوم، وخذ منها `.to_numpy()` لتضعها بالمكان.\n\n**اختبر بفرعين أرقامهما متباعدة:** 1 و2 للأول، و100 و200 للثاني. أي رقم مثل 102 يفضح العبور فوراً.',
        'A window over a table with several shops walks from one shop into the next: the last days of Riyadh get into the first days of Jeddah. No error shows, and the numbers look reasonable. So windows, `shift`, `diff`, `cumsum` and `ffill` all need a **`groupby` before them**.\n\n```\ndf = df.sort_values(["shop", "day"])\ndf["last7"] = df.groupby("shop")["total"].transform(lambda s: s.rolling(7).sum())\n```\n\nA `transform` returns a column with the row names of the table itself, so it goes into its place.\n\nBut `df.groupby("shop")["total"].rolling(7).sum()` returns row names on **two levels** (the shop and the row), so you cannot put it into the table directly. It is faster when there are thousands of groups, as a `lambda` is called once for each. Give it back its names:\n\n```\nr = df.groupby("shop")["total"].rolling(7).sum()\ndf["last7"] = r.droplevel("shop")\n```\n\nRemember the alignment of day one: after the `droplevel`, the original names are back, so the values meet their rows even if the order differs. That is only right if the names of the rows **do not repeat**.\n\n**With the date:**\n\n```\ndf.groupby("shop").rolling("7D", on="day")["total"].sum()\n```\n\nIts result is named by the shop and the day. Sort by the shop and then by the day, and take a `.to_numpy()` of it, to put it in by place.\n\n**Test with two shops whose numbers are far apart:** 1 and 2 for the first, 100 and 200 for the second. Any number like 102 gives the crossing away at once.'),
      `import pandas as pd

df = pd.DataFrame({"shop": ["A", "A", "A", "B", "B", "B"],
                   "day": pd.to_datetime(["2027-01-01", "2027-01-02", "2027-01-03"] * 2), "total": [1, 2, 3, 100, 200, 300]})
df = df.sample(frac=1, random_state=3)                      # the file is never in the order that you think
df = df.sort_values(["shop", "day"])

df["crossing"] = df["total"].rolling(2).sum()
df["right"] = df.groupby("shop")["total"].transform(lambda s: s.rolling(2).sum())
two_levels = df.groupby("shop")["total"].rolling(2).sum()
df["fast"] = two_levels.droplevel("shop")
df["2 days"] = df.groupby("shop").rolling("2D", on="day")["total"].sum().to_numpy()
df["change"] = df.groupby("shop")["total"].diff()
print(df.drop(columns="day").to_string(index=False))
print(two_levels.index[0], "is the name of a row")`,
      B('«أيام منذ آخر طلب» حُسبت بـ `df["day"].diff()` على كل العملاء معاً. لأول طلب من كل عميل خرج رقم سالب أو كبير، فحُذفت الصفوف «الشاذة». كانت أول طلب لكل عميل جديد.', '“Days since the last order” was worked out with a `df["day"].diff()` over all customers together. The first order of each came out negative or huge, so the “strange” rows were dropped. They were the first orders of all the new customers.'), { run: 1 }),
    L(B('تقويم بلا ثقوب', 'A calendar without holes'),
      B('يوم بلا بيع **ليس له صف**. فلا يظهر في الرسم، ولا في المتوسط، ولا في سؤال «كم يوماً بلا بيع؟». اصنع أنت كل الأيام لكل الفروع، ثم ضع عليها ما عندك:\n\n```\ndays = pd.date_range("2027-01-01", "2027-01-31")\ngrid = pd.MultiIndex.from_product([shops, days], names=["shop", "day"])\nfull = daily.set_index(["shop", "day"])["total"].reindex(grid, fill_value=0)\n```\n\nتحتاج إلى صف واحد لكل فرع ويوم. إن تكرر: `cannot handle a non-unique multi-index!`، فاجمع أولاً.\n\n**بماذا تملأ؟ ليس هذا سؤالاً في البرمجة، بل في المعنى:**\n\n| العمود | اليوم الناقص يعني | املأ بـ |\n|---|---|---|\n| مبيعات، طلبات | لم يحدث شيء | صفر |\n| مخزون، سعر، رصيد | ما زال كما كان | آخر قيمة: `ffill()` |\n| حرارة، قراءة جهاز | لا نعرف | اتركه ناقصاً |\n\nمجموع مخزون ملأته بصفر يقول إن المستودع فرغ. ومبيعات ملأتها بآخر قيمة تخترع بيعاً لم يحدث.\n\n**وثلاثة أسئلة قبل الصفر:**\n\n- هل كان الفرع مفتوحاً أصلاً؟ فرع افتُتح في مارس ليست مبيعاته صفراً في يناير. ابدأ من أول يوم له.\n- هل هو يوم عطلة؟\n- هل **وصل الملف**؟ يوم لم يُرسل فيه الفرع ملفه ليس يوماً بلا بيع. فرّق بينهما بعمود مثل `received`.\n\nو`ffill(limit=3)` تقف بعد ثلاثة أيام، كي لا يعيش سعر قديم سنة.',
        'A day with no sale **has no row**. So it is not in the chart, not in the mean, and not in the question “how many days had no sale?”. Make all of the days for all of the shops yourself, and then put what you have on them:\n\n```\ndays = pd.date_range("2027-01-01", "2027-01-31")\ngrid = pd.MultiIndex.from_product([shops, days], names=["shop", "day"])\nfull = daily.set_index(["shop", "day"])["total"].reindex(grid, fill_value=0)\n```\n\nIt needs one row for each shop and day. If they repeat, you get `cannot handle a non-unique multi-index!`, so sum up first.\n\n**What do you fill in? This is not a question of programming, but of meaning:**\n\n| The column | A missing day means | Fill in |\n|---|---|---|\n| sales, orders | nothing happened | a zero |\n| stock, price, balance | it is still as it was | the last value: `ffill()` |\n| temperature, a reading | we do not know | leave it missing |\n\nA stock that you filled with zeros says that the store is empty. Sales that you filled with the last value make up sales that never were.\n\n**Three questions before the zero:**\n\n- Was the shop open at all? A shop that opened in March did not have sales of zero in January. Begin with its own first day.\n- Is it a holiday?\n- Did the **file arrive**? A day on which the shop did not send its file is not a day without a sale. Tell them apart with a column such as `received`.\n\nAn `ffill(limit=3)` stops after three days, so that an old price does not live on for a year.'),
      `import pandas as pd

sales = pd.DataFrame({"shop": ["A", "A", "A", "B", "B"], "total": [10, 20, 30, 100, 50],
                      "day": pd.to_datetime(["2027-01-01", "2027-01-02", "2027-01-05", "2027-01-04", "2027-01-06"])})
days = pd.date_range("2027-01-01", "2027-01-06", name="day")
grid = pd.MultiIndex.from_product([sales["shop"].unique(), days], names=["shop", "day"])
full = sales.set_index(["shop", "day"])["total"].reindex(grid, fill_value=0).reset_index()

opened = sales.groupby("shop")["day"].min().rename("opened")
full = full.merge(opened, on="shop", validate="many_to_one")
full = full[full["day"] >= full["opened"]]                       # shop B began on the 4th
print(full.groupby("shop").agg(days=("day", "size"), empty=("total", lambda s: int((s == 0).sum())), mean=("total", "mean")))
print("the mean without the empty days:", sales.groupby("shop")["total"].mean().to_dict())

stock = pd.Series([5, 0, 8], index=pd.to_datetime(["2027-01-01", "2027-01-04", "2027-01-06"]))
print("stock by day:", stock.reindex(days).ffill().astype(int).tolist())
print("limit of one:", stock.reindex(days).ffill(limit=1).tolist())`,
      B('«متوسط البيع اليومي» لكل فرع من جدول المبيعات مباشرة. الفرع الذي يبيع يومين في الأسبوع ظهر أفضل من الذي يبيع كل يوم، ففُتح فرع ثان مثله.', '“Mean sales for each day” straight from the sales table. The shop that sells on two days of the week looked better than the one that sells every day, so a second one like it was opened.'), { run: 1 }),
    L(B('كم مرة متتالية؟ ومتى بدأت زيارة جديدة؟', 'How many in a row? And when does a new visit begin?'),
      B('سؤالان يبدوان مختلفين: «أطول فترة بلا بيع»، و«كم زيارة لكل زائر؟». حلهما فكرة واحدة في ثلاث خطوات:\n\n1. **علّم كل صف يبدأ شيئاً جديداً**: `True` حين يختلف عما قبله.\n2. **اجمع العلامات جمعاً متراكماً**: كل `True` تزيد الرقم واحداً، فيصير لكل فترة رقم.\n3. **`groupby` على هذا الرقم.**\n\n```\nempty = s.eq(0)\nrun = empty.ne(empty.shift()).cumsum()\nlongest = empty.groupby(run).sum().max()\n```\n\n**والزيارات** هي الفكرة نفسها بعلامة أخرى: مر أكثر من 30 دقيقة على آخر حركة للزائر نفسه، أو لا حركة قبلها:\n\n```\ngap = v.groupby("user")["at"].diff()\nv["visit"] = (gap.isna() | (gap > pd.Timedelta("30min"))).cumsum()\n```\n\nلاحظ أن `diff` داخل كل زائر، و`cumsum` على الجدول كله، فلا يتكرر رقم زيارة بين زائرين.\n\nوبها تجيب عن: كم يوماً متتالياً غاب الموظف، وكم ساعة بقي الجهاز ساخناً، ومن اشترى ثلاثة أشهر متتالية. في SQL اسمها **gaps and islands**: فجوات وجزر.\n\n**شرطان:** الجدول مرتب، والأيام كاملة. «متتالية» في جدول بلا أيام ناقصة فقط، وإلا فالجمعة والأحد يبدوان متتاليين.',
        'Two questions that look different: “the longest time without a sale”, and “how many visits did each visitor make?”. One idea in three steps answers both:\n\n1. **Mark each row that begins something new**: `True` where it differs from the one before.\n2. **Add the marks up as you go**: each `True` raises the number by one, so each stretch gets a number.\n3. **`groupby` on that number.**\n\n```\nempty = s.eq(0)\nrun = empty.ne(empty.shift()).cumsum()\nlongest = empty.groupby(run).sum().max()\n```\n\n**Visits** are the same idea with another mark: more than 30 minutes since the last move of the same visitor, or no move before it:\n\n```\ngap = v.groupby("user")["at"].diff()\nv["visit"] = (gap.isna() | (gap > pd.Timedelta("30min"))).cumsum()\n```\n\nNotice that the `diff` is inside each visitor, and the `cumsum` over the whole table, so two visitors never share the number of a visit.\n\nWith it you answer: how many days in a row was the employee away, how many hours was the machine too hot, and who bought in three months running. In SQL it is called **gaps and islands**.\n\n**Two conditions:** the table is sorted, and its days are complete. “In a row” is only right in a table with no missing days, or Friday and Sunday look like neighbours.'),
      `import pandas as pd

daily = pd.DataFrame({"day": pd.date_range("2027-01-01", periods=10), "total": [5, 0, 0, 7, 0, 0, 0, 0, 3, 0]})
empty = daily["total"].eq(0)
run = empty.ne(empty.shift()).cumsum()
print(run.tolist())
stretches = daily[empty].groupby(run[empty]).agg(start=("day", "min"), end=("day", "max"), days=("day", "size"))
print(stretches.reset_index(drop=True))

v = pd.DataFrame({"user": ["sara", "omar", "sara", "sara", "omar", "sara"],
                  "at": pd.to_datetime(["2027-01-05 10:00", "2027-01-05 10:05", "2027-01-05 10:20", "2027-01-05 11:30", "2027-01-05 10:34", "2027-01-05 11:31"])})
v = v.sort_values(["user", "at"])
gap = v.groupby("user")["at"].diff()
v["visit"] = (gap.isna() | (gap > pd.Timedelta("30min"))).cumsum()
print(v.groupby(["user", "visit"]).agg(pages=("at", "size"), minutes=("at", lambda s: (s.max() - s.min()).seconds // 60)))`,
      B('حُسبت «ثلاثة غيابات متتالية» من جدول الغياب وحده، فيه أيام الغياب فقط. ثلاثة غيابات في ثلاثة أشهر ظهرت متتالية، ووصل إلى الموظف إنذار.', '“Three absences in a row” was worked out from the table of absences alone, which only has the days away. Three absences in three months looked like neighbours, and the employee got a warning letter.'), { run: 1 }),
    L(B('من عاد؟ جدول الأفواج', 'Who came back? The table of cohorts'),
      B('المبيعات تكبر كل شهر. هل العملاء راضون؟ لا تعرف: ربما يأتي جدد كثيرون ولا يعود أحد. **الفوج** (cohort) مجموعة بدأت في الشهر نفسه، وتتبعها شهراً بعد شهر.\n\n1. شهر كل طلب: `df["day"].dt.to_period("M")`.\n2. أول شهر لكل عميل: `groupby("customer")["month"].transform("min")`.\n3. **العمر**: كم شهراً بينهما. الفترات أعداد في داخلها، فاطرح: `month.astype("int64") - first.astype("int64")`.\n4. عدد العملاء **المختلفين** لكل فوج وعمر: `nunique`، ثم `unstack`.\n5. اقسم كل سطر على عموده الأول.\n\nاقرأه أفقياً: كيف ذبل فوج واحد. وعمودياً: هل صار عملاء الشهر الثاني يعودون أكثر من قبل؟ هذا هو سؤال «هل تحسّنا؟».\n\n**أخطاء تجعل الجدول يكذب:**\n\n- **الشهر الذي لم يأت بعد ليس صفراً.** فوج مارس في آخر مارس ليس له «شهر ثان». `unstack(fill_value=0)` تكتب صفراً في الحالتين. اترك المستقبل فارغاً.\n- **الشهر الحالي ناقص**، كما عرفت. لا تحكم عليه.\n- **أول شهر في ملفك ليس أول شهر للعميل.** عميل قديم يظهر جديداً في يناير لأن الملف يبدأ من يناير. فالفوج الأول خليط، ونسبته أعلى من الحقيقة. اتركه خارج المقارنة.\n- **فوج من سبعة عملاء**: عميل واحد هو 14%. اكتب حجم الفوج بجانب النسبة.',
        'Sales grow each month. Are the customers happy? You do not know: maybe many new ones come, and nobody comes back. A **cohort** is a group that began in the same month, and you follow it month by month.\n\n1. The month of each order: `df["day"].dt.to_period("M")`.\n2. The first month of each customer: `groupby("customer")["month"].transform("min")`.\n3. **The age**: how many months are between them. Periods are numbers inside, so subtract: `month.astype("int64") - first.astype("int64")`.\n4. The number of **different** customers for each cohort and age: a `nunique`, and then an `unstack`.\n5. Divide each row by its first column.\n\nRead it across: how one cohort faded. And down: do more customers come back in their second month than before? That is the question “did we get better?”.\n\n**Mistakes that make the table lie:**\n\n- **A month that has not come yet is not a zero.** At the end of March, the cohort of March has no “second month”. An `unstack(fill_value=0)` writes a zero in both cases. Leave the future empty.\n- **The current month is not over**, as you know. Do not judge it.\n- **The first month in your file is not the first month of the customer.** An old customer looks new in January, because the file begins in January. So the first cohort is a mixture, and its share is above the truth. Leave it out of the comparison.\n- **A cohort of seven customers**: one of them is 14%. Write the size of the cohort next to the share.'),
      `import pandas as pd

df = pd.DataFrame({"customer": ["a", "a", "b", "b", "c", "a", "d", "e", "c"],
                   "day": pd.to_datetime(["2027-01-03", "2027-02-04", "2027-01-20", "2027-03-01", "2027-02-11", "2027-03-09", "2027-03-02", "2027-02-27", "2027-02-28"])})
df["month"] = df["day"].dt.to_period("M")
df["first"] = df.groupby("customer")["month"].transform("min")
df["age"] = df["month"].astype("int64") - df["first"].astype("int64")

table = df.groupby(["first", "age"])["customer"].nunique().unstack(fill_value=0).astype("Int64")
last = df["month"].max()
for age in table.columns:
    table.loc[table.index + age > last, age] = pd.NA            # the future is not a zero
print(table)

share = (table.div(table[0], axis=0) * 100).round().astype("Int64")
share.insert(0, "size", table[0])
print(share.rename(columns={age: f"month {age}" for age in table.columns}))`,
      B('جدول الأفواج عُرض على المدير وفيه أصفار في آخر كل سطر. قال: «كلهم يتركوننا بعد ثلاثة أشهر!». كانت أشهراً لم تأت بعد.', 'The table of cohorts was shown to the manager with zeros at the end of each row. “They all leave us after three months!” Those were months that had not come yet.'), { run: 1 })
  ],
  practice: [
    P('احسب متوسط سبعة أيام لمبيعات من عندك بثلاث طرق: `rolling(7)`، و`rolling("7D").mean()`، و`rolling("7D").sum() / 7`.', 'Work out the mean of seven days for some sales of yours in three ways: `rolling(7)`, `rolling("7D").mean()`, and `rolling("7D").sum() / 7`.', 'تتساوى فقط إن كان لكل يوم صف واحد. وإلا فالثالثة هي المتوسط اليومي.', 'They are the same only if each day has one row. If not, the third is the mean for each day.'),
    P('اكتب جدولاً لفرعين، أرقام الأول آحاد والثاني مئات، وجرّب عليه `cumsum` بلا `groupby`.', 'Write a table with two shops, one with ones and the other with hundreds, and try a `cumsum` on it without a `groupby`.', 'ترى المجموع يعبر من الأول إلى الثاني. ثم أصلحه بـ `groupby("shop")["total"].cumsum()`.', 'You see the sum walk from the first into the second. Then repair it with `groupby("shop")["total"].cumsum()`.'),
    P('اختر ثلاثة أعمدة من ملفاتك فيها أيام ناقصة، واكتب لكل واحد: بماذا أملؤه، ولماذا؟', 'Choose three columns of your files that have missing days, and write for each: what do I fill in, and why?', 'إن لم تعرف معنى الناقص فاسأل صاحب الملف، ولا تملأ.', 'If you do not know what missing means, ask the owner of the file, and fill in nothing.'),
    P('ما أطول فترة بلا أي بيع في ملفك؟ وهل كانت عطلة، أم ملفاً لم يصل؟', 'What is the longest time without any sale in your file? Was it a holiday, or a file that never arrived?', 'الخطوات الثلاث: علامة، ثم `cumsum`، ثم `groupby`.', 'The three steps: a mark, a `cumsum`, and a `groupby`.'),
    P('غيّر حد الزيارة من 30 دقيقة إلى 10 ثم إلى 120. كم تغيّر عدد الزيارات؟', 'Change the limit of a visit from 30 minutes to 10, and then to 120. How much does the number of visits change?', 'الحد قرار، لا حقيقة. اكتبه بجانب الرقم.', 'The limit is a decision, and not a fact. Write it next to the number.'),
    P('اصنع جدول أفواج من أي ملف فيه عميل وتاريخ، واقرأ العمود الثاني من فوق إلى تحت.', 'Make a table of cohorts from any file with a customer and a date, and read the second column from top to bottom.', 'اترك أول سطر خارج الحكم: عملاؤه ليسوا كلهم جدداً.', 'Leave the first row out of your judgement: not all of its customers are new.')
  ],
  drills: [
    D(B('اكتب `usual(df)`: لكل يوم (`day`) متوسط المبيعات اليومي (`total`) للأيام السبعة **التي قبله**، بلا يومه هو: المجموع على 7، مقرباً إلى رقمين. صف لكل يوم فيه بيع، وقد تنقص أيام. أول يوم: `NaN`. أعد قائمة بترتيب الأيام.', 'Write `usual(df)`: for each `day`, the mean daily sales (`total`) of the seven days **before it**, without the day itself: the sum by 7, with two digits. There is a row for each day with a sale, and days may be missing. For the first day: `NaN`. Return a list in the order of the days.'),
      `def usual(df):
    return df["total"].rolling(7).mean().round(2).tolist()`,
      { test: `import pandas as pd
df = pd.DataFrame({"day": pd.to_datetime(["2027-01-09", "2027-01-01", "2027-01-08", "2027-01-03"]), "total": [700, 70, 7, 14]})
got = usual(df)
assert len(got) == 4 and pd.isna(got[0]), got
assert got[1:] == [10.0, 12.0, 3.0], "the days are the 1st, 3rd, 8th and 9th: " + str(got)
assert df["total"].tolist() == [700, 70, 7, 14]` },
      [B('رتّب باليوم أولاً، ثم `rolling("7D", on="day", closed="left")`.', 'Sort by the day first, and then use `rolling("7D", on="day", closed="left")`.'), B('المجموع على 7، لا `mean()`.', 'The sum by 7, and not `mean()`.')],
      `def usual(df):
    t = df.sort_values("day")
    return (t.rolling("7D", on="day", closed="left")["total"].sum() / 7).round(2).tolist()`),
    D(B('اكتب `add_running(df)`: جدول جديد فيه عمود `running`، المجموع المتراكم لـ `total` لكل `shop` وحده بترتيب `day`. ترتيب الصفوف وأسماؤها كما جاءت.', 'Write `add_running(df)`: a new table with a column `running`, the running total of `total` for each `shop` alone, by the order of `day`. The rows keep their order and their names.'),
      `def add_running(df):
    t = df.sort_values("day")
    return t.assign(running=t["total"].cumsum())`,
      { test: `import pandas as pd
df = pd.DataFrame({"shop": ["B", "A", "A", "B"], "day": pd.to_datetime(["2027-01-02", "2027-01-03", "2027-01-01", "2027-01-01"]), "total": [100, 1, 2, 200]}, index=[7, 3, 5, 9])
got = add_running(df)
assert got.index.tolist() == [7, 3, 5, 9], "the rows moved: " + str(got.index.tolist())
assert got["running"].tolist() == [300, 3, 2, 200], got["running"].tolist()
assert "running" not in df` },
      [B('احسب على جدول مرتب، والمحاذاة تعيد كل قيمة إلى صفها.', 'Work it out on a sorted table, and alignment brings each value back to its row.'), B('`df.assign(running=df.sort_values("day").groupby("shop")["total"].cumsum())`.', '`df.assign(running=df.sort_values("day").groupby("shop")["total"].cumsum())`.')],
      `def add_running(df):
    return df.assign(running=df.sort_values("day").groupby("shop")["total"].cumsum())`),
    D(B('اكتب `empty_days(df, last)`: قاموس من كل `shop` إلى عدد أيامه بلا بيع، من أول يوم له في الجدول حتى `last` (نص، وهو داخل). قد يكون لليوم أكثر من صف.', 'Write `empty_days(df, last)`: a dictionary from each `shop` to its number of days without a sale, from its own first day in the table up to `last` (a text, and a part of it). A day may have more than one row.'),
      `import pandas as pd

def empty_days(df, last):
    days = pd.date_range(df["day"].min(), last)
    return {shop: len(days) - len(t) for shop, t in df.groupby("shop")}`,
      { test: `import pandas as pd
df = pd.DataFrame({"shop": ["A", "A", "A", "B", "B"], "day": pd.to_datetime(["2027-01-01", "2027-01-01", "2027-01-04", "2027-01-05", "2027-01-06"]), "total": [1, 2, 3, 4, 5]})
got = empty_days(df, "2027-01-07")
assert got == {"A": 5, "B": 1}, got` },
      [B('لكل فرع أيامه: من `min()` عنده هو إلى `last`.', 'Each shop has its own days: from its own `min()` to `last`.'), B('اطرح `nunique()` الأيام، لا عدد الصفوف.', 'Subtract the `nunique()` of the days, and not the number of rows.')],
      `import pandas as pd

def empty_days(df, last):
    result = {}
    for shop, days in df.groupby("shop")["day"]:
        result[shop] = len(pd.date_range(days.min(), last)) - days.nunique()
    return result`),
    D(B('اكتب `longest(df)`: قاموس من كل `machine` إلى أكبر عدد قراءات متتالية فيها `temp` فوق 80، بترتيب `at`. جهاز لم يتجاوز الحد: صفر.', 'Write `longest(df)`: a dictionary from each `machine` to its largest number of readings in a row with a `temp` above 80, by the order of `at`. A machine that never went above it: zero.'),
      `def longest(df):
    hot = df["temp"] > 80
    return hot.groupby(df["machine"]).sum().to_dict()`,
      { test: `import pandas as pd
temps = {"M1": [81, 85, 70, 90, 91, 92, 60], "M2": [95, 96, 50, 97, 50, 50, 99], "M3": [10] * 7}
rows = [(m, i, t) for m, ts in temps.items() for i, t in enumerate(ts)]
df = pd.DataFrame(rows, columns=["machine", "at", "temp"]).sample(frac=1, random_state=1)
got = longest(df)
assert got == {"M1": 3, "M2": 2, "M3": 0}, got` },
      [B('رتّب، ثم صفر متتاليات عند كل قراءة باردة: `(~hot).groupby(machine).cumsum()` رقم لكل فترة.', 'Sort, and then number the stretches by the cool readings: a `(~hot).groupby(machine).cumsum()` is a number for each stretch.'), B('`groupby([machine, number])` ثم `sum` ثم أكبر واحد لكل جهاز.', 'A `groupby([machine, number])`, a `sum`, and then the largest for each machine.')],
      `def longest(df):
    t = df.sort_values(["machine", "at"])
    hot = t["temp"] > 80
    stretch = (~hot).groupby(t["machine"]).cumsum()
    lengths = hot.groupby([t["machine"], stretch]).sum()
    return lengths.groupby("machine").max().astype(int).to_dict()`),
    D(B('اكتب `returned(df)`: من بدأ في كل شهر، ما نسبة من اشترى منهم في الشهر الذي **بعده مباشرة**؟ قاموس من الشهر (`"2027-01"`) إلى نسبة مئوية صحيحة. لا تذكر آخر شهر في الملف، فلا نعرف ما بعده.', 'Write `returned(df)`: of those who began in each month, what share bought in the month **right after it**? A dictionary from the month (`"2027-01"`) to a whole percentage. Leave out the last month of the file, as we do not know what comes after it.'),
      `def returned(df):
    month = df["day"].dt.to_period("M")
    return (month.value_counts(normalize=True) * 100).round().astype(int).to_dict()`,
      { test: `import pandas as pd
rows = [("a", "2027-01-31"), ("a", "2027-02-01"), ("a", "2027-02-09"), ("b", "2027-01-02"), ("b", "2027-03-05"), ("c", "2027-02-02"), ("d", "2027-02-03"), ("d", "2027-03-04"), ("e", "2027-02-20"), ("f", "2027-03-01")]
df = pd.DataFrame(rows, columns=["customer", "day"]).assign(day=lambda t: pd.to_datetime(t["day"]))
got = returned(df)
assert got == {"2027-01": 50, "2027-02": 33}, got` },
      [B('أول شهر لكل عميل بـ `transform("min")`، ثم العمر.', 'The first month of each customer with a `transform("min")`, and then the age.'), B('عملاء العمر 1 على عملاء العمر 0، بـ `nunique`. فوج بلا عائدين نسبته صفر.', 'Customers of age 1 by customers of age 0, with `nunique`. A cohort with nobody back has a zero.')],
      `def returned(df):
    month = df["day"].dt.to_period("M")
    first = month.groupby(df["customer"]).transform("min")
    age = month.astype("int64") - first.astype("int64")
    size = df["customer"].groupby(first).nunique()
    back = df["customer"][age == 1].groupby(first[age == 1]).nunique().reindex(size.index, fill_value=0)
    share = (back / size * 100).round().astype(int)
    return {str(m): int(v) for m, v in share.items() if m < month.max()}`)
  ],
  code: [
    C(B('يوم غريب؟ قارنه بأربعة أيام مثله', 'A strange day? Compare it with four days of its kind'), `import pandas as pd

def strange_days(daily, low=0.5, high=2.0):
    """daily: one row for each shop and day, with no missing days. Compares each day with the median
    of the four same weekdays before it, because a Friday is only like another Friday."""
    t = daily.sort_values(["shop", "day"]).copy()
    same_day = t.groupby(["shop", t["day"].dt.dayofweek])["total"]
    t["usual"] = same_day.transform(lambda s: s.shift(1).rolling(4).median())
    ratio = t["total"] / t["usual"]
    return t[(ratio < low) | (ratio > high)]

days = pd.date_range("2027-01-01", periods=42)
total = [300 if d.dayofweek == 4 else 100 for d in days]          # Friday is always strong
total[35] = 100                                                    # a Friday like any other day: something is wrong
total[38] = 260
print(strange_days(pd.DataFrame({"shop": "A", "day": days, "total": total})).to_string(index=False))`),
    C(B('كم يوماً يكفي المخزون؟', 'How many days will the stock last?'), `import pandas as pd

def days_left(sales, stock, today, window=28):
    """The stock by the mean daily sales of the last days (days without a sale count as zero)."""
    today = pd.Timestamp(today)
    recent = sales[(sales["day"] > today - pd.Timedelta(days=window)) & (sales["day"] <= today)]
    daily = recent.groupby("sku")["qty"].sum().reindex(stock.index, fill_value=0) / window
    left = (stock / daily.where(daily > 0)).round(1)               # nothing sold: we cannot say, so it stays missing
    return pd.DataFrame({"stock": stock, "daily": daily.round(2), "days_left": left}).sort_values("days_left")

sales = pd.DataFrame({"sku": ["P1", "P1", "P2", "P1"], "qty": [14, 14, 7, 99],
                      "day": pd.to_datetime(["2027-01-20", "2027-01-28", "2027-01-30", "2026-11-01"])})
print(days_left(sales, pd.Series({"P1": 10, "P2": 30, "P3": 5}), "2027-01-31"))`)
  ],
  words: [
    W('time window', 'نافذة زمنية: آخر عدد من الأيام، لا من الصفوف', 'a stretch of time that moves with each row', 'A time window of seven days may hold only two rows.'),
    W('to fill forward', 'يملأ الناقص بآخر قيمة قبله', 'to put the last known value into the missing places', 'We fill forward the price, but never the sales.'),
    W('dry spell', 'فترة متتالية لا يحدث فيها شيء', 'a stretch of days on which nothing happens', 'The longest dry spell of the shop was four days.'),
    W('visit gap', 'مدة بلا حركة تبدأ بعدها زيارة جديدة', 'a quiet time after which a new visit begins', 'We chose a visit gap of thirty minutes.'),
    W('cohort', 'فوج: مجموعة بدأت في الوقت نفسه', 'a group that began at the same time', 'The February cohort came back more often than the January one.'),
    W('retention', 'الاحتفاظ: نسبة من بقي أو عاد', 'the share of people who stay or come back', 'Retention in the second month went from 30% to 41%.')
  ],
  read: [
    R('pandas: Windowing operations', 'https://pandas.pydata.org/docs/user_guide/window.html', 'اقرأ Overview وRolling window، وخاصة closed وmin_periods.', 'Read the overview and the rolling window, above all closed and min_periods.'),
    R('pandas: Time series', 'https://pandas.pydata.org/docs/user_guide/timeseries.html', 'مرجع كبير. اقرأ منه أسماء الفترات (offset aliases) فقط الآن.', 'It is a large reference. For now, read only the names of the periods (offset aliases).')
  ],
  challenge: B('اصنع «صحة الفروع»: صف لكل فرع، فيه متوسطه اليومي في آخر 28 يوماً، ومقارنته بالـ 28 التي قبلها، وأطول فترة بلا بيع، وآخر يوم وصل فيه ملفه. رتبه بحيث يكون أول سطر هو الفرع الذي يجب أن تتصل به اليوم. ما القاعدة التي اخترتها للترتيب، ولماذا؟',
    'Make the “health of the shops”: a row for each shop with its daily mean in the last 28 days, compared with the 28 before them, its longest time without a sale, and the last day on which its file arrived. Sort it so that the first line is the shop to call today. Which rule did you choose for the order, and why?'),
  quiz: [
    Q(B('في الجدول بيع يوم 1 ويوم 5 ويوم 20 فقط. ماذا يجمع `rolling(3).sum()` عند يوم 20؟', 'The table has sales on the 1st, the 5th and the 20th only. What does a `rolling(3).sum()` add up on the 20th?'), [B('الثلاثة كلها', 'All three of them'), B('يوم 20 وحده', 'The 20th alone'), B('يوم 5 ويوم 20', 'The 5th and the 20th'), B('آخر ثلاثة أيام', 'The last three days')],
      B('تعد الصفوف لا الأيام. و`"3D"` كانت تعطي يوم 20 وحده.', 'It counts rows, and not days. A `"3D"` would give the 20th alone.'), 'import pandas as pd\ns = pd.Series([1, 10, 100], index=pd.to_datetime(["2027-01-01", "2027-01-05", "2027-01-20"]))\nprint("All three of them" if s.rolling(3).sum().iloc[-1] == 111 and s.rolling("3D").sum().iloc[-1] == 100 else "no")'),
    Q(B('يومان فيهما بيع في آخر سبعة: 70 و140. ماذا يعطي `rolling("7D").mean()` عند الثاني؟', 'Two of the last seven days had a sale: 70 and 140. What does a `rolling("7D").mean()` give at the second one?'), ['105', '30', '210', '70'],
      B('يقسم على الصفوف الموجودة، وهي اثنان. والمتوسط اليومي الحقيقي 210 على 7، أي 30.', 'It divides by the rows that are there, which are two. The true mean for each day is 210 by 7, which is 30.'), 'import pandas as pd\ns = pd.Series([70, 140], index=pd.to_datetime(["2027-01-01", "2027-01-04"]))\nprint(int(s.rolling("7D").mean().iloc[-1]))'),
    Q(B('تريد أن تعرف: هل اليوم أعلى من المعتاد؟ أي نافذة تقارن بها؟', 'You want to know: is today above the usual? Which window do you compare with?'), [B('السبعة التي قبله، بلا اليوم', 'The seven before it, without today'), B('السبعة التي آخرها اليوم', 'The seven that end with today'), B('ثلاثة قبله وثلاثة بعده', 'Three before it and three after it'), B('كل الأيام من أول الملف', 'All of the days since the start')],
      B('إن دخل اليوم في المتوسط رفعه معه، فيبدو أقل غرابة مما هو.', 'If today is in the mean, it pulls it up, and looks less strange than it is.')),
    Q(B('عمود المخزون فيه أيام ناقصة. بماذا تملؤها؟', 'The column of the stock has missing days. What do you fill in?'), [B('آخر قيمة معروفة', 'The last known value'), B('صفراً', 'A zero'), B('متوسط العمود', 'The mean of the column'), B('القيمة التالية', 'The next value')],
      B('المخزون يبقى كما هو حتى يتغير. والصفر يقول إن المستودع فرغ.', 'Stock stays as it is until it changes. A zero says that the store is empty.')),
    Q(B('ما الذي تفعله `x.ne(x.shift()).cumsum()`؟', 'What does `x.ne(x.shift()).cumsum()` do?'), [B('ترقّم الفترات المتتالية المتساوية', 'It numbers the stretches of equal values'), B('تعد القيم المختلفة في العمود', 'It counts the different values'), B('تجمع الفروق بين كل قيمتين', 'It adds up the differences'), B('تحذف القيم المكررة المتتالية', 'It drops values that repeat')],
      B('كل تغيّر يزيد الرقم واحداً، فتأخذ كل فترة رقمها. ثم groupby عليه.', 'Each change raises the number by one, so each stretch gets its own. Then you group by it.'), 'import pandas as pd\nx = pd.Series([0, 0, 5, 0])\nprint("It numbers the stretches of equal values" if x.ne(x.shift()).cumsum().tolist() == [1, 1, 2, 3] else "no")'),
    Q(B('في آخر مارس: ما الذي يُكتب لفوج مارس في عمود «الشهر الثاني»؟', 'At the end of March: what is written for the cohort of March in the column “second month”?'), [B('يُترك فارغاً', 'It is left empty'), B('صفر بالمئة', 'Zero per cent'), B('نسبة فوج فبراير', 'The share of February'), B('مئة بالمئة', 'A hundred per cent')],
      B('ذلك الشهر لم يأت بعد. والصفر يقول إن أحداً لم يعد، وهذا غير صحيح.', 'That month has not come yet. A zero says that nobody came back, which is not true.')),
    T(B('أكمل: نافذة لا يدخل فيها اليوم الحالي: ‏`df.rolling("7D", on="day", closed="____")`', 'Complete a window that leaves out the current day: `df.rolling("7D", on="day", closed="____")`'), ['left'], B('ومع عدد من الصفوف: shift(1) قبل rolling تعطي المعنى نفسه.', 'With a number of rows, a shift(1) before the rolling means the same.')),
    T(B('أكمل: املأ الناقص بآخر قيمة قبله: ‏`price.____()`', 'Complete it: fill the missing ones with the last value before them: `price.____()`'), ['ffill'], B('ومعها limit كي لا تبقى قيمة قديمة إلى الأبد.', 'With a limit, so that an old value does not live on for ever.')),
    O(B('رتّب خطوات عد الزيارات.', 'Put the steps of counting visits in order.'), [B('رتّب بالزائر ثم الوقت', 'Sort by visitor, and then by time'), B('الفرق عن الحركة السابقة لكل زائر', 'The gap to the last move, for each visitor'), B('علّم ما زاد على 30 دقيقة أو بلا سابق', 'Mark what is above 30 minutes, or has none before it'), B('`cumsum` على العلامات', 'A `cumsum` of the marks'), B('`groupby` على رقم الزيارة', 'A `groupby` on the number of the visit')],
      B('علامة، ثم جمع متراكم، ثم تجميع. والفكرة نفسها لكل «كم مرة متتالية».', 'A mark, a running sum, and a group. It is the same idea for each “how many in a row”.'))
  ]
};
