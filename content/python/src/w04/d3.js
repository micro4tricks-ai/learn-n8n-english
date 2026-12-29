// Python week 4, day 3 — list comprehensions, filters, any/all, generator expressions. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قائمة في سطر واحد', 'A list in one line'),
  goal: B('تكتب حلقة «ابنِ قائمة» في سطر واحد، وتصفّي وتحوّل، وتسأل عن القائمة كلها بـ `any` و`all`، وتعرف متى تعود إلى الحلقة العادية.',
    'Write a “build a list” loop in one line, filter and transform, ask about a whole list with `any` and `all`, and know when to go back to a normal loop.'),
  learn: [
    L(B('من حلقة إلى سطر', 'From a loop to a line'),
      B('كتبت هذا النمط مرات كثيرة: قائمة فارغة، ثم حلقة، ثم `append`. بايثون تكتبه في سطر واحد اسمه **list comprehension**:\n\n`[p * 1.15 for p in prices]`\n\nاقرأه هكذا: «أعطني `p * 1.15` لكل `p` في `prices`». الجزء الأول هو ما كنت تكتبه داخل `append`، والثاني هو سطر `for` نفسه. القائمة الأصلية لا تتغير.',
        'You have written this pattern many times: an empty list, a loop, an `append`. Python writes it in one line called a **list comprehension**:\n\n`[p * 1.15 for p in prices]`\n\nRead it like this: “give me `p * 1.15` for each `p` in `prices`”. The first part is what you used to write inside `append`, and the second is the `for` line itself. The original list does not change.'),
      `prices = [100, 250, 80]

with_vat = []                       # the long way
for p in prices:
    with_vat.append(round(p * 1.15, 2))
print(with_vat)

print([round(p * 1.15, 2) for p in prices])      # the same in one line
print([n.strip().title() for n in [" sara ", "OMAR", "mona"]])
print([f"INV-{n:03}" for n in range(1, 4)])`, null, { run: 1 }),
    L(B('صفّ بـ `if` في الآخر', 'Filter with an `if` at the end'),
      B('`[x for x in items if الشرط]` تُبقي ما يحقق الشرط فقط. ويمكنك التصفية والتحويل معاً: الشرط يُفحص على العنصر الأصلي، ثم يُحوَّل الباقي.\n\nهذا هو الحل الصحيح لمشكلة الأمس، أي حذف عناصر أثناء المرور: لا تحذف، بل اكتب ما تريد إبقاءه.',
        '`[x for x in items if condition]` keeps only what meets the condition. You can filter and transform together: the condition is checked on the original item, then what is left is transformed.\n\nThis is the right answer to yesterday’s problem of removing while going through: do not remove, write what you want to keep.'),
      `orders = [120, 2400, 80, 5100, 990]
print([o for o in orders if o >= 1000])
print([o + 25 for o in orders if o < 1000])

stock = [0, 0, 4, 0, 9]
print([q for q in stock if q])          # zero counts as False

text = "12, 7,, abc, 30"
print([int(t) for t in text.replace(" ", "").split(",") if t.isdigit()])`,
      B('السطر الأخير يتجاهل `abc` بصمت. في عمل حقيقي عُدّ ما تجاهلته واطبع العدد، حتى لا تضيع بيانات دون أن تعلم.', 'The last line skips `abc` in silence. In real work, count what you skipped and print the number, so no data are lost without you knowing.'), { run: 1 }),
    L(B('`if` في الأول شيء آخر', 'An `if` at the front is something else'),
      B('| الشكل | معناه | الطول |\n|---|---|---|\n| `[x for x in a if c]` | **صفّ**: أبقِ بعضها | أقل أو يساوي |\n| `[p if c else q for x in a]` | **اختر** قيمة لكل عنصر | الطول نفسه |\n\nالأول `if` وحدها في الآخر. والثاني هو الشرط في سطر واحد الذي عرفته في الأسبوع الماضي، ويحتاج دائماً إلى `else`.',
        '| Shape | Meaning | Length |\n|---|---|---|\n| `[x for x in a if c]` | **filter**: keep some | less or equal |\n| `[p if c else q for x in a]` | **choose** a value for each | the same |\n\nThe first is a lone `if` at the end. The second is the one-line condition you met last week, and it always needs an `else`.'),
      `totals = [120, 900, 450, 1500]
print(["big" if t > 500 else "small" for t in totals])
print([t for t in totals if t > 500])
print([0 if t < 0 else t for t in [5, -2, 8]])      # negatives become zero`,
      B('`[t if t > 500 for t in totals]` خطأ كتابة: إما أن تنقل `if` إلى الآخر، وإما أن تضيف `else`.', '`[t if t > 500 for t in totals]` is a syntax error: either move the `if` to the end, or add an `else`.'), { run: 1 }),
    L(B('سؤال عن القائمة كلها: `any` و`all`', 'A question about the whole list: `any` and `all`'),
      B('- `any(...)` تكون `True` إذا تحقق الشرط لعنصر **واحد** على الأقل.\n- `all(...)` تكون `True` إذا تحقق لـ **كل** العناصر.\n\nتكتب داخلها الشكل نفسه دون أقواس مربعة، ويسمى **generator expression**: يعطي القيم واحدة واحدة ولا يبني قائمة في الذاكرة، ويتوقف حالما يُعرف الجواب. ويعمل مع `sum` أيضاً، ومنه أسهل طريقة للعدّ: `sum(1 for x in a if ...)`.',
        '- `any(...)` is `True` when at least **one** item meets the condition.\n- `all(...)` is `True` when **every** item meets it.\n\nInside you write the same shape without square brackets, called a **generator expression**: it gives the values one by one without building a list in memory, and stops as soon as the answer is known. It works with `sum` too, which gives the easiest way to count: `sum(1 for x in a if ...)`.'),
      `stock = [5, 0, 12]
print(any(q == 0 for q in stock))        # something has run out
print(all(q >= 0 for q in stock))        # the data make sense
print(sum(1 for q in stock if q < 10))   # how many are low
print(sum(p * q for p, q in zip([10, 20, 5], stock)))
print(any([]), all([]))`,
      B('`all([])` هي `True`: لا يوجد عنصر يخالف الشرط. فإذا كان الفراغ خطأ عندك فاكتب `if rows and all(...)`.', '`all([])` is `True`: no item breaks the condition. If empty is wrong for you, write `if rows and all(...)`.'), { run: 1 }),
    L(B('متى تعود إلى الحلقة؟', 'When do you go back to a loop?'),
      B('السطر الواحد جيد حين يُقرأ مرة واحدة ويُفهم. ارجع إلى الحلقة العادية إذا:\n\n- احتجت إلى أكثر من شرط طويل، أو إلى حلقتين.\n- أردت طباعة أو كتابة ملف أثناء المرور. هذا الشكل لبناء القوائم فقط.\n- صار السطر أطول من عرض الشاشة.\n\nوإذا أردت الاثنين فقسّم العمل على سطرين: صفّ أولاً باسم واضح، ثم حوّل.',
        'One line is good when it is read once and understood. Go back to a normal loop when:\n\n- you need several long conditions, or two loops;\n- you want to print or write a file on the way. This shape is only for building lists;\n- the line is wider than the screen.\n\nWhen you want both, split the work into two lines: filter first under a clear name, then transform.'),
      `emails = ["Sara@shop.com", "bad", "omar@mail.com", "SARA@shop.com", ""]

valid = [e.lower() for e in emails if "@" in e]     # step 1: keep and clean
domains = [e.split("@")[1] for e in valid]          # step 2: take a part
print(valid)
print(domains)
print("skipped:", len(emails) - len(valid))`, null, { run: 1 })
  ],
  practice: [
    P('حوّل `[1, 2, 3, 4]` إلى مربعاتها، مرة بحلقة ومرة بسطر واحد.', 'Turn `[1, 2, 3, 4]` into their squares, once with a loop and once in one line.', 'النتيجتان متساويتان. اطبع `a == b` لتتأكد.', 'The two results are equal. Print `a == b` to be sure.', '[1, 4, 9, 16]'),
    P('من قائمة أسماء ملفات خذ ملفات `.pdf` فقط بحروف صغيرة.', 'From a list of file names take only the `.pdf` files, in small letters.', 'جرّب `Report.PDF` و`photo.jpg` و`pdf-notes.txt`. الأخير يجب ألا يظهر.', 'Try `Report.PDF`, `photo.jpg` and `pdf-notes.txt`. The last one must not appear.'),
    P('عندك درجات. اصنع قائمة فيها `pass` أو `fail` لكل درجة، وقائمة فيها الناجحة فقط.', 'You have scores. Make a list with `pass` or `fail` for each score, and a list with only the passing ones.', 'الأولى بطول القائمة الأصلية، والثانية قد تكون أقصر.', 'The first has the same length as the original; the second may be shorter.'),
    P('افحص بـ `all` أن كل هاتف في القائمة عشرة أرقام، ثم اطبع الهواتف التي تخالف ذلك.', 'Check with `all` that every phone in a list has ten digits, then print the ones that do not.', '`all(...)` تخبرك أن المشكلة موجودة، والتصفية تخبرك أين هي.', '`all(...)` tells you there is a problem; the filter tells you where.'),
    P('احسب بـ `sum` و`zip` قيمة مخزون من قائمتي أسعار وكميات، دون أي حلقة ظاهرة.', 'Work out the value of a stock from a list of prices and one of quantities, using `sum` and `zip`, with no visible loop.', 'تأكد بمثال صغير تحسبه بيدك أولاً.', 'Check with a small example that you work out by hand first.'),
    P('افتح برنامجاً كتبته في الأسبوع الثالث، واختر حلقة واحدة تصلح سطراً واحداً، وأخرى يجب أن تبقى كما هي. اكتب السبب تعليقاً.', 'Open a program from week three, choose one loop that suits one line, and one that should stay as it is. Write the reason as a comment.', 'الحلقة التي فيها `print` أو `input` تبقى حلقة.', 'A loop with a `print` or an `input` stays a loop.')
  ],
  drills: [
    D(B('ضع في `clean` الأسماء بعد حذف مسافات الطرفين وتكبير أول حرف، بسطر واحد.', 'Put in `clean` the names with their outer spaces removed and a capital first letter, in one line.'),
      'names = ["  sara", "OMAR ", " mona "]\nclean = names\n', { test: 'assert clean == ["Sara", "Omar", "Mona"], "clean = " + str(clean)' },
      [B('طريقتان متتاليتان على كل اسم.', 'Two methods in a row on each name.'), B('`[n.strip().title() for n in names]`', '`[n.strip().title() for n in names]`')],
      'names = ["  sara", "OMAR ", " mona "]\nclean = [n.strip().title() for n in names]\n'),
    D(B('ضع في `big` الطلبات من 1000 فأكثر، وفي `count` عددها.', 'Put the orders of 1000 or more in `big`, and how many there are in `count`.'),
      'orders = [120, 2400, 80, 1000, 990]\nbig = orders\ncount = 0\n', { test: 'assert big == [2400, 1000], "big = " + str(big)\nassert count == 2, "count = " + str(count)' },
      [B('`if` في الآخر، والحد نفسه داخل.', 'The `if` goes at the end, and the limit itself is included.'), B('`count = len(big)`', '`count = len(big)`')],
      'orders = [120, 2400, 80, 1000, 990]\nbig = [o for o in orders if o >= 1000]\ncount = len(big)\n'),
    D(B('أصلح السطر ليضع `low` أو `ok` لكل كمية: أقل من 5 تعني `low`.', 'Repair the line to give `low` or `ok` for each quantity: less than 5 means `low`.'),
      'stock = [3, 12, 0, 5]\nlabels = ["low" for q in stock if q < 5]\n', { test: 'assert labels == ["low", "ok", "low", "ok"], "labels = " + str(labels)' },
      [B('المطلوب قيمة لكل عنصر، فالشرط يأتي قبل `for`.', 'You want a value for every item, so the condition comes before the `for`.'), B('`["low" if q < 5 else "ok" for q in stock]`', '`["low" if q < 5 else "ok" for q in stock]`')],
      'stock = [3, 12, 0, 5]\nlabels = ["low" if q < 5 else "ok" for q in stock]\n'),
    D(B('اطبع `True` إذا كانت كل العناوين تحتوي على `@`، وإلا `False`.', 'Print `True` when every address contains `@`, otherwise `False`.'),
      'emails = ["a@x.com", "bad.com", "b@y.com"]\nprint(any("@" in e for e in emails))\n', { out: 'False' },
      [B('كلمة واحدة تحتاج إلى التغيير.', 'One word has to change.'), B('«كل» هي `all`.', '“Every” is `all`.')],
      'emails = ["a@x.com", "bad.com", "b@y.com"]\nprint(all("@" in e for e in emails))\n'),
    D(B('احسب `total` لقيمة السلة: مجموع السعر × الكمية من القائمتين.', 'Work out `total`, the value of the cart: the sum of price × quantity from the two lists.'),
      'prices = [10, 25, 4]\nqtys = [3, 2, 10]\ntotal = sum(prices) * sum(qtys)\n', { test: 'assert total == 120, "total = " + str(total)' },
      [B('امشِ على القائمتين معاً بـ `zip`.', 'Walk through both lists together with `zip`.'), B('`sum(p * q for p, q in zip(prices, qtys))`', '`sum(p * q for p, q in zip(prices, qtys))`')],
      'prices = [10, 25, 4]\nqtys = [3, 2, 10]\ntotal = sum(p * q for p, q in zip(prices, qtys))\n')
  ],
  code: [
    C(B('استخرج الأرقام من نص فيه فوضى', 'Take the numbers out of messy text'),
      `text = "Paid 120 SAR, then 45 and 300. Ref: A7"
words = text.replace(",", " ").replace(".", " ").split()
numbers = [int(w) for w in words if w.isdigit()]
print(numbers, sum(numbers))`),
    C(B('عدد مرات كل كلمة', 'How often each word appears'),
      `cities = ["Riyadh", "Jeddah", "Riyadh", "Abha", "Riyadh"]
names = sorted(set(cities))                       # set: each value once
table = [(name, cities.count(name)) for name in names]
for name, times in table:
    print(f"{name:<8}{times:>3} {'#' * times}")`)
  ],
  words: [
    W('list comprehension', 'بناء قائمة من أخرى في سطر واحد', 'building one list from another in a single line', '[p * 1.15 for p in prices]'),
    W('filter condition', 'الشرط الذي يقرر ما يبقى', 'the condition that decides what stays', '[o for o in orders if o >= 1000]'),
    W('any()', 'هل تحقق الشرط لعنصر واحد على الأقل؟', 'does at least one item meet the condition?', 'any(q == 0 for q in stock)'),
    W('all()', 'هل تحقق الشرط لكل العناصر؟', 'does every item meet the condition?', 'all("@" in e for e in emails)'),
    W('generator expression', 'الشكل نفسه دون قائمة، قيمة بعد قيمة', 'the same shape without a list, one value after another', 'sum(p * q for p, q in pairs)'),
    W('frequency table', 'جدول بعدد مرات ظهور كل قيمة', 'a table of how often each value appears', 'Riyadh 3, Jeddah 1')
  ],
  read: [
    R('Python Tutorial: List Comprehensions', 'https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions', 'الجزء 5.1.3 قصير. جرّب أمثلته في `python` التفاعلية.', 'Section 5.1.3 is short. Try its examples in interactive `python`.'),
    R('Built-in Functions: all, any', 'https://docs.python.org/3/library/functions.html#all', 'اقرأ `all` و`any`، وفيهما الحلقة المكافئة لكل منهما.', 'Read `all` and `any`; each shows the loop that does the same.')
  ],
  challenge: B('عندك نص طويل من ثلاث فقرات. اطبع أكثر عشر كلمات تكراراً، دون النظر إلى الحروف الكبيرة وعلامات الترقيم، وتجاهل الكلمات الأقصر من أربعة حروف. اكتبها أولاً بحلقات، ثم اختصر ما يصلح للاختصار.',
    'Take a long text of three paragraphs. Print the ten most repeated words, ignoring capitals and punctuation, and skipping words shorter than four letters. Write it first with loops, then shorten what suits it.'),
  quiz: [
    T(B('ما ناتج `[n * 2 for n in [1, 2, 3]]`؟ اكتبه كما تطبعه بايثون.', 'What does `[n * 2 for n in [1, 2, 3]]` give? Type it as Python prints it.'), '[2, 4, 6]', B('لكل عنصر ضعفه، والناتج قائمة بالطول نفسه.', 'Each item is doubled, and the result is a list of the same length.'), { sp: 0 }, 'print([n * 2 for n in [1, 2, 3]])'),
    Q(B('أي سطر يُبقي الأسعار التي فوق 100 فقط؟', 'Which line keeps only the prices above 100?'), ['[p for p in prices if p > 100]', '[p if p > 100 for p in prices]', '[if p > 100: p for p in prices]', '[p > 100 for p in prices]'], B('التصفية تكون بـ `if` في الآخر. والسطر الأخير يعطي قائمة من `True` و`False`.', 'Filtering is an `if` at the end. The last line gives a list of `True` and `False`.')),
    Q(B('كم عنصراً في ناتج `["a" if x else "b" for x in [0, 1, 0, 2]]`؟', 'How many items does `["a" if x else "b" for x in [0, 1, 0, 2]]` give?'), ['4', '2', '1', '0'], B('هذا الشكل يختار قيمة لكل عنصر ولا يحذف شيئاً، فالطول نفسه.', 'This shape chooses a value for each item and drops nothing, so the length is the same.'), 'print(len(["a" if x else "b" for x in [0, 1, 0, 2]]))'),
    Q(B('ماذا يحدث للقائمة `prices` بعد `[p * 2 for p in prices]`؟', 'What happens to `prices` after `[p * 2 for p in prices]`?'), [B('تبقى كما هي', 'It stays as it was'), B('تتضاعف قيمها', 'Its values double'), B('تصبح فارغة', 'It becomes empty'), B('يتضاعف طولها', 'Its length doubles')], B('الناتج قائمة جديدة، وإذا لم تحفظها باسم ضاعت.', 'The result is a new list, and it is lost if you do not store it under a name.')),
    T(B('ما ناتج `sum(1 for x in [5, 12, 7, 20] if x > 6)`؟', 'What does `sum(1 for x in [5, 12, 7, 20] if x > 6)` give?'), '3', B('نجمع 1 لكل عنصر يحقق الشرط، وهي 12 و7 و20.', 'We add 1 for each item that meets the condition: 12, 7 and 20.'), null, 'print(sum(1 for x in [5, 12, 7, 20] if x > 6))'),
    Q(B('تريد أن تعرف إن كان أي منتج قد نفد. أي سطر؟', 'You want to know whether any product has run out. Which line?'), ['any(q == 0 for q in stock)', 'all(q == 0 for q in stock)', 'any(stock) == 0', 'stock == 0'], B('يكفي منتج واحد ليكون الجواب نعم. و`all` تسأل إن نفدت كلها.', 'One product is enough for a yes. `all` asks whether every one has run out.')),
    Q(B('ما ناتج `all([])`؟', 'What does `all([])` give?'), ['True', 'False', 'None', 'ValueError'], B('لا يوجد عنصر يخالف الشرط. لذلك افحص أن القائمة غير فارغة حين يهمك الأمر.', 'No item breaks the condition. So check that the list is not empty when it matters.'), 'print(all([]))'),
    Q(B('أي عمل يجب أن يبقى حلقة عادية؟', 'Which job should stay a normal loop?'), [B('طباعة رسالة لكل طلب متأخر', 'Printing a message for each late order'), B('تحويل الأسماء إلى حروف صغيرة', 'Turning names into small letters'), B('أخذ الأرقام الزوجية من قائمة', 'Taking the even numbers of a list'), B('أخذ النطاق من كل عنوان بريد', 'Taking the domain of each email')], B('الشكل القصير لبناء قائمة. أما الطباعة فعمل، والحلقة تُظهره بوضوح.', 'The short shape builds a list. Printing is an action, and a loop shows it clearly.')),
    O(B('رتّب أجزاء `[x * 2 for x in a if x > 3]` حسب ترتيب تنفيذها لكل عنصر.', 'Put the parts of `[x * 2 for x in a if x > 3]` in the order they run for each item.'), [B('خذ العنصر التالي من `a`', 'Take the next item of `a`'), B('افحص الشرط `x > 3`', 'Check the condition `x > 3`'), B('احسب `x * 2`', 'Work out `x * 2`'), B('أضف الناتج إلى القائمة', 'Add the result to the list')], B('الشرط يُفحص على الأصل قبل التحويل، مع أنه مكتوب في الآخر.', 'The condition is checked on the original before it is transformed, though it is written last.'))
  ]
};
