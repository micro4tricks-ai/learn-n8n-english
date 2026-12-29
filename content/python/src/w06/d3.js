// Python week 6, day 3 — scope, global, pure functions, side effects, passing mutable values, constants. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ما بداخل الدالة وما خارجها', 'Inside the function and outside it'),
  goal: B('تعرف أين يعيش كل متغير، ولماذا نتجنب `global`، وتكتب دوال لا تغيّر شيئاً خارجها، فيسهل اختبارها والثقة بها.',
    'Know where each variable lives, why we avoid `global`, and write functions that change nothing outside themselves, so they are easy to test and trust.'),
  learn: [
    L(B('متغير يولد مع الاستدعاء ويختفي بعده', 'A variable born with the call and gone after it'),
      B('ما تنشئه داخل الدالة **محلي**: يولد عند الاستدعاء ويختفي عند انتهائها، ولا يُرى من الخارج. لذلك يمكن لعشر دوال أن تستعمل الاسم `total` دون أن تتعارض.\n\nوالمتغير المكتوب في أول الملف خارج الدوال **عام**، ويمكن لأي دالة أن **تقرأه**. وإذا كتبت داخل الدالة `rate = 0.05` فأنت تنشئ متغيراً محلياً جديداً بالاسم نفسه، والعام يبقى كما هو.',
        'What you make inside a function is **local**: it is born at the call, disappears when the function ends, and cannot be seen from outside. So ten functions can all use the name `total` without a clash.\n\nA variable written at the top of the file, outside the functions, is **global**, and any function can **read** it. When you write `rate = 0.05` inside a function, you make a new local variable with the same name, and the global one stays as it was.'),
      `rate = 0.15                  # global

def tax(price):
    amount = price * rate    # amount is local; rate is read from outside
    return amount

def other():
    rate = 0.05              # a new local name
    return rate

print(tax(100), other(), rate)
print(amount)`, null, { run: 1, err: 1 }),
    L(B('`global`، ولماذا نتجنبها', '`global`, and why we avoid it'),
      B('إذا كتبت `count += 1` داخل دالة و`count` عام، ظهر `UnboundLocalError`: وجود `=` يجعل الاسم محلياً في الدالة كلها، وهو بلا قيمة بعد.\n\nالكلمة `global count` تسمح بالتغيير، ولكنها تجعل نتيجة الدالة تعتمد على ما حدث قبلها في أي مكان. حين يخطئ الرقم لا تعرف من غيّره.\n\nالبديل: مرّر القيمة وأعد الجديدة: `count = add_one(count)`. كل تغيير يظهر في السطر الذي حدث فيه.',
        'If you write `count += 1` inside a function while `count` is global, you get an `UnboundLocalError`: the `=` makes the name local in the whole function, and it has no value yet.\n\nThe word `global count` allows the change, but then the result of the function depends on what happened before, anywhere. When the number is wrong you do not know who changed it.\n\nInstead, pass the value in and give the new one back: `count = add_one(count)`. Every change shows on the line where it happens.'),
      `count = 0

def add_one(value):
    return value + 1

count = add_one(count)
count = add_one(count)
print(count)

def broken():
    count += 1

broken()`, null, { run: 1, err: 1 }),
    L(B('الدالة النقية', 'The pure function'),
      B('الدالة **النقية** لها شرطان:\n\n1. ناتجها يعتمد على مدخلاتها فقط: المدخلات نفسها تعطي الناتج نفسه دائماً.\n2. لا تغيّر شيئاً خارجها: لا طباعة ولا ملفات ولا تعديل قائمة وصلتها.\n\nكل ما عدا ذلك يسمى **أثراً جانبياً**. البرنامج المفيد يحتاج إلى آثار جانبية، فهو يحفظ ويرسل ويطبع. ولكن اجمعها في دوال قليلة واضحة، واجعل الحساب كله نقياً، فتختبره في سطر واحد.',
        'A **pure** function meets two conditions:\n\n1. Its result depends only on its inputs: the same inputs always give the same result.\n2. It changes nothing outside: no printing, no files, no editing of a list it received.\n\nAnything else is called a **side effect**. A useful program needs side effects, since it saves, sends and prints. But gather them in a few clear functions and keep all the calculating pure, so you can test it in one line.'),
      `def invoice_total(lines, rate=0.15):
    """Pure: works out the total and touches nothing else."""
    subtotal = sum(price * qty for price, qty in lines)
    return round(subtotal * (1 + rate), 2)

def print_invoice(name, lines):
    """Side effect: this one talks to the screen."""
    print(f"{name}: {invoice_total(lines):,.2f} SAR")

print_invoice("Sara", [(45, 2), (7.5, 4)])
print(invoice_total([(100, 1)]) == 115.0)       # testing takes one line`, null, { run: 1 }),
    L(B('قائمة وصلت إليك ليست ملكك', 'A list you received is not yours'),
      B('حين تمرر قائمة إلى دالة لا تُنسخ. الاسم داخل الدالة اسم ثانٍ للقائمة نفسها، وهذا فخ الأسبوع الرابع من جديد. فإذا عدّلتها الدالة تغيرت عند من استدعاها، وهو لا يتوقع ذلك.\n\nابنِ قائمة جديدة وأعدها. وإذا كان التعديل في المكان هو الهدف فقله في الاسم والشرح، وأعد `None` كما تفعل `list.sort`.',
        'A list passed to a function is not copied. The name inside the function is a second name for the same list: the trap of week four again. So if the function edits it, it changes for the caller, who does not expect that.\n\nBuild a new list and return it. If editing in place is the aim, say so in the name and the docstring, and return `None`, as `list.sort` does.'),
      `def discount_bad(prices):
    for i in range(len(prices)):
        prices[i] *= 0.9
    return prices

def discount(prices):
    return [p * 0.9 for p in prices]

mine = [100, 200]
print(discount(mine), mine)          # mine is safe
print(discount_bad(mine), mine)      # mine changed`,
      B('الأرقام والنصوص لا تسبب هذا، لأنها لا تتغير. الخطر مع القوائم والقواميس والمجموعات.', 'Numbers and texts do not cause this, because they never change. The danger is with lists, dictionaries and sets.'), { run: 1 }),
    L(B('ثوابت في أعلى الملف', 'Fixed values at the top of the file'),
      B('قراءة قيمة عامة ثابتة ليست مشكلة. اكتبها في أول الملف بحروف كبيرة: `VAT_RATE = 0.15`. الحروف الكبيرة اتفاق بين المبرمجين يعني «لا تغيّرها أثناء العمل»، وبايثون لا تمنعك.\n\nوالأفضل أن تكون القيمة المبدئية لمدخل: `def add_vat(price, rate=VAT_RATE)`. هكذا تُستعمل وحدها في العمل، وتستطيع تغييرها في الاختبار.\n\nالمعلومات السرية مثل كلمات المرور لا تُكتب هنا أبداً. مكانها في الأسبوع القادم.',
        'Reading a fixed global value is not a problem. Write it at the top of the file in capitals: `VAT_RATE = 0.15`. Capitals are an agreement among programmers that means “do not change this while running”; Python does not stop you.\n\nBetter still, make it the default of a parameter: `def add_vat(price, rate=VAT_RATE)`. Then it is used by itself at work, and you can change it in a test.\n\nSecrets such as passwords are never written here. Their place comes next week.'),
      `VAT_RATE = 0.15
FREE_SHIPPING_FROM = 500
CITIES_WITH_BRANCH = ("Riyadh", "Jeddah")        # a tuple cannot change by mistake

def order_total(amount, city, *, rate=VAT_RATE):
    """Return what the customer pays, with shipping and VAT."""
    shipping = 0 if amount >= FREE_SHIPPING_FROM or city in CITIES_WITH_BRANCH else 40
    return round((amount + shipping) * (1 + rate), 2)

print(order_total(100, "Abha"), order_total(100, "Riyadh"), order_total(600, "Abha"))
print(order_total(100, "Riyadh", rate=0))`, null, { run: 1 })
  ],
  practice: [
    P('اكتب متغيراً داخل دالة واطبعه خارجها. اقرأ الخطأ، ثم أعد القيمة بـ `return`.', 'Make a variable inside a function and print it outside. Read the error, then give the value back with `return`.', '`NameError`، لأن المتغير اختفى مع نهاية الدالة.', '`NameError`, because the variable disappeared when the function ended.'),
    P('اكتب عدّاداً بـ `global`، ثم أعد كتابته بمدخل و`return`.', 'Write a counter with `global`, then rewrite it with a parameter and `return`.', 'في الطريقة الثانية تستطيع أن تعدّ شيئين بالدالة نفسها.', 'In the second way you can count two different things with the same function.'),
    P('صنّف خمس دوال كتبتها هذا الأسبوع: نقية، أم لها أثر جانبي؟', 'Sort five functions you wrote this week: pure, or with a side effect?', 'كل دالة فيها `print` أو `input` لها أثر جانبي.', 'Every function with a `print` or an `input` has a side effect.'),
    P('اكتب `add_item(cart, item)` لا تغيّر السلة الأصلية وتعيد سلة جديدة، واثبت ذلك بالطباعة.', 'Write `add_item(cart, item)` that leaves the original cart alone and returns a new one, and prove it by printing.', '`return cart + [item]` أو `[*cart, item]`.', '`return cart + [item]`, or `[*cart, item]`.'),
    P('خذ برنامجاً قديماً، وانقل كل رقم ثابت فيه إلى أول الملف باسم بحروف كبيرة.', 'Take an old program and move every fixed number to the top of the file under a name in capitals.', 'رقم مثل `0.15` في وسط الكود لا يخبرك بمعناه، والاسم يخبرك.', 'A number such as `0.15` in the middle of the code does not tell you what it means; a name does.'),
    P('قسّم دالة تحسب وتطبع معاً إلى دالتين: واحدة تعيد النص، وأخرى تطبعه.', 'Split a function that calculates and prints into two: one returns the text, the other prints it.', 'الأولى تختبرها بمقارنة نص، وتستعملها لاحقاً لإرسال بريد.', 'You can test the first by comparing text, and use it later to send an email.')
  ],
  drills: [
    D(B('أصلح الدالة لتعيد العدد الجديد دون `global`، ثم استعملها ليصبح `count` بقيمة 2.', 'Repair the function to give back the new number without `global`, then use it so that `count` becomes 2.'),
      'count = 0\ndef add_one():\n    count += 1\nadd_one()\nadd_one()\n', { test: 'assert count == 2, "count = " + str(count)\nassert add_one(10) == 11, "add_one(10) should give 11"' },
      [B('القيمة تدخل من القوسين وتخرج بـ `return`.', 'The value goes in through the brackets and comes out with `return`.'), B('`count = add_one(count)` مرتين.', '`count = add_one(count)`, twice.')],
      'count = 0\ndef add_one(value):\n    return value + 1\ncount = add_one(count)\ncount = add_one(count)\n'),
    D(B('غيّر `top_first` لتعيد نسخة مرتبة من الأكبر دون تغيير القائمة الأصلية.', 'Change `top_first` to give back a copy sorted from the largest, without changing the original list.'),
      'def top_first(values):\n    values.sort(reverse=True)\n    return values\n', { test: 'data = [3, 9, 1]\nassert top_first(data) == [9, 3, 1]\nassert data == [3, 9, 1], "the original list changed: " + str(data)' },
      [B('واحدة من دالتي الترتيب تعيد قائمة جديدة.', 'One of the two ways to sort gives a new list.'), B('`return sorted(values, reverse=True)`', '`return sorted(values, reverse=True)`')],
      'def top_first(values):\n    return sorted(values, reverse=True)\n'),
    D(B('اجعل `with_vat` تأخذ النسبة مدخلاً قيمته المبدئية `VAT_RATE`.', 'Make `with_vat` take the rate as a parameter whose default is `VAT_RATE`.'),
      'VAT_RATE = 0.15\ndef with_vat(price):\n    return round(price * 1.15, 2)\n', { test: 'assert with_vat(100) == 115\nassert with_vat(100, rate=0) == 100\nassert with_vat(200, rate=0.05) == 210' },
      [B('الثابت يُكتب في سطر `def`.', 'The fixed value goes on the `def` line.'), B('`def with_vat(price, rate=VAT_RATE):`', '`def with_vat(price, rate=VAT_RATE):`')],
      'VAT_RATE = 0.15\ndef with_vat(price, rate=VAT_RATE):\n    return round(price * (1 + rate), 2)\n'),
    D(B('اجعل `mark_paid` تعيد سجلاً جديداً فيه `paid` بقيمة `True`، والسجل الأصلي لا يتغير.', 'Make `mark_paid` give back a new record with `paid` set to `True`, leaving the original record alone.'),
      'def mark_paid(order):\n    order["paid"] = True\n    return order\n', { test: 'o = {"id": 1, "paid": False}\nassert mark_paid(o) == {"id": 1, "paid": True}\nassert o == {"id": 1, "paid": False}, "the original record changed"' },
      [B('انثر السجل في قاموس جديد.', 'Spread the record into a new dictionary.'), B('`return {**order, "paid": True}`', '`return {**order, "paid": True}`')],
      'def mark_paid(order):\n    return {**order, "paid": True}\n'),
    D(B('اكتب `receipt(lines)` تعيد نصاً (لا تطبعه) فيه سطر لكل منتج وسطر المجموع، كما في الاختبار.', 'Write `receipt(lines)` that returns a text (and does not print it) with a line per product and a total line, as in the test.'),
      'def receipt(lines):\n    for name, price in lines:\n        print(name, price)\n', { test: 'assert receipt([("pen", 5), ("bag", 20)]) == "pen 5\\nbag 20\\nTotal 25", repr(receipt([("pen", 5), ("bag", 20)]))' },
      [B('ابنِ قائمة أسطر ثم اجمعها.', 'Build a list of lines, then join them.'), B('`"\\n".join(rows)`', '`"\\n".join(rows)`')],
      'def receipt(lines):\n    rows = [f"{name} {price}" for name, price in lines]\n    rows.append(f"Total {sum(price for _, price in lines)}")\n    return "\\n".join(rows)\n')
  ],
  code: [
    C(B('حساب نقي في الوسط، والطباعة على الطرف', 'Pure sums in the middle, printing at the edge'),
      `def parse(text):
    """Text -> list of (name, amount)."""
    rows = [line.split(";") for line in text.splitlines() if line.strip()]
    return [(name.strip(), float(amount)) for name, amount in rows]

def summarise(rows):
    """List of rows -> a dictionary of totals."""
    totals = {}
    for name, amount in rows:
        totals[name] = totals.get(name, 0) + amount
    return totals

def report(totals):
    """Dictionary -> the text of the report."""
    return "\\n".join(f"{name:<8}{total:>8.2f}" for name, total in sorted(totals.items()))

print(report(summarise(parse("Sara;120\\nOmar;80\\nSara;30.5"))))     # the only side effect`),
    C(B('الحالة في قاموس واحد يمر بين الدوال', 'The state in one dictionary passed between functions'),
      `def new_game(limit=3):
    return {"tries": 0, "limit": limit, "won": False}

def guess(game, number, secret):
    """Return a new state after one guess."""
    return {**game, "tries": game["tries"] + 1, "won": number == secret}

def is_over(game):
    return game["won"] or game["tries"] >= game["limit"]

game = new_game()
for number in [4, 7, 9]:
    if is_over(game):
        break
    game = guess(game, number, secret=7)
    print(number, game)`)
  ],
  words: [
    W('scope', 'المكان الذي يُرى فيه الاسم', 'the area where a name can be seen', 'amount exists only inside tax()'),
    W('local variable', 'متغير يعيش داخل الدالة فقط', 'a variable that lives only inside a function', 'amount = price * rate'),
    W('global variable', 'متغير في مستوى الملف تراه كل الدوال', 'a file-level variable that every function sees', 'VAT_RATE = 0.15'),
    W('UnboundLocalError', 'خطأ قراءة اسم محلي قبل أن يأخذ قيمة', 'the error for reading a local name before it has a value', 'count += 1 inside a function'),
    W('pure function', 'ناتجها من مدخلاتها فقط ولا تغيّر شيئاً', 'its result comes only from its inputs and it changes nothing', 'invoice_total(lines)'),
    W('side effect', 'كل ما تفعله الدالة غير إعادة قيمة', 'anything a function does besides giving a value back', 'printing, saving, sending')
  ],
  read: [
    R('Python FAQ: local and global variables', 'https://docs.python.org/3/faq/programming.html#what-are-the-rules-for-local-and-global-variables-in-python', 'اقرأ هذا السؤال والذي قبله عن `UnboundLocalError`.', 'Read this question and the one before it, about `UnboundLocalError`.'),
    R('Python Tutor', 'https://pythontutor.com/python-compiler.html', 'الصق مثال `discount_bad` وشاهد كيف يصل السهم إلى القائمة نفسها.', 'Paste the `discount_bad` example and watch the arrow reach the same list.')
  ],
  challenge: B('أعد كتابة صندوق المتجر من الأسبوع الثالث بحيث تكون كل العمليات دوال نقية تأخذ السلة وتعيد سلة جديدة، والحلقة وحدها تقرأ وتطبع. ثم أضف `undo` بسطرين.',
    'Rewrite the shop cashier of week three so that every action is a pure function that takes the cart and returns a new one, and only the loop reads and prints. Then add `undo` in two lines.'),
  quiz: [
    T(B('`x = 5`، والدالة `def f(): x = 9`. ما قيمة `x` بعد `f()`؟', '`x = 5`, and the function `def f(): x = 9`. What is `x` after `f()`?'), '5', B('داخل الدالة نشأ متغير محلي بالاسم نفسه ثم اختفى.', 'Inside the function a local variable with the same name was made, then disappeared.'), null, 'x = 5\ndef f():\n    x = 9\nf()\nprint(x)'),
    Q(B('`total = 0` في أول الملف، وداخل دالة `total += 5`. ماذا يحدث عند الاستدعاء؟', '`total = 0` is at the top of the file, and a function has `total += 5`. What happens at the call?'), ['UnboundLocalError', B('يصبح `total` بقيمة 5', '`total` becomes 5'), B('لا يحدث شيء', 'nothing happens'), 'SyntaxError'], B('علامة `=` تجعل الاسم محلياً في الدالة كلها، فتقرؤه قبل أن يأخذ قيمة.', 'The `=` makes the name local in the whole function, so it is read before it has a value.')),
    Q(B('أي دالة نقية؟', 'Which function is pure?'), [B('تعيد مجموع قائمة', 'One that returns the sum of a list'), B('تطبع مجموع قائمة', 'One that prints the sum of a list'), B('تضيف المجموع إلى القائمة', 'One that appends the sum to the list'), B('تحفظ المجموع في ملف', 'One that saves the sum in a file')], B('الأخريات تغيّر شيئاً خارجها: الشاشة أو القائمة أو الملف.', 'The others change something outside: the screen, the list or a file.')),
    Q(B('لماذا يصعب تتبع برنامج فيه كثير من `global`؟', 'Why is a program with a lot of `global` hard to follow?'), [B('أي دالة قد تكون غيّرت القيمة', 'Any function may have changed the value'), B('الأسماء العامة أطول من غيرها', 'Global names are longer than others'), B('بايثون تنسى القيم العامة', 'Python forgets global values'), B('لا يمكن طباعة قيمة عامة', 'A global value cannot be printed')], B('عند الخطأ تفحص البرنامج كله، بدلاً من دالة واحدة ومدخلاتها.', 'When something is wrong you search the whole program, not one function and its inputs.')),
    T(B('`def f(a): a.append(1)`، ثم `b = []`، ثم `f(b)`، ثم `f(b)`. ما `len(b)`؟', '`def f(a): a.append(1)`, then `b = []`, then `f(b)`, then `f(b)`. What is `len(b)`?'), '2', B('القائمة لا تُنسخ عند التمرير، فكل استدعاء أضاف إليها.', 'The list is not copied when passed, so each call added to it.'), null, 'def f(a):\n    a.append(1)\nb = []\nf(b)\nf(b)\nprint(len(b))'),
    Q(B('أي سطر يعيد قاموساً جديداً دون تغيير `order`؟', 'Which line gives back a new dictionary without changing `order`?'), ['return {**order, "ok": True}', 'order["ok"] = True; return order', 'return order.update({"ok": True})', 'order.ok = True; return order'], B('`update` تغيّر الأصل وتعيد `None`، فهي خاطئة لسببين.', '`update` changes the original and returns `None`, so it is wrong twice.')),
    Q(B('ماذا تعني الحروف الكبيرة في `MAX_TRIES = 3`؟', 'What do the capitals in `MAX_TRIES = 3` mean?'), [B('قيمة لا نغيّرها أثناء العمل', 'A value we do not change while running'), B('قيمة تمنع بايثون تغييرها', 'A value Python will not let you change'), B('قيمة تراها دالة واحدة فقط', 'A value only one function can see'), B('قيمة سرية لا يجوز طباعتها', 'A secret that must not be printed')], B('اتفاق بين الناس وليس قاعدة في اللغة، ولكن الجميع يحترمه.', 'It is an agreement among people and not a rule of the language, but everyone respects it.')),
    Q(B('كيف تجعل دالة تقرير سهلة الاختبار؟', 'How do you make a report function easy to test?'), [B('تعيد النص ولا تطبعه', 'It returns the text and does not print'), B('تطبع النص مرتين للمقارنة', 'It prints the text twice to compare'), B('تقرأ البيانات بـ `input`', 'It reads the data with `input`'), B('تحفظ النص في متغير عام', 'It stores the text in a global')], B('تقارن الناتج بنص متوقع بسطر واحد. والطباعة تتم في مكان واحد خارجها.', 'You compare the result with an expected text in one line. Printing happens in one place outside it.')),
    O(B('رتّب استخراج دالة نقية من كود مختلط.', 'Put the taking of a pure function out of mixed code in order.'), [B('احفظ ناتج البرنامج الحالي', 'Keep the present output of the program'), B('انقل الحساب إلى دالة بمدخلات و`return`', 'Move the sums to a function with inputs and `return`'), B('استدعها من المكان القديم', 'Call it from the old place'), B('قارن الناتج الجديد بالقديم', 'Compare the new output with the old')], B('الناتج المحفوظ أولاً هو دليلك أن السلوك لم يتغير.', 'The output you kept first is your proof that nothing changed.'))
  ]
};
