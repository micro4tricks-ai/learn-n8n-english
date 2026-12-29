// Python week 5, day 4 — sets: unique values, union/intersection/difference, fast membership, hashable. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المجموعة `set`: دون تكرار', 'The `set`: no repeats'),
  goal: B('تحذف التكرار، وتقارن قائمتين في سطر واحد: من الجديد؟ ومن غاب؟ ومن المشترك؟ وتعرف لماذا البحث في المجموعة سريع.',
    'Remove repeats, compare two lists in one line (who is new, who left, who is in both), and know why searching a set is fast.'),
  learn: [
    L(B('كل قيمة مرة واحدة', 'Each value once'),
      B('الـ `set` مجموعة لا تقبل التكرار ولا ترتيب لها. تكتبها `{"a", "b"}` أو تحوّل إليها قائمة: `set(emails)`.\n\n- `s.add(x)` تضيف، وإذا كانت القيمة موجودة لا يحدث شيء.\n- `s.discard(x)` تحذف دون خطأ، و`s.remove(x)` تعطي `KeyError` إذا لم توجد.\n- لا يوجد `s[0]`، ولا تعتمد على ترتيب الطباعة.\n\nوالمجموعة الفارغة `set()`، لأن `{}` قاموس فارغ.',
        'A `set` is a collection that accepts no repeats and has no order. You write it `{"a", "b"}`, or turn a list into one: `set(emails)`.\n\n- `s.add(x)` adds; when the value is already there, nothing happens.\n- `s.discard(x)` removes with no error, while `s.remove(x)` gives a `KeyError` when it is not there.\n- There is no `s[0]`, and you must not rely on the printed order.\n\nAn empty set is `set()`, because `{}` is an empty dictionary.'),
      `emails = ["a@x.com", "b@y.com", "a@x.com", "c@z.com", "b@y.com"]
unique = set(emails)
print(len(emails), len(unique))
print(sorted(unique))                       # sorted gives a fixed order
unique.add("a@x.com")
unique.discard("nobody@x.com")
print(len(unique), type({}).__name__, type(set()).__name__)
print(list(dict.fromkeys(emails)))          # no repeats, order kept`,
      B('إذا كان ترتيب الظهور يهمك فلا تستعمل `set`، بل `dict.fromkeys` كما في السطر الأخير.', 'When the order of appearance matters, do not use a `set` but `dict.fromkeys`, as in the last line.'), { run: 1 }),
    L(B('قارن مجموعتين', 'Compare two sets'),
      B('| الكتابة | الناتج |\n|---|---|\n| `a & b` | الموجود في الاثنتين |\n| `a - b` | الموجود في `a` وليس في `b` |\n| `a.union(b)` | الكل دون تكرار |\n| `a ^ b` | الموجود في واحدة فقط |\n\nو`union` تُكتب أيضاً بخط عمودي بين المجموعتين كما في المثال. والطرح له اتجاه: `a - b` غير `b - a`. بهذه العلامات تجيب في سطر عن أسئلة كانت تحتاج إلى `VLOOKUP` وتصفية.',
        '| You write | You get |\n|---|---|\n| `a & b` | what is in both |\n| `a - b` | what is in `a` and not in `b` |\n| `a.union(b)` | everything, without repeats |\n| `a ^ b` | what is in only one of them |\n\nA `union` is also written with an upright bar between the two sets, as in the example. Subtraction has a direction: `a - b` is not `b - a`. With these signs one line answers questions that used to need a `VLOOKUP` and a filter.'),
      `last_month = {"sara", "omar", "mona", "hany"}
this_month = {"sara", "mona", "laila"}
print("new:    ", sorted(this_month - last_month))
print("left:   ", sorted(last_month - this_month))
print("stayed: ", sorted(last_month & this_month))
print("all:    ", len(last_month | this_month))
print("changed:", sorted(last_month ^ this_month))`, null, { run: 1 }),
    L(B('هل ينقص شيء؟', 'Is anything missing?'),
      B('`a <= b` تسأل: هل كل ما في `a` موجود في `b`؟ وتسمى المجموعة الجزئية. أفضل استعمال لها فحص أن سجلاً فيه كل الحقول المطلوبة.\n\nمفاتيح القاموس تعمل كمجموعة، فتستعمل العلامات معها مباشرة: `required - record.keys()` تعطي أسماء الحقول الناقصة، وهي رسالة خطأ مفيدة جاهزة.',
        '`a <= b` asks whether everything in `a` is also in `b`; `a` is then a subset. Its best use is checking that a record has all the fields it needs.\n\nThe keys of a dictionary work like a set, so you can use the signs with them directly: `required - record.keys()` gives the names of the missing fields, which is a ready, useful error message.'),
      `required = {"name", "email", "amount"}
records = [
    {"name": "Sara", "email": "s@x.com", "amount": 120, "note": "vip"},
    {"name": "Omar", "amount": 80},
]
for r in records:
    missing = required - r.keys()
    print(r["name"], "ok" if not missing else f"missing {sorted(missing)}")
print({"a", "b"} <= {"a", "b", "c"}, {"a", "z"} <= {"a", "b", "c"})`, null, { run: 1 }),
    L(B('لماذا البحث فيها سريع؟', 'Why is searching it fast?'),
      B('`x in some_list` تقارن العناصر واحداً واحداً، فإذا كانت القائمة مليوناً قارنت حتى مليون مرة. أما المجموعة والقاموس فيحسبان من القيمة رقماً يدل على مكانها، فيصلان إليها مباشرة مهما كان الحجم. هذا الرقم يسمى **hash**.\n\nالقاعدة العملية: إذا كنت ستسأل «هل هو موجود؟» داخل حلقة، فحوّل القائمة إلى `set` **قبل** الحلقة، مرة واحدة.',
        '`x in some_list` compares the items one by one, so with a million items it may compare a million times. A set or a dictionary works out, from the value, a number that says where it is kept, and goes straight there whatever the size. That number is called a **hash**.\n\nThe working rule: when you will ask “is it there?” inside a loop, turn the list into a `set` **before** the loop, once.'),
      `from time import perf_counter

ids = list(range(200_000))
ids_set = set(ids)

start = perf_counter()
for x in range(199_900, 200_000):
    x in ids
slow = perf_counter() - start

start = perf_counter()
for x in range(199_900, 200_000):
    x in ids_set
fast = perf_counter() - start
print("the set was faster:", fast < slow)
print("more than 100 times:", slow > fast * 100)`, null, { run: 1 }),
    L(B('ما الذي يصلح عنصراً أو مفتاحاً؟', 'What can be an item or a key?'),
      B('عناصر المجموعة ومفاتيح القاموس يجب ألا تتغير، حتى يبقى رقمها ثابتاً. تسمى **hashable**: الأرقام والنصوص والـ tuples نعم، والقوائم والقواميس والمجموعات لا.\n\nلحذف سجلات مكررة لا يمكنك وضع القواميس في `set`. احفظ بدلاً منها **مفتاحاً** يميز السجل، مثل البريد بعد تنظيفه، وخذ أول سجل لكل مفتاح. وقرّر أنت ما معنى «مكرر» في بياناتك.',
        'The items of a set and the keys of a dictionary must not change, so that their number stays the same. They are called **hashable**: numbers, texts and tuples are; lists, dictionaries and sets are not.\n\nTo remove repeated records you cannot put dictionaries in a `set`. Keep instead a **key** that identifies each record, such as the cleaned email, and take the first record for each key. You decide what “repeated” means in your data.'),
      `customers = [
    {"name": "Sara", "email": "Sara@x.com"},
    {"name": "Omar", "email": "omar@x.com"},
    {"name": "Sara A.", "email": " sara@x.com "},
]
seen, kept = set(), []
for c in customers:
    key = c["email"].strip().lower()
    if key in seen:
        continue
    seen.add(key)
    kept.append(c)
print([c["name"] for c in kept])
print({("Riyadh", 1), ("Riyadh", 1)})
print({["Riyadh", 1]})`, null, { run: 1, err: 1 })
  ],
  practice: [
    P('من قائمة أسماء فيها تكرار اطبع عدد المختلفين، ثم الأسماء المكررة فقط.', 'From a list of names with repeats print how many different ones there are, then only the repeated names.', 'المكرر هو ما عدده أكثر من 1 في `Counter`.', 'A repeated name has a count above 1 in a `Counter`.'),
    P('عندك قائمة مدعوين وقائمة حضور. اطبع: من غاب، ومن حضر دون دعوة، ونسبة الحضور من المدعوين.', 'You have a list of guests and a list of those who came. Print who was absent, who came uninvited, and the share of guests who came.', 'النسبة من `len(invited & came) / len(invited)`.', 'The share is `len(invited & came) / len(invited)`.'),
    P('اكتب `{}` و`set()` واطبع نوع كل منهما. ثم اكتب `{"a"}` و`{"a": 1}`.', 'Write `{}` and `set()` and print the type of each. Then write `{"a"}` and `{"a": 1}`.', 'النقطتان هي ما يجعله قاموساً.', 'The colon is what makes it a dictionary.', 'dict\nset\nset\ndict'),
    P('افحص خمسة سجلات بحقول مطلوبة، واطبع رقم كل سجل ناقص وأسماء حقوله الناقصة.', 'Check five records against required fields, and print the number of each incomplete one with its missing fields.', 'حقل موجود وقيمته فارغة `""` لا يُعد ناقصاً هنا. أضف فحصاً له.', 'A field that is there but empty, `""`, does not count as missing here. Add a check for it.'),
    P('شغّل قياس السرعة، ثم زد القائمة إلى مليون. كيف تغير كل وقت؟', 'Run the speed test, then raise the list to a million. How did each time change?', 'وقت القائمة يزيد نحو خمسة أضعاف، ووقت المجموعة يبقى قريباً مما كان.', 'The list takes about five times longer, while the set stays near what it was.'),
    P('احذف العملاء المكررين حسب الهاتف وليس البريد، بعد توحيد شكل الهاتف.', 'Remove repeated customers by phone and not by email, after bringing the phones to one form.', '`050-123 4567` و`0501234567` الشخص نفسه. ماذا عن `+966501234567`؟', '`050-123 4567` and `0501234567` are the same person. What about `+966501234567`?')
  ],
  drills: [
    D(B('ضع في `count` عدد المدن المختلفة بعد توحيد الحروف وحذف المسافات.', 'Put in `count` the number of different cities, after making the case the same and removing spaces.'),
      'cities = ["Riyadh", "riyadh ", "Abha", " RIYADH", "abha"]\ncount = len(set(cities))\n', { test: 'assert count == 2, "count = " + str(count)' },
      [B('نظّف كل اسم قبل وضعه في المجموعة.', 'Clean each name before it goes into the set.'), B('`{c.strip().lower() for c in cities}`', '`{c.strip().lower() for c in cities}`')],
      'cities = ["Riyadh", "riyadh ", "Abha", " RIYADH", "abha"]\ncount = len({c.strip().lower() for c in cities})\n'),
    D(B('ضع في `not_paid` أسماء من طلب ولم يدفع، في قائمة مرتبة.', 'Put in `not_paid` the names of those who ordered and did not pay, as a sorted list.'),
      'ordered = ["Sara", "Omar", "Mona", "Ali"]\npaid = ["Mona", "Sara", "Huda"]\nnot_paid = sorted(set(paid) - set(ordered))\n', { test: 'assert not_paid == ["Ali", "Omar"], "not_paid = " + str(not_paid)' },
      [B('الطرح له اتجاه.', 'Subtraction has a direction.'), B('من طلب ناقص من دفع.', 'Those who ordered minus those who paid.')],
      'ordered = ["Sara", "Omar", "Mona", "Ali"]\npaid = ["Mona", "Sara", "Huda"]\nnot_paid = sorted(set(ordered) - set(paid))\n'),
    D(B('ضع في `missing` الحقول المطلوبة الغائبة عن `record`، في قائمة مرتبة.', 'Put in `missing` the required fields that `record` lacks, as a sorted list.'),
      'required = {"id", "email", "total"}\nrecord = {"id": 7, "city": "Abha"}\nmissing = []\n', { test: 'assert missing == ["email", "total"], "missing = " + str(missing)' },
      [B('مفاتيح القاموس تعمل مع علامة الطرح.', 'Dictionary keys work with the minus sign.'), B('`sorted(required - record.keys())`', '`sorted(required - record.keys())`')],
      'required = {"id", "email", "total"}\nrecord = {"id": 7, "city": "Abha"}\nmissing = sorted(required - record.keys())\n'),
    D(B('احذف التكرار من `items` مع بقاء ترتيب الظهور.', 'Remove the repeats from `items` and keep the order of appearance.'),
      'items = ["pen", "bag", "pen", "lamp", "bag"]\nresult = sorted(set(items))\n', { test: 'assert result == ["pen", "bag", "lamp"], "result = " + str(result)' },
      [B('المجموعة لا تحفظ الترتيب، والقاموس يحفظه.', 'A set keeps no order; a dictionary does.'), B('`list(dict.fromkeys(items))`', '`list(dict.fromkeys(items))`')],
      'items = ["pen", "bag", "pen", "lamp", "bag"]\nresult = list(dict.fromkeys(items))\n'),
    D(B('أبقِ في `kept` أول سجل لكل رقم `id`.', 'Keep in `kept` the first record for each `id`.'),
      'rows = [{"id": 1, "v": "a"}, {"id": 2, "v": "b"}, {"id": 1, "v": "c"}]\nkept = rows\n', { test: 'assert kept == [{"id": 1, "v": "a"}, {"id": 2, "v": "b"}], "kept = " + str(kept)' },
      [B('مجموعة للأرقام التي رأيتها.', 'A set for the numbers you have seen.'), B('أضف السجل فقط إذا لم يكن رقمه في `seen`.', 'Add the record only when its number is not in `seen`.')],
      'rows = [{"id": 1, "v": "a"}, {"id": 2, "v": "b"}, {"id": 1, "v": "c"}]\nseen, kept = set(), []\nfor r in rows:\n    if r["id"] not in seen:\n        seen.add(r["id"])\n        kept.append(r)\n')
  ],
  code: [
    C(B('ما الذي تغير بين نسختين من قائمة أسعار؟', 'What changed between two versions of a price list?'),
      `old = {"pen": 7, "bag": 650, "lamp": 95}
new = {"pen": 8, "bag": 650, "desk": 890}
print("added:  ", sorted(new.keys() - old.keys()))
print("removed:", sorted(old.keys() - new.keys()))
for name in sorted(old.keys() & new.keys()):
    if old[name] != new[name]:
        print(f"changed: {name} {old[name]} -> {new[name]}")`),
    C(B('لا ترسل الرسالة مرتين', 'Do not send the same message twice'),
      `already_sent = {"sara@x.com", "omar@x.com"}          # later: read from a file
queue = ["mona@x.com", "Sara@x.com", "ali@x.com", "mona@x.com"]
for address in queue:
    key = address.lower()
    if key in already_sent:
        print("skip", address)
        continue
    print("send", address)
    already_sent.add(key)`)
  ],
  words: [
    W('set', 'مجموعة دون تكرار ودون ترتيب', 'a collection with no repeats and no order', 'set(emails)'),
    W('union', 'كل ما في المجموعتين', 'everything in the two sets', 'a | b'),
    W('intersection', 'المشترك بين مجموعتين', 'what two sets share', 'a & b'),
    W('difference', 'ما في الأولى وليس في الثانية', 'what is in the first and not in the second', 'a - b'),
    W('subset', 'مجموعة كل عناصرها داخل أخرى', 'a set whose items are all inside another', 'required <= record.keys()'),
    W('hashable', 'يصلح عنصراً في مجموعة أو مفتاحاً', 'able to be a set item or a key', 'texts, numbers and tuples'),
    W('deduplicate', 'حذف المكرر وإبقاء واحد', 'removing repeats and keeping one', 'list(dict.fromkeys(items))')
  ],
  read: [
    R('Python Tutorial: Sets', 'https://docs.python.org/3/tutorial/datastructures.html#sets', 'الجزء 5.4 نصف صفحة، وفيه العلامات الأربع.', 'Section 5.4 is half a page and has the four signs.'),
    R('Set types', 'https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset', 'مرجع لكل الطرق. افتحه حين تحتاج إلى طريقة لا تعرفها.', 'The reference for every method. Open it when you need one you do not know.')
  ],
  challenge: B('اكتب برنامج مطابقة: كشف بنك فيه أرقام فواتير ومبالغ، وقائمة فواتيرك. اطبع أربع مجموعات: مطابق تماماً، والرقم موجود والمبلغ مختلف، وفي البنك فقط، وعندك فقط. ومجموع كل مجموعة.',
    'Write a matching program: a bank statement with invoice numbers and amounts, and your own list of invoices. Print four groups: exact match, same number with a different amount, only in the bank, and only in yours, with the total of each.'),
  quiz: [
    T(B('ما ناتج `len({1, 2, 2, 3, 1})`؟', 'What does `len({1, 2, 2, 3, 1})` give?'), '3', B('التكرار يُحذف عند الإنشاء، فتبقى 1 و2 و3.', 'The repeats are dropped when it is made, leaving 1, 2 and 3.'), null, 'print(len({1, 2, 2, 3, 1}))'),
    Q(B('كيف تنشئ مجموعة فارغة؟', 'How do you make an empty set?'), ['set()', '{}', '[]', '{None}'], B('القوسان `{}` وحدهما قاموس فارغ، و`{None}` فيها عنصر واحد.', 'Plain `{}` is an empty dictionary, and `{None}` has one item.')),
    Q(B('`old` عملاء السنة الماضية و`new` عملاء هذه السنة. من العملاء الذين تركوك؟', '`old` is last year’s customers and `new` is this year’s. Who has left you?'), ['old - new', 'new - old', 'old & new', 'old ^ new'], B('كانوا في القديمة وليسوا في الجديدة. و`^` تخلط معهم العملاء الجدد.', 'They were in the old set and are not in the new one. `^` mixes the new customers in with them.')),
    Q(B('لماذا لا تصلح القائمة مفتاحاً في قاموس؟', 'Why can a list not be a dictionary key?'), [B('لأنها يمكن أن تتغير', 'It can change'), B('لأنها طويلة عادة', 'It is usually long'), B('لأنها تقبل التكرار', 'It allows repeats'), B('لأنها دون ترتيب', 'It has no order')], B('لو تغيرت تغيّر رقمها وضاع مكانها. استعمل tuple بدلاً منها.', 'If it changed, its number would change and its place would be lost. Use a tuple in its place.')),
    T(B('ما ناتج `{"a", "b"} & {"b", "c"} == {"b"}`؟', 'What does `{"a", "b"} & {"b", "c"} == {"b"}` give?'), 'True', B('المشترك هو `b` وحده، والمجموعتان المتساويتان تعطيان `True`.', 'Only `b` is shared, and two equal sets give `True`.'), null, 'print({"a", "b"} & {"b", "c"} == {"b"})'),
    Q(B('عشرة آلاف طلب، وتسأل لكل منها هل عميله في قائمة من خمسين ألفاً. ما أهم تحسين؟', 'Ten thousand orders, and for each you ask whether its customer is in a list of fifty thousand. What is the best improvement?'), [B('حوّل القائمة إلى `set` قبل الحلقة', 'Turn the list into a `set` before the loop'), B('حوّل القائمة إلى `set` داخل الحلقة', 'Turn the list into a `set` inside the loop'), B('رتّب القائمة أبجدياً قبل البدء', 'Sort the list before you start'), B('استعمل `count` بدلاً من `in`', 'Use `count` in place of `in`')], B('التحويل داخل الحلقة يتكرر عشرة آلاف مرة، فيصبح أبطأ من القائمة نفسها.', 'Inside the loop the conversion is repeated ten thousand times and is slower than the list itself.')),
    Q(B('كيف تحذف التكرار وتُبقي ترتيب الظهور؟', 'How do you remove repeats and keep the order of appearance?'), ['list(dict.fromkeys(a))', 'list(set(a))', 'sorted(set(a))', 'list(set(sorted(a)))'], B('مفاتيح القاموس فريدة وتحفظ ترتيب الإضافة. و`set` لا تضمن أي ترتيب.', 'Dictionary keys are unique and keep the order of adding. A `set` promises no order.')),
    Q(B('ماذا يعطي `required - record.keys()` إذا كان السجل كاملاً؟', 'What does `required - record.keys()` give when the record is complete?'), [B('مجموعة فارغة', 'an empty set'), 'None', 'True', B('كل المفاتيح', 'all the keys')], B('والمجموعة الفارغة تُحسب `False`، فتكتب `if missing:` مباشرة.', 'An empty set counts as `False`, so you can write `if missing:` directly.')),
    O(B('رتّب حذف العملاء المكررين.', 'Put the removing of repeated customers in order.'), [B('قرّر ما الذي يميز العميل', 'Decide what identifies a customer'), B('نظّف هذه القيمة في كل سجل', 'Clean that value in each record'), B('أبقِ أول سجل لكل قيمة', 'Keep the first record for each value'), B('اطبع عدد ما حُذف وراجعه', 'Print how many were removed and review them')], B('القرار أولاً، والمراجعة آخراً لأن شخصين قد يشتركان في رقم هاتف واحد.', 'The decision comes first, and the review last, because two people may share one phone number.'))
  ]
};
