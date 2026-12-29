// Python week 2, day 5 — math, exact money with Decimal, rounding, random and secrets, import. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الأرقام بعمق: التقريب والمال والعشوائية', 'Numbers in depth: rounding, money and randomness'),
  goal: B('تقرّب لأعلى ولأسفل، وتحسب المال دون فروق بـ `Decimal`، وتولّد أرقاماً عشوائية، وتعرف متى يكون `random` غير آمن.',
    'Round up and down, calculate money with no differences using `Decimal`, make random numbers, and know when `random` is not safe.'),
  learn: [
    L(B('`import`: أدوات جاهزة في الصندوق', '`import`: ready tools in the box'),
      B('تأتي بايثون بوحدات كثيرة جاهزة لا تُحمَّل إلا حين تطلبها. `import math` في أول الملف، ثم `math.ceil(...)`: اسم الوحدة، ثم نقطة، ثم الدالة. وإذا أردت دالة أو اثنتين: `from math import ceil` ثم `ceil(...)` مباشرة.\n\nمن `math` ستحتاج غالباً: `ceil` للتقريب إلى أعلى، و`floor` إلى أسفل، و`sqrt` للجذر. أما `abs` و`min` و`max` و`round` فمدمجة ولا تحتاج إلى `import`.',
        'Python comes with many ready modules that load only when you ask. Write `import math` at the top of the file, then `math.ceil(...)`: the module name, a dot, the function. When you want one or two functions: `from math import ceil`, then `ceil(...)` directly.\n\nFrom `math` you will mostly need `ceil` to round up, `floor` to round down, and `sqrt` for the square root. `abs`, `min`, `max` and `round` are built in and need no `import`.'),
      `import math

pieces, per_box = 53, 12
print("boxes needed:", math.ceil(pieces / per_box))
print("full boxes:", math.floor(pieces / per_box))
print(math.sqrt(144), abs(-7), max(3, 9, 4))`,
      B('لا تسمِّ ملفك `math.py` أو `random.py`: ستستورد بايثون ملفك أنت بدل الوحدة الجاهزة، فتظهر أخطاء محيرة.', 'Do not name your own file `math.py` or `random.py`: Python will import your file in place of the ready module, and the errors are puzzling.'), { run: 1 }),
    L(B('`round` لها قاعدة قد تفاجئك', '`round` has a rule that may surprise you'),
      B('حين يقع الرقم في المنتصف تماماً تقرّب بايثون إلى **الزوجي** الأقرب: `round(2.5)` تعطي 2، و`round(3.5)` تعطي 4. تسمى هذه القاعدة تقريب المصرفيين، وفائدتها ألا تميل المجاميع الكبيرة إلى جهة واحدة.\n\nوهناك سبب آخر للمفاجأة: `round(2.675, 2)` تعطي 2.67، لأن 2.675 مخزنة أصغر من ذلك بقليل جداً. فإذا كان المطلوب التقريب المدرسي في فواتير فاستعمل `Decimal` من الدرس التالي.',
        'When a number is exactly in the middle, Python rounds to the nearest **even** number: `round(2.5)` gives 2 and `round(3.5)` gives 4. The rule is called banker’s rounding, and it keeps large sums from leaning to one side.\n\nThere is another reason for surprises: `round(2.675, 2)` gives 2.67, because 2.675 is stored as a tiny bit less. When invoices need the rounding you learned at school, use `Decimal` from the next lesson.'),
      `print(round(2.5), round(3.5))
print(round(2.675, 2))
print(round(1234.56, -2))   # to hundreds`, null, { run: 1 }),
    L(B('المال بـ `Decimal`', 'Money with `Decimal`'),
      B('`Decimal` يحفظ الرقم كما تكتبه على الورق. وله ثلاث قواعد:\n\n1. أنشئه من **نص**: `Decimal("19.99")`. لو أعطيته `19.99` دون تنصيص ورث خطأ الـ float.\n2. لا تخلطه مع `float` في عملية واحدة، وإلا ظهر `TypeError`. أما الأرقام الصحيحة فمسموحة.\n3. قرّب في النهاية بـ `quantize` مع القاعدة التي تريدها: `ROUND_HALF_UP` هي التقريب المدرسي.\n\nومتى تحتاجه؟ في الفواتير والضرائب والمحاسبة. أما المتوسطات والقياسات فيكفيها `float`.',
        '`Decimal` keeps a number the way you write it on paper. It has three rules:\n\n1. Make it from **text**: `Decimal("19.99")`. If you give it `19.99` without quotes, it inherits the float’s error.\n2. Do not mix it with a `float` in one operation, or you get a `TypeError`. Whole numbers are allowed.\n3. Round at the end with `quantize` and the rule you want: `ROUND_HALF_UP` is the school rounding.\n\nWhen do you need it? For invoices, taxes and accounting. For averages and measurements `float` is enough.'),
      `from decimal import Decimal, ROUND_HALF_UP

print(0.1 * 3, Decimal("0.1") * 3)
print(Decimal(0.1))              # made from a float: the hidden error shows

CENT = Decimal("0.01")
price = Decimal("2.675")
print(price.quantize(CENT, rounding=ROUND_HALF_UP))`,
      B('`Decimal(0.1)` لا تعطي خطأ، بل رقماً طويلاً غريباً. إذا رأيت مثله فابحث عن `Decimal` أُنشئ من غير تنصيص.', '`Decimal(0.1)` gives no error, only a long strange number. When you see one like it, look for a `Decimal` made without quotes.'), { run: 1 }),
    L(B('الأقساط: أين يذهب الفرق؟', 'Instalments: where does the difference go?'),
      B('قسّم 100 على 3 فيكون القسط 33.33، ومجموع الثلاثة 99.99: ضاعت هللة. القاعدة في العمل: احسب كل قسط بالتقريب إلى **أسفل**، ثم أضف الباقي إلى قسط واحد. هكذا يساوي المجموع المبلغ الأصلي دائماً.\n\nوطريقة أبسط يستعملها كثير من الأنظمة: احفظ المال بأصغر وحدة رقماً صحيحاً (10000 هللة)، واقسم بـ `//` و`%`.',
        'Divide 100 by 3 and each payment is 33.33, and the three add up to 99.99: one cent is lost. The rule at work: round each payment **down**, then add what is left to one of them. That way the sum always equals the original amount.\n\nA simpler way that many systems use: keep money in its smallest unit as a whole number (10000 cents), and divide with `//` and `%`.'),
      `total_cents = 10000      # 100.00
months = 3
base = total_cents // months
left = total_cents % months
first = base + left
print(f"first: {first / 100:.2f}, others: {base / 100:.2f}")
print(first + base * (months - 1) == total_cents)`, null, { run: 1 }),
    L(B('أرقام عشوائية، وأرقام سرية', 'Random numbers, and secret ones'),
      B('من وحدة `random`: `randint(1, 6)` رقم من 1 إلى 6 والطرفان داخلان، و`choice(items)` عنصر عشوائي، و`sample(items, 3)` ثلاثة دون تكرار، و`shuffle(items)` تخلط القائمة نفسها. وإذا كتبت `random.seed(7)` أولاً تكررت النتائج نفسها في كل تشغيل، وهذا مفيد للتجربة.\n\nلكن `random` **غير آمنة** لكلمات المرور ورموز التحقق، لأن نتائجها يمكن توقعها. لهذا الغرض استعمل وحدة `secrets`.',
        'From the module `random`: `randint(1, 6)` is a number from 1 to 6 with both ends included, `choice(items)` a random item, `sample(items, 3)` three without repeats, and `shuffle(items)` mixes the list itself. If you write `random.seed(7)` first, the same results come back on every run, which is useful for testing.\n\n`random` is **not safe** for passwords and verification codes, because its results can be predicted. For those use the module `secrets`.'),
      `import random
import secrets

random.seed(7)
print(random.randint(1, 6), random.choice(["Sara", "Omar", "Mona"]))
print(random.sample(range(1, 50), 5))

code = f"{secrets.randbelow(1000000):06}"
print(len(code), code.isdigit())
print(len(secrets.token_urlsafe(16)) > 16)`, null, { run: 1 })
  ],
  practice: [
    P('عندك 250 طالباً والحافلة تسع 45. كم حافلة تحتاج؟ احسبها بـ `math.ceil`.', 'You have 250 students and a bus holds 45. How many buses do you need? Work it out with `math.ceil`.',
      'التقريب العادي `round` يعطي 6 هنا أيضاً، لكن جرّب 230 طالباً: `round` تعطي 5 وتترك طلاباً دون مقاعد.', 'Plain `round` also gives 6 here, but try 230 students: `round` gives 5 and leaves students without seats.', '6'),
    P('اطبع `round(0.5)` و`round(1.5)` و`round(2.5)` و`round(3.5)`. ما القاعدة؟', 'Print `round(0.5)`, `round(1.5)`, `round(2.5)` and `round(3.5)`. What is the rule?',
      'النواتج كلها زوجية.', 'All the results are even.', '0\n2\n2\n4'),
    P('اجمع بـ `float`: `0.1 + 0.2 + 0.3`، ثم أعد الجمع نفسه بـ `Decimal` من نصوص.', 'Add with floats: `0.1 + 0.2 + 0.3`. Then do the same with `Decimal` made from texts.',
      'الأول `0.6000000000000001`، والثاني `0.6`.', 'The first is `0.6000000000000001`, the second `0.6`.', '0.6000000000000001\n0.6'),
    P('احسب ضريبة 15% على 33.50 بـ `Decimal` وقرّبها مدرسياً إلى رقمين.', 'Work out 15% tax on 33.50 with `Decimal` and round it the school way to two decimals.',
      'الناتج قبل التقريب 5.0250.', 'Before rounding the result is 5.0250.', '5.03'),
    P('قسّم 1000.00 على 7 أقساط دون أن تضيع هللة، واطبع القسط الأول والبقية وتأكد من المجموع.', 'Split 1000.00 into 7 payments without losing a cent. Print the first payment and the others, and check the sum.',
      'المجموع يساوي 1000.00 تماماً.', 'The sum is exactly 1000.00.', '142.90 142.85'),
    P('اكتب سحباً على جائزة: خمسة أسماء، واختر فائزين مختلفين بـ `random.sample`. شغّله ثلاث مرات، ثم أضف `random.seed(1)` وشغّله ثلاث مرات أخرى.', 'Write a prize draw: five names, and pick two different winners with `random.sample`. Run it three times, then add `random.seed(1)` and run it three more times.',
      'دون `seed` تتغير الأسماء، ومعها تتكرر نفسها. لا تستعمل `seed` في سحب حقيقي.', 'Without `seed` the names change; with it they repeat. Never use `seed` in a real draw.')
  ],
  drills: [
    D(B('احسب `boxes`: عدد الصناديق اللازمة لشحن **كل** القطع، حتى لو لم يمتلئ الأخير.', 'Work out `boxes`: how many boxes are needed to ship **all** the pieces, even when the last one is not full.'),
      'pieces = 125\nper_box = 12\nboxes = pieces // per_box\n', { test: 'assert boxes == 11, "125 pieces in boxes of 12 need 11 boxes"\nassert type(boxes) is int' },
      [B('القسمة 10.4، والصندوق الناقص يُحسب صندوقاً.', 'The division is 10.4, and a part-full box still counts as a box.'), B('`import math` ثم `math.ceil(pieces / per_box)`.', '`import math`, then `math.ceil(pieces / per_box)`.')],
      'import math\npieces = 125\nper_box = 12\nboxes = math.ceil(pieces / per_box)\n'),
    D(B('احسب `total` بـ `Decimal`: السعر `19.99` في 3، ثم زد 15%، ثم قرّب بـ `ROUND_HALF_UP` إلى رقمين. الناتج `68.97`.', 'Work out `total` with `Decimal`: the price `19.99` times 3, plus 15%, rounded with `ROUND_HALF_UP` to two decimals. The result is `68.97`.'),
      'from decimal import Decimal, ROUND_HALF_UP\nprice = Decimal("19.99")\nqty = 3\ntotal = price * qty\nprint(total)\n', { test: 'assert total == Decimal("68.97") and isinstance(total, Decimal), "total should be Decimal 68.97"' },
      [B('النسبة أيضاً `Decimal` من نص: `Decimal("1.15")`.', 'The rate is a `Decimal` from text too: `Decimal("1.15")`.'), B('`.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)`', '`.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)`')],
      'from decimal import Decimal, ROUND_HALF_UP\nprice = Decimal("19.99")\nqty = 3\ntotal = (price * qty * Decimal("1.15")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)\nprint(total)\n'),
    D(B('هذا البرنامج يتوقف بخطأ `TypeError` لأنه يخلط نوعين. أصلحه ليطبع `11.50`.', 'This program stops with a `TypeError` because it mixes two types. Repair it to print `11.50`.'),
      'from decimal import Decimal\namount = Decimal("10.00")\nprint(amount * 1.15)\n', { out: '11.50' },
      [B('`1.15` هنا `float`.', '`1.15` here is a `float`.'), B('اجعله `Decimal("1.15")` ثم قرّب بـ `quantize(Decimal("0.01"))`.', 'Make it `Decimal("1.15")`, then round with `quantize(Decimal("0.01"))`.')],
      'from decimal import Decimal\namount = Decimal("10.00")\nprint((amount * Decimal("1.15")).quantize(Decimal("0.01")))\n'),
    D(B('قسّم `total_cents` على `months` أقساطاً صحيحة، والباقي كله على القسط الأول. احفظ `first` و`other`.', 'Split `total_cents` over `months` into whole payments, with all of the remainder on the first one. Store `first` and `other`.'),
      'total_cents = 100000\nmonths = 7\nfirst = 0\nother = 0\n', { test: 'assert first + other * (months - 1) == total_cents, "the payments do not add up"\nassert other == total_cents // months, "other is not right"' },
      [B('القسط العادي `total_cents // months`.', 'The normal payment is `total_cents // months`.'), B('الأول يزيد بالباقي: `other + total_cents % months`.', 'The first one gets the remainder too: `other + total_cents % months`.')],
      'total_cents = 100000\nmonths = 7\nother = total_cents // months\nfirst = other + total_cents % months\n'),
    D(B('ولّد رمز تحقق آمناً من ستة أرقام في `code` (نص)، يبقى ستة أرقام حتى لو بدأ بأصفار.', 'Make a safe verification code of six digits in `code` (text) that stays six digits even when it starts with zeros.'),
      'import random\ncode = str(random.randint(0, 999999))\n', { test: 'assert "secrets" in globals() or "randbelow" in globals(), "use the secrets module, not random"\nassert isinstance(code, str) and len(code) == 6 and code.isdigit(), "code should be 6 digits"' },
      [B('الوحدة الآمنة `secrets`، وفيها `randbelow(1000000)`.', 'The safe module is `secrets`, with `randbelow(1000000)`.'), B('املأ بالأصفار: `f"{...:06}"`.', 'Fill with zeros: `f"{...:06}"`.')],
      'import secrets\ncode = f"{secrets.randbelow(1000000):06}"\n')
  ],
  code: [
    C(B('فاتورة بـ `Decimal` دون فروق', 'An invoice with `Decimal` and no differences'),
      `from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")
VAT_RATE = Decimal("0.15")

subtotal = Decimal("149.50") * 2 + Decimal("25.25") * 10
vat = (subtotal * VAT_RATE).quantize(CENT, rounding=ROUND_HALF_UP)
print(f"Subtotal: {subtotal:>10,.2f}")
print(f"VAT:      {vat:>10,.2f}")
print(f"Total:    {subtotal + vat:>10,.2f}")`),
    C(B('سحب عادل بين أسماء', 'A fair draw between names'),
      `import secrets

names = ["Sara", "Omar", "Mona", "Ali", "Laila"]
winner = secrets.choice(names)
print(winner in names)`)
  ],
  words: [
    W('module', 'ملف فيه دوال جاهزة تستورده وتستعمله', 'a file of ready functions that you import and use', 'math, random, decimal'),
    W('import', 'الأمر الذي يحمّل وحدة لتستعملها في ملفك', 'the statement that loads a module for use in your file', 'import math'),
    W('Decimal', 'نوع للأرقام العشرية الدقيقة، يناسب المال', 'a type for exact decimal numbers, right for money', 'Decimal("19.99")'),
    W('rounding mode', 'القاعدة التي تحدد مصير الرقم الواقع في المنتصف', 'the rule that decides what happens to a number in the middle', 'ROUND_HALF_UP'),
    W("banker's rounding", 'تقريب المنتصف إلى الرقم الزوجي الأقرب', 'rounding a middle value to the nearest even number', 'round(2.5) is 2'),
    W('random seed', 'رقم بداية يجعل النتائج العشوائية تتكرر نفسها', 'a starting number that makes random results repeat', 'random.seed(7)'),
    W('secrets', 'وحدة للأرقام والرموز السرية التي لا يمكن توقعها', 'a module for secret numbers and codes that cannot be predicted', 'secrets.randbelow(1000000)')
  ],
  read: [
    R('decimal: Quick-start Tutorial', 'https://docs.python.org/3/library/decimal.html#quick-start-tutorial', 'البداية السريعة فقط: الإنشاء من نص، و`quantize`.', 'Only the quick start: making one from text, and `quantize`.'),
    R('random: Pseudo-random numbers', 'https://docs.python.org/3/library/random.html', 'اقرأ التحذير في أول الصفحة عن الأمان، ثم `choice` و`sample`.', 'Read the warning about security near the top, then `choice` and `sample`.')
  ],
  challenge: B('اكتب `installments.py`: مبلغ وعدد أشهر، ويطبع جدولاً بكل قسط والمتبقي بعده بـ `Decimal`، حتى يصل المتبقي إلى `0.00` بالضبط. جرّب 999.99 على 7.',
    'Write `installments.py`: an amount and a number of months. It prints a table of every payment and what is left after it, using `Decimal`, until exactly `0.00` is left. Try 999.99 over 7.'),
  quiz: [
    T(B('ما ناتج `round(4.5)` في بايثون؟', 'What does `round(4.5)` give in Python?'), '4', B('الرقم في المنتصف تماماً، فيُقرّب إلى الزوجي الأقرب، وهو 4 وليس 5.', 'The number is exactly in the middle, so it goes to the nearest even number, which is 4 and not 5.'), null, 'print(round(4.5))'),
    T(B('بعد `import math`، ما ناتج `math.ceil(7.1)`؟', 'After `import math`, what does `math.ceil(7.1)` give?'), '8', B('`ceil` ترفع إلى الرقم الصحيح التالي مهما كان الكسر صغيراً.', '`ceil` goes up to the next whole number, however small the fraction is.'), null, 'import math\nprint(math.ceil(7.1))'),
    Q(B('ما الطريقة الصحيحة لإنشاء `Decimal`؟', 'What is the right way to make a `Decimal`?'), ['Decimal("0.1")', 'Decimal(0.1)', 'Decimal[0.1]', 'decimal("0.1")'], B('من نص ليبقى الرقم كما كتبته. من `float` ينتقل إليه الخطأ المخفي.', 'From text, so the number stays as you wrote it. From a `float` the hidden error comes along.')),
    Q(B('ماذا يعطي `Decimal("10") * 1.5`؟', 'What does `Decimal("10") * 1.5` give?'), ['TypeError', '15.0', '15', 'ValueError'], B('الخلط بين `Decimal` و`float` ممنوع حتى لا يدخل الخطأ إلى حساب دقيق.', 'Mixing `Decimal` with `float` is not allowed, so the error cannot slip into an exact calculation.'), 'from decimal import Decimal\nDecimal("10") * 1.5'),
    Q(B('أيهما يصلح لرمز تحقق يُرسل برسالة؟', 'Which one suits a verification code sent in a message?'), ['secrets.randbelow(1000000)', 'random.randint(0, 999999)', 'random.seed(999999)', 'round(999999 * 0.5)'], B('أرقام `random` يمكن توقعها لمن يرى عدداً كافياً منها، و`secrets` صُممت للأسرار.', 'Numbers from `random` can be predicted by someone who sees enough of them; `secrets` was made for secrets.')),
    Q(B('ما فائدة `random.seed(7)`؟', 'What is `random.seed(7)` for?'), [B('تكرار النتائج نفسها في كل تشغيل', 'Getting the same results on every run'), B('جعل الأرقام أكثر عشوائية', 'Making the numbers more random'), B('منع تكرار أي رقم في النتائج', 'Stopping any number from repeating'), B('تحديد أكبر رقم ممكن بسبعة', 'Setting seven as the largest number')], B('بذرة ثابتة تعني سلسلة ثابتة. هذا مفيد حين تختبر برنامجك وتريد مقارنة النتائج.', 'A fixed seed means a fixed series. It helps when you test a program and want to compare results.')),
    Q(B('`random.randint(1, 3)` قد تعطي:', '`random.randint(1, 3)` may give:'), [B('1 أو 2 أو 3', '1, 2 or 3'), B('1 أو 2 فقط', 'only 1 or 2'), B('0 أو 1 أو 2', '0, 1 or 2'), B('أي كسر بينهما', 'any fraction between')], B('الطرفان داخلان في `randint`، وهذا يخالف التقطيع الذي لا تدخل فيه النهاية.', 'Both ends are included in `randint`, unlike slicing, where the stop is not included.')),
    Q(B('سمّيت ملفك `random.py` وكتبت فيه `import random`. ما الذي يحدث؟', 'You named your file `random.py` and wrote `import random` in it. What happens?'), [B('تستورد بايثون ملفك بدل الوحدة', 'Python imports your file, not the module'), B('تستورد الاثنين معاً دون مشكلة', 'It imports both with no problem'), B('يرفض النظام حفظ الملف بهذا الاسم', 'The system refuses that file name'), B('تعمل الوحدة لكن ببطء شديد', 'The module works, but very slowly')], B('تبحث بايثون في مجلدك أولاً. غيّر اسم الملف إلى شيء يصف عمله، مثل `prize_draw.py`.', 'Python looks in your folder first. Rename the file to something that says what it does, such as `prize_draw.py`.')),
    Q(B('100 ريال على 3 أقساط من 33.33. ما الصواب؟', '100 riyals over 3 payments of 33.33. What is right?'), [B('أضف 0.01 إلى أحد الأقساط', 'Add 0.01 to one of the payments'), B('اترك الفرق لأنه صغير', 'Leave the difference, it is small'), B('ارفع كل الأقساط إلى 34', 'Raise every payment to 34'), B('استعمل `round(33.33, 1)`', 'Use `round(33.33, 1)`')], B('مجموع الأقساط يجب أن يساوي المبلغ. والفرق الصغير يتكرر مع آلاف العملاء فيظهر في الحسابات.', 'The payments must add up to the amount. A small difference, repeated over thousands of customers, shows in the accounts.'))
  ]
};
