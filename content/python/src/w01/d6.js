// Python week 1, day 6 — review, project (an invoice calculator), test bank. Checked 2026-12-29 on Python 3.14.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المراجعة والمشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تجمع كل ما تعلمته في برنامج صغير حقيقي، ثم تختبر نفسك.', 'Bring everything together in a small real program, then test yourself.'),
  review: [
    B('التشغيل: `python hello.py` من الطرفية وأنت في مجلد الملف، والـ REPL للتجربة السريعة.', 'Running: `python hello.py` from the terminal, standing in the folder of the file; the REPL is for quick trials.'),
    B('`print` تضع مسافة بين القيم وتنهي السطر، و`sep` و`end` يغيّران ذلك.', '`print` puts a space between values and ends the line; `sep` and `end` change that.'),
    B('الأنواع: `int` و`float` و`str` و`bool` و`None`، و`type()` تكشف النوع.', 'The types: `int`, `float`, `str`, `bool` and `None`; `type()` tells you which.'),
    B('الحساب: `/` تعطي `float`، و`//` تحذف الكسر، و`%` الباقي، والأقواس تزيل الشك في الترتيب.', 'Arithmetic: `/` gives a `float`, `//` drops the fraction, `%` is the remainder, and brackets remove doubt about the order.'),
    B('`input()` تعيد نصاً دائماً: حوّله بـ `int()` أو `float()`، واعرض الناتج بـ `f"{x:,.2f}"`.', '`input()` always gives text: convert it with `int()` or `float()`, and show the result with `f"{x:,.2f}"`.'),
    B('الخطأ يُقرأ من السطر الأخير. وإن لم توجد رسالة فاطبع القيم الوسيطة بـ `print(f"{x=}")`.', 'An error is read from the last line. When there is no message, print the values on the way with `print(f"{x=}")`.')
  ],
  project: B('**حاسبة الفاتورة** (`invoice.py`). صاحب متجر صغير يكتب فواتيره بالآلة الحاسبة ويخطئ. اكتب له برنامجاً يسأل عن:\n\n- اسم العميل.\n- ثلاثة منتجات، ولكل منتج: الاسم والسعر والكمية.\n- نسبة الخصم، مثل 10.\n\nثم يطبع فاتورة فيها: اسم العميل، وسطر لكل منتج مع إجماليه، والمجموع، وقيمة الخصم، وضريبة 15% على ما بقي **بعد** الخصم، والمبلغ المطلوب. كل رقم بفاصل آلاف ورقمين عشريين.\n\nستلاحظ أنك تكرر الأسطر نفسها ثلاث مرات. هذا مقصود: في الأسبوع 3 ستختصرها بالتكرار، وستفهم وقتها لماذا وُجد.',
    '**The invoice calculator** (`invoice.py`). The owner of a small shop works out invoices on a calculator and makes mistakes. Write a program that asks for:\n\n- the name of the customer;\n- three products, and for each one the name, the price and the quantity;\n- the discount rate, such as 10.\n\nIt then prints an invoice with the customer’s name, a line for each product with its total, the subtotal, the discount, 15% VAT on what is left **after** the discount, and the amount to pay. Every number has a thousands separator and two decimals.\n\nYou will notice you repeat the same lines three times. That is on purpose: in week 3 a loop will shorten them, and you will understand why loops exist.'),
  data: `Answers to type          Expected invoice
-----------------        ------------------------------
Mona Adel                Customer: Mona Adel
Desk lamp                Desk lamp: 2 x 149.50 = 299.00
149.5
2
Chair                    Chair: 4 x 480.00 = 1,920.00
480
4
USB cable                USB cable: 10 x 25.25 = 252.50
25.25
10
10                       Subtotal: 2,471.50
                         Discount (10%): -247.15
                         VAT (15%): 333.65
                         To pay: 2,558.00 SAR`,
  doneIf: [
    B('البيانات التجريبية تعطي المبلغ `2,558.00` بالضبط.', 'The test data gives exactly `2,558.00`.'),
    B('خصم صفر يعطي قيمة خصم `0.00` ومبلغاً أكبر، دون تعديل الكود.', 'A discount of zero gives a discount of `0.00` and a larger amount, with no change to the code.'),
    B('الضريبة محسوبة بعد الخصم، ونسبتها في متغير واحد بحروف كبيرة أعلى الملف.', 'The VAT is worked out after the discount, and its rate is one variable in capitals at the top of the file.'),
    B('كل رقم على الشاشة برقمين عشريين.', 'Every amount on the screen has two decimals.'),
    B('في الملف تعليقان على الأقل يشرحان السبب.', 'The file has at least two comments that explain why.'),
    B('كتبت كلمة بدل الكمية، وقرأت رسالة `ValueError`، وتستطيع شرحها. سنعالجها في الأسبوع 8.', 'You typed a word in place of a quantity, read the `ValueError`, and can explain it. We will handle it in week 8.')
  ],
  solution: B('1. **النسبة أولاً**: `VAT_RATE` في أعلى الملف، فإذا تغيرت غيّرتها في مكان واحد.\n2. **اقرأ كل الإدخال** قبل أي حساب. السعر `float` لأنه قد يحمل كسراً، والكمية `int` لأنها عدد.\n3. **احسب** في أسطر قصيرة لكل منها اسم: `line1` ثم `subtotal` ثم `discount` ثم `vat` ثم `total`. بهذا تستطيع فحص كل خطوة بـ `print(f"{subtotal=}")`.\n4. **اعرض** في النهاية بـ f-string.\n\nالتقريب للعرض فقط: نحسب بالأرقام الكاملة ونقرّب عند الطباعة، حتى لا تتراكم فروق صغيرة. وفي الأسبوع 2 ستتعلم `Decimal` لمن يحتاج إلى دقة محاسبية.',
    '1. **The rate first**: `VAT_RATE` at the top of the file, so when it changes you change one place.\n2. **Read all the input** before any calculation. The price is a `float` because it can hold a fraction, and the quantity an `int` because it is a count.\n3. **Calculate** in short lines, each with a name: `line1`, then `subtotal`, `discount`, `vat` and `total`. That way you can check each step with `print(f"{subtotal=}")`.\n4. **Show** at the end with f-strings.\n\nRounding is for showing only: we calculate with the full numbers and round when printing, so small differences do not add up. In week 2 you will learn `Decimal` for exact accounting.'),
  solutionCode: `# invoice.py - an invoice for three products
VAT_RATE = 0.15   # official rate; change it here only

# 1. read and convert
customer = input("Customer: ")
name1 = input("Product 1: ")
price1 = float(input("Price: "))
qty1 = int(input("Quantity: "))
name2 = input("Product 2: ")
price2 = float(input("Price: "))
qty2 = int(input("Quantity: "))
name3 = input("Product 3: ")
price3 = float(input("Price: "))
qty3 = int(input("Quantity: "))
percent = float(input("Discount %: "))

# 2. calculate
line1 = price1 * qty1
line2 = price2 * qty2
line3 = price3 * qty3
subtotal = line1 + line2 + line3
discount = subtotal * percent / 100
vat = (subtotal - discount) * VAT_RATE   # VAT is due on what the customer really pays
total = subtotal - discount + vat

# 3. show
print()
print("=" * 34)
print(f"Customer: {customer}")
print(f"{name1}: {qty1} x {price1:,.2f} = {line1:,.2f}")
print(f"{name2}: {qty2} x {price2:,.2f} = {line2:,.2f}")
print(f"{name3}: {qty3} x {price3:,.2f} = {line3:,.2f}")
print("-" * 34)
print(f"Subtotal: {subtotal:,.2f}")
print(f"Discount ({percent:.0f}%): -{discount:,.2f}")
print(f"VAT ({VAT_RATE:.0%}): {vat:,.2f}")
print(f"To pay: {total:,.2f} SAR")`,
  pitfalls: [
    B('حساب الضريبة على المجموع قبل الخصم: يدفع العميل ضريبة على مبلغ لم يدفعه.', 'Working out VAT on the subtotal before the discount: the customer pays tax on money they did not pay.'),
    B('نسيان `float()` حول `input()`: `price * qty` تعطي `TypeError`، أو نصاً مكرراً إذا كانت الكمية رقماً.', 'Forgetting `float()` around `input()`: `price * qty` gives a `TypeError`, or repeated text when the quantity is a number.'),
    B('كتابة `subtotal - 10` بدل `subtotal * 10 / 100`: يعمل البرنامج دون رسالة والناتج خاطئ.', 'Writing `subtotal - 10` in place of `subtotal * 10 / 100`: the program runs with no message and the result is wrong.'),
    B('نسخ سطر المنتج الأول ونسيان تغيير رقم واحد، مثل `price2 * qty1`. جرّب بكميات مختلفة لتكشفه.', 'Copying the line of the first product and forgetting to change one number, such as `price2 * qty1`. Test with different quantities to catch it.')
  ],
  test: [
    Q(B('أي أمر يشغّل ملف بايثون من الطرفية؟', 'Which command runs a Python file from the terminal?'), ['python app.py', 'pip app.py', 'run app.python', 'open python app'], B('اسم البرنامج `python` ثم اسم الملف. أما `pip` فلتثبيت المكتبات.', 'The program name `python`, then the file name. `pip` is for installing libraries.')),
    Q(B('ماذا تعني العلامة `>>>`؟', 'What does the sign `>>>` mean?'), [B('أنت داخل الـ REPL وتكتب بايثون', 'You are in the REPL, typing Python'), B('أنت في الطرفية وتكتب أوامر النظام', 'You are in the terminal, typing commands'), B('البرنامج توقف بسبب خطأ', 'The program stopped with an error'), B('بايثون تنتظر اسم ملف', 'Python is waiting for a file name')], B('ظهورها يعني أن كل سطر تكتبه يُنفَّذ فوراً على أنه كود بايثون، حتى تخرج بـ `exit()`.', 'It means every line you type runs at once as Python code, until you leave with `exit()`.')),
    T(B('ماذا يطبع `print(1, 2, 3, sep="")`؟', 'What does `print(1, 2, 3, sep="")` print?'), '123', B('الفاصل نص فارغ، فتُكتب القيم متلاصقة دون مسافات.', 'The separator is empty text, so the values are written with nothing between them.'), null, 'print(1, 2, 3, sep="")'),
    Q(B('ماذا تفعل `print()` دون أي قيمة؟', 'What does `print()` do with no value?'), [B('تطبع سطراً فارغاً', 'It prints an empty line'), B('تعطي `TypeError`', 'It gives a `TypeError`'), B('تطبع كلمة `None`', 'It prints the word `None`'), B('لا تفعل شيئاً', 'It does nothing at all')], B('لا توجد قيم، فيبقى ما تكتبه في النهاية وهو سطر جديد. وتُستعمل لترك مسافة بين الأجزاء.', 'There are no values, so what is left is the new line it writes at the end. It is used to leave space between parts.')),
    Q(B('ما نوع ناتج `10 / 5`؟', 'What is the type of the result of `10 / 5`?'), ['float', 'int', 'str', 'bool'], B('القسمة بـ `/` تعطي `float` دائماً، والناتج هنا 2.0.', 'Dividing with `/` always gives a `float`; the result here is 2.0.'), 'print(type(10 / 5).__name__)'),
    T(B('ما ناتج `20 // 6`؟', 'What is `20 // 6`?'), '3', B('تدخل 6 في 20 ثلاث مرات كاملة، والكسر يُحذف.', '6 goes into 20 three whole times, and the fraction is dropped.'), null, 'print(20 // 6)'),
    T(B('ما ناتج `20 % 6`؟', 'What is `20 % 6`?'), '2', B('العدد 6 مكرراً ثلاث مرات يساوي 18، والباقي من 20 هو 2.', 'Three sixes make 18, and what is left of 20 is 2.'), null, 'print(20 % 6)'),
    Q(B('ما ناتج `2 ** 3 * 2`؟', 'What does `2 ** 3 * 2` give?'), ['16', '64', '12', '18'], B('الأس قبل الضرب: 2 أس 3 تساوي 8، ثم 8 في 2 تساوي 16.', 'The power comes before multiplying: 2 to the power 3 is 8, then 8 times 2 is 16.'), 'print(2 ** 3 * 2)'),
    Q(B('أي سطر يحسب 15% من `amount`؟', 'Which line works out 15% of `amount`?'), ['amount * 15 / 100', 'amount - 15 / 100', 'amount % 15', 'amount / 15 * 100'], B('`%` في بايثون هي باقي القسمة وليست النسبة المئوية. النسبة ضرب ثم قسمة على 100.', '`%` in Python is the remainder, not a percentage. A percentage is a multiplication, then dividing by 100.')),
    Q(B('`"10" + "5"` يعطي:', '`"10" + "5"` gives:'), ['105', '15', '50', 'TypeError'], B('القيمتان نصان، و`+` تلصق النص بالنص. والخطأ يظهر فقط حين يكون أحدهما رقماً.', 'Both values are text, and `+` joins text to text. The error appears only when one of them is a number.'), 'print("10" + "5")'),
    Q(B('ماذا يعطي `"10" + 5`؟', 'What does `"10" + 5` give?'), ['TypeError', '105', '15', 'ValueError'], B('بايثون لا تخمّن هل تريد الجمع أم اللصق، فتتوقف وتخبرك أن النوعين لا يصلحان معاً.', 'Python does not guess whether you want to add or to join, so it stops and says the two types do not fit together.'), '"10" + 5'),
    T(B('أي دالة تخبرك بنوع القيمة؟ اكتب اسمها دون أقواس.', 'Which function tells you the type of a value? Type its name without brackets.'), ['type', 'type()'], B('`type(5)` تعطي `<class \'int\'>`. استعملها حين تتصرف قيمة على غير ما تتوقع.', '`type(5)` gives `<class \'int\'>`. Use it when a value behaves in a way you did not expect.')),
    Q(B('أي اسم متغير لا تقبله بايثون؟', 'Which variable name does Python refuse?'), ['3rd_item', 'item_3', '_item', 'ItemThree'], B('لا يبدأ الاسم برقم. والأسماء الأخرى مقبولة، وإن كان العرف يفضّل الحروف الصغيرة.', 'A name cannot start with a digit. The others are accepted, though the habit prefers small letters.')),
    Q(B('`VAT_RATE = 0.15` بحروف كبيرة. ماذا يفهم القارئ؟', '`VAT_RATE = 0.15` is in capitals. What does the reader understand?'), [B('قيمة ثابتة لا يغيّرها البرنامج', 'A value the program does not change'), B('قيمة تمنع بايثون تغييرها', 'A value Python stops you from changing'), B('نص وليس رقماً عشرياً', 'A text and not a decimal number'), B('اسم محجوز في لغة بايثون', 'A reserved name of the language')], B('هذا عرف بين المبرمجين فقط. بايثون نفسها لا تمنعك من تغييرها.', 'It is only a habit between programmers. Python itself does not stop you from changing it.')),
    T(B('`a = 3` ثم `b = a` ثم `a = a + 1`. ما قيمة `b`؟', '`a = 3`, then `b = a`, then `a = a + 1`. What is `b`?'), '3', B('`b` أخذ القيمة وقت تنفيذ سطره، ولا يتبع ما يحدث لـ `a` بعد ذلك.', '`b` took the value at the moment its line ran, and does not follow what happens to `a` later.'), null, 'a = 3\nb = a\na = a + 1\nprint(b)'),
    Q(B('كيف تبدّل قيمتي `x` و`y` في سطر واحد؟', 'How do you swap the values of `x` and `y` in one line?'), ['x, y = y, x', 'x = y, y = x', 'x == y', 'swap(x, y)'], B('تُقرأ الجهة اليمنى كاملة أولاً ثم يُحفظ الاثنان معاً، فلا تضيع قيمة.', 'The whole right side is read first, then both are stored together, so no value is lost.')),
    Q(B('ما الفرق بين `=` و`==`؟', 'What is the difference between `=` and `==`?'), [B('الأولى تحفظ والثانية تسأل', 'The first stores, the second asks'), B('الأولى للأرقام والثانية للنصوص', 'The first is for numbers, the second for text'), B('الأولى تسأل والثانية تحفظ', 'The first asks, the second stores'), B('لا فرق، والثانية أحدث', 'No difference; the second is newer')], B('`x = 5` يضع 5 في `x`، و`x == 5` يعطي `True` أو `False` ولا يغيّر شيئاً.', '`x = 5` puts 5 in `x`, and `x == 5` gives `True` or `False` and changes nothing.')),
    Q(B('ما ناتج `"Cairo" == "cairo"`؟', 'What does `"Cairo" == "cairo"` give?'), ['False', 'True', 'None', 'TypeError'], B('المقارنة حرف بحرف، و`C` ليست `c`. للمقارنة دون فرق حوّل الاثنين بـ `.lower()`، وهو درس الأسبوع 2.', 'The comparison goes letter by letter, and `C` is not `c`. To ignore case convert both with `.lower()`, a week 2 lesson.'), 'print("Cairo" == "cairo")'),
    Q(B('ما ناتج `"7" == 7`؟', 'What does `"7" == 7` give?'), ['False', 'True', 'TypeError', '7'], B('نص ورقم لا يتساويان أبداً، ولا يظهر خطأ. وهذا سبب شائع لشرط لا يتحقق بعد `input()`.', 'Text and a number are never equal, and no error shows. It is a common reason for a condition that never comes true after `input()`.'), 'print("7" == 7)'),
    Q(B('`age = 17`. ما ناتج `18 <= age < 65`؟', '`age = 17`. What does `18 <= age < 65` give?'), ['False', 'True', '17', 'SyntaxError'], B('الشرطان يجب أن يصحا معاً، والأول غير صحيح لأن 17 أصغر من 18.', 'Both conditions must be true together, and the first is not, because 17 is less than 18.'), 'age = 17\nprint(18 <= age < 65)'),
    T(B('ما ناتج `not (5 > 3)`؟', 'What does `not (5 > 3)` give?'), 'False', B('المقارنة صحيحة، و`not` تعكس الجواب فيصبح `False`.', 'The comparison is true, and `not` turns the answer round to `False`.'), null, 'print(not (5 > 3))'),
    Q(B('`is_open = False` و`has_key = True`. أي تعبير يعطي `True`؟', '`is_open = False` and `has_key = True`. Which expression gives `True`?'), ['is_open or has_key', 'is_open and has_key', 'not has_key', 'is_open and not has_key'], B('`or` يكفيها طرف صحيح واحد. وكل تعبير آخر فيه جزء خاطئ مع `and` أو نفي للصحيح.', '`or` needs only one true side. Each of the others has a false part with `and`, or turns the true one round.')),
    Q(B('لماذا نقرّب الكسور قبل مقارنتها بـ `==`؟', 'Why do we round decimals before comparing them with `==`?'), [B('لأن المخزن قد يختلف في خانة بعيدة', 'The stored value may differ in a far digit'), B('لأن `==` تقبل الأرقام الصحيحة فقط', '`==` accepts whole numbers only'), B('لأن التقريب يجعل البرنامج أسرع', 'Rounding makes the program faster'), B('لأن الكسور تُحفظ على هيئة نصوص', 'Decimals are stored as text')], B('0.1 + 0.2 مخزنة 0.30000000000000004، فالمقارنة المباشرة مع 0.3 تفشل.', '0.1 + 0.2 is stored as 0.30000000000000004, so a direct comparison with 0.3 fails.')),
    T(B('ما ناتج `round(3.14159, 2)`؟', 'What does `round(3.14159, 2)` give?'), '3.14', B('الرقم الثاني عدد الخانات بعد العلامة، والخانة الثالثة 1 فلا ترفع ما قبلها.', 'The second number is how many decimals to keep; the third decimal is 1, so nothing is rounded up.'), null, 'print(round(3.14159, 2))'),
    Q(B('كتب المستخدم 8 عند `n = input()`. ما ناتج `n * 2`؟', 'The user typed 8 at `n = input()`. What is `n * 2`?'), ['88', '16', '8 8', 'TypeError'], B('القيمة نص، والضرب يكرر النص. حوّلها بـ `int(input())` لتحصل على 16.', 'The value is text, and multiplying repeats text. Convert it with `int(input())` to get 16.'), 'n = "8"\nprint(n * 2)'),
    Q(B('أي سطر يقرأ كمية صحيحة من المستخدم؟', 'Which line reads a whole quantity from the user?'), ['qty = int(input("Qty: "))', 'qty = input(int("Qty: "))', 'int(qty) = input("Qty: ")', 'qty = input("Qty: ", int)'], B('الأقواس من الداخل إلى الخارج: `input` تقرأ النص، ثم `int` تحوّله، ثم يُحفظ.', 'Brackets work from the inside out: `input` reads the text, `int` converts it, then it is stored.')),
    Q(B('ماذا يعطي `int("12.5")`؟', 'What does `int("12.5")` give?'), ['ValueError', '12', 'TypeError', '12.5'], B('`int` لا تقرأ نصاً فيه كسر. الحل `int(float("12.5"))` إذا أردت حذف الكسر.', '`int` does not read text with a fraction. Use `int(float("12.5"))` when you want to drop it.'), 'int("12.5")'),
    Q(B('ما الذي يعطي `False` من هذه؟', 'Which of these gives `False`?'), ['bool("")', 'bool("0")', 'bool(-1)', 'bool("no")'], B('النص الفارغ وحده لا شيء فيه. أما `"0"` فنص فيه حرف، و-1 رقم غير الصفر.', 'Only the empty text has nothing in it. `"0"` is text with a character, and -1 is a number other than zero.')),
    T(B('ماذا يطبع `print(f"{2500:,}")`؟', 'What does `print(f"{2500:,}")` print?'), '2,500', B('الفاصلة بعد النقطتين تضع فاصل الآلاف في الرقم.', 'The comma after the colon puts the thousands separator in the number.'), null, 'print(f"{2500:,}")'),
    Q(B('أي سطر يطبع `Total: 99.50`؟ القيمة `t = 99.5`.', 'Which line prints `Total: 99.50`? The value is `t = 99.5`.'), ['print(f"Total: {t:.2f}")', 'print("Total: {t:.2f}")', 'print(f"Total: {t}")', 'print("Total:", round(t, 2))'], B('يلزم حرف `f` والشكل `.2f` معاً. و`round` لا تضيف الصفر الأخير.', 'It needs both the letter `f` and the format `.2f`. `round` does not add the last zero.'), null),
    Q(B('لماذا نضع الأسعار في متغيرات ولا نكتبها داخل الحساب؟', 'Why keep prices in variables and not type them in the calculation?'), [B('تتغير في مكان واحد ويتضح معناها', 'They change in one place and explain themselves'), B('لأن بايثون لا تحسب الأرقام المكتوبة', 'Python cannot calculate typed numbers'), B('لأن المتغيرات تجعل الناتج أدق', 'Variables make the result more exact'), B('لأن `print` لا تقبل الأرقام مباشرة', '`print` does not accept plain numbers')], B('حين يتغير السعر تعدّل سطراً واحداً، والاسم `unit_price` يشرح ما لا يشرحه الرقم 85.5.', 'When the price changes you edit one line, and the name `unit_price` explains what the number 85.5 does not.')),
    Q(B('الرسالة: `SyntaxError: \'(\' was never closed`. ما معناها؟', 'The message is `SyntaxError: \'(\' was never closed`. What does it mean?'), [B('فتحت قوساً ولم تغلقه', 'You opened a bracket and did not close it'), B('أغلقت قوساً لم تفتحه', 'You closed a bracket you never opened'), B('استعملت قوساً بدل تنصيص', 'You used a bracket in place of a quote'), B('الدالة لا تقبل أقواساً', 'The function takes no brackets')], B('ابحث عن أول قوس دون نظير له، وقد يكون في سطر سابق للسطر المذكور.', 'Look for the first bracket with no partner; it may be on a line before the one shown.')),
    T(B('استعملت متغيراً لم تعرّفه. ما اسم الخطأ؟', 'You used a variable you never defined. What is the name of the error?'), 'NameError', B('الاسم غير معروف لبايثون: إما أنه مكتوب خطأً أو أن تعريفه يأتي بعد استعماله.', 'The name is unknown to Python: either it is misspelt, or it is defined after it is used.'), null, 'print(abc_not_here)'),
    Q(B('السطر الخامس من عشرة فيه `int("abc")`. ماذا يحدث؟', 'Line five of ten has `int("abc")`. What happens?'), [B('تعمل الأربعة الأولى ثم يتوقف', 'The first four run, then it stops'), B('لا يعمل أي سطر من الملف', 'No line of the file runs'), B('تعمل كل الأسطر عدا الخامس', 'All lines run except line five'), B('تعمل العشرة وتظهر رسالة في النهاية', 'All ten run, with a message at the end')], B('هذا خطأ أثناء التشغيل وليس خطأ كتابة، فيُنفَّذ ما قبله ولا يُنفَّذ ما بعده.', 'This is an error while running, not a syntax error, so what comes before it runs and what comes after does not.')),
    Q(B('ما الذي يجعل التعليق ضاراً؟', 'What makes a comment harmful?'), [B('أن يقول شيئاً لم يعد الكود يفعله', 'It says something the code no longer does'), B('أن يُكتب باللغة الإنجليزية البسيطة', 'It is written in simple English'), B('أن يوضع في سطر وحده فوق الكود', 'It is on its own line above the code'), B('أن يذكر سبب اختيار رقم معين', 'It gives the reason for a number')], B('القارئ يصدّق التعليق، فإذا كان قديماً أضلّه. حدّثه مع الكود أو احذفه.', 'The reader believes the comment, so an old one misleads. Update it with the code or delete it.')),
    T(B('بأي علامة يبدأ التعليق في بايثون؟', 'Which sign starts a comment in Python?'), '#', B('كل ما بعدها إلى آخر السطر تتجاهله بايثون، ما لم تكن داخل علامتي تنصيص.', 'Python ignores everything after it to the end of the line, unless it is inside quotes.')),
    Q(B('الناتج 290 والمتوقع 270، ولا توجد رسالة. ما أفضل خطوة أولى؟', 'The result is 290, you expected 270, and there is no message. What is the best first step?'), [B('طباعة القيم الوسيطة ومقارنتها', 'Print the values on the way and compare'), B('كتابة البرنامج كله من جديد', 'Write the whole program again'), B('تغيير الأرقام حتى يظهر 270', 'Change the numbers until 270 appears'), B('إضافة `round` إلى آخر سطر', 'Add `round` to the last line')], B('أول قيمة وسيطة تختلف عن حسابك على الورق تدلك على السطر الخاطئ دون تخمين.', 'The first value on the way that differs from your paper points to the wrong line, with no guessing.')),
    O(B('رتّب خطوات التعامل مع رسالة خطأ.', 'Put the steps of dealing with an error message in order.'), [B('اقرأ السطر الأخير: النوع والسبب', 'Read the last line: the type and the reason'), B('اذهب إلى رقم السطر المذكور', 'Go to the line number it shows'), B('أصلح سبباً واحداً', 'Repair one cause'), B('شغّل البرنامج من جديد', 'Run the program again')], B('لكل خطأ رسالة، وبعد إصلاحه قد يظهر خطأ آخر كان خلفه. لذلك أعد التشغيل بعد كل إصلاح.', 'Each error has its message, and after a repair another one hidden behind it may show. So run again after each repair.')),
    O(B('رتّب الأسطر ليطبع البرنامج إجمالي الطلب.', 'Put the lines in order so the program prints the order total.'), ['price = float(input("Price: "))', 'qty = int(input("Qty: "))', 'total = price * qty', 'print(f"Total: {total:.2f}")'], B('كل سطر يستعمل ما عُرّف قبله: الحساب يحتاج إلى السعر والكمية، والطباعة تحتاج إلى الإجمالي.', 'Each line uses what was defined before it: the calculation needs the price and the quantity, and printing needs the total.')),
    Q(B('53 قطعة، والصندوق يسع 12. أي تعبير يعطي القطع الباقية خارج الصناديق الكاملة؟', '53 pieces, and a box holds 12. Which expression gives the pieces left outside the full boxes?'), ['53 % 12', '53 // 12', '53 / 12', '12 % 53'], B('`53 // 12` تعطي أربعة صناديق كاملة، و`53 % 12` تعطي 5 قطع باقية.', '`53 // 12` gives four full boxes, and `53 % 12` gives the 5 pieces that remain.')),
    Q(B('كيف تكتب شرط «المدينة القاهرة أو الجيزة»؟', 'How do you write “the city is Cairo or Giza”?'), ['city == "Cairo" or city == "Giza"', 'city == "Cairo" or "Giza"', 'city = "Cairo" or "Giza"', 'city == "Cairo" and city == "Giza"'], B('كل طرف سؤال كامل. الصيغة الثانية صحيحة دائماً، لأن النص `"Giza"` وحده يُعد صواباً.', 'Each side is a full question. The second form is always true, because the text `"Giza"` by itself counts as true.')),
    Q(B('`x = 7` ثم `x -= 2`. ما الذي حدث؟', '`x = 7`, then `x -= 2`. What happened?'), [B('أصبحت `x` تساوي 5', '`x` is now 5'), B('أصبحت `x` تساوي -2', '`x` is now -2'), B('بقيت `x` تساوي 7', '`x` is still 7'), B('ظهر `SyntaxError`', 'A `SyntaxError` shows')], B('`x -= 2` اختصار لـ `x = x - 2`، فيُحسب 7 - 2 ويُحفظ الناتج في `x`.', '`x -= 2` is short for `x = x - 2`, so 7 - 2 is worked out and stored in `x`.'))
  ]
};
