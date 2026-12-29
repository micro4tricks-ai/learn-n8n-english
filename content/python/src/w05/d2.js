// Python week 5, day 2 — counting, Counter, grouping, defaultdict, dict comprehensions, sorting by value. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('العدّ والتجميع', 'Counting and grouping'),
  goal: B('تجيب عن أكثر أسئلة العمل تكراراً، كم مرة وكم لكل فئة، بمرور واحد على البيانات، ثم ترتّب النتيجة.',
    'Answer the most common questions at work, how often and how much per group, in one pass over the data, then sort the result.'),
  learn: [
    L(B('عدّ بقاموس', 'Count with a dictionary'),
      B('كم طلباً في كل حالة؟ القاموس يحفظ لكل حالة عددها. في كل دورة اقرأ العدد الحالي وزد واحداً. أول مرة لا يوجد المفتاح، لذلك تبدأ من صفر بـ `get`:\n\n`counts[s] = counts.get(s, 0) + 1`\n\nقارنه بطريقة الأسبوع الماضي، `list.count` لكل قيمة: تلك تمر على القائمة كلها مرة لكل قيمة مختلفة، وهذه تمر **مرة واحدة** مهما كان عدد القيم.',
        'How many orders in each state? The dictionary keeps a number for each state. In every round, read the present number and add one. The first time, the key is not there, so you start from zero with `get`:\n\n`counts[s] = counts.get(s, 0) + 1`\n\nCompare it with last week’s way, `list.count` for each value: that goes through the whole list once per different value, while this goes through it **once** however many values there are.'),
      `statuses = ["paid", "new", "paid", "cancelled", "paid", "new"]
counts = {}
for s in statuses:
    counts[s] = counts.get(s, 0) + 1
print(counts)
print(counts["paid"], counts.get("returned", 0))
print(sum(counts.values()) == len(statuses))     # a quick check`, null, { run: 1 }),
    L(B('`Counter` تفعل ذلك في سطر', '`Counter` does it in one line'),
      B('الوحدة `collections` فيها `Counter`، وهي قاموس مخصص للعدّ:\n\n- `Counter(statuses)` تعدّ القائمة كلها.\n- `most_common(3)` تعطي أكثر ثلاثة في أزواج مرتبة.\n- مفتاح غير موجود يعطي `0` بدلاً من خطأ.\n\nتعلّم الطريقة اليدوية لتفهم، واستعمل `Counter` في عملك.',
        'The `collections` module has `Counter`, a dictionary made for counting:\n\n- `Counter(statuses)` counts the whole list.\n- `most_common(3)` gives the top three as sorted pairs.\n- A key that is not there gives `0`, not an error.\n\nLearn the manual way to understand it, and use `Counter` at work.'),
      `from collections import Counter

text = "the pen and the bag and the lamp"
words = Counter(text.split())
print(words.most_common(2))
print(words["the"], words["desk"])
for word, n in words.most_common():
    print(f"{word:<5}{'#' * n}")`,
      B('عند التساوي يأتي في `most_common` من ظهر أولاً في البيانات، وليس الأول أبجدياً. إذا أردت ترتيباً ثابتاً فرتّب بنفسك.', 'When counts are equal, `most_common` puts first the one that appeared first in the data, not the first by the alphabet. For a fixed order, sort it yourself.'), { run: 1 }),
    L(B('مجموع كل فئة في مرور واحد', 'The total of each group in one pass'),
      B('بدلاً من إضافة 1 أضف المبلغ: `totals[city] = totals.get(city, 0) + amount`.\n\nوتحتاج غالباً إلى العدد والمجموع معاً لتحسب المتوسط. احفظ قاموسين، أو قائمة من رقمين لكل فئة. والمفتاح يمكن أن يكون **tuple** حين تجمع بشيئين: `(city, month)`.',
        'In place of adding 1, add the amount: `totals[city] = totals.get(city, 0) + amount`.\n\nYou often need both the count and the total, to work out the average. Keep two dictionaries, or a list of two numbers per group. The key can be a **tuple** when you group by two things: `(city, month)`.'),
      `orders = [("Riyadh", "2026-01-05", 1200), ("Jeddah", "2026-01-09", 450),
          ("Riyadh", "2026-02-02", 300), ("Riyadh", "2026-01-20", 900)]

totals, counts, by_month = {}, {}, {}
for city, date, amount in orders:
    totals[city] = totals.get(city, 0) + amount
    counts[city] = counts.get(city, 0) + 1
    key = (city, date[:7])
    by_month[key] = by_month.get(key, 0) + amount

for city in totals:
    print(city, totals[city], "average", totals[city] / counts[city])
print(by_month)`, null, { run: 1 }),
    L(B('اجمع السجلات نفسها في مجموعات', 'Gather the records themselves into groups'),
      B('أحياناً تريد **قائمة** الطلبات لكل عميل وليس رقماً، لترسل لكل عميل كشفه. القيمة هنا قائمة، ويجب إنشاؤها أول مرة. طريقتان:\n\n- `groups.setdefault(key, []).append(x)`: إذا غاب المفتاح وضعت قائمة فارغة، ثم أعادتها لك في الحالتين.\n- `defaultdict(list)` من `collections`: ينشئ القائمة الفارغة وحده عند أول استعمال.',
        'Sometimes you want the **list** of orders for each customer and not a number, to send each one their statement. Here the value is a list, and it has to be made the first time. Two ways:\n\n- `groups.setdefault(key, []).append(x)`: when the key is missing it puts an empty list there, and in both cases it gives you the list.\n- `defaultdict(list)` from `collections`: it makes the empty list by itself on first use.'),
      `from collections import defaultdict

orders = [("Sara", "INV-1", 120), ("Omar", "INV-2", 80), ("Sara", "INV-3", 300)]

groups = defaultdict(list)
for name, number, amount in orders:
    groups[name].append((number, amount))

for name, items in groups.items():
    print(name, len(items), sum(a for _, a in items), items)
print(dict(groups).keys())`,
      B('في `defaultdict` مجرد القراءة `groups["Ali"]` تضيف مفتاحاً فارغاً. للسؤال استعمل `"Ali" in groups`.', 'With a `defaultdict`, just reading `groups["Ali"]` adds an empty key. To ask, use `"Ali" in groups`.'), { run: 1 }),
    L(B('رتّب حسب القيمة، وابنِ قاموساً في سطر', 'Sort by value, and build a dictionary in one line'),
      B('`sorted(d.items(), key=lambda kv: kv[1], reverse=True)` تعطي أزواجاً من الأكبر قيمة. و`dict(...)` حولها تعيدها قاموساً بهذا الترتيب.\n\nو**dict comprehension** مثل القائمة، ولكن بقوسين `{}` ومفتاح وقيمة: `{k: v * 2 for k, v in d.items()}`. تستعملها للتحويل، وللتصفية بـ `if`، ولبناء فهرس تبحث فيه مباشرة: `{c["id"]: c for c in customers}`.',
        '`sorted(d.items(), key=lambda kv: kv[1], reverse=True)` gives pairs from the largest value. `dict(...)` around it turns them back into a dictionary in that order.\n\nA **dict comprehension** is like the list one, but with `{}` and a key and value: `{k: v * 2 for k, v in d.items()}`. You use it to transform, to filter with an `if`, and to build an index you can look things up in at once: `{c["id"]: c for c in customers}`.'),
      `totals = {"Jeddah": 450, "Riyadh": 2400, "Abha": 980}
ranked = sorted(totals.items(), key=lambda kv: kv[1], reverse=True)
for place, (city, total) in enumerate(ranked, 1):
    print(place, city, total)

print({city: round(t * 1.15) for city, t in totals.items()})
print({city: t for city, t in totals.items() if t >= 900})

customers = [("C1", "Sara"), ("C2", "Omar")]
index = {code: name for code, name in customers}
print(index["C2"])`, null, { run: 1 })
  ],
  practice: [
    P('عُدّ حروف اسمك بقاموس يدوياً، ثم بـ `Counter`، وقارن.', 'Count the letters of your name with a dictionary by hand, then with `Counter`, and compare.', '`counts == Counter(name)` تعطي `True`.', '`counts == Counter(name)` gives `True`.'),
    P('من قائمة مصروفات الأسبوع الماضي احسب مجموع كل فئة بمرور واحد، ورتّبها من الأكبر.', 'From last week’s expenses work out the total of each category in one pass, sorted from the largest.', 'قارن بناتج `cats` في مشروعك القديم. يجب أن يتساوى الرقمان.', 'Compare with `cats` in your old project. The numbers must match.'),
    P('اجمع أسماء موظفين حسب القسم: قاموس من القسم إلى قائمة الأسماء.', 'Gather employee names by department: a dictionary from department to a list of names.', 'اكتبها بـ `setdefault` ثم بـ `defaultdict`.', 'Write it with `setdefault`, then with `defaultdict`.'),
    P('اكتب فهرساً للمنتجات من الرقم إلى السجل، وابحث فيه عن ثلاثة أرقام، أحدها غير موجود.', 'Write an index of products from code to record, and look up three codes, one of which is not there.', '`index.get(code)` تعيد `None` لغير الموجود. لا حلقة عند البحث.', '`index.get(code)` gives `None` for the missing one. No loop is needed to search.'),
    P('خذ نصاً من موقع إخباري، واطبع أكثر خمس كلمات بعد تحويلها إلى حروف صغيرة وحذف علامات الترقيم.', 'Take a text from a news site and print the five most common words, after putting them in small letters and removing the punctuation.', 'ستكون `the` و`of` في الأعلى. اصنع قائمة كلمات تتجاهلها.', '`the` and `of` will be on top. Make a list of words to ignore.'),
    P('اجمع مبيعات حسب (المدينة، الشهر) واطبعها جدولاً: المدن صفوف والأشهر أعمدة.', 'Total sales by (city, month) and print them as a table with cities as rows and months as columns.', 'خانة دون مبيعات تطبع 0: `by_month.get((city, m), 0)`.', 'A cell without sales prints 0: `by_month.get((city, m), 0)`.')
  ],
  drills: [
    D(B('عُدّ كل حالة في `statuses` داخل `counts`.', 'Count each state of `statuses` in `counts`.'),
      'statuses = ["ok", "fail", "ok", "ok", "skip"]\ncounts = {}\nfor s in statuses:\n    counts[s] = 1\n', { test: 'assert dict(counts) == {"ok": 3, "fail": 1, "skip": 1}, "counts = " + str(counts)' },
      [B('اقرأ العدد القديم أولاً، أو صفراً.', 'Read the old number first, or zero.'), B('`counts.get(s, 0) + 1`', '`counts.get(s, 0) + 1`')],
      'statuses = ["ok", "fail", "ok", "ok", "skip"]\ncounts = {}\nfor s in statuses:\n    counts[s] = counts.get(s, 0) + 1\n'),
    D(B('ضع في `totals` مجموع مبالغ كل مدينة.', 'Put the total amount of each city in `totals`.'),
      'sales = [("Riyadh", 100), ("Abha", 40), ("Riyadh", 60)]\ntotals = dict(sales)\n', { test: 'assert dict(totals) == {"Riyadh": 160, "Abha": 40}, "totals = " + str(totals)' },
      [B('`dict(sales)` تُبقي آخر قيمة لكل مدينة.', '`dict(sales)` keeps the last value of each city.'), B('ابدأ من `{}` وزد المبلغ.', 'Start from `{}` and add the amount.')],
      'sales = [("Riyadh", 100), ("Abha", 40), ("Riyadh", 60)]\ntotals = {}\nfor city, amount in sales:\n    totals[city] = totals.get(city, 0) + amount\n'),
    D(B('اطبع أكثر كلمة تكراراً في `text` وعدد مراتها، مثل `go 3`.', 'Print the most common word of `text` and how often it appears, like `go 3`.'),
      'text = "go stop go wait go stop"\n', { out: 'go 3' },
      [B('`Counter` ثم `most_common(1)`.', '`Counter`, then `most_common(1)`.'), B('الناتج قائمة فيها زوج واحد: `[0]`.', 'The result is a list with one pair: `[0]`.')],
      'from collections import Counter\ntext = "go stop go wait go stop"\nword, n = Counter(text.split()).most_common(1)[0]\nprint(word, n)\n'),
    D(B('ابنِ `teams`: من كل قسم إلى قائمة أسمائه بترتيب ظهورها.', 'Build `teams`: from each department to the list of its names, in the order they appear.'),
      'staff = [("Sara", "HR"), ("Omar", "IT"), ("Mona", "HR")]\nteams = {}\nfor name, dept in staff:\n    teams[dept] = [name]\n', { test: 'assert dict(teams) == {"HR": ["Sara", "Mona"], "IT": ["Omar"]}, "teams = " + str(teams)' },
      [B('أضف إلى القائمة ولا تستبدلها.', 'Add to the list; do not replace it.'), B('`teams.setdefault(dept, []).append(name)`', '`teams.setdefault(dept, []).append(name)`')],
      'staff = [("Sara", "HR"), ("Omar", "IT"), ("Mona", "HR")]\nteams = {}\nfor name, dept in staff:\n    teams.setdefault(dept, []).append(name)\n'),
    D(B('ضع في `best` اسمي أعلى مدينتين مبيعاً، من الأعلى.', 'Put the names of the two best-selling cities in `best`, from the top.'),
      'totals = {"Jeddah": 450, "Riyadh": 2400, "Abha": 980}\nbest = list(totals)[:2]\n', { test: 'assert best == ["Riyadh", "Abha"], "best = " + str(best)' },
      [B('رتّب المفاتيح حسب قيمها.', 'Sort the keys by their values.'), B('`sorted(totals, key=totals.get, reverse=True)[:2]`', '`sorted(totals, key=totals.get, reverse=True)[:2]`')],
      'totals = {"Jeddah": 450, "Riyadh": 2400, "Abha": 980}\nbest = sorted(totals, key=totals.get, reverse=True)[:2]\n')
  ],
  code: [
    C(B('المنتجات الأكثر مبيعاً بالقطع والقيمة', 'Best-selling products by pieces and value'),
      `sales = [("pen", 4, 7.5), ("bag", 1, 650), ("pen", 10, 7.5), ("lamp", 2, 95)]
stats = {}
for name, qty, price in sales:
    row = stats.setdefault(name, {"pieces": 0, "value": 0})
    row["pieces"] += qty
    row["value"] += qty * price
for name, row in sorted(stats.items(), key=lambda kv: kv[1]["value"], reverse=True):
    print(f"{name:<6}{row['pieces']:>4}{row['value']:>9.2f}")`),
    C(B('جدول مدن وأشهر', 'A table of cities and months'),
      `sales = [("Riyadh", "01", 100), ("Abha", "02", 40), ("Riyadh", "02", 60)]
cells = {}
for city, month, amount in sales:
    cells[city, month] = cells.get((city, month), 0) + amount
months = sorted({m for _, m in cells})
print(f"{'':<8}" + "".join(f"{m:>6}" for m in months))
for city in sorted({c for c, _ in cells}):
    print(f"{city:<8}" + "".join(f"{cells.get((city, m), 0):>6}" for m in months))`)
  ],
  words: [
    W('counter pattern', 'زيادة عدد كل قيمة أثناء المرور', 'raising the number of each value on the way', 'counts[s] = counts.get(s, 0) + 1'),
    W('Counter', 'قاموس جاهز للعدّ', 'a ready dictionary for counting', 'Counter(words).most_common(3)'),
    W('defaultdict', 'قاموس ينشئ قيمة أولى وحده', 'a dictionary that makes a first value by itself', 'defaultdict(list)'),
    W('setdefault()', 'تضع قيمة إن غاب المفتاح ثم تعيدها', 'sets a value when the key is missing, then gives it back', 'groups.setdefault(city, [])'),
    W('dict comprehension', 'بناء قاموس في سطر واحد', 'building a dictionary in one line', '{k: v * 2 for k, v in d.items()}'),
    W('grouping', 'جمع السجلات المتشابهة تحت مفتاح واحد', 'putting similar records under one key', 'orders by customer'),
    W('lookup', 'البحث عن سجل بمفتاحه مباشرة', 'finding a record straight by its key', 'index["C2"]')
  ],
  read: [
    R('collections: Counter and defaultdict', 'https://docs.python.org/3/library/collections.html#collections.Counter', 'اقرأ أمثلة `Counter` ثم `defaultdict Examples` في الصفحة نفسها.', 'Read the `Counter` examples, then `defaultdict Examples` on the same page.'),
    R('Python Tutorial: Looping Techniques', 'https://docs.python.org/3/tutorial/datastructures.html#looping-techniques', 'الجزء 5.6 يجمع `items` و`enumerate` و`zip` و`sorted` في صفحة واحدة.', 'Section 5.6 brings `items`, `enumerate`, `zip` and `sorted` together on one page.')
  ],
  challenge: B('عندك طلبات من (عميل، تاريخ، مبلغ). اطبع لكل عميل: عدد الطلبات والمجموع وأول طلب وآخر طلب، ثم العملاء الذين لم يطلبوا منذ شهر معيّن. كل ذلك بمرور واحد على الطلبات.',
    'You have orders of (customer, date, amount). For each customer print the number of orders, the total, the first order and the last, then the customers who have not ordered since a given month. Do it all in one pass over the orders.'),
  quiz: [
    T(B('ماذا ينقص هنا؟ `counts[x] = counts.get(x, ___) + 1`', 'What is missing here? `counts[x] = counts.get(x, ___) + 1`'), '0', B('أول مرة يظهر فيها `x` لا يوجد عدد، فنبدأ من صفر.', 'The first time `x` appears there is no number, so we start from zero.')),
    Q(B('ماذا يعطي `Counter("banana")["z"]`؟', 'What does `Counter("banana")["z"]` give?'), ['0', 'KeyError', 'None', '-1'], B('هذا فرق بين `Counter` والقاموس العادي: الغائب عدده صفر.', 'This is where a `Counter` differs from a plain dictionary: what is missing has a count of zero.'), 'from collections import Counter\nprint(Counter("banana")["z"])'),
    T(B('ما ناتج `Counter("banana").most_common(1)[0][1]`؟', 'What does `Counter("banana").most_common(1)[0][1]` give?'), '3', B('الزوج الأول هو `(\'a\', 3)`، والعنصر الثاني منه هو العدد.', 'The first pair is `(\'a\', 3)`, and its second item is the count.'), null, 'from collections import Counter\nprint(Counter("banana").most_common(1)[0][1])'),
    Q(B('لماذا هذا العدّ أسرع من `list.count` لكل قيمة؟', 'Why is this counting faster than `list.count` for each value?'), [B('يمر على البيانات مرة واحدة', 'It goes through the data once'), B('يعمل في الخلفية مع غيره', 'It works in the background'), B('يحفظ نصف البيانات فقط', 'It keeps only half the data'), B('يرتّب القائمة قبل العدّ', 'It sorts the list before counting')], B('مع ألف قيمة مختلفة تمر `count` على القائمة ألف مرة.', 'With a thousand different values, `count` goes through the list a thousand times.')),
    Q(B('ما الفرق بين `setdefault` و`get`؟', 'What is the difference between `setdefault` and `get`?'), [B('`setdefault` تضيف المفتاح الغائب', '`setdefault` adds the missing key'), B('`setdefault` تحذف القيمة القديمة', '`setdefault` deletes the old value'), B('`get` تغيّر القاموس في كل مرة', '`get` changes the dictionary every time'), B('لا فرق سوى سرعة التنفيذ', 'None, apart from the speed')], B('`get` تقرأ فقط، ولذلك تضيع القائمة إذا كتبت `get(k, []).append(x)`.', '`get` only reads, so the list is lost if you write `get(k, []).append(x)`.')),
    Q(B('تريد المجموع حسب المدينة والشهر معاً. ما المفتاح؟', 'You want totals by city and month together. What is the key?'), ['(city, month)', '[city, month]', '{city, month}', 'city and month'], B('الـ tuple يصلح مفتاحاً لأنه لا يتغير. والقائمة تعطي `TypeError`.', 'A tuple works as a key because it does not change. A list gives a `TypeError`.')),
    Q(B('كيف ترتّب `totals` من القيمة الأكبر؟', 'How do you sort `totals` from the largest value?'), ['sorted(totals.items(), key=lambda kv: kv[1], reverse=True)', 'sorted(totals, reverse=True)', 'sorted(totals.values(), key=totals, reverse=True)', 'totals.sort(key=lambda kv: kv[1], reverse=True)'], B('السطر الثاني يرتّب الأسماء أبجدياً معكوسة، والقاموس ليس له `sort`.', 'The second line sorts the names backwards by the alphabet, and a dictionary has no `sort`.')),
    T(B('ما ناتج `{x: x * x for x in [1, 2, 3]}[3]`؟', 'What does `{x: x * x for x in [1, 2, 3]}[3]` give?'), '9', B('يُبنى قاموس من الرقم إلى مربعه، ثم يُقرأ المفتاح 3.', 'A dictionary from each number to its square is built, then the key 3 is read.'), null, 'print({x: x * x for x in [1, 2, 3]}[3])'),
    O(B('رتّب بناء تقرير مبيعات حسب المدينة.', 'Put the building of a sales report by city in order.'), [B('أنشئ قاموساً فارغاً للمجاميع', 'Make an empty dictionary for the totals'), B('مرّ على الطلبات وأضف كل مبلغ لمدينته', 'Go through the orders and add each amount to its city'), B('رتّب الأزواج من الأكبر', 'Sort the pairs from the largest'), B('اطبع، وقارن بالمجموع الكلي', 'Print, and compare with the grand total')], B('الترتيب بعد انتهاء الجمع، لأن المجاميع تتغير حتى آخر طلب.', 'Sorting comes after the adding, because the totals change until the last order.'))
  ]
};
