// Python week 25, day 3 — a line of generators: one item at a time, memory measured, yield from, groupby and pairwise, how a generator ends.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('خط عمل من المولدات', 'A work line of generators'),
  goal: B('تعالج ملفاً أكبر من ذاكرة جهازك بمراحل صغيرة، كل واحدة تُختبر وحدها، وتعرف متى تعمل كل مرحلة ومتى تنتهي.',
    'You work through a file that is larger than your memory in small stages, each of which is tested by itself. And you know when each stage runs, and when it ends.'),
  learn: [
    L(B('سطر واحد يمر في كل مرة', 'One line passes at a time'),
      B('ملف سجل فيه ملايين الأسطر، وتريد عدد الأخطاء في كل ساعة. لو قرأته كله في قائمة امتلأت الذاكرة. ولو كتبت حلقة واحدة تفعل كل شيء صعب اختبارها.\n\nالحل خط عمل: كل مرحلة **مولد** يأخذ من الذي قبله:\n\n```\nlines  = open("app.log", encoding="utf-8")\nclean  = not_empty(lines)\nrows   = parse(clean)\nerrors = (row for row in rows if row["level"] == "ERROR")\n```\n\nبعد هذه الأسطر الأربعة **لم يُقرأ شيء**. أنت بنيت الأنابيب فقط. ثم يطلب السطر الأخير، `sum` أو `for`، عنصراً، فيطلبه كل واحد من الذي قبله، ويمر سطر واحد من أول الخط إلى آخره. ثم السطر الذي بعده.\n\nالفوائد:\n\n- الذاكرة ثابتة مهما كبر الملف.\n- كل مرحلة دالة قصيرة، تختبرها بقائمة من ثلاثة أسطر.\n- تضيف مرحلة أو تحذفها دون لمس الباقي.\n- إن توقفت مبكراً لا يُقرأ الباقي.\n\nوالمراحل تقبل أي شيء يُدار عليه: قائمة في الاختبار، وملفاً في العمل. فلا تكتب `open` داخل مرحلة التحليل.',
        'A log file has millions of lines, and you want the number of errors in each hour. If you read it all into a list, the memory is full. If you write one loop that does everything, it is hard to test.\n\nThe answer is a work line: each stage is a **generator** that takes from the one before it:\n\n```\nlines  = open("app.log", encoding="utf-8")\nclean  = not_empty(lines)\nrows   = parse(clean)\nerrors = (row for row in rows if row["level"] == "ERROR")\n```\n\nAfter these four lines **nothing has been read**. You have only laid the pipes. Then the last line, a `sum` or a `for`, asks for an item. Each one asks the one before it, and a single line goes from the start to the end. Then the next line.\n\nWhat you gain:\n\n- The memory stays the same, however large the file is.\n- Each stage is a short function that you test with a list of three lines.\n- You add a stage, or take one out, without touching the others.\n- If you stop early, the rest is never read.\n\nThe stages take anything that can be looped over: a list in the test, a file at work. So do not write an `open` inside the stage that parses.'),
      `def read(lines):
    for number, line in enumerate(lines, start=1):
        print("  read", number)
        yield line.strip()

def parse(lines):
    for line in lines:
        if line:
            time, level, text = line.split(" ", 2)
            yield {"hour": time[:2], "level": level, "text": text}

def errors(rows):
    return (row for row in rows if row["level"] == "ERROR")

log = ["09:01 INFO started", "", "09:14 ERROR no answer from the bank",
       "10:02 INFO order 12", "10:40 ERROR printer is off", "11:00 INFO closed"]

line = errors(parse(read(log)))
print("built, and nothing is read yet")

for row in line:
    print(row["hour"], row["text"])
    if "printer" in row["text"]:
        break                                  # line 6 is never read

print(sum(1 for row in errors(parse(iter(log)))), "errors in the whole log")   # the same stages, without the first`,
      B('أضفت `print(list(rows))` بين مرحلتين لترى ما فيها. طبع كل شيء، ثم خرج التقرير فارغاً: أنت استهلكت المولد قبل المرحلة التالية.', 'You put a `print(list(rows))` between two stages to see what was there. It printed it all, and then the report was empty: you had used up the generator before the next stage came.'), { run: 1 }),
    L(B('كم يوفر حقاً؟ قسه', 'How much does it really save? Measure it'),
      B('لا تصدق «أخف في الذاكرة» حتى تراه. `tracemalloc` من المكتبة القياسية يعطيك أعلى ما وصلت إليه الذاكرة:\n\n```\ntracemalloc.start()\nwork()\nnow, peak = tracemalloc.get_traced_memory()\ntracemalloc.stop()\n```\n\nفي المثال نجمع عموداً من مئتي ألف سطر بطريقتين. على جهازنا وصلت القائمة إلى نحو 17 ميغابايت، ولم يصل المولد إلى جزء من مئة من ميغابايت واحد. ولو صار الملف مليوني سطر لتضاعفت الأولى عشر مرات، وبقي الثاني كما هو.\n\n**ومتى لا يفيد؟**\n\n- **الترتيب** يحتاج إلى كل العناصر. `sorted(generator)` يصنع قائمة.\n- تحتاج إلى البيانات أكثر من مرة، أو إلى طولها.\n- البيانات صغيرة. قائمة من ألف عنصر أسهل في الفحص، وأسرع قليلاً أيضاً.\n\nفالقاعدة: قائمة حين تتسع الذاكرة مرات كثيرة، ومولد حين لا تعرف كم سيأتي.\n\nوانتبه إلى قوسين يفسدان كل شيء: `sum([f(x) for x in rows])` تبني قائمة أولاً. واحذف المعقوفين فقط: `sum(f(x) for x in rows)`.',
        'Do not believe “it needs less memory” until you see it. `tracemalloc` from the standard library gives you the highest point that the memory reached:\n\n```\ntracemalloc.start()\nwork()\nnow, peak = tracemalloc.get_traced_memory()\ntracemalloc.stop()\n```\n\nThe example adds up a column of two hundred thousand lines in two ways. On our computer the list went up to about 17 megabytes, and the generator did not reach a hundredth of one megabyte. With two million lines, the first would be ten times as much, and the second would stay as it is.\n\n**And when does it not help?**\n\n- **Sorting** needs all of the items. `sorted(generator)` makes a list.\n- You need the data more than once, or their length.\n- The data are small. A list of a thousand items is easier to look into, and a little quicker too.\n\nSo the rule is: a list when it fits into the memory many times over, and a generator when you do not know how much will come.\n\nMind two brackets that spoil it all: `sum([f(x) for x in rows])` builds a list first. Just take the square ones out: `sum(f(x) for x in rows)`.'),
      `import tracemalloc

def lines(count):
    for number in range(count):
        yield f"{number},order,{number % 500}"

def peak(work):
    tracemalloc.start()
    result = work()
    highest = tracemalloc.get_traced_memory()[1]
    tracemalloc.stop()
    return result, highest / 1_000_000

def with_a_list():
    rows = list(lines(200_000))
    return sum([int(row.split(",")[2]) for row in rows])

def with_a_generator():
    return sum(int(row.split(",")[2]) for row in lines(200_000))

total, big = peak(with_a_list)
same, small = peak(with_a_generator)
print("the same total:", total == same)
print("the list needs more than 5 MB:", big > 5)
print("the generator needs less than 0.1 MB:", small < 0.1)
print("times as much:", "over 100" if big / small > 100 else round(big / small))`,
      B('قلبت كل القوائم في برنامجك إلى مولدات «لأنها أفضل». ثم نادى جزء `len(rows)` فوقع خطأ، وآخر دار مرتين فوجدها فارغة.', 'You turned each list in your program into a generator, “because it is better”. Then one part called `len(rows)` and failed, and another looped twice and found nothing.'), { run: 1 }),
    L(B('`yield from`: مولد داخل مولد', '`yield from`: a generator inside a generator'),
      B('مولد يريد أن يمرر كل ما عند مولد آخر. الطريق الطويل حلقة:\n\n```\nfor item in other():\n    yield item\n```\n\nوالقصير سطر: `yield from other()`. وهو يقبل أي شيء يُدار عليه: قائمة، أو ملف، أو نص.\n\n**استعماله الأول: جمع مصادر.** ملفات الشهر الاثنا عشر تصير تياراً واحداً، والمرحلة التي بعدها لا تعرف أنها ملفات كثيرة.\n\n**والثاني، وهو الأهم: بيانات متداخلة** لا تعرف عمقها: مجلدات في مجلدات، أو فئات متجر، أو ردود على ردود. الدالة تنادي نفسها على كل فرع، و`yield from` ترفع ما يخرج منه إلى الأعلى:\n\n```\ndef walk(node, path=()):\n    for name, child in node.items():\n        if isinstance(child, dict):\n            yield from walk(child, path + (name,))\n        else:\n            yield path + (name,), child\n```\n\nولو كتبت `walk(child)` وحدها بلا `yield from` لما حدث شيء: نداء المولد يصنعه ولا يشغّله. وهذا أكثر خطأ شائع هنا، ولا رسالة له.',
        'A generator wants to pass on all that another one has. The long way is a loop:\n\n```\nfor item in other():\n    yield item\n```\n\nand the short way is one line: `yield from other()`. It takes anything that can be looped over: a list, a file or a text.\n\n**The first use: joining sources.** The twelve files of a year become one stream, and the stage after it does not know that there are many files.\n\n**The second, which matters more: nested data** whose depth you do not know: folders in folders, the categories of a shop, answers to answers. The function calls itself on each branch, and `yield from` lifts what comes out of it to the top:\n\n```\ndef walk(node, path=()):\n    for name, child in node.items():\n        if isinstance(child, dict):\n            yield from walk(child, path + (name,))\n        else:\n            yield path + (name,), child\n```\n\nIf you wrote `walk(child)` by itself, without the `yield from`, nothing would happen: calling a generator makes it, and does not run it. This is the most common mistake here, and it has no message.'),
      `def walk(node, path=()):
    """Every price in a shop, however deep the categories go."""
    for name, child in node.items():
        if isinstance(child, dict):
            yield from walk(child, path + (name,))
        else:
            yield " > ".join(path + (name,)), child

shop = {"drinks": {"hot": {"coffee": 12, "tea": 6}, "water": 2},
        "bread": 3,
        "gifts": {"cups": {"small": 20, "large": 35}}}

for name, price in walk(shop):
    print(f"{name:<22} {price:>4}")

print("the highest:", max(walk(shop), key=lambda pair: pair[1]))

def all_lines(*sources):
    for source in sources:
        yield from source

january, february = ["A-1,50", "A-2,70"], ["A-3,20"]
print(sum(int(line.split(",")[1]) for line in all_lines(january, february)))

def forgot(node):
    for child in node.values():
        if isinstance(child, dict):
            forgot(child)                      # made, and thrown away
        else:
            yield child

print(list(forgot(shop)))`,
      B('استعملت `yield walk(child)` بدل `yield from`. خرج مولد داخل النتائج، فظهر في التقرير نص مثل `<generator object walk at 0x...>`.', 'You used `yield walk(child)` in place of `yield from`. A generator came out among the results, and the report showed a text like `<generator object walk at 0x...>`.'), { run: 1 }),
    L(B('المتجاورات: `groupby` و`pairwise` و`accumulate`', 'Neighbours: `groupby`, `pairwise` and `accumulate`'),
      B('في الأسبوع السابع عرفت `batched` و`chain` و`islice`. وهذه ثلاث أدوات أخرى من `itertools`، وكلها تنظر إلى العناصر المتجاورة:\n\n| الأداة | ما تعطيك | سؤال من العمل |\n|---|---|---|\n| `groupby(rows, key)` | كل مجموعة متجاورة | مبيعات كل يوم |\n| `pairwise(rows)` | كل عنصر مع الذي بعده | كم مضى بين كل طلبين؟ |\n| `accumulate(numbers)` | المجموع الجاري | الرصيد بعد كل حركة |\n\n**`groupby` ليست مثل التي في SQL.** تبدأ مجموعة جديدة كلما **تغير** المفتاح. فإن كانت الصفوف غير مرتبة جاءت المجموعة نفسها مرات. فإما أن ترتب أولاً **بالمفتاح نفسه**، وإما أن تجمع في قاموس، ولا تحتاج حينها إلى ترتيب.\n\nوميزتها حين تكون البيانات مرتبة من مصدرها، كالسجلات: تعالج شهراً كاملاً ويوم واحد فقط في الذاكرة.\n\n**ومجموعتها مولد يُستهلك.** حين تنتقل إلى المجموعة التالية تفرغ السابقة. فاستعملها في مكانها، أو احفظها بـ `list(group)`.\n\nوأحياناً تكون القفزات نفسها هي المطلوب: خمسة أخطاء متتالية دون نجاح بينها. و`groupby` تعطيك هذا مباشرة، ولا يعطيه القاموس.',
        'In week seven you met `batched`, `chain` and `islice`. Here are three more from `itertools`, and all of them look at items that stand next to each other:\n\n| Tool | What you get | A question from work |\n|---|---|---|\n| `groupby(rows, key)` | each group of neighbours | the sales of each day |\n| `pairwise(rows)` | each item with the one after it | how long was it between two orders? |\n| `accumulate(numbers)` | the running total | the balance after each movement |\n\n**`groupby` is not like the one in SQL.** It starts a new group whenever the key **changes**. If the rows are not sorted, the same group comes several times. So either you sort first **by the same key**, or you collect in a dictionary, and then you need no sorting.\n\nIts strength is with data that come sorted, such as logs: you work through a whole month with only one day in the memory.\n\n**Its group is a generator that gets used up.** When you move on to the next group, the one before is empty. So use it where you are, or keep it with `list(group)`.\n\nSometimes the changes themselves are what you want: five errors in a row, with no success between them. `groupby` gives you that at once, and a dictionary cannot.'),
      `from datetime import datetime
from itertools import accumulate, groupby, pairwise

orders = [("2027-03-01", 40), ("2027-03-01", 25), ("2027-03-02", 90), ("2027-03-01", 5)]

print([(day, sum(total for _, total in group)) for day, group in groupby(orders, key=lambda o: o[0])])
orders.sort(key=lambda o: o[0])                # the same key as below
print([(day, sum(total for _, total in group)) for day, group in groupby(orders, key=lambda o: o[0])])

times = [datetime(2027, 3, 1, 9, 0), datetime(2027, 3, 1, 9, 4), datetime(2027, 3, 1, 11, 30)]
for before, after in pairwise(times):
    minutes = (after - before).seconds // 60
    print(f"{after:%H:%M} after {minutes} minutes", "<- a long silence" if minutes > 60 else "")

print(list(accumulate([500, -120, -300, 250], initial=1000)))     # the balance

answers = "ok ok fail fail fail ok fail".split()
runs = [(answer, len(list(group))) for answer, group in groupby(answers)]
print(runs)
print("longest row of failures:", max(count for answer, count in runs if answer == "fail"))`,
      B('جمعت المبيعات بـ `groupby` على بيانات من ملفين. ظهر الأول من مارس مرتين في التقرير، وكل واحدة بنصف المبلغ.', 'You added up the sales with `groupby` on data from two files. The first of March came twice in the report, each time with half of the amount.'), { run: 1 }),
    L(B('كيف ينتهي المولد؟', 'How does a generator end?'),
      B('**متى يُغلق الملف؟** إن فتحته داخل المولد بـ `with` فإنه يبقى مفتوحاً ما دام المولد حياً. ويُغلق في ثلاث حالات: انتهت الأسطر، أو وقع خطأ، أو أُغلق المولد.\n\nوحين تترك الحلقة بـ `break` يغلقه بايثون حين لا يبقى أحد يشير إليه. وهذا يحدث فوراً عادة، لكن لا تعتمد عليه في اتصال بقاعدة. اطلبه صراحة:\n\n```\nwith closing(read_rows(path)) as rows:\n    for row in rows: ...\n```\n\nو`closing` من `contextlib` تنادي `rows.close()` في كل الأحوال. وعندها يعمل ما في `finally` داخل المولد.\n\n**متى يظهر الخطأ؟** متأخراً! جسم المولد لا يعمل عند النداء. فـ`read_rows("wrong.csv")` تمر بسلام، ويأتي `FileNotFoundError` بعد خمسين سطراً، عند أول `for`، بعيداً عن سببه.\n\nوالعلاج دالة عادية تفحص، ثم تعيد المولد:\n\n```\ndef batches(rows, size):\n    if size < 1:\n        raise ValueError(...)        # الآن\n    return _batches(rows, size)      # لاحقاً\n```\n\nلا `yield` في الأولى، فهي تعمل فوراً. وهذه عادة المكتبات الجيدة.',
        '**When is the file closed?** If you open it inside the generator, in a `with`, it stays open as long as the generator lives. It is closed in three cases: the lines are over, there was an error, or the generator was closed.\n\nWhen you leave the loop with a `break`, Python closes it once nobody points to it. That is usually at once, but do not count on it for a connection to a database. Ask for it plainly:\n\n```\nwith closing(read_rows(path)) as rows:\n    for row in rows: ...\n```\n\n`closing` from `contextlib` calls `rows.close()` in every case. Then whatever stands in a `finally` inside the generator runs.\n\n**When does an error show?** Late! The body of a generator does not run at the call. So `read_rows("wrong.csv")` passes in peace, and the `FileNotFoundError` comes fifty lines later, at the first `for`, far from its cause.\n\nThe cure is an ordinary function that checks, and then returns the generator:\n\n```\ndef batches(rows, size):\n    if size < 1:\n        raise ValueError(...)        # now\n    return _batches(rows, size)      # later\n```\n\nThere is no `yield` in the first one, so it runs at once. Good libraries do it this way.'),
      `from contextlib import closing

def rows_of(name):
    print("open", name)
    try:
        for number in range(1, 1000):
            yield f"{name}:{number}"
    finally:
        print("close", name)

with closing(rows_of("orders")) as rows:
    for row in rows:
        if row.endswith(":2"):
            print("found", row)
            break
print("the file is closed here, for sure")

def late(size):
    if size < 1:
        raise ValueError("size must be 1 or more")
    yield from range(size)

def early(size):
    if size < 1:
        raise ValueError("size must be 1 or more")
    return (number for number in range(size))

for make in (late, early):
    try:
        numbers = make(0)
        print(make.__name__, "said nothing at the call")
        list(numbers)
    except ValueError as error:
        print(make.__name__, "->", error)`,
      B('`try` حول `rows = read_rows(path)` فقط. مر النداء دائماً، والخطأ جاء في الحلقة خارج `try`، فتوقف البرنامج في الليل.', 'The `try` stood only around `rows = read_rows(path)`. The call always passed, and the error came in the loop, outside of the `try`. So the program stopped in the night.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول احذف `break` وشغّله، ثم أعده وقارن أسطر `read`.', 'In the first example, take the `break` out and run it. Then put it back, and compare the `read` lines.', 'من دونه يُقرأ السطر 6. ومعه يتوقف عند 5.', 'Without it, line 6 is read. With it, the reading stops at 5.'),
    P('أضف مرحلة `only_after(rows, "10")` بين `parse` و`errors`، دون تغيير أي دالة أخرى.', 'Add a stage `only_after(rows, "10")` between `parse` and `errors`, without changing any other function.', 'خطأ واحد: `10 printer is off`.', 'One error: `10 printer is off`.'),
    P('قس ذاكرة سكربت لك يقرأ ملفاً كبيراً بـ `tracemalloc`، ثم اجعل القراءة مولداً وقس مرة أخرى.', 'Measure the memory of a script of yours that reads a large file, with `tracemalloc`. Then make the reading a generator, and measure again.', 'رقمان تكتبهما في الـ commit.', 'Two numbers that you write into the commit.'),
    P('اكتب بـ `yield from` دالة تمر على كل ملفات مجلد وما تحته، وقارنها بـ `Path.rglob("*")`.', 'With `yield from`, write a function that goes through all of the files in a folder and below it, and compare it with `Path.rglob("*")`.', 'العدد نفسه. وفي عملك استعمل الجاهزة.', 'The same count. At work, use the ready one.'),
    P('استخرج من سجل خادمك أطول صمت بين سطرين بـ `pairwise`.', 'Find the longest silence between two lines in the log of your server, with `pairwise`.', 'وقت ومدة. وكثيراً ما يكشف ذلك توقفاً لم يلاحظه أحد.', 'A time and a length. It often shows a stop that nobody noticed.'),
    P('ضع `print("close")` في `finally` داخل مولد لك، ثم اتركه بـ `break` مع `closing` ومن دونها.', 'Put a `print("close")` in a `finally` inside a generator of yours, and leave it with a `break`, with `closing` and without.', 'مع `closing` يظهر السطر في مكان تعرفه دائماً.', 'With `closing`, the line always comes at a place that you know.')
  ],
  drills: [
    D(B('هذه الدالة تقرأ كل شيء في قائمة. اجعل `paid_totals(lines)` مولداً يعطي مبالغ الطلبات المدفوعة أعداداً صحيحة، سطراً بسطر. الشكل `رقم,حالة,مبلغ`. تخطَّ الفارغ وما يبدأ بـ `#` وما ليس مبلغه أرقاماً.', 'This function reads everything into a list. Make `paid_totals(lines)` a generator that gives the totals of the paid orders as whole numbers, line by line. The form is `number,status,total`. Skip empty lines, lines that start with `#`, and those whose total is not made of digits.'),
      `def paid_totals(lines):
    rows = [line.split(",") for line in list(lines)]
    return [int(total) for number, status, total in rows if status == "paid"]
`,
      { test: `read = []
def source():
    for line in ["# orders", "", "A-1,paid,50", "A-2,new,70", "A-3,paid,soon", "A-4,paid,30", "A-5,paid,20"]:
        read.append(line)
        yield line + "\\n"
totals = paid_totals(source())
assert read == [], "nothing is read before the first item is asked for"
assert next(totals) == 50 and read[-1] == "A-1,paid,50", "read only as far as you need"
assert list(totals) == [30, 20], "the rest: 30 and 20"
assert list(paid_totals([])) == []` },
      [B('حلقة واحدة، وفي أولها `line = line.strip()`، وفي آخرها `yield int(total)`.', 'One loop, which starts with `line = line.strip()` and ends with `yield int(total)`.'), B('`continue` للفارغ والتعليق قبل `split`. و`total.isdecimal()` قبل `int`.', '`continue` for the empty ones and the comments, before the `split`. And `total.isdecimal()` before the `int`.')],
      `def paid_totals(lines):
    for line in lines:
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        number, status, total = line.split(",")
        if status == "paid" and total.isdecimal():
            yield int(total)
`),
    D(B('اكتب المولد `comments(post)`: كل تعليق ومن ردوده إلى أي عمق، بترتيب القراءة، على شكل `(depth, text)`. للتعليق `text` وقد يكون له `replies`. العمق يبدأ من 0.', 'Write the generator `comments(items)`: each comment, and its answers to any depth, in reading order, as `(depth, text)`. A comment has a `text`, and may have `replies`. The depth starts at 0.'),
      `def comments(items, depth=0):
    for item in items:
        yield depth, item["text"]
        comments(item.get("replies", []), depth + 1)
`,
      { test: `thread = [{"text": "nice", "replies": [{"text": "thanks", "replies": [{"text": "welcome"}]}, {"text": "agreed", "replies": []}]}, {"text": "how much?"}]
assert list(comments(thread)) == [(0, "nice"), (1, "thanks"), (2, "welcome"), (1, "agreed"), (0, "how much?")], list(comments(thread))
assert list(comments([])) == []
deep = {"text": "0"}
for n in range(1, 50):
    deep = {"text": str(n), "replies": [deep]}
assert max(d for d, _ in comments([deep])) == 49, "to any depth"
assert next(iter(comments(thread))) == (0, "nice"), "still a generator"` },
      [B('السطر الأخير يصنع مولداً ويتركه. ما الكلمتان اللتان تخرجان ما فيه؟', 'The last line makes a generator and leaves it. Which two words bring out what is in it?')],
      `def comments(items, depth=0):
    for item in items:
        yield depth, item["text"]
        yield from comments(item.get("replies", []), depth + 1)
`),
    D(B('اكتب المولد `missing_numbers(numbers)`: الأرقام الناقصة بين أول رقم وآخر رقم في سلسلة فواتير مرتبة. مثال: `[1, 2, 5, 7]` تعطي `3` ثم `4` ثم `6`. القائمة قد تكون مولداً، وقد يتكرر رقم.', 'Write the generator `missing_numbers(numbers)`: the numbers that are missing between the first and the last of a sorted series of invoices. For example, `[1, 2, 5, 7]` gives `3`, then `4`, then `6`. The input may be a generator, and a number may come twice.'),
      `def missing_numbers(numbers):
    for i in range(len(numbers)):
        if numbers[i + 1] - numbers[i] > 1:
            yield numbers[i] + 1
`,
      { test: `assert list(missing_numbers([1, 2, 5, 7])) == [3, 4, 6], list(missing_numbers([1, 2, 5, 7]))
assert list(missing_numbers(iter([1041, 1042, 1042, 1044]))) == [1043], "a generator, and a number that comes twice"
assert list(missing_numbers([])) == list(missing_numbers([9])) == []
from itertools import count
endless = missing_numbers(n for n in count(1) if n % 3)
assert [next(endless) for _ in range(3)] == [3, 6, 9], "do not wait for the end"` },
      [B('`pairwise(numbers)` تعطي كل رقم مع الذي بعده، وتقبل المولد.', '`pairwise(numbers)` gives each number with the one after it, and takes a generator.'), B('ما بين الرقمين هو `range(before + 1, after)`، وهو فارغ إن كانا متجاورين.', 'What is between two numbers is `range(before + 1, after)`, which is empty if they are neighbours.')],
      `from itertools import pairwise


def missing_numbers(numbers):
    for before, after in pairwise(numbers):
        yield from range(before + 1, after)
`),
    D(B('التقرير يكرر الأيام. أصلح `by_day(orders)`: ‏`[(day, count, total), ...]` مرتبة باليوم، وكل يوم مرة واحدة، ولا تغيّر القائمة التي وصلتك.', 'The report repeats the days. Cure `by_day(orders)`: it gives `[(day, count, total), ...]` in the order of the days, each day once, and leaves the list that it was given as it was.'),
      `from itertools import groupby


def by_day(orders):
    report = []
    for day, group in groupby(orders, key=lambda order: order["day"]):
        report.append((day, len(list(group)), sum(order["total"] for order in group)))
    return report
`,
      { test: `orders = [{"day": "03-02", "total": 90}, {"day": "03-01", "total": 40}, {"day": "03-02", "total": 10}, {"day": "03-01", "total": 5}]
before = [dict(o) for o in orders]
assert by_day(orders) == [("03-01", 2, 45), ("03-02", 2, 100)], by_day(orders)
assert orders == before, "the list that you were given must stay as it was"
assert by_day(iter(orders)) == [("03-01", 2, 45), ("03-02", 2, 100)], "a generator works too"
assert by_day([]) == []` },
      [B('خطآن: الصفوف غير مرتبة، و`group` تفرغ بعد أول استعمال.', 'Two mistakes: the rows are not sorted, and `group` is empty after its first use.'), B('`sorted(orders, key=...)` بالمفتاح نفسه، ثم `rows = list(group)`.', '`sorted(orders, key=...)` with the same key, and then `rows = list(group)`.')],
      `from itertools import groupby


def by_day(orders):
    def day_of(order):
        return order["day"]

    report = []
    for day, group in groupby(sorted(orders, key=day_of), key=day_of):
        totals = [order["total"] for order in group]
        report.append((day, len(totals), sum(totals)))
    return report
`),
    D(B('اكتب `in_batches(rows, size)`: قوائم من `size` صفوف، والأخيرة قد تكون أقصر. حجم أقل من 1 يرفع `ValueError` **عند النداء**، لا عند أول عنصر. ولا يقرأ أكثر من الدفعة التي يعطيها.', 'Write `in_batches(rows, size)`: lists of `size` rows, where the last may be shorter. A size below 1 raises a `ValueError` **at the call**, and not at the first item. It reads no more than the batch that it gives.'),
      `def in_batches(rows, size):
    if size < 1:
        raise ValueError("size must be 1 or more")
    batch = []
    for row in rows:
        batch.append(row)
        if len(batch) == size:
            yield batch
`,
      { test: `try:
    in_batches([1, 2], 0)
except ValueError:
    pass
else:
    raise AssertionError("the error must come at the call")
assert list(in_batches(range(5), 2)) == [[0, 1], [2, 3], [4]], "the last one may be shorter"
assert list(in_batches([], 3)) == [] and list(in_batches([1, 2], 2)) == [[1, 2]], "no empty batch at the end"
read = []
def source():
    for n in range(10):
        read.append(n)
        yield n
batches = in_batches(source(), 3)
assert read == [], "nothing is read at the call"
first = next(batches)
assert first == [0, 1, 2] and read == [0, 1, 2], f"read only three for the first batch, not {len(read)}"
next(batches)
assert first == [0, 1, 2], "each batch is a list of its own"` },
      [B('دالتان: الأولى تفحص وتعيد `_batches(rows, size)`، والثانية فيها `yield`.', 'Two functions: the first checks and returns `_batches(rows, size)`, and the second has the `yield`.'), B('أو أقصر: `return (list(b) for b in batched(rows, size))`، فلا `yield` في الدالة.', 'Or shorter: `return (list(b) for b in batched(rows, size))`, so there is no `yield` in the function.')],
      `from itertools import batched


def in_batches(rows, size):
    if size < 1:
        raise ValueError("size must be 1 or more")
    return (list(batch) for batch in batched(rows, size))
`)
  ],
  code: [
    C(B('كل سجلات المجلد تيار واحد، والمضغوط منها أيضاً', 'All the logs of a folder as one stream, and the zipped ones too'), `import gzip
import tempfile
from pathlib import Path

def log_lines(folder, pattern="*.log*"):
    """(file name, line number, line) for each line of all files, in the order of their names."""
    for path in sorted(Path(folder).glob(pattern)):
        opener = gzip.open if path.suffix == ".gz" else open
        with opener(path, "rt", encoding="utf-8", errors="replace") as file:
            for number, line in enumerate(file, start=1):
                yield path.name, number, line.rstrip("\\n")

with tempfile.TemporaryDirectory() as folder:
    with gzip.open(Path(folder, "app.log.1.gz"), "wt", encoding="utf-8") as file:
        file.write("09:00 INFO start\\n09:05 ERROR no paper\\n")
    Path(folder, "app.log.2").write_text("10:00 ERROR no answer\\n", encoding="utf-8")
    for name, number, line in log_lines(folder):
        if " ERROR " in line:
            print(f"{name}:{number}: {line}")`),
    C(B('مرحلة تخبرك كم مر، وتوضع في أي مكان من الخط', 'A stage that tells how many passed, for any place in the line'), `def watched(rows, name, every=1000, tell=print):
    """Passes each row on unchanged, and counts."""
    count = 0
    try:
        for count, row in enumerate(rows, start=1):
            if count % every == 0:
                tell(f"{name}: {count:,}")
            yield row
    finally:
        tell(f"{name}: {count:,} in all")

rows = watched(range(2500), "read")
even = watched((n for n in rows if n % 2 == 0), "even", every=1000)
print("sum", sum(even))`)
  ],
  words: [
    W('stage', 'مرحلة من مراحل العمل', 'one step of a longer work line', 'Each stage takes a line and gives a row.'),
    W('yield from', 'يخرج كل ما عند مولد آخر', 'passes on all that another generator gives', 'Use yield from for the answers below a comment.'),
    W('lazy evaluation', 'التقييم الكسول: لا يعمل شيء حتى يُطلب', 'nothing is worked out until somebody asks for it', 'Lazy evaluation lets us stop early.'),
    W('to consume', 'يستهلك', 'to use up', 'The loop consumes the generator.'),
    W('peak', 'أعلى نقطة', 'the highest point', 'The peak was seventeen megabytes.'),
    W('stream', 'تيار: بيانات تأتي شيئاً بعد شيء', 'data that come one after another', 'Twelve files become one stream.')
  ],
  read: [
    R('itertools', 'https://docs.python.org/3/library/itertools.html', 'الجدول في أول الصفحة، ثم `groupby` و`pairwise`. والوصفات في آخرها مرجع جميل.', 'The table at the top, and then `groupby` and `pairwise`. The recipes at the end are good to come back to.'),
    R('Python HOWTO: Functional programming', 'https://docs.python.org/3/howto/functional.html#generators', 'قسم Generators، من أوله إلى Passing values into a generator.', 'The section on generators, from its start to Passing values into a generator.')
  ],
  challenge: B('اكتب خط عمل يقرأ سجلات أسبوع كامل، ويعطي لكل يوم: عدد الأسطر، وعدد الأخطاء، وأطول صمت. لا يجوز أن يبقى في الذاكرة أكثر من سطرين. أثبت ذلك بـ `tracemalloc` على ملف من مليون سطر تصنعه أنت.',
    'Write a work line that reads the logs of a whole week and gives, for each day: the number of lines, the number of errors, and the longest silence. No more than two lines may be in the memory. Prove it with `tracemalloc`, on a file of a million lines that you make yourself.'),
  quiz: [
    Q(B('`rows = parse(read(lines))`، وكلاهما مولد. كم سطراً قُرئ حتى الآن؟', '`rows = parse(read(lines))`, and both are generators. How many lines have been read so far?'), [B('ولا سطر', 'None'), B('سطر واحد، ليبدأ', 'One, to begin with'), B('كل الأسطر', 'All of the lines'), B('الدفعة الأولى', 'The first batch')], B('بنيت الأنابيب فقط. والقراءة تبدأ حين يطلب أحد أول عنصر.', 'You have only laid the pipes. The reading starts when somebody asks for the first item.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nfrom itertools import groupby\nprint([(k, len(list(g))) for k, g in groupby("aabaa")])\n```', 'What does this print?\n\n```\nfrom itertools import groupby\nprint([(k, len(list(g))) for k, g in groupby("aabaa")])\n```'), ["`[('a', 2), ('b', 1), ('a', 2)]`", "`[('a', 4), ('b', 1)]`", "`[('a', 1), ('b', 1), ('a', 1)]`", "`[('b', 1), ('a', 4)]`"], B('مجموعة جديدة كلما تغير المفتاح. ولتجتمع كل a رتّب أولاً.', 'A new group whenever the key changes. To bring each a together, sort first.'), 'from itertools import groupby\nprint([(k, len(list(g))) for k, g in groupby("aabaa")])'),
    Q(B('أي سطر يبني قائمة كاملة في الذاكرة؟', 'Which line builds a whole list in the memory?'), ['`sum([int(x) for x in lines])`', '`sum(int(x) for x in lines)`', '`sum(map(int, lines))`', '`max(int(x) for x in lines)`'], B('المعقوفان يصنعان القائمة قبل أن تبدأ sum. احذفهما والناتج نفسه.', 'The square brackets make the list before the sum begins. Take them out, and the result is the same.')),
    Q(B('`walk(child)` في سطر وحدها داخل مولد. ماذا يحدث؟', '`walk(child)` on a line by itself, inside a generator. What happens?'), [B('لا شيء: صُنع وتُرك', 'Nothing: it is made and left'), B('يمر على الفرع كله', 'It goes through the whole branch'), B('خطأ `TypeError`', 'It raises a `TypeError`'), B('يعطي أول عنصر من الفرع فقط', 'It gives only the first item')], B('نداء المولد يصنعه ولا يشغّله. والمطلوب yield from walk(child).', 'Calling a generator makes it, and does not run it. What you need is yield from walk(child).')),
    Q(B('مولد يفتح ملفاً لا وجود له. متى يظهر الخطأ؟', 'A generator opens a file that does not exist. When does the error show?'), [B('عند أول عنصر يُطلب', 'When the first item is asked for'), B('عند نداء الدالة', 'When the function is called'), B('عند قراءة ملف البرنامج', 'When the program file is read'), B('عند آخر عنصر', 'At the last item')], B('الجسم لا يعمل عند النداء. ولتفشل مبكراً: دالة عادية تفحص ثم تعيد المولد.', 'The body does not run at the call. To fail early, use an ordinary function that checks and then returns the generator.')),
    Q(B('متى تكون القائمة أفضل من المولد؟', 'When is a list better than a generator?'), [B('حين تمر عليها مرتين', 'When you go through the data twice'), B('حين يكون الملف كبيراً', 'When the file is large'), B('حين تتوقف بعد أول نتيجة', 'When you stop at the first result'), B('حين لا تعرف كم سيأتي', 'When you do not know how much will come')], B('المولد يُستهلك بمرور واحد. وللمرور الثاني قائمة، أو صنف تكتبه غداً.', 'A generator is used up after one pass. For a second one you need a list, or a class that you will write tomorrow.')),
    T(B('أكمل: `yield ____ walk(child)` تخرج كل ما عند المولد الآخر.', 'Complete it: `yield ____ walk(child)` passes on all that the other generator has.'), ['from'], B('وهي أقصر من حلقة for فيها yield، وتقبل أي شيء يُدار عليه.', 'It is shorter than a for loop with a yield in it, and takes anything that can be looped over.')),
    T(B('ما الرقم المطبوع؟\n\n```\nfrom itertools import accumulate\nprint(list(accumulate([5, 10, -3]))[-1])\n```', 'Which number is printed?\n\n```\nfrom itertools import accumulate\nprint(list(accumulate([5, 10, -3]))[-1])\n```'), ['12'], B('المجموع الجاري: 5 ثم 15 ثم 12، والأخير هو المجموع الكامل.', 'The running total is 5, then 15, then 12, and the last one is the full total.'), null, 'from itertools import accumulate\nprint(list(accumulate([5, 10, -3]))[-1])'),
    O(B('رتّب رحلة سطر واحد حين تطلب `next(errors)`.', 'Put in order the journey of one line, when you ask for `next(errors)`.'), [B('`errors` تطلب صفاً من `parse`', '`errors` asks `parse` for a row'), B('`parse` تطلب سطراً من `read`', '`parse` asks `read` for a line'), B('`read` تقرأ سطراً من الملف', '`read` takes a line from the file'), B('`parse` تحوله إلى صف', '`parse` turns it into a row'), B('`errors` تفحصه وتعطيه لك', '`errors` checks it, and gives it to you')], B('الطلب يصعد من الآخر إلى الأول، ثم ينزل السطر من الأول إلى الآخر. وإن لم يناسب الشرط أُعيد الطلب.', 'The request goes from the last to the first, and then the line comes down from the first to the last. If it does not fit, it asks again.'))
  ]
};
