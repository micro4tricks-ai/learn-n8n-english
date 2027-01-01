// Python week 42, day 5 — one program with clear borders: arrows that are checked, one owner for each table, a front door for each part, one place that puts it together, and the price of cutting it into services.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; the template of the borders with pytest 9.0.2, on a small program with five wrong changes.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامج واحد بحدود واضحة', 'One program, clear borders'),
  goal: B('ترسم من يعرف من في برنامجك وتحرسه باختبار، وتعطي كل جدول صاحباً واحداً، وتختار بين نداء وخبر، وتجمع البناء في مكان واحد، وتحسب ثمن تقسيمه إلى خدمات قبل أن تفعل، وتكتب القرار.',
        'You draw who knows whom in your program and guard it with a test, give each table one owner, choose between a call and news, collect the building at one place, work out the price of cutting it into services before you do it, and write the decision down.'),
  learn: [
    L(B('من يعرف من؟', 'Who knows whom?'),
      B('ارسم برنامجك: دائرة لكل ملف، وسهم من كل ملف إلى ما يستورده. هذه الأسهم هي المعمارية الحقيقية. ما في العرض التقديمي أمنية.\n\nولها قاعدة واحدة: **ما يتغير كثيراً يعرف ما يتغير قليلاً، لا العكس.** قواعد المتجر تعيش سنين. وقاعدة البيانات وشركة التوصيل والصفحة تتبدل. إذن تشير الأسهم إلى القواعد:\n\n| الملف | من يعرف | لماذا يتغير |\n|---|---|---|\n| `rules.py` | لا أحد | هدى غيّرت قاعدة |\n| `store.py` | `rules` | تغيّر جدول |\n| `couriers.py` | `rules` | تغيّرت شركة |\n| `night.py` | الثلاثة | تغيّر ترتيب العمل |\n| `web.py` | `night`، `rules` | تغيّرت الصفحة |\n\nوماذا لو احتاجت القواعد إلى شيء من القاعدة، كرسوم هذا الشهر؟ لا تستورد. **يُعطى لها**: دالة `fee(city, fees)` تأخذ الأرقام. وإذا كان ما تحتاج إليه عملاً، تكتب هي ما تريد (`Protocol`، كما فعلت أول أمس)، ومن في الخارج يحققه. هكذا انقلب السهم، واسم ذلك **dependency inversion**.\n\n**السهم الذي يفسد كل شيء قصير جداً.** في المثال أضاف أحدهم سطراً واحداً داخل دالة في `rules`: `from shop.store import Store`. وضعه داخل الدالة لأن Python رفضه في الأعلى: كانت هناك **دائرة**. والدائرة تعني أن الملفين صارا ملفاً واحداً: لا تختبر أحدهما ولا تغيّره ولا تفهمه وحده.\n\n**فلا تحرس هذا بالذاكرة.** عشرون سطراً مع `ast` تقرأ الأسهم وتقارنها بقائمة، واختبار يصير أحمر. وهذا أهم ما في اليوم إذا كان وكيل يكتب معك: هو لا يعرف الرسم الذي في رأسك، لكنه يقرأ اختباراً أحمر. وهناك مكتبة جاهزة لذلك اسمها `import-linter`.',
        'Draw your program: a circle for each file, and an arrow from each file to those that it imports. These arrows are the real architecture. What is on the slides is a wish.\n\nAnd there is one rule for them: **what changes often knows what changes rarely, and not the other way round.** The rules of a shop live for years. The database, the delivery company and the page are replaced. So the arrows point to the rules:\n\n| The file | Whom it knows | Why it changes |\n|---|---|---|\n| `rules.py` | nobody | Huda changed a rule |\n| `store.py` | `rules` | a table changed |\n| `couriers.py` | `rules` | a company changed |\n| `night.py` | all three | the order of the work changed |\n| `web.py` | `night`, `rules` | the page changed |\n\nAnd if the rules need something from the database, like the fees of this month? They do not import it. **It is given to them**: a function `fee(city, fees)` takes the numbers. And if they need some work done, they write down what they want (a `Protocol`, as you did two days ago), and somebody outside fulfils it. So the arrow is turned round, and this is named **dependency inversion**.\n\n**The arrow that spoils everything is very short.** In the example somebody added one line inside of a function in `rules`: `from shop.store import Store`. It stands inside of the function because Python refused it at the top: there was a **circle**. And a circle means that the two files have become one: you can neither test, nor change, nor understand one of them alone.\n\n**So do not guard this with your memory.** Twenty lines with `ast` read the arrows and compare them with a list, and a test becomes red. This is the most important thing of the day if an agent writes with you: it does not know the drawing in your head, but it does read a red test. And there is a ready-made library for it, named `import-linter`.'),
      `import ast

FILES = {                                                      # a small program: the name of the file, and what stands in it
    "rules": "from dataclasses import dataclass\\nfrom decimal import Decimal",
    "store": "import sqlite3\\nfrom shop.rules import Order",
    "couriers": "import json\\nfrom shop import rules",
    "night": "from shop.rules import fee\\nfrom shop.store import Store\\nfrom shop import couriers",
    "web": "from shop import night",
}
MAY = {"rules": set(), "store": {"rules"}, "couriers": {"rules"}, "night": {"rules", "store", "couriers"}, "web": {"night", "rules"}}


def arrows(files):
    """{file: the files of the same program that it imports}"""
    found = {name: set() for name in files}
    for name, text in files.items():
        for node in ast.walk(ast.parse(text)):                 # walk sees an import inside of a function as well
            if isinstance(node, ast.Import):
                names = [alias.name for alias in node.names]
            elif isinstance(node, ast.ImportFrom):
                names = [f"{node.module}.{alias.name}" for alias in node.names]
            else:
                continue
            found[name] |= {part for full in names if full.startswith("shop.") for part in [full.split(".")[1]]}
    return found


def circle(graph):
    """One circle as a list of names, or None."""
    def walk(name, way):
        if name in way:
            return [*way[way.index(name):], name]
        return next((c for other in sorted(graph[name]) if (c := walk(other, [*way, name]))), None)
    return next((c for name in sorted(graph) if (c := walk(name, []))), None)


def report(title, files):
    graph = arrows(files)
    wrong = [f"{name} -> {other}" for name in graph for other in sorted(graph[name] - MAY[name])]
    print(f"{title:16} forbidden: {wrong or 'none'}   circle: {' -> '.join(circle(graph) or ['none'])}")


for name, others in arrows(FILES).items():
    print(f"{name:9} -> {', '.join(sorted(others)) or '(nobody)'}")
report("today", FILES)
quick = "from dataclasses import dataclass\\ndef fee(city):\\n    from shop.store import Store      # only quickly"
report("one quick line", FILES | {"rules": quick})`,
      B('احتاجت دالة الرسوم إلى اسم المدينة من الجدول، فاستوردت سارة `store` داخلها. بعد ستة أشهر أراد سامي أن يحسب الرسوم في صفحة صغيرة. فاحتاجت الصفحة إلى كلمة مرور قاعدة البيانات لتجمع رقمين.', 'The function for the fee needed the name of the city from the table, so Sara imported `store` inside of it. Six months later Sami wanted to work out the fee on a small page. And now this page needed the password of the database, to add two numbers.'), { run: 1 }),
    L(B('لكل جدول صاحب واحد', 'Each table has one owner'),
      B('الأسهم نظيفة، وما زالت الأجزاء متشابكة. كيف؟ **من خلال القاعدة.** ملفان لا يعرف أحدهما الآخر يكتبان في الجدول نفسه. لا يوجد `import` يفضحهما.\n\nالمثال يقرأ جمل SQL في كل جزء، ويسأل: من يكتب ماذا؟ في `stock` يكتب ثلاثة. ثم انظر ماذا يعني ذلك. أضاف جزء المخزون جدول `movement`، لتعرف هدى سبب كل تغيير. عدّل دالته. لكن «الاسترجاع» يكتب في `stock` مباشرة، ولم يسمع بذلك. في المخزون 8، وفي الحركات 7، **ولا أحد يعرف لماذا**.\n\nالقاعدة: **كل جدول يكتبه جزء واحد.** ومن أراد تغييراً طلبه منه: `stock.put_back("mug", 1, "return A-1")`.\n\n**والقراءة؟** أخف ضرراً، لكنها تربط أيضاً: من يقرأ العمود `pieces` ينكسر إذا تغيّر اسمه. ثلاث درجات، واختر أرخصها الذي يكفي:\n\n1. التقارير تقرأ كل شيء، في ملف واحد (أمس). مقبول في برنامج واحد.\n2. جزء يحتاج إلى رقم واحد من غيره يسأل دالة: `stock.left("mug")`.\n3. `VIEW` في القاعدة بأعمدة وُعد بها. ما خلفه يتغير كما يشاء.\n\n**وكيف تقسم البيانات؟** اسأل عن كل معلومة: من يقرر صحتها؟ سعر المنتج يقرره الكتالوج. والسعر **في الطلب** يقرره الطلب، فهو ما وعدتَ به العميل يومها. رقمان متساويان اليوم، ولكل منهما صاحب. من يجمعهما في عمود واحد يغيّر فواتير الشهر الماضي حين يرفع السعر.\n\nوابدأ من البيانات حين تقسم برنامجاً قديماً، لا من الملفات. نقل الملفات سهل، وتفريق الجداول هو العمل.',
        'The arrows are clean, and the parts still hang together. How? **Through the database.** Two files that do not know each other write into the same table. There is no `import` that gives them away.\n\nThe example reads the SQL in each part, and asks: who writes what? Three of them write into `stock`. And then look what this means. The part for the stock got a table `movement`, so that Huda knows the reason of each change. Its own function was changed for that. But the “returns” write into `stock` directly, and never heard of it. The stock says 8, and the movements say 7, **and nobody knows why**.\n\nThe rule: **each table is written by one part.** Whoever wants a change asks this part for it: `stock.put_back("mug", 1, "return A-1")`.\n\n**And reading?** It does less harm, but it ties as well: whoever reads the column `pieces` breaks when its name changes. There are three steps, and you take the cheapest one that is enough:\n\n1. Reports read everything, in one file (yesterday). This is fine in a single program.\n2. A part that needs one number from another asks a function: `stock.left("mug")`.\n3. A `VIEW` in the database, with columns that are promised. What is behind it may change as it likes.\n\n**And how do you divide the data?** Ask for each piece of information: who decides whether it is right? The catalogue decides the price of a product. The price **in the order** is decided by the order, as it is what you promised the customer on that day. Two numbers that are equal today, and each has its owner. Whoever puts them into one column changes the invoices of last month when the price goes up.\n\nAnd when you divide an old program, begin with the data, and not with the files. It is easy to move files. To take the tables apart is the work.'),
      `import re
import sqlite3

FILES = {                                                      # the SQL of each part of the program
    "orders": ["INSERT INTO orders VALUES (?, ?, ?)", "SELECT pieces FROM stock WHERE product = ?", "UPDATE stock SET pieces = pieces - ? WHERE product = ?"],
    "stock": ["UPDATE stock SET pieces = ?, counted = ? WHERE product = ?", "INSERT INTO movement VALUES (?, ?, ?)", "INSERT INTO stock VALUES (?, ?, ?)"],
    "returns": ["SELECT pieces FROM orders WHERE number = ?", "UPDATE stock SET pieces = pieces + ? WHERE product = ?"],
    "report": ["SELECT * FROM orders JOIN stock USING (product)"],
}
writers, readers = {}, {}
for part, questions in FILES.items():
    for sql in questions:
        for table in re.findall(r"(?:INSERT INTO|UPDATE|DELETE FROM)\\s+(\\w+)", sql):
            writers.setdefault(table, set()).add(part)
        for table in re.findall(r"(?<!DELETE )(?:FROM|JOIN)\\s+(\\w+)", sql):
            readers.setdefault(table, set()).add(part)
print(f"{'table':10}{'who writes':26}who reads")
for table in sorted(writers):
    print(f"{table:10}{', '.join(sorted(writers[table])):26}{', '.join(sorted(readers.get(table, ['-'])))}{'   <- three owners' if len(writers[table]) > 2 else ''}")

db = sqlite3.connect(":memory:", autocommit=True)
db.executescript("""CREATE TABLE stock (product TEXT PRIMARY KEY, pieces INTEGER); INSERT INTO stock VALUES ('mug', 10);
                    CREATE TABLE movement (product TEXT, pieces INTEGER, why TEXT); INSERT INTO movement VALUES ('mug', 10, 'counted');""")


def move(product, pieces, why):                                # the only function of the whole program that changes the stock
    db.execute("BEGIN IMMEDIATE")
    db.execute("UPDATE stock SET pieces = pieces + ? WHERE product = ?", (pieces, product))
    db.execute("INSERT INTO movement VALUES (?, ?, ?)", (product, pieces, why))
    db.execute("COMMIT")


def compare(title):
    now, sums = (db.execute(sql).fetchone()[0] for sql in ("SELECT pieces FROM stock", "SELECT sum(pieces) FROM movement"))
    print(f"{title:38} stock {now:2}   movements {sums:2}   {'fits' if now == sums else 'nobody knows why'}")


print()
move("mug", -3, "sale A-1")
compare("a sale through the owner")
db.execute("UPDATE stock SET pieces = pieces + 1 WHERE product = 'mug'")       # the returns know the table, too
compare("a return that writes by itself")`,
      B('نقص المخزون كل أسبوع كوباً أو اثنين. فحصوا جزء المخزون ثلاث مرات، وكان سليماً. السبب سكربت صغير كتبه عمر قبل سنة ليصحح طلباً واحداً، وما زال يعمل كل ليلة، ويكتب في الجدول مباشرة.', 'Each week one or two mugs were missing. The part for the stock was checked three times, and it was fine. The reason was a small script that Omar had written a year ago to correct one order. It still ran every night, and wrote into the table directly.'), { run: 1 }),
    L(B('باب أمامي: نداء أم خبر؟', 'A front door: a call, or news?'),
      B('صار لكل جزء بياناته. فكيف تتحدث الأجزاء؟ من **باب أمامي**: القليل الذي يجوز للآخرين أن يستعملوه. في Python هو ما في `shop/stock/__init__.py`، والباقي يبدأ اسمه بـ `_`. لا أحد يمنع أحداً، لذلك يحرسه الاختبار من الدرس الأول.\n\nوللحديث شكلان:\n\n| | نداء: `stock.reserve(...)` | خبر: «بيع الطلب A-1» |\n|---|---|---|\n| المعنى | افعل هذا، وقل لي هل نجح | حدث هذا، ولمن يهمه الأمر |\n| من يعرف من | المتصل يعرف المخزون | البيع لا يعرف من يسمع |\n| إذا فشل | أتوقف | يُسجَّل، وعملي تم |\n| يناسب | ما **أحتاج إلى جوابه** الآن | ما يأتي بعد العمل |\n\nأول أمس رأيت الخبر (اليوم الثاني). والمثال يريك ما يحدث حين تستعمله في المكان الخطأ. ثلاثة طلبات، كل منها كوبان، وفي المخزون خمسة:\n\n- **بالخبر:** وُعد العملاء الثلاثة، ثم اكتشف المخزون أن الأكواب لا تكفي. وصار الاكتشاف سطراً في قائمة لا يقرؤها أحد.\n- **بالنداء:** قال المخزون لا، **قبل** الوعد.\n\nوانظر إلى مكتب البريد المغلق في الحالتين: رسالة لم تُرسل لم توقف بيعاً. هذا مكان الخبر الصحيح.\n\n**سؤال واحد يكفي:** إذا قال الآخر «لا»، هل يتغير ما سأفعله الآن؟ نعم: نداء. لا: خبر.\n\n**وماذا يعيش معاً في جزء واحد؟** ما يتغير معاً. هذا هو الـ **cohesion**. لا تقسم حسب النوع: مجلد `models` ومجلد `services` ومجلد `utils`. لتضيف حقلاً واحداً إلى الاسترجاع تفتح خمسة مجلدات. قسّم حسب العمل: `stock`، `orders`، `returns`، وداخل كل منها ما يحتاج إليه. ثم اسأل Git (اليوم الأول): أي ملفات تتغير دائماً في الـ commit نفسه؟ مكانها واحد.',
        'Each part has its data now. So how do the parts talk? Through a **front door**: the few things that the others may use. In Python this is what stands in `shop/stock/__init__.py`, and the names of all the rest begin with `_`. Nobody stops anybody, and so the test of the first lesson guards it.\n\nAnd there are two forms to talk:\n\n| | A call: `stock.reserve(...)` | News: “the order A-1 is sold” |\n|---|---|---|\n| what it means | do this, and tell me whether it worked | this has happened, for whom it may concern |\n| who knows whom | the caller knows the stock | the sale does not know who listens |\n| if it fails | I stop | it is written down, and my work is done |\n| it fits | what I **need an answer to** now | what comes after the work |\n\nYou saw the news on the second day. And the example shows what happens when it is used at the wrong place. Three orders of two mugs each, and five in the stock:\n\n- **with news:** all three customers got a promise, and then the stock found that there are not enough mugs. This finding became a line in a list that nobody reads.\n- **with a call:** the stock said no, **before** the promise.\n\nAnd look at the closed post office in both cases: a message that was not sent has not stopped a sale. This is the right place for news.\n\n**One question is enough:** if the other one says “no”, does this change what I do now? Yes: a call. No: news.\n\n**And what lives together in one part?** What changes together. This is **cohesion**. Do not divide by kind: a folder `models`, a folder `services` and a folder `utils`. To add one field to the returns you then open five folders. Divide by the work: `stock`, `orders`, `returns`, and in each of them what it needs. And then ask Git (day one): which files always change in the same commit? Their place is the same.'),
      `class Stock:
    """What the others may call is here. Everything with _ in front is the business of the stock alone."""
    def __init__(self, pieces): self._pieces = dict(pieces)

    def reserve(self, product, pieces):
        if self._pieces.get(product, 0) < pieces:
            raise ValueError(f"not enough {product}")
        self._pieces[product] -= pieces

    def left(self, product): return self._pieces.get(product, 0)


class News:
    def __init__(self): self.ears, self.trouble = [], []
    def tell(self, fact):
        for ear in self.ears:
            try:
                ear(fact)
            except Exception as error:
                self.trouble.append(f"{ear.__name__}: {error}")


def sell_by_news(stock, news, orders, number, product, pieces):        # the stock only hears that something was sold
    orders.append(number)
    news.tell((number, product, pieces))


def sell_by_call(stock, news, orders, number, product, pieces):        # the stock is asked first, and may say no
    stock.reserve(product, pieces)
    orders.append(number)
    news.tell((number, product, pieces))


for sell in (sell_by_news, sell_by_call):
    stock, news, orders, points, refused = Stock({"mug": 5}), News(), [], {}, []

    def take_from_stock(fact): stock.reserve(fact[1], fact[2])
    def give_points(fact): points[fact[0]] = fact[2] * 10
    def send_mail(fact): raise OSError("the post office is closed")

    news.ears = [give_points, send_mail] + ([take_from_stock] if sell is sell_by_news else [])
    for number, pieces in (("A-1", 2), ("A-2", 2), ("A-3", 2)):        # 6 mugs are wanted, and there are 5
        try:
            sell(stock, news, orders, number, "mug", pieces)
        except ValueError as error:
            refused.append(f"{number}: {error}")
    print(sell.__name__)
    print("   promised", orders, "  refused", refused, "  mugs left", stock.left("mug"))
    print("   points  ", points)
    print("   trouble ", news.trouble)`,
      B('جعل سامي كل شيء أخباراً، «لأن الأجزاء هكذا منفصلة». وحين سألت هدى ماذا يحدث بعد البيع، لم يستطع أحد أن يجيب: كان عليهم أن يبحثوا في أحد عشر ملفاً عمن يسمع. النداء الظاهر أصدق من خبر لا يُرى من يسمعه.', 'Sami made news out of everything, “as the parts are separate that way”. And when Huda asked what happens after a sale, nobody could answer: they had to look in eleven files for who listens. A call that you see is more honest than news whose listeners you do not see.'), { run: 1 }),
    L(B('مكان واحد يعرف الجميع', 'One place that knows everybody'),
      B('`Night` لا يعرف Swift، ولا يعرف القاعدة. فمن يعرف؟ لا بد أن يعرف أحد. اجعله **مكاناً واحداً**، عند باب البرنامج: `app.py`، وفيه دالة `build(settings)`. اسمه **composition root**.\n\nانظر إلى المثال. `Night.__init__` يقول ما يحتاج إليه. و`build` يختار: Swift إذا كان الإرسال حقيقياً، وإلا `TryOut`. وفي الاختبار ثلاثة أسطر، بلا `monkeypatch` ولا شبكة.\n\n**قواعد هذا المكان:**\n\n1. **كل `if` على الإعدادات هنا.** إذا وجدت `if settings.really` في وسط العمل، فالقرار في المكان الخطأ، وسيُنسى في مكان رابع.\n2. **هنا وحده تُقرأ البيئة.** لا `os.environ` في `couriers.py`. من يستورد ملفاً لا يجوز أن يحتاج إلى متغير.\n3. **كل ما ينقص يُقال دفعة واحدة، قبل أن يبدأ العمل.** لا في الثالثة صباحاً عند الطرد الرابع.\n4. **`build` يركّب ولا يبدأ.** لا يرسل ولا يكتب. هكذا يستطيع اختبار أن يسأل: هل يتركّب البرنامج بإعدادات الإنتاج؟\n5. **لا يوجد فيه منطق.** ممل، طويل قليلاً، ومن أعلى إلى أسفل.\n\n**وهل تحتاج إلى مكتبة لهذا؟** تسمى «حاويات الحقن»، وتركّب الأجزاء من أنواعها. في برنامج بعشرة أجزاء لا: دالة عادية تقرؤها، ويقفز المحرر منها إلى التعريف. وFastAPI عنده `Depends` لما يعيش مع كل طلب (الأسبوع 35). وما يعيش مع البرنامج كله يُبنى في `build`، ويُعطى للتطبيق.\n\n**ولا تبنِ عند الاستيراد.** سطر `client = Swift(os.environ["SWIFT_KEY"])` في أعلى ملف يعمل عند كل من يستورده: في الاختبار، وفي أداة التوثيق، وفي وكيل يقرأ المشروع.',
        '`Night` does not know Swift, and it does not know the database. So who does? Somebody has to. Let it be **one place**, at the door of the program: `app.py`, with a function `build(settings)`. It is named the **composition root**.\n\nLook at the example. `Night.__init__` says what it needs. And `build` chooses: Swift if this is for real, and otherwise `TryOut`. In a test it is three lines, without a `monkeypatch` and without a network.\n\n**The rules for this place:**\n\n1. **Each `if` about a setting is here.** If you find an `if settings.really` in the middle of the work, this decision is at the wrong place, and will be forgotten at a fourth one.\n2. **Only here is the environment read.** There is no `os.environ` in `couriers.py`. Whoever imports a file must not need a variable for it.\n3. **All that is missing is told at once, before the work begins.** And not at three in the morning, with the fourth parcel.\n4. **`build` puts together, and starts nothing.** It neither sends nor writes. So a test can ask: does the program fit together with the settings of production?\n5. **There is no logic in it.** It is boring, a little long, and goes from top to bottom.\n\n**And do you need a library for it?** They are named “injection containers”, and put the parts together by their types. In a program with ten parts you do not: you can read a normal function, and the editor jumps from it to the definition. FastAPI has `Depends` for what lives as long as one request (week 35). What lives as long as the whole program is built in `build`, and given to the app.\n\n**And do not build while importing.** A line `client = Swift(os.environ["SWIFT_KEY"])` at the top of a file runs for everybody who imports it: in a test, in a tool for the documentation, and for an agent that reads the project.'),
      `from dataclasses import dataclass


# ---- night.py: knows what it needs, and not who does it
class Night:
    def __init__(self, orders, courier, tell): self.orders, self.courier, self.tell = orders, courier, tell

    def run(self):
        numbers = [self.courier.book(order) for order in self.orders.ready()]
        self.tell(f"{len(numbers)} parcels: {', '.join(numbers)}")


# ---- the devices: each knows one thing of the world outside
class FileOrders:
    def __init__(self, path): self.path = path
    def ready(self): return ["A-1", "A-2"]                     # in real life: read from the file


class Swift:
    def __init__(self, key): self.key = key
    def book(self, order): return f"SW-{order}"                # in real life: over the network


class TryOut:
    def book(self, order): return f"not booked ({order})"


# ---- app.py: the only place that knows everybody
@dataclass(frozen=True)
class Settings:
    orders: str
    swift_key: str = ""
    really: bool = False


def settings(env):
    missing = [name for name in ("ORDERS", *(["SWIFT_KEY"] if env.get("REALLY") == "yes" else [])) if not env.get(name)]
    if missing:
        raise SystemExit(f"these settings are missing: {', '.join(missing)}")
    return Settings(env["ORDERS"], env.get("SWIFT_KEY", ""), env.get("REALLY") == "yes")


def build(s, tell=print):
    return Night(FileOrders(s.orders), Swift(s.swift_key) if s.really else TryOut(), tell)


for env in ({"ORDERS": "shop.db", "SWIFT_KEY": "k-1", "REALLY": "yes"}, {"ORDERS": "shop.db"}, {"REALLY": "yes"}):
    try:
        build(settings(env)).run()
    except SystemExit as error:
        print("does not start:", error)


class Three:                                                   # and in a test: nobody from outside, and nothing to patch
    def ready(self): return ["T-1", "T-2", "T-3"]


said = []
Night(Three(), TryOut(), said.append).run()
print(said)`,
      B('كان في `mail.py` سطر يفتح الاتصال عند الاستيراد. شغّل متدرب الاختبارات على حاسوبه، وفيه ملف `.env` الحقيقي. لم يختبر أحد البريد، لكن الاستيراد وحده فتح الاتصال، واختبار واحد استدعى `send`. وصلت 40 رسالة إلى عملاء حقيقيين.', 'In `mail.py` there was a line that opened the connection while importing. A trainee ran the tests on a computer with the real `.env` file. Nobody tested the mail, but the import alone had opened the connection, and one single test called `send`. 40 messages reached real customers.'), { run: 1 }),
    L(B('برنامج واحد أم عدة برامج؟', 'One program, or several?'),
      B('«لنقسمه إلى خدمات صغيرة.» تسمعها في كل شركة. الـ **monolith** برنامج واحد يُنشر معاً. والـ **microservice** جزء له برنامجه وقاعدته ونشره، ويتحدث عبر الشبكة.\n\nالمثال يحسب الثمن، بافتراضات مكتوبة فيه:\n\n| | برنامج واحد | عدة برامج |\n|---|---|---|\n| يعمل كل شيء | 99.9% | ثمانية يجب أن تعمل معاً: 99.2%، أي 344 دقيقة في الشهر بدل 43 |\n| الحفظ | `COMMIT` واحد، لا فرق أبداً | 13 طلباً من 10,000 لم يسمع بها المخزون |\n| 40 سؤالاً | 0.004 مللي ثانية | 200 مللي ثانية |\n\nوما لا يظهر في الجدول: كل تغيير على الحد بين اثنين يحتاج إلى نشرين، وعقد، ونسختين تعيشان معاً. وخطأ واحد تبحث عنه في ثلاثة سجلات.\n\n**فلماذا يفعلها أحد؟** لأسباب حقيقية، وأكثرها عن الناس لا عن الكود:\n\n- فرق كثيرة ينتظر بعضها بعضاً لينشر.\n- جزء له حاجة مختلفة تماماً: GPU، أو ألف ضعف من الطلبات.\n- جزء يجب أن يُعزل: يقرأ ملفات غرباء، أو يحمل بيانات بطاقات.\n\n«الكود صار فوضى» ليس منها. **من لا يستطيع أن يرسم حدوداً داخل برنامج واحد، يرسم الحدود الخاطئة بين ثمانية**، وهناك تغييرها أغلى بكثير. ابدأ ببرنامج واحد **مقسّم**: أسهم محروسة، وجدول لكل صاحب، وباب أمامي. فإذا جاء السبب يوماً، فالجزء جاهز للخروج: له باب وبيانات. وعامل في الخلفية من الكود نفسه ليس microservice، وهو يكفي كثيراً.\n\n**واكتب القرار.** بعد سنة يسأل أحدهم «لماذا لم نفصل المخزون؟»، ولا يتذكر أحد. الـ **decision record** صفحة واحدة في `docs/decisions/`: ما المشكلة، وماذا قررنا، وما رفضناه ولماذا، وما ثمنه، و**متى ننظر فيه مرة أخرى**. السطر الأخير هو الذي يجعل القرار يتراجع بلا خجل. وإذا تغيّر الرأي لا تعدّل الصفحة القديمة، بل اكتب جديدة تحل محلها.',
        '“Let us cut it into small services.” You hear it in every company. A **monolith** is one program that is released as a whole. A **microservice** is a part with a program, a database and releases of its own, which talks over the network.\n\nThe example works out the price, with assumptions that are written in it:\n\n| | One program | Several programs |\n|---|---|---|\n| everything works | 99.9% | eight have to work together: 99.2%, which is 344 minutes in a month in place of 43 |\n| keeping | one `COMMIT`, and never a difference | the stock never heard of 13 orders out of 10,000 |\n| 40 questions | 0.004 milliseconds | 200 milliseconds |\n\nAnd what is not in the table: each change at the border of two of them needs two releases, a contract, and two versions that live side by side. And you look for one mistake in three logs.\n\n**So why does anybody do it?** There are real reasons, and most are about people, and not about code:\n\n- many teams that wait for each other to release.\n- a part with a completely different need: a GPU, or a thousand times as many requests.\n- a part that has to be kept apart: it reads files of strangers, or holds data of cards.\n\n“The code has become a mess” is not one of them. **Whoever cannot draw borders inside of one program draws the wrong ones between eight**, and there it costs far more to move them. Begin with one program **in parts**: arrows that are guarded, one owner for each table, and a front door. If the reason comes one day, the part is ready to leave: it has a door and data. And a worker in the background, from the same code, is no microservice, and is often enough.\n\n**And write the decision down.** A year later somebody asks “why did we not take the stock apart?”, and nobody remembers. A **decision record** is one page in `docs/decisions/`: what the matter is, what we decided, what we did not choose and why, what it costs, and **when we look at it again**. This last line lets a decision be taken back without shame. And if you change your mind, do not change the old page, but write a new one that replaces it.'),
      `import random

UP, DAY = 0.999, 24 * 60                                       # an assumption: each program answers 999 times out of 1,000
print("a sale needs all of them      it works    not working, in a month")
for programs in (1, 3, 8):
    works = UP ** programs
    print(f"{programs} program{'s' if programs > 1 else ' '}                    {works:8.3%}    {(1 - works) * 30 * DAY:4.0f} minutes")


def night(split, orders=10_000):
    """Orders and stock: in one database, or in two programs with a network between them."""
    chance, kept, taken = random.Random(42), 0, 0
    for _ in range(orders):
        falls = chance.random() < 0.001                        # between the first step and the second one
        if split:
            kept += 1                                          # the order is kept in its own database …
            taken += not falls                                 # … and the stock hears of it, or does not
        elif not falls:
            kept, taken = kept + 1, taken + 1                  # one COMMIT for both of them
    return kept, taken


print()
for split in (False, True):
    kept, taken = night(split)
    print(f"{'two programs' if split else 'one program ':12}   orders {kept:6,}   taken from the stock {taken:6,}   do not fit: {kept - taken}")

print()
for name, questions, each in (("one function calls another", 40, 0.0001), ("one question to the other program", 1, 5), ("40 questions, as in the function", 40, 5)):
    print(f"{name:36}{questions * each:8.3f} ms")`,
      B('قسمت شركة صغيرة برنامجها إلى سبع خدمات، وفيها أربعة مطورين. بعد سنة كانت كل ميزة تحتاج إلى نشر ثلاث خدمات بالترتيب الصحيح. لم يصيروا مستقلين. صار عندهم البرنامج نفسه، وبين أجزائه شبكة.', 'A small company with four developers cut its program into seven services. A year later each feature needed a release of three services, in the right order. They had not become independent. They had the same program, with a network between its parts.'), { run: 1 })
  ],
  practice: [
    P('شغّل الفحص من القالب على مشروعك. اكتب أولاً قائمة `MAY` من رأسك، ثم شغّله.', 'Run the check of the template on your project. First write the list `MAY` out of your head, and then run it.', 'كل سطر أحمر إما خطأ في الكود، أو خطأ في الرسم الذي في رأسك. الثاني أكثر مما تظن.', 'Each red line is either a mistake in the code, or one in the drawing in your head. The second is more common than you think.'),
    P('ابحث في مشروعك عن `INSERT INTO` و`UPDATE` و`DELETE FROM`، واكتب جدولاً: من يكتب ماذا؟', 'Look in your project for `INSERT INTO`, `UPDATE` and `DELETE FROM`, and write a table: who writes what?', 'لا تنسَ السكربتات الصغيرة ومهام n8n وأداة قاعدة البيانات المفتوحة على شاشة أحدهم.', 'Do not forget the small scripts, the workflows in n8n, and the database tool that is open on the screen of somebody.'),
    P('في `e3.py` اجعل `send_mail` نداءً قبل `orders.append`. ماذا يحدث للبيع؟', 'In `e3.py` make `send_mail` a call before the `orders.append`. What happens to the sales?', 'يتوقف البرنامج بـ `OSError`، ولا يُباع شيء، لأن مكتب البريد مغلق. هذا ثمن النداء في المكان الخطأ.', 'The program stops with an `OSError`, and nothing is sold, as the post office is closed. This is the price of a call at the wrong place.'),
    P('احذف متغيرات البيئة كلها، ثم اكتب `python -c "import yourpackage.app"`.', 'Take away all environment variables, and then run `python -c "import yourpackage.app"`.', 'يجب أن ينجح في صمت. إذا طلب مفتاحاً، فهناك من يبني عند الاستيراد.', 'It should work in silence. If it asks for a key, somebody builds while importing.'),
    P('في `e5.py` غيّر `UP` إلى 0.9999. كم دقيقة الآن مع ثمانية برامج؟', 'In `e5.py` change `UP` to 0.9999. How many minutes are there now with eight programs?', 'نحو 35، أي أن كل خدمة يجب أن تكون أفضل بعشر مرات كي تعود إلى حيث كنت ببرنامج واحد.', 'About 35, so each service has to be ten times as good to bring you back to where you were with one program.'),
    P('اكتب صفحة قرار عن شيء قررته الشهر الماضي. اجعلها أقل من 25 سطراً.', 'Write a decision record about something that you decided last month. Keep it under 25 lines.', 'إذا لم تتذكر ما رفضته ولماذا، فهذا هو السبب الذي نكتبها من أجله.', 'If you do not remember what you did not choose, and why, this is the reason for which we write them.')
  ],
  drills: [
    D(B('اكتب `forbidden(files, may)`. ‏`files` قاموس `{"rules": النص, …}` لملفات الحزمة `shop`. تعطي قائمة مرتبة من `(من, إلى)` لكل استيراد بين ملفات الحزمة ليس في `may[من]`. الأشكال: `import shop.store`، و`from shop.store import X`، و`from shop import store`، و`from . import store`، و`from .store import X`. استيراد داخل دالة يُحسب. ومكتبات الآخرين لا تهم، ولا الملف نفسه، ولا اسم ليس ملفاً في `files`.', 'Write `forbidden(files, may)`. `files` is a dictionary `{"rules": the text, …}` with the files of the package `shop`. It gives a sorted list of `(from, to)` for each import between the files of the package that is not in `may[from]`. The forms are `import shop.store`, `from shop.store import X`, `from shop import store`, `from . import store` and `from .store import X`. An import inside of a function counts. Libraries of others do not matter, nor does the file itself, nor a name that is no file in `files`.'),
      `import ast

def forbidden(files, may):
    ...`,
      { test: `may = {"rules": set(), "store": {"rules"}, "night": {"rules", "store"}}
good = {"rules": "import json\\nfrom shop import VERSION", "store": "import sqlite3\\nfrom .rules import fee", "night": "from . import rules, store"}
assert forbidden(good, may) == []
for line in ("import shop.store", "from shop.store import Store", "from shop import store", "from . import store", "from .store import Store", "import json, shop.store as s"):
    assert forbidden(good | {"rules": "def f():\\n    " + line}, may) == [("rules", "store")], line
assert forbidden(good | {"store": "from . import night, rules, store\\nfrom .night import run", "rules": "from shop import night"}, may) == [("rules", "night"), ("store", "night")]
assert forbidden(good | {"rules": "import store\\nfrom shopping.store import x\\n# import shop.store\\ntext = 'from shop import store'"}, may) == []` },
      [B('`ast.walk(ast.parse(text))`. في `ast.ImportFrom` توجد `node.module` (قد تكون `None`) و`node.level` (عدد النقاط).', '`ast.walk(ast.parse(text))`. An `ast.ImportFrom` has a `node.module` (it can be `None`) and a `node.level` (the number of dots).'), B('حوّل كل شيء إلى اسم كامل: `shop.store.Store`. ثم انظر إلى الجزء الثاني فقط، إذا كان الأول `shop`.', 'Turn everything into a full name: `shop.store.Store`. Then only look at the second part, if the first one is `shop`.')],
      `import ast

def forbidden(files, may):
    found = set()
    for name, text in files.items():
        for node in ast.walk(ast.parse(text)):
            if isinstance(node, ast.Import):
                full = [alias.name for alias in node.names]
            elif isinstance(node, ast.ImportFrom):
                start = ".".join((["shop"] if node.level else []) + ([node.module] if node.module else []))
                full = [f"{start}.{alias.name}" for alias in node.names]
            else:
                continue
            for way in (one.split(".") for one in full):
                if way[0] == "shop" and len(way) > 1 and way[1] in files and way[1] != name and way[1] not in may[name]:
                    found.add((name, way[1]))
    return sorted(found)`),
    D(B('اكتب `shared(parts)`. ‏`parts` قاموس `{"orders": [جمل SQL], …}`. تعطي `{table: [الأجزاء مرتبة]}` للجداول التي **يكتبها** أكثر من جزء فقط. الكتابة: `INSERT INTO`، و`INSERT OR … INTO`، و`UPDATE`، و`DELETE FROM`، بأي حالة أحرف، وبأي فراغات وأسطر. اسم الجدول يُعاد بأحرف صغيرة. وانتبه: `ON CONFLICT … DO UPDATE SET` ليس جدولاً اسمه `set`، والعمود `updated` ليس كتابة.', 'Write `shared(parts)`. `parts` is a dictionary `{"orders": [texts of SQL], …}`. It gives `{table: [the parts, sorted]}` only for tables that more than one part **writes**. Writing is `INSERT INTO`, `INSERT OR … INTO`, `UPDATE` and `DELETE FROM`, in capital or small letters, with any spaces and lines. The name of the table comes back in small letters. And take care: `ON CONFLICT … DO UPDATE SET` is no table with the name `set`, and a column `updated` is no writing.'),
      `import re

def shared(parts):
    ...`,
      { test: `parts = {"orders": ["INSERT INTO orders VALUES (?)", "update stock set pieces = 1", "SELECT updated, pieces FROM stock"],
         "stock": ["INSERT OR IGNORE INTO Stock VALUES (?)", "INSERT INTO movement\\n  VALUES (1) ON CONFLICT (id) DO UPDATE SET n = 2"],
         "returns": ["DELETE\\n   FROM   stock WHERE pieces = 0", "SELECT updated AS x FROM orders"],
         "prices": ["INSERT INTO price VALUES (1) ON CONFLICT (id) DO UPDATE SET n = 2"]}
assert shared(parts) == {"stock": ["orders", "returns", "stock"]}, shared(parts)
assert shared({"a": ["UPDATE t SET x = 1", "DELETE FROM t"], "b": ["SELECT * FROM t"]}) == {}, "one owner, and a reader"
assert shared({"b": ["delete from T"], "a": ["Insert Or Replace Into t VALUES (1)"]}) == {"t": ["a", "b"]} and shared({}) == {}` },
      [B('`\\\\b` قبل الكلمة يبعد `updated`؟ لا، بل `\\\\s+` بعد `UPDATE` هو الذي يبعدها.', 'Does a `\\\\b` before the word keep `updated` out? No, the `\\\\s+` after `UPDATE` does.'), B('`(?!set\\\\b)` قبل اسم الجدول يرفض كلمة `set` وحدها. والعلامة `re.I` للأحرف.', 'A `(?!set\\\\b)` before the name of the table refuses the single word `set`. And the flag `re.I` is for the letters.')],
      `import re

WRITE = re.compile(r"\\b(?:insert\\s+(?:or\\s+\\w+\\s+)?into|update|delete\\s+from)\\s+(?!set\\b)(\\w+)", re.I)

def shared(parts):
    writers = {}
    for part, texts in parts.items():
        for text in texts:
            for table in WRITE.findall(text):
                writers.setdefault(table.lower(), set()).add(part)
    return {table: sorted(names) for table, names in writers.items() if len(names) > 1}`),
    D(B('اكتب `start_order(needs)`. ‏`needs` قاموس `{"web": {"night", "store"}, …}`: كل جزء ومن يجب أن يبدأ قبله. تعطي قائمة يأتي فيها كل جزء بعد من يحتاج إليهم، وبالأبجدية حيث هناك حرية: خذ دائماً أول اسم أبجدياً ممن هو جاهز. جزء يُحتاج إليه وليس مفتاحاً يُحسب، ولا يحتاج إلى أحد. وإذا كانت هناك دائرة: `ValueError`، وفي نصها اسم كل من في الدائرة، ولا اسم من ليس فيها.', 'Write `start_order(needs)`. `needs` is a dictionary `{"web": {"night", "store"}, …}`: each part, and who has to start before it. It gives a list in which each part comes after those that it needs, by the alphabet where there is a choice: always take the first name of those that are ready. A part that is needed and is no key counts, and needs nobody. If there is a circle, it is a `ValueError` whose text has the names of all that are in the circle, and of nobody else.'),
      `def start_order(needs):
    ...`,
      { test: `assert start_order({"web": {"night", "store"}, "night": {"store", "rules"}, "store": {"rules"}}) == ["rules", "store", "night", "web"]
assert start_order({"c": set(), "a": {"z"}, "b": set()}) == ["b", "c", "z", "a"] and start_order({}) == []
try: start_order({"rules": {"store"}, "store": {"couriers"}, "couriers": {"rules"}, "web": {"store"}, "log": set()}); raise SystemExit("there is a circle")
except ValueError as error: text = str(error)
assert all(name in text for name in ("rules", "store", "couriers")) and "web" not in text and "log" not in text, text
try: start_order({"a": {"a"}}); raise SystemExit("a needs itself")
except ValueError as error: assert "a" in str(error)
needs = {"x": {"y"}}; start_order(needs); assert needs == {"x": {"y"}}, "what came in is not changed"` },
      [B('في مكتبة Python القياسية `graphlib.TopologicalSorter`: مع `prepare` و`get_ready` و`done`. و`CycleError` هي `ValueError`، والدائرة في `error.args[1]`.', 'The standard library has `graphlib.TopologicalSorter`, with `prepare`, `get_ready` and `done`. Its `CycleError` is a `ValueError`, and the circle is in `error.args[1]`.'), B('اجمع الجاهزين في `heapq`، وخذ واحداً فقط في كل مرة، ثم `done` له، ثم أضف من صار جاهزاً.', 'Collect those that are ready in a `heapq`, take only one each time, say `done` for it, and then add those that have become ready.')],
      `import graphlib
import heapq

def start_order(needs):
    graph = graphlib.TopologicalSorter(needs)
    try:
        graph.prepare()
    except graphlib.CycleError as error:
        raise ValueError("a circle: " + " -> ".join(error.args[1])) from None
    ready, order = list(graph.get_ready()), []
    heapq.heapify(ready)
    while ready:
        name = heapq.heappop(ready)
        order.append(name)
        graph.done(name)
        for other in graph.get_ready():
            heapq.heappush(ready, other)
    return order`),
    D(B('اكتب `Stock(pieces)`، الباب الأمامي لجزء المخزون. ‏`reserve(number, lines)` مع `lines` مثل `[("mug", 2), ("mug", 1)]`: الكل أو لا شيء، وإلا `ValueError` فيها اسم المنتج. والرقم نفسه مرة ثانية بالأسطر نفسها لا يفعل شيئاً، وبأسطر أخرى `ValueError`. و`put_back(number)` تعيد ما حُجز، ومرة ثانية لا تعيد شيئاً، ورقم غير معروف `LookupError`. وبعد `put_back` لا يُحجز الرقم مرة أخرى: `ValueError`. و`left(product)` العدد. وعدد أقل من 1 `ValueError`.', 'Write `Stock(pieces)`, the front door of the part for the stock. `reserve(number, lines)`, with `lines` like `[("mug", 2), ("mug", 1)]`: all of it or nothing, and otherwise a `ValueError` with the name of the product in it. The same number with the same lines again does nothing, and with other lines it is a `ValueError`. `put_back(number)` gives back what was reserved, a second time it gives nothing, and an unknown number is a `LookupError`. After a `put_back` this number cannot be reserved again: a `ValueError`. `left(product)` is the number of pieces. Fewer than 1 piece is a `ValueError`.'),
      `class Stock:
    ...`,
      { test: `given = {"mug": 5, "coffee": 2}
stock = Stock(given)
def says(kind, call, word=""):
    before = [stock.left(p) for p in ("mug", "coffee", "tea")]
    try: call()
    except kind as error: return word in str(error) and before == [stock.left(p) for p in ("mug", "coffee", "tea")]
    return False
stock.reserve("A-1", [("mug", 2), ("coffee", 1)]); stock.reserve("A-1", [("mug", 2), ("coffee", 1)])
assert stock.left("mug") == 3 and stock.left("coffee") == 1 and stock.left("tea") == 0 and given == {"mug": 5, "coffee": 2}
assert says(ValueError, lambda: stock.reserve("A-2", [("mug", 1), ("coffee", 2)]), "coffee") and says(ValueError, lambda: stock.reserve("A-2", [("mug", 2), ("mug", 2)]), "mug"), "two lines of the same product are added up"
assert says(ValueError, lambda: stock.reserve("A-1", [("mug", 1)])) and says(ValueError, lambda: stock.reserve("A-3", [("mug", 0)])) and says(ValueError, lambda: stock.reserve("A-3", [("mug", 3), ("mug", -1)])) and says(ValueError, lambda: stock.reserve("A-3", [("tea", 1)]), "tea")
assert says(LookupError, lambda: stock.put_back("A-2")), "what was refused was never reserved"
stock.put_back("A-1"); stock.put_back("A-1")
assert stock.left("mug") == 5 and stock.left("coffee") == 2
assert says(ValueError, lambda: stock.reserve("A-1", [("mug", 2), ("coffee", 1)]))
stock.reserve("A-2", [("mug", 5)]); assert stock.left("mug") == 0` },
      [B('اجمع الأسطر أولاً في `Counter`، وافحص كل المجاميع، وبعدها فقط أنقص.', 'First add the lines up in a `Counter`, check all of the sums, and only after that count down.'), B('قاموس `{number: lines}` لما حُجز، ومجموعة للأرقام التي عادت. والقائمة احفظها نسخة: `tuple(lines)`.', 'A dictionary `{number: lines}` for what is reserved, and a set for the numbers that came back. Keep the list as a copy: `tuple(lines)`.')],
      `from collections import Counter

class Stock:
    def __init__(self, pieces):
        self._pieces, self._reserved, self._back = dict(pieces), {}, set()

    def left(self, product):
        return self._pieces.get(product, 0)

    def reserve(self, number, lines):
        lines = tuple(lines)
        if number in self._reserved:
            if number in self._back or self._reserved[number] != lines:
                raise ValueError(f"{number} was used already")
            return
        sums = Counter()
        for product, pieces in lines:
            if pieces < 1:
                raise ValueError(f"{product}: one piece at least")
            sums[product] += pieces
        for product, pieces in sums.items():
            if self.left(product) < pieces:
                raise ValueError(f"not enough {product}")
        for product, pieces in sums.items():
            self._pieces[product] -= pieces
        self._reserved[number] = lines

    def put_back(self, number):
        if number not in self._reserved:
            raise LookupError(f"nothing is reserved for {number}")
        if number not in self._back:
            self._back.add(number)
            for product, pieces in self._reserved[number]:
                self._pieces[product] += pieces`),
    D(B('اكتب `load(env, wanted)` لإعدادات البرنامج. ‏`wanted` قاموس `{"TIMEOUT": (float, "10"), "KEY": (str, None)}`: النوع، والقيمة إذا غابت، و`None` تعني لا بد منها. تعطي قاموساً بأسماء صغيرة وقيم محوّلة. قيمة فارغة أو فراغات فقط كأنها غائبة. والأخطاء **كلها معاً** في `ValueError` واحدة: كل اسم فيها، مرتبة كما في `wanted`، و**لا تظهر فيها أي قيمة**، فقد تكون سراً.', 'Write `load(env, wanted)` for the settings of a program. `wanted` is a dictionary `{"TIMEOUT": (float, "10"), "KEY": (str, None)}`: the type, and the value if it is missing, where `None` means that it has to be there. It gives a dictionary with small names and converted values. A value that is empty, or only spaces, is as good as missing. **All mistakes together** are in one `ValueError`: each name is in it, in the order of `wanted`, and **no value shows in it**, as it may be a secret.'),
      `def load(env, wanted):
    ...`,
      { test: `wanted = {"DATABASE": (str, None), "TIMEOUT": (float, "10"), "TRIES": (int, "3"), "KEY": (str, None)}
assert load({"DATABASE": "shop.db", "KEY": " k ", "OTHER": "x"}, wanted) == {"database": "shop.db", "timeout": 10.0, "tries": 3, "key": "k"}
assert load({"DATABASE": "shop.db", "KEY": "k", "TIMEOUT": "2.5", "TRIES": "  "}, wanted)["tries"] == 3
try: load({"DATABASE": "  ", "TIMEOUT": "soon-hidden", "TRIES": "7x-hidden", "KEY": "sk-hidden"}, wanted); raise SystemExit("three are wrong")
except ValueError as error:
    text = str(error)
    assert text.index("DATABASE") < text.index("TIMEOUT") < text.index("TRIES") and "KEY" not in text and "hidden" not in text, text
    assert error.__cause__ is None and (error.__context__ is None or error.__suppress_context__), "the error inside shows the value as well"
assert load({}, {}) == {}` },
      [B('اجمع الأسماء في قائمة داخل الحلقة، وارمِ **بعد** الحلقة. هكذا لا يحمل الخطأ خطأً آخر في داخله.', 'Collect the names in a list inside of the loop, and raise **after** it. So the error does not carry another one inside.'), B('`(env.get(name) or \\"\\").strip() or default` تجمع الغائب والفارغ والفراغات.', '`(env.get(name) or \\"\\").strip() or default` covers what is missing, what is empty, and what is only spaces.')],
      `def load(env, wanted):
    found, wrong = {}, []
    for name, (kind, default) in wanted.items():
        text = (env.get(name) or "").strip() or default
        if text is None:
            wrong.append(f"{name} is missing")
            continue
        try:
            found[name.lower()] = kind(text)
        except ValueError:
            wrong.append(f"{name} is no {kind.__name__}")
    if wrong:
        raise ValueError("; ".join(wrong))
    return found`)
  ],
  code: [
    C(B('`tests/test_borders.py`: الأسهم والدوائر وأصحاب الجداول، في اختبار (`uv add --dev pytest`)', '`tests/test_borders.py`: arrows, circles and the owners of tables, in a test (`uv add --dev pytest`)'), `# tests/test_borders.py: who may know whom, and who writes which table   uv add --dev pytest
import ast
import re
from pathlib import Path

import pytest

ROOT, PACKAGE = Path(__file__).resolve().parents[1] / "src" / "shop", "shop"      # TODO: your folder, and its name

MAY = {                                                                          # TODO: each part, and whom it may know
    "rules": set(),
    "store": {"rules"},
    "couriers": {"rules"},
    "night": {"rules", "store", "couriers"},
    "app": {"rules", "store", "couriers", "night"},                              # the only one that knows everybody
}
WRITES = {"orders": "store", "stock": "store"}                                   # TODO: each table, and its one owner
OUTSIDE = {"rules": {"sqlite3", "httpx", "requests", "os", "subprocess"}}         # TODO: what a part may not touch at all
WRITE = re.compile(r"\\b(?:INSERT\\s+(?:OR\\s+\\w+\\s+)?INTO|UPDATE(?:\\s+OR\\s+\\w+)?|DELETE\\s+FROM|REPLACE\\s+INTO)\\s+[\\"\`\\[]?(?!SET\\b|SKIP\\b|NOWAIT\\b|OF\\b)(\\w+)",
                   re.IGNORECASE)                                                # … DO UPDATE SET and FOR UPDATE SKIP LOCKED name no table


def part_of(file, root=None):
    """src/shop/store.py and src/shop/store/sql.py are both the part "store"."""
    way = file.relative_to(root or ROOT).with_suffix("").parts
    return way[0]


def imports(file, root=None, package=PACKAGE):
    """All names that the file imports, in full: shop.rules.fee, sqlite3, …"""
    here = [package, *file.relative_to(root or ROOT).with_suffix("").parts][:-1]  # the package in which the file stands
    for node in ast.walk(ast.parse(file.read_text("utf-8"), str(file))):
        if isinstance(node, ast.Import):
            yield from (alias.name for alias in node.names)
        elif isinstance(node, ast.ImportFrom):
            base = here[: len(here) - node.level + 1] if node.level else []       # from . import x, from ..rules import fee
            start = ".".join([*base, *([node.module] if node.module else [])])
            yield from (f"{start}.{alias.name}" for alias in node.names)


def graph(root=None, package=PACKAGE):
    root = root or ROOT
    found = {}
    for file in sorted(root.rglob("*.py")):
        name = part_of(file, root)
        known = found.setdefault(name, set())
        for full in imports(file, root, package):
            way = full.split(".")
            if way[0] == package and len(way) > 1 and way[1] != name:
                known.add(way[1])
    found.pop("__init__", None)
    return found


def circle(arrows):
    """One circle as a list of names, or None. Each part is looked at once."""
    done = set()

    def walk(name, way):
        if name in way:
            return [*way[way.index(name):], name]
        if name in done:
            return None
        for other in sorted(arrows.get(name, ())):
            if found := walk(other, [*way, name]):
                return found
        done.add(name)
        return None

    return next((found for name in sorted(arrows) if (found := walk(name, []))), None)


def writes(root=None):
    """{table: the parts that write it}, as far as it can be read in the texts of the code"""
    root, found = root or ROOT, {}
    for file in sorted(root.rglob("*.py")):
        for node in ast.walk(ast.parse(file.read_text("utf-8"), str(file))):
            if isinstance(node, ast.Constant) and isinstance(node.value, str):
                for table in WRITE.findall(node.value):
                    found.setdefault(table.lower(), set()).add(part_of(file, root))
    return found


def test_there_is_something_to_look_at():
    assert graph(), f"no file with Python in {ROOT}"


def test_every_part_has_a_place_in_the_list():
    assert set(graph()) == set(MAY), "a new part, or one that is gone: write down whom it may know"


@pytest.mark.parametrize("part", MAY)
def test_a_part_only_knows_whom_it_may(part):
    extra = graph().get(part, set()) - MAY[part]
    assert not extra, f"{part} may not know {', '.join(sorted(extra))}"


def test_no_circle():
    assert circle(graph()) is None


@pytest.mark.parametrize("part", OUTSIDE)
def test_a_part_does_not_touch_the_world_outside(part):
    names = {full.split(".")[0] for file in ROOT.rglob("*.py") if part_of(file) == part for full in imports(file)}
    assert not names & OUTSIDE[part]


def test_each_table_has_one_owner():
    wrong = {table: sorted(parts) for table, parts in writes().items() if parts != {WRITES.get(table)}}
    assert not wrong, f"written by somebody else, or not in the list: {wrong}"`, { show: 1 }),
    C(B('`app.py`: الإعدادات، والمكان الوحيد الذي يعرف الجميع', '`app.py`: the settings, and the only place that knows everybody'), `# app.py: the only place that knows everybody   No library needed
import os
import sys
from dataclasses import dataclass, field


class Wrong(Exception):
    """A setting is missing or wrong. All of them are named at once."""


@dataclass(frozen=True)
class Settings:
    database: str
    courier: str = "tryout"
    key: str = field(default="", repr=False)                                     # a print of the settings does not show it
    timeout: float = 10.0


COURIERS = ("tryout", "swift")                                                   # TODO


def settings(env=os.environ):
    wrong, courier = [], env.get("COURIER", "tryout")
    if not env.get("DATABASE"):
        wrong.append("DATABASE is missing")
    if courier not in COURIERS:
        wrong.append(f"COURIER is one of {', '.join(COURIERS)}")
    if courier != "tryout" and not env.get("COURIER_KEY"):
        wrong.append("COURIER_KEY is missing")
    try:
        timeout = float(env.get("TIMEOUT", "10"))
        if not 0 < timeout <= 60:
            raise ValueError
    except ValueError:
        wrong.append("TIMEOUT is a number above 0, up to 60")
    if wrong:
        raise Wrong("; ".join(wrong))
    return Settings(env["DATABASE"], courier, env.get("COURIER_KEY", ""), timeout)


def build(s, *, tell=print, makers=None):
    """Puts the parts together, and starts nothing. A test gives other makers."""
    from types import SimpleNamespace                                            # TODO: here stand the imports of your own parts
    makers = {"store": lambda s: SimpleNamespace(file=s.database, ready=lambda: ["A-1"]),
              "tryout": lambda s: SimpleNamespace(book=lambda order: f"not booked ({order})"),
              "swift": lambda s: SimpleNamespace(book=lambda order: f"SW-{order}"), **(makers or {})}
    store, courier = makers["store"](s), makers[s.courier](s)

    def night():
        for order in store.ready():
            tell(courier.book(order))

    return night


def main(env=os.environ):
    try:
        run = build(settings(env))
    except Wrong as error:
        print(f"does not start: {error}", file=sys.stderr)
        return 2
    run()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())`, { show: 1 }),
    C(B('`docs/decisions/0007-stock.md`: صفحة قرار', '`docs/decisions/0007-stock.md`: a decision record'), `# 0007: The stock stays in the same program

Date: 2027-01-01. Status: accepted. (Later: "replaced by 0019". The old page stays as it is.)

## What is the matter?
The stock changes often, and three parts write its table. Sami proposes a service of its own for it.
What we know: 1 team of 3 people, 300 orders a day, one database, 4 releases in the last month.

## What we do
The stock becomes a module with a front door: \`reserve\`, \`put_back\`, \`left\`. Only this module writes \`stock\` and \`movement\`.
\`tests/test_borders.py\` guards this.

## What we did not choose, and why
- A service of its own: a sale would need both programs at the same time, and "all or nothing" would be gone.
- To leave it as it is: in December nobody could say why 31 mugs were missing.

## What it costs us
- The returns can no longer write quickly by themselves. They ask the stock for it.
- The stock is released together with everything else.

## When do we look at it again?
- When a second team works on the stock, or
- when counting needs so much that the sales wait for it (today: 0.2 s, once in a night), or
- on 2027-07-01 at the latest.`, { show: 1 })
  ],
  words: [
    W('dependency inversion', 'من في الداخل يكتب ما يريد، ومن في الخارج يحققه، فينقلب السهم', 'the inner part writes down what it wants, and the outer one fulfils it, so the arrow turns round', 'With dependency inversion the rules know no database.'),
    W('cohesion', 'أن يعيش معاً ما يتغير معاً', 'what changes together lives together', 'A folder for each topic has more cohesion than a folder for each kind.'),
    W('composition root', 'المكان الوحيد الذي يركّب أجزاء البرنامج', 'the only place that puts the parts of a program together', 'The composition root chooses the courier.'),
    W('monolith', 'برنامج واحد يُنشر كله معاً', 'one program that is released as a whole', 'Our monolith has clear parts inside.'),
    W('microservice', 'جزء له برنامجه وقاعدته ونشره، ويتحدث عبر الشبكة', 'a part with a program, a database and releases of its own, which talks over the network', 'Each microservice needs its own release.'),
    W('decision record', 'صفحة واحدة: ماذا قررنا، ولماذا، وما ثمنه، ومتى نعيد النظر', 'one page: what we decided, why, what it costs, and when we look at it again', 'The decision record says why we kept one program.')
  ],
  read: [
    R('Martin Fowler: Monolith First', 'https://martinfowler.com/bliki/MonolithFirst.html', 'صفحة واحدة. ما السبب الذي يجعل الحدود تُرسم أفضل بعد حين؟', 'One page. For what reason are borders drawn better after a while?'),
    R('Architectural Decision Records', 'https://adr.github.io/', 'تعريف قصير وقوالب. قارن أحدها بالقالب الذي هنا: ماذا ينقص كلاً منهما؟', 'A short definition and templates. Compare one of them with the one here: what does each of them lack?')
  ],
  challenge: B('ارسم مشروعك على ورقة: دائرة لكل جزء، والأسهم، ومن يكتب كل جدول. ثم شغّل الفحص، وقارن الرسم بالحقيقة. اختر أسوأ سهم واحد فقط، واقلبه أو احذفه، وأضف الاختبار إلى المشروع كي لا يعود. ثم اجمع بناء الأجزاء كله في دالة `build` واحدة. في النهاية اكتب صفحة قرار: هل يبقى برنامجاً واحداً؟ وما الذي يجب أن يحدث حتى تعيد النظر؟',
        'Draw your project on paper: a circle for each part, the arrows, and who writes each table. Then run the check, and compare the drawing with the truth. Choose the one worst arrow only, turn it round or take it out, and add the test to the project so that it does not come back. Then collect all of the building in one function `build`. At the end write a decision record: does it stay one program? And what has to happen for you to look at it again?'),
  quiz: [
    Q(B('أي سهم خطأ في برنامج المتجر؟', 'Which arrow is wrong in the program of the shop?'), [
      B('من `rules` إلى `store`', 'from `rules` to `store`'),
      B('من `store` إلى `rules`', 'from `store` to `rules`'),
      B('من `web` إلى `night`', 'from `web` to `night`'),
      B('من `app` إلى `couriers`', 'from `app` to `couriers`')
    ], B('القواعد تعيش أطول من قاعدة البيانات، فلا تعرفها. ما تحتاج إليه يُعطى لها.', 'The rules live longer than the database, so they do not know it. What they need is given to them.')),
    T(B('الاستيراد داخل دالة لم تُستدعَ. اكتب ما يطبعه الكود.\n\n```python\nimport ast\ntext = "def f():\\n    from shop.store import Store"\nfound = [n.module for n in ast.walk(ast.parse(text)) if isinstance(n, ast.ImportFrom)]\nprint(found[0])\n```', 'The import is inside of a function that nobody calls. Write what the code prints.\n\n```python\nimport ast\ntext = "def f():\\n    from shop.store import Store"\nfound = [n.module for n in ast.walk(ast.parse(text)) if isinstance(n, ast.ImportFrom)]\nprint(found[0])\n```'), ['shop.store'], B('`ast` تقرأ النص ولا تشغّله، فترى السهم المخبأ أيضاً.', '`ast` reads the text and does not run it, so it sees the hidden arrow as well.'), {}, `import ast
text = "def f():\\n    from shop.store import Store"
found = [n.module for n in ast.walk(ast.parse(text)) if isinstance(n, ast.ImportFrom)]
print(found[0])`),
    Q(B('جزءان لا يستورد أحدهما الآخر، وكلاهما يكتب في جدول `stock`. ما الحكم؟', 'Two parts do not import each other, and both write into the table `stock`. What do you say?'), [
      B('هما مرتبطان من خلال القاعدة', 'they are tied together through the database'),
      B('هما منفصلان، فلا سهم بينهما', 'they are separate, as there is no arrow'),
      B('يكفي أن يكون بينهما قفل', 'a lock between them is enough'),
      B('يجب أن يستورد أحدهما الآخر', 'one of them has to import the other')
    ], B('قاعدة جديدة عند أحدهما لا يسمع بها الآخر. اجعل للجدول صاحباً واحداً، والآخر يطلب منه.', 'A new rule in one of them is never heard of in the other. Give the table one owner, and let the other one ask.')),
    Q(B('البيع يحتاج إلى أن يعرف هل تكفي الأكواب. نداء أم خبر؟', 'A sale has to know whether there are enough mugs. A call, or news?'), [
      B('نداء، فالجواب يغيّر ما يحدث الآن', 'a call, as the answer changes what happens now'),
      B('خبر، فتبقى الأجزاء منفصلة عن بعضها', 'news, so that the parts stay separate from each other'),
      B('خبر، ثم رسالة اعتذار إذا لم تكفِ', 'news, and a message to say sorry if they are not'),
      B('لا هذا ولا ذاك، بل يقرأ البيع الجدول', 'neither, as the sale reads the table itself')
    ], B('مع الخبر وُعد ثلاثة عملاء بستة أكواب من خمسة.', 'With news three customers were promised six mugs out of five.')),
    T(B('ثلاث خدمات يجب أن تعمل معاً. اكتب ما يطبعه الكود.\n\n```python\nup = 0.99\nprint(f"{up ** 3:.2f}")\n```', 'Three services have to work together. Write what the code prints.\n\n```python\nup = 0.99\nprint(f"{up ** 3:.2f}")\n```'), ['0.97'], B('كل واحدة 99%، والثلاث معاً 97%. ما يعتمد على كثيرين يتوقف أكثر من أي واحد منهم.', 'Each of them has 99%, and all three together 97%. What depends on many stops more often than any one of them.'), {}, `up = 0.99
print(f"{up ** 3:.2f}")`),
    Q(B('أين يقف `if settings.really`؟', 'Where does an `if settings.really` stand?'), [
      B('في `build`، عند اختيار الأجزاء', 'in `build`, where the parts are chosen'),
      B('في كل دالة ترسل شيئاً', 'in each function that sends something'),
      B('في أعلى ملف `couriers.py`', 'at the top of `couriers.py`'),
      B('في الاختبارات فقط، لا في البرنامج', 'only in the tests, not in the program')
    ], B('قرار واحد في مكان واحد. وما بعده لا يعرف هل هو في تجربة أم في الحياة.', 'One decision at one place. All that comes after it does not know whether this is a trial or real life.')),
    T(B('من يبدأ أولاً؟ اكتب ما يطبعه الكود.\n\n```python\nimport graphlib\nneeds = {"web": {"night"}, "night": {"store"}, "store": {"rules"}}\nprint(list(graphlib.TopologicalSorter(needs).static_order())[0])\n```', 'Who starts first? Write what the code prints.\n\n```python\nimport graphlib\nneeds = {"web": {"night"}, "night": {"store"}, "store": {"rules"}}\nprint(list(graphlib.TopologicalSorter(needs).static_order())[0])\n```'), ['rules'], B('من لا يحتاج إلى أحد. وإذا كانت هناك دائرة، فلا يوجد أول، وتصرخ `graphlib`.', 'The one who needs nobody. With a circle there is no first one, and `graphlib` cries out.'), {}, `import graphlib
needs = {"web": {"night"}, "night": {"store"}, "store": {"rules"}}
print(list(graphlib.TopologicalSorter(needs).static_order())[0])`),
    Q(B('أي سبب يكفي لفصل جزء إلى خدمة وحده؟', 'Which reason is good enough to make a part a service of its own?'), [
      B('يحتاج إلى GPU، والباقي لا', 'it needs a GPU, and the rest does not'),
      B('الكود فيه صار فوضى', 'its code has become a mess'),
      B('شركة كبيرة تفعل ذلك', 'a large company does it'),
      B('كل ملف يجب أن يكون صغيراً', 'each file should be small')
    ], B('حاجة مختلفة تماماً سبب حقيقي. والفوضى تنتقل معه، وتصير بينها شبكة.', 'A completely different need is a real reason. A mess moves along with it, and then has a network in between.')),
    O(B('رتّب طريق تقسيم برنامج قديم.', 'Put in order how you divide an old program.'), [
      B('ارسم الأسهم ومن يكتب كل جدول', 'Draw the arrows, and who writes each table'),
      B('أعطِ كل جدول صاحباً واحداً', 'Give each table one owner'),
      B('افتح له باباً أمامياً، والآخرون يستعملونه', 'Open a front door for it, and the others use it'),
      B('احرس الحدود باختبار', 'Guard the borders with a test'),
      B('وإذا جاء سبب حقيقي، أخرج الجزء', 'And if a real reason comes, take the part out')
    ], B('البيانات قبل الملفات، والحدود داخل البرنامج قبل الشبكة.', 'The data before the files, and borders inside of the program before a network.'))
  ]
};
