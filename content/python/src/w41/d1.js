// Python week 41, day 1 — where does the time go? Counting before measuring, the doubling test, a fair race between two ways, steps in order of their total, and an estimate of what is possible at all.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. The times of the lessons come from a desktop computer and will be others on yours; the counts are the same everywhere.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أين ذهب الوقت؟', 'Where did the time go?'),
  goal: B('تعدّ ما يتكرر قبل أن تقيس، وتعرف باختبار المضاعفة ماذا سيحدث مع مليون سطر، وتقارن طريقتين بعدل، وترتب الخطوات بمجموعها، وتحسب على ورقة كم يمكن أن تكسب أصلاً. ولا تغيّر اليوم سطراً واحداً.',
        'You count what is repeated before you measure, know with the doubling test what will happen with a million lines, compare two ways fairly, sort the steps by their total, and work out on paper how much there is to win at all. And you do not change a single line today.'),
  learn: [
    L(B('عُدّ قبل أن تقيس', 'Count before you measure'),
      B('تقرير الصباح عند سارة كان يأخذ عشر دقائق، وصار يأخذ خمسين. لم يغيّر أحد البرنامج. هدى تسأل: هل نشتري حاسوباً أسرع؟\n\nقبل الجواب، سؤال لا يحتاج إلى ساعة: **كم مرة يفعل البرنامج الشيء نفسه؟** خذ الفعل الذي يتكرر (مقارنة، سؤال لقاعدة البيانات، طلب من الشبكة)، واكتب عدده بدلالة `n`.\n\nمن لم يشتر شيئاً هذا الشهر؟ لكل عميل ننظر في قائمة المشترين:\n\n| الطريقة | كم مقارنة | حين يتضاعف العملاء |\n|---|---|---|\n| `name in list` | كل اسم أمام نصف القائمة في المتوسط، أو كلها | أربعة أضعاف |\n| قائمة مرتبة و`bisect` | نقسم القائمة على 2 مرة بعد مرة | أكثر من الضعف بقليل |\n| `name in set` | مقارنة واحدة أو لا شيء | الضعف |\n\nالمثال يعدّها حقاً، بنص يحسب كم مرة قورن.\n\n**قاعدتان تكفيان لمعظم البرامج:**\n\n- خطوة بعد خطوة: اجمع، والأكبر يكسب.\n- خطوة داخل حلقة: اضرب. والحلقة قد تختبئ في كلمة: `in` مع قائمة حلقة، و`list.insert(0, …)` حلقة، وسؤال قاعدة البيانات داخل `for` أيضاً.\n\n**وهذا جواب هدى:** صار العملاء والطلبات أكثر من الضعف بقليل، فصار الوقت خمسة أضعاف. حاسوب أسرع مرتين يعيدنا شهوراً قليلة إلى الوراء فقط. إذا كان العدد ينمو بالمربع، فلا يلحق به أي حاسوب.\n\n**إذا لم تستطع أن تسمي `n` والفعل الذي يتكرر**، فأنت لا تفهم العمل بعد. هذه فائدة أيضاً.',
        'The morning report of Sara took ten minutes, and now it takes fifty. Nobody has changed the program. Huda asks: shall we buy a faster computer?\n\nBefore the answer, a question that needs no clock: **how often does the program do the same thing?** Take the action that is repeated (a comparison, a question to the database, a request to the network), and write down its number in terms of `n`.\n\nWho has not bought anything this month? For each customer we look into the list of the buyers:\n\n| The way | How many comparisons | When the customers double |\n|---|---|---|\n| `name in list` | each name against half of the list on average, or all of it | four times as many |\n| a sorted list and `bisect` | we halve the list again and again | a little more than twice |\n| `name in set` | one comparison, or none | twice |\n\nThe example really counts them, with a text that knows how often it was compared.\n\n**Two rules are enough for most programs:**\n\n- A step after a step: add them up, and the largest one wins.\n- A step inside of a loop: multiply. And the loop can hide in a word: `in` with a list is a loop, `list.insert(0, …)` is a loop, and a question to the database within a `for` is one, too.\n\n**And this is the answer for Huda:** there are a little more than twice as many customers and orders, and the time became five times as long. A computer that is twice as fast only takes us back by a few months. If the number grows with the square, no computer can keep up with it.\n\n**If you cannot name `n` and the action that is repeated**, you do not understand the work yet. This is worth knowing, too.'),
      `from bisect import bisect_left


class Name(str):
    """A name that counts how often it is compared with another one."""
    looks = 0

    def __eq__(self, other):
        Name.looks += 1
        return str.__eq__(self, other)

    def __lt__(self, other):
        Name.looks += 1
        return str.__lt__(self, other)

    __hash__ = str.__hash__


def in_a_list(customers, buyers):
    return [name for name in customers if name not in buyers]


def in_a_sorted_list(customers, buyers):
    buyers, quiet = sorted(buyers), []
    for name in customers:
        place = bisect_left(buyers, name)                 # halves the list again and again
        if place == len(buyers) or buyers[place] != name:
            quiet.append(name)
    return quiet


def in_a_set(customers, buyers):
    buyers = set(buyers)
    return [name for name in customers if name not in buyers]


print("Who has not bought anything this month? How many comparisons does it take?\\n")
print(f"{'customers':>20}{500:>12,}{1000:>12,}{2000:>12,}")
for way in (in_a_list, in_a_sorted_list, in_a_set):
    counts, answers = [], []
    for n in (500, 1000, 2000):
        customers = [Name(f"customer {i}") for i in range(n)]
        buyers = [Name(f"customer {i}") for i in range(0, n, 2)]
        Name.looks = 0
        answers.append(len(way(customers, buyers)))
        counts.append(Name.looks)
    assert answers == [250, 500, 1000]
    print(f"{way.__name__:>20}" + "".join(f"{count:>12,}" for count in counts))`,
      B('جرّب سامي البرنامج بعشرين عميلاً، وكان فورياً. وكتب: «السرعة ممتازة». مع عشرين عميلاً كل شيء فوري. عند ألفي عميل صارت مليوناً ونصف مليون مقارنة، ولم يكن في الاختبار ما يقول ذلك.', 'Sami tried the program with twenty customers, and it was done at once. “The speed is excellent”, said the note. With twenty customers everything is done at once. With two thousand it was a million and a half comparisons, and nothing in the test had told so.'), { run: 1 }),
    L(B('ضاعف، وانظر', 'Double it, and look'),
      B('لا تستطيع دائماً أن تقرأ الكود وتعدّ: هو لغيرك، أو فيه مكتبة. عندها اسأل البرنامج نفسه. شغّله مع `n`، ثم `2n`، ثم `4n`، وانظر **كم مرة أطول** صار:\n\n| ضعف البيانات | يعني | مع مليون سطر |\n|---|---|---|\n| الوقت نفسه | لا يتعلق بالعدد | لا تقلق |\n| الضعف | كل سطر مرة | ضاعف وتوقع |\n| الضعف وقليل | ترتيب | ما زال بخير |\n| **أربعة أضعاف** | كل سطر أمام كل سطر | توقف الآن |\n| ثمانية أضعاف | ثلاث حلقات متداخلة | كان يجب أن تتوقف أمس |\n\nهذا **اختبار المضاعفة**. لا يهم كم ميلي ثانية، بل النسبة. لهذا يعطي الجواب نفسه على حاسوبك وعلى الخادم.\n\n**وهو يتنبأ.** ألفا سطر في 0.05 ثانية تبدو رائعة. لكن إذا كانت النسبة أربعة، فمليون سطر أكثر بـ 500 مرة، والوقت أطول بـ 500 × 500 مرة: ثلاث ساعات ونصف. تعرف ذلك اليوم، لا في الليلة التي يصل فيها الملف الكبير.\n\n**شرطان:**\n\n1. أعداد كبيرة بما يكفي. ما يأخذ أقل من ميلي ثانية واحدة يقيس الضجيج. ولهذا ينظر المثال إلى الخطوة الأخيرة، من `2n` إلى `4n`.\n2. بيانات تشبه الحقيقية. `without_doubles` مع ألف سطر **متساوية** سريعة جداً، لأن القائمة `seen` تبقى قصيرة. الحالة السيئة أن يختلف كل سطر عن الباقي.\n\nانظر إلى `newest_first`. ليس فيها إلا حلقة واحدة! الثانية في داخل `insert`.',
        'You cannot always read the code and count: somebody else wrote it, or there is a library in it. Then ask the program itself. Run it with `n`, with `2n` and with `4n`, and look **how many times as long** it took:\n\n| Twice the data | It means | With a million lines |\n|---|---|---|\n| the same time | it does not depend on the number | do not worry |\n| twice as long | each line once | double it, and you know |\n| twice and a little | sorting | still fine |\n| **four times** | each line against each line | stop now |\n| eight times | three loops inside of each other | you should have stopped yesterday |\n\nThis is the **doubling test**. The milliseconds do not matter, but the factor does. Therefore it gives the same answer on your computer and on the server.\n\n**And it tells the future.** Two thousand lines in 0.05 seconds look wonderful. But if the factor is four, then a million lines are 500 times as many, and take 500 × 500 times as long: three and a half hours. You know this today, and not in the night in which the large file arrives.\n\n**Two conditions:**\n\n1. Numbers that are large enough. What takes less than a millisecond measures the noise. This is why the example looks at the last step, from `2n` to `4n`.\n2. Data that looks like the real one. `without_doubles` is very fast with a thousand **equal** lines, as the list `seen` stays short. The bad case is that each line is different from all others.\n\nLook at `newest_first`. There is only one loop in it! The second one is inside of `insert`.'),
      `import math
import time

KINDS = ["the same", "twice as long", "four times as long", "eight times as long"]


def seconds(work, data):
    best = math.inf
    for _ in range(5):
        start = time.perf_counter()
        work(data)
        best = min(best, time.perf_counter() - start)
    return best


def doubling(work, make, n):
    """Runs the work with n, 2n and 4n things. What counts is the last step, as small numbers are full of noise."""
    times = [seconds(work, make(size)) for size in (n, 2 * n, 4 * n)]
    power = round(math.log2(times[2] / times[1]))
    return KINDS[max(0, min(power, 3))], times


def newest_first(lines):
    new = []
    for line in lines:
        new.insert(0, line)                               # everybody behind it moves one place
    return new


def newest_first_better(lines):
    return list(reversed(lines))


def without_doubles(lines):
    seen = []
    for line in lines:
        if line not in seen:
            seen.append(line)
    return seen


def without_doubles_better(lines):
    return list(dict.fromkeys(lines))


make = lambda n: [f"order {i}" for i in range(n)]
for work, n in ((newest_first, 20_000), (newest_first_better, 50_000), (without_doubles, 500), (without_doubles_better, 20_000)):
    kind, times = doubling(work, make, n)
    print(f"{work.__name__:<23} {n:>6,} → {4 * n:>7,} lines   twice as many: {kind}")
assert newest_first(make(50)) == newest_first_better(make(50)) and without_doubles(["a", "b", "a"]) == without_doubles_better(["a", "b", "a"])

print("\\nIf 2,000 lines take 0.05 s, and twice as many take four times as long, then 1,000,000 lines take", f"{0.05 * (1_000_000 / 2_000) ** 2 / 3600:.1f} hours")`,
      B('كانت المضاعفة عند عمر من 10 أسطر إلى 20، وقال: «الوقت نفسه، إذن لا يتعلق بالعدد». كان يقيس كم يأخذ بدء البرنامج. ابدأ من حجم يأخذ عشرات من الميلي ثانية على الأقل.', 'Omar doubled from 10 lines to 20, and said: “the same time, so it does not depend on the number”. What was measured was the start of the program. Begin with a size that takes some tens of milliseconds at least.'), { run: 1 }),
    L(B('سباق عادل', 'A fair race'),
      B('عندك طريقتان للعمل نفسه. أيهما أسرع؟ خمسة أشياء تخدعك:\n\n| ما يخدع | العلاج |\n|---|---|\n| جوابان مختلفان | قارن الأجوبة أولاً. الخطأ السريع ليس أسرع |\n| المرة الأولى أبطأ: الملف لم يكن في الذاكرة، والمكتبة لم تُحمّل | شغّل كل طريقة مرة قبل القياس |\n| بدأ تحديث في الخلفية في منتصف القياس | بالتناوب: أ، ب، أ، ب، لا أ كلها ثم ب كلها |\n| رقم واحد | عشر جولات على الأقل، وانظر إلى الأسرع والأوسط والأبطأ |\n| بيانات صغيرة أو متشابهة | الحجم الحقيقي، والشكل الحقيقي |\n\n**أي رقم تأخذ؟** لسؤال «كم تحتاج هذه الدالة؟» خذ **الأسرع**: البرامج الأخرى تستطيع أن تبطئك، ولا تستطيع أن تسرّعك. ولسؤال «كم ينتظر العميل؟» فالأسرع كذبة، وتحتاج إلى الأوسط والحالات البطيئة.\n\n**ومتى تقول «أسرع»؟** القاعدة في المثال صارمة وسهلة: إذا كانت أبطأ جولة لـ«ب» أسرع من أسرع جولة لـ«أ»، فلا شك. وإذا تداخلتا، فقل «لا نعرف»، كما في الأسبوع 39.\n\n**والسؤال الأهم بعدها:** هل يستحق؟ عندنا كان `rsplit` أسرع بأربعة في المئة، في كل جولة. هذا صحيح، ولا يلاحظه أحد. أما عدّ السطور المتساوية أولاً فأسرع مرتين ونصفاً، لأنه **يعمل أقل**. لا تقرأ الكود الأصعب من أجل أربعة في المئة.\n\nلسطر واحد توجد أداة جاهزة في بايثون: `python -m timeit -s "lines = …" "…"`. تختار عدد التكرار وحدها.',
        'You have two ways for the same work. Which one is faster? Five things deceive you:\n\n| What deceives | The remedy |\n|---|---|\n| two different answers | compare the answers first. A fast mistake is not faster |\n| the first time is slow: the file was not in memory, and the library was not loaded | run each way once before you measure |\n| an update began in the background, in the middle of it | take turns: a, b, a, b, and not all of a and then all of b |\n| a single number | ten rounds at least, and look at the fastest, the middle and the slowest |\n| data that is small, or all the same | the real size, and the real shape |\n\n**Which number do you take?** For “how much does this function need?” take the **fastest**: other programs can slow you down, and they cannot speed you up. For “how long does the customer wait?” the fastest is a lie, and you need the middle and the slow cases.\n\n**And when do you say “faster”?** The rule in the example is strict and simple: if the slowest round of b is faster than the fastest round of a, there is no doubt. If they overlap, say “we do not know”, as in week 39.\n\n**The more important question comes after it:** is it worth it? With us `rsplit` was faster by four percent, in each round. This is true, and nobody will ever notice. But to count the equal lines first was two and a half times as fast, because it **does less**. Do not take on code that is harder to read for four percent.\n\nFor a single line Python has a ready tool: `python -m timeit -s "lines = …" "…"`. It picks the number of repetitions by itself.'),
      `import time
from statistics import median


def race(ways, data, rounds=15, clock=time.perf_counter):
    """Each way runs once in each round, so a noisy minute hits all of them. Different answers: no race."""
    answers = {name: way(data) for name, way in ways.items()}      # also a warm-up, which nobody times
    first = next(iter(answers.values()))
    for name, answer in answers.items():
        if answer != first:
            raise ValueError(f"{name} gives another answer, so its speed does not matter")
    times = {name: [] for name in ways}
    for _ in range(rounds):
        for name, way in ways.items():
            start = clock()
            way(data)
            times[name].append(clock() - start)
    return times


def word(old, new):
    """The slowest of one is faster than the fastest of the other: then it is clear. Otherwise look at the middle."""
    factor = median(old) / median(new)
    if max(new) < min(old):
        return f"{factor:.2f} times as fast, in each round"
    return f"{factor:.2f} times as fast in the middle, but the two overlap: do not build on it"


def plus(lines):
    total = 0
    for line in lines:
        total += int(line.split(";")[2])
    return total


def once(lines):
    return sum(int(line.rsplit(";", 1)[1]) for line in lines)


def known(lines):
    prices = {}
    for line in lines:
        prices[line] = prices.get(line, 0) + 1                      # the same line comes again and again
    return sum(int(line.split(";")[2]) * many for line, many in prices.items())


lines = [f"A-{i % 40};coffee;{i % 40 * 5}" for i in range(20_000)]
times = race({"plus": plus, "once": once, "known": known}, lines)
for name, runs in times.items():
    print(f"{name:<6} fastest {min(runs) * 1000:6.2f} ms   middle {median(runs) * 1000:6.2f}   slowest {max(runs) * 1000:6.2f}")
print("\\nonce  against plus:", word(times["plus"], times["once"]))
print("known against plus:", word(times["plus"], times["known"]))

try:
    race({"plus": plus, "quick": lambda lines: int(lines[0].split(";")[2]) * len(lines)}, lines)
except ValueError as error:
    print("\\nno race:", error)`,
      B('قاس سامي القديمة صباحاً، والجديدة بعد الغداء، وكانت أسرع بثلث. وفي الصباح كان برنامج النسخ الاحتياطي يعمل. قِس الاثنتين معاً وبالتناوب، وإلا قِست اليوم لا البرنامج.', 'Sami measured the old one in the morning and the new one after lunch, and it was faster by a third. In the morning the backup had been running. Measure both together and in turns, or you measure the day and not the program.'), { run: 1 }),
    L(B('أي خطوة أولاً؟', 'Which step first?'),
      B('التقرير عند سارة خمس خطوات. يسأل سامي: «أيها الأبطأ؟» والسؤال خطأ. اسأل: **أيها يأخذ أكثر في المجموع؟**\n\n| الخطوة | كل مرة | كم مرة | المجموع |\n|---|---|---|---|\n| قراءة الطلبات | 12 ثانية | 1 | 12 ثانية |\n| البحث عن العميل | 3 ميلي ثانية | 40,000 | **120 ثانية** |\n| الرسم | 6 ثوانٍ | 1 | 6 ثوانٍ |\n\nثلاثة أجزاء من ألف من الثانية لا يلاحظها أحد. أربعون ألف مرة منها دقيقتان.\n\n**وكم تكسب على الأكثر؟** إذا صارت الخطوة صفراً، فهذا أقصى ما تعطيه. الرسم 4% من الوقت، فأفضل رسم في العالم يوفر ست ثوانٍ من 140. اكتب هذا السقف قبل أن تبدأ، فهو يوفر عليك أسبوعاً.\n\n**تعمل أم تنتظر؟** في الأسبوع 27 رأيت ساعتين: ساعة الحائط وساعة المعالج. إذا كان المعالج هادئاً، فالخطوة **تنتظر** أحداً: القرص أو الشبكة أو قاعدة البيانات أو قفلاً. عندها لا يفيد كود أسرع ولا معالج أسرع. اسأل أقل، أو اسأل عن أشياء كثيرة معاً.\n\n**والسطر الأخير في الجدول:** «لم يُقَس». إذا كان كبيراً، فأنت تنظر إلى المكان الخطأ. ما لم تقسه لا يظهر في أي جدول إلا هنا.\n\n**رقمان لا رقم:** في برنامج ينتظره إنسان، قِس وحده **متى يظهر أول شيء**، ومتى ينتهي كل شيء. الأول يطول مع ما يجب أن يُقرأ قبل البدء، والثاني مع ما يُكتب. في برنامج مع نموذج هما شيئان مختلفان تماماً: طلب طويل يؤخر أول كلمة، وجواب طويل يؤخر آخر كلمة.',
        'The report of Sara has several steps. Sami asks: “which one is the slowest?”, and this is the wrong question. Ask: **which one takes most in total?**\n\n| The step | Each time | How often | Together |\n|---|---|---|---|\n| read the orders | 12 seconds | 1 | 12 seconds |\n| find the customer | 3 milliseconds | 40,000 | **120 seconds** |\n| draw the chart | 6 seconds | 1 | 6 seconds |\n\nNobody notices three thousandths of a second. Forty thousand times of it are two minutes.\n\n**And how much can you win at most?** If the step took no time at all, this is the most that it can give. The chart is 4% of the time, so the best chart in the world saves six seconds of 140. Write this ceiling down before you begin, and it saves you a week.\n\n**Does it work, or does it wait?** In week 27 you have seen two clocks, that of the wall and that of the processor. If the processor is quiet, the step **waits** for somebody: the disk, the network, the database or a lock. Then neither faster code nor a faster processor helps. Ask less often, or ask for many things at once.\n\n**And the last line of the table:** “not measured”. If it is large, you are looking at the wrong place. What you did not measure shows up in no table but here.\n\n**Two numbers, and not one:** in a program for which a person waits, measure by itself **when the first thing appears**, and when all of it is done. The first grows with what has to be read before it can begin, the second with what is written. In a program with a model they are two very different things: a long request delays the first word, and a long answer delays the last one.'),
      `import time
from contextlib import contextmanager


class Steps:
    """Adds up the time of each step over the whole run: how often, how long, and how much of it was work."""

    def __init__(self, clock=time.perf_counter, cpu=time.process_time):
        self.clock, self.cpu, self.rows, self.begin = clock, cpu, {}, clock()

    @contextmanager
    def step(self, name):
        wall, cpu = self.clock(), self.cpu()
        try:
            yield
        finally:
            times, total, work, longest = self.rows.get(name, (0, 0, 0, 0))
            took = self.clock() - wall
            self.rows[name] = (times + 1, total + took, work + self.cpu() - cpu, max(longest, took))

    def table(self):
        whole = self.clock() - self.begin
        lines = [f"{'step':<16}{'times':>7}{'longest':>10}{'together':>10}{'part':>7}   at best, the whole becomes"]
        for name, (times, total, work, longest) in sorted(self.rows.items(), key=lambda row: -row[1][1]):
            what = "works" if work > total / 2 else "waits"
            lines.append(f"{name:<16}{times:>7,}{longest * 1000:>7,.0f} ms{total:>9.1f}s{total / whole:>7.0%}   {whole:.1f} → {whole - total:.1f} s, {what}")
        rest = whole - sum(row[1] for row in self.rows.values())
        return "\\n".join(lines + [f"{'(not measured)':<33}{rest:>9.1f}s{rest / whole:>7.0%}"])


# a morning report, played on a clock that we move by hand
now = {"wall": 0.0, "cpu": 0.0}


def spend(wait=0.0, work=0.0):
    now["wall"] += wait + work
    now["cpu"] += work


steps = Steps(clock=lambda: now["wall"], cpu=lambda: now["cpu"])
with steps.step("read orders"):
    spend(wait=11.5, work=0.5)
for order in range(40_000):
    with steps.step("find customer"):
        spend(wait=0.0029, work=0.0001)
    with steps.step("format line"):
        spend(work=0.00002)
with steps.step("draw chart"):
    spend(work=6.0)
spend(work=1.4)
print(steps.table())`,
      B('أمضى عمر أسبوعاً مع الرسم، لأنه «الجزء الذي نراه وهو يعمل ببطء». صار الرسم أسرع بعشر مرات، والتقرير أسرع بـ 4%. لم تلاحظ سارة شيئاً، وكان عمر يستحق شكراً أفضل.', 'Omar spent a week on the chart, as it was “the part that one can see being slow”. The chart became ten times as fast, and the report 4% faster. Sara did not notice anything, and Omar had deserved better thanks.'), { run: 1 }),
    L(B('كم يمكن أصلاً؟', 'What is possible at all?'),
      B('قبل أن تكتب سطراً، احسب على ورقة: كم يمر في الثانية من كل خطوة؟ خمس قسمات، وتعرف أين يضيق الطريق.\n\n| الطريق | كم يمر تقريباً |\n|---|---|\n| إنترنت 100 ميغابت | 12 ميغابايت في الثانية (اقسم على 8) |\n| قرص SSD | مئات الميغابايت في الثانية |\n| سطور تصير أرقاماً في بايثون | نحو مليون في الثانية |\n| سؤال وجواب داخل الشبكة نفسها | ميلي ثانية أو أكثر لكل سؤال |\n| جواب من نموذج كبير | ثوانٍ |\n\nهذه أحجام، لا أرقام دقيقة. تكفي لتعرف أين تبحث، ثم تقيس.\n\n**في المثال:** 900 ميغابايت، و6 ملايين سطر، و40,000 سؤال لقاعدة البيانات. الأسئلة والشبكة هما كل شيء تقريباً. معالج أسرع مرتين يوفر ثلاث ثوانٍ من ثلاث دقائق ونصف. وملف مضغوط وثمانون سؤالاً كبيراً بدل أربعين ألف سؤال صغير: عشرون ثانية.\n\n**والآن السؤال الذي ينساه الجميع: متى يكفي؟** اكتب الهدف قبل أن تبدأ، ومن ينتظر:\n\n- صفحة يضغط عليها إنسان: أقل من ثانية.\n- تقرير يُفتح مع القهوة: دقيقة أو دقيقتان.\n- عمل في الليل: قبل أن تأتي سارة في السابعة، ومعه وقت لمحاولة ثانية.\n\nحين تصل إلى الهدف، **توقف**. كل تسريع بعده يأخذ من وضوح الكود ولا يعطي أحداً شيئاً. وهذا أشهر خطأ في هذا الباب: أن تسرّع مبكراً، وفي المكان الخطأ.',
        'Before you write a line, work it out on a piece of paper: how much gets through each step in a second? Five divisions, and you know where the road is narrow.\n\n| The road | What gets through, roughly |\n|---|---|\n| internet with 100 megabits | 12 megabytes a second (divide by 8) |\n| an SSD | hundreds of megabytes a second |\n| lines that become numbers in Python | about a million a second |\n| a question and its answer within the same network | a millisecond or more for each |\n| an answer of a large model | seconds |\n\nThese are sizes, and not exact numbers. They are enough to know where to look, and then you measure.\n\n**In the example:** 900 megabytes, 6 million lines, and 40,000 questions to the database. The questions and the network are nearly all of it. A processor that is twice as fast saves three seconds of three and a half minutes. A packed file, and eighty large questions in place of forty thousand small ones: twenty seconds.\n\n**And now the question that everybody forgets: when is it enough?** Write the goal down before you begin, and who is waiting:\n\n- a page on which a person has clicked: less than a second.\n- a report that is opened with the coffee: a minute or two.\n- work in the night: before Sara comes at seven, with time left for a second try.\n\nWhen you have reached the goal, **stop**. All that comes after it takes from the clearness of your code, and gives nothing to anybody. This is the most famous mistake of this subject: to make things fast too early, and in the wrong place.'),
      `def clock(seconds):
    if seconds < 1:
        return f"{seconds * 1000:.0f} ms"
    return f"{seconds:.0f} s" if seconds < 600 else f"{seconds / 60:.0f} min" if seconds < 5400 else f"{seconds / 3600:.1f} h"


def estimate(steps):
    """Each step: a name, how many, and how many of them go through in a second. Gives the seconds of each."""
    return {name: many / a_second for name, many, a_second in steps}


MB = 1_000_000
plan = [
    ("fetch the file (100 Mbit/s)", 900 * MB, 100 * MB / 8),
    ("read it from the disk", 900 * MB, 300 * MB),
    ("turn 6 million lines into numbers", 6_000_000, 1_000_000),
    ("ask the database once for each of 40,000 orders", 40_000, 1 / 0.003),
    ("write the page", 1, 50),
]
took = estimate(plan)
for name, seconds in sorted(took.items(), key=lambda pair: -pair[1]):
    print(f"{clock(seconds):>8}   {name}")
print(f"{clock(sum(took.values())):>8}   together, one after the other")

print("\\nIf the computer were twice as fast:")
faster = estimate([(name, many, a_second * 2 if "lines" in name else a_second) for name, many, a_second in plan])
print(f"{clock(sum(faster.values())):>8}   together")
print("If the file were packed (one eighth), and the orders came with 80 questions of 500 each (20 ms):")
better = estimate([("fetch", 900 * MB / 8, 100 * MB / 8), plan[1], plan[2], ("ask", 80, 50), plan[4]])
print(f"{clock(sum(better.values())):>8}   together")`,
      B('اشترت هدى حاسوباً بمعالج أسرع بضعفين لتقرير كان ينتظر قاعدة البيانات. صار أسرع بثلاث ثوانٍ من ثلاث دقائق. والورقة التي كانت ستقول ذلك تحتاج إلى خمس دقائق.', 'Huda bought a computer with a processor twice as fast, for a report that was waiting for the database. It became faster by three seconds of three minutes. The piece of paper that would have told so takes five minutes.'), { run: 1 })
  ],
  practice: [
    P('افتح برنامجاً من برامجك، واكتب فوق كل حلقة تعليقاً: ما `n` هنا، وماذا يتكرر؟', 'Open one of your programs, and write a comment above each loop: what is `n` here, and what is repeated?', 'ابحث خاصة عن `in` مع قائمة، وعن `insert(0` و`pop(0)`، وعن سؤال لقاعدة بيانات أو لـ API داخل `for`.', 'Look above all for `in` with a list, for `insert(0` and `pop(0)`, and for a question to a database or an API inside of a `for`.'),
    P('شغّل `a1.py` مع 4,000 عميل أيضاً. اكتب الأرقام الثلاثة التي تتوقعها قبل أن تضغط.', 'Run `a1.py` with 4,000 customers, too. Write down the three numbers that you expect before you press the button.', 'نحو 6 ملايين، ونحو 48 ألفاً، و2,000. إذا أصبت الأول والأخير، ففكرة العدّ عندك.', 'About 6 million, about 48 thousand, and 2,000. If you got the first and the last right, you have the idea of counting.'),
    P('مرّر دالة من دوالك إلى `doubling`، بثلاثة أحجام تأخذ أكبرها نصف ثانية تقريباً.', 'Give one of your own functions to `doubling`, with three sizes of which the largest takes about half a second.', 'كلمة واحدة: الضعف أو أربعة أضعاف. إذا كانت أربعة، فاكتب بجانب الدالة عند أي عدد ستأخذ ساعة.', 'One word: twice, or four times. If it is four, write next to the function at which number it will take an hour.'),
    P('في الطرفية: `python -m timeit -s "x = list(range(10000))" "9999 in x"`، ثم مع `set(range(10000))`.', 'In the terminal: `python -m timeit -s "x = list(range(10000))" "9999 in x"`, and then with `set(range(10000))`.', 'الفرق آلاف المرات. ثم ابحث عن `0` بدل `9999` في القائمة: سريعة جداً. البيانات جزء من القياس.', 'It is a difference of thousands of times. Then look for `0` in place of `9999` in the list: very fast. The data is a part of the measurement.'),
    P('ضع `Steps` حول خطوات تقرير حقيقي عندك، وشغّله مرة.', 'Put `Steps` around the steps of a real report of yours, and run it once.', 'انظر أولاً إلى السطر الأخير. إذا كان ما لم يُقَس أكثر من عُشر الوقت، فقسّم ما حوله.', 'Look at the last line first. If what was not measured is more than a tenth of the time, divide up what is around it.'),
    P('قبل أن تغيّر شيئاً، اكتب سطراً واحداً: من ينتظر، وكم يكفي.', 'Before you change anything, write a single line: who is waiting, and what is enough.', 'مثلاً: «سارة، قبل السابعة، ومعنا وقت لمحاولة ثانية: 20 دقيقة على الأكثر». بهذا السطر تعرف متى تتوقف.', 'For example: “Sara, before seven, with time for a second try: 20 minutes at most”. With this line you know when to stop.')
  ],
  drills: [
    D(B('اكتب `growth(costs)`. `costs` قائمة تكلفة (ثوانٍ أو عدد)، كل واحدة لبيانات ضعف ما قبلها. انظر إلى الخطوة الأخيرة فقط، واقسم آخر رقم على الذي قبله: أقل من 1.4 يعطي `"same"`، ومن 1.7 إلى 2.6 يعطي `"linear"`، ومن 3.4 إلى 4.8 يعطي `"square"`، والباقي `"unclear"`. الحدود نفسها داخلة في المجال. وأقل من رقمين، أو صفر قبل الأخير: `"unclear"`.', 'Write `growth(costs)`. `costs` is a list of costs (seconds or counts), each for twice the data of the one before. Look at the last step only, and divide the last number by the one before it: less than 1.4 gives `"same"`, 1.7 to 2.6 gives `"linear"`, 3.4 to 4.8 gives `"square"`, and the rest `"unclear"`. The limits themselves belong to the range. Fewer than two numbers, or a zero before the last one: `"unclear"`.'),
      `def growth(costs):
    ...`,
      { test: `assert growth([250, 500, 1000]) == "linear" and growth([93_875, 375_250, 1_500_500]) == "square"
assert growth([5, 5, 5]) == "same" and growth([0.4, 0.3]) == "same"
assert growth([9, 1, 2]) == "linear", "only the last step counts"
assert growth([10, 17]) == "linear" and growth([10, 26]) == "linear" and growth([10, 34]) == "square" and growth([10, 48]) == "square"
assert growth([10, 15]) == "unclear" and growth([10, 30]) == "unclear" and growth([1, 8]) == "unclear" and growth([10, 14]) == "unclear"
assert growth([5]) == "unclear" and growth([]) == "unclear" and growth([0, 3]) == "unclear"` },
      [B('`costs[-1] / costs[-2]`، بعد أن تسأل عن الطول وعن الصفر.', '`costs[-1] / costs[-2]`, after you have asked about the length and about the zero.'), B('في بايثون تستطيع أن تكتب `1.7 <= factor <= 2.6`.', 'In Python you can write `1.7 <= factor <= 2.6`.')],
      `def growth(costs):
    if len(costs) < 2 or not costs[-2]:
        return "unclear"
    factor = costs[-1] / costs[-2]
    if factor < 1.4:
        return "same"
    if 1.7 <= factor <= 2.6:
        return "linear"
    return "square" if 3.4 <= factor <= 4.8 else "unclear"`),
    D(B('اكتب `forecast(seconds, n, later, kind)`. أخذت `n` من الأشياء `seconds` ثانية. كم تأخذ `later`؟ و`kind` هو `"same"` أو `"linear"` أو `"sort"` (`n × log n`) أو `"square"`. قرّب إلى منزلتين. و`kind` آخر يرمي `ValueError`.', 'Write `forecast(seconds, n, later, kind)`. `n` things took `seconds`. How long do `later` things take? `kind` is `"same"`, `"linear"`, `"sort"` (`n × log n`) or `"square"`. Round to two places. Any other `kind` raises a `ValueError`.'),
      `import math

def forecast(seconds, n, later, kind):
    ...`,
      { test: `assert forecast(0.05, 2_000, 1_000_000, "square") == 12500.0
assert forecast(0.05, 2_000, 1_000_000, "linear") == 25.0 and forecast(0.05, 2_000, 1_000_000, "same") == 0.05
assert forecast(1, 1024, 2048, "sort") == 2.2 and forecast(3, 100, 10_000, "sort") == 600.0
assert forecast(8, 1000, 500, "square") == 2.0, "fewer things take less"
try:
    forecast(1, 2, 3, "cube"); raise SystemExit("an unknown kind has to raise")
except ValueError:
    pass` },
      [B('احسب أولاً `factor = later / n`. المربع هو `factor ** 2`.', 'Work out `factor = later / n` first. The square is `factor ** 2`.'), B('للترتيب: `factor * math.log(later) / math.log(n)`. الأساس لا يهم، فهو يُختصر.', 'For sorting: `factor * math.log(later) / math.log(n)`. The base does not matter, as it cancels out.')],
      `import math

def forecast(seconds, n, later, kind):
    factor = later / n
    if kind == "same":
        grows = 1
    elif kind == "linear":
        grows = factor
    elif kind == "sort":
        grows = factor * math.log(later) / math.log(n)
    elif kind == "square":
        grows = factor ** 2
    else:
        raise ValueError(f"unknown kind: {kind!r}")
    return round(seconds * grows, 2)`),
    D(B('اكتب `verdict(old, new, worth=1.2)`. كلاهما قائمة أوقات. إذا تداخلت القائمتان (أبطأ الأسرع ليس أسرع من أسرع الأخرى)، فأعطِ `"unclear"`. وإلا احسب النسبة بين الأوسطين: إذا كانت أقل من `worth` فأعطِ `"too small"`، وإلا `"faster"` أو `"slower"` عن `new`. وأقل من خمس جولات في أي منهما: `"unclear"`.', 'Write `verdict(old, new, worth=1.2)`. Both are lists of times. If the two overlap (the slowest of the faster one is not faster than the fastest of the other), give `"unclear"`. Otherwise take the factor between the two medians: if it is less than `worth`, give `"too small"`, else `"faster"` or `"slower"`, said about `new`. Fewer than five rounds in one of them: `"unclear"`.'),
      `from statistics import median

def verdict(old, new, worth=1.2):
    ...`,
      { test: `assert verdict([10, 11, 10, 12, 10], [5, 5, 6, 5, 7]) == "faster"
assert verdict([5, 5, 6, 5, 7], [10, 11, 10, 12, 10]) == "slower"
assert verdict([10, 11, 10, 12, 10], [5, 5, 6, 5, 10.5]) == "unclear", "one slow round of new is slower than the fastest old one"
assert verdict([10, 10, 10, 10, 10], [5, 5, 5, 5, 10]) == "unclear", "just as fast is not faster"
assert verdict([1.05, 1.06, 1.05, 1.07, 1.06], [1, 1.01, 1, 1.02, 1]) == "too small" == verdict([1, 1.01, 1, 1.02, 1], [1.05, 1.06, 1.05, 1.07, 1.06])
assert verdict([1.05, 1.06, 1.05, 1.07, 1.06], [1, 1.01, 1, 1.02, 1], worth=1.01) == "faster"
assert verdict([12, 12, 12, 12, 12], [10, 10, 10, 10, 10]) == "faster", "exactly 1.2 is worth it"
assert verdict([10] * 4, [1] * 9) == "unclear" and verdict([10] * 9, [1] * 4) == "unclear"` },
      [B('`max(new) < min(old)` تعني: الجديدة أسرع بلا شك. والعكس بالعكس.', '`max(new) < min(old)` means that the new one is faster without doubt. And the other way round.'), B('النسبة دائماً الأكبر على الأصغر: `median(slow) / median(fast)`.', 'The factor is always the larger one over the smaller one: `median(slow) / median(fast)`.')],
      `from statistics import median

def verdict(old, new, worth=1.2):
    if min(len(old), len(new)) < 5:
        return "unclear"
    if max(new) < min(old):
        word, slow, fast = "faster", old, new
    elif max(old) < min(new):
        word, slow, fast = "slower", new, old
    else:
        return "unclear"
    return word if median(slow) / median(fast) >= worth else "too small"`),
    D(B('اكتب `rank(log, whole)`. `log` قائمة أزواج `(name, seconds)`، سطر لكل استدعاء، و`whole` مدة التشغيل كله. أعطِ قائمة من `(name, times, total, best)` مرتبة من أكبر مجموع إلى أصغره (والمتساويان بالاسم). و`best` ما يبقى من `whole` لو صارت هذه الخطوة صفراً. ثم سطر أخير `("not measured", 0, rest, best)` إذا كان الباقي أكثر من عُشر `whole`. قرّب الأرقام إلى منزلتين.', 'Write `rank(log, whole)`. `log` is a list of pairs `(name, seconds)`, one for each call, and `whole` is how long the whole run took. Give a list of `(name, times, total, best)`, from the largest total to the smallest (equal ones by name). `best` is what is left of `whole` if this step took no time. Then a last line `("not measured", 0, rest, best)` if the rest is more than a tenth of `whole`. Round the numbers to two places.'),
      `def rank(log, whole):
    ...`,
      { test: `log = [("read", 12)] + [("find", 0.003)] * 40_000 + [("chart", 6)]
assert rank(log, 140) == [("find", 40_000, 120.0, 20.0), ("read", 1, 12, 128), ("chart", 1, 6, 134)]
assert rank([("b", 2), ("a", 1), ("a", 1)], 10) == [("a", 2, 2, 8), ("b", 1, 2, 8), ("not measured", 0, 6, 4)]
assert rank([("a", 9)], 10) == [("a", 1, 9, 1)], "exactly a tenth is not more than a tenth"
assert rank([], 5) == [("not measured", 0, 5, 0)]` },
      [B('قاموس من الاسم إلى قائمة أوقاته، ثم `len` و`sum`.', 'A dictionary from a name to the list of its times, and then `len` and `sum`.'), B('للترتيب: `key=lambda row: (-row[2], row[0])`.', 'For the order: `key=lambda row: (-row[2], row[0])`.')],
      `def rank(log, whole):
    times = {}
    for name, seconds in log:
        times.setdefault(name, []).append(seconds)
    rows = [(name, len(all_), round(sum(all_), 2), round(whole - sum(all_), 2)) for name, all_ in times.items()]
    rows.sort(key=lambda row: (-row[2], row[0]))
    rest = whole - sum(seconds for _, seconds in log)
    if rest > whole / 10:
        rows.append(("not measured", 0, round(rest, 2), round(whole - rest, 2)))
    return rows`),
    D(B('اكتب `road(steps)`. `steps` قاموس من اسم الخطوة إلى `(many, a_second)`: كم شيئاً، وكم يمر في الثانية. أعطِ `(one_by_one, together, narrow)`: كم ثانية إذا جاءت خطوة بعد خطوة، وكم إذا عملت كلها في الوقت نفسه كخط إنتاج (عندها تحدد الخطوة الأضيق كل شيء)، واسم هذه الخطوة. قرّب إلى منزلة. وقاموس فارغ يعطي `(0, 0, None)`.', 'Write `road(steps)`. `steps` is a dictionary from the name of a step to `(many, a_second)`: how many things, and how many get through in a second. Give `(one_by_one, together, narrow)`: how many seconds if one step comes after the other, how many if all of them run at the same time like a production line (then the narrowest step decides), and the name of this step. Round to one place. An empty dictionary gives `(0, 0, None)`.'),
      `def road(steps):
    ...`,
      { test: `assert road({"fetch": (900, 12.5), "read": (900, 300), "numbers": (6, 1)}) == (81.0, 72.0, "fetch")
assert road({"ask": (40_000, 1000 / 3)}) == (120.0, 120.0, "ask")
assert road({}) == (0, 0, None)
assert road({"a": (1, 3), "b": (1, 3), "c": (1, 3)}) == (1.0, 0.3, "a")` },
      [B('ثواني كل خطوة هي `many / a_second`. ضعها في قاموس.', 'The seconds of a step are `many / a_second`. Put them into a dictionary.'), B('`max(took, key=took.get)` تعطي اسم الأضيق.', '`max(took, key=took.get)` gives the name of the narrowest one.')],
      `def road(steps):
    if not steps:
        return 0, 0, None
    took = {name: many / a_second for name, (many, a_second) in steps.items()}
    narrow = max(took, key=took.get)
    return round(sum(took.values()), 1), round(took[narrow], 1), narrow`)
  ],
  code: [
    C(B('اختبار المضاعفة لأي دالة', 'The doubling test for any function'), `import math
import time

KINDS = ["the same", "twice as long", "four times as long", "eight times as long"]


def seconds(work, data):
    best = math.inf
    for _ in range(5):
        start = time.perf_counter()
        work(data)
        best = min(best, time.perf_counter() - start)
    return best


def doubling(work, make, n):
    """Runs the work with n, 2n and 4n things. What counts is the last step, as small numbers are full of noise."""
    times = [seconds(work, make(size)) for size in (n, 2 * n, 4 * n)]
    power = round(math.log2(times[2] / times[1]))
    return KINDS[max(0, min(power, 3))], times


# doubling(your_function, lambda n: your_data[:n], 1000)`, { show: 1 }),
    C(B('سباق عادل بين طريقتين', 'A fair race between two ways'), `import time
from statistics import median


def race(ways, data, rounds=15, clock=time.perf_counter):
    """Each way runs once in each round, so a noisy minute hits all of them. Different answers: no race."""
    answers = {name: way(data) for name, way in ways.items()}      # also a warm-up, which nobody times
    first = next(iter(answers.values()))
    for name, answer in answers.items():
        if answer != first:
            raise ValueError(f"{name} gives another answer, so its speed does not matter")
    times = {name: [] for name in ways}
    for _ in range(rounds):
        for name, way in ways.items():
            start = clock()
            way(data)
            times[name].append(clock() - start)
    return times


def word(old, new):
    """The slowest of one is faster than the fastest of the other: then it is clear. Otherwise look at the middle."""
    factor = median(old) / median(new)
    if max(new) < min(old):
        return f"{factor:.2f} times as fast, in each round"
    return f"{factor:.2f} times as fast in the middle, but the two overlap: do not build on it"


# times = race({"old": old, "new": new}, data)
# print(word(times["old"], times["new"]))`, { show: 1 }),
    C(B('كم أخذت كل خطوة؟', 'How long did each step take?'), `import time
from contextlib import contextmanager


class Steps:
    """Adds up the time of each step over the whole run: how often, how long, and how much of it was work."""

    def __init__(self, clock=time.perf_counter, cpu=time.process_time):
        self.clock, self.cpu, self.rows, self.begin = clock, cpu, {}, clock()

    @contextmanager
    def step(self, name):
        wall, cpu = self.clock(), self.cpu()
        try:
            yield
        finally:
            times, total, work, longest = self.rows.get(name, (0, 0, 0, 0))
            took = self.clock() - wall
            self.rows[name] = (times + 1, total + took, work + self.cpu() - cpu, max(longest, took))

    def table(self):
        whole = self.clock() - self.begin
        lines = [f"{'step':<16}{'times':>7}{'longest':>10}{'together':>10}{'part':>7}   at best, the whole becomes"]
        for name, (times, total, work, longest) in sorted(self.rows.items(), key=lambda row: -row[1][1]):
            what = "works" if work > total / 2 else "waits"
            lines.append(f"{name:<16}{times:>7,}{longest * 1000:>7,.0f} ms{total:>9.1f}s{total / whole:>7.0%}   {whole:.1f} → {whole - total:.1f} s, {what}")
        rest = whole - sum(row[1] for row in self.rows.values())
        return "\\n".join(lines + [f"{'(not measured)':<33}{rest:>9.1f}s{rest / whole:>7.0%}"])


# steps = Steps()
# with steps.step("read orders"):
#     orders = read_orders()
# print(steps.table())`, { show: 1 })
  ],
  words: [
    W('bottleneck', 'الموضع الأضيق الذي يحدد السرعة كلها', 'the narrowest place, which decides how fast all of it can be', 'The database is the bottleneck, and not the processor.'),
    W('benchmark', 'قياس يمكن إعادته لمقارنة السرعة', 'a measurement that can be repeated, to compare speeds', 'Run the benchmark again after the change.'),
    W('throughput', 'كم يمر في الثانية', 'how much gets through in a second', 'The throughput of this disk is 300 MB a second.'),
    W('to double', 'يتضاعف، أو يضاعف', 'to become twice as much, or to make it so', 'The orders have doubled since the summer.'),
    W('quadratic', 'ينمو بمربع العدد', 'growing with the square of the number', 'A loop inside of a loop is quadratic.'),
    W('premature', 'قبل أوانه', 'done too early', 'Premature optimisation makes code hard to read.')
  ],
  read: [
    R('timeit: Measure execution time', 'https://docs.python.org/3/library/timeit.html', 'اقرأ الملاحظة التي تحت `Timer.repeat`: لماذا الأصغر هو الرقم المفيد، لا المتوسط؟', 'Read the note below `Timer.repeat`: why is the smallest number the useful one, and not the average?'),
    R('TimeComplexity (Python Wiki)', 'https://wiki.python.org/moin/TimeComplexity', 'جدول: كم تكلف كل عملية مع list وset وdict. ابحث عن `insert` و`x in s`، ثم قارن.', 'A table of what each operation costs with list, set and dict. Look up `insert` and `x in s`, and compare.')
  ],
  challenge: B('خذ أبطأ برنامج عندك، ولا تغيّر فيه شيئاً اليوم. اكتب صفحة واحدة: من ينتظر وكم يكفي. ثم ما `n` وما الذي يتكرر. ثم جدول الخطوات من أكبر مجموع إلى أصغره، ومع كل خطوة سقف ما تكسبه منها. ثم نتيجة اختبار المضاعفة، والتاريخ الذي سيصير فيه بطيئاً جداً إذا نما متجرك كما نما هذا العام. في نهاية الصفحة سطر واحد: «أبدأ بـ …، لأن …». غداً ترى هل كنت على حق.',
        'Take the slowest program that you have, and do not change anything in it today. Write one page: who is waiting, and what is enough. Then what `n` is, and what is repeated. Then the table of the steps, from the largest total to the smallest, and for each of them the most that it can give you. Then the result of the doubling test, and the date at which it will be far too slow if your shop grows as it did this year. At the end of the page a single line: “I begin with …, because …”. Tomorrow you will see whether you were right.'),
  quiz: [
    Q(B('أي سطر فيه حلقة لا تراها؟', 'Which line has a loop in it that you do not see?'), [
      B('`if name in names_list:`', '`if name in names_list:`'),
      B('`if name in names_set:`', '`if name in names_set:`'),
      B('`price = prices[name]`', '`price = prices[name]`'),
      B('`names_list.append(name)`', '`names_list.append(name)`')
    ], B('تمر `in` على القائمة اسماً اسماً. مع `set` أو قاموس تذهب إلى المكان مباشرة، و`append` تضيف في النهاية بلا تحريك أحد.', '`in` walks through the list name by name. With a `set` or a dictionary it goes straight to the place, and `append` adds at the end without moving anybody.')),
    T(B('عُدّ الحلقتين. اكتب ما يطبعه الكود.\n\n```python\nn = 1_000\nlooks = sum(1 for a in range(n) for b in range(n // 10))\nprint(f"{looks:,}")\n```', 'Count the two loops. Write what the code prints.\n\n```python\nn = 1_000\nlooks = sum(1 for a in range(n) for b in range(n // 10))\nprint(f"{looks:,}")\n```'), ['100,000', '100000'], B('حلقة داخل حلقة، فاضرب: 1,000 × 100 = 100,000.', 'A loop inside of a loop: multiply. 1,000 × 100.'), {}, `n = 1_000
looks = sum(1 for a in range(n) for b in range(n // 10))
print(f"{looks:,}")`),
    T(B('الأوقات مع `n` و`2n` و`4n`. اكتب ما يطبعه الكود.\n\n```python\ntimes = [3, 6, 24]\nprint(times[2] / times[1])\n```', 'The times with `n`, `2n` and `4n`. Write what the code prints.\n\n```python\ntimes = [3, 6, 24]\nprint(times[2] / times[1])\n```'), ['4.0', '4'], B('الخطوة الأخيرة هي الصادقة: أربعة أضعاف، أي كل سطر أمام كل سطر. في الخطوة الأولى كانت الأعداد أصغر من أن تقول شيئاً.', 'The last step is the honest one: four times, so each line against each line. At the first step the numbers were too small to tell anything.'), {}, `times = [3, 6, 24]
print(times[2] / times[1])`),
    Q(B('ألف سطر في 0.1 ثانية، والمضاعفة تعطي أربعة أضعاف. كم تأخذ مئة ألف سطر تقريباً؟', 'A thousand lines take 0.1 seconds, and doubling gives four times. How long do a hundred thousand lines take, roughly?'), [
      B('نحو 17 دقيقة', 'about 17 minutes'),
      B('نحو 10 ثوانٍ', 'about 10 seconds'),
      B('نحو 40 ثانية', 'about 40 seconds'),
      B('نحو 3 ساعات', 'about 3 hours')
    ], B('أكثر بمئة مرة، فالوقت أطول بـ 100 × 100 مرة: 1,000 ثانية.', 'A hundred times as many, so 100 × 100 times as long: 1,000 seconds.')),
    Q(B('لماذا نقيس الطريقتين بالتناوب، ولا نقيس الأولى كلها ثم الثانية؟', 'Why do we measure the two ways in turns, and not all of the first and then all of the second?'), [
      B('لتصيب الدقيقة السيئة الطريقتين معاً', 'so that a bad minute hits both of them'),
      B('لأن بايثون تنسى الطريقة الأولى وحدها', 'because Python forgets the first way by itself'),
      B('لتنتهي القياسات في نصف الوقت', 'so that it all takes half of the time'),
      B('لأن `timeit` لا تقبل إلا زوجين', 'because `timeit` only takes pairs')
    ], B('تحديث في الخلفية يبطئ كل ما يعمل في تلك اللحظة. بالتناوب يدفع الاثنان، فتبقى المقارنة عادلة.', 'An update in the background slows down whatever runs at that moment. In turns both of them pay, and the comparison stays fair.')),
    Q(B('خطوة تأخذ 2 ميلي ثانية وتُستدعى 90,000 مرة، وخطوة تأخذ 50 ثانية مرة واحدة. بأيهما تبدأ؟', 'One step takes 2 milliseconds and is called 90,000 times. Another one takes 50 seconds, once. With which do you begin?'), [
      B('الأولى، فمجموعها 180 ثانية', 'the first one, as it is 180 seconds in total'),
      B('الثانية، فهي الأبطأ بكثير', 'the second one, as it is slower by far'),
      B('الثانية، فإصلاح مكان واحد أسهل', 'the second one, as one place is easier to repair'),
      B('لا فرق، فكلاهما أقل من أربع دقائق', 'it is all the same, as both are below four minutes')
    ], B('المجموع هو ما ينتظره الإنسان. والخطوة القصيرة الكثيرة يمكن غالباً أن تُستدعى أقل.', 'The total is what the person waits for. And a short step that comes often can mostly be called less often.')),
    Q(B('برنامج يأخذ 100 ثانية، والمعالج يعمل 4 ثوانٍ منها. ما الذي يفيد؟', 'A program takes 100 seconds, and the processor works for 4 of them. What helps?'), [
      B('أن يسأل غيره مرات أقل', 'to ask others less often'),
      B('معالج أسرع مرتين', 'a processor that is twice as fast'),
      B('كتابة الحلقات بلغة أخرى', 'to write the loops in another language'),
      B('ذاكرة أكبر للحاسوب', 'more memory for the computer')
    ], B('ينتظر 96 ثانية: قاعدة بيانات أو شبكة أو قرصاً. والمعالج الأسرع يوفر ثانيتين.', 'It waits for 96 seconds: for a database, a network or a disk. The faster processor saves two seconds.')),
    O(B('رتّب العمل على برنامج بطيء.', 'Put the work on a slow program in order.'), [
      B('اكتب من ينتظر، وكم يكفي', 'Write down who is waiting, and what is enough'),
      B('عُدّ ما يتكرر، وقدّر كل خطوة على ورقة', 'Count what is repeated, and estimate each step on paper'),
      B('قِس الخطوات، ورتّبها بالمجموع', 'Measure the steps, and sort them by their total'),
      B('غيّر شيئاً واحداً في الخطوة الأولى', 'Change one thing in the first step'),
      B('قارن الجواب، ثم الوقت', 'Compare the answer, and then the time'),
      B('توقف حين يكفي', 'Stop when it is enough')
    ], B('الجواب قبل الوقت: برنامج سريع يقول خطأً أسوأ من البطيء. والهدف في أول الورقة هو ما يسمح لك بأن تتوقف.', 'The answer comes before the time: a fast program that is wrong is worse than the slow one. And the goal at the top of the page is what allows you to stop.')),
    Q(B('متى تتوقف عن التسريع؟', 'When do you stop making it faster?'), [
      B('حين تصل إلى الهدف المكتوب', 'when the goal that you wrote down is reached'),
      B('حين لا تجد شيئاً يمكن تسريعه', 'when there is nothing left that could be faster'),
      B('حين يصير أسرع بعشر مرات على الأقل', 'when it has become ten times as fast at least'),
      B('حين يعمل المعالج مئة في المئة', 'when the processor works at a hundred percent')
    ], B('يوجد دائماً شيء يمكن تسريعه، وكل مرة تدفع من وضوح الكود. الهدف يقول لك متى لا يربح أحد من ذلك.', 'There is always something that could be faster, and each time you pay with the clearness of your code. The goal tells you when nobody gains from it any more.'))
  ]
};
