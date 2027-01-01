// Python week 43, day 4 — red today and green tomorrow: the numbers behind it, what one test leaves for the next, two at the same moment in every order, waiting for a thing and not for a time, and a rule with a date.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; conftest.py and test_same_moment.py with pytest 9.0.2 (the wrong function is caught in the first round, five times of five).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أحمر اليوم، وأخضر غداً', 'Red today, and green tomorrow'),
  goal: B('أن تحسب كم يكلف اختبار متقلب، وتجد الاختبار الذي أفسد غيره، وتجرّب كل ترتيب ممكن لاثنين معاً، وتنتظر الشيء لا الوقت، وتضع قاعدة لها تاريخ.',
        'You can work out what a flaky test costs, find the test that spoiled another one, try every possible order of two at the same moment, wait for a thing and not for a time, and set up a rule with a date.'),
  learn: [
    L(B('واحد من مئة يفسد كل شيء', 'One in a hundred spoils everything'),
      B('اختبار يصير أحمر مرة من كل مئة، والكود لم يتغير. «أعد التشغيل» يقول الجميع، فيصير أخضر. ما المشكلة؟ احسب:\n\n| عدد هذه الاختبارات | كم تشغيلاً أحمر بلا سبب؟ |\n|---|---|\n| 1 | 1% |\n| 20 | 18% |\n| 300 | 95% |\n\nحين يكون واحد من كل خمسة تشغيلات أحمر بلا سبب، يتعلم الفريق درساً واحداً: **الأحمر لا يعني شيئاً**. ثم يأتي أحمر حقيقي، فيضغطون «أعد».\n\n**والسؤال الأصعب: هل أصلحته؟** كان أحمر مرة من خمسين. غيّرت شيئاً، وشغّلته عشر مرات، وكلها خضراء. هل تكتب «أُصلح»؟\n\n- عشر مرات خضراء تحدث في 82% من الحالات **بلا أي إصلاح**.\n- خمسون مرة: 36%.\n- 149 مرة: 5%.\n\nفي المثال ألف فريق لم يغيّر شيئاً، وجرّب عشر مرات. 842 منها كتبت «أُصلح».\n\n**القاعدة السهلة: ثلاثة أضعاف.** كان أحمر مرة من 50؟ فشغّله 150 مرة. إذا بقي أخضر فيها كلها، فالإصلاح صحيح غالباً. وقبل الإصلاح شغّله 150 مرة أيضاً، حتى تراه أحمر بعينك. إصلاح خطأ لم تره تخمين.\n\nالقالب `conftest.py` فيه `--again 149`: الاختبار نفسه مرة بعد مرة، و`-x` تتوقف عند أول أحمر.',
        'A test turns red once in a hundred times, while the code has not changed. “Run it again”, everybody says, and it is green. So what is the problem? Work it out:\n\n| So many of these tests | How many runs are red for no reason? |\n|---|---|\n| 1 | 1% |\n| 20 | 18% |\n| 300 | 95% |\n\nIf one of five runs is red for no reason, the team learns one lesson: **red means nothing**. Then a real red one comes, and they press “again”.\n\n**And the harder question: have you repaired it?** It was red once in fifty times. You changed something, and ran it ten times, all green. Do you write “repaired”?\n\n- Ten green runs happen in 82% of the cases **without any repair**.\n- Fifty: 36%.\n- 149: 5%.\n\nIn the example a thousand teams changed nothing, and tried it ten times. 842 of them wrote “repaired”.\n\n**The easy rule: three times as many.** It was red once in 50 times? Then run it 150 times. If all of them are green, the repair is probably right. And run it 150 times before the repair as well, so that you see it red with your own eyes. To repair a mistake that you have not seen is a guess.\n\nThe template `conftest.py` has `--again 149`: the same test time after time, and `-x` stops at the first red one.'),
      `import math
import random

print("How often is a run red, although the code is right?")
for tests in (1, 20, 300):
    print(f"   {tests:3} tests that fail once in 100 times: {1 - 0.99 ** tests:4.0%} of the runs")


def runs_needed(one_in, sure=0.95):
    """So many green runs before we may say that it is repaired"""
    return math.ceil(math.log(1 - sure) / math.log(1 - 1 / one_in))


print("Is it repaired? It failed once in 50 times.")
for green in (1, 10, 50, runs_needed(50)):
    print(f"   {green:3} green runs: without any repair we would see the same in {(1 - 1 / 50) ** green:3.0%} of the cases")

chance = random.Random(5)
believed = sum(all(chance.random() > 1 / 50 for _ in range(10)) for _ in range(1000))
print(f"1,000 teams changed nothing, and ran it 10 times: {believed} of them wrote “repaired”")`,
      B('اختبار أحمر مرة من مئة ليس دائماً اختباراً سيئاً. أحياناً يكون الاختبار سليماً، **والبرنامج** خاطئ مرة من مئة. متجر يبيع 3,000 طلب في اليوم يرى هذه المرة ثلاثين مرة يومياً.', 'A test that is red once in a hundred times is not always a bad test. Sometimes the test is fine, and **the program** is wrong once in a hundred times. A shop with 3,000 orders a day meets that one time thirty times a day.'), { run: 1 }),
    L(B('ما تركه الاختبار السابق', 'What the test before has left'),
      B('سبعة اختبارات خضراء منذ سنة. ثم أضيف ملف جديد، فتغيّر الترتيب، و`test_empty` أحمر. ولا أحد لمسه. وحده هو أخضر.\n\nالسبب دائماً شيء **مشترك** لم ينظفه أحد: قائمة في أعلى الملف، أو متغير بيئة، أو ملف بالاسم نفسه، أو صف في قاعدة البيانات، أو `cache`.\n\n**أولاً: اخلط الترتيب عن قصد.** إذا كان الترتيب سيفسد شيئاً، فليفسده اليوم على جهازك:\n\n```\nuv add --dev pytest-randomly\nuv run pytest\n```\n\nيعمل وحده، ويطبع البذرة في أول الناتج. والبذرة نفسها تعطي الترتيب نفسه: `--randomly-seed=1234`.\n\n**ثانياً: من السبب؟** قبل الضحية ثلاثة اختبارات، وفي مشروعك ربما 300. لا تقرأها. اقسمها نصفين:\n\n1. الضحية وحدها: خضراء. إذن السبب قبلها.\n2. النصف الأول ثم الضحية. حمراء؟ فالسبب فيه. خضراء؟ فهو في النصف الثاني.\n3. كرّر حتى يبقى واحد. من 300 تصل بعد تسع محاولات.\n\n```\nthe pair: test_add, then test_empty\n```\n\n**وانتبه إلى من هو المذنب.** الأحمر هو `test_empty`، والخطأ في `test_add`: وضع قهوة في السلة ومشى. فلا تضف تنظيفاً إلى الضحية، بل إلى من وسّخ. والأفضل أن لا يكون هناك شيء مشترك أصلاً: سلة جديدة من fixture لكل اختبار، و`monkeypatch` لمتغيرات البيئة لأنها تعود وحدها، و`tmp_path` للملفات.\n\n**والعكس موجود:** اختبار يصير أخضر **بسبب** ما تركه غيره. شغّل كل ملف وحده مرة، وسترى.',
        'Seven tests, green for a year. Then a new file was added, so the order changed, and `test_empty` is red. Nobody has touched it. Alone it is green.\n\nThe cause is always something **shared** that nobody cleaned: a list at the top of the file, an environment variable, a file with the same name, a row in the database, or a `cache`.\n\n**First: shuffle the order on purpose.** If the order is going to break something, let it break today, on your computer:\n\n```\nuv add --dev pytest-randomly\nuv run pytest\n```\n\nIt works by itself, and prints the seed at the top of the output. And the same seed gives the same order: `--randomly-seed=1234`.\n\n**Second: who is it?** There are three tests before the victim, and in your project perhaps 300. Do not read them. Cut them in half:\n\n1. The victim alone: green. So the cause comes before it.\n2. The first half, and then the victim. Red? It is in there. Green? It is in the second half.\n3. Again, until one is left. From 300 you get there in nine tries.\n\n```\nthe pair: test_add, then test_empty\n```\n\n**And be careful about who did it.** The red one is `test_empty`, and the mistake is in `test_add`: it put a coffee into the cart and walked away. So do not add any cleaning to the victim, but to the one who made the mess. Better still, have nothing shared at all: a new cart from a fixture for each test, `monkeypatch` for environment variables, as they go back by themselves, and `tmp_path` for files.\n\n**And there is the opposite:** a test that is green **because of** what another has left. Run each file alone once, and you will see it.'),
      `import random

CART, RATES = [], {"VAT": 15}                                    # shared by all the tests, and nobody cleans up


def test_empty(): assert CART == []
def test_add(): CART.append("coffee"); assert "coffee" in CART
def test_remove(): CART.append("cup"); CART.clear(); assert CART == []
def test_total(): assert 100 * RATES["VAT"] // 100 == 15
def test_old_vat(): RATES["VAT"] = 5; assert 100 * RATES["VAT"] // 100 == 5
def test_names(): assert "coffee".title() == "Coffee"
def test_round(): assert round(2.5) == 2


TESTS = [test_empty, test_total, test_names, test_add, test_remove, test_old_vat, test_round]


def run(tests):
    """The names of the red ones. Each call is a new process: it begins with clean values."""
    CART.clear(); RATES.update(VAT=15)
    red = []
    for test in tests:
        try: test()
        except AssertionError: red.append(test)
    return red


print("in the order of the file:", run(TESTS) or "all green")
for seed in range(20):
    order = random.Random(seed).sample(TESTS, len(TESTS))
    if red := run(order):
        break
victim = red[0]
before = order[:order.index(victim)]
print(f"seed {seed}: {victim.__name__} is red after {[t.__name__ for t in before]}")
print("alone it is", "red" if run([victim]) else "green")

while len(before) > 1:                                           # which one of them is it? Half of them, and half again
    half = before[:len(before) // 2]
    before = half if run(half + [victim]) else before[len(before) // 2:]
    print("   still among:", [t.__name__ for t in before])
print(f"the pair: {before[0].__name__}, then {victim.__name__}")`,
      B('بدّل أحدهم أسماء الملفات إلى `test_01_`، `test_02_` حتى «يبقى الترتيب الصحيح». صار الترتيب جزءاً من الاختبارات، ولا أحد يعرف ذلك. بعد شهر أرادوا تشغيلها على أربعة معالجات، فاحمرّ نصفها.', 'Somebody changed the names of the files to `test_01_`, `test_02_`, so that “the right order stays”. Now the order was a part of the tests, and nobody knew it. A month later they wanted to run them on four processors, and half of them turned red.'), { run: 1 }),
    L(B('اثنان في اللحظة نفسها، بكل ترتيب', 'Two at the same moment, in every order'),
      B('مطحنة واحدة، وعميلان. في الأسبوع 27 رأيت أن `SELECT` ثم `UPDATE` تبيعها مرتين. كيف تختبر ذلك؟ خيطان وحظ؟ إذاً تحصل على اختبار أحمر مرة من مئة، وهو ما نهرب منه.\n\n**لا تترك الترتيب للحظ. جرّب كل ترتيب.** اكتب `yield` في كل مكان يستطيع الآخر أن يدخل فيه. الآن أنت من يقول من يمشي خطوة. ‏`ABAABB` تعني: A خطوة، ثم B خطوة، ثم A اثنتين، ثم B اثنتين. ثلاث خطوات لكل واحد تعطي 20 ترتيباً، لا أكثر:\n\n```\nread_then_write: 12 of 20 orders sell the last grinder twice\nin_one_step: 0 of 6 orders sell the last grinder twice\n```\n\nهذا ليس «لم نر خطأ». هذا «لا يوجد ترتيب يخطئ»، لهذه الخطوات. ويعطي الجواب نفسه كل يوم.\n\nوالبقية حقيقية: ملف SQLite، واتصالان، كما على الخادم. لو استعملت اتصالاً واحداً أو `:memory:`، لجرّبت شيئاً آخر.\n\n**وماذا عن خيوط حقيقية؟** لها فائدة أخرى: قد تكون نسيت `yield` في مكان. القالب `test_same_moment.py` فيه ثمانية عملاء وقطعة واحدة، وثلاثة أشياء تجعله صادقاً:\n\n- **حاجز** (`Barrier`): لا يبدأ أحد حتى يصل الجميع. بلا حاجز ينتهي الأول قبل أن يبدأ الثاني.\n- اتصال لكل عميل.\n- 40 جولة، لا واحدة.\n\nجرّبته على الدالة الخاطئة: وجدها في أول جولة، خمس مرات من خمس. باعت القطعة لثمانية.\n\n**أين تبحث عن هذه الأماكن؟** في كل «اقرأ، ثم قرر، ثم اكتب»: المخزون، والنقاط، ورقم الفاتورة التالي، و«هل الاسم محجوز؟».',
        'One grinder, and two customers. In week 27 you saw that a `SELECT` and then an `UPDATE` sells it twice. How do you test that? With two threads and luck? Then you get a test that is red once in a hundred times, which is what we are running from.\n\n**Do not leave the order to luck. Try every order.** Write a `yield` at each place where the other one can come in. Now it is you who says who takes a step. `ABAABB` means: A one step, then B one, then A two, then B two. Three steps for each give 20 orders, and no more:\n\n```\nread_then_write: 12 of 20 orders sell the last grinder twice\nin_one_step: 0 of 6 orders sell the last grinder twice\n```\n\nThis is not “we have seen no mistake”. This is “there is no order that goes wrong”, for these steps. And it gives the same answer each day.\n\nAnd the rest is real: a SQLite file, and two connections, as on the server. With a single connection, or with `:memory:`, you would try something else.\n\n**And what about real threads?** They are good for something else: you may have forgotten a `yield` somewhere. The template `test_same_moment.py` has eight customers and one piece, and three things that make it honest:\n\n- a **barrier** (`Barrier`): nobody begins before all have arrived. Without it the first is done before the second begins.\n- a connection for each customer.\n- 40 rounds, and not one.\n\nI tried it on the wrong function: it was found in the first round, five times of five. The piece was sold to eight people.\n\n**Where do you look for such places?** In each “read, then decide, then write”: the stock, the points, the next number of an invoice, and “is this name taken?”.'),
      `import sqlite3
from pathlib import Path

FILE = Path("stock.db")


def connect():
    return sqlite3.connect(FILE, timeout=0, autocommit=True)     # timeout=0: say at once that somebody else is writing


def read_then_write(db):                                         # each yield is a place where the other one can come in
    pieces = db.execute("SELECT pieces FROM stock").fetchone()[0]
    yield
    if pieces >= 1:
        db.execute("UPDATE stock SET pieces = ?", (pieces - 1,))
        yield
        db.execute("INSERT INTO sold DEFAULT VALUES")


def in_one_step(db):
    done = db.execute("UPDATE stock SET pieces = pieces - 1 WHERE pieces >= 1").rowcount
    yield
    if done:
        db.execute("INSERT INTO sold DEFAULT VALUES")


def orders(a, b):
    """All the ways to put a steps of the one between b steps of the other"""
    if not a or not b:
        yield "A" * a + "B" * b
        return
    yield from ("A" + rest for rest in orders(a - 1, b))
    yield from ("B" + rest for rest in orders(a, b - 1))


for sell in (read_then_write, in_one_step):
    steps, wrong = 3 if sell is read_then_write else 2, []
    for order in orders(steps, steps):
        FILE.unlink(missing_ok=True)
        with connect() as db:
            db.execute("CREATE TABLE stock (pieces INTEGER)"); db.execute("INSERT INTO stock VALUES (1)"); db.execute("CREATE TABLE sold (id INTEGER PRIMARY KEY)")
        one, two = connect(), connect()                          # two customers, two real connections, one file
        who = {"A": sell(one), "B": sell(two)}
        for name in order:
            next(who[name], None)
        sold = db.execute("SELECT count(*) FROM sold").fetchone()[0]
        if sold != 1:
            wrong.append(order)
        for each in (one, two, db):
            each.close()
    print(f"{sell.__name__}: {len(wrong)} of {len(list(orders(steps, steps)))} orders sell the last grinder twice {wrong[:3]}")
FILE.unlink()`,
      B('كان رقم الفاتورة `SELECT max(number) + 1`. اختبره الجميع، وكان صحيحاً. في يوم التخفيضات خرجت فاتورتان بالرقم نفسه، لعميلين مختلفين. والمحاسب هو من وجدها، في آخر الربع.', 'The number of an invoice was `SELECT max(number) + 1`. Everybody had tested it, and it was right. On the day of the sale two invoices went out with the same number, to two customers. And it was the accountant who found it, at the end of the quarter.'), { run: 1 }),
    L(B('انتظر الشيء، لا الوقت', 'Wait for the thing, and not for the time'),
      B('يبدأ العمل في الخلفية، فيكتب الاختبار `time.sleep(2)` ثم ينظر إلى الملف. على جهازك يكفي نصف ثانية. على حاسوب GitHub، وهو مشغول، لا تكفي الثانيتان أحياناً. فيكتب أحدهم `sleep(10)`.\n\nالمثال يشغّل هذا الاختبار 1,000 مرة بساعة غير حقيقية، فلا ينتظر أحد:\n\n| كيف ينتظر | أحمر من 1,000 | دقائق الانتظار |\n|---|---|---|\n| `sleep(0.5)` | 90 | 8 |\n| `sleep(2)` | 74 | 33 |\n| `sleep(10)` | 0 | 167 |\n| حتى يظهر الملف، 30 ثانية على الأكثر | 0 | 12 |\n\n**كل `sleep` في اختبار تخمين يخسر مرتين:** قصير فيحمرّ، أو طويل فيبطئ كل تشغيل. ‏`wait_until` تسأل «هل وصل؟» كل 0.05 ثانية، وتمشي فوراً حين يصل. والحد الكبير لا يكلف شيئاً، لأنه يُدفع فقط حين يكون هناك خطأ حقيقي.\n\n**وتقول ماذا انتظرت:**\n\n```\nnot ready after 30 s: the_report_was_sent\n```\n\nهذا السطر يساوي نصف ساعة. ‏`assert False` بعد `sleep` لا يقول شيئاً.\n\n**وأين يوجد شيء تنتظره؟** ملف بحجمه النهائي، وصف في الجدول بحالة `done`، وخادم يجيب على `/health`، وسطر في السجل. إذا لم يكن هناك شيء تسأل عنه، فالعمل نفسه ينقصه شيء: لا أحد يعرف متى انتهى، وهدى أيضاً لا تعرف.\n\n**والأفضل ألا تنتظر.** استدعِ العمل مباشرة في الاختبار بلا خلفية، وأعطه ساعة غير حقيقية كما في الأسبوع 22. اترك اختباراً واحداً للطريق كله.',
        'A job starts in the background, so the test says `time.sleep(2)` and then looks for the file. On your computer half a second is enough. On the computer of GitHub, which is busy, two are sometimes not enough. So somebody writes `sleep(10)`.\n\nThe example runs this test 1,000 times with a clock that is not real, so nobody waits:\n\n| How it waits | Red of 1,000 | Minutes of waiting |\n|---|---|---|\n| `sleep(0.5)` | 90 | 8 |\n| `sleep(2)` | 74 | 33 |\n| `sleep(10)` | 0 | 167 |\n| until the file is there, at most 30 seconds | 0 | 12 |\n\n**Each `sleep` in a test is a guess that loses twice:** it is short, and turns red, or it is long, and slows each run. `wait_until` asks “is it there?” every 0.05 seconds, and goes on at once when it is. And a large limit costs nothing, as it is only paid when there is a real mistake.\n\n**And it says what it was waiting for:**\n\n```\nnot ready after 30 s: the_report_was_sent\n```\n\nThis line is worth half an hour. An `assert False` after a `sleep` says nothing.\n\n**And where is there something to wait for?** A file with its final size, a row in the table with the state `done`, a server that answers at `/health`, a line in the log. If there is nothing that you can ask for, the job itself lacks something: nobody knows when it is done, and neither does Huda.\n\n**And it is best not to wait at all.** Call the job directly in the test, without any background, and give it a clock that is not real, as in week 22. Leave one test for the whole way.'),
      `import random


class Clock:
    """A clock that only goes on when somebody waits. So 1,000 runs take no time."""
    def __init__(self): self.now = 0.0
    def sleep(self, seconds): self.now += seconds


def wait_until(ready, limit, clock, every=0.05):
    """Goes on as soon as it is ready. And says what it waited for, if that never comes."""
    end = clock.now + limit
    while not ready():
        if clock.now >= end:
            raise TimeoutError(f"not ready after {limit} s: {ready.__name__}")
        clock.sleep(every)


def one_run(chance, how):
    clock = Clock()
    busy = chance.random() < 0.1                                 # somebody else is using the computer as well
    done_at = chance.uniform(0.3, 9) if busy else chance.uniform(0.2, 0.4)
    def the_file_is_there(): return clock.now >= done_at
    try:
        if how == "until it is there, at most 30 s":
            wait_until(the_file_is_there, 30, clock)
        else:
            clock.sleep(how)
        return the_file_is_there(), clock.now
    except TimeoutError:
        return False, clock.now


for how in (0.5, 2, 10, "until it is there, at most 30 s"):
    chance = random.Random(4)
    results = [one_run(chance, how) for _ in range(1000)]
    red, seconds = sum(not fine for fine, _ in results), sum(took for _, took in results)
    print(f"{how if isinstance(how, str) else f'sleep({how})':33}{red:3} of 1,000 runs red, {seconds / 60:6.1f} minutes of waiting")

try:
    def the_report_was_sent(): return False
    wait_until(the_report_was_sent, 30, Clock())
except TimeoutError as error:
    print("and if it never comes:", error)`,
      B('انتظر اختبار حتى «يظهر الملف»، والملف يظهر فارغاً ثم يمتلئ. فصار أحمر مرة من مئتين: قرأه وهو نصف مكتوب. انتظر ما تحتاج إليه فعلاً، وهو ملف كامل. ومن يكتب الملف يكتبه باسم آخر ثم يغيّر الاسم.', 'A test waited “until the file is there”, and a file is there when it is still empty, and then it fills. So it was red once in two hundred times: it was read when half of it was written. Wait for what you really need, which is a whole file. And whoever writes the file writes it under another name, and then renames it.'), { run: 1 }),
    L(B('قاعدة بتاريخ', 'A rule with a date'),
      B('وجدت اختباراً يتقلب، وليس عندك وقت الآن. ثلاثة طرق معروفة، واثنان منها سيئان:\n\n- **أعد تلقائياً حتى يصير أخضر.** اختبار يسقط مرة من 20 يبدو أخضر في 99.75% من المرات، ولا يسأل أحد لماذا. وإذا كان الخطأ في البرنامج، فقد أخفيته للتو.\n- **احذفه أو ضع `skip`.** ‏`skip` بلا تاريخ حذفٌ لا يعترف بنفسه.\n- **اعزله بتاريخ واسم.** ما زال يعمل ونرى لونه، ولا يوقف أحداً. وبعد التاريخ **يُحسب من جديد**.\n\n**كيف تعرف أنه يتقلب، وليس خطأ حقيقياً؟** السؤال واحد: هل أعطى **الكود نفسه** لونين؟ المثال يقرأ سجل التشغيل:\n\n```\ntest_import  2 of 20 runs red, with the same code\ntest_vat     each commit has one colour: somebody broke something, and repaired it\n```\n\n`test_vat` كان أحمر مرتين، وهذا عمله: كسر أحدهم شيئاً.\n\n**القاعدة في أربعة أسطر، ضعها في المشروع:**\n\n1. لونان مع الكود نفسه: يُعزل في اليوم نفسه، باسم شخص وتاريخ. 30 يوماً على الأكثر.\n2. لا إعادة صامتة. من يعيد يكتب لماذا.\n3. بعد التاريخ يُحسب. أصلحه، أو احذفه وقل ماذا لم يعد محمياً.\n4. لا تدخل إلى العزل اختباراً يحرس المال أو الدخول. هذا يُصلح اليوم.\n\n**وأين تبحث عن السبب؟** خمسة أسباب تفسر أغلبها:\n\n| السبب | العلامة |\n|---|---|\n| ترتيب وبقايا | أحمر مع غيره، وأخضر وحده |\n| انتظار بالوقت | أحمر حين يكون الحاسوب مشغولاً |\n| اليوم والساعة | أحمر ليلاً، أو آخر الشهر |\n| حظ بلا بذرة، أو ترتيب `set` | أحمر بلا أي علامة |\n| خدمة حقيقية في الخارج | عدة اختبارات حمراء معاً |',
        'You have found a flaky test, and you have no time now. There are three well-known ways, and two of them are bad:\n\n- **Repeat it by itself until it is green.** A test that falls once in 20 times looks green 99.75% of the time, and no one asks why. And if the mistake is in the program, you have just hidden it.\n- **Delete it, or write `skip`.** A `skip` without a date is a deletion that does not say so.\n- **Put it into quarantine, with a date and a name.** It still runs, and we see its colour, and it stops nobody. And after the date it **counts again**.\n\n**How do you know that it is flaky, and no real mistake?** There is one question: has **the same code** given two colours? The example reads the history of the runs:\n\n```\ntest_import  2 of 20 runs red, with the same code\ntest_vat     each commit has one colour: somebody broke something, and repaired it\n```\n\n`test_vat` was red twice, and that is its job: somebody had broken something.\n\n**The rule in four lines, for your project:**\n\n1. Two colours with the same code: into quarantine on the same day, with the name of a person and a date. At most 30 days.\n2. No silent repeats. Whoever runs it again writes why.\n3. After the date it counts. Repair it, or delete it and say what is no longer protected.\n4. A test that guards money or the sign-in does not go into quarantine. It is repaired today.\n\n**And where do you look for the cause?** Five of them explain most cases:\n\n| The cause | The sign |\n|---|---|\n| order and leftovers | red with others, and green alone |\n| waiting for a time | red when the computer is busy |\n| the day and the hour | red at night, or at the end of a month |\n| chance without a seed, or the order of a `set` | red without any sign |\n| a real service outside | several tests are red together |'),
      `from collections import defaultdict
from datetime import date

TODAY = date(2027, 1, 18)
RUNS = [                                                         # commit, test, colour, as the runs on GitHub have them
    *[("a1f", "test_import", "green")] * 9, ("a1f", "test_import", "RED"), *[("b72", "test_import", "green")] * 9, ("b72", "test_import", "RED"),
    ("a1f", "test_vat", "green"), ("b72", "test_vat", "RED"), ("b72", "test_vat", "RED"), ("c03", "test_vat", "green"),
    *[("c03", "test_sms", "green")] * 19, ("c03", "test_sms", "RED"),
]
QUARANTINE = {"test_import": ("Omar", date(2027, 1, 15)), "test_sms": ("Sara", date(2027, 1, 29))}

seen = defaultdict(lambda: defaultdict(list))
for commit, test, colour in RUNS:
    seen[test][commit].append(colour)
for test, commits in seen.items():
    both = [commit for commit, colours in commits.items() if len(set(colours)) == 2]       # the same code, and two colours
    if not both:
        print(f"{test:12} each commit has one colour: somebody broke something, and repaired it. No flaky test")
        continue
    colours = [colour for commit in both for colour in commits[commit]]
    print(f"{test:12} {colours.count('RED')} of {len(colours)} runs red, with the same code", end="")
    who, until = QUARANTINE.get(test, ("nobody", None))
    if until is None:
        print(" -> who takes care of it? Until when?")
    elif TODAY > until:
        print(f" -> {who} had time until {until}. It counts again, so the build is red")
    else:
        print(f" -> {who} has {(until - TODAY).days} days left. It runs, and stops nobody")
print("one retry in silence: test_sms looks green in", f"{1 - (1 / 20) ** 2:.2%}", "of the runs, and no one asks why")`,
      B('كان عند فريق 14 اختباراً «معروفة بأنها تتقلب»، في ورقة على الحائط. في أحد الأيام احمرّ واحد منها ثلاث مرات متتالية. قالوا: هذا من القائمة. كان الدفع متوقفاً منذ الظهر.', 'A team had 14 tests that were “known to be flaky”, on a sheet of paper on the wall. One day one of them was red three times in a row. They said: it is on the list. Payments had been down since noon.'), { run: 1 })
  ],
  practice: [
    P('ابحث في سجل GitHub Actions عن تشغيل أعاده أحد بلا تغيير في الكود، وصار أخضر. أي اختبار كان؟', 'Look in the history of GitHub Actions for a run that somebody repeated without a change, and that was green then. Which test was it?', 'هذا أول اختبار في قائمتك. اكتب بجانبه السبب الذي تظنه من الجدول.', 'This is the first test on your list. Write next to it the cause that you suspect, out of the table.'),
    P('في `d1.py`: كم تشغيلاً أخضر تحتاج لاختبار كان أحمر مرة من 200؟', 'In `d1.py`: how many green runs do you need for a test that was red once in 200 times?', '598، أي نحو ثلاثة أضعاف.', '598, so about three times as many.', `598`),
    P('شغّل اختباراتك خمس مرات مع `pytest-randomly`. ثم شغّل كل ملف وحده.', 'Run your tests five times with `pytest-randomly`. Then run each file alone.', 'إذا احمرّ شيء فاحفظ البذرة من أول الناتج قبل أن تغيّر أي شيء.', 'If something is red, keep the seed from the top of the output before you change anything.'),
    P('في `d3.py` احذف أول `yield` من `read_then_write`. كم ترتيباً خاطئاً بقي؟', 'In `d3.py` take the first `yield` out of `read_then_write`. How many wrong orders are left?', 'ولا واحد. والدالة خاطئة كما كانت، لكن اختبارك صار أعمى: نسي مكاناً. لهذا توجد الخيوط الحقيقية في القالب.', 'None. And the function is as wrong as before, but your test is blind now: it forgot a place. This is what the real threads in the template are for.'),
    P('ابحث عن `sleep(` في مجلد الاختبارات. لكل واحد اكتب: ماذا ينتظر فعلاً؟', 'Search the folder with your tests for `sleep(`. For each of them write: what is it really waiting for?', 'بدّل واحداً منها بـ `wait_until`، وقس وقت التشغيل قبله وبعده.', 'Change one of them into a `wait_until`, and take the time of the run before and after.'),
    P('ضع `conftest.py` من القالب في مشروع صغير، واكتب اختباراً يسقط مرة من عشر، واعزله. ثم ضع تاريخاً مضى.', 'Put the `conftest.py` of the template into a small project, write a test that falls once in ten times, and put it into quarantine. Then give it a date in the past.', 'في الأول سطر «in quarantine» ولا أحمر. وفي الثاني يُحسب من جديد.', 'First there is a line “in quarantine”, and nothing red. And then it counts again.')
  ],
  drills: [
    D(B('اكتب `green_runs(reds, runs, sure=0.95)`. كان الاختبار أحمر `reds` مرة من `runs`. كم تشغيلاً أخضر متتالياً نحتاج، حتى يكون احتمال رؤيتها **بلا إصلاح** `1 - sure` أو أقل؟ أعط أصغر عدد. إذا كان أحمر دائماً فـ 1 يكفي. وإذا لم يكن أحمر قط فارمِ `ValueError`.', 'Write `green_runs(reds, runs, sure=0.95)`. The test was red `reds` times of `runs`. How many green runs in a row do we need, until the chance to see them **without a repair** is `1 - sure` or less? Give the smallest number. If it was always red, 1 is enough. If it was never red, raise a `ValueError`.'),
      `def green_runs(reds, runs, sure=0.95):
    return 10`,
      { test: `assert green_runs(1, 50) == 149, green_runs(1, 50)
assert green_runs(1, 2) == 5 and green_runs(2, 100) == 149 and green_runs(7, 7) == 1
assert green_runs(1, 100, sure=0.5) == 69 and green_runs(1, 2, sure=0.75) == 2, "exactly on the limit is enough"
for reds, runs in ((1, 3), (3, 40), (1, 200), (9, 10)):
    n = green_runs(reds, runs); p = 1 - reds / runs
    assert type(n) is int and p ** n <= 0.05 + 1e-12 and p ** (n - 1) > 0.05, (reds, runs, n)
try: green_runs(0, 50); raise SystemExit("ValueError was expected")
except ValueError: pass` },
      [B('احتمال أن يكون أخضر مرة: `1 - reds / runs`. و`n` مرات متتالية: هذا العدد أس `n`.', 'The chance of one green run is `1 - reds / runs`. For `n` in a row: this number to the power of `n`.'), B('حلقة `while` تزيد `n` حتى يكفي. أبسط من اللوغاريتم، ولا تخطئ عند الحد.', 'A `while` loop that raises `n` until it is enough. It is simpler than a logarithm, and right at the limit.')],
      `def green_runs(reds, runs, sure=0.95):
    if reds == 0:
        raise ValueError("it was never red, so there is nothing to repair")
    green = 1 - reds / runs
    n = 1
    while green ** n > 1 - sure + 1e-12:
        n += 1
    return n`),
    D(B('اكتب `culprit(before, victim, run)`. ‏`before` قائمة الاختبارات التي عملت قبل الضحية، بالترتيب. و`run(tests)` تشغّل قائمة في عملية جديدة، وتعطي `True` إذا كان **الأخير** فيها أخضر. أعط الاختبار الواحد الذي يجعل الضحية حمراء. إذا كانت الضحية حمراء وحدها فأعط الضحية. وإذا بقيت خضراء بعد الجميع فـ `None`. المذنب واحد. وكل تشغيل غال: لـ 1,000 اختبار 12 تشغيلاً على الأكثر.', 'Write `culprit(before, victim, run)`. `before` is the list of the tests that ran before the victim, in order. `run(tests)` runs a list in a new process, and gives `True` if the **last one** in it is green. Give the one test that turns the victim red. If the victim is red alone, give the victim. If it stays green after all of them, give `None`. There is one culprit. And each run is dear: at most 12 runs for 1,000 tests.'),
      `def culprit(before, victim, run):
    for test in before:
        if not run([test, victim]):
            return test`,
      { test: `def make(bad, alone=True):
    calls = []
    def run(tests):
        calls.append(len(tests)); assert tests[-1] == "victim" and len(set(tests)) == len(tests)
        assert list(tests[:-1]) == sorted(tests[:-1]), "keep the order"
        return alone and bad not in tests
    return run, calls
tests = [f"t{n:04}" for n in range(1000)]
for bad in ("t0000", "t0499", "t0500", "t0731", "t0999"):
    run, calls = make(bad); assert culprit(tests, "victim", run) == bad, bad
    assert len(calls) <= 12, f"{len(calls)} runs"
run, calls = make("nobody"); assert culprit(tests, "victim", run) is None
run, calls = make("nobody", alone=False); assert culprit(tests, "victim", run) == "victim"
run, _ = make("t0001"); assert culprit(["t0001"], "victim", run) == "t0001"
run, _ = make("x"); assert culprit([], "victim", run) is None
three = tests[:3]; run, _ = make("t0002"); assert culprit(three, "victim", run) == "t0002" and three == tests[:3]` },
      [B('أولاً سؤالان: الضحية وحدها، ثم بعد الجميع.', 'First two questions: the victim alone, and then after all of them.'), B('ما دام `len(before) > 1`: خذ النصف الأول. إذا احمرّت الضحية بعده فابقَ فيه، وإلا فالنصف الآخر، ولا تحتاج إلى تشغيله.', 'While `len(before) > 1`: take the first half. If the victim is red after it, stay with it. If not, it is the other half, and you need not run that one.')],
      `def culprit(before, victim, run):
    if not run([victim]):
        return victim
    if run([*before, victim]):
        return None
    while len(before) > 1:
        half = before[:len(before) // 2]
        before = before[len(half):] if run([*half, victim]) else half
    return before[0]`),
    D(B('اكتب `bad_orders(make_world, one, two, rule)`. ‏`one(world)` و`two(world)` مولّدان، و`yield` مكان يستطيع الآخر أن يدخل فيه. كل `next()` خطوة، والأخيرة هي التي تنهي المولّد. جرّب **كل** ترتيب ممكن، وفي كل مرة عالم جديد، ولا تعرف عدد الخطوات مسبقاً: قد يتوقف أحدهما مبكراً بسبب ما فعله الآخر. أعط قائمة مرتبة من الترتيبات (مثل `"ABBA"`، و`A` هو `one`) التي لا تصح بعدها `rule(world)`.', 'Write `bad_orders(make_world, one, two, rule)`. `one(world)` and `two(world)` are generators, and a `yield` is a place where the other one can come in. Each `next()` is a step, and the last one is the one that ends the generator. Try **every** possible order, each time with a new world. You do not know the number of steps before: one of them can end early because of what the other has done. Give a sorted list of the orders (such as `"ABBA"`, where `A` is `one`) after which `rule(world)` does not hold.'),
      `def bad_orders(make_world, one, two, rule):
    ...`,
      { test: `def slow(world):
    have = world["have"]; yield
    if have >= 1:
        world["have"] = have - 1; yield
        world["sold"] += 1
def quick(world):
    if world["have"] >= 1:
        world["have"] -= 1; yield
        world["sold"] += 1
make = lambda: {"have": 1, "sold": 0}
once = lambda w: w["sold"] == 1
assert bad_orders(make, quick, quick, once) == []
bad = bad_orders(make, slow, slow, once)
assert len(bad) == 12 and bad == sorted(bad) and "AAABB" not in bad and "ABAABB" in bad, bad
assert bad_orders(make, slow, quick, once) == ["ABAAB", "ABABA", "ABBAA"], bad_orders(make, slow, quick, once)
every = bad_orders(make, slow, slow, lambda w: False)
assert len(every) == 18 and len(set(every)) == 18 and "AAABB" in every, every
def nothing(world):
    return
    yield
assert bad_orders(make, nothing, nothing, lambda w: False) == ["AB", "BA"]
assert bad_orders(make, quick, nothing, lambda w: False) == ["AAB", "ABA", "BAA"]` },
      [B('دالة `play(order)` تصنع عالماً ومولّدين جديدين، وتمشي الخطوات، وتعطي العالم ومن انتهى. مولّد بدأ لا يمكن نسخه، فابدأ كل مرة من الصفر.', 'A function `play(order)` that makes a new world and two new generators, walks the steps, and gives the world and who has ended. A generator that has begun cannot be copied, so begin from zero each time.'), B('ابدأ بـ `todo = [""]`. لكل ترتيب: إذا انتهى الاثنان فافحص القاعدة، وإلا فأضف الترتيب زائد حرف كل من لم ينته.', 'Begin with `todo = [""]`. For each order: if both have ended, check the rule. If not, add the order plus the letter of each that has not ended.')],
      `def bad_orders(make_world, one, two, rule):
    def play(order):
        world = make_world()
        workers, ended = {"A": one(world), "B": two(world)}, set()
        for name in order:
            try:
                next(workers[name])
            except StopIteration:
                ended.add(name)
        return world, ended

    todo, bad = [""], []
    while todo:
        order = todo.pop()
        world, ended = play(order)
        if ended == {"A", "B"}:
            if not rule(world):
                bad.append(order)
        else:
            todo += [order + name for name in "AB" if name not in ended]
    return sorted(bad)`),
    D(B('اكتب `wait_until(ready, limit, sleep, now, every=0.05)`. تستدعي `ready()` فوراً، ثم كل `every` ثانية، وتعطي أول جواب يُحسب صحيحاً. لا تنم أبعد من الحد: النوم الأخير أقصر إذا لزم، ثم سؤال أخير عند الحد بالضبط. بعدها `TimeoutError` فيها آخر جواب. وخطأ من `ready` يمر فوراً. ‏`sleep` و`now` مثل دوال `time`.', 'Write `wait_until(ready, limit, sleep, now, every=0.05)`. It calls `ready()` at once, and then every `every` seconds, and gives back the first answer that counts as true. It does not sleep past the limit: the last sleep is shorter if need be, and then it asks one last time exactly at the limit. After that comes a `TimeoutError` with the last answer in it. An error of `ready` passes at once. `sleep` and `now` are like the functions of `time`.'),
      `def wait_until(ready, limit, sleep, now, every=0.05):
    sleep(limit)
    return ready()`,
      { test: `class Clock:
    def __init__(self): self.t, self.naps = 100.0, []
    def now(self): return self.t
    def sleep(self, s): assert s > 0, "a sleep of zero"; self.naps.append(s); self.t += s
def at(clock, when, value="done"): return lambda: value if clock.t >= 100 + when - 1e-9 else "state: new"[:0]
c = Clock(); assert wait_until(at(c, 0), 5, c.sleep, c.now) == "done" and c.naps == [], "it was there already"
c = Clock(); assert wait_until(at(c, 1), 5, c.sleep, c.now, every=0.25) == "done" and len(c.naps) == 4, c.naps
c = Clock(); assert wait_until(at(c, 1), 1, c.sleep, c.now, every=0.3) == "done" and abs(sum(c.naps) - 1) < 1e-6, "one last question at the limit"
c, asked = Clock(), []
def never(): asked.append(c.t); return []
try: wait_until(never, 2, c.sleep, c.now, every=0.75); raise SystemExit("TimeoutError was expected")
except TimeoutError as error: assert "[]" in str(error), "say what the last answer was"
assert len(asked) == 4 and abs(c.t - 102) < 1e-6, (asked, c.t)
c = Clock()
def falls(): raise KeyError("mine")
try: wait_until(falls, 2, c.sleep, c.now); raise SystemExit("KeyError has to pass")
except KeyError: assert c.naps == []` },
      [B('`end = now() + limit` مرة واحدة. ثم حلقة: اسأل، أعط الجواب، هل انتهى الوقت؟ نم.', '`end = now() + limit`, once. Then a loop: ask, give back the answer, is the time over? Sleep.'), B('النوم: `min(every, end - now())`. والسؤال قبل فحص الوقت، لا بعده.', 'The sleep is `min(every, end - now())`. And ask before you look at the time, not after it.')],
      `def wait_until(ready, limit, sleep, now, every=0.05):
    end = now() + limit
    while True:
        answer = ready()
        if answer:
            return answer
        left = end - now()
        if left <= 1e-9:
            raise TimeoutError(f"not ready after {limit} s, and the last answer was {answer!r}")
        sleep(min(every, left))`),
    D(B('اكتب `flaky(runs, quarantine, today)`. ‏`runs` قائمة `(commit, test, colour)`، واللون `"green"` أو `"red"`. الاختبار يتقلب إذا أعطى **الالتزام (commit) نفسه** لونين. ‏`quarantine` هي `{test: until}`، والتواريخ `date`، ويوم `until` نفسه ما زال داخلها. أعط قائمة مرتبة من `(test, reds, runs, state)` للمتقلبة فقط، محسوبة من الالتزامات ذات اللونين وحدها. والحالة: `"new"` إذا لم يُعزل، و`"waiting"`، و`"over"` بعد التاريخ.', 'Write `flaky(runs, quarantine, today)`. `runs` is a list of `(commit, test, colour)`, and the colour is `"green"` or `"red"`. A test is flaky if **the same commit** has given two colours. `quarantine` is `{test: until}`, with each date as a `date`, and the day `until` itself still counts as inside. Give a sorted list of `(test, reds, runs, state)` for the flaky ones only, counted from the commits with two colours alone. The state is `"new"` if it is not in quarantine, `"waiting"`, or `"over"` after the date.'),
      `def flaky(runs, quarantine, today):
    ...`,
      { test: `from datetime import date
runs = [("a", "t_sms", "green"), ("b", "t_vat", "red"), ("a", "t_sms", "red"), ("b", "t_vat", "red"), ("c", "t_vat", "green"), ("a", "t_sms", "green"), ("b", "t_sms", "green"), ("b", "t_sms", "green"),
        ("a", "t_cart", "red"), ("a", "t_cart", "green"), ("b", "t_cart", "green"), ("b", "t_cart", "red"), ("c", "t_cart", "red"), ("a", "t_pay", "red"), ("a", "t_pay", "green")]
q = {"t_cart": date(2027, 1, 18), "t_pay": date(2027, 1, 17), "t_vat": date(2027, 1, 1), "t_gone": date(2027, 1, 1)}
found = flaky(iter(runs), q, date(2027, 1, 18))
assert found == [("t_cart", 2, 4, "waiting"), ("t_pay", 1, 2, "over"), ("t_sms", 1, 3, "new")], found
assert flaky([], q, date(2027, 1, 18)) == [] and flaky([("a", "x", "red"), ("b", "x", "green")], {}, date(2027, 1, 1)) == []` },
      [B('جمّع الألوان في قاموس مفتاحه `(test, commit)`.', 'Collect the colours in a dictionary with the key `(test, commit)`.'), B('احتفظ فقط بما فيه لونان: `len(set(colours)) == 2`، واجمع لكل اختبار.', 'Only keep those with two colours, `len(set(colours)) == 2`, and add them up for each test.')],
      `from collections import defaultdict

def flaky(runs, quarantine, today):
    seen = defaultdict(list)
    for commit, test, colour in runs:
        seen[test, commit].append(colour)
    both = defaultdict(list)
    for (test, _), colours in seen.items():
        if len(set(colours)) == 2:
            both[test] += colours

    def state(test):
        if test not in quarantine:
            return "new"
        return "waiting" if today <= quarantine[test] else "over"

    return [(test, colours.count("red"), len(colours), state(test)) for test, colours in sorted(both.items())]`)
  ],
  code: [
    C(B('`conftest.py`: عزل بتاريخ واسم، و`--again 149` (`uv add --dev pytest`)', '`conftest.py`: quarantine with a date and a name, and `--again 149` (`uv add --dev pytest`)'), `"""tests/conftest.py: a rule for tests that are red only sometimes.        uv add --dev pytest

@pytest.mark.quarantine(who="Omar", until="2027-01-29", reason="waits for a file with sleep(2)")
    The test still runs, and stops nobody. After the date it counts again. At most 30 days: then it is repaired, or deleted.

uv run pytest tests/test_import.py::test_import --again 149 -x
    The same test again and again. It failed once in 50 times? Then 149 green runs (3 times 50) say that it is probably repaired.
"""
from datetime import date, timedelta

import pytest

LONGEST = timedelta(days=30)


def pytest_addoption(parser):
    parser.addoption("--again", type=int, default=1, help="run each test so many times")


def pytest_generate_tests(metafunc):
    if (times := metafunc.config.getoption("again")) > 1:
        metafunc.fixturenames.append("again_number")
        metafunc.parametrize("again_number", range(times))


def pytest_configure(config):
    config.addinivalue_line("markers", "quarantine(who, until, reason): red only sometimes, and somebody takes care of it until this day")


def pytest_collection_modifyitems(items):
    for item in items:
        if not (mark := item.get_closest_marker("quarantine")):
            continue
        who, until, reason = mark.kwargs["who"], date.fromisoformat(mark.kwargs["until"]), mark.kwargs["reason"]
        if until - date.today() > LONGEST:
            raise pytest.UsageError(f"{item.nodeid}: quarantine until {until} is longer than {LONGEST.days} days")
        if date.today() <= until:
            item.add_marker(pytest.mark.xfail(reason=f"quarantine, {who} until {until}: {reason}", strict=False))


def pytest_terminal_summary(terminalreporter):
    """One line for each of them in every run, so that nobody forgets them."""
    for colour, word in (("xfailed", "red"), ("xpassed", "green")):
        for report in terminalreporter.stats.get(colour, []):
            if "quarantine, " in str(getattr(report, "wasxfail", "")):
                terminalreporter.write_line(f"in quarantine and {word} today: {report.nodeid} ({report.wasxfail.removeprefix('reason: ')})")`, { show: 1 }),
    C(B('`test_same_moment.py`: ثمانية عملاء وقطعة واحدة (`uv add --dev pytest`)', '`test_same_moment.py`: eight customers and one piece (`uv add --dev pytest`)'), `"""tests/test_same_moment.py: many customers, one piece, a real database file.        uv add --dev pytest"""
import sqlite3
from concurrent.futures import ThreadPoolExecutor
from threading import Barrier

from shop import sell                                            # TODO: your function. sell(db) gives True or False

CUSTOMERS, ROUNDS = 8, 40


def test_the_last_piece_is_sold_once(tmp_path):
    for number in range(ROUNDS):                                 # one round proves little: they rarely meet at the same place
        file = tmp_path / f"{number}.db"
        db = sqlite3.connect(file)
        db.executescript("""
            PRAGMA journal_mode = WAL;
            CREATE TABLE stock (pieces INTEGER NOT NULL);
            INSERT INTO stock VALUES (1);""")                    # TODO: your tables, with one piece. No CHECK here, as we want to see the mistake
        all_are_here = Barrier(CUSTOMERS, timeout=30)            # nobody starts before the last one has come

        def customer(_):
            own = sqlite3.connect(file, timeout=30)              # each one has a connection of its own, as on a server
            try:
                all_are_here.wait()
                return sell(own)
            finally:
                own.close()

        with ThreadPoolExecutor(CUSTOMERS) as pool:
            sold = sum(pool.map(customer, range(CUSTOMERS)))
        left = db.execute("SELECT pieces FROM stock").fetchone()[0]
        db.close()
        assert (sold, left) == (1, 0), f"round {number}: {sold} customers were told “it is yours”, and {left} pieces are left"`, { show: 1 })
  ],
  words: [
    W('interleaving', 'ترتيب تتداخل فيه خطوات اثنين يعملان معاً', 'an order in which the steps of two workers are mixed', 'We tried each interleaving of the two sales.'),
    W('barrier', 'مكان ينتظر فيه الجميع حتى يصل الأخير', 'a place where all wait until the last one has come', 'The threads meet at the barrier, and start together.'),
    W('leftover', 'شيء بقي من عمل سابق ولم يُنظف', 'something that is left from the work before, and was not cleaned', 'A leftover in the cart turned the next test red.'),
    W('culprit', 'من فعلها: السبب الحقيقي', 'the one who did it: the real cause', 'The red test is the victim, and not the culprit.'),
    W('intermittent', 'يحدث أحياناً، ولا يحدث دائماً', 'it happens sometimes, and not always', 'An intermittent fault is the hardest to repair.'),
    W('to shuffle', 'يخلط الترتيب', 'to mix the order', 'The plugin shuffles the tests in each run.')
  ],
  read: [
    R('pytest: Flaky tests', 'https://docs.pytest.org/en/stable/explanation/flaky.html', 'اقرأ أسباب المشكلة في أول الصفحة، وقارنها بالجدول في الدرس الخامس.', 'Read the causes at the beginning, and compare them with the table of lesson five.'),
    R('SQLite: Isolation', 'https://www.sqlite.org/isolation.html', 'متى يرى اتصال ما كتبه اتصال آخر؟ اقرأ الجزء عن اتصالين مختلفين.', 'When does one connection see what another has written? Read the part about separate connections.')
  ],
  challenge: B('شغّل اختبارات مشروعك 20 مرة بترتيب عشوائي، واحفظ كل بذرة ولون. إذا وجدت اختباراً يتقلب، فاحسب نسبته، وقل كم تشغيلاً أخضر سيقنعك بعد الإصلاح. جد السبب من الجدول، ثم أصلحه، وشغّله هذا العدد. وإذا لم تجد أي اختبار يتقلب، فخذ مكاناً واحداً فيه «اقرأ، قرر، اكتب»، واكتب له كل ترتيب بـ `yield`. وفي الحالتين ضع القاعدة ذات الأسطر الأربعة في ملف `TESTS.md`، مع اسم من يتابعها.',
        'Run the tests of your project 20 times in a random order, and keep each seed and colour. If you find a flaky one, work out its share, and say how many green runs will convince you after the repair. Find the cause in the table, repair it, and run it so many times. And if you find no flaky test, take one place with “read, decide, write”, and try every order of it with `yield`. In both cases put the rule with its four lines into `TESTS.md`, with the name of the person who looks after it.'),
  quiz: [
    T(B('عشرون اختباراً، وكل منها يسقط مرة من مئة بلا سبب. كم **بالمئة** من التشغيلات حمراء؟ اكتب ما يطبعه الكود.\n\n```python\ngreen = 1.0\nfor test in range(20):\n    green *= 0.99\nprint(round(100 * (1 - green)))\n```', 'Twenty tests, and each falls once in a hundred times for no reason. How many **percent** of the runs are red? Write what the code prints.\n\n```python\ngreen = 1.0\nfor test in range(20):\n    green *= 0.99\nprint(round(100 * (1 - green)))\n```'), ['18'], B('يجب أن تكون كلها خضراء معاً: 0.99 أس 20 تساوي 0.82. فالباقي 18%.', 'All of them have to be green together: 0.99 to the power of 20 is 0.82. So 18% are left.'), {}, `green = 1.0
for test in range(20):
    green *= 0.99
print(round(100 * (1 - green)))`),
    Q(B('كان أحمر مرة من 50. غيّرت شيئاً، ثم عشرة تشغيلات خضراء. ماذا تعرف؟', 'It was red once in 50 times. You changed something, and then had ten green runs. What do you know?'), [
      B('تقريباً لا شيء بعد', 'almost nothing yet'),
      B('الإصلاح صحيح على الأغلب', 'the repair is probably right'),
      B('السبب كان في مكان آخر', 'the cause was somewhere else'),
      B('الاختبار لم يعد يفحص شيئاً', 'the test does not check anything now')
    ], B('عشر مرات خضراء تحدث في 82% من الحالات بلا أي إصلاح. تحتاج إلى نحو 150.', 'Ten green runs happen in 82% of the cases without any repair. You need about 150.')),
    T(B('الاختباران يستعملان القائمة نفسها. اكتب ما يطبعه الكود.\n\n```python\ncart = []\n\ndef test_add():\n    cart.append("coffee")\n    return len(cart) == 1\n\ndef test_add_two():\n    cart.extend(["coffee", "cup"])\n    return len(cart) == 2\n\nprint(test_add_two(), test_add())\n```', 'Both tests use the same list. Write what the code prints.\n\n```python\ncart = []\n\ndef test_add():\n    cart.append("coffee")\n    return len(cart) == 1\n\ndef test_add_two():\n    cart.extend(["coffee", "cup"])\n    return len(cart) == 2\n\nprint(test_add_two(), test_add())\n```'), ['True False'], B('الثاني يجد قهوة وكوباً من الأول، فيصير الطول 3. لو عمل أولاً لكان أخضر، واحمرّ الآخر.', 'The second finds the coffee and the cup of the first, so the length is 3. If it had run first, it would be green, and the other one red.'), { cs: 1 }, `cart = []

def test_add():
    cart.append("coffee")
    return len(cart) == 1

def test_add_two():
    cart.extend(["coffee", "cup"])
    return len(cart) == 2

print(test_add_two(), test_add())`),
    Q(B('`test_empty` أحمر بعد `test_add`، وأخضر وحده. أين تصلح؟', '`test_empty` is red after `test_add`, and green alone. Where do you repair it?'), [
      B('في `test_add`، فهو من ترك البقايا', 'in `test_add`, as it has left something'),
      B('في `test_empty`، فهو الأحمر بينهما', 'in `test_empty`, as it is the red one'),
      B('في ترتيب الملفات والأسماء', 'in the order of the files and names'),
      B('في كود السلة نفسه أولاً', 'in the code of the cart itself')
    ], B('تنظيف الضحية يترك المذنب يفسد الاختبار التالي. الأفضل سلة جديدة من fixture لكل اختبار.', 'If you clean up in the victim, the culprit spoils the next one. It is best to give each test a new cart from a fixture.')),
    T(B('عاملان، ولكل منهما خطوتان. كم ترتيباً ممكناً؟ اكتب ما يطبعه الكود.\n\n```python\nfrom math import comb\nsteps_a, steps_b = 2, 2\nprint(comb(steps_a + steps_b, steps_a))\n```', 'Two workers, with two steps each. How many orders are there? Write what the code prints.\n\n```python\nfrom math import comb\nsteps_a, steps_b = 2, 2\nprint(comb(steps_a + steps_b, steps_a))\n```'), ['6'], B('`AABB ABAB ABBA BAAB BABA BBAA`. العدد صغير، فلا داعي للحظ: جرّبها كلها.', '`AABB ABAB ABBA BAAB BABA BBAA`. The number is small, so there is no need for luck: try all of them.'), {}, `from math import comb
steps_a, steps_b = 2, 2
print(comb(steps_a + steps_b, steps_a))`),
    Q(B('لماذا يوضع `Barrier` في اختبار فيه ثمانية خيوط؟', 'Why is there a `Barrier` in a test with eight threads?'), [
      B('ليبدأ الجميع في اللحظة نفسها', 'so that all begin at the same moment'),
      B('ليعملوا واحداً بعد واحد', 'so that they work one after the other'),
      B('ليتوقف الاختبار إذا طال', 'so that the test ends if it takes long'),
      B('ليأخذ كل خيط اتصالاً مختلفاً', 'so that each has its own connection')
    ], B('بلا حاجز ينتهي الأول قبل أن يبدأ الثاني، فلا يلتقيان أبداً، والاختبار أخضر مع كود خاطئ.', 'Without it the first is done before the second begins. They never meet, and the test is green with wrong code.')),
    Q(B('عندك `sleep(2)`، ويسقط أحياناً على GitHub. ما أفضل تغيير؟', 'You have a `sleep(2)`, and it fails on GitHub sometimes. What is the best change?'), [
      B('أنتظر الشيء نفسه، مع حد كبير', 'I wait for the thing itself, with a large limit'),
      B('أكتب `sleep(10)` حتى يكفي دائماً', 'I write `sleep(10)`, so that it is always enough'),
      B('أعيد الاختبار ثلاث مرات تلقائياً', 'I let it run three times by itself'),
      B('أشغّله على جهازي فقط', 'I only run it on my own computer')
    ], B('يمشي فور وصوله، فهو أسرع من `sleep(2)` غالباً. والحد الكبير لا يُدفع إلا عند خطأ حقيقي.', 'It goes on as soon as the thing is there, so it is mostly faster than `sleep(2)`. And the large limit is only paid when something is really wrong.')),
    Q(B('احمرّ `test_vat` في التزام، وصار أخضر في الالتزام التالي. هل هو متقلب؟', '`test_vat` was red in one commit, and green in the next one. Is it flaky?'), [
      B('لا، فالكود تغيّر بينهما', 'no, as the code has changed between them'),
      B('نعم، لأنه أعطى لونين مختلفين', 'yes, as it has given two different colours'),
      B('نعم، إذا لم يصلحه أحد', 'yes, if nobody remembers a repair'),
      B('لا، لأنه أحمر مرة فقط', 'no, as it was only red once')
    ], B('التقلب يعني لونين مع **الكود نفسه**. هنا فعل الاختبار ما كُتب له: لاحظ خطأ، ثم أُصلح.', 'Flaky means two colours with **the same code**. Here the test did its job: it noticed a mistake, and that was repaired.')),
    O(B('رتّب ما تفعله باختبار احمرّ بلا سبب ظاهر.', 'Put in order what you do with a test that is red for no clear reason.'), [
      B('أحفظ البذرة والناتج كما هما', 'I keep the seed and the output as they are'),
      B('أسأل: هل أعطى الكود نفسه لونين؟', 'I ask: has the same code given two colours?'),
      B('أعزله باسم وتاريخ', 'I put it into quarantine, with a name and a date'),
      B('أجعله أحمر على جهازي', 'I make it red on my own computer'),
      B('أصلح السبب، وأشغّله 150 مرة', 'I repair the cause, and run it 150 times')
    ], B('الناتج يختفي مع الإعادة، فيُحفظ أولاً. والإصلاح بعد أن تراه أحمر بنفسك، وإلا فهو تخمين.', 'The output is gone once you run it again, so keep it first. And repair it after you have seen it red yourself. Otherwise it is a guess.'))
  ]
};
