// Python week 32, day 2 — rules that are written down: a rule is a question about the whole table, pandera (columns, lazy, coerce, models), good and refused lines, what a broken rule means, and rules that are tested.
// Checked 2026-12-31 with Python 3.14.10, pandas 3.0.6 and pandera 0.37.1 here, and pandas 3.0.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قواعد مكتوبة في مكان واحد', 'Rules, written down in one place'),
  goal: B('تكتب قواعد الجدول في مكان واحد يقرؤه الناس والبرنامج، وتفصل الجيد عن المرفوض مع كل أسبابه، وتقرر متى يُرفض الملف كله، وتختبر القواعد نفسها.',
    'You write the rules of a table in one place, for people and for the program. You part the good lines from the refused ones, with all of the reasons, decide when a whole file is refused, and test the rules themselves.'),
  learn: [
    L(B('القاعدة اسم وسؤال عن الجدول كله', 'A rule is a name, and a question about the whole table'),
      B('كثير من البرامج تفحص هكذا: حلقة على الصفوف، وداخلها عشرة `if`، وفي كل واحد طريقة مختلفة للرفض. بعد سنة لا يعرف أحد ما القواعد.\n\nافصل **القواعد** عن **الفاحص**:\n\n- القاعدة: اسم مفهوم، ودالة تأخذ الجدول وتعيد عمود True وFalse. و`True` تعني «هذا الصف سليم».\n- الفاحص: دالة واحدة صغيرة تعمل مع أي قواعد.\n\nوبهذا تضيف قاعدة بسطر، ويقرأ صاحب المتجر القائمة ويصححها لك.\n\nوثلاثة أشياء انتبه إليها في المثال:\n\n- **كل الأسباب، لا أولها.** الصف 7 فيه ثلاثة. لو أصلحت واحداً كل مرة احتجت إلى ثلاث جولات.\n- **الفارغ له قاعدة واحدة.** `None > 0` تعطي False. فالمدينة الفارغة لا يجب أن تُرفض مرتين، ولهذا كُتب `isna() |` قبل الشرط.\n- **رقم السطر كما يراه الإنسان.** الصف الأول في pandas هو 0، وفي Excel هو 2.',
        'Many programs check like this: a loop over the rows with ten `if`s in it, and each refuses in its own way. After a year nobody knows what the rules are.\n\nKeep the **rules** apart from the **checker**:\n\n- A rule is a name that people understand, and a function that takes the table and returns a column of True and False. `True` means “this line is fine”.\n- The checker is one small function that works with any rules.\n\nSo you add a rule with a single line, and the owner of the shop can read the list, and correct it for you.\n\nWatch three things in the example:\n\n- **All of the reasons, and not only the first.** Line 7 has three. If you repair one at a time, you need three rounds.\n- **Emptiness has one rule.** A `None > 0` gives False. An empty city should not be refused twice, and so there is an `isna() |` before the condition.\n- **The number of the line as people see it.** The first row is 0 in pandas, and 2 in Excel.'),
      `import pandas as pd

orders = pd.DataFrame({
    "id": [1, 2, 3, 3, 5, 6],
    "city": ["Riyadh", "Abha", "Abha", "Abha", None, "Atlantis"],
    "quantity": [2, 0, 3, 3, 1, 4],
    "price": [10.0, 20.0, 5.0, 5.0, None, -7.0],
    "total": [20.0, 0.0, 15.0, 15.0, 7.0, -30.0],
})
CITIES = {"Riyadh", "Abha", "Taif", "Jeddah"}

# a rule is a name and a question about the whole table: True means "this line is good"
RULES = {
    "the id is there once": lambda t: ~t["id"].duplicated(keep=False),
    "the city is there": lambda t: t["city"].notna(),
    "the city is on our list": lambda t: t["city"].isna() | t["city"].isin(CITIES),      # an empty city has its own rule
    "the quantity is above 0": lambda t: t["quantity"] > 0,
    "the price is above 0": lambda t: t["price"] > 0,                                      # an empty price is False: refused
    "the total adds up": lambda t: t["price"].isna() | ((t["quantity"] * t["price"] - t["total"]).abs() < 0.005),
}


def check(table, rules):
    broken = pd.DataFrame({name: ~rule(table) for name, rule in rules.items()})
    reasons = broken.apply(lambda line: "; ".join(broken.columns[line]), axis=1)
    return table[reasons == ""], table[reasons != ""].assign(why=reasons), broken.sum()


good, refused, counts = check(orders, RULES)
print("good:", good["id"].tolist())
for line in refused.itertuples():
    print(f"line {line.Index + 2}, id {line.id}: {line.why}")
print(counts[counts > 0].to_dict())`,
      B('كتب القاعدة `t["price"] <= 0` وعدّ ما تعطيه True مرفوضاً. فمر 40 سعراً فارغاً بلا كلمة: الفارغ ليس أصغر من صفر أيضاً. اسأل دائماً «هل هو سليم؟» لا «هل هو سيئ؟».', 'They wrote the rule as `t["price"] <= 0`, and refused what was True. 40 empty prices passed without a word, as an empty value is not below zero, either. Always ask “is it fine?”, and not “is it bad?”.'), { run: 1 }),
    L(B('pandera: القواعد مع الجدول', 'pandera: the rules of a table'),
      B('أنت الآن تعرف كيف يُصنع الفاحص، فاستعمل واحداً جاهزاً. **pandera** مكتبة تصف الجدول كما يصف Pydantic الكائن: `uv add pandera`، ثم `import pandera.pandas as pa`.\n\nلكل عمود `pa.Column`: النوع، ثم الفحوص. وأربعة إعدادات تحتاج إلى معرفتها:\n\n- `coerce=True`: حوّل الأنواع أولاً، ثم افحص. فالملف كله نص حين يصل.\n- `strict=True`: عمود لا نعرفه خطأ. وبدونها يمر بصمت.\n- `nullable=True`: الفراغ مسموح في هذا العمود. والأصل أنه ممنوع.\n- `lazy=True` عند الفحص: اجمع كل الأخطاء. وبدونها يتوقف عند **أول قاعدة** تُكسر.\n\nوالجواب في `error.failure_cases`: جدول فيه رقم الصف، والعمود، والقاعدة، والقيمة. هو جدول عادي، فتستطيع أن تعدّه وتجمعه وتحفظه.\n\nوإن لم توجد أخطاء تعيد `validate` الجدول **بأنواعه الجديدة**. فاستعمل ما تعيده، لا القديم.',
        'Now that you know how a checker is made, use a ready one. **pandera** is a library that describes a table as Pydantic describes an object: `uv add pandera`, and then `import pandera.pandas as pa`.\n\nEach column gets a `pa.Column`: the type, and then the checks. There are four settings to know:\n\n- `coerce=True`: turn the types first, and check after that. When a file arrives, all of it is text.\n- `strict=True`: a column that we do not know is an error. Without it, it passes in silence.\n- `nullable=True`: this column may be empty. Otherwise it may not.\n- `lazy=True` when you validate: collect all of the errors. Without it, it stops at **the first rule** that is broken.\n\nThe answer is in `error.failure_cases`: a table with the number of the row, the column, the rule and the value. It is a table like any other, so you can count it, group it and keep it.\n\nIf there are no errors, `validate` returns the table **with its new types**. So go on with what it returns, and not with the old one.'),
      `import pandas as pd
import pandera.pandas as pa

orders = pd.DataFrame({
    "id": ["1", "2", "3", "3", "5"],                                 # text, as it came from a CSV file
    "phone": ["0551234567", "12345", None, "0551234569", "0551234570"],
    "city": ["Riyadh", "Abha", "Abha", "Atlantis", "Taif"],
    "quantity": [2, 0, 3, 3, 1],
})
schema = pa.DataFrameSchema({
    "id": pa.Column(int, unique=True),
    "phone": pa.Column(str, pa.Check.str_matches(r"^05\\d{8}$"), nullable=True),
    "city": pa.Column(str, pa.Check.isin(["Riyadh", "Abha", "Taif", "Jeddah"])),
    "quantity": pa.Column(int, pa.Check.in_range(1, 500)),
}, strict=True, coerce=True)          # strict: no column that we do not know.  coerce: change "1" into 1 first

try:
    schema.validate(orders, lazy=True)          # lazy: collect all of the errors, and not only the first
except pa.errors.SchemaErrors as error:
    print(error.failure_cases[["index", "column", "check", "failure_case"]].to_string(index=False))

#  index   column                                      check failure_case
#      2       id                           field_uniqueness            3
#      3       id                           field_uniqueness            3
#      1    phone                   str_matches('^05\\d{8}$')        12345
#      3     city isin(['Riyadh', 'Abha', 'Taif', 'Jeddah'])     Atlantis
#      1 quantity                           in_range(1, 500)            0`,
      B('كتب `schema.validate(orders)` في سطر وحده، ثم أكمل مع `orders`. نجح الفحص، وبقي `id` نصاً، والترتيب صار 1 ثم 10 ثم 2.', 'They wrote `schema.validate(orders)` on a line of its own, and went on with `orders`. The check passed, the `id` was still text, and the order was 1, 10, 2.'), { show: 1 }),
    L(B('نموذج واحد، وقاعدة بين الأعمدة', 'A model, and a rule across columns'),
      B('حين تكثر الأعمدة اكتبها صنفاً: `pa.DataFrameModel`. يشبه Pydantic، ويقرؤه المحرر، ويصلح نوعاً لدوالك.\n\nو`@pa.dataframe_check` لقاعدة تحتاج إلى أكثر من عمود: الكمية × السعر = المجموع. لاحظ كيف كُتبت: `~(الفرق >= 0.005)`. السعر الفارغ يعطي فرقاً فارغاً، والمقارنة تعطي False، وعكسها True. فيُترك الفارغ لقاعدته هو.\n\n**وهنا فخ حقيقي.** انظر إلى القسم الثاني من الناتج: كلمة `two` في صف واحد، فصار العمود كله نصاً، ففشلت كل قاعدة بعدها **دون رقم صف** (`None`). واختفى خطأ الصف 2، مع أنه موجود. من يقرأ الجدول الأول فقط يظن أن الباقي سليم.\n\nالعلاج جولتان: أخرج الصفوف التي لا تتحول، ثم افحص الباقي من جديد. وتكرر حتى لا يبقى خطأ. هكذا تعمل `split` في `order_rules.py` من قسم الكود. وتعيد جدولين: **الجيد بأنواعه، والمرفوض كما وصل** مع أسبابه.\n\nوما بقي بلا رقم صف بعد ذلك ليس خطأ صف: عمود ناقص، أو عمود جديد. هذا يوقف الملف كله.',
        'With many columns, write them as a class: a `pa.DataFrameModel`. It looks like Pydantic, your editor can read it, and it serves as a type for your functions.\n\nA `@pa.dataframe_check` is for a rule that needs more than one column: quantity × price = total. See how it is written: `~(the difference >= 0.005)`. An empty price gives an empty difference, the comparison gives False, and turned around it is True. So what is empty is left to its own rule.\n\n**There is a real trap here.** Look at the second part of the output: with the word `two` in a single row, the whole column became text, and each rule after that failed **without the number of a row** (`None`). The error of row 2 is gone, although it is still there. Who reads only the first table thinks that the rest is fine.\n\nThe cure is to go twice: take out the rows that cannot be turned, and check the rest again, until no error is left. This is how `split` works, in the `order_rules.py` of the code part. It returns two tables: **the good lines with their types, and the refused ones as they came**, with their reasons.\n\nWhat still has no number of a row after that is not about a row: a column is missing, or is new. This stops the whole file.'),
      `import pandas as pd
import pandera.pandas as pa


class Orders(pa.DataFrameModel):
    id: int = pa.Field(unique=True)
    city: str = pa.Field(isin=["Riyadh", "Abha", "Taif", "Jeddah"])
    quantity: int = pa.Field(ge=1, le=500)
    price: float = pa.Field(gt=0)
    total: float

    class Config:
        strict, coerce = True, True

    @pa.dataframe_check(name="quantity x price = total")
    def adds_up(cls, t):
        return ~((t["quantity"] * t["price"] - t["total"]).abs() >= 0.005)


def errors(table):
    try:
        Orders.validate(table, lazy=True)
    except pa.errors.SchemaErrors as error:
        return error.failure_cases[["index", "column", "check"]].drop_duplicates(["index", "check"])
    return "all good"


orders = pd.DataFrame({"id": ["1", "2", "3"], "city": ["Abha", "Atlantis", "Taif"], "quantity": ["2", "1", "3"], "price": [10, 5, 5], "total": [20, 5, 16]})
print(errors(orders).to_string(index=False))
print("--- one word among the numbers")
print(errors(orders.assign(quantity=["two", "1", "3"])).to_string(index=False))

#  index column                                      check
#      2     id                   quantity x price = total
#      1   city isin(['Riyadh', 'Abha', 'Taif', 'Jeddah'])
# --- one word among the numbers
# index   column                                      check
#  None   Orders                   quantity x price = total
#     0 quantity                      coerce_dtype('int64')
#     1     city isin(['Riyadh', 'Abha', 'Taif', 'Jeddah'])
#     0 quantity                             dtype('int64')
#  None quantity                greater_than_or_equal_to(1)
#  None quantity                 less_than_or_equal_to(500)`,
      B('جمع أرقام الصفوف من `failure_cases` وحذفها، وأكمل مع الباقي. في اليوم الذي وصل فيه `N/A` في الكمية دخلت كل الأخطاء الأخرى إلى التقرير.', 'They took the row numbers out of `failure_cases`, dropped those rows, and went on with the rest. On the day when there was an `N/A` among the quantities, all of the other mistakes went into the report.'), { show: 1 }),
    L(B('ماذا يعني أن تُكسر القاعدة؟', 'What does it mean when a rule is broken?'),
      B('ليست كل القواعد سواء. القرار للناس، ومكانه **بجانب القاعدة**، لا في رأسك:\n\n- **ارفض الصف** (`refuse`): سعر سالب لا يدخل.\n- **سجّل فقط** (`note`): منتج بلا باركود يدخل، ونتذكر أن نسأل عنه.\n- **ارفض الملف كله**: حين تُكسر قاعدة في صفوف كثيرة. ثلاثة أسعار خطأ من 200 أخطاء إدخال. أما 120 وحدة مجهولة من 200 فشيء تغيّر عند المورد، وما بقي من الملف ليس عيّنة عادلة منه.\n\nلماذا الأخيرة مهمة؟ لأن خطاً يرفض الصفوف بأدب قد يقبل ملفاً **ثلثه فقط**، ويكتب «تم». والتقرير صحيح في كل صف وخطأ في مجموعه.\n\nالحد من البيانات نفسها: انظر كم صفاً كُسر في الشهور الماضية، وضع الحد فوق أسوأ أسبوع عادي بقليل.\n\nوالقاعدة الجديدة تبدأ `note` أسبوعين. ترى كم تصيد، ومَن سيغضب، ثم ترفعها إلى `refuse`.',
        'Not all rules are equal. This is a decision of people, and its place is **next to the rule**, and not in your head:\n\n- **Refuse the line:** a negative price does not get in.\n- **Only note it:** a product without a barcode gets in, and we remember to ask about it.\n- **Refuse the whole file:** when a rule is broken in many lines. Three wrong prices in 200 are typing mistakes. But 120 unknown units in 200 mean that something has changed at the supplier, and what is left of the file is no longer a fair picture of it.\n\nWhy does the last one matter? A pipeline that politely refuses lines may take a file of which **only a third is left**, and write “done”. Then the report is right in each line, and wrong in its total.\n\nThe limit comes out of the data itself: look how many lines were broken in the past months, and put the limit a little above the worst normal week.\n\nA new rule begins as a `note`, for two weeks. You see how much it catches, and who will be angry, and then you raise it to `refuse`.'),
      `# what a broken rule means is a decision of people, written next to the rule
RULES = [                                                        # name, question, what then, for which share of the lines at most
    ("price above 0", lambda r: r["price"] > 0, "refuse", 0.05),
    ("known unit", lambda r: r["unit"] in {"piece", "box", "carton"}, "refuse", 0.05),
    ("has a barcode", lambda r: r["barcode"] != "", "note", 0.20),
]


def gate(rows):
    good, refused, notes = [], [], []
    broken = {name: 0 for name, *_ in RULES}
    for line, row in enumerate(rows, 2):
        failed = [(name, action) for name, ask, action, _ in RULES if not ask(row)]
        for name, _ in failed:
            broken[name] += 1
        why = [name for name, action in failed if action == "refuse"]
        notes += [(line, name) for name, action in failed if action == "note"]
        if why:
            refused.append((line, "; ".join(why)))
        else:
            good.append(row)
    too_many = [f"{name}: {broken[name] / len(rows):.0%} of the lines" for name, _, _, most in RULES if broken[name] > most * len(rows)]
    return {"state": "FILE REFUSED" if too_many else "taken", "good": 0 if too_many else len(good), "refused": len(refused), "notes": len(notes), "why": too_many}


def rows(n, bad_prices=0, no_barcode=0, bad_units=0):
    return [{"price": -1 if k < bad_prices else 12.5, "unit": "pcs" if n - k <= bad_units else "box", "barcode": "" if k < no_barcode else "628"} for k in range(n)]


print("a normal week: ", gate(rows(200, bad_prices=3, no_barcode=20)))
print("a new unit:    ", gate(rows(200, bad_units=120)))
print("few barcodes:  ", gate(rows(200, no_barcode=90)))`,
      B('أضافوا قاعدة «لكل عميل بريد» يوم الخميس ومعها `refuse`. صباح الجمعة كان التقرير بلا نصف العملاء. القاعدة صحيحة، لكن أحداً لم يسأل كم سترفض.', 'They added the rule “each customer has an email” on a Thursday, as a `refuse`. On Friday morning half of the customers were missing from the report. The rule was right, but nobody had asked how many it would refuse.'), { run: 1 }),
    L(B('القواعد كود، والكود يُختبر', 'Rules are code, and code is tested'),
      B('قاعدة لا ترفض شيئاً أبداً: أهي بيانات نظيفة، أم قاعدة مكسورة؟ من الخارج لا فرق.\n\nفي المثال `re.match` بدل `re.fullmatch`: تقبل هاتفاً من 11 رقماً، لأنها تنظر إلى البداية فقط. وقد تبقى سنة قبل أن يلاحظ أحد.\n\nالاختبار بسيط، وله ثلاث قوائم:\n\n1. **صف سليم** يمر من كل القواعد.\n2. **سليم عند الحافة:** الكمية 1 و500، وهاتف فارغ مسموح، وتوصيل في اليوم نفسه. هنا تظهر `<` بدل `<=`.\n3. **صفوف سيئة:** كل واحد هو الصف السليم **مع تغيير واحد**، ومعه اسم القاعدة الوحيدة التي يجب أن تمسكه.\n\nو`untested` تقول أي قاعدة ليس لها صف سيئ. فلا تضيف قاعدة جديدة بلا اختبار.\n\nوالصفوف السيئة الحقيقية أفضل مما تخترعه. كلما خدعك صف في العمل، ضعه في القائمة بعد أن تغيّر الاسم والهاتف.',
        'A rule that never refuses anything: is the data clean, or is the rule broken? From outside there is no difference.\n\nThe example has a `re.match` where a `re.fullmatch` should be. It accepts a phone of 11 digits, as it looks only at the start. A year may go by before anybody notices.\n\nThe test is simple, and has three lists:\n\n1. **A good line** that passes all of the rules.\n2. **Good, at the edge:** a quantity of 1 and of 500, a phone that is allowed to be empty, a delivery on the same day. This is where a `<` in place of a `<=` shows up.\n3. **Bad lines:** each is the good line **with a single change**, next to the name of the only rule that has to catch it.\n\nThe set `untested` tells you which rule has no bad line. So no new rule comes in without a test.\n\nReal bad lines are better than those that you invent. Each time that a line has fooled you at work, put it on the list, after changing the name and the phone.'),
      `import re

RULES = {
    "phone": lambda r: r["phone"] is None or bool(re.match(r"05\\d{8}", r["phone"])),
    "quantity": lambda r: 1 <= r["quantity"] <= 500,
    "delivery after order": lambda r: r["delivered"] is None or r["delivered"] >= r["ordered"],
}
GOOD = {"phone": "0551234567", "quantity": 1, "ordered": "2026-06-01", "delivered": "2026-06-01"}
SAME_GOOD = [{"phone": None}, {"quantity": 500}, {"delivered": None}, {"delivered": "2027-01-01"}]           # at the edge, and still right
BAD = [                                                             # one change to the good line, and the only rule that may notice it
    ({"phone": "055123456"}, "phone"), ({"phone": "05512345678"}, "phone"), ({"phone": ""}, "phone"),
    ({"quantity": 0}, "quantity"), ({"quantity": 501}, "quantity"),
    ({"delivered": "2026-05-31"}, "delivery after order"),
]


def broken(row):
    return [name for name, ask in RULES.items() if not ask(row)]


def try_rules():
    for change in [{}, *SAME_GOOD]:
        if broken(GOOD | change):
            print("refuses what is right:", change, broken(GOOD | change))
    for change, name in BAD:
        if broken(GOOD | change) != [name]:
            print("does not notice:", change, "->", broken(GOOD | change))
    untested = RULES.keys() - {name for _, name in BAD}
    print("rules without a bad line:", sorted(untested) or "none")


try_rules()
RULES["phone"] = lambda r: r["phone"] is None or bool(re.fullmatch(r"05\\d{8}", r["phone"]))
print("-- after the repair")
try_rules()`,
      B('كان في الاختبار صف سيئ واحد، فيه خمسة أخطاء معاً. نجح الاختبار حتى بعد أن حُذفت أربع قواعد، لأن الخامسة وحدها كانت تكفي لرفضه.', 'The test had one bad line, with five mistakes in it. It still passed after four of the rules had been removed, as the fifth was enough to refuse that line.'), { run: 1 })
  ],
  practice: [
    P('أضف إلى المثال الأول قاعدة: لا يزيد السعر على 5,000.', 'Add a rule to the first example: the price is not above 5,000.', 'سطر واحد في `RULES`. وانتبه: أتريد أن يُرفض السعر الفارغ هنا أيضاً؟', 'One line in `RULES`. And take care: should an empty price be refused here, too?'),
    P('في المثال الأول اعكس القاعدة الرابعة إلى `~(t["quantity"] <= 0)`، ثم اجعل كمية فارغة.', 'In the first example, turn the fourth rule into `~(t["quantity"] <= 0)`, and then make a quantity empty.', 'الفارغ يمر الآن. الجملتان تبدوان متساويتين، وليستا كذلك مع الفراغ.', 'The empty one passes now. The two sentences look equal, and are not, once something is empty.'),
    P('ثبّت pandera وشغّل المثال الثاني، ثم احذف `lazy=True`.', 'Install pandera, run the second example, and then remove the `lazy=True`.', 'الخطأ الآن `SchemaError` (بلا s)، وفيه قاعدة واحدة فقط.', 'The error is now a `SchemaError` (without the s), and has only one rule in it.'),
    P('احفظ `order_rules.py` و`test_order_rules.py` وشغّل `pytest`، ثم احذف قاعدة من النموذج.', 'Save `order_rules.py` and `test_order_rules.py`, run `pytest`, and then remove a rule from the model.', 'يفشل اختبار باسم تلك القاعدة. وإن لم يفشل شيء فالقاعدة بلا اختبار.', 'A test fails, with the name of that rule. If nothing fails, the rule had no test.'),
    P('في المثال الرابع كم صفاً بلا باركود يكفي لرفض الملف؟ غيّر الرقم حتى تتغير الحالة.', 'In the fourth example, how many lines without a barcode are enough to refuse the file? Change the number until the state changes.', '41 من 200: الحد «أكثر من 20%»، فـ 40 ما زالت مقبولة.', '41 of 200: the limit is “more than 20%”, so 40 are still accepted.'),
    P('أضف إلى المثال الخامس قاعدة رابعة بلا صف سيئ.', 'Add a fourth rule to the fifth example, without a bad line.', 'يظهر اسمها في `rules without a bad line`. الآن اكتب لها الصف.', 'Its name shows up under `rules without a bad line`. Now write the line for it.')
  ],
  drills: [
    D(B('اكتب `check(rows, rules)`: ‏`rules` قاموس `اسم: دالة(صف)` تعيد True للسليم. أعد `(good, refused)`، والمرفوض قائمة `(رقم السطر، [كل الأسباب])` والسطر الأول 2. وقاعدة ترفع خطأ تُحسب مكسورة، وسببها `"الاسم (KeyError)"` باسم الخطأ.', 'Write `check(rows, rules)`: `rules` is a dictionary `name: function(row)` that returns True for a good row. Return `(good, refused)`, where refused is a list of `(number of the line, [all reasons])`, and the first line is 2. A rule that raises an error counts as broken, and its reason is `"the name (KeyError)"`, with the name of the error.'),
      `def check(rows, rules):
    good, refused = [], []
    for line, row in enumerate(rows):
        for name, ask in rules.items():
            if not ask(row):
                refused.append((line, [name]))
                break
        else:
            good.append(row)
    return good, refused`,
      { test: `rules = {"price above 0": lambda r: r["price"] > 0, "known unit": lambda r: r["unit"] in ("box", "piece"), "adds up": lambda r: r["price"] * r["n"] == r["total"]}
a, b, c, d = {"price": 2, "unit": "box", "n": 3, "total": 6}, {"price": -1, "unit": "?", "n": 1, "total": 5}, {"unit": "box", "n": 1, "total": 1}, {"price": "4", "unit": "box", "n": 1, "total": 4}
good, refused = check([a, b, c, d], rules)
assert good == [a], good
assert refused == [(3, ["price above 0", "known unit", "adds up"]), (4, ["price above 0 (KeyError)", "adds up (KeyError)"]), (5, ["price above 0 (TypeError)", "adds up"])], refused
assert check([], rules) == ([], [])
assert check([a, a], {}) == ([a, a], [])` },
      [B('`enumerate(rows, 2)`، واجمع الأسباب في قائمة، ثم انظر أهي فارغة.', '`enumerate(rows, 2)`, collect the reasons in a list, and then see whether it is empty.'), B('`except Exception as error:` ثم `type(error).__name__`.', '`except Exception as error:`, and then `type(error).__name__`.')],
      `def check(rows, rules):
    good, refused = [], []
    for line, row in enumerate(rows, 2):
        reasons = []
        for name, ask in rules.items():
            try:
                if not ask(row):
                    reasons.append(name)
            except Exception as error:
                reasons.append(f"{name} ({type(error).__name__})")
        if reasons:
            refused.append((line, reasons))
        else:
            good.append(row)
    return good, refused`),
    D(B('اكتب `broken(table, rules)`: جدول pandas، و`rules` قاموس `اسم: دالة(الجدول)` تعيد عمود True وFalse، وقد يكون فيه `<NA>`. أعد قاموس `اسم: عدد المكسور`، فقط لما كُسر، الأكثر أولاً. و`<NA>` يُحسب مكسوراً.', 'Write `broken(table, rules)`: a pandas table, and `rules` as a dictionary `name: function(table)` that returns a column of True and False, which may have an `<NA>` in it. Return a dictionary `name: how many are broken`, only for those that are, the most first. An `<NA>` counts as broken.'),
      `import pandas as pd

def broken(table, rules):
    return {name: int((~rule(table)).sum()) for name, rule in rules.items()}`,
      { test: `t = pd.DataFrame({"n": pd.array([3, None, -1, None, 9], dtype="Int64"), "price": [1.0, None, 2.0, -5.0, 3.0], "unit": ["box", "box", "?", "box", None]}, index=[4, 4, 7, 8, 9])
rules = {"price": lambda t: t["price"] > 0, "n above 0": lambda t: t["n"] > 0, "n at most 9": lambda t: t["n"].isna() | (t["n"] <= 9), "unit": lambda t: t["unit"].isin(["box"])}
got = broken(t, rules)
assert got == {"n above 0": 3, "price": 2, "unit": 2}, got
assert list(got)[0] == "n above 0" and all(type(v) is int for v in got.values())
assert broken(t.iloc[:0], rules) == {}` },
      [B('`rule(table).fillna(False).astype(bool)` تجعل المجهول مكسوراً.', '`rule(table).fillna(False).astype(bool)` makes what is unknown broken.')],
      `import pandas as pd

def broken(table, rules):
    counts = {name: int((~rule(table).fillna(False).astype(bool)).sum()) for name, rule in rules.items()}
    return {name: n for name, n in sorted(counts.items(), key=lambda item: -item[1]) if n}`),
    D(B('حقول يعتمد بعضها على بعض. اكتب `problems(order)` وتعيد قائمة بهذا الترتيب: `"delivered: no date"` إن كانت الحالة `delivered` بلا `delivered_on`، و`"date without delivery"` إن وُجد التاريخ والحالة غير ذلك، و`"delivered before ordered"`، و`"cash above 1000"` إن كان الدفع `cash` والمجموع أكبر من 1000. الحقل قد يكون غائباً أو `None`، والتواريخ نص `YYYY-MM-DD`.', 'Fields that depend on each other. Write `problems(order)`, which returns a list in this order: `"delivered: no date"` if the status is `delivered` and there is no `delivered_on`; `"date without delivery"` if there is a date, and the status is another one; `"delivered before ordered"`; and `"cash above 1000"` if the payment is `cash` and the total is more than 1000. A field may be absent or `None`, and the dates are texts, `YYYY-MM-DD`.'),
      `def problems(order):
    found = []
    if order["status"] == "delivered" and not order["delivered_on"]:
        found.append("delivered: no date")
    if order["delivered_on"] < order["ordered_on"]:
        found.append("delivered before ordered")
    return found`,
      { test: `base = {"status": "new", "ordered_on": "2026-06-03", "total": 50, "payment": "card"}
assert problems(base) == []
assert problems(base | {"status": "delivered", "delivered_on": "2026-06-03"}) == [], "the same day is fine"
assert problems(base | {"status": "delivered"}) == ["delivered: no date"]
assert problems(base | {"status": "delivered", "delivered_on": None}) == ["delivered: no date"]
assert problems(base | {"delivered_on": "2026-06-01", "payment": "cash", "total": 1000.01}) == ["date without delivery", "delivered before ordered", "cash above 1000"]
assert problems(base | {"payment": "cash", "total": 1000}) == [] and problems(base | {"total": 5000}) == []
assert problems({"status": "delivered", "delivered_on": "2026-06-01", "ordered_on": None, "payment": "cash", "total": None}) == [], "what is empty has a rule elsewhere"` },
      [B('`order.get("delivered_on")` مرة واحدة في الأعلى، ثم قارن فقط حين يوجد التاريخان.', '`order.get("delivered_on")` once, at the top, and compare only if both dates are there.')],
      `def problems(order):
    status, ordered, delivered = order.get("status"), order.get("ordered_on"), order.get("delivered_on")
    found = []
    if status == "delivered" and not delivered:
        found.append("delivered: no date")
    if delivered and status != "delivered":
        found.append("date without delivery")
    if delivered and ordered and delivered < ordered:
        found.append("delivered before ordered")
    if order.get("payment") == "cash" and (order.get("total") or 0) > 1000:
        found.append("cash above 1000")
    return found`),
    D(B('اكتب `gate(total, broken, rules)`: ‏`broken` قاموس `قاعدة: عدد الصفوف`، و`rules` قاموس `قاعدة: (ماذا, الحد)` حيث «ماذا» `"refuse"` أو `"note"` والحد نسبة. أعد `("file", أسماء)` إن تجاوزت قاعدة حدها (أبجدياً)، وإلا `("lines", أسماء)` إن كُسرت قاعدة `refuse`، وإلا `("ok", [])`. وملف بلا صفوف `("file", ["empty"])`. وقاعدة ليست في `rules`: ‏`KeyError`.', 'Write `gate(total, broken, rules)`: `broken` is a dictionary `rule: number of lines`, and `rules` is `rule: (what, limit)`, where “what” is `"refuse"` or `"note"`, and the limit is a share. Return `("file", names)` if rules went over their limit (in the order of the alphabet), or else `("lines", names)` if a `refuse` rule is broken, or else `("ok", [])`. A file without lines is `("file", ["empty"])`. A rule that is not in `rules` is a `KeyError`.'),
      `def gate(total, broken, rules):
    for name, count in broken.items():
        if count / total >= rules[name][1]:
            return "file", [name]
    return ("lines", list(broken)) if broken else ("ok", [])`,
      { test: `rules = {"price": ("refuse", 0.05), "unit": ("refuse", 0.05), "barcode": ("note", 0.2)}
for total, broken, want in ((200, {}, ("ok", [])), (200, {"price": 10, "barcode": 40}, ("lines", ["price"])), (200, {"price": 11}, ("file", ["price"])), (200, {"barcode": 40}, ("ok", [])),
                            (200, {"unit": 50, "barcode": 41, "price": 1}, ("file", ["barcode", "unit"])), (0, {}, ("file", ["empty"])), (200, {"unit": 2, "price": 0}, ("lines", ["unit"])), (200, {"unit": 2, "price": 1}, ("lines", ["price", "unit"]))):
    assert gate(total, broken, rules) == want, (total, broken, gate(total, broken, rules))
try:
    gate(10, {"colour": 1}, rules)
except KeyError:
    pass
else:
    raise AssertionError("an unknown rule has to be an error")` },
      [B('اجمع كل من تجاوز الحد أولاً. والحد نفسه مقبول: `count > limit * total`.', 'First collect all that went over the limit. Exactly at the limit is fine: `count > limit * total`.')],
      `def gate(total, broken, rules):
    if not total:
        return "file", ["empty"]
    over = sorted(name for name, count in broken.items() if count > rules[name][1] * total)
    if over:
        return "file", over
    refused = sorted(name for name, count in broken.items() if count and rules[name][0] == "refuse")
    return ("lines", refused) if refused else ("ok", [])`),
    D(B('اكتب `weak(rules, good, bad)`: ‏`rules` قاموس `اسم: دالة(صف)`، و`good` صفوف سليمة، و`bad` قائمة `(صف, اسم القاعدة)`. أعد قاموس `اسم: مشكلة` لأول مشكلة من هذه: `"refuses a good line"`، ثم `"has no bad line"`، ثم `"misses a bad line"`، ثم `"also refuses the line of another"` إن رفضت صفاً مكتوباً لقاعدة غيرها. والسليمة لا تظهر.', 'Write `weak(rules, good, bad)`: `rules` is a dictionary `name: function(row)`, `good` are good rows, and `bad` is a list of `(row, name of the rule)`. Return a dictionary `name: problem` with the first problem of these: `"refuses a good line"`, then `"has no bad line"`, then `"misses a bad line"`, then `"also refuses the line of another"` if it refused a row that was written for another rule. A rule without a problem is not in it.'),
      `def weak(rules, good, bad):
    return {name: "misses a bad line" for name, ask in rules.items() if all(ask(row) for row, _ in bad)}`,
      { test: `rules = {"n": lambda r: 1 <= r["n"] <= 5, "n small": lambda r: r["n"] < 5, "phone": lambda r: r["p"].startswith("05"), "unit": lambda r: r["u"] == "box", "never": lambda r: True, "city": lambda r: r["c"] != ""}
ok = {"n": 1, "p": "0551234567", "u": "box", "c": "Abha"}
good = [ok, ok | {"n": 5}]
bad = [(ok | {"n": 0}, "n"), (ok | {"n": 6}, "n"), (ok | {"n": 9}, "n small"), (ok | {"p": "055"}, "phone"), (ok | {"p": "966"}, "phone"), (ok | {"c": ""}, "city")]
got = weak(rules, good, bad)
assert got == {"n": "also refuses the line of another", "n small": "refuses a good line", "phone": "misses a bad line", "unit": "has no bad line", "never": "has no bad line"}, got
assert weak({"city": rules["city"]}, good, [(ok | {"c": ""}, "city")]) == {}` },
      [B('لكل قاعدة: `own` صفوفها هي، و`others` صفوف غيرها.', 'For each rule: `own` are the rows of its own, and `others` are those of the rest.'), B('أربعة `if`/`elif` بالترتيب المكتوب.', 'Four `if`/`elif`, in the order that is written.')],
      `def weak(rules, good, bad):
    found = {}
    for name, ask in rules.items():
        own = [row for row, rule in bad if rule == name]
        others = [row for row, rule in bad if rule != name]
        if not all(ask(row) for row in good):
            found[name] = "refuses a good line"
        elif not own:
            found[name] = "has no bad line"
        elif any(ask(row) for row in own):
            found[name] = "misses a bad line"
        elif not all(ask(row) for row in others):
            found[name] = "also refuses the line of another"
    return found`)
  ],
  code: [
    C(B('`order_rules.py`: القواعد، والفصل بين الجيد والمرفوض', '`order_rules.py`: the rules, and the parting of good and refused'), `"""order_rules.py: the rules of an order file.     python order_rules.py orders.csv"""
import sys
from pathlib import Path

import pandas as pd
import pandera.pandas as pa

MOST_REFUSED = 0.05                                                # more than this, and the file as a whole is wrong


class Orders(pa.DataFrameModel):
    id: int = pa.Field(unique=True)
    phone: str = pa.Field(str_matches=r"^05\\d{8}$", nullable=True)
    city: str = pa.Field(isin=["Riyadh", "Abha", "Taif", "Jeddah"])
    quantity: int = pa.Field(ge=1, le=500)
    price: float = pa.Field(gt=0)
    total: float

    class Config:
        strict, coerce = True, True

    @pa.dataframe_check(name="quantity x price = total")
    def adds_up(cls, t: pd.DataFrame) -> pd.Series:
        return ~((t["quantity"] * t["price"] - t["total"]).abs() >= 0.005)      # written so that an empty price is left to its own rule


def split(table: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame]:
    """The good lines with their types, and the refused ones as they came, with all of their reasons."""
    table = rest = table.reset_index(drop=True)
    reasons = pd.Series(dtype=object)
    while True:                                                    # a text among the numbers hides what comes after it, so look again
        try:
            good = Orders.validate(rest, lazy=True)
            return good, table.loc[reasons.index].assign(why=reasons).sort_index()
        except pa.errors.SchemaErrors as error:
            cases = error.failure_cases
        lines = cases[cases["index"].notna() & ~cases["check"].str.startswith("dtype(")]
        if lines.empty:                                            # it is not about a line: a column is missing, or is not in the rules
            raise ValueError("; ".join(f"{c.check}: {c.failure_case}" for c in cases.itertuples()))
        lines = lines.assign(why=lines["check"].where(lines["schema_context"] != "Column", lines["column"].astype(str) + " " + lines["check"]))
        found = lines.drop_duplicates(["index", "why"]).groupby("index")["why"].agg("; ".join)
        reasons, rest = pd.concat([reasons, found]), rest.drop(index=found.index)


if __name__ == "__main__":
    path = Path(sys.argv[1])
    table = pd.read_csv(path, dtype=str)                           # text: a phone keeps its 0, and the rules set the types
    good, refused = split(table)
    refused.insert(0, "line", refused.index + 2)                   # the number that a person sees in Excel
    refused.to_csv(path.with_suffix(".refused.csv"), index=False)
    print(f"{len(good)} good, {len(refused)} refused, see {path.with_suffix('.refused.csv').name}")
    if len(refused) > MOST_REFUSED * len(table):
        sys.exit("too many: nothing of this file was used")
    good.to_parquet(path.with_suffix(".parquet"), index=False)`, { show: 1 }),
    C(B('`test_order_rules.py`: لكل قاعدة صف لا يرفضه غيرها', '`test_order_rules.py`: for each rule, a line that no other refuses'), `"""test_order_rules.py: each rule has a line that only it may refuse."""
import pandas as pd
import pytest
from order_rules import Orders, split

GOOD = {"id": "1", "phone": "0551234567", "city": "Abha", "quantity": "2", "price": "10.50", "total": "21.00"}


def try_line(**change):
    good, refused = split(pd.DataFrame([GOOD | {"id": "99"}, GOOD | change]))          # a good neighbour, who has to survive
    return len(good), refused["why"].tolist()


@pytest.mark.parametrize("change", [{}, {"phone": None}, {"quantity": "1", "total": "10.5"}, {"quantity": "500", "total": "5250"}, {"total": "21.004"}])
def test_right_and_near_the_edge(change):
    assert try_line(**change) == (2, [])


@pytest.mark.parametrize("change, rule", [
    ({"phone": "055123456"}, "phone str_matches"), ({"phone": "05512345678"}, "phone str_matches"), ({"phone": "+966551234567"}, "phone str_matches"),
    ({"city": "Atlantis"}, "city isin"), ({"city": None}, "city not_nullable"),
    ({"quantity": "0", "total": "0"}, "quantity greater_than_or_equal_to"), ({"quantity": "501", "total": "5260.5"}, "quantity less_than_or_equal_to"),
    ({"price": "0", "total": "0"}, "price greater_than"), ({"total": "21.01"}, "quantity x price = total"),
    ({"quantity": "two"}, "quantity coerce_dtype"), ({"price": None}, "price"), ({"id": "x"}, "id coerce_dtype"),
])
def test_only_this_rule(change, rule):
    good, why = try_line(**change)
    assert good == 1 and len(why) == 1 and why[0].startswith(rule) and ";" not in why[0], why


def test_the_same_id_twice_refuses_both():
    good, refused = split(pd.DataFrame([GOOD, GOOD, GOOD | {"id": "2"}]))
    assert good["id"].tolist() == [2] and refused["why"].tolist() == ["id field_uniqueness"] * 2


def test_a_word_among_the_numbers_does_not_hide_the_other_lines():
    good, refused = split(pd.DataFrame([GOOD | {"quantity": "two"}, GOOD | {"id": "2", "total": "9"}, GOOD | {"id": "3", "price": "-1"}, GOOD | {"id": "4"}]))
    assert good["id"].tolist() == [4] and refused.index.tolist() == [0, 1, 2]


@pytest.mark.parametrize("table", [pd.DataFrame([GOOD]).drop(columns="price"), pd.DataFrame([GOOD]).assign(colour="red")])
def test_another_column_stops_the_whole_file(table):
    with pytest.raises(ValueError, match="price|colour"):
        split(table)


def test_the_good_lines_have_their_types():
    good, _ = split(pd.DataFrame([GOOD]))
    assert [str(kind) for kind in good.dtypes] == ["int64", "str", "str", "int64", "float64", "float64"]
    assert list(good.columns) == list(Orders.to_schema().columns)`, { show: 1 })
  ],
  words: [
    W('pandera', 'مكتبة تكتب قواعد جدول pandas أو Polars وتفحصها', 'a library that describes and checks a table', 'pandera found four broken rules in one run.'),
    W('violation', 'مخالفة: قيمة كسرت قاعدة', 'a value that breaks a rule', 'The report lists each violation with its line.'),
    W('severity', 'درجة الخطورة: رفض أم ملاحظة', 'how serious something is', 'Start a new rule with a low severity.'),
    W('mask', 'عمود من True وFalse يختار صفوفاً', 'a column of True and False that chooses rows', 'The mask is True for the good lines.'),
    W('declarative', 'تصف ما تريد، لا كيف يُنفذ', 'saying what should be true, and not how to check it', 'A schema is declarative, so people can read it.'),
    W('to violate', 'يخالف قاعدة', 'to break a rule', 'Two orders violate the rule about cash.')
  ],
  read: [
    R('pandera: DataFrame Models', 'https://pandera.readthedocs.io/en/stable/dataframe_models.html', 'النماذج، والفحص بين الأعمدة، والإعدادات.', 'Models, checks across columns, and the settings.'),
    R('pandera: Lazy Validation', 'https://pandera.readthedocs.io/en/stable/lazy_validation.html', 'صفحة قصيرة عن lazy وجدول failure_cases.', 'A short page on lazy, and the table of failure_cases.')
  ],
  challenge: B('اكتب نموذج pandera لملف حقيقي من عملك: ست قواعد على الأقل، واحدة منها بين عمودين. اكتب لكل قاعدة صفاً سيئاً لا يمسكه غيرها. ثم شغّله على ثلاثة ملفات قديمة، واكتب بجانب كل قاعدة كم رفضت، وهل كان الرفض صواباً.',
    'Write a pandera model for a real file of your work, with six rules at least, one of them across two columns. For each rule, write a bad line that no other rule catches. Then run it on three old files, and write next to each rule how many lines it refused, and whether that was right.'),
  quiz: [
    Q(B('ماذا تفعل `lazy=True` في pandera؟', 'What does `lazy=True` do in pandera?'), [B('تجمع كل الأخطاء ثم ترفعها معاً', 'It collects all errors, and raises them once'), B('تؤجل الفحص حتى تُقرأ القيمة لأول مرة', 'It waits with the check until a value is really needed'), B('تفحص عيّنة صغيرة من الصفوف فقط', 'It checks only a small sample of the rows'), B('تصلح الأخطاء البسيطة وحدها', 'It repairs simple errors by itself')], B('بدونها يتوقف الفحص عند أول قاعدة مكسورة، فتصلح واحدة كل مرة.', 'Without it, the check stops at the first broken rule, and you repair one at a time.')),
    Q(B('سعر فارغ، والقاعدة `t["price"] > 0`. ماذا تعطي لهذا الصف؟', 'A price is empty, and the rule is `t["price"] > 0`. What does it give for that row?'), [B('`False`: الصف مرفوض', '`False`: the row is refused'), B('`True`: الفارغ يمر', '`True`: what is empty passes'), B('خطأ `TypeError`', 'A `TypeError`'), B('صفراً', 'A zero')], B('كل مقارنة مع NaN تعطي False. فإن أردت قاعدة أخرى للفراغ فاكتب `isna() |` قبلها.', 'Each comparison with NaN is False. If emptiness has another rule, write an `isna() |` before it.')),
    Q(B('60% من صفوف الملف فيها وحدة لا نعرفها. ما الأفضل؟', '60% of the lines of a file have a unit that we do not know. What is best?'), [B('رفض الملف، وسؤال المورد', 'Refuse the file, and ask the supplier'), B('قبول الـ 40% الباقية كما هي', 'Take the other 40%, as they are fine'), B('تحويلها إلى أقرب وحدة نعرفها', 'Turn it into the nearest unit that we know'), B('حذف القاعدة، فهي قديمة', 'Remove the rule, as it is out of date')], B('شيء تغيّر عند المورد. وما بقي ليس صورة عادلة من الملف، فمجموعه خطأ.', 'Something has changed at the supplier. What is left is not a fair picture of the file, so its total is wrong.')),
    Q(B('القاعدة `re.match(r"05\\d{8}", phone)` تقبل `05512345678`. لماذا؟', 'The rule `re.match(r"05\\d{8}", phone)` accepts `05512345678`. Why?'), [B('لا تشترط نهاية النص', 'It does not look at the end'), B('لأن `\\d{8}` تعني ثمانية أو أكثر', 'As `\\d{8}` means eight or more'), B('لأن الصفر في البداية يُهمل', 'As a 0 at the start is left out'), B('لأن الهاتف نص، لا رقم', 'As the phone is a text, and not a number')], B('استعمل fullmatch، أو اختم التعبير بنهاية النص. وصف سيئ من 11 رقماً يكشف هذا.', 'Use fullmatch, or close the pattern with the end of the text. A bad line with 11 digits finds it.')),
    Q(B('كلمة `two` في عمود الكمية. ماذا يحدث لبقية القواعد في الفحص نفسه؟', 'There is the word `two` among the quantities. What happens to the other rules in the same check?'), [B('قد تفشل بلا رقم صف، فتخفي أخطاء', 'They may fail without a row, and hide errors'), B('تعمل كالعادة على باقي الصفوف', 'They work as always on the other rows'), B('تُحذف الصفوف السيئة، ثم تعمل', 'The bad rows are dropped, and then they work'), B('تتحول الكلمة إلى صفر', 'The word becomes a zero')], B('العمود كله بقي نصاً. أخرج الصفوف التي لا تتحول، ثم افحص الباقي ثانية.', 'The whole column has stayed text. Take out the rows that cannot be turned, and check the rest again.')),
    Q(B('قاعدة جديدة صحيحة. كيف تدخلها إلى خط يعمل كل ليلة؟', 'You have a new rule, and it is right. How do you bring it into a pipeline that runs each night?'), [B('ملاحظة أولاً، ثم رفض', 'As a note first, and a refusal later'), B('رفض من الليلة، فهي صحيحة', 'As a refusal from tonight, as it is right'), B('في ملف منفصل يُشغّل باليد', 'In a separate file that somebody runs by hand'), B('مع أول إصدار في السنة الجديدة', 'With the first version of the new year')], B('ترى كم صفاً ستمسك قبل أن تمنع شيئاً. القاعدة الصحيحة قد ترفض نصف العملاء.', 'You see how many lines it catches before it stops anything. A rule that is right may refuse half of the customers.')),
    T(B('ماذا يطبع هذا؟\n\n```\nimport pandas as pd\nprice = pd.Series([3, None, -1])\nprint(int((price > 0).sum()), int((~(price <= 0)).sum()))\n```', 'What does this print?\n\n```\nimport pandas as pd\nprice = pd.Series([3, None, -1])\nprint(int((price > 0).sum()), int((~(price <= 0)).sum()))\n```'), ['1 2'], B('الفارغ ليس أكبر من صفر، وليس أصغر منه أو مساوياً. فالسؤالان يختلفان فيه.', 'What is empty is not above zero, and not at or below it. So the two questions differ on it.'), null, 'import pandas as pd\nprice = pd.Series([3, None, -1])\nprint(int((price > 0).sum()), int((~(price <= 0)).sum()))'),
    T(B('أكمل، ليصبح عمود غير معروف خطأ: ‏`pa.DataFrameSchema({...}, ____=True)`', 'Complete it, so that an unknown column is an error: `pa.DataFrameSchema({...}, ____=True)`'), ['strict'], B('بدونها يمر العمود الجديد بصمت. و"filter" بدل True تحذفه.', 'Without it, a new column passes in silence. With "filter" in place of True, it is dropped.')),
    O(B('رتّب فحص ملف وصل الآن.', 'Put the checking of a file that has just arrived in order.'), [B('هل الأعمدة هي المتفق عليها؟', 'Are the columns those that we agreed on?'), B('حوّل الأنواع، وأخرج ما لا يتحول', 'Turn the types, and take out what cannot be turned'), B('افحص القيم، ثم ما بين الأعمدة', 'Check the values, and then the rules across columns'), B('كم رُفض؟ أهو أكثر من الحد؟', 'How many were refused? Is it above the limit?')], B('كل خطوة تحتاج إلى التي قبلها: لا تقارن أرقاماً قبل أن تصير أرقاماً.', 'Each step needs the one before it: you cannot compare numbers before they are numbers.'))
  ]
};
