// Python week 3, day 2 — and/or/not in decisions, truthy and falsy, conditional expression, in, None. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('شروط مركبة وقيم تُعد صواباً', 'Joined conditions and values that count as true'),
  goal: B('تجمع الشروط بـ `and` و`or` و`not` دون أخطاء، وتعرف متى تُعد القيمة نفسها صواباً أو خطأ، وتكتب الشرط القصير في سطر.',
    'Join conditions with `and`, `or` and `not` without mistakes, know when a value itself counts as true or false, and write a short condition on one line.'),
  learn: [
    L(B('ثلاث كلمات تجمع الأسئلة', 'Three words that join questions'),
      B('تعرّفت عليها في الأسبوع 1، والآن تستعملها في قرار:\n\n| `a` | `b` | `a and b` | `a or b` |\n|---|---|---|---|\n| True | True | True | True |\n| True | False | False | True |\n| False | False | False | False |\n\nالترتيب: `not` ثم `and` ثم `or`. فالشرط `vip or paid and in_stock` يُقرأ `vip or (paid and in_stock)`. ضع الأقواس دائماً حين تجتمع `and` مع `or`: القارئ لا يجب أن يحفظ الترتيب.',
        'You met them in week 1; now you use them in a decision:\n\n| `a` | `b` | `a and b` | `a or b` |\n|---|---|---|---|\n| True | True | True | True |\n| True | False | False | True |\n| False | False | False | False |\n\nThe order is `not`, then `and`, then `or`. So `vip or paid and in_stock` is read as `vip or (paid and in_stock)`. Always add brackets when `and` meets `or`: the reader should not have to know the order by heart.'),
      `age, has_ticket, is_staff = 16, True, False
if is_staff or (has_ticket and age >= 12):
    print("Come in")
else:
    print("Sorry")
print(is_staff or has_ticket and age >= 18)`, null, { run: 1 }),
    L(B('الفحص يتوقف مبكراً', 'The checking stops early'),
      B('في `a and b`: إذا كان `a` خطأ فالنتيجة معروفة، فلا تنظر بايثون إلى `b` أصلاً. وفي `a or b`: إذا كان `a` صحيحاً توقفت أيضاً. لهذا فائدة عملية: ضع السؤال الذي **يحمي** أولاً.\n\nفي المثال: `count > 0 and total / count > 50`. لو كان `count` صفراً لما وصلت بايثون إلى القسمة، فلا يظهر خطأ القسمة على صفر.',
        'In `a and b`, when `a` is false the answer is known, so Python does not even look at `b`. In `a or b`, when `a` is true it stops too. This has a practical use: put the question that **protects** first.\n\nIn the example: `count > 0 and total / count > 50`. When `count` is zero Python never reaches the division, so there is no division-by-zero error.'),
      `total, count = 0, 0
if count > 0 and total / count > 50:
    print("High average")
else:
    print("No high average")

text = "12a"
print(text.isdigit() and int(text) > 10)`,
      B('الترتيب المعكوس `total / count > 50 and count > 0` يتوقف بخطأ `ZeroDivisionError`، لأن القسمة تُحسب أولاً.', 'The other way round, `total / count > 50 and count > 0`, stops with a `ZeroDivisionError`, because the division is worked out first.'), { run: 1 }),
    L(B('القيمة نفسها شرط', 'A value as a condition'),
      B('يمكن وضع أي قيمة بعد `if`. تُعد **خطأ** (falsy) هذه القيم فقط: `0` و`0.0` و`""` و`[]` و`None` و`False`، وكل حاوية فارغة. وكل ما عداها **صواب** (truthy).\n\nلذلك نكتب `if name:` لمعنى «إذا كُتب اسم»، و`if not items:` لمعنى «إذا كانت القائمة فارغة». أقصر، ويقرؤها كل مبرمجي بايثون.',
        'You can put any value after `if`. Only these count as **false** (falsy): `0`, `0.0`, `""`, `[]`, `None`, `False`, and every empty container. Everything else counts as **true** (truthy).\n\nSo we write `if name:` to mean “if a name was typed”, and `if not items:` to mean “if the list is empty”. It is shorter, and every Python programmer reads it.'),
      `name = input("Name: ").strip()
print()
if name:
    print("Hello", name)
else:
    print("Hello guest")

for value in [0, 7, "", "0", [], [0], None]:
    print(repr(value), bool(value))`,
      B('الصفر قد يكون إجابة حقيقية. إذا كان `discount = 0` فالشرط `if discount:` يعامله كأنه غير موجود. للسؤال «هل القيمة غير موجودة؟» اكتب `if discount is None:`.', 'Zero can be a real answer. With `discount = 0`, the condition `if discount:` treats it as missing. To ask “is there no value?” write `if discount is None:`.'), { run: 1, stdin: '   ' }),
    L(B('شرط في سطر واحد', 'A condition on one line'),
      B('حين تختار بين **قيمتين** فقط، يكفي سطر: `label = "VIP" if total > 5000 else "normal"`. اقرأه كما هو مكتوب: «VIP إذا زاد الإجمالي على 5000 وإلا normal». ناتجه قيمة، فيصلح داخل f-string أيضاً.\n\nو`x = name or "Guest"` اختصار لقيمة بديلة: إذا كان `name` فارغاً أُخذ `"Guest"`. لا تكتب شرطين متداخلين في سطر واحد؛ ارجع إلى `if` العادية.',
        'When you choose between just **two values**, one line is enough: `label = "VIP" if total > 5000 else "normal"`. Read it as it is written: “VIP if the total is over 5000, otherwise normal”. It gives a value, so it also works inside an f-string.\n\n`x = name or "Guest"` is a short form for a fallback: when `name` is empty, `"Guest"` is taken. Do not nest two conditions on one line; go back to a normal `if`.'),
      `total = 7200
label = "VIP" if total > 5000 else "normal"
name = ""
shown = name or "Guest"
count = 1
print(label, shown, f"{count} item{'' if count == 1 else 's'}")`, null, { run: 1 }),
    L(B('أسئلة مختصرة: `in` و`not in` والمدى', 'Short questions: `in`, `not in` and ranges'),
      B('بدل `x == "a" or x == "b" or x == "c"` اكتب `x in ("a", "b", "c")`. وعكسها `not in`. وللمدى: `18 <= age < 65`.\n\nوانتبه إلى `not`: أحياناً يمكن حذفها بعكس العلامة، فـ `not total > 100` أوضح لو كُتبت `total <= 100`. وعكس `a and b` هو `not a or not b` وليس `not a and not b`. إن شككت فجرّب الحالات الأربع.',
        'In place of `x == "a" or x == "b" or x == "c"` write `x in ("a", "b", "c")`. Its opposite is `not in`. For ranges: `18 <= age < 65`.\n\nBe careful with `not`: often you can drop it by turning the sign round; `not total > 100` is clearer as `total <= 100`. The opposite of `a and b` is `not a or not b`, not `not a and not b`. When in doubt, try the four cases.'),
      `city = "Jeddah"
if city in ("Riyadh", "Jeddah", "Dammam"):
    print("Next-day delivery")
if city not in ("Abha", "Tabuk"):
    print("No extra fee")

a, b = True, False
print(not (a and b), (not a) or (not b), (not a) and (not b))`, null, { run: 1 })
  ],
  practice: [
    P('اكتب شرط الدخول لمتحف: الموظف يدخل دائماً، والزائر يدخل إذا كان معه تذكرة **و** المتحف مفتوح. جرّب الحالات الثماني لثلاثة متغيرات `bool`.', 'Write the entry rule of a museum: staff always enter; a visitor enters with a ticket **and** when the museum is open. Try the eight cases of three `bool` variables.',
      'الموظف يدخل في أربع حالات، والزائر في حالة واحدة.', 'Staff enter in four cases, a visitor in one.'),
    P('توقّع ثم تحقق: `bool([])` و`bool([0])` و`bool("False")` و`bool(0.0)` و`bool(" ")`.', 'Say first, then check: `bool([])`, `bool([0])`, `bool("False")`, `bool(0.0)` and `bool(" ")`.',
      'المسافة نص فيه حرف. لهذا ننظف بـ `strip()` قبل السؤال.', 'A space is text with a character in it. That is why we clean with `strip()` before asking.', 'False\nTrue\nTrue\nFalse\nTrue'),
    P('اكتب برنامجاً يسأل عن الاسم والمدينة، ويضع `Guest` و`Unknown` إذا ضغط المستخدم Enter فقط. استعمل `or`.', 'Write a program that asks for a name and a city, and uses `Guest` and `Unknown` when the user only presses Enter. Use `or`.',
      'سطر لكل سؤال، دون `if`.', 'One line per question, with no `if`.'),
    P('أعد كتابة هذا الشرط بـ `in`: `if day == "Fri" or day == "Sat":`، ثم اكتب عكسه.', 'Rewrite this condition with `in`: `if day == "Fri" or day == "Sat":`, then write its opposite.',
      '`if day in ("Fri", "Sat"):` و`if day not in ("Fri", "Sat"):`.', '`if day in ("Fri", "Sat"):` and `if day not in ("Fri", "Sat"):`.'),
    P('اطبع جملة تتغير بين المفرد والجمع: `1 file` و`3 files`، بشرط في سطر واحد داخل f-string.', 'Print a sentence that changes between singular and plural: `1 file` and `3 files`, with a one-line condition inside an f-string.',
      'جرّب صفراً أيضاً: `0 files`.', 'Try zero as well: `0 files`.', '1 file\n3 files\n0 files'),
    P('ابحث في برامجك السابقة عن شرط فيه `and` مع `or` دون أقواس، وأضف الأقواس، ثم تأكد أن النتيجة لم تتغير.', 'Look in your earlier programs for a condition that has `and` with `or` and no brackets, add the brackets, then check that the result did not change.',
      'إن تغيرت فقد وجدت خطأً كان مخفياً.', 'If it changed, you found a mistake that was hidden.')
  ],
  drills: [
    D(B('احفظ في `can_order` هل يُقبل الطلب: العميل غير محظور، **و** (المبلغ 50 أو أكثر **أو** العميل `vip`).', 'Store in `can_order` whether the order is accepted: the customer is not blocked, **and** (the amount is 50 or more **or** the customer is `vip`).'),
      'amount = 30\nvip = True\nblocked = True\ncan_order = not blocked and amount >= 50 or vip\n', { test: 'assert can_order is False, "a blocked customer cannot order, even a vip"' },
      [B('بلا أقواس تُجمع `and` أولاً، فيكفي أن يكون `vip`.', 'With no brackets `and` is taken first, so being `vip` is enough.'), B('ضع قوسين حول جزء `or`.', 'Put brackets around the `or` part.')],
      'amount = 30\nvip = True\nblocked = True\ncan_order = not blocked and (amount >= 50 or vip)\n'),
    D(B('هذا الشرط يتوقف بخطأ القسمة على صفر. غيّر ترتيبه ليطبع `no data`.', 'This condition stops with a division by zero. Change its order so it prints `no data`.'),
      'total = 0\ncount = 0\nif total / count >= 10 and count > 0:\n    print("good")\nelse:\n    print("no data")\n', { out: 'no data' },
      [B('السؤال الذي يحمي يأتي أولاً.', 'The question that protects comes first.'), B('`count > 0 and total / count >= 10`', '`count > 0 and total / count >= 10`')],
      'total = 0\ncount = 0\nif count > 0 and total / count >= 10:\n    print("good")\nelse:\n    print("no data")\n'),
    D(B('الخصم قد يكون `None` (غير محدد) أو رقماً. إذا كان غير محدد فاستعمل 5. الصفر خصم حقيقي ويجب أن يبقى صفراً. احفظ في `final`.', 'The discount may be `None` (not set) or a number. When it is not set, use 5. Zero is a real discount and must stay zero. Store it in `final`.'),
      'discount = 0\nfinal = discount or 5\n', { test: 'assert final == 0, "0 is a real discount: only None becomes 5"' },
      [B('`or` تعد الصفر خطأ.', '`or` counts zero as false.'), B('`5 if discount is None else discount`', '`5 if discount is None else discount`')],
      'discount = 0\nfinal = 5 if discount is None else discount\n'),
    D(B('اطبع `weekend` إذا كان اليوم `Fri` أو `Sat`، وإلا `workday`. الشرط المكتوب صحيح دائماً، فأصلحه.', 'Print `weekend` when the day is `Fri` or `Sat`, otherwise `workday`. The condition written here is always true; repair it.'),
      'day = "Mon"\nif day == "Fri" or "Sat":\n    print("weekend")\nelse:\n    print("workday")\n', { out: 'workday' },
      [B('النص `"Sat"` وحده يُعد صواباً.', 'The text `"Sat"` by itself counts as true.'), B('`if day in ("Fri", "Sat"):`', '`if day in ("Fri", "Sat"):`')],
      'day = "Mon"\nif day in ("Fri", "Sat"):\n    print("weekend")\nelse:\n    print("workday")\n'),
    D(B('في سطر واحد لكل منهما: `size` تساوي `large` إذا كان `qty` أكثر من 100 وإلا `small`، و`shown` تساوي `note` أو `-` إذا كانت `note` فارغة.', 'On one line each: `size` is `large` when `qty` is over 100, otherwise `small`; `shown` is `note`, or `-` when `note` is empty.'),
      'qty = 120\nnote = ""\nsize = ""\nshown = ""\n', { test: 'assert size == "large", "120 is large"\nassert shown == "-", "an empty note shows as -"' },
      [B('الأول `... if ... else ...`.', 'The first is `... if ... else ...`.'), B('الثاني `note or "-"`.', 'The second is `note or "-"`.')],
      'qty = 120\nnote = ""\nsize = "large" if qty > 100 else "small"\nshown = note or "-"\n')
  ],
  code: [
    C(B('هل يُقبل الطلب؟ ولماذا لا؟', 'Is the order accepted, and if not, why?'),
      `order = {"total": 320, "city": "Jeddah", "paid": True, "note": None}

ok_city = order["city"] in ("Riyadh", "Jeddah", "Dammam")
ok_total = 50 <= order["total"] <= 10000
if ok_city and ok_total and order["paid"]:
    print("accepted")
else:
    print("rejected:", "city" if not ok_city else "total" if not ok_total else "payment")
print("note:", order["note"] or "none")`),
    C(B('جدول الحقيقة لأي شرط', 'A truth table for any condition'),
      `for a in (True, False):
    for b in (True, False):
        print(f"{a!s:<6}{b!s:<6}{a and b!s:<6}{a or b!s:<6}")`)
  ],
  words: [
    W('boolean operator', 'كلمة تجمع الشروط: `and` و`or` و`not`', 'a word that joins conditions: `and`, `or`, `not`', 'paid and in_stock'),
    W('truthy', 'قيمة تُعد صواباً في الشرط', 'a value that counts as true in a condition', '"hello", 7, [0]'),
    W('falsy', 'قيمة تُعد خطأ في الشرط', 'a value that counts as false in a condition', '0, "", [], None'),
    W('short-circuit', 'توقف الفحص حين يُعرف الجواب', 'stopping the check as soon as the answer is known', 'count > 0 and total / count > 50'),
    W('conditional expression', 'شرط في سطر يعطي واحدة من قيمتين', 'a one-line condition that gives one of two values', '"VIP" if total > 5000 else "normal"'),
    W('chained comparison', 'مقارنتان متصلتان على قيمة واحدة', 'two joined comparisons on one value', '18 <= age < 65'),
    W('fallback', 'قيمة بديلة تُستعمل حين لا توجد القيمة الأصلية', 'a value used when the real one is missing', 'name or "Guest"')
  ],
  read: [
    R('Truth Value Testing and Boolean Operations', 'https://docs.python.org/3/library/stdtypes.html#truth-value-testing', 'القائمة الرسمية للقيم التي تُعد خطأ، وتحتها العمليات الثلاث.', 'The official list of values that count as false, with the three operators under it.'),
    R('Python Tutorial: More on Conditions', 'https://docs.python.org/3/tutorial/datastructures.html#more-on-conditions', 'الجزء 5.7: التوقف المبكر والمقارنة المتصلة.', 'Section 5.7: stopping early and chained comparisons.')
  ],
  challenge: B('اكتب قواعد إجازة موظف: يُقبل الطلب إذا كان الرصيد كافياً، وليس في فترة إغلاق السنة، وكان هناك بديل أو كانت المدة يومين أو أقل. اطبع القرار مع السبب الأول للرفض، واختبر ست حالات.',
    'Write the rules for a leave request: it is accepted when the balance is enough, it is not during the year-end closing, and there is a stand-in or the leave is two days or less. Print the decision with the first reason for refusal, and test six cases.'),
  quiz: [
    T(B('ما ناتج `True or False and False`؟', 'What does `True or False and False` give?'), 'True', B('`and` أولاً فتعطي `False`، ثم `True or False` تعطي `True`.', '`and` comes first and gives `False`; then `True or False` gives `True`.'), null, 'print(True or False and False)'),
    Q(B('أي قيمة تُعد خطأ في الشرط؟', 'Which value counts as false in a condition?'), ['[]', '"0"', '[0]', '" "'], B('القائمة الفارغة فقط. البقية فيها شيء: حرف، أو عنصر، أو مسافة.', 'Only the empty list. The others hold something: a character, an item, a space.')),
    Q(B('`x = None`. كيف تسأل هل القيمة غير موجودة، مع قبول الصفر؟', '`x` may be `None`. How do you ask whether the value is missing, while accepting zero?'), ['x is None', 'not x', 'x == 0', 'x = None'], B('`not x` صحيحة مع الصفر والنص الفارغ أيضاً، فتخلط بين «لا يوجد» و«صفر».', '`not x` is also true for zero and empty text, so it mixes up “missing” and “zero”.')),
    Q(B('لماذا لا يظهر خطأ في `n > 0 and 10 / n > 2` حين `n = 0`؟', 'Why is there no error in `n > 0 and 10 / n > 2` when `n = 0`?'), [B('الشرط الأول خطأ فلا تُحسب القسمة', 'The first part is false, so nothing is divided'), B('بايثون تجعل القسمة على صفر تساوي صفراً', 'Python makes division by zero equal zero'), B('`and` تخفي أي خطأ يظهر في السطر', '`and` hides any error on the line'), B('القسمة تُحسب أولاً ثم تُهمل النتيجة', 'The division is done first, then dropped')], B('هذا هو التوقف المبكر. لذلك يوضع السؤال الذي يحمي قبل السؤال الخطر.', 'This is stopping early. That is why the question that protects goes before the risky one.')),
    T(B('`n = 3`. ماذا يطبع `print("even" if n % 2 == 0 else "odd")`؟', '`n = 3`. What does `print("even" if n % 2 == 0 else "odd")` print?'), 'odd', B('باقي قسمة 3 على 2 هو 1، فالشرط خطأ وتؤخذ القيمة التي بعد `else`.', 'The remainder of 3 divided by 2 is 1, so the condition is false and the value after `else` is taken.'), null, 'n = 3\nprint("even" if n % 2 == 0 else "odd")'),
    Q(B('ما ناتج `"" or "Guest"`؟', 'What does `"" or "Guest"` give?'), ['Guest', 'True', 'False', '""'], B('`or` تعيد أول قيمة تُعد صواباً نفسها، وليس كلمة `True`.', '`or` gives back the first value that counts as true, and not the word `True`.'), 'print("" or "Guest")'),
    Q(B('ما عكس الشرط `paid and in_stock`؟', 'What is the opposite of `paid and in_stock`?'), ['not paid or not in_stock', 'not paid and not in_stock', 'paid or in_stock', 'not paid and in_stock'], B('يفشل الشرط إذا نقص **أحدهما**، لذلك تصبح `and` في العكس `or`.', 'The condition fails when **either one** is missing, so `and` becomes `or` in the opposite.')),
    Q(B('أي سطر أوضح لسؤال «المدينة واحدة من ثلاث»؟', 'Which line is clearest for “the city is one of three”?'), ['if city in ("Riyadh", "Jeddah", "Abha"):', 'if city == "Riyadh" or "Jeddah" or "Abha":', 'if city == ("Riyadh", "Jeddah", "Abha"):', 'if ("Riyadh", "Jeddah", "Abha") in city:'], B('الثاني صحيح دائماً، والثالث يقارن نصاً بمجموعة، والرابع يسأل بالعكس.', 'The second is always true, the third compares a text with a group, and the fourth asks the wrong way round.')),
    Q(B('`qty = 0`. ماذا يحدث في `if qty:`؟', '`qty = 0`. What happens at `if qty:`?'), [B('لا تعمل الكتلة', 'The block does not run'), B('تعمل الكتلة', 'The block runs'), B('يظهر `TypeError`', 'A `TypeError` shows'), B('تُسأل عن القيمة', 'You are asked for a value')], B('الصفر يُعد خطأ. وهذا مناسب هنا إذا كان المقصود «توجد كمية».', 'Zero counts as false. That is right here if the meaning is “there is a quantity”.'))
  ]
};
