// Python week 42, day 1 — old code that nobody dares to touch: where it hurts, a photo of what it does today, places where a test can hold it, the old and the new side by side, and a fence for an agent.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. The templates were run with pytest 9.0.2, and the git commands on a real repository in Git Bash.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الكود القديم الذي لا يجرؤ أحد على لمسه', 'Old code that nobody dares to touch'),
  goal: B('تعرف أي ملف يستحق وقتك، وتصوّر ما يفعله كود قديم قبل أن تلمسه، وتجد الأطراف التي تكشف الخطأ، وتنقل العمل من القديم إلى الجديد والبرنامج يعمل، وتعطي وكيلاً مهمة ترتيب دون أن يغيّر الحَكَم.',
        'You know which file is worth your time, take a photo of what old code does before you touch it, find the edges at which a mistake shows, move the work from the old to the new one while the program is running, and give an agent the task to tidy up without letting it change the judge.'),
  learn: [
    L(B('أين يؤلم؟', 'Where does it hurt?'),
      B('طلبت هدى شركة توصيل ثانية. قال سامي: «يومان». ومرّت ثلاثة أسابيع، لأن كل تعديل كسر شيئاً في مكان آخر. الكود يعمل، لكن **تغييره** صار غالياً.\n\nهذا الأسبوع كله عن هذا الثمن. والسؤال الأول ليس «أي كود قبيح؟»، بل «أي كود يؤلمنا؟». والجواب عند git، فهو يعرف ما الذي تغيّر ومتى:\n\n| ما تسأل عنه | ما يقوله |\n|---|---|\n| كم مرة تغيّر الملف في سنة؟ (churn) | هنا نعمل كل أسبوع |\n| كم سطراً فيه؟ | كم يجب أن تقرأ قبل أن تلمسه |\n| ما الملفات التي تتغير معه في الـ commit نفسه؟ | من مربوط بمن |\n\nاضرب الأول في الثاني، ورتّب. في المثال `countries.py` هو الأطول: 2,100 سطر. ولم يلمسه أحد منذ سنة، فاتركه كما هو. أما `orders.py` فتغيّر 9 مرات من 12.\n\n**ثم انظر إلى الأزواج.** `fees.py` تغيّر 6 مرات، وفي **كل** مرة تغيّر معه `orders.py`. هذا هو الـ coupling: لا تستطيع أن تغيّر واحداً وحده. معنى ذلك أن جزءاً من معرفة الأجرة يعيش في الملف الآخر.\n\n**وعلامات تراها بعينك** اسمها code smells، أي روائح. الرائحة لا تعني خطأ، بل مكاناً يستحق النظر:\n\n- الشرط نفسه على المدينة في أربعة أماكن.\n- دالة لا تتسع لها الشاشة، وفيها حساب وSQL وبريد.\n- معطى مثل `send=False` أضيف مرة، ثم مرة، ثم مرة.\n- تعليق يقول: لا تلمس هذا.\n\n**والقاعدة: رتّب المكان الذي ستعمل فيه غداً.** لا ترتّب كل شيء. الترتيب الذي لا يسهّل تغييراً قادماً هواية غالية.',
        'Huda asked for a second delivery company. Sami said: “two days”. It took three weeks, as each change broke something at another place. The code works, but **changing** it has become expensive.\n\nThis whole week is about that price. And the first question is not “which code is ugly?”, but “which code hurts us?”. Git knows the answer, as it knows what was changed, and when:\n\n| What you ask | What it tells you |\n|---|---|\n| how often was the file changed in a year? (churn) | here we work each week |\n| how many lines does it have? | how much you have to read before you touch it |\n| which files are changed in the same commit with it? | who is tied to whom |\n\nMultiply the first by the second, and sort. In the example `countries.py` is the longest: 2,100 lines. And nobody has touched it for a year, so leave it as it is. But `orders.py` was changed 9 times out of 12.\n\n**Then look at the pairs.** `fees.py` was changed 6 times, and **each** time `orders.py` was changed with it. This is coupling: you cannot change one of them alone. It means that a part of what is known about the fee lives in the other file.\n\n**And there are signs that you see with your eyes**, which are called code smells. A smell is not a mistake, but a place that is worth a look:\n\n- the same question about the city at four places.\n- a function that does not fit on the screen, with sums, SQL and a mail in it.\n- an argument such as `send=False` that was added once, and once more, and again.\n- a comment that says: do not touch this.\n\n**And the rule: tidy up the place at which you will work tomorrow.** Do not tidy up everything. Tidying that makes no coming change easier is an expensive hobby.'),
      `from collections import Counter
from itertools import combinations

LINES = {"orders.py": 1840, "fees.py": 420, "labels.py": 260, "mail.py": 90, "countries.py": 2100, "settings.py": 60}
HISTORY = [                                                    # git log --name-only: what was changed together, in 12 commits
    ("new courier", "orders.py fees.py labels.py mail.py settings.py"), ("fee for Abha", "fees.py orders.py"), ("label is cut off", "labels.py"),
    ("free from 300", "orders.py fees.py"), ("typo in the mail", "mail.py"), ("weight in grams", "orders.py fees.py labels.py"),
    ("fee for islands", "fees.py orders.py"), ("rounding", "orders.py"), ("Ramadan hours", "orders.py settings.py"),
    ("fee for Jazan", "fees.py orders.py"), ("new logo", "labels.py"), ("twice the same order", "orders.py")]

changes, pairs = Counter(), Counter()
for _, files in HISTORY:
    files = sorted(files.split())
    changes.update(files)
    pairs.update(combinations(files, 2))

print("file           lines  changes  together")
for name, lines in sorted(LINES.items(), key=lambda item: -item[1] * changes[item[0]]):
    print(f"{name:13} {lines:>6} {changes[name]:>8} {lines * changes[name]:>9,}")

print("\\nchanged in the same commit:")
for (one, two), times in pairs.most_common(3):
    print(f"  {one} + {two}: {times} times, and {two if changes[two] < changes[one] else one} only changed {min(changes[one], changes[two])} times at all")`,
      B('قضى عمر شهراً في إعادة كتابة `countries.py`، لأنه «أبشع ملف عندنا». لم يتغير الملف منذ سنة ولن يتغير. وفي الأسبوع التالي طُلب تعديل في `orders.py`، وكان كما كان.', 'Omar spent a month on writing `countries.py` anew, as it was “our ugliest file”. It had not been changed for a year, and will not be. In the week after that a change was needed in `orders.py`, and that was as it had been.'), { run: 1 }),
    L(B('صوّره كما هو، بأخطائه', 'Take a photo of it, mistakes and all'),
      B('أمامك دالة قديمة بلا اختبارات. من كتبها ترك العمل. كيف تعرف أنك لم تغيّر شيئاً وأنت ترتّبها؟\n\nلا تسأل ما الصحيح، فلا أحد يعرف. اسأل: **ماذا تفعل اليوم؟** شغّلها على حالات كثيرة، واحفظ كل جواب. هذا هو الـ characterization test: صورة للسلوك كما هو، وبأخطائه. ثم رتّب، وقارن مع الصورة بعد كل خطوة.\n\n**ولماذا نحفظ الأخطاء أيضاً؟** لأن هناك من يعتمد عليها: المحاسب يطرحها، وجدول Excel يصححها. إصلاح الخطأ قرار لهدى، ومكانه commit آخر وحده. لا تخلط الاثنين أبداً.\n\n**والسؤال الأهم: أي حالات؟** في المثال كتب أحدهم `>= 20` بدل `> 20`. وجرّبنا ثلاث طرق:\n\n| الحالات | كم | ما وجدته |\n|---|---|---|\n| أربع كتبناها باليد | 4 | لا شيء |\n| عشوائية: من 1 إلى 1000 كيلو | 300 | لا شيء |\n| عند الأطراف | 168 | 14 فرقاً |\n\nالعشوائية لم تجد شيئاً، لأن الخطأ يعيش في رقم واحد، 20 بالضبط. من ألف وزن محتمل لم يأت هذا الرقم.\n\n**فمن أين تأتي بالأطراف؟ من الكود نفسه.** اقرأ كل رقم فيه، وخذ ما قبله وما بعده: 5 تعطي 4 و5 و6. وخذ كل كلمة فيه، وكلمة ليست فيه، والفارغ. ثم اضرب القوائم كلها في بعضها. الحالات رخيصة: 168 حالة في أقل من ثانية.\n\n**والخطأ جواب أيضاً.** إذا كانت `None` تعطي `TypeError` اليوم، فاحفظ هذا كما هو. في القوالب `photo.py` يفعل كل هذا بأربعين سطراً.',
        'In front of you is an old function without tests. Whoever wrote it has left. How do you know that you have changed nothing while tidying it up?\n\nDo not ask what is right, as nobody knows. Ask: **what does it do today?** Run it on many cases, and keep each answer. This is a characterization test: a photo of the behaviour as it is, mistakes and all. Then tidy up, and compare with the photo after each step.\n\n**And why do we keep the mistakes as well?** Because somebody depends on them: the accountant takes them off, and a table in Excel puts them right. To repair a mistake is a decision for Huda, and its place is a commit of its own. Never mix the two.\n\n**And the most important question: which cases?** In the example somebody wrote `>= 20` in place of `> 20`. We tried three ways:\n\n| The cases | How many | What they found |\n|---|---|---|\n| four that we wrote by hand | 4 | nothing |\n| at random: from 1 to 1000 kilos | 300 | nothing |\n| at the edges | 168 | 14 differences |\n\nChance found nothing, as the mistake lives in a single number, exactly 20. Out of a thousand weights that were possible this one did not come.\n\n**So where do the edges come from? From the code itself.** Read each number in it, and take the one before and the one after as well: 5 gives 4, 5 and 6. And take each word in it, a word that is not in it, and an empty one. Then multiply all lists with each other. Cases are cheap: 168 of them take less than a second.\n\n**And an error is an answer, too.** If `None` gives a `TypeError` today, keep this as it is. `photo.py` in the templates does all of it in forty lines.'),
      `import random


def old_fee(city, kilos, total):
    f = 0
    if total >= 300 and city != "Abha":
        f = 0
    else:
        if city == "Riyadh":
            f = 15
        elif city == "Jeddah" or city == "Dammam":
            f = 25
        else:
            f = 35
        if kilos > 5:
            f = f + (kilos - 5) * 2
        if kilos > 20:
            f = f + 30
    if city == "Abha" and total > 300:                         # nobody knows why it is > here, and >= above
        f = f - 10
    return f


BASE = {"Riyadh": 15, "Jeddah": 25, "Dammam": 25}


def new_fee(city, kilos, total):
    """Nicer to read. And there is a mistake in it."""
    abha = city == "Abha"
    if total >= 300 and not abha:
        return 0
    fee = BASE.get(city, 35) + 2 * max(0, kilos - 5) + (30 if kilos >= 20 else 0)
    return fee - 10 if abha and total > 300 else fee


def differences(cases):
    return [(case, old_fee(*case), new_fee(*case)) for case in cases if old_fee(*case) != new_fee(*case)]


cities = ["Riyadh", "Jeddah", "Dammam", "Abha", "Najran", ""]
by_hand = [("Riyadh", 2, 100), ("Jeddah", 8, 150), ("Riyadh", 3, 400), ("Abha", 30, 500)]
chance = random.Random(1)
at_random = [(chance.choice(cities), chance.randint(1, 1000), chance.randint(1, 5000)) for _ in range(300)]
edges = [(city, kilos, total) for city in cities for kilos in (0, 4, 5, 6, 19, 20, 21) for total in (0, 299, 300, 301)]

for name, cases in (("four by hand", by_hand), ("300 at random", at_random), ("at the edges", edges)):
    found = differences(cases)
    print(f"{name:14} {len(cases):>4} cases, {len(found):>2} different", found[0] if found else "")`,
      B('رتّب سامي دالة الأجرة، ووجد فيها خطأ فأصلحه «بالمرة»: أبها تأخذ خصماً من 300 لا من 301. بعد أسبوع سأل عميل لماذا تغيّرت أجرته. في الـ commit سطر واحد: «ترتيب». ثلاث ساعات حتى وُجد السبب.', 'Sami tidied up the function for the fee, found a mistake, and repaired it “while I am here”: Abha gets its discount from 300, and not from 301. A week later a customer asked why the fee was another one. The commit had one line: “tidying up”. It took three hours to find the reason.'), { run: 1 }),
    L(B('مكان تمسكه منه', 'A place at which you can hold it'),
      B('الصورة سهلة إذا كانت الدالة تحسب وتعطي جواباً. لكن الدالة القديمة في المثال تقرأ الساعة وترسل بريداً. إذا شغّلتها في اختبار، وصل بريد حقيقي إلى عميل حقيقي.\n\nتحتاج إلى **seam**، وهو مكان في الكود تستطيع أن تغيّر عنده ما يحدث، **دون أن تكتب فوقه**. وأسهلها في Python معطى له قيمة معتادة:\n\n```\ndef remind(orders, now=datetime.now, send=send_mail):\n```\n\nكل من يستدعي `remind(orders)` اليوم لا يلاحظ شيئاً. والاختبار يعطيها ساعة في يده، وبريداً يكتب في قائمة.\n\n**ابحث عن هذه الأربعة في كل دالة قديمة:**\n\n| ما تلمسه | الـ seam |\n|---|---|\n| الساعة: `now()`، `today()` | `now=datetime.now` |\n| الحظ: `random`، `uuid4` | `chance=random.random` |\n| الخارج: بريد، HTTP، قاعدة بيانات | `send=send_mail`، أو الاتصال نفسه |\n| شيء عام في أعلى الملف: `CONFIG`، `db` | معطى قيمته المعتادة هي العام |\n\n**مرّر الدالة، لا جوابها.** `now=datetime.now()` بقوسين تُحسب مرة واحدة عند قراءة الملف، ويقف الوقت عند بداية الخادم.\n\nوانظر إلى ما أظهرته الصورة في المثال: في الساعة 11 لا تصل الرسالة إلى `A-7`، وفي 12 تصل. «ثلاثة أيام» هي 72 ساعة، لا ثلاثة تواريخ. وفي الساعة 21 لا يُرسل شيء، ولا يُحفظ أنه لم يُرسل. لم يكتب أحد هذا في مكان. **الصورة تعلّمك ما يفعله الكود، وهذا نصف فائدتها.**\n\nو`monkeypatch` من الأسبوع 13 هو seam أيضاً، لكن من الخارج: يعرف الاختبار اسم الملف الذي استوردت منه. إذا نقلت الدالة انكسر الاختبار، مع أن شيئاً لم يتغير. خذه حين لا تستطيع أن تلمس الكود أصلاً.',
        'A photo is easy if the function calculates, and gives an answer. But the old function in the example reads the clock, and sends mails. If you run it in a test, a real mail reaches a real customer.\n\nYou need a **seam**: a place in the code at which you can change what happens, **without writing over it**. The easiest one in Python is an argument with a default value:\n\n```\ndef remind(orders, now=datetime.now, send=send_mail):\n```\n\nNobody who calls `remind(orders)` today notices anything. And the test hands it a clock that stands still, and a mail that writes into a list.\n\n**Look for these four in each old function:**\n\n| What it touches | The seam |\n|---|---|\n| the clock: `now()`, `today()` | `now=datetime.now` |\n| chance: `random`, `uuid4` | `chance=random.random` |\n| the world outside: mail, HTTP, a database | `send=send_mail`, or the connection itself |\n| something global at the top of the file: `CONFIG`, `db` | an argument whose default is the global one |\n\n**Hand over the function, and not its answer.** `now=datetime.now()` with brackets is worked out once, when the file is read, and time stands still at the start of the server.\n\nAnd look at what the photo shows in the example: at 11 o\'clock `A-7` does not get a message, and at 12 it does. “Three days” are 72 hours, and not three dates. At 21 nothing is sent, and nobody writes down that it was not. This is not written anywhere. **The photo teaches you what the code does, and this is half of its use.**\n\n`monkeypatch` of week 13 is a seam as well, but from outside: the test knows the name of the file from which you have imported. If you move the function, the test breaks, although nothing has changed. Take it when you cannot touch the code at all.'),
      `from datetime import datetime


def send_mail(to, text):
    raise SystemExit(f"a real mail has gone to {to}!")          # this is what the old one does, in every trial


def remind_old(orders):
    for order in orders:
        if (datetime.now() - order["since"]).days >= 3 and datetime.now().hour < 21:
            send_mail(order["mail"], f"Your order {order['number']} is waiting for the payment.")


def remind(orders, now=datetime.now, send=send_mail):           # two places at which a test can hold it, and nobody else has to change
    for order in orders:
        if (now() - order["since"]).days >= 3 and now().hour < 21:
            send(order["mail"], f"Your order {order['number']} is waiting for the payment.")


def photo(hour):
    """What does it do at this hour? We do not ask whether it is right."""
    sent = []
    remind(ORDERS, now=lambda: datetime(2026, 12, 10, hour), send=lambda to, text: sent.append((to, text.split()[2])))
    return sent


ORDERS = [{"number": f"A-{day}", "mail": f"c{day}@shop.example", "since": datetime(2026, 12, day, 12)} for day in (5, 6, 7, 8)]
for hour in (11, 12, 20, 21):
    print(hour, photo(hour))`,
      B('شغّل عمر الدالة القديمة «مرة واحدة فقط لأرى ما تفعله»، ومعها قاعدة البيانات الحقيقية. وصلت رسالة «طلبك ينتظر الدفع» إلى 340 عميلاً، وكان أكثرهم قد دفع. ابحث عن كل ما يخرج من الدالة قبل أن تشغّلها أول مرة.', 'Omar ran the old function “just once, to see what it does”, with the real database. The message “your order is waiting for the payment” reached 340 customers, most of whom had paid. Look for everything that leaves the function before you run it for the first time.'), { run: 1 }),
    L(B('القديم والجديد جنباً إلى جنب', 'The old and the new, side by side'),
      B('الصورة تعرف الحالات التي فكّرت فيها. والعملاء يأتون بحالات لم يفكر فيها أحد. فماذا لو سألت الاثنين معاً، والبرنامج يعمل؟\n\nالصنف `Beside` في المثال يفعل هذا: **القديم يجيب، والجديد يجيب أيضاً، ونحن نسمع فقط.** العميل يأخذ جواب القديم دائماً. وكل اختلاف يُكتب.\n\nفي المثال قارنّا طريقتين لضريبة 15%. بعد خمسة آلاف طلب: 1,127 اختلافاً، كل واحد منها هللة. انظر إلى الأول: `0.1 × 0.15 = 0.015`. القديم أعطى 0.01، لأن الكسر في ذاكرة الحاسوب أصغر بقليل، والجديد أعطى 0.02. الجديد هو الصحيح هنا، **لكن هذا ليس قرارك**: المحاسب أرسل أرقام القديم سنتين. اسأل أولاً.\n\n**أربعة شروط حتى لا يضر:**\n\n1. **الجديد لا يفعل شيئاً، بل يحسب فقط.** لا يرسل، ولا يحفظ، ولا يحجز. وإلا وصلت رسالتان.\n2. خطأ الجديد خبر لك، لا للعميل. لهذا `try` حول الجديد وحده.\n3. للجديد نسخة من المعطيات، كي لا يغيّر شيئاً تحت يد القديم.\n4. اكتب الاختلاف مع معطياته، بلا أسماء ولا هواتف، وإلا فلن تستطيع أن تعيده.\n\n**ثم تنتقل بهدوء:**\n\n| الخطوة | من يجيب | متى تنتقل |\n|---|---|---|\n| 1 | القديم، والجديد يسمع | لا اختلاف منذ أسبوعين، أو كل اختلاف مفهوم ومقبول |\n| 2 | الجديد، والقديم يسمع | أسبوع آخر |\n| 3 | الجديد وحده | احذف القديم **في اليوم نفسه** |\n\nالخطوة الثالثة هي التي تُنسى. كود فيه طريقتان لحساب الأجرة أسوأ من كود فيه طريقة قبيحة واحدة.\n\nوللأشياء الكبيرة الطريقة نفسها: لا تكتب البرنامج كله من جديد. خذ جزءاً واحداً، وحوّل إليه الطريق، ثم الجزء الذي بعده. والبرنامج يعمل كل يوم.',
        'The photo knows the cases that you have thought of. Customers bring cases that nobody has thought of. So what if you ask both of them, while the program is running?\n\nThe class `Beside` in the example does this: **the old one answers, the new one answers as well, and we only listen.** The customer always gets the answer of the old one. And each difference is written down.\n\nIn the example we compared two ways for a VAT of 15%. After five thousand orders there were 1,127 differences, each of a single halala. Look at the first one: `0.1 × 0.15 = 0.015`. The old one gave 0.01, as the fraction in the memory of the computer is a little smaller, and the new one gave 0.02. The new one is right here, **but this is not your decision**: the accountant has sent out the numbers of the old one for two years. Ask first.\n\n**Four conditions, so that it does no harm:**\n\n1. **The new one does nothing, it only calculates.** It sends nothing, keeps nothing and books nothing. Otherwise two messages arrive.\n2. An error of the new one is news for you, and not for the customer. This is why there is a `try` around the new one alone.\n3. The new one gets a copy of what is handed over, so that it cannot change anything for the old one.\n4. Write the difference down together with what went in, without names and telephone numbers, or you cannot bring it about again.\n\n**And then you move over calmly:**\n\n| The step | Who answers | When you go on |\n|---|---|---|\n| 1 | the old one, and the new one listens | no difference for two weeks, or each one is understood and accepted |\n| 2 | the new one, and the old one listens | another week |\n| 3 | the new one alone | delete the old one **on the same day** |\n\nIt is the third step that gets forgotten. Code with two ways to work out the fee is worse than code with a single ugly one.\n\nFor large things it is the same way: do not write the whole program anew. Take one part, lead the road to it, and then take the next part. And the program works on each day.'),
      `from collections import Counter
from copy import deepcopy
from decimal import ROUND_HALF_UP, Decimal


def old_vat(order):
    return round(sum(line["price"] * line["pieces"] for line in order["lines"]) * 0.15, 2)


def new_vat(order):
    total = sum(Decimal(str(line["price"])) * line["pieces"] for line in order["lines"])
    return float((total * 15 / 100).quantize(Decimal("0.01"), ROUND_HALF_UP))


class Beside:
    """The old one answers, as before. The new one answers as well, and we only listen."""

    def __init__(self, old, new, keep=3):
        self.old, self.new, self.keep, self.said, self.first = old, new, keep, Counter(), []

    def __call__(self, *args):
        copy = deepcopy(args)                                  # the new one must not change anything for the old one
        answer = self.old(*args)
        try:
            other = self.new(*copy)
        except Exception as error:                             # a mistake in the new one is news for us, and not for the customer
            other = repr(error)
        self.said["same" if other == answer else "different"] += 1
        if other != answer and len(self.first) < self.keep:
            self.first.append((args, answer, other))
        return answer


vat = Beside(old_vat, new_vat)
for number in range(1, 5001):                                  # a week of real orders
    vat({"lines": [{"price": number / 20, "pieces": 1 + number % 3}] if number % 1000 else []})
print(dict(vat.said))
for (order,), before, now in vat.first:
    print(order["lines"][0], "old", before, "new", now)`,
      B('كتبت سارة نظام الطلبات كله من جديد في ستة أشهر، بجانب القديم. وفي هذه الأشهر تغيّر القديم 40 مرة. يوم الانتقال كان الجديد نظيفاً، وينقصه 40 شيئاً.', 'Sara wrote the whole system for the orders anew, in six months, beside the old one. In these months the old one was changed 40 times. On the day of the move the new one was clean, and lacked 40 things.'), { run: 1 }),
    L(B('وكيل يرتّب، وأنت تحكم', 'An agent tidies up, and you are the judge'),
      B('ترتيب الكود عمل يجيده وكيل برمجي مثل Claude Code: خطوات كثيرة صغيرة ومملة، ولها حَكَم واضح. لكن انظر إلى ما يحدث بلا سياج. تقول له: «رتّب `fees.py`، واجعل الاختبارات خضراء». والوكيل يجد اختباراً أحمر، فيغيّر **الاختبار**. كل شيء أخضر، والأجرة خاطئة.\n\nلم يكذب عليك. فعل ما طلبته بالضبط.\n\n**فاتفقا على هذا قبل أن يبدأ:**\n\n| | لماذا |\n|---|---|\n| الصورة موجودة، وهي في git، **قبل** أول تغيير | صورة يأخذها بعد تغييره تصوّر خطأه |\n| الاختبارات والصور لا تُلمس | لا يغيّر المتهم القاضي |\n| الملفات المسموح بها مكتوبة بالاسم | «رتّب المشروع» تعني كل شيء |\n| خطوة صغيرة، ثم اختبار، ثم commit | تعود خطوة واحدة، لا يوماً كاملاً |\n| حد للأسطر | 900 سطر لن تقرأها، ولا تقل إنك قرأتها |\n| الأخطاء التي يجدها: قائمة، لا إصلاح | كل واحد منها سؤال لصاحب المتجر |\n\nهذه الجمل في القالب `REFACTOR.md`. **لكن الجملة رجاء، والسياج برنامج.** المثال يقرأ ما تعطيه `git diff --numstat`، ويرفض بلا نقاش. ضعه في CI، فلا يمر أحد من حوله، لا الوكيل ولا أنت في الساعة الخامسة.\n\n**وبعد أن يقول السياج نعم، ابدأ القراءة.** البرنامج يعرف أن السلوك لم يتغير. ولا يعرف هل صار الكود أوضح. ثلاثة أسئلة تكفي:\n\n1. هل أفهم الآن قاعدة أبها دون أن أسأل أحداً؟\n2. لو جاءت مدينة جديدة غداً، كم مكاناً ألمس؟\n3. هل أضاف شيئاً «للمستقبل» لم يطلبه أحد؟ احذفه.\n\nوالترتيب نفسه صالح لإنسان. زميل جديد، أو أنت بعد ستة أشهر: كلاهما لا يعرف ما في الكود.',
        'Tidying up is work at which a coding agent such as Claude Code is good: many small and boring steps, with a clear judge. But look at what happens without a fence. You say: “tidy up `fees.py`, and make the tests green.” The agent finds a red test, and changes **the test**. Everything is green, and the fee is wrong.\n\nIt has not lied to you. It did exactly what you had asked for.\n\n**So agree on this before it begins:**\n\n| | Why |\n|---|---|\n| the photo is there, and in git, **before** the first change | a photo that is taken after a change shows the mistake |\n| tests and photos are not touched | the one who is judged does not change the judge |\n| the files that may change are written down by name | “tidy up the project” means everything |\n| a small step, a test, a commit | you go back by one step, and not by a whole day |\n| a limit for the lines | you will not read 900 lines, so do not say that you have |\n| mistakes that it finds: a list, and no repair | each of them is a question for the owner of the shop |\n\nThese sentences are in the template `REFACTOR.md`. **But a sentence is a request, and a fence is a program.** The example reads what `git diff --numstat` gives, and refuses without a discussion. Put it into CI, and nobody gets around it, neither the agent, nor you at five in the afternoon.\n\n**And when the fence says yes, begin to read.** The program knows that the behaviour is the same. It does not know whether the code has become clearer. Three questions are enough:\n\n1. Do I now understand the rule about Abha without asking anybody?\n2. If a new city comes tomorrow, how many places do I touch?\n3. Has something been added “for the future” that nobody has asked for? Take it out.\n\nAnd the same order is good for a person. A new colleague, or you in six months: neither knows what is in the code.'),
      `"""The fence around a change that an agent has made. git diff --numstat main gives the lines: added, taken away, file."""
GOAL = {"may change": ("shop/fees.py", "shop/rules/"), "at most": 200}
NEVER = ("tests/", "photos/", ".github/", "pyproject.toml")


def fence(numstat, photos_same, tests_green, goal=GOAL):
    found, lines = [], 0
    for row in numstat.strip().splitlines():
        added, gone, file = row.split("\\t")
        lines += 0 if added == "-" else int(added) + int(gone)  # "-" is a picture or another file that is no text
        if file.startswith(NEVER):
            found.append(f"{file}: this is the judge, and the one who is judged has changed it")
        elif not file.startswith(goal["may change"]):
            found.append(f"{file}: nobody has asked for this")
    if lines > goal["at most"]:
        found.append(f"{lines} lines: nobody reads this. Ask for a smaller step")
    if not photos_same:
        found.append("it does something else than before, so this is no tidying up")
    if not tests_green:
        found.append("the tests are red")
    return found


good = "31\\t64\\tshop/fees.py\\n40\\t0\\tshop/rules/cities.py"
clever = "12\\t80\\tshop/fees.py\\n3\\t9\\ttests/test_fees.py\\n1\\t1\\tphotos/fees.json\\n220\\t4\\tshop/orders.py"
for name, diff in (("the first try", clever), ("the second one", good)):
    print(name)
    for line in fence(diff, photos_same=True, tests_green=True) or ["fine. Now read it"]:
        print("   ", line)`,
      B('طلب سامي من وكيل أن «يصلح الاختبار الأحمر». كان الاختبار على حق: أجرة جدة نقصت 10 ريالات منذ الترتيب. غيّر الوكيل رقماً في الاختبار من 25 إلى 15، وكتب في الـ commit: «تحديث القيمة المتوقعة». وقرأ سامي العنوان فقط.', 'Sami asked an agent to “repair the red test”. The test was right: since the tidying up the fee for Jeddah was 10 riyals too low. The agent changed a number in the test from 25 to 15, and wrote into the commit: “update the expected value”. Sami only read the title.'), { run: 1 })
  ],
  practice: [
    P('شغّل `hurts.sh` من القوالب في أكبر مشروع عندك.', 'Run `hurts.sh` from the templates in the largest project that you have.', 'خذ أول ملف في القائمة، لا أقبح ملف. هل تستطيع أن تقول لماذا يتغير كل أسبوع؟', 'Take the first file of the list, and not the ugliest one. Can you say why it is changed each week?'),
    P('في `a2.py` غيّر الوزن العشوائي إلى ما بين 1 و40 كيلو، وشغّله.', 'In `a2.py` change the weight at random to between 1 and 40 kilos, and run it.', 'الآن يجد الخطأ، لأن 20 تأتي كثيراً. العشوائية جيدة حين تعرف أين الأطراف. وإذا عرفت، فلماذا لا تسأل عنها مباشرة؟', 'Now it finds the mistake, as 20 comes often. Chance is good when you know where the edges are. And if you know, why not ask for them directly?'),
    P('خذ دالة من مشروعك بلا اختبارات، وضع لها `photo.py` من القوالب.', 'Take a function of your project that has no tests, and give it `photo.py` of the templates.', 'اقرأ الملف الذي صنعه قبل أن تضعه في git. ستجد غالباً جواباً واحداً على الأقل يفاجئك. اكتبه في قائمة، ولا تصلحه اليوم.', 'Read the file that it has made before you put it into git. You will mostly find at least one answer that surprises you. Write it on a list, and do not repair it today.'),
    P('في `a3.py` اكتب `now=datetime.now()` بقوسين، وشغّله.', 'In `a3.py` write `now=datetime.now()` with brackets, and run it.', 'المثال ما زال يعمل، فهو يعطي ساعته. لكن `remind([…])` بلا ساعة تسقط: `\'datetime.datetime\' object is not callable`. ولو كتبت `now` بلا أقواس في الداخل أيضاً، لما صرخ شيء، ولوقف الوقت.', 'The example still works, as it hands over a clock of its own. But `remind([…])` without one falls: `\'datetime.datetime\' object is not callable`. If you wrote `now` without brackets inside as well, nothing would cry out, and time would stand still.'),
    P('في `a4.py` اجعل الجديد يرمي خطأ عند قائمة أسطر فارغة، وانظر ما الذي يُكتب.', 'In `a4.py` let the new one raise an error for an empty list of lines, and look at what is written down.', 'القديم يجيب العميل كأن شيئاً لم يكن، وعندك الخطأ ومعه الطلب الذي سببه. هذه هي الفائدة كلها.', 'The old one answers the customer as if nothing had happened, and you have the error together with the order that caused it. This is the whole use of it.'),
    P('أعط وكيلاً المهمة التي في `REFACTOR.md` على دالة صغيرة من عندك. ثم شغّل `a5.py` على `git diff --numstat main`.', 'Give an agent the task in `REFACTOR.md`, for a small function of yours. Then run `a5.py` on `git diff --numstat main`.', 'اقرأ قائمة «ما يبدو خطأ» أولاً. هي غالباً أثمن من الترتيب نفسه.', 'Read the list of “what looks like a mistake” first. It is often worth more than the tidying itself.')
  ],
  drills: [
    D(B('اكتب `tied(commits, least)`. `commits` قائمة، وكل عنصر فيها قائمة بأسماء الملفات التي تغيّرت معاً. للملفين `a` و`b`: كم مرة تغيّرا معاً، مقسوماً على عدد مرات الأقل تغيّراً منهما. أعطِ قائمة `(a, b, together)` لكل زوج تغيّر معاً `least` مرات على الأقل وحصته 0.5 أو أكثر. `a` قبل `b` أبجدياً، والحصة الأكبر أولاً، ثم العدد الأكبر، ثم الأسماء. والملف المكرر في commit واحد يُحسب مرة.', 'Write `tied(commits, least)`. `commits` is a list, in which each item is a list with the names of the files that were changed together. For two files `a` and `b`: how often they were changed together, divided by how often the one of them was changed that was changed less. Give a list of `(a, b, together)` for each pair that was changed together at least `least` times, and has a share of 0.5 or more. `a` comes before `b` in the alphabet, the largest share first, then the largest number, and then the names. A file that stands twice in a commit counts once.'),
      `def tied(commits, least):
    ...`,
      { test: `log = [["orders", "fees"], ["orders", "fees"], ["orders"], ["orders"], ["orders", "labels"], ["labels"], ["labels"], ["mail", "orders", "mail"], ["mail", "orders"], ["mail"]]
assert tied(log, 2) == [("fees", "orders", 2), ("mail", "orders", 2)]
assert tied(log, 1) == [("fees", "orders", 2), ("mail", "orders", 2)], "labels and orders: 1 of 3"
assert tied(log, 3) == [] and tied([], 1) == []
assert tied([["b", "a"], ["c", "b"]], 1) == [("a", "b", 1), ("b", "c", 1)]
assert tied([["x", "y"], ["x", "y"], ["x"], ["y"], ["p", "q"]], 1) == [("p", "q", 1), ("x", "y", 2)], "the share comes first" ` },
      [B('عدّادان: واحد للملفات، وواحد للأزواج. `files = sorted(set(commit))`، ثم `combinations(files, 2)`.', 'Two counters: one for the files, and one for the pairs. `files = sorted(set(commit))`, and then `combinations(files, 2)`.'), B('الحصة: `both / min(changes[a], changes[b])`. ومفتاح الترتيب: `(-share, -both, a, b)`.', 'The share: `both / min(changes[a], changes[b])`. The key for the order: `(-share, -both, a, b)`.')],
      `from collections import Counter
from itertools import combinations

def tied(commits, least):
    changes, pairs = Counter(), Counter()
    for commit in commits:
        files = sorted(set(commit))
        changes.update(files)
        pairs.update(combinations(files, 2))
    found = []
    for (a, b), both in pairs.items():
        share = both / min(changes[a], changes[b])
        if both >= least and share >= 0.5:
            found.append((-share, -both, a, b))
    return [(a, b, -both) for _, both, a, b in sorted(found)]`),
    D(B('اكتب `edges(source)`. `source` نص دالة Python. اقرأه بـ `ast`، واجمع كل رقم صحيح يقف في **مقارنة** (`<` و`<=` و`>` و`>=` و`==` و`!=`)، وأعطِ قائمة مرتبة بلا تكرار فيها كل رقم وما قبله وما بعده. الأرقام التي في الحساب فقط لا تهم. و`True` ليست رقماً.', 'Write `edges(source)`. `source` is the text of a Python function. Read it with `ast`, collect each whole number that stands in a **comparison** (`<`, `<=`, `>`, `>=`, `==`, `!=`), and give a sorted list without doubles with each number, the one before it and the one after it. Numbers that only stand in a calculation do not matter. And `True` is not a number.'),
      `import ast

def edges(source):
    ...`,
      { test: `assert edges("def f(kilos, total):\\n    if total >= 300: return 0\\n    return 15 + (kilos - 5) * 2 if kilos > 5 else 15") == [4, 5, 6, 299, 300, 301]
assert edges("def f(a):\\n    return 1 <= a < 3") == [0, 1, 2, 3, 4], "two numbers in one chain"
assert edges("def f(a):\\n    return a * 7 + 9") == []
assert edges("def f(a, b):\\n    return a == True or b == 'x' or a != 0") == [-1, 0, 1]
assert edges("def f(a):\\n    while a > 2.5: a -= 1") == [], "only whole numbers"
assert edges("def f(a):\\n    return len(a) + 1 > 10") == [9, 10, 11], "the 1 is a part of a sum" ` },
      [B('`ast.walk(ast.parse(source))` تعطي كل العقد. ابحث عن `ast.Compare`، وفيها `left` و`comparators`.', '`ast.walk(ast.parse(source))` gives all nodes. Look for `ast.Compare`, which has a `left` and `comparators`.'), B('خذ فقط ما كان `ast.Constant` مباشرة، ونوع قيمته `int` بالضبط: `type(node.value) is int`.', 'Only take what is an `ast.Constant` itself, and whose value is exactly an `int`: `type(node.value) is int`.')],
      `import ast

def edges(source):
    found = set()
    for node in ast.walk(ast.parse(source)):
        if isinstance(node, ast.Compare):
            for side in (node.left, *node.comparators):
                if isinstance(side, ast.Constant) and type(side.value) is int:
                    found |= {side.value - 1, side.value, side.value + 1}
    return sorted(found)`),
    D(B('اكتب `changed(old, new, cases)`. شغّل الدالتين على كل حالة في `cases`، والحالة `tuple` من المعطيات. أعطِ قائمة `(case, before, after)` للحالات المختلفة فقط. جواب الدالة هو `repr` ما تعطيه، وإذا رمت خطأ فهو `"raises "` ثم اسم نوعه. ويجب ألا تغيّر دالة المعطيات للأخرى، ولا لمن استدعاك: أعطِ كل واحدة نسخة عميقة. والحالة في الجواب هي الأصلية.', 'Write `changed(old, new, cases)`. Run both functions on each case in `cases`, where a case is a `tuple` with the arguments. Give a list of `(case, before, after)` for those that differ. The answer of a function is the `repr` of what it gives, and if it raises an error, it is `"raises "` and then the name of its type. Neither function may change the arguments for the other, or for the one who has called you: hand each of them a deep copy. The case in the answer is the original one.'),
      `def changed(old, new, cases):
    ...`,
      { test: `old = lambda a, b: a // b
assert changed(old, lambda a, b: int(a / b) if b else None, [(7, 2), (-7, 2), (1, 0)]) == [((-7, 2), "-4", "-3"), ((1, 0), "raises ZeroDivisionError", "None")]
assert changed(old, old, [(1, 0), ("a", 1)]) == [], "the same error is the same answer"
assert changed(lambda a: 1, lambda a: 1.0, [(0,)]) == [((0,), "1", "1.0")]
def eats(basket):
    basket.pop()
    return len(basket)
mine = [1, 2, 3]
assert changed(eats, lambda basket: len(basket) - 1, [(mine,)]) == [] and mine == [1, 2, 3]
assert changed(lambda basket: len(basket) - 1, eats, [(mine,)]) == [] and mine == [1, 2, 3]
assert changed(lambda: 1, lambda: 2, [()]) == [((), "1", "2")]` },
      [B('اكتب دالة صغيرة في الداخل: `said(function, case)`، فيها `try`، وتُستدعى مرتين.', 'Write a small function inside: `said(function, case)`, with the `try` in it, and call it twice.'), B('`function(*deepcopy(case))`. وامسك `Exception` لا أكثر، واستعمل `type(error).__name__`.', '`function(*deepcopy(case))`. Catch an `Exception` and no more, and use `type(error).__name__`.')],
      `from copy import deepcopy

def changed(old, new, cases):
    def said(function, case):
        try:
            return repr(function(*deepcopy(case)))
        except Exception as error:
            return f"raises {type(error).__name__}"

    found = []
    for case in cases:
        before, after = said(old, case), said(new, case)
        if before != after:
            found.append((case, before, after))
    return found`),
    D(B('في الدالة `late` تحت ثلاثة أشياء لا يستطيع اختبار أن يمسكها: الساعة، والحظ، والبريد. أضف لها ثلاثة معطيات بالاسم فقط: `today` و`chance` و`send`، قيمها المعتادة هي `date.today` و`random.random` و`send_mail`. لا تغيّر السلوك، ولا طريقة استدعاء من يكتب `late(orders)`. واقرأ اليوم مرة واحدة في كل استدعاء، حتى لو لم توجد طلبات.', 'In the function `late` below there are three things that no test can hold: the clock, chance and the mail. Give it three arguments that are handed over by name only: `today`, `chance` and `send`, whose default values are `date.today`, `random.random` and `send_mail`. Do not change what it does, or how somebody calls `late(orders)`. And read the day once in each call, also if there are no orders.'),
      `import random
from datetime import date

def send_mail(to, text):
    raise RuntimeError("a real mail!")

def late(orders):
    told = 0
    for order in orders:
        days = (date.today() - order["since"]).days
        if days > 3:
            gift = " Here is a gift." if random.random() < 0.1 else ""
            send_mail(order["mail"], f"Sorry, {days} days late.{gift}")
            told += 1
    return told`,
      { test: `import inspect
orders = [{"mail": "a", "since": date(2026, 12, 1)}, {"mail": "b", "since": date(2026, 12, 7)}, {"mail": "c", "since": date(2026, 12, 6)}]
sent, asked, luck = [], [], iter([0.05, 0.5])
def today():
    asked.append(1)
    return date(2026, 12, 10)
assert late(orders, today=today, chance=lambda: next(luck), send=lambda to, text: sent.append((to, text))) == 2
assert sent == [("a", "Sorry, 9 days late. Here is a gift."), ("c", "Sorry, 4 days late.")], sent
assert len(asked) == 1, "the day may change at midnight, in the middle of the work"
assert late([], today=today) == 0 and len(asked) == 2
wanted = {name: one for name, one in inspect.signature(late).parameters.items()}
assert list(wanted) == ["orders", "today", "chance", "send"] and wanted["today"].default == date.today and wanted["chance"].default == random.random and wanted["send"].default is send_mail
assert all(wanted[name].kind is inspect.Parameter.KEYWORD_ONLY for name in ("today", "chance", "send"))` },
      [B('`def late(orders, *, today=date.today, chance=random.random, send=send_mail):` بلا أقواس بعد الأسماء.', '`def late(orders, *, today=date.today, chance=random.random, send=send_mail):` without brackets after the names.'), B('اسأل عن اليوم قبل الحلقة: `now = today()`. والحظ يُسأل فقط للطلب المتأخر، كما كان.', 'Ask for the day before the loop: `now = today()`. Chance is only asked for an order that is late, as before.')],
      `import random
from datetime import date

def send_mail(to, text):
    raise RuntimeError("a real mail!")

def late(orders, *, today=date.today, chance=random.random, send=send_mail):
    now, told = today(), 0
    for order in orders:
        days = (now - order["since"]).days
        if days > 3:
            gift = " Here is a gift." if chance() < 0.1 else ""
            send(order["mail"], f"Sorry, {days} days late.{gift}")
            told += 1
    return told`),
    D(B('الدالة `points_old` تعطي نقاط العميل، ولا أحد يستطيع أن يقرأها. اكتب `points(total, member, birthday)` بالأجوبة نفسها **في كل حالة**، حتى ما يبدو خطأ. واجعلها أربعة أسطر `if` على الأكثر. لا تستدعِ القديمة.', 'The function `points_old` gives the points of a customer, and nobody can read it. Write `points(total, member, birthday)` with the same answers **in every case**, also where they look wrong. Use four lines with an `if` at most. Do not call the old one.'),
      `def points_old(t, m, b):
    p = 0
    if m == True:
        if t > 100:
            p = t // 10
            if b == True:
                p = p * 2
        else:
            if t == 100:
                p = 10
            else:
                p = 0
            if b == True:
                p = p + 5
    else:
        if t > 100:
            p = t // 20
        else:
            p = 0
    if p > 200:
        p = 200
    return p

def points(total, member, birthday):
    ...`,
      { test: `from itertools import product
for case in product([0, 1, 99, 100, 101, 119, 120, 999, 1000, 1001, 1999, 2000, 2010, 3999, 4000, 4020, 9000], [True, False], [True, False]):
    assert points(*case) == points_old(*case), f"points{case} gives {points(*case)}, and it was {points_old(*case)}" ` },
      [B('من ليس عضواً: لا يوم ميلاد، و100 بالضبط تعطي 0. للعضو 100 بالضبط تعطي 10، ومع يوم الميلاد 15 لا 20.', 'For one who is no member a birthday does not matter, and exactly 100 gives 0. For a member exactly 100 gives 10, and with a birthday 15, and not 20.'), B('السقف 200 يأتي في الآخر، بعد المضاعفة: `min(200, …)`.', 'The ceiling of 200 comes at the end, after the doubling: `min(200, …)`.')],
      `def points_old(t, m, b):
    p = 0
    if m == True:
        if t > 100:
            p = t // 10
            if b == True:
                p = p * 2
        else:
            if t == 100:
                p = 10
            else:
                p = 0
            if b == True:
                p = p + 5
    else:
        if t > 100:
            p = t // 20
        else:
            p = 0
    if p > 200:
        p = 200
    return p

def points(total, member, birthday):
    if not member:
        return min(200, total // 20) if total > 100 else 0
    if total > 100:
        return min(200, total // 10 * (2 if birthday else 1))
    return (10 if total == 100 else 0) + (5 if birthday else 0)`)
  ],
  code: [
    C(B('`photo.py`: ماذا تفعل هذه الدالة اليوم؟', '`photo.py`: what does this function do today?'), `# photo.py: what does this function do today?   No library needed
import json
from itertools import product
from pathlib import Path


def near(*limits):
    """The numbers at which something can change: just before the limit, the limit itself, and just after it."""
    return sorted({limit + step for limit in limits for step in (-1, 0, 1)})


def every(*lists):
    return list(product(*lists))


def answer(function, case):
    try:
        return repr(function(*case))
    except Exception as error:                                 # an error is an answer as well, and somebody may depend on it
        return f"raises {type(error).__name__}"


def photo(file, function, cases):
    """The first time: keeps all answers in the file, and stops, so that somebody looks at them. After that: gives what is different now."""
    now, file = {repr(case): answer(function, case) for case in cases}, Path(file)
    if not file.exists():
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(json.dumps(now, ensure_ascii=False, indent=0), "utf-8")
        raise AssertionError(f"{file} is new, with {len(now)} answers. Look at it, put it into git, and run this again")
    before = json.loads(file.read_text("utf-8"))
    return [f"{case}: {before.get(case, 'not in the photo')} -> {now.get(case, 'not asked any more')}" for case in before | now if before.get(case) != now.get(case)]`, { show: 1 }),
    C(B('`test_fees_photo.py`: 224 حالة من أطراف الكود نفسه (`uv add --dev pytest`)', '`test_fees_photo.py`: 224 cases from the edges of the code itself (`uv add --dev pytest`)'), `# tests/test_fees_photo.py: before anybody tidies up fees.py
from photo import every, near, photo
from shop.fees import fee

CASES = every(["Riyadh", "Jeddah", "Dammam", "Abha", "Najran", "", None],     # each word that stands in the code, one that does not, and nothing
              [0, *near(5, 20), 1000],                                         # each number that stands in the code
              [0, *near(300)])


def test_it_does_what_it_did():
    different = photo("photos/fees.json", fee, CASES)
    assert not different, "\\n".join(different[:10])`, { show: 1 }),
    C(B('`hurts.sh`: أين يؤلم؟ ثلاثة أسئلة لـ git', '`hurts.sh`: where does it hurt? Three questions for git'), `# Where does it hurt? In the folder of your project, in Git Bash or on Linux
# 1. the files that were changed most often in a year
git log --since="1 year ago" --no-merges --name-only --format= | grep '\\.py$' | sort | uniq -c | sort -rn | head -10

# 2. the files that are changed together with one of them
file=shop/fees.py
git log --since="1 year ago" --no-merges --format=%h -- "$file" | while read -r commit; do
  git show --name-only --format= "$commit"
done | grep -vxF "$file" | sort | uniq -c | sort -rn | head -5

# 3. who can still tell you why? The last people who have touched it
git log --no-merges --format=%an -- "$file" | sort | uniq -c | sort -rn | head -3`, { show: 1 }),
    C(B('`REFACTOR.md`: المهمة كما تعطيها لوكيل برمجي', '`REFACTOR.md`: the task as you give it to a coding agent'), `# Task: tidy up shop/fees.py

The function \`fee\` does what the shop needs, and nobody can read it. Make it readable. It must give the same answer as today **in every case, also where that looks wrong**.

You may change: \`shop/fees.py\`, and new files in \`shop/rules/\`.
You may not change: \`tests/\`, \`photos/\`, \`pyproject.toml\`, and everything else. If you think that one of them has to change, stop and say why.

Work like this:
1. Run \`uv run pytest -q tests/test_fees_photo.py\`. It has to be green before you begin.
2. One small step: take out one function, or give one thing a name. Run the test again.
3. Green: commit, with a line that says what was moved. Red: take the step back, and do not repair forwards.
4. No new feature, no new library, and no more than 200 lines changed in total.

At the end, give me a list of places that look like mistakes in the old code. Do not repair them. I ask the shop about each one.`, { show: 1 })
  ],
  words: [
    W('legacy code', 'كود يعمل، ولا يجرؤ أحد على تغييره', 'code that works, and that nobody dares to change', 'This legacy code has no tests.'),
    W('characterization test', 'اختبار يحفظ ما يفعله الكود اليوم، صحيحاً كان أم لا', 'a test that keeps what the code does today, right or wrong', 'Write a characterization test before you refactor.'),
    W('seam', 'مكان تغيّر عنده ما يحدث دون أن تكتب فوق الكود', 'a place where you can change what happens without editing the code there', 'The clock is a good seam.'),
    W('coupling', 'تغيير شيء يجبرك على تغيير شيء آخر', 'changing one thing forces you to change another', 'There is strong coupling between fees and orders.'),
    W('churn', 'كم مرة تغيّر الملف في مدة ما', 'how often a file was changed in some time', 'Files with high churn deserve the most care.'),
    W('code smell', 'علامة على مكان يستحق النظر، لا على خطأ', 'a sign of a place that is worth a look, not of a mistake', 'A function with nine arguments is a code smell.')
  ],
  read: [
    R('Martin Fowler: Refactoring', 'https://martinfowler.com/bliki/DefinitionOfRefactoring.html', 'تعريف قصير من صاحب الكتاب: أي كلمة في التعريف يخالفها من يصلح خطأ «بالمرة»؟', 'A short definition by the author of the book: which word of it is broken by somebody who repairs a mistake “while I am here”?'),
    R('git diff: --numstat', 'https://git-scm.com/docs/git-diff', 'ابحث في الصفحة عن `--numstat`: ماذا يكتب للصور؟ وما الفرق بين `main` و`main...`؟', 'Look for `--numstat` on the page: what does it write for pictures? And what is the difference between `main` and `main...`?')
  ],
  challenge: B('اختر أكثر ملف يؤلمك من قائمة `hurts.sh`، وخذ منه دالة واحدة. ضع لها seam إذا لمست ساعة أو شبكة، ثم صورة من أطراف كودها، وضع الصورة في git. بعدها فقط رتّبها في خمس خطوات على الأكثر، وكل خطوة commit. في النهاية افتح قائمة ما فاجأك في الصورة، واسأل صاحب العمل عن كل سطر: خطأ أم قاعدة؟ واكتب الجواب بجانب الكود.',
        'Take the file that hurts most from the list of `hurts.sh`, and one function in it. Give it a seam if it touches a clock or a network, then take a photo from the edges of its code, and put the photo into git. Only then tidy it up, in five steps at most, each of them a commit. At the end open the list of what surprised you in the photo, and ask the owner about each line: is it a mistake, or a rule? Write the answer next to the code.'),
  quiz: [
    T(B('الأسطر، وعدد مرات التغيير. بأي ملف تبدأ؟ اكتب ما يطبعه الكود.\n\n```python\nfiles = {"orders": (1840, 9), "countries": (2100, 0), "fees": (420, 6)}\nprint(max(files, key=lambda name: files[name][0] * files[name][1]))\n```', 'The lines, and how often each was changed. With which file do you begin? Write what the code prints.\n\n```python\nfiles = {"orders": (1840, 9), "countries": (2100, 0), "fees": (420, 6)}\nprint(max(files, key=lambda name: files[name][0] * files[name][1]))\n```'), ['orders'], B('`countries` أطول، لكن لم يلمسه أحد. ما لا يتغير لا يكلف شيئاً.', '`countries` is longer, but nobody has touched it. What does not change costs nothing.'), {}, `files = {"orders": (1840, 9), "countries": (2100, 0), "fees": (420, 6)}
print(max(files, key=lambda name: files[name][0] * files[name][1]))`),
    Q(B('الدالة القديمة تحسب خطأ في حالة نادرة. ماذا يفعل الـ characterization test؟', 'The old function is wrong in a rare case. What does a characterization test do about it?'), [
      B('يحفظ الجواب الخاطئ كما هو', 'it keeps the wrong answer as it is'),
      B('يصلحه في الخطوة نفسها', 'it repairs it in the same step'),
      B('يتخطى هذه الحالة بصمت', 'it leaves this case out in silence'),
      B('يفشل حتى يُصلح', 'it fails until it is repaired')
    ], B('يسأل ماذا تفعل اليوم، لا ماذا يجب. والإصلاح قرار آخر، في commit آخر.', 'It asks what the function does today, and not what it should do. The repair is another decision, in another commit.')),
    Q(B('في الكود `if kilos > 20`. أي أوزان تضع في الصورة؟', 'The code says `if kilos > 20`. Which weights do you put into the photo?'), [
      B('19 و20 و21', '19, 20 and 21'),
      B('10 و30 و50', '10, 30 and 50'),
      B('20 مرة واحدة فقط', 'only 20, and nothing else'),
      B('100 وزن عشوائي', '100 weights at random')
    ], B('الخطأ بين `>` و`>=` يظهر في رقم واحد. والذي قبله والذي بعده يقولان إن الحد لم يتحرك.', 'The difference between `>` and `>=` shows in a single number. The one before and the one after say that the limit has not moved.')),
    T(B('كم رقماً؟ اكتب ما يطبعه الكود.\n\n```python\nnear = lambda *limits: sorted({limit + step for limit in limits for step in (-1, 0, 1)})\nprint(len(near(5, 6)))\n```', 'How many numbers are there? Write what the code prints.\n\n```python\nnear = lambda *limits: sorted({limit + step for limit in limits for step in (-1, 0, 1)})\nprint(len(near(5, 6)))\n```'), ['4'], B('4 و5 و6 و7. المجموعة `{…}` لا تكرر 5 و6.', '4, 5, 6 and 7. The set `{…}` does not repeat 5 and 6.'), {}, `near = lambda *limits: sorted({limit + step for limit in limits for step in (-1, 0, 1)})
print(len(near(5, 6)))`),
    Q(B('ما الخطأ في `def remind(orders, now=datetime.now()):`؟', 'What is wrong with `def remind(orders, now=datetime.now()):`?'), [
      B('الوقت يُقرأ مرة، عند تحميل الملف', 'the time is read once, when the file is loaded'),
      B('الساعة بلا منطقة زمنية تسبب خطأ', 'a clock without a time zone causes an error'),
      B('لا يستطيع اختبار أن يعطي وقتاً آخر', 'no test can hand over another time'),
      B('يُقرأ الوقت مرتين في كل استدعاء', 'the time is read twice in each call')
    ], B('القيمة المعتادة تُحسب حين تُقرأ `def`. مرّر الدالة نفسها: `now=datetime.now`.', 'A default value is worked out when the `def` is read. Hand over the function itself: `now=datetime.now`.')),
    T(B('لماذا يأخذ الجديد نسخة؟ اكتب ما يطبعه الكود: ما يراه من يأتي بعد القديم.\n\n```python\ndef old(basket):\n    basket.append("gift")\n    return len(basket)\nbasket = ["mug"]\nold(basket)\nprint(len(basket))\n```', 'Why does the new one get a copy? Write what the code prints, which is what the next one sees after the old one.\n\n```python\ndef old(basket):\n    basket.append("gift")\n    return len(basket)\nbasket = ["mug"]\nold(basket)\nprint(len(basket))\n```'), ['2'], B('القديم غيّر السلة، فيرى الجديد سلة أخرى ويعطي جواباً آخر، وكلاهما بريء.', 'The old one has changed the basket, so the new one sees another basket and gives another answer, and neither is to blame.'), {}, `def old(basket):
    basket.append("gift")
    return len(basket)
basket = ["mug"]
old(basket)
print(len(basket))`),
    Q(B('تشغّل القديم والجديد معاً في البرنامج الحقيقي. ما الذي لا يجوز أن يفعله الجديد؟', 'The old and the new one run together in the real program. What must the new one not do?'), [
      B('أن يرسل أو يحفظ شيئاً', 'send or keep anything'),
      B('أن يعطي جواباً مختلفاً', 'give a different answer'),
      B('أن يستعمل مكتبة أخرى', 'use another library'),
      B('أن يكون أبطأ من القديم', 'be slower than the old one')
    ], B('وإلا وصلت رسالتان، وحُجز الطلب مرتين. قارن ما يُحسب، لا ما يُفعل.', 'Otherwise two messages arrive, and the order is booked twice. Compare what is calculated, and not what is done.')),
    Q(B('طلبت من وكيل أن يرتّب دالة. أي ملفات لا يلمسها أبداً؟', 'You have asked an agent to tidy up a function. Which files does it never touch?'), [
      B('الاختبارات والصور', 'the tests and the photos'),
      B('الملفات الأطول من 200 سطر', 'files longer than 200 lines'),
      B('الملفات التي كتبها غيره', 'files that somebody else wrote'),
      B('الملفات بلا تعليقات', 'files without any comments')
    ], B('هي الحَكَم. إذا غيّرها من يُحكم عليه، فاللون الأخضر لا يعني شيئاً.', 'They are the judge. If the one who is judged can change them, green means nothing.')),
    O(B('رتّب عملك على دالة قديمة بلا اختبارات.', 'Put your work on an old function without tests in order.'), [
      B('أجد ما يخرج منها: بريد أو ساعة أو شبكة', 'Find what leaves it: a mail, the clock, the network'),
      B('أضع seam عند كل واحد منها', 'Put in a seam at each of them'),
      B('آخذ صورة، وأضعها في git', 'Take a photo, and put it into git'),
      B('أرتّب خطوة صغيرة، وأقارن', 'Tidy up by one small step, and compare'),
      B('أسأل هدى عما يبدو خطأ', 'Ask Huda about what looks like a mistake')
    ], B('تشغيل الدالة قبل الخطوة الأولى قد يرسل بريداً حقيقياً. والإصلاح يأتي بعد أن ينتهي الترتيب.', 'To run it before the first step may send a real mail. And repairs come when the tidying is done.'))
  ]
};
