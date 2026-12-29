// Python week 3, day 1 — if, elif, else, indentation. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('القرار: `if` و`elif` و`else`', 'Decisions: `if`, `elif`, `else`'),
  goal: B('تجعل البرنامج يختار ما يفعله حسب البيانات، وترتّب الشروط ترتيباً صحيحاً، وتفهم أن المسافة في أول السطر جزء من اللغة.',
    'Make the program choose what to do from the data, put conditions in the right order, and understand that the space at the start of a line is part of the language.'),
  learn: [
    L(B('الشرط وكتلته', 'A condition and its block'),
      B('حتى الآن نفّذت بايثون كل سطر. مع `if` ينفَّذ جزء من الكود **فقط** إذا كان الشرط `True`. الشكل: كلمة `if`، ثم سؤال، ثم نقطتان `:`، وتحتها أسطر مزاحة أربع مسافات. هذه الأسطر المزاحة تسمى **كتلة**.\n\nوأول سطر يرجع إلى أول الهامش يكون خارج الشرط، فيعمل دائماً. لا توجد أقواس `{}` في بايثون: الإزاحة هي التي تقرر.',
        'Until now Python ran every line. With `if`, a part of the code runs **only** when the condition is `True`. The shape is the word `if`, a question, a colon `:`, and under it lines moved in by four spaces. Those moved lines are called a **block**.\n\nThe first line that goes back to the edge is outside the condition, so it always runs. There are no `{}` brackets in Python: the indentation decides.'),
      `total = 1350
if total >= 1000:
    print("Free shipping")
    print("Thank you for a large order")
print("Total:", total)      # outside the if: always runs`,
      B('جرّب تغيير `total` إلى 500 ثم شغّل. السطر الأخير وحده يظهر. إذا أزحته أربع مسافات دخل في الشرط واختفى هو أيضاً.', 'Change `total` to 500 and run it. Only the last line shows. If you move it in by four spaces, it joins the condition and disappears too.'), { run: 1 }),
    L(B('`else`: الطريق الآخر', '`else`: the other road'),
      B('`else:` تعني «وإلا»، ولا شرط بعدها. تعمل كتلتها حين يكون الشرط `False`. واحدة من الكتلتين تعمل دائماً، ولا تعملان معاً أبداً.\n\nعادة مفيدة: أعطِ المتغير قيمة في **كل** طريق. إذا عرّفت `shipping` في كتلة `if` فقط ثم استعملته بعدها، ظهر `NameError` في اليوم الذي لا يتحقق فيه الشرط.',
        '`else:` means “otherwise” and has no condition after it. Its block runs when the condition is `False`. One of the two blocks always runs, and never both.\n\nA useful habit: give the variable a value on **every** road. If you define `shipping` only inside the `if` block and use it afterwards, you get a `NameError` on the day the condition is false.'),
      `total = 640
if total >= 1000:
    shipping = 0
else:
    shipping = 60
print(f"To pay: {total + shipping}")`, null, { run: 1 }),
    L(B('`elif`: أكثر من طريقين', '`elif`: more than two roads'),
      B('`elif` اختصار لـ «وإلا إذا». تفحص بايثون الشروط من أعلى إلى أسفل، وتنفّذ **أول** شرط صحيح فقط، ثم تتجاوز الباقي كله. لذلك فالترتيب مهم: ابدأ بالأضيق وانتهِ بالأوسع.\n\nو`else` في النهاية تلتقط كل ما لم يُذكر. وجودها جيد حتى لو طبعت فقط أن القيمة غير متوقعة.',
        '`elif` is short for “else if”. Python checks the conditions from top to bottom and runs only the **first** true one, then skips all the rest. So the order matters: start with the narrowest and end with the widest.\n\nThe final `else` catches everything not mentioned. It is good to have, even if it only prints that the value was not expected.'),
      `score = 78
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
elif score >= 60:
    grade = "C"
else:
    grade = "F"
print(score, "->", grade)`,
      B('لو وضعت `score >= 60` أولاً لحصل صاحب 95 على `C`، لأن الشرط الأول تحقق وانتهى الأمر. لا تظهر رسالة خطأ.', 'If you put `score >= 60` first, someone with 95 would get a `C`, because the first condition was true and the rest was skipped. No error shows.'), { run: 1 }),
    L(B('أخطاء الإزاحة', 'Indentation mistakes'),
      B('ثلاث رسائل ستراها كثيراً في أول أسبوع:\n\n| الرسالة | السبب |\n|---|---|\n| `expected \':\'` | نسيت النقطتين في آخر سطر الشرط |\n| `expected an indented block` | لم تُزح السطر الذي تحت الشرط |\n| `unexpected indent` | سطر مزاح دون سبب |\n\nزر Tab في VS Code يكتب أربع مسافات. وإذا كانت الكتلة فارغة مؤقتاً فاكتب `pass`، وهي كلمة تعني: لا تفعل شيئاً.',
        'Three messages you will see often in the first week:\n\n| Message | Cause |\n|---|---|\n| `expected \':\'` | you forgot the colon at the end of the condition |\n| `expected an indented block` | the line under the condition is not moved in |\n| `unexpected indent` | a line is moved in with no reason |\n\nThe Tab key in VS Code writes four spaces. When a block is empty for now, write `pass`, a word that means: do nothing.'),
      `stock = 0
if stock == 0:
    print("Out of stock")
      print("Tell the supplier")`,
      B('الأسطر الأربعة تبدو سليمة للعين. اقرأ الرسالة، ثم عدّ المسافات في أول كل سطر من الكتلة: يجب أن تتساوى.', 'All four lines look fine to the eye. Read the message, then count the spaces at the start of each line of the block: they must be equal.'), { run: 1, err: 1 }),
    L(B('شرط داخل شرط، وكيف تتجنبه', 'A condition inside a condition, and how to avoid it'),
      B('يمكن وضع `if` داخل كتلة `if` أخرى بإزاحة ثمانية. لكن بعد مستويين يصعب المتابعة. حلان:\n\n1. اجمع الشرطين بـ `and` إذا كان لهما نتيجة واحدة.\n2. عالج الحالات السيئة أولاً، كل واحدة في `if` أو `elif`، واترك الحالة السليمة للنهاية. تسمى هذه الطريقة **guard clauses**.\n\nالبرنامج التالي يفحص ثلاثة أشياء دون أي تداخل.',
        'You can put an `if` inside the block of another `if`, moved in by eight. After two levels it is hard to follow. Two answers:\n\n1. Join the two conditions with `and` when they lead to one result.\n2. Deal with the bad cases first, each in its own `if` or `elif`, and leave the good case for the end. These are called **guard clauses**.\n\nThe next program checks three things with no nesting at all.'),
      `paid = True
address = ""
stock = 4

if not paid:
    print("Stop: not paid")
elif address == "":
    print("Stop: no address")
elif stock == 0:
    print("Stop: out of stock")
else:
    print("Ship it")`, null, { run: 1 })
  ],
  practice: [
    P('اكتب برنامجاً يسأل عن العمر ويطبع `adult` أو `minor` (18 فأكثر بالغ). جرّبه بـ 17 و18 و19.', 'Write a program that asks for an age and prints `adult` or `minor` (18 and over is an adult). Try it with 17, 18 and 19.',
      'الرقم 18 نفسه يعطي `adult`. الحدود هي مكان أكثر الأخطاء، فجرّبها دائماً.', 'The number 18 itself gives `adult`. Most mistakes hide at the edges, so always test them.'),
    P('اكتب حاسبة خصم: أقل من 500 لا خصم، ومن 500 خصم 5%، ومن 1000 خصم 10%، ومن 5000 خصم 15%. اطبع المبلغ بعد الخصم.', 'Write a discount calculator: under 500 nothing, from 500 5%, from 1000 10%, from 5000 15%. Print the amount after the discount.',
      'جرّب 499 و500 و1000 و5000.', 'Try 499, 500, 1000 and 5000.', '499.00\n475.00\n900.00\n4250.00'),
    P('اقلب ترتيب الشروط في حاسبة الخصم عمداً، وابحث عن مبلغ يعطي نتيجة خاطئة.', 'Turn the order of the conditions round on purpose, and find an amount that gives a wrong result.',
      'مبلغ 6000 يأخذ 5% فقط، ولا تظهر رسالة.', 'An amount of 6000 gets only 5%, with no message.'),
    P('اصنع الرسائل الثلاث التي في جدول الدرس الرابع، واحدة بعد أخرى، وأضفها إلى ملف `errors.md`.', 'Make the three messages in the table of lesson four, one after another, and add them to your `errors.md`.',
      'ثلاث رسائل، ولكل منها السطر الذي سببها.', 'Three messages, each with the line that caused it.'),
    P('اكتب برنامجاً يأخذ حالة طلب (`new` أو `paid` أو `shipped`) ويطبع الخطوة التالية، ومعه `else` لحالة لا يعرفها.', 'Write a program that takes the state of an order (`new`, `paid` or `shipped`) and prints the next step, with an `else` for a state it does not know.',
      'جرّب ` PAID ` بمسافات وحروف كبيرة: نظّف الإدخال كما تعلمت.', 'Try ` PAID ` with spaces and capitals: clean the input the way you learned.'),
    P('ارسم على ورقة طرق برنامج حالة الطلب: مربع لكل كتلة وسهم لكل شرط. ثم تتبع بإصبعك طريق `paid`.', 'Draw the roads of the order program on paper: a box for each block and an arrow for each condition. Then follow the road of `paid` with your finger.',
      'طريق واحد فقط لكل قيمة.', 'Only one road for each value.')
  ],
  drills: [
    D(B('احسب `shipping`: صفر إذا كان `total` يساوي 1000 أو أكثر، وإلا 60.', 'Work out `shipping`: zero when `total` is 1000 or more, otherwise 60.'),
      'total = 1000\nshipping = None\n', { test: 'assert shipping == 0, "1000 exactly ships free"' },
      [B('الحد نفسه داخل: `>=`.', 'The edge itself is included: `>=`.'), B('`if` وتحتها `shipping = 0`، ثم `else` وتحتها `shipping = 60`.', '`if` with `shipping = 0` under it, then `else` with `shipping = 60`.')],
      'total = 1000\nif total >= 1000:\n    shipping = 0\nelse:\n    shipping = 60\n'),
    D(B('هذا البرنامج يعطي كل الناس `C`. أصلح الترتيب ليأخذ صاحب 95 الدرجة `A`.', 'This program gives everyone a `C`. Repair the order so that 95 gets an `A`.'),
      'score = 95\nif score >= 60:\n    grade = "C"\nelif score >= 75:\n    grade = "B"\nelif score >= 90:\n    grade = "A"\nelse:\n    grade = "F"\nprint(grade)\n', { out: 'A' },
      [B('أول شرط صحيح يفوز.', 'The first true condition wins.'), B('رتّب من الأكبر إلى الأصغر: 90 ثم 75 ثم 60.', 'Go from the largest to the smallest: 90, 75, 60.')],
      'score = 95\nif score >= 90:\n    grade = "A"\nelif score >= 75:\n    grade = "B"\nelif score >= 60:\n    grade = "C"\nelse:\n    grade = "F"\nprint(grade)\n'),
    D(B('أصلح ثلاثة أخطاء كتابة ليطبع البرنامج `Low stock`.', 'Repair three writing mistakes so the program prints `Low stock`.'),
      'stock = 3\nif stock = 0\n    print("Out of stock")\nelif stock < 5:\nprint("Low stock")\nelse:\n    print("In stock")\n', { out: 'Low stock' },
      [B('السؤال عن المساواة بعلامتين، والسطر ينتهي بنقطتين.', 'Asking about equality takes two signs, and the line ends in a colon.'), B('السطر الذي تحت `elif` يحتاج إلى إزاحة.', 'The line under `elif` needs to be moved in.')],
      'stock = 3\nif stock == 0:\n    print("Out of stock")\nelif stock < 5:\n    print("Low stock")\nelse:\n    print("In stock")\n'),
    D(B('اقرأ العمر بـ `input()` واطبع سعر التذكرة: أقل من 6 سنوات `0`، وأقل من 18 `25`، ومن 60 فأكثر `30`، والباقي `50`.', 'Read an age with `input()` and print the ticket price: under 6 `0`, under 18 `25`, 60 and over `30`, everyone else `50`.'),
      'age = int(input())\nprint(50)\n', { out: '30' },
      [B('أربعة طرق: `if` ثم `elif` ثم `elif` ثم `else`.', 'Four roads: `if`, `elif`, `elif`, `else`.'), B('بعد أن تستبعد من هم أقل من 18 اسأل `age >= 60`.', 'Once those under 18 are out, ask `age >= 60`.')],
      'age = int(input())\nif age < 6:\n    print(0)\nelif age < 18:\n    print(25)\nelif age >= 60:\n    print(30)\nelse:\n    print(50)\n', { stdin: '60' }),
    D(B('احفظ في `result` النص `ship` إذا كان الطلب مدفوعاً وله عنوان والمخزون أكثر من صفر. وإلا احفظ أول سبب للتوقف بهذا الترتيب: `not paid` ثم `no address` ثم `no stock`.', 'Store in `result` the text `ship` when the order is paid, has an address and the stock is above zero. Otherwise store the first reason to stop, in this order: `not paid`, `no address`, `no stock`.'),
      'paid = True\naddress = "Olaya St, Riyadh"\nstock = 0\nresult = "ship"\n', { test: 'assert result == "no stock", "the stock is 0, so result should be no stock"' },
      [B('الحالات السيئة أولاً، والسليمة في `else`.', 'The bad cases first, the good one in `else`.'), B('`if not paid:` ثم `elif address == "":` ثم `elif stock <= 0:`.', '`if not paid:`, then `elif address == "":`, then `elif stock <= 0:`.')],
      'paid = True\naddress = "Olaya St, Riyadh"\nstock = 0\nif not paid:\n    result = "not paid"\nelif address == "":\n    result = "no address"\nelif stock <= 0:\n    result = "no stock"\nelse:\n    result = "ship"\n')
  ],
  code: [
    C(B('تصنيف تذكرة دعم', 'Classifying a support ticket'),
      `subject = "URGENT: payment failed twice"
text = subject.lower()
if "urgent" in text and "payment" in text:
    priority, team = 1, "finance"
elif "urgent" in text:
    priority, team = 1, "support"
elif "invoice" in text or "payment" in text:
    priority, team = 2, "finance"
else:
    priority, team = 3, "support"
print(f"priority {priority} -> {team}")`),
    C(B('رسوم توصيل بحسب الوزن', 'A delivery fee by weight'),
      `weight = 7.5
if weight <= 0:
    print("Check the weight")
elif weight <= 5:
    print("Fee: 20")
elif weight <= 20:
    print(f"Fee: {20 + (weight - 5) * 2:.2f}")
else:
    print("Call us for heavy items")`)
  ],
  words: [
    W('condition', 'سؤال جوابه `True` أو `False` يحدد الطريق', 'a question answered `True` or `False` that decides the road', 'if total >= 1000:'),
    W('branch', 'أحد الطرق الممكنة بعد الشرط', 'one of the possible roads after a condition', 'the else branch'),
    W('code block', 'أسطر متتالية بإزاحة واحدة تعمل معاً', 'lines in a row with the same indentation that run together', 'the lines under the if'),
    W('indentation', 'المسافات في أول السطر، وهي جزء من لغة بايثون', 'the spaces at the start of a line, part of the Python language', 'four spaces per level'),
    W('elif', 'شرط آخر يُفحص إذا لم يتحقق ما قبله', 'another condition, checked when the ones before it were false', 'elif score >= 75:'),
    W('IndentationError', 'خطأ يعني أن مسافات أول السطر غير صحيحة', 'an error meaning the spaces at the start of a line are wrong', 'unexpected indent'),
    W('guard clause', 'شرط في البداية يستبعد حالة سيئة قبل العمل الأساسي', 'a condition at the start that rules out a bad case before the main work', 'if not paid: print("Stop")'),
    W('pass', 'كلمة تعني لا تفعل شيئاً، وتملأ كتلة فارغة', 'a word that means do nothing, used to fill an empty block', 'else:\n    pass')
  ],
  read: [
    R('Python Tutorial: if Statements', 'https://docs.python.org/3/tutorial/controlflow.html#if-statements', 'الجزء 4.1، وهو قصير جداً.', 'Section 4.1, which is very short.'),
    R('Automate the Boring Stuff: if-else and Flow Control', 'https://automatetheboringstuff.com/3e/chapter2.html', 'الفصل الثاني، وفيه رسوم توضح الطرق.', 'Chapter two, with drawings that show the roads.')
  ],
  challenge: B('اكتب `bmi.py` أو أي حاسبة لها أربع فئات على الأقل، مع رفض القيم المستحيلة (صفر أو سالب) برسالة واضحة. ثم اكتب جدولاً من ثماني قيم اختبار فيه كل الحدود، والنتيجة المتوقعة، والنتيجة الفعلية.',
    'Write `bmi.py`, or any calculator with four classes or more, that refuses impossible values (zero or negative) with a clear message. Then write a table of eight test values that covers every edge, with the expected result and the real one.'),
  quiz: [
    Q(B('كم كتلة تعمل من `if / elif / elif / else`؟', 'How many blocks run in an `if / elif / elif / else`?'), [B('واحدة بالضبط', 'exactly one'), B('كل كتلة شرطها صحيح', 'every one whose condition is true'), B('واحدة أو لا شيء', 'one or none'), B('الأخيرة دائماً مع غيرها', 'the last one, plus another')], B('أول شرط صحيح ينهي الفحص. وإن لم يصح شيء عملت `else`، فلا بد من واحدة.', 'The first true condition ends the checking. If none is true, `else` runs, so there is always one.')),
    T(B('`x = 15`. البرنامج: `if x > 10: print("a")` ثم `elif x > 5: print("b")`. ماذا يُطبع؟', '`x = 15`. The program is `if x > 10: print("a")`, then `elif x > 5: print("b")`. What is printed?'), 'a', B('الشرط الثاني صحيح أيضاً لكنه لا يُفحص، لأن الأول تحقق.', 'The second condition is true too, but it is never checked because the first one was true.'), null, 'x = 15\nif x > 10:\n    print("a")\nelif x > 5:\n    print("b")'),
    Q(B('ما الذي يحدد نهاية كتلة `if` في بايثون؟', 'What decides where an `if` block ends in Python?'), [B('أول سطر يرجع إلى الهامش', 'The first line back at the edge'), B('القوس `}` بعد آخر سطر', 'A `}` after the last line'), B('الكلمة `end` في سطر وحدها', 'The word `end` on its own line'), B('سطر فارغ بعد الكتلة', 'An empty line after the block')], B('الإزاحة وحدها تقرر. والسطر الفارغ لا ينهي الكتلة.', 'The indentation alone decides. An empty line does not end a block.')),
    Q(B('ظهرت الرسالة `expected an indented block`. ما السبب؟', 'You get `expected an indented block`. What is the cause?'), [B('السطر تحت `if` غير مزاح', 'The line under `if` is not moved in'), B('نقطتان ناقصتان بعد الشرط', 'The colon after the condition is missing'), B('مسافات زائدة أمام `if` نفسها', 'There are extra spaces before `if`'), B('كلمة `else` ناقصة في النهاية', 'The `else` at the end is missing')], B('بعد النقطتين تنتظر بايثون كتلة. فإن لم يكن لديك ما تكتبه بعد فاكتب `pass`.', 'After the colon Python waits for a block. If you have nothing to write yet, write `pass`.')),
    Q(B('المتغير `fee` يُعرَّف داخل `if` فقط، ثم يُطبع بعده. متى يظهر `NameError`؟', '`fee` is defined only inside the `if`, then printed after it. When do you get a `NameError`?'), [B('حين يكون الشرط `False`', 'When the condition is `False`'), B('حين يكون الشرط `True`', 'When the condition is `True`'), B('في كل مرة يعمل البرنامج', 'Every time the program runs'), B('لا يظهر أبداً في بايثون', 'Never, in Python')], B('الكتلة لم تعمل فلم يُنشأ الاسم. عرّفه في كل الطرق، أو أعطه قيمة قبل الشرط.', 'The block did not run, so the name was never made. Define it on every road, or give it a value before the condition.')),
    O(B('رتّب الشروط لحاسبة شرائح تعطي أعلى خصم مستحق.', 'Put the conditions in the order that gives the highest discount earned.'), ['if total >= 5000:', 'elif total >= 1000:', 'elif total >= 500:', 'else:'], B('الأضيق أولاً. من بلغ 5000 بلغ 500 أيضاً، فلو جاءت 500 أولاً لأوقفت الفحص.', 'The narrowest first. Whoever reached 5000 reached 500 too, so if 500 came first it would stop the checking.')),
    T(B('اكتب الكلمة التي تملأ كتلة فارغة ولا تفعل شيئاً.', 'Type the word that fills an empty block and does nothing.'), 'pass', B('بايثون لا تقبل كتلة دون أسطر، و`pass` تسد المكان حتى تكتب الكود الحقيقي.', 'Python does not accept a block with no lines, and `pass` holds the place until you write the real code.')),
    Q(B('الخصم «لمن بلغ 1000». أي شرط صحيح؟', 'The discount is “for 1000 and over”. Which condition is right?'), ['total >= 1000', 'total > 1000', 'total => 1000', 'total == 1000'], B('المبلغ 1000 نفسه داخل. و`>` تستثنيه، و`=>` ليست علامة في بايثون.', 'The amount 1000 itself is included. `>` leaves it out, and `=>` is not a sign in Python.')),
    Q(B('ما ميزة معالجة الحالات السيئة أولاً؟', 'What do you gain by dealing with the bad cases first?'), [B('تبقى الكتل في مستوى واحد يسهل تتبعه', 'The blocks stay on one level and easy to follow'), B('يعمل البرنامج أسرع بكثير في كل الحالات', 'The program runs much faster in every case'), B('لا تحتاج بعدها إلى أي إزاحة في الملف', 'No indentation is needed in the file after that'), B('تختفي رسائل الخطأ من البرنامج كله', 'Error messages disappear from the program')], B('بدل شروط داخل شروط، تقرأ قائمة أسباب للتوقف ثم الحالة السليمة في النهاية.', 'In place of conditions inside conditions, you read a list of reasons to stop and then the good case.'))
  ]
};
