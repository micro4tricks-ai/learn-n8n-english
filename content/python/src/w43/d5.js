// Python week 43, day 5 — five minutes and not an hour: the cheapest level that sees a mistake, build once and copy, spreading and choosing, builders for test data, and golden files that somebody reads.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; conftest.py and builders.py with pytest 9.0.2 and pytest-xdist 3.9.0. The seconds in lesson 1 were measured on one computer: function, SQLite file, FastAPI without a network, Edge.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('خمس دقائق، لا ساعة', 'Five minutes, and not an hour'),
  goal: B('أن تضع كل حالة في أرخص مكان يراها، وتبني التحضير مرة وتنسخه، وتوزّع الاختبارات وتختار منها، وتكتب بيانات لا تقول إلا ما يهم، وتستعمل ملفاً ذهبياً بلا أن يكذب عليك.',
        'You can put each case into the cheapest place that sees it, build once and copy, spread the tests and choose among them, write data that only says what matters, and use a golden file without being fooled by it.'),
  learn: [
    L(B('أرخص مكان يرى الخطأ', 'The cheapest place that sees the mistake'),
      B('اختبارات المتجر تحتاج إلى ساعة، فلا يشغّلها أحد قبل أن يرفع الكود. اختبار لا يعمل لا يحمي.\n\nالخطأ نفسه يمكن أن يُرى من أماكن مختلفة. قست اختباراً واحداً في كل مكان على حاسوبي:\n\n| المكان | وقت اختبار واحد | ماذا يرى ولا يراه ما قبله؟ |\n|---|---|---|\n| دالة | أقل من جزء من مليون من الثانية | الحساب، والحدود، والقرار |\n| ملف قاعدة بيانات | 9 أجزاء من ألف | `UNIQUE`، وأسئلة SQL |\n| طلب إلى الخدمة، بلا شبكة | 11 جزءاً من ألف | الرفض، والحالة، والصلاحيات |\n| متصفح | 1.7 ثانية | الزر، والصفحة، والطريق كله |\n\nفي المثال خمسة أنواع من الأخطاء. ‏«5,000 غرام تكلف 20 بدل 35» تراها الأماكن الأربعة كلها. وله 40 حالة. في المتصفح دقيقة وثماني ثوان، وفي الدالة لا شيء يُقاس:\n\n```\nall of them in the browser:        139.4 seconds\neach at the cheapest level:          1.9 seconds, and the same mistakes are seen\n```\n\n**القاعدة:** ضع كل حالة في أرخص مكان يراها. وفي كل مكان أعلى اختبر فقط **ما لا يُرى تحته**: أن الأجزاء موصولة. الحدود الأربعون في الدالة، وطلب واحد يقول إن الخدمة تستعملها.\n\n**والعكس خطأ أيضاً.** ألف اختبار للدوال لا ترى أن الزر مختبئ خلف القائمة. اترك ثلاثة أو أربعة في المتصفح، للطرق التي يأتي منها المال.\n\n**وإذا كان الأرخص مستحيلاً؟** القاعدة مكتوبة داخل دالة الطلب، وبينها SQL وصفحة. هذا ليس سبباً لاختبار في المتصفح. هذا سبب لإخراج القاعدة إلى دالة (الأسبوع 42).',
        'The tests of the shop need an hour, so nobody runs them before the code goes up. A test that does not run protects nothing.\n\nThe same mistake can be seen from different places. I measured one test at each of them on my computer:\n\n| The place | One test takes | What does it see that the one above does not? |\n|---|---|---|\n| a function | less than a millionth of a second | the calculation, the limits, the decision |\n| a database file | 9 thousandths | `UNIQUE`, and the questions in SQL |\n| a request to the service, without a network | 11 thousandths | the refusal, the status, who may do what |\n| a browser | 1.7 seconds | the button, the page, the whole way |\n\nIn the example there are five kinds of mistakes. “5,000 grams cost 20 and not 35” can be seen from all four places. It has 40 cases. In the browser that is a minute and eight seconds, and in the function it is nothing that you can measure:\n\n```\nall of them in the browser:        139.4 seconds\neach at the cheapest level:          1.9 seconds, and the same mistakes are seen\n```\n\n**The rule:** put each case into the cheapest place that sees it. And at each higher place only test **what cannot be seen below it**: that the parts are connected. The forty limits belong to the function, and a single request says that the service uses it.\n\n**And the opposite is a mistake as well.** A thousand tests of functions do not see that the button is hidden behind the menu. Keep three or four in the browser, for the ways on which the money comes in.\n\n**And if the cheapest place is impossible?** The rule is written inside of the function for the request, between SQL and a page. This is no reason for a test in the browser. It is a reason to take the rule out into a function (week 42).'),
      `SECONDS = {"a function": 0.000_001, "a database file": 0.009, "a request": 0.011, "a browser": 1.7}        # one test each, as I measured it
LEVELS = list(SECONDS)
MISTAKES = {                                                     # the levels at which each of them can be seen
    "5,000 grams cost 20 and not 35": LEVELS,
    "the sum forgets the cancelled ones": LEVELS,
    "two rows for one order": ["a database file", "a request", "a browser"],
    "a text in place of a number is accepted": ["a request", "a browser"],
    "the button is hidden behind the menu": ["a browser"],
}


def plan(cases, choose):
    """How long does it take, if each mistake is watched at the level that we choose?"""
    return sum(SECONDS[choose(where)] * cases.get(mistake, 1) for mistake, where in MISTAKES.items())


cheapest = lambda where: min(where, key=SECONDS.get)
for mistake, where in MISTAKES.items():
    print(f"{mistake:42}{cheapest(where)}")
cases = {"5,000 grams cost 20 and not 35": 40, "the sum forgets the cancelled ones": 25, "a text in place of a number is accepted": 15}
print(f"all of them in the browser:       {plan(cases, lambda where: where[-1]):6.1f} seconds")
print(f"each at the cheapest level:       {plan(cases, cheapest):6.1f} seconds, and the same mistakes are seen")`,
      B('كتب وكيل برمجي 60 اختباراً في المتصفح لحاسبة الخصم، لأن الطلب كان «اختبر الصفحة». دقيقتان في كل مرة، وكلها تفحص الضرب. اطلب منه المكان، لا العدد: «القواعد في الدالة، واختبار واحد للصفحة».', 'A coding agent wrote 60 tests in the browser for the discount calculator, as the request was “test the page”. Two minutes each time, and all of them checked a multiplication. Ask it for the place, and not for a number: “the rules in the function, and one test for the page”.'), { run: 1 }),
    L(B('ابنِ مرة، وانسخ لكل اختبار', 'Build once, and copy for each test'),
      B('اسأل pytest أولاً أين يذهب الوقت:\n\n```\nuv run pytest --durations=10\n```\n\nأنظر إلى الكلمة الثانية في كل سطر. ‏`call` هو الاختبار نفسه، و`setup` هو **تحضيره**. في أغلب المشاريع يأكل التحضير أكثر: قاعدة بيانات فيها 300 منتج، تُبنى من جديد لكل اختبار.\n\nفي المثال ثلاث طرق لـ 200 اختبار:\n\n| الطريقة | صفوف كُتبت | أحمر |\n|---|---|---|\n| تُبنى لكل اختبار | 60,000 | 0 |\n| واحدة للجميع (`scope="session"`) | 300 | **199** |\n| تُبنى مرة، وتُنسخ لكل اختبار | 300 | 0 |\n\nالثانية سريعة وتعطيك بقايا الأمس (اليوم الرابع). والثالثة سرعتها مثل الثانية، ونظيفة مثل الأولى. نسخ ملف أسرع بكثير من كتابة 300 صف.\n\n**الحيلة هي fixture اثنتان، لا واحدة:**\n\n- `shop_template` بـ `scope="session"`: غالية، ولا يلمسها أحد غير التالية.\n- `db` لكل اختبار: تنسخ الملف، وتعطي الاتصال، وتغلقه.\n\n**والقاعدة العامة:** ما لا يتغير يُشارَك، مثل قالب أو إعدادات مقروءة. وما يكتب فيه الاختبار يُنسخ.\n\n**مع PostgreSQL؟** الفكرة نفسها: `CREATE DATABASE test_1 TEMPLATE shop_template` تنسخ قاعدة كاملة. أو معاملة لكل اختبار تُلغى في النهاية، إذا لم يكن الكود نفسه يفعل `COMMIT`.\n\n**وأسباب أخرى للبطء، بالترتيب:** ‏`sleep` (اليوم الرابع)، وخدمة حقيقية في الخارج (اليوم الثالث)، و`argon2` بقوته الكاملة في كل تسجيل دخول. للأخير أعط الاختبارات إعداداً أضعف، **في الاختبارات فقط**.',
        'First ask pytest where the time goes:\n\n```\nuv run pytest --durations=10\n```\n\nLook at the second word of each line. `call` is the test itself, and `setup` is what it takes to **prepare** it. In most projects the preparing takes more: a database with 300 products that is built anew for each test.\n\nIn the example there are three ways for 200 tests:\n\n| The way | Rows written | Red |\n|---|---|---|\n| built for each test | 60,000 | 0 |\n| one for all (`scope="session"`) | 300 | **199** |\n| built once, and copied for each test | 300 | 0 |\n\nThe second is fast, and gives you the leftovers of yesterday (day four). The third is as fast as the second, and as clean as the first. To copy a file is much faster than to write 300 rows.\n\n**The trick is two fixtures, and not one:**\n\n- `shop_template` with `scope="session"`: it is dear, and nobody touches it but the next one.\n- `db` for each test: it copies the file, gives the connection, and closes it.\n\n**And the rule in general:** what does not change is shared, like a template, or settings that are only read. And what a test writes to is copied.\n\n**With PostgreSQL?** It is the same idea: `CREATE DATABASE test_1 TEMPLATE shop_template` copies a whole database. Or there is one transaction for each test that is rolled back at the end, if the code itself does no `COMMIT`.\n\n**And other reasons why tests are slow, in this order:** a `sleep` (day four), a real service outside (day three), and `argon2` with its full strength at each sign-in. For the last one give the tests a weaker setting, **in the tests only**.'),
      `import sqlite3

written = 0


def build():
    """Tables and 300 products: this is what each test needs."""
    global written
    db = sqlite3.connect(":memory:")
    db.executescript("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, pieces INTEGER); CREATE TABLE orders (id INTEGER PRIMARY KEY, product INTEGER, pieces INTEGER);")
    db.executemany("INSERT INTO products (name, pieces) VALUES (?, 5)", [(f"product {n}",) for n in range(300)])
    db.commit()
    written += 300
    return db


def a_test(db):
    """Needs the shop as it was in the beginning: no orders, and 5 pieces."""
    assert db.execute("SELECT count(*) FROM orders").fetchone()[0] == 0, "there is an order already"
    db.execute("INSERT INTO orders (product, pieces) VALUES (1, 2)")
    db.execute("UPDATE products SET pieces = pieces - 2 WHERE id = 1")
    db.commit()
    assert db.execute("SELECT pieces FROM products WHERE id = 1").fetchone()[0] == 3


def anew():                                                      # scope="function", as it is if you say nothing
    while True:
        yield build()


def one_for_all():                                               # scope="session"
    db = build()
    while True:
        yield db


def built_once_and_copied():                                     # the building is for the session, and the copy for the test
    template = build()
    while True:
        db = sqlite3.connect(":memory:")
        template.backup(db)
        yield db


for fixture in (anew, one_for_all, built_once_and_copied):
    written, red, give = 0, 0, fixture()
    for _ in range(200):
        db = next(give)
        try:
            a_test(db)
        except AssertionError:
            red += 1
        if fixture is not one_for_all:
            db.close()
    print(f"{fixture.__name__:22} rows written for 200 tests: {written:6,}   red: {red}")`,
      B('جعل أحدهم fixture المستخدمين `scope="session"` فصارت الاختبارات أسرع مرتين. وفي الشهر التالي غيّر اختبار كلمة مرور المستخدم المشترك، فسقط 12 اختباراً بعده. «الاختبارات تتقلب»، قالوا.', 'Somebody gave the fixture with the users `scope="session"`, and the tests were twice as fast. In the next month a test changed the password of the shared user, and 12 tests after it fell. “The tests are flaky”, they said.'), { run: 1 }),
    L(B('وزّعها، واختر منها', 'Spread them, and choose'),
      B('465 اختباراً، و320 ثانية. والخمسة الأبطأ تأخذ **56%** من الوقت. هكذا هو الحال دائماً تقريباً، فابدأ بها.\n\n**وزّعها على المعالجات:**\n\n```\nuv add --dev pytest-xdist\nuv run pytest -n auto\n```\n\n| عمال | ثوان | والعملاق مقسوم إلى ثلاثة |\n|---|---|---|\n| 1 | 320 | 320 |\n| 4 | 90 | 80 |\n| 8 | **90** | 40 |\n\nمن أربعة إلى ثمانية لم يتغير شيء: اختبار واحد يحتاج إلى 90 ثانية، ولا يستطيع أحد أن يساعده. أطول اختبار هو الحد الأدنى. فاقسمه قبل أن تشتري حاسوباً أكبر.\n\nومع العمال تظهر كل الأشياء المشتركة: ملف باسم ثابت، ومنفذ 8000، وجدول واحد. هذا جيد: كانت مشكلة من قبل، والآن تراها.\n\n**ولا تشغّل الكل دائماً.** ثلاث مجموعات تكفي:\n\n| متى | ماذا | كم |\n|---|---|---|\n| وأنت تكتب، بعد كل حفظ | الملف الذي تعمل فيه، بلا البطيئة | ثوان |\n| قبل الرفع، وعلى GitHub | كل شيء ما عدا `slow` | أقل من خمس دقائق |\n| في الليل | الكل، والخدمات الحقيقية، والأخطاء المصنوعة | كما تحتاج |\n\n- `-m "not slow"` تترك ما عليه `@pytest.mark.slow`.\n- `--lf` تشغّل فقط ما كان أحمر في المرة السابقة. و`--ff` تبدأ به ثم تكمل الباقي.\n- `-x` تتوقف عند أول أحمر.\n\n**خمس دقائق ليست رقماً مقدساً.** السؤال هو: هل ينتظرها الناس، أم يفتحون شيئاً آخر وينسون؟\n\n**وهل يمكن حذف اختبار؟** نعم. إذا كان كل خطأ يراه يراه اختبار أرخص أيضاً، فهو لا يحمي شيئاً وحده. التمرين الأخير يجد هذه. لكن احذف بعد أن تجرّب أخطاء حقيقية، لا لأن الاسمين متشابهان.',
        '465 tests, and 320 seconds. And the five slowest take **56%** of the time. It is almost always like that, so begin with them.\n\n**Spread them over the processors:**\n\n```\nuv add --dev pytest-xdist\nuv run pytest -n auto\n```\n\n| Workers | Seconds | With the giant cut into three |\n|---|---|---|\n| 1 | 320 | 320 |\n| 4 | 90 | 80 |\n| 8 | **90** | 40 |\n\nFrom four to eight nothing has changed: one test needs 90 seconds, and nobody can help it. The longest test is the least that you can get. So cut it, before you buy a larger computer.\n\nAnd with workers everything shared comes to light: a file with a fixed name, the port 8000, a single table. This is good: the problem was there before, and now you see it.\n\n**And do not always run all of them.** Three groups are enough:\n\n| When | What | How long |\n|---|---|---|\n| while you write, after each save | the file that you work on, without the slow ones | seconds |\n| before you push, and on GitHub | everything but `slow` | less than five minutes |\n| at night | everything, real services, and mistakes made on purpose | as long as it takes |\n\n- `-m "not slow"` leaves out what has `@pytest.mark.slow`.\n- `--lf` only runs what was red the last time. And `--ff` begins with it, and then does the rest.\n- `-x` stops at the first red one.\n\n**Five minutes is no holy number.** The question is: do people wait for it, or do they open something else and forget?\n\n**And may you delete a test?** Yes. If each mistake that it sees is also seen by a cheaper one, it protects nothing by itself. The last drill finds such tests. But delete after you have tried real mistakes, and not because two names look alike.'),
      `def spread(seconds, workers):
    """The longest first, each to the one that has the least to do. Gives the time until the last one is done."""
    busy = [0] * workers
    for one in sorted(seconds, reverse=True):
        busy[busy.index(min(busy))] += one
    return max(busy)


suite = [90] + [30, 25, 20, 15] + [2] * 60 + [0.05] * 400        # seconds: one giant, four slow ones, and many small ones
print(f"{len(suite)} tests, {sum(suite):.0f} seconds one after the other")
slow = sorted(suite, reverse=True)[:5]
print(f"the 5 slowest take {sum(slow) / sum(suite):.0%} of the time")
for workers in (1, 2, 4, 8):
    print(f"   {workers} workers: {spread(suite, workers):4.0f} s    and with the giant cut into three parts: {spread([30] * 3 + suite[1:], workers):4.0f} s")
quick = [one for one in suite if one < 1]
print(f"while you write, only the quick ones: {len(quick)} tests in {sum(quick):.0f} s")`,
      B('المجموعة الليلية كانت حمراء منذ 19 يوماً، ولم يفتحها أحد: لا ترسل رسالة إلى أي شخص. اختبار ليلي بلا شخص يقرأ نتيجته في الصباح هو كهرباء تُدفع بلا سبب.', 'The tests at night had been red for 19 days, and nobody had opened them: they sent no message to anyone. A test at night without a person who reads the result in the morning is electricity that you pay for nothing.'), { run: 1 }),
    L(B('قل ما يخص الاختبار فقط', 'Only say what the test is about'),
      B('اقرأ الاختبار الأول في المثال، `test_by_hand`. ما الذي يفحصه؟ الرياض؟ الكوب؟ اسم العميل؟ تحتاج إلى دقيقة لتجد `"cancelled": True` في آخر السطر الثاني.\n\nوالثاني:\n\n```python\ndef test_cancelled_orders_are_no_debt():\n    assert open_debt([order(paid=False, lines=[line(halalas=6000)]), order(paid=False, cancelled=True)]) == 6000\n```\n\n`order()` تعطي **طلباً صحيحاً عادياً**، وأنت تقول ما يختلف فقط. هذه دالة بانية (builder).\n\n**وتربح مرة ثانية حين يتغير البرنامج.** في الشهر الماضي صار كل طلب يحتاج إلى `channel`. الاختبار المكتوب باليد سقط بـ `KeyError`، ومعه كل إخوته. والآخر أخضر: سطر واحد تغيّر، في الدالة البانية.\n\n**ثلاث قواعد تجعلها آمنة:**\n\n1. **اسم لا تعرفه خطأ.** ‏`order(canceled=True)` بحرف ناقص كانت ستعطي طلباً عادياً، والاختبار أخضر ولا يفحص شيئاً. مع `dataclass` و`replace` يأتي هذا مجاناً.\n2. **كل طلب جديد تماماً.** لا قائمة مشتركة بين اثنين، وإلا فهي بقايا.\n3. **ما يعتمد عليه الجواب يُكتب في الاختبار.** اختبار التوصيل يقول `order(city="Jeddah")`، حتى لو كانت جدة هي العادية. لا ترسل القارئ إلى ملف آخر ليفهم من أين جاءت 20.\n\n**وأعط أسماء لما يتكرر:** ‏`debt(6000)` أوضح من ثلاثة معاملات. لكن قف قبل أن تصير `special_order_2()`.\n\n**وبيانات حقيقية من المتجر؟** لا. فيها أسماء وجوالات، ولا أحد يعرف أي حقل فيها هو المهم. خذ منها **الشكل** الغريب، واكتب له طلباً بنفسك.',
        'Read the first test of the example, `test_by_hand`. What does it check? Riyadh? The cup? The name of the customer? It takes you a minute to find `"cancelled": True` at the end of the second line.\n\nAnd the other one:\n\n```python\ndef test_cancelled_orders_are_no_debt():\n    assert open_debt([order(paid=False, lines=[line(halalas=6000)]), order(paid=False, cancelled=True)]) == 6000\n```\n\n`order()` gives **a right and usual order**, and you only say what is different. This is a builder.\n\n**And you win a second time when the program changes.** Last month each order came to need a `channel`. The test that was written by hand fell with a `KeyError`, and all its brothers with it. And the other is green: one line changed, in the builder.\n\n**Three rules make it safe:**\n\n1. **A name that it does not know is an error.** `order(canceled=True)`, with one letter too few, would give a usual order, and the test is green and checks nothing. With a `dataclass` and `replace` you get this for free.\n2. **Each order is completely new.** No list is shared between two of them, or it is a leftover.\n3. **If the answer depends on it, the test says it.** A test about the delivery says `order(city="Jeddah")`, even if Jeddah is the usual one. Do not send the reader to another file to understand where the 20 comes from.\n\n**And give names to what comes back often:** `debt(6000)` is clearer than three arguments. But stop before it becomes `special_order_2()`.\n\n**And real data from the shop?** No. There are names and mobile numbers in it, and nobody knows which of its fields is the one that matters. Take the strange **shape** out of it, and write an order for that yourself.'),
      `def line(name="coffee", pieces=1, halalas=4500):
    return {"name": name, "pieces": pieces, "halalas": halalas}


def order(**changes):
    """A right order, with nothing special in it. Say only what your test is about."""
    usual = {"number": "A-1", "customer": "Reem", "city": "Jeddah", "lines": [line()], "paid": True, "cancelled": False, "channel": "site"}
    if unknown := changes.keys() - usual.keys():
        raise TypeError(f"an order has no {sorted(unknown)}")    # a typing mistake would change nothing, and the test stays green
    return usual | changes


def open_debt(orders):                                           # the function under test. "channel" came last month, and it is needed
    return sum(l["pieces"] * l["halalas"] for o in orders if not o["paid"] and not o["cancelled"] and o["channel"] != "gift" for l in o["lines"])


def test_by_hand():
    orders = [{"number": "A-7", "customer": "Fahad", "city": "Riyadh", "lines": [{"name": "cup", "pieces": 2, "halalas": 3000}], "paid": False, "cancelled": False},
              {"number": "A-8", "customer": "Maha", "city": "Jeddah", "lines": [{"name": "coffee", "pieces": 1, "halalas": 4500}], "paid": False, "cancelled": True}]
    assert open_debt(orders) == 6000


def test_cancelled_orders_are_no_debt():
    assert open_debt([order(paid=False, lines=[line(halalas=6000)]), order(paid=False, cancelled=True)]) == 6000


for test in (test_by_hand, test_cancelled_orders_are_no_debt):
    try:
        test()
        print(f"{test.__name__:36}green")
    except Exception as error:
        print(f"{test.__name__:36}RED: {type(error).__name__} {error}")
try:
    order(canceled=True)
except TypeError as error:
    print("one l too few:", error)
first, second = order(), order()
first["lines"].append(line("cup"))
print("each order has its own lines:", len(second["lines"]) == 1)`,
      B('كان في المشروع ملف `test_data.json` من 4,000 سطر، تستعمله كل الاختبارات. غيّر أحدهم سعراً واحداً فيه لاختبار جديد، فاحمرّ 23 اختباراً، وصحّح أرقامها كلها لتصير خضراء. اثنان منها كانا على حق.', 'A project had a file `test_data.json` of 4,000 lines that all tests used. Somebody changed one price in it for a new test, 23 tests turned red, and all their numbers were changed until they were green. Two of them had been right.'), { run: 1 }),
    L(B('ملف ذهبي يقرؤه إنسان', 'A golden file that a person reads'),
      B('التقرير الصباحي تسعة أسطر، والفاتورة صفحة. هل تكتب `assert` لكل رقم فيها؟ هناك طريق آخر: احفظ الناتج الصحيح كله في ملف، وقارن به في كل مرة. هذا **ملف ذهبي**.\n\n```\nsomebody changed the VAT:\n-VAT 15%             525.75\n-total             4,030.75\n+VAT 5%             175.25\n+total             3,680.25\n```\n\nالفرق يقول القصة كلها، وترى أيضاً ما لم تفكر في فحصه: سطر اختفى، أو مسافة في العمود.\n\n**ثابت أولاً.** الوقت ورقم التقرير يتغيران كل يوم، فضع مكانهما `<time>` و`<number>` قبل المقارنة. ولا تمسح أكثر مما يلزم: إذا مسحت كل الأرقام، فلن يبقى شيء تفحصه.\n\n**متى يناسب؟** لناتج طويل يُقرأ بالعين ونادراً ما يتغير: تقرير، وفاتورة، ورسالة، وملف للبنك. ولا يناسب قاعدة حساب. هناك اكتب القيمة في الاختبار، لأن الملف الذهبي يقول «تغيّر»، ولا يقول «خطأ».\n\n**وهذا هو الخطر فيه.** ‏`--update-golden` تجعل كل شيء أخضر في ثانية. إذا كتبها أحد بلا قراءة، فقد صار الخطأ هو الصحيح الجديد. لذلك:\n\n- الأمر لا يعمل أبداً على GitHub.\n- الملف في Git، والفرق في طلب الدمج، **ويقرؤه إنسان**.\n- ملفات صغيرة كثيرة، لا ملف من 800 سطر. لا أحد يقرأ فرقاً من 300 سطر.\n- ملف غير موجود: أحمر، ولا يُكتب في صمت.\n\n**وما الفرق عن الصورة في الأسبوع 42؟** الصورة تلتقط ما يفعله كود قديم، صحيحاً كان أم خاطئاً، لأيام قليلة حتى تنتهي من ترتيبه. والملف الذهبي وافق عليه شخص، ويبقى.',
        'The report of the morning has nine lines, and an invoice has a page. Do you write an `assert` for each number in it? There is another way: keep the whole right output in a file, and compare with it each time. This is a **golden file**.\n\n```\nsomebody changed the VAT:\n-VAT 15%             525.75\n-total             4,030.75\n+VAT 5%             175.25\n+total             3,680.25\n```\n\nThe difference tells the whole story, and you also see what you never thought of checking: a line that has gone, or a space in a column.\n\n**First make it steady.** The time and the number of the report change each day, so put `<time>` and `<number>` in their place before you compare. And do not wipe out more than you must: if you wipe out all numbers, nothing is left to check.\n\n**When does it fit?** For a long output that is read with the eyes and rarely changes: a report, an invoice, a message, a file for the bank. It does not fit for a rule with a calculation. There you write the value into the test, as a golden file says “changed”, and not “wrong”.\n\n**And this is the danger in it.** `--update-golden` makes everything green in a second. If somebody writes it without reading, the mistake is the new right one. So:\n\n- this command never runs on GitHub.\n- the file is in Git, the difference is in the pull request, **and a person reads it**.\n- many small files, and not one of 800 lines. Nobody reads a difference of 300 lines.\n- a file that is not there is red, and is not written in silence.\n\n**And how is it different from the photo of week 42?** The photo takes what old code does, right or wrong, for the few days until you have tidied it up. A golden file was approved by a person, and it stays.'),
      `import difflib
import re
from pathlib import Path

GOLDEN = Path("report.golden.txt")


def report(vat):                                                 # the program: nine lines that Huda reads each morning
    rows = [("coffee", 41, 184500), ("cups", 12, 36000), ("grinders", 2, 130000)]
    net = sum(halalas for *_, halalas in rows)
    lines = ["Report no. 8841 of 2027-01-18 07:00", ""] + [f"{name:10}{pieces:4}{halalas / 100:12,.2f}" for name, pieces, halalas in rows]
    return "\\n".join(lines + ["", f"net{net / 100:23,.2f}", f"VAT {vat}%{net * vat / 10_000:19,.2f}", f"total{net * (100 + vat) / 10_000:21,.2f}"]) + "\\n"


def steady(text):
    """What is different in each run goes out. Otherwise the test is red each day."""
    text = re.sub(r"\\d{4}-\\d\\d-\\d\\d \\d\\d:\\d\\d", "<time>", text)
    return re.sub(r"no\\. \\d+", "no. <number>", text)


def check(text, update=False):
    text = steady(text)
    if update or not GOLDEN.exists():
        GOLDEN.write_text(text, encoding="utf-8")
        return "written: read it once, line by line, before you commit it"
    old = GOLDEN.read_text(encoding="utf-8")
    return "the same" if text == old else "\\n".join(difflib.unified_diff(old.splitlines(), text.splitlines(), "golden", "now", lineterm="", n=0))


GOLDEN.unlink(missing_ok=True)
print(check(report(15)))
print("next day:", check(report(15).replace("8841 of 2027-01-18", "8842 of 2027-01-19")))
print("somebody changed the VAT:")
print(check(report(5)))
GOLDEN.unlink()`,
      B('طلب وكيل برمجي أن تكون الاختبارات خضراء، فشغّل `--update-golden`. كل شيء أخضر، وفي الفرق 41 ملفاً. في أحدها صار المبلغ الإجمالي سالباً. اكتب في `AGENTS.md`: لا تحدّث ملفاً ذهبياً، قل لي ماذا تغيّر.', 'A coding agent was asked to make the tests green, so it ran `--update-golden`. Everything was green, with 41 files in the difference. In one of them the total was below zero. Write into `AGENTS.md`: do not update a golden file, tell me what has changed.'), { run: 1 })
  ],
  practice: [
    P('شغّل `uv run pytest --durations=10` في مشروعك. كم من العشرة `setup`؟', 'Run `uv run pytest --durations=10` in your project. How many of the ten are `setup`?', 'لكل `setup` طويل: هل يمكن أن يُبنى مرة ويُنسخ؟', 'For each long `setup`: can it be built once, and copied?'),
    P('خذ أبطأ اختبار عندك. اكتب الخطأ الذي يحرسه في جملة، ثم أرخص مكان يرى هذا الخطأ.', 'Take your slowest test. Write the mistake that it guards against in one sentence, and then the cheapest place that sees it.', 'غالباً هو اختباران: قاعدة في الدالة، وسؤال واحد «هل هي موصولة؟».', 'Mostly it is two tests: a rule in the function, and a single question, “is it connected?”.'),
    P('في `e3.py` اجعل العملاق 30 ثانية بدل 90، مع أربعة عمال. كم ثانية؟', 'In `e3.py` let the giant take 30 seconds in place of 90, with four workers. How many seconds?', '65: المجموع 260 على أربعة. الآن لا يوجد عملاق، بل عمل كثير.', '65: the sum of 260 by four. Now there is no giant any more, only a lot of work.', `65`),
    P('شغّل اختباراتك بـ `-n auto`. ما الذي انكسر؟', 'Run your tests with `-n auto`. What has broken?', 'اسم ملف ثابت، أو منفذ ثابت. استعمل `tmp_path`، والمنفذ 0 الذي يختار النظام له رقماً حراً.', 'A fixed file name, or a fixed port. Use `tmp_path`, and the port 0, for which the system chooses a free number.'),
    P('اكتب دالة بانية لأكثر شيء تكرره في اختباراتك، وبدّل ثلاثة اختبارات لتستعملها.', 'Write a builder for the thing that comes back most in your tests, and change three tests so that they use it.', 'اقرأ كل اختبار بصوت عال. هل بقي فيه شيء لا يخصه؟', 'Read each test aloud. Is anything left in it that it is not about?'),
    P('في `e5.py` احذف من `steady` سطر الوقت. ماذا يحدث في اليوم التالي؟', 'In `e5.py` take the line for the time out of `steady`. What happens on the next day?', 'أحمر كل يوم، والفرق سطر واحد. بعد أسبوع يكتب أحدهم `--update-golden` بلا قراءة.', 'It is red each day, with one line of difference. After a week somebody writes `--update-golden` without reading.')
  ],
  drills: [
    D(B('اكتب `spread(tests, workers)`. ‏`tests` قاموس `{name: seconds}`. وزّعها على `workers` قوائم: الأطول أولاً، وكل اختبار إلى من عنده أقل عمل حتى الآن. عند التساوي في الثواني فالاسم الأبجدي أولاً، وعند تساوي العمال فالأول. أعط `(lists, seconds)`، و`seconds` هي متى ينتهي آخر عامل. القوائم بعدد العمال دائماً، ولو كانت فارغة.', 'Write `spread(tests, workers)`. `tests` is a dictionary `{name: seconds}`. Spread them over `workers` lists: the longest first, and each test to the one that has the least to do so far. If two take the same time, the name that comes first in the alphabet goes first, and if two workers have the same, the first one gets it. Give `(lists, seconds)`, where `seconds` is when the last worker is done. There are always as many lists as workers, even if they are empty.'),
      `def spread(tests, workers):
    ...`,
      { test: `assert spread({"a": 3, "b": 9, "c": 4, "d": 4}, 2) == ([["b"], ["c", "d", "a"]], 11), spread({"a": 3, "b": 9, "c": 4, "d": 4}, 2)
assert spread({"z": 5, "y": 5, "x": 5}, 2) == ([["x", "z"], ["y"]], 10)
assert spread({"a": 2}, 3) == ([["a"], [], []], 2) and spread({}, 2) == ([[], []], 0)
tests = {"giant": 90, **{f"t{n:02}": 2 for n in range(60)}}
assert spread(tests, 4)[1] == 90 and spread(tests, 1)[1] == 210 and spread(tests, 100)[1] == 90
lists, _ = spread(tests, 4); assert sorted(sum(lists, [])) == sorted(tests) and len({id(one) for one in lists}) == 4` },
      [B('الترتيب: `sorted(tests, key=lambda name: (-tests[name], name))`.', 'The order: `sorted(tests, key=lambda name: (-tests[name], name))`.'), B('قائمة `busy` بالثواني لكل عامل، و`busy.index(min(busy))` تعطي أول الأقل.', 'A list `busy` with the seconds of each worker, and `busy.index(min(busy))` gives the first of the least.')],
      `def spread(tests, workers):
    lists, busy = [[] for _ in range(workers)], [0] * workers
    for name in sorted(tests, key=lambda name: (-tests[name], name)):
        least = busy.index(min(busy))
        lists[least].append(name)
        busy[least] += tests[name]
    return lists, max(busy)`),
    D(B('اكتب الصنف `Template(build)`. ‏`build()` غالية. ‏`give()` تعطي في كل مرة نسخة مستقلة تماماً، وفي العمق أيضاً. ‏`build` لا تُستدعى قبل أول `give()`، ولا تُستدعى مرتين، حتى لو أعطت `None` أو قائمة فارغة. وإذا رمت خطأ، فهو يمر، والمرة التالية تجرّب من جديد. وما يفعله اختبار بنسخته، الأولى أيضاً، لا يراه غيره.', 'Write the class `Template(build)`. `build()` is dear. `give()` gives a completely independent copy each time, also deep inside. `build` is not called before the first `give()`, and never twice, even if it gives `None` or an empty list. If it raises an error, that passes, and the next time tries again. And what a test does to its copy, the first one included, nobody else sees.'),
      `class Template:
    def __init__(self, build):
        self.ready = build()

    def give(self):
        return self.ready`,
      { test: `calls = []
def build(): calls.append(1); return {"products": [{"name": "coffee", "pieces": 5}]}
t = Template(build); assert calls == [], "not before the first give()"
first = t.give(); first["products"][0]["pieces"] = 0; first["new"] = 1
second = t.give(); assert second == {"products": [{"name": "coffee", "pieces": 5}]}, "the first one has changed the template"
second["products"].clear(); assert len(t.give()["products"]) == 1 and calls == [1]
for empty in (None, []):
    n = []; e = Template(lambda: n.append(1) or empty); assert e.give() == empty and e.give() == empty and n == [1], "built twice"
tries = []
def sometimes():
    tries.append(1)
    if len(tries) == 1: raise OSError("no disk")
    return [7]
s = Template(sometimes)
try: s.give(); raise SystemExit("OSError has to pass")
except OSError: pass
assert s.give() == [7] and s.give() == [7] and len(tries) == 2` },
      [B('`copy.deepcopy`، لأن `dict(...)` تنسخ الطبقة الأولى فقط.', '`copy.deepcopy`, as `dict(...)` only copies the first layer.'), B('`None` قد تكون الجواب، فلا تسأل بها. علامة `self.built = False`، وتصير `True` بعد نجاح `build()`.', '`None` can be the answer, so do not ask with it. Use a mark `self.built = False` that becomes `True` after `build()` has worked.')],
      `from copy import deepcopy

class Template:
    def __init__(self, build):
        self.build, self.built, self.ready = build, False, None

    def give(self):
        if not self.built:
            self.ready = self.build()
            self.built = True
        return deepcopy(self.ready)`),
    D(B('اكتب `builder(**usual)`: تعطي دالة `make(**changes)`. وكل استدعاء يعطي `dict` جديداً: القيم العادية، وفوقها التغييرات. اسم ليس في `usual` يرمي `TypeError` فيها الاسم. قيمة عادية هي **دالة** تُستدعى لكل طلب جديد (لرقم جديد مثلاً)، إلا إذا جاءت قيمة مكانها: عندها لا تُستدعى. ولا شيء مشترك بين اثنين، ولا مع `usual`.', 'Write `builder(**usual)`: it gives a function `make(**changes)`. Each call gives a new `dict`: the usual values, with the changes above them. A name that is not in `usual` raises a `TypeError` with the name in it. A usual value that is a **function** is called for each new one (for a new number, say), but not if a value comes in its place. And nothing is shared between two of them, nor with `usual`.'),
      `def builder(**usual):
    def make(**changes):
        return usual | changes
    return make`,
      { test: `from itertools import count
numbers, lines = count(1), [{"name": "coffee"}]
order = builder(number=lambda: next(numbers), customer="Reem", lines=lines, paid=True)
assert order() == {"number": 1, "customer": "Reem", "lines": [{"name": "coffee"}], "paid": True}
a, b = order(paid=False), order(number=99)
assert a["number"] == 2 and a["paid"] is False and b["number"] == 99 and order()["number"] == 3, "99 must not use up a number"
a["lines"][0]["name"] = "cup"; a["lines"].append(1)
assert b["lines"] == [{"name": "coffee"}] == order()["lines"] == lines, "two orders share their lines"
try: order(canceled=True, piad=1); raise SystemExit("TypeError was expected")
except TypeError as error: assert "canceled" in str(error) and "piad" in str(error), error
assert order(customer=None)["customer"] is None and builder()() == {}
mine = [5]; assert order(lines=mine)["lines"] == [5]` },
      [B('افحص الأسماء أولاً: `changes.keys() - usual.keys()`.', 'Check the names first: `changes.keys() - usual.keys()`.'), B('لكل اسم في `usual`: إذا كان في `changes` فخذ التغيير، وإلا فاستدعها إذا كانت `callable`، وإلا `deepcopy`.', 'For each name in `usual`: if it is in `changes`, take the change. If not, call it if it is `callable`, and otherwise take a `deepcopy`.')],
      `from copy import deepcopy

def builder(**usual):
    def make(**changes):
        if unknown := changes.keys() - usual.keys():
            raise TypeError(f"there is no {sorted(unknown)} here")
        made = {}
        for name, value in usual.items():
            if name in changes:
                made[name] = changes[name]
            else:
                made[name] = value() if callable(value) else deepcopy(value)
        return made
    return make`),
    D(B('اكتب `changes(golden, text, steady)`. ‏`steady` قائمة `(pattern, word)`: كل ما يطابق النمط في `text` يصير `word` قبل المقارنة، بالترتيب. أعط قائمة الأسطر المختلفة: `"- "` وسطر الملف الذهبي، و`"+ "` والسطر الجديد، بالترتيب الذي تعطيه `difflib.ndiff`. إذا لم يختلف شيء فقائمة فارغة. والأسطر التي تبدأ بـ `-` في التقرير نفسه لا تسبب مشكلة، ونهاية الملف بسطر جديد أو بدونه سواء.', 'Write `changes(golden, text, steady)`. `steady` is a list of `(pattern, word)`: whatever matches the pattern in `text` becomes the `word` before you compare, in this order. Give a list of the lines that differ: `"- "` and the line of the golden file, and `"+ "` and the new one, in the order in which `difflib.ndiff` has them. If nothing differs, give an empty list. Lines that begin with a `-` in the report itself cause no trouble, and a line break at the end of the file makes no difference.'),
      `import difflib
import re

def changes(golden, text, steady):
    return list(difflib.ndiff(golden, text))`,
      { test: `steady = [(r"\\d{4}-\\d\\d-\\d\\d", "<day>"), (r"no\\. \\d+", "no. <number>")]
golden = "Report no. <number> of <day>\\n- coffee 5\\n-- cup 2\\ntotal 7\\n"
assert changes(golden, "Report no. 88 of 2027-01-18\\n- coffee 5\\n-- cup 2\\ntotal 7", steady) == []
found = changes(golden, "Report no. 89 of 2027-01-19\\n- coffee 5\\n-- cup 3\\ntotal 8\\n", steady)
assert found == ["- -- cup 2", "+ -- cup 3", "- total 7", "+ total 8"] or found == ["- -- cup 2", "- total 7", "+ -- cup 3", "+ total 8"], found
assert changes("a\\nb\\nc", "a\\nc\\n", []) == ["- b"] and changes("a\\n", "a\\nnew\\n", []) == ["+ new"]
assert changes("", "", steady) == [] and changes("x 1", "x 2", [(r"\\d", "<n>")]) == ["- x 1", "+ x <n>"]` },
      [B('`re.sub` لكل زوج على `text` فقط، ثم `splitlines()` للاثنين.', 'An `re.sub` for each pair, on `text` only, and then `splitlines()` for both.'), B('`ndiff` تعطي أيضاً أسطراً تبدأ بمسافتين (بلا تغيير) وبـ `? ` (إشارة). خذ فقط ما يبدأ بـ `"- "` أو `"+ "`.', '`ndiff` also gives lines that begin with two spaces (unchanged) and with `? ` (a pointer). Only take those that begin with `"- "` or `"+ "`.')],
      `import difflib
import re

def changes(golden, text, steady):
    for pattern, word in steady:
        text = re.sub(pattern, word, text)
    lines = difflib.ndiff(golden.splitlines(), text.splitlines())
    return [line for line in lines if line.startswith(("- ", "+ "))]`),
    D(B('اكتب `needless(seen, seconds)`. ‏`seen` هي `{test: {mistakes}}`: أي الأخطاء المصنوعة لاحظها كل اختبار. امش من الأبطأ إلى الأسرع (وعند التساوي حسب الاسم). الاختبار زائد إذا كان كل خطأ يلاحظه يلاحظه أيضاً اختبار آخر **ما زال باقياً**. احذفه وأكمل. أعط أسماء الزائدة بالترتيب الذي حذفتها به. اختبار لا يلاحظ شيئاً زائد. و`seen` لا تتغير.', 'Write `needless(seen, seconds)`. `seen` is `{test: {mistakes}}`: which of the mistakes made on purpose each test has noticed. Walk from the slowest to the fastest (by name, if they are equal). A test is needless if each mistake that it notices is also noticed by another one that is **still there**. Take it out, and go on. Give the names of the needless ones, in the order in which you took them out. A test that notices nothing is needless. And `seen` does not change.'),
      `def needless(seen, seconds):
    ...`,
      { test: `seen = {"browser": {"vat", "limit", "button"}, "page": {"vat", "limit"}, "vat": {"vat"}, "limit": {"limit"}, "runs": set()}
seconds = {"browser": 9, "page": 2, "vat": 0.1, "limit": 0.1, "runs": 0.1}
assert needless(seen, seconds) == ["page", "limit", "runs", "vat"], needless(seen, seconds)
seen2 = {k: v for k, v in seen.items() if k != "browser"}
assert needless(seen2, seconds) == ["page", "runs"] and len(seen["browser"]) == 3 and len(seen) == 5
twins = {"b": {1}, "a": {1}}; assert needless(twins, {"a": 1, "b": 1}) == ["a"], "one of the two has to stay"
assert needless({}, {}) == [] and needless({"x": {1}}, {"x": 5}) == []
import random
chance = random.Random(2)
for _ in range(50):
    s = {f"t{n}": {chance.randrange(6) for _ in range(chance.randrange(4))} for n in range(8)}
    out = needless(s, {name: chance.randrange(5) for name in s}); left = {k: v for k, v in s.items() if k not in out}
    assert set().union(*left.values()) == set().union(*s.values()), "a mistake is not noticed any more"
    assert all(v - set().union(*(w for o, w in left.items() if o != k)) for k, v in left.items()), "one more could go"` },
      [B('نسخة `left = dict(seen)`، ثم `sorted(seen, key=lambda name: (-seconds[name], name))`.', 'A copy `left = dict(seen)`, and then `sorted(seen, key=lambda name: (-seconds[name], name))`.'), B('الباقون: `set().union(*(found for other, found in left.items() if other != name))`. والاختبار زائد إذا كان `seen[name] <=` هذه المجموعة.', 'The others: `set().union(*(found for other, found in left.items() if other != name))`. And the test is needless if `seen[name] <=` this set.')],
      `def needless(seen, seconds):
    left, out = dict(seen), []
    for name in sorted(seen, key=lambda name: (-seconds[name], name)):
        others = set().union(*(found for other, found in left.items() if other != name))
        if seen[name] <= others:
            del left[name]
            out.append(name)
    return out`)
  ],
  code: [
    C(B('`conftest.py`: قاعدة تُبنى مرة وتُنسخ، وملفات ذهبية (`uv add --dev pytest pytest-xdist`)', '`conftest.py`: a database that is built once and copied, and golden files (`uv add --dev pytest pytest-xdist`)'), `"""tests/conftest.py: a database that is built once and copied, and golden files.        uv add --dev pytest pytest-xdist

uv run pytest -n auto                    all processors together (each test has its own copy, so they do not disturb each other)
uv run pytest --durations=10             the ten slowest: building counts as “setup”
uv run pytest -m "not slow" --lf         while you write: the quick ones that were red the last time
uv run pytest --update-golden            writes the golden files anew. Then read \`git diff tests/golden\`, line by line
"""
import difflib
import re
import shutil
import sqlite3
from pathlib import Path

import pytest

FOLDER = Path(__file__).parent / "golden"
STEADY = [(re.compile(r"\\d{4}-\\d\\d-\\d\\d[ T]\\d\\d:\\d\\d(:\\d\\d)?"), "<time>"), (re.compile(r"no\\. \\d+"), "no. <number>")]        # TODO: what is new in each run


def pytest_addoption(parser):
    parser.addoption("--update-golden", action="store_true", help="write the golden files anew")


def pytest_configure(config):
    config.addinivalue_line("markers", "slow: only before a push, and at night")


@pytest.fixture(scope="session")
def shop_template(tmp_path_factory):
    """Dear, and done once. Nobody but the next fixture may touch it."""
    file = tmp_path_factory.mktemp("template") / "shop.db"
    db = sqlite3.connect(file)
    db.executescript("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, pieces INTEGER NOT NULL);")        # TODO: your own schema and migrations
    db.executemany("INSERT INTO products (name, pieces) VALUES (?, 5)", [(f"product {n}",) for n in range(300)])
    db.commit()
    db.close()                                                   # closed first, so that the file is whole
    return file


@pytest.fixture
def db(shop_template, tmp_path):
    """A copy for each test. It may do with it what it likes."""
    connection = sqlite3.connect(shutil.copy(shop_template, tmp_path / "shop.db"))
    yield connection
    connection.close()


@pytest.fixture
def golden(request):
    """def test_report(golden): golden("report.txt", make_report(...))"""
    def check(name, text):
        for pattern, word in STEADY:
            text = pattern.sub(word, text)
        file = FOLDER / name
        if request.config.getoption("update_golden"):
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_text(text, encoding="utf-8", newline="\\n")
            return
        if not file.exists():                                    # never write it in silence: nobody would read it
            pytest.fail(f"{file} does not exist. Run with --update-golden, and read it once")
        old = file.read_text(encoding="utf-8")
        if text != old:
            pytest.fail("\\n".join(difflib.unified_diff(old.splitlines(), text.splitlines(), name, "now", lineterm="", n=1)), pytrace=False)
    return check`, { show: 1 }),
    C(B('`builders.py`: طلب صحيح في سطر قصير (`uv add --dev pytest`)', '`builders.py`: a right order in one short line (`uv add --dev pytest`)'), `"""tests/builders.py: a right order, in one short line. A test only says what it is about."""
from dataclasses import replace
from itertools import count

from shop import Line, Order                                     # TODO: your own classes (dataclasses here)

_numbers = count(1)


def line(**changes):
    return replace(Line(name="coffee", pieces=1, halalas=4_500), **changes)


def order(**changes):
    """replace() refuses a name that the class does not have, so a typing mistake is red, and not silent."""
    usual = Order(number=f"A-{next(_numbers)}", customer="Reem", city="Jeddah", lines=[line()], paid=True, cancelled=False)
    return replace(usual, **changes)


# Names for what comes back often. Each is one decision, and not five.
def debt(halalas, **changes):
    return order(paid=False, lines=[line(halalas=halalas)], **changes)


# def test_cancelled_orders_are_no_debt():
#     assert open_debt([debt(6_000), debt(4_500, cancelled=True)]) == 6_000
#
# If the answer depends on something, the test says so itself: city="Jeddah" belongs into a test about the delivery,
# also if it is the usual value. Who reads the test must not have to look here.`, { show: 1 })
  ],
  words: [
    W('end-to-end', 'من أول الطريق إلى آخره، كما يفعل العميل', 'from the beginning of the way to its end, as a customer does it', 'We keep three end-to-end tests for the ways that bring money.'),
    W('feedback loop', 'الوقت بين ما تغيّره وما تعرفه عنه', 'the time between what you change and what you learn about it', 'A short feedback loop is worth more than many tests.'),
    W('test data builder', 'دالة تعطي شيئاً صحيحاً عادياً، وأنت تقول ما يختلف', 'a function that gives a right and usual thing, while you say what is different', 'The test data builder made the tests three lines long.'),
    W('golden file', 'ناتج وافق عليه شخص، وتُقارن به كل مرة', 'an output that a person has approved, and that each run is compared with', 'The golden file changed, so somebody has to read it.'),
    W('redundant', 'زائد: يفعله شيء آخر أيضاً', 'not needed, as something else does it as well', 'Two of the tests are redundant.'),
    W('boilerplate', 'أسطر تتكرر في كل مكان ولا تقول شيئاً جديداً', 'lines that come back everywhere and say nothing new', 'The builder took the boilerplate out of our tests.')
  ],
  read: [
    R('pytest: How to re-run failed tests', 'https://docs.pytest.org/en/stable/how-to/cache.html', 'اقرأ عن `--lf` و`--ff`. ماذا تفعل `--sw`؟', 'Read about `--lf` and `--ff`. What does `--sw` do?'),
    R('Google Testing Blog: Just Say No to More End-to-End Tests', 'https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html', 'مقال من 2015 وما زال صحيحاً. ما الأشياء الثلاثة التي يطلبها من اختبار جيد؟', 'An article from 2015 that still holds. Which three things does it ask of a good test?')
  ],
  challenge: B('قس كم تحتاج كل اختباراتك اليوم، واكتب الرقم. خذ أبطأ خمسة، ولكل منها قرر: إلى مكان أرخص، أو تحضير يُبنى مرة، أو `slow`، أو يُقسم، أو يُحذف. افعلها، ثم شغّل `mutate.py` من اليوم الأول على أهم ملف قبل التغيير وبعده: يجب أن يكون عدد من نجوا هو نفسه. السرعة التي تُدفع بأخطاء لا يراها أحد ليست سرعة. واكتب في `README` ثلاثة أوامر: وأنا أكتب، وقبل الرفع، وفي الليل.',
        'Measure how long all your tests take today, and write the number down. Take the five slowest, and decide for each: to a cheaper place, something built once, `slow`, cut up, or deleted. Do it, and then run the `mutate.py` of day one on your most important file, before and after the change: the number of survivors has to be the same. Speed that you pay for with mistakes that nobody sees is no speed. And write three commands into the `README`: while I write, before I push, and at night.'),
  quiz: [
    Q(B('أين تضع 40 حالة لحدود سعر التوصيل؟', 'Where do you put 40 cases for the limits of the delivery fee?'), [
      B('في اختبار الدالة نفسها', 'in the test of the function itself'),
      B('في اختبار الطلب إلى الخدمة', 'in the test of the request'),
      B('في المتصفح، كما يراها العميل', 'in the browser, as the customer sees it'),
      B('عشر في كل مكان من الأربعة', 'ten at each of the four places')
    ], B('الدالة ترى الخطأ نفسه، وبأجزاء من المليون من الثانية. وفوقها اختبار واحد: هل هي موصولة؟', 'The function sees the same mistake, in millionths of a second. And above it there is one test: is it connected?')),
    T(B('أربعة عمال، وأربعة اختبارات. بعد كم ثانية ينتهي آخرهم؟ اكتب ما يطبعه الكود.\n\n```python\nseconds = [90, 10, 10, 10]\nbusy = [0, 0, 0, 0]\nfor one in seconds:\n    busy[busy.index(min(busy))] += one\nprint(max(busy))\n```', 'Four workers, and four tests. After how many seconds is the last one done? Write what the code prints.\n\n```python\nseconds = [90, 10, 10, 10]\nbusy = [0, 0, 0, 0]\nfor one in seconds:\n    busy[busy.index(min(busy))] += one\nprint(max(busy))\n```'), ['90'], B('كل اختبار عند عامل، والأطول يحدد النهاية. عامل خامس لا يغيّر شيئاً: اقسم العملاق.', 'Each has one test, and the longest sets the end. A fifth worker changes nothing: cut up the giant.'), {}, `seconds = [90, 10, 10, 10]
busy = [0, 0, 0, 0]
for one in seconds:
    busy[busy.index(min(busy))] += one
print(max(busy))`),
    Q(B('في `--durations=10` تسعة أسطر هي `setup`. ماذا تفعل أولاً؟', 'With `--durations=10` nine lines say `setup`. What do you do first?'), [
      B('أبني مرة، وأنسخ لكل اختبار', 'I build once, and copy for each test'),
      B('أضيف عمالاً أكثر بـ `-n`', 'I add more workers with `-n`'),
      B('أضع عليها كلها `slow`', 'I mark all of them as `slow`'),
      B('أجعلها `scope="session"` وأمضي', 'I write `scope="session"`, and go on')
    ], B('المشكلة في التحضير، لا في الاختبار. و`session` وحدها سريعة، لكن كل اختبار يجد ما كتبه من قبله.', 'The problem is the preparing, and not the tests. And `session` alone is fast, but each test finds what the one before it has written.')),
    T(B('قالب واحد، و200 اختبار. اكتب ما يطبعه الكود.\n\n```python\nbuilt = []\n\ndef template():\n    if not built:\n        built.append("300 rows")\n    return list(built)\n\nfor test in range(200):\n    db = template()\n    db.append("an order")\nprint(len(built), len(db))\n```', 'One template, and 200 tests. Write what the code prints.\n\n```python\nbuilt = []\n\ndef template():\n    if not built:\n        built.append("300 rows")\n    return list(built)\n\nfor test in range(200):\n    db = template()\n    db.append("an order")\nprint(len(built), len(db))\n```'), ['1 2'], B('بُني مرة واحدة، وكل اختبار أخذ نسخة وأضاف إليها طلبه. القالب ما زال نظيفاً.', 'It was built once, and each test took a copy and added its order to that. The template is still clean.'), {}, `built = []

def template():
    if not built:
        built.append("300 rows")
    return list(built)

for test in range(200):
    db = template()
    db.append("an order")
print(len(built), len(db))`),
    T(B('في الاستدعاء حرف ناقص. اكتب ما يطبعه الكود.\n\n```python\ndef order(**changes):\n    return {"paid": True, "cancelled": False} | changes\n\nprint(order(canceled=True)["cancelled"])\n```', 'One letter is missing in the call. Write what the code prints.\n\n```python\ndef order(**changes):\n    return {"paid": True, "cancelled": False} | changes\n\nprint(order(canceled=True)["cancelled"])\n```'), ['False'], B('صار في القاموس مفتاح جديد لا يقرؤه أحد، والطلب ليس ملغى. لذلك ترفض الدالة البانية اسماً لا تعرفه.', 'The dictionary has a new key that nobody reads, and the order is not cancelled. So a builder refuses a name that it does not know.'), { cs: 1 }, `def order(**changes):
    return {"paid": True, "cancelled": False} | changes

print(order(canceled=True)["cancelled"])`),
    Q(B('اختبار عن سعر التوصيل إلى جدة، وجدة هي المدينة العادية في `order()`. ماذا تكتب؟', 'A test is about the fee to Jeddah, and Jeddah is the usual city in `order()`. What do you write?'), [
      B('`order(city="Jeddah")`', '`order(city="Jeddah")`'),
      B('`order()`، فهي جدة أصلاً', '`order()`, it is Jeddah anyway'),
      B('`order()` مع تعليق في الأعلى', '`order()` with a comment above it'),
      B('`jeddah_order_for_fee_test()`', '`jeddah_order_for_fee_test()`')
    ], B('الجواب يعتمد عليها، فيجب أن تُقرأ في الاختبار. وإذا تغيّرت المدينة العادية يوماً، يبقى هذا صحيحاً.', 'The answer depends on it, so it has to be read in the test. And if the usual city changes one day, this one stays right.')),
    Q(B('متى يكون الملف الذهبي اختياراً سيئاً؟', 'When is a golden file a bad choice?'), [
      B('لقاعدة حساب لها جواب واحد صحيح', 'for a rule with one right answer'),
      B('لتقرير يومي طويل من تسعة أسطر', 'for a daily report of nine lines'),
      B('لرسالة ترسل إلى العملاء', 'for a message that goes to the customers'),
      B('لملف يقرؤه نظام البنك', 'for a file that the system of the bank reads')
    ], B('يقول «تغيّر»، ولا يقول أي القيمتين هي الصحيحة. للقاعدة اكتب القيمة المتوقعة بيدك.', 'It says “changed”, and does not say which of the two is right. For a rule write the expected value by hand.')),
    Q(B('احمرّ اختبار ملف ذهبي بعد تعديلك، والفرق 300 سطر. ماذا تفعل؟', 'A test with a golden file is red after your change, with 300 lines of difference. What do you do?'), [
      B('أفهم الفرق أولاً، ثم أقرر', 'I understand the difference first, and then decide'),
      B('أشغّل `--update-golden` وأرفع التغيير', 'I run `--update-golden`, and then push the change'),
      B('أحذف الملف ليُكتب من جديد', 'I delete the file, so that it is written anew'),
      B('أمسح كل الأرقام قبل المقارنة', 'I wipe out all numbers before comparing')
    ], B('غالباً سبب واحد يتكرر في كل سطر. وإذا كان الفرق دائماً أطول مما يُقرأ، فقسّم الملف إلى ملفات صغيرة.', 'Mostly it is one cause that comes back in each line. And if the difference is always longer than anybody reads, cut the file into small ones.')),
    O(B('رتّب عمل تسريع الاختبارات.', 'Put the work of making tests faster in order.'), [
      B('أقيس الكل، وأكتب الرقم', 'I measure all of them, and write the number down'),
      B('أنظر إلى أبطأ عشرة', 'I look at the ten slowest'),
      B('أنقل كل حالة إلى أرخص مكان يراها', 'I move each case to the cheapest place that sees it'),
      B('أبني التحضير الغالي مرة واحدة', 'I build what is dear to prepare only once'),
      B('أوزّع الباقي على المعالجات', 'I spread the rest over the processors')
    ], B('المزيد من العمال في الآخر: يخفي البطء ولا يزيله، ولا يساعد العملاق.', 'More workers come last: they hide the slowness and do not take it away, and they do not help the giant.'))
  ]
};
