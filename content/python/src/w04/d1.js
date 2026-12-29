// Python week 4, day 1 — lists: make, index, slice, change, append/insert/extend. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('القائمة: أشياء كثيرة باسم واحد', 'The list: many things under one name'),
  goal: B('تنشئ قائمة، وتصل إلى أي عنصر فيها، وتغيّره، وتضيف في الآخر أو في الوسط، وتعرف كيف تختلف القائمة عن النص.',
    'Make a list, reach any item in it, change it, add at the end or in the middle, and know how a list differs from a text.'),
  learn: [
    L(B('ما القائمة؟', 'What is a list?'),
      B('القائمة صف مرتب من القيم بين قوسين مربعين تفصلها فواصل: `[120, 85.5, 300]`. تحفظ مئة طلب باسم واحد بدلاً من مئة متغير، وتمر عليها كلها بحلقة واحدة.\n\nالعناصر تبقى بالترتيب الذي أضفتها به، ويمكن أن تتكرر. و`len(orders)` عددها، و`in` تسأل إن كانت القيمة موجودة.',
        'A list is an ordered row of values inside square brackets, with commas between them: `[120, 85.5, 300]`. It keeps a hundred orders under one name, in place of a hundred variables, and one loop goes through them all.\n\nThe items stay in the order you added them, and values may repeat. `len(orders)` is how many there are, and `in` asks whether a value is there.'),
      `orders = [120, 85.5, 300, 120]
names = ["Sara", "Omar", "Mona"]
nothing = []
print(len(orders), len(names), len(nothing))
print("Omar" in names, 999 in orders)
print(orders)`,
      B('القائمة تقبل أنواعاً مختلفة معاً، ولكن اجعل كل قائمة لنوع واحد من الأشياء: قائمة أسعار، وقائمة أسماء. الخلط يفسد الجمع والترتيب.', 'A list accepts different types together, but keep each list for one kind of thing: a list of prices, a list of names. Mixing breaks adding and sorting.'), { run: 1 }),
    L(B('الوصول إلى عنصر، والتقطيع', 'Reaching an item, and slicing'),
      B('كل ما تعلمته عن أماكن الحروف في النص يعمل هنا: العدّ من صفر، و`-1` الأخير، و`[a:b]` من `a` حتى ما قبل `b`.\n\nالفرق أن `names[0]` تعطي **العنصر** نفسه، و`names[0:1]` تعطي **قائمة** فيها عنصر واحد. وطلب مكان غير موجود يعطي `IndexError`، أما التقطيع فلا.',
        'All you learned about positions in a text works here: counting from zero, `-1` for the last, and `[a:b]` from `a` up to just before `b`.\n\nThe difference: `names[0]` gives the **item** itself, while `names[0:1]` gives a **list** with one item. Asking for a position that is not there gives an `IndexError`; slicing does not.'),
      `months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
print(months[0], months[-1])
print(months[:3])            # first quarter
print(months[-2:])           # last two
print(months[0:1], months[0])
print(months[4:99])          # no error`, null, { run: 1 }),
    L(B('القائمة تتغير في مكانها', 'A list changes in place'),
      B('النص لا يتغير، والقائمة **تتغير**: `prices[1] = 90` تستبدل العنصر الثاني داخل القائمة نفسها. لا قائمة جديدة هنا.\n\nلهذا تختلف طرق القائمة عن طرق النص: طرق النص تعيد نصاً جديداً، وأغلب طرق القائمة تغيّرها **وتعيد `None`**.',
        'A text never changes, but a list **does**: `prices[1] = 90` replaces the second item inside the same list. No new list is made.\n\nThat is why list methods differ from text methods: a text method gives back a new text, while most list methods change the list **and give back `None`**.'),
      `prices = [120, 85, 300]
prices[1] = 90
prices[-1] += 10
print(prices)

result = prices.append(55)
print(result)        # None
print(prices)`,
      B('أشهر خطأ في هذا الأسبوع: `prices = prices.append(55)`. تضيع القائمة كلها ويصبح `prices` هو `None`.', 'The most common mistake of this week: `prices = prices.append(55)`. The whole list is lost and `prices` becomes `None`.'), { run: 1 }),
    L(B('ثلاث طرق للإضافة', 'Three ways to add'),
      B('| الطريقة | ماذا تفعل |\n|---|---|\n| `a.append(x)` | تضيف شيئاً **واحداً** في الآخر |\n| `a.insert(0, x)` | تضيفه قبل المكان المكتوب |\n| `a.extend(b)` | تضيف **كل** عناصر `b` في الآخر |\n\nو`a + b` تصنع قائمة ثالثة وتترك الاثنتين كما هما. أغلب عملك سيكون بـ `append` داخل حلقة.',
        '| Method | What it does |\n|---|---|\n| `a.append(x)` | adds **one** thing at the end |\n| `a.insert(0, x)` | adds it before the given position |\n| `a.extend(b)` | adds **all** the items of `b` at the end |\n\n`a + b` makes a third list and leaves both as they are. Most of your work will be `append` inside a loop.'),
      `team = ["Sara"]
team.append("Omar")
team.insert(0, "Mona")
print(team)
team.extend(["Ali", "Huda"])
print(team, len(team))
team.append(["Laila", "Nasser"])     # one item, which is a list
print(team[-1], len(team))
print([1, 2] + [3])`,
      B('`team.extend("Ali")` تضيف ثلاثة عناصر: `A` و`l` و`i`، لأن النص يُمر عليه حرفاً حرفاً. لعنصر واحد استعمل `append`.', '`team.extend("Ali")` adds three items, `A`, `l` and `i`, because a text is gone through letter by letter. For one item use `append`.'), { run: 1 }),
    L(B('من أين تأتي القوائم؟', 'Where do lists come from?'),
      B('نادراً ما تكتب قائمة طويلة بيدك. تأتي عادة من:\n\n- `text.split(",")` أو `text.splitlines()`، والعناصر **نصوص**.\n- `list(range(1, 6))` للأرقام المتسلسلة.\n- حلقة تبدأ من `[]` وتضيف ما تختاره.\n- ملف أو موقع، من الأسبوع 9.\n\nوللطباعة الجميلة: `", ".join(names)` إذا كانت العناصر نصوصاً، أو `print(*names, sep=", ")` لأي نوع.',
        'You rarely type a long list by hand. Lists usually come from:\n\n- `text.split(",")` or `text.splitlines()`, where the items are **texts**;\n- `list(range(1, 6))` for numbers in a row;\n- a loop that starts from `[]` and adds what you choose;\n- a file or a website, from week 9.\n\nFor neat printing: `", ".join(names)` when the items are texts, or `print(*names, sep=", ")` for any type.'),
      `line = "120, 85, 300"
amounts = []
for part in line.split(","):
    amounts.append(int(part))
print(amounts, sum(amounts))
print(*amounts, sep=" | ")
print("Team:", ", ".join(["Sara", "Omar"]))`, null, { run: 1 })
  ],
  practice: [
    P('أنشئ قائمة من خمس مدن. اطبع الأولى والأخيرة والوسطى وعددها.', 'Make a list of five cities. Print the first, the last, the middle one and how many there are.', 'الوسطى `cities[len(cities) // 2]`. جرّبها مع سبع مدن أيضاً.', 'The middle one is `cities[len(cities) // 2]`. Try it with seven cities too.'),
    P('ابدأ من `[]` واقرأ أسماء بـ `input` حتى سطر فارغ، ثم اطبعها مرقمة.', 'Start from `[]`, read names with `input` until an empty line, then print them numbered.', 'سطر فارغ في البداية يجب ألا يعطي خطأ، بل `No names`.', 'An empty first line must not give an error, but `No names`.'),
    P('نفّذ `x = [3, 1]` ثم `x = x.append(5)` ثم `print(x)`. اشرح ما ظهر، ثم أصلحه.', 'Run `x = [3, 1]`, then `x = x.append(5)`, then `print(x)`. Explain what shows, then repair it.', 'يظهر `None`. `append` غيّرت القائمة وأعادت `None`، ثم حفظتَ `None` في الاسم.', 'It shows `None`. `append` changed the list and gave back `None`, and you stored `None` under the name.', 'None'),
    P('أضف `"Tea"` إلى `["Pen"]` مرة بـ `append` ومرة بـ `extend`، وقارن.', 'Add `"Tea"` to `["Pen"]` once with `append` and once with `extend`, and compare.', 'الأولى عنصران، والثانية أربعة عناصر.', 'Two items the first time, four the second.', "['Pen', 'Tea']\n['Pen', 'T', 'e', 'a']"),
    P('حوّل `"7;12;5"` إلى قائمة أرقام واطبع مجموعها.', 'Turn `"7;12;5"` into a list of numbers and print their sum.', 'إذا ظهر `TypeError` من `sum` فالعناصر ما زالت نصوصاً.', 'A `TypeError` from `sum` means the items are still texts.', '24'),
    P('افتح `pythontutor.com` والصق كود الشرح الثالث، وامشِ خطوة خطوة. راقب القائمة وهي تتغير دون أن يتغير السهم.', 'Open `pythontutor.com`, paste the code of the third explanation and step through it. Watch the list change while the arrow stays the same.', 'الصورة نفسها ستفيدك في اليوم الرابع حين نتحدث عن النسخ.', 'The same picture will help you on day four, when we talk about copying.')
  ],
  drills: [
    D(B('ضع في `last_two` آخر عنصرين من `days`، وفي `middle` العنصر الثالث.', 'Put the last two items of `days` in `last_two`, and the third item in `middle`.'),
      'days = ["Sun", "Mon", "Tue", "Wed", "Thu"]\nlast_two = days\nmiddle = days\n', { test: 'assert last_two == ["Wed", "Thu"], "last_two = " + str(last_two)\nassert middle == "Tue", "middle = " + str(middle)' },
      [B('العدّ من الآخر بالسالب، ومن الأول يبدأ من صفر.', 'Count from the end with negatives; from the start it begins at zero.'), B('`days[-2:]` و`days[2]`.', '`days[-2:]` and `days[2]`.')],
      'days = ["Sun", "Mon", "Tue", "Wed", "Thu"]\nlast_two = days[-2:]\nmiddle = days[2]\n'),
    D(B('أضف `"Ali"` في أول القائمة و`"Huda"` في آخرها، دون كتابة القائمة من جديد.', 'Add `"Ali"` at the start of the list and `"Huda"` at the end, without typing the list again.'),
      'team = ["Sara", "Omar"]\n', { test: 'assert team == ["Ali", "Sara", "Omar", "Huda"], "team = " + str(team)' },
      [B('طريقتان مختلفتان: واحدة للمكان وواحدة للآخر.', 'Two different methods: one for a position, one for the end.'), B('`team.insert(0, "Ali")` ثم `append`.', '`team.insert(0, "Ali")`, then `append`.')],
      'team = ["Sara", "Omar"]\nteam.insert(0, "Ali")\nteam.append("Huda")\n'),
    D(B('هذا الكود يفقد القائمة. أصلحه ليطبع `[5, 8, 13]`.', 'This code loses the list. Repair it to print `[5, 8, 13]`.'),
      'nums = [5, 8]\nnums = nums.append(13)\nprint(nums)\n', { out: '[5, 8, 13]' },
      [B('ماذا تعيد `append`؟', 'What does `append` give back?'), B('اكتبها في سطر وحدها دون `nums =`.', 'Write it on a line alone, without `nums =`.')],
      'nums = [5, 8]\nnums.append(13)\nprint(nums)\n'),
    D(B('من النص `line` ابنِ قائمة أرقام `values`. تجاهل الأجزاء الفارغة.', 'From the text `line` build a list of numbers `values`. Skip the empty parts.'),
      'line = "12, 7,, 30 ,"\nvalues = line.split(",")\n', { test: 'assert values == [12, 7, 30], "values = " + str(values)' },
      [B('ابدأ من `[]` ومرّ على الأجزاء بعد تنظيفها.', 'Start from `[]` and go through the parts after cleaning them.'), B('`part = part.strip()` ثم `if part:` ثم `append(int(part))`.', '`part = part.strip()`, then `if part:`, then `append(int(part))`.')],
      'line = "12, 7,, 30 ,"\nvalues = []\nfor part in line.split(","):\n    part = part.strip()\n    if part:\n        values.append(int(part))\n'),
    D(B('ارفع كل سعر في `prices` بمقدار 5 داخل القائمة نفسها.', 'Raise every price in `prices` by 5, inside the same list.'),
      'prices = [10, 20, 30]\nfor p in prices:\n    p += 5\n', { test: 'assert prices == [15, 25, 35], "prices = " + str(prices)' },
      [B('الاسم `p` ليس مكاناً في القائمة، فتغييره لا يغيرها.', 'The name `p` is not a place in the list, so changing it does not change the list.'), B('خذ الرقم: `for i, p in enumerate(prices):` ثم `prices[i] = p + 5`.', 'Take the number: `for i, p in enumerate(prices):`, then `prices[i] = p + 5`.')],
      'prices = [10, 20, 30]\nfor i, p in enumerate(prices):\n    prices[i] = p + 5\n')
  ],
  code: [
    C(B('آخر خمسة أوامر فقط', 'Only the last five commands'),
      `history = []
for command in ["add", "list", "add", "pay", "list", "add", "quit"]:
    history.append(command)
    history = history[-5:]        # keep the newest five
print(history)`),
    C(B('قسّم قائمة طويلة إلى دفعات', 'Cut a long list into batches'),
      `emails = [f"user{n}@shop.com" for n in range(1, 8)]
size = 3
for start in range(0, len(emails), size):
    batch = emails[start:start + size]
    print(start // size + 1, batch)`)
  ],
  words: [
    W('list', 'صف مرتب من القيم يمكن تغييره', 'an ordered row of values that can change', 'orders = [120, 85, 300]'),
    W('element', 'قيمة واحدة داخل القائمة', 'one value inside a list', 'orders[0] is the first element'),
    W('mutable', 'يمكن تغييره بعد إنشائه', 'able to change after it is made', 'Lists are mutable; strings are not.'),
    W('append()', 'تضيف شيئاً واحداً في الآخر', 'adds one thing at the end', 'team.append("Omar")'),
    W('insert()', 'تضيف في مكان تحدده', 'adds at a position you choose', 'team.insert(0, "Mona")'),
    W('extend()', 'تضيف كل عناصر مجموعة أخرى', 'adds all the items of another collection', 'team.extend(["Ali", "Huda"])'),
    W('in place', 'تغيير الشيء نفسه دون صنع نسخة جديدة', 'changing the thing itself without making a new one', 'append() changes the list in place')
  ],
  read: [
    R('Python Tutorial: More on Lists', 'https://docs.python.org/3/tutorial/datastructures.html', 'الجزء 5.1 فيه جدول كل الطرق. اقرأه مرة، وارجع إليه حين تنسى.', 'Section 5.1 has the table of every method. Read it once, and come back when you forget.'),
    R('Automate the Boring Stuff: Lists', 'https://automatetheboringstuff.com/3e/chapter6.html', 'الفصل السادس من الكتاب المجاني، بأمثلة أطول وتمارين في آخره.', 'Chapter 6 of the free book, with longer examples and practice at the end.')
  ],
  challenge: B('اكتب دفتر مهام صغيراً يحفظ المهام في قائمة، وفيه أمر `first <task>` يضيف في الأول، و`move <n>` ينقل المهمة رقم `n` إلى الأول، دون أن تضيع أي مهمة عند رقم خاطئ.',
    'Write a small task book that keeps tasks in a list, with a command `first <task>` that adds at the start and `move <n>` that brings task number `n` to the top, losing no task when the number is wrong.'),
  quiz: [
    T(B('`a = [4, 8, 15]`. ما ناتج `a[-1]`؟', '`a = [4, 8, 15]`. What is `a[-1]`?'), '15', B('السالب واحد هو العنصر الأخير مهما كان طول القائمة.', 'Minus one is the last item, whatever the length of the list.'), null, 'a = [4, 8, 15]\nprint(a[-1])'),
    Q(B('ما ناتج `a[1:2]` حين تكون `a = [4, 8, 15]`؟', 'What is `a[1:2]` when `a = [4, 8, 15]`?'), ['[8]', '8', '[8, 15]', '[4, 8]'], B('التقطيع يعيد قائمة دائماً حتى لو كان فيها عنصر واحد.', 'Slicing always gives a list, even when it holds one item.'), 'a = [4, 8, 15]\nprint(a[1:2])'),
    Q(B('ماذا تعيد `a.append(3)`؟', 'What does `a.append(3)` give back?'), ['None', B('القائمة الجديدة', 'the new list'), B('العنصر 3', 'the item 3'), B('طول القائمة', 'the length of the list')], B('غيّرت القائمة في مكانها ولم تعد شيئاً. لذلك لا تحفظ ناتجها.', 'It changed the list in place and gave nothing back, so do not store its result.')),
    Q(B('`a = [1]`، ثم `a.append([2, 3])`. ما `len(a)`؟', '`a = [1]`, then `a.append([2, 3])`. What is `len(a)`?'), ['2', '3', '1', '4'], B('أُضيفت القائمة كلها كعنصر واحد. لإضافة عنصريها استعمل `extend`.', 'The whole list was added as one item. To add its two items use `extend`.'), 'a = [1]\na.append([2, 3])\nprint(len(a))'),
    Q(B('ما الفرق بين النص والقائمة؟', 'What is the difference between a text and a list?'), [B('القائمة تتغير في مكانها', 'A list can change in place'), B('القائمة لا تقبل التقطيع', 'A list cannot be sliced'), B('النص يبدأ العدّ من واحد', 'A text counts from one'), B('النص لا تعمل معه `len`', '`len` does not work on a text')], B('`a[0] = 5` مسموحة في القائمة، وتعطي `TypeError` في النص.', '`a[0] = 5` is allowed in a list and gives a `TypeError` in a text.')),
    T(B('اكتب السطر الذي يضيف `7` قبل العنصر الأول في `nums`.', 'Type the line that adds `7` before the first item of `nums`.'), 'nums.insert(0, 7)', B('المكان أولاً ثم القيمة. الترتيب المعكوس يضع صفراً في مكان بعيد.', 'The position first, then the value. The other way round puts a zero far along.'), { sp: 0 }),
    Q(B('`"5,6".split(",")` ثم `sum(...)` يعطي `TypeError`. لماذا؟', '`"5,6".split(",")` and then `sum(...)` gives a `TypeError`. Why?'), [B('العناصر نصوص وليست أرقاماً', 'The items are texts, not numbers'), B('`sum` تحتاج إلى ثلاثة عناصر', '`sum` needs three items'), B('الفاصلة بقيت داخل القائمة', 'The comma stayed in the list'), B('`split` أعادت نصاً واحداً', '`split` gave back one text')], B('حوّل كل جزء بـ `int` أو `float` قبل الجمع.', 'Convert each part with `int` or `float` before adding them.')),
    Q(B('داخل `for p in prices:` كتبت `p = p * 2`. ماذا يحدث للقائمة؟', 'Inside `for p in prices:` you wrote `p = p * 2`. What happens to the list?'), [B('لا تتغير أبداً', 'It does not change'), B('يتضاعف كل عنصر', 'Every item is doubled'), B('يتضاعف الأخير وحده', 'Only the last is doubled'), B('تتضاعف في الطول', 'It becomes twice as long')], B('`p` اسم مؤقت للقيمة. لتغيير القائمة اكتب في المكان نفسه: `prices[i] = ...`.', '`p` is a temporary name for the value. To change the list, write to the place itself: `prices[i] = ...`.')),
    O(B('رتّب بناء قائمة أرقام من نص.', 'Put the building of a list of numbers from a text in order.'), [B('أنشئ قائمة فارغة', 'Make an empty list'), B('قسّم النص ومرّ على أجزائه', 'Split the text and go through the parts'), B('نظّف الجزء وحوّله', 'Clean the part and convert it'), B('أضفه إلى القائمة', 'Add it to the list')], B('القائمة الفارغة قبل الحلقة، والإضافة آخر خطوة داخلها.', 'The empty list comes before the loop, and adding is the last step inside it.'))
  ]
};
