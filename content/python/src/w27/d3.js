// Python week 27, day 3 — processes: the pool and its guard, what is carried (pickle), small jobs and chunks, a memory of one's own (map and merge), and whether you need them at all.
// Checked 2026-12-30 with Python 3.14.10 here (six processors, Windows). Processes do not start in the page, so the examples that need them are shown with their real output.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('العمليات: كل معالجات حاسوبك', 'Processes: all of the processors that you have'),
  goal: B('تقسم حساباً ثقيلاً على كل معالجاتك، وتعرف ماذا يسافر بين العمليات وكم يكلف، وتعرف متى تكون أبطأ من حلقة عادية.',
    'You divide heavy computing among all of your processors, know what travels between processes and what that costs, and when they are slower than an ordinary loop.'),
  learn: [
    L(B('السطر نفسه، وشرط جديد', 'The same line, and a new condition'),
      B('الكود كما في الأمس، بكلمة مختلفة:\n\n```\nwith ProcessPoolExecutor() as pool:\n    results = list(pool.map(heavy, jobs))\n```\n\nو`submit` و`as_completed` والأخطاء كما هي. وبلا رقم، العدد = عدد معالجاتك. لا فائدة من أكثر: من يحسب يحتاج إلى معالج، لا إلى مكان في طابور.\n\n**الشرط:** كل ما **يبدأ** العمل يكون تحت هذا السطر:\n\n```\nif __name__ == "__main__":\n    main()\n```\n\nلماذا؟ كل عملية جديدة هي بايثون جديدة، و**تقرأ ملفك من أوله** لتعرف الدالة `heavy`. لو كان سطر البدء بلا حماية لبدأت كل عملية عمليات أخرى. توقف بايثون ذلك بخطأ طويل فيه `Safe importing of main module`، ثم `BrokenProcessPool`.\n\nولذلك أيضاً:\n\n- **الدالة في أعلى الملف**، لا داخل دالة أخرى، ولا `lambda`.\n- لا تعمل من نافذة بايثون التفاعلية ولا من خلية في Jupyter على ويندوز. اكتبها في ملف.\n\nوفي Linux كانت العمليات تبدأ بنسخ البرنامج كما هو (fork)، فكان بعض الكود يعمل بلا هذا الشرط. من 3.14 تغير ذلك. فاكتبه دائماً.',
        'The code is that of yesterday, with another word:\n\n```\nwith ProcessPoolExecutor() as pool:\n    results = list(pool.map(heavy, jobs))\n```\n\n`submit`, `as_completed` and the errors stay as they were. Without a number, there are as many as you have processors. More are of no use: who computes needs a processor, and not a place in a queue.\n\n**The condition:** all that **starts** the work stands under this line:\n\n```\nif __name__ == "__main__":\n    main()\n```\n\nWhy? Each new process is a new Python, and it **reads your file from the top**, to know the function `heavy`. If the line that starts them had no guard, each process would start more processes. Python stops that with a long error that has `Safe importing of main module` in it, and then a `BrokenProcessPool`.\n\nFor the same reason:\n\n- **The function is at the top level of the file**: not inside another function, and not a `lambda`.\n- It does not work from the interactive window of Python, nor from a cell of Jupyter on Windows. Put it into a file.\n\nOn Linux, processes used to start as a copy of the program as it was (a fork), and some code worked without this condition. That changed with 3.14. So always write it.'),
      `import math
import time
from concurrent.futures import ProcessPoolExecutor

def heavy(n):
    return sum(math.isqrt(i) for i in range(n))

def main():
    jobs = [3_000_000] * 8
    start = time.perf_counter()
    one = [heavy(job) for job in jobs]
    print(f"one after another: {time.perf_counter() - start:.1f} s")
    start = time.perf_counter()
    with ProcessPoolExecutor(4) as pool:
        many = list(pool.map(heavy, jobs))
    print(f"four processes: {time.perf_counter() - start:.1f} s, the same: {many == one}")

if __name__ == "__main__":
    main()

# one after another: 3.4 s
# four processes: 1.6 s, the same: True`,
      B('توقعت أربع مرات أسرع فحصلت على مرتين، وظننت أن في الكود خطأ. العمليات تبدأ أولاً، والمعالجات مشغولة بأشياء أخرى أيضاً، والحاسوب يبطئ سرعته حين تعمل كلها. مرتان إلى ثلاث من أربع عمليات أمر عادي.', 'You expected four times as fast, got twice, and thought that the code was wrong. The processes have to start first, the processors are busy with other things too, and the computer slows down when all of them work. Two to three times with four processes is normal.'), { show: 1 }),
    L(B('ما يسافر: pickle', 'What travels: pickle'),
      B('للعملية ذاكرتها، فلا ترى متغيراتك. كل ما تعطيه لها، وكل ما تعيده، يتحول إلى بايتات وينتقل ثم يُبنى من جديد. اسم هذا التحويل **pickle**.\n\nيسافر: أرقام ونصوص وقوائم وقواميس وتواريخ و`dataclass` ومسارات.\n\nلا يسافر: **`lambda`، وملف مفتوح، واتصال، وقفل، ومولد.** وستعرف ذلك من `PicklingError` أو `TypeError: cannot pickle ...`.\n\nفخذ عادتين:\n\n1. **أرسل المسار، لا المحتوى.** نص المسار عشرات من البايتات، ومئة ألف صف ميغابايتان تُكتب وتُقرأ مرتين. وتفتح العملية الملف بنفسها.\n2. **أعد الملخص، لا الصفوف.** لو أعادت كل عملية مليون صف لأخذ النقل أكثر من الحساب.\n\n**تحذير أمان:** قراءة pickle **تنفذ كوداً**. لا تفتح أبداً ملف `.pkl` أو `.pickle` جاء من الخارج: من كتبه يستطيع أن يشغّل ما يريد على حاسوبك. بين عملياتك أنت لا بأس. ولتبادل البيانات مع غيرك استعمل JSON.',
        'A process has a memory of its own, so it does not see your variables. All that you give it, and all that it returns, is turned into bytes, carried over, and built again. This is called **pickle**.\n\nIt can carry: numbers, texts, lists, dictionaries, dates, a `dataclass`, paths.\n\nIt cannot carry: **a `lambda`, an open file, a connection, a lock, a generator.** You will know by a `PicklingError`, or `TypeError: cannot pickle ...`.\n\nSo take on two habits:\n\n1. **Send the path, and not the content.** The text of a path is a few dozen bytes; a hundred thousand rows are two megabytes, written and read twice. The process opens the file by itself.\n2. **Return the summary, and not the rows.** If each process returned a million rows, the carrying would take longer than the computing.\n\n**A warning about safety:** reading a pickle **runs code**. Never open a `.pkl` or `.pickle` file that came from outside: whoever wrote it can run what they like on your computer. Between your own processes it is fine. To exchange data with others, use JSON.'),
      `import pickle
import threading
from dataclasses import dataclass
from pathlib import Path

@dataclass
class Job:
    path: Path
    city: str

rows = [{"sku": f"P{n}", "price": n} for n in range(100_000)]
things = {
    "a job": Job(Path("orders/2027-03.csv"), "Riyadh"),
    "100,000 rows": rows,
    "a lambda": lambda row: row["price"],
    "a lock": threading.Lock(),
    "a generator": (row for row in rows),
}
for name, thing in things.items():
    try:
        print(f"{name:14}{len(pickle.dumps(thing)):>12,} bytes")
    except Exception as error:
        print(f"{name:14} cannot travel: {type(error).__name__}")`,
      B('مررت `DataFrame` فيه مليونا صف لكل عملية من ثمان «كي تعمل عليه». امتلأت الذاكرة قبل أن يبدأ الحساب: ثماني نسخ، ومعها النسخة الأصلية. كان يكفي أن تمرر رقم الشهر.', 'You handed a `DataFrame` of two million rows to each of eight processes, “so that they can work on it”. The memory was full before the computing began: eight copies, and the original. The number of the month would have been enough.'), { run: 1 }),
    L(B('أعمال صغيرة: ثمن الرحلة', 'Small jobs: the price of the trip'),
      B('جربت على حاسوبي: خمسون ألف عمل، كل منها يضرب رقماً في اثنين.\n\n| الطريقة | الوقت |\n|---|---|\n| حلقة عادية | 0.006 ث |\n| 4 عمليات | **77 ث** |\n| 4 عمليات مع `chunksize=1000` | 1.2 ث |\n\nلا يوجد خطأ في الجدول. كل عمل سافر وحده: يُحوَّل، ويُرسل، ويُستلم، ويعود. الرحلة أطول من العمل آلاف المرات.\n\n**`chunksize`** يرسل ألف عمل في رحلة واحدة. وترى أنه حتى معها كانت الحلقة أسرع: بدء العمليات وحده نصف ثانية تقريباً.\n\nفالقاعدة:\n\n- **عمل أقل من عُشر ثانية؟** اجمع كثيراً منه في رحلة واحدة.\n- **المجموع كله أقل من ثانيتين؟** لا عمليات أصلاً.\n- **الأفضل:** قسّم أنت العمل إلى قطع لها معنى: ملف، أو شهر، أو فرع. لكل معالج بضع قطع، لا قطعة واحدة، كي لا ينتظر الجميع أبطأ قطعة.\n\nوالمثال يحسب ذلك قبل أن تجرب.',
        'I tried this on my computer: fifty thousand jobs, each of which multiplies a number by two.\n\n| The way | The time |\n|---|---|\n| an ordinary loop | 0.006 s |\n| 4 processes | **77 s** |\n| 4 processes with `chunksize=1000` | 1.2 s |\n\nThere is no mistake in the table. Each job travelled by itself: turned into bytes, sent, received, and back again. The trip is thousands of times as long as the work.\n\n**`chunksize`** sends a thousand jobs in a single trip. And you see that even so the loop was faster: just to start the processes takes about half a second.\n\nHence the rule:\n\n- **A job of less than a tenth of a second?** Put many of them into one trip.\n- **All of it together less than two seconds?** No processes at all.\n- **Best:** divide the work yourself, into pieces that mean something: a file, a month, a branch. A few pieces for each processor, and not a single one, so that the others do not all wait for the slowest.\n\nThe example works this out before you try.'),
      `from math import ceil

START, TRIP = 0.5, 0.0015                        # seconds: starting the pool, one trip there and back (measured)

def with_processes(jobs, each, workers, chunk=1):
    trips = ceil(jobs / chunk)
    return START + trips * TRIP + jobs * each / workers

for name, jobs, each in (("double a number", 50_000, 0.0000001), ("clean a text", 50_000, 0.0002), ("shrink a picture", 400, 0.25)):
    print(f"{name:17} loop {jobs * each:7.2f} s | 4 processes {with_processes(jobs, each, 4):6.1f} s"
          f" | in chunks of 100 {with_processes(jobs, each, 4, 100):6.1f} s")`,
      B('استعملت العمليات لتنظيف خمسين ألف اسم، وصار أبطأ عشر مرات. فكتبت في الفريق أن «العمليات في بايثون لا تعمل». كان ينقصها `chunksize=1000`.', 'You used processes to clean fifty thousand names, and it became ten times as slow. So you wrote to the team that “processes do not work in Python”. What was missing was a `chunksize=1000`.'), { run: 1 }),
    L(B('ذاكرة لكل عملية: وزّع ثم اجمع', 'A memory for each: hand out, and then merge'),
      B('ما تغيره عملية يبقى فيها:\n\n```\nseen = []\ndef note(x):\n    seen.append(x)      # قائمة العملية، لا قائمتك\n```\n\nبعد أربعة أعمال، `seen` عندك **فارغة**. والعكس صحيح: غيّرت إعداداً في `main()`، والعمليات تقرأ القيمة المكتوبة في الملف. لا قفل هنا ولا سباق، ولا مشاركة أيضاً.\n\nفالشكل دائماً واحد، وهو شكل كل معالجة كبيرة في العالم:\n\n1. **وزّع**: قائمة مسارات.\n2. **احسب**: دالة تأخذ مساراً وتعيد ملخصاً صغيراً.\n3. **اجمع**: في البرنامج الرئيسي.\n\n```\ntotals = sum(pool.map(count, files), Counter())\n```\n\nجربته على ثمانية سجلات، ثلاثة ملايين سطر ومئتا ألف: من 2.2 ثانية إلى 1.2 بست عمليات. القرص والبدء أخذا الباقي.\n\n**إعداد تحتاجه كل العمليات** (نموذج كبير، قائمة أسعار)؟ لا تمرره مع كل عمل. حمّله مرة في كل عملية:\n\n```\nProcessPoolExecutor(initializer=load, initargs=("prices.json",))\n```\n\n**ميزة الشكل:** دالة `count` تُختبر وحدها، والبرنامج كله يعمل بـ `map` العادية. ضع `pool.map` في النهاية فقط.',
        'What a process changes stays in it:\n\n```\nseen = []\ndef note(x):\n    seen.append(x)      # the list of the process, not yours\n```\n\nAfter four jobs, your `seen` is **empty**. And the other way round: you changed a setting in `main()`, and the processes read the value that is written in the file. There is no lock here, no race, and no sharing either.\n\nSo the shape is always the same, and it is the shape of all large processing in the world:\n\n1. **Hand out**: a list of paths.\n2. **Compute**: a function that takes a path, and returns a small summary.\n3. **Merge**: in the main program.\n\n```\ntotals = sum(pool.map(count, files), Counter())\n```\n\nI tried it with eight logs, 3.2 million lines: from 2.2 seconds to 1.2 with six processes. The disk and the start took the rest.\n\n**A setting that all of the processes need** (a large model, a price list)? Do not hand it over with each job. Load it once in each process:\n\n```\nProcessPoolExecutor(initializer=load, initargs=("prices.json",))\n```\n\n**What is good about this shape:** the function `count` is tested by itself, and the whole program works with the ordinary `map`. Put in the `pool.map` only at the end.'),
      `import tempfile
from collections import Counter
from pathlib import Path

def count(path):
    """One file in, one small summary out."""
    errors = Counter()
    with open(path, encoding="utf-8") as file:
        for line in file:
            _, level, city = line.split()
            if level == "ERROR":
                errors[city] += 1
    return errors

with tempfile.TemporaryDirectory() as folder:
    for day, text in enumerate(["1 INFO Riyadh\\n2 ERROR Jeddah\\n", "1 ERROR Jeddah\\n2 ERROR Riyadh\\n", "1 INFO Dammam\\n"]):
        Path(folder, f"day{day}.log").write_text(text, encoding="utf-8")
    files = sorted(Path(folder).glob("*.log"))
    parts = list(map(count, files))              # with processes: pool.map(count, files)
print(parts)
print("together:", sum(parts, Counter()))`,
      B('كتبت `progress += 1` داخل الدالة وطبعته في البرنامج الرئيسي. بقي صفراً من البداية إلى النهاية. عدّ ما يعود من `as_completed`، هناك، عندك.', 'You wrote `progress += 1` inside of the function, and printed it in the main program. It stayed at zero from start to end. Count what comes back from `as_completed`, there, on your side.'), { run: 1 }),
    L(B('هل تحتاج إليها؟', 'Do you need them?'),
      B('العمليات تقسم الوقت على ستة في أحسن حال. وفكرة أفضل قد تقسمه على ألف. فاسأل بهذا الترتيب:\n\n1. **خوارزمية أفضل؟** بحث في `set` بدلاً من `list`، أو تقسيم قبل المقارنة: لا تقارن اسماً في الرياض باسم في جدة.\n2. **مكتبة تفعله؟** جمع عمود في pandas أو numpy أسرع من ست عمليات تجمع في حلقة.\n3. **خيوط تكفي؟** مكتبات كثيرة مكتوبة بلغة C **تترك الـ GIL** وهي تحسب: `hashlib` و`zlib` وكثير من Pillow وnumpy. حساب بصمة ثمانية ملفات كبيرة: ثانية واحدة، وبأربعة خيوط 0.3. بلا pickle ولا شرط.\n4. **ثم العمليات.**\n\n**حين تفشل:**\n\n- خطأ في الدالة: يعود إليك كما في الخيوط، ومعه مكانه في العملية.\n- `BrokenProcessPool`: ماتت عملية فجأة، وغالباً **امتلأت الذاكرة**. قلل العمليات، أو صغّر القطع.\n- الذاكرة = ما تأخذه عملية × عددها. احسبها قبل أن تكتب 16.\n\nوفي 3.14 أداة جديدة بين الاثنين، `InterpreterPoolExecutor`: أكثر من بايثون في عملية واحدة. ما زالت حدودها كثيرة، فاعرف اسمها، وانتظر.',
        'At best, processes divide the time by six. A better idea may divide it by a thousand. So ask in this order:\n\n1. **A better algorithm?** Looking in a `set` in place of a `list`, or dividing before you compare: do not compare a name in Riyadh with one in Jeddah.\n2. **A library that does it?** To add up a column with pandas or numpy is faster than six processes that add in a loop.\n3. **Are threads enough?** Many libraries that are written in C **let go of the GIL** while they compute: `hashlib`, `zlib`, much of Pillow and of numpy. The fingerprint of eight large files: one second, and with four threads 0.3. No pickle, and no condition.\n4. **And then processes.**\n\n**When they fail:**\n\n- An error in the function: it comes back to you as with threads, and says where in the process it was.\n- `BrokenProcessPool`: a process died all of a sudden, mostly because **the memory was full**. Take fewer processes, or smaller pieces.\n- The memory is what one process takes × their number. Work it out before you write 16.\n\nPython 3.14 has something new between the two, `InterpreterPoolExecutor`: more than one Python inside a single process. It still has many limits, so know the name, and wait.'),
      `import time
from difflib import SequenceMatcher

NAMES = [(city, f"Shop {n:03} {city}") for city in ("Riyadh", "Jeddah", "Dammam", "Abha") for n in range(12)]

def alike(a, b):
    return SequenceMatcher(None, a, b).ratio() > 0.95

def pairs_of_all():
    return [(a, b) for i, (_, a) in enumerate(NAMES) for _, b in NAMES[i + 1:]]

def pairs_in_a_city():
    return [(a, b) for i, (city, a) in enumerate(NAMES) for other, b in NAMES[i + 1:] if city == other]

for pairs in (pairs_of_all, pairs_in_a_city):
    start = time.perf_counter()
    todo = pairs()
    found = sum(alike(a, b) for a, b in todo)
    print(f"{pairs.__name__:16} {len(todo):5} comparisons, {found} found, {time.perf_counter() - start:.2f} s")`,
      B('استأجرت خادماً بستة عشر معالجاً لمقارنة أربعين ألف اسم، كل اسم بكل اسم. ثمانمئة مليون مقارنة، وأخذت ليلة. ثم قسّم زميلك الأسماء حسب المدينة والحرف الأول، فأخذت دقيقتين على حاسوبه.', 'You rented a server with sixteen processors to compare forty thousand names, each with each. Eight hundred million comparisons, and a whole night. Then a colleague divided the names by city and first letter, and it took two minutes on a laptop.'), { run: 1 })
  ],
  practice: [
    P('شغّل المثال الأول بـ 1 ثم 2 ثم 4 عمليات، ثم بعدد معالجاتك. ارسم الأرقام على ورقة.', 'Run the first example with 1, 2 and 4 processes, and then with as many as you have processors. Draw the numbers on paper.', 'المنحنى يهبط ثم يستوي. وعند عملية واحدة هو أبطأ من الحلقة.', 'The curve falls, and then goes flat. With one process it is slower than the loop.'),
    P('انقل `with ProcessPoolExecutor...` إلى خارج `if __name__ == "__main__":` وشغّله. اقرأ الخطأ من أسفل.', 'Move the `with ProcessPoolExecutor...` out of the `if __name__ == "__main__":`, and run it. Read the error from the bottom.', '`BrokenProcessPool`، وفوقها النصيحة: `Safe importing of main module`. ستعرفها في المرة القادمة.', 'A `BrokenProcessPool`, and above it the advice, `Safe importing of main module`. Next time you will know it.'),
    P('مرّر `lambda n: n * 2` إلى `pool.map`. ما الخطأ؟', 'Hand a `lambda n: n * 2` to `pool.map`. What is the error?', '`PicklingError: Can\'t pickle <function <lambda> ...>`. اكتبها دالة لها اسم.', '`PicklingError: Can\'t pickle <function <lambda> ...>`. Write it as a function with a name.'),
    P('افتح مدير المهام أثناء عمل العمليات. كم سطر `python.exe` ترى، وكم ذاكرة لكل منها؟', 'Open the Task Manager while the processes work. How many lines `python.exe` do you see, and how much memory does each take?', 'واحد لبرنامجك، وواحد لكل عملية. اضرب الذاكرة في العدد.', 'One for your program, and one for each process. Multiply the memory by the number.'),
    P('عندك مجلد صور (الأسبوع 12). اجعل دالة التصغير تأخذ مساراً وتعيد اسماً، وجربها بخيوط ثم بعمليات.', 'You have a folder of pictures (week 12). Let the function that shrinks them take a path and return a name, and try it with threads, and then with processes.', 'قد تفاجئك الخيوط: Pillow تترك القفل في كثير من عملها. القياس يحكم.', 'Threads may surprise you: Pillow lets go of the lock for much of its work. Measuring decides.'),
    P('قدّر قبل أن تشغّل: 2000 عمل، كل منها 0.05 ثانية، على 4 عمليات. ثم جرّب بـ `time.perf_counter` وحلقة حساب.', 'Estimate before you run it: 2000 jobs of 0.05 seconds each, with 4 processes. Then try, with `time.perf_counter` and a loop of sums.', '100 ثانية ÷ 4 = 25، وفوقها البدء والرحلات: بين 26 و40.', '100 seconds ÷ 4 = 25, and on top of that the start and the trips: between 26 and 40.')
  ],
  drills: [
    D(B('اكتب `pieces(items, count)`: تقسم القائمة إلى `count` قطعة متتالية على الأكثر، لا يزيد الفرق بين أطوالها على واحد، والأطول أولاً، وبلا قطع فارغة. ثم `spread(work, items, count, run=map)`: تنادي `work` على كل **قطعة** وتعيد كل النتائج في قائمة واحدة بالترتيب الأصلي.', 'Write `pieces(items, count)`: it cuts the list into at most `count` pieces, one after another, whose lengths differ by one at most, the longer ones first, and none of them empty. Then `spread(work, items, count, run=map)`: it calls `work` on each **piece**, and returns all of the results in one list, in the original order.'),
      `def pieces(items, count):
    size = len(items) // count
    return [items[i:i + size] for i in range(0, len(items), size)]

def spread(work, items, count, run=map):
    return list(run(work, items))
`,
      { test: `assert pieces([1, 2, 3, 4, 5, 6, 7], 3) == [[1, 2, 3], [4, 5], [6, 7]]
assert pieces([1, 2, 3, 4], 2) == [[1, 2], [3, 4]]
assert pieces([1, 2], 5) == [[1], [2]], "no empty pieces"
assert pieces([], 3) == []
assert [len(p) for p in pieces(list(range(100)), 8)] == [13] * 4 + [12] * 4
calls = []
def double(numbers):
    calls.append(len(numbers))
    return [n * 2 for n in numbers]
assert spread(double, list(range(10)), 4) == [n * 2 for n in range(10)]
assert calls == [3, 3, 2, 2], f"one call for each piece: {calls}"
assert spread(double, [], 4) == []` },
      [B('`size, more = divmod(len(items), count)`، وأول `more` قطعة أطول بواحد.', '`size, more = divmod(len(items), count)`, and the first `more` pieces are longer by one.'), B('النتائج قائمة قوائم: `[x for part in run(...) for x in part]`.', 'The results are a list of lists: `[x for part in run(...) for x in part]`.')],
      `def pieces(items, count):
    size, more = divmod(len(items), count)
    found, start = [], 0
    for number in range(count):
        end = start + size + (number < more)
        if end > start:
            found.append(items[start:end])
        start = end
    return found

def spread(work, items, count, run=map):
    return [result for part in run(work, pieces(items, count)) for result in part]
`),
    D(B('اكتب `can_travel(thing)`: ‏`True` إن كان pickle يستطيع أن يحمله **ويعود مساوياً**. ثم `heavy_ones(jobs, limit)`: ‏`jobs` قاموس `{اسم: بيانات}`، تعيد أسماء ما لا يسافر أو يزيد على `limit` بايت، بالترتيب: `["rows: 2,048 bytes", "file: cannot travel"]`.', 'Write `can_travel(thing)`: `True` if pickle can carry it **and it comes back equal**. Then `heavy_ones(jobs, limit)`: `jobs` is a dictionary `{name: data}`, and it returns the names of those that cannot travel or are above `limit` bytes, in their order: `["rows: 2,048 bytes", "file: cannot travel"]`.'),
      `import pickle

def can_travel(thing):
    return isinstance(thing, (str, int, list, dict))

def heavy_ones(jobs, limit):
    return [name for name in jobs if len(pickle.dumps(jobs[name])) > limit]
`,
      { test: `import datetime
assert can_travel([1, "a", None, {"d": datetime.date(2027, 3, 1)}]) is True
assert can_travel((1, 2)) is True
assert can_travel(lambda x: x) is False
assert can_travel([1, (n for n in "ab")]) is False, "one bad thing inside a list is enough"
assert can_travel(object()) is False, "it comes back as another object"
text = "x" * 5000
size = len(pickle.dumps(text))
jobs = {"path": "orders.csv", "rows": text, "file": (n for n in ""), "sum": len}
assert heavy_ones(jobs, 1000) == [f"rows: {size:,} bytes", "file: cannot travel"]
assert heavy_ones({"path": "orders.csv"}, 1000) == []
assert heavy_ones(jobs, 10_000) == ["file: cannot travel"]` },
      [B('`pickle.loads(pickle.dumps(thing)) == thing` داخل `try`.', '`pickle.loads(pickle.dumps(thing)) == thing`, inside a `try`.'), B('الأخطاء ثلاثة أنواع: `PicklingError` و`TypeError` و`AttributeError`.', 'There are three kinds of errors: `PicklingError`, `TypeError` and `AttributeError`.')],
      `import pickle

CANNOT = (pickle.PicklingError, TypeError, AttributeError)

def can_travel(thing):
    try:
        return pickle.loads(pickle.dumps(thing)) == thing
    except CANNOT:
        return False

def heavy_ones(jobs, limit):
    found = []
    for name, data in jobs.items():
        try:
            size = len(pickle.dumps(data))
        except CANNOT:
            found.append(f"{name}: cannot travel")
        else:
            if size > limit:
                found.append(f"{name}: {size:,} bytes")
    return found
`),
    D(B('الدالة تجمع متوسط السعر لكل مدينة من ملفات، لكنها **تجمع المتوسطات**، وهذا خطأ. اكتب `summary(rows)`: تعيد ملخصاً صغيراً لملف واحد، و`merge(parts)`: تعيد المتوسط الصحيح لكل مدينة مقرباً إلى خانتين، مرتباً بالاسم. لا تعد الصفوف.', 'The function works out the average price of each city from several files, but it **averages the averages**, which is wrong. Write `summary(rows)`: it returns a small summary of one file, and `merge(parts)`: it returns the right average of each city with two decimals, sorted by name. Do not return the rows.'),
      `def summary(rows):
    cities = {}
    for city, price in rows:
        cities.setdefault(city, []).append(price)
    return {city: sum(prices) / len(prices) for city, prices in cities.items()}

def merge(parts):
    together = {}
    for part in parts:
        for city, average in part.items():
            together.setdefault(city, []).append(average)
    return {city: sum(all_) / len(all_) for city, all_ in together.items()}
`,
      { test: `import pickle
a = [("Riyadh", 100)] * 9 + [("Jeddah", 50)]
b = [("Riyadh", 200), ("Abha", 10)]
parts = [summary(a), summary(b), summary([])]
assert merge(parts) == {"Abha": 10, "Jeddah": 50, "Riyadh": 110}, "nine at 100 and one at 200 are 110"
assert list(merge(parts)) == ["Abha", "Jeddah", "Riyadh"]
assert merge(parts[::-1]) == merge(parts), "the order of the files does not matter"
assert merge([summary([("A", 1), ("A", 1), ("A", 2)])]) == {"A": 1.33}
assert merge([]) == {}
big = summary([("Riyadh", n) for n in range(10_000)])
assert len(pickle.dumps(big)) < 200, "a small summary, and not the rows"` },
      [B('الملخص الذي يُجمع: المجموع والعدد.', 'The summary that can be merged: the sum and the count.'), B('المتوسط يُحسب في آخر خطوة فقط.', 'The average is worked out in the last step alone.')],
      `def summary(rows):
    cities = {}
    for city, price in rows:
        total, count = cities.get(city, (0, 0))
        cities[city] = (total + price, count + 1)
    return cities

def merge(parts):
    together = {}
    for part in parts:
        for city, (total, count) in part.items():
            before = together.get(city, (0, 0))
            together[city] = (before[0] + total, before[1] + count)
    return {city: round(total / count, 2) for city, (total, count) in sorted(together.items())}
`),
    D(B('اكتب `best_way(jobs, each, workers, start=0.5, trip=0.0015)`: تعيد `("loop", ثوانٍ)` أو `("processes, chunks of N", ثوانٍ)` حسب الأسرع. الوقت مع العمليات: `start + trips * trip + jobs * each / workers`. و`N` تُختار من `1, 10, 100, 1000`، على ألا يقل عدد الرحلات عن `workers`. عند التساوي: الحلقة، ثم أصغر N. والثواني بخانتين.', 'Write `best_way(jobs, each, workers, start=0.5, trip=0.0015)`: it returns `("loop", seconds)` or `("processes, chunks of N", seconds)`, whichever is faster. The time with processes is `start + trips * trip + jobs * each / workers`. `N` is one of `1, 10, 100, 1000`, and there must be at least `workers` trips. If equal: the loop, and then the smallest N. The seconds have two decimals.'),
      `def best_way(jobs, each, workers, start=0.5, trip=0.0015):
    return ("processes, chunks of 1", round(jobs * each / workers, 2))
`,
      { test: `assert best_way(50_000, 0.0000001, 4)[0] == "loop"
assert best_way(400, 0.25, 4) == ("processes, chunks of 100", 25.51)
assert best_way(50_000, 0.0002, 4) == ("processes, chunks of 1000", 3.08)
assert best_way(8, 1.0, 4) == ("processes, chunks of 1", 2.51)
assert best_way(2, 0.25, 2) == ("loop", 0.5), "too little work"
assert best_way(3, 10.0, 4) == ("loop", 30.0), "three trips cannot keep four workers busy"
assert best_way(25, 1.0, 3) == ("processes, chunks of 10", 8.84)` },
      [B('`trips = ceil(jobs / chunk)`، وتخطَّ ما كان أقل من `workers`.', '`trips = ceil(jobs / chunk)`; pass over those with fewer than `workers`.'), B('قائمة خيارات أولها الحلقة، ثم `min` بالثواني: عند التساوي يفوز الأول.', 'A list of choices with the loop first, and then a `min` by the seconds: if equal, the first one wins.')],
      `from math import ceil

def best_way(jobs, each, workers, start=0.5, trip=0.0015):
    choices = [("loop", jobs * each)]
    for chunk in (1, 10, 100, 1000):
        trips = ceil(jobs / chunk)
        if trips >= workers:
            choices.append((f"processes, chunks of {chunk}", start + trips * trip + jobs * each / workers))
    name, seconds = min(choices, key=lambda choice: choice[1])
    return name, round(seconds, 2)
`),
    D(B('مقارنة كل اسم بكل اسم بطيئة. اكتب `close_pairs(shops, alike)`: ‏`shops` قائمة `(المدينة, الاسم)`. قارن فقط من في المدينة نفسها **وأول حرف** نفسه (بلا اعتبار لحالة الحروف). تعيد الأزواج `(أ, ب)` بترتيب ظهورها، و`alike` تُنادى مرة لكل زوج.', 'To compare each name with each is slow. Write `close_pairs(shops, alike)`: `shops` is a list of `(city, name)`. Compare only those of the same city **and the same first letter** (capitals do not matter). It returns the pairs `(a, b)` in the order in which they appear, and `alike` is called once for each pair.'),
      `def close_pairs(shops, alike):
    return [(a, b) for _, a in shops for _, b in shops if a != b and alike(a, b)]
`,
      { test: `calls = []
def alike(a, b):
    calls.append((a, b))
    return a[:4].lower() == b[:4].lower()
shops = [("Riyadh", "Noor Shop"), ("Jeddah", "Noor Shop 2"), ("Riyadh", "Basma"), ("Riyadh", "noor shops"), ("Riyadh", "Nada"), ("Jeddah", "Noora")]
assert close_pairs(shops, alike) == [("Noor Shop", "noor shops"), ("Noor Shop 2", "Noora")]
assert len(calls) == 4, f"{len(calls)} comparisons: {calls}"
calls.clear()
many = [("Riyadh", f"{letter}{n}") for n in range(20) for letter in "abcde"]
close_pairs(many, alike)
assert len(calls) == 5 * 190
assert close_pairs([("Riyadh", "Same"), ("Riyadh", "Same")], alike) == [("Same", "Same")], "two shops may have one name"
assert close_pairs([], alike) == []
assert close_pairs([("A", "xb1"), ("A", "ya1"), ("A", "ya12"), ("A", "xb12")], lambda a, b: True) == [("xb1", "xb12"), ("ya1", "ya12")]` },
      [B('قاموس مفتاحه `(city, name[:1].lower())`.', 'A dictionary with the key `(city, name[:1].lower())`.'), B('`itertools.combinations` تعطي كل زوج مرة. والترتيب: رتّب بمكان الأول ثم الثاني.', '`itertools.combinations` gives each pair once. For the order, sort by the place of the first, and then of the second.')],
      `from itertools import combinations

def close_pairs(shops, alike):
    groups = {}
    for place, (city, name) in enumerate(shops):
        groups.setdefault((city, name[:1].lower()), []).append((place, name))
    found = []
    for group in groups.values():
        for (i, a), (j, b) in combinations(group, 2):
            if alike(a, b):
                found.append((i, j, a, b))
    return [(a, b) for _, _, a, b in sorted(found)]
`)
  ],
  code: [
    C(B('قالب جاهز: ملفات كثيرة، ملخص واحد', 'A ready template: many files, one summary'), `import sys
from collections import Counter
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

def summary(path):                               # at the top level: every process reads this file
    with open(path, encoding="utf-8") as file:
        return Counter(line.split()[1] for line in file)

def main(folder):
    files = sorted(Path(folder).glob("*.log"))
    together, failed = Counter(), {}
    with ProcessPoolExecutor() as pool:
        jobs = {pool.submit(summary, path): path for path in files}
        for number, job in enumerate(as_completed(jobs), 1):
            try:
                together += job.result()
            except (OSError, UnicodeDecodeError, IndexError) as error:
                failed[jobs[job].name] = repr(error)
            print(f"{number} of {len(jobs)}", file=sys.stderr)
    print(together, failed)
    return 1 if failed else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))`, { show: 1 }),
    C(B('قالب جاهز: شيء كبير يُحمّل مرة في كل عملية', 'A ready template: something large, loaded once in each process'), `import json
from concurrent.futures import ProcessPoolExecutor

prices = {}

def load(path):                                  # runs once, when each process starts
    with open(path, encoding="utf-8") as file:
        prices.update(json.load(file))

def value(line):
    sku, count = line
    return prices[sku] * count

if __name__ == "__main__":
    lines = [("P1", 2), ("P2", 5)] * 10_000
    with ProcessPoolExecutor(initializer=load, initargs=("prices.json",)) as pool:
        print(sum(pool.map(value, lines, chunksize=1000)))`, { show: 1 })
  ],
  words: [
    W('process', 'عملية: برنامج له ذاكرته', 'A running program with its own memory', 'Each process reads the file from the top.'),
    W('pickle', 'تحويل كائن بايثون إلى بايتات', 'Turning a Python object into bytes', 'Never open a pickle that came from outside.'),
    W('overhead', 'تكلفة زائدة على العمل نفسه', 'What it costs on top of the work itself', 'For small jobs, the overhead is larger than the work.'),
    W('chunksize', 'عدد الأعمال في الرحلة الواحدة', 'The number of jobs in one trip', 'With a chunksize of 1000 it took a second.'),
    W('to merge results', 'جمع الملخصات في ملخص واحد', 'To make one summary out of many', 'The main program merges the results.'),
    W('algorithm', 'طريقة الحل خطوة خطوة', 'The way to solve something, step by step', 'A better algorithm beats six processors.')
  ],
  read: [
    R('concurrent.futures: ProcessPoolExecutor', 'https://docs.python.org/3/library/concurrent.futures.html#processpoolexecutor', 'max_workers وinitializer وmax_tasks_per_child، ومثال الأعداد الأولية', 'max_workers, initializer and max_tasks_per_child, with the example of the prime numbers'),
    R('pickle: what can be pickled', 'https://docs.python.org/3/library/pickle.html#what-can-be-pickled-and-unpickled', 'القائمة الكاملة لما يسافر، والتحذير الأحمر في أول الصفحة', 'The full list of what can travel, and the red warning at the top of the page')
  ],
  challenge: B('خذ مهمة حساب حقيقية من عملك أو من دروسك (صور، أو سجلات، أو مقارنة أسماء). اكتبها ثلاث مرات: حلقة، ثم خيوط، ثم عمليات. ضع الأوقات الثلاثة في جدول. ثم ابحث ساعة واحدة عن خوارزمية أفضل، وأضف سطراً رابعاً. أيها ربح؟',
    'Take a real computing job from your work or from these lessons (pictures, logs, comparing names). Write it three times: a loop, threads, processes. Put the three times in a table. Then look for a better algorithm for one hour, and add a fourth line. Which one won?'),
  quiz: [
    Q(B('لماذا تحتاج العمليات إلى `if __name__ == "__main__":`؟', 'Why do processes need the `if __name__ == "__main__":`?'), [B('كل عملية تقرأ الملف من أوله', 'Each process reads the file from the top'), B('لأن `ProcessPoolExecutor` صنف مجرد', 'Because the pool is an abstract class'), B('كي يعرف ويندوز اسم البرنامج', 'So that Windows knows the program’s name'), B('كي تعود النتائج مرتبة', 'So that the results come in order')], B('لتعرف الدالة تستورد ملفك. ولو كان سطر البدء بلا حماية لبدأت كل عملية عمليات جديدة.', 'To know the function, it imports your file. If the line that starts them had no guard, each process would start new ones.')),
    Q(B('الدالة تضيف إلى قائمة عامة `seen`، وتعمل في 4 عمليات. كم عنصراً في `seen` عندك في النهاية؟', 'A function adds to a global list `seen`, and runs in 4 processes. How many items does your `seen` have at the end?'), [B('صفر', 'None'), B('كلها', 'All of them'), B('ربعها', 'A quarter of them'), B('عدد يتغير كل مرة', 'Another number each time')], B('لكل عملية ذاكرتها ونسختها من القائمة. ما تريده يعود بـ return فقط.', 'Each process has its own memory, and its own copy of the list. What you want comes back by a return alone.')),
    Q(B('أي هذه تمرره إلى عملية أخرى؟', 'Which of these do you hand to another process?'), [B('مسار ملف الطلبات', 'The path of the orders file'), B('الملف نفسه بعد `open`', 'The file itself, after `open`'), B('`lambda` تقرأ الملف', 'A `lambda` that reads the file'), B('اتصال قاعدة البيانات', 'The connection to the database')], B('النص صغير ويسافر. والثلاثة الأخرى مرتبطة بعمليتك أو بلا اسم، فيرفضها pickle.', 'A text is small, and travels. The other three belong to your process or have no name, and pickle refuses them.'), 'import pickle\npickle.dumps("orders.csv")\nbad = 0\nfor x in (open("t.txt", "w"), lambda: 1):\n    try: pickle.dumps(x)\n    except Exception: bad += 1\nprint("The path of the orders file" if bad == 2 else "no")'),
    Q(B('خمسون ألف عمل صغير بأربع عمليات أخذت 77 ثانية، والحلقة أقل من ثانية. ما السبب؟', 'Fifty thousand small jobs took 77 seconds with four processes, and the loop less than one. Why?'), [B('كل عمل سافر وحده', 'Each job travelled by itself'), B('الـ GIL أوقف العمليات', 'The GIL stopped the processes'), B('امتلأت الذاكرة', 'The memory was full'), B('أربع عمليات قليلة', 'Four processes are too few')], B('تحويل وإرسال وانتظار لكل رقم. اجمعها بـ chunksize، أو اترك الحلقة إن كان العمل كله قصيراً.', 'Turned into bytes, sent and awaited, for each number. Put them together with a chunksize, or keep the loop if all of it is short.')),
    Q(B('ظهر `BrokenProcessPool` على ملفات كبيرة فقط. ماذا تجرب أولاً؟', 'A `BrokenProcessPool` shows only with large files. What do you try first?'), [B('عمليات أقل', 'Fewer processes'), B('عمليات أكثر', 'More processes'), B('`chunksize` أكبر', 'A larger `chunksize`'), B('`except` فارغة حولها', 'An empty `except` around it')], B('الأغلب أن الذاكرة امتلأت فقتل النظام عملية. الذاكرة = حاجة عملية واحدة × عددها.', 'Most likely the memory was full, and the system killed a process. The memory is what one needs × their number.')),
    Q(B('وصلك ملف `model.pkl` من شخص لا تعرفه. لماذا لا تفتحه؟', 'You get a file `model.pkl` from somebody you do not know. Why do you not open it?'), [B('قراءته قد تشغّل كوداً', 'Reading it may run code'), B('حجمه أكبر من JSON', 'It is larger than JSON'), B('لا يعمل إلا على Linux', 'It works on Linux only'), B('يحتاج إلى كلمة سر', 'It needs a password')], B('الملف يستطيع أن يطلب تنفيذ أي دالة أثناء بنائه. بين عملياتك فقط، أو من مصدر تثق به تماماً.', 'The file can ask for any function to be run while it is being built. Use it between your own processes, or from a source that you trust completely.'), 'import pickle\nran = []\ndef note(x): ran.append(x)\nclass Trap:\n    def __reduce__(self): return (note, ("hi",))\npickle.loads(pickle.dumps(Trap()))\nprint("Reading it may run code" if ran == ["hi"] else "no")'),
    T(B('أكمل اسم المتغير الذي يرسل ألف عمل في رحلة واحدة: ‏`pool.map(clean, names, ____=1000)`', 'Complete the setting that sends a thousand jobs in a single trip: `pool.map(clean, names, ____=1000)`'), ['chunksize'], B('مع الخيوط لا أثر له: لا شيء يسافر بينها.', 'With threads it has no effect: nothing has to travel between them.')),
    T(B('ثمانية ملفات متساوية، كل منها 6 ثوان، وأربع عمليات. كم ثانية تقريباً، بلا وقت البدء؟', 'Eight equal files of 6 seconds each, and four processes. About how many seconds, without the start?'), ['12', '12 s', '12 seconds'], B('ملفان لكل عملية: 2 × 6. والواقع أطول قليلاً: البدء، والقرص الذي يشترك فيه الجميع.', 'Two files for each process: 2 × 6. In real life a little more: the start, and the disk that all of them share.'), null, 'print(8 // 4 * 6)'),
    O(B('رتّب ما تجربه مع حساب بطيء.', 'Put in order what you try with slow computing.'), [B('خوارزمية أفضل', 'A better algorithm'), B('مكتبة سريعة جاهزة', 'A fast library'), B('عمليات على حاسوبك', 'Processes on your computer'), B('خادم أكبر', 'A larger server')], B('الأولى قد تكسب ألف مرة ولا تكلف شيئاً. والأخيرة تكسب مرتين وتدفع كل شهر.', 'The first may win a thousand times, for nothing. The last wins twice, and you pay each month.'))
  ]
};
