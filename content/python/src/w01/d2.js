// Python week 1, day 2 — variables and the basic types. Checked 2026-12-29 on Python 3.14 and the official tutorial.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المتغيرات والأنواع', 'Variables and types'),
  goal: B('تحفظ القيم في متغيرات بأسماء واضحة، وتعرف الأنواع الأساسية، وتتوقع ما يحدث حين تتغير القيمة.',
    'Store values in clearly named variables, know the basic types, and predict what happens when a value changes.'),
  learn: [
    L(B('المتغير: اسم لقيمة', 'A variable: a name for a value'),
      B('السطر `price = 120` يعني: أنشئ الاسم `price` واجعله يشير إلى القيمة 120. بعدها تكتب الاسم فتستعمل بايثون قيمته. علامة `=` هنا **أمر بالحفظ** وليست «يساوي» كما في الرياضيات. ولذلك فالسطر `price = price + 30` مفهوم: تحسب بايثون الجهة اليمنى أولاً، ثم تحفظ الناتج في الاسم الذي على اليسار.',
        'The line `price = 120` means: make the name `price` and point it at the value 120. After that you write the name and Python uses its value. The `=` sign here is **an order to store**, not “equals” as in mathematics. That is why `price = price + 30` makes sense: Python works out the right side first, then stores the result under the name on the left.'),
      `customer = "Mona"
price = 120
print(customer, price)
price = price + 30
print(customer, price)`,
      B('الاسم داخل علامتي تنصيص يصبح نصاً: `print("price")` تطبع الكلمة `price` وليس 120.', 'A name inside quotes becomes text: `print("price")` prints the word `price`, not 120.'), { run: 1 }),
    L(B('أسماء تُفهم بعد شهر', 'Names you still understand in a month'),
      B('القواعد التي لا تقبل بايثون مخالفتها: حروف وأرقام و`_` فقط، ولا يبدأ الاسم برقم، ولا مسافة فيه، ولا يكون كلمة محجوزة مثل `class` و`for` و`if`.\n\nوالعرف الذي يتبعه المبرمجون: حروف إنجليزية صغيرة و`_` بين الكلمات (`total_price`)، ويسمى **snake_case**. واختر اسماً يصف القيمة: `unit_price` أوضح من `x`. وإذا كانت القيمة ثابتة لا تتغير فاكتبها بحروف كبيرة: `VAT_RATE = 0.15`.',
        'The rules Python insists on: only letters, digits and `_`; the name does not start with a digit, has no space in it, and is not a reserved word such as `class`, `for` or `if`.\n\nThe habit programmers follow: small letters with `_` between the words (`total_price`), called **snake_case**. Pick a name that describes the value: `unit_price` is clearer than `x`. A value that never changes is written in capitals: `VAT_RATE = 0.15`.'),
      `unit_price = 85.5
quantity = 2
VAT_RATE = 0.15
order_total = unit_price * quantity
print(order_total, order_total * VAT_RATE)`,
      B('لا تسمِّ متغيراً `print` أو `input` أو `str`. بايثون تقبل ذلك، لكن الدالة الأصلية تختفي: بعد `print = 5` يفشل كل `print(...)` بخطأ `TypeError`.',
        'Do not call a variable `print`, `input` or `str`. Python accepts it, but the real function is hidden: after `print = 5` every `print(...)` fails with a `TypeError`.'), { run: 1 }),
    L(B('الأنواع الخمسة الأولى', 'The first five types'),
      B('لكل قيمة **نوع** يحدد ما يمكن أن تفعله بها:\n\n| النوع | ما هو | مثال |\n|---|---|---|\n| `int` | رقم صحيح | `5` |\n| `float` | رقم بكسر عشري | `5.5` |\n| `str` | نص بين علامتي تنصيص | `"Cairo"` |\n| `bool` | صواب أو خطأ | `True` أو `False` |\n| `None` | لا توجد قيمة | `None` |\n\nوالدالة `type()` تخبرك بنوع أي قيمة. الحرف الأول من `True` و`False` و`None` كبير دائماً.',
        'Every value has a **type** that decides what you can do with it:\n\n| Type | What it is | Example |\n|---|---|---|\n| `int` | a whole number | `5` |\n| `float` | a number with a decimal part | `5.5` |\n| `str` | text in quotes | `"Cairo"` |\n| `bool` | true or false | `True` or `False` |\n| `None` | no value | `None` |\n\n`type()` tells you the type of any value. `True`, `False` and `None` always start with a capital.'),
      `print(type(5))
print(type(5.0))
print(type("5"))
print(type(True))
print(type(None))`,
      B('`5` و`5.0` و`"5"` ثلاثة أشياء مختلفة. رقم الهاتف والرقم البريدي يُحفظان نصاً، لأن الصفر في أول الرقم يضيع: الرقم `0100` لا يُقبل أصلاً، والنص `"0100"` يبقى كما هو.',
        '`5`, `5.0` and `"5"` are three different things. Phone numbers and postcodes are kept as text, because a leading zero would be lost: the number `0100` is not even accepted, and the text `"0100"` stays as it is.'), { run: 1 }),
    L(B('النوع يغيّر معنى العملية', 'The type changes what an operation means'),
      B('لا تكتب النوع بنفسك؛ تعرفه بايثون من القيمة. لكن العلامة الواحدة تعمل عملاً مختلفاً مع كل نوع: `+` تجمع الأرقام وتلصق النصوص، و`*` تضرب الأرقام وتكرر النص. أما خلط نص برقم في `+` فيوقف البرنامج بخطأ `TypeError`، لأن بايثون لا تخمّن قصدك.',
        'You do not write the type yourself; Python knows it from the value. But the same sign does different work with each type: `+` adds numbers and joins texts, `*` multiplies numbers and repeats text. Mixing text and a number with `+` stops the program with a `TypeError`, because Python does not guess what you meant.'),
      `print(5 + 5)
print("5" + "5")
print("5" * 3)
print("Total: " + 250)`,
      B('الأسطر الثلاثة الأولى تعمل قبل أن يتوقف البرنامج عند الرابع. الحل السهل: افصل بفاصلة `print("Total:", 250)`، فهي تقبل كل الأنواع.',
        'The first three lines run before the program stops at the fourth. The easy fix: separate with a comma, `print("Total:", 250)`; it accepts every type.'), { run: 1, err: 1 }),
    L(B('الاسم يشير إلى آخر قيمة، والنسخة لا تتبع الأصل', 'A name points at the latest value, and a copy does not follow'),
      B('بعد `b = a` يشير الاسمان إلى القيمة نفسها. فإذا غيّرت `a` بعد ذلك بقي `b` على القيمة القديمة، لأن الأسطر تعمل مرة واحدة وبالترتيب ولا توجد معادلة دائمة كما في Excel. وإذا أردت الإجمالي الجديد فاحسبه من جديد.\n\nولتبديل قيمتين يكفي سطر واحد: `a, b = b, a`.',
        'After `b = a` both names point at the same value. If you then change `a`, `b` keeps the old value, because lines run once and in order; there is no permanent formula as in Excel. If you want the new total, calculate it again.\n\nSwapping two values takes one line: `a, b = b, a`.'),
      `price = 100
total = price * 3
price = 200
print("total is still", total)
total = price * 3
print("now it is", total)

first, second = "Sara", "Omar"
first, second = second, first
print(first, second)`, null, { run: 1 })
  ],
  practice: [
    P('أنشئ أربعة متغيرات لمنتج في متجرك: الاسم والسعر والكمية وهل هو متاح، واطبع كل واحد مع نوعه: `print(name, type(name))`.',
      'Make four variables for a product: name, price, quantity and whether it is available, and print each one with its type: `print(name, type(name))`.',
      'أربعة أسطر تنتهي بـ `str` و`float` أو `int` و`int` و`bool`.', 'Four lines that end in `str`, `float` or `int`, `int`, and `bool`.'),
    P('جرّب هذه الأسماء في الـ REPL واحداً واحداً: `2name = 1` و`total price = 1` و`class = 1` و`total_price = 1`.',
      'Try these names in the REPL one by one: `2name = 1`, `total price = 1`, `class = 1` and `total_price = 1`.',
      'الثلاثة الأولى تعطي `SyntaxError`، والرابع لا يطبع شيئاً، أي أنه نجح.', 'The first three give a `SyntaxError`; the fourth prints nothing, which means it worked.'),
    P('قبل التشغيل اكتب على ورقة ما سيُطبع: `a = 10` ثم `b = a` ثم `a = 99` ثم `print(a, b)`. بعدها شغّله.',
      'Before running it, write on paper what will print: `a = 10`, then `b = a`, then `a = 99`, then `print(a, b)`. Then run it.',
      'إن كتبت `99 99` فأعد الدرس الخامس.', 'If you wrote `99 99`, read lesson five again.', '99 10'),
    P('في الـ REPL اكتب `"5" + 5` واقرأ الرسالة، ثم اجعلها تعمل بطريقتين: مرة تعطي 10 ومرة تعطي `55`.',
      'In the REPL type `"5" + 5` and read the message, then make it work in two ways: once giving 10 and once giving `55`.',
      'مثلاً `5 + 5` و`"5" + "5"`. ستتعلم في اليوم الرابع تحويل النوع نفسه.', 'For example `5 + 5` and `"5" + "5"`. On day four you learn to convert the type itself.'),
    P('خذ أول برنامج كتبته أمس، واستبدل كل قيمة مكررة أو رقم غامض بمتغير له اسم واضح.',
      'Take the first program you wrote yesterday and replace every repeated value or unclear number with a clearly named variable.',
      'الخرج لم يتغير، والكود صار يشرح نفسه.', 'The output has not changed, and the code now explains itself.'),
    P('احسب راتباً: `hours = 160` و`rate = 45`، واطبع الراتب. ثم غيّر `rate` إلى 50 في سطر جديد واطبع الراتب من جديد دون أن تعيد حسابه، ثم أعد حسابه واطبعه.',
      'Work out a salary: `hours = 160` and `rate = 45`, and print it. Then change `rate` to 50 on a new line and print the salary again without calculating it, then calculate it and print it.',
      'المرة الثانية تطبع الرقم القديم.', 'The second time prints the old number.', '7200\n7200\n8000')
  ],
  drills: [
    D(B('أنشئ أربعة متغيرات بهذه الأسماء والقيم: `city` نص `Riyadh`، و`rooms` الرقم الصحيح 3، و`rent` الرقم العشري 2500.5، و`furnished` القيمة صواب.',
      'Make four variables with these names and values: `city` the text `Riyadh`, `rooms` the whole number 3, `rent` the decimal number 2500.5, and `furnished` the value true.'),
      'city = ""\n', { test: 'assert city == "Riyadh", "city should be Riyadh"\nassert rooms == 3 and type(rooms) is int, "rooms should be the whole number 3"\nassert type(rent) is float and rent == 2500.5, "rent should be 2500.5"\nassert furnished is True, "furnished should be True"' },
      [B('النص فقط هو الذي يحتاج إلى علامتي تنصيص.', 'Only the text needs quotes.'), B('القيمة صواب تُكتب `True` بحرف كبير ودون تنصيص.', 'The value true is written `True`, with a capital and no quotes.')],
      'city = "Riyadh"\nrooms = 3\nrent = 2500.5\nfurnished = True\n'),
    D(B('زادت الكمية قطعتين بعد حساب الإجمالي، فطبع البرنامج إجمالياً قديماً. أصلحه ليطبع `Total: 600`، ولا تكتب الرقم 600 بنفسك.',
      'Two more pieces were added after the total was worked out, so the program prints an old total. Repair it to print `Total: 600`, without typing 600 yourself.'),
      'price = 120\nqty = 3\ntotal = price * qty\nqty = qty + 2\nprint("Total:", total)\n', { out: 'Total: 600' },
      [B('سطر `total` عمل قبل أن تتغير الكمية.', 'The `total` line ran before the quantity changed.'), B('انقل سطر الحساب إلى ما بعد تغيير الكمية.', 'Move the calculation after the line that changes the quantity.')],
      'price = 120\nqty = 3\nqty = qty + 2\ntotal = price * qty\nprint("Total:", total)\n'),
    D(B('بدّل قيمتي `sender` و`receiver` في سطر واحد دون أن تكتب الأسماء بين تنصيص مرة ثانية.', 'Swap the values of `sender` and `receiver` in one line, without typing the names in quotes again.'),
      'sender = "Omar"\nreceiver = "Laila"\n# swap them here\n\nprint(sender, "->", receiver)\n', { out: 'Laila -> Omar' },
      [B('يمكن أن يكون على جانبي `=` اسمان بينهما فاصلة.', 'Both sides of `=` can hold two names with a comma.'), B('`a, b = b, a`', '`a, b = b, a`')],
      'sender = "Omar"\nreceiver = "Laila"\nsender, receiver = receiver, sender\nprint(sender, "->", receiver)\n'),
    D(B('أسماء هذا البرنامج لا تقبلها بايثون. غيّرها إلى `first_name` و`order_2` و`total_price`، واطبع القيم الثلاث في سطر واحد.', 'Python does not accept the names in this program. Change them to `first_name`, `order_2` and `total_price`, and print the three values on one line.'),
      '# first name = "Sara"\n# 2order = 1042\n# total-price = 360\n', { test: 'assert first_name == "Sara" and order_2 == 1042 and total_price == 360' },
      [B('المسافة والشرطة `-` لا تُقبلان في الاسم، ولا يبدأ الاسم برقم.', 'A space and a dash `-` are not allowed in a name, and it cannot start with a digit.'), B('احذف `#` من أول السطر ليعمل.', 'Remove the `#` at the start of a line to make it run.')],
      'first_name = "Sara"\norder_2 = 1042\ntotal_price = 360\nprint(first_name, order_2, total_price)\n'),
    D(B('هذا السطر يتوقف بخطأ `TypeError`. اجعله يطبع `Order 1042 is ready` مع بقاء `order_id` رقماً.', 'This line stops with a `TypeError`. Make it print `Order 1042 is ready` and keep `order_id` a number.'),
      'order_id = 1042\nprint("Order " + order_id + " is ready")\n', { out: 'Order 1042 is ready' },
      [B('`+` لا تلصق نصاً برقم، لكن `print` تقبل قيماً من أي نوع بينها فواصل.', '`+` does not join text and a number, but `print` accepts values of any type with commas between them.'), B('الفاصلة تضيف المسافة وحدها، فاحذف المسافات من داخل التنصيص.', 'The comma adds the space by itself, so remove the spaces inside the quotes.')],
      'order_id = 1042\nprint("Order", order_id, "is ready")\n')
  ],
  code: [
    C(B('طلب كامل في متغيرات', 'A whole order in variables'),
      `order_id = 1042
customer = "Omar Adel"
item = "USB-C cable"
unit_price = 85.5
quantity = 2
paid = False
notes = None

print("Order", order_id, "for", customer)
print(quantity, "x", item, "=", unit_price * quantity)
print("Paid:", paid, "| Notes:", notes)`),
    C(B('كاشف الأنواع', 'A type finder'),
      `phone = "0501234567"
age = 34
height = 1.76
print(phone, type(phone))
print(age, type(age))
print(height, type(height))
print(age + height, type(age + height))   # int + float gives float`)
  ],
  words: [
    W('variable', 'اسم يشير إلى قيمة محفوظة في الذاكرة', 'a name that points at a value kept in memory', 'total = 250'),
    W('assignment', 'أن تحفظ قيمة تحت اسم بعلامة `=`', 'storing a value under a name with `=`', 'city = "Giza"'),
    W('int', 'نوع الأرقام الصحيحة', 'the type of whole numbers', 'orders = 12'),
    W('float', 'نوع الأرقام التي فيها كسر عشري', 'the type of numbers with a decimal part', 'price = 99.75'),
    W('str', 'نوع النصوص، وتُكتب بين علامتي تنصيص', 'the type of text, written in quotes', 'name = "Laila"'),
    W('bool', 'نوع له قيمتان فقط: `True` و`False`', 'a type with only two values: `True` and `False`', 'is_paid = True'),
    W('None', 'قيمة خاصة تعني أنه لا توجد قيمة', 'a special value that means there is no value', 'discount = None'),
    W('snake_case', 'كتابة الاسم بحروف صغيرة و`_` بين الكلمات', 'writing a name in small letters with `_` between words', 'unit_price'),
    W('reassign', 'أن تعطي متغيراً موجوداً قيمة جديدة', 'giving an existing variable a new value', 'price = price + 30')
  ],
  read: [
    R('Python Tutorial: Using Python as a Calculator', 'https://docs.python.org/3/tutorial/introduction.html', 'اقرأ 3.1.1 عن الأرقام وأول 3.1.2 عن النصوص، وجرّب كل مثال في الـ REPL.', 'Read 3.1.1 on numbers and the start of 3.1.2 on text, and try every example in the REPL.'),
    R('Python Tutor', 'https://pythontutor.com/', 'الصق مثال الدرس الخامس فيه، وشاهد الأسهم من الأسماء إلى القيم خطوة خطوة.', 'Paste the example of lesson five and watch the arrows from names to values step by step.')
  ],
  challenge: B('اكتب `profile.py` فيه ثمانية متغيرات عن نفسك من أربعة أنواع مختلفة، واطبعها في ثلاث جمل مفهومة باستعمال الفواصل و`sep`.',
    'Write `profile.py` with eight variables about you of four different types, and print them in three clear sentences using commas and `sep`.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟ `x = 5` ثم `x = x + 2` ثم `print(x)`', 'What does this code print? `x = 5`, then `x = x + 2`, then `print(x)`'), '7',
      B('تُحسب الجهة اليمنى أولاً بالقيمة الحالية (5 + 2)، ثم يُحفظ الناتج في الاسم نفسه.', 'The right side is worked out first with the current value (5 + 2), then the result is stored under the same name.'), null, 'x = 5\nx = x + 2\nprint(x)'),
    Q(B('أي اسم تقبله بايثون ويتبع العرف؟', 'Which name does Python accept, and follows the habit?'), ['order_total', 'order-total', '2nd_order', 'order total'],
      B('الشرطة `-` تعني الطرح، والاسم لا يبدأ برقم ولا تكون فيه مسافة، فلم يبقَ إلا الأول.', 'A dash `-` means minus, and a name cannot start with a digit or hold a space, so only the first is left.')),
    Q(B('ما نوع القيمة `"3.14"`؟', 'What is the type of the value `"3.14"`?'), ['str', 'float', 'int', 'bool'],
      B('علامتا التنصيص تجعلانها نصاً مهما كان ما بداخلهما، حتى لو كان يشبه رقماً.', 'The quotes make it text whatever is inside them, even when it looks like a number.'), 'print(type("3.14").__name__)'),
    T(B('ماذا يطبع `print("4" * 3)`؟', 'What does `print("4" * 3)` print?'), '444',
      B('الضرب مع نص يكرره، فالنص `4` يُكتب ثلاث مرات، ولا يوجد حساب هنا.', 'Multiplying text repeats it, so the text `4` is written three times; nothing is calculated here.'), null, 'print("4" * 3)'),
    Q(B('كتبت: `a = 1` ثم `b = a` ثم `a = 50`. ما قيمة `b`؟', 'You wrote `a = 1`, then `b = a`, then `a = 50`. What is `b`?'), ['1', '50', '51', 'None'],
      B('السطر `b = a` عمل مرة واحدة حين كانت القيمة 1، وتغيير `a` بعده لا يعود إليه.', 'The line `b = a` ran once, when the value was 1; changing `a` afterwards does not go back to it.'), 'a = 1\nb = a\na = 50\nprint(b)'),
    Q(B('ماذا يحدث عند تنفيذ `print("Age: " + 30)`؟', 'What happens when `print("Age: " + 30)` runs?'),
      [B('يتوقف البرنامج بخطأ `TypeError`', 'The program stops with a `TypeError`'), B('يُطبع `Age: 30` في سطر واحد', '`Age: 30` is printed on one line'), B('يُطبع `Age:` فقط ويُهمل الرقم', 'Only `Age:` prints, the number is skipped'), B('يُطبع الرقم 30 وحده دون النص', 'Only the number 30 prints, without text')],
      B('`+` بين نص ورقم غير مسموح. استعمل الفاصلة: `print("Age:", 30)`.', '`+` between text and a number is not allowed. Use a comma: `print("Age:", 30)`.')),
    Q(B('لماذا يُحفظ رقم الهاتف نصاً وليس رقماً؟', 'Why is a phone number kept as text and not as a number?'),
      [B('لأن الصفر في أوله يجب أن يبقى', 'Because the zero at its start must stay'), B('لأن الأرقام الطويلة لا تُحفظ في `int`', 'Because `int` cannot hold long numbers'), B('لأن `print` لا تطبع الأرقام الكبيرة', 'Because `print` cannot show big numbers'), B('لأن النص يأخذ مساحة أقل دائماً', 'Because text always takes less space')],
      B('لا تُجري حساباً على رقم هاتف، وقد يبدأ بصفر أو بعلامة `+`، والنص يحفظه كما هو.', 'You never do sums with a phone number, and it may start with a zero or a `+`; text keeps it as it is.')),
    T(B('اكتب القيمة التي تعني في بايثون أنه لا توجد قيمة.', 'Type the value that means “no value” in Python.'), 'None',
      B('`None` بحرف أول كبير. وهي ليست صفراً ولا نصاً فارغاً، بل تعني أن القيمة غير موجودة بعد.', '`None` with a capital first letter. It is not zero and not empty text; it means the value is not there yet.'), { cs: 1 }),
    Q(B('ماذا تفعل بايثون عند السطر `total = price * qty` إذا لم يُعرَّف `qty` قبله؟', 'What does Python do at `total = price * qty` when `qty` was never defined before it?'),
      [B('تتوقف بخطأ `NameError`', 'It stops with a `NameError`'), B('تعتبر `qty` صفراً', 'It takes `qty` as zero'), B('تسألك عن القيمة', 'It asks you for the value'), B('تتجاوز هذا السطر', 'It skips that line')],
      B('الاسم لا يوجد إلا بعد سطر يحفظ فيه قيمة، وبايثون تنفّذ من أعلى إلى أسفل ولا تنظر إلى ما بعد.', 'A name exists only after a line that stores a value in it, and Python runs from top to bottom without looking ahead.'))
  ]
};
