// Python week 19, day 3 — cleaning: missing values, wrong types, repeated rows, one name in many spellings, strange values, and a cleaning function with a log.
// Checked 2026-12-30 on Python 3.14 with pandas 3.0.6.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تنظيف البيانات', 'Cleaning the data'),
  goal: B('تحول أعمدة نصية فوضوية إلى أرقام وتواريخ، وتقرر ماذا تفعل بالناقص والمكرر والغريب، وتسجل كل ما فعلته.',
    'You turn messy text columns into numbers and dates, decide what to do with the missing, the repeated and the strange, and write down all that you did.'),
  learn: [
    L(B('الناقص: احذف، املأ، أم اترك؟', 'What is missing: drop, fill or leave?'),
      B('قبل أي سطر، اسأل **لماذا هو ناقص؟** فالجواب يحدد العمل:\n\n- **الناقص يعني صفراً**: خصم فارغ معناه لا خصم. `fillna(0)`.\n- **الناقص يعني «لا نعرف»**: عمر العميل فارغ. اتركه، والمتوسط يتجاهله. ولا تضع 0، فهو يهبط بالمتوسط.\n- **الصف بلا فائدة دونه**: طلب بلا مبلغ. `dropna(subset=["total"])`، **واكتب كم حذفت**.\n- **القيمة في الصف السابق**: ملفات Excel التي كُتبت فيها المدينة مرة ثم تُركت خلايا تحتها فارغة. `ffill()`.\n\n**والأدوات:** `isna()` و`dropna(subset=[...])` و`fillna({"discount": 0, "note": ""})` بقيمة لكل عمود.\n\nو**`dropna()` بلا `subset` خطرة**: تحذف كل صف فيه أي خلية ناقصة، ولو كانت ملاحظة. وقد تخسر 90% من الملف.\n\n**وملء الناقص بالمتوسط اختراع أرقام.** له مكانه في الإحصاء عند من يعرف ثمنه. وفي تقرير مبيعات، لا.\n\nوإن كان الناقص كثيراً فلا تنظفه، بل اسأل عنه: ثلث الطلبات بلا مدينة مشكلة في النموذج الذي يملؤه الناس، لا في ملفك.',
        'Before any line, ask **why it is missing**. The answer decides the work:\n\n- **Missing means zero**: an empty discount means no discount. `fillna(0)`.\n- **Missing means “we do not know”**: the age of the customer is empty. Leave it, and the mean will not count it. Do not put a 0, which pulls the mean down.\n- **The row is of no use without it**: an order with no amount. `dropna(subset=["total"])`, **and write down how many you dropped**.\n- **The value is in the row above**: Excel files in which the city was written once, with empty cells below it. `ffill()`.\n\n**The tools:** `isna()`, `dropna(subset=[...])` and `fillna({"discount": 0, "note": ""})`, with a value for each column.\n\n**`dropna()` with no `subset` is dangerous**: it drops each row that has any missing cell, even if that is a note. You may lose 90% of the file.\n\n**Filling with the mean is making up numbers.** It has its place in statistics, for those who know its price. In a sales report it has none.\n\nIf many are missing, do not clean them, but ask about them: a third of the orders with no city is a problem of the form that people fill in, and not of your file.'),
      `import pandas as pd

df = pd.DataFrame({
    "city":     ["Riyadh", None, None, "Abha", None],
    "total":    [100.0, 50.0, None, 80.0, 70.0],
    "discount": [None, 5.0, None, None, 10.0],
    "age":      [30.0, None, 40.0, None, 50.0],
    "note":     [None, None, "call", None, None],
})
print("dropna() keeps", len(df.dropna()), "of", len(df), "rows")

print("mean age:", df["age"].mean(), "| with zeros:", df["age"].fillna(0).mean())

df["city"] = df["city"].ffill()                       # the city was written once, and holds for the rows below
df = df.fillna({"discount": 0, "note": ""})
before = len(df)
df = df.dropna(subset=["total"])
print(df)
print("dropped with no total:", before - len(df))`,
      B('`df = df.dropna()` كأول سطر بعد القراءة، «للتنظيف». يصير الملف صغيراً ونظيفاً، وغير صحيح.', '`df = df.dropna()` as the first line after reading, “to clean”. The file gets small and clean, and wrong.'), { run: 1 }),
    L(B('نص إلى رقم وتاريخ', 'From text to number and date'),
      B('عمود المبلغ وصلك هكذا: `"1,250.50 SAR"` و`"90"` و`"-"` و`"n/a?"`. الخطوات:\n\n1. نظف النص: `.str.replace(...)`.\n2. **`pd.to_numeric(عمود, errors="coerce")`** يحول ما يستطيع، ويجعل الباقي `NaN`.\n3. **وانظر إلى ما لم يتحول**، فهو الذي يعلمك.\n\n```\nnumbers = pd.to_numeric(text, errors="coerce")\nbad = df[numbers.isna() & df["total"].notna()]\n```\n\nكان فيه نص، ولم يصر رقماً. `errors="coerce"` بلا هذا السطر تمحو الأخطاء بصمت.\n\nوالتواريخ مثلها: `pd.to_datetime(عمود, format="%d/%m/%Y", errors="coerce")`. **واكتب `format` دائماً.** بدونها تخمن pandas الشكل من أول صف. وإن كان في العمود شكلان، فحوّل بكل شكل ثم اجمعهما: `a.fillna(b)`.\n\nو`astype("int64")` لا تقبل الناقص. وللعدد الصحيح مع ناقص: `"Int64"` بحرف كبير، فتبقى 7 لا 7.0.\n\nو`"Yes"` و`"No"` بـ `map({"Yes": True, "No": False})`.',
        'The amount column came to you like this: `"1,250.50 SAR"`, `"90"`, `"-"` and `"n/a?"`. The steps:\n\n1. Clean the text: `.str.replace(...)`.\n2. **`pd.to_numeric(column, errors="coerce")`** turns what it can, and makes the rest a `NaN`.\n3. **Look at what did not turn**, as that is what teaches you.\n\n```\nnumbers = pd.to_numeric(text, errors="coerce")\nbad = df[numbers.isna() & df["total"].notna()]\n```\n\nThere was a text, and it became no number. `errors="coerce"` without this line wipes out mistakes with no sound.\n\nDates are the same: `pd.to_datetime(column, format="%d/%m/%Y", errors="coerce")`. **Always write the `format`.** Without it pandas guesses the shape from the first row. If the column has two shapes, turn it with each one, and put the two together: `a.fillna(b)`.\n\n`astype("int64")` takes no missing values. For whole numbers with missing ones there is `"Int64"`, with a capital letter, so 7 stays 7 and is not 7.0.\n\nFor `"Yes"` and `"No"` use `map({"Yes": True, "No": False})`.'),
      `import pandas as pd

df = pd.DataFrame({"total": ["1,250.50 SAR", "90", "-", None, " 35.5", "12.5.1"],
                   "day": ["04/01/2027", "2027-01-05", "31/02/2027", "07/01/2027", "", "09/01/2027"],
                   "quantity": ["3", "1", None, "2", "7", "1"]})

text = df["total"].str.replace("SAR", "", regex=False).str.replace(",", "", regex=False).str.strip()
number = pd.to_numeric(text, errors="coerce")
print("not a number:", df.loc[number.isna() & df["total"].notna(), "total"].tolist())

saudi = pd.to_datetime(df["day"], format="%d/%m/%Y", errors="coerce")
iso = pd.to_datetime(df["day"], format="%Y-%m-%d", errors="coerce")
day = saudi.fillna(iso)
print("not a date:", df.loc[day.isna(), "day"].tolist())

df = df.assign(total=number, day=day, quantity=pd.to_numeric(df["quantity"]).astype("Int64"))
print(df)
print(df.dtypes.to_dict())`,
      B('`errors="coerce"` ثم `sum()` ثم إرسال التقرير. كل ما لم يُفهم صار `NaN`، والمجموع تجاهله. اطبع ما ضاع.', '`errors="coerce"`, then `sum()`, and then sending the report. All that was not understood became a `NaN`, and the sum left it out. Print what was lost.'), { run: 1 }),
    L(B('المكرر: أي تكرار تقصد؟', 'Repeated rows: which kind of repeat?'),
      B('`df.duplicated()` تعلّم الصفوف المطابقة لصف قبلها **في كل الأعمدة**. لكن السؤال الحقيقي: **ما الذي يجعل الصف نفسه؟**\n\n- رقم الطلب نفسه مرتين: مكرر، ولو اختلفت الملاحظة.\n- العميل نفسه والمبلغ نفسه في اليوم نفسه: قد يكون مكرراً، وقد يكون اشترى مرتين. **اسأل**.\n\nو`drop_duplicates(subset=["order"], keep="last")`: المفتاح رقم الطلب، ويبقى الأخير. و«الأخير» يعني الأخير في الجدول، فرتب بوقت التعديل قبلها.\n\n- `keep="first"` هي الافتراضية، و`keep=False` تحذف كل النسخ.\n- **`df[df.duplicated("order", keep=False)]`** تعرض كل النسخ جنباً إلى جنب. ابدأ بها دائماً، وانظر بعينك قبل أن تحذف.\n\n**ونظف قبل أن تكشف التكرار.** `"Sara "` و`"sara"` لا تتطابقان حتى توحدهما. وإذا كشفت أولاً بقي نصف المكرر.\n\nوكيف جاء التكرار؟ في الغالب ملفان لشهرين يشتركان في يوم، أو ملف حُمل مرتين. إن عرفت السبب أصلحته في مكانه، ولا تنظفه كل شهر.',
        '`df.duplicated()` marks the rows that match an earlier row **in every column**. But the real question is: **what makes it the same row?**\n\n- The same order number twice: a repeat, even if the note is different.\n- The same customer and the same amount on the same day: it may be a repeat, and may be someone who bought twice. **Ask**.\n\n`drop_duplicates(subset=["order"], keep="last")`: the key is the order number, and the last one stays. “Last” means the last in the table, so sort by the time of the change first.\n\n- `keep="first"` is the default, and `keep=False` drops all of the copies.\n- **`df[df.duplicated("order", keep=False)]`** shows all of the copies next to each other. Always start with it, and look with your own eyes before you drop.\n\n**Clean before you look for repeats.** `"Sara "` and `"sara"` do not match until you make them the same. If you look first, half of the repeats stay.\n\nHow did they get there? Mostly two files of two months share a day, or a file was loaded twice. If you know the reason, repair it in its place, and do not clean it every month.'),
      `import pandas as pd

df = pd.DataFrame({
    "order":   [1001, 1002, 1002, 1003, 1003, 1004],
    "email":   ["sara@example.com", "Omar@Example.com ", "omar@example.com", "h@example.com", "h@example.com", "sara@example.com"],
    "total":   [50, 80, 80, 30, 35, 50],
    "changed": pd.to_datetime(["2027-01-01", "2027-01-02", "2027-01-02", "2027-01-05", "2027-01-03", "2027-01-06"]),
})
print("same in every column:", df.duplicated().sum())
df["email"] = df["email"].str.strip().str.lower()
print("after cleaning the emails:", df.duplicated().sum())

print(df[df.duplicated("order", keep=False)])
last = df.sort_values("changed").drop_duplicates("order", keep="last").sort_values("order")
print(last[["order", "total"]].to_dict("list"))
print("total before:", df["total"].sum(), "after:", last["total"].sum())`,
      B('`drop_duplicates(["customer", "total"])` لأن الملف «فيه تكرار». عميل يشتري القهوة نفسها كل صباح صار شراءً واحداً.', '`drop_duplicates(["customer", "total"])` because the file “has repeats”. A customer who buys the same coffee each morning became one purchase.'), { run: 1 }),
    L(B('اسم واحد بخمس كتابات', 'One name in five spellings'),
      B('`Riyadh` و`riyadh ` و`Riyad` و`الرياض` و`RUH`: مدينة واحدة. والتجميع يعطيك خمسة أسطر.\n\n1. **وحّد الشكل**: `.str.strip().str.lower()`، والمسافات المتعددة: `.str.replace(r"\\s+", " ", regex=True)`.\n2. **اعرض ما بقي**: `value_counts()`، واقرأ القائمة كلها.\n3. **قاموس للمتبقي**: `{"riyad": "riyadh", "ruh": "riyadh"}`.\n4. **وتأكد من القائمة**: كل قيمة ليست في مدنك المعروفة تُطبع.\n\nو`replace(قاموس)` تغير ما في القاموس وتترك الباقي. أما `map(قاموس)` فتجعل الباقي `NaN`. هنا تريد `replace`.\n\n**والقاموس ملف لا كود:** ضعه في `cities.csv` بعمودين (كما كُتب، الصحيح). يضيف إليه من يعرف المدن، بلا مبرمج.\n\nوالعربية فيها فخاخ خاصة: `أحمد` و`احمد`، و`فاطمة` و`فاطمه`، والتشكيل. وحّدها في **عمود للمطابقة** فقط، وأبقِ الاسم كما كتبه صاحبه للعرض.\n\nو`difflib.get_close_matches("Ryiadh", cities)` من المكتبة القياسية تقترح الأقرب. اقتراح تراجعه أنت، لا تصحيح آلي.',
        '`Riyadh`, `riyadh `, `Riyad`, `RUH` and `riyadh city`: one city. A grouping gives you five lines.\n\n1. **Make the shape the same**: `.str.strip().str.lower()`, and for many spaces `.str.replace(r"\\s+", " ", regex=True)`.\n2. **Show what is left**: `value_counts()`, and read the whole list.\n3. **A dictionary for the rest**: `{"riyad": "riyadh", "ruh": "riyadh"}`.\n4. **Check against the list**: each value that is not one of your known cities is printed.\n\n`replace(dictionary)` changes what is in the dictionary, and leaves the rest. But `map(dictionary)` makes the rest a `NaN`. Here you want `replace`.\n\n**The dictionary is a file, and not code:** put it in `cities.csv` with two columns (as written, the right one). Someone who knows the cities adds to it, with no programmer.\n\nNames in Arabic have traps of their own, as some letters are written in two ways. Make them the same only in **a column for matching**, and keep the name as its owner wrote it for showing.\n\n`difflib.get_close_matches("Ryiadh", cities)` of the standard library suggests the nearest ones. It is a suggestion that you look over, and not an automatic repair.'),
      `import difflib
import pandas as pd

KNOWN = ["Riyadh", "Jeddah", "Al Khobar"]
FIXES = {"Riyad": "Riyadh", "Ruh": "Riyadh", "Khobar": "Al Khobar"}

raw = pd.Series(["Riyadh", " riyadh", "RUH", "Riyad", "jeddah ", "al  khobar", "Khobar", "Jedah"])
city = raw.str.strip().str.replace(r"\\s+", " ", regex=True).str.title()
print(raw.nunique(), "->", city.nunique(), city.unique().tolist())
city = city.replace(FIXES)
print(city.value_counts().to_dict())

for name in city[~city.isin(KNOWN)].unique():
    print("unknown:", name, "- did you mean", difflib.get_close_matches(name, KNOWN, n=1), "?")`,
      B('إصلاح الأسماء بالبحث والاستبدال في ملف Excel. الشهر القادم يصل ملف جديد بالأخطاء نفسها، وتعيد العمل كله.', 'Repairing the names by find and replace in the Excel file. Next month a new file comes with the same mistakes, and you do all of the work again.'), { run: 1 }),
    L(B('القيم الغريبة، ودالة تنظيف لها سجل', 'Strange values, and a cleaning function with a log'),
      B('طلب بمليون بين طلبات بالمئات: خطأ في الكتابة، أم أكبر عميل عندك؟ الرقم وحده لا يجيب.\n\n**القواعد أولاً**، فهي لا تحتاج إلى إحصاء: الكمية أكبر من صفر، والخصم بين 0 و100، والتاريخ ليس في المستقبل، والمجموع يساوي الكمية في السعر.\n\n**ثم المدى الربيعي** لتجد ما يبعد عن البقية: ربع القيم أقل من Q1 وربعها أكبر من Q3. وما بعُد عنهما أكثر من مرة ونصف من الفرق بينهما يستحق نظرة. `quantile(0.25)` و`quantile(0.75)`.\n\n**يستحق نظرة، لا حذفاً.** علّمه في عمود `check`، واطبعه، ودع من يعرف يقرر.\n\n**ودالة واحدة للتنظيف كله** تعيد شيئين: الجدول النظيف و**سجلاً**: كم صفاً دخل، وماذا حُذف ولماذا، وكم خرج. فإذا سألك المدير «لماذا مجموعك أقل من مجموع النظام؟» فالجواب في السجل.\n\nوالملف الأصلي لا تلمسه أبداً. التنظيف كود يُعاد تشغيله، والناتج ملف آخر.',
        'An order of a million among orders of hundreds: a typing mistake, or your largest customer? The number alone does not answer.\n\n**Rules first**, as they need no statistics: a quantity is greater than zero, a discount is between 0 and 100, a date is not in the future, and the total is the quantity times the price.\n\n**Then the quartiles**, to find what is far from the rest: a quarter of the values is below Q1, and a quarter is above Q3. What is farther out than one and a half times the distance between them deserves a look. `quantile(0.25)` and `quantile(0.75)`.\n\n**It deserves a look, and not to be dropped.** Mark it in a `check` column, print it, and let those who know decide.\n\n**One function for all of the cleaning** returns two things: the clean table and a **log**: how many rows came in, what was dropped and why, and how many went out. When your manager asks “why is your total less than that of the system?”, the answer is in the log.\n\nNever touch the original file. Cleaning is code that you run again, and its result is another file.'),
      `import pandas as pd

def clean(raw, today="2027-03-01"):
    log = [("came in", len(raw))]

    def drop(df, bad, why):
        if bad.any():
            log.append((why, -int(bad.sum())))
        return df[~bad]

    df = raw.copy()
    df["total"] = pd.to_numeric(df["total"], errors="coerce")
    df = drop(df, df["total"].isna(), "no amount")
    df = drop(df, df["quantity"] <= 0, "quantity not above zero")
    df = drop(df, df["day"] > today, "in the future")
    df = drop(df, df.duplicated("order", keep="first"), "order number again")
    low, high = df["total"].quantile(0.25), df["total"].quantile(0.75)
    df["check"] = df["total"] > high + 1.5 * (high - low)
    log.append(("went out", len(df)))
    return df, log

raw = pd.DataFrame({"order": [1, 2, 3, 3, 4, 5, 6, 7, 8], "quantity": [1, 2, 1, 1, 0, 1, 3, 1, 1],
                    "total": ["100", "120", "90", "90", "50", "x", "130", "99000", "110"],
                    "day": pd.to_datetime(["2027-01-05"] * 8 + ["2072-01-05"])})
good, log = clean(raw)
for why, count in log:
    print(f"{why:<26}{count:>4}")
print("look at:", good.loc[good["check"], ["order", "total"]].values.tolist())
assert sum(count for why, count in log[:-1]) == log[-1][1]        # the log adds up`,
      B('حذف «القيم الشاذة» لأن الرسم يصير أجمل. قد تكون أهم صف في الملف: احتيالاً، أو أكبر عميل.', 'Dropping the “outliers” because the chart looks better. They may be the most important row of the file: fraud, or your largest customer.'), { run: 1 })
  ],
  practice: [
    P('شغّل `df.dropna()` على ملف حقيقي واطبع كم بقي.', 'Run `df.dropna()` on a real file, and print how many are left.', 'غالباً أقل بكثير مما توقعت، بسبب عمود ملاحظات.', 'Mostly far fewer than you thought, because of a notes column.'),
    P('حوّل عمود مبلغ بـ `errors="coerce"`، واطبع النصوص التي لم تتحول، بلا تكرار.', 'Turn an amount column with `errors="coerce"`, and print the texts that did not turn, with no repeats.', '`df.loc[number.isna() & df["total"].notna(), "total"].unique()`', '`df.loc[number.isna() & df["total"].notna(), "total"].unique()`'),
    P('اعرض كل نسخ الصفوف المكررة بـ `keep=False` قبل أن تحذف أي شيء.', 'Show all copies of the repeated rows with `keep=False` before you drop anything.', 'هل هي مكررة حقاً؟ انظر إلى الأعمدة التي تختلف.', 'Are they really repeats? Look at the columns that differ.'),
    P('جرّب `map` ثم `replace` بالقاموس نفسه على عمود المدن.', 'Try `map` and then `replace`, with the same dictionary, on the city column.', '`map` جعلت ما ليس في القاموس `NaN`، و`replace` تركته.', '`map` made what is not in the dictionary a `NaN`, and `replace` left it.'),
    P('غيّر رقم 1.5 في المدى الربيعي إلى 3، وانظر كم صفاً يبقى للمراجعة.', 'Change the 1.5 of the quartile rule to a 3, and see how many rows are left to look at.', 'الرقم اتفاق، لا قانون. اختر ما يعطيك قائمة تستطيع قراءتها.', 'The number is a habit, and not a law. Choose one that gives you a list you can read.'),
    P('اكتب سجل تنظيف لملفك، وتأكد أن أرقامه تجمع.', 'Write a cleaning log for a file of yours, and check that its numbers add up.', 'ما دخل ناقص كل ما حُذف يساوي ما خرج. ضع `assert`.', 'What came in, less all that was dropped, is what went out. Put an `assert`.')
  ],
  drills: [
    D(B('اكتب `to_money(column)` تعيد عموداً من أرقام: تحذف `SAR` بأي حالة حروف، وفواصل الآلاف، والمسافات. والأقواس تعني سالباً كما عند المحاسبين: `(250)` هي ‎-250. وما لا يُفهم `NaN`.', 'Write `to_money(column)` that returns a column of numbers: it drops `SAR` in any letter case, the commas for thousands, and the spaces. Brackets mean a negative one, as accountants write: `(250)` is -250. What cannot be understood is a `NaN`.'),
      'import pandas as pd\n\n\ndef to_money(column):\n    return column.str.replace("SAR", "").astype("float64")\n',
      { test: 'got = to_money(pd.Series(["1,250.50 SAR", "90", "(250)", " ( 1,000.5 sar ) ", "-", None, "abc", "Sar 7", "-40"], index=list("abcdefghi")))\nassert got.index.tolist() == list("abcdefghi") and str(got.dtype) == "float64", got.dtype\nassert got.dropna().tolist() == [1250.5, 90, -250, -1000.5, 7, -40], got.tolist()\nassert got.isna().sum() == 3' },
      [B('احفظ أولاً `negative = column.str.contains("(", regex=False, na=False)`.', 'First keep `negative = column.str.contains("(", regex=False, na=False)`.'), B('`.str.replace(r"(?i)sar|[,()\\s]", "", regex=True)` ثم `to_numeric(..., errors="coerce")`.', '`.str.replace(r"(?i)sar|[,()\\s]", "", regex=True)`, and then `to_numeric(..., errors="coerce")`.')],
      'import pandas as pd\n\n\ndef to_money(column):\n    negative = column.str.contains("(", regex=False, na=False)\n    text = column.str.replace(r"(?i)sar|[,()\\s]", "", regex=True)\n    number = pd.to_numeric(text, errors="coerce").astype("float64")\n    return number.where(~negative, -number)\n'),
    D(B('عمود تواريخ فيه ثلاثة أشكال: `04/01/2027` (اليوم أولاً) و`2027-01-04` و`4 Jan 2027`. اكتب `to_day(column)` تعيد زوجاً: عمود التواريخ، وقائمة النصوص **غير الفارغة** التي لم تُفهم. والنص الفارغ `""` والناقص ليسا خطأ.', 'A column of dates has three shapes: `04/01/2027` (the day first), `2027-01-04` and `4 Jan 2027`. Write `to_day(column)` that returns a pair: the column of dates, and the list of texts that were **not empty** and not understood. An empty text `""` and a missing one are no mistakes.'),
      'import pandas as pd\n\n\ndef to_day(column):\n    days = pd.to_datetime(column, errors="coerce")\n    return days, []\n',
      { test: 'column = pd.Series(["04/01/2027", "2027-01-05", "6 Jan 2027", "31/02/2027", "", None, " 13/12/2026 ", "soon"])\ndays, bad = to_day(column)\nassert days.dt.strftime("%m-%d").tolist()[:3] == ["01-04", "01-05", "01-06"], days.tolist()\nassert days[6] == pd.Timestamp(2026, 12, 13) and days.isna().tolist() == [False, False, False, True, True, True, False, True]\nassert bad == ["31/02/2027", "soon"], bad' },
      [B('ابدأ بـ `text = column.str.strip()`، ثم حوّل بكل شكل واملأ الناقص بـ `fillna`.', 'Start with `text = column.str.strip()`, then turn it with each shape, and fill what is missing with `fillna`.'), B('السيئ: `text[days.isna() & text.notna() & (text != "")]`.', 'The bad ones: `text[days.isna() & text.notna() & (text != "")]`.')],
      'import pandas as pd\n\n\ndef to_day(column):\n    text = column.str.strip()\n    days = pd.to_datetime(text, format="%d/%m/%Y", errors="coerce")\n    for shape in ("%Y-%m-%d", "%d %b %Y"):\n        days = days.fillna(pd.to_datetime(text, format=shape, errors="coerce"))\n    bad = text[days.isna() & text.notna() & (text != "")]\n    return days, bad.tolist()\n'),
    D(B('اكتب `latest(df)`: لكل `email` (بعد توحيد الحروف والمسافات) يبقى صف واحد، هو الأحدث في `changed`. والناتج مرتب بـ `email` بفهرس جديد من 0. والصفوف بلا بريد **تبقى كلها** في الآخر. ولا يتغير الأصل.', 'Write `latest(df)`: for each `email` (after making the letters and the spaces the same) one row stays, the newest by `changed`. The result is sorted by `email`, with a new index from 0. Rows with no email **all stay**, at the end. The original does not change.'),
      'import pandas as pd\n\n\ndef latest(df):\n    return df.drop_duplicates("email")\n',
      { test: 'df = pd.DataFrame({"email": ["Sara@Example.com", None, "omar@example.com", " sara@example.com", None], "city": ["old", "x", "Taif", "new", "y"], "changed": pd.to_datetime(["2027-01-01", "2027-01-01", "2027-01-05", "2027-02-01", "2027-01-02"])})\ngot = latest(df)\nassert got["email"].tolist()[:2] == ["omar@example.com", "sara@example.com"] and got["city"].tolist()[:2] == ["Taif", "new"], got\nassert len(got) == 4 and sorted(got["city"].tolist()[2:]) == ["x", "y"] and got["email"].isna().sum() == 2, got\nassert got.index.tolist() == [0, 1, 2, 3] and df["email"][0] == "Sara@Example.com" and list(got.columns) == list(df.columns)' },
      [B('الناقص عند `duplicated` يساوي ناقصاً آخر، فاستثنه: `again & email.notna()`.', 'For `duplicated`, one missing value equals another, so leave them out: `again & email.notna()`.'), B('رتب بـ `changed` أولاً، ثم `duplicated("email", keep="last")`.', 'Sort by `changed` first, and then use `duplicated("email", keep="last")`.')],
      'import pandas as pd\n\n\ndef latest(df):\n    out = df.assign(email=df["email"].str.strip().str.lower()).sort_values("changed")\n    again = out.duplicated("email", keep="last") & out["email"].notna()\n    return out[~again].sort_values("email").reset_index(drop=True)\n'),
    D(B('اكتب `tidy_cities(column, fixes, known)` تعيد زوجاً: العمود النظيف، وقاموس من كل اسم غير معروف إلى عدد مراته. التنظيف: المسافات، ثم أول حرف كبير لكل كلمة، ثم قاموس `fixes` (مفاتيحه بأي حالة حروف). والناقص يبقى ناقصاً ولا يُعد مجهولاً.', 'Write `tidy_cities(column, fixes, known)` that returns a pair: the clean column, and a dictionary from each unknown name to how many times it is there. The cleaning: the spaces, then a capital at the start of each word, and then the dictionary `fixes` (its keys come in any letter case). A missing one stays missing, and does not count as unknown.'),
      'import pandas as pd\n\n\ndef tidy_cities(column, fixes, known):\n    clean = column.map(fixes)\n    return clean, {}\n',
      { test: 'column = pd.Series([" riyadh", "RUH", "al   khobar", None, "Mars", "mars ", "Jeddah"])\nclean, unknown = tidy_cities(column, {"ruh": "Riyadh", "JEDDAH": "Jeddah"}, ["Riyadh", "Jeddah", "Al Khobar"])\nassert clean.tolist()[:3] == ["Riyadh", "Riyadh", "Al Khobar"] and clean.tolist()[4:] == ["Mars", "Mars", "Jeddah"], clean.tolist()\nassert clean.isna().sum() == 1 and unknown == {"Mars": 2}, unknown\nassert tidy_cities(pd.Series(["Riyadh"]), {}, ["Riyadh"])[1] == {}' },
      [B('`{key.title(): value for key, value in fixes.items()}` ثم `replace`.', '`{key.title(): value for key, value in fixes.items()}`, and then `replace`.'), B('`clean[~clean.isin(known)].value_counts().to_dict()`: و`value_counts` تتجاهل الناقص.', '`clean[~clean.isin(known)].value_counts().to_dict()`: `value_counts` leaves out what is missing.')],
      'import pandas as pd\n\n\ndef tidy_cities(column, fixes, known):\n    clean = column.str.strip().str.replace(r"\\s+", " ", regex=True).str.title()\n    clean = clean.replace({key.title(): value for key, value in fixes.items()})\n    return clean, clean[~clean.isin(known)].value_counts().to_dict()\n'),
    D(B('اكتب `to_check(df)` تعيد قائمة أزواج `(order, سبب)` بترتيب الجدول، لكل صف يستحق نظرة. الأسباب بهذا الترتيب، وأول سبب فقط لكل صف: `"quantity"` إن لم تكن أكبر من 0 أو كانت ناقصة، و`"discount"` إن لم يكن بين 0 و100، و`"sum"` إن اختلف `total` عن الكمية في السعر بعد الخصم بأكثر من 0.01، و`"far"` إن كان `total` أكبر من عشرة أضعاف **وسيط** العمود.', 'Write `to_check(df)` that returns a list of pairs `(order, reason)`, in the order of the table, for each row that deserves a look. The reasons in this order, and only the first for each row: `"quantity"` if it is not greater than 0 or is missing, `"discount"` if it is not between 0 and 100, `"sum"` if `total` differs by more than 0.01 from the quantity times the price after the discount, and `"far"` if `total` is over ten times the **median** of the column.'),
      'import numpy as np\nimport pandas as pd\n\n\ndef to_check(df):\n    bad = df[df["quantity"] < 0]\n    return [(row, "quantity") for row in bad["order"]]\n',
      { test: 'df = pd.DataFrame({"order": [1, 2, 3, 4, 5, 6, 7], "quantity": [2, 0, 1, 1, 100, None, 4], "price": [50, 50, 50, 50, 50, 50, 25.0], "discount": [0, 0, 120, 10, 0, 0, 10], "total": [100, 0, 50, 50, 5000, 50, 90]})\ngot = to_check(df)\nassert got == [(2, "quantity"), (3, "discount"), (4, "sum"), (5, "far"), (6, "quantity")], got\nassert to_check(df[df["order"].isin([1, 7])]) == []' },
      [B('`np.select` بأربعة شروط و`default=""`.', '`np.select` with four conditions and `default=""`.'), B('`~(df["quantity"] > 0)` تشمل الناقص، و`<= 0` لا تشمله.', '`~(df["quantity"] > 0)` has the missing ones in it, and `<= 0` does not.')],
      'import numpy as np\nimport pandas as pd\n\n\ndef to_check(df):\n    right = df["quantity"] * df["price"] * (1 - df["discount"] / 100)\n    why = np.select(\n        [~(df["quantity"] > 0), ~df["discount"].between(0, 100), (df["total"] - right).abs() > 0.01, df["total"] > 10 * df["total"].median()],\n        ["quantity", "discount", "sum", "far"], default="")\n    return [(int(order), str(reason)) for order, reason in zip(df["order"], why) if reason]\n')
  ],
  code: [
    C(B('حارس قبل التقرير: فحوص توقف البرنامج', 'A guard before the report: checks that stop the program'), `import pandas as pd

def check(df):
    """All problems at once. An empty list means that the table can go into the report."""
    problems = []
    def need(ok, text):
        if not ok:
            problems.append(text)
    need(df["order"].is_unique, f"{df.duplicated('order').sum()} order numbers are there twice")
    for name in ["day", "city", "total"]:
        need(df[name].notna().all(), f"{name}: {df[name].isna().sum()} missing")
    need((df["total"] >= 0).all(), "a negative total")
    need(pd.api.types.is_datetime64_any_dtype(df["day"]), "day is not a date")
    return problems

good = pd.DataFrame({"order": [1, 2], "day": pd.to_datetime(["2027-01-01", "2027-01-02"]), "city": ["Abha", "Taif"], "total": [10, 20.0]})
print(check(good))
bad = pd.DataFrame({"order": [1, 1], "day": ["2027-01-01", None], "city": ["Abha", "Taif"], "total": [10, -20.0]})
for problem in check(bad):
    print("-", problem)`),
    C(B('خلايا Excel المدمجة وصف المجموع', 'Merged Excel cells and a total row'), `import pandas as pd

# what read_excel gives for a report that was made for people: merged cells, an empty row, and a total at the end
raw = pd.DataFrame({"City": ["Riyadh", None, None, None, "Abha", "Total"],
                    " Product ": ["Pen", "Bag", None, "Desk", "Pen", None],
                    "Total (SAR)": [60, 390, None, 2400, 12, 2862]})
df = raw.rename(columns=lambda name: name.strip().lower().split(" (")[0])
df = df.dropna(how="all")                                   # only rows that are empty in every column
df["city"] = df["city"].ffill()
said = df.loc[df["city"] == "Total", "total"].iloc[0]
df = df[df["city"] != "Total"].reset_index(drop=True)
print(df)
print("the sheet says", said, "and the rows add up to", df["total"].sum())`)
  ],
  words: [
    W('duplicate rows', 'صفوف مكررة', 'rows that are in the table more than once', 'Drop the duplicate rows by order number.'),
    W('to fill in', 'يملأ ما هو فارغ', 'to put a value where there is none', 'Do not fill in ages that you do not know.'),
    W('to coerce', 'يحوّل بالقوة، وما لا يتحول يصير ناقصاً', 'to force into a type; what does not fit becomes missing', '`errors="coerce"` hides what it could not read.'),
    W('outlier', 'قيمة بعيدة جداً عن البقية', 'a value that is very far from the rest', 'Look at each outlier before you drop it.'),
    W('typing mistake', 'خطأ أثناء الكتابة على لوحة المفاتيح', 'something wrong that was typed by accident', 'A total of a million may be a typing mistake.'),
    W('cleaning log', 'سجل ما غُيّر وما حُذف وسببه', 'a list of what was changed and dropped, and why', 'The cleaning log explains the difference.')
  ],
  read: [
    R('pandas: working with missing data', 'https://pandas.pydata.org/docs/user_guide/missing_data.html', 'اقرأ حتى Filling missing data.', 'Read up to Filling missing data.'),
    R('pandas: duplicate data', 'https://pandas.pydata.org/docs/user_guide/duplicates.html', 'قصيرة. عن تكرار الفهرس نفسه.', 'Short. It is about repeats in the index itself.')
  ],
  challenge: B('نظف ملفاً حقيقياً وسخاً بدالة واحدة تعيد الجدول والسجل. ثم اجعل زميلاً يقرأ السجل وحده، بلا الكود: هل يفهم لماذا قل عدد الصفوف؟',
    'Clean a real dirty file with one function that returns the table and the log. Then let someone read the log alone, without the code: do they understand why there are fewer rows?'),
  quiz: [
    Q(B('عمود `age` فيه 30% ناقص، وتريد متوسط العمر. ماذا تفعل؟', 'The column `age` has 30% missing, and you want the mean age. What do you do?'), [B('تتركه، وتذكر النسبة بجانب المتوسط', 'Leave them, and give the share next to the mean'), B('`fillna(0)`، ثم المتوسط', '`fillna(0)`, and then the mean'), B('`dropna()` للجدول كله', '`dropna()` on the whole table'), B('تملؤه بآخر عمر قبله بـ `ffill`', 'Fill with the age above, by `ffill`')], B('`mean()` تتجاهل الناقص. والصفر عمر لم يقله أحد، ويهبط بالمتوسط.', '`mean()` leaves out the missing ones. Zero is an age that nobody gave, and it pulls the mean down.')),
    Q(B('ما الخطر في `pd.to_numeric(x, errors="coerce")`؟', 'What is the danger of `pd.to_numeric(x, errors="coerce")`?'), [B('ما لم يُفهم يصير ناقصاً بصمت', 'What it cannot read goes missing, with no sound'), B('يوقف البرنامج عند أول خطأ', 'It stops the program at the first mistake'), B('يقرب الأرقام إلى أعداد صحيحة', 'It rounds the numbers to whole ones'), B('يحذف الصفوف التي فيها خطأ', 'It drops the rows that have a mistake')], B('ولهذا اطبع ما كان فيه نص ولم يصر رقماً، قبل أي مجموع.', 'So print what had a text and became no number, before any total.')),
    Q(B('عمود تواريخ بعضه `04/01/2027` وبعضه `2027-01-05`. ما الأسلم؟', 'Some of a date column is `04/01/2027`, and some is `2027-01-05`. What is safest?'), [B('تحويل بكل شكل ثم `fillna` بينهما', 'Each `format`, joined by `fillna`'), B('`to_datetime` بلا `format`', '`to_datetime` with no `format`'), B('ترتيب النصوص كما هي', 'Sorting the texts as they are'), B('حذف الشكل الأقل عدداً', 'Dropping the shape with fewer rows')], B('أنت تقول ما الأشكال المقبولة. وبلا `format` قد يصير الرابع من يناير الأول من أبريل.', 'You say which shapes are fine. With no `format`, the 4th of January may become the 1st of April.')),
    Q(B('متى تكشف المكرر: قبل توحيد الأسماء أم بعده؟', 'When do you look for repeats: before making the names the same, or after?'), [B('بعده، وإلا لم تتطابق النسخ', 'After, or the copies do not match'), B('قبله، لأن الجدول أصغر بعدها', 'Before, as the table is smaller then'), B('قبله، لأن التوحيد يضيف تكراراً', 'Before, as the cleaning adds repeats'), B('لا فرق، النتيجة واحدة', 'There is no difference in the result')], B('`"Sara "` و`"sara"` قيمتان مختلفتان حتى تنظفهما.', '`"Sara "` and `"sara"` are two different values until you clean them.')),
    Q(B('`city.replace({"Ruh": "Riyadh"})` و`city.map({"Ruh": "Riyadh"})`: ما الفرق؟', '`city.replace({"Ruh": "Riyadh"})` and `city.map({"Ruh": "Riyadh"})`: what is the difference?'), [B('`map` تجعل بقية المدن ناقصة', '`map` makes all other cities missing'), B('`replace` تجعل بقية المدن ناقصة', '`replace` makes all other cities missing'), B('`map` تعمل مع الأرقام فقط', '`map` only works with numbers'), B('`replace` تغير أول صف فقط', '`replace` only changes the first row')], B('`map` ترجمة كاملة: ما ليس في القاموس لا مقابل له. و`replace` إصلاح لبعض القيم.', '`map` is a full translation: what is not in the dictionary has no match. `replace` repairs some values.')),
    Q(B('وجدت طلباً بمبلغ أكبر من البقية بمئة ضعف. ما أول ما تفعله؟', 'You found an order a hundred times larger than the rest. What do you do first?'), [B('تعلّمه وتسأل عنه من يعرف', 'Mark it, and ask someone who knows'), B('تحذفه لأنه يفسد المتوسط', 'Drop it, as it spoils the mean'), B('تقسمه على مئة ليشبه البقية', 'Divide it by a hundred to fit in'), B('تضع مكانه الوسيط', 'Put the median in its place')], B('قد يكون خطأ كتابة، وقد يكون أهم عميل. والبيانات لا تقول أيهما.', 'It may be a typing mistake, and it may be your most important customer. The data does not say which.')),
    T(B('أي معامل في `dropna` يحدد الأعمدة التي يُنظر إليها فقط؟', 'Which parameter of `dropna` says which columns to look at only?'), ['subset', 'subset='], B('`dropna(subset=["total"])`. وبدونه يحذف كل صف فيه أي خلية ناقصة.', '`dropna(subset=["total"])`. Without it, every row with any missing cell is dropped.')),
    T(B('أي دالة تملأ الخلية الناقصة بالقيمة التي فوقها؟', 'Which method fills a missing cell with the value above it?'), ['ffill', 'ffill()', '.ffill()'], B('من «forward fill». لخلايا Excel المدمجة، لا لاختراع بيانات.', 'It is short for “forward fill”. It is for merged Excel cells, and not for making up data.')),
    O(B('رتّب خطوات التنظيف.', 'Put the steps of cleaning in order.'), [B('توحيد أسماء الأعمدة', 'Make the column names tidy'), B('تحويل الأنواع وطباعة ما لم يُفهم', 'Turn the types, and print what was not understood'), B('توحيد كتابة الأسماء والمدن', 'Make the spelling of names and cities the same'), B('كشف المكرر وحذفه', 'Find the repeats and drop them'), B('الفحص الأخير وكتابة السجل', 'The last check, and writing the log')], B('كل خطوة تحتاج إلى ما قبلها: لا يتطابق المكرر حتى تتوحد الأسماء.', 'Each step needs the one before: repeats do not match until the names are the same.'))
  ]
};
