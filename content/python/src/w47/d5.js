// Python week 47, day 5 — the night it broke: first stop the harm and then understand, one clock for all, questions in place of blame, steps that somebody can type at three in the morning, and a calendar of what ends.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. due.py ran here with three files, one of them with a mistake. The two pages in Markdown are to fill in; their commands belong to the shop of this course and did not run as one piece. Roles and habits are from Google's SRE books, and the dates of Python's versions from the Python developer guide, read on the same day. The table of ways and how often they help is made up.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ليلة العطل، وما بعدها', 'The night it broke, and after'),
  goal: B('توقف الأذى قبل أن تفهم السبب، وتكتب قصة العطل بساعة واحدة، وتخرج منها بتغييرات لا بلوم، وتكتب صفحة يعمل بها شخص متعب لم ير الخادم، وتعرف ما ينتهي قبل أن ينتهي.',
        'You stop the harm before you understand the reason, write the story of the trouble with one clock, come out of it with changes and without blame, write a page that works for a tired person who has never seen the server, and know what ends before it does.'),
  learn: [
    L(B('أوقف الأذى أولاً', 'First stop the harm'),
      B('الثلاثاء، 20:19. رن الهاتف: 7% من الطلبات تفشل. سامي مبرمج جيد، فيفتح الكود ويبحث عن الخطأ. بعد سبعين دقيقة وجده. في هذه الأثناء فشلت ست مئة طلب.\n\n```\nfirst understand it             89 minutes,  797 orders   begins with: find the mistake and repair\nfirst what is quickest          16 minutes,  148 orders   begins with: restart the program\nfirst what most often helps     89 minutes,  797 orders   begins with: find the mistake and repair\nminutes for each success        16 minutes,  142 orders   begins with: switch Camel off\n```\n\n**الإصلاح ليس مهمة الليل. مهمة الليل أن يتوقف الأذى.** ولا تحتاج إلى أن تفهم حتى ترجع إلى النسخة السابقة! كثيراً ما يكفي سؤال واحد: **ماذا تغيّر قبل قليل؟**\n\nفي السطر الأخير قاعدة بسيطة للترتيب: الدقائق مقسومة على نسبة النجاح. الذي يأخذ ثلاث دقائق وينجح نصف المرات يأتي قبل الذي يأخذ سبعين وينجح دائماً.\n\n**الطرق السريعة، من الأسرع:**\n\n1. أطفئ الجزء المعطل وحده: شركة Camel، أو الدفع بالبطاقة. الباقي يبيع.\n2. ارجع إلى النسخة السابقة (الأسبوع 45).\n3. أعد التشغيل. يساعد مع الذاكرة، ويخفي الدليل: احفظ السجل أولاً.\n4. أبطئ الباب، إن جاء زحام أكبر مما تحتمل.\n\n**وثلاثة أدوار، ولو كنتم اثنين:**\n\n| الدور | يفعل | ولا يفعل |\n|---|---|---|\n| من يقود | يقرر ماذا نجرب الآن، ويكتب الوقت | لا يكتب كوداً |\n| من يعمل | ينفّذ خطوة واحدة، ويقول ماذا رأى | لا يجرب شيئين معاً |\n| من يتكلم | يكتب للعملاء ولهدى | لا يخمّن السبب |\n\n**وقل ذلك مبكراً:** «عندنا عطل، وأنا أقوده». عطل أُعلن وكان صغيراً كلّف عشر دقائق. وعطل لم يُعلن جعل ثلاثة أشخاص يعيدون التشغيل معاً.',
        'Tuesday, 20:19. The phone rings: 7% of the orders fail. Sami is a good programmer, and so opens the code and looks for the mistake. After seventy minutes it is found. Meanwhile six hundred orders have failed.\n\n```\nfirst understand it             89 minutes,  797 orders   begins with: find the mistake and repair\nfirst what is quickest          16 minutes,  148 orders   begins with: restart the program\nfirst what most often helps     89 minutes,  797 orders   begins with: find the mistake and repair\nminutes for each success        16 minutes,  142 orders   begins with: switch Camel off\n```\n\n**To repair it is not the work of the night. The work of the night is that the harm stops.** And you do not have to understand anything to go back to the version before! Often one question is enough: **what has changed a short time ago?**\n\nThe last line has a simple rule for the order: the minutes divided by how often it helps. What takes three minutes and helps half of the time comes before what takes seventy and always helps.\n\n**The quick ways, the quickest first:**\n\n1. Switch off only the part that is broken: the courier Camel, or paying by card. The rest goes on selling.\n2. Go back to the version before (week 45).\n3. Start it again. This helps with memory, and it hides the evidence: keep the log first.\n4. Slow down the door, if more people come than you can take.\n\n**And three roles, even if there are two of you:**\n\n| The role | Does | And does not |\n|---|---|---|\n| who leads | decides what we try now, and writes down the time | write code |\n| who works | does one step, and says what came out | try two things at once |\n| who talks | writes to the customers and to Huda | guess the reason |\n\n**And say it early:** “something is broken, and I lead”. A trouble that was announced and turned out to be small has cost ten minutes. One that was not announced had three people restarting the program at the same time.'),
      `import random

LOSS = 9                                              # orders that fail, each minute
WAYS = {  # minutes until it works, and how often it does (the list of Huda's shop, from the last two years)
    "restart the program":        (2, 0.15),
    "switch Camel off":           (3, 0.45),
    "go back to version 5.1":     (6, 0.80),
    "find the mistake and repair": (70, 0.95)}

def night(order, rng):
    """Try one after the other until something helps. How many minutes did the customers wait?"""
    minutes = 0
    for way in order:
        long, helps = WAYS[way]
        minutes += long * (rng.uniform(0.5, 2) if way.startswith("find") else 1)
        if rng.random() < helps:
            return minutes
    return minutes + 240                              # call somebody from outside

def mean(order, nights=20_000):
    rng = random.Random(1)
    return sum(night(order, rng) for _ in range(nights)) / nights

names = list(WAYS)
for what, order in {"first understand it": names[::-1], "first what is quickest": names,
                    "first what most often helps": sorted(names, key=lambda n: -WAYS[n][1]),
                    "minutes for each success": sorted(names, key=lambda n: WAYS[n][0] / WAYS[n][1])}.items():
    print(f"{what:28} {mean(order):5.0f} minutes, {mean(order) * LOSS:4.0f} orders   begins with: {order[0]}")`,
      B('جرّب سامي ثلاثة أشياء في دقيقة واحدة، وعاد الموقع. أيها نفع؟ لا أحد يعرف، فبقيت الثلاثة كلها، وأحدها أوقف البريد أسبوعاً. خطوة واحدة، ثم انظر، ثم اكتب.', 'Sami tried three things within a minute, and the site came back. Which one had helped? Nobody knows, so all three stayed, and one of them stopped the mail for a week. One step, then look, then write.'), { run: 1 }),
    L(B('ساعة واحدة للجميع', 'One clock for all'),
      B('في الصباح تجمعون ما حدث. السجل في مكان، والمحادثة في مكان، والتنبيه في مكان. رتّبها نور حسب الوقت المكتوب:\n\n```\nsorted as the clocks say: version 5.2  -> the first or -> NEW -> back to vers -> the last ord -> Noor -> Sami -> ...\n```\n\nفبدا أن العملاء اشتكوا **بعد** أن انتهى العطل! والسبب: الخادم يكتب بتوقيت UTC، والهاتف بتوقيت الرياض. ثلاث ساعات فرق.\n\n```\n20:02  +  0  deploy log version 5.2 is out\n20:04  +  2  events     the first order with Camel fails\n20:19  + 17  bell       NEW: orders, 7% fail\n20:31  + 29  chat       Noor: three customers say that they cannot pay\n20:40  + 38  chat       Sami: I have it\n20:52  + 50  deploy log back to version 5.1\n20:54  + 52  events     the last order that failed\n23:10  +188  chat       Omar: the 141 customers have been written to\n\nuntil the bell rang: 15 min   until somebody had it: 21 min   until it was over: 14 min\n```\n\n**أعط كل وقت منطقته، ثم رتّب.** وللقراءة اختر ساعة واحدة: ساعة من سيقرأ.\n\n**والآن ثلاثة أرقام تقول أين تعمل:**\n\n1. **حتى رن الجرس: 15 دقيقة.** عطل يصيب شركة واحدة من ثلاث يضيع بين الباقي. عدّ لكل شركة وحدها.\n2. **حتى قال أحد «عندي»: 21 دقيقة.** هذا أطول جزء، وليس فيه كود! رأى اثنان التنبيه، وظن كل واحد أن الآخر يعمل.\n3. **حتى توقف الأذى: 14 دقيقة.** جيد.\n\nكان سامي سيقضي أسبوعاً في تسريع النشر. والأرقام تقول: اكتبوا من المناوب هذا الأسبوع.\n\n**اكتب الوقت أثناء العمل.** جملة قصيرة في المحادثة لكل خطوة: «20:47 أرجع إلى 5.1». غداً لن يتذكر أحد، وكل واحد سيتذكر شيئاً آخر.',
        'In the morning you collect what happened. The log is in one place, the chat in another, and the alert in a third. Noor sorted them by the time that was written there:\n\n```\nsorted as the clocks say: version 5.2  -> the first or -> NEW -> back to vers -> the last ord -> Noor -> Sami -> ...\n```\n\nSo it looked as if the customers had complained **after** the trouble was over! The reason: the server writes UTC, and the phone the time of Riyadh. There are three hours between them.\n\n```\n20:02  +  0  deploy log version 5.2 is out\n20:04  +  2  events     the first order with Camel fails\n20:19  + 17  bell       NEW: orders, 7% fail\n20:31  + 29  chat       Noor: three customers say that they cannot pay\n20:40  + 38  chat       Sami: I have it\n20:52  + 50  deploy log back to version 5.1\n20:54  + 52  events     the last order that failed\n23:10  +188  chat       Omar: the 141 customers have been written to\n\nuntil the bell rang: 15 min   until somebody had it: 21 min   until it was over: 14 min\n```\n\n**Give each time its zone, and then sort.** And for reading choose one clock: that of the people who will read it.\n\n**And now three numbers tell you where to work:**\n\n1. **Until the bell rang: 15 minutes.** A fault that hits one courier of three is lost among the others. Count for each courier by itself.\n2. **Until somebody said “I have it”: 21 minutes.** This is the longest part, and there is no code in it! Two people saw the alert, and each thought that the other was working on it.\n3. **Until the harm stopped: 14 minutes.** Good.\n\nSami would have spent a week on publishing faster. And the numbers say: write down who is on call this week.\n\n**Write down the time while you work.** One short sentence in the chat for each step: “20:47 going back to 5.1”. Tomorrow nobody will remember, and everybody will remember something else.'),
      `from datetime import datetime, timedelta, timezone

RIYADH = timezone(timedelta(hours=3))
NOTES = [  # where it was written, the time as it stands there, the zone of this place
    ("deploy log", "2027-01-12 17:02", timezone.utc, "version 5.2 is out"),
    ("events",     "2027-01-12 17:04", timezone.utc, "the first order with Camel fails"),
    ("chat",       "2027-01-12 20:31", RIYADH, "Noor: three customers say that they cannot pay"),
    ("bell",       "2027-01-12 17:19", timezone.utc, "NEW: orders, 7% fail"),
    ("chat",       "2027-01-12 20:40", RIYADH, "Sami: I have it"),
    ("deploy log", "2027-01-12 17:52", timezone.utc, "back to version 5.1"),
    ("events",     "2027-01-12 17:54", timezone.utc, "the last order that failed"),
    ("chat",       "2027-01-12 23:10", RIYADH, "Omar: the 141 customers have been written to")]

print("sorted as the clocks say:", " -> ".join(text.split(":")[0][:12] for _, _, _, text in sorted(NOTES, key=lambda n: n[1]))[:86], "...\\n")
line = sorted((datetime.fromisoformat(at).replace(tzinfo=zone), place, text) for place, at, zone, text in NOTES)
begin = line[0][0]
for at, place, text in line:
    print(f"{at.astimezone(RIYADH):%H:%M}  +{(at - begin).seconds // 60:3}  {place:10} {text}")

def minute(word): return next((at - begin).seconds // 60 for at, _, text in line if word in text)
hurt = minute("first order")
print(f"\\nuntil the bell rang: {minute('NEW') - hurt} min   until somebody had it: {minute('I have it') - minute('NEW')} min   "
      f"until it was over: {minute('last order') - minute('I have it')} min")`,
      B('المدة «حتى رن الجرس» تبدأ من أول طلب فشل، لا من النشر ولا من الشكوى. ومن يبدأ من الشكوى يكتب «صفر دقيقة»، ويفوته أن العملاء كانوا هم الجرس.', 'The time “until the bell rang” begins with the first order that failed, and not with publishing or with the complaint. Whoever begins with the complaint writes “zero minutes”, and misses that the customers were the bell.'), { run: 1 }),
    L(B('لماذا كان ممكناً؟', 'Why was it possible?'),
      B('سؤالان بعد العطل. الأول: «من فعل هذا؟». والجواب: سامي. ثم ماذا؟ في المرة القادمة يخفي سامي خطأه ساعة أطول.\n\nوالثاني: «**لماذا بدا هذا صحيحاً لشخص عاقل؟**». نجحت التجارب، ووافق زميل، والقائمة لا تذكر Camel. الآن عندك ثلاثة أشياء تستطيع أن تغيّرها. اسم هذه الصفحة **postmortem**، وهي **بلا لوم**.\n\n**لا يوجد سبب واحد.** اسأل أربعة أسئلة منفصلة: لماذا حدث؟ لماذا لم تره تجربة؟ لماذا تأخرنا في المعرفة؟ لماذا تأخرنا في الإيقاف؟ الأخيران أنفع غالباً: العطل القادم سيكون مختلفاً، لكن المعرفة السريعة تنفع معه أيضاً.\n\n**وفي النهاية قائمة ما نغيّره. وهنا تفشل أكثر الصفحات:**\n\n```\nweak  Sami must be more careful when he publishes \n          asks a person to be better \n          no single owner \n          no date\nweak  Look at the tests for Camel \n          nobody knows when it is done \n          no single owner \n          no date\ngood  A test orders with each courier before a version goes out\ngood  New versions go to 5% of the orders for 10 minutes first\nweak  Everybody reads the runbook \n          is forgotten in a month \n          no single owner \n          no date\ngood  The bell also counts for each courier, so it rings after 5 minutes\n```\n\n**«كن أكثر حذراً» ليست تغييراً.** كان سامي حذراً. الجيد يعمل حتى حين يكون سامي متعباً: تجربة، وحاجز، وجرس أسرع.\n\n**خمسة أشياء على الأكثر.** قائمة من عشرين لا يفعلها أحد. ولكل شيء شخص **واحد** وتاريخ واحد. ثم اقرأها في أول كل شهر: كم تم؟\n\n**ومتى تكتب؟** حين صُرف أكثر من خُمس ميزانية الأخطاء، أو ضاع شيء لا يعود، أو عرف العملاء قبلكم. اكتب القاعدة الآن وأنت هادئ.',
        'There are two questions after the trouble. The first: “who did this?”. The answer: Sami. And then? Next time Sami hides a mistake for an hour longer.\n\nThe second: “**why did this look right to a sensible person?**”. The tests were green, a colleague agreed, and the list says nothing about Camel. Now you have three things that you can change. This page is called a **postmortem**, and it is **without blame**.\n\n**There is no single reason.** Ask four separate questions: why did it happen? Why did no test see it? Why did we know so late? Why did it take so long to stop? The last two are often the most useful: the next trouble will be another one, but knowing quickly helps with that one, too.\n\n**And at the end there is the list of what we change. This is where most of these pages fail:**\n\n```\nweak  Sami must be more careful when he publishes \n          asks a person to be better \n          no single owner \n          no date\nweak  Look at the tests for Camel \n          nobody knows when it is done \n          no single owner \n          no date\ngood  A test orders with each courier before a version goes out\ngood  New versions go to 5% of the orders for 10 minutes first\nweak  Everybody reads the runbook \n          is forgotten in a month \n          no single owner \n          no date\ngood  The bell also counts for each courier, so it rings after 5 minutes\n```\n\n**“Be more careful” is not a change.** Sami was careful. What is good works even when Sami is tired: a test, a fence, a quicker bell.\n\n**Five things at most.** Nobody does a list of twenty. And each thing has **one** person and one date. Then read it on the first of each month: how much is done?\n\n**And when do you write one?** When more than a fifth of the error budget was spent, when something was lost that does not come back, or when the customers knew before you did. Write down the rule now, while you are calm.'),
      `import re

TASKS = """
- Sami must be more careful when he publishes
- Look at the tests for Camel
- A test orders with each courier before a version goes out | Noor | 2027-01-20
- New versions go to 5% of the orders for 10 minutes first | Sami | 2027-02-01
- Everybody reads the runbook | all | soon
- The bell also counts for each courier, so it rings after 5 minutes | Omar | 2027-01-20
"""
WEAK = {"careful": "asks a person to be better", "look at": "nobody knows when it is done", "read": "is forgotten in a month", "remember": "is forgotten in a month"}

def check(task):
    what, *more = [part.strip() for part in task.removeprefix("- ").split("|")]
    faults = [why for word, why in WEAK.items() if word in what.lower()]
    if len(more) < 2 or more[0].lower() in ("all", "everybody", "the team"):
        faults.append("no single owner")
    if not re.fullmatch(r"\\d{4}-\\d\\d-\\d\\d", more[-1] if more else ""):
        faults.append("no date")
    return what, faults

for task in TASKS.strip().splitlines():
    what, faults = check(task)
    print("good " if not faults else "weak ", what[:66], *(f"\\n          {fault}" for fault in faults))`,
      B('كتبت «السبب: خطأ بشري» وأغلقت الصفحة. الإنسان موجود في كل عطل، مثل الجاذبية. السؤال يبدأ بعد هذه الكلمة، لا ينتهي عندها.', 'You wrote “reason: human error” and closed the page. There is a human in each trouble, just like gravity. The question begins after these words, and does not end there.'), { run: 1 }),
    L(B('صفحة تعمل في الثالثة صباحاً', 'A page that works at three in the morning'),
      B('في الأسبوع 31 كتبت أول صفحة runbook. الآن سيقرؤها عمر، في الثالثة صباحاً، ولم ير الخادم من قبل، وهدى تتصل به كل خمس دقائق. هل تكفي؟\n\nهذا برنامج يقرأ الصفحة بعينه هو:\n\n```\n- nobody has tried it for half a year\n- step 3: what exactly do I type, or whom do I call, and at which number?\n- step 3: how do I know that it has worked?\n- step 4: how do I know that it has worked?\n- step 4: it destroys something, and at three in the morning nobody stops you\n```\n\n**كل خطوة ثلاثة أسطر:**\n\n1. **ماذا أكتب بالضبط.** أمر ينسخه، لا «أعد تشغيل الخدمة».\n2. **ماذا سأرى.** «سطر فيه رقم النسخة القديمة». بدونه لا يعرف هل نجح.\n3. **وإن لم أره؟** إلى أي خطوة يذهب، أو بمن يتصل.\n\n**والخطير مفصول.** ما يحذف أو لا يعود لا يقف بين الخطوات العادية. أمامه كلمة STOP، وسؤال لشخص ثانٍ.\n\n**وأهم سطر هو التاريخ.** الخادم تغيّر، والأمر لم يعد موجوداً، وهذا يُكتشف في أسوأ ليلة. فجرّب الصفحة كل ستة أشهر في يوم هادئ، واختر لها **شخصاً لم يكتبها**. كل مكان يتوقف عنده ويسأل: سطر ناقص.\n\n**وتمرين صغير أفضل من الصفحة.** يوم هادئ، ساعة واحدة، في بيئة التجربة: يكسر واحد شيئاً، ويبحث اثنان. هنا تكتشف أن عمر ليس عنده حساب على الخادم.\n\n**واكتب الأوامر لمن هو متعب:** أسطر قصيرة، بلا «طبعاً» ولا «ببساطة»، وبلا تاريخ المشروع. هذا الأخير مكانه صفحة أخرى.',
        'In week 31 you wrote the first page of a runbook. Now Omar will read it, at three in the morning, never having seen the server before, with Huda calling every five minutes. Is it enough?\n\nThis is a program that reads the page with Omar\'s eyes:\n\n```\n- nobody has tried it for half a year\n- step 3: what exactly do I type, or whom do I call, and at which number?\n- step 3: how do I know that it has worked?\n- step 4: how do I know that it has worked?\n- step 4: it destroys something, and at three in the morning nobody stops you\n```\n\n**Each step has three lines:**\n\n1. **What exactly do I type.** A command to copy, and not “restart the service”.\n2. **What will I see.** “A line with the number of the old version”. Without it Omar does not know whether it has worked.\n3. **And if I do not see it?** To which step do I go, or whom do I call.\n\n**And what is dangerous stands apart.** What deletes, or cannot be taken back, does not stand among the usual steps. Before it there is the word STOP, and a question to a second person.\n\n**And the most important line is the date.** The server has changed, the command is gone, and this is found out in the worst night. So try the page every six months on a quiet day, and choose **somebody who did not write it**. Each place where they stop and ask is a missing line.\n\n**And a small exercise is better than the page.** A quiet day, one hour, in the environment for trials: one person breaks something, and two look for it. This is when you find out that Omar has no account on the server.\n\n**And write the commands for somebody who is tired:** short lines, no “of course” and no “simply”, and nothing about the history of the project. That belongs on another page.'),
      `import re
from datetime import date

PAGE = """
# Orders fail
checked: 2026-06-02
1. Which version, which courier? \`python ask.py events.jsonl version courier\`
   You see: one group with much more than the others
   If not: go to step 3
2. Go back: \`docker compose up -d --no-deps app\`
   You see: the old version in the line of the start
3. Call the bank
4. Delete what is stuck: \`rm -r /data/queue\`
"""

def weak(page, today):
    checked = re.search(r"checked: (\\S+)", page)
    if not checked or (today - date.fromisoformat(checked[1])).days > 180:
        yield "nobody has tried it for half a year"
    for step in re.split(r"\\n(?=\\d+\\. )", page)[1:]:
        number = step.split(".")[0]
        if "\`" not in step:
            yield f"step {number}: what exactly do I type, or whom do I call, and at which number?"
        if "You see" not in step:
            yield f"step {number}: how do I know that it has worked?"
        if re.search(r"\\brm -r|\\bDROP\\b|\\bDELETE\\b|--force", step) and "STOP" not in step:
            yield f"step {number}: it destroys something, and at three in the morning nobody stops you"

for fault in weak(PAGE, date(2027, 1, 12)):
    print("-", fault)`,
      B('كانت الصفحة ممتازة، ومحفوظة على الخادم الذي توقف. ضع نسخة في مكان لا يحتاج إلى خادمك: في المستودع، وعلى ورقة بجانب الهاتف.', 'The page was excellent, and it was stored on the server that was down. Keep a copy in a place that does not need your server: in the repository, and on paper next to the phone.'), { run: 1 }),
    L(B('ما ينتهي في يوم معروف', 'What ends on a known day'),
      B('نصف الأعطال الكبيرة كان تاريخها مكتوباً قبل سنة: شهادة انتهت، ومفتاح بنك، ونسخة Python لم يعد أحد يصلحها. لا يوجد أسهل من التنبؤ بها، وتفاجئنا كل مرة!\n\n```\n44 days late   try the runbooks\n24 days late   bring back a backup\nin 22 days     certificate desk.example\nin 262 days    Python 3.11, security until\n```\n\nنوعان في قائمة واحدة: **ما يتكرر** (كل تسعين يوماً)، و**ما ينتهي** (في يوم محدد). ولكل منهما وقت إنذار مختلف: أسبوع للمكتبات، وشهر للشهادة، وعشرة أشهر لنسخة Python.\n\n**نسخ Python، كما هي في يناير 2027:**\n\n| النسخة | الآن | إصلاحات الأمان حتى |\n|---|---|---|\n| 3.10 | **انتهت** في أكتوبر 2026 | - |\n| 3.11 | أمان فقط | أكتوبر 2027 |\n| 3.12 | أمان فقط | أكتوبر 2028 |\n| 3.13 | أمان فقط | أكتوبر 2029 |\n| 3.14 | إصلاح كامل | أكتوبر 2030 |\n| 3.15 | إصلاح كامل، الأحدث | أكتوبر 2031 |\n\nنسخة جديدة في أكتوبر من كل سنة، وكل واحدة تعيش خمس سنوات. فانتقل **مرة في السنة** إلى النسخة التي عمرها بضعة أشهر. من يقفز خمس نسخ مرة واحدة يحتاج إلى أسابيع.\n\n**كيف تنتقل بلا خوف؟** شغّل التجارب على النسختين معاً في GitHub Actions، وأظهر التحذيرات كأخطاء: `python -W error::DeprecationWarning -m pytest`. ما سيُحذف بعد سنتين يقول ذلك اليوم.\n\n**والدَّين التقني قائمة أيضاً.** «سنصلحه لاحقاً» ينام في تعليق داخل الكود. اكتبه سطراً: ماذا، وماذا يكلفنا كل شهر **بالوقت**، وكم يحتاج إصلاحه. ثم رتّب، واختر واحداً كل شهر. ما لا يكلف شيئاً لا تصلحه: ليس كل قديم دَيناً.\n\n**ومن ينظر إلى القائمة؟** برنامج كل صباح. القالب `due.py` ينتهي بالرقم 1 حين يتأخر شيء، فتصير المهمة حمراء.',
        'Half of the large troubles had their date written down a year before: a certificate that ended, the key of the bank, a version of Python that nobody repairs any more. Nothing is easier to foresee, and it surprises us each time!\n\n```\n44 days late   try the runbooks\n24 days late   bring back a backup\nin 22 days     certificate desk.example\nin 262 days    Python 3.11, security until\n```\n\nThere are two kinds in one list: **what comes again** (every ninety days), and **what ends** (on a certain day). And each has its own time for a warning: a week for the libraries, a month for the certificate, and ten months for a version of Python.\n\n**The versions of Python, as they are in January 2027:**\n\n| The version | Now | Security repairs until |\n|---|---|---|\n| 3.10 | **ended** in October 2026 | - |\n| 3.11 | security only | October 2027 |\n| 3.12 | security only | October 2028 |\n| 3.13 | security only | October 2029 |\n| 3.14 | all repairs | October 2030 |\n| 3.15 | all repairs, the newest | October 2031 |\n\nThere is a new version in October of each year, and each lives for five years. So move **once a year**, to the version that is a few months old. Whoever jumps over five versions at once needs weeks.\n\n**How do you move without fear?** Run the tests on both versions in GitHub Actions, and turn the warnings into errors: `python -W error::DeprecationWarning -m pytest`. What will be taken out in two years says so today.\n\n**And technical debt is a list, too.** “We repair it later” sleeps in a comment inside of the code. Write it as a line: what it is, what it costs us each month **in time**, and how long the repair takes. Then sort, and choose one each month. What costs nothing you do not repair: not everything old is a debt.\n\n**And who looks at the list?** A program, each morning. The template `due.py` ends with 1 when something is late, so the job turns red.'),
      `from datetime import date, timedelta

TODAY = date(2027, 1, 12)
THINGS = [  # name, last done or the day on which it ends, every how many days (None: it ends), warn so many days before
    ("bring back a backup",            date(2026, 9, 20), 90,   0),
    ("update the libraries",           date(2026, 12, 20), 30,  0),
    ("try the runbooks",               date(2026, 6, 2),  180,  0),
    ("certificate desk.example",       date(2027, 2, 3),  None, 30),
    ("key of the bank",                date(2027, 4, 1),  None, 30),
    ("Python 3.11, security until",    date(2027, 10, 1), None, 300),
    ("Python 3.14, security until",    date(2030, 10, 1), None, 300),
]

def due(today):
    for name, day, every, before in THINGS:
        end = day + timedelta(days=every) if every else day
        left = (end - today).days
        if left < 0:
            yield left, name, f"{-left} days late"
        elif left <= (before or every // 10):
            yield left, name, f"in {left} days"

for left, name, text in sorted(due(TODAY)):
    print(f"{text:14} {name}")`,
      B('كتبت كل التواريخ في تقويم سامي. ثم انتقل سامي إلى عمل آخر، ومعه التقويم. القائمة في المستودع، والتنبيه يصل إلى اثنين.', 'You wrote all dates into Sami\'s calendar. Then Sami moved to another job, and the calendar went along. The list is in the repository, and the alert goes to two people.'), { run: 1 })
  ],
  practice: [
    P('في `e1.py` لم يُنشر شيء هذا الأسبوع، فاجعل «الرجوع» ينجح في 5% فقط. أي ترتيب أفضل الآن؟', 'In `e1.py` nothing was published this week, so let “go back” help in only 5%. Which order is best now?', 'إطفاء Camel، ثم إعادة التشغيل، ثم البحث عن الخطأ، والرجوع في الآخر. السؤال «ماذا تغيّر؟» يبدّل الترتيب كله.', 'Switch Camel off, then restart, then look for the mistake, and going back comes last. The question “what has changed?” turns the whole order around.'),
    P('في `e2.py` أضف ملاحظة من بريد مكتوب فيه `2027-01-12 19:10` بتوقيت القاهرة (UTC+2). أين تقع في القصة؟', 'In `e2.py` add a note from a mail with `2027-01-12 19:10` in the time of Cairo (UTC+2). Where does it stand in the story?', 'عند 20:10 بتوقيت الرياض: ست دقائق بعد أول فشل، وقبل الجرس.', 'At 20:10 in Riyadh: six minutes after the first failure, and before the bell.'),
    P('خذ السطر الضعيف الثاني في `e3.py` واكتبه جيداً: ماذا بالضبط، ومن، ومتى.', 'Take the second weak line in `e3.py` and write it well: what exactly, who, and when.', 'مثلاً: `A test fails if a courier in the table has no test | Noor | 2027-01-25`. شغّل البرنامج: هل صار `good`؟', 'For example: `A test fails if a courier in the table has no test | Noor | 2027-01-25`. Run the program: is it `good` now?'),
    P('أعط `e4.py` صفحة runbook كتبتها في الأسبوع 31 أو 45. كم سطراً يشتكي؟', 'Give `e4.py` a runbook page that you wrote in week 31 or 45. How many lines does it complain about?', 'إن كان صفراً فأعط الصفحة لشخص لا يعرف المشروع: هو الفحص الحقيقي.', 'If it is zero, give the page to somebody who does not know the project: that is the real check.'),
    P('في `e5.py` غيّر `TODAY` إلى 1 يونيو 2027. ماذا تأخر؟ وهل تحتاج إلى أن تعرف كل التواريخ من رأسك؟', 'In `e5.py` change `TODAY` to 1 June 2027. What is late now? Would you have known all of these dates by heart?', 'تأخر كل شيء تقريباً، والشهادة منذ أربعة أشهر: الموقع مغلق منذ فبراير.', 'Nearly everything, and the certificate since four months: the site has been closed since February.'),
    P('اكتب صفحة postmortem لآخر شيء تعطل عندك، ولو كان صغيراً. لا تذكر فيها اسماً في الجزء «لماذا».', 'Write a postmortem for the last thing that broke at your place, even a small one. Name nobody in the part “why”.', 'إن كتبت «نسيت»، فاسأل: ماذا كان سيذكّرني؟ الجواب هو التغيير.', 'If you wrote “I forgot”, ask: what would have reminded me? The answer is the change.')
  ],
  drills: [
    D(B('اكتب `plan(ways, give_up)`. ‏`ways` قاموس من الاسم إلى `(minutes, chance)`، والنسبة أكبر من صفر. رتّبها حسب الدقائق لكل نجاح (`minutes / chance`) من الأصغر، وعند التساوي بالأبجدية. ثم احسب متوسط الدقائق إن جربتها بهذا الترتيب حتى ينجح شيء، وإن فشلت كلها أضف `give_up`. أعط `(order, minutes)` والدقائق بمنزلة واحدة.', 'Write `plan(ways, give_up)`. `ways` is a dictionary from a name to `(minutes, chance)`, and the chance is above zero. Sort them by the minutes for each success (`minutes / chance`), the smallest first, and by the alphabet if they are equal. Then work out the mean number of minutes if you try them in this order until something helps, and if all of them fail, add `give_up`. Give `(order, minutes)`, the minutes with one place.'),
      `def plan(ways, give_up):
    order = sorted(ways, key=lambda name: ways[name][0])
    return order, sum(ways[name][0] for name in order)`,
      { test: `assert plan({"restart": (2, 0.1), "back": (6, 0.8), "off": (3, 0.5)}, 100) == (["off", "back", "restart"], 15.2), plan({"restart": (2, 0.1), "back": (6, 0.8), "off": (3, 0.5)}, 100)
assert plan({"repair": (70, 1.0)}, 240) == (["repair"], 70.0), "it always helps, so nobody gives up"
assert plan({"b": (5, 0.5), "a": (5, 0.5)}, 0) == (["a", "b"], 7.5)
assert plan({}, 240) == ([], 240.0)
assert plan({"repair": (70, 0.95), "off": (3, 0.45)}, 240)[1] == 48.1` },
      [B('‏`still = 1.0` هو احتمال أن الأذى ما زال مستمراً. أضف `still * minutes`، ثم `still *= 1 - chance`.', '`still = 1.0` is the chance that the harm is still going on. Add `still * minutes`, and then `still *= 1 - chance`.'), B('في النهاية `still * give_up`.', 'At the end, `still * give_up`.')],
      `def plan(ways, give_up):
    order = sorted(ways, key=lambda name: (ways[name][0] / ways[name][1], name))
    still, total = 1.0, 0
    for name in order:
        minutes, chance = ways[name]
        total += still * minutes
        still *= 1 - chance
    return order, round(total + still * give_up, 1)`),
    D(B('اكتب `story(notes)`. كل ملاحظة `(at, hours, text)`: نص مثل `"2027-01-12 20:31"`، وفرق المكان عن UTC بالساعات (قد يكون 5.5 أو سالباً)، والنص. أعط قائمة `(minutes, text)` مرتبة حسب الوقت الحقيقي، والدقائق من أول ملاحظة. الملاحظة المكررة (الوقت الحقيقي نفسه والنص نفسه) تأتي مرة واحدة. وعند التساوي رتّب بالنص.', 'Write `story(notes)`. Each note is `(at, hours, text)`: a text such as `"2027-01-12 20:31"`, how many hours this place is away from UTC (it may be 5.5, or below zero), and the text. Give a list of `(minutes, text)` in the order of the real time, with the minutes since the first note. A note that is there twice (the same real time and the same text) comes once. If times are equal, sort by the text.'),
      `from datetime import datetime

def story(notes):
    line = sorted((datetime.fromisoformat(at), text) for at, hours, text in notes)
    return [((at - line[0][0]).seconds // 60, text) for at, text in line]`,
      { test: `notes = [("2027-01-12 20:31", 3, "chat"), ("2027-01-12 17:02", 0, "deploy"), ("2027-01-12 17:19", 0, "bell"), ("2027-01-12 20:19", 3, "bell")]
assert story(notes) == [(0, "deploy"), (17, "bell"), (29, "chat")], story(notes)
assert story([("2027-01-13 02:00", 3, "b"), ("2027-01-11 22:30", 0, "a")]) == [(0, "a"), (1470, "b")], "more than a day later"
assert story([("2027-01-12 12:00", 5.5, "x"), ("2027-01-12 01:30", -5, "y")]) == [(0, "x"), (0, "y")]
assert story([]) == []` },
      [B('الوقت الحقيقي: `datetime.fromisoformat(at) - timedelta(hours=hours)`.', 'The real time: `datetime.fromisoformat(at) - timedelta(hours=hours)`.'), B('‏`.seconds` تنسى الأيام. استعمل `total_seconds()`.', '`.seconds` forgets the days. Use `total_seconds()`.')],
      `from datetime import datetime, timedelta

def story(notes):
    line = sorted({(datetime.fromisoformat(at) - timedelta(hours=hours), text) for at, hours, text in notes})
    return [(int((at - line[0][0]).total_seconds() // 60), text) for at, text in line]`),
    D(B('اكتب `gaps(troubles)`. كل عطل قاموس فيه الدقائق `began` و`rang` و`taken` و`stopped`، وقد تكون `rang` هي `None` (عرفنا من العملاء). أعط قاموساً: `"ring"` و`"take"` و`"stop"` وسيط (`median`) المدد الثلاث (بداية→جرس، جرس→عندي، عندي→توقف)، و`"by customers"` عدد ما لم يرن له جرس، و`"work on"` اسم أطول الثلاثة (وعند التساوي الأول بهذا الترتيب). العطل بلا جرس يدخل في `"stop"` فقط. وما لا بيانات له قيمته `None`، ولا يُختار.', 'Write `gaps(troubles)`. Each trouble is a dictionary with the minutes `began`, `rang`, `taken` and `stopped`, and `rang` may be `None` (customers told us). Give a dictionary: `"ring"`, `"take"` and `"stop"` with the `median` of the three times (began→rang, rang→taken, taken→stopped), `"by customers"` with how many had no bell, and `"work on"` with the name of the longest of the three (the first in this order if they are equal). A trouble without a bell counts only for `"stop"`. What has no data is `None`, and is not chosen.'),
      `from statistics import median

def gaps(troubles):
    ring = median(t["rang"] - t["began"] for t in troubles)
    take = median(t["taken"] - t["rang"] for t in troubles)
    stop = median(t["stopped"] - t["taken"] for t in troubles)
    return {"ring": ring, "take": take, "stop": stop, "work on": max(("ring", ring), ("take", take), ("stop", stop), key=lambda p: p[1])[0]}`,
      { test: `def T(began, rang, taken, stopped): return {"began": began, "rang": rang, "taken": taken, "stopped": stopped}
got = gaps([T(2, 17, 38, 52), T(0, 5, 35, 40), T(0, None, 90, 100), T(10, 20, 22, 300)])
assert got == {"ring": 10, "take": 21, "stop": 12.0, "by customers": 1, "work on": "take"}, got
assert gaps([T(0, None, 90, 100)]) == {"ring": None, "take": None, "stop": 10, "by customers": 1, "work on": "stop"}
assert gaps([T(0, 5, 10, 15)])["work on"] == "ring"
assert gaps([]) == {"ring": None, "take": None, "stop": None, "by customers": 0, "work on": None}` },
      [B('دالة صغيرة: `middle = lambda xs: median(xs) if xs else None`.', 'A small function: `middle = lambda xs: median(xs) if xs else None`.'), B('‏`max(known, key=known.get, default=None)` على ما ليس `None`، والأول يفوز عند التساوي.', '`max(known, key=known.get, default=None)` over what is not `None`, and the first wins if they are equal.')],
      `from statistics import median

def gaps(troubles):
    heard = [t for t in troubles if t["rang"] is not None]
    times = {"ring": [t["rang"] - t["began"] for t in heard], "take": [t["taken"] - t["rang"] for t in heard],
             "stop": [t["stopped"] - t["taken"] for t in troubles]}
    answer = {name: median(values) if values else None for name, values in times.items()}
    known = {name: value for name, value in answer.items() if value is not None}
    return answer | {"by customers": len(troubles) - len(heard), "work on": max(known, key=known.get, default=None)}`),
    D(B('اكتب `weak_tasks(text, written)`. كل سطر يبدأ بـ`- ` هو مهمة: `- what | who | date`. أعط قاموساً من `what` إلى قائمة العيوب، للمهام الضعيفة فقط، بهذا الترتيب: `"no owner"` (غائب، أو فارغ، أو `all`، أو فيه `,` أو ` and `)، و`"no date"` (ليس تاريخاً صحيحاً مثل `2027-01-20`)، و`"too late"` (بعد `written` بأكثر من 60 يوماً، وهو `date`)، و`"a wish"` (فيه `careful` أو `remember` أو `try to`، بأي حالة أحرف).', 'Write `weak_tasks(text, written)`. Each line that begins with `- ` is a task: `- what | who | date`. Give a dictionary from `what` to a list of faults, only for the weak tasks, in this order: `"no owner"` (missing, empty, `all`, or with a `,` or ` and ` in it), `"no date"` (not a real date such as `2027-01-20`), `"too late"` (more than 60 days after `written`, which is a `date`), and `"a wish"` (it has `careful`, `remember` or `try to`, in any case of letters).'),
      `from datetime import date

def weak_tasks(text, written):
    weak = {}
    for line in text.splitlines():
        what, who, day = line.removeprefix("- ").split("|")
        if not who:
            weak[what] = ["no owner"]
    return weak`,
      { test: `from datetime import date
text = """# What we change
- A test for each courier | Noor | 2027-01-20
- Be more CAREFUL | Sami
- New fence | Sami and Noor | 2027-02-30
- Rewrite all of it | Huda | 2027-12-01
- Read the page |  | soon
- Remember the keys | all | 2027-01-15
We look again on | the | 2027-02-01"""
got = weak_tasks(text, date(2027, 1, 13))
assert got == {"Be more CAREFUL": ["no date", "a wish"], "New fence": ["no owner", "no date"], "Rewrite all of it": ["too late"],
               "Read the page": ["no owner", "no date"], "Remember the keys": ["no owner", "a wish"]}, got
assert weak_tasks("- x | Omar | 2027-03-14", date(2027, 1, 13)) == {}, "exactly 60 days"
assert weak_tasks("", date(2027, 1, 13)) == {}` },
      [B('‏`what, who, day, *_ = [p.strip() for p in line[2:].split("|")] + ["", ""]` تملأ ما غاب.', '`what, who, day, *_ = [p.strip() for p in line[2:].split("|")] + ["", ""]` fills in what is missing.'), B('‏`date.fromisoformat(day)` ترمي `ValueError` للتاريخ الذي لا يوجد.', '`date.fromisoformat(day)` raises a `ValueError` for a day that does not exist.')],
      `from datetime import date

def weak_tasks(text, written):
    weak = {}
    for line in text.splitlines():
        if not line.startswith("- "):
            continue
        what, who, day, *_ = [part.strip() for part in line[2:].split("|")] + ["", ""]
        faults = []
        if not who or who.lower() == "all" or "," in who or " and " in who:
            faults.append("no owner")
        try:
            if (date.fromisoformat(day) - written).days > 60:
                faults.append("too late")
        except ValueError:
            faults.append("no date")
        if any(wish in what.lower() for wish in ("careful", "remember", "try to")):
            faults.append("a wish")
        if faults:
            weak[what] = faults
    return weak`),
    D(B('اكتب `supported(pins, ends, today, warn=300)`. ‏`pins` قاموس من المشروع إلى نسخة Python مثل `"3.9"` أو `"3.11.4"`. و`ends` قاموس من `"3.11"` إلى `date` نهاية الأمان. أعط قائمة `(project, word)` للمشاريع التي تحتاج إلى عمل: `"ended"` إن مضى اليوم، أو `"unknown"` إن لم تكن النسخة في `ends`، أو `"soon"` إن بقي `warn` يوماً أو أقل. يوم النهاية نفسه `"soon"`. الترتيب: النسخة الأقدم أولاً (و3.9 أقدم من 3.11!)، ثم الاسم.', 'Write `supported(pins, ends, today, warn=300)`. `pins` is a dictionary from a project to its version of Python, such as `"3.9"` or `"3.11.4"`. `ends` is a dictionary from `"3.11"` to the `date` when its security repairs end. Give a list of `(project, word)` for the projects that need work: `"ended"` if the day has passed, `"unknown"` if the version is not in `ends`, or `"soon"` if `warn` days or fewer are left. The last day itself is `"soon"`. The order: the oldest version first (and 3.9 is older than 3.11!), then the name.'),
      `def supported(pins, ends, today, warn=300):
    answer = []
    for project, version in sorted(pins.items(), key=lambda item: item[1]):
        if ends[version] < today:
            answer.append((project, "ended"))
    return answer`,
      { test: `from datetime import date
ends = {"3.9": date(2025, 10, 31), "3.10": date(2026, 10, 1), "3.11": date(2027, 10, 1), "3.14": date(2030, 10, 1)}
pins = {"shop": "3.14", "labels": "3.9.2", "bot": "3.11.4", "old": "3.10", "art": "3.11", "new": "3.19"}
got = supported(pins, ends, date(2027, 1, 12))
assert got == [("labels", "ended"), ("old", "ended"), ("art", "soon"), ("bot", "soon"), ("new", "unknown")], got
assert supported({"a": "3.11"}, ends, date(2027, 10, 1)) == [("a", "soon")] and supported({"a": "3.11"}, ends, date(2027, 10, 2)) == [("a", "ended")]
assert supported({"a": "3.11"}, ends, date(2027, 1, 12), warn=30) == [] and supported({}, ends, date(2027, 1, 12)) == []` },
      [B('‏`tuple(map(int, version.split(".")[:2]))` تعطي `(3, 9)`، وهي تُقارن كأعداد.', '`tuple(map(int, version.split(".")[:2]))` gives `(3, 9)`, and this compares as numbers.'), B('مفتاح `ends` هو أول جزأين فقط: `3.11.4` تصبح `3.11`.', 'The key of `ends` is only the first two parts: `3.11.4` becomes `3.11`.')],
      `def supported(pins, ends, today, warn=300):
    def short(version):
        return tuple(map(int, version.split(".")[:2]))
    answer = []
    for project, version in sorted(pins.items(), key=lambda item: (short(item[1]), item[0])):
        end = ends.get(".".join(map(str, short(version))))
        if end is None:
            answer.append((project, "unknown"))
        elif end < today:
            answer.append((project, "ended"))
        elif (end - today).days <= warn:
            answer.append((project, "soon"))
    return answer`)
  ],
  code: [
    C(B('`orders.md`: صفحة runbook لمن يستيقظ في الثالثة', '`orders.md`: a runbook page for somebody who gets up at three'), `# Orders fail                                  (runbooks/orders.md)

checked: 2027-01-12 by Noor                     <- try it every six months, on a quiet day
Rings when: more than 7% of the orders fail for an hour. Each minute costs about 9 orders.
First of all: write "I have it" into the chat. Nobody there within 10 minutes? Call Huda (the number is in the safe).

## 1. Stop the harm (10 minutes at most)

1. Was something published in the last two hours? \`git log -3 --format="%h %ar %s" origin/main\`
   You see: three lines with their age. Yes: go to step 2. No: go to step 3
2. Go back: \`docker compose pull app && docker compose up -d --no-deps app\`, after setting TAG in .env to the version before
   You see: the old version in the line of the start, and after 2 minutes fewer errors
   If not: set it forward again, and go to step 3
3. Who is hit? \`python ask.py events.jsonl version courier\`
   You see: one group at the top with much more than the others
   One courier only: switch it off, \`python manage.py courier Camel off\`
   All: step 4
4. The bank? Open its status page. Away: \`python manage.py pay later on\` (people order now and pay when it is back)

## 2. Tell people (at once, and then every 30 minutes)

"Since 20:04 some orders with Camel fail. Other couriers work. We write again at 21:00."
Say what does not work, what still works, and when you write again. Do not guess a reason, and do not promise an end.

## 3. After the harm has stopped

- Keep the lines of this evening: \`cp events.jsonl keep/2027-01-12.jsonl\`
- List the orders that were hit, from \`keep/\`, and mark those that were paid
- Write down the times while you still know them, and then sleep. The reason can wait until tomorrow

STOP. Never at night: delete data, change the database by hand, repair the code in a hurry.`, { show: 1 }),
    C(B('`postmortem.md`: صفحة فارغة بأسئلة بلا لوم', '`postmortem.md`: an empty page with questions and without blame'), `# 2027-01-12: orders with Camel failed for 50 minutes

**In two sentences:** for somebody who was not there.
**Who was hit:** how many customers, how many orders, how much money, and has each of them been written to?
**How much of the error budget:** ... of 300

## What happened (one clock for all: Riyadh)

| Time | What | How do we know |
|---|---|---|
| 20:02 | version 5.2 is out | deploy log |
| 20:04 | the first order fails | events |
| 20:19 | the bell rings | bell |

Until it rang: ... min. Until somebody had it: ... min. Until the harm stopped: ... min.

## Why was it possible?

Not "who". Ask of each part: why did it look right to the people who were there?

- Why did it happen? (There is more than one reason. Write at least three)
- Why did no test see it?
- Why did it take so long until we knew?
- Why did it take so long until it stopped?

## What went well, and where were we lucky

Luck is a task for next time.

## What we change

At most five. Each one: what exactly, one person, one date. "Be more careful" is not a change.

| What | Who | Until | Makes it: rarer / seen sooner / over sooner |
|---|---|---|---|
| | | | |

We look at this table again on: ...`, { show: 1 }),
    C(B('`due.py`: ما يجب أن يُفعل قبل أن يؤذي', '`due.py`: what has to be done before it hurts'), `"""due.py: what has to be done before it hurts. It reads due.toml, and needs nothing but Python.

    [[thing]]
    name = "bring back a backup"
    last = 2026-09-20              # done for the last time
    every = 90                     # days

    [[thing]]
    name = "certificate desk.example"
    ends = 2027-02-03
    warn = 30                      # so many days before

Let it run each morning. It ends with 1 if something is late, so that the job turns red."""
import sys, tomllib
from datetime import date, timedelta

def due(things, today):
    """(days left, name), the most urgent one first. A mistake in the file is an error, and not silence."""
    for thing in things:
        name = thing.get("name") or "a thing without a name"
        if ("ends" in thing) == ("every" in thing):
            raise ValueError(f"{name}: write either ends, or last and every")
        end = thing["ends"] if "ends" in thing else thing["last"] + timedelta(days=thing["every"])
        left = (end - today).days
        if left <= thing.get("warn", 7):
            yield left, name

def main(path, today):
    with open(path, "rb") as file:
        things = tomllib.load(file)["thing"]
    found = sorted(due(things, today))
    for left, name in found:
        print(f"{'LATE by ' + str(-left) if left < 0 else 'in ' + str(left)} days: {name}")
    print(f"{len(things)} things watched, {len(found)} to do")
    return int(any(left < 0 for left, _ in found))

if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "due.toml", date.today()))`, { show: 1 })
  ],
  words: [
    W('mitigation', 'إيقاف الأذى قبل معرفة السبب', 'stopping the harm before you know the reason', 'Going back to 5.1 was the mitigation, not the repair.'),
    W('postmortem', 'صفحة بعد العطل: ماذا حدث وماذا نغيّر', 'a page after the trouble: what happened and what we change', 'The postmortem names no one in its reasons.'),
    W('timeline', 'ما حدث مرتباً بالوقت', 'what happened, in the order of time', 'The timeline uses one clock for everybody.'),
    W('game day', 'يوم تمرين نكسر فيه شيئاً عن قصد', 'a day for practice on which we break something on purpose', 'On the last game day nobody could log in.'),
    W('end of life', 'يوم يتوقف فيه إصلاح نسخة من برنامج', 'the day after which a version gets no more repairs', 'Python 3.10 reached its end of life in October 2026.'),
    W('technical debt', 'عمل مؤجل يكلفنا وقتاً كل شهر', 'work that was put off and costs us time each month', 'This technical debt costs four hours a month.')
  ],
  read: [
    R('Google SRE workbook: incident response', 'https://sre.google/workbook/incident-response/', 'أربع قصص حقيقية. اقرأ الأولى: لماذا كان يجب أن يُعلن العطل مبكراً؟', 'Four true stories. Read the first one: why should the trouble have been announced earlier?'),
    R('Python developer guide: status of the versions', 'https://devguide.python.org/versions/', 'الجدول الحقيقي بالتواريخ. ضع العنوان في قائمتك، وانظر إليه كل أكتوبر.', 'The real table with the dates. Put the address into your list, and look at it each October.')
  ],
  challenge: B('نظّم «يوم تمرين» لساعة واحدة على مشروع عندك في بيئة التجربة. اطلب من شخص (أو من وكيل ذكاء اصطناعي) أن يكسر شيئاً واحداً دون أن يقول لك ما هو، ويكتب الوقت. ثم اعمل بالأدوات التي بنيتها هذا الأسبوع وبصفحة runbook وحدها. اكتب الأرقام الثلاثة: حتى عرفت، وحتى بدأت، وحتى توقف الأذى. ثم املأ `postmortem.md`، بثلاثة تغييرات على الأكثر، ونفّذ واحداً منها اليوم.',
        'Hold a “game day” of one hour for a project of yours, in the environment for trials. Ask somebody (or an AI agent) to break one thing without telling you what, and to write down the time. Then work with only the tools that you built this week and your runbook. Write down the three numbers: until you knew, until you began, and until the harm stopped. Then fill in `postmortem.md` with three changes at most, and do one of them today.'),
  quiz: [
    T(B('طريقتان لإيقاف الأذى. بأيهما تبدأ؟ اكتب ما يطبعه الكود.\n\n```python\nways = {"restart": (2, 0.1), "go back": (6, 0.8)}     # minutes, how often it helps\nprint(min(ways, key=lambda name: ways[name][0] / ways[name][1]))\n```', 'Two ways to stop the harm. With which one do you begin? Write what the code prints.\n\n```python\nways = {"restart": (2, 0.1), "go back": (6, 0.8)}     # minutes, how often it helps\nprint(min(ways, key=lambda name: ways[name][0] / ways[name][1]))\n```'), ['go back'], B('‏20 دقيقة لكل نجاح مقابل 7.5. الأسرع ليس الأفضل إن كان نادراً ما ينفع.', '20 minutes for each success, against 7.5. What is quickest is not best if it seldom helps.'), {}, `ways = {"restart": (2, 0.1), "go back": (6, 0.8)}     # minutes, how often it helps
print(min(ways, key=lambda name: ways[name][0] / ways[name][1]))`),
    Q(B('رن الجرس بعد نشر نسخة بربع ساعة، ولا تعرف السبب. ماذا تفعل أولاً؟', 'The bell rang a quarter of an hour after a version was published, and you do not know why. What do you do first?'), [
      B('ترجع إلى النسخة السابقة', 'go back to the version before'),
      B('تقرأ الكود حتى تجد السبب', 'read the code until you find the reason'),
      B('تنتظر لترى هل يختفي', 'wait and see whether it goes away'),
      B('تصلح الكود وتنشر مرة أخرى', 'repair the code and publish again')
    ], B('الرجوع لا يحتاج إلى فهم. والسبب محفوظ في السجل، وينتظرك إلى الصباح.', 'To go back you do not have to understand. The reason is kept in the log, and waits for you until the morning.')),
    T(B('رسالة في المحادثة عند 20:31 بالرياض، وجرس عند 17:19 بتوقيت UTC. أيهما أولاً؟ اكتب ما يطبعه الكود.\n\n```python\nchat = 20 + 31 / 60 - 3        # Riyadh, turned into UTC\nbell = 17 + 19 / 60            # UTC\nprint("chat" if chat < bell else "bell")\n```', 'A message in the chat at 20:31 in Riyadh, and a bell at 17:19 UTC. Which was first? Write what the code prints.\n\n```python\nchat = 20 + 31 / 60 - 3        # Riyadh, turned into UTC\nbell = 17 + 19 / 60            # UTC\nprint("chat" if chat < bell else "bell")\n```'), ['bell'], B('‏17:31 مقابل 17:19. بلا المنطقة الزمنية يبدو أن الجرس سبق بثلاث ساعات.', '17:31 against 17:19. Without the zone it looks as if the bell was three hours earlier.'), {}, `chat = 20 + 31 / 60 - 3        # Riyadh, turned into UTC
bell = 17 + 19 / 60            # UTC
print("chat" if chat < bell else "bell")`),
    Q(B('أطول جزء في العطل كان «حتى قال أحد: عندي». ماذا تغيّر؟', 'The longest part of the trouble was “until somebody said: I have it”. What do you change?'), [
      B('يُكتب من المناوب هذا الأسبوع', 'the page says who is on call'),
      B('يصير النشر أسرع مرتين', 'publishing becomes twice as fast'),
      B('يُشترى خادم أقوى من هذا', 'a stronger server is bought'),
      B('يُضاف عشرون تنبيهاً جديداً', 'twenty new alerts are added')
    ], B('المشكلة بين الناس، لا في الكود. رأى اثنان الجرس، وانتظر كل واحد الآخر.', 'The trouble is between people, and not in the code. Two saw the bell, and each waited for the other.')),
    Q(B('أي هذه تغيير حقيقي بعد العطل؟', 'Which of these is a real change after the trouble?'), [
      B('تجربة تطلب مع كل شركة، نور، 20 يناير', 'a test orders with each courier, Noor, 20 January'),
      B('ينتبه سامي أكثر عند كل نشر في المستقبل', 'Sami takes more care with each version in the future'),
      B('يقرأ الجميع صفحة runbook مرة أخرى قريباً', 'everybody reads the runbook once more, and soon'),
      B('ننظر في أمر التجارب حين يكون عندنا وقت', 'we look at the tests some day when there is time')
    ], B('فيها شيء يمكن أن تراه منتهياً، وشخص واحد، ويوم. وتعمل حين يكون سامي متعباً.', 'There is something that you can see done, one person, and a day. And it works when Sami is tired.')),
    Q(B('لماذا لا تكتب اسم من أخطأ في صفحة postmortem؟', 'Why do you not write the name of the one who made the mistake into a postmortem?'), [
      B('حتى يتكلم الناس في المرة القادمة', 'so that people speak up next time'),
      B('لأن القانون يمنع كتابة الأسماء', 'because the law forbids writing names'),
      B('لأن العملاء يقرؤون الصفحة', 'because customers read the page'),
      B('لأن الخطأ من الحاسوب دائماً', 'because it is always the computer')
    ], B('من يخاف يخفي، فتعرفون متأخرين. والسؤال المفيد: لماذا بدا هذا صحيحاً؟', 'Whoever is afraid hides things, and you know too late. The useful question is why it looked right.')),
    Q(B('ماذا يكتب بعد الأمر في كل خطوة من runbook؟', 'What stands after the command in each step of a runbook?'), [
      B('ماذا سترى إن نجح', 'what you will see if it worked'),
      B('من كتب هذا الأمر ومتى', 'who wrote the command, and when'),
      B('لماذا اخترنا هذه الأداة', 'why we chose this tool'),
      B('كم سطراً في البرنامج', 'how many lines the program has')
    ], B('في الثالثة صباحاً لا تعرف هل الصمت نجاح أم فشل. وبعدها: أين أذهب إن لم أره؟', 'At three in the morning you do not know whether silence is success. And then: where do I go if I do not see it?')),
    T(B('نسخ Python كنصوص. ما أكبرها هنا؟ اكتب ما يطبعه الكود.\n\n```python\nprint(max(["3.9", "3.11", "3.10"]))\n```', 'Versions of Python as text. Which is the largest here? Write what the code prints.\n\n```python\nprint(max(["3.9", "3.11", "3.10"]))\n```'), ['3.9'], B('النص يُقارن حرفاً بحرف، و9 أكبر من 1. حوّلها إلى أعداد: `(3, 9)` أصغر من `(3, 11)`.', 'Text is compared sign by sign, and 9 is larger than 1. Turn them into numbers: `(3, 9)` is smaller than `(3, 11)`.'), {}, `print(max(["3.9", "3.11", "3.10"]))`),
    O(B('ليلة عطل. رتّب:', 'A night of trouble. Put in order what you do.'), [
      B('تقول: عندي، وأنا أقود', 'say: I have it, and I lead'),
      B('توقف الأذى بأسرع طريقة تنفع', 'stop the harm in the quickest way that helps'),
      B('تحفظ السجل قبل أن يُمحى', 'keep the log before it is gone'),
      B('تنام، ثم تبحث عن السبب في النهار', 'sleep, and look for the reason in the daytime'),
      B('تكتبون ما يتغيّر، بشخص ويوم لكل شيء', 'write down what changes, with a person and a day for each')
    ], B('أول كلمة توقف الانتظار بين الناس. والسبب يُبحث عنه برأس مرتاح، والأذى قد انتهى.', 'The first word ends the waiting between people. The reason is found with a rested head, and the harm is over.'))
  ]
};
