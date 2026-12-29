// Python week 4, day 2 — pop/remove/del, sort/sorted, key, sum/min/max. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الحذف والترتيب والتلخيص', 'Removing, sorting and summarising'),
  goal: B('تحذف بالمكان أو بالقيمة، وترتّب كما تريد دون أن تفقد الأصل، وتلخّص قائمة في أرقام قليلة صحيحة.',
    'Remove by position or by value, sort the way you want without losing the original, and sum up a list in a few correct numbers.'),
  learn: [
    L(B('الحذف: بالمكان أم بالقيمة؟', 'Removing: by position or by value?'),
      B('| الطريقة | ما الذي يُحذف | إذا لم يوجد |\n|---|---|---|\n| `a.pop()` | الأخير، وتعيده لك | `IndexError` |\n| `a.pop(0)` | الأول، وتعيده لك | `IndexError` |\n| `a.remove("x")` | أول `"x"` فقط | `ValueError` |\n| `del a[2]` | المكان 2 ولا تعيد شيئاً | `IndexError` |\n| `a.clear()` | كل شيء | لا خطأ |\n\nقبل `remove` اسأل: `if "x" in a:`.',
        '| Method | What goes | If it is not there |\n|---|---|---|\n| `a.pop()` | the last, and it gives it to you | `IndexError` |\n| `a.pop(0)` | the first, and it gives it to you | `IndexError` |\n| `a.remove("x")` | the first `"x"` only | `ValueError` |\n| `del a[2]` | position 2, giving nothing back | `IndexError` |\n| `a.clear()` | everything | no error |\n\nBefore `remove`, ask: `if "x" in a:`.'),
      `queue = ["order-1", "order-2", "order-3", "order-2"]
first = queue.pop(0)
print("now:", first, "| waiting:", len(queue))
queue.remove("order-2")          # only the first one
print(queue)
if "order-9" in queue:
    queue.remove("order-9")
del queue[0]
print(queue, queue.count("order-2"), queue.index("order-2"))`, null, { run: 1 }),
    L(B('`sorted` أم `sort`؟', '`sorted` or `sort`?'),
      B('- `sorted(a)` تعيد **قائمة جديدة** مرتبة، والأصل كما هو. ابدأ بها دائماً.\n- `a.sort()` ترتّب القائمة نفسها وتعيد `None`، والترتيب القديم يضيع.\n\nكلتاهما تقبل `reverse=True` للترتيب من الأكبر. والنصوص تُرتّب حسب رقم الحرف، فتأتي الكبيرة كلها قبل الصغيرة: `"Zara"` قبل `"ali"`.',
        '- `sorted(a)` gives a **new** sorted list and leaves the original as it was. Start with this one every time.\n- `a.sort()` sorts the list itself and gives back `None`; the old order is lost.\n\nBoth accept `reverse=True` to go from the largest. Texts are sorted by the number of the letter, so all capitals come before small letters: `"Zara"` before `"ali"`.'),
      `spent = [450, 1200, 90, 3100]
print(sorted(spent))
print(sorted(spent, reverse=True)[:2])     # top two
print(spent)                               # unchanged
spent.sort()
print(spent)                               # changed for good
print(sorted(["omar", "Zara", "ali"]))`,
      B('`top = spent.sort()` تجعل `top` هو `None`. الخطأ نفسه الذي رأيته مع `append`.', '`top = spent.sort()` makes `top` equal to `None`: the same mistake you saw with `append`.'), { run: 1 }),
    L(B('`key`: رتّب حسب ماذا؟', '`key`: sort by what?'),
      B('`key=` تأخذ دالة تُطبَّق على كل عنصر، ويُرتَّب حسب **ناتجها**، والعناصر نفسها لا تتغير. اكتب اسم الدالة دون أقواس: `key=len` وليس `key=len()`.\n\n`key=str.lower` ترتّب الأسماء دون النظر إلى الحروف الكبيرة. وإذا تساوى عنصران بقيا بترتيبهما الأصلي، ويسمى هذا **ترتيباً مستقراً**.',
        '`key=` takes a function that is applied to each item; the sorting goes by its **result**, and the items themselves do not change. Write the function’s name without brackets: `key=len`, not `key=len()`.\n\n`key=str.lower` sorts names without looking at capitals. When two items are equal, they stay in their original order; this is called a **stable sort**.'),
      `names = ["omar", "Zara", "ali", "Mona"]
print(sorted(names, key=str.lower))
print(sorted(names, key=len))
files = ["report-10.txt", "report-2.txt", "report-1.txt"]
print(sorted(files))             # 10 comes before 2: text order
print(sorted(files, key=len))    # length first, then the original order`,
      B('الأرقام المكتوبة نصوصاً تُرتّب حرفاً حرفاً: `"10"` قبل `"2"`. حوّلها، أو اكتبها بأصفار: `report-02`.', 'Numbers written as text sort letter by letter: `"10"` before `"2"`. Convert them, or write them with zeros: `report-02`.'), { run: 1 }),
    L(B('التلخيص: `sum` و`min` و`max`', 'Summing up: `sum`, `min`, `max`'),
      B('المتوسط `sum(a) / len(a)`. ولكن القائمة الفارغة تعطي `ZeroDivisionError`، و`max([])` تعطي `ValueError`. فافحصها أولاً، أو اكتب `max(a, default=0)`.\n\nوالمتوسط وحده قد يخدع: راتب مدير كبير يرفع متوسط الفريق كله. **الوسيط** هو القيمة التي في الوسط بعد الترتيب، ولا يتأثر بقيمة واحدة غريبة. استعمل `statistics.median`.',
        'The average is `sum(a) / len(a)`. An empty list, though, gives a `ZeroDivisionError`, and `max([])` gives a `ValueError`. So check first, or write `max(a, default=0)`.\n\nThe average alone can mislead: one manager’s large salary raises the average of the whole team. The **median** is the value in the middle after sorting, and one odd value does not move it. Use `statistics.median`.'),
      `from statistics import mean, median

salaries = [6000, 6500, 7000, 7200, 45000]
print("average:", mean(salaries))
print("median: ", median(salaries))
print("range:  ", min(salaries), "to", max(salaries))
print("longest name:", max(["Mo", "Laila", "Hany"], key=len))
print(max([], default=0))`, null, { run: 1 }),
    L(B('لا تحذف وأنت تمر على القائمة', 'Do not remove while you go through a list'),
      B('حين تحذف عنصراً داخل `for` على القائمة نفسها يتحرك كل ما بعده خطوة إلى الأمام، فتتجاوز الحلقة العنصر التالي. النتيجة خطأ دون أي رسالة.\n\nالحل: ابنِ قائمة جديدة بما تريد **إبقاءه**. وغداً ستكتب ذلك في سطر واحد.',
        'When you remove an item inside a `for` on the same list, everything after it moves one step forward and the loop skips the next item. The result is wrong, with no message.\n\nThe answer: build a new list with what you want to **keep**. Tomorrow you will write that in one line.'),
      `stock = [5, 0, 0, 12, 0]
for qty in stock:
    if qty == 0:
        stock.remove(qty)
print("wrong:", stock)

stock = [5, 0, 0, 12, 0]
kept = []
for qty in stock:
    if qty != 0:
        kept.append(qty)
print("right:", kept)`, null, { run: 1 })
  ],
  practice: [
    P('عندك `["a", "b", "c", "d"]`. احذف `"c"` بثلاث طرق مختلفة، مع قائمة جديدة في كل مرة.', 'You have `["a", "b", "c", "d"]`. Remove `"c"` in three different ways, with a fresh list each time.', '`remove("c")` و`pop(2)` و`del a[2]`. أيها تعيد لك العنصر؟', '`remove("c")`, `pop(2)` and `del a[2]`. Which one gives you the item back?', "['a', 'b', 'd']\n['a', 'b', 'd']\n['a', 'b', 'd']"),
    P('اطبع أعلى ثلاثة مبيعات وأقل ثلاثة من قائمة عشرة أرقام، ثم تأكد أن القائمة الأصلية لم تتغير.', 'Print the three highest and three lowest sales from a list of ten numbers, then make sure the original list did not change.', 'استعمل `sorted` مع التقطيع، واطبع الأصل في النهاية.', 'Use `sorted` with slicing, and print the original at the end.'),
    P('رتّب `["ملف-10", "ملف-9", "ملف-1"]` ولاحظ المشكلة، ثم أعد تسمية الملفات بأصفار.', 'Sort `["file-10", "file-9", "file-1"]` and notice the problem, then rename the files with zeros.', '`01` و`09` و`10` تُرتَّب صحيحة دائماً.', '`01`, `09` and `10` always sort the right way.'),
    P('احسب متوسط ووسيط قائمة أسعار حقيقية من عملك أو من سوق إلكتروني. أيهما يصف السعر المعتاد؟', 'Work out the average and the median of real prices from your work or an online shop. Which one describes the usual price?', 'إذا كان الفرق كبيراً فابحث عن القيمة الغريبة التي سببته.', 'If they are far apart, look for the odd value that caused it.'),
    P('اكتب ملخصاً لقائمة قد تكون فارغة: العدد والمجموع والمتوسط والأكبر، دون أي خطأ.', 'Write a summary of a list that may be empty: count, sum, average and largest, with no error at all.', 'جرّب `[]` و`[5]` و`[5, 7]`.', 'Try `[]`, `[5]` and `[5, 7]`.'),
    P('نفّذ مثال الحذف الخاطئ على `[0, 0, 0, 0]`. كم صفراً بقي؟ اشرح السبب على ورقة.', 'Run the wrong removing example on `[0, 0, 0, 0]`. How many zeros stay? Explain it on paper.', 'يبقى اثنان. بعد كل حذف قفزت الحلقة عنصراً.', 'Two stay. After each removal the loop jumped over an item.', '[0, 0]')
  ],
  drills: [
    D(B('خذ أول طلب من `queue` واحفظه في `current`، بحيث يخرج من القائمة.', 'Take the first order from `queue` and store it in `current`, so that it leaves the list.'),
      'queue = ["A1", "A2", "A3"]\ncurrent = queue[0]\n', { test: 'assert current == "A1", "current = " + str(current)\nassert queue == ["A2", "A3"], "queue = " + str(queue)' },
      [B('طريقة واحدة تحذف وتعيد معاً.', 'One method removes and gives back together.'), B('`queue.pop(0)`', '`queue.pop(0)`')],
      'queue = ["A1", "A2", "A3"]\ncurrent = queue.pop(0)\n'),
    D(B('ضع أكبر ثلاثة مبالغ في `top3` من الأكبر إلى الأصغر، دون تغيير `sales`.', 'Put the three largest amounts in `top3`, from high to low, without changing `sales`.'),
      'sales = [300, 950, 120, 700, 810]\ntop3 = sales\n', { test: 'assert top3 == [950, 810, 700], "top3 = " + str(top3)\nassert sales == [300, 950, 120, 700, 810], "sales must not change"' },
      [B('`sorted` وليس `sort`.', '`sorted`, not `sort`.'), B('`reverse=True` ثم `[:3]`.', '`reverse=True`, then `[:3]`.')],
      'sales = [300, 950, 120, 700, 810]\ntop3 = sorted(sales, reverse=True)[:3]\n'),
    D(B('رتّب `names` أبجدياً دون النظر إلى الحروف الكبيرة، واطبعها في سطر بفاصلة ومسافة.', 'Sort `names` by the alphabet without looking at capitals, and print them on one line with a comma and a space.'),
      'names = ["omar", "Zara", "ali", "Mona"]\nprint(", ".join(sorted(names)))\n', { out: 'ali, Mona, omar, Zara' },
      [B('`key` تأخذ دالة دون أقواس.', '`key` takes a function without brackets.'), B('`key=str.lower`', '`key=str.lower`')],
      'names = ["omar", "Zara", "ali", "Mona"]\nprint(", ".join(sorted(names, key=str.lower)))\n'),
    D(B('احسب `average` للقائمة، واجعلها `0` إذا كانت القائمة فارغة.', 'Work out the `average` of the list, and make it `0` when the list is empty.'),
      'scores = []\naverage = sum(scores) / len(scores)\n', { test: 'assert average == 0, "average = " + str(average)' },
      [B('القائمة الفارغة تُحسب `False`.', 'An empty list counts as `False`.'), B('`... if scores else 0`', '`... if scores else 0`')],
      'scores = []\naverage = sum(scores) / len(scores) if scores else 0\n'),
    D(B('الحلقة تترك بعض الأصفار. أعد كتابتها لتضع في `kept` كل ما ليس صفراً.', 'The loop leaves some zeros. Rewrite it to put everything that is not zero in `kept`.'),
      'stock = [0, 0, 4, 0, 0, 9]\nfor q in stock:\n    if q == 0:\n        stock.remove(q)\nkept = stock\n', { test: 'assert kept == [4, 9], "kept = " + str(kept)' },
      [B('لا تحذف. أضف ما تريد إبقاءه.', 'Do not remove. Add what you want to keep.'), B('ابدأ بـ `kept = []` قبل الحلقة.', 'Start with `kept = []` before the loop.')],
      'stock = [0, 0, 4, 0, 0, 9]\nkept = []\nfor q in stock:\n    if q != 0:\n        kept.append(q)\n')
  ],
  code: [
    C(B('قائمة دون تكرار مع بقاء الترتيب', 'A list with no repeats, order kept'),
      `visits = ["Sara", "Omar", "Sara", "Mona", "Omar"]
unique = []
for name in visits:
    if name not in unique:
        unique.append(name)
print(unique, len(visits) - len(unique), "repeats")`),
    C(B('ملخص آمن لأي قائمة أرقام', 'A safe summary of any list of numbers'),
      `from statistics import median

for data in [[120, 85, 300, 90], []]:
    if not data:
        print("no data")
        continue
    print(f"count {len(data)} | sum {sum(data)} | "
          f"average {sum(data) / len(data):.2f} | median {median(data)} | max {max(data)}")`)
  ],
  words: [
    W('pop()', 'تحذف عنصراً وتعيده لك', 'removes an item and gives it to you', 'first = queue.pop(0)'),
    W('remove()', 'تحذف أول قيمة مطابقة', 'removes the first matching value', 'team.remove("Ali")'),
    W('sorted()', 'تعيد قائمة جديدة مرتبة', 'gives back a new sorted list', 'sorted(prices, reverse=True)'),
    W('sort()', 'ترتّب القائمة نفسها وتعيد `None`', 'sorts the list itself and gives back `None`', 'prices.sort()'),
    W('key function', 'دالة تحدد ما نرتّب حسبه', 'a function that decides what to sort by', 'sorted(names, key=len)'),
    W('stable sort', 'ترتيب يُبقي المتساويين بترتيبهما الأصلي', 'a sort that keeps equal items in their first order', 'Python’s sort is stable.'),
    W('median', 'القيمة الوسطى بعد الترتيب', 'the middle value after sorting', 'median([1, 2, 90]) is 2')
  ],
  read: [
    R('Sorting Techniques (Python HOWTO)', 'https://docs.python.org/3/howto/sorting.html', 'اقرأ الأجزاء الثلاثة الأولى و`Sort Stability`. الباقي لوقت لاحق.', 'Read the first three parts and `Sort Stability`. The rest is for later.'),
    R('statistics module', 'https://docs.python.org/3/library/statistics.html', 'جدول الدوال في أول الصفحة يكفي: `mean` و`median` و`mode`.', 'The table of functions at the top is enough: `mean`, `median` and `mode`.')
  ],
  challenge: B('اكتب برنامجاً لنتائج مسابقة يقرأ أسطراً مثل `Sara 87`، ثم يطبع الترتيب من الأعلى مع رقم المركز. المتساوون في النقاط يأخذون المركز نفسه، ومن بعدهم يتجاوز رقماً: 1 ثم 2 ثم 2 ثم 4.',
    'Write a program for contest results that reads lines such as `Sara 87` and prints the ranking from the top with the place. People with equal points share a place, and the next one skips a number: 1, 2, 2, 4.'),
  quiz: [
    Q(B('أي سطر يحذف العنصر الأخير ويعطيك إياه؟', 'Which line removes the last item and gives it to you?'), ['x = a.pop()', 'x = a.remove(-1)', 'del a[-1]', 'x = a[-1]'], B('`del` تحذف دون أن تعيد، و`a[-1]` تقرأ دون أن تحذف.', '`del` removes without giving back, and `a[-1]` reads without removing.')),
    T(B('`a = [3, 1, 3, 2]`، ثم `a.remove(3)`. كم مرة بقي الرقم 3؟', '`a = [3, 1, 3, 2]`, then `a.remove(3)`. How many times is 3 still there?'), '1', B('تحذف أول تطابق فقط. ولحذف الكل ابنِ قائمة جديدة.', 'It removes only the first match. To remove them all, build a new list.'), null, 'a = [3, 1, 3, 2]\na.remove(3)\nprint(a.count(3))'),
    Q(B('`b = a.sort()`. ما قيمة `b`؟', '`b = a.sort()`. What is `b`?'), ['None', B('قائمة جديدة مرتبة', 'a new sorted list'), B('القائمة قبل الترتيب', 'the list before sorting'), 'True'], B('القائمة `a` نفسها رُتّبت. لقائمة جديدة اكتب `b = sorted(a)`.', 'The list `a` itself was sorted. For a new list write `b = sorted(a)`.')),
    Q(B('كيف ترتّب الكلمات من الأطول إلى الأقصر؟', 'How do you sort words from the longest to the shortest?'), ['sorted(words, key=len, reverse=True)', 'sorted(words, key=len(), reverse=True)', 'sorted(len(words), reverse=True)', 'sorted(words, reverse=len)'], B('تُمرَّر الدالة باسمها دون أقواس، و`reverse` تأخذ `True` أو `False`.', 'The function is passed by its name without brackets, and `reverse` takes `True` or `False`.')),
    T(B('ما أول عنصر في `sorted(["10", "9", "100"])`؟', 'What is the first item of `sorted(["10", "9", "100"])`?'), ['10', '"10"', "'10'"], B('المقارنة حرفاً حرفاً: `1` قبل `9`، و`10` أقصر من `100` فيأتي أولاً.', 'The comparison goes letter by letter: `1` before `9`, and `10` is shorter than `100`, so it comes first.'), null, 'print(sorted(["10", "9", "100"])[0])'),
    Q(B('خمسة رواتب، أربعة منها قرب 7000 وواحد 90000. ما الأصدق في وصف الراتب المعتاد؟', 'Five salaries: four near 7000 and one of 90000. What describes the usual salary best?'), [B('الوسيط', 'The median'), B('المتوسط', 'The average'), B('الأكبر', 'The largest'), B('المجموع', 'The sum')], B('المتوسط يقترب من 24000، وهو راتب لا يأخذه أحد منهم.', 'The average comes near 24000, a salary that none of them has.')),
    Q(B('ماذا تعطي `max([])`؟', 'What does `max([])` give?'), ['ValueError', '0', 'None', 'IndexError'], B('لا يوجد أكبر في لا شيء. استعمل `default=0` أو افحص القائمة قبلها.', 'There is no largest in nothing. Use `default=0`, or check the list first.')),
    Q(B('لماذا تترك الحلقة عناصر حين تحذف من القائمة وأنت تمر عليها؟', 'Why does a loop miss items when you remove from the list while going through it?'), [B('تتحرك العناصر فيُقفز عن التالي', 'The items move and the next is skipped'), B('`remove` لا تعمل داخل الحلقات', '`remove` does not work inside loops'), B('`for` تقرأ القائمة من آخرها', '`for` reads the list from its end'), B('الحلقة تتوقف عند أول حذف', 'The loop stops at the first removal')], B('الحلقة تتقدم بالمكان، والعنصر التالي صار في المكان الذي انتهت منه.', 'The loop moves on by position, and the next item is now in the place it has already left.')),
    O(B('رتّب خطوات طباعة أعلى ثلاثة مبيعات دون خسارة الأصل.', 'Put the steps for printing the top three sales, without losing the original, in order.'), [B('تأكد أن القائمة غير فارغة', 'Make sure the list is not empty'), B('اصنع نسخة مرتبة تنازلياً بـ `sorted`', 'Make a copy sorted from high to low with `sorted`'), B('خذ أول ثلاثة بالتقطيع', 'Take the first three by slicing'), B('اطبعها مرقمة', 'Print them with numbers')], B('التقطيع `[:3]` آمن حتى لو كان في القائمة عنصران فقط.', 'The slice `[:3]` is safe even when the list holds only two items.'))
  ]
};
