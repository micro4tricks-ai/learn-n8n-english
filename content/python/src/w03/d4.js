// Python week 3, day 4 — for, range, enumerate, zip, accumulating, nested loops. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('`for` و`range`: لكل عنصر', '`for` and `range`: for each item'),
  goal: B('تمر على كل عنصر في مجموعة، وتولّد أرقاماً بـ `range`، وتبني نتيجة أثناء المرور، وتختار بين `for` و`while`.',
    'Go through every item of a collection, make numbers with `range`, build a result on the way, and choose between `for` and `while`.'),
  learn: [
    L(B('`for`: خذ العناصر واحداً واحداً', '`for`: take the items one by one'),
      B('`for city in cities:` تعني: خذ أول عنصر وسمّه `city` ونفّذ الكتلة، ثم الثاني، حتى تنتهي العناصر. لا عدّاد ولا شرط توقف، فلا يمكن أن تعلق.\n\nتعمل على أي شيء يمكن المرور عليه: القائمة، والنص حرفاً حرفاً، والملف سطراً سطراً. وعادة نسمي المجموعة بالجمع والعنصر بالمفرد: `for order in orders`.',
        '`for city in cities:` means: take the first item, call it `city`, run the block, then the second, until the items are finished. There is no counter and no stop condition, so it cannot get stuck.\n\nIt works on anything you can go through: a list, a text character by character, a file line by line. By habit the collection is plural and the item singular: `for order in orders`.'),
      `cities = ["Riyadh", "Jeddah", "Abha"]
for city in cities:
    print(city, len(city))

vowels = 0
for letter in "automation":
    if letter in "aeiou":
        vowels += 1
print("vowels:", vowels)`,
      B('لا تحذف من القائمة وأنت تمر عليها: تتحرك العناصر فتتجاوز بعضها. اصنع قائمة جديدة بما تريد إبقاءه.', 'Do not remove from a list while you go through it: the items move and some are skipped. Make a new list of what you want to keep.'), { run: 1 }),
    L(B('`range`: أرقام عند الطلب', '`range`: numbers on demand'),
      B('| الكتابة | الأرقام |\n|---|---|\n| `range(5)` | 0 1 2 3 4 |\n| `range(1, 6)` | 1 2 3 4 5 |\n| `range(0, 20, 5)` | 0 5 10 15 |\n| `range(5, 0, -1)` | 5 4 3 2 1 |\n\nالنهاية غير داخلة، مثل التقطيع تماماً. و`range(5)` تكرر خمس مرات. إذا كنت لا تحتاج إلى الرقم نفسه فسمّه `_`: `for _ in range(3):`.',
        '| You write | The numbers |\n|---|---|\n| `range(5)` | 0 1 2 3 4 |\n| `range(1, 6)` | 1 2 3 4 5 |\n| `range(0, 20, 5)` | 0 5 10 15 |\n| `range(5, 0, -1)` | 5 4 3 2 1 |\n\nThe end is not included, exactly as in slicing. `range(5)` repeats five times. When you do not need the number itself, call it `_`: `for _ in range(3):`.'),
      `for page in range(1, 4):
    print(f"Page {page} of 3")
print(list(range(0, 20, 5)))
print(list(range(5, 0, -1)))
for _ in range(3):
    print("*", end="")
print()`,
      B('`print(range(5))` تطبع `range(0, 5)` وليس الأرقام. ضعها داخل `list()` لتراها.', '`print(range(5))` prints `range(0, 5)` and not the numbers. Put it inside `list()` to see them.'), { run: 1 }),
    L(B('ابنِ النتيجة أثناء المرور', 'Build the result as you go'),
      B('نمط واحد يحل أكثر المسائل: **ابدأ فارغاً قبل الحلقة، وزِد داخلها، واستعمل الناتج بعدها**.\n\n- مجموع: يبدأ بـ `0` وتزيد بـ `+=`.\n- عدد ما يحقق شرطاً: يبدأ بـ `0` وتزيد واحداً داخل `if`.\n- أكبر قيمة: تبدأ بأول عنصر وتستبدلها إذا وجدت أكبر.\n- قائمة مختارة: تبدأ بـ `[]` وتضيف بـ `append`.',
        'One pattern solves most problems: **start empty before the loop, add inside it, use the result after it**.\n\n- A sum: start at `0` and add with `+=`.\n- How many meet a condition: start at `0` and add one inside an `if`.\n- The largest value: start with the first item and replace it when you find a larger one.\n- A chosen list: start with `[]` and add with `append`.'),
      `orders = [120, 2400, 85.5, 1300, 60]
total, big_count, largest, small = 0, 0, orders[0], []
for amount in orders:
    total += amount
    if amount >= 1000:
        big_count += 1
    if amount > largest:
        largest = amount
    if amount < 100:
        small.append(amount)
print(total, big_count, largest, small)`, null, { run: 1 }),
    L(B('الرقم مع العنصر، وقائمتان معاً', 'The number with the item, and two lists together'),
      B('`enumerate(items, 1)` تعطيك رقماً متسلسلاً مع كل عنصر. وهي أفضل من `range(len(items))` التي ستراها عند من جاء من لغات أخرى.\n\nو`zip(names, prices)` تمشي على قائمتين جنباً إلى جنب. إذا اختلف الطول توقفت عند الأقصر **دون أن تخبرك**، فتضيع بيانات. أضف `strict=True` لتحصل على خطأ واضح بدلاً من ذلك.',
        '`enumerate(items, 1)` gives you a running number with each item. It is better than `range(len(items))`, which you will see from people who come from other languages.\n\n`zip(names, prices)` walks two lists side by side. When the lengths differ it stops at the shorter one **without telling you**, and data are lost. Add `strict=True` to get a clear error in its place.'),
      `names = ["Notebook", "Backpack", "Pen"]
prices = [45, 650, 7.5]
for i, name in enumerate(names, 1):
    print(f"{i}. {name}")
for name, price in zip(names, prices, strict=True):
    print(f"{name:<10}{price:>8.2f}")
print(list(zip(names, [1, 2])))      # Pen is lost, and nothing says so`, null, { run: 1 }),
    L(B('حلقة داخل حلقة، و`for` أم `while`؟', 'A loop inside a loop, and `for` or `while`?'),
      B('في الحلقة المتداخلة تدور الداخلية دورتها **كاملة** في كل دورة من الخارجية. مجموعة من 10 مع مجموعة من 10 تعطي 100 دورة، ومع 1000 في 1000 مليون دورة. فانتبه إلى الأعداد.\n\nأيهما تختار؟ `for` حين تعرف العناصر أو العدد، وهذا في أغلب العمل. و`while` حين تنتظر حدثاً لا تعرف متى يأتي: إجابة سليمة، أو رصيد يصل إلى هدف.',
        'In nested loops the inner one goes through its **whole** run in each round of the outer one. Ten by ten is 100 rounds, and 1000 by 1000 is a million. Keep an eye on the numbers.\n\nWhich do you choose? `for` when you know the items or the count, which is most of the work. `while` when you wait for an event and do not know when it will come: a valid answer, or a balance reaching its goal.'),
      `for row in range(1, 4):
    for col in range(1, 6):
        print(f"{row * col:>4}", end="")
    print()          # end of the row

for size in ["S", "M"]:
    for colour in ["red", "blue"]:
        print(f"TSH-{size}-{colour}")`,
      B('انتبه إلى إزاحة `print()` الفارغة: هي في الحلقة الخارجية، فتعمل مرة بعد كل صف.', 'Mind the indentation of the empty `print()`: it belongs to the outer loop, so it runs once after each row.'), { run: 1 })
  ],
  practice: [
    P('اطبع جدول ضرب 7 من 1 إلى 10 بالشكل `7 x 3 = 21`.', 'Print the 7 times table from 1 to 10, like `7 x 3 = 21`.', 'عشرة أسطر، وآخرها `7 x 10 = 70`.', 'Ten lines; the last is `7 x 10 = 70`.'),
    P('من القائمة `[5, 12, 7, 20, 3]` احسب بحلقة: المجموع، والأكبر، وعدد الأرقام الزوجية. لا تستعمل `sum` و`max` هذه المرة.', 'From the list `[5, 12, 7, 20, 3]` work out with a loop the sum, the largest and how many are even. Do not use `sum` and `max` this time.', 'بعدها قارن بـ `sum(...)` و`max(...)`. استعملهما في عملك، وافهم ما بداخلهما.', 'Then compare with `sum(...)` and `max(...)`. Use them at work, and know what is inside them.', '47 20 2'),
    P('ولّد أسماء ملفات تقارير السنة: `report-2026-01.xlsx` حتى `12`.', 'Make the names of a year of reports: `report-2026-01.xlsx` up to `12`.', 'اثنا عشر سطراً، والشهر برقمين دائماً: `{m:02}`.', 'Twelve lines, with the month always in two digits: `{m:02}`.'),
    P('عندك قائمة أسماء وقائمة أقسام بالطول نفسه. اطبع قائمة مرقمة: `1. Sara - Finance`.', 'You have a list of names and a list of departments of the same length. Print a numbered list: `1. Sara - Finance`.', 'اجمع الاثنين: `enumerate(zip(names, teams), 1)`، والأسماء `i, (name, team)`.', 'Put the two together: `enumerate(zip(names, teams), 1)`, with the names `i, (name, team)`.'),
    P('احذف عنصراً من قائمة الأقسام وشغّل البرنامج: من الذي اختفى؟ ثم أضف `strict=True`.', 'Remove one item from the list of departments and run the program: who disappeared? Then add `strict=True`.', 'أولاً يختفي آخر اسم بصمت، ثم `ValueError: zip() argument 2 is shorter than argument 1`.', 'First the last name disappears in silence, then `ValueError: zip() argument 2 is shorter than argument 1`.'),
    P('اطبع مثلثاً من النجوم بخمسة أسطر، مرة بحلقة واحدة وضرب النص، ومرة بحلقتين.', 'Print a triangle of stars in five lines, once with one loop and text repeating, and once with two loops.', 'الناتج نفسه. الأولى أقصر وأوضح.', 'The same result. The first is shorter and clearer.', '*\n**\n***\n****\n*****')
  ],
  drills: [
    D(B('احفظ في `total` مجموع المبالغ التي تساوي 100 أو أكثر فقط، وفي `count` عددها.', 'Store in `total` the sum of only the amounts of 100 or more, and in `count` how many there are.'),
      'amounts = [40, 100, 250, 99, 310]\ntotal = 0\ncount = 0\n', { test: 'assert total == 660, "the sum is not right: " + str(total)\nassert count == 3, "count should be 3"' },
      [B('الشرط داخل الحلقة، والجمع والعدّ داخل الشرط.', 'The condition goes inside the loop; adding and counting go inside the condition.'), B('إزاحتان: ثمانية مسافات لسطري الجمع والعدّ.', 'Two levels: eight spaces for the adding and counting lines.')],
      'amounts = [40, 100, 250, 99, 310]\ntotal = 0\ncount = 0\nfor a in amounts:\n    if a >= 100:\n        total += a\n        count += 1\n'),
    D(B('اطبع بـ `range` الأرقام `10 8 6 4 2` في سطر واحد بينها مسافات.', 'With `range`, print the numbers `10 8 6 4 2` on one line with spaces between them.'),
      'for n in range(10):\n    print(n, end=" ")\n', { out: '10 8 6 4 2' },
      [B('ثلاثة أرقام: البداية، والنهاية غير الداخلة، والخطوة السالبة.', 'Three numbers: the start, the end that is not included, and a negative step.'), B('`range(10, 0, -2)`', '`range(10, 0, -2)`')],
      'for n in range(10, 0, -2):\n    print(n, end=" ")\n'),
    D(B('المتغير `total` يخرج 60 بدل 100. أصلح مكان سطر واحد.', '`total` comes out as 60 in place of 100. Repair the place of one line.'),
      'prices = [10, 30, 60]\nfor p in prices:\n    total = 0\n    total += p\n', { test: 'assert total == 100, "total is " + str(total)' },
      [B('كم مرة يعمل السطر `total = 0`؟', 'How many times does the line `total = 0` run?'), B('انقله إلى ما قبل `for`.', 'Move it before the `for`.')],
      'prices = [10, 30, 60]\ntotal = 0\nfor p in prices:\n    total += p\n'),
    D(B('اطبع قائمة مرقمة من القائمتين: `1. Pen 7.50` ثم `2. Bag 650.00`.', 'Print a numbered list from the two lists: `1. Pen 7.50`, then `2. Bag 650.00`.'),
      'items = ["Pen", "Bag"]\nprices = [7.5, 650]\nfor item in items:\n    print(item)\n', { out: '1. Pen 7.50\n2. Bag 650.00' },
      [B('تحتاج إلى الرقم والاسم والسعر معاً.', 'You need the number, the name and the price together.'), B('`for i, (item, price) in enumerate(zip(items, prices), 1):`', '`for i, (item, price) in enumerate(zip(items, prices), 1):`')],
      'items = ["Pen", "Bag"]\nprices = [7.5, 650]\nfor i, (item, price) in enumerate(zip(items, prices), 1):\n    print(f"{i}. {item} {price:.2f}")\n'),
    D(B('أنشئ في `codes` كل الأكواد من المقاسات والألوان بهذا الترتيب: `S-red` ثم `S-blue` ثم `M-red` ثم `M-blue`.', 'Make in `codes` every code from the sizes and colours, in this order: `S-red`, `S-blue`, `M-red`, `M-blue`.'),
      'sizes = ["S", "M"]\ncolours = ["red", "blue"]\ncodes = []\n', { test: 'assert codes == ["S-red", "S-blue", "M-red", "M-blue"], "got: " + str(codes)' },
      [B('المقاس يتغير ببطء، فهو في الحلقة الخارجية.', 'The size changes slowly, so it is in the outer loop.'), B('داخل الاثنتين: `codes.append(f"{size}-{colour}")`.', 'Inside both: `codes.append(f"{size}-{colour}")`.')],
      'sizes = ["S", "M"]\ncolours = ["red", "blue"]\ncodes = []\nfor size in sizes:\n    for colour in colours:\n        codes.append(f"{size}-{colour}")\n')
  ],
  code: [
    C(B('ملخص مبيعات من قائمتين', 'A sales summary from two lists'),
      `branches = ["Riyadh", "Jeddah", "Dammam"]
sales = [48250, 31900, 12780]
total = 0
best, best_amount = "", 0
for branch, amount in zip(branches, sales, strict=True):
    total += amount
    if amount > best_amount:
        best, best_amount = branch, amount
for i, (branch, amount) in enumerate(zip(branches, sales), 1):
    print(f"{i}. {branch:<8}{amount:>10,}{amount / total:>8.1%}")
print("Best:", best)`),
    C(B('أسماء ملفات متسلسلة لشهر كامل', 'Sequential file names for a whole month'),
      `for week in range(1, 5):
    for kind in ("sales", "stock"):
        print(f"2026-12_week{week}_{kind}.csv")`)
  ],
  words: [
    W('for loop', 'حلقة تمر على عناصر مجموعة واحداً واحداً', 'a loop that goes through the items of a collection one by one', 'for city in cities:'),
    W('iterable', 'كل ما يمكن المرور على عناصره بـ `for`', 'anything whose items `for` can go through', 'a list, a string, a file'),
    W('range()', 'دالة تعطي أرقاماً متسلسلة، والنهاية غير داخلة', 'a function that gives numbers in a row, the end not included', 'range(1, 6)'),
    W('accumulator', 'متغير يبدأ فارغاً ويكبر داخل الحلقة', 'a variable that starts empty and grows inside the loop', 'total = 0'),
    W('enumerate()', 'دالة تعطي الرقم والعنصر معاً', 'a function that gives the number and the item together', 'enumerate(items, 1)'),
    W('zip', 'دالة تمشي على قائمتين أو أكثر جنباً إلى جنب', 'a function that walks two lists or more side by side', 'zip(names, prices)'),
    W('nested loop', 'حلقة داخل كتلة حلقة أخرى', 'a loop inside the block of another loop', 'rows and columns')
  ],
  read: [
    R('Python Tutorial: for and range', 'https://docs.python.org/3/tutorial/controlflow.html#for-statements', 'الأجزاء 4.2 و4.3 و4.4، ثم 4.5 عن `else` مع الحلقات.', 'Sections 4.2, 4.3 and 4.4, then 4.5 on `else` with loops.'),
    R('Python Tutor', 'https://pythontutor.com/', 'الصق مثال الدرس الثالث وشاهد المتغيرات الأربعة تتغير دورة بعد دورة.', 'Paste the example of lesson three and watch the four variables change round by round.')
  ],
  challenge: B('اكتب `calendar.py`... لكن انتبه إلى الاسم! توجد وحدة جاهزة اسمها `calendar`، فسمّه `month_grid.py`. اطبع شهراً من 30 يوماً يبدأ في اليوم الثالث من الأسبوع، سبعة أيام في كل صف، وكل رقم في ثلاثة أحرف.',
    'Write `calendar.py`... but mind the name! There is a ready module called `calendar`, so call it `month_grid.py`. Print a month of 30 days that starts on the third day of the week, seven days to a row, each number in three characters.'),
  quiz: [
    T(B('ما ناتج `list(range(2, 8, 2))`؟ اكتبه كما تطبعه بايثون.', 'What does `list(range(2, 8, 2))` give? Type it as Python prints it.'), '[2, 4, 6]', B('تبدأ من 2 وتقفز 2، والنهاية 8 غير داخلة.', 'It starts at 2 and jumps by 2; the end, 8, is not included.'), { sp: 0 }, 'print(list(range(2, 8, 2)))'),
    Q(B('كم مرة تعمل الكتلة في `for i in range(1, 10):`؟', 'How many times does the block run in `for i in range(1, 10):`?'), ['9', '10', '11', '8'], B('من 1 إلى 9، والعدد دائماً النهاية ناقص البداية: 10 - 1.', 'From 1 to 9; the count is always the end less the start: 10 - 1.'), 'print(len(range(1, 10)))'),
    T(B('`t = 0` ثم `for x in [1, 2, 3]: t += x` ثم `print(t)`. ماذا يُطبع؟', '`t = 0`, then `for x in [1, 2, 3]: t += x`, then `print(t)`. What is printed?'), '6', B('المجموع يكبر في كل دورة: 1 ثم 3 ثم 6، ويُطبع بعد انتهاء الحلقة.', 'The sum grows in each round: 1, then 3, then 6, and prints after the loop ends.'), null, 't = 0\nfor x in [1, 2, 3]:\n    t += x\nprint(t)'),
    Q(B('كيف تحصل على رقم العنصر يبدأ من 1 مع العنصر نفسه؟', 'How do you get the item’s number, starting from 1, together with the item?'), ['for i, x in enumerate(items, 1):', 'for i, x in range(items, 1):', 'for i, x in items + 1:', 'for i in enumerate(x, items):'], B('المعامل الثاني لـ `enumerate` هو رقم البداية، ودونه تبدأ من صفر.', 'The second value given to `enumerate` is the starting number; without it, it starts at zero.')),
    Q(B('قائمة من 5 أسماء وقائمة من 4 أسعار داخل `zip`. ماذا يحدث؟', 'A list of 5 names and a list of 4 prices go into `zip`. What happens?'), [B('أربع دورات، والخامس يُهمل بصمت', 'Four rounds; the fifth is dropped in silence'), B('خمس دورات، والسعر الأخير `None`', 'Five rounds, the last price being `None`'), B('يتوقف البرنامج بخطأ `ValueError`', 'The program stops with a `ValueError`'), B('عشرون دورة، كل اسم مع كل سعر', 'Twenty rounds, each name with each price')], B('هذا سلوكها المعتاد. أضف `strict=True` ليصبح الاختلاف خطأً ظاهراً.', 'That is its normal behaviour. Add `strict=True` to turn the difference into a visible error.')),
    Q(B('حلقة خارجية من 3 وداخلية من 4. كم مرة تعمل الكتلة الداخلية؟', 'An outer loop of 3 and an inner one of 4. How many times does the inner block run?'), ['12', '7', '4', '3'], B('الداخلية تدور أربع مرات في كل دورة من الثلاث.', 'The inner loop runs four times in each of the three rounds.'), 'n = 0\nfor a in range(3):\n    for b in range(4):\n        n += 1\nprint(n)'),
    Q(B('أي مهمة تناسب `while` أكثر من `for`؟', 'Which task suits `while` better than `for`?'), [B('السؤال حتى تأتي إجابة سليمة', 'Asking until the answer is valid'), B('طباعة كل اسم في قائمة', 'Printing every name in a list'), B('جمع مبيعات 12 شهراً', 'Adding up 12 months of sales'), B('عدّ الحروف في نص', 'Counting the letters of a text')], B('لا تعرف كم محاولة ستحتاج. أما البقية فعناصرها معروفة العدد.', 'You do not know how many tries it will take. In the others the items are known.')),
    Q(B('ماذا تطبع `print(range(3))`؟', 'What does `print(range(3))` print?'), ['range(0, 3)', '[0, 1, 2]', '0 1 2', '(0, 1, 2)'], B('`range` وصفة للأرقام وليست قائمة. حوّلها بـ `list(range(3))` لتراها.', '`range` is a recipe for numbers, not a list. Turn it into one with `list(range(3))` to see them.'), 'print(range(3))'),
    Q(B('تريد حذف العناصر الصغيرة من `items`. ما الآمن؟', 'You want to drop the small items from `items`. What is safe?'), [B('إضافة ما يبقى إلى قائمة جديدة', 'Add what stays to a new list'), B('الحذف منها أثناء المرور عليها', 'Remove from it as you go through it'), B('تغيير `range` في كل دورة', 'Change the `range` in each round'), B('استعمال `break` عند كل صغير', 'Use `break` at each small one')], B('الحذف أثناء المرور يحرّك العناصر الباقية فتتجاوز الحلقة بعضها دون رسالة.', 'Removing while going through moves the items that are left, and the loop skips some with no message.'))
  ]
};
