// Python week 4, day 5 — tables as lists of rows, columns, sorting by a column with lambda, group totals. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الجداول: قائمة من الصفوف', 'Tables: a list of rows'),
  goal: B('تمثّل جدولاً مثل Excel بقائمة من الصفوف، وتأخذ عموداً، وتصفّي وترتّب حسب عمود، وتحسب مجموع كل فئة.',
    'Hold a table like the ones in Excel as a list of rows, take a column, filter and sort by a column, and work out the total of each group.'),
  learn: [
    L(B('الجدول قائمة صفوف', 'A table is a list of rows'),
      B('كل صف سجل، والجدول قائمة منها. `rows[0]` هو الصف الأول، و`rows[0][2]` العمود الثالث من الصف الأول: **الصف أولاً ثم العمود**.\n\nوالعناوين تُحفظ وحدها، حتى لا تدخل في الحساب والترتيب. هذا هو شكل البيانات الذي ستقرؤه من CSV وExcel بعد أسابيع، فما تتعلمه اليوم ستستعمله كما هو.',
        'Each row is a record, and the table is a list of them. `rows[0]` is the first row, and `rows[0][2]` the third column of the first row: **the row first, then the column**.\n\nThe headings are kept apart, so they do not get into the sums and the sorting. This is the shape of the data you will read from CSV and Excel some weeks from now, so what you learn today is used as it is.'),
      `header = ("name", "city", "spent")
rows = [
    ("Sara", "Riyadh", 1200),
    ("Omar", "Jeddah", 450),
    ("Mona", "Riyadh", 3100),
]
print(rows[2][0], rows[2][2])
print(f"{header[0]:<8}{header[1]:<10}{header[2]:>8}")
for name, city, spent in rows:
    print(f"{name:<8}{city:<10}{spent:>8,}")`,
      B('`rows[0, 2]` تعطي `TypeError`. اكتب قوسين منفصلين: `rows[0][2]`.', '`rows[0, 2]` gives a `TypeError`. Write two separate brackets: `rows[0][2]`.'), { run: 1 }),
    L(B('خذ عموداً، أو بعض الصفوف', 'Take a column, or some of the rows'),
      B('العمود هو سطر واحد على الصفوف: `[r[2] for r in rows]`. والتفكيك أوضح منه: `[spent for _, _, spent in rows]`.\n\nوالصفوف تُصفّى مثل أي قائمة: `[r for r in rows if r[1] == "Riyadh"]`، والناتج جدول أصغر بالشكل نفسه، فتطبّق عليه كل ما طبقته على الأول.',
        'A column is one line over the rows: `[r[2] for r in rows]`. Unpacking is clearer: `[spent for _, _, spent in rows]`.\n\nRows are filtered like any list: `[r for r in rows if r[1] == "Riyadh"]`. The result is a smaller table of the same shape, so all you did with the first works on it too.'),
      `rows = [("Sara", "Riyadh", 1200), ("Omar", "Jeddah", 450), ("Mona", "Riyadh", 3100)]

spent = [amount for _, _, amount in rows]
print(spent, sum(spent), max(spent))

riyadh = [r for r in rows if r[1] == "Riyadh"]
print(riyadh)
print("Riyadh total:", sum(r[2] for r in riyadh))
print("Riyadh share:", f"{sum(r[2] for r in riyadh) / sum(spent):.1%}")`, null, { run: 1 }),
    L(B('رتّب حسب عمود: `lambda`', 'Sort by a column: `lambda`'),
      B('`sorted(rows)` ترتّب حسب العمود الأول. لترتيب حسب عمود آخر تحتاج `key` إلى دالة تأخذ صفاً وتعيد العمود. تكتبها في مكانها:\n\n`lambda r: r[2]` تعني «خذ `r` وأعد `r[2]`». دالة صغيرة دون اسم.\n\nلترتيبين معاً أعد tuple: `lambda r: (r[1], -r[2])` يرتّب حسب المدينة، ثم من الأعلى إنفاقاً. والسالب يعكس الأرقام فقط، وليس النصوص.',
        '`sorted(rows)` sorts by the first column. To sort by another one, `key` needs a function that takes a row and gives back the column. You write it on the spot:\n\n`lambda r: r[2]` means “take `r`, give back `r[2]`”: a small function without a name.\n\nFor two sortings together, give back a tuple: `lambda r: (r[1], -r[2])` sorts by city, then from the highest spending. The minus sign reverses numbers only, not texts.'),
      `rows = [("Sara", "Riyadh", 1200), ("Omar", "Jeddah", 450),
        ("Mona", "Riyadh", 3100), ("Ali", "Jeddah", 900)]

for name, city, spent in sorted(rows, key=lambda r: r[2], reverse=True):
    print(f"{name:<6}{city:<8}{spent:>6}")
print("--")
for name, city, spent in sorted(rows, key=lambda r: (r[1], -r[2])):
    print(f"{city:<8}{name:<6}{spent:>6}")
print("best:", max(rows, key=lambda r: r[2])[0])`,
      B('إذا كان في العمود `None` أو نص مع أرقام ظهر `TypeError` عند الترتيب. نظّف العمود أولاً.', 'When a column holds a `None`, or text among numbers, sorting gives a `TypeError`. Clean the column first.'), { run: 1 }),
    L(B('مجموع كل فئة', 'The total of each group'),
      B('السؤال الأكثر طلباً في العمل: كم لكل مدينة؟ لكل فئة؟ لكل شهر؟ الخطوات:\n\n1. خذ القيم المختلفة من العمود: `sorted(set(...))`. و`set` تُبقي كل قيمة مرة واحدة.\n2. لكل قيمة صفّ الصفوف واجمع.\n3. تأكد أن مجموع الفئات يساوي المجموع الكلي. هذا الفحص يكشف أغلب الأخطاء.\n\nفي الأسبوع القادم ستفعل ذلك بمرور واحد على البيانات باستعمال القواميس.',
        'The question work asks most often: how much per city? per category? per month? The steps:\n\n1. Take the different values of the column: `sorted(set(...))`. A `set` keeps each value once.\n2. For each value, filter the rows and add up.\n3. Make sure the group totals add up to the grand total. This check catches most mistakes.\n\nNext week you will do it in a single pass over the data with dictionaries.'),
      `rows = [("Pen", "office", 30), ("Taxi", "travel", 85), ("Paper", "office", 60),
        ("Hotel", "travel", 700), ("Lunch", "food", 45)]

grand = sum(r[2] for r in rows)
check = 0
for cat in sorted(set(r[1] for r in rows)):
    total = sum(r[2] for r in rows if r[1] == cat)
    check += total
    print(f"{cat:<8}{total:>6}{total / grand:>8.1%}")
print("total   ", grand, "| check:", check == grand)`, null, { run: 1 }),
    L(B('مجاميع الصفوف والأعمدة', 'Row totals and column totals'),
      B('حين يكون الجدول كله أرقاماً، مثل مبيعات فروع في أسابيع، تحتاج إلى المجموعين:\n\n- كل صف: `[sum(row) for row in table]`.\n- كل عمود: `[sum(col) for col in zip(*table)]`.\n\n`zip(*table)` تفرد الصفوف ثم تجمع أول عنصر من كل صف معاً، ثم الثاني، فتنقلب الصفوف أعمدة. ويجب أن يكون طول الصفوف واحداً، لأن `zip` تقف عند الأقصر.',
        'When a table is all numbers, such as branch sales by week, you need both totals:\n\n- Each row: `[sum(row) for row in table]`.\n- Each column: `[sum(col) for col in zip(*table)]`.\n\n`zip(*table)` spreads the rows out and puts the first item of each together, then the second, so rows turn into columns. The rows must have one length, because `zip` stops at the shortest.'),
      `branches = ["Riyadh", "Jeddah"]
sales = [[10, 20, 30],
         [5, 15, 25]]

print(f"{'':<8}{'W1':>5}{'W2':>5}{'W3':>5}{'Sum':>6}")
for branch, row in zip(branches, sales):
    print(f"{branch:<8}" + "".join(f"{v:>5}" for v in row) + f"{sum(row):>6}")
cols = [sum(col) for col in zip(*sales)]
print(f"{'Sum':<8}" + "".join(f"{v:>5}" for v in cols) + f"{sum(cols):>6}")`, null, { run: 1 })
  ],
  practice: [
    P('اكتب جدولاً من ستة عملاء (اسم ومدينة ومبلغ)، واطبعه بأعمدة متحاذية وسطر مجموع.', 'Write a table of six customers (name, city, amount) and print it with straight columns and a total line.', 'غيّر اسماً ليصبح طويلاً: هل بقي الجدول مستقيماً؟', 'Change one name to a long one: is the table still straight?'),
    P('اطبع أعلى ثلاثة عملاء إنفاقاً، ثم الجدول كله مرتباً حسب المدينة ثم الاسم.', 'Print the three customers who spent most, then the whole table sorted by city and then name.', '`key=lambda r: (r[1], r[0])` للترتيب الثاني.', '`key=lambda r: (r[1], r[0])` for the second sorting.'),
    P('احسب مجموع كل مدينة ونسبتها، وتأكد أن النسب تجمع 100% وأن المجاميع تساوي المجموع الكلي.', 'Work out the total and the share of each city, and make sure the shares add up to 100% and the totals to the grand total.', 'قد تجمع النسب المطبوعة 99.9 أو 100.1 بسبب التقريب. المجاميع نفسها يجب أن تتساوى تماماً.', 'The printed shares may add up to 99.9 or 100.1 because of rounding. The totals themselves must match exactly.'),
    P('أضف صفاً فيه المبلغ `"450"` نصاً، ورتّب حسب المبلغ. اقرأ الخطأ، ثم نظّف العمود.', 'Add a row whose amount is the text `"450"`, and sort by amount. Read the error, then clean the column.', "`TypeError: '<' not supported between instances of 'str' and 'int'`، وقد ينعكس النوعان.", "`TypeError: '<' not supported between instances of 'str' and 'int'`; the two types may be the other way round."),
    P('خذ جدولاً صغيراً حقيقياً من Excel، واكتب خمسة صفوف منه في بايثون، واحسب ما يحسبه الملف.', 'Take a small real table from Excel, write five of its rows in Python, and work out what the file works out.', 'يجب أن يتساوى الرقمان. إذا اختلفا فابحث عن السبب قبل أن تثق في أي منهما. احذف الأسماء الحقيقية.', 'The two numbers must match. When they differ, find out why before you trust either. Leave out real names.'),
    P('اكتب جدول مبيعات 3 فروع × 4 أسابيع، واطبع مجموع كل فرع وكل أسبوع والمجموع الكلي مرتين بطريقتين.', 'Write a sales table of 3 branches × 4 weeks, and print each branch total, each week total and the grand total in two ways.', 'مجموع الصفوف يساوي مجموع الأعمدة.', 'The sum of the rows equals the sum of the columns.')
  ],
  drills: [
    D(B('ضع في `amounts` عمود المبالغ من `rows`، وفي `total` مجموعه.', 'Put the amounts column of `rows` in `amounts`, and its sum in `total`.'),
      'rows = [("Sara", 120), ("Omar", 80), ("Mona", 300)]\namounts = rows\ntotal = 0\n', { test: 'assert amounts == [120, 80, 300], "amounts = " + str(amounts)\nassert total == 500, "total = " + str(total)' },
      [B('سطر واحد مع التفكيك.', 'One line with unpacking.'), B('`[amount for _, amount in rows]`', '`[amount for _, amount in rows]`')],
      'rows = [("Sara", 120), ("Omar", 80), ("Mona", 300)]\namounts = [amount for _, amount in rows]\ntotal = sum(amounts)\n'),
    D(B('رتّب `rows` حسب المبلغ من الأكبر إلى الأصغر في `ranked`.', 'Sort `rows` by amount from high to low into `ranked`.'),
      'rows = [("Sara", 120), ("Omar", 80), ("Mona", 300)]\nranked = sorted(rows)\n', { test: 'assert ranked == [("Mona", 300), ("Sara", 120), ("Omar", 80)], "ranked = " + str(ranked)' },
      [B('`key` تأخذ الصف وتعيد العمود الثاني.', '`key` takes the row and gives back the second column.'), B('`key=lambda r: r[1], reverse=True`', '`key=lambda r: r[1], reverse=True`')],
      'rows = [("Sara", 120), ("Omar", 80), ("Mona", 300)]\nranked = sorted(rows, key=lambda r: r[1], reverse=True)\n'),
    D(B('اطبع مجموع مدينة `Riyadh` فقط.', 'Print the total of the city `Riyadh` only.'),
      'rows = [("Sara", "Riyadh", 1200), ("Omar", "Jeddah", 450), ("Mona", "Riyadh", 300)]\nprint(sum(r[2] for r in rows))\n', { out: '1500' },
      [B('أضف شرطاً في آخر السطر نفسه.', 'Add a condition at the end of the same line.'), B('`if r[1] == "Riyadh"`', '`if r[1] == "Riyadh"`')],
      'rows = [("Sara", "Riyadh", 1200), ("Omar", "Jeddah", 450), ("Mona", "Riyadh", 300)]\nprint(sum(r[2] for r in rows if r[1] == "Riyadh"))\n'),
    D(B('رتّب الصفوف حسب القسم أبجدياً، وداخل كل قسم من الراتب الأعلى، في `out`.', 'Sort the rows by department, and inside each one from the highest salary, into `out`.'),
      'rows = [("Ali", "IT", 7000), ("Sara", "HR", 6500), ("Omar", "IT", 9000), ("Mona", "HR", 8000)]\nout = sorted(rows, key=lambda r: r[1])\n', { test: 'assert [r[0] for r in out] == ["Mona", "Sara", "Omar", "Ali"], str([r[0] for r in out])' },
      [B('أعد tuple من `key`.', 'Give back a tuple from `key`.'), B('السالب يعكس الأرقام: `(r[1], -r[2])`.', 'A minus reverses numbers: `(r[1], -r[2])`.')],
      'rows = [("Ali", "IT", 7000), ("Sara", "HR", 6500), ("Omar", "IT", 9000), ("Mona", "HR", 8000)]\nout = sorted(rows, key=lambda r: (r[1], -r[2]))\n'),
    D(B('ضع في `cols` مجموع كل عمود من الجدول.', 'Put the total of each column of the table in `cols`.'),
      'table = [[1, 2, 3], [10, 20, 30], [5, 5, 5]]\ncols = [sum(row) for row in table]\n', { test: 'assert cols == [16, 27, 38], "cols = " + str(cols)' },
      [B('الكود الحالي يجمع الصفوف. اقلب الجدول أولاً.', 'The present code adds up the rows. Turn the table round first.'), B('`for col in zip(*table)`', '`for col in zip(*table)`')],
      'table = [[1, 2, 3], [10, 20, 30], [5, 5, 5]]\ncols = [sum(col) for col in zip(*table)]\n')
  ],
  code: [
    C(B('جدول بعرض يحسب نفسه', 'A table that works out its own widths'),
      `rows = [("Name", "City", "Spent"), ("Sara", "Riyadh", "1,200"), ("Abdulrahman", "Jeddah", "450")]
widths = [max(len(cell) for cell in col) for col in zip(*rows)]
for row in rows:
    print("  ".join(f"{cell:<{w}}" for cell, w in zip(row, widths)))`),
    C(B('ابحث في كل أعمدة الجدول', 'Search every column of a table'),
      `rows = [("INV-1", "Sara", "paid"), ("INV-2", "Omar", "open"), ("INV-3", "Sarah", "open")]
wanted = "sara"
hits = [r for r in rows if any(wanted in cell.lower() for cell in r)]
for r in hits:
    print(*r, sep=" | ")
print(len(hits), "of", len(rows))`)
  ],
  words: [
    W('nested list', 'قائمة عناصرها قوائم', 'a list whose items are lists', '[[1, 2], [3, 4]]'),
    W('row', 'سجل واحد في الجدول', 'one record of a table', 'rows[0]'),
    W('column', 'القيمة نفسها من كل صف', 'the same value from every row', '[r[2] for r in rows]'),
    W('header', 'صف العناوين في أعلى الجدول', 'the row of headings at the top of a table', '("name", "city", "spent")'),
    W('lambda', 'دالة صغيرة دون اسم تُكتب في مكانها', 'a small function without a name, written on the spot', 'key=lambda r: r[2]'),
    W('transpose', 'قلب الجدول: الصفوف أعمدة', 'turning a table so that rows become columns', 'list(zip(*table))'),
    W('grand total', 'المجموع الكلي لكل الفئات', 'the total of all groups together', 'grand = sum(r[2] for r in rows)')
  ],
  read: [
    R('Sorting Techniques: Key Functions', 'https://docs.python.org/3/howto/sorting.html#key-functions', 'مثال الطلاب فيه ترتيب صفوف بـ `lambda` كما فعلنا.', 'The students example sorts rows with a `lambda`, as we did.'),
    R('Think Python: Lists', 'https://allendowney.github.io/ThinkPython/chap09.html', 'الفصل التاسع من كتاب مجاني. اقرأ `Objects and values` و`Aliasing` لتثبيت درس الأمس.', 'Chapter 9 of a free book. Read `Objects and values` and `Aliasing` to fix yesterday’s lesson.')
  ],
  challenge: B('اكتب تقرير ديون: لكل فاتورة عميل ومبلغ وعدد أيام التأخير. اطبع جدولاً فيه لكل عميل مجموع ديونه موزعاً على ثلاثة أعمدة: حتى 30 يوماً، ومن 31 إلى 60، وأكثر من 60، مع مجاميع الصفوف والأعمدة.',
    'Write a debt report: each invoice has a customer, an amount and the days it is late. Print a table with each customer’s debt spread over three columns, up to 30 days, 31 to 60 and over 60, with row and column totals.'),
  quiz: [
    T(B('`t = [[1, 2], [3, 4], [5, 6]]`. ما ناتج `t[1][0]`؟', '`t = [[1, 2], [3, 4], [5, 6]]`. What is `t[1][0]`?'), '3', B('الصف ذو الرقم 1 هو `[3, 4]`، وأول عنصر فيه 3.', 'Row number 1 is `[3, 4]`, and its first item is 3.'), null, 't = [[1, 2], [3, 4], [5, 6]]\nprint(t[1][0])'),
    Q(B('كيف تأخذ العمود الثاني من `rows`؟', 'How do you take the second column of `rows`?'), ['[r[1] for r in rows]', 'rows[1]', 'rows[:][1]', '[rows[1] for r in rows]'], B('`rows[1]` هو الصف الثاني، وكذلك `rows[:][1]`، لأن `rows[:]` نسخة من الجدول كله.', '`rows[1]` is the second row, and so is `rows[:][1]`, because `rows[:]` is a copy of the whole table.')),
    Q(B('ماذا تعيد `lambda r: r[2]` حين تأخذ `("Sara", "Riyadh", 1200)`؟', 'What does `lambda r: r[2]` give back for `("Sara", "Riyadh", 1200)`?'), ['1200', 'Riyadh', 'Sara', '2'], B('تأخذ الصف وتعيد العنصر ذا الرقم 2، وهو الثالث.', 'It takes the row and gives back item number 2, which is the third.'), 'print((lambda r: r[2])(("Sara", "Riyadh", 1200)))'),
    Q(B('كيف ترتّب حسب المدينة ثم من الأعلى مبلغاً؟', 'How do you sort by city, then from the highest amount?'), ['key=lambda r: (r[1], -r[2])', 'key=lambda r: r[1], -r[2]', 'key=lambda r: (-r[1], r[2])', 'key=(r[1], -r[2])'], B('القوسان يجمعان المفتاحين في tuple، والسالب يعمل مع الأرقام وليس مع النصوص.', 'The brackets join the two keys in a tuple, and the minus works on numbers, not on texts.')),
    T(B('`list(zip(*[[1, 2, 3], [4, 5, 6]]))`. كم عنصراً في الناتج؟', '`list(zip(*[[1, 2, 3], [4, 5, 6]]))`. How many items are in the result?'), '3', B('صفان من ثلاثة أعمدة يصبحان ثلاثة صفوف من عمودين.', 'Two rows of three columns become three rows of two columns.'), null, 'print(len(list(zip(*[[1, 2, 3], [4, 5, 6]]))))'),
    Q(B('مجموع الفئات في تقريرك 940 والمجموع الكلي 920. ما أول ما تفحصه؟', 'The groups in your report add up to 940 and the grand total is 920. What do you check first?'), [B('هل يُحسب صف في فئتين؟', 'Is a row counted in two groups?'), B('هل الجدول مرتب حسب المبلغ؟', 'Is the table sorted by amount?'), B('هل عدد الفئات أكثر من عدد الصفوف؟', 'Are there more groups than rows?'), B('هل أسماء الفئات أطول من العمود؟', 'Are the group names wider than the column?')], B('المجموع أكبر من الكلي يعني تكراراً، والأقل يعني صفوفاً لم تدخل في أي فئة.', 'More than the grand total means something is counted twice; less means rows that fit no group.')),
    Q(B('لماذا نحفظ صف العناوين خارج `rows`؟', 'Why keep the headings outside `rows`?'), [B('حتى لا يدخل في الجمع والترتيب', 'So they stay out of sums and sorting'), B('لأن القائمة لا تقبل النصوص', 'A list does not accept texts'), B('لأن العناوين يجب أن تكون tuple', 'Headings must be a tuple'), B('حتى تعمل `len` على الجدول', 'So that `len` works on the table')], B('جمع `"spent"` مع الأرقام يعطي `TypeError`، والعدد سيزيد صفاً واحداً.', 'Adding `"spent"` to numbers gives a `TypeError`, and the count would be one row too many.')),
    Q(B('ماذا يفعل `set` في `set(r[1] for r in rows)`؟', 'What does `set` do in `set(r[1] for r in rows)`?'), [B('يُبقي كل مدينة مرة واحدة', 'Keeps each city once'), B('يرتّب المدن أبجدياً', 'Sorts the cities'), B('يعدّ مرات كل مدينة', 'Counts each city'), B('يحذف المدن الفارغة', 'Removes empty cities')], B('ولا يضمن أي ترتيب، لذلك نضع `sorted` حوله.', 'It promises no order, which is why we put `sorted` around it.')),
    O(B('رتّب خطوات تقرير المجموع لكل فئة.', 'Put the steps of a report of totals by group in order.'), [B('نظّف العمود وحوّل المبالغ إلى أرقام', 'Clean the column and turn the amounts into numbers'), B('خذ أسماء الفئات المختلفة', 'Take the different group names'), B('اجمع صفوف كل فئة', 'Add up the rows of each group'), B('قارن مجموع الفئات بالمجموع الكلي', 'Compare the groups with the grand total')], B('`office` و` Office` فئتان مختلفتان عند بايثون، فالتنظيف أولاً.', '`office` and ` Office` are two different groups to Python, so cleaning comes first.'))
  ]
};
