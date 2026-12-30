// Python week 25, day 1 — closures from the inside: cells, nonlocal, late binding, partial or closure or class, rules as functions.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('دالة تحمل ذاكرتها معها', 'A function that carries its memory'),
  goal: B('تعرف ما الذي تحمله الدالة الداخلية وأين، وتتجنب فخ الحلقة، وتختار بين الدالة المجهزة و`partial` والصنف.',
    'You know what an inner function carries, and where it is kept. You stay out of the trap of the loop, and you choose between a prepared function, `partial` and a class.'),
  learn: [
    L(B('ماذا تحمل الدالة الداخلية؟', 'What does the inner function carry?'),
      B('في الأسبوع السادس صنعت دالة تعيد دالة، والداخلية تتذكر متغيرات الخارجية بعد أن تنتهي. اليوم نفتحها وننظر.\n\nحين يقرأ بايثون اسماً داخل دالة، يبحث عنه بهذا الترتيب ويقف عند أول ما يجد:\n\n1. متغيرات الدالة نفسها.\n2. متغيرات الدالة التي تحيط بها.\n3. متغيرات الملف.\n4. ما يأتي مع بايثون، مثل `len`.\n\nوالاسم الذي يأتي من الخطوة الثانية يسمى **متغيراً حراً**. لا يحفظ بايثون إلا ما تستعمله الداخلية فعلاً، وتراه بسطرين:\n\n```\nprice.__code__.co_freevars          # الأسماء\nprice.__closure__[0].cell_contents  # القيم\n```\n\nلن تكتبهما في برنامجك، لكنهما ينفعانك حين تسأل: لماذا تعطي هذه الدالة رقماً لا أتوقعه؟\n\n**المحفوظ هو المتغير نفسه، لا نسخة من قيمته.** فإن أعطيت الخارجية قاموساً ثم غيّره أحد في مكان آخر، رأت الداخلية التغيير. المثال يريك ذلك. وإن لم ترده فخذ نسخة في أول الدالة الخارجية: `rates = dict(rates)`.',
        'In week six you wrote a function that returns a function, and the inner one remembers the variables of the outer one after that has ended. Today we open it and look.\n\nWhen Python reads a name inside a function, it looks in this order and stops at the first place that has it:\n\n1. The variables of the function itself.\n2. The variables of the function around it.\n3. The variables of the file.\n4. What comes with Python, such as `len`.\n\nA name that comes from step two is called a **free variable**. Python keeps only what the inner function really uses, and two lines show it:\n\n```\nprice.__code__.co_freevars          # the names\nprice.__closure__[0].cell_contents  # the values\n```\n\nYou will not write these in your program, but they help when you ask: why does this function give a number that I do not expect?\n\n**What is kept is the variable itself, and not a copy of its value.** If you give the outer function a dictionary, and somebody changes it elsewhere, the inner one sees the change. The example shows it. If you do not want that, take a copy at the top of the outer function: `rates = dict(rates)`.'),
      `def make_discount(rates):
    note = "the inner function never reads this"
    def price(kind, amount):
        return round(amount * (1 - rates.get(kind, 0)), 2)
    return price

rates = {"student": 0.10}
price = make_discount(rates)
print(price("student", 200), price("staff", 200))

print(price.__code__.co_freevars)              # only what it uses: note is not there
print(price.__closure__[0].cell_contents)

rates["staff"] = 0.25                          # changed from outside
print(price("staff", 200))                     # the same call, another answer`,
      B('سلّمت قاموس الأسعار لدالة مجهزة عند بدء البرنامج، ثم عدّله جزء آخر «مؤقتاً». تغيرت كل الأسعار بعده، ولا سطر في الدالة تغير.', 'You gave the dictionary of prices to a prepared function when the program started, and another part changed it “for a moment”. All prices after that were different, though no line of the function had changed.'), { run: 1 }),
    L(B('تغيير ما تتذكره: `nonlocal`', 'Changing what it remembers: `nonlocal`'),
      B('القراءة سهلة، والتغيير فيه مشكلة. انظر:\n\n```\ndef make_series():\n    last = 0\n    def next_number():\n        last = last + 1      # UnboundLocalError\n        return last\n    return next_number\n```\n\nفي أي دالة، وجود سطر `last = ...` يجعل `last` متغيراً **لها هي**، في كل أسطرها. فحين تقرأه في السطر نفسه تجده فارغاً.\n\nسطر `nonlocal last` يقول: ليس لي، بل للدالة التي حولي.\n\n- `nonlocal` للدالة المحيطة، و`global` لمتغيرات الملف.\n- لا تحتاج إليه حين تغير **ما في داخل** القائمة أو القاموس: `seen.append(x)` و`count["sara"] += 1` تعملان، لأن الاسم لم يتغير.\n\n**ويمكن للخارجية أن تعيد أكثر من دالة.** كلها ترى المتغير نفسه، ولا أحد غيرها يصل إليه. ومثالنا سلسلة أرقام فواتير: دالة تعطي الرقم القادم، ودالة تنظر إلى آخر رقم دون أن تستهلكه.',
        'Reading is easy; changing has a problem. Look:\n\n```\ndef make_series():\n    last = 0\n    def next_number():\n        last = last + 1      # UnboundLocalError\n        return last\n    return next_number\n```\n\nIn any function, one line `last = ...` makes `last` a variable **of its own**, on all of its lines. So when the same line reads it, it is still empty.\n\nThe line `nonlocal last` says: this is not mine, it belongs to the function around me.\n\n- `nonlocal` is for the function around it, and `global` for the variables of the file.\n- You do not need it to change **what is inside** a list or a dictionary: `seen.append(x)` and `count["sara"] += 1` work, because the name has not changed.\n\n**The outer function can return more than one function.** They all see the same variable, and nobody else can reach it. Our example is a series of invoice numbers: one function gives the next number, and one looks at the last without using one up.'),
      `def make_series(prefix, last=0):
    def next_number():
        nonlocal last
        last += 1
        return f"{prefix}-{last:04}"
    def look():
        return f"{prefix}-{last:04}"
    return next_number, look

next_invoice, last_invoice = make_series("INV")
next_credit, _ = make_series("CN", last=41)

print(next_invoice(), next_invoice())
print(next_credit())                           # its own memory
print(last_invoice(), last_invoice())          # looking uses nothing up

def broken():
    last = 0
    def step():
        last = last + 1
        return last
    return step

try:
    broken()()
except UnboundLocalError as error:
    print(type(error).__name__)`,
      B('أصلحت الخطأ بكلمة `global` بدل `nonlocal`. عمل البرنامج، ثم صنعت سلسلة ثانية، فصارت السلسلتان تعدان معاً.', 'You cured the error with `global` in place of `nonlocal`. It worked. Then you made a second series, and the two began to count together.'), { run: 1 }),
    L(B('فخ الحلقة', 'The trap of the loop'),
      B('تصنع ثلاثة أزرار في حلقة، ولكل زر دالة. وحين تضغط أي زر يعمل الأخير:\n\n```\nbuttons = []\nfor city in ["Riyadh", "Jeddah", "Dammam"]:\n    buttons.append(lambda: print(city))\nbuttons[0]()      # Dammam\n```\n\nالسبب من الدرس الأول: الدالة تحفظ **المتغير** `city`، لا قيمته في تلك اللحظة. والمتغير واحد للحلقة كلها، وحين تنادي الدالة تكون قيمته الأخيرة. ويسمى هذا **الربط المتأخر**.\n\nثلاثة علاجات:\n\n1. **دالة صانعة**: `make_button(city)`. كل نداء لها يصنع متغيراً جديداً. وهي الأوضح.\n2. **`partial(show, city)`**: يحفظ القيمة لحظة الصنع. وهو في الدرس القادم.\n3. **قيمة افتراضية**: `lambda city=city: ...`. تُحسب عند التعريف، فتثبت. تراها كثيراً في كود غيرك، وعيبها أن من ينادي بمتغير زائد يغيرها دون قصد.\n\nويظهر الفخ في كل ما يعمل **لاحقاً**: أزرار الواجهات، والمهام المجدولة، والخيوط، ودوال `sort` التي تُبنى في حلقة. أما `sorted(rows, key=lambda r: r[column])` داخل الحلقة فلا خطر فيه، لأن الدالة تُنادى وتنتهي قبل أن تتقدم الحلقة.',
        'You make three buttons in a loop, each with its own function. Then every button does what the last one does:\n\n```\nbuttons = []\nfor city in ["Riyadh", "Jeddah", "Dammam"]:\n    buttons.append(lambda: print(city))\nbuttons[0]()      # Dammam\n```\n\nThe reason is in the first lesson: the function keeps the **variable** `city`, and not its value at that moment. There is one variable for the whole loop, and by the time you call the function it has its last value. This is called **late binding**.\n\nThere are three cures:\n\n1. **A function that makes functions**: `make_button(city)`. Each call makes a new variable. It is the clearest.\n2. **`partial(show, city)`**: it keeps the value from the moment it was made. It comes in the next lesson.\n3. **A default value**: `lambda city=city: ...`. It is worked out at the definition, so it stays. You will see it often in the code of others. Its weakness is that a call with one argument too many changes it by accident.\n\nThe trap waits wherever something runs **later**: buttons of an interface, scheduled tasks, threads, or key functions that are built in a loop. But `sorted(rows, key=lambda r: r[column])` inside a loop is safe, because the function is called and done before the loop goes on.'),
      `from functools import partial

cities = ["Riyadh", "Jeddah", "Dammam"]

wrong = [lambda: f"report for {city}" for city in cities]
print([job() for job in wrong])

def make_job(city):                            # 1. a new variable for each call
    def job():
        return f"report for {city}"
    return job

print([job() for job in [make_job(city) for city in cities]])

def report(city):
    return f"report for {city}"

print([job() for job in [partial(report, city) for city in cities]])          # 2.
print([job() for job in [lambda city=city: report(city) for city in cities]])  # 3.

rows = [{"name": "Omar", "total": 40}, {"name": "Huda", "total": 90}]
for column in ("name", "total"):               # called at once: no trap
    print(column, [row["name"] for row in sorted(rows, key=lambda row: row[column])])`,
      B('جدولت تقريراً لكل فرع في حلقة، وجربت البرنامج بفرع واحد فنجح. وفي أول يوم وصل إلى المديرين الثلاثة تقرير الدمام.', 'You scheduled a report for each branch in a loop, and tried it with one branch; it worked. On the first day all three managers got the report of Dammam.'), { run: 1 }),
    L(B('`partial`، أم دالة مجهزة، أم صنف؟', '`partial`, a prepared function, or a class?'),
      B('`functools.partial` يأخذ دالة وبعض متغيراتها، ويعيد دالة تنتظر الباقي:\n\n```\nto_sms = partial(send, channel="sms", sender="Shop")\nto_sms("0501234567", "ready")\n```\n\nوتستطيع أن ترى ما في داخله: `to_sms.func` و`to_sms.args` و`to_sms.keywords`. وعند النداء يمكن تغيير المسمى منها: `to_sms(..., sender="Test")`.\n\nومنذ بايثون 3.14 تترك مكاناً في الوسط بـ `Placeholder`: `partial(send, Placeholder, "ready")` ينتظر الأول.\n\n**أيها تختار؟**\n\n| الحاجة | الأنسب |\n|---|---|\n| تثبيت متغيرات دالة موجودة | `partial` |\n| حساب مرة عند الصنع ثم استعماله، أو ذاكرة صغيرة | دالة مجهزة |\n| أكثر من عمليتين على الذاكرة نفسها، أو تريد رؤيتها وحفظها | صنف |\n\nوهناك فرق ستحتاج إليه في الأسبوع 27: دالة معرّفة داخل دالة **لا تنتقل إلى عملية أخرى**، و`partial` لدالة في أعلى الملف تنتقل. السطران الأخيران في المثال يثبتان ذلك.',
        '`functools.partial` takes a function and some of its arguments, and returns a function that waits for the rest:\n\n```\nto_sms = partial(send, channel="sms", sender="Shop")\nto_sms("0501234567", "ready")\n```\n\nYou can see what is inside: `to_sms.func`, `to_sms.args` and `to_sms.keywords`. A call can still change the named ones: `to_sms(..., sender="Test")`.\n\nSince Python 3.14 you can leave a place open in the middle with `Placeholder`: `partial(send, Placeholder, "ready")` waits for the first.\n\n**Which one do you choose?**\n\n| You need | What fits |\n|---|---|\n| to fix some arguments of a function that exists | `partial` |\n| to work something out once and use it later, or a small memory | a prepared function |\n| more than two actions on the same memory, or to see it and save it | a class |\n\nThere is one more difference, which you will need in week 27: a function that is defined inside a function **cannot travel to another process**, while a `partial` of a function at the top of the file can. The last two lines of the example prove it.'),
      `import pickle
from functools import Placeholder, partial

def send(to, text, channel, sender="Shop"):
    return f"[{channel}] {sender} -> {to}: {text}"

to_sms = partial(send, channel="sms")
print(to_sms("0501234567", "ready"))
print(to_sms("0501234567", "ready", sender="Test"))   # still open to change
print(to_sms.func.__name__, to_sms.keywords)

is_ready = partial(send, Placeholder, "your order is ready", "mail")
print(is_ready("sara@example.com"))

def make_sender(channel):
    def to_channel(to, text):
        return send(to, text, channel)
    return to_channel

for name, function in (("partial", partial(int, base=2)), ("inner function", make_sender("sms"))):
    try:
        pickle.dumps(function)                 # what Python does to send it to another process
        print(name, "can travel")
    except Exception as error:
        print(name, "cannot travel:", type(error).__name__)`,
      B('كتبت `partial(send("0501234567", "ready", "sms"))`. الأقواس الداخلية نادت الدالة وأرسلت الرسالة الآن، ثم اشتكى `partial` من أنه أخذ نصاً.', 'You wrote `partial(send("0501234567", "ready", "sms"))`. The inner brackets called the function and sent the message now, and then `partial` complained that it was given a text.'), { run: 1 }),
    L(B('قواعد العمل قائمة دوال', 'The rules of the business as a list of functions'),
      B('هنا تظهر فائدة ما سبق في عملك. متجر يفحص كل طلب: المبلغ لا يقل عن حد، والمدينة من قائمة، والجوال بشكل صحيح. والحدود تختلف من عميل إلى آخر.\n\nبدل دالة طويلة فيها عشرون `if`، اكتب **دوالّ تصنع فحوصاً**. كل فحص يأخذ الطلب ويعيد رسالة، أو `None` إن كان سليماً:\n\n```\ndef at_least(field, low):\n    def check(row):\n        if row[field] < low:\n            return f"{field} is below {low}"\n    return check\n```\n\nثم تصير قواعد كل عميل قائمة تُقرأ كجملة:\n\n```\nRULES = [at_least("total", 50), one_of("city", CITIES)]\n```\n\nالفائدة:\n\n- قاعدة جديدة سطر واحد، ولا تلمس الباقي.\n- كل فحص يُختبر وحده في سطر.\n- **ترى كل المشاكل معاً**، لا أولها فقط.\n- الرسالة تُكتب مرة واحدة في مكانها.\n\nوإن جاءت القواعد من ملف JSON يكتبه غير المبرمج، فقاموس يربط الاسم بالدالة الصانعة يكفي: `MAKERS = {"at_least": at_least}`. وهو القاموس نفسه الذي رأيته في الأسبوع السادس.',
        'Here all of this pays off at work. A shop checks each order: the total is not below a limit, the city is on a list, the phone has the right form. And the limits differ from one customer to the next.\n\nIn place of one long function with twenty `if` lines, write **functions that make checks**. Each check takes the order and returns a message, or `None` if all is well:\n\n```\ndef at_least(field, low):\n    def check(row):\n        if row[field] < low:\n            return f"{field} is below {low}"\n    return check\n```\n\nThen the rules of each customer are a list that reads like a sentence:\n\n```\nRULES = [at_least("total", 50), one_of("city", CITIES)]\n```\n\nWhat you gain:\n\n- A new rule is one line, and touches nothing else.\n- Each check is tested by itself, in one line.\n- **You see all the problems together**, and not only the first.\n- The message is written once, in its place.\n\nIf the rules come from a JSON file that is written by somebody who does not program, a dictionary from the name to the maker is enough: `MAKERS = {"at_least": at_least}`. It is the same dictionary of functions that you saw in week six.'),
      `import json

def at_least(field, low):
    def check(row):
        if row.get(field, 0) < low:
            return f"{field} is below {low}"
    return check

def one_of(field, allowed):
    allowed = set(allowed)                     # worked out once, when the check is made
    def check(row):
        if row.get(field) not in allowed:
            return f"{field} {row.get(field)!r} is not on the list"
    return check

def problems(row, rules):
    return [message for rule in rules if (message := rule(row))]

MAKERS = {"at_least": at_least, "one_of": one_of}
settings = json.loads('[["at_least", "total", 50], ["one_of", "city", ["Riyadh", "Jeddah"]]]')
rules = [MAKERS[name](field, value) for name, field, value in settings]

for order in ({"total": 120, "city": "Riyadh"}, {"total": 20, "city": "Abha"}, {"total": 75}):
    print(order, "->", problems(order, rules) or "fine")`,
      B('كتب الفحص `return True` عند السلامة، وفحص آخر `return True` عند الخطأ. اتفق مع نفسك مرة: رسالة تعني مشكلة، و`None` يعني السلامة.', 'One check returned `True` when all was well, and another returned `True` for a mistake. Agree with yourself once: a message means a problem, and `None` means that all is well.'), { run: 1 })
  ],
  practice: [
    P('شغّل المثال الأول، ثم أضف `rates = dict(rates)` في أول `make_discount` وشغّله مرة أخرى.', 'Run the first example, then add `rates = dict(rates)` at the top of `make_discount` and run it again.', 'السطر الأخير يصير `200` بدل `150.0`: الدالة لها نسختها.', 'The last line is `200` where it was `150.0`: the function has a copy of its own.'),
    P('في المثال الثاني اطبع `next_invoice.__closure__[0].cell_contents` قبل نداء وبعده.', 'In the second example, print `next_invoice.__closure__[0].cell_contents` before and after a call.', 'يزيد الرقم بواحد بعد كل نداء (أو ترى `INV`، فالخانة الأخرى هي العداد).', 'The number goes up by one with each call (if you see `INV`, the counter is in the other cell).'),
    P('ابحث في مشاريعك عن `lambda` داخل حلقة `for`. هل تُنادى فوراً أم لاحقاً؟', 'Look in your projects for a `lambda` inside a `for` loop. Is it called at once, or later?', 'ما يُنادى لاحقاً يحتاج إلى أحد العلاجات الثلاثة.', 'One that is called later needs one of the three cures.'),
    P('خذ دالة لها أكثر من ثلاثة متغيرات وتناديها دائماً بالقيم نفسها، واصنع منها `partial` باسم يصف عملها.', 'Take a function with more than three parameters that you always call with the same values, and make a `partial` of it with a name that says what it does.', 'صار النداء بمتغير أو اثنين، والقيم الثابتة في سطر واحد.', 'The call has one or two arguments now, and the fixed values are on one line.'),
    P('أضف إلى المثال الأخير فحصاً ثالثاً `matches(field, pattern)` يستعمل `re.fullmatch`، وجربه على الجوال `05\\d{8}`.', 'Add a third check to the last example, `matches(field, pattern)`, which uses `re.fullmatch`, and try it on the phone with `05\\d{8}`.', 'سطران للفحص، وسطر في `MAKERS`، وسطر في الإعدادات. ولم يتغير غيرها.', 'Two lines for the check, one in `MAKERS` and one in the settings. Nothing else changed.'),
    P('اكتب اختباراً لكل فحص صنعته: صف سليم يعيد `None`، وصف خاطئ يعيد رسالة فيها اسم الحقل.', 'Write a test for each check that you made: a good row gives `None`, and a bad one gives a message with the name of the field.', 'اختباران لكل فحص، في سطرين لكل منهما.', 'Two tests for each check, of two lines each.')
  ],
  drills: [
    D(B('اكتب `make_series(prefix, start=1, width=4)`: تعيد دالة تعطي في كل نداء الرقم القادم، مثل `INV-0001` ثم `INV-0002`. لكل سلسلة عدادها.', 'Write `make_series(prefix, start=1, width=4)`: it returns a function that gives the next number with each call, such as `INV-0001` and then `INV-0002`. Each series has its own counter.'),
      `def make_series(prefix, start=1, width=4):
    def next_number():
        number = start
        start = start + 1
        return f"{prefix}-{number}"
    return next_number
`,
      { test: `a, b = make_series("INV"), make_series("CN", start=98, width=3)
assert [a(), a()] == ["INV-0001", "INV-0002"], "the first two of INV"
assert [b(), b(), b()] == ["CN-098", "CN-099", "CN-100"], "CN starts at 98 and is three wide"
assert a() == "INV-0003", "each series counts for itself"
assert "make_series" in globals() and "start" not in globals(), "keep the counter out of the file"` },
      [B('سطر `start = ...` في الداخل يجعله متغيراً لها. أي كلمة تقول إنه للدالة المحيطة؟', 'The line `start = ...` inside makes it a variable of the inner function. Which word says that it belongs to the one around it?'), B('العرض: `f"{number:0{width}}"`.', 'For the width: `f"{number:0{width}}"`.')],
      `def make_series(prefix, start=1, width=4):
    def next_number():
        nonlocal start
        number = start
        start += 1
        return f"{prefix}-{number:0{width}}"
    return next_number
`),
    D(B('كل المهام هنا ترسل إلى آخر فرع. أصلح `plan(branches, send)` بحيث تعيد قائمة دوال، كل واحدة بلا متغيرات، وترسل إلى فرعها. لا يُرسل شيء قبل النداء.', 'All of these jobs send to the last branch. Cure `plan(branches, send)`, so that it returns a list of functions without parameters, each of which sends to its own branch. Nothing is sent before the call.'),
      `def plan(branches, send):
    jobs = []
    for branch in branches:
        jobs.append(lambda: send(branch["mail"], f"Report of {branch['name']}"))
    return jobs
`,
      { test: `sent = []
branches = [{"name": n, "mail": n.lower() + "@example.com"} for n in ("Riyadh", "Jeddah", "Dammam")]
jobs = plan(branches, lambda to, text: sent.append((to, text)))
assert sent == [], "something was sent before the call"
assert len(jobs) == 3
jobs[1]()
assert sent == [("jeddah@example.com", "Report of Jeddah")], sent
jobs[0](); jobs[2]()
assert [to for to, _ in sent] == ["jeddah@example.com", "riyadh@example.com", "dammam@example.com"], sent` },
      [B('دالة صانعة `make_job(branch)` خارج الحلقة، أو `partial`.', 'A maker `make_job(branch)` outside of the loop, or a `partial`.'), B('مع `partial`: `partial(send, branch["mail"], f"Report of ...")`، دون نداء `send`.', 'With `partial`: `partial(send, branch["mail"], f"Report of ...")`, without calling `send`.')],
      `from functools import partial


def plan(branches, send):
    return [partial(send, branch["mail"], f"Report of {branch['name']}") for branch in branches]
`),
    D(B('اكتب `make_limiter(limit, seconds, clock)`: تعيد دالة `allow()` تعطي `True` إن كان عدد المسموح به في آخر `seconds` ثانية أقل من `limit`، وإلا `False`. المرفوض لا يُحسب. و`clock()` تعيد الوقت بالثواني.', 'Write `make_limiter(limit, seconds, clock)`: it returns a function `allow()` that gives `True` if fewer than `limit` were allowed in the last `seconds` seconds, and `False` otherwise. A refused one does not count. `clock()` returns the time in seconds.'),
      `import time


def make_limiter(limit, seconds, clock=time.monotonic):
    count = 0
    def allow():
        nonlocal count
        count += 1
        return count <= limit
    return allow
`,
      { test: `now = [100.0]
allow = make_limiter(2, 10, lambda: now[0])
assert [allow(), allow(), allow()] == [True, True, False], "two in the same moment, and no third"
now[0] = 105.0
assert allow() is False, "after five seconds both still count"
now[0] = 110.0
assert allow() is True, "ten seconds later the first two are out"
assert allow() is True and allow() is False, "the refused ones must not count"
other = make_limiter(1, 60, lambda: now[0])
assert other() is True and other() is False, "each limiter has its own memory"` },
      [B('احفظ أوقات ما سُمح به في قائمة، واحذف القديم في أول كل نداء.', 'Keep the times of the allowed ones in a list, and take the old ones out at the start of each call.'), B('`times[:] = [t for t in times if now - t < seconds]` يغير ما في القائمة، فلا تحتاج إلى `nonlocal`.', '`times[:] = [t for t in times if now - t < seconds]` changes what is inside the list, so you need no `nonlocal`.')],
      `import time


def make_limiter(limit, seconds, clock=time.monotonic):
    times = []

    def allow():
        now = clock()
        times[:] = [t for t in times if now - t < seconds]
        if len(times) >= limit:
            return False
        times.append(now)
        return True

    return allow
`),
    D(B('اكتب `chain_steps(*steps)`: تعيد دالة تأخذ قيمة وتمررها في الخطوات من اليسار إلى اليمين. ومن دون خطوات تعيد القيمة كما هي. ثم اصنع بها `clean_phone`: تزيل المسافات من الطرفين، ثم المسافات والشرطات من الداخل، ثم تحول `+966` في البداية إلى `0`.', 'Write `chain_steps(*steps)`: it returns a function that takes a value and passes it through the steps from left to right. With no steps it returns the value as it is. Then use it to make `clean_phone`: it takes off the spaces at both ends, then the spaces and dashes inside, and then turns a `+966` at the start into `0`.'),
      `def chain_steps(*steps):
    return steps[0]


clean_phone = chain_steps(str.strip)
`,
      { test: `assert chain_steps()(5) == 5, "no steps: the value as it is"
assert chain_steps(lambda n: n + 1, lambda n: n * 10)(4) == 50, "from left to right"
assert clean_phone(" +966 50-123-4567 ") == "0501234567", clean_phone(" +966 50-123-4567 ")
assert clean_phone("050 966 4567") == "0509664567", "only at the start"
twice = chain_steps(clean_phone, clean_phone)
assert twice("+966501234567") == "0501234567", "a chain can be a step of another one"` },
      [B('حلقة قصيرة في الداخل: `for step in steps: value = step(value)`.', 'A short loop inside: `for step in steps: value = step(value)`.'), B('للشرطات: `text.replace(" ", "").replace("-", "")`. وللبداية: `text.removeprefix("+966")`، وانتبه إلى الصفر.', 'For the dashes: `text.replace(" ", "").replace("-", "")`. For the start: `text.removeprefix("+966")`, and mind the zero.')],
      `def chain_steps(*steps):
    def run(value):
        for step in steps:
            value = step(value)
        return value
    return run


def no_gaps(text):
    return text.replace(" ", "").replace("-", "")


def local(text):
    return "0" + text.removeprefix("+966") if text.startswith("+966") else text


clean_phone = chain_steps(str.strip, no_gaps, local)
`),
    D(B('اكتب `at_most(field, high)` و`filled(field)` و`make_checker(*checks)`. الفحص يعيد رسالة أو `None`. `at_most`: ‏`"<field> is above <high>"`. و`filled`: ‏`"<field> is empty"` إن غاب الحقل أو كان نصاً فارغاً أو مسافات. و`make_checker` تعيد دالة تأخذ صفاً وتعيد كل الرسائل بالترتيب. الصفر قيمة، وليس فراغاً.', 'Write `at_most(field, high)`, `filled(field)` and `make_checker(*checks)`. A check returns a message or `None`. For `at_most`: `"<field> is above <high>"`. For `filled`: `"<field> is empty"`, if the field is missing, or is an empty text or only spaces. `make_checker` returns a function that takes a row and returns all of the messages in order. A zero is a value, and not empty.'),
      `def at_most(field, high):
    def check(row):
        return row[field] <= high
    return check


def filled(field):
    def check(row):
        if not row[field]:
            return f"{field} is empty"
    return check


def make_checker(*checks):
    def check_row(row):
        for check in checks:
            if check(row):
                return check(row)
    return check_row
`,
      { test: `check = make_checker(filled("name"), filled("discount"), at_most("discount", 30))
assert check({"name": "Sara", "discount": 0}) == [], check({"name": "Sara", "discount": 0})
assert check({"name": "  ", "discount": 45}) == ["name is empty", "discount is above 30"], "all of the messages, in order"
assert check({"discount": 30}) == ["name is empty"], "a missing field is empty, and 30 is allowed"
assert check({"name": "Omar"}) == ["discount is empty"], "a missing number has one message, and not an error"
assert make_checker()({"name": ""}) == [], "no checks: no messages"` },
      [B('`row.get(field)` لا يرفع خطأ. وفي `at_most` اسأل أولاً: هل القيمة موجودة؟', '`row.get(field)` raises no error. In `at_most`, ask first whether there is a value.'), B('الفراغ: `value is None or str(value).strip() == ""`. فالصفر يصير `"0"`، وليس فارغاً.', 'Empty is `value is None or str(value).strip() == ""`. A zero becomes `"0"`, which is not empty.')],
      `def at_most(field, high):
    def check(row):
        value = row.get(field)
        if value is not None and value > high:
            return f"{field} is above {high}"
    return check


def filled(field):
    def check(row):
        value = row.get(field)
        if value is None or str(value).strip() == "":
            return f"{field} is empty"
    return check


def make_checker(*checks):
    def check_row(row):
        return [message for check in checks if (message := check(row))]
    return check_row
`)
  ],
  code: [
    C(B('منبّه لا يكرر التحذير نفسه قبل مرور ساعة', 'An alarm that does not repeat the same warning within an hour'), `import time

def make_alarm(send, quiet=3600, clock=time.time):
    """send(text) at most once for each text in \`quiet\` seconds; returns True if it was sent."""
    last = {}
    def alarm(text):
        now = clock()
        if now - last.get(text, -quiet) < quiet:
            return False
        last[text] = now
        send(text)
        return True
    return alarm

now = [1000.0]
alarm = make_alarm(print, clock=lambda: now[0])
print(alarm("the disk is almost full"))
print(alarm("the disk is almost full"))
print(alarm("no order since noon"))
now[0] += 3600
print(alarm("the disk is almost full"))`),
    C(B('عمل يُنجز مرة واحدة مهما تكرر النداء', 'Work that is done once, however often it is called'), `def once(function):
    """The first call does the work; each later one gets the same result."""
    result = []
    def run():
        if not result:
            result.append(function())
        return result[0]
    return run

@once
def settings():
    print("reading the settings file")
    return {"vat": 15, "currency": "SAR"}

print(settings()["vat"])
print(settings()["currency"])
print(settings() is settings())`)
  ],
  words: [
    W('free variable', 'متغير حر: تستعمله الدالة ويأتي من الدالة التي حولها', 'a name that a function uses and that comes from the function around it', 'The rate is a free variable of this function.'),
    W('nonlocal', 'كلمة تقول إن المتغير للدالة المحيطة', 'a word that says: this variable belongs to the function around me', 'Without nonlocal the counter raises an error.'),
    W('late binding', 'الربط المتأخر: القيمة تُقرأ عند النداء لا عند الصنع', 'the value is read at the call, and not when the function is made', 'Late binding gave every button the last city.'),
    W('factory function', 'دالة صانعة تعيد دالة مجهزة', 'a function that makes and returns other functions', 'A factory function makes one check for each rule.'),
    W('to bind', 'يربط اسماً بقيمة', 'to join a name to a value', 'The partial binds the channel to sms.'),
    W('enclosing', 'المحيط، الذي يضم غيره', 'that is around something else', 'It reads the name from the enclosing function.')
  ],
  read: [
    R('Python FAQ: lambdas in a loop', 'https://docs.python.org/3/faq/programming.html#why-do-lambdas-defined-in-a-loop-with-different-values-all-return-the-same-result', 'السؤال عن `lambda` في حلقة، والذي قبله عن المتغيرات المحلية والعامة. ثلاث دقائق.', 'The question about `lambda` in a loop, and the one before it about local and global variables. Three minutes.'),
    R('functools: partial', 'https://docs.python.org/3/library/functools.html#functools.partial', 'اقرأ `partial` و`Placeholder` فقط. وسنعود إلى الصفحة يوم 5.', 'Read only `partial` and `Placeholder`. We come back to this page on day 5.')
  ],
  challenge: B('خذ أطول دالة تحقق في مشاريعك (التي فيها `if` بعد `if`)، وحوّلها إلى قائمة فحوص مصنوعة. قارن: كم سطراً تكتب الآن لقاعدة جديدة، وكم اختباراً يلزمها؟',
    'Take the longest checking function in your projects (the one with `if` after `if`), and turn it into a list of made checks. Compare: how many lines does a new rule take now, and how many tests does it need?'),
  quiz: [
    Q(B('ما الذي تحفظه الدالة الداخلية من الخارجية؟', 'What does an inner function keep from the outer one?'), [B('المتغيرات التي تستعملها', 'The variables that it uses'), B('نسخة من كل قيمها', 'A copy of all the values in it'), B('الكود كله مع نتائجه', 'All of its code, with the results'), B('لا شيء بعد أن تنتهي الخارجية', 'Nothing, once the outer one has ended')], B('المتغير نفسه لا نسخة منه، وما تستعمله فقط. لذلك ترى التغيير الذي يحدث بعد الصنع.', 'The variable itself, and not a copy, and only what it uses. That is why it sees a change that comes after it was made.')),
    Q(B('ماذا يطبع هذا؟\n\n```\njobs = [lambda: n * 10 for n in (1, 2, 3)]\nprint([job() for job in jobs])\n```', 'What does this print?\n\n```\njobs = [lambda: n * 10 for n in (1, 2, 3)]\nprint([job() for job in jobs])\n```'), ['`[30, 30, 30]`', '`[10, 20, 30]`', '`[10, 10, 10]`', '`[1, 2, 3]`'], B('الدوال الثلاث تقرأ المتغير `n` نفسه، وعند النداء تكون قيمته 3. العلاج دالة صانعة أو partial.', 'The three functions read the same variable `n`, and at the call it is 3. The cure is a maker, or a partial.'), 'jobs = [lambda: n * 10 for n in (1, 2, 3)]\nprint([job() for job in jobs])'),
    Q(B('متى **لا** تحتاج الداخلية إلى `nonlocal`؟', 'When does an inner function **not** need `nonlocal`?'), [B('`seen.append(order)`', '`seen.append(order)`'), B('`count = count + 1`', '`count = count + 1`'), B('`last += 1`', '`last += 1`'), B('`total = 0`، لتصفير عداد الخارجية', '`total = 0`, to set the outer counter back')], B('الإضافة تغير ما في داخل القائمة، والاسم `seen` ما زال يشير إليها. وكل سطر فيه = يصنع متغيراً محلياً.', 'Appending changes what is inside the list, and the name `seen` still points to it. Any line with an = makes a local variable.')),
    Q(B('لماذا تعمل `sorted(rows, key=lambda r: r[column])` داخل حلقة على `column` دون مشكلة؟', 'Why is `sorted(rows, key=lambda r: r[column])` safe inside a loop over `column`?'), [B('تُنادى قبل أن تتقدم الحلقة', 'It is called before the loop goes on'), B('`sorted` تنسخ الدالة أولاً', '`sorted` takes a copy of the function first'), B('`lambda` لا تتأثر بالحلقات', 'A `lambda` does not care about loops'), B('`column` نص، والنص لا يتغير', '`column` is a text, and texts do not change')], B('الفخ للدوال التي تُنادى لاحقاً. وهنا تنتهي sorted والمتغير ما زال على قيمته.', 'The trap is for functions that are called later. Here sorted is done while the variable still has its value.')),
    Q(B('`to_sms = partial(send, channel="sms")`. ماذا يفعل `to_sms("050", "hi", channel="mail")`؟', '`to_sms = partial(send, channel="sms")`. What does `to_sms("050", "hi", channel="mail")` do?'), [B('يرسل بالبريد: النداء يغلب', 'It sends by mail: the call wins'), B('يرسل برسالة `sms`، فهي مثبتة', 'It sends an `sms`, since that is fixed'), B('خطأ `TypeError`: القيمة مكررة', 'A `TypeError`: the value comes twice'), B('يرسل بالطريقتين معاً', 'It sends in both ways')], B('المتغير المسمى في partial قيمة مبدئية، ومن ينادي يستطيع تغييرها. أما الموضعي فيبقى في مكانه.', 'A named argument in a partial is a value to start from, and the caller can change it. One given by its place stays where it is.'), 'from functools import partial\ndef send(to, text, channel):\n    return {"mail": "It sends by mail: the call wins"}[channel]\nprint(partial(send, channel="sms")("050", "hi", channel="mail"))'),
    Q(B('ذاكرة عليها خمس عمليات، وتريد أن تحفظها في ملف. ما الأنسب؟', 'A memory with five actions on it, and you want to save it to a file. What fits best?'), [B('صنف', 'A class'), B('خمس دوال داخلية', 'Five inner functions'), B('`partial` لكل عملية', 'A `partial` for each action'), B('متغير عام في الملف', 'A global variable in the file')], B('الدوال الداخلية تخفي ذاكرتها، وهذا جيد لدالة أو اثنتين. وما كثرت عملياته أو أردت رؤيته فله اسم وصنف.', 'Inner functions hide their memory, which is good for one or two. What has many actions, or must be seen, gets a name and a class.')),
    T(B('أكمل السطر الناقص:\n\n```\ndef make_counter():\n    n = 0\n    def step():\n        ____ n\n        n += 1\n        return n\n    return step\n```', 'Complete the missing line:\n\n```\ndef make_counter():\n    n = 0\n    def step():\n        ____ n\n        n += 1\n        return n\n    return step\n```'), ['nonlocal'], B('تقول إن n للدالة المحيطة. ومن دونها يرفع السطر التالي UnboundLocalError.', 'It says that n belongs to the function around it. Without it, the next line raises an UnboundLocalError.')),
    T(B('ما الرقم المطبوع؟\n\n```\ndef make(n):\n    def add(x):\n        nonlocal n\n        n += x\n        return n\n    return add\n\na, b = make(10), make(100)\na(5)\nb(1)\nprint(a(5))\n```', 'Which number is printed?\n\n```\ndef make(n):\n    def add(x):\n        nonlocal n\n        n += x\n        return n\n    return add\n\na, b = make(10), make(100)\na(5)\nb(1)\nprint(a(5))\n```'), ['20'], B('لكل نداء لـ make متغير جديد. الأولى: 10 ثم 15 ثم 20، ولا أثر للثانية عليها.', 'Each call of make has a new variable. The first goes from 10 to 15 to 20, and the second has no effect on it.'), null, 'def make(n):\n    def add(x):\n        nonlocal n\n        n += x\n        return n\n    return add\na, b = make(10), make(100)\na(5)\nb(1)\nprint(a(5))'),
    O(B('أين يبحث بايثون عن اسم داخل دالة؟ رتّب من الأول إلى الأخير.', 'Where does Python look for a name inside a function? Put the places in order, from the first to the last.'), [B('الدالة نفسها', 'The function itself'), B('الدالة المحيطة بها', 'The function around it'), B('الملف', 'The file'), B('ما يأتي مع بايثون', 'What comes with Python')], B('يقف عند أول مكان فيه الاسم. لذلك يخفي متغير اسمه list القائمة الأصلية في كل الملف.', 'It stops at the first place that has the name. That is why a variable named list hides the real one in the whole file.'))
  ]
};
