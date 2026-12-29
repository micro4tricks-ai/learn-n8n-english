// Python week 6, day 1 — def, call, return, None, docstring, early return, recursion. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الدالة: اكتب مرة واستعمل مئة مرة', 'The function: write once, use a hundred times'),
  goal: B('تضع خطوات تحت اسم، وتستدعيها بقيم مختلفة، وتفرّق بين ما يُطبع وما يُعاد، وتشرح الدالة لمن سيستعملها.',
    'Put steps under a name, call them with different values, tell printing from giving back, and explain the function to whoever will use it.'),
  learn: [
    L(B('اسم لخطوات', 'A name for some steps'),
      B('استعملت دوال كثيرة: `len` و`sorted` و`round`. الآن تكتب دوالك. `def add_vat(price):` تعرّف الدالة، والكتلة المزاحة تحتها هي خطواتها. التعريف وحده لا يشغّل شيئاً؛ الخطوات تعمل حين **تستدعيها**: `add_vat(100)`.\n\nلماذا تكتبها؟ إذا تغيرت نسبة الضريبة تعدّل مكاناً واحداً بدلاً من عشرين، والاسم الجيد يشرح السطر دون تعليق.',
        'You have used many functions: `len`, `sorted`, `round`. Now you write your own. `def add_vat(price):` defines the function, and the indented block under it is its steps. The definition alone runs nothing; the steps run when you **call** it: `add_vat(100)`.\n\nWhy write one? When the VAT rate changes you edit one place and not twenty, and a good name explains the line without a comment.'),
      `def add_vat(price):
    return round(price * 1.15, 2)

print(add_vat(100))
print(add_vat(59.99))
print([add_vat(p) for p in [10, 20, 30]])
total = add_vat(100) + add_vat(50)
print(total)`,
      B('عرّف الدالة قبل السطر الذي يستدعيها، وإلا ظهر `NameError`. ولا تنسَ القوسين: `add_vat` وحدها هي الدالة نفسها وليست ناتجها.', 'Define the function before the line that calls it, or you get a `NameError`. And do not forget the brackets: `add_vat` alone is the function itself, not its result.'), { run: 1 }),
    L(B('`return` تعطي، و`print` تعرض', '`return` gives, `print` shows'),
      B('- `return` تعيد قيمة إلى السطر الذي استدعى الدالة، فتحفظها أو تكمل بها الحساب.\n- `print` تكتب على الشاشة فقط، والقيمة لا يمكن استعمالها بعدها.\n\nدالة دون `return` تعيد `None`. وهذا مصدر أشهر خطأ: `None * 10` تعطي `TypeError`.\n\nالقاعدة: الدوال التي تحسب **تعيد**، والجزء الذي يكلم المستخدم وحده يطبع.',
        '- `return` gives a value back to the line that called the function, so you can store it or go on calculating.\n- `print` only writes on the screen, and the value cannot be used afterwards.\n\nA function without `return` gives back `None`. This causes the most common mistake: `None * 10` gives a `TypeError`.\n\nThe rule: functions that calculate **return**; only the part that talks to the user prints.'),
      `def show_total(a, b):
    print("inside:", a + b)

def get_total(a, b):
    return a + b

x = show_total(2, 3)
y = get_total(2, 3)
print("x =", x, "| y =", y, "| y * 10 =", y * 10)`, null, { run: 1 }),
    L(B('`return` تنهي الدالة فوراً', '`return` ends the function at once'),
      B('أي سطر بعد `return` في الطريق نفسه لا يعمل. استفد من ذلك: عالج الحالات السيئة أولاً، كل واحدة بـ `return` مبكرة، ثم اكتب الحالة العادية دون إزاحة. هذه فكرة الأسبوع الثالث نفسها داخل دالة، وهي هنا أنظف.\n\nويمكن أن تعيد الدالة أكثر من قيمة: `return low, high` تعيد tuple تفككه عند الاستدعاء.',
        'Any line after `return` on the same road does not run. Use that: deal with the bad cases first, each with an early `return`, then write the normal case with no extra indentation. It is the idea of week three inside a function, and it is cleaner here.\n\nA function can give back more than one value: `return low, high` gives a tuple that you unpack at the call.'),
      `def shipping(total, city):
    if total <= 0:
        return None
    if total >= 500:
        return 0
    if city in ("Riyadh", "Jeddah"):
        return 25
    return 40

for case in [(0, "Abha"), (600, "Abha"), (100, "Riyadh"), (100, "Abha")]:
    print(case, shipping(*case))

def low_high(values):
    return min(values), max(values)

low, high = low_high([120, 85, 300])
print(low, high)`, null, { run: 1 }),
    L(B('اشرح الدالة: docstring', 'Explain the function: the docstring'),
      B('أول نص داخل الدالة بين `"""` هو شرحها. يظهر في VS Code حين تضع المؤشر على الاسم، و`help(mask_phone)` تطبعه.\n\nاكتب سطراً واحداً يقول **ماذا** تعيد، ومعه مثال إن كان الشكل غير واضح. ولا تشرح كيف تعمل من الداخل، فالكود يقول ذلك. الاسم نفسه يبدأ بفعل: `mask_phone` و`send_invoice` و`is_valid`.',
        'The first text inside the function, between `"""`, is its explanation. VS Code shows it when you rest the pointer on the name, and `help(mask_phone)` prints it.\n\nWrite one line that says **what** it gives back, with an example when the form is not clear. Do not explain how it works inside; the code says that. The name itself starts with a verb: `mask_phone`, `send_invoice`, `is_valid`.'),
      `def mask_phone(phone):
    """Return the phone with its middle hidden: 0501234567 -> 050****567."""
    digits = "".join(ch for ch in phone if ch.isdigit())
    if len(digits) < 7:
        return "*" * len(digits)
    return digits[:3] + "*" * (len(digits) - 6) + digits[-3:]

print(mask_phone("050-123 4567"))
print(mask_phone("12345"))
help(mask_phone)`, null, { run: 1 }),
    L(B('دالة تستدعي نفسها', 'A function that calls itself'),
      B('مجلد داخله مجلدات، وقائمة داخلها قوائم: لا تعرف كم درجة ستنزل. الدالة تستدعي نفسها على كل جزء أصغر، ويسمى هذا **recursion**.\n\nتحتاج دائماً إلى حالة تتوقف عندها دون استدعاء جديد، وتسمى **base case**. من دونها يظهر `RecursionError` بعد نحو ألف مستوى.\n\nإذا كانت البيانات مسطحة فالحلقة أوضح. استعمل هذه الطريقة للمتداخل فقط.',
        'A folder with folders in it, a list with lists in it: you do not know how many levels down you must go. The function calls itself on each smaller part; this is called **recursion**.\n\nIt always needs a case where it stops without calling again, the **base case**. Without one you get a `RecursionError` after about a thousand levels.\n\nWhen the data are flat, a loop is clearer. Use this way only for nested things.'),
      `def add_all(data):
    """Return the sum of all numbers in a list that may hold other lists."""
    if not isinstance(data, list):      # base case: one number
        return data
    return sum(add_all(part) for part in data)

print(add_all(7))
print(add_all([1, [2, 3], [4, [5, 6]]]))

def find_keys(data, depth=0):
    if isinstance(data, dict):
        for key, value in data.items():
            print("  " * depth + key)
            find_keys(value, depth + 1)

find_keys({"customer": {"name": "Sara", "address": {"city": "Abha"}}, "total": 90})`, null, { run: 1 })
  ],
  practice: [
    P('اكتب `area(width, height)` تعيد المساحة، واستعملها ثلاث مرات في عملية جمع واحدة.', 'Write `area(width, height)` that gives back the area, and use it three times in one sum.', 'إذا ظهر `TypeError` مع `None` فقد كتبت `print` بدلاً من `return`.', 'A `TypeError` about `None` means you wrote `print` in place of `return`.'),
    P('خذ ثلاثة أسطر مكررة من برنامج قديم عندك واجعلها دالة واحدة.', 'Take three repeated lines from an old program of yours and turn them into one function.', 'الناتج قبل التغيير وبعده يجب أن يتطابق تماماً.', 'The output before and after must be exactly the same.'),
    P('اكتب `grade(score)` بـ `return` مبكرة، تعيد `A` و`B` و`C` و`F`، و`None` لرقم خارج 0 إلى 100.', 'Write `grade(score)` with early returns, giving `A`, `B`, `C` or `F`, and `None` for a number outside 0 to 100.', 'جرّب -1 و0 و59 و60 و100 و101.', 'Try -1, 0, 59, 60, 100 and 101.'),
    P('اكتب docstring لدالتين مما كتبت، واطبعهما بـ `help`.', 'Write a docstring for two of your functions and print them with `help`.', 'في VS Code ضع المؤشر على اسم الدالة لترى الشرح نفسه.', 'In VS Code, rest the pointer on the name to see the same text.'),
    P('اكتب دالة `first_word(text)` تعيد أول كلمة، وتعيد نصاً فارغاً إذا لم توجد كلمات.', 'Write a function `first_word(text)` that gives the first word, and an empty text when there are no words.', '`"   "` يجب ألا تعطي `IndexError`.', '`"   "` must not give an `IndexError`.'),
    P('احذف الـ base case من `add_all` وشغّلها على رقم.', 'Remove the base case from `add_all` and run it on a number.', 'يظهر خطأ لأنها تحاول المرور على رقم. اقرأ الـ traceback من آخره.', 'You get an error because it tries to go through a number. Read the traceback from the end.')
  ],
  drills: [
    D(B('اكتب الدالة `discount(price)` تعيد السعر بعد خصم 10%.', 'Write the function `discount(price)` that gives back the price after 10% off.'),
      'def discount(price):\n    pass\n', { test: 'assert discount(200) == 180, "discount(200) gave " + str(discount(200))\nassert discount(50) == 45' },
      [B('استعمل `return` وليس `print`.', 'Use `return`, not `print`.'), B('`return price * 0.9`', '`return price * 0.9`')],
      'def discount(price):\n    return price * 0.9\n'),
    D(B('الدالة تطبع ولا تعيد، فيفشل السطر الأخير. أصلحها ليُطبع `50`.', 'The function prints but gives nothing back, so the last line fails. Repair it to print `50`.'),
      'def add(a, b):\n    print(a + b)\n\nprint(add(2, 3) * 10)\n', { out: '50' },
      [B('ماذا تعيد دالة دون `return`؟', 'What does a function without `return` give back?'), B('استبدل `print(a + b)` بـ `return a + b`.', 'Replace `print(a + b)` with `return a + b`.')],
      'def add(a, b):\n    return a + b\n\nprint(add(2, 3) * 10)\n'),
    D(B('اكتب `initials(name)` تعيد الحروف الأولى كبيرة: `sara ali` تعطي `SA`.', 'Write `initials(name)` that gives the first letters as capitals: `sara ali` gives `SA`.'),
      'def initials(name):\n    return name\n', { test: 'assert initials("sara ali") == "SA", initials("sara ali")\nassert initials("  mona  adel hassan ") == "MAH"\nassert initials("") == ""' },
      [B('قسّم الاسم وخذ أول حرف من كل كلمة.', 'Split the name and take the first letter of each word.'), B('`"".join(w[0] for w in name.split()).upper()`', '`"".join(w[0] for w in name.split()).upper()`')],
      'def initials(name):\n    return "".join(w[0] for w in name.split()).upper()\n'),
    D(B('اكتب `average(values)` تعيد المتوسط، و`None` للقائمة الفارغة.', 'Write `average(values)` that gives the average, and `None` for an empty list.'),
      'def average(values):\n    return sum(values) / len(values)\n', { test: 'assert average([2, 4, 6]) == 4\nassert average([]) is None, "an empty list must give None"' },
      [B('عالج الحالة السيئة أولاً بـ `return` مبكرة.', 'Deal with the bad case first, with an early `return`.'), B('`if not values: return None`', '`if not values: return None`')],
      'def average(values):\n    if not values:\n        return None\n    return sum(values) / len(values)\n'),
    D(B('اكتب `count_items(data)` تعدّ العناصر التي ليست قوائم، في كل المستويات.', 'Write `count_items(data)` that counts the items that are not lists, on every level.'),
      'def count_items(data):\n    return len(data)\n', { test: 'assert count_items([1, [2, 3], [[4]]]) == 4, count_items([1, [2, 3], [[4]]])\nassert count_items([]) == 0' },
      [B('شيء ليس قائمة يُعد واحداً، وهذا هو الـ base case.', 'Something that is not a list counts as one: that is the base case.'), B('`return sum(count_items(x) for x in data)`', '`return sum(count_items(x) for x in data)`')],
      'def count_items(data):\n    if not isinstance(data, list):\n        return 1\n    return sum(count_items(x) for x in data)\n')
  ],
  code: [
    C(B('اسأل حتى تحصل على رقم صحيح', 'Ask until you get a whole number'),
      `def ask_number(question, low, high):
    """Ask until the user types a whole number from low to high, and return it."""
    while True:
        text = input(question).strip()
        print()
        if text.isdigit() and low <= int(text) <= high:
            return int(text)
        print(f"Please type a number from {low} to {high}")

qty = ask_number("Quantity: ", 1, 20)
print("Ordered:", qty)`, { run: 1, stdin: 'two\n99\n5' }),
    C(B('دوال تنظيف صغيرة تُستعمل معاً', 'Small cleaning functions used together'),
      `def clean_name(text):
    return " ".join(text.split()).title()

def clean_email(text):
    return text.strip().lower()

def clean_customer(record):
    """Return a new record with the name and the email cleaned."""
    return {**record, "name": clean_name(record["name"]), "email": clean_email(record["email"])}

print(clean_customer({"id": 4, "name": "  sara   ALI", "email": " Sara@X.com "}))`)
  ],
  words: [
    W('function', 'خطوات لها اسم تستدعيها متى شئت', 'steps with a name that you call when you like', 'def add_vat(price):'),
    W('call', 'تشغيل الدالة بكتابة اسمها وقوسين', 'running a function by its name and brackets', 'add_vat(100)'),
    W('return value', 'ما تعيده الدالة إلى من استدعاها', 'what a function gives back to its caller', 'return a + b'),
    W('early return', 'خروج مبكر من الدالة عند حالة سيئة', 'leaving a function early on a bad case', 'if not values: return None'),
    W('docstring', 'شرح الدالة في أول سطر داخلها', 'the explanation on the first line of a function', '"""Return the price with VAT."""'),
    W('recursion', 'دالة تستدعي نفسها على جزء أصغر', 'a function that calls itself on a smaller part', 'add_all(part)'),
    W('base case', 'الحالة التي تتوقف عندها دون استدعاء جديد', 'the case where it stops without calling again', 'if not isinstance(data, list):')
  ],
  read: [
    R('Python Tutorial: Defining Functions', 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions', 'الجزء 4.8 فقط اليوم، و4.9 غداً.', 'Only section 4.8 today; 4.9 is for tomorrow.'),
    R('Automate the Boring Stuff: Functions', 'https://automatetheboringstuff.com/3e/chapter4.html', 'الفصل الرابع بأمثلة كثيرة، وفيه شرح جيد لترتيب الاستدعاءات.', 'Chapter 4 with many examples, and a good explanation of the order of calls.')
  ],
  challenge: B('اكتب `print_tree(data)` ترسم أي بيانات متداخلة (قواميس وقوائم) شجرةً بإزاحة لكل درجة، مع القيم. جرّبها على مستخدم من `jsonplaceholder`.',
    'Write `print_tree(data)` that draws any nested data, dictionaries and lists, as a tree with an indentation per level and the values. Try it on a user from `jsonplaceholder`.'),
  quiz: [
    Q(B('`def hi(): print("hi")` هي كل الملف. ماذا يُطبع عند التشغيل؟', 'The whole file is `def hi(): print("hi")`. What is printed when you run it?'), [B('لا شيء', 'Nothing'), 'hi', 'None', 'NameError'], B('عُرّفت الدالة ولم تُستدعَ. أضف `hi()` في سطر بعدها.', 'The function was defined but never called. Add `hi()` on a line after it.')),
    T(B('`def f(x): return x * 2`. ما ناتج `f(f(3))`؟', '`def f(x): return x * 2`. What is `f(f(3))`?'), '12', B('الداخلية أولاً وتعطي 6، ثم تُمرر إلى الدالة مرة ثانية.', 'The inner one runs first and gives 6, which goes into the function again.'), null, 'def f(x):\n    return x * 2\nprint(f(f(3)))'),
    Q(B('ماذا تعيد دالة ليس فيها `return`؟', 'What does a function without `return` give back?'), ['None', B('نصاً فارغاً', 'an empty text'), B('آخر قيمة حُسبت', 'the last value it worked out'), B('خطأ عند التشغيل', 'an error when it runs')], B('لذلك `x = show(5)` تعطي `x` القيمة `None` حتى لو طُبع رقم على الشاشة.', 'So `x = show(5)` makes `x` equal to `None`, even if a number was printed on the screen.')),
    Q(B('داخل الدالة: `return 5` ثم في السطر التالي `print("end")`. ماذا يحدث؟', 'Inside a function: `return 5`, and on the next line `print("end")`. What happens?'), [B('لا يُطبع شيء من الدالة', 'The function prints nothing'), B('يُطبع `end` ثم تعود 5', '`end` is printed, then 5 comes back'), B('تعود 5 ثم يُطبع `end`', '5 comes back, then `end` is printed'), B('يظهر خطأ في الكتابة', 'There is a syntax error')], B('`return` تنهي الدالة فوراً، فلا يُنفَّذ ما بعدها في الطريق نفسه.', '`return` ends the function at once, so nothing after it on that road runs.')),
    T(B('`def f(a): return a, a + 1`، ثم `x, y = f(4)`. ما قيمة `y`؟', '`def f(a): return a, a + 1`, then `x, y = f(4)`. What is `y`?'), '5', B('تعود قيمتان في tuple، والتفكيك يعطي الثانية للاسم `y`.', 'Two values come back in a tuple, and unpacking gives the second to `y`.'), null, 'def f(a):\n    return a, a + 1\nx, y = f(4)\nprint(y)'),
    Q(B('ما أفضل docstring لدالة `is_adult(age)`؟', 'What is the best docstring for `is_adult(age)`?'), ['"""Return True if age is 18 or more."""', '"""This is a function about age."""', '"""Compare age using >= and return it."""', '"""Written on Monday, do not change."""'], B('يقول ما الذي يعود ومتى، وهذا ما يحتاج إليه من يستعمل الدالة.', 'It says what comes back and when, which is what the user of the function needs.')),
    Q(B('`print(add_vat)` طبعت `<function add_vat at 0x...>`. لماذا؟', '`print(add_vat)` printed `<function add_vat at 0x...>`. Why?'), [B('نسيت القوسين والقيمة', 'The brackets and the value are missing'), B('الدالة لم تُعرّف بعد', 'The function is not defined yet'), B('الدالة لا تعيد شيئاً', 'The function gives nothing back'), B('الناتج رقم كبير جداً', 'The result is a very large number')], B('الاسم وحده هو الدالة نفسها. اكتب `add_vat(100)` لتعمل.', 'The name alone is the function itself. Write `add_vat(100)` to run it.')),
    Q(B('ما الذي يمنع دالة تستدعي نفسها من الاستمرار بلا نهاية؟', 'What keeps a function that calls itself from going on for ever?'), [B('حالة تعيد قيمة دون استدعاء جديد', 'A case that returns without calling again'), B('كلمة `break` في آخر سطر فيها', 'The word `break` on its last line'), B('عدد أسطرها القليل داخل الملف', 'Having only a few lines in the file'), B('استعمال `print` بدلاً من `return`', 'Using `print` in place of `return`')], B('هي الـ base case. وكل استدعاء يجب أن يقترب منها بجزء أصغر.', 'It is the base case, and each call has to come closer to it with a smaller part.')),
    O(B('رتّب ما يحدث عند `total = add(2, 3)`.', 'Put what happens at `total = add(2, 3)` in order.'), [B('تُعطى القيمتان 2 و3 للدالة', 'The values 2 and 3 go to the function'), B('تعمل كتلة الدالة', 'The block of the function runs'), B('تعيد `return` الناتج', '`return` gives the result back'), B('يُحفظ الناتج في `total`', 'The result is stored in `total`')], B('الحفظ آخر خطوة، لأن الجانب الأيمن من `=` يُحسب كله أولاً.', 'Storing is the last step, because the right side of `=` is worked out first.'))
  ]
};
