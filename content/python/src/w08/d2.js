// Python week 8, day 2 — raise, useful messages, own error types, raise ... from, LBYL and EAFP, failing early. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('`raise` وأخطاؤك أنت', '`raise` and errors of your own'),
  goal: B('ترفع خطأً واضحاً حين لا تستطيع دالتك أن تعمل، وتصنع نوع خطأ باسم مشكلتك، وتحفظ السبب الأصلي، وتكتب رسالة تحل المشكلة.',
    'Raise a clear error when your function cannot do its work, make an error type named after your problem, keep the original cause, and write messages that solve the problem.'),
  learn: [
    L(B('ارفع الخطأ ولا تطبعه', 'Raise the error, do not print it'),
      B('دالة وصلتها كمية سالبة. إذا طبعت رسالة وأعادت `None` أكمل البرنامج بقيمة خاطئة. وإذا كتبت `raise ValueError("...")` توقفت الدالة فوراً، ووصل الخطأ إلى من استدعاها، وهو يقرر: يتوقف، أو يسأل من جديد، أو يتجاوز السطر.\n\nاختر النوع من الموجود:\n\n- `ValueError`: النوع صحيح والقيمة لا تصلح (كمية -3).\n- `TypeError`: النوع نفسه خطأ (نص بدلاً من قائمة).\n- `KeyError` و`LookupError`: شيء غير موجود.',
        'A function received a negative quantity. If it prints a message and returns `None`, the program goes on with a wrong value. If you write `raise ValueError("...")`, the function stops at once and the error reaches the caller, who decides: stop, ask again, or skip the line.\n\nChoose the type from those that exist:\n\n- `ValueError`: the type is right and the value does not work (a quantity of -3).\n- `TypeError`: the type itself is wrong (a text in place of a list).\n- `KeyError` and `LookupError`: something is not there.'),
      `def add_item(cart: dict, name: str, qty: int) -> None:
    """Add to the cart, or raise ValueError."""
    if not name.strip():
        raise ValueError("the item name is empty")
    if qty <= 0:
        raise ValueError(f"the quantity must be above zero, got {qty}")
    cart[name] = cart.get(name, 0) + qty

cart = {}
for name, qty in [("pen", 2), ("", 1), ("bag", -3)]:
    try:
        add_item(cart, name, qty)
    except ValueError as e:
        print("not added:", e)
print(cart)`, null, { run: 1 }),
    L(B('الرسالة الجيدة', 'A good message'),
      B('`"invalid input"` لا تساعد أحداً. الرسالة الجيدة فيها ثلاثة أشياء:\n\n1. **ما المطلوب:** `the date must look like 2026-01-20`.\n2. **ما وصل فعلاً:** `got \'20/1/2026\'`. استعمل `!r` فتظهر علامتا الاقتباس والمسافات المخفية.\n3. **أين:** رقم السطر أو اسم الملف أو رقم الطلب.\n\nولا تضع فيها كلمة مرور ولا مفتاحاً ولا بيانات شخصية كاملة، فالرسائل تصل إلى السجلات.\n\nوافحص المدخلات **في أول الدالة** قبل أي عمل. الخطأ الذي يظهر قرب سببه يُصلح في دقيقة.',
        '`"invalid input"` helps nobody. A good message holds three things:\n\n1. **What is wanted:** `the date must look like 2026-01-20`.\n2. **What really came:** `got \'20/1/2026\'`. Use `!r`, so that the quotes and hidden spaces show.\n3. **Where:** the line number, the file name or the order number.\n\nPut no password, key or full personal data in it, because messages end up in logs.\n\nAnd check the inputs **at the start of the function**, before any work. An error that shows near its cause is repaired in a minute.'),
      `def refund(order_id: int, amount: float, paid: float) -> float:
    if amount <= 0:
        raise ValueError(f"order {order_id}: the refund must be above zero, got {amount}")
    if amount > paid:
        raise ValueError(f"order {order_id}: refund {amount} is more than the {paid} paid")
    return round(paid - amount, 2)

print(refund(1001, 20, 100))
city = "Riyadh "
print(f"unknown city {city}", "|", f"unknown city {city!r}")     # which one shows the space?
refund(1002, 150, 100)`, null, { run: 1, err: 1 }),
    L(B('نوع خطأ يحمل اسم مشكلتك', 'An error type with the name of your problem'),
      B('سطر واحد يصنع نوعاً جديداً: `class OutOfStock(Exception): pass`. ستتعلم `class` في الأسبوع 17، ويكفيك الآن هذا الشكل.\n\nالفائدة أن من يستعمل كودك يمسك مشكلتك وحدها، ولا يخلطها بـ `ValueError` جاءت من مكان آخر.\n\nوللمشروع اصنع عائلة: `ShopError` أماً، و`OutOfStock` و`UnknownItem` منها. من يريد التفصيل يمسك الأخص، ومن يريد أي مشكلة في المتجر يمسك الأم.\n\nلا تصنع نوعاً لكل رسالة. اصنعه حين يكون **العلاج** مختلفاً.',
        'One line makes a new type: `class OutOfStock(Exception): pass`. You learn `class` in week 17; for now this shape is enough.\n\nThe gain is that whoever uses your code catches your problem alone and does not mix it up with a `ValueError` from somewhere else.\n\nFor a project make a family: `ShopError` as the mother, with `OutOfStock` and `UnknownItem` from it. Those who want detail catch the specific one, and those who want any shop problem catch the mother.\n\nDo not make a type for each message. Make one when the **cure** is different.'),
      `class ShopError(Exception):
    """Any problem of the shop."""

class UnknownItem(ShopError):
    pass

class OutOfStock(ShopError):
    pass

stock = {"pen": 3, "bag": 0}

def take(item: str, qty: int) -> None:
    if item not in stock:
        raise UnknownItem(item)
    if stock[item] < qty:
        raise OutOfStock(f"{item}: wanted {qty}, left {stock[item]}")
    stock[item] -= qty

for item, qty in [("pen", 2), ("bag", 1), ("cup", 1)]:
    try:
        take(item, qty)
        print(item, "ok")
    except OutOfStock as e:
        print("order more ->", e)          # a cure of its own
    except ShopError as e:
        print("ask the customer ->", type(e).__name__, e)`, null, { run: 1 }),
    L(B('`raise ... from e`: لا تفقد السبب', '`raise ... from e`: do not lose the cause'),
      B('`KeyError: \'PORT\'` لا يفهمه من يشغّل البرنامج. فتمسكه وترفع خطأً أوضح. إذا كتبت `from e` احتفظت بايثون بالأصلي، وعرضت الاثنين وبينهما: `The above exception was the direct cause of the following exception`.\n\nالمستخدم يقرأ السطر الأخير، والمبرمج يقرأ الكل.\n\nو`raise` وحدها داخل `except` ترفع الخطأ نفسه من جديد. تستعملها حين تريد أن تسجل شيئاً ثم تترك الخطأ يكمل طريقه.\n\nو`from None` تخفي الأصلي عن قصد، حين لا يفيد أحداً.',
        '`KeyError: \'PORT\'` means nothing to whoever runs the program. So you catch it and raise a clearer error. With `from e`, Python keeps the original and shows both, with this between them: `The above exception was the direct cause of the following exception`.\n\nThe user reads the last line, and the programmer reads it all.\n\n`raise` alone inside an `except` raises the same error again. Use it when you want to record something and then let the error go on its way.\n\n`from None` hides the original on purpose, when it helps nobody.'),
      `class ConfigError(Exception):
    pass

def read_port(settings: dict) -> int:
    try:
        return int(settings["PORT"])
    except KeyError as e:
        raise ConfigError("add PORT to the .env file") from e
    except ValueError as e:
        raise ConfigError(f"PORT must be a whole number, got {settings['PORT']!r}") from e

print(read_port({"PORT": "8000"}))
try:
    read_port({})
except ConfigError as e:
    print("message:", e)
    print("cause  :", repr(e.__cause__))
read_port({"PORT": "80a"})`, null, { run: 1, err: 1 }),
    L(B('اسأل أولاً، أم جرّب؟', 'Ask first, or try?'),
      B('أسلوبان لهما اسمان في وثائق بايثون:\n\n- **LBYL** (انظر قبل أن تقفز): `if key in d: x = d[key]`.\n- **EAFP** (طلب العذر أسهل من طلب الإذن): `try: x = d[key]` ثم `except KeyError`.\n\nمتى تختار `try`؟ حين يتغير الوضع بين السؤال والعمل: تفحص أن الملف موجود، فيحذفه برنامج آخر قبل أن تفتحه. وحين يكون الفحص أصعب من التجربة، مثل «هل هذا النص عدد؟».\n\nومتى تختار `if`؟ حين يكون الفحص بسيطاً والحالة عادية ومتكررة. وفي القواميس `get` أقصر من الاثنين.',
        'Two styles have names in the Python documentation:\n\n- **LBYL** (look before you leap): `if key in d: x = d[key]`.\n- **EAFP** (easier to ask for forgiveness than permission): `try: x = d[key]`, then `except KeyError`.\n\nWhen do you choose `try`? When things may change between the question and the action: you check that a file exists, and another program deletes it before you open it. And when checking is harder than trying, as in “is this text a number?”.\n\nWhen do you choose `if`? When the check is simple and the case is normal and frequent. For dictionaries, `get` is shorter than both.'),
      `def number_lbyl(text):
    cleaned = text.strip()
    if cleaned.replace(".", "", 1).isdecimal():
        return float(cleaned)
    return None

def number_eafp(text):
    try:
        return float(text)
    except ValueError:
        return None

for text in ["4.5", "-3", "1e3", "abc"]:
    print(f"{text!r:<7} look: {number_lbyl(text)}   try: {number_eafp(text)}")
print(number_eafp("nan"))              # float accepts this word too: check the range after`, null, { run: 1 })
  ],
  practice: [
    P('خذ دالة تطبع رسالة خطأ وتعيد `None`، واجعلها ترفع `ValueError`. ثم أمسكه في المكان الذي يستدعيها.', 'Take a function that prints an error message and returns `None`, and make it raise a `ValueError`. Then catch it where it is called.', 'الطباعة انتقلت إلى `main`، والدالة أصبحت سهلة الاختبار.', 'The printing moved to `main`, and the function became easy to test.'),
    P('أعد كتابة ثلاث رسائل خطأ عندك بالأجزاء الثلاثة: المطلوب، وما وصل، وأين.', 'Rewrite three of your error messages with the three parts: what is wanted, what came, and where.', 'جرّبها على شخص آخر: هل عرف ما يفعل؟', 'Try them on another person: did they know what to do?'),
    P('اصنع عائلة أخطاء لمشروع المصروفات: `ExpenseError` و`BadDate` و`BadAmount`.', 'Make an error family for the expense project: `ExpenseError`, `BadDate` and `BadAmount`.', '`main` تمسك `ExpenseError` وحدها وتطبع رسالتها.', '`main` catches only `ExpenseError` and prints its message.'),
    P('ارفع خطأً بـ `from e` ثم بدونها، وقارن ما يُطبع.', 'Raise an error with `from e`, then without it, and compare what is printed.', 'بدونها تقول: `During handling of the above exception, another exception occurred`، كأن الثاني حدث بالصدفة.', 'Without it, it says `During handling of the above exception, another exception occurred`, as if the second came by accident.'),
    P('اكتب `raise` وحدها داخل `except` بعد سطر طباعة. من يمسك الخطأ الآن؟', 'Write `raise` alone inside an `except`, after a print. Who catches the error now?', 'أول `except` مناسب عند من استدعى الدالة، وإلا توقف البرنامج.', 'The first `except` that fits at the caller; if there is none, the program stops.'),
    P('اكتب الفحص نفسه بالأسلوبين لمفتاح قد لا يكون في قاموس، ثم بـ `get`.', 'Write the same check in both styles for a key that may be missing from a dictionary, then with `get`.', '`get` تفوز هنا بالوضوح.', '`get` wins here for clearness.')
  ],
  drills: [
    D(B('اكتب `set_age(age)` تعيد العمر، وترفع `ValueError` إذا كان أقل من 0 أو أكبر من 120، وفي الرسالة القيمة التي وصلت.', 'Write `set_age(age)` that returns the age and raises a `ValueError` if it is below 0 or above 120, with the received value in the message.'),
      'def set_age(age):\n    return age\n', { test: 'assert set_age(0) == 0 and set_age(120) == 120\nfor bad in (-1, 121):\n    try:\n        set_age(bad)\n    except ValueError as e:\n        assert str(bad) in str(e), "put the value in the message"\n    else:\n        raise AssertionError(str(bad) + " must raise ValueError")' },
      [B('`if not 0 <= age <= 120:`', '`if not 0 <= age <= 120:`'), B('`raise ValueError(f"... got {age}")`', '`raise ValueError(f"... got {age}")`')],
      'def set_age(age):\n    if not 0 <= age <= 120:\n        raise ValueError(f"the age must be from 0 to 120, got {age}")\n    return age\n'),
    D(B('اصنع `PaymentError` من `Exception`، و`CardExpired` من `PaymentError`، ثم اجعل `pay(month)` ترفع `CardExpired` إذا كان الشهر أقل من 6.', 'Make `PaymentError` from `Exception` and `CardExpired` from `PaymentError`, then make `pay(month)` raise `CardExpired` when the month is below 6.'),
      'def pay(month):\n    return "paid"\n', { test: 'assert issubclass(CardExpired, PaymentError) and issubclass(PaymentError, Exception)\nassert pay(6) == "paid"\ntry:\n    pay(5)\nexcept PaymentError as e:\n    assert type(e) is CardExpired\nelse:\n    raise AssertionError("month 5 must raise")' },
      [B('الاسم بين القوسين هو الأم.', 'The name in the brackets is the mother.'), B('`class CardExpired(PaymentError): pass`', '`class CardExpired(PaymentError): pass`')],
      'class PaymentError(Exception):\n    pass\n\nclass CardExpired(PaymentError):\n    pass\n\ndef pay(month):\n    if month < 6:\n        raise CardExpired(f"the card ended in month {month}")\n    return "paid"\n'),
    D(B('اجعل `load_rate(text)` ترفع `RuntimeError` فيها كلمة `rate` إذا لم يكن النص عدداً، مع حفظ الخطأ الأصلي سبباً.', 'Make `load_rate(text)` raise a `RuntimeError` holding the word `rate` when the text is not a number, keeping the original error as its cause.'),
      'def load_rate(text):\n    return float(text)\n', { test: 'assert load_rate("3.75") == 3.75\ntry:\n    load_rate("x")\nexcept RuntimeError as e:\n    assert "rate" in str(e)\n    assert isinstance(e.__cause__, ValueError), "keep the cause with: from e"\nelse:\n    raise AssertionError("it must raise RuntimeError")' },
      [B('أمسك `ValueError as e` ثم ارفع الآخر.', 'Catch `ValueError as e`, then raise the other one.'), B('`raise RuntimeError(...) from e`', '`raise RuntimeError(...) from e`')],
      'def load_rate(text):\n    try:\n        return float(text)\n    except ValueError as e:\n        raise RuntimeError(f"bad exchange rate {text!r}") from e\n'),
    D(B('اكتب `place(orders)`: استدعِ `check(order)` لكل طلب، وأعد `(المقبولة، رسائل المرفوضة)`.', 'Write `place(orders)`: call `check(order)` for each order and return `(the accepted ones, the messages of the refused)`.'),
      'def check(order):\n    if order["qty"] < 1:\n        raise ValueError(f"order {order[\'id\']}: bad quantity {order[\'qty\']}")\n\ndef place(orders):\n    return orders, []\n', { test: 'ok, bad = place([{"id": 1, "qty": 2}, {"id": 2, "qty": 0}, {"id": 3, "qty": 1}])\nassert [o["id"] for o in ok] == [1, 3], str(ok)\nassert bad == ["order 2: bad quantity 0"], str(bad)' },
      [B('`try` داخل الحلقة، والإضافة إلى المقبولة في `else`.', 'The `try` goes inside the loop, and adding to the accepted goes in `else`.'), B('`bad.append(str(e))`', '`bad.append(str(e))`')],
      'def check(order):\n    if order["qty"] < 1:\n        raise ValueError(f"order {order[\'id\']}: bad quantity {order[\'qty\']}")\n\ndef place(orders):\n    ok, bad = [], []\n    for order in orders:\n        try:\n            check(order)\n        except ValueError as e:\n            bad.append(str(e))\n        else:\n            ok.append(order)\n    return ok, bad\n'),
    D(B('أكمل `transfer`: افحص كل شيء قبل أن تغيّر أي رصيد، فلا يبقى نصف التحويل إذا حدث خطأ.', 'Complete `transfer`: check everything before changing any balance, so that no half transfer remains when there is an error.'),
      'def transfer(accounts, source, target, amount):\n    accounts[source] -= amount\n    accounts[target] += amount\n', { test: 'a = {"x": 100, "y": 0}\ntransfer(a, "x", "y", 30)\nassert a == {"x": 70, "y": 30}\nfor args in [("x", "z", 10), ("x", "y", 500), ("x", "y", -5), ("q", "y", 5)]:\n    try:\n        transfer(a, *args)\n    except (ValueError, KeyError):\n        pass\n    else:\n        raise AssertionError(str(args) + " must raise")\n    assert a == {"x": 70, "y": 30}, "a balance changed after a refused transfer: " + str(a)' },
      [B('ثلاثة فحوص في أول الدالة: الحسابان، والمبلغ، والرصيد.', 'Three checks at the start: the accounts, the amount and the balance.'), B('التغيير في آخر سطرين فقط.', 'The change is only in the last two lines.')],
      'def transfer(accounts, source, target, amount):\n    for name in (source, target):\n        if name not in accounts:\n            raise KeyError(f"no account {name!r}")\n    if amount <= 0:\n        raise ValueError(f"the amount must be above zero, got {amount}")\n    if accounts[source] < amount:\n        raise ValueError(f"{source} has only {accounts[source]}")\n    accounts[source] -= amount\n    accounts[target] += amount\n')
  ],
  code: [
    C(B('كل الأخطاء مرة واحدة، وليس واحداً كل مرة', 'All the mistakes at once, not one at a time'),
      `def check_customer(form: dict) -> None:
    """Raise one ValueError that lists every problem of the form."""
    problems = []
    if not form.get("name", "").strip():
        problems.append("the name is empty")
    phone = form.get("phone", "")
    if len(phone) != 10 or not phone.startswith("05"):
        problems.append(f"the phone must look like 05XXXXXXXX, got {phone!r}")
    if "@" not in form.get("email", ""):
        problems.append("the email has no @")
    if problems:
        raise ValueError("; ".join(problems))

for form in [
    {"name": "Sara", "phone": "0501234567", "email": "sara@example.com"},
    {"name": " ", "phone": "123"},
]:
    try:
        check_customer(form)
        print("saved", form["name"])
    except ValueError as e:
        print("not saved:", e)`),
    C(B('سجّل ثم اترك الخطأ يكمل', 'Record, then let the error go on'),
      `events = []

def save(row):
    if row["amount"] < 0:
        raise ValueError(f"negative amount in {row}")

def import_rows(rows):
    for number, row in enumerate(rows, 1):
        try:
            save(row)
        except ValueError:
            events.append(f"stopped at row {number}")
            raise                       # the same error, with its full story

try:
    import_rows([{"amount": 5}, {"amount": -2}, {"amount": 9}])
except ValueError as e:
    print("import failed:", e)
print(events)`)
  ],
  words: [
    W('raise', 'يرفع خطأً ويوقف الدالة', 'raises an error and stops the function', 'raise ValueError("...")'),
    W('custom exception', 'نوع خطأ تصنعه لمشكلتك', 'an error type that you make for your problem', 'class OutOfStock(ShopError)'),
    W('exception chaining', 'ربط الخطأ الجديد بسببه الأصلي', 'joining a new error to its original cause', 'raise ConfigError(...) from e'),
    W('EAFP', 'جرّب، ثم عالج الخطأ إذا حدث', 'try it, and handle the error if it comes', 'try: d[key]'),
    W('LBYL', 'افحص أولاً ثم افعل', 'check first, then act', 'if key in d:'),
    W('error message', 'نص يقول ما المطلوب وما وصل', 'a text that says what was wanted and what came', 'got -3, must be above zero')
  ],
  read: [
    R('Python Tutorial: Raising Exceptions', 'https://docs.python.org/3/tutorial/errors.html#raising-exceptions', 'الأقسام 8.4 إلى 8.6.', 'Sections 8.4 to 8.6.'),
    R('Python Glossary: EAFP', 'https://docs.python.org/3/glossary.html#term-EAFP', 'التعريف الرسمي للأسلوبين في سطور قليلة.', 'The official definition of both styles in a few lines.')
  ],
  challenge: B('اكتب `validate_order(order)` تجمع كل مشاكل الطلب في قائمة من (الحقل، الرسالة)، وترفع `OrderError` مرة واحدة تحمل القائمة كلها. واكتب ثمانية اختبارات لها.',
    'Write `validate_order(order)` that gathers all the problems of an order into a list of (field, message) and raises one `OrderError` that carries the whole list. Write eight tests for it.'),
  quiz: [
    Q(B('كمية تساوي -3 وصلت إلى دالتك. أي خطأ ترفع؟', 'A quantity of -3 reached your function. Which error do you raise?'), ['ValueError', 'TypeError', 'KeyError', 'NameError'], B('النوع صحيح (عدد)، والقيمة نفسها لا تصلح.', 'The type is right (a number), and only the value does not work.')),
    Q(B('أي رسالة أفضل؟', 'Which message is best?'), ['qty must be above 0, got -3', 'invalid quantity value given', 'ERROR 5: something is wrong', 'please check your input data'], B('تقول المطلوب وما وصل، فيعرف القارئ ماذا يصلح.', 'It says what is wanted and what came, so the reader knows what to repair.')),
    Q(B('ماذا يفيد `from e` في `raise ConfigError("...") from e`؟', 'What does `from e` do in `raise ConfigError("...") from e`?'), [B('يحفظ السبب الأصلي ويعرضه', 'Keeps and shows the original cause'), B('يمنع توقف البرنامج', 'Keeps the program from stopping'), B('يعيد المحاولة مرة أخرى', 'Tries the same thing once again'), B('يرسل الخطأ إلى ملف', 'Sends the error to a log file')], B('تجد الأصلي في `__cause__`، ويظهر فوق الخطأ الجديد.', 'You find the original in `__cause__`, and it shows above the new error.')),
    T(B('الكلمة التي ترفع الخطأ نفسه من جديد داخل `except`:', 'The word that raises the same error again inside an `except`:'), 'raise', B('وحدها في السطر دون اسم. وتبقى قصة الخطأ كاملة.', 'Alone on the line with no name. The full story of the error stays.')),
    Q(B('`OutOfStock` من عائلة `ShopError`. أي سطر يمسكها؟', '`OutOfStock` is of the family of `ShopError`. Which line catches it?'), ['except ShopError:', 'except ValueError:', 'except "OutOfStock":', 'except KeyError:'], B('الأم تمسك كل أبنائها، والاسم يُكتب دون علامتي اقتباس.', 'The mother catches all her children, and the name is written without quotes.')),
    Q(B('متى تصنع نوع خطأ جديداً؟', 'When do you make a new error type?'), [B('حين يكون له علاج مختلف', 'When its cure is different'), B('لكل رسالة خطأ جديدة', 'For each new message'), B('حين يكون الاسم طويلاً', 'When its name is long'), B('في كل ملف مرة واحدة', 'Once in every file')], B('إذا كان من يمسكه سيفعل الشيء نفسه فالنوع الموجود يكفي.', 'If whoever catches it does the same thing anyway, an existing type is enough.')),
    Q(B('أين تضع فحوص المدخلات؟', 'Where do the input checks go?'), [B('في أول الدالة قبل أي عمل', 'At the start, before any work'), B('بعد كل سطر في الدالة', 'After every line of the function'), B('في آخر الدالة قبل الإعادة', 'At the end, before the return'), B('في ملف منفصل دائماً', 'Always in a separate file')], B('لا يبقى عمل نصفه منجز، ويظهر الخطأ قرب سببه.', 'No work stays half done, and the error shows near its cause.')),
    Q(B('لماذا `try: open(...)` أفضل من `if exists(...)` ثم `open`؟', 'Why is `try: open(...)` better than `if exists(...)` and then `open`?'), [B('قد يُحذف الملف بين السطرين', 'The file may vanish in between'), B('لأن `if` لا تعمل مع الملفات', 'Because `if` cannot test files'), B('لأن `open` لا ترفع أخطاء', 'Because `open` raises no errors'), B('لأن `try` تنشئ الملف الناقص', 'Because `try` creates the file')], B('الفحص يصف الماضي. والتجربة وحدها تخبرك بما هو صحيح الآن.', 'A check describes the past. Only trying tells you what is true now.')),
    O(B('رتّب أسطر الدالة التي ترفض بوضوح.', 'Put the lines of a function that refuses clearly in order.'), ['def refund(amount, paid):', '    if amount > paid:', '        raise ValueError(f"{amount} is more than {paid}")', '    return paid - amount'], B('لا تحتاج إلى `else`، لأن `raise` تنهي الدالة.', 'No `else` is needed, because `raise` ends the function.'))
  ]
};
