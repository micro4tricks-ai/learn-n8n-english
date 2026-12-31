// Python week 29, day 1 — what pandas does without telling you: rows joined by name, copies in pandas 3, three kinds of missing, types that promise something, tables in tests.
// Checked 2026-12-30 with Python 3.14.10 and pandas 3.0.6 here, and with pandas 3.0.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ما تفعله pandas ولا تقوله', 'What pandas does without telling you'),
  goal: B('تعرف القواعد الصامتة التي تغيّر أرقامك: كيف تلتقي الصفوف، ومتى تكون النسخة نسخة، وماذا يعني «ناقص»، وكيف تثبت في اختبار أن الجدول صحيح.',
    'You know the silent rules that change your numbers: how rows find each other, when a copy is a copy, what “missing” means, and how a test proves that a table is right.'),
  learn: [
    L(B('الصفوف تلتقي بأسمائها', 'Rows meet by their names'),
      B('في الأسبوع 19 جمعت عموداً على عمود من **الجدول نفسه**. فماذا لو جاء العمودان من جدولين؟ لا تجمع pandas الأول مع الأول. تبحث عن **اسم الصف** في الـ index، وتجمع كل اسم مع اسمه. وهذا اسمه **المحاذاة** (alignment).\n\n- الترتيب لا يهم، وهذه فائدة كبيرة.\n- اسم موجود في جهة واحدة فقط ينتج `NaN`، **بلا خطأ**.\n- العمود الناتج يصير `float64` بسبب ذلك.\n\n**وهنا الفخ:** بعد فلتر أو ترتيب تبقى أسماء الصفوف القديمة. فإن وضعت في الجدول `Series` جديدة أسماؤها 0 و1 و2، ذهبت كل قيمة إلى اسمها، لا إلى مكانها:\n\n```\ntop = df[df["price"] > 5].sort_values("price", ascending=False)\ntop["rank"] = pd.Series([1, 2, 3])     # خطأ: تُوزَّع بالأسماء\ntop["rank"] = range(1, len(top) + 1)   # صواب: بالمكان\n```\n\nالقائمة و`range` ومصفوفة NumPy بلا أسماء، فتوضع بالمكان، ويجب أن يساوي طولها طول الجدول.\n\n**ثلاث طرق للأمان:**\n\n1. `reset_index(drop=True)` بعد الفلتر والترتيب، إن لم تعد الأسماء تعني شيئاً.\n2. `set_index("sku")` في الجهتين إن كانت المحاذاة هي ما تريد. فالأسماء تصير أسماء حقيقية.\n3. `a.mul(b, fill_value=0)` لتقول ما قيمة الغائب، بدلاً من `NaN`.',
        'In week 19 you added a column to a column of **the same table**. What if the two come from different tables? pandas does not add the first to the first. It looks for the **name of the row** in the index, and adds each name to its own. This is called **alignment**.\n\n- The order does not matter, which is a great help.\n- A name that is on one side only gives a `NaN`, **with no error**.\n- That is also why the result becomes a `float64`.\n\n**Here is the trap:** after a filter or a sort, the rows keep their old names. If you put a new `Series` with the names 0, 1 and 2 into the table, each value goes to its name, and not to its place:\n\n```\ntop = df[df["price"] > 5].sort_values("price", ascending=False)\ntop["rank"] = pd.Series([1, 2, 3])     # wrong: handed out by name\ntop["rank"] = range(1, len(top) + 1)   # right: by place\n```\n\nA list, a `range` and a NumPy array have no names, so they go in by place, and have to be as long as the table.\n\n**Three ways to be safe:**\n\n1. A `reset_index(drop=True)` after filtering and sorting, if the names no longer mean anything.\n2. A `set_index("sku")` on both sides, if alignment is what you want. Then the names are real names.\n3. `a.mul(b, fill_value=0)`, to say what a missing one is worth, in place of a `NaN`.'),
      `import pandas as pd

prices = pd.Series([10, 20, 30], index=["P1", "P2", "P3"])
sold = pd.Series([2, 5, 1], index=["P2", "P1", "P9"])        # another order, and other names
print(prices * sold)
print(prices.mul(sold, fill_value=0).to_dict())

df = pd.DataFrame({"sku": ["P1", "P2", "P3", "P4"], "price": [5, 6, 7, 8]})
top = df[df["price"] > 5].sort_values("price", ascending=False)
top["wrong"] = pd.Series([1, 2, 3])
top["right"] = range(1, len(top) + 1)
print(top)
print(top.reset_index(drop=True))`,
      B('`best["share"] = shares`، و`shares` جاءت من ملف آخر أسماء صفوفه من صفر. لا خطأ، ونصف العمود `NaN`، والنصف الآخر لأصناف أخرى. النصف الثاني هو المصيبة.', '`best["share"] = shares`, where `shares` came from another file whose rows are named from zero. No error, half of the column is `NaN`, and the other half belongs to other items. That second half is the disaster.'), { run: 1 }),
    L(B('هل هذه نسخة؟ قاعدة pandas 3', 'Is this a copy? The rule of pandas 3'),
      B('في الدروس القديمة سترى تحذيراً مشهوراً، `SettingWithCopyWarning`، و`.copy()` في كل مكان. انتهى هذا في pandas 3 بقاعدة واحدة:\n\n> **كل ما تأخذه من جدول يتصرف كأنه نسخة.** لا يغيّر الأصل إلا أن تكتب في الأصل نفسه.\n\nولا تُنسخ البيانات فعلاً إلا حين يكتب أحد. لهذا اسمها **Copy-on-Write**: سريعة عند القراءة، وآمنة عند الكتابة.\n\n```\ns = df["price"]\ns.iloc[0] = 99          # يتغير s وحده\ndf.loc[0, "price"] = 99 # يتغير الجدول\n```\n\n**لكن الاسم نفسه ليس نسخة.** `t = df` اسم ثان للجدول نفسه، كما في القوائم. والدالة التي تستقبل جدولاً وتكتب فيه تغيّر جدول من ناداها:\n\n```\ndef cheap(t):\n    t["price"] = 0      # يغيّر جدول المنادي\n    return t\n\ndef cheap(t):\n    return t.assign(price=0)   # جدول جديد، والأول سليم\n```\n\n**العادة:** دوال التنظيف تأخذ جدولاً وتعيد جدولاً، ولا تلمس ما أخذته. تكتبها بـ `assign` و`loc` على ما تصنعه هي، وتربطها بـ `df.pipe(clean).pipe(add_totals)`. فتشغّل أي خطوة مرتين بلا خوف، وتختبرها وحدها.\n\n**وما يخرج إلى NumPy؟** `df["price"].to_numpy()` للقراءة فقط الآن. إن أردت الكتابة: `.to_numpy(copy=True)`.',
        'In older lessons you will see a famous warning, `SettingWithCopyWarning`, and a `.copy()` everywhere. In pandas 3 this is over, with one rule:\n\n> **All that you take out of a table behaves like a copy.** The original changes only if you write into the original itself.\n\nThe data is not really copied until somebody writes. That is why it is called **Copy-on-Write**: fast to read, and safe to write.\n\n```\ns = df["price"]\ns.iloc[0] = 99          # only s changes\ndf.loc[0, "price"] = 99 # the table changes\n```\n\n**But a second name is not a copy.** `t = df` is another name for the same table, as with lists. A function that gets a table and writes into it changes the table of its caller:\n\n```\ndef cheap(t):\n    t["price"] = 0      # changes the table of the caller\n    return t\n\ndef cheap(t):\n    return t.assign(price=0)   # a new table, and the first is untouched\n```\n\n**The habit:** functions that clean take a table and return a table, and do not touch what they were given. Write them with `assign`, and with `loc` on what they made themselves, and join them with `df.pipe(clean).pipe(add_totals)`. Then you can run any step twice without fear, and test it alone.\n\n**And what goes out to NumPy?** `df["price"].to_numpy()` is for reading only now. If you want to write: `.to_numpy(copy=True)`.'),
      `import pandas as pd

df = pd.DataFrame({"sku": ["P1", "P2", "P3"], "price": [5, 6, 7]})
s = df["price"]
s.iloc[0] = 99
print("the column:", s.tolist(), "| the table:", df["price"].tolist())

def free(t):
    t["price"] = 0
    return t

def with_vat(t):
    return t.assign(price=(t["price"] * 1.15).round(2))

print("new:", with_vat(df)["price"].tolist(), "| the table:", df["price"].tolist())
free(df)
print("after free:", df["price"].tolist())
print("may NumPy write?", df["price"].to_numpy().flags.writeable)`,
      B('دالة `report(df)` حذفت عموداً «لأنه لا يهم التقرير». بعدها بعشرين سطراً: `KeyError`، في كود لم يلمسه أحد منذ عام.', 'A function `report(df)` dropped a column, “as the report does not need it”. Twenty lines later: a `KeyError`, in code that nobody had touched for a year.'), { run: 1 }),
    L(B('ثلاثة أنواع من «ناقص»', 'Three kinds of “missing”'),
      B('| العلامة | أين تراها | ما نوع العمود؟ |\n|---|---|---|\n| `NaN` | الكسور والنصوص | `float64` و`str` |\n| `NaT` | التواريخ | `datetime64` |\n| `<NA>` | الأنواع التي تقبل النقص | `Int64` و`boolean` |\n\nثلاثتها لا تساوي شيئاً، ولا نفسها. فلا تكتب `== None` ولا `== np.nan` أبداً: النتيجة `False` دائماً. السؤال هو **`isna()`** و**`notna()`**.\n\n**والمقارنة تختلف بين النوعين، وهذا أهم ما في الدرس:**\n\n- `NaN > 1` تعطي `False`. فالصف الناقص يخرج من `df["q"] > 1`، **ويدخل** في عكسها `~(df["q"] > 1)`، وفي `df["q"] != 1`.\n- `<NA> > 1` تعطي `<NA>`: «لا أدري»، كما في SQL. وفي الفلتر لا تدخل، لا في السؤال ولا في عكسه.\n\nوالمنطق فيها بثلاث قيم: `True | <NA>` هي `True`، لأن الجواب لا يعتمد على الناقص، و`True & <NA>` هي `<NA>`.\n\n**وأين تختفي الناقصة بلا صوت؟**\n\n- `sum()` تتجاهلها، ومجموع عمود كله ناقص **صفر**. إن كان الفرق يهم: `sum(min_count=1)`.\n- `groupby` ترمي المجموعة الناقصة، إلا مع `dropna=False`.\n- **`merge` تطابق الناقص مع الناقص!** طلبان بلا بريد، وعميل بلا بريد في السجل: يصير الطلبان له. SQL لا تفعل هذا. احذف المفاتيح الناقصة قبل الدمج.',
        '| The sign | Where you see it | The type of the column |\n|---|---|---|\n| `NaN` | fractions and texts | `float64` and `str` |\n| `NaT` | dates | `datetime64` |\n| `<NA>` | the types that allow for missing | `Int64` and `boolean` |\n\nNone of the three is equal to anything, not even to itself. So never write `== None` or `== np.nan`: it is always `False`. The question is **`isna()`** or **`notna()`**.\n\n**Comparing is different for the two kinds, and this is the most important thing here:**\n\n- `NaN > 1` gives `False`. So the row with the missing value is out of `df["q"] > 1`, and it is **in** the opposite, `~(df["q"] > 1)`, and in `df["q"] != 1`.\n- `<NA> > 1` gives `<NA>`: “I do not know”, as in SQL. In a filter it does not come in, neither for the question nor for its opposite.\n\nIts logic has three values: `True | <NA>` is `True`, as the answer does not depend on the missing one, and `True & <NA>` is `<NA>`.\n\n**Where do missing ones vanish without a sound?**\n\n- `sum()` leaves them out, and the sum of a column with nothing in it is **zero**. If the difference matters: `sum(min_count=1)`.\n- `groupby` drops the group of the missing, unless you say `dropna=False`.\n- **`merge` matches missing with missing!** Two orders have no e-mail, and one customer on file has none: both orders become theirs. SQL does not do that. Drop the missing keys before you merge.'),
      `import pandas as pd

old = pd.DataFrame({"q": [1.0, None, 3.0]})
new = old.astype({"q": "Int64"})
for name, t in (("NaN", old), ("<NA>", new)):
    print(f"{name:>5}: above 1: {len(t[t['q'] > 1])} | not above 1: {len(t[~(t['q'] > 1)])} | not 1: {len(t[t['q'] != 1])} | all: {len(t)}")

print((old["q"] == None).any(), "|", old["q"].isna().sum())
empty = pd.Series([None, None], dtype="float64")
print(empty.sum(), empty.sum(min_count=1))

orders = pd.DataFrame({"order": [1, 2, 3], "email": ["sara@example.com", None, None]})
customers = pd.DataFrame({"email": ["sara@example.com", None], "name": ["Sara", "Old test account"]})
print(orders.merge(customers, on="email", how="left"))
known = customers.dropna(subset=["email"])
print(orders.merge(known, on="email", how="left")["name"].isna().sum(), "orders with no customer")`,
      B('«العملاء الذين لم يشتروا أكثر من مرة»: `~(df["orders"] > 1)`. دخل معهم 4000 عميل بلا بيانات أصلاً، وأُرسل إليهم عرض «اشتقنا إليك» قبل أن يشتروا شيئاً.', '“The customers who did not buy more than once”: `~(df["orders"] > 1)`. With them came 4,000 customers with no data at all, and they were sent a “we miss you” offer before they had bought anything.'), { run: 1 }),
    L(B('النوع وعد: اكتبه وافحصه', 'A type is a promise: write it, and check it'),
      B('رقم صنف صار `1007.0` في الملف الذي أرسلته. كيف؟ في العمود قيمة ناقصة واحدة، فتحوّل كله إلى كسور. النوع يحدد **ما يستطيع العمود أن يحمله**، فاختره أنت:\n\n| ما في العمود | النوع |\n|---|---|\n| عدد صحيح لا ينقص | `int64` |\n| عدد صحيح قد ينقص | `Int64` بحرف كبير |\n| رقم لا تحسب به: جوال، صنف، رمز بريدي | `str` |\n| نعم أو لا، وقد ينقص | `boolean` |\n| قيم قليلة تتكرر | `category` |\n| قيم لها ترتيب: صغير، وسط، كبير | `CategoricalDtype([...], ordered=True)` |\n\n**و`Int64` ليست للشكل فقط.** الكسر يحفظ الأعداد الصحيحة حتى نحو تسعة آلاف تريليون، وبعدها يقرّب بلا خطأ. ورقم طلب من 19 خانة، كما في بعض المنصات، يتغير آخره.\n\n**و`category` ترتب بالمعنى** لا بالحروف، وترفض قيمة ليست في القائمة. وهذا فحص مجاني.\n\nوفي pandas 3 العمود يحمي نوعه: كتابة `1.5` في عمود `int64` ترفع `TypeError`، وكانت تغيّر العمود كله بصمت.\n\n**اكتب الأنواع في مكان واحد، وافحصها:**\n\n```\nTYPES = {"sku": "str", "qty": "Int64", "size": SIZES}\ndf = pd.read_csv(path, dtype=TYPES)\n```\n\nثم دالة قصيرة تقف عند الباب: الأعمدة موجودة، والمفتاح لا يتكرر، ولا سالب حيث لا يجوز. وفي الأسبوع 32 ستكتب هذا بمكتبة.',
        'The number of an item became `1007.0` in the file that you sent. How? There is one missing value in the column, so all of it turned into fractions. The type decides **what the column is able to hold**, so choose it yourself:\n\n| What is in the column | The type |\n|---|---|\n| a whole number that is never missing | `int64` |\n| a whole number that may be missing | `Int64`, with a capital letter |\n| a number that you do not count with: a phone, an item, a postal code | `str` |\n| yes or no, and may be missing | `boolean` |\n| a few values that repeat | `category` |\n| values with an order: small, medium, large | `CategoricalDtype([...], ordered=True)` |\n\n**`Int64` is not only for the looks.** A fraction holds whole numbers up to about nine thousand trillion, and rounds above that, with no error. An order number of 19 digits, as on some platforms, changes at its end.\n\n**A `category` sorts by meaning** and not by letters, and refuses a value that is not on the list. That is a free check.\n\nIn pandas 3 a column guards its type: writing `1.5` into an `int64` column raises a `TypeError`, where it used to change the whole column in silence.\n\n**Write the types in one place, and check them:**\n\n```\nTYPES = {"sku": "str", "qty": "Int64", "size": SIZES}\ndf = pd.read_csv(path, dtype=TYPES)\n```\n\nThen comes a short function that stands at the door: the columns are there, the key does not repeat, and nothing is negative where it must not be. In week 32 you write this with a library.'),
      `import io
import pandas as pd

text = "order,sku,qty,size\\n9007199254740993,0071,2,large\\n9007199254740995,0072,,small\\n9007199254740997,0073,5,medium\\n"
guess = pd.read_csv(io.StringIO(text))
print(guess.dtypes.to_dict())
print(guess.loc[0, "sku"], guess["qty"].tolist(), sorted(guess["size"]))

SIZES = pd.CategoricalDtype(["small", "medium", "large"], ordered=True)
TYPES = {"order": "Int64", "sku": "str", "qty": "Int64", "size": SIZES}
df = pd.read_csv(io.StringIO(text), dtype=TYPES)
print(df.sort_values("size"))
print(df.loc[df["size"] > "small", "sku"].tolist())

print("through a fraction:", int(df["order"].astype("float64")[0]))
for column, value in (("size", "huge"), ("qty", 1.5)):
    try:
        df.loc[0, column] = value
    except (TypeError, ValueError) as error:
        print(type(error).__name__, "|", str(error)[:58])`,
      B('أرقام الطلبات في ملف المنصة 19 خانة. مر العمود بـ `float64` في خطوة واحدة، فصارت الطلبات المتجاورة رقماً واحداً، وقال `drop_duplicates` إن أكثرها مكرر.', 'The order numbers in the platform’s file have 19 digits. The column went through a `float64` in a single step, neighbouring orders became one number, and `drop_duplicates` called most of them repeated.'), { run: 1 }),
    L(B('كيف تختبر جدولاً؟', 'How do you test a table?'),
      B('`assert result == expected` لا تعمل مع جدولين: المقارنة تعطي جدولاً من `True` و`False`، و`assert` لا يعرف ماذا يفعل به، فيرفع `ValueError`. الأداة هي:\n\n```\nfrom pandas.testing import assert_frame_equal\n\nassert_frame_equal(result, expected)\n```\n\nتقارن القيم **والأنواع والأسماء والترتيب**، وتسامح في فرق صغير جداً بين الكسور. وحين تفشل تقول أين. وما لا يهمك تطفئه أنت، ظاهراً لمن يقرأ:\n\n- `check_dtype=False`: النوع لا يهم.\n- `check_like=True`: ترتيب الصفوف والأعمدة لا يهم.\n- `check_exact=True`: لا تسامح في الكسور.\n\n**كيف تكتب اختباراً جيداً لدالة تنظيف؟**\n\n1. **جدول من ثلاثة صفوف** تكتبه بيدك في الاختبار، لا ملف من الشبكة. كل صف حالة: عادي، وناقص، وغريب.\n2. **المتوقع تكتبه بيدك أيضاً**، ولا تحسبه بالكود نفسه.\n3. **اختبر ما لا يتغير:** عدد الصفوف، ومجموع المبالغ قبل الدمج وبعده، وأن الجدول الداخل لم يُلمس.\n\nالنوع الثالث اسمه **الثابت** (invariant)، وهو أقوى ما تملك مع بيانات حقيقية، لأنك لا تعرف جوابها مسبقاً لكنك تعرف أن **المجموع لا يزيد بالدمج**. اكتبه في البرنامج نفسه، لا في الاختبارات وحدها:\n\n```\nif len(after) != len(orders):\n    raise ValueError(f"the merge made {len(after)} rows out of {len(orders)}")\n```\n\nولماذا `raise` لا `assert`؟ لأن `python -O` يحذف كل `assert`.',
        'An `assert result == expected` does not work with two tables: comparing gives a table of `True` and `False`, `assert` does not know what to do with it, and you get a `ValueError`. The tool is:\n\n```\nfrom pandas.testing import assert_frame_equal\n\nassert_frame_equal(result, expected)\n```\n\nIt compares the values **and the types, the names and the order**, and forgives a very small difference between fractions. When it fails, it tells you where. What does not matter you turn off yourself, where the reader can see it:\n\n- `check_dtype=False`: the type does not matter.\n- `check_like=True`: the order of rows and columns does not matter.\n- `check_exact=True`: nothing is forgiven between fractions.\n\n**How do you write a good test for a function that cleans?**\n\n1. **A table of three rows**, written by hand in the test, and not a file from the network. Each row is a case: ordinary, missing, strange.\n2. **You write what you expect by hand too**, and do not work it out with the same code.\n3. **Test what must not change:** the number of rows, the sum of the amounts before and after a merge, and that the table you handed in was not touched.\n\nThe third kind is called an **invariant**. It is the strongest thing that you have with real data, as you do not know its answer beforehand, but you do know that **a merge must not raise the total**. Write it into the program itself, and not only into the tests:\n\n```\nif len(after) != len(orders):\n    raise ValueError(f"the merge made {len(after)} rows out of {len(orders)}")\n```\n\nWhy a `raise`, and not an `assert`? Because `python -O` takes out every `assert`.'),
      `import pandas as pd
from pandas.testing import assert_frame_equal

def clean(raw):
    t = raw.dropna(subset=["amount"])
    return (t.assign(city=t["city"].str.strip().str.title(), amount=t["amount"].astype("int64"))
            .reset_index(drop=True))

raw = pd.DataFrame({"city": [" riyadh", "ABHA ", "Jeddah"], "amount": [10, None, 30]})
before = raw.copy()
expected = pd.DataFrame({"city": ["Riyadh", "Jeddah"], "amount": [10, 30]})

assert_frame_equal(clean(raw), expected)
assert_frame_equal(raw, before)                      # what we handed in was not touched
assert_frame_equal(clean(clean(raw)), clean(raw))    # twice is the same as once
print("three checks passed")

try:
    assert_frame_equal(clean(raw), expected.astype({"amount": "float64"}))
except AssertionError as error:
    print(str(error).splitlines()[0], "|", str(error).splitlines()[2], "|", str(error).splitlines()[3])
try:
    assert clean(raw) == expected
except ValueError as error:
    print("ValueError:", str(error)[:46])`,
      B('المتوقع في الاختبار حُسب بـ `clean(raw)` ثم حُفظ في ملف. ينجح الاختبار دائماً، حتى حين كانت `clean` ترمي كل مدينة فيها شرطة.', 'The expected table was worked out with `clean(raw)`, and saved in a file. The test always passes, even while `clean` was throwing away each city with a hyphen.'), { run: 1 })
  ],
  practice: [
    P('اصنع `a` بالأسماء `x` و`y`، و`b` بالأسماء `y` و`z`، واجمعهما. كم قيمة ناقصة؟', 'Make an `a` with the names `x` and `y`, and a `b` with `y` and `z`, and add them. How many are missing?', 'ثلاثة صفوف، اثنان منها `NaN`. و`a.add(b, fill_value=0)` بلا ناقص.', 'Three rows, two of them `NaN`. With `a.add(b, fill_value=0)` nothing is missing.'),
    P('خذ أي جدول عندك، ورتبه، ثم ضع فيه `pd.Series(range(len(df)))` عموداً. قارنه بـ `range(len(df))`.', 'Take any table of yours, sort it, and put a `pd.Series(range(len(df)))` into it as a column. Compare it with `range(len(df))`.', 'الأول يعطي المكان القديم قبل الترتيب، والثاني المكان الجديد.', 'The first gives the old place, from before the sort, and the second gives the new one.'),
    P('افتح تقريراً قديماً لك، وابحث عن دالة تكتب في الجدول الذي أخذته. أعد كتابتها بـ `assign`.', 'Open an old report of yours, and look for a function that writes into the table it was given. Write it again with `assign`.', 'الجدول الأول لا يتغير بعد النداء، ويثبت ذلك `assert_frame_equal`.', 'The first table does not change after the call, and an `assert_frame_equal` proves it.'),
    P('في ملف حقيقي: كم صفاً يعطي `df[df["x"] > 5]`، وكم `df[~(df["x"] > 5)]`، وكم فيه `isna`؟', 'In a real file: how many rows does `df[df["x"] > 5]` give, how many `df[~(df["x"] > 5)]`, and how many are `isna`?', 'الأولان معاً يساويان كل الصفوف. فالناقصة كلها في الثاني.', 'The first two together are all of the rows. So all of the missing ones are in the second.'),
    P('ابحث في آخر دمج كتبته: هل في المفتاح قيم ناقصة، في الجهتين؟', 'Look at the last merge that you wrote: are there missing values in the key, on both sides?', 'إن كان في الجهتين ناقص، فهناك صفوف التقت خطأً. `dropna(subset=[...])` على جدول الأسماء.', 'If both sides have missing ones, then rows have met by mistake. Use `dropna(subset=[...])` on the table that you look things up in.'),
    P('اكتب اختباراً بثلاثة صفوف لدالة تنظيف عندك، وغيّر الدالة عمداً لتراه يفشل.', 'Write a test with three rows for a cleaning function of yours, and change the function on purpose to see it fail.', 'الرسالة تقول اسم العمود والصف المختلف.', 'The message names the column and the row that differ.')
  ],
  drills: [
    D(B('اكتب `ranked(df, column)`: جدول جديد مرتب من الأكبر، فيه عمود `rank` من 1، وأسماء صفوفه من صفر. الجدول الأصلي لا يتغير.', 'Write `ranked(df, column)`: a new table, sorted from the greatest, with a column `rank` from 1, and with rows named from zero. The original does not change.'),
      `import pandas as pd

def ranked(df, column):
    df.sort_values(column, ascending=False, inplace=True)
    df["rank"] = pd.Series(range(1, len(df) + 1))
    return df`,
      { test: `import pandas as pd
df = pd.DataFrame({"sku": ["a", "b", "c", "d"], "v": [5, 9, 1, 7]})
r = ranked(df, "v")
assert r["sku"].tolist() == ["b", "d", "a", "c"], r["sku"].tolist()
assert r["rank"].tolist() == [1, 2, 3, 4], "the ranks have to follow the new order: " + str(r["rank"].tolist())
assert r.index.tolist() == [0, 1, 2, 3], "name the rows from zero"
assert df["sku"].tolist() == ["a", "b", "c", "d"] and list(df.columns) == ["sku", "v"], "the original table was changed"` },
      [B('`sort_values(..., ignore_index=True)` يعطي أسماء جديدة، ويعيد جدولاً جديداً.', 'A `sort_values(..., ignore_index=True)` gives new names, and returns a new table.'), B('ثم `.assign(rank=range(1, len(df) + 1))`.', 'Then an `.assign(rank=range(1, len(df) + 1))`.')],
      `import pandas as pd

def ranked(df, column):
    return (df.sort_values(column, ascending=False, ignore_index=True)
            .assign(rank=range(1, len(df) + 1)))`),
    D(B('اكتب `stock_value(prices, stock)`: قاموس فيه قيمة كل صنف. `prices` و`stock` من نوع `Series` باسم الصنف. صنف في المخزون بلا سعر: `ValueError` فيه أسماؤها. وصنف له سعر وليس في المخزون: قيمته صفر.', 'Write `stock_value(prices, stock)`: a dictionary with the value of each item. `prices` and `stock` are `Series` named by item. An item in stock with no price: a `ValueError` with their names. An item with a price that is not in stock: it is worth zero.'),
      `def stock_value(prices, stock):
    return (prices * stock).to_dict()`,
      { test: `import pandas as pd
prices = pd.Series({"P1": 10, "P2": 20, "P3": 30})
got = stock_value(prices, pd.Series({"P3": 1, "P1": 5}))
assert got == {"P1": 50, "P2": 0, "P3": 30}, got
try:
    stock_value(prices, pd.Series({"P9": 1, "P1": 5, "P7": 2}))
    raise AssertionError("an item with no price must be refused")
except ValueError as error:
    assert "P9" in str(error) and "P7" in str(error) and "P1" not in str(error), str(error)` },
      [B('`stock.index.difference(prices.index)` هي الأصناف التي بلا سعر.', 'The `stock.index.difference(prices.index)` is the items with no price.'), B('`prices.mul(stock, fill_value=0)` بعد الفحص.', 'A `prices.mul(stock, fill_value=0)`, after the check.')],
      `def stock_value(prices, stock):
    unknown = stock.index.difference(prices.index)
    if len(unknown):
        raise ValueError("no price for: " + ", ".join(unknown))
    return prices.mul(stock, fill_value=0).to_dict()`),
    D(B('اكتب `split(df, column, limit)`: ثلاثة أعداد من الصفوف: فوق الحد، وليس فوقه، وناقص. مجموعها عدد الصفوف كلها.', 'Write `split(df, column, limit)`: three numbers of rows: above the limit, not above it, and missing. Together they are all of the rows.'),
      `def split(df, column, limit):
    above = df[column] > limit
    return int(above.sum()), int((~above).sum()), int(df[column].isna().sum())`,
      { test: `import pandas as pd
df = pd.DataFrame({"q": [1.0, None, 3.0, 5.0, None, 3.0]})
got = split(df, "q", 3)
assert got == (1, 3, 2), got
assert split(df.astype({"q": "Int64"}), "q", 3) == (1, 3, 2), "it has to work with Int64 too"
assert sum(got) == len(df)` },
      [B('عكس «فوق الحد» مع `NaN` يشمل الناقصة. فاسأل السؤال الثاني مباشرة.', 'The opposite of “above”, with a `NaN`, takes in the missing ones. So ask the second question directly.'), B('`(df[column] <= limit).sum()`.', '`(df[column] <= limit).sum()`.')],
      `def split(df, column, limit):
    values = df[column]
    return int((values > limit).sum()), int((values <= limit).sum()), int(values.isna().sum())`),
    D(B('اكتب `attach(orders, customers)`: دمج يسار على `email` يضيف `name`، ولا يطابق الناقص مع الناقص. وإن زاد عدد الصفوف: `ValueError`.', 'Write `attach(orders, customers)`: a left merge on `email` that adds the `name`, and does not match missing with missing. If the number of rows grows: a `ValueError`.'),
      `def attach(orders, customers):
    return orders.merge(customers, on="email", how="left")`,
      { test: `import pandas as pd
orders = pd.DataFrame({"order": [1, 2, 3], "email": ["a@example.com", None, "b@example.com"]})
people = pd.DataFrame({"email": ["a@example.com", None, None], "name": ["Sara", "test 1", "test 2"]})
got = attach(orders, people)
assert got["order"].tolist() == [1, 2, 3], "the rows changed: " + str(got["order"].tolist())
assert got["name"].isna().tolist() == [False, True, True], got["name"].tolist()
twice = pd.DataFrame({"email": ["a@example.com", "a@example.com"], "name": ["Sara", "Sara A."]})
try:
    attach(orders, twice)
    raise AssertionError("a customer that is there twice must be refused")
except ValueError:
    pass` },
      [B('`customers.dropna(subset=["email"])` قبل الدمج.', 'A `customers.dropna(subset=["email"])` before the merge.'), B('`validate="many_to_one"` ترفع `MergeError`، وهي نوع من `ValueError`.', 'A `validate="many_to_one"` raises a `MergeError`, which is a kind of `ValueError`.')],
      `def attach(orders, customers):
    known = customers.dropna(subset=["email"])
    return orders.merge(known, on="email", how="left", validate="many_to_one")`),
    D(B('اكتب `check(df)`: قائمة بكل المشكلات، أو قائمة فارغة. القواعد: الأعمدة `sku` و`qty` موجودة (إن نقص عمود فهذه وحدها تكفي)، و`sku` لا يتكرر، ولا `qty` ناقصة، ولا سالبة.', 'Write `check(df)`: a list of all problems, or an empty list. The rules: the columns `sku` and `qty` are there (if one is missing, that alone is enough), no `sku` repeats, no `qty` is missing, and none is negative.'),
      `def check(df):
    assert "sku" in df and "qty" in df
    assert df["sku"].is_unique
    assert (df["qty"] >= 0).all()
    return []`,
      { test: `import pandas as pd
assert check(pd.DataFrame({"sku": ["a", "b"], "qty": [1, 0]})) == []
got = check(pd.DataFrame({"sku": ["a", "a", "b"], "qty": [1, None, -2]}))
assert len(got) == 3, "three problems at once: " + str(got)
text = " | ".join(got)
assert "a" in got[0] and "sku" in got[0], got
assert sum("1" in g for g in got[1:]) == 2, "say how many rows: " + str(got)
one = check(pd.DataFrame({"sku": ["a"]}))
assert len(one) == 1 and "qty" in one[0], one` },
      [B('اجمع النصوص في قائمة، ولا تقف عند الأولى.', 'Collect the texts in a list, and do not stop at the first.'), B('`df["sku"].duplicated()` تعطي الصفوف المكررة، و`isna().sum()` عدد الناقصة.', 'A `df["sku"].duplicated()` gives the repeated rows, and an `isna().sum()` the number of the missing.')],
      `def check(df):
    missing = [c for c in ("sku", "qty") if c not in df.columns]
    if missing:
        return ["missing columns: " + ", ".join(missing)]
    problems = []
    twice = df.loc[df["sku"].duplicated(), "sku"].unique()
    if len(twice):
        problems.append("sku is there more than once: " + ", ".join(twice))
    if empty := int(df["qty"].isna().sum()):
        problems.append(f"qty is missing in {empty} rows")
    if negative := int((df["qty"] < 0).sum()):
        problems.append(f"qty is negative in {negative} rows")
    return problems`)
  ],
  code: [
    C(B('دمج لا يضيّع صفاً ولا يزيد مبلغاً', 'A merge that loses no row and adds no money'), `import pandas as pd

def look_up(left, right, on, amount=None):
    """A left merge for adding columns: the rows and the total must stay as they were."""
    known = right.dropna(subset=[on])
    after = left.merge(known, on=on, how="left", validate="many_to_one", indicator="_found")
    if amount and after[amount].sum() != left[amount].sum():
        raise ValueError(f"the total changed from {left[amount].sum()} to {after[amount].sum()}")
    lost = after.loc[after["_found"] == "left_only", on]
    print(f"{on}: {len(lost)} of {len(after)} rows found nothing", lost.dropna().unique().tolist()[:5])
    return after.drop(columns="_found")

orders = pd.DataFrame({"sku": ["P1", "P2", "P9", None], "halalas": [500, 700, 900, 100]})
items = pd.DataFrame({"sku": ["P1", "P2", None], "name": ["pen", "book", "test"]})
print(look_up(orders, items, "sku", "halalas"))`),
    C(B('ما الذي تغيّر بين جدولين؟', 'What changed between two tables?'), `import pandas as pd

def changes(old, new, key):
    """The rows that came, went, or have another value."""
    a, b = old.set_index(key), new.set_index(key)
    same = a.index.intersection(b.index)
    x, y = a.loc[same], b.loc[same, a.columns]
    other = (x != y) & ~(x.isna() & y.isna())          # missing on both sides is not a change
    return {"new": b.index.difference(a.index).tolist(), "gone": a.index.difference(b.index).tolist(),
            "changed": {k: [c for c in a.columns if row[c]] for k, row in other[other.any(axis=1)].iterrows()}}

old = pd.DataFrame({"sku": ["P1", "P2", "P3"], "price": [5, 6, None], "city": ["Riyadh", "Abha", "Abha"]})
new = pd.DataFrame({"sku": ["P3", "P2", "P4"], "price": [None, 7, 9], "city": ["Abha", "Abha", "Taif"]})
print(changes(old, new, "sku"))`)
  ],
  words: [
    W('index alignment', 'المحاذاة: التقاء القيم بأسماء صفوفها لا بأماكنها', 'values meeting by the names of their rows, not by their places', 'Because of index alignment, half of the new column was empty.'),
    W('Copy-on-Write', 'نسخ عند الكتابة: لا تُنسخ البيانات إلا حين يغيّرها أحد', 'data is copied only when somebody changes it', 'With Copy-on-Write you no longer need a copy after each filter.'),
    W('nullable type', 'نوع يقبل النقص دون أن يغيّر بقية العمود', 'a type that allows missing values without changing the rest', 'Int64 is a nullable type, so 1007 stays 1007.'),
    W('to round off', 'يقرّب العدد فيضيع آخره', 'to make a number less exact, so that its end is lost', 'A float will round off an order number of 19 digits.'),
    W('row count', 'عدد الصفوف: أول ما تقارنه قبل الدمج وبعده', 'how many rows there are: the first thing to compare before and after a merge', 'The row count grew from 900 to 1,350 after the merge.'),
    W('to touch', 'يلمس: يغيّر شيئاً لم يُطلب منه تغييره', 'to change something that was not yours to change', 'The function does not touch the table that it was given.')
  ],
  read: [
    R('pandas: Copy-on-Write', 'https://pandas.pydata.org/docs/user_guide/copy_on_write.html', 'القاعدة كاملة، وما الذي تغيّر في pandas 3. الجزء الأول يكفي.', 'The whole rule, and what changed in pandas 3. The first part is enough.'),
    R('pandas: Working with missing data', 'https://pandas.pydata.org/docs/user_guide/missing_data.html', 'اقرأ أول قسمين: العلامات الثلاث، وما يحدث في المقارنة والجمع.', 'Read the first two sections: the three signs, and what happens when you compare and add.')
  ],
  challenge: B('خذ أكبر تقرير pandas كتبته، وأضف إليه ثلاثة ثوابت ترفع خطأ واضحاً: عدد الصفوف بعد كل دمج، والمجموع قبل التجميع وبعده، ولا ناقص في المفاتيح. ثم أفسد نسخة من بياناتك عمداً (كرّر عميلاً، وامسح مدينة) وانظر أي ثابت يمسك كل واحدة. ما الذي لم يمسكه أحد؟',
    'Take the largest pandas report that you have written, and add three invariants that raise a clear error: the number of rows after each merge, the total before and after grouping, and no missing keys. Then break a copy of your data on purpose (repeat a customer, empty a city), and see which invariant catches each. What did nothing catch?'),
  quiz: [
    Q(B('كم قيمة ناقصة في الناتج؟\n\n```\na = pd.Series([1, 2, 3], index=["x", "y", "z"])\nb = pd.Series([1, 2, 3], index=["z", "y", "w"])\n(a + b).isna().sum()\n```', 'How many values are missing in the result?\n\n```\na = pd.Series([1, 2, 3], index=["x", "y", "z"])\nb = pd.Series([1, 2, 3], index=["z", "y", "w"])\n(a + b).isna().sum()\n```'), ['2', '0', '1', '4'],
      B('الأسماء أربعة: x وy وz وw. اثنان في الجهتين، و x وw في جهة واحدة، فينتج لهما NaN.', 'There are four names: x, y, z and w. Two are on both sides, and x and w on one, so they give a NaN.'), 'import pandas as pd\na = pd.Series([1, 2, 3], index=["x", "y", "z"])\nb = pd.Series([1, 2, 3], index=["z", "y", "w"])\nprint((a + b).isna().sum())'),
    Q(B('رتبت الجدول `t`، وتريد عمود ترقيم بالترتيب الجديد. أي سطر يخطئ؟', 'You have sorted the table `t`, and want a column that numbers the new order. Which line gets it wrong?'), ['`t["n"] = pd.Series(range(len(t)))`', '`t["n"] = range(len(t))`', '`t["n"] = np.arange(len(t))`', '`t["n"] = list(range(len(t)))`'],
      B('الـ Series لها أسماء، فتذهب كل قيمة إلى الصف الذي يحمل اسمها. والبقية توضع بالمكان.', 'A Series has names, so each value goes to the row with its name. The others go in by place.')),
    Q(B('في pandas 3: `s = df["price"]` ثم `s.iloc[0] = 0`. ماذا حدث للجدول `df`؟', 'In pandas 3: `s = df["price"]`, and then `s.iloc[0] = 0`. What happened to the table `df`?'), [B('لا شيء', 'Nothing'), B('تغيّر أول سعر فيه', 'Its first price changed'), B('ظهر `SettingWithCopyWarning`', 'It gave a `SettingWithCopyWarning`'), B('حُذف منه العمود', 'It lost the column')],
      B('ما تأخذه من الجدول يتصرف كنسخة. والتحذير القديم حُذف من pandas 3.', 'What you take out of a table behaves like a copy. The old warning is gone from pandas 3.'), 'import pandas as pd\ndf = pd.DataFrame({"price": [5, 6]})\ns = df["price"]\ns.iloc[0] = 0\nprint("Nothing" if df["price"].tolist() == [5, 6] else "changed")'),
    Q(B('العمود `q` من نوع `float64` وفيه: 1، وناقص، و3. كم صفاً في `df[~(df["q"] > 1)]`؟', 'The column `q` is a `float64` with 1, a missing one, and 3. How many rows are in `df[~(df["q"] > 1)]`?'), ['2', '1', '3', '0'],
      B('مقارنة NaN تعطي False، وعكسها True. فيدخل الناقص مع الواحد.', 'Comparing a NaN gives False, and the opposite is True. So the missing one comes in with the 1.'), 'import pandas as pd\ndf = pd.DataFrame({"q": [1, None, 3]})\nprint(len(df[~(df["q"] > 1)]))'),
    Q(B('في الطلبات صف بلا بريد، وفي العملاء صف بلا بريد. ماذا يفعل `merge(on="email", how="left")`؟', 'There is an order with no e-mail, and a customer with no e-mail. What does a `merge(on="email", how="left")` do?'), [B('يعطي الطلب لذلك العميل', 'It gives the order to that customer'), B('يحذف الطلب من الناتج', 'It leaves the order out'), B('يرفع `MergeError` عن المفتاح', 'It raises a `MergeError` about the key'), B('يترك اسم العميل ناقصاً', 'It leaves the name missing')],
      B('الناقص يطابق الناقص في merge، بخلاف SQL. فاحذفه من جدول العملاء قبل الدمج.', 'In a merge, missing matches missing, which SQL does not do. So drop it from the customers first.'), 'import pandas as pd\no = pd.DataFrame({"n": [1], "email": [None]})\nc = pd.DataFrame({"email": [None], "name": ["test"]})\nprint("It gives the order to that customer" if o.merge(c, on="email", how="left")["name"][0] == "test" else "no")'),
    Q(B('أي نوع يناسب عمود الكمية: أعداد صحيحة، وبعضها لم يصل بعد؟', 'Which type fits a column of quantities: whole numbers, some of which have not come yet?'), ['`Int64`', '`int64`', '`float64`', '`object`'],
      B('بالحرف الكبير يقبل النقص ويبقي العدد صحيحاً. والصغير يرفض النقص.', 'With the capital letter it allows for missing ones, and keeps the numbers whole. The small one refuses them.')),
    T(B('أكمل الشرط الذي يعطي الصفوف الناقصة: ‏`df[df["city"].____()]`', 'Complete the condition that gives the missing rows: `df[df["city"].____()]`'), ['isna', 'isnull'], B('أما المقارنة == None فتعطي False لكل صف، حتى الصف الناقص.', 'An == None gives False for each row, even a missing one.')),
    T(B('أكمل: دالة pandas التي تقارن جدولين في اختبار: ‏`from pandas.testing import ____`', 'Complete the pandas function that compares two tables in a test: `from pandas.testing import ____`'), ['assert_frame_equal'], B('تقارن القيم والأنواع والأسماء والترتيب، وتقول أين الفرق.', 'It compares values, types, names and order, and tells you where they differ.')),
    O(B('رتّب خطوات دمج آمن.', 'Put the steps of a safe merge in order.'), [B('احذف المفاتيح الناقصة من جدول الأسماء', 'Drop the missing keys from the table that you look up in'), B('ادمج مع `how="left"` و`validate`', 'Merge with `how="left"` and a `validate`'), B('قارن عدد الصفوف والمجموع بما كان', 'Compare the rows and the total with what they were'), B('انظر في الصفوف التي لم تجد شيئاً', 'Look at the rows that found nothing')],
      B('ما يمنع الخطأ قبل الدمج، وما يكشفه بعده، ثم ما يحتاج إلى إنسان.', 'First what prevents the mistake, then what finds it, and then what needs a person.'))
  ]
};
