// Python week 32, day 3 — agreeing with the source: files that change without a word, a contract as a file, what breaks the readers, one reader for each version, and a letter that a supplier can act on.
// Checked 2026-12-31 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اتفاق مع مصدر البيانات', 'An agreement with the source'),
  goal: B('تكتشف أن ملفاً تغيّر قبل أن يفسد أرقامك، وتكتب عقداً يقرؤه المورد والبرنامج، وتعرف أي تغيير يكسر عمل غيرك، وترد على الملف السيئ برسالة تُصلح السبب.',
    'You find out that a file has changed before it spoils your numbers. You write a contract that both the supplier and the program can read, know which change breaks the work of others, and answer a bad file with a letter that repairs the cause.'),
  learn: [
    L(B('الملف يتغير، ولا أحد يخبرك', 'The file changes, and nobody tells you'),
      B('قواعد الأمس تفترض أن الملف هو الملف. لكن المورد حدّث برنامجه، فوصل يوم الأحد ملف آخر بالاسم نفسه: عمود تغيّر اسمه، وآخر جديد، وسعر بفاصلة. هذا اسمه schema drift.\n\nولماذا هو خطير؟ لأن نصفه **لا يرفع خطأ**. `row.get("stock")` تعيد `None` بهدوء، والعمود الجديد لا يقرؤه أحد، و`"42,50"` بعد `replace(",", "")` تصير 4250.\n\nالحماية بسيطة: احفظ **بنية** الملف (أسماء الأعمدة ونوع كل واحد) من آخر مرة نجح فيها، وقارن قبل أن تقرأ أي قيمة. أربعة أسئلة:\n\n- ما الذي ذهب؟\n- ما الذي جاء؟\n- هل يشبه الجديدُ الذاهبَ؟ (`difflib` تقترح، والإنسان يقرر)\n- هل تغيّر نوع عمود بقي اسمه؟\n\nانظر إلى `stock`: كان عدداً، وصار فيه `120+`. الاسم لم يتغير، والمعنى تغيّر.',
        'The rules of yesterday take it for granted that the file is still the file. But the supplier has a new version of a program, and on Sunday another file came under the same name: one column has a new name, another is new, and the prices have a comma. This is called schema drift.\n\nWhy is it dangerous? Because half of it **raises no error**. A `row.get("stock")` quietly returns `None`, nobody reads the new column, and `"42,50"` becomes 4250 after a `replace(",", "")`.\n\nThe protection is simple: keep the **structure** of the file (the names of the columns, and the kind of each) from the last time that it worked, and compare before you read any value. There are four questions:\n\n- What is gone?\n- What has come?\n- Does something new look like something that is gone? (`difflib` suggests, and a person decides)\n- Has the kind of a column changed, while its name stayed?\n\nLook at the `stock`: it was a whole number, and now there is a `120+` in it. The name is the same, and the meaning is not.'),
      `import csv
import difflib
import io

LAST_WEEK = "sku,name,price,unit,stock\\nA-1,Rice 5 kg,42.50,bag,120\\nA-2,Sugar 1 kg,5.75,bag,300\\n"
TODAY = "SKU,name,unit price,unit,stock,origin\\nA-1,Rice 5 kg,\\"42,50\\",bag,120+,PK\\nA-2,Sugar 1 kg,\\"5,75\\",bag,300,EG\\n"


def kind(value):
    for name, read in (("whole number", int), ("number", float)):
        try:
            read(value)
            return name
        except ValueError:
            pass
    return "text"


def structure(text):
    rows = list(csv.DictReader(io.StringIO(text)))
    return {name: "/".join(sorted({kind(row[name]) for row in rows if row[name]})) for name in rows[0]}


def compare(old, new):
    gone, came = [n for n in old if n not in new], [n for n in new if n not in old]
    for name in gone:
        near = difflib.get_close_matches(name.lower(), [c.lower() for c in came], 1, 0.5)
        same = [c for c in came if c.lower() in near]
        yield f"gone:  {name!r}" + (f" - now {same[0]!r}, perhaps?" if same else "")
        came = [c for c in came if c not in same]
    yield from (f"new:   {name!r}" for name in came)
    yield from (f"kind:  {name!r} was {old[name]}, and is {new[name]}" for name in old if name in new and old[name] != new[name])


for line in compare(structure(LAST_WEEK), structure(TODAY)):
    print(line)
print("and the prices, read as they are:", [row["unit price"] for row in csv.DictReader(io.StringIO(TODAY))])`,
      B('قرأ الأعمدة بأرقامها: `row[2]` هو السعر. أضاف المورد عموداً في البداية، فصارت الكمية سعراً، وكل القيم أرقام صحيحة الشكل. اقرأ بالاسم دائماً.', 'They read the columns by number: `row[2]` is the price. The supplier added a column at the start, the quantity became the price, and all of the values were good numbers. Always read by name.'), { run: 1 }),
    L(B('العقد: ملف واحد للناس وللبرنامج', 'The contract: one file for people and for the program'),
      B('كيف يعرف المورد ما تريد؟ من بريد قديم، أو من مكالمة. اكتبه في **عقد بيانات** (data contract): ملف صغير، يعيش مع الكود في git، وفيه ما اتفقتما عليه:\n\n- **الأعمدة:** الاسم والنوع والحدود، وأيها قد يغيب.\n- **المعنى والوحدة:** هذا أهم ما فيه. `price` رقم، لكن بأي عملة؟ ومع الضريبة أم قبلها؟ للقطعة أم للكرتون؟\n- **الموعد:** كل أحد قبل الثامنة. فبعد الثامنة تعرف أن شيئاً حدث.\n- **الصاحب:** من يجيب حين ينكسر.\n- **النسخة:** لأنه سيتغير.\n\nو`tomllib` في بايثون نفسها تقرأ هذا الشكل، كما في `pyproject.toml`.\n\nوالفكرة المهمة: الفاحص **يُبنى من العقد**. لا يوجد مكان ثانٍ كُتب فيه أن السعر فوق الصفر. فلا يستطيع الملف والبرنامج أن يقولا شيئين مختلفين.\n\nوفي الشركات الكبيرة شكل مشترك لهذا الملف اسمه Open Data Contract Standard. ابدأ بملفك الصغير، والأسئلة نفسها.',
        'How does the supplier know what you need? From an old email, or a phone call. Write it into a **data contract**: a small file that lives next to the code, in git, with what the two of you have agreed on:\n\n- **The columns:** name, type and limits, and which of them may be absent.\n- **The meaning and the unit:** this is the most important part. A `price` is a number, but in which currency? With VAT, or without? For a piece, or for a carton?\n- **The time:** each Sunday, before eight. So after eight you know that something has happened.\n- **The owner:** who answers when it breaks.\n- **The version:** as it will change.\n\nPython itself reads this form with `tomllib`, as with your `pyproject.toml`.\n\nHere is the important idea: the checker is **built from the contract**. There is no second place that says that a price is above zero. So the paper and the program can never say two different things.\n\nLarge companies have a common form for such a file, the Open Data Contract Standard. Begin with your small one, as the questions are the same.'),
      `import tomllib

CONTRACT = tomllib.loads("""
name = "supplier price list"
version = "2.1"
owner = "Najd Foods, sales office"             # who answers when it breaks
arrives = "each Sunday, before 08:00"

[columns]
sku   = { type = "text", unique = true, meaning = "our item number" }
price = { type = "number", above = 0, meaning = "SAR for one unit, without VAT" }
unit  = { type = "text", one_of = ["piece", "box", "carton"] }
stock = { type = "whole", least = 0, optional = true }
""")
TYPES = {"text": str, "number": float, "whole": int}
LIMITS = {"above": lambda v, limit: v > limit, "least": lambda v, limit: v >= limit, "one_of": lambda v, limit: v in limit}


def read(row, columns):
    """The row with its types, and what the contract does not allow. The rules live in the contract, and only there."""
    clean, wrong = {}, [f"{name}: not in the contract" for name in row if name not in columns]
    for name, rule in columns.items():
        text = str(row.get(name) or "").strip()
        if not text:
            clean[name] = None
            wrong += [] if rule.get("optional") else [f"{name}: empty"]
            continue
        try:
            value = clean[name] = TYPES[rule["type"]](text)
        except ValueError:
            wrong.append(f"{name}: {text!r} is not a {rule['type']}")
            continue
        wrong += [f"{name}: {value!r}, {limit} {rule[limit]}" for limit, holds in LIMITS.items() if limit in rule and not holds(value, rule[limit])]
    return clean, wrong


for row in ({"sku": " A-1 ", "price": "42.50", "unit": "box"}, {"sku": "A-2", "price": "0", "unit": "pallet", "stock": "12+", "colour": "red"}):
    clean, wrong = read(row, CONTRACT["columns"])
    print("bad: " if wrong else "good:", "; ".join(wrong) or clean)`,
      B('كان العقد ملف Word جميلاً من 14 صفحة، والفاحص في بايثون. بعد ستة أشهر قال الأول «الوحدة: قطعة أو كرتون»، وقبل الثاني خمس وحدات. ولا أحد يعرف أيهما الصحيح.', 'The contract was a fine Word file of 14 pages, and the checker was in Python. Six months later the first said “the unit: piece or carton”, and the second accepted five units. Nobody knew which of the two was right.'), { run: 1 }),
    L(B('أي تغيير يكسر عمل غيرك؟', 'Which change breaks the work of others?'),
      B('الآن انظر من الجهة الأخرى. جدولك `daily` يقرؤه ثلاثة أشخاص. أنت **المنتج** (producer) وهم **المستهلكون** (consumers). أي تعديل تستطيع أن تفعله اليوم، وأيها يحتاج إلى إذنهم؟\n\n| التغيير | لمن يقرأ |\n|---|---|\n| عمود جديد | آمن، إن كانوا يتجاهلون ما لا يعرفون |\n| عمود حُذف، أو تغيّر اسمه أو نوعه | يكسر |\n| عمود صار قد يكون فارغاً | يكسر: لم يحسب أحد حسابه |\n| قيمة جديدة في قائمة (`pallet`) | يكسر: `if` بلا `else` |\n| **المعنى** تغيّر، والاسم نفسه | يكسر، **ولا خطأ يظهر** |\n\nالأخير أسوأها. السعر كان قبل الضريبة وصار معها، والرقم ما زال رقماً. لذلك المعنى مكتوب في العقد، ويُقارن مثل النوع.\n\nوالنسخة تقول هذا برقمين: ما يكسر يزيد الأول (`1.4` ← `2.0`)، والآمن يزيد الثاني (`1.4` ← `1.5`).\n\n**وحين لا بد من تغيير يكسر:** لا تبدّل العمود، بل أضف جديداً بجانبه. أخبرهم بموعد، وابقَ على الاثنين مدة، وانظر من ما زال يقرأ القديم، ثم احذفه.',
        'Now look from the other side. Three people read your table `daily`. You are the **producer**, and they are the **consumers**. Which change can you make today, and which one needs their yes?\n\n| The change | For those who read |\n|---|---|\n| a new column | safe, if they leave out what they do not know |\n| a column is gone, or has another name or type | breaks |\n| a column may now be empty | breaks: nobody has reckoned with it |\n| a new value in a list (`pallet`) | breaks: an `if` without an `else` |\n| the **meaning** is another, and the name is the same | breaks, **and no error shows up** |\n\nThe last one is the worst. The price was without VAT, now it is with it, and the number is still a number. So the meaning stands in the contract, and is compared just like the type.\n\nThe version says this with two numbers: what breaks raises the first (`1.4` becomes `2.0`), and what is safe raises the second (`1.4` becomes `1.5`).\n\n**When you cannot avoid a change that breaks:** do not change the column, but put a new one next to it. Tell them a date, keep both for a while, see who still reads the old one, and then remove it.'),
      `V1 = {"sku": {"type": "text"}, "price": {"type": "number", "above": 0, "meaning": "SAR, without VAT"}, "unit": {"type": "text", "one_of": ["piece", "box"]},
      "stock": {"type": "whole", "optional": True}}


def changes(old, new):
    """Seen by the people who READ the data: what can break their code or their numbers?"""
    for name in old.keys() - new.keys():
        yield "BREAKS", f"{name} is gone"
    for name in new.keys() - old.keys():
        yield "safe", f"{name} is new"                                     # if the readers leave out what they do not know
    for name in old.keys() & new.keys():
        before, after = old[name], new[name]
        if before["type"] != after["type"]:
            yield "BREAKS", f"{name}: {before['type']} -> {after['type']}"
        if after.get("optional") and not before.get("optional"):
            yield "BREAKS", f"{name} may now be empty"
        for value in sorted(set(after.get("one_of", [])) - set(before.get("one_of", []))):
            yield "BREAKS", f"{name}: a value that nobody has seen, {value!r}"
        if before.get("meaning") != after.get("meaning"):
            yield "BREAKS", f"{name}: the same number means something else"


def next_version(version, found):
    first, second = map(int, version.split("."))
    return f"{first + 1}.0" if any(kind == "BREAKS" for kind, _ in found) else f"{first}.{second + 1}" if found else version


for title, new in {
    "one more column": V1 | {"origin": {"type": "text", "optional": True}},
    "a new unit": V1 | {"unit": {"type": "text", "one_of": ["piece", "box", "pallet"]}},
    "with VAT": V1 | {"price": {"type": "number", "above": 0, "meaning": "SAR, with VAT"}},
    "nothing": V1,
}.items():
    found = sorted(changes(V1, new))
    print(f"{title:16} 1.4 -> {next_version('1.4', found):5}", found)`,
      B('أصلح خطأ إملائياً في اسم عمود: `adress` صار `address`. تحسين جميل. في الصباح توقف تقرير الشحن في فرعين. حتى الإصلاح يكسر من يعتمد عليه.', 'They repaired a typing mistake in the name of a column: `adress` became `address`. A fine improvement. In the morning the shipping report of two branches had stopped. Even a repair breaks those who depend on it.'), { run: 1 }),
    L(B('قارئ لكل نسخة، وشكل واحد في الداخل', 'A reader for each version, and one form inside'),
      B('ثلاثة موردين، وكل واحد له شكله، وأحدهم غيّر شكله في أبريل. كيف لا يمتلئ برنامجك بـ `if supplier == ...`؟\n\n- **شكل واحد في الداخل:** `ours`. باقي البرنامج يعرف هذا ولا يعرف غيره.\n- **قارئ صغير لكل شكل خارجي:** يعرف أسماء ذلك الشكل، ووحداته، وضريبته، ويعيد شكلنا.\n- **اختيار القارئ من الأعمدة:** لا من التاريخ ولا من اسم الملف. فقد يرسل المورد ملفاً قديماً في يونيو.\n\nلماذا نُبقي `read_v1` بعد أن انتقل الجميع؟ لأن **الخام القديم ما زال عندك**. حين تعيد الحساب من مارس تحتاج إليه.\n\nوإن لم يناسب أي قارئ، أو ناسب اثنان: **توقف واسأل**. الأعمدة `item` و`cost` تشبه `sku` و`price`، لكن هل `cost` بالضريبة؟ التخمين هنا يكلف أكثر من مكالمة.\n\nوقاعدة قديمة تلخص الدرس: كن دقيقاً فيما ترسل، ومتسامحاً فيما تستقبل. والتسامح يعني: أقبل ما **اتفقنا** على قبوله، لا ما استطعت أن أخمنه.',
        'There are three suppliers, each with a form of their own, and one of them changed it in April. How do you keep your program from filling up with `if supplier == ...`?\n\n- **One form inside:** this is `ours`. The rest of the program knows this one, and no other.\n- **A small reader for each form outside:** it knows the names of that form, its units and its VAT, and returns our form.\n- **The columns choose the reader:** not the date, and not the name of the file. A supplier may well send an old file in June.\n\nWhy do we keep `read_v1` after everybody has moved on? As **you still have the old raw data**. When you work out March again, you need it.\n\nIf no reader fits, or two of them do: **stop and ask**. The columns `item` and `cost` look like `sku` and `price`, but is that `cost` with VAT? Here a guess is more expensive than a phone call.\n\nAn old rule sums it up: be exact in what you send, and tolerant in what you receive. And tolerant means: I accept what we have **agreed** to accept, and not whatever I was able to guess.'),
      `from decimal import Decimal


# our own form of a price: the rest of the program knows this one, and no other
def ours(sku, price, unit, stock):
    return {"sku": sku.strip().upper(), "price": Decimal(price), "unit": unit, "stock": stock}


def read_v1(row):                                      # until March: a price with VAT, and "bag" for a box
    return ours(row["sku"], (Decimal(row["price"]) / Decimal("1.15")).quantize(Decimal("0.01")), {"bag": "box"}.get(row["unit"], row["unit"]), None)


def read_v2(row):                                      # from April: without VAT, and with a stock
    stock = row.get("stock")
    return ours(row["SKU"], row["unit price"].replace(",", "."), row["unit"], int(stock) if stock else None)


READERS = [({"sku", "price", "unit"}, read_v1), ({"SKU", "unit price", "unit"}, read_v2)]      # the columns by which we know a version


def reader_for(columns):
    fitting = [read for needed, read in READERS if needed <= set(columns)]
    if len(fitting) != 1:
        raise ValueError(f"no reader for the columns {sorted(columns)}: ask the supplier, and do not guess")
    return fitting[0]


for rows in ([{"sku": "a-1", "price": "48.88", "unit": "bag"}],
             [{"SKU": "A-1", "unit price": "42,50", "unit": "box", "stock": "120", "origin": "PK"}],
             [{"item": "A-1", "cost": "42.50"}]):
    try:
        read = reader_for(rows[0].keys())
        print(read.__name__, [read(row) for row in rows])
    except ValueError as error:
        print(error)`,
      B('كتب قارئاً «ذكياً» يجد السعر بأقرب اسم. أضاف المورد عمود `old price` قبل `unit price`، فاختار القارئ الأقصر. أسبوعان من الأسعار القديمة، وكلها معقولة.', 'They wrote a “smart” reader that finds the price by the nearest name. The supplier added a column `old price` before the `unit price`, and the reader took the shorter one. Two weeks of old prices, and all of them looked reasonable.'), { run: 1 }),
    L(B('رسالة تُصلح السبب', 'A letter that repairs the cause'),
      B('رُفض 6 صفوف. إلى أين يذهب هذا الخبر؟ إن بقي في سجلك فستُرفض الستة نفسها الأسبوع القادم. **الإصلاح الحقيقي عند من كتب الملف**، وهو لا يقرأ سجلاتك ولا يعرف ما `ValueError`.\n\nرسالة يستطيع أن يعمل بها:\n\n- **النتيجة أولاً:** كم سطراً، وكم استعملنا، وماذا يحدث الآن. «أسعار الأسبوع الماضي ما زالت سارية».\n- **مجموعة حسب السبب**، والأكثر أولاً. فأربعة أسطر بالفاصلة سبب واحد، لا أربعة.\n- **ما وصل، وما اتفقنا عليه**، بكلمات العقد، لا بكلمات بايثون.\n- **رقم السطر كما يراه في Excel**، وثلاثة أمثلة تكفي.\n- **ماذا تطلب، ومتى.**\n\nوانتبه إلى ما **لا** تضعه: صفوفاً كاملة فيها أسماء عملاء وهواتف. رقم السطر يكفي.\n\nوتصلح الرسالة نفسها داخل الشركة: القسم الذي يُدخل الطلبات هو أيضاً مورد لك. ثم اكتب كم مرة تكرر كل سبب. ستحتاج إلى هذا بعد يومين، حين نبحث عن الأسباب.',
        'Six lines were refused. Where does this news go? If it stays in your log, the same six will be refused next week. **The real repair is made by whoever wrote the file**, and they do not read your logs, or know what a `ValueError` is.\n\nHere is a letter that they can act on:\n\n- **The result first:** how many lines, how many we used, and what happens now. “The prices of last week are still valid.”\n- **Grouped by the cause**, the most frequent first. Four lines with a comma are one cause, and not four.\n- **What came, and what we agreed on**, in the words of the contract, and not in those of Python.\n- **The number of the line as they see it in Excel**; three examples are enough.\n- **What you ask for, and by when.**\n\nTake care of what does **not** go in: whole lines with the names and phones of customers. The number of the line is enough.\n\nThe same letter works inside a company: the department that enters the orders is a supplier of yours, too. And write down how often each cause comes back. You will need that in two days, when we look for causes.'),
      `from collections import defaultdict

refused = [                                            # file line, column, what came, what was agreed
    (14, "price", "42,50", "a number with a point"), (15, "price", "5,75", "a number with a point"), (16, "price", "18,00", "a number with a point"),
    (31, "unit", "pallet", "piece, box or carton"), (77, "sku", "", "our item number"), (90, "price", "7,10", "a number with a point"),
]


def letter(supplier, file, lines, refused, taken):
    groups = defaultdict(list)
    for line, column, value, agreed in refused:
        groups[column, agreed].append((line, value))
    parts = [f"To: {supplier}", f"Your file {file} has {lines} lines. We could use {lines - len({r[0] for r in refused})} of them." if taken else
             f"Your file {file} has {lines} lines. We used none of them, and last week's prices are still valid.", ""]
    for (column, agreed), found in sorted(groups.items(), key=lambda g: -len(g[1])):
        shown = ", ".join(f"line {line}: {value or 'empty'}" for line, value in found[:3])
        parts.append(f"- {column}: {len(found)} line{"s"[:len(found) > 1]}. We agreed on {agreed}. ({shown}{', ...' if len(found) > 3 else ''})")
    return "\\n".join([*parts, "", "Please send the file again by Monday 12:00."])


print(letter("Najd Foods, sales office", "prices-2026-23.csv", 210, refused, taken=True))`,
      B('أرسل إلى المورد ملفاً فيه 300 سطر من `ValidationError`. لم يرد أحد. أرسل الأسبوع التالي أربعة أسطر بالعربية، فصُحح البرنامج عندهم في اليوم نفسه.', 'They sent the supplier a file with 300 lines of `ValidationError`. Nobody answered. The next week they sent four lines in plain words, and the program over there was repaired on the same day.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول أعد تسمية `unit` إلى `UOM` في ملف اليوم.', 'In the first example, rename `unit` to `UOM` in the file of today.', 'يظهر في `gone` بلا اقتراح: `difflib` ترى الحروف، لا المعنى. والإنسان يعرف.', 'It shows up under `gone`, without a suggestion: `difflib` sees letters, and not meanings. A person knows.'),
    P('أضف إلى العقد في المثال الثاني عموداً اختيارياً `origin`، ثم صفاً فيه `origin`.', 'Add an optional column `origin` to the contract of the second example, and then a row with an `origin`.', 'سطر واحد في العقد، ولا سطر في الفاحص.', 'One line in the contract, and none in the checker.'),
    P('في المثال الثاني أضف حداً جديداً اسمه `most` (لا يزيد على).', 'In the second example, add a new limit with the name `most` (not more than).', 'سطر في `LIMITS`، ثم استعمله في أي عمود من العقد.', 'One line in `LIMITS`, and then any column of the contract can use it.'),
    P('في المثال الثالث: ماذا لو صار `stock` إجبارياً؟ جرّب.', 'In the third example: what if `stock` may no longer be empty? Try it.', 'لا يقول شيئاً، وهو على حق: من كان يتوقع الفراغ لن يضره غيابه.', 'It says nothing, and rightly so: who was ready for an empty value is not hurt if there is none.'),
    P('في المثال الرابع أعطِ `reader_for` ملفاً فيه أعمدة النسختين معاً.', 'In the fourth example, give `reader_for` a file with the columns of both versions.', 'خطأ: قارئان يناسبان. وهذا أفضل من أن يُختار الأول بصمت.', 'An error: two readers fit. This is better than taking the first in silence.'),
    P('اكتب عقداً لملف يصل إليك في عملك: الأعمدة، والوحدات، والموعد، والصاحب. وأرسله لصاحبه.', 'Write a contract for a file that you get at work: the columns, the units, the time, the owner. Send it to that owner.', 'سيصحح لك شيئاً على الأقل. ذلك التصحيح هو فائدة العقد.', 'They will correct at least one thing. That correction is what the contract is good for.')
  ],
  drills: [
    D(B('اكتب `compare(old, new)`: قائمتا أسماء أعمدة. الاسمان متساويان بعد إهمال حالة الحروف والمسافات و`_` و`-`. أعد `{"gone": [...], "new": [...], "renamed": [(old, new)]}` بترتيب ظهورها. `renamed` لما بقي بكتابة مختلفة. وما لم يتغير لا يظهر. ولو تكرر الاسم بعد الإهمال في `new`: ‏`ValueError`.', 'Write `compare(old, new)` for two lists of column names. Two names are equal if you leave out the case, spaces, `_` and `-`. Return `{"gone": [...], "new": [...], "renamed": [(old, new)]}`, each in the order in which they appear. `renamed` is for what is still there, and written differently. What did not change is not in it. If two names in `new` are equal in this way, it is a `ValueError`.'),
      `def compare(old, new):
    return {"gone": [n for n in old if n not in new], "new": [n for n in new if n not in old], "renamed": []}`,
      { test: `got = compare(["sku", "unit_price", "name", "stock"], ["SKU", "Unit Price", "name", "origin"])
assert got == {"gone": ["stock"], "new": ["origin"], "renamed": [("sku", "SKU"), ("unit_price", "Unit Price")]}, got
assert compare(["a", "b"], ["b", "a"]) == {"gone": [], "new": [], "renamed": []}, "another order is no change"
assert compare([], ["x"]) == {"gone": [], "new": ["x"], "renamed": []}
try:
    compare(["price"], ["price", "Price "])
except ValueError:
    pass
else:
    raise AssertionError("two columns with the same name")` },
      [B('`key = lambda n: re.sub(r"[\\s_-]", "", n).casefold()`، ثم قاموس `مفتاح: اسم` لكل قائمة.', '`key = lambda n: re.sub(r"[\\s_-]", "", n).casefold()`, and then a dictionary `key: name` for each list.')],
      `import re

def compare(old, new):
    def by_key(names):
        found = {}
        for name in names:
            key = re.sub(r"[\\s_-]", "", name).casefold()
            if key in found:
                raise ValueError(f"{found[key]!r} and {name!r} are the same name")
            found[key] = name
        return found
    before, after = by_key(old), by_key(new)
    return {"gone": [n for k, n in before.items() if k not in after], "new": [n for k, n in after.items() if k not in before],
            "renamed": [(n, after[k]) for k, n in before.items() if k in after and after[k] != n]}`),
    D(B('`"1,250"` ألف ومئتان وخمسون عند مورد، وواحد وربع عند آخر. العقد يقول أيهما. اكتب `read_number(text, point)`: ‏`point` هي `"."` أو `","`، والأخرى تفصل الآلاف، كل ثلاثة أرقام بالضبط. أعد `Decimal`. وكل شكل آخر: `ValueError`. وأرقام مثل `٤٢` مقبولة، والسالب بـ `-` في البداية، والمسافات في الطرفين تُحذف.', '`"1,250"` is one thousand two hundred and fifty for one supplier, and one and a quarter for another. The contract says which. Write `read_number(text, point)`: `point` is a `"."` or a `","`, and the other one parts the thousands, exactly each three digits. Return a `Decimal`. Any other form is a `ValueError`. Digits such as `٤٢` are fine, a minus comes at the start, and spaces at both ends go.'),
      `from decimal import Decimal

def read_number(text, point):
    other = "," if point == "." else "."
    return Decimal(text.replace(other, "").replace(point, "."))`,
      { test: `for text, point, want in (("1,250.50", ".", "1250.50"), ("1.250,50", ",", "1250.50"), ("42,50", ",", "42.50"), ("1,250", ".", "1250"), ("1,250", ",", "1.250"), (" 7 ", ".", "7"),
                          ("-1,000,000.5", ".", "-1000000.5"), ("٤٢.٥", ".", "42.5"), ("1250", ".", "1250"), ("0,5", ",", "0.5")):
    got = read_number(text, point)
    assert got == Decimal(want) and isinstance(got, Decimal), (text, point, got)
for text, point in (("42,50", "."), ("5,75", "."), ("1,2500", "."), ("1.250,5", "."), ("", "."), ("12a", "."), ("1.2.3", "."), (",5", "."), ("NaN", "."), ("1,250,50", "."), ("5.", "."), ("1250,000.5", "."), ("--5", ".")):
    try:
        got = read_number(text, point)
    except ValueError:
        continue
    raise AssertionError((text, point, got))` },
      [B('تعبير واحد: `-?(\\d{1,3}(,\\d{3})+|\\d+)(\\.\\d+)?` مع `re.fullmatch` و`re.escape` للرمزين.', 'One pattern: `-?(\\d{1,3}(,\\d{3})+|\\d+)(\\.\\d+)?`, with `re.fullmatch`, and `re.escape` for the two signs.'), B('`Decimal("٤٢")` تعمل كما هي.', 'A `Decimal("٤٢")` works as it is.')],
      `import re
from decimal import Decimal

def read_number(text, point):
    other = "," if point == "." else "."
    p, o = re.escape(point), re.escape(other)
    text = text.strip()
    if not re.fullmatch(rf"-?(\\d{{1,3}}({o}\\d{{3}})+|\\d+)({p}\\d+)?", text):
        raise ValueError(f"{text!r} is not a number with {point!r}")
    return Decimal(text.replace(other, "").replace(point, "."))`),
    D(B('عقدان: `عمود: {"type", "optional", "one_of", "least", "most"}`، وكلها عدا `type` قد تغيب. اكتب `breaks(old, new)`: أسماء الأعمدة (أبجدياً) التي قد تكسر من كُتب برنامجه للقديم: ذهبت، أو تغيّر نوعها، أو صارت اختيارية، أو جاءت فيها قيمة خارج `one_of` القديمة، أو اتسع المدى. وتضييق الحدود آمن. وغياب الحد يعني «كل شيء».', 'Two contracts: `column: {"type", "optional", "one_of", "least", "most"}`, where all but `type` may be absent. Write `breaks(old, new)`: the names of the columns (in the order of the alphabet) that may break a program written for the old one: it is gone, has another type, has become optional, may have a value outside of the old `one_of`, or has a wider range. Tighter limits are safe. A limit that is absent means “anything”.'),
      `def breaks(old, new):
    return sorted(name for name in old if old[name] != new.get(name))`,
      { test: `old = {"a": {"type": "text"}, "b": {"type": "whole", "least": 0, "most": 100}, "c": {"type": "text", "one_of": ["x", "y"]}, "d": {"type": "text", "optional": True}}
def with_(name, **change): return old | {name: old[name] | change}
def without(name, key): return old | {name: {k: v for k, v in old[name].items() if k != key}}
for new, want in ((old, []), (old | {"z": {"type": "text"}}, []), ({"b": old["b"]}, ["a", "c", "d"]), (with_("a", type="number"), ["a"]), (with_("a", optional=True), ["a"]), (without("d", "optional"), []),
                  (with_("b", least=5, most=50), []), (with_("b", least=-1), ["b"]), (with_("b", most=101), ["b"]), (without("b", "most"), ["b"]), (without("b", "least"), ["b"]),
                  (with_("c", one_of=["y"]), []), (with_("c", one_of=["y", "z"]), ["c"]), (without("c", "one_of"), ["c"]), (with_("a", one_of=["x"], least=1), []), (with_("a", optional=False), [])):
    assert breaks(old, new) == want, (new, breaks(old, new))` },
      [B('دالة صغيرة `wider(before, after)` لعمود واحد تجعلها مقروءة.', 'A small function `wider(before, after)` for a single column keeps it readable.'), B('الحد القديم `None`: لا شيء يتسع. القديم موجود والجديد `None`: اتسع.', 'If the old limit is `None`, nothing can get wider. If the old one is there and the new one is `None`, it did.')],
      `def wider(before, after):
    if before["type"] != after["type"] or (after.get("optional") and not before.get("optional")):
        return True
    if "one_of" in before and ("one_of" not in after or set(after["one_of"]) - set(before["one_of"])):
        return True
    if "least" in before and ("least" not in after or after["least"] < before["least"]):
        return True
    return "most" in before and ("most" not in after or after["most"] > before["most"])

def breaks(old, new):
    return sorted(name for name, rule in old.items() if name not in new or wider(rule, new[name]))`),
    D(B('اكتب `version_of(header, versions)`: ‏`versions` قاموس `نسخة: مجموعة الأعمدة المطلوبة`. أعد النسخة التي توجد كل أعمدتها في `header`. فإن ناسب أكثر من واحدة فالأكثر أعمدة. وإن لم تناسب أي نسخة، أو تساوى الأفضل، أو تكرر اسم عمود: `ValueError` فيها أعمدة الملف. وقد تكون في الأسماء مسافات حولها.', 'Write `version_of(header, versions)`: `versions` is a dictionary `version: set of the columns that it needs`. Return the version whose columns are all in the `header`. If more than one fits, it is the one with the most columns. If none fits, if the best are equal, or if a column name is there twice, it is a `ValueError` with the columns of the file in it. The names may have spaces around them.'),
      `def version_of(header, versions):
    for version, needed in versions.items():
        if needed <= set(header):
            return version`,
      { test: `versions = {"1": {"sku", "price"}, "2": {"sku", "price", "vat"}, "3": {"SKU", "unit price"}, "3b": {"SKU", "unit price"}, "4": {"item", "cost", "unit"}}
assert version_of(["sku", "price", "name"], versions) == "1"
assert version_of(["vat", " sku ", "price"], versions) == "2"
assert version_of(["\\ufeffitem", "cost", "unit"], {"4": {"item", "cost", "unit"}}) == "4", "Excel puts a mark at the start of the file"
for header in (["item", "cost"], ["SKU", "unit price"], [], ["sku", "price", "price"], ["sku", "price", "sku "]):
    try:
        got = version_of(header, versions)
    except ValueError as error:
        assert all(name.strip() in str(error) for name in header), error
        continue
    raise AssertionError((header, got))` },
      [B('`name.strip().removeprefix("\\ufeff")` لكل اسم. العلامة ليست مسافة، فلا تحذفها `strip`.', '`name.strip().removeprefix("\\ufeff")` for each name. The mark is not a space, so a `strip` leaves it.'), B('رتب المناسبة بعدد أعمدتها، وقارن الأول بالثاني.', 'Sort those that fit by the number of their columns, and compare the first two.')],
      `def version_of(header, versions):
    names = [name.strip().removeprefix("\\ufeff") for name in header]
    fitting = sorted((v for v, needed in versions.items() if needed <= set(names)), key=lambda v: -len(versions[v]))
    if len(set(names)) != len(names) or not fitting:
        raise ValueError(f"no version fits the columns {names}")
    if len(fitting) > 1 and len(versions[fitting[0]]) == len(versions[fitting[1]]):
        raise ValueError(f"both {fitting[0]} and {fitting[1]} fit the columns {names}")
    return fitting[0]`),
    D(B('للرسالة: اكتب `places(lines, most=3)`: أرقام أسطر غير مرتبة وقد تتكرر. أعد نصاً مرتباً تُضغط فيه المتتالية: ‏`"14-16, 31, 90"`، ورقمان متتاليان `"14, 15"`. ولا تعرض أكثر من `most` قطعة، ثم `"and 5 more"` بعدد **الأسطر** الباقية.', 'For the letter: write `places(lines, most=3)`: numbers of lines, not sorted, and perhaps twice. Return a sorted text in which runs are pressed together: `"14-16, 31, 90"`; two in a row stay `"14, 15"`. Show at most `most` pieces, and then `"and 5 more"`, with the number of the **lines** that are left.'),
      `def places(lines, most=3):
    return ", ".join(str(n) for n in lines[:most])`,
      { test: `for lines, most, want in (([16, 14, 15, 31, 90], 3, "14-16, 31, 90"), ([15, 14], 3, "14, 15"), ([5], 3, "5"), ([], 3, ""), ([1, 2, 3, 3, 2], 3, "1-3"),
                         ([1, 2, 3, 7, 9, 11, 12, 13, 14, 20], 3, "1-3, 7, 9 and 5 more"), ([2, 4, 6, 8], 2, "2, 4 and 2 more"), ([1, 2, 5, 6], 3, "1, 2, 5 and 1 more"), (range(2, 302), 3, "2-301")):
    assert places(lines, most) == want, (list(lines)[:12], places(lines, most))` },
      [B('ابنِ أولاً قائمة سلاسل `[first, last]`، ثم اجعل السلسلة من اثنين قطعتين.', 'First build a list of runs `[first, last]`, and then make a run of two into two pieces.'), B('لكل قطعة احفظ عدد أسطرها، لتعرف كم بقي.', 'Keep for each piece how many lines it stands for, so that you know what is left.')],
      `def places(lines, most=3):
    runs = []
    for n in sorted(set(lines)):
        if runs and n == runs[-1][1] + 1:
            runs[-1][1] = n
        else:
            runs.append([n, n])
    pieces = []
    for first, last in runs:
        if last - first >= 2:
            pieces.append((f"{first}-{last}", last - first + 1))
        else:
            pieces += [(str(n), 1) for n in range(first, last + 1)]
    left = sum(count for _, count in pieces[most:])
    return ", ".join(text for text, _ in pieces[:most]) + (f" and {left} more" if left else "")`)
  ],
  code: [
    C(B('عقد مع مورد: `najd-foods.toml`', 'A contract with a supplier: `najd-foods.toml`'), `# najd-foods.toml: what we agreed on with the supplier. A change here is a change of the agreement.
name = "price list"
version = "2.0"
supplier = "Najd Foods"
owner = "sales office, sales@najd.example"
arrives = "each Sunday, before 08:00"
most_refused = 0.05

[columns]
sku   = { from = ["SKU", "sku"], type = "text", unique = true, meaning = "our item number" }
price = { from = ["unit price", "price"], type = "number", above = 0, meaning = "SAR for one unit, without VAT" }
unit  = { from = ["unit"], type = "text", one_of = ["piece", "box", "carton"] }
stock = { from = ["stock"], type = "whole", least = 0, optional = true }`, { show: 1 }),
    C(B('`contract.py`: يقرأ أي ملف كما يقول عقده', '`contract.py`: reads any file as its contract says'), `"""contract.py: reads a file as its contract says.     python contract.py najd-foods.toml prices.csv"""
import csv
import sys
import tomllib
from decimal import Decimal, InvalidOperation
from pathlib import Path


def number(text: str) -> Decimal:
    value = Decimal(text)
    if not value.is_finite():                                      # Decimal("NaN") is no error
        raise InvalidOperation
    return value


TYPES = {"text": str, "number": number, "whole": int}
LIMITS = {"above": lambda v, x: v > x, "least": lambda v, x: v >= x, "one_of": lambda v, x: v in x}


def find_columns(header: list[str], columns: dict) -> dict[str, str]:
    """Our name -> the name in the file. A column that is missing, or there under two names, stops the file."""
    found = {name: [h for h in header if h.strip() in rule["from"]] for name, rule in columns.items()}
    wrong = [f"{name}: {len(hits)} columns fit" for name, hits in found.items() if len(hits) > 1 or (not hits and not columns[name].get("optional"))]
    if wrong:
        raise ValueError(f"{'; '.join(wrong)}. The file has {header}")
    return {name: hits[0] for name, hits in found.items() if hits}


def read(path: Path, contract: dict) -> tuple[list[dict], list[tuple[int, str, str, str]], list[str]]:
    """The good rows, what was refused as (line, column, value, rule), and the columns that nobody agreed on."""
    good, refused, seen, columns = [], [], {}, contract["columns"]
    with path.open(encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)
        names = find_columns(list(reader.fieldnames or []), columns)
        for row in reader:
            line, clean, wrong = reader.line_num, {}, []
            for name, rule in columns.items():
                text = (row.get(names.get(name, "")) or "").strip()
                clean[name] = None
                if not text:
                    wrong += [] if rule.get("optional") else [(line, name, "", "must not be empty")]
                    continue
                try:
                    value = clean[name] = TYPES[rule["type"]](text)
                except (ValueError, InvalidOperation):
                    wrong.append((line, name, text, f"a {rule['type']}"))
                    continue
                wrong += [(line, name, text, f"{limit} {rule[limit]}") for limit, holds in LIMITS.items() if limit in rule and not holds(value, rule[limit])]
                if rule.get("unique") and seen.setdefault((name, value), line) != line:
                    wrong.append((line, name, text, f"unique, and in line {seen[name, value]} already"))
            refused += wrong
            good += [] if wrong else [clean]
    return good, refused, [h for h in reader.fieldnames if h not in names.values()]


if __name__ == "__main__":
    contract, path = tomllib.loads(Path(sys.argv[1]).read_text(encoding="utf-8")), Path(sys.argv[2])
    good, refused, others = read(path, contract)
    bad = len({line for line, *_ in refused})
    print(f"{path.name}: {len(good)} good, {bad} refused", f"and new columns: {', '.join(others)}" if others else "")
    for line, name, text, rule in refused[:20]:
        print(f"  line {line}, {name}: {text!r}, and we agreed on: {rule}")
    sys.exit(f"nothing was used, ask {contract['owner']}" if bad > contract["most_refused"] * (len(good) + bad) else 0)`, { show: 1 })
  ],
  words: [
    W('data contract', 'عقد بيانات: اتفاق مكتوب على الأعمدة والمعنى والموعد', 'a written agreement on columns, meaning and time', 'The data contract says that prices are without VAT.'),
    W('schema drift', 'تغيّر بنية الملف بلا إعلان', 'the structure of the data changing without notice', 'Schema drift broke the import in April.'),
    W('producer', 'من يصنع البيانات ويرسلها', 'whoever makes and sends the data', 'The producer changed the unit.'),
    W('consumer', 'من يقرأ البيانات ويعتمد عليها', 'whoever reads the data and depends on it', 'Ask each consumer before you drop a column.'),
    W('to deprecate', 'يعلن أن شيئاً سيُحذف لاحقاً، وما زال يعمل', 'to announce that something will be removed later', 'We deprecated the old column in March.'),
    W('notice period', 'مدة الإشعار قبل التغيير', 'the time between telling people and changing something', 'The notice period for a new version is four weeks.')
  ],
  read: [
    R('Semantic Versioning 2.0.0', 'https://semver.org/', 'الملخص والأسئلة الأولى. الفكرة نفسها التي استعملتها للعقد.', 'The summary, and the first questions. It is the same idea that you used for the contract.'),
    R('Open Data Contract Standard', 'https://bitol-io.github.io/open-data-contract-standard/latest/', 'تصفح المثال الكامل فقط، وقارن أقسامه بملفك الصغير.', 'Look only at the full example, and compare its parts with your small file.')
  ],
  challenge: B('اختر جدولاً أو ملفاً **تصنعه أنت** ويقرؤه غيرك. اكتب عقده، ثم اسأل كل قارئ: أي عمود تستعمل، ولماذا؟ ستجد عموداً لا يقرؤه أحد، وآخر يفهمه اثنان بمعنيين. صحح العقد، وارفعه إلى git بجانب الكود.',
    'Choose a table or a file that **you make** and others read. Write its contract, and then ask each reader: which columns do you use, and what for? You will find a column that nobody reads, and one that two people understand in two ways. Correct the contract, and put it into git next to the code.'),
  quiz: [
    Q(B('ما أهم ما في العقد ولا يستطيع نوع العمود أن يقوله؟', 'What is the most important thing in a contract that the type of a column cannot say?'), [B('المعنى والوحدة: بضريبة أم بدونها', 'The meaning and the unit: with VAT or without'), B('أن العمود رقم، لا نص يشبه الرقم', 'That the column is a number, and not a text'), B('ترتيب الأعمدة في الملف', 'The order of the columns in the file'), B('عدد الصفوف في كل مرة', 'The number of lines each time')], B('الرقم رقم في الحالتين. فإن تغيّر المعنى وحده فلا خطأ يظهر، والأرقام كلها خطأ.', 'It is a number in both cases. If only the meaning changes, no error shows up, and all of the numbers are wrong.')),
    Q(B('جدولك يقرؤه ثلاثة. أي تغيير آمن دون إذنهم؟', 'Three people read your table. Which change is safe without asking them?'), [B('إضافة عمود جديد', 'A new column'), B('تصحيح خطأ إملائي في اسم عمود', 'Correcting a typing mistake in a column name'), B('السماح بالفراغ في عمود المدينة', 'Allowing the city to be empty'), B('قيمة جديدة في عمود الحالة', 'A new value in the column of the status')], B('من يقرأ بالأسماء لا يرى الجديد. أما الثلاثة الأخرى فتصل إلى كود لم يحسب حسابها.', 'Who reads by name does not see what is new. The other three reach code that has not reckoned with them.')),
    Q(B('وصل ملف أعمدته `item` و`cost`، ولا قارئ لها. ماذا يفعل البرنامج؟', 'A file arrives with the columns `item` and `cost`, and no reader fits. What does the program do?'), [B('يتوقف ويطلب سؤال المورد', 'It stops, and asks for a call to the supplier'), B('يختار أقرب الأسماء إلى ما يعرفه', 'It takes the names that are nearest to what it knows'), B('يقرأ الأعمدة بترتيبها', 'It reads the columns by their order'), B('يتخطى الملف بصمت', 'It leaves the file out, in silence')], B('هل cost بالضريبة؟ لا يعرف البرنامج. والأسعار الخاطئة المعقولة أصعب اكتشافاً من ملف متوقف.', 'Is that cost with VAT? The program cannot know. Wrong prices that look reasonable are harder to find than a file that has stopped.')),
    Q(B('لماذا يبقى قارئ النسخة القديمة في الكود؟', 'Why does the reader of the old version stay in the code?'), [B('لإعادة الحساب من الخام القديم', 'To work out the old raw data again'), B('لأن حذف الكود خطر دائماً', 'As removing code is always dangerous'), B('ليُقارن المورد نسختيه', 'So that the supplier can compare the two'), B('لأنه أسرع من الجديد', 'As it is faster than the new one')], B('الملفات القديمة لم تتغير، وما زلت قد تحتاج إلى قراءتها.', 'The old files have not changed, and you may still have to read them.')),
    Q(B('العقد يقول: سعر بنقطة. ووصل `"1,250"`. ما الصواب؟', 'The contract says: a price with a point. A `"1,250"` arrives. What is right?'), [B('ألف ومئتان وخمسون، حسب العقد', 'It is 1250, by the contract'), B('واحد وربع، فالفاصلة عشرية', 'It is 1.25, as the comma is the point'), B('أنظر إلى السعر السابق وأختار الأقرب', 'Look at the last price, and take what is nearer'), B('أحذف الفاصلة من كل الملفات دائماً', 'Remove each comma, in all files')], B('العقد يحسم ما لا يحسمه النص. وحذف كل فاصلة يجعل 42,50 أربعة آلاف ومئتين وخمسين.', 'The contract settles what the text cannot. Removing each comma turns 42,50 into 4250.')),
    Q(B('ما أول سطر في رسالة إلى مورد أرسل ملفاً فيه أخطاء؟', 'What is the first line of a letter to a supplier who sent a file with mistakes?'), [B('كم سطراً استعملنا، وماذا يحدث الآن', 'How many lines we used, and what happens now'), B('نص الخطأ كاملاً كما طبعه بايثون', 'The whole error, just as Python printed it'), B('قائمة بكل الأسطر المرفوضة', 'A list of all refused lines'), B('اسم الدالة التي رفضت', 'The name of the function that refused')], B('يريد أن يعرف النتيجة أولاً، ثم الأسباب مجموعة، ثم ما تطلبه.', 'They want to know the result first, then the causes in groups, and then what you ask for.')),
    T(B('نسخة العقد `2.3`، وحُذف منه عمود. ما النسخة الجديدة؟', 'A contract has the version `2.3`, and a column is removed. What is the new version?'), ['3.0'], B('الحذف يكسر من يقرأ، فيزيد الرقم الأول ويعود الثاني إلى صفر.', 'Removing breaks the readers, so the first number goes up, and the second goes back to zero.')),
    T(B('أكمل، لقراءة نص TOML: ‏`contract = tomllib.____(text)`', 'Complete it, to read a TOML text: `contract = tomllib.____(text)`'), ['loads'], B('loads للنص، وload لملف مفتوح بـ "rb". مثل json تماماً.', 'loads is for a text, and load for a file that was opened with "rb". Just like json.')),
    O(B('عمود يجب أن يتغير اسمه، ويقرؤه آخرون. رتّب.', 'A column has to get another name, and others read it. Put the steps in order.'), [B('أضف العمود الجديد بجانب القديم', 'Add the new column next to the old one'), B('أخبر القراء بموعد حذف القديم', 'Tell the readers when the old one will go'), B('تأكد أن لا أحد يقرأ القديم', 'Make sure that nobody reads the old one'), B('احذف القديم، وارفع النسخة', 'Remove the old one, and raise the version')], B('في كل لحظة يعمل كود الجميع. ولو بدأت بالحذف لتوقف أحدهم صباح الغد.', 'The code of everybody works at each moment. If you began with the removing, somebody would be stopped tomorrow morning.'))
  ]
};
