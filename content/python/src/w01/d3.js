// Python week 1, day 3 — arithmetic, order, floats, comparison, and/or/not. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الحساب والمقارنة', 'Arithmetic and comparison'),
  goal: B('تستعمل كل عمليات الحساب، ومنها `//` و`%`، وتعرف ترتيبها، وتقارن القيم فتحصل على `True` أو `False`.',
    'Use every arithmetic operator, including `//` and `%`, know their order, and compare values to get `True` or `False`.'),
  learn: [
    L(B('سبع عمليات حساب', 'Seven arithmetic operators'),
      B('| العلامة | العمل | مثال |\n|---|---|---|\n| `+` `-` `*` | جمع وطرح وضرب | `7 * 3` = 21 |\n| `/` | قسمة، وناتجها `float` دائماً | `6 / 2` = 3.0 |\n| `//` | قسمة دون الكسر | `17 // 5` = 3 |\n| `%` | باقي القسمة | `17 % 5` = 2 |\n| `**` | أس | `2 ** 10` = 1024 |\n\nالزوج `//` و`%` يحل مسائل كثيرة في العمل: كم صندوقاً كاملاً وكم قطعة بقيت، وكم ساعة وكم دقيقة. و`n % 2 == 0` تعني أن العدد زوجي.',
        '| Sign | Work | Example |\n|---|---|---|\n| `+` `-` `*` | add, subtract, multiply | `7 * 3` = 21 |\n| `/` | divide; the result is always a `float` | `6 / 2` = 3.0 |\n| `//` | divide without the fraction | `17 // 5` = 3 |\n| `%` | the remainder | `17 % 5` = 2 |\n| `**` | power | `2 ** 10` = 1024 |\n\nThe pair `//` and `%` solves many work questions: how many full boxes and how many pieces are left, how many hours and how many minutes. `n % 2 == 0` means the number is even.'),
      `minutes = 135
print(minutes // 60, "h", minutes % 60, "min")

pieces = 53
print(pieces // 12, "full boxes,", pieces % 12, "left")
print(6 / 2, 7 / 2, 7 // 2)`,
      B('`6 / 2` تعطي `3.0` وليس `3`. إذا أردت رقماً صحيحاً لأنك تعدّ أشياء فاستعمل `//`.', '`6 / 2` gives `3.0`, not `3`. When you are counting things and want a whole number, use `//`.'), { run: 1 }),
    L(B('أي عملية أولاً؟', 'Which operation comes first?'),
      B('الترتيب كما في المدرسة: الأقواس، ثم الأس `**`، ثم `* / // %`، ثم `+ -`، وبعدها المقارنات. والعمليات المتساوية في الرتبة تُحسب من اليسار إلى اليمين.\n\nلا تحفظ الجدول كله. إذا توقفت لحظة لتفكر فضع أقواساً: لا تكلّف شيئاً، ومن يقرأ بعدك يفهم قصدك.',
        'The order is the one from school: brackets, then the power `**`, then `* / // %`, then `+ -`, and comparisons after that. Operators of the same rank are worked out from left to right.\n\nDo not learn the whole table by heart. If you stop for a moment to think, add brackets: they cost nothing, and the next reader sees what you meant.'),
      `print(2 + 3 * 4)
print((2 + 3) * 4)

subtotal = 500
discount = 50
print(subtotal - discount * 1.15)    # wrong: tax on the discount only
print((subtotal - discount) * 1.15)  # right: tax on what is left`,
      B('خطأ شائع في حساب المتوسط: `10 + 20 + 30 / 3` تعطي 40.0، لأن القسمة وقعت على 30 وحدها. الصحيح `(10 + 20 + 30) / 3`.', 'A usual mistake with averages: `10 + 20 + 30 / 3` gives 40.0, because only 30 was divided. The right way is `(10 + 20 + 30) / 3`.'), { run: 1 }),
    L(B('الكسور العشرية تقريبية', 'Decimal numbers are approximate'),
      B('يخزن الحاسوب `float` بالنظام الثنائي، وبعض الكسور البسيطة مثل 0.1 لا تُكتب فيه بدقة تامة. لذلك `0.1 + 0.2` تعطي `0.30000000000000004`. هذا ليس عيباً في بايثون، فهو موجود في أغلب اللغات.\n\nما يلزمك الآن: للعرض استعمل `round(x, 2)` لتقريب الناتج إلى رقمين. ولا تقارن كسرين بـ `==` مباشرة؛ قرّبهما أولاً. وفي الأسبوع 2 ستتعلم `Decimal` لحساب المال بدقة.',
        'The computer keeps a `float` in binary, and some simple fractions such as 0.1 cannot be written exactly that way. So `0.1 + 0.2` gives `0.30000000000000004`. This is not a fault of Python; most languages do the same.\n\nWhat you need now: to show a number, use `round(x, 2)` to round to two decimals. Do not compare two decimals directly with `==`; round them first. In week 2 you will learn `Decimal` for exact money.'),
      `print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == round(0.3, 2))
print(round(199.99 * 1.15, 2))`,
      B('`round(x, 2)` لا تضيف أصفاراً: `round(5.5, 2)` تبقى `5.5`. لعرض `5.50` دائماً استعمل الـ f-string، ودرسه غداً.', '`round(x, 2)` adds no zeros: `round(5.5, 2)` stays `5.5`. To always show `5.50`, use an f-string, which is tomorrow’s lesson.'), { run: 1 }),
    L(B('المقارنة تسأل، والجواب `True` أو `False`', 'A comparison asks; the answer is `True` or `False`'),
      B('العلامات: `==` يساوي، و`!=` لا يساوي، و`<` و`>` و`<=` و`>=`. الناتج قيمة من نوع `bool` يمكنك حفظها في متغير. وهذا أساس قرارات الأسبوع 3.\n\nالفرق المهم: `=` واحدة **تحفظ**، و`==` اثنتان **تسألان**. والنصوص تُقارن حرفاً بحرف، فالحرف الكبير يختلف عن الصغير. والنص لا يساوي الرقم أبداً: `"5" == 5` تعطي `False`.',
        'The signs: `==` equals, `!=` is not equal to, and `<`, `>`, `<=`, `>=`. The result is a `bool` value that you can store in a variable. It is the base of the decisions of week 3.\n\nThe important difference: one `=` **stores**, two `==` **ask**. Texts are compared letter by letter, so a capital differs from a small letter. And text never equals a number: `"5" == 5` gives `False`.'),
      `total = 1250
free_shipping = total >= 1000
print(free_shipping)
print(total == 1000, total != 1000)
print("cairo" == "Cairo")
print("5" == 5)
print(100 <= total < 2000)`,
      B('يمكنك كتابة `100 <= total < 2000` كما في الرياضيات. وهي تعني أن الشرطين صحيحان معاً.', 'You can write `100 <= total < 2000` as in mathematics. It means both conditions are true together.'), { run: 1 }),
    L(B('`and` و`or` و`not`: جمع الأسئلة', '`and`, `or`, `not`: joining questions'),
      B('`and` تعطي `True` إذا كان الطرفان صحيحين، و`or` إذا كان أحدهما على الأقل صحيحاً، و`not` تعكس الجواب. الترتيب بينها: `not` ثم `and` ثم `or`، والأقواس أوضح.\n\nوهناك اختصار في الحساب: `total += 50` تعني `total = total + 50`، ومثلها `-=` و`*=`.',
        '`and` gives `True` when both sides are true, `or` when at least one is true, and `not` turns the answer round. Their order is `not`, then `and`, then `or`; brackets are clearer.\n\nThere is also a short form for arithmetic: `total += 50` means `total = total + 50`, and `-=` and `*=` work the same way.'),
      `total = 1250
is_member = False
print(total > 1000 and is_member)
print(total > 1000 or is_member)
print(not is_member)

total += 50
total -= 100
print(total)`,
      B('اكتب كل سؤال كاملاً: `city == "Cairo" or city == "Giza"`. أما `city == "Cairo" or "Giza"` فلا تسأل ما تظنه، وستجدها صحيحة دائماً.', 'Write each question in full: `city == "Cairo" or city == "Giza"`. The form `city == "Cairo" or "Giza"` does not ask what you think, and it always counts as true.'), { run: 1 })
  ],
  practice: [
    P('احسب في الـ REPL: `17 / 5` و`17 // 5` و`17 % 5` و`2 ** 8`. توقّع كل ناتج قبل أن تضغط Enter.', 'In the REPL work out `17 / 5`, `17 // 5`, `17 % 5` and `2 ** 8`. Say each result before you press Enter.',
      'أربعة نواتج، والأول وحده فيه كسر.', 'Four results; only the first has a fraction.', '3.4\n3\n2\n256'),
    P('عندك 10,000 ثانية. اطبعها بالشكل `2 h 46 min 40 s` باستعمال `//` و`%` فقط.', 'You have 10,000 seconds. Print them as `2 h 46 min 40 s`, using only `//` and `%`.',
      'الساعات أولاً، ثم خذ الباقي واحسب منه الدقائق.', 'The hours first, then take what is left and work the minutes out of it.', '2 h 46 min 40 s'),
    P('احسب فاتورة: ثلاث قطع بسعر 45.5، ثم خصم 10%، ثم ضريبة 15% على ما بقي. قرّب الناتج إلى رقمين.', 'Work out an invoice: three pieces at 45.5, then 10% off, then 15% tax on what is left. Round the result to two decimals.',
      'قسّم الحساب إلى ثلاثة متغيرات، فالخطأ يظهر أسرع.', 'Split it into three variables; a mistake shows sooner.', '141.28'),
    P('ضع أقواساً في `10 + 20 + 30 / 3` لتعطي المتوسط الصحيح، ثم ضع أقواساً في `100 - 20 * 2` لتعطي 160.', 'Add brackets to `10 + 20 + 30 / 3` to get the right average, then add brackets to `100 - 20 * 2` to get 160.',
      'الناتجان `20.0` و`160`.', 'The results are `20.0` and `160`.', '20.0\n160'),
    P('اكتب متغيراً `age = 25`، ثم اطبع جواب كل سؤال: هل العمر 18 أو أكثر؟ هل هو بين 20 و30؟ هل هو زوجي؟', 'Write a variable `age = 25`, then print the answer to each question: is it 18 or more, is it between 20 and 30, is it even?',
      'ثلاثة أسطر من `True` و`False`.', 'Three lines of `True` and `False`.', 'True\nTrue\nFalse'),
    P('شغّل `city = "Riyadh"` ثم `print(city == "Cairo" or "Giza")`. ثم اكتب السؤال كاملاً على الطرفين وشغّله من جديد.', 'Run `city = "Riyadh"`, then `print(city == "Cairo" or "Giza")`. Then write the full question on both sides and run it again.',
      'الأول يطبع `Giza` وليس جواباً! والثاني يطبع `False`.', 'The first prints `Giza`, which is no answer at all! The second prints `False`.')
  ],
  drills: [
    D(B('في المخزن `pieces` قطعة، ويسع الصندوق `per_box`. احسب `full_boxes` (الصناديق الكاملة) و`left` (القطع الباقية). يجب أن يصح الحساب مهما تغيرت الأرقام.', 'The store has `pieces` pieces and a box holds `per_box`. Work out `full_boxes` and `left` (the pieces that remain). It must stay right when the numbers change.'),
      'pieces = 125\nper_box = 12\nfull_boxes = 0\nleft = 0\n', { test: 'assert full_boxes == pieces // per_box, "full_boxes is not right"\nassert left == pieces % per_box, "left is not right"\nassert type(full_boxes) is int, "a count of boxes should be a whole number"' },
      [B('عمليتان على الرقمين أنفسهما: قسمة دون كسر، وباقي القسمة.', 'Two operations on the same two numbers: division without the fraction, and the remainder.'), B('`//` و`%`.', '`//` and `%`.')],
      'pieces = 125\nper_box = 12\nfull_boxes = pieces // per_box\nleft = pieces % per_box\n'),
    D(B('هذا المتوسط خاطئ. أصلح السطر الأخير ليطبع `Average: 80.0`.', 'This average is wrong. Repair the last line so it prints `Average: 80.0`.'),
      'math = 90\nenglish = 70\nscience = 80\nprint("Average:", math + english + science / 3)\n', { out: 'Average: 80.0' },
      [B('ما الذي قُسم على 3 فعلاً؟', 'What was really divided by 3?'), B('ضع الجمع كله بين قوسين.', 'Put the whole sum in brackets.')],
      'math = 90\nenglish = 70\nscience = 80\nprint("Average:", (math + english + science) / 3)\n'),
    D(B('احسب `total`: السعر × الكمية، ناقص الخصم `discount` (نسبة مثل 0.1)، زائد ضريبة 15%، مقرّباً إلى رقمين.', 'Work out `total`: price × quantity, less `discount` (a rate such as 0.1), plus 15% tax, rounded to two decimals.'),
      'price = 45.5\nqty = 3\ndiscount = 0.1\ntotal = 0\nprint(total)\n', { test: 'assert abs(total - round(price * qty * (1 - discount) * 1.15, 2)) < 0.005, "total is not right"' },
      [B('ما يبقى بعد خصم 10% هو 90%، أي `1 - discount`.', 'After 10% off, 90% is left: `1 - discount`.'), B('زيادة 15% تعني الضرب في 1.15، ثم `round(..., 2)`.', 'Adding 15% means multiplying by 1.15, then `round(..., 2)`.')],
      'price = 45.5\nqty = 3\ndiscount = 0.1\ntotal = round(price * qty * (1 - discount) * 1.15, 2)\nprint(total)\n'),
    D(B('الشحن مجاني إذا بلغ الإجمالي 1000 أو أكثر، **أو** إذا كان العميل عضواً. احفظ الجواب (`True` أو `False`) في `free_shipping`.', 'Shipping is free when the total is 1000 or more, **or** when the customer is a member. Store the answer (`True` or `False`) in `free_shipping`.'),
      'total = 640\nis_member = True\nfree_shipping = None\n', { test: 'assert free_shipping is True, "a member with 640 ships free"\nassert free_shipping == (total >= 1000 or is_member)' },
      [B('سؤالان بينهما كلمة تكفيها إجابة واحدة صحيحة.', 'Two questions joined by the word that needs only one true answer.'), B('`total >= 1000 or is_member`', '`total >= 1000 or is_member`')],
      'total = 640\nis_member = True\nfree_shipping = total >= 1000 or is_member\n'),
    D(B('حوّل `seconds` إلى ساعات ودقائق وثوانٍ، واطبع بالضبط `1 h 2 min 5 s`.', 'Turn `seconds` into hours, minutes and seconds, and print exactly `1 h 2 min 5 s`.'),
      'seconds = 3725\nhours = 0\nminutes = 0\nrest = 0\nprint(hours, "h", minutes, "min", rest, "s")\n', { out: '1 h 2 min 5 s' },
      [B('في الساعة 3600 ثانية. ما يبقى بعد الساعات هو `seconds % 3600`.', 'An hour has 3600 seconds. What is left after the hours is `seconds % 3600`.'), B('الدقائق: `seconds % 3600 // 60`، والثواني: `seconds % 60`.', 'Minutes: `seconds % 3600 // 60`; seconds: `seconds % 60`.')],
      'seconds = 3725\nhours = seconds // 3600\nminutes = seconds % 3600 // 60\nrest = seconds % 60\nprint(hours, "h", minutes, "min", rest, "s")\n')
  ],
  code: [
    C(B('فاتورة صغيرة خطوة خطوة', 'A small invoice, step by step'),
      `price = 199.99
qty = 3
DISCOUNT = 0.10
VAT = 0.15

subtotal = price * qty
after_discount = subtotal * (1 - DISCOUNT)
total = after_discount * (1 + VAT)
print("Subtotal:", round(subtotal, 2))
print("Discount:", round(subtotal - after_discount, 2))
print("Total:   ", round(total, 2))`),
    C(B('كم رحلة تحتاج السيارة؟', 'How many trips does the van need?'),
      `boxes = 53
van_holds = 12
full_trips = boxes // van_holds
left = boxes % van_holds
trips = full_trips + (left > 0)     # True counts as 1, False as 0
print(full_trips, "full trips,", left, "boxes left,", trips, "trips in all")`)
  ],
  words: [
    W('operator', 'علامة تعمل على قيم، مثل `+` و`==`', 'a sign that works on values, such as `+` and `==`', 'total > 100'),
    W('expression', 'جزء من الكود له ناتج', 'a piece of code that has a result', 'price * qty + 10'),
    W('floor division', 'القسمة دون الكسر، `//`', 'division without the fraction, `//`', '17 // 5 is 3'),
    W('modulo', 'باقي القسمة، `%`', 'the remainder of a division, `%`', '17 % 5 is 2'),
    W('operator precedence', 'ترتيب تنفيذ العمليات في السطر الواحد', 'the order in which the operators of a line are worked out', '2 + 3 * 4 is 14'),
    W('comparison', 'سؤال عن قيمتين جوابه `True` أو `False`', 'a question about two values, answered `True` or `False`', 'total >= 1000'),
    W('floating point', 'طريقة تخزين الكسور العشرية تقريبياً في الحاسوب', 'the way a computer stores decimal numbers approximately', '0.1 + 0.2 is 0.30000000000000004'),
    W('round()', 'دالة تقرّب رقماً إلى عدد من الخانات العشرية', 'a function that rounds a number to a number of decimals', 'round(3.14159, 2) is 3.14')
  ],
  read: [
    R('Floating-Point Arithmetic: Issues and Limitations', 'https://docs.python.org/3/tutorial/floatingpoint.html', 'اقرأ أول صفحة فقط: لماذا `0.1` ليست 0.1 بالضبط.', 'Read the first page only: why `0.1` is not exactly 0.1.'),
    R('Python Tutorial: Numbers', 'https://docs.python.org/3/tutorial/introduction.html#numbers', 'الجزء 3.1.1: كل العمليات مع أمثلة قصيرة.', 'Section 3.1.1: every operator with short examples.')
  ],
  challenge: B('اكتب `loan.py`: مبلغ القرض وعدد الأشهر ونسبة رسوم واحدة. اطبع المبلغ بعد الرسوم، والقسط الشهري مقرباً إلى رقمين، والفرق بين مجموع الأقساط المقربة والمبلغ الحقيقي. ماذا تلاحظ؟',
    'Write `loan.py`: the amount of a loan, the number of months and one fee rate. Print the amount after the fee, the monthly payment rounded to two decimals, and the difference between the sum of the rounded payments and the real amount. What do you notice?'),
  quiz: [
    T(B('ما ناتج `17 % 5`؟', 'What is `17 % 5`?'), '2', B('تدخل 5 في 17 ثلاث مرات (15)، والباقي 2. وهذا ما تعطيه `%`.', '5 goes into 17 three times (15), and 2 is left. That is what `%` gives.'), null, 'print(17 % 5)'),
    Q(B('ما ناتج `8 / 2` في بايثون؟', 'What does `8 / 2` give in Python?'), ['4.0', '4', '0', '4.00'], B('القسمة بـ `/` تعطي `float` دائماً، حتى لو لم يبقَ كسر. وللرقم الصحيح استعمل `//`.', 'Dividing with `/` always gives a `float`, even with no fraction left. For a whole number use `//`.'), 'print(8 / 2)'),
    Q(B('ما ناتج `10 + 20 + 30 / 3`؟', 'What does `10 + 20 + 30 / 3` give?'), ['40.0', '20.0', '60.0', '30.0'], B('القسمة قبل الجمع: 30 / 3 = 10.0، ثم 10 + 20 + 10.0. ولهذا يحتاج المتوسط إلى أقواس.', 'Division comes before adding: 30 / 3 = 10.0, then 10 + 20 + 10.0. That is why an average needs brackets.'), 'print(10 + 20 + 30 / 3)'),
    Q(B('ما الذي يسأل هل `total` يساوي 100؟', 'Which one asks whether `total` equals 100?'), ['total == 100', 'total = 100', 'total => 100', 'total is = 100'], B('علامتان `==` للسؤال، وعلامة واحدة تحفظ 100 في المتغير وتمحو قيمته.', 'Two signs `==` ask; one sign stores 100 in the variable and wipes its value.')),
    T(B('ماذا يطبع `print(7 // 2)`؟', 'What does `print(7 // 2)` print?'), '3', B('الناتج 3.5، و`//` تحذف الكسر فيبقى 3، ولا تقرّب إلى 4.', 'The result is 3.5, and `//` drops the fraction, leaving 3; it does not round to 4.'), null, 'print(7 // 2)'),
    Q(B('لماذا تعطي `0.1 + 0.2 == 0.3` القيمة `False`؟', 'Why does `0.1 + 0.2 == 0.3` give `False`?'),
      [B('لأن الكسور تُخزَّن بصورة تقريبية', 'Because decimals are stored approximately'), B('لأن `==` لا تعمل مع الكسور أصلاً', 'Because `==` never works on decimals'), B('لأن في بايثون عطلاً لم يُصلَح بعد', 'Because of a Python fault not yet fixed'), B('لأن الجمع يحوّل الناتج إلى نص', 'Because adding turns the result into text')],
      B('الناتج المخزن 0.30000000000000004. قرّب الطرفين بـ `round` قبل المقارنة.', 'The stored result is 0.30000000000000004. Round both sides with `round` before comparing.')),
    Q(B('`stock = 0` و`is_open = True`. ما ناتج `stock > 0 and is_open`؟', '`stock = 0` and `is_open = True`. What is `stock > 0 and is_open`?'), ['False', 'True', '0', 'None'], B('`and` تحتاج إلى أن يكون الطرفان صحيحين، والأول `False` لأن الصفر ليس أكبر من صفر.', '`and` needs both sides to be true, and the first is `False` because zero is not greater than zero.'), 'stock = 0\nis_open = True\nprint(stock > 0 and is_open)'),
    T(B('`x = 10` ثم `x += 5` ثم `x *= 2`. ما قيمة `x`؟', '`x = 10`, then `x += 5`, then `x *= 2`. What is `x`?'), '30', B('الأولى تجعلها 15، والثانية تضرب 15 في 2. كل سطر يبدأ من آخر قيمة.', 'The first makes it 15, the second multiplies 15 by 2. Each line starts from the latest value.'), null, 'x = 10\nx += 5\nx *= 2\nprint(x)'),
    Q(B('كيف تعرف أن العدد `n` زوجي؟', 'How do you find out that the number `n` is even?'), ['n % 2 == 0', 'n / 2 == 0', 'n // 2 == 0', 'n % 2 == 1'], B('الزوجي لا يبقى منه شيء عند القسمة على 2، أي أن باقي القسمة صفر.', 'An even number leaves nothing when divided by 2, so the remainder is zero.'))
  ]
};
