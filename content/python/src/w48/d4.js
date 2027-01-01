// Python week 48, day 4 — what can go wrong in order of what it costs, a “go” that rests on proofs, people who try it while you are silent, pages whose commands are run, and leaving: accounts, keys, the cost of keeping it, and a way out.
// Checked 2027-01-01 with Python 3.14.10 and git here, and the examples in the page too. readme_check.py ran here on a small repository: a file that was not committed, a setting that the page does not mention, a block by hand, and a page without a command. How often things happen, the riyals and the shares of people are made up.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('يعمل من غيرك', 'It works without you'),
  goal: B('ترتّب ما قد يفشل بما يكلّفه، وتقول «نعم» من صفحة أدلة، وتشاهد الناس يعملون وأنت ساكت، وتجعل كل أمر في صفحاتك مجرَّباً، وترحل بلا أن يتوقف شيء.',
        'You put what can go wrong in order of what it costs, say “yes” from a page of proofs, watch people work while you are silent, have each command in your pages tried, and leave without anything coming to a stop.'),
  learn: [
    L(B('ما الذي قد يفشل، وبكم؟', 'What can go wrong, and what does it cost?'),
      B('قبل التسليم اجلس مع هدى وسارة ساعة واحدة، واسألوا: «مرّت سنة، وفشل المشروع. ماذا حدث؟» ستخرج قائمة أطول مما تظن. ثم لكل سطر رقمان: **كم مرة في السنة، وكم ريالاً في المرة.** وهما تخمين، وهذا يكفي.\n\n```\n                                           a year   worst day   seen after\nan order is lost in silence                 3,600         900       48 h\nWhatsApp changes its rules                  3,000       6,000       72 h\nthe database is gone, and the backup too    3,000     150,000        1 h   <- we would not survive it\nthe model does not answer                   2,400         200        1 h\nSara is ill, and nobody knows the screen    2,400         800        2 h\na photo is read wrong                       2,250          15       24 h\n```\n\nما يشغل الجميع هو الصورة التي تُقرأ خطأ: تحدث 150 مرة. وهي في آخر القائمة. **وفي أولها شيء يحدث أربع مرات فقط، ولا يراه أحد يومين.**\n\nثم اسأل: بماذا أبدأ؟ لا بالأكبر، بل بما توفّره **ساعة عمل واحدة**:\n\n```\none hour of work saves, in a year:\n    1,080   count messages and orders each evening\n    1,080   Noor does it every Tuesday\n      675   restore the backup each month   <- do it anyway\n      300   ask Sara if two kilos look odd\n       84   a second model that takes over\n```\n\nالأخير هو ما يحب المبرمج أن يبنيه: عشرون ساعة ممتعة. والثاني بلا سطر كود: نور تعمل على الشاشة كل ثلاثاء، فلا يتوقف شيء حين تمرض سارة.\n\n**وانتبه إلى السطر الذي لا ننجو منه.** «مرة كل خمسين سنة» تجعله 3,000 في السنة، مثل غيره. لكن المتجر لا يعيش خمسين سنة ليأخذ المتوسط. **ما يُنهي العمل لا يُحسب بالمتوسط:** اسأل فقط هل نستطيع أن نمنعه، وافعل ذلك أولاً.',
        'Before you hand over, sit down with Huda and Sara for an hour and ask: “a year has gone by, and the project has failed. What happened?” The list will be longer than you think. Then two numbers for each line: **how often in a year, and how many riyals each time.** They are guesses, and that is enough.\n\n```\n                                           a year   worst day   seen after\nan order is lost in silence                 3,600         900       48 h\nWhatsApp changes its rules                  3,000       6,000       72 h\nthe database is gone, and the backup too    3,000     150,000        1 h   <- we would not survive it\nthe model does not answer                   2,400         200        1 h\nSara is ill, and nobody knows the screen    2,400         800        2 h\na photo is read wrong                       2,250          15       24 h\n```\n\nWhat everybody talks about is the photo that is read wrong: it happens 150 times. And it is at the end of the list. **At the top is something that happens only four times, and that nobody sees for two days.**\n\nThen ask: where do I begin? Not with the largest, but with what **one hour of work** saves:\n\n```\none hour of work saves, in a year:\n    1,080   count messages and orders each evening\n    1,080   Noor does it every Tuesday\n      675   restore the backup each month   <- do it anyway\n      300   ask Sara if two kilos look odd\n       84   a second model that takes over\n```\n\nThe last one is what a programmer likes to build: twenty hours of fun. And the second one has no line of code: Noor works on the screen every Tuesday, so nothing stops when Sara is ill.\n\n**And look at the line that we would not survive.** “Once in fifty years” makes it 3,000 a year, just like the others. But the shop does not live for fifty years to get the mean. **What ends the business is not worked out by the mean:** only ask whether we can prevent it, and do that first.'),
      `RUIN = 20_000                                  # riyals: more than this in one day, and the business is in danger
FAILURES = {  # what: times a year, riyals each time, hours until somebody notices
    "a photo is read wrong": (150, 15, 24),
    "the model does not answer": (12, 200, 1),
    "WhatsApp changes its rules": (0.5, 6000, 72),
    "an order is lost in silence": (4, 900, 48),
    "the database is gone, and the backup too": (0.02, 150_000, 1),
    "Sara is ill, and nobody knows the screen": (3, 800, 2)}
CURES = {  # what we could do: which failure, hours of work, what is left of it
    "ask Sara if two kilos look odd": ("a photo is read wrong", 6, 0.2),
    "a second model that takes over": ("the model does not answer", 20, 0.3),
    "count messages and orders each evening": ("an order is lost in silence", 3, 0.1),
    "restore the backup each month": ("the database is gone, and the backup too", 4, 0.1),
    "Noor does it every Tuesday": ("Sara is ill, and nobody knows the screen", 2, 0.1)}

cost = {what: times * riyals for what, (times, riyals, _) in FAILURES.items()}
print(f"{'':43}a year   worst day   seen after")
for what, (times, riyals, hours) in sorted(FAILURES.items(), key=lambda row: -cost[row[0]]):
    note = "   <- we would not survive it" if riyals > RUIN else ""
    print(f"{what:42}{cost[what]:7,.0f}{riyals:12,}{hours:9} h{note}")

print("\\none hour of work saves, in a year:")
for cure in sorted(CURES, key=lambda cure: -cost[CURES[cure][0]] * (1 - CURES[cure][2]) / CURES[cure][1]):
    what, hours, left = CURES[cure]
    print(f"   {cost[what] * (1 - left) / hours:6,.0f}   {cure}" + ("   <- do it anyway" if FAILURES[what][1] > RUIN else ""))`,
      B('كتبت قائمة المخاطر في آخر يوم، وحدك، لأن العرض يحتاج إليها: «انقطاع الإنترنت»، «هجوم». ولم تسأل سارة. كانت تعرف أن خمسة مقاهٍ ترسل الطلب إلى رقمها الخاص.', 'You wrote the list of risks on the last day, alone, because the offer needed one: “no internet”, “an attack”. You did not ask Sara, who knew that five cafes send their orders to her private number.'), { run: 1 }),
    L(B('«نعم» لها أدلة', 'A “yes” that has proofs'),
      B('يسألك الجميع: «هل هو جاهز؟» والجواب «تقريباً» أو «90%» شعور. اجعل الجواب صفحة: ما يجب أن يكون صحيحاً، ولكل سطر **دليل يستطيع شخص آخر أن يفتحه**.\n\n```\n98% of 40 golden messages    yes: 39 of 40, golden/2027-02-10.txt\n150 deliveries side by side  OLD: from 07 February, and the program was changed on 09 February\nthe way back was walked      NO PROOF\na backup was restored        yes: 31 seconds, log of 1 February\nNoor can do it alone         yes: one hour, Omar watched\nHuda has all keys            NO PROOF\n\nNOT YET: 3 of 6 are open\n```\n\nانظر إلى السطر الثاني. كان أخضر قبل يومين، ثم أصلحت شيئاً صغيراً. **الدليل يخص النسخة التي جُرّبت، لا التي بعدها.** لهذا في الصفحة تاريخ لكل دليل، ومعه تاريخ آخر تغيير. وهذا سبب جيد ألا تغيّر شيئاً في الأسبوع الأخير إلا ما يمنع الانتقال.\n\nوالسطر الأخير قلتَ فيه «نعم، أعطيتها كل شيء». لا أحد يستطيع أن يفتح «أعطيتها». الدليل: دخلت هدى إلى كل حساب من هاتفها.\n\n**ثلاثة أجوبة، وليس اثنين:**\n\n- **نعم.** كل سطر له دليل.\n- **ليس بعد.** والسطر المفتوح له اسم ويوم.\n- **نعم، رغم ذلك.** هدى تقرأ السطر المفتوح، وتكتب: «أعرف هذا، وأقبله حتى 1 مارس». قرار مكتوب من صاحبته، لا صمت منك.\n\n**ومن يقول «نعم»؟** ليس من كتب البرنامج. أنت تريد أن ينتهي، وهذا طبيعي، ولهذا لا تكون القاضي.',
        'Everybody asks: “is it ready?” And “nearly”, or “90%”, is a feeling. Make the answer a page: what has to be true, and for each line **a proof that somebody else can open**.\n\n```\n98% of 40 golden messages    yes: 39 of 40, golden/2027-02-10.txt\n150 deliveries side by side  OLD: from 07 February, and the program was changed on 09 February\nthe way back was walked      NO PROOF\na backup was restored        yes: 31 seconds, log of 1 February\nNoor can do it alone         yes: one hour, Omar watched\nHuda has all keys            NO PROOF\n\nNOT YET: 3 of 6 are open\n```\n\nLook at the second line. Two days ago it was green, and then you repaired something small. **A proof belongs to the version that was tried, and not to the one after it.** So the page has a date for each proof, and with it the date of the last change. And this is a good reason to change nothing in the last week but what stands in the way.\n\nAnd about the last line you said “yes, I gave everything to Huda”. Nobody can open an “I gave”. The proof: Huda has signed in to each account, from her own phone.\n\n**There are three answers, not two:**\n\n- **Yes.** Each line has a proof.\n- **Not yet.** And the open line has a name and a day.\n- **Yes, all the same.** Huda reads the open line and writes: “I know this, and I accept it until 1 March”. A decision in writing by the person who owns the shop, and not silence on your side.\n\n**And who says “yes”?** Not the person who wrote the program. You want it to be over, and that is natural, and that is why you are not the judge.'),
      `from datetime import date

CHANGED = date(2027, 2, 9)                     # the last change to the program
NEEDS = {  # what must be true: does it depend on the code?
    "98% of 40 golden messages": True, "150 deliveries side by side": True, "the way back was walked": True,
    "a backup was restored": False, "Noor can do it alone": False, "Huda has all keys": False}
PROOFS = {  # what we have: the day, and where to look
    "98% of 40 golden messages": (date(2027, 2, 10), "39 of 40, golden/2027-02-10.txt"),
    "150 deliveries side by side": (date(2027, 2, 7), "side_by_side.csv"),
    "a backup was restored": (date(2027, 2, 1), "31 seconds, log of 1 February"),
    "Noor can do it alone": (date(2027, 2, 8), "one hour, Omar watched"),
    "Huda has all keys": (date(2027, 2, 8), "")}

def verdict(needs, proofs, changed):
    for need, code in needs.items():
        day, where = proofs.get(need, (None, ""))
        if not where:
            yield need, "NO PROOF"
        elif code and day < changed:
            yield need, f"OLD: from {day:%d %B}, and the program was changed on {changed:%d %B}"
        else:
            yield need, f"yes: {where}"

missing = 0
for need, answer in verdict(NEEDS, PROOFS, CHANGED):
    missing += not answer.startswith("yes")
    print(f"{need:28} {answer}")
print("\\nGO" if not missing else f"\\nNOT YET: {missing} of {len(NEEDS)} are open")`,
      B('كان كل شيء أخضر يوم الخميس، وصباح الأحد «سطر واحد صغير» قبل الانتقال بساعة. غيّر ترتيب التاريخ والشهر، وكانت كل الأدلة من الخميس.', 'All was green on Thursday, and on Sunday morning came “just one small line”, an hour before the change. It swapped the day and the month, and all the proofs were from Thursday.'), { run: 1 }),
    L(B('شاهد، ولا تساعد', 'Watch, and do not help'),
      B('سارة تعرف الشاشة لأنها جلست بجانبك شهراً. نور لا تعرفها. اجلس بجانب نور، وأعطها عملاً حقيقياً: «هذه رسالة من مقهى Palm، أدخليها وصحّحيها». ثم **اسكت**.\n\nهذا أصعب جزء في اليوم. ستتوقف عند زر، وستريد أن تقول «من هنا». لا تقل. اكتب فقط: أين توقفت، وكم ثانية، وماذا قالت. اطلب منها أن تفكّر بصوت مسموع.\n\nكم شخصاً تحتاج؟\n\n```\npeople in all   in rounds of     the next person gets stuck\n        0       0               2.18 times\n        1       1               1.53 times\n        5       5               0.76 times\n       10       5 + 5           0.30 times\n       15       15              0.58 times\n       15       5 + 5 + 5       0.13 times\n```\n\n**شخص واحد يزيل ثلث العوائق.** فلا تنتظر حتى تجد خمسة.\n\n**وعشرة في جولتين أفضل من خمسة عشر معاً.** في هذا المثال لا ينفع إصلاح من كل أربعة: غيّرت الكلمة، وبقيت غير مفهومة. من يشاهد الجميع مرة واحدة ثم يصلح لا يعرف ذلك أبداً. والجولة الثانية تجرّب إصلاحاتك.\n\n**ما لا تسأله:** «هل أعجبك؟» الناس لطفاء، وسيقولون نعم. ولا «هل ستستخدمه؟». انظر إلى ما **تفعله** اليد، لا إلى ما يقوله الفم.\n\n**وماذا تفعل بما كتبت؟** ثلاثة أنواع:\n\n1. توقف الجميع هنا؟ غيّر الشاشة. لا تكتب شرحاً: من يتوقف لا يفتح الشرح.\n2. توقف واحد، وكان الخطأ يكلّف مالاً؟ اجعله يُمحى بضغطة.\n3. الباقي يُكتب وينتظر.\n\n**وهذه الجلسة هي الدليل** للسطر «نور تستطيع وحدها». فيه اسم، ويوم، وشخص كان ينظر.',
        'Sara knows the screen, after a month of sitting next to you. Noor does not. Sit down next to Noor with some real work: “here is a message from the cafe Palm, put it in and correct it”. And then **be silent**.\n\nThis is the hardest part of the day. Noor will stop at a button, and you will want to say “over here”. Do not. Only write down: where it stopped, for how many seconds, and what was said. Ask Noor to think out loud.\n\nHow many people do you need?\n\n```\npeople in all   in rounds of     the next person gets stuck\n        0       0               2.18 times\n        1       1               1.53 times\n        5       5               0.76 times\n       10       5 + 5           0.30 times\n       15       15              0.58 times\n       15       5 + 5 + 5       0.13 times\n```\n\n**One person takes away nearly a third of what is in the way.** So do not wait until you have found five.\n\n**And ten in two rounds are better than fifteen at once.** In this example one repair of four does not help: you changed the word, and it is still not clear. Whoever watches everybody once and repairs after that never finds out. The second round tries your repairs.\n\n**What you do not ask:** “did you like it?” People are kind, and will say yes. And not “will you use it?”. Look at what the hand **does**, and not at what the mouth says.\n\n**And what do you do with your notes?** There are three kinds:\n\n1. Everybody stopped here? Change the screen. Do not write an explanation: whoever is stuck does not open it.\n2. One person stopped, and the mistake costs money? Let it be undone with one press.\n3. The rest is written down, and waits.\n\n**And this sitting is the proof** for the line “Noor can do it alone”. It has a name, a day, and somebody who watched.'),
      `import random

PLACES = {  # where somebody can get stuck: how many of a hundred people do
    "“kg” or “bags”?": 60, "the button is below the edge": 45, "what does “pending” mean?": 35,
    "a name with two spellings": 30, "how do I correct it?": 25, "the date is written the other way": 15, "two tabs at once": 8}

def watch(rng, places, people):
    return {place for place, share in places.items() if any(rng.random() * 100 < share for _ in range(people))}

def rounds(seed, sizes):
    """After each round we repair what we have seen. One repair of four does not help. What is left at the end?"""
    rng, left = random.Random(seed), dict(PLACES)
    for people in sizes:
        for place in watch(rng, left, people):
            if rng.random() < 0.75:
                del left[place]
    return sum(left.values()) / 100             # how often the next person gets stuck

print("people in all   in rounds of     the next person gets stuck")
for sizes in ((0,), (1,), (3,), (5,), (3, 3), (5, 5), (15,), (5, 5, 5)):
    stuck = sum(rounds(seed, sizes) for seed in range(4000)) / 4000
    print(f"{sum(sizes):9}       {' + '.join(map(str, sizes)):14} {stuck:5.2f} times")`,
      B('شرحت الشاشة لنور عشرين دقيقة، ثم قلت «جرّبي»، فسار كل شيء. جرّبتَ شرحك، لا الشاشة. والشرح لن يكون هناك في يوم الثلاثاء.', 'You explained the screen to Noor for twenty minutes, then said “try it”, and all went well. What you tried was your explanation, and not the screen. And the explanation will not be there on Tuesday.'), { run: 1 }),
    L(B('صفحة تُجرَّب مثل الكود', 'A page that is tested like code'),
      B('كتبت `README.md` و`RUNBOOK.md` في الأسبوعين 24 و47. كانا صحيحين **في ذلك اليوم**. ثم تغيّر الكود كل أسبوع، ولم يخبر أحد الصفحة:\n\n```\nok       read --day 2027-02-14 \nWRONG    invoice --month 2027-01 --send   there is no --send\nWRONG    repair   there is no such command\nnobody is told about: undo\nneeded, and not in the page: SHOP_ZONE\n```\n\nلا تجربة حمراء، لأن الصفحة ليست كوداً. ومن يكتشف ذلك هو عمر، في الثالثة ليلاً، وهو يكتب `repair`.\n\n**فاجعل الصفحة تُجرَّب.** كل أمر فيها يُشغَّل، في كل تغيير، ويفشل البناء إن كذبت. القالب `readme_check.py` يفعل ذلك، وفيه فكرتان:\n\n- **ينسخ المستودع في مجلد جديد** بـ`git clone`. فالملف الذي نسيت أن تسجّله يختفي، كما سيختفي عند غيرك. «يعمل عندي» سببها غالباً هذا الملف.\n- **يخفي إعدادات حاسوبك.** فالمتغيّر الذي وضعته قبل شهر ونسيته يختفي أيضاً، ويقول لك `KeyError: \'SHOP_ZONE\'`.\n\nوالأوامر التي ترسل أو تدفع أو تحذف تضع فوقها `<!-- by hand -->`، فلا تُشغَّل.\n\n**وما لا يستطيع برنامج أن يجرّبه يجرّبه إنسان:** أعطِ الصفحة لشخص، واسكت، كما في الدرس السابق. كل سؤال يسأله سطر ناقص.\n\n**وكم تكتب؟** أقل مما تظن. أربع صفحات قصيرة صحيحة أفضل من أربعين لا يثق بها أحد:\n\n| الصفحة | لمن | متى تُقرأ |\n|---|---|---|\n| `README.md` | من يشغّله أول مرة | مرة |\n| `RUNBOOK.md` | من أيقظه الهاتف | في أسوأ لحظة |\n| `PROJECT.md` | من يريد أن يغيّر | «لماذا هكذا، ولماذا لا؟» |\n| صفحة واحدة بالصور | سارة ونور | في اليوم الأول |',
        'You wrote `README.md` and `RUNBOOK.md` in weeks 24 and 47. They were right **on that day**. Then the code changed each week, and nobody told the page:\n\n```\nok       read --day 2027-02-14 \nWRONG    invoice --month 2027-01 --send   there is no --send\nWRONG    repair   there is no such command\nnobody is told about: undo\nneeded, and not in the page: SHOP_ZONE\n```\n\nNo test is red, because a page is not code. And the one who finds out is Omar, at three in the morning, typing `repair`.\n\n**So let the page be tested.** Each command in it is run, with each change, and the build fails if the page tells a lie. The template `readme_check.py` does this, and there are two ideas in it:\n\n- **It copies the repository into a new folder** with `git clone`. So the file that you forgot to commit is gone, as it will be gone for others. “It works on my computer” is mostly this file.\n- **It hides the settings of your computer.** So the variable that you set a month ago and forgot is gone as well, and it says `KeyError: \'SHOP_ZONE\'`.\n\nAnd above the commands that send, pay or delete you write `<!-- by hand -->`, and they are not run.\n\n**And what a program cannot try, a person tries:** give the page to somebody and be silent, as in the last lesson. Each question is a line that is missing.\n\n**And how much do you write?** Less than you think. Four short pages that are right are better than forty that nobody trusts:\n\n| The page | For whom | When it is read |\n|---|---|---|\n| `README.md` | whoever runs it for the first time | once |\n| `RUNBOOK.md` | whoever was woken by the phone | at the worst moment |\n| `PROJECT.md` | whoever wants to change something | “why like this, and why not?” |\n| one page with pictures | Sara and Noor | on the first day |'),
      `import argparse
import re

README = """
# orders: reads the messages of the cafes

Set \`MODEL_KEY\` and \`DB_PATH\`, and then:

    uv run orders.py read --day 2027-02-14
    uv run orders.py invoice --month 2027-01 --send
    uv run orders.py repair
"""

def parser():
    main = argparse.ArgumentParser(prog="orders.py", exit_on_error=False)
    jobs = main.add_subparsers(dest="job", required=True)
    read = jobs.add_parser("read", exit_on_error=False)
    read.add_argument("--day", required=True)
    invoice = jobs.add_parser("invoice", exit_on_error=False)
    invoice.add_argument("--month", required=True)
    invoice.add_argument("--really-send", action="store_true")
    jobs.add_parser("undo", exit_on_error=False)
    return main, set(jobs.choices)

CODE = 'key = os.environ["MODEL_KEY"]; path = os.environ["DB_PATH"]; zone = os.environ["SHOP_ZONE"]'
main, jobs = parser()
told = set()
for line in re.findall(r"uv run orders\\.py (.+)", README):
    told.add(line.split()[0])
    try:
        _, strange = main.parse_known_args(line.split())
        print("ok      " if not strange else "WRONG   ", line, f"  there is no {' '.join(strange)}" if strange else "")
    except (argparse.ArgumentError, SystemExit):
        print("WRONG   ", line, "  there is no such command")
print("nobody is told about:", ", ".join(sorted(jobs - told)))
names = set(re.findall(r'environ\\["(\\w+)"\\]', CODE))
print("needed, and not in the page:", ", ".join(sorted(names - set(re.findall(r"\`([A-Z_]+)\`", README)))))`,
      B('في الصفحة: «شغّل الأمر المعتاد لإرجاع النسخة». كنت تعرف ما المعتاد. بعد سنة قرأها شخص آخر، وكان المعتاد مكتوباً في رأسك فقط.', 'The page says: “run the usual command to bring back the backup”. You knew what was usual. A year later somebody else read it, and the usual was only written in your head.'), { run: 1 }),
    L(B('أن ترحل، ويبقى يعمل', 'You leave, and it goes on working'),
      B('التسليم الحقيقي هو يوم لا تأتي فيه. اسأل عن كل شيء يقوم عليه البرنامج: **باسم من هو؟ ومن يدفع؟ ومتى ينتهي؟ وماذا يتوقف بدونه؟**\n\n```\nSami leaves. What is still open?\n   the domain             belongs to Sami, paid by Sami, ends in 46 days   without it: the page, and all mail\n   the key of the model   belongs to Sami                                  without it: reading the messages\n   the repository         belongs to Sami                                  without it: each repair\n   the backups            ends in 13 days                                  without it: the way back\n```\n\nلم يُخفِ سامي شيئاً. سجّل كل شيء باسمه في الأسبوع الأول لأنه كان أسرع. وبعد 46 يوماً يقف كل شيء، وبطاقته هي التي توقفت.\n\n**ترتيب المفاتيح مهم:**\n\n1. هدى تنشئ مفتاحاً جديداً، في حسابها.\n2. البرنامج يستخدمه، وتمر رسالة واحدة.\n3. يُلغى القديم.\n4. **جرّب القديم، وتأكد أنه يُرفض.** من يتوقف عند الخطوة الثانية يترك باباً مفتوحاً باسم شخص رحل.\n\nولا يُرسل مفتاح في رسالة أو بريد. في الصفحة اسمه ومكانه فقط.\n\n**وقل كم يكلّف أن يبقى:**\n\n```\nto keep it: 445 riyals a month, and 67% of that is a person. It saves 1035.\n```\n\nالخدمات 145 ريالاً. والباقي إنسان ينظر في السجل ساعتين ونصفاً في الشهر. من لا يكتب هذا السطر يكتشف بعد سنة أن لا أحد نظر. **برنامج بلا شخص ليس رخيصاً، بل متروك.**\n\n**وأخيراً: كيف نخرج؟** صفحة واحدة تقول كيف تخرج كل البيانات بملف CSV، وأي حسابات تُغلق بعدها. جرّبها مرة: افتح الملف في Excel. يبدو غريباً أن تسلّم برنامجاً مع طريق لتركه. لكن من يعرف أنه يستطيع أن يخرج يدخل بلا خوف.',
        'The real hand-over is a day on which you do not come. Ask about everything that the program rests on: **whose name is it in? Who pays? When does it end? And what stops without it?**\n\n```\nSami leaves. What is still open?\n   the domain             belongs to Sami, paid by Sami, ends in 46 days   without it: the page, and all mail\n   the key of the model   belongs to Sami                                  without it: reading the messages\n   the repository         belongs to Sami                                  without it: each repair\n   the backups            ends in 13 days                                  without it: the way back\n```\n\nNothing was hidden here. In the first week all was put into Sami\'s name, as that was quicker. And in 46 days everything stands still, because of a card that no longer pays.\n\n**The order for the keys matters:**\n\n1. Huda makes a new key, in an account of the shop.\n2. The program uses it, and one message goes through.\n3. The old one is taken away.\n4. **Try the old one, and see that it is refused.** Whoever stops at step two leaves a door open in the name of a person who is gone.\n\nAnd no key is sent in a message or a mail. The page only has its name and its place.\n\n**And say what it costs to keep:**\n\n```\nto keep it: 445 riyals a month, and 67% of that is a person. It saves 1035.\n```\n\nThe services are 145 riyals. The rest is a person who looks at the log for two and a half hours a month. Whoever leaves this line out finds a year later that nobody has looked. **A program without a person is not cheap, it is abandoned.**\n\n**And at last: how do we get out?** One page that says how all the data comes out as a CSV file, and which accounts are closed after that. Try it once: open the file in Excel. It seems strange to hand over a program with a way to leave it. But whoever knows the way out comes in without fear.'),
      `from datetime import date

TODAY = date(2027, 2, 15)
THINGS = [  # what, whose account, who pays, ends on, and what stops without it
    ("the domain", "Sami", "Sami", date(2027, 4, 2), "the page, and all mail"),
    ("the server", "Huda", "Huda", None, "everything"),
    ("the key of the model", "Sami", "Huda", None, "reading the messages"),
    ("the WhatsApp number", "Huda", "Huda", date(2027, 12, 1), "all orders"),
    ("the repository", "Sami", "nobody", None, "each repair"),
    ("the backups", "Huda", "Huda", date(2027, 2, 28), "the way back")]
LEAVES = "Sami"

print(f"{LEAVES} leaves. What is still open?")
for what, owner, pays, ends, stops in THINGS:
    todo = [f"belongs to {owner}"] * (owner == LEAVES) + [f"paid by {pays}"] * (pays == LEAVES)
    if ends and (ends - TODAY).days < 60:
        todo.append(f"ends in {(ends - TODAY).days} days")
    if todo:
        print(f"   {what:22} {', '.join(todo):48} without it: {stops}")

MONTH = {"server": 35, "the model": 42, "WhatsApp": 60, "backups": 8}        # riyals
HOURS, AN_HOUR = 2.5, 120                                                    # somebody looks after it
saved = 23 * 45                                                              # hours of typing a month, at 45 riyals
keep = sum(MONTH.values()) + HOURS * AN_HOUR
print(f"\\nto keep it: {keep:.0f} riyals a month, and {HOURS * AN_HOUR / keep:.0%} of that is a person. It saves {saved}.")`,
      B('وضع سامي مفاتيح كل الخدمات في رسالة واحدة إلى هدى، «كي يكون كل شيء في مكان واحد». بقيت الرسالة في هاتفين قديمين، بِيع أحدهما في الصيف.', 'Sami sent the keys of all the services to Huda in one message, “so that all is in one place”. The message stayed on two old phones, and one of them was sold in summer.'), { run: 1 })
  ],
  practice: [
    P('في `d1.py` غيّر «طلب يضيع بصمت» من أربع مرات إلى مرتين. هل يتغيّر أول ما تفعله؟', 'In `d1.py` change “an order is lost in silence” from four times to two. Does the first thing that you do change?', 'نعم: «نور كل ثلاثاء» تصير أولاً وحدها (1,080 ضد 540). لكن الاثنتين معاً خمس ساعات، فافعلهما.', 'Yes: “Noor every Tuesday” is first alone now (1,080 against 540). But both together are five hours, so do both.'),
    P('في `d2.py` اجعل `CHANGED` يوم 6 فبراير. كم سطراً مفتوحاً الآن؟', 'In `d2.py` set `CHANGED` to 6 February. How many lines are open now?', 'اثنان بدل ثلاثة. الأدلة لم تتغيّر، والذي تغيّر هو هل تخص النسخة التي ستنتقل.', 'Two in place of three. The proofs are the same, and what has changed is whether they belong to the version that will be used.'),
    P('في `d3.py` اجعل كل إصلاح ينجح (`< 1`). ما الفرق بين 15 معاً وثلاث جولات من خمسة؟', 'In `d3.py` let each repair work (`< 1`). What is the difference between 15 at once and three rounds of five?', 'لا فرق تقريباً: نحو 0.04 في الاثنين. فائدة الجولات كلها في أن الإصلاح قد لا ينجح.', 'Almost none: about 0.04 for both. All the gain of the rounds is in this: a repair may not work.'),
    P('في `d4.py` أصلح الصفحة حتى لا يبقى `WRONG` ولا أمر بلا ذكر. ماذا غيّرت، الصفحة أم الكود؟', 'In `d4.py` repair the page until there is no `WRONG` and no command that nobody is told about. What did you change, the page or the code?', 'الصفحة. لكن اسأل مرة: من يكتب `--send` توقّع هذا الاسم. أحياناً يكون الاسم في الصفحة هو الأفضل.', 'The page. But ask once: whoever wrote `--send` expected this name. At times the name in the page is the better one.'),
    P('اكتب جدول `d5.py` لمشروعك: كل خدمة، واسم من، ومن يدفع، ومتى ينتهي. كم سطراً باسمك؟', 'Write the table of `d5.py` for your project: each service, in whose name, who pays, when it ends. How many lines are in your name?', 'إن كان المشروع لغيرك، فكل سطر باسمك عمل ليوم التسليم. انقل اليوم ما ينتهي أولاً.', 'If the project is for somebody else, each line in your name is work for the day of the hand-over. Move the one that ends first today.'),
    P('ضع `readme_check.py` في مشروع قديم من مشاريعك وشغّله. عند أي أمر توقف؟', 'Put `readme_check.py` into one of your old projects and run it. At which command did it stop?', 'غالباً عند الأول: ملف لم يُسجّل، أو متغيّر لا تذكره الصفحة. أصلح، وسجّل، وشغّله مرة أخرى: هو يرى ما سُجّل فقط.', 'Mostly at the first: a file that was not committed, or a variable that the page does not mention. Repair it, commit, and run it again: it only sees what is committed.')
  ],
  drills: [
    D(B('اكتب `first_cure(failures, cures, ruin)`. ‏`failures` قاموس من الاسم إلى `(times, riyals)`، و`cures` قاموس من العلاج إلى `(failure, hours, left)` حيث `left` ما يبقى من 0 إلى 1. رتّب أسماء العلاجات: أولاً علاج كل فشل تكلفة المرة الواحدة فيه أكبر من `ruin`، ثم الباقي. وداخل كل مجموعة: ما توفره الساعة في السنة، الأكبر أولاً، وعند التساوي بالاسم.', 'Write `first_cure(failures, cures, ruin)`. `failures` is a dictionary from a name to `(times, riyals)`, and `cures` is a dictionary from a cure to `(failure, hours, left)`, where `left` is what remains, from 0 to 1. Put the names of the cures in order: first the cures for each failure that costs more than `ruin` in a single time, and then the rest. Within each group: what one hour saves in a year, the largest first, and by name if they are equal.'),
      `def first_cure(failures, cures, ruin):
    def saves(cure):
        failure, hours, left = cures[cure]
        times, riyals = failures[failure]
        return times * riyals / hours
    return sorted(cures, key=saves, reverse=True)`,
      { test: `failures = {"photo": (150, 15), "lost": (4, 900), "fire": (0.02, 150_000), "flood": (0.01, 90_000)}
cures = {"ask": ("photo", 6, 0.2), "count": ("lost", 3, 0.1), "restore": ("fire", 30, 0.1), "move": ("flood", 1, 0.5), "check": ("lost", 3, 0.1)}
assert first_cure(failures, cures, 20_000) == ["move", "restore", "check", "count", "ask"], first_cure(failures, cures, 20_000)
assert first_cure(failures, cures, 10**9) == ["check", "count", "move", "ask", "restore"]
assert first_cure({"a": (1, 100)}, {"all": ("a", 2, 0), "half": ("a", 1, 0.8)}, 100) == ["all", "half"], "what is left counts, and 100 is not more than 100"
assert first_cure({}, {}, 1) == []` },
      [B('‏`times * riyals * (1 - left) / hours`.', '`times * riyals * (1 - left) / hours`.'), B('مفتاح من ثلاثة: `(riyals <= ruin, -saves, cure)`. ‏`False` يأتي قبل `True`.', 'A key of three: `(riyals <= ruin, -saves, cure)`. `False` comes before `True`.')],
      `def first_cure(failures, cures, ruin):
    def place(cure):
        failure, hours, left = cures[cure]
        times, riyals = failures[failure]
        return riyals <= ruin, -times * riyals * (1 - left) / hours, cure
    return sorted(cures, key=place)`),
    D(B('اكتب `verdict(needs, proofs, accepted, changed, today)`. ‏`needs` قاموس من السطر إلى `True` إن كان يخص الكود، و`proofs` من السطر إلى `(day, where)`، و`accepted` من السطر إلى آخر يوم يُقبل فيه مفتوحاً. الدليل صالح إن كان `where` ليس فارغاً، ولم يأتِ يومه قبل `changed` لمن يخص الكود. أعط `(answer, open)`: قائمة السطور بلا دليل صالح بترتيب `needs`، والجواب: `"go"` إن لم يوجد مفتوح، و`"go, and we know"` إن كان كل مفتوح مقبولاً ويومه لم يمضِ، وإلا `"not yet"`.', 'Write `verdict(needs, proofs, accepted, changed, today)`. `needs` is a dictionary from a line to `True` if it is about the code, `proofs` from a line to `(day, where)`, and `accepted` from a line to the last day on which it may be open. A proof is good if `where` is not empty and, for a line about the code, its day is not before `changed`. Give `(answer, open)`: `open` is the list of lines without a good proof, in the order of `needs`, and the answer is `"go"` if none is open, `"go, and we know"` if each open one is accepted and its day has not passed, and else `"not yet"`.'),
      `def verdict(needs, proofs, accepted, changed, today):
    open = [need for need in needs if need not in proofs]
    return ("go" if not open else "not yet"), open`,
      { test: `from datetime import date
d = lambda day: date(2027, 2, day)
needs = {"golden": True, "side": True, "backup": False, "keys": False}
proofs = {"golden": (d(9), "golden.txt"), "side": (d(7), "side.csv"), "backup": (d(1), "log"), "keys": (d(8), "  ")}
assert verdict(needs, proofs, {}, d(9), d(10)) == ("not yet", ["side", "keys"]), verdict(needs, proofs, {}, d(9), d(10))
assert verdict(needs, proofs, {"side": d(10), "keys": d(28)}, d(9), d(10)) == ("go, and we know", ["side", "keys"])
assert verdict(needs, proofs, {"side": d(9), "keys": d(28)}, d(9), d(10))[0] == "not yet"
assert verdict(needs, {**proofs, "keys": (d(8), "a photo")}, {}, d(7), d(10)) == ("go", [])
assert verdict({"golden": True}, {}, {"side": d(28)}, d(1), d(10)) == ("not yet", ["golden"])` },
      [B('‏`where.strip()` يجعل المسافات فراغاً.', '`where.strip()` makes an empty text of the spaces.'), B('‏`all(need in accepted and accepted[need] >= today for need in open)`.', '`all(need in accepted and accepted[need] >= today for need in open)`.')],
      `def verdict(needs, proofs, accepted, changed, today):
    open = []
    for need, code in needs.items():
        day, where = proofs.get(need, (None, ""))
        if not where.strip() or code and day < changed:
            open.append(need)
    if not open:
        return "go", open
    known = all(need in accepted and accepted[need] >= today for need in open)
    return ("go, and we know" if known else "not yet"), open`),
    D(B('اكتب `seen(share, people)` و`needed(share, sure)`. عائق يوقف نسبة `share` من الناس (بين 0 و1). الأولى: احتمال أن تراه مرة واحدة على الأقل مع `people` أشخاص. والثانية: أقل عدد أشخاص تراه معهم باحتمال `sure` أو أكثر. إن كان `share` صفراً فأعط `None` من الثانية.', 'Write `seen(share, people)` and `needed(share, sure)`. Something stops the share `share` of the people (between 0 and 1). The first: the chance that you see it at least once with `people` people. The second: the smallest number of people with whom you see it with a chance of `sure` or more. If `share` is zero, the second gives `None`.'),
      `def seen(share, people):
    return share * people

def needed(share, sure):
    return sure / share`,
      { test: `assert abs(seen(1 / 3, 5) - 0.868) < 0.001, seen(1 / 3, 5)
assert seen(0.1, 0) == 0 and seen(1, 1) == 1
assert abs(seen(0.1, 15) - 0.794) < 0.001
assert needed(0.5, 0.75) == 2, "a half, and then a quarter is left"
assert needed(1 / 3, 0.85) == 5
assert needed(0.1, 0.85) == 19
assert needed(1, 0.99) == 1
assert needed(0, 0.5) is None` },
      [B('احتمال ألا يراه أحد: `(1 - share) ** people`.', 'The chance that nobody runs into it: `(1 - share) ** people`.'), B('للثانية حلقة بسيطة: زد شخصاً حتى يكفي. لا تحتاج إلى لوغاريتم.', 'For the second a simple loop: one person more until it is enough. You need no logarithm.')],
      `def seen(share, people):
    return 1 - (1 - share) ** people

def needed(share, sure):
    if share <= 0:
        return None
    people = 0
    while seen(share, people) < sure:
        people += 1
    return people`),
    D(B('اكتب `lies(page, jobs)`. ‏`page` نص صفحة، و`jobs` قاموس من أمر `orders.py` إلى مجموعة خياراته. كل سطر في كتلة ` ```bash ` يبدأ بـ`uv run orders.py` فيه الأمر ثم خياراته (`--name`، وقد يأتي بعدها `=`). ما خارج هذه الكتل لا يُنظر فيه. أعط قائمة بالترتيب: `"no <أمر>"` إن لم يوجد الأمر، و`"<أمر>: no <خيار>"` لكل خيار لا يعرفه. ثم في النهاية، بالأبجدية، `"not told: <أمر>"` لكل أمر لا تذكره أي كتلة.', 'Write `lies(page, jobs)`. `page` is the text of a page, and `jobs` is a dictionary from a command of `orders.py` to the set of its options. Each line in a ` ```bash ` block that begins with `uv run orders.py` has the command and then its options (`--name`, perhaps with a `=` after it). What is outside of these blocks is not looked at. Give a list in order: `"no <command>"` if the command does not exist, and `"<command>: no <option>"` for each option that it does not know. And then at the end, by the alphabet, `"not told: <command>"` for each command that no block mentions.'),
      `def lies(page, jobs):
    found = []
    for line in page.splitlines():
        if "orders.py" in line:
            job = line.split("orders.py ")[1]
            if job not in jobs:
                found.append(f"no {job}")
    return found`,
      { test: `page = '''# orders
Do not type uv run orders.py old any more.
\`\`\`bash
uv run orders.py read --day=2027-02-14
uv run orders.py invoice --month 2027-01 --send
# uv run orders.py never
uv run orders.py repair --all
\`\`\`
\`\`\`text
uv run orders.py undo
\`\`\`
\`\`\`bash
uv run orders.py read --day 2027-02-15 --now
\`\`\`'''
jobs = {"read": {"--day"}, "invoice": {"--month", "--really-send"}, "undo": set(), "clean": set()}
assert lies(page, jobs) == ["invoice: no --send", "no repair", "read: no --now", "not told: clean", "not told: undo"], lies(page, jobs)
assert lies("", {"b": set(), "a": set()}) == ["not told: a", "not told: b"]
assert lies("\`\`\`bash\\nuv run orders.py read --day 2027\\n\`\`\`\\nend", {"read": {"--day"}}) == []` },
      [B('الكتل: `re.findall(r"^```bash\\\\n(.*?)^```", page, re.DOTALL | re.MULTILINE)`.', 'The blocks: `re.findall(r"^```bash\\\\n(.*?)^```", page, re.DOTALL | re.MULTILINE)`.'), B('‏`job, *words = line.split()[3:]`، والخيار `word.partition("=")[0]` إن بدأت بـ`--`.', '`job, *words = line.split()[3:]`, and the option is `word.partition("=")[0]` if it begins with `--`.')],
      `import re

def lies(page, jobs):
    found, told = [], set()
    for block in re.findall(r"^\`\`\`bash\\n(.*?)^\`\`\`", page, re.DOTALL | re.MULTILINE):
        for line in block.splitlines():
            if not line.startswith("uv run orders.py "):
                continue
            job, *words = line.split()[3:]
            told.add(job)
            if job not in jobs:
                found.append(f"no {job}")
                continue
            options = (word.partition("=")[0] for word in words if word.startswith("--"))
            found += [f"{job}: no {option}" for option in options if option not in jobs[job]]
    return found + [f"not told: {job}" for job in sorted(jobs.keys() - told)]`),
    D(B('اكتب `old_keys(events)`. ‏`events` قائمة `(what, service, key)` بالترتيب، و`what` واحد من: `made` (مفتاح جديد)، و`used` (استعمله البرنامج بنجاح)، و`revoked` (أُلغي)، و`refused` (جُرّب ورُفض). المفتاح انتهى حقاً إن أُلغي ثم رُفض **بعد** ذلك، من غير أن يُستعمل بنجاح بعد الإلغاء. أعط قاموساً من كل خدمة إلى أول مشكلة، بهذا الترتيب: `"stopped"` إن كان آخر مفتاح صُنع لها لم يُستعمل قط، و`"open"` إن وُجد مفتاح أقدم لم ينته حقاً. والخدمة السليمة لا تظهر.', 'Write `old_keys(events)`. `events` is a list of `(what, service, key)` in order, and `what` is one of: `made` (a new key), `used` (the program used it, and it worked), `revoked` (it was taken away) and `refused` (it was tried and did not work). A key has really ended if it was revoked and was refused **after** that, and has not worked since it was revoked. Give a dictionary from each service to its first problem, in this order: `"stopped"` if the last key that was made for it was never used, and `"open"` if there is an older key that has not really ended. A service that is well does not show.'),
      `def old_keys(events):
    problems = {}
    for what, service, key in events:
        if what == "made":
            problems[service] = "open"
        if what == "revoked":
            problems.pop(service, None)
    return problems`,
      { test: `events = [("made", "model", "a"), ("used", "model", "a"), ("made", "model", "b"), ("used", "model", "b"), ("revoked", "model", "a"), ("refused", "model", "a"),
          ("made", "mail", "c"), ("used", "mail", "c"), ("made", "mail", "d"), ("revoked", "mail", "c"), ("refused", "mail", "c"),
          ("made", "shop", "e"), ("used", "shop", "e"), ("made", "shop", "f"), ("used", "shop", "f"), ("refused", "shop", "e"), ("revoked", "shop", "e"),
          ("made", "bank", "g"), ("used", "bank", "g")]
assert old_keys(events) == {"mail": "stopped", "shop": "open"}, old_keys(events)
assert old_keys(events + [("refused", "shop", "e"), ("used", "mail", "d")]) == {}
assert old_keys(events + [("refused", "shop", "e"), ("used", "shop", "e")])["shop"] == "open", "it was refused once, and now it works"
assert old_keys([]) == {}` },
      [B('لكل مفتاح حالة واحدة تتغيّر: `made`، ثم `used`، ثم `revoked`، ثم `ended`.', 'Each key has one state that changes: `made`, then `used`, then `revoked`, then `ended`.'), B('‏`refused` يجعلها `ended` فقط إن كانت `revoked`. و`used` يعيدها `used` دائماً.', '`refused` makes it `ended` only if it is `revoked`. And `used` always makes it `used` again.')],
      `def old_keys(events):
    services = {}
    for what, service, key in events:
        state = services.setdefault(service, {})
        if what != "refused":
            state[key] = what
        elif state.get(key) == "revoked":
            state[key] = "ended"
    problems = {}
    for service, state in services.items():
        *older, last = state.values()
        if last == "made":
            problems[service] = "stopped"
        elif any(one != "ended" for one in older):
            problems[service] = "open"
    return problems`)
  ],
  code: [
    C(B('`readme_check.py`: هل تقول الصفحة الحقيقة؟', '`readme_check.py`: does the page tell the truth?'), `"""readme_check.py: does the page tell the truth? Runs what it tells people to type, in a fresh copy.

    uv run python readme_check.py             README.md
    uv run python readme_check.py RUNBOOK.md

It takes what is committed, and not what lies in your folder: so a file that you forgot to commit is missing here, too.
And it hides your own settings: so a variable that the page does not mention is missing as well.
Each line of a \`\`\`bash block is run. Write <!-- by hand --> above a block that must not run (it sends, pays or deletes).
Use it for your own pages only: it runs whatever they say.
"""
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

KEEP = {"PATH", "PATHEXT", "HOME", "USERPROFILE", "SYSTEMROOT", "COMSPEC", "TEMP", "TMP", "TMPDIR", "APPDATA", "LOCALAPPDATA", "LANG"}
SECONDS = 300                                   # longer than this, and people give up as well

def blocks(page):
    """Each \`\`\`bash block: the number of its first line, its lines, and whether it is only for people."""
    for found in re.finditer(r"(<!-- by hand -->\\s*)?^\`\`\`bash\\n(.*?)^\`\`\`", page, re.DOTALL | re.MULTILINE):
        yield page[:found.start(2)].count("\\n") + 1, found[2].splitlines(), bool(found[1])

def main(name):
    clean = {key: value for key, value in os.environ.items() if key.upper() in KEEP}
    ran = 0
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        subprocess.run(["git", "clone", "--quiet", ".", folder], check=True)
        page = (Path(folder) / name).read_text(encoding="utf-8")
        for start, lines, by_hand in blocks(page):
            for number, line in enumerate(lines, start):
                if not line.strip() or line.startswith("#"):
                    continue
                if by_hand:
                    print(f"by hand  {line}")
                    continue
                try:
                    done = subprocess.run(line, shell=True, cwd=folder, env=clean, capture_output=True, timeout=SECONDS, stdin=subprocess.DEVNULL)
                    problem = done.returncode and (done.stderr or done.stdout).decode("utf-8", "replace").strip()[-600:] or ""
                    failed = done.returncode != 0
                except subprocess.TimeoutExpired:
                    failed, problem = True, f"not finished after {SECONDS} seconds"
                print(f"{'WRONG ' if failed else 'ok    '}   {line}")
                if failed:
                    sys.exit(f"{name}, line {number}:\\n{problem}")
                ran += 1
    print(f"{ran} commands work in a fresh copy" if ran else f"{name} has no command to run")
    return ran == 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "README.md"))`, { show: 1 }),
    C(B('`HANDOVER.md`: يعمل من غيري', '`HANDOVER.md`: it works without me'), `# HANDOVER: it works without me

Program:                         From:                         To:                         Day:

## 1. What can go wrong

| What | How often in a year | Worst day (riyals) | Who sees it, and after how long? | What we did about it |
|---|---|---|---|---|
|  |  |  |  |  |

Would we survive each line? If not, it is not a question of how often.

## 2. Go, or not yet

| This must be true | Proof: where to look | From which day |
|---|---|---|
| ___ of the ___ golden cases |  |  |
| side by side, ___ rows without an open difference |  |  |
| the way back was walked |  |  |
| a backup was restored |  |  |
| ______ did it alone, and nobody helped |  |  |
| every command in README and RUNBOOK ran in a fresh copy |  |  |

A proof about the program is too old if the program was changed after it. An empty field means: not yet.

## 3. Who has what

| Thing | Account of | Paid by | Ends on | What stops without it |
|---|---|---|---|---|
| domain |  |  |  |  |
| server |  |  |  |  |
| each key (only its name here, never the key) |  |  |  |  |
| repository |  |  |  |  |
| backups, and the password for them |  |  |  |  |

- [ ] Each account belongs to the owner of the business, with an address that stays when a person leaves
- [ ] Two people can get in
- [ ] After the last day: new keys were made, the program uses them, and the old ones were tried and do not work any more

## 4. What it costs to keep

Each month: ____ riyals for services, and ____ hours of a person. Who is that person?
Once a year: the new version of Python and of the libraries, about ____ hours.
It saves ____ a month. We look again on: ____________

## 5. If you want to stop

- All data comes out with: \`______________________\`, as CSV, and somebody opened the file in Excel on: ________
- After that, switch off: ______, ______ and ______`, { show: 1 })
  ],
  words: [
    W('likelihood', 'كم مرة يُتوقع أن يحدث شيء', 'how often something is expected to happen', 'The likelihood is low, and the harm is not.'),
    W('impact', 'كم يكلّف الشيء حين يحدث', 'what something costs when it happens', 'A fire has a low likelihood and a large impact.'),
    W('go/no-go', 'قرار: ننتقل اليوم أم لا، من صفحة أدلة', 'the decision to change today or not, from a page of proofs', 'The go/no-go meeting took ten minutes.'),
    W('acceptance test', 'تجربة يتفق عليها العميل: إن نجحت فالعمل مقبول', 'a test agreed with the customer: if it passes, the work is accepted', 'The acceptance test is one day of real orders.'),
    W('bus factor', 'كم شخصاً يكفي غيابه ليتوقف العمل', 'how many people have to be away for the work to stop', 'With Noor the bus factor of the screen is two.'),
    W('exit plan', 'كيف تخرج البيانات ويُغلق كل شيء إن توقفنا', 'how the data comes out and all is closed if we stop', 'The exit plan has one command and three accounts.')
  ],
  read: [
    R('Google SRE: a checklist before a launch', 'https://sre.google/sre-book/launch-checklist/', 'قائمة أسئلة حقيقية لما قبل الإطلاق. خذ منها خمسة تناسب مشروعك، لا كلها.', 'A real list of questions for before a launch. Take the five that fit your project, and not all.'),
    R('GOV.UK: watching people use a service', 'https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing', 'كيف تحضّر الجلسة وماذا تقول وماذا لا تقول، من فريق يفعل ذلك كل يوم.', 'How to prepare the sitting, what to say and what not, by people who do it every day.')
  ],
  challenge: B('املأ `HANDOVER.md` لمشروعك كله. شغّل `readme_check.py` على `README.md` و`RUNBOOK.md` حتى يصير أخضر، وضعه في GitHub Actions. شاهد شخصين على الأقل يعملان وحدهما، واحداً بعد الآخر، وأصلح بينهما. ثم غب يومين كاملين، ودع غيرك يشغّله. اكتب كل سؤال وصلك: هو سطر ناقص في صفحة.',
        'Fill in all of `HANDOVER.md` for your project. Run `readme_check.py` on `README.md` and `RUNBOOK.md` until it is green, and put it into GitHub Actions. Watch at least two people who work alone, one after the other, and repair in between. Then stay away for two full days, and let somebody else run it. Write down each question that reaches you: it is a line that is missing in a page.'),
  quiz: [
    T(B('أيّها يكلّف أكثر في السنة؟ اكتب ما يطبعه الكود.\n\n```python\nfailures = {"photo": (150, 15), "lost": (4, 900), "model": (12, 200)}   # times, riyals\nprint(max(failures, key=lambda name: failures[name][0] * failures[name][1]))\n```', 'Which costs most in a year? Write what the code prints.\n\n```python\nfailures = {"photo": (150, 15), "lost": (4, 900), "model": (12, 200)}   # times, riyals\nprint(max(failures, key=lambda name: failures[name][0] * failures[name][1]))\n```'), ['lost'], B('‏3,600 ضد 2,400 و2,250. الأكثر حدوثاً هو الأرخص هنا، وهو الذي يتكلم عنه الجميع.', '3,600 against 2,400 and 2,250. What happens most often is the cheapest here, and it is what everybody talks about.'), {}, `failures = {"photo": (150, 15), "lost": (4, 900), "model": (12, 200)}   # times, riyals
print(max(failures, key=lambda name: failures[name][0] * failures[name][1]))`),
    Q(B('حريق مرة كل خمسين سنة، وبعده ينتهي المتجر. كيف تحسبه؟', 'A fire once in fifty years, and after it the shop is over. How do you count it?'), [
      B('لا بالمتوسط: هل نستطيع منعه؟', 'not by the mean: can we prevent it?'),
      B('بالمتوسط في السنة، كبقية الأسطر', 'by the mean of a year, like the other lines'),
      B('لا يُحسب، لأنه نادر جداً', 'not at all, because it is so rare'),
      B('بأعلى رقم حدث في السنوات السابقة', 'by the highest number of the years before')
    ], B('المتوسط ينفع من يعيش حتى يتكرر الشيء. وهنا لا توجد مرة ثانية.', 'The mean helps whoever lives until it happens again. Here there is no second time.')),
    Q(B('الأدلة كلها من الخميس، وغيّرت سطراً يوم الأحد. ماذا يصير؟', 'All proofs are from Thursday, and you changed a line on Sunday. What now?'), [
      B('أدلة الكود تُعاد كلها', 'all proofs about the code are made again'),
      B('لا شيء، فالسطر صغير جداً', 'nothing, as the line is very small'),
      B('تُعاد تجربة ذلك السطر فقط', 'only this one line is tried again'),
      B('تُكتب ملاحظة وننتقل اليوم', 'a note is written, and we change today')
    ], B('الدليل عن نسخة الخميس. والنسخة التي ستنتقل لم يجرّبها أحد. واستعادة النسخة الاحتياطية لا تُعاد، لأنها لا تخص الكود.', 'The proof is about Thursday\'s version, and nobody has tried the one that will be used. Restoring the backup is not done again, as it is not about the code.')),
    T(B('نشاهد ثلاثة أشخاص. ما احتمال أن نرى العائق؟ اكتب ما يطبعه الكود.\n\n```python\nstops = 0.5                           # half of the people get stuck here\nprint(1 - (1 - stops) ** 3)           # we watch three. Do we see it?\n```', 'We watch three people. What is the chance to see it? Write what the code prints.\n\n```python\nstops = 0.5                           # half of the people get stuck here\nprint(1 - (1 - stops) ** 3)           # we watch three. Do we see it?\n```'), ['0.875'], B('ثلاثة أشخاص يكفون لأكثر ما يوقف الناس. والنادر يحتاج إلى جولة أخرى، لا إلى جولة أكبر.', 'Three people are enough for most of what stops people. What is rare needs another round, and not a larger one.'), {}, `stops = 0.5                           # half of the people get stuck here
print(1 - (1 - stops) ** 3)           # we watch three. Do we see it?`),
    Q(B('توقفت نور عند زر منذ عشرين ثانية. ماذا تفعل؟', 'Noor has been looking for a button for twenty seconds. What do you do?'), [
      B('تكتب المكان والوقت، وتسكت', 'write down where and how long, and be silent'),
      B('تشير إلى الزر كي تكمل العمل', 'point at the button, so that the work goes on'),
      B('تشرح لماذا وُضع الزر هناك', 'explain why the button is there'),
      B('توقف الجلسة وتصلح الشاشة', 'end the sitting and repair the screen')
    ], B('يوم الثلاثاء لن تكون هناك لتشير. والعشرون ثانية هي ما جئت من أجله.', 'On Tuesday you will not be there to point. These twenty seconds are what you came for.')),
    Q(B('لماذا ينسخ `readme_check.py` المستودع في مجلد جديد؟', 'Why does `readme_check.py` copy the repository into a new folder?'), [
      B('كي يظهر ما نسيت أن تسجّله', 'to show what you forgot to commit'),
      B('كي تعمل الأوامر أسرع هناك', 'so that the commands run faster there'),
      B('كي يبقى تاريخ git نظيفاً', 'so that the history in git stays clean'),
      B('كي تُحفظ نسخة احتياطية منه', 'so that there is a backup of it')
    ], B('الملف موجود في مجلدك فيعمل الأمر عندك وحدك. والنسخة فيها ما سيراه غيرك بالضبط.', 'The file is in your folder, so the command works for you alone. The copy has exactly what others will see.')),
    Q(B('أنشأت هدى مفتاحاً جديداً، والبرنامج يستخدمه. ما الباقي؟', 'Huda has made a new key, and the program uses it. What is left?'), [
      B('إلغاء القديم، ثم تجربته حتى يُرفض', 'take away the old one, and see that it is refused'),
      B('لا شيء، فالقديم لا يستخدمه أحد الآن', 'nothing, as nobody uses the old one now'),
      B('حذف القديم من ملف `.env` عند سامي', 'delete the old one from Sami\'s `.env` file'),
      B('إرسال الجديد إلى سامي احتياطاً', 'send the new one to Sami, just in case')
    ], B('الحذف من الملف لا يغلق شيئاً: المفتاح ما زال يفتح الباب لمن عنده نسخة.', 'Deleting it from a file closes nothing: the key still opens the door for whoever has a copy.')),
    T(B('هل يستحق البقاء؟ اكتب ما يطبعه الكود.\n\n```python\nservices, hours, an_hour = 145, 2.5, 120\nsaved = 400\nprint(saved - services - hours * an_hour)\n```', 'Is it worth keeping? Write what the code prints.\n\n```python\nservices, hours, an_hour = 145, 2.5, 120\nsaved = 400\nprint(saved - services - hours * an_hour)\n```'), ['-45.0'], B('يوفّر 400، ويكلّف 445 مع الإنسان. من كتب الخدمات وحدها رأى ربحاً من 255.', 'It saves 400, and costs 445 with the person. Whoever wrote down only the services saw a gain of 255.'), {}, `services, hours, an_hour = 145, 2.5, 120
saved = 400
print(saved - services - hours * an_hour)`),
    O(B('تسليم المفتاح. رتّب:', 'Handing over a key. Put it in order.'), [
      B('تنشئ هدى مفتاحاً في حساب المتجر', 'Huda makes a key in the account of the shop'),
      B('يُوضع في إعدادات الخادم', 'it is put into the settings of the server'),
      B('تمر رسالة حقيقية واحدة', 'one real message goes through'),
      B('يُلغى المفتاح القديم', 'the old key is taken away'),
      B('يُجرَّب القديم ويُرفض', 'the old one is tried, and refused')
    ], B('الإلغاء قبل الرسالة الحقيقية يوقف الطلبات إن كان في المفتاح الجديد خطأ.', 'To take the old one away before the real message stops the orders if something is wrong with the new key.'))
  ]
};
