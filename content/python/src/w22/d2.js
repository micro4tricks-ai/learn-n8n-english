// Python week 22, day 2 — designing tests: fixtures, temporary files and databases, fakes and monkeypatch, the clock, coverage.
// Checked 2026-12-30 with pytest 9.1.1 on Python 3.14.10 and with pytest 9.0.2 + coverage 7.13.5 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const mut = require('./mut');
module.exports = {
  title: B('تصميم الاختبارات', 'Designing tests'),
  goal: B('تختبر كوداً يقرأ ملفات ويكتب في قاعدة بيانات ويرسل رسائل، دون إنترنت ودون أن يصل شيء إلى أحد، وكل اختبار مستقل عن غيره.',
    'You test code that reads files, writes to a database and sends messages, without the internet and without anything reaching anybody, and each test stands on its own.'),
  learn: [
    L(B('التجهيز المشترك: `fixture`', 'Shared preparation: the `fixture`'),
      B('ثلاثة اختبارات تحتاج إلى السلة نفسها. فلا تنسخ السطور، ولا تضع السلة متغيراً عاماً يغيره أول اختبار ويفسد الثاني. اكتب **دالة تجهيز**:\n\n```\n@pytest.fixture\ndef cart():\n    return [("coffee", 2), ("tea", 1)]\n\ndef test_it_has_two_lines(cart):\n    assert len(cart) == 2\n```\n\nمتغير الاختبار اسمه `cart` كاسم الدالة، فيناديها pytest ويعطيه الناتج. **ولكل اختبار نسخة جديدة.**\n\nوإن احتاج التجهيز إلى تنظيف بعده فاستعمل `yield`: ما قبلها يعمل قبل الاختبار، وما بعدها يعمل بعده، **ولو فشل الاختبار**:\n\n```\n@pytest.fixture\ndef db():\n    connection = sqlite3.connect(":memory:")\n    yield connection\n    connection.close()\n```\n\n- يمكن للتجهيز أن يطلب تجهيزاً آخر، كما في المثال.\n- ضع المشترك بين الملفات في `tests/conftest.py`. لا تستورده؛ يجده pytest وحده.\n- `@pytest.fixture(scope="session")` يعمل مرة واحدة لكل التشغيل. للبطيء الذي لا يتغير فقط.\n\n`python -m pytest --fixtures` يعرض كل المتاح، ومنه الجاهز الذي ستراه الآن.',
        'Three tests need the same cart. Do not copy the lines, and do not make the cart a global variable that the first test changes and the second one trips over. Write a **preparing function**:\n\n```\n@pytest.fixture\ndef cart():\n    return [("coffee", 2), ("tea", 1)]\n\ndef test_it_has_two_lines(cart):\n    assert len(cart) == 2\n```\n\nThe parameter of the test is named `cart`, like the function, so pytest calls it and hands over the result. **Each test gets a new copy.**\n\nIf something has to be cleaned up afterwards, use `yield`: what is before it runs before the test, and what is after it runs after the test, **even if the test failed**:\n\n```\n@pytest.fixture\ndef db():\n    connection = sqlite3.connect(":memory:")\n    yield connection\n    connection.close()\n```\n\n- A fixture can ask for another fixture, as in the example.\n- What several files share goes into `tests/conftest.py`. You do not import it; pytest finds it by itself.\n- `@pytest.fixture(scope="session")` runs once for the whole run. That is only for something slow that does not change.\n\n`python -m pytest --fixtures` shows all that you have, with the ready ones that come next.'),
      `import sqlite3
import pytest

def add_order(db, number, total):
    with db:
        db.execute("INSERT INTO orders VALUES (?, ?)", (number, total))

def income(db):
    return db.execute("SELECT coalesce(sum(total), 0) FROM orders").fetchone()[0]

@pytest.fixture
def db():
    connection = sqlite3.connect(":memory:")
    connection.execute("CREATE TABLE orders (number TEXT PRIMARY KEY, total INTEGER)")
    yield connection
    connection.close()                     # runs even if the test failed

@pytest.fixture
def busy_db(db):                           # a fixture that builds on another one
    add_order(db, "A-1", 100)
    add_order(db, "A-2", 50)
    return db

def test_a_new_shop_has_no_income(db):
    assert income(db) == 0

def test_income_is_the_sum(busy_db):
    assert income(busy_db) == 150

def test_the_same_number_twice_changes_nothing(busy_db):
    with pytest.raises(sqlite3.IntegrityError):
        add_order(busy_db, "A-1", 999)
    assert income(busy_db) == 150

pytest.main(["-v", "--no-header", __file__])`,
      B('`ORDERS = []` في أعلى الملف، وكل اختبار يضيف إليها. تنجح كلها معاً، ويفشل الثالث حين تشغله وحده.', '`ORDERS = []` at the top of the file, and each test adds to it. They all pass together, and the third one fails when you run it alone.'), { run: 1 }),
    L(B('الملفات والبيئة والشاشة: تجهيزات جاهزة', 'Files, environment and screen: ready fixtures'),
      B('اكتب اسمها متغيراً في اختبارك وتأتيك:\n\n| الاسم | ما يعطيك |\n|---|---|\n| `tmp_path` | مجلد فارغ جديد لكل اختبار، وهو `Path` |\n| `monkeypatch` | تغيير مؤقت يعود وحده بعد الاختبار |\n| `capsys` | ما طُبع على الشاشة |\n| `caplog` | ما كُتب في السجل |\n\n```\ndef test_the_report_is_written(tmp_path):\n    target = tmp_path / "report.csv"\n    write_report(target, [("tea", 9)])\n    assert target.read_text(encoding="utf-8") == "name,total\\ntea,9\\n"\n```\n\nلا تكتب اختباراتك في مجلد المشروع، ولا تقرأ ملفاً حقيقياً لعميل.\n\nوللبيئة:\n\n```\nmonkeypatch.setenv("SHOP_KEY", "test")\nmonkeypatch.delenv("SHOP_KEY", raising=False)\nmonkeypatch.chdir(tmp_path)\n```\n\nولو كتبت `os.environ["SHOP_KEY"] = ...` بيدك لبقيت القيمة لكل الاختبارات بعده.\n\nوللشاشة: `capsys.readouterr().out` ما طُبع منذ آخر مرة. لكن الأسهل أن **تعيد الدالة نصاً**، ويطبعه سطر واحد في `main`. حينها لا تحتاج إلى `capsys` إلا نادراً.',
        'Write the name as a parameter of your test, and it comes to you:\n\n| Name | What you get |\n|---|---|\n| `tmp_path` | a new, empty folder for each test, as a `Path` |\n| `monkeypatch` | a change for a while, taken back by itself after the test |\n| `capsys` | what was printed on the screen |\n| `caplog` | what was written to the log |\n\n```\ndef test_the_report_is_written(tmp_path):\n    target = tmp_path / "report.csv"\n    write_report(target, [("tea", 9)])\n    assert target.read_text(encoding="utf-8") == "name,total\\ntea,9\\n"\n```\n\nDo not let your tests write into the folder of the project, and do not read a real file of a customer.\n\nFor the environment:\n\n```\nmonkeypatch.setenv("SHOP_KEY", "test")\nmonkeypatch.delenv("SHOP_KEY", raising=False)\nmonkeypatch.chdir(tmp_path)\n```\n\nIf you wrote `os.environ["SHOP_KEY"] = ...` by hand, the value would stay for all of the tests after it.\n\nFor the screen: `capsys.readouterr().out` is what was printed since the last time. It is easier, though, if the function **returns a text**, and one line in `main` prints it. Then you seldom need `capsys`.'),
      `import csv
import os
import pytest

def load_prices(path):
    """name,price lines; an empty price is left out and reported."""
    prices, bad = {}, []
    with open(path, encoding="utf-8-sig", newline="") as file:
        for number, row in enumerate(csv.DictReader(file), start=2):
            if row["price"].strip():
                prices[row["name"].strip()] = float(row["price"])
            else:
                bad.append(number)
    if bad:
        print("no price in lines:", *bad)
    return prices

def api_key():
    key = os.environ.get("SHOP_KEY", "")
    if not key:
        raise SystemExit("SHOP_KEY is missing: write it in .env")
    return key

@pytest.fixture
def price_file(tmp_path):
    path = tmp_path / "prices.csv"
    path.write_text("\\ufeffname,price\\ncoffee,12.5\\ntea,\\n mint ,3\\n", encoding="utf-8")   # as Excel saves it
    return path

def test_prices_are_read(price_file):
    assert load_prices(price_file) == {"coffee": 12.5, "mint": 3.0}

def test_a_missing_price_is_reported(price_file, capsys):
    load_prices(price_file)
    assert capsys.readouterr().out == "no price in lines: 3\\n"

def test_the_key_comes_from_the_environment(monkeypatch):
    monkeypatch.setenv("SHOP_KEY", "for-the-test")
    assert api_key() == "for-the-test"

def test_without_a_key_it_says_what_to_do(monkeypatch):
    monkeypatch.delenv("SHOP_KEY", raising=False)
    with pytest.raises(SystemExit, match=".env"):
        api_key()

pytest.main(["-q", "--no-header", __file__])`,
      B('`open("test.csv", "w")` داخل اختبار. يعمل على جهازك، ويترك ملفاً في المشروع، ويقرؤه اختبار آخر غداً فينجح وهو مخطئ.', '`open("test.csv", "w")` inside a test. It works on your computer, leaves a file in the project, and tomorrow another test reads it and passes when it should not.'), { run: 1 }),
    L(B('البديل: لا إنترنت ولا رسائل حقيقية', 'The stand-in: no internet, and no real messages'),
      B('اختبار ينادي خدمة حقيقية بطيء، ويفشل حين تنقطع الشبكة، وقد يرسل رسالة إلى عميل. ضع مكانها **بديلاً**.\n\n**1. الأفضل: مرر ما يصل إلى الخارج متغيراً.** `remind(invoices, send)` لا تعرف كيف ترسل. في البرنامج تعطيها الدالة الحقيقية، وفي الاختبار دالة تكتب ما وصلها في قائمة:\n\n```\nsent = []\nremind(invoices, send=lambda to, text: sent.append((to, text)))\nassert sent == [("sara@example.com", "...")]\n```\n\n**2. وإن كان الكود لا يقبل ذلك:** `monkeypatch.setattr` تضع بديلاً مكان اسم، وتعيده بعد الاختبار:\n\n```\nmonkeypatch.setattr("shop.fetch_rate", lambda currency: 3.75)\n```\n\n**ضعه حيث يُستعمل الاسم، لا حيث كُتب.** إن كان في `shop.py` السطر `from rates import fetch_rate`، فالاسم الذي يستعمله هو `shop.fetch_rate`.\n\n**3. و`Mock`** من المكتبة القياسية كائن يقبل أي نداء ويتذكره. وعيبه أنه يقبل الخطأ أيضاً: `sender.sendd(...)` تمر. فاصنعه من الأصل: `create_autospec(send)` يرفض عدد متغيرات خاطئاً.\n\nلا تستبدل كل شيء. إن كان الاختبار يتحقق من البدائل فقط فهو لا يختبر كودك. البديل للباب الخارجي: الشبكة، والبريد، والدفع، والساعة. وقاعدة SQLite سريعة، فاستعمل واحدة حقيقية مؤقتة.',
        'A test that calls a real service is slow, fails when the network is down, and may send a message to a customer. Put a **stand-in** in its place.\n\n**1. The best way: hand over whatever reaches the outside as a parameter.** `remind(invoices, send)` does not know how to send. In the program you give it the real function, and in the test one that writes what it got into a list:\n\n```\nsent = []\nremind(invoices, send=lambda to, text: sent.append((to, text)))\nassert sent == [("sara@example.com", "...")]\n```\n\n**2. If the code does not take that:** `monkeypatch.setattr` puts a stand-in in the place of a name, and puts the old one back after the test:\n\n```\nmonkeypatch.setattr("shop.fetch_rate", lambda currency: 3.75)\n```\n\n**Put it where the name is used, and not where it was written.** If `shop.py` has the line `from rates import fetch_rate`, the name that it uses is `shop.fetch_rate`.\n\n**3. A `Mock`** from the standard library is an object that takes any call and remembers it. Its weakness is that it takes the wrong ones too: `sender.sendd(...)` passes. So make it from the real one: `create_autospec(send)` refuses a wrong number of arguments.\n\nDo not replace everything. If a test checks only its stand-ins, it does not test your code. A stand-in is for the outer door: the network, mail, payment and the clock. SQLite is quick, so use a real one that is temporary.'),
      `import io
import json
import urllib.error
import urllib.request
from unittest.mock import create_autospec
import pytest

def fetch_rate(currency):
    with urllib.request.urlopen(f"https://rates.example.com/{currency}", timeout=10) as answer:
        return json.load(answer)["rate"]

def in_riyals(amount, currency):
    try:
        return round(amount * fetch_rate(currency), 2)
    except urllib.error.URLError:
        return None

def send_mail(to, text):
    raise RuntimeError("a test must never come here")

def remind(invoices, send):
    late = [invoice for invoice in invoices if not invoice["paid"]]
    for invoice in late:
        send(invoice["email"], f"Invoice {invoice['number']} is waiting for {invoice['total']} riyals")
    return len(late)

INVOICES = [{"number": "F-1", "email": "sara@example.com", "total": 115, "paid": False},
            {"number": "F-2", "email": "omar@example.com", "total": 230, "paid": True}]

def test_only_the_unpaid_get_a_message():
    sent = []
    assert remind(INVOICES, send=lambda to, text: sent.append((to, text))) == 1
    assert sent == [("sara@example.com", "Invoice F-1 is waiting for 115 riyals")]

def test_with_a_mock_made_from_the_real_function():
    send = create_autospec(send_mail)
    remind(INVOICES, send)
    send.assert_called_once()
    assert send.call_args.args[0] == "sara@example.com"
    with pytest.raises(TypeError):
        send("only one argument")

def test_the_rate_is_used(monkeypatch):
    monkeypatch.setattr(urllib.request, "urlopen", lambda url, timeout: io.BytesIO(b'{"rate": 3.75}'))
    assert in_riyals(100, "USD") == 375

def test_no_network(monkeypatch):
    def broken(url, timeout):
        raise urllib.error.URLError("the network is down")
    monkeypatch.setattr(urllib.request, "urlopen", broken)
    assert in_riyals(100, "USD") is None

pytest.main(["-v", "--no-header", __file__])`,
      B('استبدلت `rates.fetch_rate`، و`shop.py` استوردها باسمها، فبقي الاختبار ينادي الخدمة الحقيقية. علامته أنه بطيء.', 'You replaced `rates.fetch_rate`, but `shop.py` had imported it by name, so the test still calls the real service. The sign is that it is slow.'), { run: 1 }),
    L(B('الساعة والانتظار والحظ', 'The clock, waiting, and chance'),
      B('اختبار ينجح اليوم ويفشل يوم الجمعة، أو مرة من عشر. اسمه **اختبار متذبذب**، وضرره كبير: يتعلم الفريق أن يتجاهل اللون الأحمر.\n\nأسبابه المعتادة، وعلاجها واحد: **ما يتغير يدخل من الباب**.\n\n| السبب | العلاج |\n|---|---|\n| `date.today()` في الداخل | متغير `today` |\n| `datetime.now()` | متغير `now`، ومعه المنطقة الزمنية |\n| `time.sleep(5)` | متغير `sleep=time.sleep` |\n| `random` | `rng=random.Random(7)` |\n| ترتيب `set` أو ملفات المجلد | `sorted(...)` |\n| اختبار قبله ترك شيئاً | `fixture` |\n\n```\ndef is_late(due, today=None):\n    today = today or date.today()\n    return today > due\n```\n\nالبرنامج يناديها كما كان، والاختبار يعطيها يوماً ثابتاً.\n\n**لا تكتب `today=date.today()` في سطر `def`.** تُحسب مرة واحدة عند بدء البرنامج، فخدمة تعمل شهراً تبقى في يومها الأول.\n\nوحين تعيد المحاولة بعد انتظار لا تنتظر في الاختبار. أعطه `sleep` تكتب الثواني في قائمة، وتحقق منها: `[1, 2, 4]`. ينتهي في جزء من الثانية، ويختبر أكثر.',
        'A test that passes today and fails on a Friday, or one time in ten. It is called a **flaky test**, and it does great harm: the team learns to look past the red.\n\nThese are the usual reasons, and they have one cure: **what changes comes in by the door**.\n\n| Reason | Cure |\n|---|---|\n| `date.today()` inside | a parameter `today` |\n| `datetime.now()` | a parameter `now`, with its time zone |\n| `time.sleep(5)` | a parameter `sleep=time.sleep` |\n| `random` | `rng=random.Random(7)` |\n| the order of a `set`, or of files in a folder | `sorted(...)` |\n| a test before it left something | a `fixture` |\n\n```\ndef is_late(due, today=None):\n    today = today or date.today()\n    return today > due\n```\n\nThe program calls it as before, and the test gives it a fixed day.\n\n**Do not write `today=date.today()` in the `def` line.** It is worked out once, when the program starts, so a service that runs for a month stays in its first day.\n\nWhen the code waits and tries again, do not wait in the test. Give it a `sleep` that writes the seconds into a list, and check them: `[1, 2, 4]`. It ends in a moment, and tests more.'),
      `import time
from datetime import date, datetime, timedelta, timezone
import pytest

RIYADH = timezone(timedelta(hours=3))

def is_late(due, today=None):
    return (today or date.today()) > due

def is_open(now=None):
    """Open from 9 to 22, and on Friday from 16 on."""
    now = (now or datetime.now(RIYADH)).astimezone(RIYADH)
    return (16 if now.weekday() == 4 else 9) <= now.hour < 22

def with_retries(work, tries=4, sleep=time.sleep):
    for attempt in range(tries):
        try:
            return work()
        except ConnectionError:
            if attempt == tries - 1:
                raise
            sleep(2 ** attempt)

def test_the_day_itself_is_not_late():
    assert not is_late(date(2027, 1, 31), today=date(2027, 1, 31))
    assert is_late(date(2027, 1, 31), today=date(2027, 2, 1))

@pytest.mark.parametrize("now, expected", [
    (datetime(2027, 1, 7, 9, 0, tzinfo=RIYADH), True),                # a Thursday
    (datetime(2027, 1, 7, 22, 0, tzinfo=RIYADH), False),
    (datetime(2027, 1, 8, 10, 0, tzinfo=RIYADH), False),              # a Friday
    (datetime(2027, 1, 8, 13, 0, tzinfo=timezone.utc), True),         # 16:00 in Riyadh
])
def test_opening_hours(now, expected):
    assert is_open(now) is expected

def test_it_waits_longer_each_time():
    waits, answers = [], [ConnectionError(), ConnectionError(), "done"]
    def work():
        answer = answers.pop(0)
        if isinstance(answer, Exception):
            raise answer
        return answer
    assert with_retries(work, sleep=waits.append) == "done"
    assert waits == [1, 2]

def test_it_gives_up_with_the_error():
    waits = []
    def work():
        raise ConnectionError("still down")
    with pytest.raises(ConnectionError, match="still down"):
        with_retries(work, sleep=waits.append)
    assert waits == [1, 2, 4]

pytest.main(["-q", "--no-header", "--durations=3", __file__])`,
      B('`assert is_open()` بلا وقت. نجح حين كتبته الظهر، وفشل حين شغّله الخادم في الثالثة ليلاً.', '`assert is_open()`, without a time. It passed when you wrote it at noon, and failed when the server ran it at three in the night.'), { run: 1 }),
    L(B('ما الذي لم يُختبر؟', 'What is not tested?'),
      B('أداة **التغطية** تسجل الأسطر التي مرت بها اختباراتك:\n\n```\npython -m pip install coverage\npython -m coverage run --branch -m pytest\npython -m coverage report -m\n```\n\nوهذا ناتجها، كما في المثال:\n\n```\nName      Stmts   Miss Branch BrPart  Cover   Missing\n-----------------------------------------------------\nshop.py       7      1      4      2    73%   3, 5->7\n```\n\n- `3` سطر لم يعمل أبداً: رفض السالب.\n- `5->7` طريق لم يُسلك: مدينة غير جدة.\n\n**الأسطر الناقصة أهم من الرقم.** اسأل عن كل سطر: ماذا لو كان مخطئاً؟\n\nوالمئة في المئة لا تعني السلامة: السطر عمل، لكن هل فحص أحد ناتجه؟ لا تجعل الرقم هدفاً. ويكفي أن تطلب ألا ينزل: `--fail-under=80`.\n\n**كم اختباراً، ومن أي نوع؟**\n\n| النوع | ماذا يختبر | كم |\n|---|---|---|\n| وحدة | دالة واحدة بلا خارج | كثير، وفي أجزاء من الثانية |\n| تكامل | عدة قطع معاً: عنوان وقاعدة مؤقتة | لكل طريق مهم |\n| كامل | البرنامج كما يستعمله العميل | واحد أو اثنان |\n\nوكلما صعب اختبار دالة فاسأل عن الدالة نفسها: هل تحسب **و**ترسل **و**تحفظ؟ افصل الحساب عن الخارج، ويصير اختباره سطرين.',
        'A **coverage** tool notes which lines your tests went through:\n\n```\npython -m pip install coverage\npython -m coverage run --branch -m pytest\npython -m coverage report -m\n```\n\nThis is what it says about the example:\n\n```\nName      Stmts   Miss Branch BrPart  Cover   Missing\n-----------------------------------------------------\nshop.py       7      1      4      2    73%   3, 5->7\n```\n\n- `3` is a line that never ran: refusing a negative total.\n- `5->7` is a way that was not taken: a city other than Jeddah.\n\n**The missing lines matter more than the number.** Ask about each one: what if it were wrong?\n\nA hundred percent does not mean that all is well: the line ran, but did anybody check its result? Do not make the number a goal. It is enough to ask that it does not go down: `--fail-under=80`.\n\n**How many tests, and of which kind?**\n\n| Kind | What it tests | How many |\n|---|---|---|\n| unit | one function, with no outside | many, in a moment |\n| integration | several pieces together: an address and a temporary database | one for each important way |\n| end to end | the program as the customer uses it | one or two |\n\nThe harder it is to test a function, the more you should ask about the function itself: does it calculate **and** send **and** save? Take the calculation apart from the outside, and its test is two lines.'),
      `import pathlib
import coverage
import pytest

pathlib.Path("shop.py").write_text('''def shipping(total, city):
    if total < 0:
        raise ValueError("a total cannot be negative")
    price = 25
    if city == "Jeddah":
        price = 20
    return 0 if total >= 200 else price
''', encoding="utf-8")
pathlib.Path("test_shop.py").write_text('''from shop import shipping

def test_a_large_order_ships_free():
    assert shipping(200, "Jeddah") == 0

def test_jeddah_pays_less():
    assert shipping(50, "Jeddah") == 20
''', encoding="utf-8")

# in your project these lines are two commands: coverage run --branch -m pytest, and coverage report -m
measure = coverage.Coverage(branch=True, include=["*shop.py"], omit=["*test_*"], data_file=None)
measure.start()
pytest.main(["-q", "--no-header", "-p", "no:cacheprovider", "test_shop.py"])
measure.stop()
measure.report(show_missing=True)`,
      B('المدير طلب 90%، فكتب أحدهم اختبارات تنادي كل دالة بلا `assert`. صار الرقم 95%، ولم يُختبر شيء.', 'The manager asked for 90%, so somebody wrote tests that call each function without an `assert`. The number is now 95%, and nothing is tested.'), { run: 1 })
  ],
  practice: [
    P('انقل البيانات المكررة في اختبارات الأمس إلى `fixture` واحدة.', 'Move the data that yesterday’s tests repeat into one `fixture`.', 'كل اختبار صار أقصر، وما زالت كلها خضراء.', 'Each test is shorter, and all of them are still green.'),
    P('شغّل `python -m pytest --setup-show` على اختبار له تجهيزان.', 'Run `python -m pytest --setup-show` on a test with two fixtures.', '`SETUP` ثم الاختبار ثم `TEARDOWN` بالترتيب المعكوس.', '`SETUP`, then the test, then `TEARDOWN` in the opposite order.'),
    P('افصل الإنترنت عن جهازك، وشغّل اختباراتك.', 'Disconnect your computer from the internet, and run your tests.', 'كلها خضراء. وما فشل ينقصه بديل.', 'All green. One that fails needs a stand-in.'),
    P('ابحث في مشاريعك عن `date.today()` داخل دالة تحسب، واجعله متغيراً.', 'Look in your projects for a `date.today()` inside a function that calculates, and make it a parameter.', 'اختبار ليوم 31 يناير واختبار ليوم 29 فبراير.', 'One test for January 31st, and one for February 29th.'),
    P('ثبّت `coverage` وشغّل الأوامر الثلاثة، ثم `python -m coverage html` وافتح `htmlcov/index.html`.', 'Install `coverage` and run the three commands, then `python -m coverage html`, and open `htmlcov/index.html`.', 'الأسطر التي لم تعمل ملونة بالأحمر داخل كودك.', 'The lines that never ran are red, inside your own code.'),
    P('شغّل كل اختبار وحده: `python -m pytest test_shop.py::test_name`.', 'Run each test alone: `python -m pytest test_shop.py::test_name`.', 'ينجح كما نجح مع البقية. وإلا فهو يعتمد على غيره.', 'It passes as it did with the others. If not, it depends on another one.')
  ],
  drills: [
    D(B('`report.py` فيه `summary(path)`: تقرأ ملف JSON فيه قائمة طلبات، وتعيد `{"orders": عدد المدفوع, "net": مجموعه}`، وترفع `FileNotFoundError` إن لم يوجد الملف. اكتب `test_report.py` بتجهيز يصنع الملف في `tmp_path`، ويكشف كل نسخة مكسورة.', '`report.py` has `summary(path)`: it reads a JSON file with a list of orders, returns `{"orders": how many are paid, "net": their sum}`, and raises a `FileNotFoundError` if there is no file. Write `test_report.py` with a fixture that makes the file in `tmp_path`, so that it catches each broken copy.'),
      'import json\n\nimport pytest\n\nfrom report import summary\n\n\ndef test_summary():\n    with open("orders.json", "w", encoding="utf-8") as file:\n        json.dump([{"net": 100, "status": "paid"}], file)\n    assert summary("orders.json") == {"orders": 1, "net": 100}\n',
      mut('report', 'import json\n\n\ndef summary(path):\n    with open(path, encoding="utf-8") as file:\n        orders = json.load(file)\n    paid = [order for order in orders if order["status"] == "paid"]\n    return {"orders": len(paid), "net": sum(order["net"] for order in paid)}\n',
        [['the new orders count too', ' if order["status"] == "paid"', ''], ['all orders are counted', '"orders": len(paid)', '"orders": len(orders)'], ['only the first is added', 'sum(order["net"] for order in paid)', '(paid[0]["net"] if paid else 0)'], ['a missing file is silent', '    with open(path', '    import os\n    if not os.path.exists(path):\n        return {"orders": 0, "net": 0}\n    with open(path']],
        'assert "@pytest.fixture" in text, "make the file in a fixture"\nassert "tmp_path" in text, "the file belongs in tmp_path"\nassert not pathlib.Path("orders.json").exists() or \'open("orders.json"\' not in text, "a file was left in the folder of the project"'),
      [B('طلبان مدفوعان وواحد جديد: كل نسخة مكسورة تعطي رقماً آخر.', 'Two paid orders and a new one: each broken copy gives another number.'), B('`path = tmp_path / "orders.json"` ثم `path.write_text(json.dumps(orders), encoding="utf-8")` ثم `return path`.', '`path = tmp_path / "orders.json"`, then `path.write_text(json.dumps(orders), encoding="utf-8")`, and `return path`.')],
      'import json\n\nimport pytest\n\nfrom report import summary\n\n\n@pytest.fixture\ndef orders_file(tmp_path):\n    path = tmp_path / "orders.json"\n    orders = [{"net": 100, "status": "paid"}, {"net": 70, "status": "new"}, {"net": 50, "status": "paid"}]\n    path.write_text(json.dumps(orders), encoding="utf-8")\n    return path\n\n\ndef test_only_paid_orders_count(orders_file):\n    assert summary(orders_file) == {"orders": 2, "net": 150}\n\n\ndef test_a_missing_file_is_an_error(tmp_path):\n    with pytest.raises(FileNotFoundError):\n        summary(tmp_path / "nothing.json")\n'),
    D(B('`remind.py` فيه `remind(invoices, today, send)`: تنادي `send(email, text)` لكل فاتورة غير مدفوعة فات موعدها (`due < today`)، وفي النص رقم الفاتورة، وتعيد العدد. اختبرها ببديل يكتب ما أُرسل في قائمة.', '`remind.py` has `remind(invoices, today, send)`: it calls `send(email, text)` for each unpaid invoice with `due < today`, with the number of the invoice in the text, and returns how many. Test it with a stand-in that writes what was sent into a list.'),
      'from datetime import date\n\nfrom remind import remind\n\nTODAY = date(2027, 2, 10)\n\n\ndef invoice(number, due, paid=False):\n    return {"number": number, "email": f"{number}@example.com", "due": due, "paid": paid}\n\n\ndef test_a_late_invoice():\n    assert remind([invoice("F-1", date(2027, 2, 1))], TODAY, send=lambda to, text: None) == 1\n',
      mut('remind', 'def remind(invoices, today, send):\n    late = [invoice for invoice in invoices if not invoice["paid"] and invoice["due"] < today]\n    for invoice in late:\n        send(invoice["email"], f"Invoice {invoice[\'number\']} is late")\n    return len(late)\n',
        [['the paid ones get a message', 'not invoice["paid"] and ', ''], ['the day itself is late', '< today', '<= today'], ['the number is not in the text', '{invoice[\'number\']}', ''], ['nothing is sent', 'send(invoice["email"]', '(lambda *a: None)(invoice["email"]'], ['the number goes to the address', 'send(invoice["email"]', 'send(invoice["number"]'], ['all are counted', 'return len(late)', 'return len(invoices)'], ['it stops after the first', 'for invoice in late:', 'for invoice in late[:1]:']]),
      [B('أربع فواتير تكفي: متأخرتان، وواحدة موعدها اليوم، وواحدة مدفوعة.', 'Four invoices are enough: two late ones, one that is due today, and a paid one.'), B('`sent = []` و`send=lambda to, text: sent.append((to, text))`، ثم افحص العناوين والنصوص والعدد.', '`sent = []` and `send=lambda to, text: sent.append((to, text))`, and then check the addresses, the texts and the count.')],
      'from datetime import date\n\nfrom remind import remind\n\nTODAY = date(2027, 2, 10)\n\n\ndef invoice(number, due, paid=False):\n    return {"number": number, "email": f"{number}@example.com", "due": due, "paid": paid}\n\n\ndef test_only_late_and_unpaid_invoices_get_a_message():\n    sent = []\n    invoices = [\n        invoice("F-1", date(2027, 2, 1)),\n        invoice("F-2", date(2027, 2, 9)),\n        invoice("F-3", TODAY),\n        invoice("F-4", date(2027, 1, 1), paid=True),\n    ]\n\n    count = remind(invoices, TODAY, send=lambda to, text: sent.append((to, text)))\n\n    assert count == 2\n    assert [to for to, _ in sent] == ["F-1@example.com", "F-2@example.com"]\n    assert "F-1" in sent[0][1] and "F-2" in sent[1][1]\n'),
    D(B('`prices.py` ينادي `fetch_rate(currency)` من الشبكة، ولا يقبله متغيراً: `in_riyals(amount, currency)` تعيد المبلغ بالريال مقرباً إلى هللتين، و`None` عند `ConnectionError`، ولا تنادي الشبكة للريال `SAR`. اختبرها بـ `monkeypatch`، دون أن يصل نداء إلى الشبكة.', '`prices.py` calls `fetch_rate(currency)` over the network, and does not take it as a parameter: `in_riyals(amount, currency)` returns the amount in riyals, rounded to two places, gives `None` on a `ConnectionError`, and does not call the network for `SAR`. Test it with `monkeypatch`, with no call reaching the network.'),
      'import pytest\n\nimport prices\n\n\ndef test_dollars():\n    assert prices.in_riyals(100, "USD") == 375\n',
      mut('prices', 'def fetch_rate(currency):\n    raise RuntimeError("this is the real network: a test must not come here")\n\n\ndef in_riyals(amount, currency):\n    if currency == "SAR":\n        return amount\n    try:\n        return round(amount * fetch_rate(currency), 2)\n    except ConnectionError:\n        return None\n',
        [['the rate is not used', 'amount * fetch_rate(currency)', 'amount * (fetch_rate(currency) and 1)'], ['another currency is asked for', 'fetch_rate(currency), 2', 'fetch_rate("EUR"), 2'], ['the result is not rounded', 'round(amount * fetch_rate(currency), 2)', '(amount * fetch_rate(currency))'], ['riyals go to the network too', '    if currency == "SAR":\n        return amount\n', ''], ['a broken network gives zero', 'return None', 'return 0'], ['a broken network is not caught', 'except ConnectionError', 'except KeyError']]),
      [B('بديل يعرف العملة: `{"USD": 3.75, "EUR": 4.1234}[currency]`. وبذلك تنكشف العملة الخاطئة.', 'A stand-in that knows the currency: `{"USD": 3.75, "EUR": 4.1234}[currency]`. So the wrong currency shows.'), B('للشبكة المقطوعة: دالة بديلة ترفع `ConnectionError`. وللريال: بديل يرفع خطأً آخر إن نودي.', 'For a broken network: a stand-in function that raises a `ConnectionError`. For riyals: one that raises another error if it is called.')],
      'import pytest\n\nimport prices\n\nRATES = {"USD": 3.75, "EUR": 4.1234}\n\n\n@pytest.fixture\ndef rates(monkeypatch):\n    monkeypatch.setattr(prices, "fetch_rate", lambda currency: RATES[currency])\n\n\ndef test_the_rate_of_the_currency_is_used(rates):\n    assert prices.in_riyals(100, "USD") == 375\n    assert prices.in_riyals(3, "EUR") == 12.37\n\n\ndef test_riyals_need_no_rate(rates):\n    assert prices.in_riyals(80, "SAR") == 80\n\n\ndef test_no_network(monkeypatch):\n    def broken(currency):\n        raise ConnectionError("down")\n\n    monkeypatch.setattr(prices, "fetch_rate", broken)\n    assert prices.in_riyals(100, "USD") is None\n'),
    D(B('هذه الدالة لا يمكن اختبارها: تقرأ الساعة وتنتظر حقاً. اجعلها تأخذ `now=None` و`sleep=time.sleep`، بحيث يعمل النداء القديم `next_run()` كما كان. تعيد الوقت القادم في الدقيقة 0 من الساعة، وتنتظر الثواني الباقية إليه، وإن كنا فيه بالضبط فالساعة التالية.', 'This function cannot be tested: it reads the clock, and really waits. Let it take `now=None` and `sleep=time.sleep`, so that the old call `next_run()` works as before. It returns the next full hour, and waits the seconds until then. If it is a full hour right now, it is the one after.'),
      'import time\nfrom datetime import datetime, timedelta\n\n\ndef next_run():\n    now = datetime.now()\n    hour = now.replace(minute=0, second=0, microsecond=0) + timedelta(hours=1)\n    time.sleep((hour - now).total_seconds())\n    return hour\n',
      { test: 'import inspect, time as _time\nfrom datetime import datetime as _dt\nfor now, hour, wait in ((_dt(2027, 1, 5, 9, 15), _dt(2027, 1, 5, 10), 2700), (_dt(2027, 1, 5, 23, 59, 30), _dt(2027, 1, 6), 30), (_dt(2027, 1, 5, 9), _dt(2027, 1, 5, 10), 3600)):\n    waits = []\n    assert next_run(now=now, sleep=waits.append) == hour, now\n    assert waits == [wait], waits\nassert inspect.signature(next_run).parameters["now"].default is None, "now=None, and not the time at which the program started"\nassert inspect.signature(next_run).parameters["sleep"].default is _time.sleep, "without a sleep it really waits, as before"\nwaits = []\nafter = next_run(sleep=waits.append)\nassert after > _dt.now() and 0 < waits[0] <= 3600, "without now it reads the clock"' },
      [B('سطر `def` فقط، ثم سطر `now = now or datetime.now()`.', 'Only the `def` line, and then the line `now = now or datetime.now()`.'), B('`sleep=time.sleep` بلا أقواس: الدالة نفسها، لا نداؤها.', '`sleep=time.sleep` has no brackets: it is the function itself, and not a call.')],
      'import time\nfrom datetime import datetime, timedelta\n\n\ndef next_run(now=None, sleep=time.sleep):\n    now = now or datetime.now()\n    hour = now.replace(minute=0, second=0, microsecond=0) + timedelta(hours=1)\n    sleep((hour - now).total_seconds())\n    return hour\n'),
    D(B('هذه الاختبارات تنجح معاً، ويفشل الثاني والثالث حين يعملان وحدهما. `store.py` فيه الصنف `Store` بالدوال `add(name, price)` و`remove(name)` و`total()`، و`KeyError` لحذف ما لا يوجد. اجعل كل اختبار مستقلاً بتجهيز، ولا تنقص ما تختبره.', 'These tests pass together, but the second and the third fail when they run alone. `store.py` has a class `Store` with `add(name, price)`, `remove(name)` and `total()`, and a `KeyError` for removing what is not there. Make each test stand on its own with a fixture, and do not test less.'),
      'import pytest\n\nfrom store import Store\n\nstore = Store()\n\n\ndef test_add():\n    store.add("tea", 9)\n    store.add("coffee", 12)\n    assert store.total() == 21\n\n\ndef test_remove():\n    store.remove("tea")\n    assert store.total() == 12\n\n\ndef test_remove_twice():\n    with pytest.raises(KeyError):\n        store.remove("tea")\n    assert store.total() == 12\n',
      mut('store', 'class Store:\n    def __init__(self):\n        self.items = {}\n\n    def add(self, name, price):\n        self.items[name] = price\n\n    def remove(self, name):\n        del self.items[name]\n\n    def total(self):\n        return sum(self.items.values())\n',
        [['nothing is removed', 'del self.items[name]', 'self.items[name]'], ['all is removed', 'del self.items[name]', 'del self.items[name]; self.items.clear()'], ['removing twice is silent', 'del self.items[name]', 'self.items.pop(name, None)'], ['the total counts the items', 'sum(self.items.values())', 'len(self.items)'], ['a failed remove empties the store', 'del self.items[name]', 'self.items = dict(self.items) if name in self.items else {}; del self.items[name]']],
        'import re\nnames = re.findall(r"^def (test_\\w+)", text, re.M)\nassert len(names) >= 3, "keep the three tests"\nfor name in names:\n    sys.modules.pop("test_store", None)\n    quiet = io.StringIO()\n    with contextlib.redirect_stdout(quiet):\n        alone = int(pytest.main(["-q", "--no-header", "-p", "no:cacheprovider", "test_store.py::" + name]))\n    assert alone == 0, name + " fails when it runs alone"'),
      [B('تجهيز اسمه `store` يصنع `Store()` جديداً، ويضع فيه الصنفين، ويعيده.', 'A fixture named `store` makes a new `Store()`, puts the two items into it and returns it.'), B('في اختبار الحذف مرتين: احذف مرة، ثم توقع `KeyError` في الثانية.', 'In the test that removes twice: remove once, and then expect a `KeyError` from the second time.')],
      'import pytest\n\nfrom store import Store\n\n\n@pytest.fixture\ndef store():\n    store = Store()\n    store.add("tea", 9)\n    store.add("coffee", 12)\n    return store\n\n\ndef test_add(store):\n    assert store.total() == 21\n\n\ndef test_remove(store):\n    store.remove("tea")\n    assert store.total() == 12\n\n\ndef test_remove_twice(store):\n    store.remove("tea")\n    with pytest.raises(KeyError):\n        store.remove("tea")\n    assert store.total() == 12\n')
  ],
  code: [
    C(B('`conftest.py`: يمنع أي اختبار من الوصول إلى الشبكة', '`conftest.py`: no test can reach the network'), `# tests/conftest.py: pytest reads it by itself, for all of the files in this folder
import socket
import pytest

@pytest.fixture(autouse=True)                 # for each test, without being asked
def no_network(monkeypatch):
    def refuse(self, address):
        raise RuntimeError(f"a test tried to reach {address}: give it a stand-in")
    monkeypatch.setattr(socket.socket, "connect", refuse)

@pytest.fixture
def shop_db(tmp_path):
    import sqlite3
    db = sqlite3.connect(tmp_path / "shop.db")
    db.executescript("CREATE TABLE orders (number TEXT PRIMARY KEY, total INTEGER);")
    yield db
    db.close()`, {}),
    C(B('بديل يتصرف مثل خدمة: ردود جاهزة، ويتذكر ما طُلب منه', 'A stand-in that behaves like a service: ready answers, and it remembers what was asked'), `class FakeBank:
    """Stands in for the payment service: the same two methods, and no money moves."""

    def __init__(self, *answers):
        self.answers = list(answers)          # one for each call: a dictionary, or an error to raise
        self.calls = []

    def charge(self, card, halalas):
        self.calls.append((card, halalas))
        answer = self.answers.pop(0)
        if isinstance(answer, Exception):
            raise answer
        return answer

def pay(bank, card, halalas, tries=2):
    for attempt in range(tries):
        try:
            return bank.charge(card, halalas)["status"] == "paid"
        except TimeoutError:
            continue
    return False

bank = FakeBank(TimeoutError(), {"status": "paid"})
print(pay(bank, "test-card", 11500), bank.calls)

bank = FakeBank({"status": "refused"})
print(pay(bank, "test-card", 11500), len(bank.calls), "call: a refusal is not tried again")`)
  ],
  words: [
    W('test fixture', 'تجهيز يعطيه pytest للاختبار', 'something that is prepared for a test', 'The test fixture makes an empty database.'),
    W('stand-in', 'بديل يقوم مقام الأصل', 'something that takes the place of the real one', 'A stand-in plays the mail server.'),
    W('flaky', 'متذبذب: ينجح مرة ويفشل مرة', 'sometimes right and sometimes wrong, for no clear reason', 'This flaky test fails one time in ten.'),
    W('test coverage', 'تغطية: كم سطراً مرت به الاختبارات', 'how much of the code the tests run', 'Our test coverage is eighty percent.'),
    W('unit test', 'اختبار دالة واحدة وحدها', 'a test of one small piece on its own', 'A unit test takes a millisecond.'),
    W('teardown', 'التنظيف بعد الاختبار', 'the cleaning up after a test', 'The teardown closes the connection.')
  ],
  read: [
    R('pytest: How to use fixtures', 'https://docs.pytest.org/en/stable/how-to/fixtures.html', 'اقرأ من Requesting fixtures حتى Teardown. الصفحة طويلة، والبقية مرجع.', 'Read from Requesting fixtures to Teardown. The page is long, and the rest is for looking things up.'),
    R('pytest: How to monkeypatch', 'https://docs.pytest.org/en/stable/how-to/monkeypatch.html', 'الأمثلة الأولى، ومثال متغيرات البيئة.', 'The first examples, and the one with environment variables.')
  ],
  challenge: B('خذ سكربتاً من الشهر الرابع يقرأ ملفاً وينادي API ويرسل تقريراً، واختبره كاملاً والإنترنت مفصول، دون أن تغير ما يفعله. كم دالة احتاجت إلى متغير جديد؟',
    'Take a script from month 4 that reads a file, calls an API and sends a report. Test all of it with the internet disconnected, without changing what it does. How many functions needed a new parameter?'),
  quiz: [
    Q(B('اختبار ينجح مع البقية ويفشل وحده. ما السبب الأقرب؟', 'A test passes with the others, and fails alone. What is the most likely reason?'), [B('يعتمد على شيء تركه اختبار قبله', 'It depends on something that a test before it left'), B('اسمه لا يبدأ بـ `test_`', 'Its name does not start with `test_`'), B('فيه أكثر من سطر `assert`', 'It has more than one line that starts with `assert`'), B('الإنترنت مقطوع في تلك اللحظة', 'The internet is down at that moment')], B('متغير عام، أو ملف، أو صف في قاعدة. اجعله تجهيزاً جديداً لكل اختبار.', 'A global variable, a file, or a row in a database. Make it a fixture that is new for each test.')),
    Q(B('متى يعمل ما بعد `yield` في التجهيز؟', 'When does the part after the `yield` of a fixture run?'), [B('بعد الاختبار، نجح أم فشل', 'After the test, passed or failed'), B('بعد الاختبار إن نجح فقط', 'After the test, only if it passed'), B('قبل الاختبار مباشرة', 'Right before the test'), B('مرة واحدة في آخر التشغيل', 'Once, at the end of the run')], B('لذلك يوضع فيه الإغلاق والحذف. وللتشغيل كله هناك `scope="session"`.', 'So closing and deleting go there. For the whole run there is `scope="session"`.')),
    Q(B('`shop.py` فيه `from rates import fetch_rate`. أي سطر يضع البديل في مكانه الصحيح؟', '`shop.py` has the line `from rates import fetch_rate`. Which line puts the stand-in in the right place?'), ['`monkeypatch.setattr("shop.fetch_rate", fake)`', '`monkeypatch.setattr("rates.fetch_rate", fake)`', '`monkeypatch.setenv("fetch_rate", fake)`', '`shop.fetch_rate(fake)`'], B('الاستيراد نسخ الاسم إلى `shop`، ومن هناك يُقرأ. وتغيير `rates` بعد ذلك لا يصل إليه.', 'The import copied the name into `shop`, and it is read from there. A later change in `rates` does not reach it.')),
    Q(B('`def is_late(due, today=date.today())`. ما العيب؟', '`def is_late(due, today=date.today())`. What is wrong with it?'), [B('اليوم يُحسب مرة عند بدء البرنامج', 'The day is worked out once, at the start'), B('لا يقبل يوماً من الاختبار', 'It takes no day from a test'), B('`date` لا تصلح قيمة افتراضية', 'A `date` cannot be a default value'), B('أبطأ في كل نداء', 'It is slower at each call')], B('خدمة بدأت الاثنين تظن أنه الاثنين طوال الأسبوع. فالقيمة `None`، والساعة تُقرأ في الداخل.', 'A service that started on Monday believes that it is Monday all week. So the default is `None`, and the clock is read inside.')),
    Q(B('التغطية 100% وكل الاختبارات خضراء. ماذا تعرف؟', 'The coverage is 100%, and all of the tests are green. What do you know?'), [B('كل سطر عمل مرة على الأقل', 'Each line ran at least once'), B('لا خطأ في البرنامج', 'The program has no mistake'), B('كل ناتج فحصه `assert`', 'Each result was checked by an `assert`'), B('كل الحدود مختبرة', 'All of the limits are tested')], B('عمل السطر، ولا يلزم أن أحداً فحص ناتجه. الأسطر الناقصة هي الخبر المفيد، لا الرقم.', 'The line ran, and it may be that nobody checked its result. The missing lines are the useful news, and not the number.')),
    Q(B('أي هذه لا تحتاج عادة إلى بديل في الاختبارات؟', 'Which of these usually needs no stand-in in tests?'), [B('قاعدة SQLite في مجلد مؤقت', 'An SQLite database in a temporary folder'), B('خادم البريد الذي يرسل الفواتير', 'The mail server that sends the invoices'), B('خدمة الدفع بالبطاقة', 'The service for card payments'), B('ساعة الجهاز وتاريخ اليوم', 'The clock and the date of today')], B('حقيقية وسريعة ومعزولة، فاختبرها كما هي. والبديل لما هو في الخارج.', 'It is real, quick and on its own, so test with it as it is. A stand-in is for what is outside.')),
    T(B('أي تجهيز جاهز يعطيك مجلداً فارغاً جديداً لكل اختبار؟', 'Which ready fixture gives you a new, empty folder for each test?'), ['tmp_path', '`tmp_path`'], B('وهو `Path`، فتكتب `tmp_path / "orders.json"`.', 'It is a `Path`, so you write `tmp_path / "orders.json"`.')),
    T(B('أكمل: تجهيز في `tests/____.py` يصل إلى كل ملفات المجلد دون استيراد.', 'Complete it: a fixture in `tests/____.py` reaches all of the files in the folder without an import.'), ['conftest', 'conftest.py'], B('الاسم محجوز، ويقرؤه pytest وحده قبل الاختبارات.', 'The name is fixed, and pytest reads it by itself before the tests.')),
    O(B('رتّب أجزاء اختبار دالة ترسل التذكيرات.', 'Put in order the parts of a test for a function that sends reminders.'), [B('قائمة فارغة لما سيُرسل', 'An empty list for what will be sent'), B('فاتورتان بيوم ثابت', 'Two invoices, with a fixed day'), B('تنادي الدالة بالبديل', 'Call the function with the stand-in'), B('تفحص العدد الذي أعادته', 'Check the count that it returned'), B('تفحص ما في القائمة', 'Check what is in the list')], B('جهّز، ثم نفّذ، ثم تحقق. ولا رسالة خرجت من جهازك.', 'Prepare, do, and check. And no message left your computer.'))
  ]
};
