// Python week 3 — Conditions and loops.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('مبتدئ', 'Beginner'),
  title: B('الشروط والتكرار', 'Conditions and loops'),
  goal: B('تجعل برنامجك يتخذ قرارات بـ if وelif وelse، ويكرّر العمل بـ while وfor وrange، وتتحكم في التكرار بـ break وcontinue — هذا قلب أي أتمتة.',
          'Make your program decide with if, elif and else, repeat work with while, for and range, and control loops with break and continue — the heart of any automation.'),
  days: [
    { title: B('if وelif وelse', 'if, elif and else'),
      goal: B('تكتب شروطاً بفروع، وتفهم المسافة في أول السطر (indentation) وأنها جزء من اللغة.', 'Write conditions with branches and understand that indentation is part of the language.'),
      learn: [
        { h: B('الشرط والـ block', 'A condition and its block'),
          p: B('`if total > 1000:` وبعدها أسطر داخلة بمقدار 4 مسافات؛ هذه هي الـ block التي تُنفَّذ إذا كان الشرط True. أول سطر يعود إلى الخلف يكون خارج الـ if. لا توجد أقواس `{}` في Python: المسافة هي التي تحدد.', '`if total > 1000:` followed by lines indented 4 spaces; they form the block that runs when the condition is True. The first line back at the left edge is outside the if. There are no `{}` braces in Python: indentation decides.'),
          ex: 'total = 1350\nif total > 1000:\n    print("Free shipping!")\n    shipping = 0\nelse:\n    shipping = 60\nprint("Shipping:", shipping)', run: 1 },
        { h: B('elif لأكثر من فرعين', 'elif for more than two branches'),
          p: B('تجرّب Python الشروط من الأعلى إلى الأسفل وتنفّذ **أول** شرط يعطي True فقط، وتتخطى الباقي. لذلك رتّب من الأضيق إلى الأوسع. `else` في الآخر اختيارية وتلتقط أي شيء آخر.', 'Python tests the conditions from top to bottom and runs **only the first** that is True, skipping the rest. So order them from the narrowest to the widest. A final `else` is optional and catches everything else.'),
          ex: 'score = 78\nif score >= 90:\n    grade = "A"\nelif score >= 75:\n    grade = "B"\nelif score >= 60:\n    grade = "C"\nelse:\n    grade = "F"\nprint(score, "->", grade)', run: 1 },
        { h: B('أخطاء الـ indentation', 'Indentation mistakes'),
          p: B('المسافات غير المتساوية تُظهر `IndentationError`، ونسيان `:` بعد الشرط يُظهر `SyntaxError`. يضع VS Code 4 مسافات عند ضغط Tab؛ لا تخلط Tab والمسافات في الملف نفسه.', 'Uneven spaces raise `IndentationError` and a missing `:` after the condition raises `SyntaxError`. VS Code inserts 4 spaces when you press Tab; never mix tabs and spaces in one file.'),
          ex: 'stock = 0\nif stock == 0:\n    print("Out of stock")\n      print("Notify the supplier")   # one space too many', run: 1, err: 1 }
      ],
      practice: [
        B('اكتب برنامجاً يأخذ درجة حرارة ويطبع: «برد» تحت 15، «معتدل» حتى 28، «حر» فوق ذلك.', 'Write a program that takes a temperature and prints «cold» below 15, «mild» up to 28 and «hot» above.'),
        B('احسب الشحن: مجاني فوق 1000، و30 جنيهاً إذا كانت المدينة Cairo، و60 لأي مدينة أخرى.', 'Compute shipping: free above 1000, 30 EGP when the city is Cairo, 60 for any other city.'),
        B('ارتكب الخطأين (`:` ناقصة ومسافات خاطئة) واقرأ الرسالتين.', 'Make both mistakes (a missing `:` and wrong spaces) and read the two messages.'),
        B('غيّر ترتيب شروط الدرجات (ابدأ بـ `>= 60`) ولاحظ لماذا أصبحت النتيجة خاطئة.', 'Swap the order of the grade conditions (start with `>= 60`) and see why the result becomes wrong.')
      ],
      code: [
        { u: B('تصنيف تذكرة دعم', 'Classifying a support ticket'), p: 'subject = "URGENT: payment failed"\nlow = subject.lower()\nif "urgent" in low or "failed" in low:\n    priority = "high"\nelif "question" in low:\n    priority = "low"\nelse:\n    priority = "normal"\nprint(f"{subject!r} -> {priority}")', run: 1 }
      ],
      words: [
        { t: 'condition', m: B('سؤال نتيجته True أو False يتحكم فيما سيُنفَّذ', 'a question that is True or False and decides what runs'), ex: 'if total > 1000:' },
        { t: 'branch', m: B('أحد الطرق التي يمكن أن يسير فيها البرنامج حسب الشرط', 'one of the paths a program can take depending on a condition'), ex: 'the else branch' },
        { t: 'elif', m: B('اختصار else if: شرط آخر إذا كان الذي قبله False', 'short for else if: another condition when the previous ones were False'), ex: 'elif score >= 75:' },
        { t: 'indentation', m: B('المسافات في أول السطر؛ في Python تحدد الـ block', 'the spaces at the start of a line; in Python they define the block'), ex: '    print("inside the if")' },
        { t: 'code block', m: B('مجموعة أسطر بالمسافة نفسها تُنفَّذ معاً', 'a group of lines at the same indentation that run together'), ex: 'the lines under if: form a block' },
        { t: 'IndentationError', m: B('خطأ عندما تكون المسافات في أول الأسطر غير مضبوطة', 'an error when the leading spaces are inconsistent'), ex: 'unexpected indent' }
      ],
      read: [{ lib: 'Python Tutorial (python.org)', what: B('اقرأ 4.1 if Statements.', 'Read 4.1 if Statements.') }, { lib: 'Automate the Boring Stuff with Python', what: B('فصل Flow Control: الجزء الخاص بـ if وelse وelif.', 'The Flow Control chapter: the part on if, else and elif.') }],
      challenge: B('اكتب «حاسبة شرائح الكهرباء»: أول 50 كيلوواط بسعر، وما بعدها حتى 200 بسعر أعلى، والزيادة بسعر أعلى أيضاً. يأخذ البرنامج الاستهلاك ويطبع الفاتورة والتفاصيل.', 'Write an «electricity tiers calculator»: the first 50 kWh at one price, up to 200 at a higher price, and the rest higher still. Take the usage and print the bill and its breakdown.'),
      quiz: [
        { q: B('إذا كان أكثر من شرط في if/elif يعطي True، تنفّذ Python:', 'If several if/elif conditions are True, Python runs:'), o: [B('أول واحد فقط', 'only the first one'), B('كلها', 'all of them'), B('آخر واحد', 'the last one')], a: 0, why: B('بعد أول فرع True يتخطى الباقي.', 'After the first True branch it skips the rest.') },
        { q: B('ما الذي يحدد الأسطر التي داخل الـ if؟', 'What decides which lines are inside the if?'), o: [B('المسافات في أول السطر', 'the indentation'), B('الأقواس {}', 'braces {}'), B('كلمة end', 'an end keyword')], a: 0, why: B('Python تعتمد على الـ indentation.', 'Python relies on indentation.') },
        { q: B('`if x > 5` من غير `:` يُظهر:', '`if x > 5` without `:` raises:'), o: ['SyntaxError', 'NameError', 'IndentationError'], a: 0, why: B('الـ `:` جزء من كتابة الجملة.', 'The `:` is part of the syntax.') }
      ] },

    { title: B('and وor وnot والصحيح والخاطئ', 'and, or, not and truthiness'),
      goal: B('تجمع الشروط بـ and وor وnot، وتفهم القيم «الصحيحة» و«الخاطئة» من غير مقارنة، وتكتب شرطاً في سطر واحد.', 'Combine conditions with and, or and not, understand truthy and falsy values, and write a one-line condition.'),
      learn: [
        { h: B('and وor وnot', 'and, or and not'),
          p: B('`and` يجب أن يكون الاثنان True، `or` يكفي واحد، `not` يعكس. تتوقف Python مبكراً: في `a and b` إذا كانت a تعطي False فلا تنظر إلى b — وهذا مفيد لتجنب الأخطاء: `if user and user.email:`.', '`and` needs both True, `or` needs one, `not` flips. Python stops early: in `a and b`, if a is False it never looks at b — useful to avoid errors: `if user and user.email:`.'),
          ex: 'age, has_id, is_vip = 22, True, False\nprint(age >= 18 and has_id)\nprint(is_vip or age > 60)\nprint(not is_vip)\nprint(18 <= age < 30)   # a chained comparison', run: 1 },
        { h: B('Truthy وFalsy', 'Truthy and falsy'),
          p: B('أي قيمة يمكن أن تكون شرطاً. القيم «الخاطئة»: `0` و`0.0` و`""` و`[]` و`{}` و`None` و`False`. وأي شيء آخر «صحيح». لذلك تكتب `if name:` بدلاً من `if name != "":`، و`if not items:` تعني أن القائمة فارغة.', 'Any value can be a condition. The falsy values are `0`, `0.0`, `""`, `[]`, `{}`, `None` and `False`; everything else is truthy. That is why you write `if name:` instead of `if name != "":`, and `if not items:` means the list is empty.'),
          ex: 'for value in [0, 7, "", "hi", [], [1], None]:\n    print(repr(value), "->", "truthy" if value else "falsy")', run: 1 },
        { h: B('شرط في سطر واحد', 'A condition in one line'),
          p: B('`label = "VIP" if total > 5000 else "regular"` — مثل if/else تماماً لكنها تُرجع قيمة. استخدمها للأشياء القصيرة فقط. و`x = name or "Guest"` تعطي قيمة بديلة إذا كان name فارغاً.', '`label = "VIP" if total > 5000 else "regular"` — the same as if/else, but it returns a value. Use it only for short things. `x = name or "Guest"` gives a fallback when name is empty.'),
          ex: 'total = 7200\nlabel = "VIP" if total > 5000 else "regular"\nname = ""\nshown = name or "Guest"\nprint(label, shown)', run: 1 }
      ],
      practice: [
        B('اكتب شرط قبول طلب: العميل لديه حساب، والمبلغ أقل من رصيده أو هو VIP.', 'Write an order check: the customer has an account, and the amount is below their balance or they are VIP.'),
        B('اطبع لـ 8 قيم مختلفة هل هي truthy أم falsy، وخمّن قبل أن تشغّل.', 'Print whether 8 different values are truthy or falsy — guess before running.'),
        B('حوّل if/else من 4 أسطر إلى سطر واحد بالـ conditional expression.', 'Turn a 4-line if/else into one line with a conditional expression.'),
        B('اكتب `18 <= age <= 60` بطريقتين (متسلسلة وبـ and) وتأكد أنهما تعطيان النتيجة نفسها.', 'Write `18 <= age <= 60` two ways (chained and with and) and check they agree.')
      ],
      code: [
        { u: B('هل الطلب مقبول؟', 'Is the order allowed?'), p: 'has_account = True\nbalance = 800\namount = 1200\nis_vip = True\nblocked = False\nallowed = has_account and not blocked and (amount <= balance or is_vip)\nprint("allowed" if allowed else "rejected")', run: 1 }
      ],
      words: [
        { t: 'boolean operator', m: B('and وor وnot لجمع الشروط', 'and, or and not, which combine conditions'), ex: 'a and not b' },
        { t: 'truthy', m: B('قيمة تُعامَل كـ True في الشرط', 'a value treated as True in a condition'), ex: '"hello", 5, [1]' },
        { t: 'falsy', m: B('قيمة تُعامَل كـ False: الصفر والفارغ وNone', 'a value treated as False: zero, empty and None'), ex: '0, "", [], None' },
        { t: 'short-circuit', m: B('Python توقف تقييم الشرط بمجرد أن تتضح النتيجة', 'Python stops evaluating as soon as the result is known'), ex: 'user and user.email' },
        { t: 'chained comparison', m: B('مقارنات متتالية في سطر واحد', 'several comparisons in one line'), ex: '0 < x < 10' },
        { t: 'conditional expression', m: B('if/else في سطر واحد تُرجع قيمة', 'an if/else on one line that returns a value'), ex: '"yes" if ok else "no"' }
      ],
      read: [{ lib: 'Built-in Types', what: B('اقرأ 4.1 Truth Value Testing و4.2 Boolean Operations.', 'Read 4.1 Truth Value Testing and 4.2 Boolean Operations.') }, 'lib:Python Tutor'],
      challenge: B('اكتب «فلتر طلبات»: لكل طلب (مبلغ، مدفوع؟، مدينة)، يُشحن الطلب اليوم إذا كان مدفوعاً والمبلغ فوق 0 والمدينة إحدى 3 مدن. اطبع السبب إذا رُفض.', 'Write an «order filter»: for each order (amount, paid?, city) it ships today if paid, the amount is above 0 and the city is one of 3 cities. Print the reason when rejected.'),
      quiz: [
        { q: B('`bool([])` يعطي:', '`bool([])` gives:'), o: ['False', 'True', 'None'], a: 0, why: B('القائمة الفارغة falsy.', 'An empty list is falsy.') },
        { q: B('`"" or "Guest"` يعطي:', '`"" or "Guest"` gives:'), o: ['"Guest"', '""', 'True'], a: 0, why: B('`or` تُرجع أول قيمة truthy.', '`or` returns the first truthy value.') },
        { q: B('`not (5 > 3 and 2 > 4)`:', '`not (5 > 3 and 2 > 4)`:'), o: ['True', 'False', B('خطأ', 'an error')], a: 0, why: B('ما في الداخل False، وnot تعكسها.', 'The inside is False and not flips it.') }
      ] },

    { title: B('while: كرّر ما دام الشرط', 'while: repeat until'),
      goal: B('تكرّر العمل حتى يتحقق شرط، وتتحقق من مدخلات المستخدم، وتخرج من اللوب بـ break وتتخطى بـ continue.', 'Repeat work until a condition is met, validate user input, leave a loop with break and skip with continue.'),
      learn: [
        { h: B('اللوب بشرط', 'A loop with a condition'),
          p: B('`while condition:` تعيد الـ block ما دام الشرط True. يجب أن يوجد شيء داخل اللوب يغيّر الشرط، وإلا ستدور إلى الأبد (infinite loop) — أوقفها بـ `Ctrl+C`. في هذه الصفحة تتوقف وحدها بعد 15 ثانية.', '`while condition:` repeats the block as long as the condition is True. Something inside must change the condition, or it loops forever (an infinite loop) — stop it with `Ctrl+C`. On this page it stops by itself after 15 seconds.'),
          ex: 'balance = 1000\nmonth = 0\nwhile balance < 1500:\n    balance = balance * 1.05\n    month += 1\nprint(f"After {month} months: {balance:.2f}")', run: 1 },
        { h: B('اسأل حتى تصبح الإجابة صحيحة', 'Ask until the answer is valid'),
          p: B('ستستخدم هذا النمط كثيراً: `while True:` واسأل، وإذا كانت الإجابة سليمة `break`. هذا يحمي برنامجك من المدخلات الخاطئة.', 'You will use this pattern a lot: `while True:`, ask, and `break` once the answer is valid. It protects your program from bad input.'),
          ex: 'while True:\n    text = input("Quantity (1-99): ")\n    if text.isdigit() and 1 <= int(text) <= 99:\n        qty = int(text)\n        break\n    print("Please type a number from 1 to 99.")\nprint("OK, quantity =", qty)', run: 1, stdin: 'ten\n150\n12' },
        { h: B('break وcontinue', 'break and continue'),
          p: B('`break` يخرج من اللوب كله فوراً، و`continue` يترك بقية هذه الدورة وينتقل إلى التالية. `+=` اختصار: `count += 1` تعني `count = count + 1`.', '`break` leaves the whole loop at once; `continue` skips the rest of this round and goes to the next. `+=` is a shortcut: `count += 1` means `count = count + 1`.'),
          ex: 'n = 0\nwhile n < 10:\n    n += 1\n    if n % 3 == 0:\n        continue     # skip multiples of 3\n    if n == 8:\n        break        # stop completely\n    print(n, end=" ")\nprint()', run: 1 }
      ],
      practice: [
        B('اكتب لوب يعد تنازلياً من 10 إلى 1 ثم يطبع «انطلق!».', 'Write a loop that counts down from 10 to 1 and then prints «Go!».'),
        B('اسأل المستخدم عن بريد حتى يكتب بريداً فيه `@` و`.`.', 'Ask the user for an email until they type one containing `@` and `.`.'),
        B('احسب كم سنة تحتاج لكي يتضاعف مبلغ بفائدة 12% في السنة.', 'Compute how many years an amount needs to double at 12% a year.'),
        B('أنشئ infinite loop عن قصد في التيرمنال وأوقفه بـ `Ctrl+C` واقرأ `KeyboardInterrupt`.', 'Make an infinite loop on purpose in the terminal, stop it with `Ctrl+C` and read `KeyboardInterrupt`.')
      ],
      code: [
        { u: B('إعادة المحاولة 3 مرات', 'Retry up to 3 times'), p: 'import random\nrandom.seed(3)\nattempt = 0\nwhile attempt < 3:\n    attempt += 1\n    ok = random.random() > 0.6      # pretend to call a flaky API\n    print(f"attempt {attempt}:", "ok" if ok else "failed")\n    if ok:\n        break\nelse:\n    print("Gave up after 3 attempts")', run: 1 }
      ],
      words: [
        { t: 'while loop', m: B('لوب يتكرر ما دام الشرط True', 'a loop that repeats while a condition is True'), ex: 'while balance < 1500:' },
        { t: 'infinite loop', m: B('لوب لا ينتهي لأن شرطه لا يصبح False أبداً', 'a loop that never ends because its condition never becomes False'), ex: 'while True: (with no break)' },
        { t: 'break', m: B('يخرج من اللوب فوراً', 'leaves the loop at once'), ex: 'if found: break' },
        { t: 'continue', m: B('يتخطى بقية الدورة وينتقل إلى التالية', 'skips the rest of this round and goes to the next'), ex: 'if not line: continue' },
        { t: 'augmented assignment', m: B('عملية وتخزين معاً: += و-= و*=', 'an operation and assignment together: +=, -=, *='), ex: 'count += 1' },
        { t: 'input validation', m: B('التأكد من أن ما كتبه المستخدم سليم قبل أن تستخدمه', 'checking user input is valid before using it'), ex: 'while not text.isdigit(): ...' }
      ],
      read: [{ lib: 'Automate the Boring Stuff with Python', what: B('فصل Flow Control: الجزء الخاص بـ while وbreak وcontinue.', 'The Flow Control chapter: the part on while, break and continue.') }, { lib: 'Python Tutorial (python.org)', what: B('اقرا 4.4 break and continue Statements.', 'Read 4.4 break and continue Statements.') }],
      challenge: B('اكتب لعبة «خمّن الرقم»: يختار الكمبيوتر رقماً من 1 إلى 50، ولدى المستخدم 6 محاولات، ويقول البرنامج «أكبر» أو «أصغر»، ويرفض أي مدخل ليس رقماً من غير أن يتعطل.', 'Write a «guess the number» game: the computer picks 1–50, the player has 6 tries, the program says «higher» or «lower», and it rejects anything that is not a number without crashing.'),
      quiz: [
        { q: B('ما الذي يمنع while من الدوران إلى الأبد؟', 'What stops a while loop from running forever?'), o: [B('شيء داخل اللوب يغيّر الشرط أو break', 'something inside changes the condition, or a break'), B('Python توقفها وحدها', 'Python stops it by itself'), B('else', 'else')], a: 0, why: B('يجب أن يتغير الشرط أو تخرج بـ break.', 'The condition must change or you leave with break.') },
        { q: B('ماذا تفعل `continue`؟', 'What does `continue` do?'), o: [B('تنتقل إلى الدورة التالية', 'go to the next round'), B('تخرج من اللوب', 'leave the loop'), B('توقف البرنامج', 'stop the program')], a: 0, why: B('تترك بقية الدورة الحالية فقط.', 'It skips only the rest of the current round.') },
        { q: B('`x = 5; x *= 3` قيمة x:', '`x = 5; x *= 3` makes x:'), o: ['15', '8', '53'], a: 0, why: B('x = x * 3.', 'x = x * 3.') }
      ] },

    { title: B('for وrange', 'for and range'),
      goal: B('تمر على أي مجموعة (نص أو قائمة أو أرقام) بـ for، وتستخدم range وenumerate، وتجمّع النتائج في لوب.', 'Loop over any collection (a string, a list or numbers) with for, use range and enumerate, and build up results in a loop.'),
      learn: [
        { h: B('for على مجموعة', 'for over a collection'),
          p: B('`for item in collection:` يأخذ العناصر واحداً واحداً. يعمل على النصوص (حرفاً حرفاً) والقوائم والملفات (سطراً سطراً) وأي شيء iterable. لا تحتاج إلى عدّاد ولا شرط توقف.', '`for item in collection:` takes the items one by one. It works on strings (character by character), lists, files (line by line) and anything iterable. You need no counter and no stop condition.'),
          ex: 'cities = ["Cairo", "Giza", "Aswan"]\nfor city in cities:\n    print(city, len(city))\nfor ch in "EGP":\n    print(ch, end=" ")', run: 1 },
        { h: B('range للأرقام', 'range for numbers'),
          p: B('`range(5)` = 0 إلى 4، `range(1, 6)` = 1 إلى 5، `range(0, 20, 5)` = 0 و5 و10 و15، `range(10, 0, -1)` تنازلي. النهاية لا تدخل أبداً، مثل التقطيع.', '`range(5)` is 0 to 4, `range(1, 6)` is 1 to 5, `range(0, 20, 5)` is 0, 5, 10 and 15, and `range(10, 0, -1)` counts down. The end is never included, just like slicing.'),
          ex: 'for n in range(1, 6):\n    print(f"Page {n} of 5")\nprint(list(range(0, 20, 5)))\nprint(list(range(5, 0, -1)))', run: 1 },
        { h: B('التجميع وenumerate', 'Accumulating and enumerate'),
          p: B('نمط «المجمّع»: ابدأ بـ `total = 0` قبل اللوب وزده داخله. `enumerate(items, 1)` يعطيك الرقم والعنصر معاً، وهذا أفضل من `range(len(items))`.', 'The accumulator pattern: start with `total = 0` before the loop and add inside it. `enumerate(items, 1)` gives you the number and the item together — better than `range(len(items))`.'),
          ex: 'prices = [120, 85.5, 300, 42]\ntotal = 0\nfor p in prices:\n    total += p\nprint("Total:", total)\nfor i, p in enumerate(prices, 1):\n    print(f"{i}. {p:>7.2f}")', run: 1 }
      ],
      practice: [
        B('اطبع جدول الضرب للرقم 7 من 1 إلى 12 بأعمدة مستقيمة.', 'Print the 7 times table from 1 to 12 in straight columns.'),
        B('عدّ الحروف المتحركة (a e i o u) في جملة إنجليزية بـ for.', 'Count the vowels (a e i o u) in an English sentence with a for loop.'),
        B('من قائمة أسعار، احسب المجموع والمتوسط وأكبر سعر من غير `sum` و`max`.', 'From a list of prices, compute the total, the average and the largest price without `sum` and `max`.'),
        B('اطبع قائمة مهام مرقمة من 1 بـ `enumerate`.', 'Print a numbered task list starting at 1 with `enumerate`.')
      ],
      code: [
        { u: B('أسماء ملفات متسلسلة', 'Sequential file names'), p: 'for month in range(1, 13):\n    print(f"sales_2026-{month:02}.xlsx")', run: 1 },
        { u: B('لوب داخل لوب', 'A loop inside a loop'), p: 'sizes = ["S", "M", "L"]\ncolors = ["black", "white"]\nfor color in colors:\n    for size in sizes:\n        print(f"TSHIRT-{color[:3].upper()}-{size}")', run: 1 }
      ],
      words: [
        { t: 'for loop', m: B('لوب يأخذ عناصر مجموعة واحداً واحداً', 'a loop that takes the items of a collection one by one'), ex: 'for city in cities:' },
        { t: 'iterable', m: B('أي شيء يمكن المرور عليه بـ for', 'anything you can loop over with for'), ex: 'strings, lists, range(), files' },
        { t: 'range()', m: B('سلسلة أرقام من غير أن تكتبها', 'a sequence of numbers without writing them out'), ex: 'range(1, 11)' },
        { t: 'accumulator', m: B('متغير تجمّع فيه نتيجة داخل اللوب', 'a variable that collects a result inside a loop'), ex: 'total += price' },
        { t: 'enumerate()', m: B('تعطيك رقم كل عنصر معه في اللوب', 'gives you each item’s number with it in a loop'), ex: 'for i, x in enumerate(items, 1):' },
        { t: 'nested loop', m: B('لوب داخل لوب', 'a loop inside another loop'), ex: 'for row in rows: for cell in row:' }
      ],
      read: [{ lib: 'Python Tutorial (python.org)', what: B('اقرأ 4.2 for Statements و4.3 The range() Function.', 'Read 4.2 for Statements and 4.3 The range() Function.') }, { lib: 'Google’s Python Class', what: B('في صفحة Python Lists: جزء For and IN.', 'On the Python Lists page: the For and IN part.') }],
      challenge: B('اطبع «تقويم شهر» بسيطاً: 30 يوماً في 5 صفوف كل صف 7 أيام (الصف الأخير أقل)، كل رقم بعرض 3، بلوب داخل لوب أو بـ `%`.', 'Print a simple «month calendar»: 30 days in rows of 7 (the last row shorter), each number 3 characters wide, using a nested loop or `%`.'),
      quiz: [
        { q: B('`list(range(2, 8, 2))`:', '`list(range(2, 8, 2))`:'), o: ['[2, 4, 6]', '[2, 4, 6, 8]', '[2, 8]'], a: 0, why: B('النهاية 8 لا تدخل.', 'The end 8 is not included.') },
        { q: B('أفضل طريقة لأخذ الرقم والعنصر:', 'The best way to get the number and the item:'), o: ['enumerate(items)', 'range(len(items))', 'items.index()'], a: 0, why: B('enumerate أوضح وأسرع.', 'enumerate is clearer and faster.') },
        { q: B('كم مرة يدور `for ch in "abc"`؟', 'How many times does `for ch in "abc"` loop?'), o: ['3', '1', '0'], a: 0, why: B('مرة لكل حرف.', 'Once per character.') }
      ] },

    { title: B('match وبرامج القوايم', 'match and menu programs'),
      goal: B('تستخدم `match` للاختيارات الكثيرة، وتبني برنامجاً بقائمة أوامر يظل يعمل حتى يخرج المستخدم.', 'Use `match` for many choices, and build a menu-driven program that keeps running until the user quits.'),
      learn: [
        { h: B('match/case', 'match/case'),
          p: B('من Python 3.10: `match command:` وبعدها `case "add":` و`case "list":`. `case _:` تلتقط أي شيء آخر. وهي أوضح من سلسلة elif طويلة عندما تقارن القيمة نفسها بعدة اختيارات، ويمكنك الجمع: `case "q" | "quit":`.', 'Since Python 3.10: `match command:` followed by `case "add":` and `case "list":`. `case _:` catches anything else. Clearer than a long elif chain when you compare one value against many choices, and you can combine: `case "q" | "quit":`.'),
          ex: 'for code in [200, 404, 429, 503]:\n    match code:\n        case 200:\n            msg = "OK"\n        case 401 | 403:\n            msg = "check your key"\n        case 429:\n            msg = "slow down and retry"\n        case _ if code >= 500:\n            msg = "server problem, retry later"\n        case _:\n            msg = "see the docs"\n    print(code, msg)', run: 1 },
        { h: B('برنامج بقائمة أوامر', 'A menu-driven program'),
          p: B('`while True:` تعرض القائمة، وتأخذ الاختيار، وتنفّذه بـ match، و`break` عندما يختار الخروج. هذا شكل أي أداة سطر أوامر صغيرة ستصنعها.', '`while True:` shows the menu, reads the choice, runs it with match, and breaks when the user chooses to quit. This is the shape of any small command-line tool you will make.'),
          ex: 'tasks = []\nwhile True:\n    cmd = input("add / list / quit: ").strip().lower()\n    match cmd:\n        case "add":\n            tasks.append(input("Task: "))\n        case "list":\n            for i, t in enumerate(tasks, 1):\n                print(i, t)\n        case "quit" | "q":\n            break\n        case _:\n            print("Unknown command")\nprint("Bye,", len(tasks), "tasks")', run: 1, stdin: 'add\nSend invoices\nadd\nBackup files\nlist\nhelp\nq' },
        { h: B('else في اللوب', 'else on a loop'),
          p: B('`for ... else:` تُنفَّذ الـ else إذا انتهى اللوب **من غير break**. وهي مفيدة في البحث: إذا وجدت فـ break، وإذا لم تجد فالـ else تقول «غير موجود».', 'In `for ... else:` the else runs when the loop ends **without a break**. Useful for searching: break when found, and the else says «not found».'),
          ex: 'orders = ["A-11", "B-27", "C-03"]\nwanted = "B-99"\nfor o in orders:\n    if o == wanted:\n        print("found", o)\n        break\nelse:\n    print(wanted, "not found")', run: 1 }
      ],
      practice: [
        B('حوّل سلسلة elif الخاصة بالدرجات إلى match فيه case بشرط (`case s if s >= 90`).', 'Turn the grade elif chain into a match with guarded cases (`case s if s >= 90`).'),
        B('أضف أمر `done <رقم>` في برنامج المهام ليحذف مهمة من القائمة.', 'Add a `done <number>` command to the task program that removes a task.'),
        B('ابحث عن أول رقم يقبل القسمة على 7 و11 بين 100 و500 بـ for/break/else.', 'Find the first number divisible by 7 and 11 between 100 and 500 with for/break/else.'),
        B('اكتب FizzBuzz من 1 إلى 30 (Fizz للـ 3، Buzz للـ 5، FizzBuzz للاثنين).', 'Write FizzBuzz from 1 to 30 (Fizz for 3, Buzz for 5, FizzBuzz for both).')
      ],
      code: [
        { u: B('FizzBuzz', 'FizzBuzz'), p: 'for n in range(1, 16):\n    if n % 15 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)', run: 1 }
      ],
      words: [
        { t: 'match statement', m: B('يقارن قيمة بأكثر من شكل ويختار أول شكل مطابق', 'compares a value with several patterns and picks the first that fits'), ex: 'match status:' },
        { t: 'case', m: B('اختيار واحد داخل match', 'one choice inside a match'), ex: 'case "quit":' },
        { t: 'wildcard', m: B('الـ _ في case: تلتقط أي شيء', 'the _ in a case: matches anything'), ex: 'case _:' },
        { t: 'guard', m: B('شرط إضافي بجانب case', 'an extra condition next to a case'), ex: 'case n if n > 100:' },
        { t: 'menu loop', m: B('لوب يعرض اختيارات وينفّذ حتى يخرج المستخدم', 'a loop that shows choices and runs them until the user quits'), ex: 'while True: ... match cmd:' },
        { t: 'loop else', m: B('else بعد لوب تُنفَّذ إذا لم يحدث break', 'an else after a loop that runs when there was no break'), ex: 'for ...: ... else: print("not found")' }
      ],
      read: [{ lib: 'Python Tutorial (python.org)', what: B('اقرأ 4.5 else Clauses on Loops و4.7 match Statements.', 'Read 4.5 else Clauses on Loops and 4.7 match Statements.') }, { lib: 'Exercism: Python track', what: B('حل تمرينين من الـ Conditionals والـ Loops.', 'Solve two exercises from Conditionals and Loops.') }],
      challenge: B('أنشئ «ماكينة صرف» بقائمة: رصيد، إيداع، سحب (يرفض إذا كان المبلغ أكبر من الرصيد أو ليس رقماً)، خروج — وفي الآخر يطبع عدد العمليات.', 'Build an «ATM» menu: balance, deposit, withdraw (refuse if more than the balance or not a number), quit — and print the number of operations at the end.'),
      quiz: [
        { q: B('`case _:` معناها:', '`case _:` means:'), o: [B('أي قيمة أخرى', 'any other value'), B('قيمة فارغة', 'an empty value'), B('خطأ', 'an error')], a: 0, why: B('_ هي الـ wildcard.', '_ is the wildcard.') },
        { q: B('متى تُنفَّذ الـ else الخاصة بـ for؟', 'When does a for loop’s else run?'), o: [B('عندما ينتهي اللوب من غير break', 'when the loop ends without a break'), B('دائماً', 'always'), B('عندما يحدث خطأ', 'when there is an error')], a: 0, why: B('break يمنعها.', 'A break skips it.') },
        { q: B('`case 401 | 403:` تلتقط:', '`case 401 | 403:` matches:'), o: [B('401 أو 403', '401 or 403'), B('401 فقط', 'only 401'), B('القسمة', 'a division')], a: 0, why: B('`|` = «أو» داخل case.', '`|` means or inside a case.') }
      ] },

    { title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
      goal: B('تبني برنامجاً كاملاً بقرارات وتكرار، وتجتاز اختبار الأسبوع.', 'Build a complete program with decisions and loops, and pass the weekly test.'),
      review: [
        B('if/elif/else والترتيب من الأضيق إلى الأوسع، والـ indentation.', 'if/elif/else ordered from narrowest to widest, and indentation.'),
        B('and/or/not والـ truthy والـ falsy والشرط في سطر.', 'and/or/not, truthy and falsy, and one-line conditions.'),
        B('while مع break وcontinue والتحقق من المدخلات.', 'while with break and continue, and input validation.'),
        B('for مع range وenumerate ونمط المجمّع واللوب المتداخل.', 'for with range and enumerate, the accumulator pattern and nested loops.'),
        B('match/case وبرامج القوائم وelse في اللوب.', 'match/case, menu programs and else on loops.')
      ],
      project: B('**كاشير المحل** (`cashier.py`): برنامج بقائمة أوامر: `add` يسأل عن اسم المنتج والسعر والكمية (ويرفض الأرقام الخاطئة ويعيد السؤال)، و`list` يطبع السلة كجدول مرقّم، و`remove <رقم>` يحذف منتجاً، و`pay` يطبع الفاتورة (خصم 10% إذا كان الإجمالي فوق 2000، وضريبة 14%) ويخرج، و`quit` يخرج من غير دفع. اجعل الأسعار في متغيرات منفصلة حتى نتعلم القوائم بعمق الأسبوع القادم، أو استخدم list بسيطة بـ append.', '**The shop cashier** (`cashier.py`): a menu program: `add` asks for a product name, price and quantity (rejecting bad numbers and asking again), `list` prints the basket as a numbered table, `remove <number>` removes a product, `pay` prints the invoice (10% off above 2000, and 14% VAT) and exits, and `quit` leaves without paying. Keep it simple with a list and append — we go deep into lists next week.'),
      test: [
        { q: B('ناتج: `x = 7` ثم `if x > 5: print("A")` `elif x > 3: print("B")`', 'Output of `x = 7`, then `if x > 5: print("A")` `elif x > 3: print("B")`'), o: ['A', 'B', B('A وB', 'A and B')], a: 0, why: B('أول شرط True فقط.', 'Only the first True branch.') },
        { q: B('`bool("0")` يعطي:', '`bool("0")` gives:'), o: ['True', 'False', B('خطأ', 'an error')], a: 0, why: B('النص غير الفارغ = truthy حتى لو كان فيه "0".', 'A non-empty string is truthy, even "0".') },
        { q: B('`0 or None or "x"`:', '`0 or None or "x"`:'), o: ['"x"', '0', 'None'], a: 0, why: B('أول قيمة truthy.', 'The first truthy value.') },
        { q: B('`list(range(3))`:', '`list(range(3))`:'), o: ['[0, 1, 2]', '[1, 2, 3]', '[0, 1, 2, 3]'], a: 0, why: B('يبدأ من صفر والنهاية لا تدخل.', 'Starts at 0; the end is excluded.') },
        { q: B('عدد الدورات: `for i in range(2, 10, 3)`', 'How many rounds: `for i in range(2, 10, 3)`'), o: ['3', '8', '4'], a: 0, why: B('2 و5 و8.', '2, 5 and 8.') },
        { q: B('لكي تخرج من `while True` تستخدم:', 'To leave `while True` you use:'), o: ['break', 'continue', 'pass'], a: 0, why: B('break يُخرجك.', 'break leaves.') },
        { q: B('`continue` داخل لوب:', '`continue` inside a loop:'), o: [B('يتخطى بقية الدورة', 'skips the rest of the round'), B('يخرج', 'leaves'), B('يعيد من البداية', 'restarts the loop')], a: 0, why: B('ينتقل إلى الدورة التالية.', 'It goes to the next round.') },
        { q: B('`"VIP" if 300 > 500 else "std"`:', '`"VIP" if 300 > 500 else "std"`:'), o: ['"std"', '"VIP"', 'False'], a: 0, why: B('الشرط False.', 'The condition is False.') },
        { q: B('المسافات الخاطئة في أول السطر تُظهر:', 'Wrong leading spaces raise:'), o: ['IndentationError', 'ValueError', 'IndexError'], a: 0, why: B('خطأ indentation.', 'An indentation error.') },
        { q: B('`for/else`: نُفِّذت الـ else. معنى ذلك:', '`for/else`: the else ran. That means:'), o: [B('لم يحدث break', 'no break happened'), B('حدث break', 'a break happened'), B('اللوب فارغ فقط', 'only that the loop was empty')], a: 0, why: B('else = انتهى من غير break.', 'else = ended without break.') },
        { q: B('أنسب شيء لمقارنة قيمة بـ 6 اختيارات ثابتة:', 'The neatest way to compare one value with 6 fixed choices:'), o: ['match/case', B('6 جمل if منفصلة', '6 separate ifs'), 'while'], a: 0, why: B('match أوضح للاختيارات الكثيرة للقيمة نفسها.', 'match is clearer for many choices on one value.') },
        { q: B('`total` بعد: `total = 0` و`for n in [2, 4, 6]: total += n`', '`total` after `total = 0` and `for n in [2, 4, 6]: total += n`'), o: ['12', '6', '0'], a: 0, why: B('2+4+6.', '2+4+6.') }
      ] }
  ]
};
