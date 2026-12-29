// Python week 4, day 4 — tuples, unpacking, two names for one list, shallow and deep copies. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الـ tuple والتفكيك والنسخ', 'Tuples, unpacking and copying'),
  goal: B('تستعمل tuple للسجل الثابت، وتوزّع القيم على أسماء في سطر واحد، وتتجنب أشهر فخ في القوائم: اسمان لقائمة واحدة.',
    'Use a tuple for a fixed record, spread values into names in one line, and avoid the most famous trap of lists: two names for one list.'),
  learn: [
    L(B('الـ tuple: قائمة لا تتغير', 'A tuple: a list that does not change'),
      B('`("Notebook", 45, 3)` بقوسين عاديين هو **tuple**. القراءة منه مثل القائمة: مكان وتقطيع و`len` و`in`. ولكن لا إضافة ولا حذف ولا تغيير.\n\nمتى تستعمل كلاً منهما؟\n\n- **قائمة**: أشياء كثيرة من نوع واحد، وعددها يتغير، مثل الطلبات.\n- **tuple**: سجل واحد له شكل ثابت، مثل اسم وسعر وكمية، أو تاريخ.\n\nوالفاصلة هي التي تصنع الـ tuple، وليس القوسين: `(5,)` عنصر واحد، و`(5)` مجرد رقم.',
        '`("Notebook", 45, 3)` in round brackets is a **tuple**. You read from it like a list: position, slicing, `len`, `in`. But there is no adding, removing or changing.\n\nWhen do you use each?\n\n- **A list**: many things of one kind, and their number changes, such as orders.\n- **A tuple**: one record with a fixed shape, such as name, price and quantity, or a date.\n\nThe comma makes the tuple, not the brackets: `(5,)` has one item, and `(5)` is just a number.'),
      `record = ("Notebook", 45, 3)
print(record[0], record[1] * record[2], len(record))
print(type((5)), type((5,)))
cart = [("Pen", 7.5, 4), ("Bag", 650, 1)]      # a list of records
cart.append(record)
print(len(cart), cart[-1])
record[1] = 50`, null, { run: 1, err: 1 }),
    L(B('التفكيك: كل قيمة لاسمها', 'Unpacking: each value to its name'),
      B('`name, price, qty = record` توزّع القيم بالترتيب. هذا أوضح بكثير من `record[0]` و`record[1]`. وعدد الأسماء يجب أن يساوي عدد القيم، وإلا ظهر `ValueError`.\n\nاستعملتها من قبل دون أن تسميها: `for i, name in enumerate(...)` و`for a, b in zip(...)`. وبها تبدّل بين قيمتين: `a, b = b, a`. وإذا كانت قيمة لا تهمك فسمّها `_`.',
        '`name, price, qty = record` spreads the values in order. It is much clearer than `record[0]` and `record[1]`. The number of names must equal the number of values, or you get a `ValueError`.\n\nYou have used it already without its name: `for i, name in enumerate(...)` and `for a, b in zip(...)`. It also swaps two values: `a, b = b, a`. When a value does not matter to you, call it `_`.'),
      `cart = [("Pen", 7.5, 4), ("Bag", 650, 1)]
for name, price, qty in cart:
    print(f"{name:<6}{price * qty:>8.2f}")

low, high = 90, 40
if low > high:
    low, high = high, low
print(low, high)

year, month, _ = "2026-12-29".split("-")
print(year, month)`, null, { run: 1 }),
    L(B('النجمة: خذ الباقي', 'The star: take the rest'),
      B('حين لا تعرف العدد ضع نجمة قبل اسم **واحد**، فيأخذ كل ما بقي في قائمة:\n\n- `first, *rest = items`\n- `*start, last = items`\n- `first, *_, last = items`\n\nوالنجمة في الاتجاه الآخر **تفرد** القائمة: `print(*items)` تمرر كل عنصر وحده، و`[*a, *b]` تجمع قائمتين في قائمة جديدة.',
        'When you do not know how many there are, put a star before **one** name and it takes all that is left, as a list:\n\n- `first, *rest = items`\n- `*start, last = items`\n- `first, *_, last = items`\n\nIn the other direction the star **spreads** a list out: `print(*items)` passes each item on its own, and `[*a, *b]` joins two lists into a new one.'),
      `header, *rows = ["name,price", "Pen,7.5", "Bag,650"]
print("header:", header)
print("rows:  ", rows)
first, *_, last = [3, 8, 1, 9]
print(first, last)
only, *rest = ["alone"]
print(only, rest)                 # rest is empty, no error
print([*"abc", *[1, 2]])`, null, { run: 1 }),
    L(B('الفخ: اسمان لقائمة واحدة', 'The trap: two names for one list'),
      B('`b = a` لا تنسخ شيئاً. تعطي **القائمة نفسها** اسماً ثانياً، فالتغيير عبر أحدهما يظهر في الآخر. الأرقام والنصوص لا تسبب هذه المشكلة لأنها لا تتغير.\n\nلنسخة منفصلة: `b = a.copy()` أو `b = a[:]` أو `b = list(a)`.\n\nو`==` تسأل: هل المحتوى متساوٍ؟ و`is` تسأل: هل هما الشيء نفسه؟',
        '`b = a` copies nothing. It gives **the same list** a second name, so a change through one shows in the other. Numbers and texts do not cause this, because they never change.\n\nFor a separate copy: `b = a.copy()`, `b = a[:]` or `b = list(a)`.\n\n`==` asks whether the contents are equal; `is` asks whether they are the same object.'),
      `a = [1, 2, 3]
b = a
b.append(4)
print("a:", a)                   # a changed too

c = a.copy()
c.append(5)
print("a:", a, "| c:", c)
print(a is b, a is c, a == [1, 2, 3, 4])`,
      B('الخطأ نفسه في البرامج الحقيقية: `backup = data` قبل التعديل ليست نسخة احتياطية. ستتغير مع الأصل.', 'The same mistake in real programs: `backup = data` before editing is not a backup. It changes together with the original.'), { run: 1 }),
    L(B('نسخة عميقة لقائمة داخل قائمة', 'A deep copy for a list inside a list'),
      B('`copy()` تنسخ المستوى الأول فقط، وتسمى **نسخة سطحية**. إذا كانت العناصر قوائم بقيت القوائم الداخلية مشتركة بين الاثنتين. والحل `copy.deepcopy` التي تنسخ كل المستويات.\n\nوهنا فائدة أخرى للـ tuple: قائمة من tuples تكفيها النسخة السطحية، لأن السجلات نفسها لا تتغير.',
        '`copy()` copies only the first level; this is a **shallow copy**. When the items are lists themselves, the inner lists stay shared by both. The answer is `copy.deepcopy`, which copies every level.\n\nHere is another use of tuples: for a list of tuples a shallow copy is enough, because the records themselves cannot change.'),
      `import copy

table = [["Pen", 4], ["Bag", 1]]
shallow = table.copy()
deep = copy.deepcopy(table)
table[0][1] = 99
print("shallow:", shallow)        # 99 shows here too
print("deep:   ", deep)

grid = [[0] * 3] * 2              # the same row twice!
grid[0][0] = 7
print(grid)
grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 7
print(grid)`, null, { run: 1 })
  ],
  practice: [
    P('اكتب سجل موظف كـ tuple من اسم وقسم وراتب، وفكّكه إلى ثلاثة أسماء، واطبع جملة.', 'Write an employee record as a tuple of name, department and salary, unpack it into three names and print a sentence.', 'احذف اسماً واحداً من اليسار وشغّل: `ValueError: too many values to unpack (expected 2, got 3)`.', 'Remove one name on the left and run: `ValueError: too many values to unpack (expected 2, got 3)`.'),
    P('حوّل سلة مشروع الأسبوع الماضي إلى قائمة tuples واحسب مجموعها بـ `sum` والتفكيك.', 'Turn last week’s cart into a list of tuples and work out its total with `sum` and unpacking.', '`sum(price * qty for _, price, qty in cart)`.', '`sum(price * qty for _, price, qty in cart)`.'),
    P('افصل أول سطر عن بقية الأسطر في نص متعدد الأسطر بسطر واحد من الكود.', 'Separate the first line from the rest in a text of several lines, with one line of code.', '`header, *rows = text.splitlines()`. ماذا يحدث إذا كان النص فارغاً؟', '`header, *rows = text.splitlines()`. What happens when the text is empty?'),
    P('افتح `pythontutor.com` وشغّل مثال الفخ. عدّ القوائم في الصورة: اثنتان وليس ثلاثاً.', 'Open `pythontutor.com` and run the trap example. Count the lists in the picture: two, not three.', 'السهمان من `a` و`b` يصلان إلى الصندوق نفسه.', 'The arrows from `a` and `b` reach the same box.'),
    P('اكتب أمر `undo` لبرنامج صغير: احفظ نسخة قبل كل تعديل، وارجع إليها.', 'Write an `undo` command for a small program: save a copy before each change, and go back to it.', 'احفظ `items.copy()`. إذا حفظت `items` نفسها فلن يعمل التراجع.', 'Save `items.copy()`. If you save `items` itself, undo will not work.'),
    P('اصنع لوحة 3×3 من النقاط بالطريقتين، وغيّر خانة واحدة. لماذا تغير العمود كله في الأولى؟', 'Make a 3×3 board of dots in both ways and change one cell. Why does a whole column change in the first?', 'الأولى تكرر الصف نفسه ثلاث مرات، والثانية تصنع ثلاثة صفوف.', 'The first repeats the same row three times; the second makes three rows.')
  ],
  drills: [
    D(B('فكّك `record` إلى `name` و`city` و`amount` في سطر واحد.', 'Unpack `record` into `name`, `city` and `amount` in one line.'),
      'record = ("Sara", "Riyadh", 1200)\n', { test: 'assert (name, city, amount) == ("Sara", "Riyadh", 1200), f"{name} {city} {amount}"' },
      [B('ثلاثة أسماء تفصلها فواصل قبل علامة `=`.', 'Three names with commas, before the `=` sign.'), B('`name, city, amount = record`', '`name, city, amount = record`')],
      'record = ("Sara", "Riyadh", 1200)\nname, city, amount = record\n'),
    D(B('`backup` يجب ألا يتغير حين تضيف إلى `tasks`. أصلح سطراً واحداً.', '`backup` must not change when you add to `tasks`. Repair one line.'),
      'tasks = ["call", "email"]\nbackup = tasks\ntasks.append("pay")\n', { test: 'assert tasks == ["call", "email", "pay"], "tasks = " + str(tasks)\nassert backup == ["call", "email"], "backup = " + str(backup)' },
      [B('`=` وحدها لا تنسخ.', 'A lone `=` does not copy.'), B('`tasks.copy()`', '`tasks.copy()`')],
      'tasks = ["call", "email"]\nbackup = tasks.copy()\ntasks.append("pay")\n'),
    D(B('ضع أول درجة في `first` وآخر درجة في `last` وما بينهما في `middle`.', 'Put the first score in `first`, the last in `last` and everything between them in `middle`.'),
      'scores = [70, 82, 91, 64, 88]\nfirst = last = middle = None\n', { test: 'assert (first, middle, last) == (70, [82, 91, 64], 88), f"{first} {middle} {last}"' },
      [B('نجمة قبل الاسم الأوسط.', 'A star before the middle name.'), B('`first, *middle, last = scores`', '`first, *middle, last = scores`')],
      'scores = [70, 82, 91, 64, 88]\nfirst, *middle, last = scores\n'),
    D(B('اطبع اسم المنتج الأغلى في `cart` وسعره في سطر مثل `Bag 650`.', 'Print the name and price of the dearest product in `cart`, on a line such as `Bag 650`.'),
      'cart = [("Pen", 7), ("Bag", 650), ("Lamp", 95)]\n', { out: 'Bag 650' },
      [B('ابدأ بالسجل الأول، ومرّ مع التفكيك.', 'Start with the first record and go through with unpacking.'), B('`if price > best_price:` ثم احفظ الاثنين معاً.', '`if price > best_price:`, then store both together.')],
      'cart = [("Pen", 7), ("Bag", 650), ("Lamp", 95)]\nbest_name, best_price = cart[0]\nfor name, price in cart:\n    if price > best_price:\n        best_name, best_price = name, price\nprint(best_name, best_price)\n'),
    D(B('اللوحة `grid` فيها صفان مستقلان من ثلاثة أصفار، ولكن التغيير يظهر في الصفين. أصلحها.', '`grid` should be two separate rows of three zeros, but the change shows in both rows. Repair it.'),
      'grid = [[0] * 3] * 2\ngrid[0][1] = 5\n', { test: 'assert grid == [[0, 5, 0], [0, 0, 0]], "grid = " + str(grid)' },
      [B('اصنع صفاً جديداً في كل دورة.', 'Make a new row in every round.'), B('`[[0] * 3 for _ in range(2)]`', '`[[0] * 3 for _ in range(2)]`')],
      'grid = [[0] * 3 for _ in range(2)]\ngrid[0][1] = 5\n')
  ],
  code: [
    C(B('سجلات مرتبة من نص', 'Tidy records from text'),
      `text = """Sara;Riyadh;1200
Omar;Jeddah;450"""

records = []
for line in text.splitlines():
    name, city, amount = line.split(";")
    records.append((name, city, int(amount)))
print(records)
print(sum(amount for _, _, amount in records))`),
    C(B('تراجع عن آخر تعديل', 'Undo the last change'),
      `items, history = ["pen"], []
for command in ["bag", "desk", "undo", "lamp"]:
    if command == "undo":
        if history:
            items = history.pop()
    else:
        history.append(items.copy())     # save before changing
        items.append(command)
    print(command, "->", items)`)
  ],
  words: [
    W('tuple', 'مجموعة مرتبة لا تتغير، لسجل واحد', 'an ordered group that does not change, for one record', '("Sara", "Riyadh", 1200)'),
    W('unpacking', 'توزيع القيم على أسماء في سطر واحد', 'spreading values into names in one line', 'name, city = record'),
    W('star expression', 'اسم بنجمة يأخذ كل ما بقي', 'a name with a star that takes all that is left', 'first, *rest = items'),
    W('aliasing', 'اسمان للشيء نفسه', 'two names for the same object', 'b = a'),
    W('shallow copy', 'نسخة من المستوى الأول فقط', 'a copy of the first level only', 'b = a.copy()'),
    W('deep copy', 'نسخة من كل المستويات', 'a copy of every level', 'copy.deepcopy(table)'),
    W('identity', 'هل هما الشيء نفسه وليس مجرد متساويين؟', 'being the same object, not merely equal', 'a is b')
  ],
  read: [
    R('Python Tutorial: Tuples and Sequences', 'https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences', 'الجزء 5.3، نصف صفحة فيها الـ tuple والتفكيك.', 'Section 5.3, half a page on tuples and unpacking.'),
    R('copy: shallow and deep copy operations', 'https://docs.python.org/3/library/copy.html', 'اقرأ أول شاشة فقط: الفرق بين النوعين.', 'Read only the first screen: the difference between the two kinds.')
  ],
  challenge: B('أضف إلى برنامج السلة أمرين: `undo` يتراجع عن آخر تعديل، و`redo` يعيده. فكّر: ماذا يحدث لقائمة `redo` حين يضيف المستخدم شيئاً جديداً بعد التراجع؟',
    'Give the cart program two commands: `undo` takes back the last change and `redo` brings it again. Think: what happens to the `redo` list when the user adds something new after an undo?'),
  quiz: [
    Q(B('ما نوع `(5)`؟', 'What is the type of `(5)`?'), ['int', 'tuple', 'list', 'str'], B('القوسان وحدهما لا يصنعان tuple. اكتب `(5,)` بفاصلة.', 'Brackets alone do not make a tuple. Write `(5,)` with a comma.'), 'print(type((5)).__name__)'),
    T(B('`a = [1, 2]`، ثم `b = a`، ثم `b.append(3)`. ما `len(a)`؟', '`a = [1, 2]`, then `b = a`, then `b.append(3)`. What is `len(a)`?'), '3', B('الاسمان للقائمة نفسها، فالإضافة تظهر من الاثنين.', 'Both names belong to the same list, so the added item shows through either.'), null, 'a = [1, 2]\nb = a\nb.append(3)\nprint(len(a))'),
    Q(B('أي سطر يعطي نسخة منفصلة من قائمة أرقام؟', 'Which line gives a separate copy of a list of numbers?'), ['b = a[:]', 'b = a', 'a = b = a', 'b = (a)'], B('التقطيع يصنع قائمة جديدة دائماً. والأسطر الأخرى تعطي اسماً ثانياً فقط.', 'A slice always makes a new list. The other lines only give a second name.')),
    Q(B('`first, *rest = [7]`. ما قيمة `rest`؟', '`first, *rest = [7]`. What is `rest`?'), ['[]', 'None', '[7]', 'ValueError'], B('النجمة تأخذ صفراً من العناصر أو أكثر، وتعطي قائمة دائماً.', 'The star takes zero or more items and always gives a list.'), 'first, *rest = [7]\nprint(rest)'),
    Q(B('`name, price = ("Pen", 7, 4)` يعطي:', '`name, price = ("Pen", 7, 4)` gives:'), ['ValueError', 'TypeError', B('السعر 7 ويُهمل الباقي', 'the price 7, the rest dropped'), B('السعر `(7, 4)`', 'the price `(7, 4)`')], B('ثلاث قيم لاسمين. أضف اسماً ثالثاً، أو `*_` لما لا يهمك.', 'Three values for two names. Add a third name, or `*_` for what does not matter.')),
    Q(B('ما الأنسب لحفظ سجل واحد من اسم وتاريخ ومبلغ لا يتغير؟', 'What suits one record of a name, a date and an amount that does not change?'), ['tuple', 'list', 'str', 'range'], B('الشكل ثابت ولكل مكان معنى. والقائمة لأشياء كثيرة من نوع واحد.', 'The shape is fixed and each place has a meaning. A list is for many things of one kind.')),
    T(B('`a, b = 3, 8`، ثم `a, b = b, a`. ما قيمة `a`؟', '`a, b = 3, 8`, then `a, b = b, a`. What is `a`?'), '8', B('يُحسب اليمين كله أولاً ثم يوزّع، فلا تحتاج إلى متغير ثالث.', 'The whole right side is worked out first and then spread, so no third variable is needed.'), null, 'a, b = 3, 8\na, b = b, a\nprint(a)'),
    Q(B('متى لا تكفي `copy()` وتحتاج إلى `deepcopy`؟', 'When is `copy()` not enough, so that you need `deepcopy`?'), [B('حين تكون العناصر نفسها قوائم', 'When the items are lists themselves'), B('حين يزيد الطول عن ألف عنصر', 'When there are over a thousand items'), B('حين تكون العناصر أرقاماً عشرية', 'When the items are decimal numbers'), B('حين تكون القائمة مرتبة', 'When the list is sorted')], B('النسخة السطحية تشترك مع الأصل في القوائم الداخلية، فيظهر تعديلها في الاثنتين.', 'A shallow copy shares the inner lists with the original, so a change in them shows in both.')),
    O(B('رتّب تعديل بيانات مهمة بأمان.', 'Put the safe editing of important data in order.'), [B('اصنع نسخة منفصلة', 'Make a separate copy'), B('عدّل النسخة', 'Edit the copy'), B('افحص الناتج', 'Check the result'), B('استعمل النسخة بدلاً من الأصل', 'Use the copy in place of the original')], B('إذا فشل الفحص بقي الأصل سليماً كما كان، ولم تخسر شيئاً.', 'If the check fails, the original is still as it was and nothing is lost.'))
  ]
};
