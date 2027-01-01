// Python week 48, day 1 — before the first line: what it costs today, measured; one sentence that says what a row is; a promise that is measured on old cases; the smallest part that is worth it; and the cheapest question that could end it.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. tally.py ran here: start, stop, a forgotten stop, a week. The cafes, their messages and all numbers are made up for this course; the page PROJECT.md is to fill in.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قبل أول سطر', 'Before the first line'),
  goal: B('تختار مشروعك بأرقام قستَها لا بما يشتكي منه الناس، وتكتب ما هو الصف الواحد وما هو الوعد، وتختار أصغر جزء ينفع، وتجيب أولاً عن السؤال الذي قد ينهي كل شيء.',
        'You choose your project by numbers that you measured and not by what people complain about, write down what one row is and what you promise, choose the smallest part that helps, and first answer the question that could end it all.'),
  learn: [
    L(B('ما يقوله الناس، وما يقوله الورق', 'What people say, and what the note says'),
      B('هذا آخر أسبوع، وفيه مشروعك أنت. ومعنا مثال واحد طوال الأسبوع: **طلبات المقاهي**. يشتري من متجر هدى ثمانية وثلاثون مقهى، ويطلبون في WhatsApp، وتنقل سارة كل رسالة إلى Excel.\n\nسألت هدى الجميع يوم الأحد: أين يضيع وقتكم؟ ثم طلبت أن توضع ورقة بجانب لوحة المفاتيح، وأن يُكتب فيها كل عمل بدقائقه، أربعة أيام.\n\n```\nhours each week                            said  noted  we could save\nwrite the orders of the cafes into Excel    5.0    7.2       5.4\nlook for a wrong invoice                    0.5    3.3       1.7\nthe report for Huda                         3.0    1.6       1.4\nanswer “where is my order?”                 3.3    1.2       0.7\n```\n\n**قالوا إن سؤال «أين طلبي؟» ثاني أكبر مشكلة، وهو الأصغر.** يزعجهم لأنه يقطع عملهم، لكنه دقيقتان. أما البحث عن فاتورة خاطئة فلم يذكره أحد تقريباً، وهو ثلاث ساعات كل أسبوع.\n\nالناس لا يكذبون. نحن نتذكر ما يزعج، لا ما يأخذ الوقت.\n\n**العمود الأخير هو الذي يختار المشروع.** لا تحسب الوقت كله: يبقى دائماً جزء يفعله إنسان. في الطلبات ربع العمل يبقى، وفي الفواتير نصفه.\n\n**كيف تختار مشروعك؟ أربعة أسئلة:**\n\n1. هل يعيش معه شخص حقيقي، تستطيع أن تجلس بجانبه؟ (وقد يكون أنت.)\n2. هل قستَ ما يكلفه اليوم، أسبوعاً واحداً؟\n3. هل تستطيع أن تنهي شيئاً نافعاً منه في ثلاثة أسابيع؟\n4. هل يحتاج إلى ثلاثة أشياء على الأقل مما تعلمت هذا العام؟\n\nإن لم يكن الجواب الأول «نعم» فاختر غيره. المشروع الذي لا ينتظره أحد لا ينتهي.',
        'This is the last week, and your own project is in it. We take one example through all of it: **the orders of the cafes**. Thirty-eight cafes buy from Huda\'s shop. They order on WhatsApp, and Sara copies each message into Excel.\n\nOn Sunday Huda asked everybody where their time goes. Then she had a sheet of paper put next to each keyboard, and for four days each piece of work was written down with its minutes.\n\n```\nhours each week                            said  noted  we could save\nwrite the orders of the cafes into Excel    5.0    7.2       5.4\nlook for a wrong invoice                    0.5    3.3       1.7\nthe report for Huda                         3.0    1.6       1.4\nanswer “where is my order?”                 3.3    1.2       0.7\n```\n\n**They said that “where is my order?” is the second largest trouble, and it is the smallest.** It annoys them because it breaks into their work, but it takes two minutes. And hardly anybody spoke of looking for a wrong invoice, which is three hours each week.\n\nPeople do not lie. We remember what annoys us, and not what takes time.\n\n**The last column chooses the project.** Do not count all of the time: a part always stays with a person. For the orders a quarter of the work stays, and for the invoices one half.\n\n**How do you choose your project? Four questions:**\n\n1. Does a real person live with it, and can you sit next to them? (It may be you.)\n2. Have you measured what it costs today, for one week?\n3. Can you finish something useful of it in three weeks?\n4. Does it need at least three of the things that you learned this year?\n\nIf the first answer is not “yes”, choose another. A project that nobody waits for does not get finished.'),
      `from statistics import mean

# What people said on Sunday, and what the note beside the keyboard said on Thursday: minutes, each time it was done.
SAID = {"write the orders of the cafes into Excel": (15, 20), "answer “where is my order?”": (40, 5),
        "the report for Huda": (1, 180), "look for a wrong invoice": (2, 15)}          # times a week, minutes each
NOTED = {"write the orders of the cafes into Excel": [6, 7, 5, 9, 6, 8, 6, 7] * 8, "answer “where is my order?”": [2, 1, 2, 3, 2] * 7,
         "the report for Huda": [95], "look for a wrong invoice": [35, 20, 50, 25, 40, 30]}
STAYS = {"write the orders of the cafes into Excel": 0.25, "answer “where is my order?”": 0.4,       # the share that a person still does
         "the report for Huda": 0.1, "look for a wrong invoice": 0.5}

def hours(minutes):
    return minutes / 60

print(f"{'hours each week':42} said  noted  we could save")
for name in sorted(NOTED, key=lambda name: -sum(NOTED[name]) * (1 - STAYS[name])):
    times, each = SAID[name]
    print(f"{name:42} {hours(times * each):4.1f}  {hours(sum(NOTED[name])):5.1f}  {hours(sum(NOTED[name])) * (1 - STAYS[name]):8.1f}")
name = "write the orders of the cafes into Excel"
print(f"\\n{name}: said {SAID[name][0]} times a week, and it was {len(NOTED[name])} times with {mean(NOTED[name]):.1f} minutes")`,
      B('بنى سامي مشروعه حول السؤال الذي يشتكي منه الجميع، وعمل شهرين. فوفّر على الفريق أربعين دقيقة في الأسبوع، ولم يستخدمه أحد بعد شهر.', 'Sami built a project around the question that everybody complained about, and worked for two months. It saved the team forty minutes a week, and a month later nobody used it.'), { run: 1 }),
    L(B('الصف الواحد هو...', 'One row is...'),
      B('«كم طلباً عندنا هذا الأسبوع؟» سؤال سهل. هذه تسع رسائل، وثلاثة أشخاص، وثلاثة أجوبة:\n\n```\nSara, who types them:  8 orders this week\nOmar, who drives:      4 orders this week\nHuda, who is paid:     3 orders this week\n```\n\nلا أحد مخطئ! تعدّ سارة الرسائل، ويعدّ عمر الرحلات، وتعدّ هدى من سيدفع. ولو بدأت الكود الآن لاخترت واحداً منها دون أن تعرف، ثم تقول هدى في آخر يوم: «الرقم غلط».\n\nفاكتب قبل أي كود **جملة واحدة: الصف الواحد هو ___**. هنا: «الصف الواحد هو توصيل واحد: مقهى واحد، ويوم وصول واحد». وبعدها يصير كل سؤال صعب سهلاً:\n\n- «وأضف كيلوين»: الصف نفسه، بكمية أكبر.\n- «ألغِ الطلب»: الصف نفسه، بكمية صفر.\n- طلبان من المقهى نفسه ليومين: صفان.\n\n**ثم صفحة صغيرة للكلمات.** كل كلمة يستخدمها شخصان بمعنيين: طلب، صحيح، متأخر، عميل. معناها عندنا، **وما ليس منها**. الجزء الثاني هو الذي يمنع الخلاف.\n\n**ثم مجموع يراقب الباقي.** اختر رقماً يمكن حسابه من الطرفين بطريقتين مختلفتين:\n\n```\ncontrol total: 34 kg in the messages, 34 kg in the rows: the same\n```\n\nرأيت هذا المجموع في الأسبوع 11. هنا تختاره **قبل** أن تبني، لأنه يقول لك ماذا يجب ألا تفقد. وكل ليلة بعد اليوم يحسبه برنامجك، وحين لا يتساوى الطرفان يتوقف ويقول ذلك.',
        '“How many orders do we have this week?” is an easy question. Here are nine messages, three people, and three answers:\n\n```\nSara, who types them:  8 orders this week\nOmar, who drives:      4 orders this week\nHuda, who is paid:     3 orders this week\n```\n\nNobody is wrong! Sara counts messages, Omar counts trips, and Huda counts who is going to pay. If you began to write code now, you would choose one of them without knowing it, and on the last day Huda says: “this number is wrong”.\n\nSo before any code write **one sentence: one row is ___**. Here: “one row is one delivery: one cafe, one day of arrival”. After that each hard question is easy:\n\n- “And two kilos more”: the same row, with a larger amount.\n- “Cancel it”: the same row, with zero.\n- Two orders of the same cafe for two days: two rows.\n\n**Then a small page of words.** Each word that two people use in two ways: order, right, late, customer. What we mean by it, **and what not**. It is the second part that stops the quarrel.\n\n**Then a total that watches over the rest.** Choose a number that can be worked out from both ends, in two different ways:\n\n```\ncontrol total: 34 kg in the messages, 34 kg in the rows: the same\n```\n\nYou saw such a total in week 11. Here you choose it **before** you build, because it tells you what must not get lost. From then on your program works it out each night, and when the two ends are not the same it stops and says so.'),
      `MESSAGES = [  # day, cafe, what the message was, kilos, when it is to arrive
    ("sun", "Noon Cafe", "order", 6, "mon"), ("sun", "Noon Cafe", "and 2 more", 2, "mon"), ("sun", "Dallah", "order", 10, "tue"),
    ("mon", "Dallah", "cancel", -10, "tue"), ("mon", "Corner", "order", 4, "tue"), ("mon", "Corner", "order", 4, "thu"),
    ("tue", "Noon Cafe", "order", 6, "sun"), ("wed", "Dallah", "order", 12, "sat"), ("wed", "Palm", "question", 0, "")]

print("Sara, who types them: ", sum(what != "question" for _, _, what, _, _ in MESSAGES), "orders this week")
print("Omar, who drives:     ", len({(cafe, to) for _, cafe, _, kilos, to in MESSAGES if to and to not in ("sat", "sun")}), "orders this week")
print("Huda, who is paid:    ", len({cafe for _, cafe, what, _, _ in MESSAGES if what == "order"}), "orders this week")

# The sentence: one row is ONE DELIVERY: one cafe, one day of arrival. More kilos change the row, a cancel makes it zero.
rows = {}
for _, cafe, _, kilos, to in MESSAGES:
    if to:
        rows[cafe, to] = rows.get((cafe, to), 0) + kilos
orders = {key: kilos for key, kilos in rows.items() if kilos > 0}
print("\\none row is one delivery:", len(orders), "orders")
for (cafe, to), kilos in orders.items():
    print(f"   {cafe:10} {to}  {kilos:3} kg")
written = sum(kilos for *_, kilos, _ in MESSAGES)
print(f"control total: {written} kg in the messages, {sum(orders.values())} kg in the rows:", "the same" if written == sum(orders.values()) else "STOP")`,
      B('المجموع المتساوي لا يثبت أن كل صف صحيح: لو ذهب كيلوان من مقهى إلى آخر بقي المجموع كما هو. هو يمسك ما ضاع وما تكرر، والباقي تمسكه تجارب الغد.', 'Equal totals do not prove that each row is right: if two kilos move from one cafe to another, the total stays the same. It catches what was lost and what came twice, and the tests of the next days catch the rest.'), { run: 1 }),
    L(B('الوعد رقم، ويُقاس اليوم', 'A promise is a number, and is measured today'),
      B('«برنامج سريع ودقيق». كيف يعرف شخص غريب أنك انتهيت؟ لا يعرف. ولا أنت.\n\nخذ **أربعين رسالة قديمة**، واقرأها بعينك، واكتب الجواب الصحيح لكل واحدة. هذا عمل ساعتين، وهو أهم ساعتين في المشروع. اسمها المجموعة الذهبية، وعرفتها في الأسبوع 38.\n\nثم افعل ما لا يفعله أحد تقريباً: **قِس العمل كما هو اليوم**، قبل أي برنامج:\n\n```\ntoday, by hand:  92.5% right, nine of ten within 419 seconds\nthe promise:     98.0% right, nine of ten within 45 seconds\n```\n\nثلاث من أربعين خاطئة! كان الجميع يظن أن العمل باليد صحيح دائماً. الآن تعرف كم يجب أن يكون برنامجك جيداً، ولن يقول لك أحد «لكنه يخطئ» بلا رقم.\n\n**ثم فكرة أولى من عشر دقائق، بلا ذكاء اصطناعي:**\n\n```\na first sketch:  80.0% right, nine of ten within 2 seconds\n   and if it always answers: 80% right, 0% are left for Sara\n   and if it asks a person for what it does not understand: 100% right, 20% are left for Sara\n```\n\nانظر إلى آخر سطرين. هو الكود نفسه. في الأول يخمّن حين لا يفهم، وفي الثاني يقول «لا أعرف» ويترك الرسالة لسارة. **الثاني ينفع من اليوم، والأول لا ينفع أبداً.**\n\n**فالوعد الجيد رقمان لا رقم:** كم هو صحيح فيما يجيب عنه، وكم يترك لإنسان. من يعد بالأول فقط يستطيع أن يجيب عن رسالة واحدة ويقول: 100%.\n\n**واكتب كيف تقيس، لا ماذا فقط:** على أي رسائل، وفي أي أسبوعين، ومن يحكم. وإلا تغيّر القياس مع النتيجة.',
        '“A program that is quick and exact.” How does a stranger know that you are done? They do not. And neither do you.\n\nTake **forty old messages**, read them yourself, and write down the right answer for each. This takes two hours, and they are the most important two hours of the project. It is called a golden set, and you know it from week 38.\n\nThen do what hardly anybody does: **measure the work as it is today**, before any program:\n\n```\ntoday, by hand:  92.5% right, nine of ten within 419 seconds\nthe promise:     98.0% right, nine of ten within 45 seconds\n```\n\nThree of forty are wrong! Everybody had thought that work by hand is always right. Now you know how good your program has to be, and nobody will say “but it makes mistakes” without a number.\n\n**Then a first idea of ten minutes, without any AI:**\n\n```\na first sketch:  80.0% right, nine of ten within 2 seconds\n   and if it always answers: 80% right, 0% are left for Sara\n   and if it asks a person for what it does not understand: 100% right, 20% are left for Sara\n```\n\nLook at the last two lines. It is the same code. In the first one it guesses when it does not understand, and in the second it says “I do not know” and leaves the message to Sara. **The second is useful from today on, and the first one never is.**\n\n**So a good promise is two numbers, and not one:** how much is right of what it answers, and how much it leaves to a person. Whoever promises only the first can answer one single message and say: 100%.\n\n**And write down how you measure, and not only what:** on which messages, in which two weeks, and who judges. Otherwise the way of measuring changes along with the result.'),
      `import math

# Forty old messages, read by hand, and for each of them what Sara typed. Nobody has written a program yet!
RIGHT = [(f"m{n}", 2 + n % 7) for n in range(40)]                         # message, kilos
TYPED = [(name, kilos + (1 if name in ("m7", "m19", "m31") else 0), 380 if name == "m12" else 300 + 7 * (int(name[1:]) % 20)) for name, kilos in RIGHT]

def p90(values):
    return sorted(values)[math.ceil(0.9 * len(values)) - 1]

def measure(right, got):
    """(share that is right, the time in which nine of ten were done)"""
    want = dict(right)
    return sum(want[name] == kilos for name, kilos, _ in got) / len(right), p90([seconds for *_, seconds in got])

PROMISE = {"right": 0.98, "seconds": 45}
share, seconds = measure(RIGHT, TYPED)
print(f"today, by hand:  {share:.1%} right, nine of ten within {seconds} seconds")
print(f"the promise:     {PROMISE['right']:.1%} right, nine of ten within {PROMISE['seconds']} seconds")

def first_idea(name, kilos):                                              # a sketch of ten minutes, without any AI
    return name, kilos if int(name[1:]) % 5 else 0, 2                     # every fifth message: not understood
share, seconds = measure(RIGHT, [first_idea(*message) for message in RIGHT])
print(f"a first sketch:  {share:.1%} right, nine of ten within {seconds} seconds")
for asks in (0.0, 0.2):
    print(f"   and if it {'asks a person for what it does not understand' if asks else 'always answers'}: {1 if asks else share:.0%} right, {asks:.0%} are left for Sara")`,
      B('كتبت الأجوبة الصحيحة بعد أن رأيت ما يقوله برنامجك. في كل رسالة غامضة اخترت جوابه. المجموعة الذهبية تُكتب أولاً، ويكتب جزءاً منها شخص آخر.', 'You wrote down the right answers after seeing what your program says. For each unclear message you chose its answer. A golden set is written first, and a part of it by somebody else.'), { run: 1 }),
    L(B('أصغر جزء يستحق', 'The smallest part that is worth it'),
      B('تأتي 255 رسالة في الشهر، وفيها ثمانية أنواع. لو أردت كلها لعملت 126 ساعة قبل أن ينتفع أحد.\n\n```\nbuild in this order        all so far  hours   one more hour brings\nthe same as last week             38%      4    24.0 messages a month\na list with kilos                 67%     14     7.4 messages a month\ncancel                            70%     19     1.6 messages a month\na photo of a list                 82%     44     1.2 messages a month\nchange an order                   88%     58     1.1 messages a month\na voice message                   96%     88     0.7 messages a month\na complaint                       99%    108     0.3 messages a month\ntwo cafes in one message         100%    126     0.2 messages a month\n```\n\n**نوعان من ثمانية هما ثلثا الرسائل، في 14 ساعة.** هذه هي النسخة الأولى. الباقي تفعله سارة كما تفعله اليوم، ولا يخسر أحد شيئاً.\n\nالعمود الأخير يقول متى تتوقف: ساعة واحدة في الصف الأول تأخذ عن سارة 24 رسالة كل شهر، وساعة في آخر صف تأخذ واحدة كل خمسة أشهر.\n\n**لكن هذا ليس حذفاً من القائمة، بل قرار مكتوب.** في الصفحة جزء اسمه «لا نفعل»، وفيه لكل شيء: كم مرة في الشهر، ولماذا ليس الآن. بعد أسبوعين ستقول هدى: «والرسائل الصوتية؟»، وتفتحان الصفحة معاً: 22 في الشهر، و30 ساعة.\n\n**واكتب القرارات بالطريقة نفسها.** كتبت أول سجل قرار في الأسبوع 42. والسطر الذي ينفع بعد سنة هو «**ولماذا ليس الآخر؟**»:\n\n> SQLite على خادم واحد. ولماذا ليس PostgreSQL؟ شيء آخر يحتاج إلى رعاية، وعندنا 250 صفاً في الشهر. ننظر مرة أخرى حين يكتب برنامجان في الوقت نفسه.\n\nبدونه يأتي شخص ذكي بعد سنة، ويبدأ النقاش من أوله. وبه يعرف متى صار القرار قديماً.',
        '255 messages come in a month, and there are eight kinds of them. If you wanted them all, you would work for 126 hours before it helps anybody.\n\n```\nbuild in this order        all so far  hours   one more hour brings\nthe same as last week             38%      4    24.0 messages a month\na list with kilos                 67%     14     7.4 messages a month\ncancel                            70%     19     1.6 messages a month\na photo of a list                 82%     44     1.2 messages a month\nchange an order                   88%     58     1.1 messages a month\na voice message                   96%     88     0.7 messages a month\na complaint                       99%    108     0.3 messages a month\ntwo cafes in one message         100%    126     0.2 messages a month\n```\n\n**Two kinds of eight are two thirds of the messages, in 14 hours.** This is the first version. Sara does the rest just as today, and nobody loses anything.\n\nThe last column says when to stop: an hour in the first row takes 24 messages a month off Sara\'s desk, and an hour in the last row takes one in five months.\n\n**But this is not crossing things off a list. It is a decision that is written down.** The page has a part “we do not do”, and for each thing in it: how many times a month, and why not now. In two weeks Huda will say: “and the voice messages?”, and you open the page together: 22 a month, and 30 hours.\n\n**And write decisions in the same way.** You wrote your first decision record in week 42. And the line that helps a year later is “**and why not the other one?**”:\n\n> SQLite on one server. And why not PostgreSQL? It is one more thing to look after, and we have 250 rows a month. We look again when two programs write at the same time.\n\nWithout it, somebody clever comes along in a year and begins the discussion from the start. With it they know when the decision has become old.'),
      `from itertools import accumulate

KINDS = {  # kind of message: how many in a month, hours to build it, and what goes wrong if it is read wrong
    "the same as last week": (96, 4, "little"), "a list with kilos": (74, 10, "little"), "a photo of a list": (31, 25, "much"),
    "a voice message": (22, 30, "much"), "change an order": (15, 14, "much"), "cancel": (8, 5, "much"),
    "a complaint": (6, 20, "much"), "two cafes in one message": (3, 18, "much")}

total = sum(count for count, *_ in KINDS.values())
order = sorted(KINDS, key=lambda kind: -KINDS[kind][0] / KINDS[kind][1])
done = accumulate(KINDS[kind][0] for kind in order)
spent = accumulate(KINDS[kind][1] for kind in order)
print(f"{'build in this order':26} {'all so far':>10} {'hours':>6}   one more hour brings")
for kind, sofar, hours in zip(order, done, spent):
    print(f"{kind:26} {sofar / total:10.0%} {hours:6}   {KINDS[kind][0] / KINDS[kind][1]:5.1f} messages a month")`,
      B('الترتيب بالعدد وحده يخدع: الإلغاء ثماني رسائل فقط، لكن إلغاءً لم يُقرأ يعني عشرة كيلو في الشاحنة ومقهى غاضباً. اسأل في كل نوع: ماذا لو فُهم خطأ؟ وما خطره كبير يسأل إنساناً.', 'The order by number alone can mislead: there are only eight messages with “cancel”, but one that was not read means ten kilos in the van and an angry cafe. Ask for each kind what happens if it is read wrong. Where the harm is large, it asks a person.'), { run: 1 }),
    L(B('السؤال الذي قد ينهي كل شيء', 'The question that could end it all'),
      B('بماذا تبدأ؟ الأجمل هو الشاشة. تراها هدى، وتفرح، وتعرف كيف تبنيها. وبعد أسبوعين تكتشف أن المحاسب لا يقبل الفواتير.\n\nاكتب كل ما **لا تعرفه**، وبجانبه: كم ساعة تحتاج حتى تعرف؟ وكم مرة من مئة يكون الجواب «لا» وينتهي المشروع؟\n\n```\nbegin with the screen:  24.5 hours on average until we know\nthe best order:         16.4 hours\n   does the accountant accept our invoices?       1 h, ends it  10%, hours for each “no”:     10\n   does WhatsApp let us read the messages?        3 h, ends it  25%, hours for each “no”:     12\n   can a model read these lists well enough?      6 h, ends it  20%, hours for each “no”:     30\n   does the nice screen work on a phone?         16 h, ends it   1%, hours for each “no”:   1600\nall answers are “yes”: 53%. So with 47% this project ends here, in the first week, and that is good news\n```\n\nالقاعدة هي قاعدة ليلة العطل نفسها، معكوسة: **الساعات مقسومة على احتمال «لا»، والأصغر أولاً.** مكالمة من ساعة قبل كود من ستة عشر.\n\n**والنسب تخمين.** لا بأس. حتى لو أخطأت فيها مرتين بقيت الشاشة في الآخر.\n\n**وسطر أخير مهم:** احتمال أن ينتهي المشروع هنا 47%. هذا خبر جيد! انتهى في أسبوع، لا في أربعة أشهر. اكتب ما عرفته في الصفحة، وخذ الفكرة الثانية من القائمة.\n\n**كيف تجيب بسرعة؟**\n\n- سؤال لإنسان: اتصل **اليوم**، ومعك فاتورة واحدة مطبوعة كمثال.\n- سؤال عن خدمة: خمسون سطراً تُرمى بعدها. لا تجارب، ولا ترتيب.\n- سؤال عن نموذج: عشر رسائل من المجموعة الذهبية، بيدك.\n\nوما بُني ليجيب عن سؤال **يُحذف** بعد الجواب. الكود الذي كُتب في ساعة لا يصير أساس المشروع.',
        'With what do you begin? The nicest thing is the screen. Huda sees it and is happy, and you know how to build it. And two weeks later you find out that the accountant does not accept the invoices.\n\nWrite down all that you **do not know**, and next to it: how many hours do you need to find out? And how many times in a hundred is the answer “no”, and the project is over?\n\n```\nbegin with the screen:  24.5 hours on average until we know\nthe best order:         16.4 hours\n   does the accountant accept our invoices?       1 h, ends it  10%, hours for each “no”:     10\n   does WhatsApp let us read the messages?        3 h, ends it  25%, hours for each “no”:     12\n   can a model read these lists well enough?      6 h, ends it  20%, hours for each “no”:     30\n   does the nice screen work on a phone?         16 h, ends it   1%, hours for each “no”:   1600\nall answers are “yes”: 53%. So with 47% this project ends here, in the first week, and that is good news\n```\n\nIt is the rule from the night of the trouble, turned around: **the hours divided by the chance of a “no”, and the smallest first.** A call of one hour comes before sixteen hours of code.\n\n**And the chances are guesses.** That is fine. Even if you are wrong by a factor of two, the screen stays at the end.\n\n**And one more line matters:** the chance that the project ends here is 47%. This is good news! It ended in a week, and not in four months. Write what you have learned into the page, and take the second idea from the list.\n\n**How do you get an answer quickly?**\n\n- A question for a person: call **today**, with one printed invoice as an example.\n- A question about a service: fifty lines that are thrown away afterwards. No tests, no tidying up.\n- A question about a model: ten messages of the golden set, by hand.\n\nAnd what was built to answer a question **is deleted** after the answer. Code that was written in an hour does not become the ground that the project stands on.'),
      `from itertools import permutations

QUESTIONS = {  # what we do not know, hours to find out, and how likely the answer ends the project
    "does WhatsApp let us read the messages?": (3, 0.25), "can a model read these lists well enough?": (6, 0.20),
    "does the accountant accept our invoices?": (1, 0.10), "does the nice screen work on a phone?": (16, 0.01)}

def wasted(order):
    """Hours until we know, on average: we stop at the first “no”."""
    still, hours = 1.0, 0.0
    for question in order:
        long, ends = QUESTIONS[question]
        hours += still * long
        still *= 1 - ends
    return hours

names = list(QUESTIONS)
best = min(permutations(names), key=wasted)
pretty = names[::-1]
print(f"begin with the screen: {wasted(pretty):5.1f} hours on average until we know")
print(f"the best order:        {wasted(best):5.1f} hours")
for question in best:
    long, ends = QUESTIONS[question]
    print(f"   {question:44} {long:3} h, ends it {ends:4.0%}, hours for each “no”: {long / ends:6.0f}")
alive = 1.0
for _, ends in QUESTIONS.values():
    alive *= 1 - ends
print(f"all answers are “yes”: {alive:.0%}. So with {1 - alive:.0%} this project ends here, in the first week, and that is good news")`,
      B('كتب سامي في أول يوم «أسأل المحاسب لاحقاً»، لأنه يخاف من الجواب. هذه علامة جيدة: السؤال الذي تؤجله هو الذي يجب أن تبدأ به.', 'On the first day Sami wrote “ask the accountant later”, out of fear of the answer. This is a good sign to look for: the question that you put off is the one to begin with.'), { run: 1 })
  ],
  practice: [
    P('غيّر `STAYS` للطلبات في `a1.py` إلى 0.8: البرنامج يفهم خُمس الرسائل فقط. هل يبقى أول مشروع؟', 'In `a1.py` change `STAYS` for the orders to 0.8: the program only understands a fifth of the messages. Is it still the first project?', 'لا: يوفر 1.4 ساعة، والفواتير 1.7. نسبة ما يبقى تغيّر الاختيار، فاسأل عنها قبل أن تبدأ.', 'No: it saves 1.4 hours, and the invoices 1.7. How much stays with a person changes the choice, so ask about it before you begin.'),
    P('أضف إلى `MESSAGES` في `a2.py`: طلباً من Palm بثلاثة كيلو ليوم `thu`. ماذا يتغيّر عند كل شخص؟', 'Add to `MESSAGES` in `a2.py`: an order of Palm with three kilos for `thu`. What changes for each person?', 'واحد عند كل شخص، وصف جديد. والمجموع 37 من الطرفين.', 'One more for each of them, and a new row. The total is 37 from both ends.'),
    P('اكتب جملة «الصف الواحد هو...» لثلاثة أشياء: موعد عند طبيب، واشتراك في نادٍ، ودرجة طالب.', 'Write the sentence “one row is...” for three things: a visit to a doctor, a place in a sports club, and the mark of a student.', 'مثلاً: طالب واحد، ومادة واحدة، ومحاولة واحدة. لو نسيت المحاولة أين تذهب الإعادة؟', 'For example: one student, one subject, one try. If you forget the try, where does the second exam go?'),
    P('في `a3.py` اجعل الفكرة الأولى تفشل في كل رسالة ثالثة بدل الخامسة. ما الوعد بالرقمين الآن؟', 'In `a3.py` let the first idea fail at every third message, and not at every fifth. What is the promise in two numbers now?', 'تفهم 65% وتترك 35%. ما زالت تنفع: أكثر من نصف عمل سارة، بلا خطأ.', 'It understands 65% and leaves 35%. It is still useful: more than half of Sara\'s work, without a mistake.'),
    P('في `a5.py` ضع احتمال «لا» للنموذج 50%. ما أول سؤال الآن؟', 'In `a5.py` set the chance of a “no” for the model to 50%. Which question is first now?', 'المحاسب (10)، لكن النموذج (12) يساوي WhatsApp تماماً. حين تتساوى ابدأ بما تستطيع أن تفعله اليوم.', 'The accountant (10), but the model (12) is now equal to WhatsApp. When they are equal, begin with what you can do today.'),
    P('ضع `tally.py` في مجلد، وقِس عملاً واحداً من أعمالك اليوم خمس مرات. قبل أن تنظر، اكتب كم تتوقع.', 'Put `tally.py` into a folder, and measure one piece of your work five times today. Before you look, write down what you expect.', 'الفرق بين الرقمين هو سبب الدرس الأول. وإن كان صغيراً فأنت تعرف عملك جيداً.', 'The difference between the two numbers is the reason for the first lesson. If it is small, you know your work well.')
  ],
  drills: [
    D(B('اكتب `best_project(ideas)`. كل فكرة قاموس فيه `name` و`minutes` (قائمة دقائق أسبوع واحد) و`stays` (من 0 إلى 1) و`hours` (ساعات البناء). احسب كم أسبوعاً يحتاج المشروع حتى يوفّر ما كلّفه. أعط قائمة `(name, weeks)`، والأسابيع مقرّبة إلى الأعلى، والأقل أولاً، ثم الاسم. اترك ما لا يوفر شيئاً.', 'Write `best_project(ideas)`. Each idea is a dictionary with `name`, `minutes` (a list of the minutes of one week), `stays` (from 0 to 1) and `hours` (to build it). Work out after how many weeks the project has saved what it cost. Give a list of `(name, weeks)`, the weeks rounded up, the fewest first, then by name. Leave out what saves nothing.'),
      `def best_project(ideas):
    return sorted((i["name"], round(i["hours"] / (sum(i["minutes"]) / 60))) for i in ideas)`,
      { test: `ideas = [{"name": "orders", "minutes": [7] * 60, "stays": 0.25, "hours": 40}, {"name": "invoice", "minutes": [30, 40, 50], "stays": 0.5, "hours": 10},
         {"name": "chat", "minutes": [], "stays": 0.2, "hours": 5}, {"name": "art", "minutes": [60], "stays": 1, "hours": 1}, {"name": "b", "minutes": [60], "stays": 0, "hours": 8}]
assert best_project(ideas) == [("orders", 8), ("b", 8), ("invoice", 10)] or best_project(ideas) == [("b", 8), ("orders", 8), ("invoice", 10)], best_project(ideas)
assert best_project(ideas)[0] == ("b", 8), "equal weeks: then by name"
assert best_project([{"name": "x", "minutes": [30, 30], "stays": 0.5, "hours": 2}]) == [("x", 4)]
assert best_project([]) == []` },
      [B('الساعات الموفّرة في الأسبوع: `sum(minutes) / 60 * (1 - stays)`.', 'The hours saved in a week: `sum(minutes) / 60 * (1 - stays)`.'), B('‏`math.ceil` للأعلى، ورتّب بـ`(weeks, name)`.', '`math.ceil` rounds up, and sort by `(weeks, name)`.')],
      `import math

def best_project(ideas):
    found = []
    for idea in ideas:
        saved = sum(idea["minutes"]) / 60 * (1 - idea["stays"])
        if saved > 0:
            found.append((math.ceil(round(idea["hours"] / saved, 6)), idea["name"]))
    return [(name, weeks) for weeks, name in sorted(found)]`),
    D(B('اكتب `grain(rows, *fields)`: هل تحدّد هذه الحقول صفاً واحداً؟ ‏`rows` قائمة قواميس. أعط قاموساً: `"ok"`، و`"twice"` قائمة القيم (tuple) التي تأتي أكثر من مرة، بترتيب أول ظهور، و`"missing"` عدد الصفوف التي ينقصها حقل أو قيمته `None` أو نص فارغ. الصف الناقص لا يُقارن بغيره. و`ok` تعني: لا تكرار ولا نقص.', 'Write `grain(rows, *fields)`: do these fields name exactly one row? `rows` is a list of dictionaries. Give a dictionary: `"ok"`, `"twice"`, a list of the values (a tuple) that come more than once, in the order in which they first appeared, and `"missing"`, the number of rows where a field is not there, is `None` or is an empty text. A row with something missing is not compared with others. `ok` means: nothing twice and nothing missing.'),
      `def grain(rows, *fields):
    keys = [tuple(row[f] for f in fields) for row in rows]
    return {"ok": len(keys) == len(set(keys)), "twice": [k for k in set(keys) if keys.count(k) > 1], "missing": 0}`,
      { test: `rows = [{"cafe": "Noon", "to": "mon", "kg": 6}, {"cafe": "Dallah", "to": "tue", "kg": 1}, {"cafe": "Noon", "to": "mon", "kg": 2}, {"cafe": "Noon", "to": "thu", "kg": 2}, {"cafe": "Dallah", "to": "tue", "kg": 1}]
assert grain(rows, "cafe", "to") == {"ok": False, "twice": [("Noon", "mon"), ("Dallah", "tue")], "missing": 0}, grain(rows, "cafe", "to")
assert grain(rows[1:4], "cafe", "to") == {"ok": True, "twice": [], "missing": 0}
assert grain([{"cafe": "", "to": "mon"}, {"cafe": None, "to": "mon"}, {"to": "mon"}, {"cafe": "A", "to": "mon"}], "cafe", "to") == {"ok": False, "twice": [], "missing": 3}
assert grain([{"n": 0}, {"n": 1}], "n")["ok"], "zero is a value, and not missing"
assert grain([], "x") == {"ok": True, "twice": [], "missing": 0}` },
      [B('‏`row.get(f)` تعطي `None` لما هو غائب. والصفر قيمة: قارن مع `(None, "")`.', '`row.get(f)` gives `None` for what is missing. And zero is a value: compare with `(None, "")`.'), B('‏`Counter` يحفظ ترتيب أول ظهور.', 'A `Counter` keeps the order in which things first appeared.')],
      `from collections import Counter

def grain(rows, *fields):
    keys = [tuple(row.get(field) for field in fields) for row in rows]
    whole = [key for key in keys if not any(value is None or value == "" for value in key)]
    twice = [key for key, count in Counter(whole).items() if count > 1]
    missing = len(keys) - len(whole)
    return {"ok": not twice and not missing, "twice": twice, "missing": missing}`),
    D(B('اكتب `two_numbers(right, answers)`. ‏`right` قاموس من الرسالة إلى الجواب الصحيح، و`answers` من الرسالة إلى جواب البرنامج، و`None` تعني «لا أعرف». أعط `(share_right, share_left)`: نسبة الصحيح **بين ما أجاب عنه**، ونسبة ما تركه لإنسان من الكل، كل منهما بثلاث منازل. الرسالة الغائبة عن `answers` تُحسب متروكة، وما ليس في `right` لا يُحسب. إن لم يجب عن شيء فالأول `None`.', 'Write `two_numbers(right, answers)`. `right` is a dictionary from a message to its right answer, and `answers` from a message to what the program said, with `None` for “I do not know”. Give `(share_right, share_left)`: the share that is right **of what it answered**, and the share of all that it left to a person, each with three places. A message that is not in `answers` counts as left, and what is not in `right` does not count. If nothing was answered, the first is `None`.'),
      `def two_numbers(right, answers):
    good = sum(answers[m] == right[m] for m in answers)
    return round(good / len(right), 3), round(sum(a is None for a in answers.values()) / len(right), 3)`,
      { test: `right = {"m1": 6, "m2": 4, "m3": 0, "m4": 9}
assert two_numbers(right, {"m1": 6, "m2": 5, "m3": 0, "m4": None}) == (0.667, 0.25), two_numbers(right, {"m1": 6, "m2": 5, "m3": 0, "m4": None})
assert two_numbers(right, {"m1": 6}) == (1.0, 0.75), "what has no answer is left to a person"
assert two_numbers(right, {"m1": 6, "m2": 4, "m3": 0, "m4": 9, "m9": 1}) == (1.0, 0.0)
assert two_numbers(right, {"m1": None}) == (None, 1.0)` },
      [B('امشِ على `right`، لا على `answers`، واستعمل `answers.get(name)`.', 'Walk over `right`, and not over `answers`, and use `answers.get(name)`.'), B('الجواب 0 جواب حقيقي: افحص بـ`is not None`.', 'An answer of 0 is a real answer: check with `is not None`.')],
      `def two_numbers(right, answers):
    answered = [name for name in right if answers.get(name) is not None]
    left = round(1 - len(answered) / len(right), 3)
    if not answered:
        return None, left
    return round(sum(answers[name] == right[name] for name in answered) / len(answered), 3), left`),
    D(B('اكتب `first_version(kinds, hours)`. ‏`kinds` قاموس من النوع إلى `(count, hours, harm)`، و`harm` هي `"little"` أو `"much"`. خذ الأنواع حسب الرسائل لكل ساعة، الأكثر أولاً (ثم الاسم)، ما دام في الميزانية `hours` مكان. ما لا يتسع له المكان يُترك ويُجرَّب ما بعده. أعط `(build, ask, covered)`: أسماء ما يُبنى بالترتيب، وأسماء ما ضرره `much` من بينها (يسأل إنساناً)، ونسبة الرسائل التي يغطيها البناء كنص مثل `"67%"`.', 'Write `first_version(kinds, hours)`. `kinds` is a dictionary from a kind to `(count, hours, harm)`, where `harm` is `"little"` or `"much"`. Take the kinds by messages for each hour, the most first (then by name), as long as there is room in the budget `hours`. What does not fit is left out, and the next one is tried. Give `(build, ask, covered)`: the names to build in order, the names among them whose harm is `much` (they ask a person), and the share of messages that are covered, as a text such as `"67%"`.'),
      `def first_version(kinds, hours):
    build = []
    for name in sorted(kinds, key=lambda n: -kinds[n][0]):
        if kinds[name][1] > hours:
            break
        hours -= kinds[name][1]
        build.append(name)
    return build`,
      { test: `kinds = {"again": (96, 4, "little"), "list": (74, 10, "little"), "photo": (31, 25, "much"), "cancel": (8, 5, "much"), "voice": (22, 30, "much")}
assert first_version(kinds, 20) == (["again", "list", "cancel"], ["cancel"], "77%"), first_version(kinds, 20)
assert first_version(kinds, 12) == (["again", "cancel"], ["cancel"], "45%"), "the list does not fit, and what comes after it does"
assert first_version(kinds, 3) == ([], [], "0%")
assert first_version({"b": (10, 5, "little"), "a": (4, 2, "much")}, 7) == (["a", "b"], ["a"], "100%"), "equal: by name"
assert first_version({}, 9) == ([], [], "0%")` },
      [B('رتّب بـ`(-count / hours, name)`، واستعمل `continue` لا `break`.', 'Sort by `(-count / hours, name)`, and use `continue` in place of `break`.'), B('‏`f"{share:.0%}"`، واحذر من القسمة على صفر.', '`f"{share:.0%}"`, and take care not to divide by zero.')],
      `def first_version(kinds, hours):
    build = []
    for name in sorted(kinds, key=lambda name: (-kinds[name][0] / kinds[name][1], name)):
        if kinds[name][1] <= hours:
            hours -= kinds[name][1]
            build.append(name)
    total = sum(count for count, *_ in kinds.values())
    covered = sum(kinds[name][0] for name in build) / total if total else 0
    return build, [name for name in build if kinds[name][2] == "much"], f"{covered:.0%}"`),
    D(B('اكتب `ask_first(questions)`. ‏`questions` قاموس من السؤال إلى `(hours, chance)`، و`chance` احتمال أن ينهي الجواب المشروع (قد تكون صفراً). رتّبها حسب `hours / chance`، الأصغر أولاً، وما احتماله صفر في الآخر، وعند التساوي حسب الساعات ثم الاسم. أعط `(order, hours, alive)`: الترتيب، ومتوسط الساعات حتى تعرف (تتوقف عند أول «لا») بمنزلة واحدة، واحتمال أن يبقى المشروع بمنزلتين.', 'Write `ask_first(questions)`. `questions` is a dictionary from a question to `(hours, chance)`, where `chance` is how likely the answer ends the project (it may be zero). Sort by `hours / chance`, the smallest first, with a chance of zero at the end, and if they are equal by the hours and then the name. Give `(order, hours, alive)`: the order, the mean number of hours until you know (you stop at the first “no”) with one place, and the chance that the project lives on, with two places.'),
      `def ask_first(questions):
    order = sorted(questions, key=lambda q: questions[q][0])
    return order, sum(hours for hours, _ in questions.values()), 1 - sum(chance for _, chance in questions.values())`,
      { test: `questions = {"screen": (16, 0.01), "whatsapp": (3, 0.25), "model": (6, 0.2), "accountant": (1, 0.1), "colour": (2, 0)}
got = ask_first(questions)
assert got == (["accountant", "whatsapp", "model", "screen", "colour"], 17.5, 0.53), got
assert ask_first({"b": (2, 0.5), "a": (4, 1.0)}) == (["b", "a"], 4.0, 0.0), "equal: the shorter one first"
assert ask_first({}) == ([], 0.0, 1.0)` },
      [B('لمفتاح الترتيب: `hours / chance if chance else math.inf`.', 'For the sort key: `hours / chance if chance else math.inf`.'), B('‏`alive = 1.0`، ثم `total += alive * hours` و`alive *= 1 - chance`.', '`alive = 1.0`, then `total += alive * hours` and `alive *= 1 - chance`.')],
      `import math

def ask_first(questions):
    def key(name):
        hours, chance = questions[name]
        return (hours / chance if chance else math.inf, hours, name)
    order = sorted(questions, key=key)
    alive, total = 1.0, 0.0
    for name in order:
        hours, chance = questions[name]
        total += alive * hours
        alive *= 1 - chance
    return order, round(total, 1), round(alive, 2)`)
  ],
  code: [
    C(B('`PROJECT.md`: صفحة واحدة، قبل أول سطر كود', '`PROJECT.md`: one page, before the first line of code'), `# The orders of the cafes

**The trouble, in numbers.** 64 times a week somebody types a message of WhatsApp into Excel. It takes 6.8 minutes,
and 3 of 40 are wrong. (Noted from … to …, see \`tally.csv\`. Not guessed.)

**One row is** one delivery: one cafe, one day of arrival.

| The word | What we mean by it | And what not |
|---|---|---|
| order | a delivery with more than 0 kilos | a question, a cancelled one |
| right | cafe, day and each kilo are as in the message | “nearly” |

**The control total.** The kilos of all messages = the kilos of all rows, each evening.

**We have done it when** (on the 40 old messages in \`golden/\`, and on two weeks beside the old way)
- 98% are right, and what is not understood goes to Sara and is not guessed
- nine of ten are ready within 45 seconds

**We do not do** voice messages, complaints, payment. For each one: how many a month, and why not now.

**What could end it, the cheapest question first**
1. Does the accountant accept our invoices? (1 h) …
2. Does WhatsApp let us read the messages? (3 h) …
3. Can a model read these lists well enough? (6 h) …

**What we have decided**
| When | What | And why not the other one | We look again when |
|---|---|---|---|
| … | SQLite on one server | PostgreSQL: one more thing to look after, and we have 250 rows a month | two programs write at once |`, { show: 1 }),
    C(B('`tally.py`: كم يأخذ العمل حقاً؟ أسبوع واحد', '`tally.py`: how long does the work really take? One week'), `"""tally.py: how long does it really take? One line for each time, for one week, before you write any program.

    uv run python tally.py start orders      you begin
    uv run python tally.py stop              you are done
    uv run python tally.py stop wrong        you are done, and something went wrong
    uv run python tally.py week              what it was
"""
import csv, pathlib, sys
from collections import defaultdict
from datetime import datetime
from statistics import median

FILE = pathlib.Path("tally.csv")
LONGEST = 120                                     # minutes: longer than this, and you have forgotten to stop

def read():
    if not FILE.exists():
        return []
    with FILE.open(newline="", encoding="utf-8") as file:
        return [row for row in csv.reader(file) if row]

def add(*row):
    with FILE.open("a", newline="", encoding="utf-8") as file:
        csv.writer(file).writerow([datetime.now().astimezone().isoformat(timespec="seconds"), *row])

def times(rows):
    """Gives (what, minutes, note) for each time, and a list of what was never stopped."""
    done, lost, begun = [], [], None
    for at, kind, text in rows:
        if kind == "start":
            lost += [begun[1]] if begun else []
            begun = datetime.fromisoformat(at), text
        elif begun:
            minutes = (datetime.fromisoformat(at) - begun[0]).total_seconds() / 60
            if minutes <= LONGEST:
                done.append((begun[1], minutes, text))
            else:
                lost.append(begun[1])
            begun = None
    return done, lost

def main(words):
    match words:
        case ["start", what]:
            add("start", what)
        case ["stop", *note]:
            if not (rows := read()) or rows[-1][1] != "start":
                sys.exit("nothing was begun")
            add("stop", " ".join(note))
        case ["week"]:
            done, lost = times(read())
            groups = defaultdict(list)
            for what, minutes, note in done:
                groups[what].append((minutes, note))
            for what, each in sorted(groups.items(), key=lambda pair: -sum(m for m, _ in pair[1])):
                minutes = [m for m, _ in each]
                print(f"{what:20} {len(each):4} times  {sum(minutes) / 60:5.1f} hours  half of them under {median(minutes):.0f} minutes"
                      f"  {sum(bool(note) for _, note in each)} with a note")
            if lost:
                print(f"not counted, never stopped: {', '.join(lost)}")
        case _:
            sys.exit(__doc__)

if __name__ == "__main__":
    main(sys.argv[1:])`, { show: 1 })
  ],
  words: [
    W('capstone', 'مشروع أخير يجمع ما تعلمته', 'a last project that brings together what you learned', 'Her capstone reads the orders of 38 cafes.'),
    W('success metric', 'رقم يقول هل نجحنا', 'a number that says whether it worked', 'The success metric was chosen before the first line.'),
    W('non-goal', 'شيء قررنا ألا نفعله', 'something that we decided not to do', 'Voice messages are a non-goal for now.'),
    W('definition sheet', 'صفحة تقول ماذا تعني كل كلمة عندنا', 'a page that says what each word means to us', '“Late” is on the definition sheet.'),
    W('minimum viable product', 'أصغر نسخة تنفع شخصاً حقيقياً', 'the smallest version that helps a real person', 'Two kinds of messages are the minimum viable product.'),
    W('assumption', 'شيء تظنه صحيحاً ولم تفحصه', 'something that you take for true and have not checked', 'Write down each assumption, and test the cheapest first.')
  ],
  read: [
    R('Architectural Decision Records', 'https://adr.github.io/', 'اقرأ أول صفحة فقط، ثم اكتب قراراً واحداً لمشروعك، ومعه «ولماذا ليس الآخر».', 'Read only the first page, and then write one decision for your project, with “and why not the other one”.'),
    R('Shape Up: set boundaries', 'https://basecamp.com/shapeup/1.2-chapter-03', 'فصل قصير: اسأل كم يستحق هذا من الوقت، قبل أن تسأل كم يحتاج.', 'A short chapter: ask how much time it is worth before you ask how much it needs.')
  ],
  challenge: B('املأ `PROJECT.md` لمشروعك أنت، في صفحة واحدة. قِس العمل كما هو اليوم خمس مرات على الأقل. اكتب جملة «الصف الواحد هو...»، وعشر حالات قديمة بأجوبتها، وثلاثة أشياء لا تفعلها، وثلاثة أسئلة قد تنهي المشروع. ثم أجب عن أرخصها **اليوم**. وأعط الصفحة لشخص لا يعرف المشروع: هل يستطيع أن يقول لك متى تكون قد انتهيت؟',
        'Fill in `PROJECT.md` for your own project, on one page. Measure the work as it is today, at least five times. Write the sentence “one row is...”, ten old cases with their answers, three things that you do not do, and three questions that could end the project. Then answer the cheapest of them **today**. And give the page to somebody who does not know the project: can they tell you when you are done?'),
  quiz: [
    Q(B('يقول الفريق إن سؤال «أين طلبي؟» يأكل يومهم. ما أول شيء تفعله؟', 'The team says that “where is my order?” eats up their day. What do you do first?'), [
      B('تكتبون الدقائق أسبوعاً واحداً', 'you note the minutes for one week'),
      B('تبني برنامجاً يجيب عن السؤال', 'you build a program that answers it'),
      B('تسأل كل واحد مرة ثانية غداً', 'you ask each of them again tomorrow'),
      B('تختار ما يشتكي منه أكثر الناس', 'you take what most people complain about')
    ], B('نتذكر ما يقطع عملنا، لا ما يأخذ وقتنا. في القصة كان هذا السؤال أصغر الأربعة.', 'We remember what breaks into our work, and not what takes our time. In the story this was the smallest of the four.')),
    T(B('كم ساعة في الأسبوع يوفر المشروع؟ اكتب ما يطبعه الكود.\n\n```python\nnoted = [7, 6, 8, 7] * 10          # minutes, 40 times in a week\nstays = 0.5                       # the part that a person still does\nprint(round(sum(noted) / 60 * (1 - stays), 1))\n```', 'How many hours a week does the project save? Write what the code prints.\n\n```python\nnoted = [7, 6, 8, 7] * 10          # minutes, 40 times in a week\nstays = 0.5                       # the part that a person still does\nprint(round(sum(noted) / 60 * (1 - stays), 1))\n```'), ['2.3'], B('‏280 دقيقة هي 4.7 ساعات، ويبقى نصفها عند إنسان. من يعد بالرقم الكامل يخيّب الجميع.', '280 minutes are 4.7 hours, and half of them stay with a person. Whoever promises the full number lets everybody down.'), {}, `noted = [7, 6, 8, 7] * 10          # minutes, 40 times in a week
stays = 0.5                       # the part that a person still does
print(round(sum(noted) / 60 * (1 - stays), 1))`),
    T(B('الصف الواحد: مقهى ويوم وصول. كم صفاً؟ اكتب ما يطبعه الكود.\n\n```python\nrows = [("Noon", "mon"), ("Noon", "thu"), ("Dallah", "mon"), ("Noon", "mon")]\nprint(len(set(rows)))\n```', 'One row is one cafe and one day of arrival. How many rows? Write what the code prints.\n\n```python\nrows = [("Noon", "mon"), ("Noon", "thu"), ("Dallah", "mon"), ("Noon", "mon")]\nprint(len(set(rows)))\n```'), ['3'], B('الرسالة الأخيرة تغيّر صفاً موجوداً، ولا تصنع صفاً جديداً.', 'The last message changes a row that is there, and does not make a new one.'), {}, `rows = [("Noon", "mon"), ("Noon", "thu"), ("Dallah", "mon"), ("Noon", "mon")]
print(len(set(rows)))`),
    Q(B('ثلاثة أشخاص يعدّون الطلبات، وكل واحد عنده رقم مختلف. ما السبب الأكثر احتمالاً؟', 'Three people count the orders, and each has another number. What is the most likely reason?'), [
      B('لا جملة تقول ما هو الصف الواحد', 'no sentence says what one row is'),
      B('أحدهم لا يعرف Excel جيداً', 'one of them is not good with Excel'),
      B('الملف عند أحدهم قديم جداً', 'one of them has a very old file'),
      B('البرنامج يعدّ بعض الصفوف مرتين', 'the program counts some rows twice')
    ], B('كل واحد يعدّ شيئاً حقيقياً: رسائل، ورحلات، ومن يدفع. الجملة تختار واحداً قبل أن يختاره الكود.', 'Each of them counts something real: messages, trips, and who pays. The sentence chooses one before the code does.')),
    T(B('ترك البرنامج 40 رسالة لسارة. كم كان صحيحاً مما أجاب عنه؟ اكتب ما يطبعه الكود.\n\n```python\nright, wrong, left = 57, 3, 40     # of 100 messages\nprint(f"{right / (right + wrong):.0%}")\n```', 'The program left 40 messages to Sara. How much was right of what it answered? Write what the code prints.\n\n```python\nright, wrong, left = 57, 3, 40     # of 100 messages\nprint(f"{right / (right + wrong):.0%}")\n```'), ['95%'], B('والرقم الثاني في الوعد هو 40%. واحد بلا الآخر يخفي نصف القصة.', 'And the second number of the promise is 40%. One without the other hides half of the story.'), {}, `right, wrong, left = 57, 3, 40     # of 100 messages
print(f"{right / (right + wrong):.0%}")`),
    Q(B('متى تكتب الأجوبة الصحيحة للمجموعة الذهبية؟', 'When do you write down the right answers of the golden set?'), [
      B('قبل أن ترى جواب برنامجك', 'before you see what your program says'),
      B('بعد أن ينجح البرنامج مرة', 'after the program has worked once'),
      B('حين تطلبها هدى في النهاية', 'when Huda asks for them at the end'),
      B('كل مرة يتغيّر فيها الكود', 'once more, each time the code has changed')
    ], B('بعد أن ترى الجواب تميل إليه في كل حالة غامضة، فيقيس البرنامج نفسه.', 'Once you have seen the answer you lean towards it in each unclear case, and the program measures itself.')),
    Q(B('أي سطر يجعل سجل القرار نافعاً بعد سنة؟', 'Which line makes a decision record useful a year later?'), [
      B('لماذا ليس الخيار الآخر، ومتى نعيد النظر', 'why not the other one, and when we look again'),
      B('اسم من كتب القرار، ومن وافق عليه، وتاريخ اليوم', 'the name of the writer, with a full mail address'),
      B('عدد الساعات التي أخذها النقاش', 'how many hours the discussion took'),
      B('شرح كامل لطريقة عمل الأداة', 'a full explanation of how the tool works')
    ], B('بدونه يعيد كل قادم جديد النقاش نفسه. ومعه يعرف متى تغيّر السبب.', 'Without it each new person has the same discussion again. With it they know when the reason has changed.')),
    Q(B('عندك أربعة أسئلة قد تنهي المشروع. بأيها تبدأ؟', 'You have four questions that could end the project. With which do you begin?'), [
      B('بأقل ساعات لكل احتمال «لا»', 'the fewest hours for each chance of a “no”'),
      B('بالذي تعرف جوابه من الآن', 'the one whose answer you already know'),
      B('بالذي تراه هدى على الشاشة', 'the one that Huda can see on a screen'),
      B('بالأصعب، مهما أخذ من وقت', 'the hardest one, however long it takes')
    ], B('مكالمة من ساعة قد توفر شهرين. والشاشة الجميلة لا تنهي أي مشروع تقريباً.', 'A call of one hour may save two months. And a pretty screen ends hardly any project.')),
    O(B('أسبوعك الأول مع مشروع جديد. رتّب:', 'Your first week with a new project. Put in order what you do.'), [
      B('تقيس العمل كما هو اليوم', 'measure the work as it is today'),
      B('تكتب ما هو الصف الواحد', 'write down what one row is'),
      B('تكتب الحالات القديمة بأجوبتها، والوعد', 'write the old cases with their answers, and the promise'),
      B('تجيب عن السؤال الذي قد ينهي كل شيء', 'answer the question that could end it all'),
      B('تبني أول شريحة صغيرة', 'build the first small slice')
    ], B('كل خطوة رخيصة، وتمنع خطأً في التي بعدها. والكود في الآخر، لأنه الأغلى.', 'Each step is cheap, and stops a mistake in the one after it. Code comes last, as it costs the most.'))
  ]
};
