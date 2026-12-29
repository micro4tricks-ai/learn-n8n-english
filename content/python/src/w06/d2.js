// Python week 6, day 2 — defaults, keyword arguments, keyword-only, *args/**kwargs, mutable defaults, partial. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('مدخلات الدالة', 'What goes into a function'),
  goal: B('تعطي المدخلات قيماً مبدئية، وتستدعي بالاسم ليكون السطر واضحاً، وتقبل أي عدد من القيم، وتتجنب فخ القائمة المبدئية.',
    'Give inputs default values, call by name so the line is clear, accept any number of values, and avoid the trap of a list as a default.'),
  learn: [
    L(B('قيمة مبدئية', 'A default value'),
      B('`def add_vat(price, rate=0.15):` تعني: إذا لم تكتب النسبة فهي 0.15. بذلك يبقى الاستدعاء المعتاد قصيراً، ويبقى التغيير ممكناً.\n\nالاسم في سطر `def` يسمى **parameter**، والقيمة التي تمررها **argument**. والمدخلات التي لها قيمة مبدئية تأتي بعد التي ليس لها.',
        '`def add_vat(price, rate=0.15):` means: when you do not write the rate, it is 0.15. The usual call stays short, and change stays possible.\n\nThe name on the `def` line is a **parameter**; the value you pass is an argument. Parameters with a default come after those without one.'),
      `def add_vat(price, rate=0.15, places=2):
    return round(price * (1 + rate), places)

print(add_vat(100))
print(add_vat(100, 0.05))
print(add_vat(99.99, places=0))
print(add_vat())`,
      B('القيمة المبدئية يجب أن تكون الاختيار الآمن والمعتاد. لا تجعل `delete=True` مبدئية أبداً.', 'The default should be the usual, safe choice. Never make `delete=True` a default.'), { run: 1, err: 1 }),
    L(B('استدعِ بالاسم', 'Call by name'),
      B('`send("sara@x.com", True, False, 3)`: ما معنى كل قيمة؟ لا أحد يعرف دون فتح الدالة. بالاسم يصبح السطر واضحاً: `send("sara@x.com", urgent=True, retries=3)`.\n\nالقيم بالاسم تأتي بعد القيم بالترتيب، وترتيبها فيما بينها حر. ويمكنك أن **تفرض** الاسم بنجمة وحدها: كل ما بعد `*` لا يُقبل إلا باسمه. افعل ذلك مع كل مدخل من نوع `True` أو `False`.',
        '`send("sara@x.com", True, False, 3)`: what does each value mean? Nobody knows without opening the function. By name the line is clear: `send("sara@x.com", urgent=True, retries=3)`.\n\nValues by name come after values by position, and their order among themselves is free. You can also **require** the name, with a lone star: whatever comes after `*` is accepted only by name. Do that for every parameter that is `True` or `False`.'),
      `def send(to, *, urgent=False, retries=1):
    return f"to {to} | urgent={urgent} | retries={retries}"

print(send("sara@x.com"))
print(send("sara@x.com", retries=3, urgent=True))
print(send("sara@x.com", True))`, null, { run: 1, err: 1 }),
    L(B('أي عدد من القيم: `*args` و`**kwargs`', 'Any number of values: `*args` and `**kwargs`'),
      B('- `*amounts` في التعريف تجمع كل القيم الزائدة في tuple.\n- `**extra` تجمع كل القيم المكتوبة بالاسم في قاموس.\n\nوعند الاستدعاء تعمل النجمتان بالعكس: `f(*values)` تفرد قائمة، و`f(**settings)` تفرد قاموساً، فيصبح كل مفتاح اسماً.\n\nستراهما كثيراً في المكتبات. وفي كودك استعملهما حين يكون العدد مجهولاً حقاً، فالأسماء الصريحة أوضح.',
        '- `*amounts` in the definition collects all the extra values in a tuple.\n- `**extra` collects all the values written by name in a dictionary.\n\nAt the call the stars work the other way: `f(*values)` spreads a list out, and `f(**settings)` spreads a dictionary, each key becoming a name.\n\nYou will see them a lot in libraries. In your own code use them when the number is truly unknown; plain names are clearer.'),
      `def total(*amounts, discount=0):
    return sum(amounts) - discount

print(total(10, 20, 30), total(), total(50, discount=5))
print(total(*[1, 2, 3]))

def log(message, **details):
    extra = " ".join(f"{k}={v}" for k, v in details.items())
    print(message, extra)

log("order saved", id=7, city="Abha")
settings = {"id": 8, "user": "omar"}
log("order sent", **settings)`, null, { run: 1 }),
    L(B('الفخ: قائمة كقيمة مبدئية', 'The trap: a list as a default'),
      B('القيمة المبدئية تُنشأ **مرة واحدة** عند تعريف الدالة، وليس عند كل استدعاء. مع رقم أو نص لا يهم ذلك. ومع قائمة أو قاموس تبقى الإضافات من استدعاء إلى آخر.\n\nالحل نمط ثابت احفظه: `items=None` في التعريف، ثم في أول الدالة `if items is None: items = []`.',
        'The default is made **once**, when the function is defined, and not at every call. With a number or a text it does not matter. With a list or a dictionary, what you add stays from one call to the next.\n\nThe answer is a fixed pattern to remember: `items=None` in the definition, then at the top of the function `if items is None: items = []`.'),
      `def bad_add(item, items=[]):
    items.append(item)
    return items

print(bad_add("pen"))
print(bad_add("bag"))            # the pen is still there

def good_add(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(good_add("pen"))
print(good_add("bag"))`,
      B('الخطأ لا يظهر في أول تجربة، بل عند الاستدعاء الثاني. لذلك جرّب كل دالة مرتين على الأقل.', 'The mistake does not show on the first try, only at the second call. So try every function at least twice.'), { run: 1 }),
    L(B('ثبّت بعض القيم: `partial`', 'Fix some of the values: `partial`'),
      B('تستدعي `send` عشرين مرة بالإعدادات نفسها؟ `functools.partial` تصنع نسخة من الدالة فيها قيم مثبتة مسبقاً، فتكتب ما يتغير فقط. ويبقى تغيير القيمة المثبتة ممكناً بالاسم.\n\nأفضل استعمال لها وضع التجربة `dry_run`: نسخة لا ترسل شيئاً فعلاً، تجرب بها برنامجك كله بأمان.',
        'Do you call `send` twenty times with the same settings? `functools.partial` makes a version of the function with some values already fixed, so you write only what changes. You can still change a fixed value by its name.\n\nIts best use is a `dry_run` mode: a version that sends nothing for real, with which you try your whole program safely.'),
      `from functools import partial

def send(to, text, *, sender="shop@x.com", dry_run=False):
    action = "would send" if dry_run else "SENT"
    return f"{action} {text!r} from {sender} to {to}"

test_send = partial(send, dry_run=True)
for address in ["sara@x.com", "omar@x.com"]:
    print(test_send(address, "Your order is ready"))
print(test_send("ali@x.com", "Hi", sender="info@x.com"))
print(send("ali@x.com", "Hi"))`, null, { run: 1 })
  ],
  practice: [
    P('اكتب `invoice_number(n, prefix="INV", width=4)` تعيد مثل `INV-0042`.', 'Write `invoice_number(n, prefix="INV", width=4)` that gives something like `INV-0042`.', 'جرّبها بالقيم المبدئية، ثم بـ `prefix="Q"`، ثم بـ `width=6`.', 'Try it with the defaults, then with `prefix="Q"`, then with `width=6`.'),
    P('خذ دالة من أمس لها مدخل `True/False`، واجعله لا يُقبل إلا بالاسم.', 'Take one of yesterday’s functions with a `True/False` parameter and accept it only by name.', 'الاستدعاء القديم يعطي `TypeError: ... takes 1 positional argument but 2 were given`.', 'The old call gives `TypeError: ... takes 1 positional argument but 2 were given`.'),
    P('اكتب `biggest(*numbers)` تعيد الأكبر، و`None` إذا لم تمرر شيئاً.', 'Write `biggest(*numbers)` that gives the largest, and `None` when nothing is passed.', 'جرّب `biggest()` و`biggest(4)` و`biggest(*[3, 9, 1])`.', 'Try `biggest()`, `biggest(4)` and `biggest(*[3, 9, 1])`.'),
    P('اكتب دالة بقائمة مبدئية `[]` واستدعها ثلاث مرات، ثم أصلحها.', 'Write a function with a default list `[]`, call it three times, then repair it.', 'اطبع الناتج بعد كل استدعاء لترى التراكم.', 'Print the result after each call to see it pile up.'),
    P('احفظ إعدادات في قاموس ومررها إلى دالة بـ `**`. ثم أضف مفتاحاً لا تعرفه الدالة.', 'Keep settings in a dictionary and pass them to a function with `**`. Then add a key the function does not know.', '`TypeError: ... got an unexpected keyword argument`. هذه حماية من الأخطاء الإملائية.', '`TypeError: ... got an unexpected keyword argument`. It protects you from spelling mistakes.'),
    P('أضف `dry_run` إلى دالة تحذف عناصر من قائمة: تطبع ما ستحذفه ولا تحذف.', 'Add `dry_run` to a function that deletes items from a list: it prints what it would delete and deletes nothing.', 'استعمل هذا النمط مع كل دالة تحذف أو ترسل، من الآن.', 'Use this pattern with every function that deletes or sends, from now on.')
  ],
  drills: [
    D(B('أضف إلى `greet` مدخلاً `greeting` قيمته المبدئية `"Hello"`.', 'Give `greet` a parameter `greeting` whose default is `"Hello"`.'),
      'def greet(name):\n    return f"Hello, {name}"\n', { test: 'assert greet("Sara") == "Hello, Sara"\nassert greet("Omar", greeting="Hi") == "Hi, Omar"' },
      [B('القيمة المبدئية تُكتب في سطر `def`.', 'The default is written on the `def` line.'), B('`def greet(name, greeting="Hello"):`', '`def greet(name, greeting="Hello"):`')],
      'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}"\n'),
    D(B('أصلح الدالة ليبدأ كل استدعاء بقائمة جديدة.', 'Repair the function so that each call starts with a new list.'),
      'def collect(x, bag=[]):\n    bag.append(x)\n    return bag\n', { test: 'assert collect(1) == [1]\nassert collect(2) == [2], "the second call gave more than [2]"\nassert collect(3, [9]) == [9, 3]' },
      [B('ضع `None` مبدئية.', 'Use `None` as the default.'), B('`if bag is None: bag = []`', '`if bag is None: bag = []`')],
      'def collect(x, bag=None):\n    if bag is None:\n        bag = []\n    bag.append(x)\n    return bag\n'),
    D(B('اكتب `average(*numbers)` تقبل أي عدد من الأرقام، وتعيد 0 إذا لم يوجد أي رقم.', 'Write `average(*numbers)` that accepts any number of values, and gives 0 when there are none.'),
      'def average(numbers):\n    return sum(numbers) / len(numbers)\n', { test: 'assert average(2, 4, 6) == 4\nassert average(5) == 5\nassert average() == 0' },
      [B('النجمة تجمعها في tuple.', 'The star collects them in a tuple.'), B('`if not numbers: return 0`', '`if not numbers: return 0`')],
      'def average(*numbers):\n    if not numbers:\n        return 0\n    return sum(numbers) / len(numbers)\n'),
    D(B('استدعِ `order` مرة واحدة بقيم القاموس `data` كلها، واحفظ الناتج في `result`.', 'Call `order` once with all the values of the dictionary `data`, and store the result in `result`.'),
      'def order(item, qty=1, city="Riyadh"):\n    return f"{qty} x {item} to {city}"\n\ndata = {"item": "pen", "city": "Abha", "qty": 4}\nresult = order(data)\n', { test: 'assert result == "4 x pen to Abha", result' },
      [B('كل مفتاح يصبح اسم مدخل.', 'Each key becomes the name of a parameter.'), B('`order(**data)`', '`order(**data)`')],
      'def order(item, qty=1, city="Riyadh"):\n    return f"{qty} x {item} to {city}"\n\ndata = {"item": "pen", "city": "Abha", "qty": 4}\nresult = order(**data)\n'),
    D(B('غيّر `delete` بحيث لا يُقبل `force` إلا باسمه.', 'Change `delete` so that `force` is accepted only by its name.'),
      'def delete(name, force=False):\n    return (name, force)\n', { test: 'assert delete("a") == ("a", False)\nassert delete("a", force=True) == ("a", True)\ntry:\n    delete("a", True)\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("delete(\'a\', True) should be refused")' },
      [B('نجمة وحدها بين المدخلين.', 'A lone star between the two parameters.'), B('`def delete(name, *, force=False):`', '`def delete(name, *, force=False):`')],
      'def delete(name, *, force=False):\n    return (name, force)\n')
  ],
  code: [
    C(B('رسالة من قالب وقيم بالاسم', 'A message from a template and named values'),
      `def fill(template, **values):
    """Return the template with each {name} replaced by its value."""
    for name, value in values.items():
        template = template.replace("{" + name + "}", str(value))
    return template

text = "Dear {name}, invoice {number} of {amount} SAR is due."
print(fill(text, name="Sara", number="INV-042", amount=1200))`),
    C(B('جدول من أي قائمة قواميس', 'A table from any list of dictionaries'),
      `def show_table(rows, columns=None, *, gap=2):
    """Print the rows as a table; all the columns unless you choose some."""
    if not rows:
        print("(no rows)")
        return
    if columns is None:
        columns = list(rows[0])
    for row in [dict(zip(columns, columns)), *rows]:
        cells = []
        for c in columns:
            width = max(len(str(r.get(c, ""))) for r in rows + [{c: c}])
            cells.append(f"{str(row.get(c, '')):<{width}}")
        print((" " * gap).join(cells).rstrip())

data = [{"id": 1, "name": "Sara", "city": "Riyadh"}, {"id": 12, "name": "Omar"}]
show_table(data)
show_table(data, ["name", "id"], gap=4)`)
  ],
  words: [
    W('parameter', 'اسم مدخل في سطر `def`', 'the name of an input on the `def` line', 'def add_vat(price):'),
    W('default value', 'قيمة تُستعمل إذا لم تمرر غيرها', 'the value used when you pass no other', 'rate=0.15'),
    W('keyword argument', 'قيمة ممررة باسمها', 'a value passed by its name', 'send(to, urgent=True)'),
    W('keyword-only', 'مدخل لا يُقبل إلا باسمه', 'a parameter accepted only by name', 'def send(to, *, urgent=False)'),
    W('*args', 'تجمع القيم الزائدة في tuple', 'collects the extra values in a tuple', 'def total(*amounts):'),
    W('**kwargs', 'تجمع القيم المسماة في قاموس', 'collects the named values in a dictionary', 'def log(message, **details):'),
    W('partial', 'نسخة من دالة فيها قيم مثبتة', 'a version of a function with some values fixed', 'partial(send, dry_run=True)')
  ],
  read: [
    R('Python Tutorial: More on Defining Functions', 'https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions', 'الجزء 4.9 حتى `Unpacking Argument Lists`. فيه تحذير القائمة المبدئية بمثاله.', 'Section 4.9 up to `Unpacking Argument Lists`. It has the warning about the default list, with an example.'),
    R('functools.partial', 'https://docs.python.org/3/library/functools.html#functools.partial', 'التعريف والمثال القصير يكفيان.', 'The definition and the short example are enough.')
  ],
  challenge: B('اكتب `make_report(rows, *, title="Report", columns=None, sort_by=None, limit=None)` تعيد نص تقرير كامل. كل خيار اختياري، والاستدعاء بلا خيارات يعطي تقريراً سليماً. ثم اصنع منها نسختين بـ `partial`.',
    'Write `make_report(rows, *, title="Report", columns=None, sort_by=None, limit=None)` that gives back the text of a whole report. Every option is optional, and a call with none gives a good report. Then make two versions of it with `partial`.'),
  quiz: [
    T(B('`def f(a, b=10): return a + b`. ما ناتج `f(1)`؟', '`def f(a, b=10): return a + b`. What is `f(1)`?'), '11', B('لم تمرر `b`، فأخذت قيمتها المبدئية وهي 10.', 'You passed no `b`, so it took its default, 10.'), null, 'def f(a, b=10):\n    return a + b\nprint(f(1))'),
    Q(B('أي تعريف مرفوض؟', 'Which definition is refused?'), ['def f(a=1, b):', 'def f(a, b=1):', 'def f(*a, b):', 'def f(a, *, b):'], B('مدخل دون قيمة مبدئية لا يأتي بعد مدخل له قيمة، إلا بعد نجمة.', 'A parameter without a default cannot follow one with a default, except after a star.')),
    Q(B('لماذا `send(to, urgent=True)` أفضل من `send(to, True)`؟', 'Why is `send(to, urgent=True)` better than `send(to, True)`?'), [B('القارئ يفهم معنى القيمة', 'The reader knows what the value means'), B('البرنامج يعمل أسرع قليلاً', 'The program runs a little faster'), B('بايثون ترفض `True` وحدها', 'Python refuses a lone `True`'), B('القيمة تُحفظ بين الاستدعاءات', 'The value is kept between calls')], B('والسطر يبقى صحيحاً حتى لو تغير ترتيب المدخلات في الدالة لاحقاً.', 'The line also stays right if the order of the parameters changes later.')),
    T(B('`def f(*n): return len(n)`. ما ناتج `f(5, 6, 7)`؟', '`def f(*n): return len(n)`. What is `f(5, 6, 7)`?'), '3', B('جُمعت القيم الثلاث في tuple واحد طوله 3.', 'The three values were collected in one tuple of length 3.'), null, 'def f(*n):\n    return len(n)\nprint(f(5, 6, 7))'),
    Q(B('`def add(x, box=[])` تضيف إلى `box` وتعيدها. ماذا يعيد `add(2)` بعد `add(1)`؟', '`def add(x, box=[])` appends to `box` and returns it. What does `add(2)` give after `add(1)`?'), ['[1, 2]', '[2]', '[1]', '[2, 1]'], B('القائمة المبدئية واحدة لكل الاستدعاءات. استعمل `None` ثم أنشئها داخل الدالة.', 'The default list is one for all calls. Use `None` and make it inside the function.'), 'def add(x, box=[]):\n    box.append(x)\n    return box\nadd(1)\nprint(add(2))'),
    Q(B('ما نوع `details` في `def log(msg, **details)`؟', 'What type is `details` in `def log(msg, **details)`?'), ['dict', 'tuple', 'list', 'str'], B('الأسماء مفاتيح والقيم قيمها. ونجمة واحدة تعطي tuple.', 'The names are the keys and the values their values. A single star gives a tuple.'), 'def log(msg, **details):\n    return type(details).__name__\nprint(log("a", b=1))'),
    Q(B('`opts = {"retries": 3}`. كيف تمررها إلى `send(to, retries=1)`؟', '`opts = {"retries": 3}`. How do you pass it to `send(to, retries=1)`?'), ['send("a", **opts)', 'send("a", *opts)', 'send("a", opts)', 'send("a", retries=opts)'], B('نجمتان تفردان القاموس إلى أسماء وقيم. ونجمة واحدة تمرر المفتاح نفسه.', 'Two stars spread the dictionary into names and values. One star passes the key itself.')),
    Q(B('ما فائدة `dry_run=True`؟', 'What is `dry_run=True` for?'), [B('ترى ما سيحدث دون تنفيذه', 'You see what would happen, and nothing does'), B('يعمل البرنامج دون إنترنت', 'The program works without internet'), B('يحذف الملفات القديمة أولاً', 'Old files are deleted first'), B('يعيد المحاولة عند كل فشل', 'It tries again after each failure')], B('مهم قبل كل حذف أو إرسال جماعي. اقرأ الناتج ثم شغّل الحقيقي.', 'Important before any mass delete or send. Read the output, then do the real run.')),
    O(B('رتّب إضافة خيار جديد إلى دالة مستعملة في أماكن كثيرة.', 'Put the adding of a new option to a function used in many places in order.'), [B('أضفه بعد `*` بقيمة تحفظ السلوك القديم', 'Add it after `*` with a default that keeps the old behaviour'), B('جرّب استدعاء قديماً كما هو', 'Try an old call as it is'), B('جرّب استدعاء بالخيار الجديد', 'Try a call with the new option'), B('حدّث الـ docstring', 'Update the docstring')], B('القيمة المبدئية تحمي كل الأماكن القديمة، فلا تحتاج إلى تعديلها.', 'The default protects all the old places, so none of them has to change.'))
  ]
};
