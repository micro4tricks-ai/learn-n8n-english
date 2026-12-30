// Python week 22, day 1 — pytest: a first test, reading a failure, many cases with parametrize, errors and decimals, and tests that really test.
// Checked 2026-12-30 with pytest 9.1.1 on Python 3.14.10 (the page has 9.0.2; the newest is 9.2.0).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const mut = require('./mut');
module.exports = {
  title: B('أول اختبارات بـ pytest', 'First tests with pytest'),
  goal: B('تكتب اختبارات قصيرة تعمل كلها بأمر واحد، وتقول لك بدقة ما الذي انكسر قبل أن يعرفه عميلك.',
    'You write short tests that all run with one command, and that tell you exactly what broke before your customer finds out.'),
  learn: [
    L(B('الاختبار الأول', 'The first test'),
      B('في الأسبوع السادس كتبت `assert` في دالة `test()` وناديتها بيدك. وفي مشاريع الشهر الخامس كتبت حلقة تشغلها كلها. و**pytest** يفعل ذلك عنك، ويقول أكثر:\n\n```\npython -m pip install pytest\npython -m pytest\n```\n\nوهو يجد الاختبارات من أسمائها:\n\n- ملف اسمه `test_shop.py`، بجانب `shop.py` أو في مجلد `tests`.\n- دالة اسمها `test_...` بلا متغيرات.\n- وفيها `assert` عادية. لا شيء جديد تحفظه.\n\n```\n# test_shop.py\nfrom shop import shipping\n\ndef test_a_large_order_ships_free():\n    assert shipping(200) == 0\n```\n\nنقطة `.` لكل اختبار نجح، و`F` لكل اختبار فشل. ورمز الخروج 0 إن نجحت كلها، و1 إن فشل واحد. فيفهمه أي برنامج آخر.\n\nوالاسم **جملة تقول ما تتوقعه**. فإن فشل قرأت الاسم وعرفت المشكلة قبل أن تفتح الملف.\n\nفي هذه الصفحة نضع الدالة واختباراتها في ملف واحد، والسطر الأخير يشغل pytest على الملف نفسه. وفي مشروعك ملفان، وبلا هذا السطر.',
        'In week 6 you wrote an `assert` in a function `test()`, and called it by hand. In the projects of month 5 you wrote a loop that ran them all. **pytest** does that for you, and tells you more:\n\n```\npython -m pip install pytest\npython -m pytest\n```\n\nIt finds the tests by their names:\n\n- A file named `test_shop.py`, next to `shop.py` or in a folder `tests`.\n- A function named `test_...`, with no parameters.\n- In it, a plain `assert`. There is nothing new to learn by heart.\n\n```\n# test_shop.py\nfrom shop import shipping\n\ndef test_a_large_order_ships_free():\n    assert shipping(200) == 0\n```\n\nA dot `.` is a test that passed, and an `F` one that failed. The exit code is 0 if all passed, and 1 if one failed. So any other program understands it.\n\nThe name is **a sentence that says what you expect**. If it fails, you read the name, and know the problem before you open the file.\n\nOn this page we put the function and its tests into one file, and the last line runs pytest on that same file. In your project there are two files, and no such line.'),
      `import pytest

def shipping(total):
    """25 riyals, and free from 200 on."""
    if total < 0:
        raise ValueError("a total cannot be negative")
    return 0 if total >= 200 else 25

def test_a_small_order_pays_for_shipping():
    assert shipping(50) == 25

def test_a_large_order_ships_free():
    assert shipping(500) == 0

def test_free_shipping_starts_at_exactly_200():
    assert shipping(199.99) == 25
    assert shipping(200) == 0

code = pytest.main(["-v", "--no-header", __file__])      # in your project: python -m pytest -v
print("exit code:", int(code))`,
      B('ملف اسمه `shop_tests.py` أو دالة اسمها `check_shipping`. لا يجدها pytest، ويقول `no tests ran` برمز 5، فتظن أن كل شيء سليم.', 'A file named `shop_tests.py`, or a function named `check_shipping`. pytest does not find it and says `no tests ran` with the code 5, and you think that all is well.'), { run: 1 }),
    L(B('اقرأ الفشل', 'Read the failure'),
      B('قيمة pytest تظهر حين يفشل شيء. ترى السطر، و**القيمتين**، والفرق بينهما:\n\n```\n>       assert summary(orders) == {...}\nE       AssertionError: assert {\'net\': 150, \'orders\': 2} == {\'net\': 150, \'orders\': 3}\nE         Omitting 1 identical items, use -vv to show\nE         Differing items:\nE         {\'orders\': 2} != {\'orders\': 3}\n```\n\nاقرأ من الأسفل: `FAILED` واسم الاختبار، ثم أسطر `E`، ثم السطر الذي أمامه `>`. **اليسار ما جاء، واليمين ما توقعته**، إن كتبت `assert الناتج == المتوقع`.\n\nثم اسأل: من المخطئ، الكود أم الاختبار؟ لا تغير الاختبار ليمر قبل أن تعرف.\n\nخيارات تستعملها كل يوم:\n\n| الخيار | العمل |\n|---|---|\n| `-q` | مختصر |\n| `-v` | سطر لكل اختبار |\n| `-vv` | الفرق كاملاً |\n| `-x` | قف عند أول فشل |\n| `-k phone` | ما في اسمه phone |\n| `--lf` | ما فشل في المرة الماضية فقط |\n| `-s` | أظهر ما تطبعه `print` |\n\nوما تطبعه الدالة يظهر وحده تحت `Captured stdout` حين يفشل الاختبار، ويختفي حين ينجح.',
        'pytest shows its worth when something fails. You see the line, **both values**, and the difference between them:\n\n```\n>       assert summary(orders) == {...}\nE       AssertionError: assert {\'net\': 150, \'orders\': 2} == {\'net\': 150, \'orders\': 3}\nE         Omitting 1 identical items, use -vv to show\nE         Differing items:\nE         {\'orders\': 2} != {\'orders\': 3}\n```\n\nRead from the bottom: `FAILED` with the name of the test, then the `E` lines, then the line with the `>` in front. **The left is what came, and the right what you expected**, if you write `assert result == expected`.\n\nThen ask: which one is wrong, the code or the test? Do not change the test to make it pass before you know.\n\nOptions for each day:\n\n| Option | Work |\n|---|---|\n| `-q` | short |\n| `-v` | a line for each test |\n| `-vv` | the whole difference |\n| `-x` | stop at the first failure |\n| `-k phone` | those with phone in their name |\n| `--lf` | only what failed the last time |\n| `-s` | show what `print` writes |\n\nWhat the function prints shows by itself under `Captured stdout` when the test fails, and is hidden when it passes.'),
      `import pytest

def summary(orders):
    paid = [order for order in orders if order["paid"]]
    print("counting", len(paid), "paid orders")
    return {"orders": len(paid), "net": sum(order["net"] for order in paid)}

def test_only_paid_orders_count():
    orders = [{"net": 100, "paid": True}, {"net": 50, "paid": True}, {"net": 70, "paid": False}]
    assert summary(orders) == {"orders": 3, "net": 150}          # who is wrong: the code, or the test?

def test_no_orders():
    assert summary([]) == {"orders": 0, "net": 0}

pytest.main(["-q", "--no-header", "-k", "paid", __file__])`,
      B('اختبار فشل، فنسخت القيمة التي خرجت ووضعتها مكان المتوقعة. مر الاختبار، وصار الخطأ محمياً باختبار.', 'A test failed, so you copied the value that came out into the expected one. The test passes, and the mistake now has a test to protect it.'), { run: 1 }),
    L(B('حالات كثيرة: `parametrize`', 'Many cases: `parametrize`'),
      B('عشر حالات لدالة واحدة ليست عشر دوال. اكتبها جدولاً:\n\n```\n@pytest.mark.parametrize("raw, clean", [\n    ("0551234567", "+966551234567"),\n    ("055 123-4567", "+966551234567"),\n])\ndef test_phone(raw, clean):\n    assert clean_phone(raw) == clean\n```\n\nتعمل الدالة مرة لكل سطر، ولكل مرة اسمها: `test_phone[055 123-4567-+966551234567]`. وفشل واحدة لا يوقف البقية، بخلاف حلقة `for` داخل اختبار، فهي تقف عند أول خطأ وتخفي ما بعده.\n\nوللاسم الواضح: `pytest.param("", id="empty")`.\n\n**ماذا تضع في الجدول؟** الحالة العادية مرة، والبقية من الأطراف:\n\n- الحد نفسه، وما قبله وما بعده: 199.99 و200.\n- الفارغ: `""` و`[]` و`None`.\n- المسافات، والأرقام العربية `٠٥٥`، والحروف العربية.\n- الكبير جداً، والسالب، والصفر.\n- وكل خطأ حدث فعلاً يوماً ما: سطر له في الجدول، فلا يعود.\n\nوللحالات المرفوضة جدول ثان واختبار ثان. لا تضع `if` داخل اختبار.',
        'Ten cases of one function are not ten functions. Write them as a table:\n\n```\n@pytest.mark.parametrize("raw, clean", [\n    ("0551234567", "+966551234567"),\n    ("055 123-4567", "+966551234567"),\n])\ndef test_phone(raw, clean):\n    assert clean_phone(raw) == clean\n```\n\nThe function runs once for each line, and each run has a name: `test_phone[055 123-4567-+966551234567]`. If one fails, the others go on. A `for` loop inside a test stops at the first mistake, and hides the rest.\n\nFor a clear name: `pytest.param("", id="empty")`.\n\n**What goes into the table?** The normal case once, and the rest from the edges:\n\n- The limit itself, and what is just below and above it: 199.99 and 200.\n- The empty: `""`, `[]` and `None`.\n- Spaces, digits and letters of another language.\n- The very large, the negative, and zero.\n- Each mistake that really happened one day: it gets a line in the table, so it does not come back.\n\nThe refused cases have a second table and a second test. Do not put an `if` inside a test.'),
      `import re
import pytest

def clean_phone(raw):
    match = re.fullmatch(r"(?:00966|\\+?966|0)?(5\\d{8})", re.sub(r"[\\s-]", "", raw))
    return "+966" + match[1] if match else None

@pytest.mark.parametrize("raw", ["0551234567", "055 123-4567", "551234567", "+966551234567", "00966 55 123 4567"])
def test_every_way_to_write_it_gives_one_number(raw):
    assert clean_phone(raw) == "+966551234567"

@pytest.mark.parametrize("raw", [
    pytest.param("", id="empty"),
    pytest.param("055123456", id="a digit short"),
    pytest.param("05512345678", id="a digit too many"),
    pytest.param("0111234567", id="a landline"),
    pytest.param("call 0551234567", id="words around it"),
    pytest.param("\\u0660\\u0665\\u0665\\u0661\\u0662\\u0663\\u0664\\u0665\\u0666\\u0667", id="Arabic digits"),
])
def test_anything_else_is_refused(raw):
    assert clean_phone(raw) is None

pytest.main(["-v", "--no-header", __file__])`,
      B('`"raw, clean"` متغيران، وفي سطر واحد من الجدول قيمة واحدة. يتوقف pytest قبل أن يبدأ: `must be equal to the number of names`.', '`"raw, clean"` is two parameters, and one line of the table has one value. pytest stops before it starts: `must be equal to the number of names`.'), { run: 1 }),
    L(B('الأخطاء المتوقعة، والأرقام العشرية', 'Expected errors, and decimals'),
      B('الرفض سلوك، فاختبره. `pytest.raises` تنجح **إن** ارتفع الخطأ، وتفشل إن لم يرتفع:\n\n```\nwith pytest.raises(ValueError, match="negative"):\n    shipping(-1)\n```\n\n- اكتب **نوع الخطأ بالضبط**. و`pytest.raises(Exception)` تمر حتى مع `NameError` من خطأ إملائي.\n- `match` نمط Regex يُبحث عنه في الرسالة. كلمة واحدة تكفي.\n- سطر واحد فقط داخل `with`: السطر الذي يرفع. ما بعده لا يعمل.\n- ولتفحص الخطأ نفسه: `as caught` ثم `caught.value` بعد انتهاء `with`.\n\n**و`0.1 + 0.2 == 0.3` خطأ** كما عرفت في الأسبوع الثاني. فللقياسات والنسب:\n\n```\nassert average([0.1, 0.2]) == pytest.approx(0.15)\n```\n\nتقبل فرقاً بجزء من مليون، وتعمل على قائمة وقاموس.\n\n**أما المال فلا `approx`.** هللة ناقصة خطأ يجب أن يظهر. المال `Decimal` أو عدد صحيح بالهللة، والمقارنة `==`.',
        'To refuse is a behaviour, so test it. `pytest.raises` passes **if** the error goes up, and fails if it does not:\n\n```\nwith pytest.raises(ValueError, match="negative"):\n    shipping(-1)\n```\n\n- Write **the exact type of the error**. A `pytest.raises(Exception)` passes even with a `NameError` from a spelling mistake.\n- `match` is a regular expression that is searched for in the message. One word is enough.\n- Only one line goes inside the `with`: the one that raises. What comes after it does not run.\n- To look at the error itself: `as caught`, and then `caught.value` after the end of the `with`.\n\n**`0.1 + 0.2 == 0.3` is false**, as you know from week 2. So for measurements and rates:\n\n```\nassert average([0.1, 0.2]) == pytest.approx(0.15)\n```\n\nIt takes a difference of a millionth, and works on a list and a dictionary.\n\n**For money there is no `approx`, though.** A missing halala is a mistake that has to show. Money is a `Decimal`, or a whole number of halalas, and the comparison is `==`.'),
      `from decimal import Decimal, ROUND_HALF_UP
import pytest

class NotEnough(Exception):
    def __init__(self, missing):
        super().__init__(f"{missing} riyals are missing")
        self.missing = missing

def pay(balance, amount):
    if amount <= 0:
        raise ValueError("the amount must be above zero")
    if amount > balance:
        raise NotEnough(amount - balance)
    return balance - amount

def vat(net):
    return (net * Decimal("0.15")).quantize(Decimal("0.01"), ROUND_HALF_UP)

@pytest.mark.parametrize("amount", [0, -5])
def test_an_amount_is_above_zero(amount):
    with pytest.raises(ValueError, match="above zero"):
        pay(100, amount)

def test_the_error_says_how_much_is_missing():
    with pytest.raises(NotEnough) as caught:
        pay(100, 130)
    assert caught.value.missing == 30              # after the with, and not inside it

def test_all_of_the_balance_can_go():
    assert pay(100, 100) == 0

def test_rates_are_near_and_money_is_exact():
    assert 0.1 + 0.2 == pytest.approx(0.3)
    assert vat(Decimal("0.30")) == Decimal("0.05")  # 0.045 goes up

pytest.main(["-q", "--no-header", __file__])`,
      B('`with pytest.raises(NotEnough): pay(100, 130); assert balance == 100` كلها في الداخل. سطر `assert` لا يعمل أبداً، ولا أحد يخبرك.', '`with pytest.raises(NotEnough): pay(100, 130); assert balance == 100`, all of it inside. The `assert` never runs, and nobody tells you.'), { run: 1 }),
    L(B('هل يختبر الاختبار شيئاً؟', 'Does the test test anything?'),
      B('اختبار لم تره يفشل لا تعرف أنه يعمل. وهذه الأربعة **تمر دائماً**، مهما فعل الكود:\n\n```\nassert (total == 115, "wrong total")      # زوج غير فارغ: صحيح دائماً\nreturn total == 115                       # pytest لا ينظر إلى ما تعيده\nassert total                              # يقبل 114 أيضاً\ntry: ... except Exception: pass           # يبتلع الفشل نفسه\n```\n\n**لذلك اكسر الكود عمداً:** اجعل `>=` علامة `>`، وشغّل الاختبارات. إن لم يفشل شيء فالحد غير مختبر. ثم أعد الكود. دقيقة واحدة، وتعرف ما الذي تحميه اختباراتك حقاً. وتمارين اليوم تفعل ذلك باختباراتك.\n\n**شكل الاختبار الجيد:** ثلاثة أجزاء بينها سطر فارغ:\n\n1. **جهّز** البيانات، وقليلة: طلبان لا مئتان.\n2. **نفّذ** شيئاً واحداً.\n3. **تحقق** من نتيجته.\n\n- سلوك واحد في كل اختبار، ولو فيه سطرا `assert`.\n- **المتوقع مكتوب بيدك**: `== 115`، لا `== net * 1.15`. وإلا نسخت خطأ الكود إلى اختباره.\n- لا يعتمد على اختبار قبله، ولا على ترتيب.\n\n**وماذا تختبر أولاً؟** ما يؤلم إن انكسر: المال، والحذف، والإرسال، وكل خطأ أصلحته. أما `print` وترتيب صفحة فأخيراً.',
        'A test that you never saw fail is a test that you do not know works. These four **always pass**, whatever the code does:\n\n```\nassert (total == 115, "wrong total")      # a tuple that is not empty: always true\nreturn total == 115                       # pytest does not look at what you return\nassert total                              # takes a 114 too\ntry: ... except Exception: pass           # swallows the failure itself\n```\n\n**So break the code on purpose:** turn a `>=` into a `>`, and run the tests. If nothing fails, the limit is not tested. Then put the code back. It takes a minute, and you know what your tests really protect. The drills of today do this with your tests.\n\n**The shape of a good test:** three parts, with an empty line between them:\n\n1. **Prepare** the data, and only a little: two orders, not two hundred.\n2. **Do** one thing.\n3. **Check** its result.\n\n- One behaviour in each test, even with two `assert` lines.\n- **The expected value is written by hand**: `== 115`, and not `== net * 1.15`. If not, you copied the mistake of the code into its test.\n- It depends on no test before it, and on no order.\n\n**What do you test first?** What hurts when it breaks: money, deleting, sending, and each mistake that you repaired. The `print` and the look of a page come last.'),
      `import pathlib
import sys
import pytest

RIGHT = '''
def discount(total, member):
    """10% for members, from 100 riyals on."""
    return total * 10 // 100 if member and total >= 100 else 0
'''
TESTS = '''
from prices import discount

def test_members_get_ten_percent():
    assert discount(300, True) == 30

def test_others_get_nothing():
    assert discount(300, False) == 0
'''
MORE = '''
def test_it_starts_at_exactly_100():
    assert discount(100, True) == 10
    assert discount(99, True) == 0
'''
sys.dont_write_bytecode = True

def passes(code, tests):
    pathlib.Path("prices.py").write_text(code, encoding="utf-8")
    pathlib.Path("test_prices.py").write_text(tests, encoding="utf-8")
    for name in ("prices", "test_prices"):
        sys.modules.pop(name, None)
    return pytest.main(["-q", "--no-header", "--tb=no", "-p", "no:cacheprovider", "test_prices.py"]) == 0

broken = RIGHT.replace(">= 100", "> 100")
print("right code passes:        ", passes(RIGHT, TESTS))
print("broken code passes too:   ", passes(broken, TESTS))
print("after one more test:      ", passes(broken, TESTS + MORE))`,
      B('مئة اختبار كلها على الحالة العادية. الرقم كبير، ولا واحد منها يعرف ماذا يحدث عند الصفر.', 'A hundred tests, all of the normal case. The number is large, and not one of them knows what happens at zero.'), { run: 1 })
  ],
  practice: [
    P('ثبّت pytest في بيئة مشروعك، واكتب `test_shop.py` بجانب `shop.py`، وشغّل `python -m pytest`.', 'Install pytest in the environment of your project, write a `test_shop.py` next to `shop.py`, and run `python -m pytest`.', 'سطر أخضر فيه `passed`.', 'A green line with `passed`.'),
    P('غيّر رقماً متوقعاً ليفشل الاختبار، واقرأ الناتج من الأسفل إلى الأعلى.', 'Change an expected number so that the test fails, and read the output from the bottom to the top.', 'اسم الاختبار، ثم القيمتان، ثم السطر.', 'The name of the test, then the two values, then the line.'),
    P('شغّل `python -m pytest --lf` بعد فشل اختبار من عشرة.', 'Run `python -m pytest --lf` after one test of ten failed.', 'يعمل واحد فقط: `1 failed`، بلا التسعة.', 'Only that one runs: `1 failed`, without the other nine.'),
    P('في VS Code افتح لوحة Testing (رسم الدورق) واختر pytest.', 'In VS Code open the Testing panel (the flask icon), and choose pytest.', 'زر تشغيل بجانب كل اختبار، ويمكنك إيقافه بنقطة توقف.', 'A run button next to each test, and you can stop it with a breakpoint.'),
    P('خذ دالة من أسبوع قديم، واكتب لها جدول حالات من خمسة أطراف.', 'Take a function from an old week, and write a table for it with five edge cases.', 'غالباً يفشل واحد. هذا ما جئنا من أجله.', 'Most of the time one of them fails. That is what we came for.'),
    P('اكسر الدالة نفسها ثلاث مرات بثلاث طرق، وشغّل الاختبارات بعد كل مرة.', 'Break the same function in three ways, one at a time, and run the tests after each.', 'كل كسر يسقط اختباراً. وما لم يسقط شيئاً ينقصه سطر في الجدول.', 'Each break makes a test fail. One that does not needs a line in the table.')
  ],
  drills: [
    D(B('الملف `shop.py` فيه `shipping(total)`: 25 ريالاً، ومجاناً من 200 فأكثر، و`ValueError` للسالب. اكتب `test_shop.py`. سنشغل اختباراتك على الكود السليم، ثم على نسخ مكسورة منه، ويجب أن تكشف كل نسخة.', 'The file `shop.py` has a `shipping(total)`: 25 riyals, free from 200 on, and a `ValueError` for a negative total. Write `test_shop.py`. We run your tests on the right code and then on broken copies of it, and they must catch each copy.'),
      'import pytest\n\nfrom shop import shipping\n\n\ndef test_shipping():\n    assert shipping(500) == 0\n',
      mut('shop', 'def shipping(total):\n    if total < 0:\n        raise ValueError("a total cannot be negative")\n    return 0 if total >= 200 else 25\n',
        [['200 itself is not free', '>= 200', '> 200'], ['the limit is lower', '>= 200', '>= 199'], ['the price is another one', 'else 25', 'else 20'], ['a negative total is taken', 'if total < 0', 'if total < -10**9'], ['zero is refused', 'if total < 0', 'if total <= 0']]),
      [B('الحدود: 199.99 أو 199، و200، و0، و-1.', 'The limits: 199.99 or 199, 200, 0 and -1.'), B('`with pytest.raises(ValueError):` ثم `shipping(-1)` في داخلها.', '`with pytest.raises(ValueError):`, and `shipping(-1)` inside it.')],
      'import pytest\n\nfrom shop import shipping\n\n\n@pytest.mark.parametrize("total, price", [(0, 25), (50, 25), (199.99, 25), (200, 0), (500, 0)])\ndef test_shipping(total, price):\n    assert shipping(total) == price\n\n\ndef test_a_negative_total_is_refused():\n    with pytest.raises(ValueError):\n        shipping(-1)\n'),
    D(B('`names.py` فيه `initials("sara ali")` تعيد `"S.A."`: أول حرف من كل كلمة كبيراً وبعده نقطة، والمسافات الزائدة لا تضر، والفارغ يعيد `""`. اكتب `test_names.py` بـ `parametrize` (خمس حالات أو أكثر) يكشف كل نسخة مكسورة.', '`names.py` has `initials("sara ali")`, which returns `"S.A."`: the first letter of each word as a capital with a dot after it. Extra spaces do no harm, and an empty text gives `""`. Write `test_names.py` with `parametrize` (five cases or more), so that it catches each broken copy.'),
      'from names import initials\n\n\ndef test_initials():\n    for name, short in [("sara ali", "S.A.")]:\n        assert initials(name) == short\n',
      mut('names', 'def initials(name):\n    return "".join(word[0].upper() + "." for word in name.split())\n',
        [['the letters stay small', '.upper()', ''], ['two spaces break it', 'name.split()', '(name.split(" ") if name else [])'], ['only two words count', 'name.split()', 'name.split()[:2]'], ['the last dot is missing', '"".join(word[0].upper() + "." for word in name.split())', '".".join(word[0].upper() for word in name.split())'], ['one word gives nothing', 'in name.split()', 'in (name.split() if len(name.split()) > 1 else [])']],
        'assert "parametrize" in text, "write the cases with parametrize"\nassert int(said.split(" passed")[0].split()[-1]) >= 5, "five cases or more"'),
      [B('`@pytest.mark.parametrize("name, short", [("sara ali", "S.A."), ...])`', '`@pytest.mark.parametrize("name, short", [("sara ali", "S.A."), ...])`'), B('كلمة واحدة، وثلاث كلمات، ومسافات في أوله ووسطه، ونص فارغ.', 'One word, three words, spaces at the start and in the middle, and an empty text.')],
      'import pytest\n\nfrom names import initials\n\n\n@pytest.mark.parametrize("name, short", [\n    ("sara ali", "S.A."),\n    ("Omar", "O."),\n    ("huda bint khalid", "H.B.K."),\n    ("  sara   ali ", "S.A."),\n    ("", ""),\n])\ndef test_initials(name, short):\n    assert initials(name) == short\n'),
    D(B('`bank.py` فيه `withdraw(balance, amount)`: تعيد الباقي، وترفع `ValueError` فيها كلمة `positive` إن كان المبلغ صفراً أو أقل، و`NotEnough` (في `bank` أيضاً، وفيها `missing`) إن زاد عن الرصيد. وسحب الرصيد كله مسموح. اختبر كل ذلك. وإحدى النسخ المكسورة ترفع خطأً من نوع آخر.', '`bank.py` has `withdraw(balance, amount)`: it returns what is left, raises a `ValueError` with the word `positive` if the amount is zero or less, and a `NotEnough` (also in `bank`, with a `missing`) if it is more than the balance. Taking out the whole balance is allowed. Test all of that. One of the broken copies raises an error of another type.'),
      'import pytest\n\nfrom bank import NotEnough, withdraw\n\n\ndef test_errors():\n    with pytest.raises(Exception):\n        withdraw(100, 0)\n        withdraw(100, 500)\n',
      mut('bank', 'class NotEnough(Exception):\n    def __init__(self, missing):\n        super().__init__(f"{missing} missing")\n        self.missing = missing\n\n\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError("the amount must be positive")\n    if amount > balance:\n        raise NotEnough(amount - balance)\n    return balance - amount\n',
        [['zero is taken', 'amount <= 0', 'amount < 0'], ['a spelling mistake raises a NameError', 'raise ValueError("the amount must be positive")', 'raise ValueEror("the amount must be positive")'], ['the message says something else', 'must be positive', 'is wrong'], ['the whole balance is refused', 'amount > balance', 'amount >= balance'], ['nothing is missing', 'raise NotEnough(amount - balance)', 'raise NotEnough(0)'], ['too much is let through', 'if amount > balance', 'if amount > balance * 1000'], ['the balance grows', 'return balance - amount', 'return balance + amount']]),
      [B('لكل خطأ `with` خاصة به، وسطر واحد في داخلها.', 'Each error has a `with` of its own, with one line inside it.'), B('`match="positive"`، و`as caught` ثم `caught.value.missing == 50`.', '`match="positive"`, and `as caught` with `caught.value.missing == 50`.')],
      'import pytest\n\nfrom bank import NotEnough, withdraw\n\n\ndef test_what_is_left():\n    assert withdraw(100, 30) == 70\n    assert withdraw(100, 100) == 0\n\n\n@pytest.mark.parametrize("amount", [0, -5])\ndef test_the_amount_is_positive(amount):\n    with pytest.raises(ValueError, match="positive"):\n        withdraw(100, amount)\n\n\ndef test_more_than_the_balance():\n    with pytest.raises(NotEnough) as caught:\n        withdraw(100, 150)\n    assert caught.value.missing == 50\n'),
    D(B('هذه الاختبارات خضراء، ولا تختبر شيئاً. أصلحها كلها دون أن تحذف حالة. `cart.py` فيه `total(lines)` مجموع السعر × الكمية لأزواج `(price, quantity)`، و`cheapest(lines)` أقل سعر، أو `ValueError` لقائمة فارغة.', 'These tests are green, and test nothing. Repair them all, without removing a case. `cart.py` has `total(lines)`, the sum of price × quantity for pairs `(price, quantity)`, and `cheapest(lines)`, the lowest price, or a `ValueError` for an empty list.'),
      'from cart import cheapest, total\n\n\ndef test_total():\n    assert (total([(5, 2), (12, 1)]) == 22, "wrong total")\n\n\ndef test_an_empty_cart_is_zero():\n    return total([]) == 0\n\n\ndef check_cheapest():\n    assert cheapest([(5, 2), (3, 1), (12, 1)]) == 3\n\n\ndef test_cheapest_of_nothing():\n    try:\n        cheapest([])\n    except Exception:\n        pass\n',
      mut('cart', 'def total(lines):\n    return sum(price * quantity for price, quantity in lines)\n\n\ndef cheapest(lines):\n    if not lines:\n        raise ValueError("the cart is empty")\n    return min(price for price, _ in lines)\n',
        [['the quantity is left out', 'price * quantity', 'price'], ['an empty cart gives None', 'return sum(price * quantity for price, quantity in lines)', 'return sum(price * quantity for price, quantity in lines) if lines else None'], ['the dearest comes back', 'min(', 'max('], ['the first comes back', 'min(price for price, _ in lines)', 'lines[0][0]'], ['nothing is raised', 'raise ValueError("the cart is empty")', 'return 0'], ['another error is raised', 'raise ValueError("the cart is empty")', 'raise KeyError("cart")']]),
      [B('احذف الأقواس حول `assert (...)`، واجعل `return` كلمة `assert`، وابدأ الاسم بـ `test_`.', 'Take away the brackets around `assert (...)`, turn the `return` into an `assert`, and start the name with `test_`.'), B('الرابع يحتاج إلى `pytest.raises(ValueError)`. والأرقام المتوقعة كلها صحيحة، فلا تغيرها.', 'The fourth needs `pytest.raises(ValueError)`. The expected numbers are all right, so do not change them.')],
      'import pytest\n\nfrom cart import cheapest, total\n\n\ndef test_total():\n    assert total([(5, 2), (12, 1)]) == 22\n\n\ndef test_an_empty_cart_is_zero():\n    assert total([]) == 0\n\n\ndef test_cheapest():\n    assert cheapest([(5, 2), (3, 1), (12, 1)]) == 3\n\n\ndef test_cheapest_of_nothing():\n    with pytest.raises(ValueError):\n        cheapest([])\n'),
    D(B('الآن بالعكس: الاختبارات مكتوبة، واكتب أنت `split_bill(total, people)` بالهللة لتمر. تعيد قائمة بعدد الأشخاص، ومجموعها `total` بالضبط، والفرق بين أكبر حصة وأصغرها هللة واحدة على الأكثر، والأكبر أولاً.', 'Now the other way round: the tests are written, and you write `split_bill(total, people)`, in halalas, so that they pass. It returns a list with one share for each person, the sum is exactly `total`, the largest and the smallest differ by one halala at most, and the larger ones come first.'),
      'import pytest\n\n\ndef split_bill(total, people):\n    return [round(total / people)] * people\n\n\n@pytest.mark.parametrize("total, people, shares", [(900, 3, [300, 300, 300]), (1000, 3, [334, 333, 333]), (2, 3, [1, 1, 0]), (0, 2, [0, 0])])\ndef test_shares(total, people, shares):\n    assert split_bill(total, people) == shares\n\n\n@pytest.mark.parametrize("total, people", [(100, 0), (100, -1), (-1, 2)])\ndef test_what_cannot_be_split(total, people):\n    with pytest.raises(ValueError):\n        split_bill(total, people)\n',
      { test: 'for t, p, s in ((900, 3, [300] * 3), (1000, 3, [334, 333, 333]), (2, 3, [1, 1, 0]), (0, 2, [0, 0]), (10001, 7, [1429] * 5 + [1428] * 2), (10**18 + 1, 2, [5 * 10**17 + 1, 5 * 10**17])):\n    assert split_bill(t, p) == s, (t, p, split_bill(t, p))\nfor t, p in ((100, 0), (100, -1), (-1, 2)):\n    try:\n        split_bill(t, p)\n        ok = False\n    except ValueError:\n        ok = True\n    assert ok, (t, p)' },
      [B('`share, rest = divmod(total, people)`', '`share, rest = divmod(total, people)`'), B('أول `rest` من الأشخاص يدفعون `share + 1`. والقسمة العادية `/` تخطئ مع الأرقام الكبيرة.', 'The first `rest` people pay `share + 1`. A plain `/` goes wrong with large numbers.')],
      'import pytest\n\n\ndef split_bill(total, people):\n    if people < 1 or total < 0:\n        raise ValueError("one person or more, and a total from zero")\n    share, rest = divmod(total, people)\n    return [share + 1] * rest + [share] * (people - rest)\n\n\n@pytest.mark.parametrize("total, people, shares", [(900, 3, [300, 300, 300]), (1000, 3, [334, 333, 333]), (2, 3, [1, 1, 0]), (0, 2, [0, 0])])\ndef test_shares(total, people, shares):\n    assert split_bill(total, people) == shares\n\n\n@pytest.mark.parametrize("total, people", [(100, 0), (100, -1), (-1, 2)])\ndef test_what_cannot_be_split(total, people):\n    with pytest.raises(ValueError):\n        split_bill(total, people)\n')
  ],
  code: [
    C(B('إعداد pytest في `pyproject.toml`', 'The pytest settings in `pyproject.toml`'), `[tool.pytest]                      # pytest 9 or newer; before it: [tool.pytest.ini_options]
minversion = "9.0"
testpaths = ["tests"]              # look only here
pythonpath = ["."]                 # so that tests/test_shop.py can import shop
addopts = ["-ra"]                  # at the end: why was each test skipped or failed?
strict = true                      # a marker with a spelling mistake is an error
markers = ["slow: takes more than a second"]

# shop/
#   pyproject.toml
#   shop.py
#   tests/
#     test_shop.py
#
# python -m pytest                 all
# python -m pytest -m "not slow"   without those that have @pytest.mark.slow`, { show: 1 }),
    C(B('كل خطأ أصلحته له اختبار باسمه', 'Each mistake that you repaired has a test with its story'), `from datetime import date
import pytest

def month_end(day):
    """The last day of the month of \`day\`."""
    following = date(day.year + day.month // 12, day.month % 12 + 1, 1)
    return date.fromordinal(following.toordinal() - 1)

@pytest.mark.parametrize("day, end", [
    (date(2027, 1, 15), date(2027, 1, 31)),
    (date(2027, 4, 30), date(2027, 4, 30)),
    pytest.param(date(2028, 2, 1), date(2028, 2, 29), id="a leap year"),
    pytest.param(date(2026, 12, 3), date(2026, 12, 31), id="December: the report of 2026-12-31 stopped with 'month must be in 1..12'"),
])
def test_month_end(day, end):
    assert month_end(day) == end

pytest.main(["-v", "--no-header", __file__])`)
  ],
  words: [
    W('test suite', 'كل اختبارات المشروع معاً', 'all the tests of a project together', 'The test suite runs in two seconds.'),
    W('to pass', 'ينجح (الاختبار)', 'to end with the result that was expected', 'All of the tests pass.'),
    W('parametrize', 'تشغيل اختبار واحد على حالات كثيرة', 'to run one test on many cases', 'We parametrize the test with ten phone numbers.'),
    W('regression', 'خطأ عاد بعد أن كان الشيء يعمل', 'something that worked before and is broken now', 'This test stops a regression.'),
    W('approximately', 'تقريباً', 'near, and not exactly', 'The two rates are approximately equal.'),
    W('to swallow', 'يبتلع (الخطأ)', 'to catch an error and say nothing', 'The except line swallows the failure.')
  ],
  read: [
    R('pytest: Get Started', 'https://docs.pytest.org/en/stable/getting-started.html', 'اقرأه حتى Group multiple tests in a class.', 'Read it up to Group multiple tests in a class.'),
    R('pytest: How to parametrize', 'https://docs.pytest.org/en/stable/how-to/parametrize.html', 'أول الصفحة يكفي.', 'The first part of the page is enough.')
  ],
  challenge: B('اختر أهم دالة في مشروع كتبته هذا الشهر، واكتب لها اختبارات، ثم اطلب من زميل أن يكسرها سراً في مكان واحد. كم مرة من خمس كشفتها اختباراتك؟',
    'Choose the most important function of a project from this month, and write tests for it. Then ask a colleague to break it in secret, in one place. How many times out of five did your tests catch it?'),
  quiz: [
    Q(B('pytest يقول `no tests ran`، وفي `test_shop.py` دالة فيها `assert`. ما السبب الأقرب؟', 'pytest says `no tests ran`, and `test_shop.py` has a function with an `assert`. What is the most likely reason?'), [B('اسم الدالة لا يبدأ بـ `test`', 'The function’s name does not start with `test`'), B('الدالة ليس فيها `return`', 'The function has no `return`'), B('الملف ليس في مجلد `tests`', 'The file is not in a folder with the name `tests`'), B('كل الاختبارات نجحت', 'All of the tests passed')], B('الاسم هو ما يجده به. والمجلد عادة حسنة، لا شرط.', 'It finds them by the name. The folder is a good habit, and not a condition.')),
    Q(B('لماذا جدول `parametrize` خير من حلقة `for` داخل اختبار؟', 'Why is a `parametrize` table better than a `for` loop inside a test?'), [B('كل حالة تعمل ولو فشلت التي قبلها', 'Each case runs, even if the one before it failed'), B('يعمل أسرع بكثير من أي حلقة', 'It runs much faster than any loop that you could write'), B('لا يحتاج إلى كتابة `assert`', 'It needs no `assert`'), B('يصنع الحالات وحده', 'It makes up the cases by itself')], B('والحلقة تقف عند أول خطأ، فتصلحه ثم تكتشف الثاني، ثم الثالث.', 'A loop stops at the first mistake. You repair it, find the second, and then the third.')),
    Q(B('`assert (total == 115, "wrong")`. متى يفشل؟', '`assert (total == 115, "wrong")`. When does it fail?'), [B('أبداً', 'Never'), B('حين لا يكون 115', 'When it is not 115'), B('دائماً', 'Always'), B('حين يكون `total` صفراً', 'When `total` is zero')], B('الأقواس تصنع زوجاً، والزوج غير الفارغ صحيح دائماً. وبايثون تنبهك بـ `SyntaxWarning`.', 'The brackets make a tuple, and a tuple that is not empty is always true. Python warns you with a `SyntaxWarning`.')),
    Q(B('الدالة المختبرة ترفع `NameError` بسبب خطأ إملائي. أي اختبار يكشف ذلك؟', 'The function under test raises a `NameError`, because of a spelling mistake. Which test catches that?'), ['`pytest.raises(ValueError)`', '`pytest.raises(Exception)`', '`pytest.raises(NameError)`', '`try: ... except: pass`'], B('النوع بالضبط: `NameError` ليست `ValueError`، فيفشل الاختبار. أما `Exception` فتقبلها.', 'The exact type: a `NameError` is no `ValueError`, so the test fails. `Exception` takes it.')),
    Q(B('كيف تقارن مبلغاً في اختبار؟', 'How do you compare an amount of money in a test?'), ['`== Decimal("17.25")`', '`== pytest.approx(17.25)`', '`== round(total, 1)`', '`> 17`'], B('المال دقيق: هللة ناقصة خطأ. و`approx` للقياسات والنسب.', 'Money is exact: a missing halala is a mistake. `approx` is for measurements and rates.')),
    Q(B('كسرت `>=` إلى `>` وبقيت كل الاختبارات خضراء. ماذا تعلمت؟', 'You broke a `>=` into a `>`, and all of the tests stayed green. What did you learn?'), [B('لا اختبار عند الحد نفسه', 'No test is at the limit itself'), B('العلامتان متساويتان في العمل', 'The two signs do the same'), B('pytest يحتاج إلى تحديث', 'pytest needs an update'), B('الكود لا يُستعمل أصلاً', 'The code is not used at all')], B('أضف سطراً للقيمة 200 نفسها، وشاهده يفشل، ثم أعد العلامة.', 'Add a line for the value 200 itself, see it fail, and then put the sign back.')),
    T(B('أي خيار لـ pytest يشغل ما فشل في المرة الماضية فقط؟', 'Which option of pytest runs only what failed the last time?'), ['--lf', '--last-failed', 'pytest --lf', 'python -m pytest --lf'], B('تصلح وتعيد في ثانية، ثم تشغل الكل مرة أخيرة.', 'You repair and repeat within a second, and then run all of them one last time.')),
    T(B('أكمل: `with pytest.raises(ValueError, ____="positive"):` لتفحص الرسالة أيضاً.', 'Complete it, so that the message is checked too: `with pytest.raises(ValueError, ____="positive"):`'), ['match', 'match='], B('نمط يُبحث عنه في نص الخطأ. وكلمة واحدة تكفي، فلا ينكسر مع كل تعديل في الجملة.', 'It is a pattern that is searched for in the text of the error. One word is enough, so it does not break with each change to the sentence.')),
    O(B('رتّب إصلاح خطأ أبلغك به عميل.', 'Put in order the repair of a mistake that a customer told you about.'), [B('تعيد الخطأ على جهازك', 'Make the mistake happen on your computer'), B('تكتب اختباراً له', 'Write a test for it'), B('تراه يفشل', 'See it fail'), B('تصلح الكود', 'Repair the code'), B('تراه ينجح', 'See it pass'), B('تشغل كل الاختبارات', 'Run all of the tests')], B('رأيته يفشل ثم ينجح، فأنت تعرف أن الإصلاح هو السبب. وآخر خطوة: هل كسرت شيئاً آخر؟', 'You saw it fail and then pass, so you know that the repair is the reason. The last step: did you break anything else?'))
  ]
};
