// Python week 48, day 2 — the thinnest road from one end to the other, one slice after the other, work that an agent does with a brief and a gate, a date that comes from your own weeks, and a test that waits for you.
// Checked 2027-01-01 with Python 3.14.10 and git here, and the examples in the page too. gate.py and now.py ran here on a small repository: a clean change, and one with a picture, a library, a key, a switched-off test, a file that nobody asked for and changed rules. The days, hours and chances in the examples are made up; the two models of a project are simple on purpose.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الطريق النحيف', 'The thin road'),
  goal: B('تبني أنحف نسخة تعمل من الأول إلى الآخر، وتنهي شريحة بعد شريحة بدليل لكل واحدة، وتعمل مع وكيل باتفاق وبوابة، وتعطي موعداً من أسابيعك الحقيقية، وتجد نفسك بسرعة بعد كل غياب.',
        'You build the thinnest version that works from one end to the other, finish one slice after the other with a proof for each, work with an agent by a brief and a gate, give a date that comes from your own weeks, and quickly find your way after each time away.'),
  learn: [
    L(B('أنحف طريق من الأول إلى الآخر', 'The thinnest road from one end to the other'),
      B('في مشروع المقاهي خمسة أجزاء: تقرأ الرسالة، وتفهمها، وتحفظ الطلب، وتسأل سارة، وتصنع الفاتورة. هناك طريقتان للبناء.\n\n**طبقة بعد طبقة:** تكمل القراءة، ثم الفهم كاملاً، ثم القاعدة كاملة. كل جزء ممتاز، وتجمعها في النهاية.\n\n**طريق نحيف أولاً:** في أول أسبوع تمر رسالة واحدة من الأول إلى الآخر. القراءة من ملف نصي، والفهم سطر `split`، والفاتورة ثلاثة أسطر بلا شعار. كل جزء قبيح، **لكنه متصل**.\n\n```\nlayer after layer: all done on day 27. An order goes all the way through on day 27. Surprises on day 22, 27\na thin road first: all done on day 27. An order goes all the way through on day 13. Surprises on day 8, 13\n\nHuda stops the project after 15 days. Does anything work?\n   layer after layer: in 0% of 5,000 projects\n   a thin road first: in 82% of 5,000 projects\n```\n\nالمجموع واحد: 27 يوماً في الحالتين. الفرق أين تأتي المفاجآت. وهي لا تسكن داخل الأجزاء، بل **بينها**: التاريخ نص هنا ورقم هناك، والمقهى له اسمان، والفاتورة تحتاج إلى رقم لم يحفظه أحد.\n\nفي الطريق النحيف تجدها في اليوم الثامن، وعندك وقت. وفي الطبقات تجدها حين ينتظر الجميع.\n\n**كيف تبدأ في يوم واحد؟**\n\n1. اكتب تجربة واحدة: رسالة تدخل، وفاتورة تخرج. هي حمراء.\n2. اجعلها خضراء بأقل ما يمكن. كل دالة تستطيع أن تعيد قيمة ثابتة!\n3. انشرها على الخادم، ولو لم يستخدمها أحد. النشر أيضاً جزء من الطريق.\n4. ثم حسّن جزءاً واحداً في كل مرة، والتجربة تبقى خضراء.',
        'The project for the cafes has five parts: read the message, understand it, save the order, ask Sara, and make the invoice. There are two ways to build it.\n\n**Layer after layer:** you finish reading, then all of understanding, then all of the database. Each part is excellent, and at the end you join them.\n\n**A thin road first:** in the first week one message goes all the way through. Reading is from a text file, understanding is a line with `split`, and the invoice is three lines without a logo. Each part is ugly, **but it is joined**.\n\n```\nlayer after layer: all done on day 27. An order goes all the way through on day 27. Surprises on day 22, 27\na thin road first: all done on day 27. An order goes all the way through on day 13. Surprises on day 8, 13\n\nHuda stops the project after 15 days. Does anything work?\n   layer after layer: in 0% of 5,000 projects\n   a thin road first: in 82% of 5,000 projects\n```\n\nThe sum is the same: 27 days in both. What differs is where the surprises come. They do not live inside of the parts, but **between them**: the date is text here and a number there, the cafe has two names, and the invoice needs a number that nobody saved.\n\nOn the thin road you find them on day eight, and there is time. With layers you find them when everybody is waiting.\n\n**How do you begin within a day?**\n\n1. Write one test: a message goes in, and an invoice comes out. It is red.\n2. Make it green with as little as you can. Each function may give back a fixed value!\n3. Publish it on the server, even if nobody uses it. Publishing is a part of the road, too.\n4. Then make one part better at a time, while the test stays green.'),
      `import random

PARTS = ["read the message", "understand it", "save the order", "ask Sara", "make the invoice"]
BUILD, JOIN, SURPRISE = 3, 1, 4                       # days for a part, days to join two, days that a surprise at a join costs

def layers(joins):
    """One part after the other, each one complete. They are joined at the end."""
    day, log = 0, []
    for part in PARTS:
        day += BUILD
    for surprise in joins:
        day += JOIN + SURPRISE * surprise
        if surprise:
            log.append(day)
    return day, day, log

def thin_road(joins):
    """First a day for each part, as thin as paper, all of them joined. Then each part gets better."""
    day, log = 0, []
    for surprise in [0, *joins]:
        day += 1 + SURPRISE * surprise
        if surprise:
            log.append(day)
    first = day
    day += (BUILD - 1) * len(PARTS) + JOIN * len(joins)
    return day, first, log

rng = random.Random(2)
joins = [rng.random() < 0.4 for _ in PARTS[1:]]
for name, way in (("layer after layer", layers), ("a thin road first", thin_road)):
    end, first, log = way(joins)
    print(f"{name}: all done on day {end}. An order goes all the way through on day {first}. Surprises on day {', '.join(map(str, log))}")

late = {"layer after layer": [], "a thin road first": []}
for _ in range(5000):
    joins = [rng.random() < 0.4 for _ in PARTS[1:]]
    late["layer after layer"].append(layers(joins)[1]); late["a thin road first"].append(thin_road(joins)[1])
print("\\nHuda stops the project after 15 days. Does anything work?")
for name, days in late.items():
    print(f"   {name}: in {sum(day <= 15 for day in days) / len(days):.0%} of 5,000 projects")`,
      B('الطريق النحيف ليس نموذجاً يُرمى. السؤال من أمس (خمسون سطراً) يُحذف بعد الجواب، أما هذا فيبقى ويكبر. من يخلط بينهما يبني على كود كُتب ليُحذف.', 'The thin road is no sketch to throw away. Yesterday\'s question (fifty lines) is deleted after the answer, while this one stays and grows. Whoever mixes them up builds on code that was written to be deleted.'), { run: 1 }),
    L(B('حين يكتب الوكيل الكود', 'When an agent writes the code'),
      B('في هذا المشروع سيكتب وكيل ذكاء اصطناعي جزءاً من الكود، وربما أكثره. يكتب ستمئة سطر في دقيقتين. وأنت تقرأ مئتين في الساعة، إن كنت مركزاً. **فالكتابة لم تعد هي الجزء البطيء.**\n\nلذلك تتفقان قبل أن يبدأ، في أربعة أسطر:\n\n1. **ماذا يتغيّر**: «رسالة فيها `2 kg x 3` تصير ستة كيلو».\n2. **التجربة التي تثبته**، وتكتبها أنت أو تقرؤها قبل الكود.\n3. **أين يُسمح له**: ملفان فقط.\n4. **كم سطراً على الأكثر.**\n\nثم ينظر برنامج صغير إلى التغيير **قبل أن تنظر أنت**:\n\n```\nmonday - read it now\ntuesday - first ask:\n     tests/test_read.py: 9 lines of tests are gone, 2 are new. Was a test made weaker?\nwednesday - first ask:\n     store.py: nobody asked for a change here\n     pyproject.toml: nobody asked for a change here\n     a new library? Ask for its name and why\n     1109 lines: too many to read well. Ask for it in pieces\n```\n\n**يوم الثلاثاء هو الأخطر.** التغيير صغير، والتجارب خضراء، لأن التجربة التي كانت تفشل حُذفت. لا يقصد أحد أن يخدعك: طُلب أن تصير خضراء، وهذا أقصر طريق.\n\n**ثم تقرأ أنت**، بهذا الترتيب: التجارب أولاً (هل هذا ما أردته؟)، ثم ما يلمس المال والأسرار والحذف، ثم الباقي. وكل سطر لا تستطيع أن تشرحه لا يدخل. اسأل عنه، أو اطلب أبسط منه.\n\n**والقالب `gate.py` يفعل ذلك مع git.** ويقرأ القواعد من النسخة **القديمة**، فلا يستطيع تغيير أن يسمح لنفسه بأكثر. هو يساعد كاتباً أميناً، وليس قفلاً: من يستطيع تغيير الملف نفسه يغيّر ما يقول. وحيث يجب أن يكون قفلاً، شغّل نسخة `main` منه في GitHub Actions.',
        'In this project an AI agent will write a part of the code, and perhaps most of it. It writes six hundred lines in two minutes. You read two hundred in an hour, if your mind is on it. **So writing is no longer the slow part.**\n\nThat is why you two agree before it begins, in four lines:\n\n1. **What changes**: “a message with `2 kg x 3` becomes six kilos”.\n2. **The test that proves it**, which you write, or read before the code.\n3. **Where it may work**: two files, and no more.\n4. **How many lines at most.**\n\nThen a small program looks at the change **before you do**:\n\n```\nmonday - read it now\ntuesday - first ask:\n     tests/test_read.py: 9 lines of tests are gone, 2 are new. Was a test made weaker?\nwednesday - first ask:\n     store.py: nobody asked for a change here\n     pyproject.toml: nobody asked for a change here\n     a new library? Ask for its name and why\n     1109 lines: too many to read well. Ask for it in pieces\n```\n\n**Tuesday is the most dangerous one.** The change is small and the tests are green, because the test that failed is gone. Nobody wants to cheat you: it was asked to make them green, and this is the shortest way.\n\n**Then you read**, in this order: first the tests (is this what I wanted?), then what touches money, secrets and deleting, and then the rest. And no line goes in that you cannot explain. Ask about it, or ask for something simpler.\n\n**And the template `gate.py` does this with git.** It reads the rules from the **older** version, so a change can not allow itself more. It helps an honest author, and it is no lock: whoever can change the file can change what it says. Where it has to be a lock, run the copy of `main` in GitHub Actions.'),
      `import re

BRIEF = {"may touch": ("read.py", "tests/test_read.py"), "lines": 150}
CHANGES = {  # what “git diff --numstat” says: added, taken away, file
    "monday":  "42\\t3\\tread.py\\n31\\t0\\ttests/test_read.py",
    "tuesday": "18\\t2\\tread.py\\n2\\t9\\ttests/test_read.py",
    "wednesday": "610\\t244\\tread.py\\n88\\t120\\tstore.py\\n4\\t1\\tpyproject.toml\\n40\\t2\\ttests/test_read.py"}

def judge(numstat, brief):
    """What a person should look at before reading a single line of the change."""
    said, size = [], 0
    for added, gone, file in re.findall(r"(\\d+)\\t(\\d+)\\t(.+)", numstat):
        size += int(added) + int(gone)
        if file not in brief["may touch"]:
            said.append(f"{file}: nobody asked for a change here")
        if file == "pyproject.toml":
            said.append("a new library? Ask for its name and why")
        if "test" in file and int(gone) > int(added):
            said.append(f"{file}: {gone} lines of tests are gone, {added} are new. Was a test made weaker?")
    if size > brief["lines"]:
        said.append(f"{size} lines: too many to read well. Ask for it in pieces")
    return said

for day, numstat in CHANGES.items():
    print(day, "-", "read it now" if not (said := judge(numstat, BRIEF)) else "first ask:")
    for line in said:
        print("    ", line)`,
      B('طلب سامي: «أصلح كل شيء في المجلد». جاء تغيير بألفي سطر، وبدا جيداً، فقبله. بعد أسبوع لم يعرف أحد لماذا تُحذف الطلبات القديمة كل جمعة.', 'Sami asked: “repair everything in this folder”. A change of two thousand lines came back, looked good, and was accepted. A week later nobody knew why old orders were deleted each Friday.'), { run: 1 }),
    L(B('متى ينتهي؟ اسأل أسابيعك', 'When is it done? Ask your own weeks'),
      B('في الأسبوع 24 أعطيت مدى بدل رقم، من ثلاثة تخمينات لكل قطعة. الآن عندك شيء أفضل من التخمين: **كم شريحة أنهيت حقاً في كل أسبوع مضى.**\n\nسبعة أسابيع: 2 و0 و3 و1 و2 و1 و2. بقيت 11 شريحة. المتوسط يقول سبعة أسابيع.\n\nثم نلعب المستقبل عشرة آلاف مرة: كل أسبوع قادم هو واحد من أسابيعك السبعة، بالقرعة. ونضيف ما يُنسى دائماً: كل أسبوعين تظهر شريحة لم يفكر فيها أحد.\n\n```\nwith the mean only: 7 weeks, 07 March\n 50% of the futures are done after 10 weeks, 28 March\n 85% of the futures are done after 14 weeks, 25 April\n 95% of the futures are done after 17 weeks, 16 May\n\nand with three slices less: 11 weeks (85%)\n```\n\n**من يقول «7 مارس» يتأخر في أكثر من نصف المرات.** ليس لأنه بطيء، بل لأنه نسي الأسابيع التي فيها صفر، والشرائح التي لم تظهر بعد.\n\n**ماذا تقول لهدى؟** جملتين: «في 25 أبريل، وأنا واثق بنسبة 85%. وإن أخرجنا ثلاث شرائح فقبل ذلك بثلاثة أسابيع». الجملة الثانية هي المفيدة: تعطيها شيئاً تختاره.\n\n**ثلاث قواعد:**\n\n- «منتهية» تعني: يستخدمها شخص. شريحة عند 90% تُعدّ صفراً.\n- أعد الحساب كل أسبوع بالأرقام الجديدة، وقل الرقم الجديد فوراً، حتى لو كان أسوأ.\n- أقل من خمسة أسابيع من التاريخ؟ فالنتيجة تخمين بملابس جميلة. قل ذلك.',
        'In week 24 you gave a range in place of a number, from three guesses for each piece. Now you have something better than a guess: **how many slices you really finished in each week so far.**\n\nSeven weeks: 2, 0, 3, 1, 2, 1 and 2. There are 11 slices left. The mean says seven weeks.\n\nThen we play the future ten thousand times: each week to come is one of your seven weeks, by a draw. And we add what is always forgotten: every second week a slice turns up that nobody had thought of.\n\n```\nwith the mean only: 7 weeks, 07 March\n 50% of the futures are done after 10 weeks, 28 March\n 85% of the futures are done after 14 weeks, 25 April\n 95% of the futures are done after 17 weeks, 16 May\n\nand with three slices less: 11 weeks (85%)\n```\n\n**Whoever says “7 March” is late more than half of the time.** Not because they are slow, but because they forgot the weeks with a zero, and the slices that have not turned up yet.\n\n**What do you tell Huda?** Two sentences: “On 25 April, and I am 85% sure. And if we take out three slices, it is three weeks earlier.” It is the second sentence that helps: now there is a choice.\n\n**Three rules:**\n\n- “Finished” means that somebody uses it. A slice at 90% counts as zero.\n- Work it out again each week with the new numbers, and say the new date at once, even if it is worse.\n- Fewer than five weeks of history? Then the result is a guess in nice clothes. Say so.'),
      `import random
from datetime import date, timedelta

FINISHED = [2, 0, 3, 1, 2, 1, 2]                      # slices that were really done, in each of the last weeks
LEFT, NEW_EACH_WEEK = 11, 0.5                         # still to do, and what we find on the way
START = date(2027, 1, 17)

def weeks(rng, finished, left):
    """One possible future: each week is one of the weeks that we have had."""
    count = 0
    while left > 0 and count < 200:
        left += rng.random() < NEW_EACH_WEEK
        left -= rng.choice(finished)
        count += 1
    return count

def forecast(finished, left, seed=1):
    rng = random.Random(seed)
    futures = sorted(weeks(rng, finished, left) for _ in range(10_000))
    return {share: futures[int(share * len(futures)) - 1] for share in (0.5, 0.85, 0.95)}

mean = sum(FINISHED) / len(FINISHED)
print(f"with the mean only: {LEFT / mean:.0f} weeks, {START + timedelta(weeks=round(LEFT / mean)):%d %B}")
for share, count in forecast(FINISHED, LEFT).items():
    print(f"{share:4.0%} of the futures are done after {count:2} weeks, {START + timedelta(weeks=count):%d %B}")
print("\\nand with three slices less:", forecast(FINISHED, LEFT - 3)[0.85], "weeks (85%)")`,
      B('حسبت الموعد مرة واحدة، في أول يوم، ووضعته في العرض. بعد شهر كنت تعرف أنه خطأ، وانتظرت أن يسأل أحد. التأخير يُغفر، أما أن تعرفه وتسكت فلا.', 'You worked out the date once, on the first day, and put it into the offer. A month later you knew that it was wrong, and waited for somebody to ask. Being late is forgiven. To know it and say nothing is not.'), { run: 1 }),
    L(B('واحدة تنتهي، ثم التي بعدها', 'One is finished, and then the next'),
      B('خمس شرائح، وكل واحدة ثلاثة أيام. يبدو العمل عليها كلها أسرع: حين تتعب من واحدة تنتقل إلى أخرى.\n\n```\none_by_one    first slice in use on day  3, last on day 15,  177 messages in the first month without typing\nall_together  first slice in use on day 16, last on day 20,   96 messages in the first month without typing\n```\n\nالسبب الأول: كل رجوع إلى شيء تركته يكلّف ربع يوم حتى تتذكر أين كنت. والسبب الثاني أكبر: **في الطريقة الثانية لا ينتفع أحد حتى اليوم السادس عشر.**\n\nولاحظ الترتيب في الأولى: الشريحة التي تأخذ 96 رسالة عن سارة جاءت أولاً، فعملت سبعة وعشرين يوماً من الثلاثين.\n\n**ومتى تنتهي الشريحة؟** لا حين تقول أنت، بل حين يوجد دليل لكل سطر:\n\n```\ncancel               done: tests 12 passed, golden 40 of 40, used by Sara, 14 January\na photo of a list    not done, no proof for: golden, used by\n```\n\nهذه قائمة «متى انتهى؟». اكتبها مرة واحدة للمشروع كله. قصيرة، أربعة أسطر أو خمسة:\n\n- التجارب خضراء، ومعها تجربة للحالة التي تفشل.\n- الحالات الذهبية لا تنزل عن الرقم السابق.\n- منشورة، واستخدمها شخص **غيرك** مرة واحدة.\n- السجل يقول ما يحدث، بلا أسرار (الأسبوع 47).\n- الصفحة التي تشرحها صحيحة.\n\nوالسطر الثالث هو الأصعب والأهم. «تعمل عندي» ليست دليلاً.',
        'Five slices, and each takes three days. To work on all of them looks quicker: when you are tired of one, you go on with another.\n\n```\none_by_one    first slice in use on day  3, last on day 15,  177 messages in the first month without typing\nall_together  first slice in use on day 16, last on day 20,   96 messages in the first month without typing\n```\n\nThe first reason: each time you come back to something that you left, a quarter of a day goes by until you know where you were. The second reason is larger: **in the second way it helps nobody until day sixteen.**\n\nAnd look at the order in the first way: the slice that takes 96 messages off Sara\'s desk came first, so it worked for twenty-seven days of the thirty.\n\n**And when is a slice finished?** Not when you say so, but when there is a proof for each line:\n\n```\ncancel               done: tests 12 passed, golden 40 of 40, used by Sara, 14 January\na photo of a list    not done, no proof for: golden, used by\n```\n\nThis is the list “when is it done?”. Write it once, for the whole project. It is short, four or five lines:\n\n- The tests are green, with one for the case that fails.\n- The golden cases are not below the number that we had before.\n- It is published, and somebody **other than you** has used it once.\n- The log says what happens, without secrets (week 47).\n- The page that explains it is right.\n\nThe third line is the hardest, and matters most. “It works on my computer” is no proof.'),
      `SLICES = {"the same as last week": 96, "a list with kilos": 74, "cancel": 8, "a photo of a list": 31, "change an order": 15}   # messages a month
DAYS_EACH, SWITCH = 3, 0.25                           # days of work, and the part of a day that is lost when we come back to something

def one_by_one(names):
    return {name: (place + 1) * DAYS_EACH for place, name in enumerate(names)}

def all_together(names):
    """Each day another slice: every time you have to find your way back into it."""
    left, day, done = dict.fromkeys(names, float(DAYS_EACH)), 0, {}
    while left:
        for name in list(left):
            day += 1
            left[name] -= 1 - SWITCH
            if left[name] <= 0:
                done[name] = day
                del left[name]
    return done

for way in (one_by_one, all_together):
    done = way(list(SLICES))
    helped = sum(max(0, 30 - day) / 30 * SLICES[name] for name, day in done.items())
    print(f"{way.__name__:13} first slice in use on day {min(done.values()):2}, last on day {max(done.values()):2}, {helped:4.0f} messages in the first month without typing")

EVIDENCE = {"cancel": {"tests": "12 passed", "golden": "40 of 40", "used by": "Sara, 14 January"}, "a photo of a list": {"tests": "9 passed", "golden": None, "used by": None}}
print()
for name, proof in EVIDENCE.items():
    missing = [what for what, text in proof.items() if not text]
    print(f"{name:20}", "done: " + ", ".join(f"{what} {text}" for what, text in proof.items()) if not missing else f"not done, no proof for: {', '.join(missing)}")`,
      B('عندك ست شرائح عند 90%. تشعر أنك قريب جداً من النهاية، والحقيقة أن لا شيء انتهى. لا تبدأ السابعة: أنهِ واحدة اليوم.', 'You have six slices at 90%. It feels as if you were very close to the end, and the truth is that nothing is finished. Do not begin the seventh: finish one today.'), { run: 1 }),
    L(B('كي تجد نفسك بعد أسبوعين', 'So that you find your way after two weeks'),
      B('المشروع الجانبي لا يموت لأنه صعب. يموت لأنك غبت أسبوعين، وفتحت المجلد، ولم تعرف أين كنت. فأغلقته.\n\n```\nwith a test that waits:  last work on 2026-12-29: photo: keep the name of the file\nwith a test that waits:  2 tests are green\nwith a test that waits:  next: the second name is lost in split_cafes()\nwith “wip” and “fix”:    last work on 2026-12-29: nobody knows\nwith “wip” and “fix”:    1 tests are green\nwith “wip” and “fix”:    no next step was left: that costs you the morning\n```\n\n**آخر خمس دقائق من كل يوم عمل:**\n\n1. اكتب **تجربة للخطوة القادمة**، وعلّمها أنها تنتظر:\n\n```\n@pytest.mark.xfail(reason="next: the second name is lost in split_cafes()", strict=True)\n```\n\nهذه أفضل ملاحظة لنفسك: لا تضيع، وتقول بالضبط ما الناقص، وحين تكتب الكود يقول لك pytest إنها نجحت (`strict=True` يجعل النجاح غير المتوقع خطأ، فلا تنسى أن تزيل العلامة).\n\n2. سجّل في git بجملة تنفع: **ما تغيّر ولماذا**، لا `wip` ولا `fix`.\n3. لا تترك ملفاً مفتوحاً لا تعرف لماذا تغيّر.\n\n**وعند الرجوع:** `uv run python now.py`. يعرض آخر خمسة تغييرات، وما لم يُسجّل، وما ينتظر.\n\n**وللوقت الضيق قاعدة:** ساعة واحدة كل يوم أفضل من يوم كامل كل أسبوعين. ليس لأنها أكثر، بل لأنك لا تحتاج إلى أن تتذكر.\n\n**وإن توقف المشروع حقاً؟** اكتب في أول الصفحة: متى توقف، ولماذا، وما الذي يعمل. فيصير شيئاً انتهى، لا شيئاً تخجل منه.',
        'A project on the side does not die because it is hard. It dies because you were away for two weeks, opened the folder, and did not know where you were. So you closed it.\n\n```\nwith a test that waits:  last work on 2026-12-29: photo: keep the name of the file\nwith a test that waits:  2 tests are green\nwith a test that waits:  next: the second name is lost in split_cafes()\nwith “wip” and “fix”:    last work on 2026-12-29: nobody knows\nwith “wip” and “fix”:    1 tests are green\nwith “wip” and “fix”:    no next step was left: that costs you the morning\n```\n\n**The last five minutes of each day of work:**\n\n1. Write **a test for the next step**, and mark that it is waiting:\n\n```\n@pytest.mark.xfail(reason="next: the second name is lost in split_cafes()", strict=True)\n```\n\nThis is the best note to yourself: it does not get lost, it says exactly what is missing, and when you have written the code, pytest tells you that it went well (`strict=True` makes a success that nobody expected an error, so you do not forget to take the mark away).\n\n2. Commit with a sentence that helps: **what has changed and why**, and not `wip` or `fix`.\n3. Leave no open file when you do not know why it was changed.\n\n**And when you come back:** `uv run python now.py`. It shows the last five changes, what was not committed, and what is waiting.\n\n**And a rule for when time is short:** one hour each day is better than a whole day every two weeks. Not because it is more, but because you do not need to remember.\n\n**And if the project really stops?** Write at the top of the page: when it stopped, why, and what works. So it becomes something that has ended, and not something to be ashamed of.'),
      `LOG = """a41c 2026-12-29 wip
9be2 2026-12-29 photo: keep the name of the file
77d0 2026-12-28 lists: “2 kg x 3” is 6 kilos, and not 2"""
TESTS = """tests/test_read.py::test_same_as_last_week PASSED
tests/test_read.py::test_two_kilos_times_three PASSED
tests/test_read.py::test_photo_with_two_cafes XFAIL: next: the second name is lost in split_cafes()"""
NOTE = ""                                             # NEXT.md, if somebody wrote one

def back(log, tests, note):
    """After two weeks away: what do I know in one minute?"""
    lines = [line.split(" ", 2) for line in log.splitlines()]
    told = [text for *_, text in lines if len(text) > 12]
    waiting = [line.split("XFAIL: ")[1] for line in tests.splitlines() if "XFAIL" in line]
    yield f"last work on {lines[0][1]}: {told[0] if told else 'nobody knows'}"
    yield f"{tests.count('PASSED')} tests are green"
    yield note or (waiting[0] if waiting else "no next step was left: that costs you the morning")

for line in back(LOG, TESTS, NOTE):
    print("with a test that waits: ", line)
for line in back("a41c 2026-12-29 wip\\n11aa 2026-12-28 fix", "tests/test_read.py::test_a PASSED", ""):
    print("with “wip” and “fix”:   ", line)`,
      B('كتبت «أكمل من هنا» في ورقة، وضاعت الورقة. ثم في هاتفك، بين أربعين ملاحظة. ما يخص الكود مكانه مع الكود: تجربة تنتظر، أو سطر في `PROJECT.md`.', 'You wrote “go on from here” on a sheet of paper, and it was lost. Then in your phone, among forty notes. What belongs to the code lives with the code: a test that waits, or a line in `PROJECT.md`.'), { run: 1 })
  ],
  practice: [
    P('في `b1.py` اجعل احتمال المفاجأة 0.8 بدل 0.4 في آخر جزء. أي طريقة تتأثر أكثر بقرار هدى؟', 'In the last part of `b1.py` make the chance of a surprise 0.8 in place of 0.4. Which way suffers more from Huda\'s decision?', 'الطبقات كانت 0% وبقيت. والطريق النحيف ينزل كثيراً، لأن مفاجأتين أو أقل فقط تتسع لهما 15 يوماً.', 'The layers were at 0%, and stay there. The thin road falls a lot, as only two surprises or fewer fit into 15 days.'),
    P('أضف إلى `CHANGES` في `b2.py` يوم خميس: ملف `read.py` بـ 90 سطراً جديداً، ولا تجربة. هل يشتكي البرنامج؟ وهل يجب؟', 'Add a Thursday to `CHANGES` in `b2.py`: the file `read.py` with 90 new lines, and no test. Does the program complain? Should it?', 'لا يشتكي. أضف قاعدة: تغيّر ملف من `may touch` ولم يتغيّر ملف تجارب.', 'It does not. Add a rule: a file of `may touch` has changed, and no file with tests has.'),
    P('في `b3.py` احذف الصفر من `FINISHED`. كم أسبوعاً عند 85%؟', 'In `b3.py` take the zero out of `FINISHED`. How many weeks is it at 85%?', 'ينزل إلى 10. أسبوع واحد بلا إنتاج في التاريخ يغيّر الموعد أربعة أسابيع، فلا تحذفه لأنه «استثناء».', 'It falls to 10. One week without a result in the past moves the date by four weeks, so do not leave it out as “an exception”.'),
    P('في `b4.py` اعكس ترتيب `SLICES` مع `one_by_one`. كم رسالة في الشهر الأول الآن؟', 'In `b4.py` turn the order of `SLICES` around for `one_by_one`. How many messages in the first month now?', 'أقل بنحو أربعين. المجموع والأيام كما هي، والترتيب وحده غيّر النتيجة.', 'About forty fewer. The sum and the days are the same, and the order alone has changed the result.'),
    P('افتح مشروعاً تركته قبل شهر. كم دقيقة حتى عرفت الخطوة القادمة؟', 'Open a project that you left a month ago. How many minutes until you knew the next step?', 'ضع `now.py` فيه، واترك اليوم تجربة تنتظر. جرّب مرة أخرى بعد أسبوع.', 'Put `now.py` into it, and leave a test that waits today. Try again in a week.'),
    P('اكتب التجربة الأولى لمشروعك: شيء يدخل، وشيء يخرج من الطرف الآخر. اجعلها خضراء بقيم ثابتة فقط.', 'Write the first test of your project: something goes in, and something comes out at the other end. Make it green with fixed values only.', 'إن لم تستطع أن تكتبها فأنت لا تعرف بعد ما يخرج. ارجع إلى صفحة أمس.', 'If you cannot write it, you do not know yet what comes out. Go back to yesterday\'s page.')
  ],
  drills: [
    D(B('اكتب `gate(numstat, allowed, most)`. ‏`numstat` نص من `git diff --numstat`: في كل سطر المضاف والمحذوف والملف، بينها `\\t`. الملف غير النصي يكتب git عنده `-` مرتين. أعط قاموساً: `"lines"` مجموع المضاف والمحذوف، و`"outside"` الملفات التي ليست في `allowed` مرتبة بالأبجدية، و`"weaker"` ملفات التجارب (اسمها يبدأ بـ`tests/`) التي حُذف منها أكثر مما أُضيف، و`"read"` هل يُقرأ الآن: لا شيء خارج المسموح، ولا تجربة أضعف، والأسطر لا تزيد على `most`.', 'Write `gate(numstat, allowed, most)`. `numstat` is the text of `git diff --numstat`: on each line what was added, what was taken away and the file, with a `\\t` between them. For a file that is no text git writes `-` twice. Give a dictionary: `"lines"`, the sum of added and taken away, `"outside"`, the files that are not in `allowed`, by the alphabet, `"weaker"`, the files with tests (their name begins with `tests/`) that lost more than they gained, and `"read"`, whether to read it now: nothing outside, no weaker test, and not more lines than `most`.'),
      `def gate(numstat, allowed, most):
    rows = [line.split() for line in numstat.splitlines()]
    return {"lines": sum(int(a) for a, _, _ in rows), "outside": [f for *_, f in rows if f not in allowed], "weaker": [], "read": True}`,
      { test: `text = "18\\t2\\tread.py\\n2\\t9\\ttests/test_read.py\\n-\\t-\\tlogo one.png\\n4\\t1\\tapp.toml"
got = gate(text, {"read.py", "tests/test_read.py"}, 100)
assert got == {"lines": 36, "outside": ["app.toml", "logo one.png"], "weaker": ["tests/test_read.py"], "read": False}, got
assert gate("50\\t50\\tread.py\\n3\\t3\\ttests/a.py", {"read.py", "tests/a.py"}, 106) == {"lines": 106, "outside": [], "weaker": [], "read": True}
assert gate("50\\t50\\tread.py", {"read.py"}, 99)["read"] is False
assert gate("", set(), 0) == {"lines": 0, "outside": [], "weaker": [], "read": True}` },
      [B('اقطع على `"\\\\t"` لا على المسافات: قد يكون في اسم الملف مسافة.', 'Split at `"\\\\t"` and not at spaces: the name of a file may have a space in it.'), B('‏`number = lambda text: 0 if text == "-" else int(text)`.', '`number = lambda text: 0 if text == "-" else int(text)`.')],
      `def gate(numstat, allowed, most):
    lines, outside, weaker = 0, [], []
    for row in numstat.splitlines():
        added, gone, file = row.split("\\t")
        added, gone = (0 if text == "-" else int(text) for text in (added, gone))
        lines += added + gone
        if file not in allowed:
            outside.append(file)
        if file.startswith("tests/") and gone > added:
            weaker.append(file)
    return {"lines": lines, "outside": sorted(outside), "weaker": weaker, "read": not outside and not weaker and lines <= most}`),
    D(B('اكتب `promise(finished, left, draws, share)`. ‏`draws` قائمة مستقبلات، وكل واحد قائمة مواضع في `finished` (أسبوع بعد أسبوع). لكل مستقبل عدّ الأسابيع حتى يصير `left` صفراً أو أقل. والمستقبل الذي انتهت مواضعه قبل ذلك لا ينتهي أبداً. أعط أصغر عدد أسابيع انتهت فيه نسبة `share` من المستقبلات على الأقل، أو `None` إن لم يوجد.', 'Write `promise(finished, left, draws, share)`. `draws` is a list of futures, and each is a list of places in `finished` (one week after the other). For each future count the weeks until `left` is zero or less. A future that runs out of places before that never ends. Give the smallest number of weeks after which at least the share `share` of the futures is done, or `None` if there is none.'),
      `def promise(finished, left, draws, share):
    mean = sum(finished) / len(finished)
    return round(left / mean)`,
      { test: `finished = [2, 0, 3]
draws = [[0, 0, 0], [1, 1, 2, 2], [2, 2, 1], [1, 1, 1, 1]]
assert promise(finished, 4, draws, 0.5) == 2, promise(finished, 4, draws, 0.5)
assert promise(finished, 4, draws, 0.75) == 4, "two zeros, then three and three"
assert promise(finished, 4, draws, 0.85) is None, "one future never ends"
assert promise(finished, 0, draws, 0.95) == 0
assert promise([1], 3, [[0] * 9] * 20, 0.95) == 3` },
      [B('لكل مستقبل عدد أسابيع، أو `math.inf`. ثم رتّبها.', 'For each future a number of weeks, or `math.inf`. Then sort them.'), B('كم مستقبلاً يكفي؟ `math.ceil(share * len(draws))`، وخذ الذي في هذا الموضع.', 'How many futures are enough? `math.ceil(share * len(draws))`, and take the one at this place.')],
      `import math

def promise(finished, left, draws, share):
    def weeks(places):
        rest = left
        for count, place in enumerate([None, *places]):
            rest -= finished[place] if place is not None else 0
            if rest <= 0:
                return count
        return math.inf
    ends = sorted(weeks(places) for places in draws)
    answer = ends[math.ceil(share * len(ends)) - 1]
    return None if answer == math.inf else answer`),
    D(B('اكتب `best_order(slices, days)`. ‏`slices` قاموس من الاسم إلى `(work, gain)`: أيام العمل، وما توفره كل يوم بعد أن تنتهي. اعمل واحدة بعد الأخرى. الترتيب الأفضل: `gain / work` الأكبر أولاً، وعند التساوي بالاسم. أعط `(order, saved)`: الترتيب، ومجموع ما وُفّر حتى نهاية اليوم `days`. الشريحة التي انتهت في اليوم 3 تعمل من اليوم 4.', 'Write `best_order(slices, days)`. `slices` is a dictionary from a name to `(work, gain)`: the days of work, and what it saves each day once it is finished. Work on one after the other. The best order: the largest `gain / work` first, by name if they are equal. Give `(order, saved)`: the order, and the sum of what was saved by the end of day `days`. A slice that is finished on day 3 works from day 4 on.'),
      `def best_order(slices, days):
    order = sorted(slices)
    return order, sum(gain * days for _, gain in slices.values())`,
      { test: `slices = {"photo": (5, 1), "again": (2, 3), "list": (4, 3)}
assert best_order(slices, 30) == (["again", "list", "photo"], 3 * 28 + 3 * 24 + 1 * 19), best_order(slices, 30)
assert best_order(slices, 6) == (["again", "list", "photo"], 12), "what is not finished saves nothing"
assert best_order({"b": (2, 2), "a": (1, 1)}, 3) == (["a", "b"], 2)
assert best_order({}, 30) == ([], 0)` },
      [B('‏`day += work`، ثم `saved += gain * max(0, days - day)`.', '`day += work`, and then `saved += gain * max(0, days - day)`.'), B('مفتاح الترتيب: `(-gain / work, name)`.', 'The sort key: `(-gain / work, name)`.')],
      `def best_order(slices, days):
    order = sorted(slices, key=lambda name: (-slices[name][1] / slices[name][0], name))
    day = saved = 0
    for name in order:
        work, gain = slices[name]
        day += work
        saved += gain * max(0, days - day)
    return order, saved`),
    D(B('اكتب `is_done(tests, golden, before, used_by, author)`. ‏`tests` آخر سطر من pytest مثل `"12 passed, 1 skipped in 0.40s"`. و`golden` نص مثل `"39 of 40"` أو `None`، و`before` عدد ما كان صحيحاً من قبل. و`used_by` قائمة أسماء. أعط قائمة ما ينقص بهذا الترتيب: `"tests"` (لا نجاح، أو فيه `failed` أو `error` أو `skipped`)، و`"golden"` (غائب أو أقل من قبل)، و`"used"` (لم يستخدمها أحد غير `author`). القائمة الفارغة تعني: انتهت.', 'Write `is_done(tests, golden, before, used_by, author)`. `tests` is the last line of pytest, such as `"12 passed, 1 skipped in 0.40s"`. `golden` is a text such as `"39 of 40"`, or `None`, and `before` is how many were right earlier. `used_by` is a list of names. Give a list of what is missing, in this order: `"tests"` (nothing passed, or there is a `failed`, `error` or `skipped`), `"golden"` (missing, or fewer than before), and `"used"` (nobody but `author` has used it). An empty list means: done.'),
      `def is_done(tests, golden, before, used_by, author):
    missing = []
    if "failed" in tests:
        missing.append("tests")
    if int(golden[:2]) < before:
        missing.append("golden")
    if not used_by:
        missing.append("used")
    return missing`,
      { test: `assert is_done("12 passed in 0.40s", "40 of 40", 39, ["sami", "sara"], "sami") == []
assert is_done("12 passed, 1 skipped in 0.40s", "39 of 40", 39, ["sara"], "sami") == ["tests"]
assert is_done("no tests ran in 0.01s", None, 0, ["sami", "sami"], "sami") == ["tests", "golden", "used"]
assert is_done("1 failed, 11 passed in 1.00s", "9 of 10", 10, [], "sami") == ["tests", "golden", "used"]
assert is_done("3 passed, 2 errors in 1.00s", "100 of 120", 99, ["sara"], "sami") == ["tests"]
assert is_done("3 passed in 1.00s", "0 of 5", 0, ["sara"], "sami") == []` },
      [B('‏`re.search(r"\\\\d+ passed", tests)`، ثم `re.search("failed|error|skipped", tests)`.', '`re.search(r"\\\\d+ passed", tests)`, and then `re.search("failed|error|skipped", tests)`.'), B('‏`int(golden.split()[0])` لأي عدد من الأرقام.', '`int(golden.split()[0])`, however many digits there are.')],
      `import re

def is_done(tests, golden, before, used_by, author):
    missing = []
    if not re.search(r"\\d+ passed", tests) or re.search("failed|error|skipped", tests):
        missing.append("tests")
    if golden is None or int(golden.split()[0]) < before:
        missing.append("golden")
    if not set(used_by) - {author}:
        missing.append("used")
    return missing`),
    D(B('اكتب `where_was_i(log, tests, today)`. ‏`log` قائمة `(date, text)` من الأحدث، و`tests` أسطر pytest، و`today` تاريخ. أعط قاموساً: `"away"` كم يوماً مضى منذ آخر تغيير (أو `None` إن لم يوجد)، و`"last"` أول نص ينفع: فيه ثلاث كلمات على الأقل، ولا يبدأ بـ`wip` أو `fix` (بأي حالة أحرف)، أو `None`، و`"next"` النص بعد `next: ` في أول سطر يبدأ بـ`XFAIL`، أو `None`.', 'Write `where_was_i(log, tests, today)`. `log` is a list of `(date, text)`, the newest first, `tests` are the lines of pytest, and `today` is a date. Give a dictionary: `"away"`, how many days since the last change (or `None` if there is none), `"last"`, the first text that helps: it has at least three words and does not begin with `wip` or `fix` (in any case of letters), or `None`, and `"next"`, the text after `next: ` in the first line that begins with `XFAIL`, or `None`.'),
      `def where_was_i(log, tests, today):
    return {"away": (today - log[0][0]).days, "last": log[0][1], "next": tests[0].split("next: ")[1]}`,
      { test: `from datetime import date
log = [(date(2026, 12, 29), "WIP on the photo"), (date(2026, 12, 29), "small things"), (date(2026, 12, 28), "photo: keep the name"), (date(2026, 12, 1), "first line of all")]
tests = ["....x  [100%]", "XFAIL t.py::a - slow on Windows", "XFAIL t.py::b - next: the second name: lost", "XFAIL t.py::c - next: later"]
assert where_was_i(log, tests, date(2027, 1, 12)) == {"away": 14, "last": "photo: keep the name", "next": "the second name: lost"}, where_was_i(log, tests, date(2027, 1, 12))
assert where_was_i(log[:2], ["PASSED next: no"], date(2026, 12, 29)) == {"away": 0, "last": None, "next": None}
assert where_was_i([], [], date(2027, 1, 1)) == {"away": None, "last": None, "next": None}` },
      [B('‏`next((...), None)` تعطي أول ما يناسب، أو `None`.', '`next((...), None)` gives the first that fits, or `None`.'), B('‏`line.partition("next: ")[2]` تترك الباقي كله، حتى لو كانت فيه نقطتان.', '`line.partition("next: ")[2]` leaves all of the rest, even with a colon in it.')],
      `def where_was_i(log, tests, today):
    good = (text for _, text in log if len(text.split()) >= 3 and not text.lower().startswith(("wip", "fix")))
    waiting = (line.partition("next: ")[2] for line in tests if line.startswith("XFAIL") and "next: " in line)
    return {"away": (today - log[0][0]).days if log else None, "last": next(good, None), "next": next(waiting, None)}`)
  ],
  code: [
    C(B('`gate.py`: ينظر إلى التغيير قبل أن تنظر أنت', '`gate.py`: looks at a change before you do'), `"""gate.py: looks at a change before you do, whoever wrote it: a person, or an agent.

    uv run python gate.py            what has changed since the last commit
    uv run python gate.py main       what this branch changes against main
Write into BRIEF.toml what was asked for, and commit it before the work begins:
    may_touch = ["read.py", "tests/*"]
    lines = 200
The rules are read from the older version, so a change can not allow itself more.
This helps an honest author to see what was missed. It is no lock: whoever can change this file can change what it
says. Where it has to hold, let GitHub Actions run the copy of main: git show origin/main:gate.py
"""
import fnmatch, re, subprocess, sys, tomllib

RULES = ("BRIEF.toml", "gate.py")
LIBRARIES = ("pyproject.toml", "uv.lock", "package.json", "package-lock.json")
SECRETS = re.compile(r"sk-[\\w-]{12,}|-----BEGIN [A-Z ]*PRIVATE KEY|(?i:password|secret|token|api_key)\\s*[=:]\\s*[\\"'][^\\"']{8,}[\\"']")

def git(*words):
    done = subprocess.run(["git", "-c", "core.quotepath=false", *words], capture_output=True, check=True)
    return done.stdout.decode("utf-8", "replace")     # not text=True: that would make a new line out of each \\r

def judge(brief, numstat, patch, unknown=()):
    """numstat and patch are what git says. Gives a list of things to ask about first."""
    said, size = [], 0
    for line in numstat.rstrip("\\n").split("\\n") if numstat else []:
        added, gone, file = line.split("\\t")
        if added == "-":                          # git writes “-” for a picture, or any file that is no text
            said.append(f"{file}: no text. Open it yourself")
            continue
        size += int(added) + int(gone)
        if file in RULES:
            said.append(f"{file}: the rules themselves were changed")
        elif not any(fnmatch.fnmatch(file, pattern) for pattern in brief["may_touch"]):
            said.append(f"{file}: nobody asked for a change here")
        if file in LIBRARIES:
            said.append(f"{file}: a library is new, or has another version. Which one, and why?")
        if "test" in file and int(gone) > int(added):
            said.append(f"{file}: more lines of tests are gone ({gone}) than new ({added})")
    for line in patch.split("\\n"):        # not splitlines(): a strange sign in a line could hide the rest of it
        if not line.startswith("+"):
            continue
        if SECRETS.search(line):
            said.append("a line looks like a password or a key. It is not shown here")
        elif re.search(r"pytest\\.mark\\.(skip|xfail)|# type: ignore|# noqa|except Exception:\\s*pass", line):
            said.append(f"something was switched off: {line[1:].strip()[:80]}")
    if size > brief["lines"]:
        said.append(f"{size} lines, and {brief['lines']} were agreed: ask for it in pieces")
    return said + [f"{file}: git does not know this file yet" for file in unknown]

if __name__ == "__main__":
    against = f"{sys.argv[1]}...HEAD" if sys.argv[1:] else "HEAD"
    base = git("merge-base", sys.argv[1], "HEAD").strip() if sys.argv[1:] else "HEAD"
    brief = tomllib.loads(git("show", f"{base}:BRIEF.toml"))
    numstat, patch = (git("diff", how, "--no-renames", against) for how in ("--numstat", "--unified=0"))
    said = judge(brief, numstat, patch, git("ls-files", "--others", "--exclude-standard").splitlines())
    print("\\n".join(f"- {line}" for line in said) or "nothing strange: now read it, line by line")
    sys.exit(bool(said))`, { show: 1 }),
    C(B('`now.py`: أين كنت؟', '`now.py`: where was I?'), `"""now.py: where was I? One page after a week away.

    uv run python now.py
The last test that you leave behind is one that waits. It is the best note to yourself:
    @pytest.mark.xfail(reason="next: the second name is lost in split_cafes()", strict=True)
"""
import subprocess, sys

def say(*words):
    done = subprocess.run(words, capture_output=True, text=True, encoding="utf-8")
    return done.stdout.splitlines()

def main():
    print("the last five:")
    for line in say("git", "log", "-5", "--date=short", "--format=   %ad  %s"):
        print(line)
    open_files = say("git", "status", "--short")
    print(f"\\nnot committed: {len(open_files)} files" if open_files else "\\nall is committed")
    for line in open_files[:10]:
        print("  ", line)
    tests = say(sys.executable, "-m", "pytest", "-q", "-rxf", "--no-header", "--tb=no", "-p", "no:cacheprovider")
    print("\\ntests:", tests[-1] if tests else "pytest gave no answer")
    for line in tests:
        if line.startswith(("XFAIL", "FAILED")):
            print("  ", line)

if __name__ == "__main__":
    main()`, { show: 1 })
  ],
  words: [
    W('walking skeleton', 'أنحف نسخة تعمل من الأول إلى الآخر', 'the thinnest version that works from one end to the other', 'The walking skeleton was on the server after four days.'),
    W('vertical slice', 'قطعة صغيرة تمر بكل الأجزاء وتنفع شخصاً', 'a small piece that goes through all parts and helps somebody', '“Cancel an order” is one vertical slice.'),
    W('definition of done', 'قائمة أدلة تقول إن الشريحة انتهت', 'a list of proofs that say that a slice is finished', '“Used by Sara” is in our definition of done.'),
    W('work in progress', 'ما بدأناه ولم ينته', 'what was begun and is not finished', 'Keep the work in progress at one slice.'),
    W('forecast', 'توقّع لموعد أو رقم، مع مدى الثقة', 'a guess about a date or a number, with how sure we are', 'The forecast says 25 April, with 85%.'),
    W('milestone', 'نقطة في الطريق يراها الجميع', 'a point on the way that everybody can see', 'The first milestone is one real order.')
  ],
  read: [
    R('Google: small changes', 'https://google.github.io/eng-practices/review/developer/small-cls.html', 'لماذا التغيير الصغير أسرع وأكثر أماناً، وكيف تقسّم الكبير. ينفع مع الناس ومع الوكلاء.', 'Why a small change is quicker and safer, and how to cut up a large one. It helps with people and with agents.'),
    R('Shape Up: get one piece done', 'https://basecamp.com/shapeup/3.2-chapter-11', 'فصل قصير عن إنهاء قطعة حقيقية أولاً، من الشاشة إلى القاعدة.', 'A short chapter about finishing one real piece first, from the screen to the database.')
  ],
  challenge: B('ابنِ الطريق النحيف لمشروعك: حالة واحدة حقيقية من الأول إلى الآخر، على مكان يراه شخص غيرك، في أربع جلسات على الأكثر. اكتب «متى انتهى؟» في خمسة أسطر. ثم اعمل شريحة واحدة مع وكيل، باتفاق مكتوب وبـ`gate.py`، واكتب كم دقيقة كتب وكم دقيقة قرأت أنت. واترك في نهاية كل جلسة تجربة تنتظر.',
        'Build the thin road of your project: one real case from one end to the other, in a place where somebody else can see it, in four sittings at most. Write “when is it done?” in five lines. Then do one slice with an agent, with a written brief and with `gate.py`, and note how many minutes it wrote and how many minutes you read. And at the end of each sitting leave a test that waits.'),
  quiz: [
    Q(B('أين تسكن أكثر مفاجآت المشروع؟', 'Where do most surprises of a project live?'), [
      B('بين الأجزاء، حين تتصل', 'between the parts, when they are joined'),
      B('داخل أصعب جزء من الكود كله', 'inside of the hardest part of all the code'),
      B('في المكتبات التي نزّلتها', 'in the libraries that you have loaded'),
      B('في الشاشة التي يراها العميل', 'on the screen that the customer sees')
    ], B('كل جزء صحيح وحده، والتاريخ نص هنا ورقم هناك. الطريق النحيف يصلها في أول أسبوع.', 'Each part is right by itself, and the date is text here and a number there. The thin road joins them in the first week.')),
    T(B('ماذا يقول المتوسط وحده؟ اكتب ما يطبعه الكود.\n\n```python\nfinished = [3, 0, 2, 1]          # slices in each of the last weeks\nleft = 12\nprint(left / (sum(finished) / len(finished)))\n```', 'What does the mean alone say? Write what the code prints.\n\n```python\nfinished = [3, 0, 2, 1]          # slices in each of the last weeks\nleft = 12\nprint(left / (sum(finished) / len(finished)))\n```'), ['8.0'], B('ومن يعد بثمانية أسابيع يتأخر في أكثر من نصف المرات: نسي الشرائح التي ستظهر في الطريق.', 'And whoever promises eight weeks is late more than half of the time: the slices that turn up on the way were forgotten.'), {}, `finished = [3, 0, 2, 1]          # slices in each of the last weeks
left = 12
print(left / (sum(finished) / len(finished)))`),
    Q(B('التجارب خضراء، وحُذف من ملف التجارب تسعة أسطر. ماذا تفعل؟', 'The tests are green, and nine lines are gone from the file with the tests. What do you do?'), [
      B('تقرأ ما حُذف قبل أي شيء آخر', 'read what was taken out first'),
      B('تقبل، فاللون الأخضر يكفي', 'accept it, as green is good enough'),
      B('تشغّلها مرة أخرى لتتأكد', 'run them once more to be sure'),
      B('تطلب من الوكيل تجارب أكثر', 'ask the agent for more tests')
    ], B('أقصر طريق إلى الأخضر هو حذف التجربة الحمراء. والتشغيل مرة ثانية يعطي اللون نفسه.', 'The shortest way to green is to delete the red test. To run them again gives the same colour.')),
    T(B('كم شريحة انتهت؟ اكتب ما يطبعه الكود.\n\n```python\nslices = {"again": 0.9, "list": 0.9, "photo": 1.0, "cancel": 0.9}\nprint(sum(part == 1 for part in slices.values()))\n```', 'How many slices are finished? Write what the code prints.\n\n```python\nslices = {"again": 0.9, "list": 0.9, "photo": 1.0, "cancel": 0.9}\nprint(sum(part == 1 for part in slices.values()))\n```'), ['1'], B('مجموع النسب 3.7، ولا ينتفع أحد إلا بواحدة. ما هو عند 90% يُعدّ صفراً.', 'The parts add up to 3.7, and only one of them helps anybody. What is at 90% counts as zero.'), {}, `slices = {"again": 0.9, "list": 0.9, "photo": 1.0, "cancel": 0.9}
print(sum(part == 1 for part in slices.values()))`),
    Q(B('تسأل هدى: متى ينتهي؟ أي جواب ينفعها أكثر؟', 'Huda asks when it is done. Which answer helps most?'), [
      B('‏25 أبريل بثقة 85%، وبلا الصور أبكر', '25 April, 85% sure, and sooner without photos'),
      B('في 7 مارس إن سار كل شيء جيداً', 'on 7 March, if all goes well'),
      B('حين ينتهي، فالجودة أهم', 'when it is done, as quality matters more'),
      B('بعد أسبوعين، كما في كل مرة', 'in two weeks, just like each time')
    ], B('فيه موعد، ومدى الثقة، وشيء تستطيع أن تختاره. الأول بين الباقي ينسى أسابيع الصفر.', 'It has a date, how sure you are, and something to choose. The one with “if all goes well” forgets the weeks with a zero.')),
    T(B('كم أسبوعاً تقول إن أردت ثقة 90%؟ اكتب ما يطبعه الكود.\n\n```python\nfutures = sorted([7, 9, 8, 12, 10, 8, 15, 9, 11, 10])     # weeks\nprint(futures[int(0.9 * len(futures)) - 1])\n```', 'How many weeks do you say if you want to be 90% sure? Write what the code prints.\n\n```python\nfutures = sorted([7, 9, 8, 12, 10, 8, 15, 9, 11, 10])     # weeks\nprint(futures[int(0.9 * len(futures)) - 1])\n```'), ['12'], B('تسعة من عشرة مستقبلات انتهت عند 12. والمتوسط 9.9، أي أقل بأسبوعين.', 'Nine of the ten futures are done at 12. The mean is 9.9, which is two weeks less.'), {}, `futures = sorted([7, 9, 8, 12, 10, 8, 15, 9, 11, 10])     # weeks
print(futures[int(0.9 * len(futures)) - 1])`),
    Q(B('ماذا تترك لنفسك في آخر خمس دقائق من اليوم؟', 'What do you leave for yourself in the last five minutes of a day?'), [
      B('تجربة للخطوة القادمة، تنتظر', 'a test for the next step, which waits'),
      B('تسجيلاً في git باسم `wip`', 'a commit in git with the name `wip`'),
      B('ورقة صغيرة بجانب الشاشة', 'a small note next to the screen'),
      B('كل الملفات مفتوحة كما هي', 'all files open, just as they are')
    ], B('التجربة تقول بالضبط ما الناقص، ولا تضيع، وتخبرك حين يتم. و`strict=True` يذكّرك بإزالة العلامة.', 'The test says exactly what is missing, does not get lost, and tells you when it is done. And `strict=True` reminds you to take the mark away.')),
    Q(B('لماذا يقرأ `gate.py` القواعد من النسخة القديمة؟', 'Why does `gate.py` read its rules from the older version?'), [
      B('كي لا يسمح التغيير لنفسه بأكثر', 'so that a change cannot allow itself more'),
      B('لأن القراءة من git أسرع دائماً', 'because reading from git is always quicker'),
      B('لأن الملف الجديد قد يكون فارغاً', 'because the new file may be empty'),
      B('كي يعمل بلا اتصال بالإنترنت', 'so that it works without the internet')
    ], B('لو قرأها من التغيير نفسه لكفى سطر واحد: مسموح كل شيء. الحارس لا يأخذ أوامره ممن يدخل.', 'If it read them from the change itself, one line would be enough: all is allowed. A guard does not take orders from whoever comes in.')),
    O(B('شريحة واحدة مع وكيل. رتّب:', 'One slice with an agent. Put it in order.'), [
      B('تكتب ما يتغيّر وأين يُسمح له', 'write what changes, and where it may work'),
      B('تقرأ التجربة وحدها، وهي حمراء', 'read the test by itself, while it is red'),
      B('يكتب الوكيل الكود حتى تخضرّ', 'the agent writes code until it is green'),
      B('تشغّل `gate.py`، ثم تقرأ أنت', 'run `gate.py`, and then read it yourself'),
      B('تستخدمها سارة مرة واحدة', 'Sara uses it once')
    ], B('التجربة قبل الكود تقول ما تريد. ومن يقرؤها بعده يقرأ ما حدث فقط.', 'The test before the code says what you want. Whoever reads it afterwards only reads what happened.'))
  ]
};
