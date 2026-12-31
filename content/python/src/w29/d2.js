// Python week 29, day 2 — tables of different shapes that have to meet: lists inside cells, two levels of headings, a price that changes with time, from–to tables, and the fan-out that doubles a total.
// Checked 2026-12-30 with Python 3.14.10 and pandas 3.0.6 here, and with pandas 3.0.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('جداول لا يشبه بعضها بعضاً', 'Tables that do not look alike'),
  goal: B('تجمع جداول بأشكال مختلفة دون أن يتغير المجموع: قوائم داخل الخلايا، وعناوين بمستويين، وسعر يتغير مع الزمن، وفترات لها بداية ونهاية.',
    'You bring tables of different shapes together without changing the total: lists inside cells, headings on two levels, a price that changes with time, and periods that have a start and an end.'),
  learn: [
    L(B('قائمة داخل خلية', 'A list inside a cell'),
      B('تأتي من النماذج والـ API: طلب واحد فيه `"gift, urgent"`، أو قائمة أصناف. لا تستطيع أن تجمع أو تدمج على خلية كهذه. **`explode`** تعطي كل عنصر صفاً:\n\n```\ndf.assign(tag=df["tags"].str.split(", ")).explode("tag")\n```\n\nوما بقي من الصف **يتكرر** مع كل عنصر. وهنا ينتبه المحترف لأمرين:\n\n1. **المبلغ يتكرر أيضاً.** طلب بـ 300 له وسمان صار صفين، ومجموع العمود 600. بعد `explode` لا تجمع مبلغ الطلب إلا بعد `drop_duplicates("order")`.\n2. **اسم الصف يتكرر.** فـ `loc[0]` تعطي صفين. اكتب `ignore_index=True`.\n\nقائمة فارغة تعطي صفاً واحداً فيه `NaN`، فلا يضيع الطلب. وهذا ما تريده غالباً.\n\n**ومن JSON مباشرة** توجد `pd.json_normalize`:\n\n- `pd.json_normalize(orders)` تفتح القواميس الداخلية أعمدة: `customer.name`.\n- `pd.json_normalize(orders, record_path="lines", meta=["id"])` تعطي صفاً لكل بند.\n\n**لكن انتبه:** مع `record_path` الطلب الذي قائمة بنوده فارغة **يختفي**، بخلاف `explode`. فقارن عدد الطلبات دائماً: `lines["id"].nunique()` مع `len(orders)`.\n\nوالعكس، من صفوف إلى نص واحد: `df.groupby("order")["tag"].agg(", ".join)`.',
        'They come from forms and from APIs: one order has `"gift, urgent"` in it, or a list of items. You cannot add up or merge on a cell like that. **`explode`** gives a row to each element:\n\n```\ndf.assign(tag=df["tags"].str.split(", ")).explode("tag")\n```\n\nThe rest of the row is **repeated** with each element. A professional watches two things here:\n\n1. **The amount is repeated too.** An order of 300 with two tags is now two rows, and the column adds up to 600. After an `explode`, add up the amount of the order only after a `drop_duplicates("order")`.\n2. **The name of the row is repeated.** So `loc[0]` gives two rows. Write `ignore_index=True`.\n\nAn empty list gives one row with a `NaN`, so the order is not lost. That is mostly what you want.\n\n**Straight from JSON** there is `pd.json_normalize`:\n\n- `pd.json_normalize(orders)` opens the inner dictionaries into columns: `customer.name`.\n- `pd.json_normalize(orders, record_path="lines", meta=["id"])` gives a row for each line.\n\n**But watch out:** with a `record_path`, an order whose list of lines is empty **vanishes**, unlike with `explode`. So always compare the number of orders: `lines["id"].nunique()` with `len(orders)`.\n\nThe other way, from rows to one text: `df.groupby("order")["tag"].agg(", ".join)`.'),
      `import pandas as pd

orders = pd.DataFrame({"order": [1, 2, 3], "total": [300, 100, 50], "tags": ["gift, urgent", "urgent", ""]})
tags = orders.assign(tag=orders["tags"].str.split(", ")).explode("tag", ignore_index=True).drop(columns="tags")
print(tags)
print("true total:", orders["total"].sum(), "| after explode:", tags["total"].sum(), "| each order once:", tags.drop_duplicates("order")["total"].sum())
print(tags.groupby("tag")["total"].agg(["size", "sum"]).drop(""))

answer = [{"id": 1, "customer": {"name": "Sara", "city": "Abha"}, "lines": [{"sku": "P1", "qty": 2}, {"sku": "P2", "qty": 1}]},
          {"id": 2, "customer": {"name": "Omar"}, "lines": []}]
lines = pd.json_normalize(answer, record_path="lines", meta=["id", ["customer", "name"]])
print(lines)
print("orders in:", len(answer), "| orders out:", lines["id"].nunique())
print(pd.DataFrame(answer).explode("lines")["id"].nunique(), "with explode")`,
      B('«مبيعات كل وسم» جُمعت في سطر أخير اسمه «المجموع». كان أكبر من مبيعات الشركة بأربعين بالمئة، لأن الطلب الواحد له أكثر من وسم.', '“Sales by tag” got a last line called “total”. It was forty per cent above the sales of the company, as one order has more than one tag.'), { run: 1 }),
    L(B('عناوين بمستويين', 'Headings on two levels'),
      B('`groupby` بعمودين يعطي جدولاً أسماء صفوفه **أزواج**: `("Riyadh", "2027-01")`. اسمه **MultiIndex**. مفيد، لكنه يربك من لا يعرفه.\n\n- **`unstack("month")`** ينقل مستوى من الصفوف إلى الأعمدة: من طويل إلى عريض. و`stack()` بالعكس.\n- `g.loc["Riyadh"]` كل ما تحتها. و`g.loc[("Riyadh", "2027-01")]` صف واحد. و`g.xs("2027-01", level="month")` كل المدن في شهر واحد.\n- **`reset_index()`** يعيدها أعمدة عادية. وهذا ما أفعله في تسع مرات من عشر.\n\nوإن حسبت أكثر من رقم ثم نقلت الشهر، صارت **الأعمدة** بمستويين: `("sum", "2027-01")`. لا يقبلها Excel جيداً ولا قاعدة البيانات. سطّحها:\n\n```\nwide.columns = [f"{number}_{month}" for number, month in wide.columns]\n```\n\n**`pivot` أم `pivot_table`؟** الأولى تنقل فقط، وترفض إن وجدت قيمتين لخلية واحدة: `Index contains duplicate entries, cannot reshape`. والثانية تجمعهما بـ `aggfunc`. فإن كنت **تتوقع** قيمة واحدة فاستعمل `pivot`: رفضها فحص مجاني.\n\nمثالها المعتاد نموذج إلكتروني يحفظ كل جواب في صف: رقم النموذج، والسؤال، والجواب. `pivot(index="form", columns="question", values="answer")` تعطيك جدولاً يقرؤه إنسان.',
        'A `groupby` with two columns gives a table whose rows are named by **pairs**: `("Riyadh", "2027-01")`. This is a **MultiIndex**. It is useful, and it confuses those who do not know it.\n\n- **`unstack("month")`** moves a level from the rows to the columns: from long to wide. `stack()` goes the other way.\n- `g.loc["Riyadh"]` is all that is below it, `g.loc[("Riyadh", "2027-01")]` is one row, and `g.xs("2027-01", level="month")` is all of the cities in one month.\n- **`reset_index()`** turns them back into plain columns. That is what you will want nine times out of ten.\n\nIf you worked out more than one number, and then moved the month, it is the **columns** that have two levels: `("sum", "2027-01")`. Neither Excel nor a database likes that. Make them flat:\n\n```\nwide.columns = [f"{number}_{month}" for number, month in wide.columns]\n```\n\n**`pivot` or `pivot_table`?** The first one only moves, and refuses if there are two values for one cell: `Index contains duplicate entries, cannot reshape`. The second one puts them together with its `aggfunc`. So if you **expect** one value, use `pivot`: its refusal is a free check.\n\nThe usual example is a web form that keeps each answer in a row: the number of the form, the question, and the answer. A `pivot(index="form", columns="question", values="answer")` gives you a table that a person can read.'),
      `import pandas as pd

df = pd.DataFrame({"city": ["Riyadh", "Riyadh", "Abha", "Abha", "Abha"],
                   "month": ["2027-01", "2027-02", "2027-01", "2027-01", "2027-02"], "total": [10, 20, 30, 40, 50]})
g = df.groupby(["city", "month"])["total"].agg(["sum", "size"])
print(g)
print(g.loc[("Abha", "2027-01"), "sum"], "|", g.xs("2027-02", level="month")["sum"].to_dict())

wide = g.unstack("month", fill_value=0)
print(wide.columns.tolist())
wide.columns = [f"{number}_{month}" for number, month in wide.columns]
print(wide.reset_index())

answers = pd.DataFrame({"form": [1, 1, 2, 2, 2], "question": ["name", "city", "name", "city", "city"],
                        "answer": ["Sara", "Abha", "Omar", "Taif", "Jeddah"]})
try:
    answers.pivot(index="form", columns="question", values="answer")
except ValueError as error:
    print("ValueError:", error)
last = answers.drop_duplicates(["form", "question"], keep="last")
print(last.pivot(index="form", columns="question", values="answer").rename_axis(columns=None).reset_index())`,
      B('`pivot_table(aggfunc="first")` لأن `pivot` «لا تعمل». أسكتت الخطأ، وأخذت أول جواب. من صحّح مدينته في النموذج بقيت مدينته القديمة.', 'A `pivot_table(aggfunc="first")`, as `pivot` “did not work”. The error went quiet, and the first answer was taken. Whoever had corrected the city in the form kept the old one.'), { run: 1 }),
    L(B('السعر الذي كان يومها', 'The price as it was on that day'),
      B('جدول الأسعار فيه لكل صنف عدة أسطر، كل سطر من تاريخ. والطلب له يوم. فأي سعر له؟ **آخر سعر بدأ في ذلك اليوم أو قبله.** الدمج العادي لا يعرف «آخر»، و`merge_asof` هذا عملها:\n\n```\npd.merge_asof(orders.sort_values("day"), prices.sort_values("since"),\n              left_on="day", right_on="since", by="sku")\n```\n\n- **`by`** ما يجب أن يتساوى: الصنف.\n- `left_on` و`right_on` الزمن. ويجب أن يكون **كل جدول مرتباً به كله**، لا داخل كل صنف. وإلا: `left keys must be sorted`.\n- صف واحد يخرج لكل طلب دائماً. فلا يتكرر شيء.\n- طلب قبل أول سعر يخرج بـ `NaN`. لا تملأه بأقدم سعر دون أن تسأل.\n\n**خياران مهمان:**\n\n- `tolerance=pd.Timedelta("90D")`: لا تقبل سعراً أقدم من هذا.\n- `direction="nearest"` أو `"forward"`: الأقرب، أو التالي. واترك الافتراضي في الأسعار: الأقرب قد يكون سعر الغد.\n\nوالفكرة نفسها في: سعر الصرف يوم الفاتورة، وراتب الموظف يوم الإجازة، وآخر قراءة قبل العطل، والمندوب المسؤول عن العميل وقت البيع.\n\n**وعلى من تقع المسؤولية؟** إن كان السعر محفوظاً في الطلب نفسه فاستعمله. هذا الدمج لمن لا يملك ذلك، أو ليراجع ما هو محفوظ.',
        'The price table has several lines for each item, and each line counts from a date. The order has a day. Which price is its own? **The last one that began on that day or before it.** An ordinary merge does not know “last”, and this is what `merge_asof` is for:\n\n```\npd.merge_asof(orders.sort_values("day"), prices.sort_values("since"),\n              left_on="day", right_on="since", by="sku")\n```\n\n- **`by`** is what has to be equal: the item.\n- `left_on` and `right_on` are the time. **Each table has to be sorted by it as a whole**, and not inside each item. If not: `left keys must be sorted`.\n- One row always comes out for each order, so nothing is doubled.\n- An order from before the first price comes out with a `NaN`. Do not fill it with the oldest price without asking.\n\n**Two options that matter:**\n\n- `tolerance=pd.Timedelta("90D")`: do not take a price that is older than this.\n- `direction="nearest"` or `"forward"`: the nearest, or the next one. For prices leave the default: the nearest may be the price of tomorrow.\n\nIt is the same idea for the exchange rate on the day of the invoice, the salary on the day of the leave, the last reading before the fault, and the agent who looked after the customer at the time of the sale.\n\n**And who is responsible?** If the price is kept in the order itself, use that. This merge is for those who do not have it, or who want to check what is kept.'),
      `import pandas as pd

prices = pd.DataFrame({"sku": ["P1", "P1", "P2", "P1"], "price": [10, 12, 30, 15],
                       "since": pd.to_datetime(["2027-01-01", "2027-02-10", "2027-01-01", "2027-03-01"])})
orders = pd.DataFrame({"order": [1, 2, 3, 4, 5], "sku": ["P1", "P2", "P1", "P1", "P1"],
                       "day": pd.to_datetime(["2027-01-05", "2027-02-01", "2027-02-10", "2026-12-30", "2027-02-09"])})

plain = orders.merge(prices, on="sku", how="left")
print("an ordinary merge:", len(orders), "orders became", len(plain), "rows")

try:
    pd.merge_asof(orders, prices, left_on="day", right_on="since", by="sku")
except ValueError as error:
    print("ValueError:", error)

priced = pd.merge_asof(orders.sort_values("day"), prices.sort_values("since"),
                       left_on="day", right_on="since", by="sku")
print(priced.sort_values("order").to_string(index=False))
print("no price yet:", priced.loc[priced["price"].isna(), "order"].tolist())`,
      B('فواتير العام الماضي حُسبت ثانية بسعر اليوم: `drop_duplicates("sku", keep="last")` ثم دمج عادي. ظهر «ربح ضائع» بنصف مليون لم يكن موجوداً.', 'Last year’s invoices were worked out again with today’s price: a `drop_duplicates("sku", keep="last")`, and then an ordinary merge. It showed half a million of “lost profit” that had never been there.'), { run: 1 }),
    L(B('من تاريخ إلى تاريخ', 'From a date to a date'),
      B('جدول عروض فيه بداية ونهاية. أي طلب وقع داخل عرض؟ لا يوجد شرط تساوٍ، بل شرطان: بعد البداية، وقبل النهاية.\n\n**إن كانت الفترات قليلة**، ضع كل طلب مع كل عرض ثم خذ ما يصح:\n\n```\nboth = orders.merge(offers, how="cross")\nhit = both[(both["day"] >= both["start"]) & (both["day"] < both["end"])]\n```\n\nعشرة آلاف طلب مع ثلاثين عرضاً: ثلاثمئة ألف صف، وهذا سهل. ومع عشرة آلاف عرض: مئة مليون، وتسقط الذاكرة. **احسب الضرب قبل أن تضغط Enter.** والأفضل للكبير: `merge_asof` على البداية، ثم احذف ما تجاوز النهاية. أو SQL، وستراه في اليوم الخامس.\n\n**النهاية لا تدخل** (`< end`)، كما تعلمت في الأسبوع 20. وإلا وقع يوم الحد في عرضين.\n\n**وهل تتداخل الفترات نفسها؟** غرفة محجوزة لاثنين، وعقدان لموظف واحد، وسعران لصنف في اليوم نفسه. رتّب بالبداية، وانظر إلى نهاية ما قبله في المجموعة نفسها:\n\n```\nr = r.sort_values(["room", "start"])\nbefore = r.groupby("room")["end"].cummax().groupby(r["room"]).shift()\nclash = r[r["start"] < before]\n```\n\nلماذا `cummax` وليس `shift` وحدها؟ لأن حجزاً طويلاً قد يغطي اثنين بعده، والسابق مباشرة ليس الأبعد نهاية. الخطأ مع `shift` وحدها يظهر في صف واحد من ألف، ولهذا لا يكتشفه أحد.\n\n**اسأل دائماً:** ماذا لو كانت النهاية ناقصة؟ معناها غالباً «ما زال مستمراً». املأها بتاريخ بعيد في العمود الذي تقارن به فقط.',
        'A table of offers has a start and an end. Which orders fell into an offer? There is nothing to be equal here, but two conditions: after the start, and before the end.\n\n**If there are only a few periods**, put each order next to each offer, and take what is true:\n\n```\nboth = orders.merge(offers, how="cross")\nhit = both[(both["day"] >= both["start"]) & (both["day"] < both["end"])]\n```\n\nTen thousand orders with thirty offers are three hundred thousand rows, which is easy. With ten thousand offers it is a hundred million, and the memory is gone. **Multiply before you press Enter.** For large ones it is better to use a `merge_asof` on the start, and then drop what is beyond the end. Or SQL, which you will see on day five.\n\n**The end is not a part of it** (`< end`), as you learned in week 20. If it were, the day on the border would be in two offers.\n\n**Do the periods themselves overlap?** One room is booked for two people, one employee has two contracts, one item has two prices on the same day. Sort by the start, and look at the end of what came before it in the same group:\n\n```\nr = r.sort_values(["room", "start"])\nbefore = r.groupby("room")["end"].cummax().groupby(r["room"]).shift()\nclash = r[r["start"] < before]\n```\n\nWhy a `cummax`, and not only a `shift`? Because a long booking may cover two that come after it, and the one directly before is not the one that ends last. With a `shift` alone, the mistake shows in one row out of a thousand, and that is why nobody finds it.\n\n**Always ask:** what if the end is missing? It mostly means “still going on”. Fill it with a date far away, only in the column that you compare with.'),
      `import pandas as pd

orders = pd.DataFrame({"order": [1, 2, 3, 4], "day": pd.to_datetime(["2027-02-07", "2027-02-08", "2027-03-09", "2027-03-20"])})
offers = pd.DataFrame({"offer": ["RAMADAN", "EID"], "start": pd.to_datetime(["2027-02-08", "2027-03-09"]),
                       "end": pd.to_datetime(["2027-03-09", "2027-03-20"])})
both = orders.merge(offers, how="cross")
hit = both[(both["day"] >= both["start"]) & (both["day"] < both["end"])]
print(len(both), "pairs,", len(hit), "fit")
print(orders.merge(hit[["order", "offer"]], on="order", how="left", validate="one_to_one"))

r = pd.DataFrame({"room": [1, 1, 1, 2], "guest": ["Sara", "Omar", "Huda", "Ali"],
                  "start": pd.to_datetime(["2027-01-01", "2027-01-03", "2027-01-06", "2027-01-02"]),
                  "end": pd.to_datetime(["2027-01-10", "2027-01-05", "2027-01-08", "2027-01-04"])})
r = r.sort_values(["room", "start"])
only_shift = r.groupby("room")["end"].shift()
furthest = r.groupby("room")["end"].cummax().groupby(r["room"]).shift()
print("shift alone:", r.loc[r["start"] < only_shift, "guest"].tolist())
print("with cummax:", r.loc[r["start"] < furthest, "guest"].tolist())`,
      B('عرضان لهما اليوم نفسه حداً: `<=` في الجهتين. طلبات ذلك اليوم ظهرت مرتين، وخصمها أيضاً.', 'Two offers met on the same day, with a `<=` on both sides. The orders of that day showed up twice, and so did their discount.'), { run: 1 }),
    L(B('صف لكل ماذا؟', 'One row for each what?'),
      B('اسأل هذا السؤال عن كل جدول قبل أن تدمجه. جوابه اسمه **الدرجة** (grain):\n\n- المبيعات: صف لكل **طلب**.\n- الأهداف: صف لكل **مدينة وشهر**.\n- العملاء: صف لكل **عميل**.\n\nدمج المبيعات بالأهداف على المدينة وحدها يعطي كل طلب بعدد شهور مدينته. اسمه **التفرع** (fan-out)، وهو السبب الأول لتقرير مجموعه أكبر من الحقيقة. ولا خطأ يظهر.\n\n**القاعدة:** اجمع كل جدول حتى تتساوى الدرجة، **ثم** ادمج، واحداً لواحد:\n\n```\nsales = orders.groupby(["city", "month"], as_index=False).agg(sales=("total", "sum"))\nreport = targets.merge(sales, on=["city", "month"], how="outer", validate="one_to_one")\n```\n\nو`how="outer"` لأن السؤال له جهتان: مدينة لها هدف ولم تبع شيئاً، ومدينة باعت وليس لها هدف. وكلاهما يهم المدير.\n\n**والخطأ التوأم:** طلب له بنود، وله أيضاً دفعات. دمجت الثلاثة معاً؟ طلب من 3 بنود ودفعتين يصير 6 صفوف، والبنود تُعد مرتين، والدفعات ثلاثاً. اجمع البنود لكل طلب، واجمع الدفعات لكل طلب، ثم ادمج.\n\n**كيف تكشفه في تقرير ليس لك؟** سطر واحد يكفي لكل جدول:\n\n```\ndf.duplicated(["city", "month"]).any()      # هل المفتاح يحدد صفاً واحداً؟\n```\n\nواكتب الدرجة في أول سطر من كل دالة تعيد جدولاً: `"""One row for each city and month."""`. أنفع تعليق في كود البيانات كله.',
        'Ask this about each table before you merge it. The answer is called its **grain**:\n\n- Sales: one row for each **order**.\n- Targets: one row for each **city and month**.\n- Customers: one row for each **customer**.\n\nIf you merge the sales with the targets on the city alone, each order comes out as many times as its city has months. This is a **fan-out**, and it is the first reason for a report whose total is above the truth. No error shows.\n\n**The rule:** sum up each table until the grain is the same, and **then** merge, one to one:\n\n```\nsales = orders.groupby(["city", "month"], as_index=False).agg(sales=("total", "sum"))\nreport = targets.merge(sales, on=["city", "month"], how="outer", validate="one_to_one")\n```\n\nIt is `how="outer"` because the question has two sides: a city that has a target and sold nothing, and a city that sold and has no target. The manager wants to know about both.\n\n**Its twin:** an order has lines, and it has payments too. Did you merge all three? An order with 3 lines and 2 payments becomes 6 rows, its lines are counted twice, and its payments three times. Sum up the lines for each order, sum up the payments for each order, and then merge.\n\n**How do you find it in a report that is not yours?** One line for each table is enough:\n\n```\ndf.duplicated(["city", "month"]).any()      # does the key point at one row?\n```\n\nAnd write the grain into the first line of each function that returns a table: `"""One row for each city and month."""`. It is the most useful comment in all of the code about data.'),
      `import pandas as pd

orders = pd.DataFrame({"city": ["Riyadh", "Riyadh", "Jeddah", "Taif"], "month": ["2027-01", "2027-02", "2027-01", "2027-01"], "total": [100, 200, 300, 40]})
targets = pd.DataFrame({"city": ["Riyadh", "Riyadh", "Jeddah", "Abha"], "month": ["2027-01", "2027-02", "2027-01", "2027-01"], "target": [150, 150, 200, 90]})

wrong = orders.merge(targets, on="city")
print("true sales:", orders["total"].sum(), "| after the fan-out:", wrong["total"].sum())
print("does the city point at one row?", not targets.duplicated("city").any())
print("city and month?", not targets.duplicated(["city", "month"]).any())

def by_city_month(df):
    """One row for each city and month."""
    return df.groupby(["city", "month"], as_index=False).agg(sales=("total", "sum"))

report = targets.merge(by_city_month(orders), on=["city", "month"], how="outer", validate="one_to_one", indicator="side")
report["reached"] = (report["sales"] / report["target"]).round(2)
print(report)
print("sales in the report:", int(report["sales"].sum()))`,
      B('بعد الدمج جاء المجموع مضاعفاً، فأضاف أحدهم `drop_duplicates()`. نقص المجموع قليلاً عن الصواب، لأن طلبين متشابهين حقيقيين ذهبا. رقم خطأ قريب من الصواب أسوأ من رقم مضاعف.', 'After the merge the total was double, so somebody added a `drop_duplicates()`. Now the total was a little below the truth, as two real orders that looked the same were gone. A wrong number near the truth is worse than one that is double.'), { run: 1 })
  ],
  practice: [
    P('خذ عموداً فيه قيم تفصلها فاصلة من ملف عندك، واعرف كم مرة جاء كل عنصر.', 'Take a column with values parted by commas from a file of yours, and find out how often each element is there.', '`split` ثم `explode` ثم `value_counts`. جرّب `str.strip()` قبل العد.', 'A `split`, an `explode`, and then a `value_counts`. Try a `str.strip()` before you count.'),
    P('اجعل `groupby` بعمودين، واطبعه، ثم اطبعه بعد `unstack()`، ثم بعد `reset_index()`.', 'Make a `groupby` with two columns. Print it, print it after an `unstack()`, and then after a `reset_index()`.', 'الأرقام نفسها في ثلاثة أشكال. أيها ترسله إلى زميل؟', 'The same numbers in three shapes. Which one do you send to a colleague?'),
    P('اكتب جدول سعر صرف من ثلاثة أسطر بتواريخ، وخمس فواتير، وأعط كل فاتورة سعر يومها.', 'Write a table of exchange rates with three dated lines, and five invoices, and give each invoice the rate of its day.', 'فاتورة قبل أول سعر تخرج بـ `NaN`. ماذا تفعل بها؟', 'An invoice from before the first rate comes out with a `NaN`. What do you do with it?'),
    P('اضرب عدد صفوف أكبر جدولين عندك. كم صفاً يعطي `how="cross"`؟', 'Multiply the rows of the two largest tables that you have. How many rows would `how="cross"` give?', 'إن زاد على بضعة ملايين فلا تجربه. عشرون مليون صف بخمسة أعمدة نحو 800 ميجابايت.', 'If it is above a few million, do not try it. Twenty million rows with five columns are about 800 megabytes.'),
    P('اكتب درجة كل جدول في آخر تقرير لك، في جملة: «صف لكل ...».', 'Write down the grain of each table in your last report, in a sentence: “one row for each …”.', 'الجدول الذي لا تستطيع أن تكمل جملته هو الذي يجب أن تفحصه.', 'The table whose sentence you cannot finish is the one to check.'),
    P('في التقرير نفسه، افحص المفتاح بـ `duplicated([...]).any()` قبل كل دمج.', 'In the same report, check the key with `duplicated([...]).any()` before each merge.', '`False` لجدول الأسماء دائماً. وإن كانت `True` فأنت أمام تفرع.', 'It is always `False` for the table that you look things up in. If it is `True`, you have a fan-out in front of you.')
  ],
  drills: [
    D(B('اكتب `tag_counts(df)`: قاموس من كل وسم إلى عدد الطلبات التي فيها. العمود `tags` نص مثل `"gift, urgent"`، وقد يكون فارغاً، وقد يتكرر الوسم في الطلب نفسه فيُعد مرة واحدة.', 'Write `tag_counts(df)`: a dictionary from each tag to the number of orders that have it. The column `tags` is a text like `"gift, urgent"`, it may be empty, and a tag that is there twice in one order counts once.'),
      `def tag_counts(df):
    return df["tags"].value_counts().to_dict()`,
      { test: `import pandas as pd
df = pd.DataFrame({"order": [1, 2, 3, 4], "tags": ["gift, urgent", "urgent,urgent", "", "gift ,new"]})
got = tag_counts(df)
assert got == {"gift": 2, "urgent": 2, "new": 1}, got` },
      [B('اقسم على `","` ثم `explode` ثم `str.strip()`.', 'Split at `","`, then `explode`, and then a `str.strip()`.'), B('`drop_duplicates(["order", "tag"])` قبل العد، واحذف الوسم الفارغ.', 'A `drop_duplicates(["order", "tag"])` before counting, and leave out the empty tag.')],
      `def tag_counts(df):
    tags = df.assign(tag=df["tags"].str.split(",")).explode("tag")
    tags["tag"] = tags["tag"].str.strip()
    tags = tags[tags["tag"] != ""].drop_duplicates(["order", "tag"])
    return tags["tag"].value_counts().to_dict()`),
    D(B('اكتب `wide(df)`: صف لكل مدينة، وعمود لكل شهر اسمه مثل `sales_2027-01`، وصفر حيث لا مبيعات. المدينة عمود عادي، ومرتبة بالحروف.', 'Write `wide(df)`: a row for each city, a column for each month with a name like `sales_2027-01`, and a zero where there are no sales. The city is a plain column, sorted by its letters.'),
      `def wide(df):
    return df.groupby(["city", "month"])["total"].sum().unstack()`,
      { test: `import pandas as pd
df = pd.DataFrame({"city": ["Taif", "Abha", "Abha"], "month": ["2027-01", "2027-02", "2027-02"], "total": [5, 7, 8]})
got = wide(df)
assert list(got.columns) == ["city", "sales_2027-01", "sales_2027-02"], list(got.columns)
assert got.to_dict("list") == {"city": ["Abha", "Taif"], "sales_2027-01": [0, 5], "sales_2027-02": [15, 0]}, got.to_dict("list")` },
      [B('`unstack(fill_value=0)` ثم `add_prefix("sales_")`.', 'An `unstack(fill_value=0)`, and then an `add_prefix("sales_")`.'), B('`reset_index()` في الآخر، كي لا يأخذ عمود المدينة البادئة.', 'The `reset_index()` comes last, or the column of the city gets the prefix too.')],
      `def wide(df):
    table = df.groupby(["city", "month"])["total"].sum().unstack(fill_value=0)
    return table.add_prefix("sales_").rename_axis(columns=None).reset_index()`),
    D(B('اكتب `price_orders(orders, prices)`: يعيد الطلبات **بترتيبها الأصلي** ومعها `price`: آخر سعر بدأ (`since`) في يوم الطلب (`day`) أو قبله لذلك `sku`.', 'Write `price_orders(orders, prices)`: it returns the orders **in their original order** with a `price`: the last one that began (`since`) on the day of the order (`day`) or before it, for that `sku`.'),
      `def price_orders(orders, prices):
    return orders.merge(prices, on="sku", how="left")`,
      { test: `import pandas as pd
prices = pd.DataFrame({"sku": ["P1", "P2", "P1"], "since": pd.to_datetime(["2027-02-01", "2027-01-01", "2027-01-01"]), "price": [12, 30, 10]})
orders = pd.DataFrame({"order": [7, 3, 9, 1], "sku": ["P1", "P1", "P2", "P1"], "day": pd.to_datetime(["2027-02-01", "2027-01-31", "2027-05-05", "2026-12-31"])})
got = price_orders(orders, prices)
assert got["order"].tolist() == [7, 3, 9, 1], "keep the order of the rows: " + str(got["order"].tolist())
assert got["price"].tolist()[:3] == [12, 10, 30] and pd.isna(got["price"].tolist()[3]), got["price"].tolist()
assert list(got.columns) == ["order", "sku", "day", "price"], list(got.columns)
assert orders["order"].tolist() == [7, 3, 9, 1]` },
      [B('احفظ المكان الأصلي في عمود قبل الترتيب، ثم رتب به في الآخر.', 'Keep the original place in a column before you sort, and sort by it at the end.'), B('`orders.assign(_at=range(len(orders))).sort_values("day")`.', '`orders.assign(_at=range(len(orders))).sort_values("day")`.')],
      `import pandas as pd

def price_orders(orders, prices):
    left = orders.assign(_at=range(len(orders))).sort_values("day")
    found = pd.merge_asof(left, prices.sort_values("since"), left_on="day", right_on="since", by="sku")
    return found.sort_values("_at", ignore_index=True).drop(columns=["_at", "since"])`),
    D(B('اكتب `clashes(bookings)`: أسماء الضيوف الذين يبدأ حجزهم (`start`) قبل أن تنتهي (`end`) حجوزات سابقة للغرفة نفسها، مرتبين بالغرفة ثم البداية. يوم الخروج يمكن أن يدخل فيه غيره.', 'Write `clashes(bookings)`: the guests whose booking begins (`start`) before earlier bookings of the same room are over (`end`), sorted by room and then by start. Somebody else may come in on the day that a guest leaves.'),
      `def clashes(bookings):
    r = bookings.sort_values(["room", "start"])
    return r.loc[r["start"] < r["end"].shift(), "guest"].tolist()`,
      { test: `import pandas as pd
day = lambda text: pd.Timestamp("2027-01-" + text)
rows = [(2, "Ali", "01", "03"), (1, "Huda", "06", "08"), (1, "Sara", "01", "10"), (1, "Omar", "03", "05"), (1, "Noor", "10", "12"), (2, "Rami", "03", "04")]
df = pd.DataFrame([(a, b, day(c), day(d)) for a, b, c, d in rows], columns=["room", "guest", "start", "end"])
got = clashes(df)
assert got == ["Omar", "Huda"], got
assert clashes(df[df["room"] == 2]) == []` },
      [B('`shift` وحدها ترى السابق مباشرة، ومن غرفة أخرى أيضاً.', 'A `shift` alone sees only the one directly before, and even that of another room.'), B('`groupby("room")["end"].cummax()` ثم `shift` داخل الغرفة نفسها.', 'A `groupby("room")["end"].cummax()`, and then a `shift` inside the same room.')],
      `def clashes(bookings):
    r = bookings.sort_values(["room", "start"])
    furthest = r.groupby("room")["end"].cummax().groupby(r["room"]).shift()
    return r.loc[r["start"] < furthest, "guest"].tolist()`),
    D(B('اكتب `summary(orders, lines, payments)`: صف لكل طلب، فيه `lines_total` مجموع `amount` في البنود، و`paid` مجموع `amount` في الدفعات، و`left` الفرق. طلب بلا دفعات: `paid` صفر. الترتيب ترتيب `orders`.', 'Write `summary(orders, lines, payments)`: a row for each order, with a `lines_total`, which is the sum of `amount` in the lines, a `paid`, which is the sum of `amount` in the payments, and a `left`, the difference. An order with no payments: `paid` is zero. The rows follow `orders`.'),
      `def summary(orders, lines, payments):
    t = orders.merge(lines, on="order").merge(payments, on="order", suffixes=("_line", "_pay"))
    g = t.groupby("order", as_index=False).agg(lines_total=("amount_line", "sum"), paid=("amount_pay", "sum"))
    return g.assign(left=g["lines_total"] - g["paid"])`,
      { test: `import pandas as pd
orders = pd.DataFrame({"order": [2, 1, 3]})
lines = pd.DataFrame({"order": [1, 1, 1, 2, 3], "amount": [10, 20, 30, 5, 8]})
pay = pd.DataFrame({"order": [1, 1, 3], "amount": [25, 25, 8]})
got = summary(orders, lines, pay)[["order", "lines_total", "paid", "left"]].to_dict("list")
assert got == {"order": [2, 1, 3], "lines_total": [5, 60, 8], "paid": [0, 50, 8], "left": [5, 10, 0]}, got` },
      [B('اجمع كل جدول وحده لكل طلب أولاً.', 'First sum up each table alone, for each order.'), B('ثم دمجان يسار واحداً لواحد، و`fillna(0)`.', 'Then two left merges, one to one, and a `fillna(0)`.')],
      `def summary(orders, lines, payments):
    a = lines.groupby("order", as_index=False).agg(lines_total=("amount", "sum"))
    b = payments.groupby("order", as_index=False).agg(paid=("amount", "sum"))
    t = (orders[["order"]].merge(a, on="order", how="left", validate="one_to_one")
         .merge(b, on="order", how="left", validate="one_to_one").fillna(0))
    return t.assign(left=t["lines_total"] - t["paid"])`)
  ],
  code: [
    C(B('ما درجة هذا الجدول؟ أصغر مفتاح يحدد صفاً واحداً', 'What is the grain of this table? The smallest key that points at one row'), `from itertools import combinations
import pandas as pd

def grain(df, most=3):
    """The smallest sets of columns that never repeat. A help for thinking, not a proof: tomorrow's rows may differ."""
    for size in range(1, most + 1):
        found = [names for names in combinations(df.columns, size) if not df.duplicated(list(names)).any()]
        if found:
            return found
    return []

targets = pd.DataFrame({"city": ["Riyadh", "Riyadh", "Abha", "Abha"], "month": ["01", "02", "01", "02"], "target": [150, 150, 90, 150]})
print(grain(targets))
print(grain(targets[["city", "target"]]), "<- whole rows repeat")`),
    C(B('سعر من فترة لها بداية ونهاية، بلا ضرب الجدولين', 'A price from a period with a start and an end, without multiplying the tables'), `import pandas as pd

def in_period(facts, periods, day, by):
    """periods has start and end (end is not a part of it; missing means: still going on), and does not overlap."""
    p = periods.sort_values([by, "start"])
    if (p["start"] < p.groupby(by)["end"].shift()).any():
        raise ValueError("the periods overlap")
    found = pd.merge_asof(facts.sort_values(day), p.sort_values("start"), left_on=day, right_on="start", by=by)
    over = found["end"].notna() & (found[day] >= found["end"])
    columns = [c for c in periods.columns if c != by]
    found[columns] = found[columns].mask(over)
    return found

D = pd.to_datetime
rent = pd.DataFrame({"shop": ["A", "A"], "start": D(["2027-01-01", "2027-03-01"]), "end": D(["2027-02-01", None]), "rent": [900, 1000]})
visits = pd.DataFrame({"shop": ["A", "A", "A"], "day": D(["2027-01-31", "2027-02-01", "2027-05-01"])})
print(in_period(visits, rent, "day", "shop")[["day", "rent"]])`)
  ],
  words: [
    W('to explode a list', 'يعطي كل عنصر في القائمة صفاً خاصاً به', 'to give each element of a list a row of its own', 'We explode the list of tags before counting them.'),
    W('MultiIndex', 'فهرس بأكثر من مستوى: اسم الصف زوج من القيم', 'an index with more than one level: a row is named by a pair', 'reset_index turns the MultiIndex back into columns.'),
    W('as-of join', 'دمج مع آخر سجل حتى ذلك الوقت', 'a join with the last record up to that time', 'An as-of join finds the price that was valid on that day.'),
    W('cross join', 'كل صف مع كل صف', 'each row with each row', 'A cross join of two large tables fills the memory.'),
    W('table grain', 'درجة الجدول: ماذا يمثل الصف الواحد فيه', 'what one row of a table stands for', 'The grain of this table is one row for each city and month.'),
    W('fan-out', 'تفرع: الصف الواحد يصير صفوفاً بعد الدمج', 'one row turning into several after a join', 'A fan-out doubled the sales of Riyadh.')
  ],
  read: [
    R('pandas: Reshaping and pivot tables', 'https://pandas.pydata.org/docs/user_guide/reshaping.html', 'اقرأ stack وunstack وexplode، وانظر إلى الرسوم أولاً.', 'Read stack, unstack and explode, and look at the pictures first.'),
    R('pandas: merge_asof', 'https://pandas.pydata.org/docs/reference/api/pandas.merge_asof.html', 'الأمثلة في آخر الصفحة، ومنها tolerance وdirection.', 'The examples at the end of the page, with tolerance and direction.')
  ],
  challenge: B('ابنِ «كشف حساب عميل» من ثلاثة جداول تصنعها: فواتير لها بنود، ودفعات، وأسعار تتغير مع الزمن. صف لكل فاتورة، ومجموع في الآخر. ثم اكتب ثلاثة فحوص تثبت أن مجموع البنود والدفعات في الكشف يساوي مجموعهما في الجداول الأصلية. أضف فاتورة بلا بنود ودفعة بلا فاتورة: أين تظهر كل واحدة؟',
    'Build an “account statement” for a customer out of three tables that you make up: invoices with lines, payments, and prices that change with time. One row for each invoice, and a total at the end. Then write three checks which prove that the lines and the payments in the statement add up to those in the original tables. Add an invoice with no lines, and a payment with no invoice: where does each of them show?'),
  quiz: [
    Q(B('طلب بـ 300 له ثلاثة وسوم. بعد `explode` على الوسوم، كم يعطي مجموع عمود المبلغ لهذا الطلب؟', 'An order of 300 has three tags. After an `explode` of the tags, what does the amount column add up to for this order?'), ['900', '300', '100', '0'],
      B('كل صف جديد يحمل المبلغ كاملاً. اجمع بعد drop_duplicates على رقم الطلب.', 'Each new row carries the whole amount. Add it up after a drop_duplicates on the order number.'), 'import pandas as pd\nprint(pd.DataFrame({"total": [300], "tag": [["a", "b", "c"]]}).explode("tag")["total"].sum())'),
    Q(B('`pivot` رفضت: `Index contains duplicate entries`. ماذا تفعل أولاً؟', '`pivot` refused: `Index contains duplicate entries`. What do you do first?'), [B('أنظر إلى الصفوف المكررة وأسأل لماذا', 'Look at the repeated rows, and ask why'), B('أستعمل `pivot_table(aggfunc="first")`', 'Use `pivot_table(aggfunc="first")`'), B('أحذف المكرر بـ `drop_duplicates()` فوراً', 'Drop them with a `drop_duplicates()` at once'), B('أستعمل `reset_index()` قبلها', 'Put a `reset_index()` before it')],
      B('الرفض خبر عن بياناتك: قيمتان لخلية واحدة. قد يكون تصحيحاً لاحقاً، أو خطأ في المفتاح.', 'The refusal is news about your data: two values for one cell. It may be a later correction, or a mistake in the key.')),
    Q(B('تريد سعر كل طلب كما كان في يومه. ما الأداة؟', 'You want the price of each order as it was on its day. What is the tool?'), ['`merge_asof` + `by="sku"`', '`merge` + `on="sku"`', '`merge` + `how="cross"`', '`concat` + `sort_values`'],
      B('تأخذ آخر سعر بدأ في ذلك اليوم أو قبله، وتعطي صفاً واحداً لكل طلب.', 'It takes the last price that began on that day or before, and gives one row for each order.')),
    Q(B('`merge_asof(..., by="sku")`: كيف يجب أن يكون الجدولان مرتبين؟', '`merge_asof(..., by="sku")`: how do both tables have to be sorted?'), [B('بالزمن كله', 'By time, all of it'), B('بالصنف ثم بالزمن', 'By item, and then by time'), B('بالصنف وحده', 'By item alone'), B('لا يهم الترتيب', 'It does not matter')],
      B('الترتيب بالصنف أولاً يجعل الزمن يرجع إلى الخلف، فترفع left keys must be sorted.', 'If the item comes first, time jumps back, and you get “left keys must be sorted”.'), 'import pandas as pd\nD = pd.to_datetime\na = pd.DataFrame({"sku": ["a", "a", "b"], "t": D(["2027-01-01", "2027-01-05", "2027-01-02"])})\nb = a.assign(v=1)\nok = lambda x, y: pd.merge_asof(x, y, on="t", by="sku")\ntry:\n    ok(a, b); print("no")\nexcept ValueError:\n    ok(a.sort_values("t"), b.sort_values("t")); print("By time, all of it")'),
    Q(B('20 ألف طلب و500 عرض مع `how="cross"`. كم صفاً يُصنع قبل الفلتر؟', '20 thousand orders and 500 offers with `how="cross"`. How many rows are made before the filter?'), [B('عشرة ملايين', 'Ten million'), B('عشرون ألفاً وخمسمئة', 'Twenty thousand five hundred'), B('مليون', 'One million'), B('عشرون ألفاً', 'Twenty thousand')],
      B('كل طلب مع كل عرض: 20,000 × 500. احسبها قبل أن تشغّل.', 'Each order with each offer: 20,000 × 500. Work it out before you run it.'), 'print("Ten million" if 20_000 * 500 == 10_000_000 else "no")'),
    Q(B('المبيعات صف لكل طلب، والأهداف صف لكل مدينة وشهر. ما الخطوة الأولى قبل الدمج؟', 'Sales have a row for each order, and targets a row for each city and month. What is the first step before the merge?'), [B('أجمع المبيعات لكل مدينة وشهر', 'Sum up the sales by city and month'), B('أدمج على المدينة ثم أحذف المكرر', 'Merge on the city, then drop what repeats'), B('أقسم الهدف على عدد الطلبات', 'Divide the target by the orders'), B('أكرر الهدف لكل طلب في المدينة', 'Repeat the target for each order')],
      B('حين تتساوى الدرجة يصير الدمج واحداً لواحد، ولا يتغير أي مجموع.', 'Once the grain is the same, the merge is one to one, and no total changes.')),
    T(B('أكمل: الدالة التي تعطي كل عنصر في قائمة الخلية صفاً: ‏`df.____("tags")`', 'Complete the function that gives each element of the list in a cell its own row: `df.____("tags")`'), ['explode'], B('والقائمة الفارغة تعطي صفاً واحداً فيه NaN، فلا يضيع الأصل.', 'An empty list gives one row with a NaN, so the original is not lost.')),
    T(B('أكمل: انقل الشهر من أسماء الصفوف إلى الأعمدة: ‏`g.____("month")`', 'Complete it: move the month from the names of the rows to the columns: `g.____("month")`'), ['unstack'], B('من طويل إلى عريض. و stack بالعكس، من الأعمدة إلى الصفوف.', 'From long to wide. A stack goes the other way, from columns to rows.')),
    O(B('رتّب خطوات البحث عن سبب مجموع أكبر من الحقيقة.', 'Put the steps of looking for the reason behind a total that is too large in order.'), [B('احسب المجموع من الجدول الأصلي وحده', 'Work out the total from the original table alone'), B('قارنه بعد كل دمج لتعرف أين زاد', 'Compare it after each merge, to see where it grew'), B('افحص مفتاح الجدول الثاني بـ `duplicated`', 'Check the key of the second table with `duplicated`'), B('اجمعه إلى الدرجة المطلوبة وادمج ثانية', 'Sum it up to the right grain, and merge again')],
      B('اعرف الحقيقة، ثم أين، ثم لماذا، ثم أصلح. ولا تبدأ بـ drop_duplicates.', 'Know the truth, then where, then why, and then repair it. Do not begin with a drop_duplicates.'))
  ]
};
