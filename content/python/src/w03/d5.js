// Python week 3, day 5 — match, menu programs, for/else search, structural patterns. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('`match` وبرامج القوائم', '`match` and menu programs'),
  goal: B('تختار بين حالات كثيرة بـ `match`، وتبني برنامجاً بقائمة أوامر يبقى يعمل حتى يخرج المستخدم، وتبحث في قائمة بشكل صحيح.',
    'Choose between many cases with `match`, build a program with a menu that keeps running until the user leaves, and search a list the right way.'),
  learn: [
    L(B('`match`: قيمة واحدة وحالات كثيرة', '`match`: one value, many cases'),
      B('حين تقارن **القيمة نفسها** بخيارات كثيرة، تصبح سلسلة `elif` طويلة ومتكررة. `match value:` تكتب القيمة مرة واحدة، ثم `case` لكل خيار. تنفّذ أول حالة مطابقة فقط، ولا حاجة إلى `break`.\n\nالعلامة `|` تعني «أو»، و`case _:` في الآخر تلتقط كل ما لم يُذكر، مثل `else`.',
        'When you compare **the same value** with many options, an `elif` chain gets long and repeats itself. `match value:` writes the value once, then one `case` per option. Only the first matching case runs, and no `break` is needed.\n\nThe sign `|` means “or”, and `case _:` at the end catches everything not mentioned, like `else`.'),
      `for code in [200, 403, 404, 503]:
    match code:
        case 200:
            text = "OK"
        case 401 | 403:
            text = "check your key"
        case 404:
            text = "not found"
        case _:
            text = "try later"
    print(code, text)`,
      B('للشروط التي فيها أكبر وأصغر ابقَ مع `if` و`elif`. `match` للاختيار بين قيم محددة أو أشكال.', 'For conditions with greater and less, stay with `if` and `elif`. `match` is for choosing between exact values or shapes.'), { run: 1 }),
    L(B('شكل برنامج القائمة', 'The shape of a menu program'),
      B('أغلب أدوات الطرفية الصغيرة لها هذا الهيكل: حلقة لا تنتهي، تقرأ أمراً وتنظفه، ثم `match` تنفّذه، وأمر واحد للخروج بـ `break`. وبيانات البرنامج تُعرَّف **قبل** الحلقة لتبقى بين الأوامر.\n\nانتبه: `break` داخل `match` تخرج من الحلقة التي حولها، وهذا بالضبط ما نريده في `quit`.',
        'Most small terminal tools have this frame: a loop with no end that reads a command and cleans it, a `match` that carries it out, and one command that leaves with `break`. The program’s data are defined **before** the loop so they stay between commands.\n\nNote: `break` inside a `match` leaves the loop around it, which is exactly what we want for `quit`.'),
      `tasks = []
while True:
    command = input("add / list / quit: ").strip().lower()
    print()
    match command:
        case "add":
            tasks.append(input("Task: ").strip())
            print()
        case "list":
            for i, task in enumerate(tasks, 1):
                print(f"{i}. {task}")
        case "quit" | "q":
            break
        case _:
            print("Unknown command:", command)
print("Bye,", len(tasks), "tasks")`, null, { run: 1, stdin: 'add\nCall Omar\nADD\nSend invoice\nlist\nhelp\nq' }),
    L(B('أوامر معها قيمة', 'Commands that carry a value'),
      B('الأسرع للمستخدم أن يكتب `add Call Omar` في سطر واحد. قسّم السطر بـ `split()` ثم دع `match` تطابق **شكل** القائمة:\n\n- `case ["add", *words]` كلمة `add` ثم أي عدد من الكلمات، تُجمع في `words`.\n- `case ["remove", number]` كلمتان بالضبط، والثانية تُحفظ في `number`.\n- `case []` سطر فارغ.\n\nويمكن أن يأتي بعد الشكل شرط: `case ["remove", n] if n.isdigit():`.',
        'It is faster for the user to type `add Call Omar` on one line. Split the line with `split()` and let `match` fit the **shape** of the list:\n\n- `case ["add", *words]` the word `add`, then any number of words, collected in `words`.\n- `case ["remove", number]` exactly two words, the second stored in `number`.\n- `case []` an empty line.\n\nA condition may follow the shape: `case ["remove", n] if n.isdigit():`.'),
      `for line in ["add Call Omar", "remove 2", "remove two", "remove", ""]:
    match line.split():
        case ["add", *words]:
            print("add:", " ".join(words))
        case ["remove", n] if n.isdigit():
            print("remove number", int(n))
        case ["remove", *_]:
            print("usage: remove <number>")
        case []:
            print("(empty line)")`,
      B('الاسم وحده في `case name:` لا يقارن، بل **يحفظ** أي قيمة فيه ويطابق دائماً. قارن بنص أو رقم مكتوب، وليس بمتغير.', 'A plain name in `case name:` does not compare; it **stores** any value in it and always matches. Compare with a written text or number, not with a variable.'), { run: 1 }),
    L(B('البحث: وجدناه، أم لم نجده؟', 'Searching: found, or not found?'),
      B('للسؤال نعم أو لا استعمل `in`. وحين تحتاج إلى العنصر نفسه مرّ بـ `for`، واخرج بـ `break` عند أول تطابق. ثم كيف تعرف أنك لم تجد شيئاً؟\n\nمع `for` جزء `else:` يعمل حين تنتهي الحلقة **دون** `break`. ضعه بإزاحة `for` نفسها. الخطأ الشائع أن تكتب «غير موجود» داخل الحلقة، فتُطبع مرة لكل عنصر مختلف.',
        'For a yes-or-no question use `in`. When you need the item itself, go through with `for` and leave with `break` at the first match. Then how do you know nothing was found?\n\n`for` has an `else:` part that runs when the loop ends **without** a `break`. Put it at the same indentation as `for`. The usual mistake is to print “not found” inside the loop, so it prints once for every item that differs.'),
      `orders = [("A-11", 250), ("B-27", 900), ("C-03", 120)]
for wanted in ["B-27", "Z-99"]:
    for number, amount in orders:
        if number == wanted:
            print("found", number, amount)
            break
    else:
        print(wanted, "not found")`, null, { run: 1 }),
    L(B('خطّط قبل أن تكتب', 'Plan before you write'),
      B('برنامج القائمة أول برنامج عندك له أكثر من عشرين سطراً. اكتب الخطة بكلمات عادية على شكل تعليقات، ثم املأ تحت كل تعليق:\n\n1. اكتب الهيكل: الحلقة و`quit` فقط، وشغّله.\n2. أضف أمراً واحداً، وشغّله، ثم التالي.\n3. اختبر الإدخال السيئ لكل أمر قبل أن تنتقل.\n\nبهذه الطريقة يكون عندك دائماً برنامج يعمل، والخطأ الجديد موجود في الأسطر القليلة التي أضفتها الآن.',
        'A menu program is your first one over twenty lines. Write the plan in plain words as comments, then fill in under each one:\n\n1. Write the frame: the loop and `quit` only, and run it.\n2. Add one command, run it, then the next.\n3. Test bad input for each command before you move on.\n\nThis way you always have a program that works, and a new mistake is in the few lines you have just added.'),
      `# plan for a small stock tool
stock = {"pen": 12, "bag": 3}
for command in ["show", "fly", "quit"]:     # later: input()
    # 1. leave
    if command == "quit":
        break
    # 2. show the stock
    if command == "show":
        for name, qty in stock.items():
            print(name, qty)
        continue
    # 3. anything else
    print("commands: show, quit")
print("Bye")`, null, { run: 1 })
  ],
  practice: [
    P('حوّل برنامج حالة الطلب من اليوم الأول من `elif` إلى `match`، مع `case _`.', 'Turn the order-state program of day one from `elif` into `match`, with a `case _`.', 'النتائج نفسها لكل حالة، ولحالة غير معروفة.', 'The same results for every state, and for one it does not know.'),
    P('شغّل برنامج المهام في الطرفية، وأضف إليه أمر `clear` يفرغ القائمة بـ `tasks.clear()`.', 'Run the task program in the terminal and add a `clear` command that empties the list with `tasks.clear()`.', 'بعد `clear` لا يطبع `list` شيئاً. اجعله يطبع `No tasks yet`.', 'After `clear`, `list` prints nothing. Make it print `No tasks yet`.'),
    P('أضف أمر `done 2` الذي يحذف المهمة رقم 2 بـ `tasks.pop(1)`، وارفض الرقم غير الموجود.', 'Add a command `done 2` that removes task number 2 with `tasks.pop(1)`, and refuse a number that is not there.', 'المستخدم يعدّ من 1 والقائمة من 0. جرّب `done 0` و`done 99` و`done x`.', 'The user counts from 1 and the list from 0. Try `done 0`, `done 99` and `done x`.'),
    P('اكتب حاسبة تقرأ سطراً مثل `12 * 3` وتطبع الناتج، وتدعم `+ - * /`، وترفض القسمة على صفر.', 'Write a calculator that reads a line such as `12 * 3` and prints the result, with `+ - * /`, and refuses to divide by zero.', 'قسّم السطر إلى ثلاثة أجزاء: `case [a, "*", b]:`.', 'Split the line into three parts: `case [a, "*", b]:`.'),
    P('اكتب بحثاً عن هاتف عميل في قائمة أزواج `(name, phone)`، واطبع `not found` مرة واحدة فقط إذا لم يوجد.', 'Write a search for a customer’s phone in a list of pairs `(name, phone)`, and print `not found` only once when there is none.', 'جرّب اسماً في أول القائمة، وفي آخرها، واسماً غير موجود.', 'Try a name at the start of the list, one at the end, and one that is not there.'),
    P('خطّط على ورقة لمشروع الغد (الصندوق): الأوامر، والبيانات التي تبقى بين الأوامر، والإدخال السيئ المتوقع لكل أمر.', 'Plan tomorrow’s project (the cashier) on paper: the commands, the data that stay between them, and the bad input to expect for each.', 'ورقة واحدة تكفي. ستوفر عليك ساعة غداً.', 'One sheet is enough. It will save you an hour tomorrow.')
  ],
  drills: [
    D(B('اكتب `match` يضع في `days` عدد أيام التوصيل: `express` يوم واحد، و`standard` أو `normal` ثلاثة، وأي شيء آخر `None`.', 'Write a `match` that puts the delivery days in `days`: `express` one, `standard` or `normal` three, anything else `None`.'),
      'service = "normal"\ndays = 0\n', { test: 'assert days == 3, "normal takes 3 days, got " + str(days)' },
      [B('ثلاث حالات، والثانية فيها `|`.', 'Three cases, the second with `|`.'), B('`case "standard" | "normal":` ثم `case _:`.', '`case "standard" | "normal":`, then `case _:`.')],
      'service = "normal"\nmatch service:\n    case "express":\n        days = 1\n    case "standard" | "normal":\n        days = 3\n    case _:\n        days = None\n'),
    D(B('أكمل برنامج العدّاد: `up` يزيد واحداً، و`down` ينقص واحداً، و`quit` يخرج، وأي أمر آخر يُتجاهل. اطبع الرقم في النهاية.', 'Complete the counter program: `up` adds one, `down` takes one off, `quit` leaves, and any other command is ignored. Print the number at the end.'),
      'n = 0\nwhile True:\n    command = input()\n    break\nprint(n)\n', { out: '1' },
      [B('`match command.strip().lower():` وثلاث حالات.', '`match command.strip().lower():` and three cases.'), B('`break` تكون داخل `case "quit":` فقط.', '`break` belongs only inside `case "quit":`.')],
      'n = 0\nwhile True:\n    command = input()\n    match command.strip().lower():\n        case "up":\n            n += 1\n        case "down":\n            n -= 1\n        case "quit":\n            break\nprint(n)\n', { stdin: 'up\nUP\nfly\ndown\nquit' }),
    D(B('هذا البحث يطبع `not found` ثلاث مرات. أصلحه ليطبعها مرة واحدة فقط حين لا يوجد الاسم.', 'This search prints `not found` three times. Repair it to print it only once, when the name is not there.'),
      'names = ["Sara", "Omar", "Mona"]\nwanted = "Ali"\nfor name in names:\n    if name == wanted:\n        print("found")\n        break\n    else:\n        print("not found")\n', { out: 'not found' },
      [B('الـ `else` هنا تابعة لـ `if`. اجعلها تابعة لـ `for`.', 'The `else` here belongs to the `if`. Make it belong to the `for`.'), B('أرجعها إلى إزاحة `for`.', 'Move it back to the indentation of `for`.')],
      'names = ["Sara", "Omar", "Mona"]\nwanted = "Ali"\nfor name in names:\n    if name == wanted:\n        print("found")\n        break\nelse:\n    print("not found")\n'),
    D(B('السطر `line` فيه أمر `sell` واسم وكمية. استعمل `match` على أجزائه لتحفظ الاسم في `item` والكمية رقماً في `qty`.', 'The text `line` holds the command `sell`, a name and a quantity. Use `match` on its parts to store the name in `item` and the quantity as a number in `qty`.'),
      'line = "sell pen 3"\nitem = ""\nqty = 0\n', { test: 'assert item == "pen" and qty == 3 and type(qty) is int, f"got: {item!r}, {qty!r}"' },
      [B('طابق شكلاً من ثلاثة أجزاء.', 'Match a shape of three parts.'), B('`case ["sell", item, number]:` ثم حوّل `number`.', '`case ["sell", item, number]:`, then convert `number`.')],
      'line = "sell pen 3"\nitem = ""\nqty = 0\nmatch line.split():\n    case ["sell", item, number]:\n        qty = int(number)\n'),
    D(B('احسب من سطر مثل `12 / 4` واطبع الناتج `3.0`. وإذا كان القاسم صفراً اطبع `cannot divide by zero`.', 'Work out a line such as `12 / 4` and print the result `3.0`. When the divisor is zero print `cannot divide by zero`.'),
      'line = input()\na, sign, b = line.split()\nprint(a, sign, b)\n', { out: 'cannot divide by zero' },
      [B('حوّل `a` و`b` إلى `float` أولاً.', 'Convert `a` and `b` to `float` first.'), B('`case "/" if b == 0:` تأتي قبل `case "/":`.', '`case "/" if b == 0:` comes before `case "/":`.')],
      'line = input()\na, sign, b = line.split()\na, b = float(a), float(b)\nmatch sign:\n    case "/" if b == 0:\n        print("cannot divide by zero")\n    case "/":\n        print(a / b)\n    case "*":\n        print(a * b)\n    case "+":\n        print(a + b)\n    case "-":\n        print(a - b)\n', { stdin: '12 / 0' })
  ],
  code: [
    C(B('توجيه أحداث تصل من نظام آخر', 'Routing events that arrive from another system'),
      `events = [
    {"type": "order", "id": 1042},
    {"type": "refund", "id": 1042, "amount": 50},
    {"type": "ping"},
]
for event in events:
    match event:
        case {"type": "order", "id": order_id}:
            print("new order", order_id)
        case {"type": "refund", "amount": amount}:
            print("refund of", amount)
        case _:
            print("ignored:", event["type"])`),
    C(B('`FizzBuzz`: التمرين المشهور', '`FizzBuzz`: the famous exercise'),
      `for n in range(1, 16):
    match (n % 3, n % 5):
        case (0, 0):
            print("FizzBuzz")
        case (0, _):
            print("Fizz")
        case (_, 0):
            print("Buzz")
        case _:
            print(n)`)
  ],
  words: [
    W('match statement', 'جملة تقارن قيمة واحدة بحالات كثيرة', 'a statement that compares one value with many cases', 'match command:'),
    W('case', 'حالة واحدة داخل `match`', 'one option inside a `match`', 'case "add":'),
    W('wildcard', 'العلامة `_` التي تطابق أي شيء', 'the sign `_` that matches anything', 'case _:'),
    W('guard', 'شرط `if` بعد الشكل في `case`', 'an `if` condition after the shape in a `case`', 'case ["remove", n] if n.isdigit():'),
    W('pattern matching', 'مطابقة شكل البيانات وأخذ أجزائها معاً', 'fitting the shape of data and taking its parts at once', 'case ["sell", item, qty]:'),
    W('menu loop', 'حلقة تقرأ الأوامر حتى أمر الخروج', 'a loop that reads commands until the one that leaves', 'while True: ... case "quit": break'),
    W('loop else', 'جزء يعمل حين تنتهي الحلقة دون `break`', 'a part that runs when a loop ends without a `break`', 'for ... else: print("not found")')
  ],
  read: [
    R('Python Tutorial: match Statements', 'https://docs.python.org/3/tutorial/controlflow.html#match-statements', 'الجزء 4.7. اقرأ حتى أمثلة `Point` وتوقف عندها؛ الكلاسات في الأسبوع 17.', 'Section 4.7. Read up to the `Point` examples and stop there; classes come in week 17.'),
    R('Exercism: Python track', 'https://exercism.org/tracks/python', 'تمارين مجانية مرتبة بالصعوبة. يحتاج حفظ الحلول إلى حساب، والتصفح دونه متاح.', 'Free exercises in order of difficulty. Saving solutions needs an account; browsing does not.')
  ],
  challenge: B('حوّل لعبة تخمين الرقم إلى برنامج قائمة: `play` و`stats` (عدد الألعاب، وأفضل نتيجة، والمتوسط) و`level easy` أو `level hard` لتغيير المدى، و`quit`. كل البيانات تبقى بين الأوامر.',
    'Turn the number-guessing game into a menu program: `play`, `stats` (games played, best score, average), `level easy` or `level hard` to change the range, and `quit`. All the data stay between commands.'),
  quiz: [
    T(B('اكتب الحالة التي تلتقط كل ما لم يُذكر في `match` (مع النقطتين).', 'Type the case that catches everything not mentioned in a `match` (with the colon).'), 'case _:', B('الشرطة السفلية تطابق أي قيمة، فتوضع في الآخر دائماً.', 'The underscore matches any value, so it always goes last.')),
    Q(B('كيف تكتب حالة تقبل `q` أو `quit`؟', 'How do you write a case that accepts `q` or `quit`?'), ['case "q" | "quit":', 'case "q" or "quit":', 'case "q", "quit":', 'case ("q" and "quit"):'], B('داخل `case` علامة «أو» هي `|`. وكلمة `or` غير مقبولة هناك.', 'Inside a `case` the sign for “or” is `|`. The word `or` is not accepted there.')),
    Q(B('هل تحتاج إلى `break` في آخر كل `case`؟', 'Do you need a `break` at the end of each `case`?'), [B('لا، تعمل حالة واحدة فقط ثم ينتهي', 'No, only one case runs and then it ends'), B('نعم، وإلا عملت الحالة التالية أيضاً', 'Yes, or the next case runs as well'), B('نعم، ولكن في الحالة الأخيرة فقط', 'Yes, but only in the last case'), B('لا، إلا إذا كانت القيمة نصاً', 'No, unless the value is text')], B('هذا يختلف عن لغات مثل JavaScript. و`break` هنا تخرج من الحلقة المحيطة إن وُجدت.', 'This differs from languages such as JavaScript. A `break` here leaves the loop around it, if there is one.')),
    Q(B('أين تُعرَّف قائمة المهام في برنامج القائمة؟', 'Where is the task list defined in a menu program?'), [B('قبل حلقة `while True`', 'Before the `while True` loop'), B('أول سطر داخل الحلقة', 'On the first line inside the loop'), B('داخل حالة `add` فقط', 'Only inside the `add` case'), B('بعد انتهاء الحلقة', 'After the loop has ended')], B('لو كانت داخل الحلقة لعادت فارغة مع كل أمر، فتضيع المهام.', 'Inside the loop it would become empty again with every command, and the tasks would be lost.')),
    T(B('`"add buy milk".split()` في `case ["add", *words]`. كم كلمة في `words`؟', '`"add buy milk".split()` meets `case ["add", *words]`. How many words are in `words`?'), '2', B('الأولى طابقت `"add"`، والنجمة جمعت الباقي: `buy` و`milk`.', 'The first matched `"add"`, and the star collected the rest: `buy` and `milk`.'), null, 'match "add buy milk".split():\n    case ["add", *words]:\n        print(len(words))'),
    Q(B('في البحث بـ `for` تريد طباعة `not found` مرة واحدة. أين تضعها؟', 'In a `for` search you want to print `not found` once. Where does it go?'), [B('في `else` بإزاحة `for`', 'In an `else` lined up with `for`'), B('في `else` بإزاحة `if`', 'In an `else` lined up with `if`'), B('في أول سطر من الحلقة', 'On the first line of the loop'), B('قبل كلمة `break` مباشرة', 'Just before the `break`')], B('المرتبطة بـ `if` تعمل مع كل عنصر مختلف، والمرتبطة بـ `for` تعمل مرة حين تنتهي الحلقة دون `break`.', 'The one tied to `if` runs for each item that differs; the one tied to `for` runs once, when the loop ends without a `break`.')),
    Q(B('أي سؤال يناسب `if` أكثر من `match`؟', 'Which question suits `if` better than `match`?'), [B('هل الدرجة أكبر من 90 أو 75؟', 'Is the score above 90, or above 75?'), B('ما الأمر: add أو list أو quit؟', 'Is the command add, list or quit?'), B('ما الرمز: 200 أو 404 أو 500؟', 'Is the code 200, 404 or 500?'), B('ما نوع الحدث: order أو refund؟', 'Is the event an order or a refund?')], B('المدى يُسأل عنه بالمقارنة. أما `match` فتقارن بقيم محددة أو أشكال.', 'Ranges are asked with comparisons. `match` compares with exact values or shapes.')),
    O(B('رتّب بناء برنامج قائمة خطوة خطوة.', 'Put the building of a menu program in order.'), [B('اكتب الحلقة وأمر الخروج وشغّلها', 'Write the loop and the exit command, and run it'), B('أضف أمراً واحداً', 'Add one command'), B('جرّبه بإدخال سليم ثم سيئ', 'Try it with good input, then bad'), B('انتقل إلى الأمر التالي', 'Go on to the next command')], B('يبقى عندك برنامج يعمل في كل لحظة، والخطأ الجديد في آخر ما أضفته.', 'You have a working program at every moment, and a new mistake is in the last thing you added.')),
    Q(B('كتبت `limit = 5` ثم `match n:` وفيها `case limit:`. ماذا يحدث؟', 'You wrote `limit = 5`, then `match n:` with `case limit:`. What happens?'), [B('تطابق أي قيمة وتغيّر `limit`', 'It matches any value and changes `limit`'), B('تطابق القيمة 5 وحدها كما تتوقع', 'It matches only 5, as you expect'), B('لا تطابق شيئاً وتذهب إلى `case _`', 'It matches nothing and goes to `case _`'), B('يظهر `NameError` عند هذا السطر', 'A `NameError` shows on that line')], B('الاسم المجرد يحفظ القيمة ولا يقارن بها. اكتب الرقم نفسه `case 5:` أو استعمل `if`.', 'A plain name stores the value and does not compare. Write the number itself, `case 5:`, or use `if`.'))
  ]
};
