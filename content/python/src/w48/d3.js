// Python week 48, day 3 — old data brought over with control totals, two lists compared with a reason for each difference, small differences that all lean one way, how long to run side by side, and the day of the change with a way back.
// Checked 2027-01-01 with Python 3.14.10 here, and the examples in the page too. compare.py ran here on small files: equal, different, explained, explained and then changed again, and a key that is there twice. The lists, minutes and sums in the examples are made up.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('القديم والجديد معاً', 'Old and new side by side'),
  goal: B('تنقل البيانات القديمة ولا يضيع سطر بصمت، وتقارن القديم بالجديد كل يوم بسبب لكل فرق، وتعرف كم حالة تكفي، وتخطط ليوم الانتقال مع طريق للرجوع.',
        'You bring the old data over without losing a line in silence, compare the old with the new each day with a reason for each difference, know how many cases are enough, and plan the day of the change with a way back.'),
  learn: [
    L(B('البيانات القديمة تدخل مرة واحدة', 'The old data comes in once'),
      B('برنامج المقاهي يعمل، لكن سارة عندها ملف Excel فيه سنتان من الطلبات. يجب أن تنتقل إلى القاعدة الجديدة. يبدو هذا عمل ساعة: اقرأ الأسطر، وتخطَّ ما لا يُقرأ.\n\n**«تخطَّ» هي الكلمة الخطيرة.** الملف كُتب بيد إنسان، لإنسان:\n\n```\n10 lines = 6 loaded + 2 refused + 2 totals\nJanuary   the old file says  60.5, we have  60.5   difference +0.0\nFebruary  the old file says  49.5, we have  24.5   difference -25.0\n\nrefused:\n  line 7: there is no day 29/2/2026\n  line 8: no cafe\ntwice, exactly the same: [(\'Palm\', \'2026-01-07\', 20.0)]\n```\n\nلذلك ثلاثة حسابات، وكلها يجب أن تصحّ:\n\n1. **الأسطر:** ما في الملف = ما دخل + ما رُفض + ما هو مجموع. لا يضيع سطر بصمت.\n2. **المجاميع:** لكل شهر، مجموعنا ضد مجموع الملف القديم. هذا مجموع الضبط من الأسبوع 11. هنا ينقص 25 كيلو، وهي بالضبط السطران المرفوضان: 15 و10.\n3. **الأسباب:** كل سطر مرفوض مع رقمه وسببه. ثم تجلس سارة عشر دقائق وتقول: «29 فبراير كان الأول من مارس».\n\n**وانظر إلى يناير.** الفرق صفر، ومع ذلك دخل طلب «Palm» مرتين. المجموع القديم عدّه مرتين أيضاً! فالمجموع يجد ما **ضاع في الطريق**، ولا يجد ما كان خطأ من قبل. لهذا سؤال التكرار منفصل، وجوابه عند سارة لا عند البرنامج: ربما طلبوا مرتين حقاً.\n\n**وما الذي تكتبه في القاعدة؟** لكل سطر قديم: من أي ملف جاء، ورقم السطر فيه. بعد سنة يسأل أحد عن رقم غريب، فتجده في دقيقة.\n\n**وأصلح الملف، لا القاعدة.** غيّر سطر المصدر وأعد الاستيراد كله من الصفر. فيصير عندك استيراد يمكن تشغيله عشر مرات، وستحتاج إليه يوم الانتقال.',
        'The program for the cafes works, but Sara has an Excel file with two years of orders. They have to come into the new database. This looks like an hour of work: read the lines, and skip what cannot be read.\n\n**“Skip” is the dangerous word.** The file was written by a person, for a person:\n\n```\n10 lines = 6 loaded + 2 refused + 2 totals\nJanuary   the old file says  60.5, we have  60.5   difference +0.0\nFebruary  the old file says  49.5, we have  24.5   difference -25.0\n\nrefused:\n  line 7: there is no day 29/2/2026\n  line 8: no cafe\ntwice, exactly the same: [(\'Palm\', \'2026-01-07\', 20.0)]\n```\n\nSo there are three sums, and all of them have to be right:\n\n1. **The lines:** what is in the file = what came in + what was refused + what is a total. No line gets lost in silence.\n2. **The totals:** for each month, our sum against the sum in the old file. This is the control total of week 11. Here 25 kilos are missing, and that is exactly the two lines that were refused: 15 and 10.\n3. **The reasons:** each refused line with its number and why. Then Sara sits down for ten minutes and says: “29 February was the first of March”.\n\n**And look at January.** The difference is zero, and still one order of “Palm” came in twice. The old total counted it twice as well! So a total finds what was **lost on the way**, and not what was wrong before. That is why “is it there twice?” is a question of its own, and Sara has the answer, not the program: perhaps they really ordered twice.\n\n**And what do you write into the database?** For each old line: which file it came from, and the number of the line. A year from now somebody asks about an odd number, and you find it in a minute.\n\n**And repair the file, not the database.** Change the line in the source and bring in everything again from zero. So you have an import that can run ten times, and you will need it on the day of the change.'),
      `import re
from collections import Counter, defaultdict

OLD = """\\
Cafe Noon|3/1/2026|12
cafe noon|05/01/2026|٨٫٥
Palm|7/1/2026|20
Palm|7/1/2026|20
TOTAL January||60.5
Palm|4/2/2026|18 kg
Sea View|29/2/2026|15
|9/2/2026|10
Sea View|11/2/2026|6,5
TOTAL February||49.5"""
SAME = {"cafe noon": "Cafe Noon"}

def row(line):
    cafe, day, kilos = (part.strip() for part in line.split("|"))
    date, month, year = (int(part) for part in day.split("/"))
    if not cafe:
        raise ValueError("no cafe")
    if date > 31 or (month == 2 and date > 28):
        raise ValueError(f"there is no day {day}")
    number = kilos.replace("٫", ".").replace(",", ".").removesuffix("kg")
    return SAME.get(cafe, cafe), f"{year}-{month:02}-{date:02}", float(number)

loaded, refused, said = [], [], {}
for number, line in enumerate(OLD.splitlines(), 1):
    if found := re.match(r"TOTAL (\\w+)\\|\\|([\\d.]+)", line):
        said[found[1]] = float(found[2])
        continue
    try:
        loaded.append(row(line))
    except ValueError as problem:
        refused.append((number, line, str(problem)))

print(f"{len(OLD.splitlines())} lines = {len(loaded)} loaded + {len(refused)} refused + {len(said)} totals")
ours = defaultdict(float)
for _, day, kilos in loaded:
    ours[{"01": "January", "02": "February"}[day[5:7]]] += kilos
for month, old in said.items():
    print(f"{month:9} the old file says {old:5}, we have {ours[month]:5}   difference {ours[month] - old:+}")
print("\\nrefused:", *(f"line {number}: {why}" for number, _, why in refused), sep="\\n  ")
twice = [deal for deal, count in Counter(loaded).items() if count > 1]
print("twice, exactly the same:", twice)`,
      B('كتبت `except: continue`، وقال البرنامج «تم». بعد شهرين وجدت هدى أن مقهى كبيراً بلا تاريخ: اسمه كان في خلية مدموجة، فسقطت أسطره كلها بصمت.', 'You wrote `except: continue`, and the program said “done”. Two months later Huda found a large cafe without any history: its name was in a merged cell, and all its lines were dropped in silence.'), { run: 1 }),
    L(B('كل فرق له سبب', 'Each difference has a reason'),
      B('الآن يعمل الاثنان معاً: سارة تكتب في Excel كما كانت، والبرنامج يقرأ الرسائل نفسها ويكتب في قاعدته. وفي المساء تقارن.\n\nبماذا تقارن؟ بالحبّة من يوم الأحد: **تسليم واحد = مقهى واحد + يوم وصول واحد.** هذا هو المفتاح. بلا مفتاح واضح تقارن السطر الثالث بالسطر الثالث، فإن زاد سطر واحد اختلف كل شيء.\n\n```\nold 6 deliveries, 70.5 kg     new 6 deliveries, 128.5 kg\n\nMint       01-12   old 8.0   new 7.5   ?\nDate Tree  01-12   old 9.0   new 9.0   the same order, on day 01-13\nOld Port   01-12   old 15.0   new 15.0   the cafe has a new name since 1 January\nSea View   01-12   old 6.5   new 65.0   a decimal point was lost\n```\n\n«ستة هنا وستة هناك» تبدو جيدة، ومع ذلك أربعة من ستة مختلفة. **العدد وحده لا يقول شيئاً.**\n\nولكل فرق أربعة أسباب ممكنة فقط:\n\n| السبب | ماذا تفعل |\n|---|---|\n| الجديد أخطأ | تجربة أولاً، ثم إصلاح |\n| القديم أخطأ | اكتبه! هذه أول فائدة يراها الجميع |\n| الاثنان صحيحان، والقاعدة مختلفة | اسأل هدى أي القاعدتين تريد |\n| المقارنة نفسها أخطأت | اسم جديد، منطقة زمنية، رسالة بعد منتصف الليل |\n\n**وما يقوله البرنامج هو تخمين.** «ضاعت الفاصلة» رأيٌ من رقمين، ولا يُغلق الفرق إلا إنسان نظر في الرسالة.\n\n**وأين تُكتب الأسباب؟** القالب `compare.py` يحفظها في `known.csv`: المفتاح، و**الرقمان**، والسبب. لماذا الرقمان؟ لأن السبب يخص هذا الفرق وحده. إن تغيّر أحدهما غداً يعود الفرق مفتوحاً، ولا يختبئ خلف سبب قديم.',
        'Now both are running: Sara types into Excel as before, and the program reads the same messages and writes into its own database. And in the evening you compare.\n\nCompare by what? By the grain of day one: **one delivery = one cafe + one day of arrival.** This is the key. Without a clear key you compare the third line with the third line, and if there is one line more, everything is different.\n\n```\nold 6 deliveries, 70.5 kg     new 6 deliveries, 128.5 kg\n\nMint       01-12   old 8.0   new 7.5   ?\nDate Tree  01-12   old 9.0   new 9.0   the same order, on day 01-13\nOld Port   01-12   old 15.0   new 15.0   the cafe has a new name since 1 January\nSea View   01-12   old 6.5   new 65.0   a decimal point was lost\n```\n\n“Six here and six there” looks good, and still four of the six are different. **The count alone says nothing.**\n\nAnd there are only four possible reasons for a difference:\n\n| The reason | What you do |\n|---|---|\n| The new one is wrong | first a test, and then repair it |\n| The old one is wrong | Write it down! It is the first gain that everybody sees |\n| Both are right, by different rules | ask Huda which of the two rules it should be |\n| The comparison itself is wrong | a new name, a time zone, a message after midnight |\n\n**And what the program says is a guess.** “A decimal point was lost” is an opinion made from two numbers, and only a person who has looked at the message closes the difference.\n\n**And where are the reasons written?** The template `compare.py` keeps them in `known.csv`: the key, **both numbers**, and the reason. Why both numbers? Because the reason belongs to this one difference. If one of them changes tomorrow, the difference is open again, and does not hide behind an old reason.'),
      `OLD = {("Cafe Noon", "01-12"): 12.0, ("Palm", "01-12"): 20.0, ("Sea View", "01-12"): 6.5, ("Date Tree", "01-12"): 9.0,
       ("Old Port", "01-12"): 15.0, ("Mint", "01-12"): 8.0}
NEW = {("Cafe Noon", "01-12"): 12.0, ("Palm", "01-12"): 20.0, ("Sea View", "01-12"): 65.0, ("Date Tree", "01-13"): 9.0,
       ("Mint", "01-12"): 7.5, ("Roof", "01-12"): 15.0}
KNOWN = {("Old Port", "Roof"): "the cafe has a new name since 1 January"}

def compare(old, new):
    """Each difference once, with the best guess at a reason. What has no reason is the work of today."""
    rest_old, rest_new = dict(old), dict(new)
    for key in old.keys() & new.keys():
        a, b = rest_old.pop(key), rest_new.pop(key)
        if a != b:
            yield key, a, b, "a decimal point was lost" if b == a * 10 else "?"
    for (cafe, day), kilos in rest_old.items():
        twin = next((key for key, other in rest_new.items() if other == kilos and
                     (key[0] == cafe or (cafe, key[0]) in KNOWN)), None)
        if twin is None:
            yield (cafe, day), kilos, None, "?"
        else:
            del rest_new[twin]
            yield (cafe, day), kilos, kilos, KNOWN.get((cafe, twin[0]), f"the same order, on day {twin[1]}")
    for key, kilos in rest_new.items():
        yield key, None, kilos, "?"

print(f"old {len(OLD)} deliveries, {sum(OLD.values())} kg     new {len(NEW)} deliveries, {sum(NEW.values())} kg\\n")
for (cafe, day), a, b, why in sorted(compare(OLD, NEW), key=lambda found: (found[3] != "?", found[0])):
    print(f"{cafe:10} {day}   old {a}   new {b}   {why}")`,
      B('بعد أسبوع من الفروق كتبت قاعدة: «تجاهل مقهى Mint، فيه مشكلة دائماً». كانت المشكلة حقيقية، ودفع Mint ثمن نصف كيلو أقل كل أسبوع حتى الصيف.', 'After a week of differences you wrote a rule: “leave out the cafe Mint, there is always something”. The something was real, and Mint paid for half a kilo less each week until summer.'), { run: 1 }),
    L(B('هللة واحدة، أربعمئة مرة', 'One halala, four hundred times'),
      B('تقارن 400 فاتورة، فتجد فروقاً صغيرة جداً: هللة هنا وهللتان هناك. تقريب، لا أكثر. فتكتب: «الفرق الأقل من ريال لا يهم».\n\nهذه ثلاثة برامج، وكلها خلف هذا السطر:\n\n```\nwe look at              differ by 1 or more   the sum is off by   goes up / goes down\nrounds each line                0 of 400                0.19       166 / 156\ncuts the halalas off            0 of 400             -207.16         0 / 396\nwrong on one invoice            1 of 400              430.00         1 / 0\n```\n\nالأول بريء: مرة أعلى ومرة أقل، والمجموع يكاد يكون صفراً. **والثاني يخسر 207 ريالات، ولم تره قاعدتك ولا مرة واحدة.** كل فرق صغير، لكنها كلها في اتجاه واحد.\n\n**فلا تسأل «هل الفرق صغير؟» وحدها. اسأل سؤالين:**\n\n1. هل يوجد فرق كبير واحد؟\n2. هل تميل الفروق الصغيرة كلها إلى جهة؟\n\nالسؤال الثاني سهل: عدّ كم مرة ارتفع وكم مرة نزل. 166 ضد 156 قرعة عادية. و0 ضد 396 سبب.\n\n**ومن أين يأتي الميل؟** ثلاثة أماكن، بهذا الترتيب:\n\n- **قطع بدل تقريب:** `int(x)` أو `// 1`. وفي المال استعمل `Decimal` مع `quantize` (الأسبوع 11).\n- **أين تُقرّب:** كل سطر ثم المجموع، أم المجموع مرة واحدة. الاثنان مقبولان، لكن واحداً منهما فقط هو ما تفعله المحاسِبة.\n- **الضريبة:** من السعر أم فوقه.\n\nوإن كان الفرق من التقريب حقاً، **فاختر قاعدة واحدة، واكتبها، واجعل الاثنين عليها**، ثم قارن بلا أي سماح. السماح باب يبقى مفتوحاً، ويدخل منه شيء آخر.',
        'You compare 400 invoices and find very small differences: one halala here and two there. Rounding, and no more. So you write: “a difference of less than one riyal does not matter”.\n\nHere are three programs, all of them behind this line:\n\n```\nwe look at              differ by 1 or more   the sum is off by   goes up / goes down\nrounds each line                0 of 400                0.19       166 / 156\ncuts the halalas off            0 of 400             -207.16         0 / 396\nwrong on one invoice            1 of 400              430.00         1 / 0\n```\n\nThe first is innocent: at times higher and at times lower, and the sum is close to zero. **The second loses 207 riyals, and your rule has not seen it even once.** Each difference is small, but all of them go the same way.\n\n**So do not only ask “is the difference small?”. Ask two questions:**\n\n1. Is there one large difference?\n2. Do all the small ones lean to one side?\n\nThe second question is easy: count how often it went up, and how often down. 166 against 156 is an ordinary draw. 0 against 396 is a reason.\n\n**And where does the leaning come from?** Three places, in this order:\n\n- **Cutting in place of rounding:** `int(x)` or `// 1`. And for money take `Decimal` with `quantize` (week 11).\n- **Where you round:** each line and then the sum, or the sum once. Both are fine, but only one of them is what the accountant does.\n- **The tax:** out of the price, or on top of it.\n\nAnd if the difference really comes from rounding, **choose one rule, write it down, bring both to it**, and then compare without allowing anything. What you allow is a door that stays open, and something else comes in through it.'),
      `import random

def worlds(seed):
    """Three programs that all work out the same 400 invoices. The old one is right."""
    rng = random.Random(seed)
    right = [round(rng.uniform(100, 3000), 2) for _ in range(400)]
    return right, {
        "rounds each line": [round(sum_ + rng.choice([-0.02, -0.01, 0, 0.01, 0.02]), 2) for sum_ in right],
        "cuts the halalas off": [float(int(sum_)) for sum_ in right],
        "wrong on one invoice": [sum_ + (430.0 if number == 217 else 0) for number, sum_ in enumerate(right)]}

right, programs = worlds(1)
print("we look at              differ by 1 or more   the sum is off by   goes up / goes down")
for name, sums in programs.items():
    gaps = [new - old for new, old in zip(sums, right)]
    far = sum(abs(gap) >= 1 for gap in gaps)
    print(f"{name:22} {far:10} of 400 {sum(gaps):19.2f}   {sum(gap > 0.005 for gap in gaps):7} / {sum(gap < -0.005 for gap in gaps)}")`,
      B('رأى سامي فروقاً من هللة واحدة، فرفع المسموح إلى ريالين «كي تسكت». بعد ذلك بشهر تغيّر سعر التوصيل بريال ونصف في القديم وحده، ولم يقل البرنامج شيئاً.', 'Sami saw differences of one halala, and allowed up to two riyals “to have some peace”. A month later the price of a delivery changed by one and a half riyals in the old one only, and the program said nothing.'), { run: 1 }),
    L(B('كم يوماً نشغّل الاثنين معاً؟', 'How many days do we run both?'),
      B('مرّ يومان بلا فرق. هل يكفي؟ سارة تكتب كل شيء مرتين تقريباً، وتريد أن ينتهي الأمر. فأعطها رقماً لا شعوراً.\n\n**قاعدة الثلاثة:** رأيت `n` تسليماً بلا فرق واحد؟ إذن قد يكون البرنامج ما زال يخطئ في `3 / n` منها، ولا تستطيع أن تعرف (بثقة 95%).\n\n```\nno difference in    so it may still be wrong in (95%)\n    20 deliveries     up to 15.0%\n    60 deliveries     up to  5.0%\n   150 deliveries     up to  2.0%\n   300 deliveries     up to  1.0%\n   600 deliveries     up to  0.5%\n```\n\nالوعد في الصفحة الأولى كان 98% صحيح. فتحتاج إلى **150 على الأقل بلا فرق مفتوح**. و150 تسليماً في هذا المشروع أقل من ثلاثة أسابيع. ومن يقول «يومان يكفيان» لم يرَ إلا عشرين.\n\n**وهذا نصف الجواب فقط.** النصف الثاني: ماذا رأيت؟\n\n```\n1 weeks: change an order 70%, cancel 28%, a complaint 17%, two cafes in one message 4%\n2 weeks: change an order 97%, cancel 72%, a complaint 55%, two cafes in one message 16%\n4 weeks: change an order 100%, cancel 98%, a complaint 91%, two cafes in one message 52%\n8 weeks: change an order 100%, cancel 100%, a complaint 100%, two cafes in one message 91%\n```\n\nالأنواع النادرة لا تأتي في أسبوعين. وتشغيل الاثنين ثمانية أسابيع من أجل ثلاث رسائل في الشهر عبث. **فاكتب النادر بيدك:** خذ رسائل قديمة من هذا النوع، أو اكتب خمساً، وأدخلها في الاثنين.\n\n**فمتى نتوقف؟** حين تصحّ الثلاثة:\n\n1. العدد الذي يطلبه الوعد مرّ، بلا فرق مفتوح. وفرق واحد من خطأ في الجديد **يعيد العدّ إلى الصفر**، لأن البرنامج بعد الإصلاح برنامج آخر.\n2. كل نوع جاء ثلاث مرات، أو أدخلته بيدك.\n3. مرّت نهاية شهر واحدة: فيها الفواتير والمجاميع وكل ما يحدث مرة.\n\n**واكتب تاريخ النهاية قبل أن تبدأ.** التشغيل المزدوج بلا نهاية يصير هو النظام: اثنان، وكل واحد يقول إن الآخر هو الصحيح.',
        'Two days went by without a difference. Is that enough? Sara writes nearly everything twice and wants it to end. So give a number, and not a feeling.\n\n**The rule of three:** you saw `n` deliveries without one difference? Then the program may still be wrong in `3 / n` of them, and you have no way to know (with 95% confidence).\n\n```\nno difference in    so it may still be wrong in (95%)\n    20 deliveries     up to 15.0%\n    60 deliveries     up to  5.0%\n   150 deliveries     up to  2.0%\n   300 deliveries     up to  1.0%\n   600 deliveries     up to  0.5%\n```\n\nThe promise on the first page was 98% right. So you need **at least 150 without an open difference**. In this project 150 deliveries are less than three weeks. And whoever says “two days are enough” has only seen twenty.\n\n**And this is only half of the answer.** The other half: what did you see?\n\n```\n1 weeks: change an order 70%, cancel 28%, a complaint 17%, two cafes in one message 4%\n2 weeks: change an order 97%, cancel 72%, a complaint 55%, two cafes in one message 16%\n4 weeks: change an order 100%, cancel 98%, a complaint 91%, two cafes in one message 52%\n8 weeks: change an order 100%, cancel 100%, a complaint 100%, two cafes in one message 91%\n```\n\nThe rare kinds do not come within two weeks. And to run both for eight weeks because of three messages a month makes no sense. **So write the rare ones by hand:** take old messages of this kind, or write five, and put them into both.\n\n**So when do we stop?** When all three are true:\n\n1. The number that the promise asks for went by, without an open difference. And one difference that was a mistake of the new one **sets the count back to zero**, because after the repair it is another program.\n2. Each kind came three times, or you put it in by hand.\n3. One end of a month was in it: that is where the invoices and the totals are, and all that happens once.\n\n**And write down the last day before you begin.** Running both without an end becomes the system: two of them, and each says that the other one is right.'),
      `import random

def seen_nothing(rate, count):
    """The chance that \`count\` deliveries without one mistake come from a program that is wrong this often."""
    return (1 - rate) ** count

print("no difference in    so it may still be wrong in (95%)")
for count in (20, 60, 150, 300, 600):
    print(f"{count:6} deliveries     up to {3 / count:5.1%}      check: {seen_nothing(3 / count, count):.3f}")

KINDS = {"the same as last week": 96, "a list with kilos": 74, "a photo of a list": 31, "a voice message": 22,
         "change an order": 15, "cancel": 8, "a complaint": 6, "two cafes in one message": 3}      # each month
print("\\nhow often did we see each kind at least three times?")
rng = random.Random(1)
names, weights = list(KINDS), list(KINDS.values())
for weeks in (1, 2, 4, 8):
    count = round(sum(weights) * weeks / 4.3)
    runs = [rng.choices(names, weights, k=count) for _ in range(1000)]
    share = {name: sum(run.count(name) >= 3 for run in runs) / 1000 for name in names[4:]}
    print(f"{weeks} weeks:", ", ".join(f"{name} {part:.0%}" for name, part in share.items()))`,
      B('شغّلت الاثنين أسبوعين، وكلها متطابقة، فأوقفت القديم. في اليوم الثلاثين طلبت هدى مجموع الشهر، ولم يكن الجديد يعرف أن الشهر ينتهي عند المحاسِبة في الخامس والعشرين.', 'You ran both for two weeks, all of it was equal, and you switched the old one off. On day thirty Huda asked for the total of the month, and the new one did not know that for the accountant a month ends on the twenty-fifth.'), { run: 1 }),
    L(B('يوم الانتقال، وطريق الرجوع', 'The day of the change, and the way back'),
      B('يوم الانتقال قصير، وكل خطوة فيه سهلة. ما يجعله صعباً سؤال واحد: **إن فشلت الخطوة الرابعة، فهل ما زلنا نستطيع أن نرجع؟**\n\n```\nwe begin at 08:00\n   09:35  the first real order goes to the roastery        go back until 11:23\n   10:20  the first invoices are sent                      NO WAY BACK\nwe begin at 10:00\n   11:35  the first real order goes to the roastery        too late to go back\n   12:20  the first invoices are sent                      NO WAY BACK\n```\n\nالمقاهي تبدأ بالطلب عند الثانية عشرة. من بدأ في العاشرة يكتشف عند 11:35 أنه لا يملك وقتاً ليرجع، فيكمل وهو يعرف أن شيئاً خطأ. **الساعتان هما الفرق بين مشكلة وكارثة.**\n\n**نقطة اللاعودة** هي أول خطوة لا تُمحى: فاتورة خرجت، أو رسالة قُرئت، أو طلب يوجد في الجديد وحده. ثلاثة أشياء تفعلها بها:\n\n- **ضع قبلها خطاً سميكاً، وتوقف عنده.** هدى تنظر في الأدلة وتقول «نعم» بصوت مسموع.\n- **أخّرها.** لماذا تخرج الفواتير في اليوم نفسه؟ أرسلها غداً، فيبقى طريق الرجوع مفتوحاً يوماً كاملاً.\n- **اجعل الرجوع رخيصاً بعدها.** كل مساء يكتب الجديد ملفاً بأعمدة القديم. إن رجعت بعد أسبوع فلا أحد يكتب أسبوعاً بيده.\n\n**ولكل خطوة أربعة أشياء مكتوبة:** ما هي، وكيف نعرف أنها نجحت، وكيف نمحوها، وكم دقيقة يأخذ محوها. القالب `CUTOVER.md` فيه الجدول.\n\n**ثم قواعد ليوم جيد:**\n\n- **جرّب طريق الرجوع مرة على نسخة.** طريق لم يمشه أحد ليس طريقاً.\n- اكتب **قبل** اليوم: «نرجع إن…». في اليوم نفسه يقول التعب «بقي القليل، لنكمل».\n- لا يوم خميس، ولا ليلة رمضان، ولا آخر الشهر. يوم هادئ في أول الأسبوع، وأنت موجود في الغد.\n- الملف القديم يصير للقراءة فقط **في الخطوة الأولى**. وإلا كتب فيه أحد بالعادة، وصار عندك ملفان صحيحان.\n- لا تحذفه. ضعه في الأرشيف، واجعل شخصاً يفتحه من هناك مرة.',
        'The day of the change is short, and each step in it is easy. What makes it hard is one question: **if step four fails, can we still go back?**\n\n```\nwe begin at 08:00\n   09:35  the first real order goes to the roastery        go back until 11:23\n   10:20  the first invoices are sent                      NO WAY BACK\nwe begin at 10:00\n   11:35  the first real order goes to the roastery        too late to go back\n   12:20  the first invoices are sent                      NO WAY BACK\n```\n\nThe cafes begin to order at twelve. Whoever began at ten finds out at 11:35 that there is no time left to go back, and goes on, knowing that something is wrong. **These two hours are the difference between trouble and disaster.**\n\n**The point of no return** is the first step that cannot be wiped out: an invoice went out, a message was read, an order is only in the new one. Three things to do with it:\n\n- **Draw a thick line before it, and stop there.** Huda looks at the proofs and says “yes” out loud.\n- **Move it later.** Why do the invoices go out on the same day? Send them tomorrow, and the way back stays open for a whole day.\n- **Make going back cheap after it.** Each evening the new one writes a file with the columns of the old one. If you go back after a week, nobody types a week by hand.\n\n**And for each step four things are written down:** what it is, how we know that it went well, how we undo it, and how many minutes that takes. The template `CUTOVER.md` has the table.\n\n**And then some rules for a good day:**\n\n- **Walk the way back once, on a copy.** A way that nobody has walked is no way.\n- Write **before** the day: “we go back if …”. On the day itself, being tired says “it is only a little more, let us go on”.\n- No Thursday, no night in Ramadan, no end of a month. A quiet day at the beginning of the week, with you there the day after.\n- The old file becomes read-only **in the first step**. Else somebody writes into it out of habit, and you have two files that are right.\n- Do not delete it. Put it into the archive, and let somebody open it from there once.'),
      `from datetime import datetime, timedelta

STEPS = [  # what, minutes, how we know that it went well, minutes to undo it (None: it can not be undone)
    ("Sara stops typing, the Excel file is read-only", 5, "Sara can not save", 1),
    ("copy the last rows", 20, "control totals are equal", 1),
    ("the new number answers the messages", 10, "a message from Huda comes back", 5),
    ("the first real order goes to the roastery", 60, "the roastery calls back", 30),
    ("the first invoices are sent", 45, "two cafes say that it is right", None),
    ("the old file goes into the archive", 5, "it opens from the archive", None)]
OPEN = datetime(2027, 1, 17, 12, 0)        # from now on the cafes send their orders

def plan(steps, start, ready):
    """When must each step be finished, so that there is still time to undo it and all before it?"""
    now, back = start, 0
    for what, minutes, proof, undo in steps:
        now += timedelta(minutes=minutes)
        back = None if undo is None or back is None else back + undo
        last = ready - timedelta(minutes=back) if back is not None else None
        yield now, what, proof, last

for start in (datetime(2027, 1, 17, 8, 0), datetime(2027, 1, 17, 10, 0)):
    print(f"we begin at {start:%H:%M}")
    for now, what, proof, last in plan(STEPS, start, OPEN):
        note = "NO WAY BACK" if last is None else "too late to go back" if now > last else f"go back until {last:%H:%M}"
        print(f"   {now:%H:%M}  {what:48} {note:20} {proof}")`,
      B('نقلت كل شيء في ليلة الخميس، وفي خطة الرجوع سطر واحد: «نعيد النسخة القديمة». صباح الجمعة احتجت إليها، فوجدت أن أربعين طلباً جديداً توجد في الجديد وحده.', 'You moved everything on a Thursday night, and the plan for going back had one line: “we bring the old version back”. On Friday morning you needed it, and found forty new orders that were only in the new one.'), { run: 1 })
  ],
  practice: [
    P('في `c1.py` غيّر `29/2/2026` إلى `1/3/2026`. ماذا يحدث، ولماذا؟', 'In `c1.py` change `29/2/2026` to `1/3/2026`. What happens, and why?', 'خطأ `KeyError: \'03\'`: لا يوجد مارس في القاموس. وهذا جيد: الأفضل أن يتوقف من أن يضع 15 كيلو في مكان لا يراه أحد. أضف مارس، ولا مجموع له في الملف القديم.', 'A `KeyError: \'03\'`: there is no March in the dictionary. And that is good: better to stop than to put 15 kilos where nobody sees them. Add March. The old file has no total for it.'),
    P('في `c2.py` احذف السطر في `KNOWN`. كم فرقاً بلا سبب الآن؟', 'In `c2.py` take the line out of `KNOWN`. How many differences without a reason are there now?', 'ثلاثة بدل واحد: «Old Port» في القديم وحده، و«Roof» في الجديد وحده، و«Mint».', 'Three in place of one: “Old Port” only in the old one, “Roof” only in the new one, and “Mint”.'),
    P('في `c3.py` أضف برنامجاً رابعاً: `round(sum_)` بدل القطع. هل يميل؟', 'In `c3.py` add a fourth program: `round(sum_)` in place of cutting. Does it lean?', 'لا: نحو النصف أعلى والنصف أقل، والمجموع قريب من الصفر. لكن كل فاتورة تختلف عن القديمة، فاسأل المحاسِبة أولاً.', 'It does not: about half go up and half down, and the sum is close to zero. But nearly each invoice differs from the old one, so ask the accountant first.'),
    P('وعد مشروعك: كم في المئة صحيح؟ وكم حالة تحتاج بلا فرق؟ وكم يوماً هذا؟', 'The promise of your project: what share is right? How many cases without a difference do you need? And how many days is that?', '‏`3 / (1 - الوعد)`. لوعد 99% تحتاج 300. إن كانت النتيجة سنة، فالوعد لا يمكن إثباته بهذه الطريقة: أدخل حالات قديمة في الاثنين.', '`3 / (1 - promise)`. For a promise of 99% you need 300. If the answer is a year, the promise cannot be proved like this: put old cases into both.'),
    P('في `c5.py` انقل «أول الفواتير» إلى اليوم التالي (احذفها مع الأرشيف من `STEPS`). إلى أي ساعة يبقى الرجوع ممكناً؟', 'In `c5.py` move “the first invoices” to the next day (take it out of `STEPS`, with the archive). Until what time can you still go back?', 'إلى 11:23 في كل الخطوات، ولا سطر فيه NO WAY BACK. خطوة واحدة في يوم آخر اشترت يوماً من الأمان.', 'Until 11:23 for the whole list, and no line says NO WAY BACK. One step on another day has bought you a day of safety.'),
    P('شغّل `compare.py` على ملفين صغيرين من مشروعك. ثم اكتب سبباً في `known.csv`، وغيّر الرقم الجديد. ماذا يقول؟', 'Run `compare.py` on two small files of your project. Then write a reason into `known.csv`, and change the new number. What does it say?', 'يعود `WHY?`. السبب يخص الرقمين اللذين كتبتهما فقط.', '`WHY?` is back. The reason belongs only to the two numbers that you wrote.')
  ],
  drills: [
    D(B('اكتب `balance(lines, loaded, refused, said)`. ‏`lines` عدد أسطر الملف، و`loaded` و`refused` قائمتان من `(month, kilos)`، و`said` قاموس من الشهر إلى مجموعه في الملف القديم (وكل مجموع سطر في الملف). أعط `(lost, months)`: كم سطراً ضاع بلا خبر، وقاموس الأشهر التي لا يتساوى فيها `said` مع ما دخل **وما رُفض معاً**، مع الفرق (القديم ناقص عندنا). قرّب إلى منزلتين، ولا تذكر فرقاً صفراً.', 'Write `balance(lines, loaded, refused, said)`. `lines` is how many lines the file has, `loaded` and `refused` are lists of `(month, kilos)`, and `said` is a dictionary from a month to its total in the old file (each total is a line of the file). Give `(lost, months)`: how many lines were lost without a word, and a dictionary of the months where `said` is not equal to what was loaded **and refused together**, with the difference (the old one minus ours). Round to two places, and leave out a difference of zero.'),
      `def balance(lines, loaded, refused, said):
    lost = lines - len(loaded)
    months = {month: total - sum(kilos for m, kilos in loaded if m == month) for month, total in said.items()}
    return lost, months`,
      { test: `loaded = [("01", 0.1), ("01", 0.2), ("02", 18.0), ("02", 6.5)]
refused = [("02", 15.0), ("02", 10.0)]
assert balance(8, loaded, refused, {"01": 0.3, "02": 49.5}) == (0, {}), balance(8, loaded, refused, {"01": 0.3, "02": 49.5})
assert balance(11, loaded, refused, {"01": 0.3, "02": 60.25}) == (3, {"02": 10.75})
assert balance(5, loaded, [], {"01": 0.1}) == (0, {"01": -0.2})
assert balance(1, [], [], {"03": 7.0}) == (0, {"03": 7.0})
assert balance(0, [], [], {}) == (0, {})` },
      [B('الأسطر ثلاثة أنواع: دخل، ورُفض، ومجموع.', 'There are three kinds of lines: loaded, refused, and a total.'), B('قرّب أولاً، ثم اسأل هل هو صفر: `0.1 + 0.2` ليست `0.3`.', 'Round first, and then ask whether it is zero: `0.1 + 0.2` is not `0.3`.')],
      `def balance(lines, loaded, refused, said):
    lost = lines - len(loaded) - len(refused) - len(said)
    months = {}
    for month, total in said.items():
        ours = sum(kilos for m, kilos in loaded + refused if m == month)
        if gap := round(total - ours, 2):
            months[month] = gap
    return lost, months`),
    D(B('اكتب `compare(old, new, known)`. ‏`old` و`new` قاموسان من المفتاح إلى رقم **نصاً** مثل `"20.0"`، و`known` قاموس من `(key, old, new)` إلى سبب، والأرقام فيه نص أيضاً أو `None`. الرقمان `"20"` و`"20.0"` متساويان في كل مكان. أعط قاموساً من كل مفتاح مختلف إلى السبب، أو إلى `"only old"` أو `"only new"` أو `"different"` إن لم يوجد سبب للرقمين معاً.', 'Write `compare(old, new, known)`. `old` and `new` are dictionaries from a key to a number **as text**, such as `"20.0"`, and `known` is a dictionary from `(key, old, new)` to a reason, with its numbers as text too, or `None`. The numbers `"20"` and `"20.0"` are equal everywhere. Give a dictionary from each key that differs to the reason, or to `"only old"`, `"only new"` or `"different"` if there is no reason for these two numbers.'),
      `def compare(old, new, known):
    reasons = {key: why for (key, a, b), why in known.items()}
    return {key: reasons.get(key, "different") for key in old if old[key] != new.get(key)}`,
      { test: `old = {"noon": "12", "palm": "20.0", "sea": "6.5", "mint": "8"}
new = {"noon": "12.00", "palm": "20", "sea": "65", "roof": "3"}
known = {("sea", "6.50", "65.0"): "typed wrong", ("roof", None, "4"): "a new cafe", ("mint", "8.0", None): "closed"}
assert compare(old, new, known) == {"sea": "typed wrong", "mint": "closed", "roof": "only new"}, compare(old, new, known)
assert compare(old, {**new, "sea": "66"}, known)["sea"] == "different", "the reason was for 65"
assert compare(old, {**new, "sea": "66"}, {})["mint"] == "only old"
assert compare({"a": "0"}, {}, {}) == {"a": "only old"}, "zero is a number, and not nothing"
assert compare({}, {}, known) == {}` },
      [B('‏`number = lambda text: None if text is None else Decimal(text)`، للقوائم الثلاث.', '`number = lambda text: None if text is None else Decimal(text)`, for all three.'), B('المفاتيح: `old.keys() | new.keys()`. و`Decimal("6.50")` و`Decimal("6.5")` مفتاح واحد في القاموس.', 'The keys: `old.keys() | new.keys()`. And `Decimal("6.50")` and `Decimal("6.5")` are the same key in a dictionary.')],
      `from decimal import Decimal

def compare(old, new, known):
    number = lambda text: None if text is None else Decimal(text)
    reasons = {(key, number(a), number(b)): why for (key, a, b), why in known.items()}
    found = {}
    for key in old.keys() | new.keys():
        a, b = number(old.get(key)), number(new.get(key))
        if a != b:
            kind = "only new" if a is None else "only old" if b is None else "different"
            found[key] = reasons.get((key, a, b), kind)
    return found`),
    D(B('اكتب `leaning(old, new, most)`. قائمتان من المبالغ بالهللات (أعداد صحيحة) بالترتيب نفسه. أعط `"large"` إن كان فرق واحد أكبر من `most` في أي اتجاه. وإلا فانظر إلى الفروق التي ليست صفراً: إن كانت عشرة على الأقل، وتسعة أعشارها أو أكثر في اتجاه واحد، فأعط `"up"` (الجديد أعلى) أو `"down"`. وإلا `"fine"`.', 'Write `leaning(old, new, most)`. Two lists of sums in halalas (whole numbers), in the same order. Give `"large"` if one difference is larger than `most`, in either direction. Else look at the differences that are not zero: if there are at least ten, and nine tenths of them or more go the same way, give `"up"` (the new one is higher) or `"down"`. Else `"fine"`.'),
      `def leaning(old, new, most):
    gaps = [b - a for a, b in zip(old, new)]
    if max(gaps) > most:
        return "large"
    return "up" if sum(gaps) > 0 else "down" if sum(gaps) < 0 else "fine"`,
      { test: `base = [1000] * 40
assert leaning(base, [999] * 40, 100) == "down"
assert leaning(base, [1001] * 9 + [1000] * 31, 100) == "fine", "nine are too few to say anything"
assert leaning(base, [1001] * 9 + [999] + [1000] * 30, 100) == "up", "nine of the ten that moved"
assert leaning(base, [1002] * 8 + [999] * 2 + [1000] * 30, 100) == "fine", "eight of ten"
assert leaning(base, [1000] * 39 + [899], 100) == "large"
assert leaning(base, [1000] * 39 + [1100], 100) == "fine"
assert leaning(base, [1090] * 5 + [999] * 35, 100) == "fine", "the sum goes up, and most go down: 35 of 40"
assert leaning([], [], 0) == "fine"` },
      [B('‏`any(abs(gap) > most for gap in gaps)`.', '`any(abs(gap) > most for gap in gaps)`.'), B('عدّ المرات لا المبالغ: `10 * up >= 9 * (up + down)` بلا كسور.', 'Count how often, and not how much: `10 * up >= 9 * (up + down)`, without fractions.')],
      `def leaning(old, new, most):
    gaps = [b - a for a, b in zip(old, new)]
    if any(abs(gap) > most for gap in gaps):
        return "large"
    up, down = sum(gap > 0 for gap in gaps), sum(gap < 0 for gap in gaps)
    if up + down >= 10:
        if 10 * up >= 9 * (up + down):
            return "up"
        if 10 * down >= 9 * (up + down):
            return "down"
    return "fine"`),
    D(B('اكتب `enough(days, percent, kinds)`. ‏`days` قائمة أيام، وكل يوم قاموس: `"seen"` قاموس من النوع إلى العدد، و`"open"` عدد الفروق بلا سبب. العدد الذي يُحسب هو ما جاء بعد آخر يوم فيه فرق مفتوح (واليوم نفسه لا يُحسب). نتوقف حين يكفي العدد لقاعدة الثلاثة عند `percent` في المئة من الأخطاء، **و**جاء كل نوع في `kinds` ثلاث مرات على الأقل في الأيام نفسها. أعط رقم أول يوم نستطيع أن نتوقف بعده (يبدأ من 1)، أو `None`.', 'Write `enough(days, percent, kinds)`. `days` is a list, and each day is a dictionary: `"seen"`, a dictionary from a kind to a count, and `"open"`, how many differences have no reason. What counts is all that came after the last day with an open difference (that day itself does not count). We stop when the count is enough for the rule of three at `percent` percent of mistakes, **and** each kind in `kinds` came at least three times in the same days. Give the number of the first day after which we can stop (from 1), or `None`.'),
      `def enough(days, percent, kinds):
    count = 0
    for number, day in enumerate(days, 1):
        count += sum(day["seen"].values())
        if count >= 3 / percent:
            return number`,
      { test: `day = lambda plain, cancel=0, open=0: {"seen": {"plain": plain, "cancel": cancel}, "open": open}
assert enough([day(50, 3), day(47), day(50)], 3, []) == 2, enough([day(50, 3), day(47), day(50)], 3, [])
assert enough([day(99, 3, 1), day(60), day(40, 2), day(5, 1)], 3, ["cancel"]) == 4, "the three of day one do not count"
assert enough([day(60, 3), day(60, 0, 2), day(60), day(39)], 3, []) is None
assert enough([day(150)], 2, ["cancel"]) is None
assert enough([day(150), {"seen": {"photo": 3}, "open": 0}], 2, ["photo"]) == 2
assert enough([], 2, []) is None` },
      [B('فرق مفتوح: `total = Counter()`، وابدأ من جديد.', 'An open difference: `total = Counter()`, and begin again.'), B('‏`total.total() * percent >= 300` بلا كسور.', '`total.total() * percent >= 300`, without fractions.')],
      `from collections import Counter

def enough(days, percent, kinds):
    total = Counter()
    for number, day in enumerate(days, 1):
        if day["open"]:
            total = Counter()
            continue
        total.update(day["seen"])
        if total.total() * percent >= 300 and all(total[kind] >= 3 for kind in kinds):
            return number
    return None`),
    D(B('اكتب `latest_start(steps, ready)`. ‏`steps` قائمة `(name, minutes, undo)` بالترتيب، و`undo` دقائق المحو أو `None` إن كانت لا تُمحى. للرجوع بعد خطوة نمحوها ونمحو كل ما قبلها. أعط `(start, line)`: آخر دقيقة نستطيع أن نبدأ فيها بحيث يبقى بعد **كل** خطوة قبل نقطة اللاعودة وقت للرجوع حتى الدقيقة `ready`، واسم أول خطوة لا تُمحى أو `None`. الخطوات بعدها لا تُحسب. إن لم توجد خطوة تُمحى فالبداية `ready`.', 'Write `latest_start(steps, ready)`. `steps` is a list of `(name, minutes, undo)` in order, and `undo` is the minutes to undo it, or `None` if it cannot be undone. To go back after a step we undo it and all before it. Give `(start, line)`: the last minute at which we can begin, so that after **each** step before the point of no return there is time to go back until minute `ready`, and the name of the first step that cannot be undone, or `None`. The steps after it do not count. If no step can be undone, the start is `ready`.'),
      `def latest_start(steps, ready):
    minutes = sum(step[1] for step in steps)
    return ready - minutes, next(name for name, _, undo in steps if undo is None)`,
      { test: `steps = [("read-only", 5, 1), ("copy", 20, 1), ("number", 10, 5), ("order", 60, 30), ("invoices", 45, None), ("archive", 5, 2)]
assert latest_start(steps, 240) == (240 - 95 - 37, "invoices"), latest_start(steps, 240)
assert latest_start([("a", 10, 50), ("b", 5, 0)], 100) == (35, None), "after b: 15 + 50"
assert latest_start([("a", 10, None), ("b", 5, 1)], 100) == (100, "a")
assert latest_start([], 60) == (60, None)
assert latest_start([("a", 90, 20)], 60) == (-50, None), "it can not be done in time"` },
      [B('تزيد الدقائق، ويزيد الرجوع مع كل خطوة. فأسوأ نقطة هي آخر خطوة قبل الخط.', 'The minutes grow, and so does the way back, with each step. So the worst point is the last step before the line.'), B('امشِ في القائمة، وتوقف عند أول `None`.', 'Walk through the list, and stop at the first `None`.')],
      `def latest_start(steps, ready):
    worked = back = 0
    for name, minutes, undo in steps:
        if undo is None:
            return ready - worked - back, name
        worked += minutes
        back += undo
    return ready - worked - back, None`)
  ],
  code: [
    C(B('`compare.py`: القائمتان كل مساء، ولكل فرق سبب', '`compare.py`: both lists each evening, and a reason for each difference'), `"""compare.py: the old list and the new one of one day, each evening while both are running.

    uv run python compare.py old.csv new.csv --key cafe day --number kilos

Differences that somebody has looked at go into known.csv: the key, the number in the old list, the number in the new
one, and the reason. If one of the numbers changes later, the line does not count any more, and you see it again.
Each run adds a line to side_by_side.csv, and the last run of a day counts. The end is 1 as long as a difference has no reason.
"""
import argparse
import csv
import sys
from datetime import date
from decimal import Decimal
from pathlib import Path

def read(path, key, number):
    rows = {}
    with open(path, encoding="utf-8-sig", newline="") as file:
        for line, row in enumerate(csv.DictReader(file), 2):
            name = tuple(row[column].strip() for column in key)
            if name in rows:
                sys.exit(f"{path}, line {line}: {' / '.join(name)} is there twice. Is that one delivery or two?")
            rows[name] = Decimal(row[number])
    return rows

def differences(old, new, known):
    for name in sorted(old.keys() | new.keys()):
        pair = old.get(name), new.get(name)
        if pair[0] != pair[1]:
            yield name, *pair, known.get((name, *pair))

def read_known(path, key):
    if not path.exists():
        return {}
    with open(path, encoding="utf-8-sig", newline="") as file:
        number = lambda text: Decimal(text) if text.strip() else None
        return {(tuple(row[column].strip() for column in key), number(row["old"]), number(row["new"])): row["reason"].strip()
                for row in csv.DictReader(file) if row["reason"].strip()}

def good_in_a_row(path):
    """How many deliveries were compared since the last evening with an open difference?"""
    with open(path, encoding="utf-8", newline="") as file:
        days = {row["day"]: row for row in csv.DictReader(file)}
    count = 0
    for row in days.values():
        count = 0 if int(row["open"]) else count + int(row["compared"])
    return count

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("old")
    parser.add_argument("new")
    parser.add_argument("--key", nargs="+", required=True)
    parser.add_argument("--number", required=True)
    parser.add_argument("--book", type=Path, default=Path("side_by_side.csv"))
    args = parser.parse_args()

    old, new = read(args.old, args.key, args.number), read(args.new, args.key, args.number)
    found = list(differences(old, new, read_known(Path("known.csv"), args.key)))
    still_open = [row for row in found if row[3] is None]
    print(f"old {len(old)} rows, sum {sum(old.values())}     new {len(new)} rows, sum {sum(new.values())}")
    for name, a, b, why in found:
        print(f"  {' / '.join(name)}: old {a}, new {b}   {why or 'WHY?'}")
    both = [new[name] - old[name] for name in old.keys() & new.keys()]
    print(f"in the rows that both have: {sum(gap > 0 for gap in both)} went up, {sum(gap < 0 for gap in both)} went down, "
          f"together {sum(both):+}")

    first = not args.book.exists()
    with open(args.book, "a", encoding="utf-8", newline="") as file:
        writer = csv.writer(file)
        if first:
            writer.writerow(["day", "compared", "different", "open"])
        writer.writerow([date.today(), len(old.keys() | new.keys()), len(found), len(still_open)])
    if count := good_in_a_row(args.book):
        print(f"{count} rows in a row without an open difference: it may still be wrong in up to {min(1, 3 / count):.1%} of them")
    return 1 if still_open else 0

if __name__ == "__main__":
    sys.exit(main())`, { show: 1 }),
    C(B('`CUTOVER.md`: يوم الانتقال في صفحة', '`CUTOVER.md`: the day of the change on one page'), `# CUTOVER: the day on which the old way ends

Date and time:            (not the day before a weekend, not in the week with the most orders)
Who decides:              (one name)
Who is reachable:         (names and numbers, until the evening after)

## Before we begin, all of these are true

- [ ] Side by side for ___ days, ___ rows in a row without an open difference
- [ ] Each kind was seen at least three times, or tried by hand: cancel, two cafes in one message, ...
- [ ] One end of a month was in it
- [ ] The way back was walked once, on a copy, and took ___ minutes
- [ ] Everybody who works with it knows the day, and what to do when something looks odd

## The steps

| Done at | Step | How do we know that it went well? | How do we undo it? | Minutes back |
|---|---|---|---|---|
|  | the old file is read-only | nobody can save | give the right back | 1 |
|  | the last rows are copied | control totals are equal | nothing to do | 0 |
|  | the new way takes the orders | one order from us arrives | the old number answers again | 5 |
| **NO WAY BACK FROM HERE** |  |  |  |  |
|  | the first invoices are sent | two customers say that they are right | a corrected invoice | - |

## We go back if

- an order is lost, or a control total is wrong, and we do not know why after 30 minutes
- ___ of the first ___ orders have to be corrected by hand
- it is ___ o'clock and step ___ is not finished

## The two weeks after

- Each evening the new program writes the day into a file with the columns of the old one. So going back costs a minute, and no typing.
- The old file stays read-only until ____. Then into the archive, and somebody opens it from there once.`, { show: 1 })
  ],
  words: [
    W('parallel run', 'تشغيل القديم والجديد معاً ومقارنتهما', 'the old and the new one both work, and are compared', 'The parallel run ends on 14 February.'),
    W('cutover', 'اليوم الذي يتوقف فيه القديم ويعمل الجديد وحده', 'the day when the old one stops and the new one works alone', 'The cutover is on Sunday at eight.'),
    W('point of no return', 'أول خطوة لا يمكن محوها', 'the first step that cannot be undone', 'Sending the invoices is the point of no return.'),
    W('discrepancy', 'فرق بين قائمتين يجب أن تتساويا', 'a difference between two lists that should be equal', 'Each discrepancy gets a reason or a repair.'),
    W('rule of three', 'لا خطأ في n حالة يعني: قد يخطئ في 3/n', 'no mistake in n cases means: it may be wrong in 3/n', 'By the rule of three we need 150 deliveries.'),
    W('legacy', 'نظام قديم ما زال العمل يقوم عليه', 'an old system that the work still rests on', 'The legacy file is read-only since Sunday.')
  ],
  read: [
    R('GitHub: scientist', 'https://github.com/github/scientist', 'مكتبة صغيرة (بلغة أخرى) تشغّل الطريقة القديمة والجديدة معاً وتسجّل الفروق. اقرأ الشرح من أجل الفكرة، لا الكود.', 'A small library (in another language) that runs the old way and the new way together and records the differences. Read the page for the idea, not for the code.'),
    R('Patterns of Legacy Displacement', 'https://martinfowler.com/articles/patterns-legacy-displacement/', 'كيف تُستبدل الأنظمة القديمة الكبيرة قطعة بعد قطعة. طويل: اقرأ أوله.', 'How large old systems are replaced piece by piece. It is long: read the beginning.')
  ],
  challenge: B('أدخل بيانات مشروعك القديمة بثلاثة حسابات: الأسطر، والمجاميع، والأسباب. ثم شغّل القديم والجديد معاً سبعة أيام على الأقل، و`compare.py` كل مساء، واكتب لكل فرق أيّ الأسباب الأربعة هو. اكتب كم حالة يطلبها وعدك. ثم املأ `CUTOVER.md`، وامشِ طريق الرجوع مرة على نسخة، واكتب كم دقيقة أخذ.',
        'Bring in the old data of your project with three sums: the lines, the totals and the reasons. Then run the old and the new one together for at least seven days, with `compare.py` each evening, and write for each difference which of the four reasons it is. Write down how many cases your promise asks for. Then fill in `CUTOVER.md`, walk the way back once on a copy, and note how many minutes it took.'),
  quiz: [
    T(B('هل ضاع شيء في الطريق؟ اكتب ما يطبعه الكود.\n\n```python\nlines = 2140\nloaded, refused, totals = 2071, 18, 24\nprint(lines - loaded - refused - totals)\n```', 'Was anything lost on the way? Write what the code prints.\n\n```python\nlines = 2140\nloaded, refused, totals = 2071, 18, 24\nprint(lines - loaded - refused - totals)\n```'), ['27'], B('‏27 سطراً لم تدخل ولم تُرفض. لا يقول البرنامج عنها شيئاً، وهذه أخطر من الثمانية عشر.', '27 lines did not come in and were not refused. The program does not say a word about them, and they are worse than the eighteen.'), {}, `lines = 2140
loaded, refused, totals = 2071, 18, 24
print(lines - loaded - refused - totals)`),
    Q(B('مجموع الشهر متساوٍ في القديم والجديد. ماذا يثبت ذلك؟', 'The total of the month is equal in the old and the new one. What does this prove?'), [
      B('لم يضع شيء في النقل', 'nothing was lost on the way'),
      B('كل سطر في القديم صحيح أيضاً', 'each line in the old one is right too'),
      B('لا يوجد طلب مكتوب مرتين', 'no order was written down twice'),
      B('أسماء المقاهي كلها صحيحة', 'all names of the cafes are right')
    ], B('والأخطاء القديمة انتقلت معها سالمة. طلب مكرر في الملف مكرر في المجموع أيضاً.', 'And the old mistakes came over safe and sound. An order that is twice in the file is twice in its total as well.')),
    Q(B('لماذا يحفظ `known.csv` الرقمين مع السبب؟', 'Why does `known.csv` keep both numbers with the reason?'), [
      B('كي يعود الفرق مفتوحاً إن تغيّر رقم', 'so that it opens again if a number changes'),
      B('كي يُحسب المجموع من الملف نفسه', 'so that the total can come from this file'),
      B('كي يُحذف السطر بعد الانتقال', 'so that the line can go after the change'),
      B('كي تعرف من كتب السبب ومتى', 'so that we know who wrote it, and when')
    ], B('السبب قيل عن هذين الرقمين. فرق جديد عند المقهى نفسه يحتاج إلى عين جديدة.', 'The reason was given for these two numbers. A new difference at the same cafe needs a new look.')),
    T(B('كم مرة ارتفع المبلغ وكم مرة نزل؟ اكتب ما يطبعه الكود.\n\n```python\nold = [100.40, 250.90, 80.70, 310.60]\nnew = [100.00, 250.00, 80.00, 310.00]\ngaps = [b - a for a, b in zip(old, new)]\nprint(sum(gap > 0 for gap in gaps), sum(gap < 0 for gap in gaps))\n```', 'How often did the sum go up, and how often down? Write what the code prints.\n\n```python\nold = [100.40, 250.90, 80.70, 310.60]\nnew = [100.00, 250.00, 80.00, 310.00]\ngaps = [b - a for a, b in zip(old, new)]\nprint(sum(gap > 0 for gap in gaps), sum(gap < 0 for gap in gaps))\n```'), ['0 4'], B('كلها أقل من ريال، وكلها إلى جهة واحدة. هذا قطع وليس تقريباً.', 'All of them are below one riyal, and all go one way. This is cutting, and not rounding.'), { sp: 0 }, `old = [100.40, 250.90, 80.70, 310.60]
new = [100.00, 250.00, 80.00, 310.00]
gaps = [b - a for a, b in zip(old, new)]
print(sum(gap > 0 for gap in gaps), sum(gap < 0 for gap in gaps))`),
    Q(B('فروق من هللة واحدة في كل مكان، مرة أعلى ومرة أقل. ما الأفضل؟', 'Differences of one halala all over, at times higher and at times lower. What is best?'), [
      B('قاعدة تقريب واحدة للاثنين', 'one rule of rounding for both'),
      B('السماح بفرق حتى ريال واحد', 'allow a difference of up to one riyal'),
      B('مقارنة المجموع الشهري فقط', 'compare the total of the month only'),
      B('تجاهل الهللات في المقارنة', 'leave out the halalas when comparing')
    ], B('بعد القاعدة الواحدة تقارن بلا سماح، فيظهر أي شيء آخر فوراً. وكل سماح يخفي ما يأتي بعده.', 'With one rule you compare without allowing anything, and whatever else there is shows at once. All that you allow hides what comes later.')),
    T(B('كم طلباً بلا فرق يطلبه هذا الوعد؟ اكتب ما يطبعه الكود.\n\n```python\npromise = 99                        # percent of the orders are right\nprint(round(3 / (100 - promise) * 100))     # how many without a difference?\n```', 'How many orders without a difference does this promise ask for? Write what the code prints.\n\n```python\npromise = 99                        # percent of the orders are right\nprint(round(3 / (100 - promise) * 100))     # how many without a difference?\n```'), ['300'], B('وخطأ واحد من الجديد يعيد العدّ إلى الصفر بعد إصلاحه، لأنه صار برنامجاً آخر.', 'And one mistake of the new one sets the count back to zero after the repair, as it is another program now.'), {}, `promise = 99                        # percent of the orders are right
print(round(3 / (100 - promise) * 100))     # how many without a difference?`),
    Q(B('نوع يأتي ثلاث مرات في الشهر ولم تره في الأسبوعين. ماذا تفعل؟', 'A kind comes three times a month, and you have not seen it in the two weeks. What do you do?'), [
      B('تدخله بيدك في الاثنين معاً', 'put it into both by hand'),
      B('تشغّل الاثنين ستة أشهر أخرى', 'run both for six months more'),
      B('تتركه، فهو نادر ولا يهم', 'leave it, as it is rare and does not matter'),
      B('تعدّه ناجحاً مع بقية الأنواع', 'count it as good, like the other kinds')
    ], B('الرسائل القديمة من هذا النوع موجودة. خمس منها تكفي، وتأخذ عشر دقائق لا ستة أشهر.', 'There are old messages of this kind. Five of them are enough, and they take ten minutes, not six months.')),
    Q(B('بماذا تبدأ يوم الانتقال؟', 'What do you begin with on the day of the change?'), [
      B('القديم يصير للقراءة فقط', 'the old one becomes read-only'),
      B('القديم يُحذف من كل الأجهزة', 'the old one is deleted on all computers'),
      B('الفواتير الأولى تخرج من الجديد', 'the first invoices leave the new one'),
      B('تدريب سارة على الشاشة الجديدة', 'Sara learns the new screen')
    ], B('من لحظتها لا يتغيّر القديم، فتبقى النسخة الأخيرة أخيرة. والحذف والفواتير لا تُمحى، والتدريب كان قبل هذا اليوم.', 'From then on the old one does not change, so the last copy stays the last. Deleting and invoices cannot be undone, and learning came before this day.')),
    O(B('يوم الانتقال. رتّب:', 'The day of the change. Put it in order.'), [
      B('الملف القديم للقراءة فقط', 'the old file is read-only'),
      B('تُنقل آخر الأسطر وتُقارن المجاميع', 'the last lines come over, and the totals are compared'),
      B('يمر طلب حقيقي واحد', 'one real order goes through'),
      B('تقول هدى «نعم» عند الخط السميك', 'Huda says “yes” at the thick line'),
      B('تخرج أول فاتورة', 'the first invoice goes out')
    ], B('كل ما يُمحى جاء قبل «نعم»، وما لا يُمحى جاء بعدها.', 'All that can be undone came before the “yes”, and what cannot came after it.'))
  ]
};
