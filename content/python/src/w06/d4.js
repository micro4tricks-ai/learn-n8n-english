// Python week 6, day 4 — functions as values, map/filter, closures, decorators, generators. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الدالة قيمة مثل أي قيمة', 'A function is a value like any other'),
  goal: B('تمرر دالة إلى دالة، وتصنع دالة تتذكر إعداداتها، وتضيف سلوكاً إلى دالة دون تعديلها، وتنتج البيانات واحدة بعد أخرى بـ `yield`.',
    'Pass a function to a function, make a function that remembers its settings, add behaviour to a function without editing it, and produce data one by one with `yield`.'),
  learn: [
    L(B('الاسم دون قوسين', 'The name without brackets'),
      B('`shout("hi")` تشغيل للدالة. أما `shout` دون قوسين فهي الدالة نفسها: قيمة يمكن وضعها في متغير أو قائمة أو قاموس، أو تمريرها إلى دالة أخرى.\n\nفعلت هذا من قبل: في `sorted(words, key=len)` أعطيت `sorted` الدالة `len` لتستعملها هي. الدالة التي تأخذ دالة أو تعيد دالة تسمى **دالة عليا**.\n\nأنفع استعمال في العمل قاموس من الأوامر: بدلاً من سلسلة `if` طويلة، ابحث عن الدالة باسمها ثم شغّلها.',
        '`shout("hi")` runs the function. But `shout` without brackets is the function itself: a value you can put in a variable, a list or a dictionary, or pass to another function.\n\nYou have done this already: in `sorted(words, key=len)` you gave `sorted` the function `len` to use by itself. A function that takes or returns a function is called a **higher-order function**.\n\nThe most useful form at work is a dictionary of commands: instead of a long chain of `if`, look the function up by name, then run it.'),
      `def add(a, b):
    return a + b

def multiply(a, b):
    return a * b

actions = {"add": add, "times": multiply}      # no brackets: the functions themselves

for name in ["add", "times", "power"]:
    action = actions.get(name)
    if action is None:
        print(name, "-> unknown command")
    else:
        print(name, "->", action(6, 7))`,
      B('إذا كتبت `{"add": add()}` فقد شغّلت الدالة في الحال، وسيظهر خطأ نقص المدخلات.', 'If you write `{"add": add()}` you run the function at once, and get an error about missing arguments.'), { run: 1 }),
    L(B('`map` و`filter`، والصيغة الأوضح', '`map` and `filter`, and the clearer form'),
      B('`map(f, items)` تطبق `f` على كل عنصر، و`filter(f, items)` تبقي العناصر التي تعطي `f` لها قيمة صحيحة. كلتاهما لا تعيد قائمة، بل شيئاً ينتج العناصر عند الطلب، فاستعمل `list()` لتراها.\n\nستقابلهما في كود الآخرين. أما في كودك فالقائمة المختصرة من الأسبوع الرابع أوضح غالباً، خاصة إذا احتجت إلى `lambda`. الحالة التي تبقى فيها `map` جميلة هي دالة جاهزة: `map(int, parts)`.',
        '`map(f, items)` applies `f` to every item, and `filter(f, items)` keeps the items for which `f` gives something true. Neither returns a list; each returns something that produces items on demand, so use `list()` to see them.\n\nYou will meet both in other people\'s code. In your own code the list comprehension of week four is usually clearer, above all when you would need a `lambda`. The case where `map` stays neat is a ready function: `map(int, parts)`.'),
      `parts = "12 7 30".split()
print(list(map(int, parts)))
print(sum(map(int, parts)))

numbers = [12, 7, 30]
print(list(filter(lambda n: n > 10, numbers)))
print([n for n in numbers if n > 10])            # the same, easier to read

lazy = map(int, parts)
print(list(lazy), list(lazy))                    # the second time it is empty`, null, { run: 1 }),
    L(B('دالة تتذكر', 'A function that remembers'),
      B('تستطيع أن تعرّف دالة داخل دالة وتعيدها. الدالة الداخلية **تتذكر** متغيرات الخارجية حتى بعد انتهائها. هذا اسمه **إغلاق**.\n\nبه تصنع دوال مضبوطة: `make_vat(0.15)` تعيد دالة تحسب بهذه النسبة، و`make_vat(0.05)` تعيد أخرى، ولكل منهما ذاكرتها.\n\nوإذا أرادت الداخلية أن **تغيّر** المتغير المحفوظ كتبت `nonlocal`، وهي أخت `global` ولكن مداها الدالة الخارجية فقط.',
        'You can define a function inside a function and return it. The inner one **remembers** the variables of the outer one, even after it has ended. This is called a **closure**.\n\nWith it you make functions that are already set up: `make_vat(0.15)` returns a function that uses this rate, `make_vat(0.05)` returns another, and each has its own memory.\n\nIf the inner one wants to **change** the remembered variable, it writes `nonlocal`, the sister of `global`, which reaches only the outer function.'),
      `def make_vat(rate):
    def with_vat(price):
        return round(price * (1 + rate), 2)
    return with_vat

saudi = make_vat(0.15)
emirates = make_vat(0.05)
print(saudi(100), emirates(100))

def make_counter():
    count = 0
    def step():
        nonlocal count
        count += 1
        return count
    return step

invoice_no = make_counter()
print(invoice_no(), invoice_no(), invoice_no())`, null, { run: 1 }),
    L(B('المزخرف: سلوك يُضاف من الخارج', 'The decorator: behaviour added from outside'),
      B('**المزخرف** دالة تأخذ دالة وتعيد دالة جديدة تغلفها، فتفعل شيئاً قبلها أو بعدها. والسطر `@log_call` فوق `def pay` يعني تماماً `pay = log_call(pay)`.\n\nالغلاف يأخذ `*args, **kwargs` ليناسب أي دالة، ويعيد ناتج الأصلية. و`@wraps(func)` تحفظ للدالة اسمها وشرحها، وبدونها يصبح اسمها `wrapper`.\n\nستستعمل مزخرفات جاهزة أكثر مما تكتب: `@app.get(...)` في خادم الويب مثلاً. المهم الآن أن تقرأ السطر وتعرف ما يفعله.',
        'A **decorator** is a function that takes a function and returns a new one that wraps it, so it does something before or after. The line `@log_call` above `def pay` means exactly `pay = log_call(pay)`.\n\nThe wrapper takes `*args, **kwargs` to fit any function, and returns the result of the original. `@wraps(func)` keeps the function\'s name and docstring; without it the name becomes `wrapper`.\n\nYou will use ready decorators more often than you write them: `@app.get(...)` in a web server, for example. What matters now is that you can read the line and know what it does.'),
      `from functools import wraps

def log_call(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"-> {func.__name__}{args}")
        result = func(*args, **kwargs)
        print(f"<- {result}")
        return result
    return wrapper

@log_call
def pay(amount, fee=2):
    return amount + fee

total = pay(100)
print(total, pay.__name__)`,
      B('أكثر خطأ في المزخرفات: نسيان `return result`، فتعيد كل دالة مزخرفة `None`.', 'The most common decorator mistake is forgetting `return result`; then every decorated function returns `None`.'), { run: 1 }),
    L(B('`yield`: قيمة بعد قيمة', '`yield`: one value after another'),
      B('`return` تنهي الدالة. أما `yield` فتسلّم قيمة وتتوقف مؤقتاً، ثم تكمل من مكانها عند طلب التالية. الدالة التي فيها `yield` تسمى **مولّداً**.\n\nالفائدة أن البيانات لا توضع كلها في الذاكرة: يمكنك المرور على مليون سطر وفي يدك سطر واحد. ويمكنك التوقف متى شئت، فلا يُحسب الباقي.\n\nوالمولّد يُستهلك مرة واحدة: بعد المرور عليه يصبح فارغاً، فاستدعِ الدالة من جديد. وللاختصار `(x * 2 for x in items)` مولّد يُكتب مثل القائمة المختصرة بقوسين دائريين.',
        '`return` ends a function. `yield` hands over a value and pauses, then goes on from the same place when the next one is asked for. A function with `yield` in it is called a **generator**.\n\nThe gain is that the data is never all in memory: you can go through a million lines holding one. And you can stop whenever you like, so the rest is never worked out.\n\nA generator is used up after one pass: afterwards it is empty, so call the function again. In short form, `(x * 2 for x in items)` is a generator written like a list comprehension with round brackets.'),
      `def pages(items, size):
    """Give the items in groups of the given size."""
    for start in range(0, len(items), size):
        print("  preparing from", start)
        yield items[start:start + size]

for page in pages(list("abcdefgh"), 3):
    print(page)
    if "e" in page:
        break                       # the last page is never prepared

print(sum(n * n for n in range(1_000_001)))      # a million values, no list`, null, { run: 1 })
  ],
  practice: [
    P('ابنِ آلة حاسبة: قاموس فيه أربع دوال مفاتيحها `+ - * /`، ودالة `calculate(a, sign, b)` تختار منه.', 'Build a calculator: a dictionary of four functions with the keys `+ - * /`, and a function `calculate(a, sign, b)` that picks from it.', 'إضافة عملية جديدة تصبح سطراً في القاموس، ولا تلمس `calculate`.', 'A new operation becomes one line in the dictionary, and `calculate` is not touched.'),
    P('اكتب السطر نفسه بـ `map` و`filter` ثم بقائمة مختصرة، واختر الأوضح.', 'Write the same line with `map` and `filter`, then as a list comprehension, and pick the clearer one.', 'إذا احتجت إلى `lambda` فالقائمة المختصرة أقصر غالباً.', 'If you need a `lambda`, the comprehension is usually shorter.'),
    P('اصنع `make_greeting(word)` تعيد دالة تحيي بهذه الكلمة. اصنع منها اثنتين واستعملهما معاً.', 'Make `make_greeting(word)` that returns a function greeting with that word. Make two of them and use both.', 'كل واحدة تتذكر كلمتها، ولا تتأثر بالأخرى.', 'Each one remembers its word, and the other does not affect it.'),
    P('اكتب مزخرفاً `@twice` يشغّل الدالة مرتين ويعيد ناتج الثانية، وجربه على دالة تطبع.', 'Write a decorator `@twice` that runs the function two times and returns the second result, and try it on a function that prints.', 'تظهر الطباعة مرتين مع أن الاستدعاء مرة واحدة.', 'The print shows twice, although there is one call.'),
    P('اكتب مولّداً `even_numbers()` لا ينتهي (`while True`)، وخذ منه أول خمسة بـ `next` أو بحلقة فيها `break`.', 'Write an endless generator `even_numbers()` (`while True`), and take the first five with `next`, or with a loop that has a `break`.', 'لا يعلق البرنامج، لأن المولّد يعمل عند الطلب فقط.', 'The program does not hang, because the generator works only when asked.'),
    P('مرّ على المولّد نفسه مرتين واطبع ما يحدث.', 'Loop over the same generator two times and print what happens.', 'المرة الثانية فارغة ولا يظهر خطأ. لذلك يصعب اكتشاف هذا الخطأ.', 'The second time is empty and no error shows. That is why this mistake is hard to spot.')
  ],
  drills: [
    D(B('اكتب `apply_all(functions, value)` تعيد قائمة نواتج تطبيق كل دالة على القيمة.', 'Write `apply_all(functions, value)` that returns the list of results of running each function on the value.'),
      'def apply_all(functions, value):\n    pass\n', { test: 'assert apply_all([abs, str, lambda n: n * 2], -3) == [3, "-3", -6]\nassert apply_all([], 1) == []' },
      [B('كل عنصر في القائمة دالة، فتستطيع كتابة `f(value)`.', 'Every item of the list is a function, so you can write `f(value)`.'), B('`[f(value) for f in functions]`', '`[f(value) for f in functions]`')],
      'def apply_all(functions, value):\n    return [f(value) for f in functions]\n'),
    D(B('اكتب `make_discount(percent)` تعيد دالة تخصم هذه النسبة من السعر وتقرّب إلى منزلتين.', 'Write `make_discount(percent)` that returns a function taking this percent off a price, rounded to two places.'),
      'def make_discount(percent):\n    pass\n', { test: 'ten = make_discount(10)\nhalf = make_discount(50)\nassert ten(200) == 180\nassert half(99.99) == 50.0 or half(99.99) == 49.99\nassert ten(200) == 180, "each function must keep its own percent"' },
      [B('عرّف دالة داخل الدالة وأعدها دون قوسين.', 'Define a function inside the function and return it without brackets.'), B('`return apply` وليس `return apply()`', '`return apply`, not `return apply()`')],
      'def make_discount(percent):\n    def apply(price):\n        return round(price * (1 - percent / 100), 2)\n    return apply\n'),
    D(B('أصلح المزخرف: الدالة المزخرفة يجب أن تعيد ناتجها وتحتفظ باسمها.', 'Repair the decorator: the decorated function must give back its result and keep its name.'),
      'def count_calls(func):\n    def wrapper(*args, **kwargs):\n        wrapper.calls += 1\n        func(*args, **kwargs)\n    wrapper.calls = 0\n    return wrapper\n\n@count_calls\ndef double(n):\n    return n * 2\n', { test: 'assert double(4) == 8, "the wrapper gave back " + str(double(4))\ndouble(1)\nassert double.calls >= 2\nassert double.__name__ == "double", "the name is now " + double.__name__' },
      [B('الغلاف يشغّل الأصلية ولكن أين `return`؟', 'The wrapper runs the original, but where is the `return`?'), B('`from functools import wraps` ثم `@wraps(func)` فوق الغلاف.', '`from functools import wraps`, then `@wraps(func)` above the wrapper.')],
      'from functools import wraps\n\ndef count_calls(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        wrapper.calls += 1\n        return func(*args, **kwargs)\n    wrapper.calls = 0\n    return wrapper\n\n@count_calls\ndef double(n):\n    return n * 2\n'),
    D(B('اكتب مولّداً `countdown(n)` يعطي الأعداد من `n` إلى 1.', 'Write a generator `countdown(n)` that gives the numbers from `n` down to 1.'),
      'def countdown(n):\n    return 0\n', { test: 'g = countdown(3)\nassert not isinstance(g, (list, tuple, int)), "use yield, not a list"\nassert next(g) == 3\nassert list(g) == [2, 1]\nassert list(countdown(0)) == []' },
      [B('`while n > 0:` وفي داخلها `yield`.', '`while n > 0:` with a `yield` inside.'), B('أنقص `n` بعد `yield n`.', 'Lower `n` after `yield n`.')],
      'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n'),
    D(B('استبدل سلسلة `if` بقاموس دوال. الأمر غير المعروف يعيد النص `unknown`.', 'Replace the chain of `if` with a dictionary of functions. An unknown command returns the text `unknown`.'),
      'def run(command, text):\n    if command == "upper":\n        return text.upper()\n    if command == "title":\n        return text.title()\n    return "unknown"\n\nCOMMANDS = {}\n', { test: 'assert set(COMMANDS) == {"upper", "title", "size"}, "COMMANDS has " + str(sorted(COMMANDS))\nassert run("upper", "ab") == "AB"\nassert run("title", "ab cd") == "Ab Cd"\nassert run("size", "abc") == 3\nassert run("x", "ab") == "unknown"' },
      [B('أضف أمراً ثالثاً `size` قيمته `len`.', 'Add a third command, `size`, whose value is `len`.'), B('`str.upper` دالة تأخذ النص: `str.upper("ab")`.', '`str.upper` is a function that takes the text: `str.upper("ab")`.')],
      'COMMANDS = {"upper": str.upper, "title": str.title, "size": len}\n\ndef run(command, text):\n    if command not in COMMANDS:\n        return "unknown"\n    return COMMANDS[command](text)\n')
  ],
  code: [
    C(B('قائمة أوامر تكبر بسطر واحد', 'A command menu that grows by one line'),
      `items = []

def add(text):
    items.append(text)
    return f"added: {text}"

def show(_):
    return ", ".join(items) or "(empty)"

def clear(_):
    items.clear()
    return "cleared"

COMMANDS = {"add": add, "show": show, "clear": clear}

for line in ["show", "add milk", "add bread", "show", "fly", "clear", "show"]:
    name, _, rest = line.partition(" ")
    action = COMMANDS.get(name)
    print(action(rest) if action else f"unknown: {name}. Try: {', '.join(COMMANDS)}")`),
    C(B('خط أنابيب من المولّدات', 'A pipeline of generators'),
      `def lines(text):
    for line in text.splitlines():
        yield line.strip()

def amounts(rows):
    for row in rows:
        if row and not row.startswith("#"):
            yield float(row.split(",")[1])

def big_only(values, limit):
    for value in values:
        if value >= limit:
            yield value

data = """# name,amount
Sara,120.5
Omar,30

Huda,310"""

flow = big_only(amounts(lines(data)), 100)     # nothing has run yet
print(next(flow))
print(list(flow))`)
  ],
  words: [
    W('higher-order function', 'دالة تأخذ دالة أو تعيد دالة', 'a function that takes or returns a function', 'sorted(words, key=len)'),
    W('map()', 'تطبق دالة على كل عنصر', 'applies a function to every item', 'map(int, "1 2 3".split())'),
    W('filter()', 'تبقي العناصر التي تحقق الشرط', 'keeps the items that pass a condition', 'filter(None, ["a", "", "b"])'),
    W('closure', 'دالة تتذكر متغيرات من مكان ولادتها', 'a function that remembers variables from where it was made', 'saudi = make_vat(0.15)'),
    W('decorator', 'دالة تغلف دالة أخرى وتضيف إليها سلوكاً', 'a function that wraps another and adds behaviour', '@log_call'),
    W('wrapper', 'الدالة الجديدة التي تغلف الأصلية', 'the new function around the original', 'def wrapper(*args, **kwargs):'),
    W('generator', 'دالة تنتج قيمها واحدة بعد أخرى', 'a function that produces its values one by one', 'def pages(items, size):'),
    W('yield', 'يسلّم قيمة ويوقف الدالة مؤقتاً', 'hands over a value and pauses the function', 'yield items[start:start + size]')
  ],
  read: [
    R('Python HOWTO: Functional Programming', 'https://docs.python.org/3/howto/functional.html#generators', 'اقرأ قسم `Generators` فقط الآن.', 'Read only the `Generators` part for now.'),
    R('Real Python: Primer on Python Decorators', 'https://realpython.com/primer-on-python-decorators/', 'النصف الأول يكفيك هذا الأسبوع.', 'The first half is enough for this week.')
  ],
  challenge: B('اكتب مزخرفاً `@remember` يحفظ نواتج الدالة في قاموس مفتاحه المدخلات، فلا يحسب الناتج نفسه مرتين. جربه على دالة فيبوناتشي التي تستدعي نفسها، وعدّ مرات الحساب قبله وبعده.',
    'Write a decorator `@remember` that stores a function\'s results in a dictionary keyed by its inputs, so the same result is never worked out twice. Try it on a Fibonacci function that calls itself, and count the calculations before and after.'),
  quiz: [
    Q(B('ما الفرق بين `f` و`f()`؟', 'What is the difference between `f` and `f()`?'), [B('الأولى الدالة نفسها، والثانية تشغلها', 'The first is the function, the second runs it'), B('الأولى تشغلها، والثانية هي الدالة', 'The first runs it, the second is the function'), B('لا فرق إذا لم تكن لها مدخلات', 'None, when it takes no arguments'), B('الأولى خطأ في الكتابة دائماً', 'The first is always a syntax error')], B('القوسان هما أمر التشغيل. وبدونهما أنت تمسك الدالة لتمررها أو تحفظها.', 'The brackets are the order to run. Without them you hold the function, to pass it or keep it.')),
    T(B('ما ناتج `sum(map(int, "1 2 3".split()))`؟', 'What does `sum(map(int, "1 2 3".split()))` give?'), '6', B('كل نص يصبح عدداً بـ `int` ثم تُجمع الأعداد.', 'Each text becomes a number with `int`, and then the numbers are added.'), null, 'print(sum(map(int, "1 2 3".split())))'),
    Q(B('`gen = (n for n in [1, 2])`، ثم `list(gen)` مرتين. ما ناتج الثانية؟', '`gen = (n for n in [1, 2])`, then `list(gen)` twice. What does the second give?'), ['[]', '[1, 2]', '[2]', 'StopIteration'], B('المولّد يُستهلك في المرور الأول، ثم يعطي لا شيء دون خطأ.', 'A generator is used up on the first pass, and then gives nothing, without an error.'), 'gen = (n for n in [1, 2])\nlist(gen)\nprint(list(gen))'),
    Q(B('ماذا يعني السطر `@check` فوق `def pay():`؟', 'What does the line `@check` above `def pay():` mean?'), ['pay = check(pay)', 'check = pay()', 'pay = check()', 'check(pay())'], B('تُعرّف الدالة أولاً، ثم تمرر إلى المزخرف، ويأخذ الاسم ما أعاده.', 'The function is defined first, then passed to the decorator, and the name takes what it returned.')),
    Q(B('كل دالة عليها مزخرفك تعيد `None`. ما السبب الأرجح؟', 'Every function with your decorator returns `None`. What is the likely cause?'), [B('الغلاف لا يعيد ناتج الأصلية', 'The wrapper does not return the result'), B('نسيت `@wraps` فوق الغلاف', 'You forgot `@wraps` above the wrapper'), B('الدالة الأصلية بلا مدخلات', 'The original takes no arguments'), B('المزخرف مكتوب في ملف آخر', 'The decorator is in another file')], B('الغلاف شغّل الأصلية ورمى ناتجها. ونسيان `@wraps` يغيّر الاسم فقط.', 'The wrapper ran the original and threw its result away. Forgetting `@wraps` only changes the name.')),
    T(B('`add3 = make_adder(3)`، والدالة الداخلية تعيد `n + step`. ما `add3(10)`؟', '`add3 = make_adder(3)`, and the inner function returns `n + step`. What is `add3(10)`?'), '13', B('الدالة الداخلية تتذكر أن `step` قيمته 3 من وقت صنعها.', 'The inner function remembers that `step` is 3 from the time it was made.'), null, 'def make_adder(step):\n    def add(n):\n        return n + step\n    return add\nadd3 = make_adder(3)\nprint(add3(10))'),
    Q(B('متى يكون `yield` أفضل من إعادة قائمة؟', 'When is `yield` better than returning a list?'), [B('بيانات كبيرة نمر عليها مرة واحدة', 'Large data that we go through once'), B('بيانات نحتاج إلى طولها وترتيبها', 'Data whose length and order we need'), B('بيانات نمر عليها عدة مرات', 'Data that we go through many times'), B('قائمة من ثلاثة عناصر ثابتة', 'A list of three fixed items')], B('المولّد لا يعرف طوله ولا يُقرأ مرتين، ولكنه لا يملأ الذاكرة.', 'A generator does not know its length and cannot be read twice, but it does not fill the memory.')),
    T(B('الكلمة التي تسمح لدالة داخلية بتغيير متغير الدالة الخارجية:', 'The keyword that lets an inner function change a variable of the outer one:'), 'nonlocal', B('`global` تصل إلى متغيرات الملف، و`nonlocal` إلى الدالة المحيطة.', '`global` reaches the variables of the file, and `nonlocal` those of the function around.')),
    O(B('رتّب ما يحدث عند استدعاء دالة عليها `@log_call`.', 'Put in order what happens when a function with `@log_call` is called.'), [B('يبدأ الغلاف بالمدخلات', 'The wrapper starts with the inputs'), B('يطبع الغلاف سطر البداية', 'The wrapper prints the start line'), B('تعمل الدالة الأصلية وتعيد ناتجها', 'The original runs and gives its result'), B('يطبع الغلاف الناتج ثم يعيده', 'The wrapper prints the result and returns it')], B('من يستدعي الدالة يستدعي الغلاف في الحقيقة، والأصلية تعمل في داخله.', 'Whoever calls the function is really calling the wrapper, and the original runs inside it.'))
  ]
};
