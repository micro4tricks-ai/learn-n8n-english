// Python week 3, day 6 — review, project (a shop cashier), test bank. Checked 2026-12-29 on Python 3.14.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المراجعة والمشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تبني صندوق متجر يعمل بالأوامر ولا يتوقف عند الإدخال السيئ، ثم تختبر نفسك.', 'Build a shop cashier that works by commands and does not stop on bad input, then test yourself.'),
  review: [
    B('`if` ثم `elif` ثم `else`: يعمل أول شرط صحيح فقط، فابدأ بالأضيق.', '`if`, then `elif`, then `else`: only the first true condition runs, so start with the narrowest.'),
    B('`and` تحتاج إلى الاثنين، و`or` يكفيها واحد، والفحص يتوقف حين يُعرف الجواب.', '`and` needs both, `or` needs one, and the checking stops as soon as the answer is known.'),
    B('الصفر والنص الفارغ والقائمة الفارغة و`None` تُحسب كلها `False` في الشرط.', 'Zero, empty text, an empty list and `None` all count as `False` in a condition.'),
    B('`while` حين لا تعرف العدد، و`for` حين تعرف العناصر. و`break` تخرج، و`continue` تتجاوز دورة واحدة.', '`while` when you do not know the count, `for` when you know the items. `break` leaves, `continue` skips one round.'),
    B('`range(a, b)` تتوقف قبل `b`، و`enumerate(items, 1)` تعطي الرقم مع العنصر.', '`range(a, b)` stops before `b`, and `enumerate(items, 1)` gives the number with the item.'),
    B('برنامج القائمة: بيانات قبل الحلقة، ثم اقرأ ونظّف، ثم `match`، وأمر واحد للخروج.', 'A menu program: data before the loop, then read and clean, then `match`, and one command to leave.')
  ],
  project: B('**صندوق المتجر** (`cashier.py`). برنامج يبقى يعمل ويقرأ أمراً في كل سطر:\n\n| الأمر | ما يفعله |\n|---|---|\n| `add pen 7.50 4` | يضيف سطراً: الاسم والسعر والكمية |\n| `list` | يطبع السلة بأرقام تبدأ من 1 |\n| `remove 2` | يحذف السطر رقم 2 |\n| `pay` | يطبع الفاتورة ويفرغ السلة |\n| `quit` | يخرج، وينبّه إذا بقي شيء دون دفع |\n\nقواعد الفاتورة: خصم 10% إذا كان المجموع 2000 أو أكثر، ثم ضريبة 15% على المبلغ **بعد** الخصم. احسب بـ `Decimal`.\n\nأي إدخال سيئ يعطي رسالة قصيرة ويستمر البرنامج: سعر ليس رقماً، وكمية صفر، ورقم سطر غير موجود، وأمر غير معروف.\n\nالسلة قائمة: `cart = []` ثم `cart.append((name, price, qty))` يضيف سطراً، و`cart.pop(0)` يحذف الأول. القوائم كلها موضوع الأسبوع القادم، وهذا القدر يكفي الآن.',
    '**The shop cashier** (`cashier.py`). A program that keeps running and reads one command per line:\n\n| Command | What it does |\n|---|---|\n| `add pen 7.50 4` | adds a line: name, price, quantity |\n| `list` | prints the cart with numbers from 1 |\n| `remove 2` | removes line number 2 |\n| `pay` | prints the invoice and empties the cart |\n| `quit` | leaves, with a warning if something is unpaid |\n\nInvoice rules: 10% off when the total is 2000 or more, then 15% VAT on the amount **after** the discount. Calculate with `Decimal`.\n\nAny bad input gives a short message and the program goes on: a price that is not a number, a quantity of zero, a line number that is not there, an unknown command.\n\nThe cart is a list: `cart = []`, then `cart.append((name, price, qty))` adds a line and `cart.pop(0)` removes the first. Lists are the whole of next week; this much is enough for now.'),
  data: `# type these commands, one per line
add pen 7.50 4
add bag 650 3
add desk 890 1
add lamp abc 1
add lamp 95 0
list
remove 9
remove 1
pay
fly
quit

# expected answers
Added 4 x pen
Added 3 x bag
Added 1 x desk
The price must be a number above zero
The quantity must be a whole number above zero
1. pen             4 x       7.50 =      30.00
2. bag             3 x     650.00 =   1,950.00
3. desk            1 x     890.00 =     890.00
Usage: remove <line number>
Removed pen
Total             2,840.00
Discount           -284.00
VAT 15%             383.40
To pay            2,939.40
Commands: add, list, remove, pay, quit
Bye`,
  doneIf: [
    B('الأوامر في البيانات تعطي الأجوبة المتوقعة نفسها، والمبلغ الأخير 2,939.40.', 'The commands in the data give the same expected answers, and the last amount is 2,939.40.'),
    B('لا يوجد إدخال يوقف البرنامج برسالة خطأ حمراء. جرّب عشرة أسطر سيئة على الأقل.', 'No input stops the program with a red error. Try at least ten bad lines.'),
    B('مجموع 2000 بالضبط يأخذ الخصم، و1999.99 لا يأخذه.', 'A total of exactly 2000 gets the discount, and 1999.99 does not.'),
    B('`pay` على سلة فارغة تطبع رسالة ولا تطبع فاتورة أصفار.', '`pay` on an empty cart prints a message, not an invoice of zeros.'),
    B('`remove 0` مرفوض ولا يحذف آخر سطر.', '`remove 0` is refused and does not delete the last line.'),
    B('`quit` والسلة فيها أسطر تخبر المستخدم بعددها.', '`quit` with lines still in the cart tells the user how many.')
  ],
  solution: B('1. `cart` قبل الحلقة، وإلا عادت فارغة مع كل أمر.\n2. `input("> ").lower().split()` تنظف وتقسّم في خطوة، و`match` تطابق شكل القائمة.\n3. حالة `add` بأربعة أجزاء تفحص السعر ثم الكمية بشروط متتالية، والحالة السليمة في `else`. وحالة `["add", *_]` بعدها تلتقط العدد الخاطئ من الأجزاء.\n4. `price.replace(".", "", 1).isdigit()` تسمح بنقطة عشرية واحدة. يأتي هذا الفحص **قبل** `Decimal(price)`، و`or` تتوقف عنده إذا كان النص سيئاً.\n5. `1 <= int(n) <= len(cart)` تمنع الصفر والأرقام الكبيرة. من دونها يصبح `remove 0` هو `cart.pop(-1)` ويحذف آخر سطر بصمت.\n6. الخصم أولاً ثم الضريبة على الباقي، وكل مبلغ يُقرّب مرة واحدة.',
    '1. `cart` comes before the loop, or it would be empty again with every command.\n2. `input("> ").lower().split()` cleans and splits in one step, and `match` fits the shape of the list.\n3. The `add` case with four parts checks the price and then the quantity with conditions in a row, and the good case is in the `else`. The case `["add", *_]` after it catches the wrong number of parts.\n4. `price.replace(".", "", 1).isdigit()` allows one decimal point. This check comes **before** `Decimal(price)`, and `or` stops there when the text is bad.\n5. `1 <= int(n) <= len(cart)` keeps out zero and large numbers. Without it `remove 0` becomes `cart.pop(-1)` and silently deletes the last line.\n6. The discount first, then the VAT on what is left, and each amount is rounded once.'),
  solutionCode: `# cashier.py - a small shop cashier that works by commands
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")
cart = []                      # each line: (name, price, quantity)

while True:
    match input("> ").lower().split():
        case ["add", name, price, qty]:
            if not price.replace(".", "", 1).isdigit() or Decimal(price) == 0:
                print("The price must be a number above zero")
            elif not qty.isdigit() or int(qty) == 0:
                print("The quantity must be a whole number above zero")
            else:
                cart.append((name, Decimal(price), int(qty)))
                print(f"Added {int(qty)} x {name}")
        case ["add", *_]:
            print("Usage: add <name> <price> <quantity>")
        case ["list" | "pay"] if not cart:
            print("The cart is empty")
        case ["list"]:
            for i, (name, price, qty) in enumerate(cart, 1):
                print(f"{i}. {name:<12}{qty:>5} x {price:>10,.2f} = {price * qty:>10,.2f}")
        case ["remove", n] if n.isdigit() and 1 <= int(n) <= len(cart):
            name, price, qty = cart.pop(int(n) - 1)
            print("Removed", name)
        case ["remove", *_]:
            print("Usage: remove <line number>")
        case ["pay"]:
            total = Decimal(0)
            for name, price, qty in cart:
                total += price * qty
            discount = Decimal(0)
            if total >= 2000:
                discount = (total * Decimal("0.10")).quantize(CENT, ROUND_HALF_UP)
            vat = ((total - discount) * Decimal("0.15")).quantize(CENT, ROUND_HALF_UP)
            print(f"{'Total':<14}{total:>12,.2f}")
            print(f"{'Discount':<14}{-discount:>12,.2f}")
            print(f"{'VAT 15%':<14}{vat:>12,.2f}")
            print(f"{'To pay':<14}{total - discount + vat:>12,.2f}")
            cart.clear()
        case ["quit" | "q"]:
            if cart:
                print("Not paid:", len(cart), "lines")
            print("Bye")
            break
        case []:
            continue
        case _:
            print("Commands: add, list, remove, pay, quit")`,
  pitfalls: [
    B('حساب الضريبة على المجموع قبل الخصم: يدفع العميل ضريبة على مبلغ لم يدفعه.', 'Working out the VAT on the total before the discount: the customer pays tax on money they did not pay.'),
    B('وضع `case ["add", *_]` قبل حالة الأجزاء الأربعة: تلتقط كل أوامر الإضافة ولا يُضاف شيء.', 'Putting `case ["add", *_]` before the case with four parts: it catches every add command and nothing is added.'),
    B('تحويل النص بـ `Decimal(price)` قبل فحصه: كلمة واحدة مثل `abc` توقف البرنامج كله.', 'Converting with `Decimal(price)` before checking: one word such as `abc` stops the whole program.'),
    B('نسيان `cart.clear()` بعد الدفع: العميل التالي يدفع حساب من قبله.', 'Forgetting `cart.clear()` after paying: the next customer pays for the one before.')
  ],
  test: [
    T(B('`x = 7`، ثم `if x > 5: x = x - 5`، ثم `if x > 1: x = x * 10`. كم تصبح `x`؟', '`x = 7`, then `if x > 5: x = x - 5`, then `if x > 1: x = x * 10`. What is `x` now?'), '20', B('هما شرطان منفصلان، فيُفحص الثاني أيضاً بالقيمة الجديدة 2.', 'They are two separate conditions, so the second is checked as well, with the new value 2.'), null, 'x = 7\nif x > 5:\n    x = x - 5\nif x > 1:\n    x = x * 10\nprint(x)'),
    Q(B('ما الفرق بين `elif` و`if` ثانية؟', 'What is the difference between `elif` and a second `if`?'), [B('`elif` تُفحص إذا فشل ما قبلها فقط', '`elif` is checked only if those above failed'), B('`elif` أسرع، والنتيجة واحدة دائماً', '`elif` is faster, and the result is always the same'), B('`elif` لا تحتاج إلى شرط بعدها أبداً', '`elif` never needs a condition written after it'), B('`if` الثانية ممنوعة بعد الأولى مباشرة', 'A second `if` is not allowed right after the first')], B('سلسلة `elif` تختار طريقاً واحداً، أما `if` المتكررة فقد تعمل كلها معاً.', 'An `elif` chain picks one road; repeated `if` statements may all run.')),
    Q(B('أي سطر مكتوب بشكل صحيح؟', 'Which line is written correctly?'), ['if age >= 18:', 'if age => 18:', 'if (age >= 18)', 'if age >= 18 then:'], B('علامة المقارنة `>=` بهذا الترتيب، والنقطتان في الآخر ضروريتان.', 'The comparison sign is `>=` in that order, and the colon at the end is required.')),
    Q(B('الشحن مجاني فوق 500، ومخفض من 200 إلى 500. أي ترتيب صحيح؟', 'Shipping is free above 500 and reduced from 200 to 500. Which order is right?'), ['if t > 500 … elif t >= 200', 'if t >= 200 … elif t > 500', 'if t > 500 … if t >= 200', 'if t < 500 … elif t > 200'], B('الأضيق أولاً. في الترتيب الثاني يأخذ مبلغ 800 الشحن المخفض وليس المجاني.', 'The narrowest first. In the second order, an amount of 800 gets reduced shipping, not free.')),
    Q(B('سطر `print("Done")` يرجع إلى أول الهامش بعد كتلة `if`. متى يعمل؟', 'The line `print("Done")` goes back to the edge after an `if` block. When does it run?'), [B('دائماً', 'Always'), B('حين يتحقق الشرط', 'When the condition is true'), B('حين لا يتحقق الشرط', 'When the condition is false'), B('لا يعمل أبداً', 'Never')], B('الإزاحة أخرجته من الكتلة، فلم يعد للشرط علاقة به.', 'The indentation took it out of the block, so the condition has nothing to do with it.')),
    T(B('ما ناتج `not (3 > 2 and 1 > 2)`؟', 'What does `not (3 > 2 and 1 > 2)` give?'), 'True', B('داخل القوسين `True and False` أي `False`، ثم تعكسها `not`.', 'Inside the brackets it is `True and False`, so `False`, and `not` turns it round.'), null, 'print(not (3 > 2 and 1 > 2))'),
    Q(B('ماذا يحدث في `if city == "Riyadh" or "Jeddah":` حين تكون `city` هي `Abha`؟', 'What happens at `if city == "Riyadh" or "Jeddah":` when `city` is `Abha`?'), [B('تعمل الكتلة', 'The block runs'), B('لا تعمل الكتلة', 'The block does not run'), B('يظهر `SyntaxError`', 'A `SyntaxError` shows'), B('يظهر `TypeError`', 'A `TypeError` shows')], B('النص `"Jeddah"` وحده غير فارغ فيُحسب صحيحاً دائماً. الصحيح `city in ("Riyadh", "Jeddah")`.', 'The text `"Jeddah"` alone is not empty, so it always counts as true. The right way is `city in ("Riyadh", "Jeddah")`.')),
    Q(B('أي قيمة تُحسب صحيحة في الشرط؟', 'Which value counts as true in a condition?'), ['"0"', '0', '""', '[]'], B('النص `"0"` فيه حرف واحد فهو غير فارغ، ومعناه الرقمي لا يهم هنا.', 'The text `"0"` has one character, so it is not empty; its meaning as a number does not matter here.')),
    T(B('ما ناتج `0 or "none"`؟', 'What does `0 or "none"` give?'), ['none', '"none"', "'none'"], B('الصفر يُحسب `False`، فتعيد `or` القيمة الثانية كما هي. انتبه حين يكون الصفر قيمة سليمة عندك.', 'Zero counts as `False`, so `or` gives back the second value as it is. Take care when zero is a good value for you.'), null, 'print(0 or "none")'),
    Q(B('ما ناتج `5 < 5 <= 9`؟', 'What does `5 < 5 <= 9` give?'), ['False', 'True', '5', '9'], B('المقارنتان مرتبطتان بـ `and`، والأولى خاطئة لأن 5 ليست أصغر من 5.', 'The two comparisons are joined by `and`, and the first is false because 5 is not less than 5.'), 'print(5 < 5 <= 9)'),
    T(B('ما ناتج `"big" if 40 > 50 else "small"`؟', 'What does `"big" if 40 > 50 else "small"` give?'), ['small', '"small"', "'small'"], B('الشرط في الوسط خاطئ، فتؤخذ القيمة التي بعد `else`.', 'The condition in the middle is false, so the value after `else` is taken.'), null, 'print("big" if 40 > 50 else "small")'),
    Q(B('كيف تسأل إن كان المتغير `None`؟', 'How do you ask whether a variable is `None`?'), ['if x is None:', 'if x = None:', 'if x == "None":', 'if None:'], B('`is` تقارن بالقيمة الوحيدة `None`، والنص `"None"` شيء آخر.', '`is` compares with the one and only `None`; the text `"None"` is something else.')),
    Q(B('`text = "abc"`. لماذا لا يظهر خطأ في `text.isdigit() and int(text) > 0`؟', '`text = "abc"`. Why is there no error in `text.isdigit() and int(text) > 0`?'), [B('الجزء الثاني لا يُنفَّذ', 'The second part never runs'), B('`int` تعيد صفراً للكلمات', '`int` gives zero for words'), B('`and` تخفي الأخطاء كلها', '`and` hides every error'), B('الكلمة تصبح `None`', 'The word becomes `None`')], B('الأول `False` فالجواب معروف وتتوقف بايثون. لو عكست الترتيب لظهر `ValueError`.', 'The first is `False`, so the answer is known and Python stops. In the other order you would get a `ValueError`.')),
    T(B('`n = 1`، ثم `while n < 20: n = n * 3`. كم تصبح `n`؟', '`n = 1`, then `while n < 20: n = n * 3`. What is `n` at the end?'), '27', B('تمر بـ 3 و9 ثم 27، وعندها يصبح الشرط خاطئاً فتتوقف.', 'It goes through 3 and 9 to 27, where the condition becomes false and it stops.'), null, 'n = 1\nwhile n < 20:\n    n = n * 3\nprint(n)'),
    Q(B('`i = 0`، ثم `while i < 3: print(i)`. ماذا يحدث؟', '`i = 0`, then `while i < 3: print(i)`. What happens?'), [B('يطبع 0 دون توقف', 'It prints 0 with no end'), B('يطبع 0 و1 و2', 'It prints 0, 1 and 2'), B('يطبع 0 مرة واحدة', 'It prints 0 once'), B('لا يطبع شيئاً', 'It prints nothing')], B('لا يوجد سطر يغيّر `i` داخل الكتلة، فيبقى الشرط صحيحاً دائماً.', 'No line inside the block changes `i`, so the condition stays true for ever.')),
    Q(B('أين تذهب بايثون بعد `continue` في حلقة `while`؟', 'Where does Python go after `continue` in a `while` loop?'), [B('إلى فحص الشرط من جديد', 'To check the condition again'), B('إلى أول سطر بعد الحلقة', 'To the first line after the loop'), B('إلى السطر التالي في الكتلة', 'To the next line of the block'), B('إلى أول سطر في الملف', 'To the first line of the file')], B('لهذا يجب أن يتغير العدّاد **قبل** `continue`، وإلا علقت الحلقة.', 'That is why the counter must change **before** the `continue`, or the loop gets stuck.')),
    Q(B('حلقة داخل حلقة، و`break` في الداخلية. ما الذي يتوقف؟', 'A loop inside a loop, with a `break` in the inner one. What stops?'), [B('الحلقة الداخلية وحدها', 'Only the inner loop'), B('الحلقة الخارجية وحدها', 'Only the outer loop'), B('الحلقتان معاً', 'Both loops'), B('البرنامج كله', 'The whole program')], B('`break` تخرج من أقرب حلقة تحيط بها، والخارجية تنتقل إلى عنصرها التالي.', '`break` leaves the nearest loop around it, and the outer one goes on to its next item.')),
    O(B('رتّب حلقة تجمع مبالغ حتى يكتب المستخدم `stop`.', 'Put in order a loop that adds amounts until the user types `stop`.'), [B('اجعل المجموع صفراً', 'Set the total to zero'), B('اقرأ النص من المستخدم', 'Read the text from the user'), B('اخرج إذا كان النص `stop`', 'Leave if the text is `stop`'), B('حوّل النص إلى رقم وأضفه', 'Convert the text and add it')], B('فحص كلمة التوقف يسبق التحويل، لأن `float("stop")` خطأ.', 'The check for the stop word comes before converting, because `float("stop")` is an error.')),
    Q(B('تريد ثلاث محاولات لكلمة المرور على الأكثر. أي شكل أنسب؟', 'You want at most three tries for a password. Which shape suits best?'), ['for attempt in range(3):', 'while attempt in range(3):', 'if attempt in range(3):', 'for attempt in 3:'], B('العدد معروف، فالحلقة تنتهي وحدها. واخرج بـ `break` عند الكلمة الصحيحة.', 'The count is known, so the loop ends by itself. Leave with `break` on the right word.')),
    Q(B('ما قيمة `total` إذا كتبت `total = 0` داخل حلقة تجمع 5 و6 و7؟', 'What is `total` when `total = 0` is written inside a loop that adds 5, 6 and 7?'), ['7', '18', '0', '11'], B('يعود إلى الصفر في كل دورة، فلا يبقى إلا العنصر الأخير.', 'It goes back to zero in each round, so only the last item is left.'), 'for x in [5, 6, 7]:\n    total = 0\n    total += x\nprint(total)'),
    T(B('كم رقماً تعطي `range(5, 25, 5)`؟', 'How many numbers does `range(5, 25, 5)` give?'), '4', B('هي 5 و10 و15 و20، والنهاية 25 غير داخلة.', 'They are 5, 10, 15 and 20; the stop value 25 is not included.'), null, 'print(len(range(5, 25, 5)))'),
    Q(B('كيف تعدّ تنازلياً من 5 إلى 1؟', 'How do you count down from 5 to 1?'), ['range(5, 0, -1)', 'range(5, 1, -1)', 'range(5, 1)', 'range(1, 5, -1)'], B('النهاية لا تدخل، فلكي يظهر 1 نكتب النهاية 0، والخطوة سالبة.', 'The stop is not included, so for 1 to appear the stop is 0, and the step is negative.')),
    T(B('`for c in "abc": print(c, end="-")`. ماذا يُطبع؟', '`for c in "abc": print(c, end="-")`. What is printed?'), 'a-b-c-', B('تمر الحلقة على الحروف، و`end` تُكتب بعد كل واحد، والأخير منها.', 'The loop goes through the letters, and `end` is written after each one, the last included.'), null, 'for c in "abc":\n    print(c, end="-")'),
    Q(B('ما الذي يعطيه `enumerate(["a", "b"])` في الدورة الأولى؟', 'What does `enumerate(["a", "b"])` give in the first round?'), ["(0, 'a')", "(1, 'a')", "('a', 0)", "'a'"], B('الرقم أولاً ثم العنصر، والعدّ من صفر إذا لم تكتب بداية.', 'The number first, then the item, counting from zero when you give no start.'), 'print(list(enumerate(["a", "b"]))[0])'),
    Q(B('`zip(names, prices)` فيها 3 أسماء و5 أسعار. كم دورة؟', '`zip(names, prices)` has 3 names and 5 prices. How many rounds?'), ['3', '5', '8', '15'], B('تتوقف عند الأقصر دون رسالة. استعمل `strict=True` ليظهر خطأ عند اختلاف الطول.', 'It stops at the shorter one with no message. Use `strict=True` to get an error when the lengths differ.'), 'print(len(list(zip("abc", range(5)))))'),
    T(B('`for i in range(2): for j in range(5): count += 1`. كم `count` إذا بدأت من صفر؟', '`for i in range(2): for j in range(5): count += 1`. What is `count` when it starts from zero?'), '10', B('كل دورة خارجية تشغّل الداخلية خمس مرات كاملة: 2 × 5.', 'Each outer round runs the inner loop five whole times: 2 × 5.'), null, 'count = 0\nfor i in range(2):\n    for j in range(5):\n        count += 1\nprint(count)'),
    Q(B('تبحث عن أكبر رقم في قائمة كلها أرقام سالبة، وبدأت بـ `best = 0`. ماذا يحدث؟', 'You look for the largest number in a list where all are negative, starting with `best = 0`. What happens?'), [B('يبقى الجواب 0 وهو خطأ', 'The answer stays 0, which is wrong'), B('يأتي الجواب الصحيح دائماً', 'The right answer comes out every time'), B('يظهر `ValueError` عند أول رقم', 'A `ValueError` shows at the first number'), B('يأتي أصغر رقم في القائمة', 'The smallest number of the list comes out')], B('لا رقم سالب أكبر من الصفر. ابدأ بأول عنصر في القائمة وليس بصفر.', 'No negative number is larger than zero. Start with the first item of the list, not with zero.')),
    Q(B('ما قيمة `x` بعد `for x in range(4): pass`؟', 'What is `x` after `for x in range(4): pass`?'), ['3', '4', '0', 'None'], B('يبقى اسم الحلقة محتفظاً بآخر قيمة أخذها، وهي 3.', 'The loop’s name keeps the last value it took, which is 3.'), 'for x in range(4):\n    pass\nprint(x)'),
    Q(B('متى يعمل `else` المرتبط بـ `for`؟', 'When does the `else` tied to a `for` run?'), [B('إذا انتهت الحلقة دون `break`', 'If the loop ended without a `break`'), B('إذا توقفت الحلقة بـ `break`', 'If the loop was stopped by a `break`'), B('إذا كان آخر عنصر خاطئاً', 'If the last item was false'), B('بعد كل دورة من دوراتها', 'After every one of its rounds')], B('فكّر فيه كأنه «لم نجد ما نبحث عنه»، ويعمل حتى إذا كانت القائمة فارغة.', 'Think of it as “we did not find it”; it runs even when the list is empty.')),
    Q(B('كم حالة تعمل في `match` إذا طابقت القيمة حالتين؟', 'How many cases run in a `match` when the value fits two of them?'), [B('الأولى فقط', 'Only the first'), B('الاثنتان معاً', 'Both of them'), B('الأخيرة فقط', 'Only the last'), B('لا شيء', 'None')], B('مثل سلسلة `elif` تماماً، لذلك تأتي الحالة الأدق قبل الحالة العامة.', 'Just like an `elif` chain, so the more exact case comes before the general one.')),
    T(B('`cmd = "remove 3"`. كم عنصراً يعطي `cmd.split()`؟', '`cmd = "remove 3"`. How many items does `cmd.split()` give?'), '2', B('كلمة الأمر ورقمه، وكلاهما نص. لذلك تطابقه `case ["remove", n]`.', 'The command word and its number, both text. That is why `case ["remove", n]` fits it.'), null, 'print(len("remove 3".split()))'),
    Q(B('ما الذي تلتقطه `case ["add", *rest]`؟', 'What does `case ["add", *rest]` catch?'), [B('`add` وحدها أو بعدها أي كلمات', '`add` alone or with any words after it'), B('`add` وبعدها كلمة واحدة فقط', '`add` with exactly one word after it'), B('أي أمر تظهر فيه كلمة `add`', 'Any command with the word `add` in it'), B('`add` وبعدها نجمة مكتوبة', '`add` followed by a typed star')], B('النجمة تجمع صفراً من العناصر أو أكثر، فافحص إن كانت `rest` فارغة.', 'The star collects zero or more items, so check whether `rest` is empty.')),
    Q(B('كيف تضيف شرطاً إلى حالة في `match`؟', 'How do you add a condition to a case in a `match`?'), ['case [cmd, n] if n.isdigit():', 'case [cmd, n] and n.isdigit():', 'case [cmd, n].isdigit():', 'case [cmd, n], n.isdigit():'], B('يأتي `if` بعد الشكل وقبل النقطتين. وإذا كان خاطئاً تنتقل بايثون إلى الحالة التالية.', 'The `if` comes after the shape and before the colon. When it is false, Python goes on to the next case.')),
    Q(B('`match` ليس فيها حالة مناسبة ولا `case _`. ماذا يحدث؟', 'A `match` has no fitting case and no `case _`. What happens?'), [B('لا شيء، ويكمل البرنامج', 'Nothing, and the program goes on'), B('يظهر خطأ ويتوقف البرنامج', 'An error shows and the program stops'), B('تعمل الحالة الأولى تلقائياً', 'The first case runs by default'), B('تعمل الحالة الأخيرة تلقائياً', 'The last case runs by default')], B('الصمت هنا يربك المستخدم، لذلك اكتب `case _` وفيها رسالة بالأوامر المتاحة.', 'Silence confuses the user, so write a `case _` with a message that names the commands.')),
    Q(B('لماذا نستعمل `.strip().lower()` على الأمر قبل `match`؟', 'Why use `.strip().lower()` on the command before `match`?'), [B('ليُقبل ` ADD ` مثل `add`', 'So that ` ADD ` works like `add`'), B('لأن `match` لا تقبل المسافات', '`match` does not accept spaces'), B('ليصبح النص قائمة كلمات', 'To turn the text into a list'), B('لأن `input` تضيف مسافة', '`input` adds a space')], B('المقارنة حرفية، والناس يكتبون بأشكال مختلفة، فوحّد الشكل قبلها.', 'The comparison is exact and people type in different ways, so bring the text to one form first.')),
    Q(B('المستخدم يكتب `remove 0` والكود `cart.pop(int(n) - 1)` دون فحص. ماذا يُحذف؟', 'The user types `remove 0` and the code is `cart.pop(int(n) - 1)` with no check. What is removed?'), [B('آخر سطر في السلة', 'The last line of the cart'), B('أول سطر في السلة', 'The first line of the cart'), B('لا شيء، بل يظهر خطأ', 'Nothing; an error shows'), B('أسطر السلة كلها', 'Every line of the cart')], B('الناتج `pop(-1)`، والسالب يعدّ من الآخر. خطأ صامت أخطر من رسالة حمراء.', 'It becomes `pop(-1)`, and negatives count from the end. A silent mistake is worse than a red message.')),
    Q(B('المجموع 2000 وخصم 10% ثم ضريبة 15%. كم يدفع العميل؟', 'The total is 2000, with 10% off and then 15% VAT. What does the customer pay?'), ['2070', '2100', '2300', '1800'], B('2000 ناقص 200 يساوي 1800، و15% منها 270، والمجموع 2070.', '2000 minus 200 is 1800; 15% of that is 270, and together they make 2070.'), 'print((2000 - 200) * 115 // 100)'),
    Q(B('ما أفضل طريقة لاختبار شرط `total >= 2000`؟', 'What is the best way to test the condition `total >= 2000`?'), [B('جرّب 1999.99 و2000 و2000.01', 'Try 1999.99, 2000 and 2000.01'), B('جرّب 5000 لأنه كبير بوضوح', 'Try 5000, because it is clearly large'), B('جرّب مبالغ عشوائية كثيرة جداً', 'Try a great many random amounts'), B('جرّب 100 و200 و300 بالترتيب', 'Try 100, 200 and 300 in order')], B('أخطاء المقارنة تظهر عند الحد نفسه وحوله، وليس بعيداً عنه.', 'Mistakes in a comparison show at the limit and right beside it, not far away.')),
    T(B('اكتب الكلمة التي تتجاوز بقية الدورة الحالية وتنتقل إلى التالية.', 'Type the word that skips the rest of this round and goes on to the next.'), 'continue', B('تناسب تجاوز الأسطر الفارغة أو السيئة في أول الكتلة.', 'It suits skipping empty or bad lines at the top of the block.')),
    Q(B('كتبت `if x = 5:`. ماذا يحدث؟', 'You wrote `if x = 5:`. What happens?'), ['SyntaxError', 'NameError', 'TypeError', 'ValueError'], B('علامة واحدة تعني الحفظ، والمقارنة علامتان `==`. ورسالة بايثون تقترح عليك ذلك.', 'One sign means store; a comparison has two, `==`. Python’s message suggests it to you.')),
    Q(B('أي كود يطبع الأرقام الزوجية فقط من 1 إلى 10؟', 'Which code prints only the even numbers from 1 to 10?'), ['for n in range(2, 11, 2): print(n)', 'for n in range(1, 10, 2): print(n)', 'for n in range(2, 10, 2): print(n)', 'for n in range(1, 11): print(n * 2)'], B('ابدأ من 2 بخطوة 2، واكتب النهاية 11 حتى يدخل الرقم 10.', 'Start at 2 with a step of 2, and write 11 as the stop so that 10 is included.')),
    O(B('رتّب ما يحدث في كل دورة من برنامج قائمة.', 'Put what happens in each round of a menu program in order.'), [B('اقرأ سطر المستخدم', 'Read the user’s line'), B('نظّفه وقسّمه', 'Clean it and split it'), B('افحص القيم التي مع الأمر', 'Check the values given with the command'), B('نفّذ الأمر واطبع النتيجة', 'Carry out the command and print the result')], B('الفحص يسبق التنفيذ دائماً، فلا تتغير البيانات بإدخال سيئ.', 'The check always comes before the action, so bad input never changes the data.'))
  ]
};
