// Python week 8, day 3 — debugging: a method, print with =, the smallest example, breakpoint/pdb, the VS Code debugger, common wrong-result bugs.
// Checked 2026-12-29: Python 3.14, docs.python.org/3/library/pdb.html, code.visualstudio.com/docs/python/debugging.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اصطياد الخطأ بطريقة', 'Hunting a bug with a method'),
  goal: B('تتبع خمس خطوات بدلاً من التخمين، وتصغّر المشكلة، وتوقف البرنامج في المنتصف لترى القيم، وتعرف أكثر الأخطاء التي لا تظهر لها رسالة.',
    'Follow five steps in place of guessing, make the problem smaller, stop the program halfway to see the values, and know the most common mistakes that show no message.'),
  learn: [
    L(B('خمس خطوات', 'Five steps'),
      B('الخطأ في البرنامج اسمه **bug**، والبحث عنه debugging. الطريقة:\n\n1. **اقرأ** الرسالة كلها: السطر الأخير أولاً (النوع والسبب)، ثم آخر سطر من **ملفك** أنت.\n2. **كرّره:** ما المدخل الذي يظهره كل مرة؟\n3. **توقّع:** اكتب ما كنت تنتظره وما حدث فعلاً.\n4. **انظر** إلى القيم قبل السطر الذي فشل بخطوة.\n5. **غيّر شيئاً واحداً**، ثم شغّل. إذا لم يُصلح المشكلة فأرجعه كما كان.\n\nبعد الإصلاح اكتب `assert` لهذه الحالة كي لا يعود. وتغيير خمسة أشياء معاً يترك لك برنامجاً يعمل ولا تعرف لماذا.',
        'A mistake in a program is called a **bug**, and looking for it is debugging. The method:\n\n1. **Read** the whole message: the last line first (the type and the reason), then the last line that belongs to **your** file.\n2. **Repeat it:** which input shows it every time?\n3. **Expect:** write what you were waiting for and what really happened.\n4. **Look** at the values one step before the line that failed.\n5. **Change one thing**, then run. If it does not cure the problem, put it back.\n\nAfter the repair, write an `assert` for this case so it does not come back. Changing five things together leaves you with a program that works and you do not know why.'),
      `def average(values):
    return sum(values) / len(values)

def report(classes):
    for name, scores in classes.items():
        print(name, average(scores))

report({"A": [80, 90], "B": [], "C": [70]})`,
      B('الرسالة تشير إلى `average`، ولكن السبب قائمة فارغة جاءت من البيانات. مكان ظهور الخطأ ليس دائماً مكان سببه.', 'The message points to `average`, but the cause is an empty list that came from the data. The place where an error shows is not always the place of its cause.'), { run: 1, err: 1 }),
    L(B('اطبع القيمة ونوعها', 'Print the value and its type'),
      B('أسرع أداة: `print(f"{price=} {type(price)=}")`. علامة `=` تطبع الاسم مع القيمة، والنص يظهر بعلامتي اقتباس، فتكتشف أن `120` هي في الحقيقة `\'120\'`.\n\nاطبع في ثلاثة أماكن: ما دخل إلى الدالة، وما في الوسط، وما خرج منها. ثم اسأل: ما أول مكان تكون القيمة فيه خاطئة؟ الخطأ بينه وبين الذي قبله.\n\nوضع كلمة ثابتة مثل `DBG` في أول كل سطر، فتجدها كلها وتحذفها حين تنتهي.',
        'The quickest tool is `print(f"{price=} {type(price)=}")`. The `=` sign prints the name with the value, and a text shows with its quotes, so you find out that `120` is really `\'120\'`.\n\nPrint in three places: what came into the function, what is in the middle, and what went out. Then ask: what is the first place where the value is wrong? The bug lies between it and the one before.\n\nPut a fixed word such as `DBG` at the start of each line, so that you can find them all and delete them when you finish.'),
      `row = {"price": "120", "qty": 3, "city": "Riyadh "}

price = row["price"]
print(f"DBG {price=} {type(price).__name__}")
print("total:", price * row["qty"])           # no error, and a wrong answer

city = row["city"]
print(f"DBG {city=} {len(city)=}")
print(city == "Riyadh")

print("total:", float(price) * row["qty"], "|", city.strip() == "Riyadh")`, null, { run: 1 }),
    L(B('اقسم المشكلة نصفين', 'Cut the problem in half'),
      B('بيانات فيها 10,000 سطر وواحد منها يوقف البرنامج. لا تقرأها كلها: جرّب النصف الأول. إذا نجح فالمشكلة في الثاني. بعد 14 مرة وصلت إلى السطر.\n\nوالكود كذلك: احذف نصفه من نسخة. هل بقي الخطأ؟ استمر حتى تصل إلى **أصغر مثال** يظهره، وغالباً تجد السبب في الطريق.\n\nوهذا المثال الصغير هو ما ترسله حين تطلب المساعدة: الكود، والمدخل، وما توقعته، وما حدث. ولا ترسل معه بيانات عميل ولا مفتاحاً.\n\nوإذا لم يوجد من تسأله فاشرح الكود بصوت مرتفع سطراً سطراً، لأي شيء على مكتبك. اسمها **طريقة البطة المطاطية**، وتنجح لأن الشرح يجبرك على أن تقول ما يفعله السطر فعلاً.',
        'You have data of 10,000 lines and one of them stops the program. Do not read them all: try the first half. If it works, the problem is in the second. After 14 tries you have the line.\n\nCode is the same: delete half of it from a copy. Is the bug still there? Go on until you reach the **smallest example** that shows it; you often find the cause on the way.\n\nThat small example is what you send when you ask for help: the code, the input, what you expected and what happened. Do not send client data or a key with it.\n\nIf there is nobody to ask, explain the code aloud, line by line, to anything on your desk. It is called **rubber duck debugging**, and it works because explaining forces you to say what the line really does.'),
      `def works(lines) -> bool:
    try:
        [float(line) for line in lines]
        return True
    except ValueError:
        return False

data = [str(n) for n in range(10_000)]
data[7_321] = "7,321"                       # the bad line, hidden

low, high, tries = 0, len(data), 0          # the bad line is in data[low:high]
while high - low > 1:
    middle = (low + high) // 2
    tries += 1
    if works(data[low:middle]):
        low = middle
    else:
        high = middle
print(f"line {low + 1}: {data[low]!r}, found after {tries} tries")`, null, { run: 1 }),
    L(B('أوقف البرنامج وانظر داخله', 'Stop the program and look inside'),
      B('**المصحح** يوقف البرنامج عند سطر، فترى كل المتغيرات وتمشي خطوة خطوة.\n\nفي VS Code: اضغط يسار رقم السطر لتظهر **نقطة توقف** حمراء، ثم `F5` واختر `Python File`. على اليسار كل المتغيرات. `F10` السطر التالي، و`F11` الدخول إلى الدالة، و`F5` أكمل. وتستطيع جعل النقطة مشروطة: زر الفأرة الأيمن عليها، ثم شرط مثل `qty < 0`.\n\nوفي الطرفية اكتب `breakpoint()` في الكود، فيفتح `pdb`:\n\n| الأمر | المعنى |\n|---|---|\n| `p price` | اطبع القيمة |\n| `n` | السطر التالي |\n| `s` | ادخل إلى الدالة |\n| `c` | أكمل |\n| `w` | من استدعى من؟ |\n| `q` | اخرج |\n\nواحذف `breakpoint()` قبل أن تسلّم البرنامج.',
        'A **debugger** stops the program at a line, so you see all the variables and walk step by step.\n\nIn VS Code, click left of the line number to get a red **breakpoint**, then press `F5` and choose `Python File`. On the left are all the variables. `F10` goes to the next line, `F11` steps into the function and `F5` continues. You can give the breakpoint a condition: right-click it, then type something like `qty < 0`.\n\nIn the terminal, write `breakpoint()` in the code and `pdb` opens:\n\n| Command | Meaning |\n|---|---|\n| `p price` | print the value |\n| `n` | next line |\n| `s` | step into the function |\n| `c` | continue |\n| `w` | who called whom? |\n| `q` | quit |\n\nDelete `breakpoint()` before you hand the program over.'),
      `# totals.py
def total(lines):
    result = 0
    for price, qty in lines:
        breakpoint()                  # stops here in every round
        result += price * qty
    return result

print(total([(10, 2), ("5", 3)]))

# in the terminal:  python totals.py
# (Pdb) p price, qty
# (10, 2)
# (Pdb) c
# (Pdb) p price, qty
# ('5', 3)          <- found it: a text`, null, { show: 1 }),
    L(B('أخطاء لا رسالة لها', 'Bugs with no message'),
      B('أصعب الأخطاء تعطي رقماً خاطئاً دون رسالة. أشهرها في بايثون:\n\n1. **فرق واحد:** `range(1, 10)` تنتهي عند 9.\n2. **نص مكان عدد:** `"5" * 3` تعطي `"555"`.\n3. **الاسم نفسه لشيئين:** نسخة قائمة ليست نسخة، وقيمة مبدئية متغيرة.\n4. **`return` في مكان خاطئ:** داخل الحلقة، فتخرج بعد أول عنصر.\n5. **المقارنة بعد القسمة:** `0.1 + 0.2 == 0.3` هي `False`. استعمل `math.isclose` أو `Decimal`.\n6. **الحذف أثناء المرور** على القائمة نفسها.\n\nتكتشفها حين تعرف الجواب الصحيح لمثال صغير حسبته بيدك.',
        'The hardest bugs give a wrong number with no message. The best known in Python are:\n\n1. **Off by one:** `range(1, 10)` ends at 9.\n2. **A text in place of a number:** `"5" * 3` gives `"555"`.\n3. **One name for two things:** a list copy that is not a copy, a default value that changes.\n4. **`return` in the wrong place:** inside the loop, so it leaves after the first item.\n5. **Comparing after a division:** `0.1 + 0.2 == 0.3` is `False`. Use `math.isclose` or `Decimal`.\n6. **Removing while looping** over the same list.\n\nYou find them when you know the right answer for a small example that you worked out by hand.'),
      `import math

def total_bad(values):
    total = 0
    for v in values:
        total += v
        return total                 # inside the loop

def total_good(values):
    total = 0
    for v in values:
        total += v
    return total                     # after the loop

print(total_bad([1, 2, 3]), total_good([1, 2, 3]))
print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))

names = ["", "", "Ali"]
for n in names:
    if n == "":
        names.remove(n)
print(names)                         # one empty text is still there`, null, { run: 1 })
  ],
  practice: [
    P('خذ آخر خطأ أخذ منك وقتاً، واكتب له الخطوات الخمس. أيها تجاوزت؟', 'Take the last bug that cost you time and write the five steps for it. Which one did you skip?', 'أكثر ما يُتجاوز: القراءة الكاملة، وتغيير شيء واحد.', 'The ones most often skipped are reading it all and changing one thing.'),
    P('أفسد برنامجاً يعمل: غيّر سطراً واحداً، واتركه يوماً، ثم ابحث عنه بالمصحح.', 'Break a working program: change one line, leave it for a day, then look for it with the debugger.', 'ضع نقطة توقف في منتصف الطريق وليس في البداية.', 'Put the breakpoint halfway and not at the start.'),
    P('في VS Code ضع نقطة توقف مشروطة تقف فقط حين تكون الكمية سالبة.', 'In VS Code put a conditional breakpoint that stops only when the quantity is negative.', 'زر الفأرة الأيمن على النقطة ثم `Edit Breakpoint`.', 'Right-click the breakpoint, then `Edit Breakpoint`.'),
    P('شغّل `totals.py` بـ `breakpoint()` وجرّب `p` و`n` و`c` و`q`.', 'Run `totals.py` with `breakpoint()` and try `p`, `n`, `c` and `q`.', 'إذا كان اسم المتغير مثل اسم أمر فاكتب `p n` وليس `n`.', 'If a variable has the name of a command, write `p n` and not `n`.'),
    P('اكتب سؤالاً لزميل عن خطأ عندك، فيه أصغر مثال وما توقعته وما حدث.', 'Write a question to a colleague about a bug of yours, with the smallest example, what you expected and what happened.', 'إذا وجدت الحل وأنت تكتب فقد نجحت الطريقة.', 'If you find the answer while writing, the method has worked.'),
    P('احسب بيدك ناتج دالة على ثلاثة مدخلات قبل تشغيلها.', 'Work out by hand the result of a function for three inputs before you run it.', 'بدون جواب معروف لا تستطيع أن تعرف أن الناتج خاطئ.', 'Without a known answer you cannot tell that the result is wrong.')
  ],
  drills: [
    D(B('الدالة تعيد أول سعر فقط. أصلحها بنقل سطر واحد.', 'The function returns only the first price. Repair it by moving one line.'),
      'def total(prices):\n    result = 0\n    for p in prices:\n        result += p\n        return result\n', { test: 'assert total([1, 2, 3]) == 6, "got " + str(total([1, 2, 3]))\nassert total([]) == 0, "an empty list gave " + str(total([]))' },
      [B('كم دورة تعمل الحلقة قبل الخروج؟', 'How many rounds does the loop make before leaving?'), B('أخرج `return` من الحلقة.', 'Take the `return` out of the loop.')],
      'def total(prices):\n    result = 0\n    for p in prices:\n        result += p\n    return result\n'),
    D(B('المجموع يظهر `"10205"`. الأسعار قد تصل نصوصاً أو أعداداً. أصلح الدالة لتعيد 35.', 'The total shows `"10205"`. The prices may arrive as texts or numbers. Repair the function to give 35.'),
      'def add_all(prices):\n    result = ""\n    for p in prices:\n        result += str(p)\n    return result\n', { test: 'got = add_all(["10", 20, "5"])\nassert got == 35, "got " + repr(got)\nassert add_all([]) == 0' },
      [B('ما نوع `result` في أول سطر؟', 'What type is `result` on the first line?'), B('ابدأ من `0` واستعمل `float(p)`.', 'Start from `0` and use `float(p)`.')],
      'def add_all(prices):\n    result = 0\n    for p in prices:\n        result += float(p)\n    return result\n'),
    D(B('`days(1, 7)` يجب أن تعيد الأيام من 1 إلى 7 معاً. هناك خطأ فرق واحد.', '`days(1, 7)` must return the days from 1 to 7, both included. There is an off-by-one mistake.'),
      'def days(first, last):\n    return list(range(first, last))\n', { test: 'assert days(1, 7) == [1, 2, 3, 4, 5, 6, 7], str(days(1, 7))\nassert days(3, 3) == [3]' },
      [B('`range` لا تصل إلى النهاية.', '`range` does not reach its end.'), B('`range(first, last + 1)`', '`range(first, last + 1)`')],
      'def days(first, last):\n    return list(range(first, last + 1))\n'),
    D(B('اكتب `first_bad(lines)` تعيد رقم أول سطر (من 1) لا يصلح عدداً، أو `None`.', 'Write `first_bad(lines)` that returns the number (from 1) of the first line that does not work as a number, or `None`.'),
      'def first_bad(lines):\n    pass\n', { test: 'assert first_bad(["1", "2.5", "x", "y"]) == 3\nassert first_bad(["1", "2"]) is None\nassert first_bad([""]) == 1' },
      [B('`enumerate(lines, 1)` و`try` في الداخل.', '`enumerate(lines, 1)` with a `try` inside.'), B('`except ValueError: return number`', '`except ValueError: return number`')],
      'def first_bad(lines):\n    for number, line in enumerate(lines, 1):\n        try:\n            float(line)\n        except ValueError:\n            return number\n    return None\n'),
    D(B('الدالة تترك بعض الأسماء الفارغة وتغيّر القائمة الأصلية. أصلح المشكلتين.', 'The function leaves some empty names and changes the original list. Repair both problems.'),
      'def no_blanks(names):\n    for n in names:\n        if not n.strip():\n            names.remove(n)\n    return names\n', { test: 'data = ["", " ", "", "Ali", "", "Sara"]\nassert no_blanks(data) == ["Ali", "Sara"], str(no_blanks(data))\nassert data == ["", " ", "", "Ali", "", "Sara"], "the original list changed"' },
      [B('لا تحذف من قائمة وأنت تمر عليها.', 'Do not remove from a list while going through it.'), B('`[n for n in names if n.strip()]`', '`[n for n in names if n.strip()]`')],
      'def no_blanks(names):\n    return [n for n in names if n.strip()]\n')
  ],
  code: [
    C(B('ثلاثة أخطاء مخفية: جدها قبل أن تقرأ السطر الأخير', 'Three hidden bugs: find them before you read the last line'),
      `def report(orders):
    total = 0
    for i in range(1, len(orders)):               # bug?
        name, price, qty = orders[i]
        total = price * qty                       # bug?
    return f"{len(orders)} orders, {total / len(orders):.0f} on average"

orders = [("Sara", 100, 1), ("Omar", 50, 2), ("Huda", 25, 4)]
print(report(orders), "| by hand: 100 on average")

# 1. range starts at 1, so Sara is lost   2. "=" where "+=" is needed
# 3. report([]) divides by zero`),
    C(B('مزخرف مؤقت للتشخيص', 'A temporary decorator for a look inside'),
      `from functools import wraps

def spy(func):
    """Show what goes in and what comes out. Remove it when you finish."""
    @wraps(func)
    def wrapper(*args, **kwargs):
        try:
            result = func(*args, **kwargs)
        except Exception as e:
            print(f"DBG {func.__name__}{args} raised {type(e).__name__}: {e}")
            raise
        print(f"DBG {func.__name__}{args} -> {result!r}")
        return result
    return wrapper

@spy
def discount(price, percent):
    return price * (1 - percent / 100)

discount(200, 10)
try:
    discount("200", 10)
except TypeError:
    print("found it: the price is a text")`)
  ],
  words: [
    W('bug', 'خطأ في البرنامج', 'a mistake in a program', 'the total is wrong by one row'),
    W('debugger', 'أداة توقف البرنامج لترى داخله', 'a tool that stops a program so you see inside', 'F5 in VS Code'),
    W('breakpoint', 'مكان يتوقف عنده البرنامج', 'a place where the program stops', 'breakpoint()'),
    W('pdb', 'مصحح بايثون في الطرفية', 'the Python debugger in the terminal', '(Pdb) p price'),
    W('step over', 'تنفيذ السطر دون الدخول إلى دواله', 'to run a line without entering its functions', 'F10'),
    W('minimal reproducible example', 'أصغر كود يظهر المشكلة', 'the smallest code that shows the problem', 'ten lines and one input'),
    W('rubber duck debugging', 'شرح الكود بصوت مرتفع لتجد الخطأ', 'explaining code aloud to find the bug', '“this line adds… no, it replaces!”')
  ],
  read: [
    R('Python debugging in VS Code', 'https://code.visualstudio.com/docs/python/debugging', 'الجزء الأول وصور نقاط التوقف.', 'The first part and the pictures of breakpoints.'),
    R('Python docs: pdb', 'https://docs.python.org/3/library/pdb.html', 'اقرأ المثال الأول وقائمة الأوامر عند الحاجة.', 'Read the first example, and the list of commands when needed.')
  ],
  challenge: B('اكتب `find_bad(items, works)` تجد بالتقسيم أول عنصر يجعل `works` تعيد `False`، وتعدّ المحاولات. اختبرها على مليون عنصر: كم محاولة احتاجت؟',
    'Write `find_bad(items, works)` that finds by halving the first item that makes `works` return `False`, and counts the tries. Test it on a million items: how many tries did it need?'),
  quiz: [
    Q(B('ما أول سطر تقرؤه في رسالة خطأ طويلة؟', 'Which line do you read first in a long error message?'), [B('الأخير', 'The last'), B('الأول', 'The first'), B('الأوسط', 'The middle'), B('الأطول', 'The longest')], B('فيه النوع والسبب. ثم اصعد إلى آخر سطر من ملفك أنت.', 'It has the type and the reason. Then go up to the last line that is from your own file.')),
    T(B('`x = "7"`. ماذا يطبع `print(f"{x=}")`؟', '`x = "7"`. What does `print(f"{x=}")` show?'), ["x='7'", 'x="7"'], B('علامتا الاقتباس تكشفان أنه نص وليس عدداً.', 'The quotes give away that it is a text and not a number.'), null, 'x = "7"\nprint(f"{x=}")'),
    Q(B('غيّرت شيئاً ولم يُصلح المشكلة. ماذا تفعل؟', 'You changed something and it did not cure the problem. What do you do?'), [B('أرجعه، ثم أجرب غيره', 'Put it back, then try another'), B('أتركه وأغيّر شيئاً آخر', 'Leave it and change more'), B('أغيّر خمسة أشياء معاً', 'Change five things at once'), B('أعيد كتابة البرنامج', 'Write the program again')], B('وإلا تراكمت تغييرات لا تعرف أثرها، وقد يكون أحدها خطأً جديداً.', 'Otherwise changes pile up whose effect you do not know, and one may be a new bug.')),
    Q(B('ملف فيه 1000 سطر وواحد فاسد. كم محاولة بالتقسيم تقريباً؟', 'A file has 1000 lines and one is bad. About how many tries by halving?'), ['10', '500', '100', '32'], B('كل محاولة تترك النصف: 1000 ثم 500 ثم 250، حتى 1.', 'Each try leaves half: 1000, 500, 250, down to 1.'), 'import math\nprint(math.ceil(math.log2(1000)))'),
    Q(B('أي زر في VS Code يدخل إلى الدالة المستدعاة؟', 'Which key in VS Code goes into the called function?'), ['F11', 'F10', 'F5', 'F2'], B('`F10` ينفذ السطر دون الدخول، و`F5` يكمل إلى النقطة التالية.', '`F10` runs the line without going in, and `F5` continues to the next breakpoint.')),
    T(B('الأمر في `pdb` الذي يكمل التشغيل حتى نقطة التوقف التالية (حرف واحد):', 'The `pdb` command that continues to the next breakpoint (one letter):'), ['c', 'cont', 'continue'], B('أما `n` فللسطر التالي، و`s` للدخول إلى الدالة، و`q` للخروج.', 'And `n` is for the next line, `q` to quit.')),
    Q(B('المجموع أقل من الصحيح بمقدار آخر سطر دائماً. ما أول ما تشك فيه؟', 'The total is always short by the last line. What do you suspect first?'), [B('نهاية `range` أو التقطيع', 'The end of a `range` or slice'), B('إصدار بايثون القديم', 'An old version of Python'), B('ترتيب الاستيراد', 'The order of the imports'), B('سرعة الجهاز', 'The speed of the machine')], B('خطأ الفرق الواحد: النهاية لا تدخل في `range` ولا في التقطيع.', 'An off-by-one mistake: the end is not included in a `range` or a slice.')),
    Q(B('ما الذي لا ترسله مع سؤالك في منتدى عام؟', 'What do you not send with a question on a public forum?'), [B('ملف العميل الحقيقي', 'The real file of the client'), B('أصغر كود يظهر الخطأ', 'The smallest code with the bug'), B('رسالة الخطأ كاملة', 'The whole error message'), B('ما كنت تتوقعه', 'What you were expecting')], B('اصنع بيانات صغيرة بأسماء وهمية تظهر المشكلة نفسها.', 'Make small data with invented names that show the same problem.')),
    O(B('رتّب خطوات البحث عن الخطأ.', 'Put the steps of hunting a bug in order.'), [B('اقرأ الرسالة كلها', 'Read the whole message'), B('كرّر الخطأ بمدخل محدد', 'Repeat the bug with a fixed input'), B('انظر إلى القيم قبل السطر', 'Look at the values before the line'), B('غيّر شيئاً واحداً وشغّل', 'Change one thing and run'), B('أضف `assert` لهذه الحالة', 'Add an `assert` for this case')], B('التخمين قبل النظر إلى القيم يضيع أكثر الوقت.', 'Guessing before looking at the values wastes most of the time.'))
  ]
};
