// Python week 1, day 4 — input, type conversion, f-strings, clean input. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('إدخال البيانات وتحويل الأنواع', 'Input and type conversion'),
  goal: B('تأخذ بيانات من المستخدم بـ `input()`، وتحوّلها إلى النوع المناسب، وتطبع نتيجة مرتبة بالـ f-string.',
    'Take data from the user with `input()`, convert it to the right type, and print a tidy result with an f-string.'),
  learn: [
    L(B('`input()` تعيد نصاً دائماً', '`input()` always gives back text'),
      B('السطر `name = input("Your name: ")` يعرض الرسالة، وينتظر حتى يكتب المستخدم ويضغط Enter، ثم يحفظ ما كتبه في `name`. والمهم: الناتج **نص** حتى لو كتب رقماً. فإذا أردت الحساب به فحوّله أولاً بـ `int()` أو `float()`.\n\nفي هذه الصفحة تقرأ `input()` من الصندوق الذي تحت المثال، سطراً لكل سؤال. غيّر ما فيه ثم شغّل.',
        'The line `name = input("Your name: ")` shows the message, waits until the user types and presses Enter, then stores what was typed in `name`. The important part: the result is **text** even when they type a number. To calculate with it, convert it first with `int()` or `float()`.\n\nOn this page `input()` reads from the box under the example, one line per question. Change what is in it, then run.'),
      `name = input("Your name: ")
age = input("Your age: ")
print()
print("Hello", name)
print(age * 2)            # text repeated!
print(int(age) * 2)       # a real calculation`,
      B('إذا بدا البرنامج واقفاً لا يفعل شيئاً فهو غالباً ينتظرك عند `input()`. اكتب في الطرفية واضغط Enter. واكتب دائماً رسالة واضحة داخل القوسين.',
        'When a program seems to hang and do nothing, it is usually waiting for you at `input()`. Type in the terminal and press Enter. Always write a clear message inside the brackets.'), { run: 1, stdin: 'Sara\n21' }),
    L(B('التحويل بين الأنواع', 'Converting between types'),
      B('اسم النوع نفسه دالة تحوّل إليه:\n\n| الكتابة | الناتج |\n|---|---|\n| `int("42")` | `42` |\n| `float("3.5")` | `3.5` |\n| `str(42)` | `"42"` |\n| `int(3.9)` | `3`، تحذف الكسر ولا تقرّب |\n| `round(3.9)` | `4`، تقرّب |\n\nو`bool()` تجيب: هل في هذه القيمة شيء؟ الصفر والنص الفارغ و`None` تعطي `False`، وكل ما عداها تقريباً يعطي `True`، حتى النص `"no"`.',
        'The name of a type is also a function that converts to it:\n\n| You write | You get |\n|---|---|\n| `int("42")` | `42` |\n| `float("3.5")` | `3.5` |\n| `str(42)` | `"42"` |\n| `int(3.9)` | `3`: it drops the fraction and does not round |\n| `round(3.9)` | `4`: it rounds |\n\n`bool()` answers: is there anything in this value? Zero, empty text and `None` give `False`; almost everything else gives `True`, even the text `"no"`.'),
      `print(int("42") + 8)
print(float("3.5") * 2)
print("Order #" + str(1042))
print(int(3.9), round(3.9))
print(bool(0), bool(""), bool("no"))`,
      B('التحويل لا يغيّر المتغير الأصلي. السطر `int(age)` وحده لا أثر له؛ احفظ الناتج: `age = int(age)`.', 'Converting does not change the original variable. The line `int(age)` alone has no effect; store the result: `age = int(age)`.'), { run: 1 }),
    L(B('حين لا يمكن التحويل', 'When it cannot be converted'),
      B('النص الذي ليس رقماً يوقف البرنامج بخطأ `ValueError`. والحالات التي ستقابلها كثيراً:\n\n- `int(" 42 ")` تعمل، فالمسافات على الطرفين لا تضر.\n- `int("42.5")` تفشل، لأن `int` لا تقبل نصاً فيه كسر. استعمل `float("42.5")`.\n- `int("1,250")` تفشل بسبب الفاصلة. احذفها أولاً: `int("1,250".replace(",", ""))`.\n- `int("")` تفشل حين يضغط المستخدم Enter دون أن يكتب.\n\nالطريقة `.isdigit()` تسأل قبل التحويل: هل كل الحروف أرقام؟ وفي الأسبوع 8 ستتعلم التعامل مع الخطأ دون أن يتوقف البرنامج.',
        'Text that is not a number stops the program with a `ValueError`. The cases you will meet often:\n\n- `int(" 42 ")` works; spaces at the ends do no harm.\n- `int("42.5")` fails, because `int` does not accept text with a fraction. Use `float("42.5")`.\n- `int("1,250")` fails because of the comma. Remove it first: `int("1,250".replace(",", ""))`.\n- `int("")` fails when the user presses Enter without typing.\n\n`.isdigit()` asks before you convert: are all the characters digits? In week 8 you will learn to handle the error without the program stopping.'),
      `print(int(" 42 "))
print(float("42.5"))
print(int("1,250".replace(",", "")))
print("42".isdigit(), "42.5".isdigit(), "".isdigit())
print(int("42.5"))`,
      B('اقرأ الرسالة: `invalid literal for int() with base 10: \'42.5\'`. إنها تعرض لك النص الذي لم تستطع تحويله بين علامتي تنصيص، وهو أهم ما فيها.',
        'Read the message: `invalid literal for int() with base 10: \'42.5\'`. It shows you, in quotes, the text it could not convert, and that is the most useful part.'), { run: 1, err: 1 }),
    L(B('الـ f-string: نص بداخله قيم', 'The f-string: text with values inside'),
      B('ضع الحرف `f` قبل علامة التنصيص، ثم اكتب أي متغير أو حساب بين `{}`. وبعد النقطتين تختار شكل الرقم:\n\n| الكتابة | الناتج |\n|---|---|\n| `f"{23999.5:.2f}"` | `23999.50` رقمان بعد العلامة |\n| `f"{23999.5:,.2f}"` | `23,999.50` مع فاصل الآلاف |\n| `f"{1250000:,}"` | `1,250,000` |\n\nهذه أفضل طريقة لطباعة نتيجة يقرؤها إنسان، وستستعملها كل يوم.',
        'Put the letter `f` before the quote, then write any variable or calculation inside `{}`. After a colon you choose how the number looks:\n\n| You write | You get |\n|---|---|\n| `f"{23999.5:.2f}"` | `23999.50` two decimals |\n| `f"{23999.5:,.2f}"` | `23,999.50` with a thousands separator |\n| `f"{1250000:,}"` | `1,250,000` |\n\nThis is the best way to print a result for people, and you will use it every day.'),
      `item = "Laptop"
price = 23999.5
qty = 2
print(f"{qty} x {item} = {price * qty:,.2f} SAR")
print("{qty} x {item}")          # the f is missing`,
      B('إذا ظهرت الأقواس `{qty}` نفسها على الشاشة فقد نسيت حرف `f` قبل التنصيص. لا تظهر رسالة خطأ، فانتبه.', 'When the brackets `{qty}` themselves show on the screen, the `f` before the quote is missing. There is no error message, so watch for it.'), { run: 1 }),
    L(B('شكل البرنامج: أدخِل، حوّل، احسب، اعرض', 'The shape of a program: read, convert, calculate, show'),
      B('أغلب البرامج الصغيرة لها أربعة أجزاء بهذا الترتيب. اكتب كل جزء في مكانه ولا تخلطها: يصبح الكود أسهل في القراءة، وتعرف أين تبحث حين تخطئ النتيجة.\n\nويمكن جمع الإدخال والتحويل في سطر واحد: `qty = int(input("Quantity: "))`. تعمل الأقواس من الداخل إلى الخارج: `input` أولاً، ثم `int` على ما أعادته.',
        'Most small programs have four parts in this order. Write each part in its place and do not mix them: the code is easier to read, and you know where to look when the result is wrong.\n\nReading and converting can share a line: `qty = int(input("Quantity: "))`. Brackets work from the inside out: `input` first, then `int` on what it gave back.'),
      `# 1. read and convert
weight = float(input("Weight (kg): "))
distance = int(input("Distance (km): "))

# 2. calculate
cost = 15 + weight * 3 + distance * 0.5

# 3. show
print()
print(f"Shipping: {cost:.2f} SAR")`, null, { run: 1, stdin: '2.5\n40' })
  ],
  practice: [
    P('اكتب `hello2.py` يسأل عن الاسم والمدينة ثم يطبع جملة واحدة فيها الاثنان. شغّله من الطرفية مرتين بإجابتين مختلفتين.', 'Write `hello2.py` that asks for a name and a city, then prints one sentence with both. Run it from the terminal twice with different answers.',
      'البرنامج نفسه يطبع جملتين مختلفتين، دون تعديل الكود.', 'The same program prints two different sentences, with no change to the code.'),
    P('احذف `int` من برنامج يطلب عمرك ويجمع عليه 1، وشغّله، واقرأ الخطأ، ثم أعدها.', 'Take the `int` out of a program that asks your age and adds 1 to it, run it, read the error, then put it back.',
      '`TypeError`: لا يمكن جمع نص مع رقم.', '`TypeError`: text and a number cannot be added.'),
    P('جرّب في الـ REPL: `int("12")` و`int(" 12 ")` و`int("12.0")` و`float("12")` و`int(float("12.7"))`. توقّع أيها يفشل.', 'Try in the REPL: `int("12")`, `int(" 12 ")`, `int("12.0")`, `float("12")` and `int(float("12.7"))`. Say which one will fail.',
      'واحد فقط يفشل: `int("12.0")`. والأخير يعطي 12 لأن `int` تحذف الكسر.', 'Only one fails: `int("12.0")`. The last gives 12 because `int` drops the fraction.'),
    P('اطبع الرقم 1234567.891 بأربعة أشكال بالـ f-string: كما هو، وبرقمين عشريين، وبفاصل الآلاف، وبالاثنين معاً.', 'Print the number 1234567.891 in four ways with f-strings: as it is, with two decimals, with a thousands separator, and with both.',
      'أربعة أسطر.', 'Four lines.', '1234567.891\n1234567.89\n1,234,567.891\n1,234,567.89'),
    P('اكتب محوّل عملات: يسأل عن مبلغ وعن سعر الصرف، ويطبع الناتج برقمين. جرّبه بمبلغ فيه كسر.', 'Write a currency converter: it asks for an amount and an exchange rate and prints the result with two decimals. Try it with an amount that has a fraction.',
      'مع 150.5 وسعر 3.75 يظهر `564.38`.', 'With 150.5 and a rate of 3.75 it shows `564.38`.', '564.38'),
    P('أعطِ محوّل العملات إجابات سيئة: كلمة، ثم رقماً فيه فاصلة آلاف، ثم اضغط Enter فقط. اكتب اسم الخطأ في كل مرة.', 'Give your converter bad answers: a word, then a number with a thousands comma, then only Enter. Write down the name of the error each time.',
      '`ValueError` في المرات الثلاث، والنص المرفوض ظاهر في الرسالة.', '`ValueError` all three times, with the refused text shown in the message.')
  ],
  drills: [
    D(B('يعطيك البرنامج السعر ثم الكمية، كلاً في سطر. اقرأهما بـ `input()` دون رسالة، واطبع الإجمالي بالشكل `Total: 59.97` برقمين عشريين.', 'The program gets the price and then the quantity, each on its own line. Read them with `input()` with no message, and print the total like `Total: 59.97`, with two decimals.'),
      'price = input()\nqty = input()\nprint("Total:", price * qty)\n', { out: 'Total: 59.97' },
      [B('ما نوع القيمتين بعد `input()`؟', 'What type are the two values after `input()`?'), B('السعر `float(input())` والكمية `int(input())`، ثم `{price * qty:.2f}`.', 'The price is `float(input())` and the quantity `int(input())`, then `{price * qty:.2f}`.')],
      'price = float(input())\nqty = int(input())\nprint(f"Total: {price * qty:.2f}")\n', { stdin: '19.99\n3' }),
    D(B('المبلغ وصل نصاً من ملف Excel، وفيه فاصل آلاف ومسافات. حوّله إلى رقم عشري في `amount`.', 'The amount came as text from an Excel file, with a thousands separator and spaces. Turn it into a decimal number in `amount`.'),
      'raw = " 12,450.75 "\namount = raw\n', { test: 'assert amount == 12450.75 and type(amount) is float, "amount should be the number 12450.75"\nassert raw == " 12,450.75 ", "leave raw as it is"' },
      [B('احذف الفاصلة أولاً، ثم حوّل.', 'Remove the comma first, then convert.'), B('`raw.replace(",", "")` تعيد النص دون فواصل. والمسافات لا تزعج `float`.', '`raw.replace(",", "")` gives the text with no commas. Spaces do not trouble `float`.')],
      'raw = " 12,450.75 "\namount = float(raw.replace(",", ""))\n'),
    D(B('اطبع هذا السطر بالضبط من المتغيرات باستعمال f-string واحدة: `Omar paid 12,500.00 SAR for 5 chairs`.', 'Print this exact line from the variables with one f-string: `Omar paid 12,500.00 SAR for 5 chairs`.'),
      'name = "Omar"\nprice = 2500\nqty = 5\nprint("{name} paid ...")\n', { out: 'Omar paid 12,500.00 SAR for 5 chairs' },
      [B('ابدأ النص بحرف `f`، والحساب مسموح داخل `{}`.', 'Start the text with the letter `f`; a calculation is allowed inside `{}`.'), B('الشكل المطلوب: `{price * qty:,.2f}`.', 'The format you need: `{price * qty:,.2f}`.')],
      'name = "Omar"\nprice = 2500\nqty = 5\nprint(f"{name} paid {price * qty:,.2f} SAR for {qty} chairs")\n'),
    D(B('يصل طول الغرفة وعرضها نصّين. البرنامج يطبع `45` بدل 9. أصلحه ليطبع `Sum: 9` ثم `Area: 20`.', 'The length and the width of a room arrive as text. The program prints `45` instead of 9. Repair it to print `Sum: 9` and then `Area: 20`.'),
      'length = input()\nwidth = input()\nprint("Sum:", length + width)\n', { out: 'Sum: 9\nArea: 20' },
      [B('`"4" + "5"` تلصق النصين.', '`"4" + "5"` joins the two texts.'), B('حوّل عند القراءة: `length = int(input())`.', 'Convert as you read: `length = int(input())`.')],
      'length = int(input())\nwidth = int(input())\nprint("Sum:", length + width)\nprint("Area:", length * width)\n', { stdin: '4\n5' }),
    D(B('السعر 47.9 والعميل يدفع بالأوراق فقط. احفظ في `cut` السعر بعد **حذف** الكسر، وفي `rounded` السعر بعد **تقريبه**، وكلاهما رقم صحيح.', 'The price is 47.9 and the customer pays in notes only. Store in `cut` the price with the fraction **dropped**, and in `rounded` the price **rounded**, both as whole numbers.'),
      'price = 47.9\ncut = 0\nrounded = 0\n', { test: 'assert cut == 47 and type(cut) is int, "cut should be 47"\nassert rounded == 48 and type(rounded) is int, "rounded should be 48"' },
      [B('دالتان مختلفتان: إحداهما تحوّل النوع، والأخرى تقرّب.', 'Two different functions: one converts the type, the other rounds.'), B('`int(price)` و`round(price)`.', '`int(price)` and `round(price)`.')],
      'price = 47.9\ncut = int(price)\nrounded = round(price)\n')
  ],
  code: [
    C(B('حاسبة فاتورة تسأل ثم تطبع', 'An invoice calculator that asks and prints'),
      `item = input("Item: ").strip()
price = float(input("Price: "))
qty = int(input("Quantity: "))
total = price * qty
print()
print(f"{qty} x {item} at {price:,.2f}")
print(f"Total: {total:,.2f} SAR")`, { run: 1, stdin: ' Desk lamp \n1249.5\n2' }),
    C(B('تنظيف مبلغ كتبه إنسان', 'Cleaning an amount typed by a person'),
      `typed = " 1,250.50 SAR "
clean = typed.replace("SAR", "").replace(",", "").strip()
amount = float(clean)
print(repr(typed), "->", amount)
print(f"{amount:,.2f}")`)
  ],
  words: [
    W('input()', 'دالة تعرض رسالة وتنتظر ما يكتبه المستخدم وتعيده نصاً', 'a function that shows a message, waits for the user to type, and gives it back as text', 'name = input("Your name: ")'),
    W('type conversion', 'تحويل قيمة من نوع إلى نوع آخر', 'turning a value of one type into another type', 'int("42")'),
    W('f-string', 'نص يبدأ بحرف `f` وتوضع القيم بداخله بين `{}`', 'text that starts with `f` and holds values inside `{}`', 'f"Total: {total}"'),
    W('format specifier', 'ما يُكتب بعد النقطتين ليحدد شكل الرقم', 'what is written after the colon to choose how a number looks', '{price:.2f}'),
    W('ValueError', 'خطأ يعني أن النوع مقبول لكن محتواه لا يصلح', 'an error meaning the type is accepted but its content does not fit', 'int("abc")'),
    W('whitespace', 'المسافات والأسطر التي لا تُرى في النص', 'the spaces and line breaks you cannot see in a text', '"  Sara ".strip()'),
    W('type casting', 'اسم آخر شائع لتحويل النوع عمداً', 'another common name for converting a type on purpose', 'float("3.5")'),
  ],
  read: [
    R('Built-in Functions: input()', 'https://docs.python.org/3/library/functions.html#input', 'الوصف الرسمي القصير لـ `input()`. وفي الصفحة نفسها `int` و`float` و`round`.', 'The short official description of `input()`. The same page has `int`, `float` and `round`.'),
    R('Automate the Boring Stuff: Python Basics', 'https://automatetheboringstuff.com/3e/chapter1.html', 'كتاب مجاني على الموقع. الفصل الأول يعيد هذا الأسبوع بأمثلة أخرى.', 'A book that is free on its site. Chapter one goes over this week with other examples.')
  ],
  challenge: B('اكتب `split_bill.py`: يسأل عن مبلغ الفاتورة وعدد الأشخاص ونسبة الإكرامية، ويقبل المبلغ بفاصل آلاف، ويطبع نصيب كل شخص برقمين، ثم الفرق بين مجموع الأنصبة المقرّبة والمبلغ.',
    'Write `split_bill.py`: it asks for the amount of the bill, the number of people and the tip rate, accepts an amount with a thousands separator, prints the share of each person with two decimals, then the difference between the sum of the rounded shares and the amount.'),
  quiz: [
    Q(B('كتب المستخدم 25 عند `age = input("Age: ")`. ما نوع `age`؟', 'The user typed 25 at `age = input("Age: ")`. What is the type of `age`?'), ['str', 'int', 'float', 'bool'], B('`input()` تعيد نصاً دائماً مهما كُتب، والتحويل مسؤوليتك أنت.', '`input()` always gives text whatever is typed; converting it is your job.')),
    T(B('ماذا يطبع `print(int(7.9))`؟', 'What does `print(int(7.9))` print?'), '7', B('`int` تحذف الكسر ولا تقرّب. للتقريب استعمل `round(7.9)` فتعطي 8.', '`int` drops the fraction and does not round. To round use `round(7.9)`, which gives 8.'), null, 'print(int(7.9))'),
    Q(B('أي سطر يفشل بخطأ `ValueError`؟', 'Which line fails with a `ValueError`?'), ['int("3.5")', 'int(" 35 ")', 'float("35")', 'int(3.5)'], B('`int` لا تقبل نصاً فيه كسر. أما الرقم 3.5 نفسه فتقبله وتحذف كسره.', '`int` does not accept text with a fraction. The number 3.5 itself it accepts, and drops the fraction.')),
    T(B('ماذا يطبع `print(f"{4.5:.2f}")`؟', 'What does `print(f"{4.5:.2f}")` print?'), '4.50', B('`.2f` تكتب رقمين بعد العلامة دائماً، فتضيف صفراً هنا. و`round` لا تفعل ذلك.', '`.2f` always writes two decimals, so it adds a zero here. `round` does not do that.'), null, 'print(f"{4.5:.2f}")'),
    Q(B('ظهرت على الشاشة الكلمة `{total}` نفسها بدل القيمة. ما السبب؟', 'The screen shows `{total}` itself instead of the value. What is the cause?'),
      [B('حرف `f` ناقص قبل علامة التنصيص', 'The `f` before the quote is missing'), B('المتغير `total` لم يُعرَّف قبل السطر', 'The variable `total` was never defined'), B('يجب استعمال `()` بدل `{}` هنا', 'It needs `()` instead of `{}` here'), B('القيمة رقم وتحتاج إلى `str()` أولاً', 'The value is a number and needs `str()`')],
      B('دون `f` يكون النص عادياً، وتُطبع الأقواس كما هي دون أي رسالة خطأ.', 'Without the `f` it is ordinary text, and the brackets print as they are, with no error message.')),
    O(B('رتّب أجزاء برنامج يحسب تكلفة الشحن.', 'Put the parts of a program that works out shipping in order.'),
      [B('اقرأ الوزن بـ `input()`', 'Read the weight with `input()`'), B('حوّله إلى رقم بـ `float()`', 'Convert it to a number with `float()`'), B('احسب التكلفة', 'Calculate the cost'), B('اطبعها بـ f-string برقمين', 'Print it with an f-string and two decimals')],
      B('لا يصح الحساب قبل التحويل، ولا العرض قبل الحساب. هذا الترتيب يتكرر في أغلب البرامج الصغيرة.', 'You cannot calculate before converting, or show before calculating. This order comes back in most small programs.')),
    Q(B('`a = input()` و`b = input()`، وكُتب 2 ثم 3. ماذا تطبع `print(a + b)`؟', '`a = input()` and `b = input()`, and 2 then 3 are typed. What does `print(a + b)` print?'), ['23', '5', '2 3', 'TypeError'], B('القيمتان نصّان، و`+` تلصق النصوص. للجمع حوّل كلاً منهما بـ `int()`.', 'Both values are text, and `+` joins text. To add them, convert each one with `int()`.'), 'a = "2"\nb = "3"\nprint(a + b)'),
    Q(B('ما ناتج `bool("False")`؟', 'What does `bool("False")` give?'), ['True', 'False', 'None', 'ValueError'], B('النص غير فارغ، و`bool` تسأل هل فيه شيء، ولا تقرأ معناه. النص الفارغ وحده يعطي `False`.', 'The text is not empty, and `bool` asks whether there is anything in it; it does not read the meaning. Only empty text gives `False`.'), 'print(bool("False"))'),
    Q(B('كيف تطبع 1250000 بالشكل `1,250,000`؟', 'How do you print 1250000 as `1,250,000`?'), ['f"{1250000:,}"', 'f"{1250000:.3f}"', 'f"{1250000,}"', 'str(1250000, ",")'], B('الفاصلة بعد النقطتين تطلب فاصل الآلاف. ودون النقطتين يتغير المعنى كلياً.', 'A comma after the colon asks for the thousands separator. Without the colon the meaning changes completely.'))
  ]
};
