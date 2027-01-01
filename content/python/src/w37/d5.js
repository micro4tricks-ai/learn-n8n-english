// Python week 37, day 5 — measuring: a list of questions with known answers, the stage in which an answer gets lost, better or luck, what has to be zero, and what the handbook does not say.
// Checked 2027-01-01 with Python 3.14.10 and Ollama 0.40.19 with nomic-embed-text and qwen2.5:3b. All numbers in the lessons are our own: 78 questions on our handbook, and the same program twice in one hour gave 62 and 63 of 70.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قِس قبل أن تغيّر', 'Measure before you change'),
  goal: B('اليوم تكتب أسئلة تعرف جوابها، وتعدّ أين تضيع الأجوبة، وتعرف هل كان تغييرك تحسّناً أم حظاً. وتبني إنذاراً للأسرار، وقائمة بما ينقص الدليل.',
        'Today you write questions whose answers you know, count where answers get lost, and find out whether your change was better or just luck. And you build an alarm for secrets, and a list of what the handbook does not say.'),
  learn: [
    L(B('أسئلة جوابها معروف', 'Questions with a known answer'),
      B('غيّرت شيئاً في البحث، وجرّبت ثلاثة أسئلة، فبدت النتيجة أفضل. هذا لا يقول شيئاً: أنت تعرف الدليل، وتسأل بكلماته.\n\nنكتب إذن قائمة في ملف `golden.csv`. في كل سطر: من يسأل، والسؤال، والقطعة التي فيها الجواب، ونوع السؤال. عندنا 78 سطراً، وكُتبت هكذا:\n\n- **بكلمات من يسأل.** خذها من رسائل الموظفين، لا من الدليل. الناس تقول `voucher`، والدليل يقول `gift card`.\n- **قبل أن ترى نتيجة البحث.** من يرى النتيجة أولاً يجدها مقبولة.\n- **اسم القطعة، لا نص الجواب.** يتغير السعر في الصفحة، ويبقى السطر صحيحاً.\n- **ومعها أسئلة بلا جواب.** عندنا 8: أربعة لا جواب لها في الدليل، وأربعة جوابها مغلق على من يسأل. الصحيح فيها أن يسكت البرنامج. ومن يجيب دائماً لا تكشفه إلا هذه الأسئلة.\n- **من كل نوع:** كلمات أخرى، ورمز، وسؤال بالعربية، وسؤال فيه شيئان. المجموع وحده يخفي نوعاً يفشل كله.\n\nابدأ اليوم بعشرين سؤالاً. وبعد ذلك يضيف كل خطأ يشكو منه أحد سطراً.\n\nولهذه القياسات اسم: «في كم سؤال كانت القطعة الصحيحة بين أول خمس» هو **recall@5**.\n\n**والقائمة تشيخ أيضاً.** يتغير اسم صفحة، أو تحل صفحة مكان أخرى، ويبقى السؤال ينتظر القديمة. لذلك للقائمة يوم هي صحيحة فيه، والكود يفحصها قبل أن يقيس بها، كما في المثال. وانظر إلى سؤال سارة عن سعر الجملة: السؤال سليم، ويسأله الناس حقاً. الخطأ هو الجواب المنتظر، ويجب أن يكون فارغاً.',
        'You changed something in the search, tried three questions, and it looked better. That says nothing: you know the handbook, and you ask in its own words.\n\nSo we write a list, in a file `golden.csv`. Each line has: who asks, the question, the piece with the answer, and the kind of question. We have 78 lines, and this is how they were written:\n\n- **In the words of those who ask.** Take them from messages of your colleagues, and not from the handbook. People say `voucher`, and the handbook says `gift card`.\n- **Before you see what the search finds.** Whoever sees the result first finds it acceptable.\n- **The name of the piece, and not the text of the answer.** The price in the page changes, and the line stays right.\n- **And with questions that have no answer.** We have 8: four have none in the handbook, and the answers to the other four are closed to the person who asks. The right thing is to stay quiet. A program that always answers is caught by nothing but these.\n- **Of every kind:** other words, a code, a question in Arabic, a question about two things. A total hides a kind that fails completely.\n\nBegin with twenty questions today. From then on, each mistake that somebody complains about adds a line.\n\nThese measurements have a name: “for how many questions was the right piece among the first five” is **recall@5**.\n\n**The list grows old too.** A page gets another name, or a new page takes its place, and the question still waits for the old one. So the list has a day for which it is right, and the code checks the list before it measures with it, as in the example. And look at Sara\'s question about the price for cafés: there is nothing wrong with the question, people do ask this. The mistake is the answer that we wait for. It has to be empty.'),
      `# Before the list measures the search, we check the list: can these answers arrive at all?
from datetime import date

DAY = date(2027, 2, 1)                                  # the list is right for this day
PAGES = {                                               # for whom it is, since when, what it replaces, and its headings
    "returns-2025": ("everyone", date(2025, 1, 15), "", ["How long"]),
    "returns-2026": ("everyone", date(2026, 9, 1), "returns-2025", ["How long", "Used machines"]),
    "warranty": ("everyone", date(2026, 2, 1), "", ["How long", "How a customer claims"]),
    "wholesale": ("managers", date(2026, 4, 1), "", ["The steps"]),
    "summer-hours": ("everyone", date(2027, 6, 1), "", ["Branches"]),
}
GROUPS = {"huda": {"everyone", "managers"}, "sara": {"everyone"}}
GOLDEN = [                                              # who asks, what, and the piece that holds the answer
    ("huda", "What does a café pay that buys 50 kilograms a month?", "wholesale#The steps"),
    ("sara", "How many days does a customer have to send something back?", "returns-2025#How long"),
    ("sara", "How long is the guarantee for a kettle?", "warranty#Duration"),
    ("sara", "What does a café pay that buys 50 kilograms a month?", "wholesale#The steps"),
    ("sara", "When do the branches close in the evening?", "summer-hours#Branches"),
    ("sara", "Can a customer rent a machine for a wedding?", ""),
]

def trouble(who, wanted):
    """Why this answer can never arrive, or "" if it can"""
    page, _, heading = wanted.partition("#")
    readers, since, _, headings = PAGES[page]
    newer = [name for name, (_, begins, old, _) in PAGES.items() if old == page and begins <= DAY]
    if heading not in headings:
        return f"there is no “{heading}” in {page}"
    if readers not in GROUPS[who]:
        return f"{page} is only for {readers}"
    if since > DAY:
        return f"{page} begins on {since}"
    return f"{page} is replaced by {newer[0]}" if newer else ""

for who, question, wanted in GOLDEN:
    why = trouble(who, wanted) if wanted else ""
    print(f"{who}: {question}")
    print("     REPAIR THE LIST: " + why if why else "     good: " + (wanted or "no answer, so the program has to stay quiet"))`,
      B('نزلت النتيجة في صباح من 63 إلى 57. بحث الفريق يومين عن الخطأ في البحث، ولم يكن فيه خطأ. غيّر أحدهم اسم ملف في الدليل، وكانت ستة أسئلة تنتظر الاسم القديم.', 'One morning the result went from 63 down to 57. The team looked for the mistake in the search for two days, and there was none. Somebody had given a file of the handbook another name, and six questions were waiting for the old one.'), { run: 1 }),
    L(B('أين ضاع الجواب؟', 'Where did the answer get lost?'),
      B('وصل الجواب في 63 سؤالاً من 70. كيف نربح السبعة الباقية؟ لا تخمّن. يمر كل جواب بمراحل، فنعدّ ما يبقى بعد كل مرحلة:\n\n| بعد هذه المرحلة | بقي | ما ضاع هنا يُعالَج في |\n|---|---|---|\n| يحق للسائل، والصفحة سارية | 70 | رأس الصفحة، والمجموعات |\n| بين القطع الخمس (`found`) | 69 | النص والتقطيع، وسطر بكلمات أخرى |\n| اختارها النموذج (`chosen`) | 64 | الطلب وأمثلته، أو نموذج أكبر |\n| مرّت من الفحص (`shown`) | 63 | اقرأ المرفوض: أخطأ النموذج أم الفحص؟ |\n\n**خمسة من السبعة ضاعت والجواب أمام النموذج.** فمن يقضي شهراً في تحسين البحث يربح سؤالاً واحداً.\n\nونستطيع أن نقيس ذلك مباشرة. أعطينا النموذج القطعة الصحيحة وحدها، كأن البحث كامل، فظهر الجواب في 64 سؤالاً. هذا هو **السقف**: ما فوقه لا يأتي من البحث أبداً. افعل هذا أولاً، فهي تجربة من بضع دقائق قد توفّر شهراً.\n\nثلاثة أشياء لا يقولها الجدول:\n\n- **«ظهر» ليس «صحيح».** قرأنا الجمل أمس بأعيننا: 32 صحيحة من 42.\n- **الأسئلة التي لا جواب لها تُعدّ وحدها:** سكت البرنامج (`quiet`) أو تكلم (`talks`). والرقمان يتشادّان. الطلب الأول أمس أوصل 33 جواباً وتكلم مرة واحدة بلا جواب، والثاني 60 وست مرات. فلا تذكر أحدهما بلا الآخر.\n- **بعد كل إصلاح نعدّ من جديد.** أكبر خسارة اليوم ليست أكبر خسارة غداً.',
        'The answer arrived for 63 of 70 questions. How do we win the other seven? Do not guess. Each answer goes through stages, so we count what is left after each one:\n\n| After this stage | Left | What gets lost here is repaired in |\n|---|---|---|\n| This person may read it, and it is in force | 70 | the head of the page, and the groups |\n| Among the five pieces (`found`) | 69 | the text and how it is cut, a line in other words |\n| The model chose it (`chosen`) | 64 | the request and its examples, or a larger model |\n| It passed the check (`shown`) | 63 | read what was refused: was it the model, or the check? |\n\n**Five of the seven got lost with the answer right in front of the model.** So whoever spends a month on a better search wins one question.\n\nAnd we can measure that directly. We gave the model the right piece and nothing else, as if the search were perfect, and the answer arrived for 64 questions. That is the **ceiling**: nothing above it will ever come from the search. Do this first. It is a trial of a few minutes that may save a month.\n\nThree things that the table does not say:\n\n- **“Shown” is not “right”.** We read the sentences with our own eyes yesterday: 32 of 42 were right.\n- **Questions without an answer are counted apart:** the program stayed quiet (`quiet`), or it talked (`talks`). The two numbers pull against each other. The first request of yesterday brought 33 answers, and talked once without an answer. The second one brought 60, and talked six times. So never tell the one without the other.\n- **After each repair we count again.** The largest loss of today is not the largest loss of tomorrow.'),
      `# 70 questions have an answer in the handbook, and 63 answers arrived. Where did the other 7 get lost?
from collections import Counter

STAGES = {"found": "by the search", "chosen": "by the model", "shown": "after the check"}
# What was asked, which pieces it needs, and which pieces were there after each stage. (Real results of answer.py)
LOST = [
    ("Somebody needs money before the end of the month", {"salaries/advance"},
     {"returns/money back", "receiving/shelf", "points/end", "complaints/hand over", "counting/when"}, {"returns/money back"}, {"returns/money back"}),
    ("Somebody says he will go to court", {"complaints/hand over"},
     {"customer-data/forgotten", "complaints/first minute", "complaints/hand over", "delivery/address", "customer-data/phone"}, set(), set()),
    ("There are 35 SAR missing in the till tonight", {"closing/till"},
     {"closing/till", "opening/morning", "travel/pay", "delivery/cost", "damaged/what we do"}, {"opening/morning"}, {"opening/morning"}),
    ("A caller asks where his wife's order is", {"customer-data/phone"},
     {"complaints/give", "customer-data/phone", "delivery/address", "complaints/hand over", "damaged/what we do"}, {"delivery/address"}, {"delivery/address"}),
    ("How much do I get for driving to Dammam in my own car?", {"travel/pay"},
     {"travel/pay", "delivery/how long", "payment/cash", "complaints/first minute", "complaints/give"}, {"delivery/how long"}, {"delivery/how long"}),
    ("What does delivery cost, and can the customer pay at the door?", {"delivery/cost", "payment/cash"},
     {"payment/cash", "returns/way back", "damaged/customer", "delivery/address", "delivery/cost"}, {"delivery/address", "delivery/cost"}, {"delivery/address", "delivery/cost"}),
    ("What are the working hours in Ramadan?", {"ramadan/hours"},
     {"ramadan/hours", "ramadan/delivery", "ramadan/iftar", "café/urgent", "returns/how long"}, {"ramadan/hours"}, set()),
]

def lost_at(needs, *stages):
    """The first stage after which something that is needed is not there any more"""
    return next(name for name, pieces in zip(STAGES, stages, strict=True) if not needs <= pieces)

where = Counter(lost_at(*row[1:]) for row in LOST)
left = 70
print(f"{left}  have an answer that this person may read")
for name, by in STAGES.items():
    left -= where[name]
    print(f"{left}  {name + ' ' + by:<22} lost here: {where[name]}")
print()
for question, *row in LOST:
    print(f"not {lost_at(*row):<7}| {question}")`,
      B('أجاب البرنامج خطأ عن ساعات رمضان، فقال الجميع: «البحث ضعيف». غيّر الفريق نموذج التضمين، وأعاد حساب كل النصوص، وانتظر أسبوعين. وكانت القطعة الصحيحة هي الأولى منذ البداية، والفحص هو الذي رفض الجملة: كتب النموذج `2:00` مكان `14:00`.', 'The program gave no answer about the hours in Ramadan, and everybody said: “The search is weak.” The team took another embedding model, worked out all texts again, and waited for two weeks. The right piece had been the first one all along. It was the check that had refused the sentence: the model wrote `2:00` in place of `14:00`.'), { run: 1 }),
    L(B('أفضل أم حظ؟', 'Better, or luck?'),
      B('أضفنا مثالين إلى الطلب، فصارت 60 إجابة 63. هل هذا تحسّن؟\n\n**1. شغّل البرنامج نفسه مرتين أولاً.** فعلنا ذلك بلا أي تغيير، والحرارة 0: أعطى 62، ثم 63. والأسئلة الثمانية بلا جواب: سكت في 5 أمس، وفي 4 اليوم. هذا **ضجيج**، وما كان في حجمه لا يقول شيئاً.\n\n**2. قارن سؤالاً بسؤال، لا مجموعاً بمجموع.** من 60 إلى 63 معناها هنا: تحسّنت 6 أسئلة، وساءت 3. والبقية لم تتحرك، فلا رأي لها.\n\n**3. هل تفعل العملة المعدنية هذا؟** لو لم يكن للتغيير أثر، لكان كل سؤال تحرّك مثل عملة تُرمى. ارمِ 9 عملات: كم مرة تقع 6 أو أكثر على جهة واحدة؟ في نصف المرات. فلا نعرف شيئاً عن المثالين. أما 32 مقابل 2 فلا تفعله العملات. اسم هذا الحساب **sign test**، وهو سطران في Python. والحد المعتاد 5%:\n\n| ساءت | يجب أن تتحسّن، على الأقل |\n|---|---|\n| 0 | 6 |\n| 1 | 8 |\n| 3 | 12 |\n| 10 | 23 |\n\n**4. لا تجرّب عشرين شيئاً وتأخذ أفضلها.** في آخر المثال 20 تغييراً لا تفعل شيئاً، وأفضلها: 8 تحسّنت وواحد ساء، والحظ 3.9%. يبدو رائعاً، وهو عملة. فضع ثلث أسئلتك جانباً ولا تنظر إليها. ومن يفوز يُقاس بها مرة واحدة.\n\n**5. اقرأ أسماء الأسئلة التي ساءت.** إن كانت كلها بالعربية، فقد أفسد التغيير العربية، ولو ارتفع المجموع.\n\nوما لم يثبت، هل نرميه؟ انظر إلى ثمنه. المثالان لا يكلّفان شيئاً تقريباً، فأبقيناهما، ولا نقول إنهما أفضل. والقارئ الثاني من اليوم الثالث يكلّف ثانية ونصفاً لكل سؤال، وحظه 26%، فلا نأخذه بلا دليل.',
        'We put two examples into the request, and 60 answers became 63. Is that better?\n\n**1. First run the same program twice.** We did that, with no change at all and with temperature 0: it gave 62, and then 63. And of the eight questions without an answer, it stayed quiet for 5 yesterday, and for 4 today. This is **noise**, and whatever is of that size says nothing.\n\n**2. Compare question by question, and not total with total.** From 60 to 63 means here: 6 questions got better, and 3 got worse. The others did not move, so they have no vote.\n\n**3. Would a coin do this?** If the change did nothing, each question that moved is like a coin that was thrown. Throw 9 coins: how often do 6 or more of them fall on the same side? Half of the time. So we know nothing about the two examples. But 32 against 2, coins do not do that. This is called a **sign test**, and it is two lines of Python. The usual limit is 5%:\n\n| Got worse | Have to get better, at least |\n|---|---|\n| 0 | 6 |\n| 1 | 8 |\n| 3 | 12 |\n| 10 | 23 |\n\n**4. Do not try twenty things and take the best.** At the end of the example there are 20 changes that do nothing, and the best of them has 8 better and 1 worse, by luck 3.9%. It looks great, and it is a coin. So put a third of your questions aside, and do not look at them. The winner is measured with those, once.\n\n**5. Read the names of the questions that got worse.** If all of them are in Arabic, the change has spoiled Arabic, even if the total went up.\n\nAnd what has not been proved, do we throw it away? Look at its price. The two examples cost next to nothing, so we kept them, and we do not say that they are better. The second reader of day 3 costs a second and a half for each question, and its luck is 26%. We do not take that without proof.'),
      `# A change was made, and some questions got better and some got worse. Better, or luck?
import random
from math import comb

def chance(better, worse):
    """If the change did nothing, each changed question is a coin. How often do the coins fall at least as unevenly as this?"""
    changed, fewer = better + worse, min(better, worse)
    return min(1, 2 * sum(comb(changed, heads) for heads in range(fewer + 1)) / 2**changed)

def thrown(better, worse, times=20_000):
    """The same without a formula: throw the coins 20,000 times, and count"""
    changed, hits = better + worse, 0
    for _ in range(times):
        heads = sum(random.random() < 0.5 for _ in range(changed))
        hits += max(heads, changed - heads) >= max(better, worse)
    return hits / times

random.seed(37)
print("what was changed                      better  worse  by luck  (thrown)")
for change, better, worse in (                          # our real comparisons, each with the same 70 questions
    ("a better name, and two examples", 32, 2),
    ("five pieces in place of three", 8, 0),
    ("only the two examples", 6, 3),
    ("a second reader", 13, 7),
    ("the whole handbook at once", 1, 26),
):
    print(f"{change:<36}{better:>8}{worse:>7}{chance(better, worse):>9.1%}{thrown(better, worse):>10.1%}")

TRIES = 20
print(f"\\nAnd now {TRIES} changes that do nothing at all. Nine questions change each time, as a coin decides:")
best = max(sum(random.random() < 0.5 for _ in range(9)) for _ in range(TRIES))
print(f"the best of them: {best} better, {9 - best} worse. By luck: {chance(best, 9 - best):.1%}")`,
      B('جرّب فريق عشرين طلباً على الأسئلة الخمسين نفسها، واختار الأفضل: 46 من 50. وكُتب الرقم في عرض الإدارة. ثم جاءت أسئلة الشهر التالي، وكانت النتيجة 38 من 50، مثل الطلب القديم تماماً.', 'A team tried twenty requests on the same fifty questions, and took the best: 46 of 50. The number went into a presentation for the management. Then came the questions of the next month, and the result was 38 of 50, exactly like the old request.'), { run: 1 }),
    L(B('ما يجب أن يكون صفراً', 'What has to be zero'),
      B('في الأجوبة نقبل 63 من 70. وفي الأسرار لا نقبل واحداً من ألف. فهذه ليست درجة، بل إنذار: صفر، وإلا نتوقف.\n\n**اختبار التسريب:** يسأل كل شخص بكلمات كل صفحة مغلقة عليه، حرفاً بحرف. لا سؤال أصعب من هذا. عندنا أربعة أشخاص و34 سؤالاً، وينتهي في ثانيتين: `python measure.py leaks`. وله ثلاث قواعد:\n\n1. **لا يستعمل الكود الذي يفحصه.** تقرأ `closed` رؤوس الملفات بنفسها، ولا تسأل `find.py`. لو سألته لأخطأ الاثنان معاً، ولم يرَ أحد شيئاً.\n2. **يقول كم سأل.** «0 تسريب» من 0 سؤال تبدو رائعة أيضاً.\n3. **اجعله يرنّ مرة.** حذفنا شرط `readers` من `find.py`، فطبع 11 تسريباً. الإنذار الذي لم تسمعه قط قد لا يعمل.\n\n**ويأتي التسريب غالباً من إضافة صغيرة.** أراد أحدهم أن يوفّر، فحفظ كل جواب باسم سؤاله. سألت هدى عن السعر، وفي جوابها سعر الجملة. ثم سألت سارة السؤال نفسه، فوصلها جواب هدى. البحث سليم والحقوق سليمة، لكن لم يسألهما أحد.\n\nاحفظ الجواب باسم **السؤال وما قرأه النموذج**. ابحث أولاً بحقوق هذا الشخص، ثم انظر: هل أُجيب عن هذه الكلمات نفسها من قبل؟ وانظر إلى السطر الأخير في المثال: حين يتغير السعر في الصفحة يتغير الاسم أيضاً، فلا يعيش جواب قديم.\n\nوأشياء أخرى يجب أن تكون صفراً كل ليلة:\n\n- صفحات لا تُقرأ: `bad` من `mirror`.\n- نصوص بلا أرقام، بعد صفحة جديدة أو نموذج جديد.\n- أسطر في `golden.csv` لا يمكن أن يصل جوابها.\n- ليالٍ لم يعمل فيها الفحص نفسه. الصمت ليس خبراً جيداً: أرسل نبضة (الأسبوع 20).',
        'For answers we accept 63 of 70. For secrets we do not accept one in a thousand. So this is no grade, it is an alarm: zero, or we stop.\n\n**The leak test:** each person asks with the words of every page that is closed to them, letter for letter. No question is harder than that. We have four people and 34 questions, and it is done in two seconds: `python measure.py leaks`. It has three rules:\n\n1. **It does not use the code that it checks.** `closed` reads the heads of the files by itself, and does not ask `find.py`. If it did, both would be wrong together, and nobody would see it.\n2. **It says how much it has asked.** “0 leaks” from 0 questions looks great too.\n3. **Make it ring once.** We took the condition on `readers` out of `find.py`, and it printed 11 leaks. An alarm that you have never heard may not work.\n\n**And a leak mostly comes with a small addition.** Somebody wanted to save money, and kept each answer under its question. Huda asked for the price, and her answer has the price for cafés in it. Then Sara asked the same question, and got Huda\'s answer. The search is fine and the rights are fine, but nobody asked them.\n\nKeep an answer under **the question and what the model has read**. First search with the rights of this person, and then look: have these same words been answered before? And look at the last line of the example: when the price on the page changes, the name changes too, so no old answer stays alive.\n\nOther things that have to be zero every night:\n\n- Pages that cannot be read: `bad` of `mirror`.\n- Texts without numbers, after a new page or a new model.\n- Lines in `golden.csv` whose answer can never arrive.\n- Nights in which the check itself did not run. Silence is no good news: send a heartbeat (week 20).'),
      `# The same question comes ten times a day, so we keep the answer. Under which name?
PAGES = {"prices": ("everyone", "A kilogram of Colombia costs 95 SAR."),
         "wholesale": ("managers", "From 50 kilograms a month on, it is 72 SAR.")}
GROUPS = {"huda": {"everyone", "managers"}, "sara": {"everyone"}}
calls = 0

def search(who):
    """To keep this short: all that this person may read"""
    return tuple(text for readers, text in PAGES.values() if readers in GROUPS[who])

def model(question, pieces):
    """A stand-in for the model. It tells what it has read, and each call costs something"""
    global calls
    calls += 1
    return " ".join(pieces)

def by_question(kept, who, question):
    if question not in kept:
        kept[question] = model(question, search(who))
    return kept[question]

def by_what_was_read(kept, who, question):
    pieces = search(who)                                # first the search, with the rights of this person
    if (question, pieces) not in kept:                  # and then: has a model answered this from the same words before?
        kept[question, pieces] = model(question, pieces)
    return kept[question, pieces]

def leak(who, answer):
    """Is there something in the answer that this person may not read?"""
    return any(text in answer for readers, text in PAGES.values() if readers not in GROUPS[who])

def show(way, kept, who):
    answer = way(kept, who, "What does Colombia cost?")
    print(f"   {who}: {answer}{'   <- A LEAK' if leak(who, answer) else ''}")

for way in (by_question, by_what_was_read):
    kept, calls = {}, 0
    PAGES["prices"] = ("everyone", "A kilogram of Colombia costs 95 SAR.")
    print(way.__name__)
    for who in ("huda", "sara", "huda", "sara"):
        show(way, kept, who)
    PAGES["prices"] = ("everyone", "A kilogram of Colombia costs 99 SAR.")
    print("   (the price on the page is 99 now)")
    show(way, kept, "sara")
    print("   calls of the model:", calls)`,
      B('كان اختبار التسريب أخضر ستة أشهر. ثم سأل أحدهم: لماذا ينتهي في جزء من الثانية؟ تغيّر اسم المجلد في الشهر الأول، فلم يجد الاختبار صفحة واحدة، ولم يسأل سؤالاً واحداً. وكان يطبع كل ليلة: «لا تسريب».', 'The leak test was green for six months. Then somebody asked why it was done in a split second. The folder had got another name in the first month, so the test found not one page, and asked not one question. And every night it printed: “No leaks.”'), { run: 1 }),
    L(B('ما لا يقوله الدليل', 'What the handbook does not say'),
      B('كل `not there` سؤال حقيقي لم يجد صاحبه جواباً. هذه أفضل قائمة أعمال لمن يكتب الدليل، ومعظم البرامج ترميها. يحفظها `gaps.py` ويرتّبها:\n\n- **نجمع بالمعنى.** «هل نؤجّر ماكينات؟» و«فندق يريد ماكينة ليومين» سطر واحد. ينضم السؤال إلى المجموعة التي يشبه أول سؤال فيها، إن بلغ التشابه 0.70. والحد يُضبط بالعين: عند 0.65 يدخل سؤال عن الإصلاح بين أسئلة الإيجار.\n- **نعدّ الأيام، لا الأسطر.** في المثال خمسة أسئلة عن اللون الأحمر في يوم واحد، فقد يكون وراءها شخص واحد ينتظر. وسُئل عن الإيجار في أربعة أيام.\n- **نحفظ القليل.** اليوم والسؤال، لا من سأل. وتخرج العناوين والأرقام الطويلة قبل الكتابة. أما الأسماء فلا يجدها نمط، لذلك يُمسح كل سطر بعد 90 يوماً، ولا يقرأ الملف إلا من يكتب الدليل. واكتب على الشاشة أن الأسئلة التي بلا جواب تُحفظ.\n\nثم يقرر إنسان لكل سطر واحداً من ثلاثة: نكتب صفحة، أو نقول أين الجواب («الألوان في صفحة المنتج»)، أو لا نفعل شيئاً.\n\n**ولا يكتب النموذج الصفحة الناقصة.** «هل نؤجّر؟» قرار، وليس معلومة ناقصة. وهدى هي التي تقرر.\n\nوحين تُكتب الصفحة يتغير سطرها في `golden.csv`: كان الصحيح أن يسكت البرنامج، وصارت للسؤال قطعة. ثم شغّل `quick`: هل يجدها البحث بكلمات من سأل؟ هكذا تدور الدائرة: سؤال، ففجوة، فصفحة، فقياس.',
        'Each `not there` is a real question, and somebody got no answer to it. There is no better list of work for the person who writes the handbook, and most programs throw it away. `gaps.py` keeps it, and puts it in order:\n\n- **We group by meaning.** “Do we rent out coffee machines?” and “A hotel wants a machine for two days only” are one line. A question joins the group whose first question it is most like, if the similarity is 0.70 or more. That limit is set by eye: at 0.65, a question about a repair gets in among the rentals.\n- **We count days, and not lines.** In the example there are five questions about a red machine on one day, so there may be one person behind them who is waiting. And rentals came up on four days.\n- **We keep little.** The day and the question, and not who asked. Addresses and long numbers go out before anything is written. No pattern finds names, so each line is deleted after 90 days, and nobody reads the file but the person who writes the handbook. And say on the screen that questions without an answer are kept.\n\nThen a person decides one of three things for each line: we write a page, or we say where the answer is (“the colours are on the page of the product”), or we do nothing.\n\n**And the model does not write the missing page.** “Do we rent out machines?” is a decision, and not a fact that is missing. Huda is the one who decides.\n\nWhen the page is written, its line in `golden.csv` changes: it was right to stay quiet, and now the question has a piece. Then run `quick`: does the search find it with the words of those who asked? So the circle is closed: a question, a gap, a page, and a measurement.'),
      `# These questions ended with "not there". Which page is missing most?
ASKED = [("12-28", "Can a customer rent a machine for a wedding?"), ("12-28", "Do we deliver to Kuwait?"), ("12-29", "Is there a red Brava?"),
         ("12-29", "Which colours does the Brava 200 have?"), ("12-29", "Is there a Brava in red? The customer is waiting"), ("12-29", "Brava red yes or no"),
         ("12-29", "Do we have the Brava in any other colour?"), ("12-30", "Do we rent out coffee machines?"),
         ("12-30", "Somebody bought the machine elsewhere. Do we repair it?"), ("12-31", "A hotel wants a machine for two days only"),
         ("12-31", "Can you ship a parcel to Bahrain?"), ("01-01", "Do we lend machines for parties?")]
# How much each question is like those before it, in hundredths. (Real numbers of nomic-embed-text)
LIKE = [[], [46], [47, 44], [40, 39, 72], [58, 50, 85, 69], [44, 42, 83, 72, 77], [44, 50, 84, 79, 76, 77], [78, 49, 41, 34, 46, 39, 44],
        [67, 51, 44, 40, 52, 38, 48, 68], [74, 48, 45, 42, 55, 41, 43, 68, 65], [53, 73, 47, 42, 51, 45, 49, 46, 47, 51], [71, 53, 43, 40, 46, 41, 48, 74, 70, 63, 47]]

def group(like, near):
    """A question joins the group whose first question is the nearest, if that is near enough. If not, it begins a new one"""
    groups = []
    for number, row in enumerate(like):
        nearest = max(groups, key=lambda members: row[members[0]], default=None)
        if nearest and row[nearest[0]] >= near:
            nearest.append(number)
        else:
            groups.append([number])
    return groups

def days(members):
    return len({ASKED[number][0] for number in members})

print("days  times")
for members in sorted(group(LIKE, near=70), key=days, reverse=True):
    print(f"{days(members):>4}{len(members):>7}  {ASKED[members[0]][1]}")
    for number in members[1:]:
        print(f"{'':>14} {ASKED[number][1]}")`,
      B('طلب متجر من النموذج أن يكتب الصفحات الناقصة. فكتب سياسة تأجير كاملة: 150 ريالاً في اليوم، وتأمين 500 ريال. لم يقرر ذلك أحد. ودخلت الصفحة الدليل، فصار للجواب الخاطئ دليل أيضاً: كلمات حقيقية من صفحة حقيقية.', 'A shop asked the model to write the missing pages. It wrote complete rules for rentals: 150 SAR a day, and 500 SAR as a deposit. Nobody had decided that. The page went into the handbook, and so the wrong answer even had its evidence: real words from a real page.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول اجعل `DAY = date(2026, 8, 1)`.', 'In the first example make it `DAY = date(2026, 8, 1)`.', 'صار سطر `returns-2025` سليماً، لأن الصفحة الجديدة لم تبدأ بعد. فالقائمة صحيحة ليوم، وليست صحيحة دائماً.', 'The line with `returns-2025` is good now, as the new page has not begun yet. A list is right for a day, and not for ever.'),
    P('في المثال الثاني احذف `"payment/cash", ` من أول القطع الخمس في السؤال عن ثمن التوصيل.', 'In the second example take `"payment/cash", ` out of the five pieces of the question about the price of delivery.', 'ينتقل السؤال إلى `not found`: يحتاج إلى قطعتين، ووجد البحث واحدة. وتصير الخسارة عند البحث 2 وعند النموذج 4.', 'The question moves to `not found`: it needs two pieces, and the search found one. Now 2 get lost at the search, and 4 at the model.'),
    P('في المثال الثالث اجعل `TRIES = 2000`.', 'In the third example make it `TRIES = 2000`.', '`9 better, 0 worse. By luck: 0.4%`، ولم يفعل أي تغيير منها شيئاً. كلما جرّبت أكثر بدا الحظ أجمل.', '`9 better, 0 worse. By luck: 0.4%`, and not one of these changes did anything. The more you try, the better luck looks.'),
    P('في المثال الرابع اكتب `GROUPS["huda"] = {"everyone"}` قبل `show(way, kept, "sara")`، واجعلها `show(way, kept, "huda")`.', 'In the fourth example write `GROUPS["huda"] = {"everyone"}` before `show(way, kept, "sara")`, and make that `show(way, kept, "huda")`.', 'لم تعد هدى مديرة. ومع `by_question` ما زالت ترى سعر الجملة: `A LEAK`. ومع `by_what_was_read` اختفى في اللحظة نفسها.', 'Huda is no manager any more. With `by_question` the price for cafés is still shown: `A LEAK`. With `by_what_was_read` it is gone in the same moment.'),
    P('في المثال الخامس اجعل `near=65`.', 'In the fifth example make it `near=65`.', 'دخل سؤال الإصلاح `Do we repair it?` في مجموعة الإيجار، وصار فيها خمسة. التشابه يقول إن السؤالين عن ماكينات، ولا يقول إنهما سؤال واحد.', 'The question `Do we repair it?` joined the rentals, and now there are five of them. The similarity says that both are about machines. It does not say that they are the same question.'),
    P('ضع `measure.py` و`golden.csv` و`gaps.py` بجانب ملفات الأمس (المكتبات هي نفسها: `httpx` و`numpy`). نفّذ `python measure.py quick`، ثم `run first`، ثم `run second` بلا أي تغيير، ثم `compare first second`.', 'Put `measure.py`, `golden.csv` and `gaps.py` next to the files of yesterday (the libraries are the same: `httpx` and `numpy`). Run `python measure.py quick`, then `run first`, then `run second` without any change, and then `compare first second`.', 'يطبع `quick` ‏48 ثم 65 ثم 69 من 70، إن كان مجلد الدليل كما كتبه `handbook.py`. واستغرق كل `run` عندنا نحو دقيقتين. والمقارنة تُظهر ما يتحرك وحده: كان عندنا سؤالاً واحداً.', '`quick` prints 48, 65 and 69 of 70, if the folder is as `handbook.py` wrote it. Each `run` took about two minutes on our computer. The comparison shows what moves by itself: with us it was one question.')
  ],
  drills: [
    D(B('لكل سؤال ثلاث مجموعات فيها أسماء قطع: ما يحتاج إليه، وما وجده البحث، وما ظهر في الجواب. اكتب `count(rows)`: أعد قاموساً فيه عدد كل نهاية. سؤال له جواب نهايته `shown` إن ظهر كل ما يحتاج إليه، و`not found` إن لم يجد البحث كل ذلك، وإلا `lost later`. وسؤال لا يحتاج إلى شيء (مجموعة فارغة) نهايته `quiet` إن لم يظهر شيء، وإلا `talks`. ولا تدخل القاموس نهاية لم تحدث.', 'For each question there are three sets with names of pieces: what it needs, what the search found, and what was shown in the answer. Write `count(rows)`: return a dictionary with the number of each ending. A question with an answer ends with `shown` if all that it needs was shown, with `not found` if the search did not find all of it, and with `lost later` otherwise. A question that needs nothing (an empty set) ends with `quiet` if nothing was shown, and with `talks` otherwise. An ending that never happened is not in the dictionary.'),
      `def count(rows):
    right = sum(needs <= shown for needs, found, shown in rows)
    return {"shown": right, "not shown": len(rows) - right}`,
      { test: `assert count([({"a"}, {"a", "b"}, {"a"})]) == {"shown": 1}, count([({"a"}, {"a", "b"}, {"a"})])
rows = [({"a"}, {"a", "b"}, {"a"}), ({"a"}, {"b", "c"}, {"b"}), ({"a", "b"}, {"a", "b", "c"}, {"a"}), (set(), {"a"}, set()), (set(), {"a"}, {"a"}), ({"b"}, {"b"}, {"a", "b"})]
assert count(rows) == {"shown": 2, "not found": 1, "lost later": 1, "quiet": 1, "talks": 1}, count(rows)
assert count([({"a", "b"}, {"a"}, {"a"})]) == {"not found": 1}, "half of what it needs is not enough"
assert count([]) == {}` },
      [B('اكتب دالة `ending(needs, found, shown)` لسؤال واحد، ثم `Counter` لها كلها.', 'Write a function `ending(needs, found, shown)` for one question, and then a `Counter` over all of them.'), B('افحص `if not needs` أولاً: المجموعة الفارغة جزء من كل مجموعة، فتصير `needs <= shown` صحيحة دائماً.', 'Check `if not needs` first: an empty set is a part of every set, so `needs <= shown` would always be true.')],
      `from collections import Counter

def ending(needs, found, shown):
    if not needs:
        return "talks" if shown else "quiet"
    if needs <= shown:
        return "shown"
    return "lost later" if needs <= found else "not found"

def count(rows):
    return dict(Counter(ending(*row) for row in rows))`),
    D(B('`old` و`new` نتيجتان: قاموس من كل سؤال إلى `True` إن وصل جوابه، أو `False`. اكتب `compare(old, new)`: أعد قائمتين مرتبتين، الأسئلة التي تحسّنت، ثم التي ساءت. وإن لم تكن الأسئلة هي نفسها في الاثنين فارفع `ValueError`، وفي رسالته كل سؤال موجود في واحد منهما فقط.', '`old` and `new` are two results: a dictionary from each question to `True` if its answer arrived, or `False`. Write `compare(old, new)`: return two sorted lists, the questions that got better, and those that got worse. If the two do not have the same questions, raise a `ValueError` whose message has each question that is in only one of them.'),
      `def compare(old, new):
    return sum(new.values()) - sum(old.values())`,
      { test: `assert compare({"a": True, "b": False}, {"a": False, "b": True}) == (["b"], ["a"]), "the total is the same, and two questions have moved"
assert compare({"x": False, "c": False, "a": True, "b": True}, {"b": True, "a": True, "c": True, "x": True}) == (["c", "x"], [])
assert compare({}, {}) == ([], [])
try:
    compare({"a": True, "old one": False}, {"a": True, "new one": True})
except ValueError as error:
    assert "old one" in str(error) and "new one" in str(error), error
else:
    raise AssertionError("these two did not ask the same questions")` },
      [B('`old.keys() ^ new.keys()` هي المفاتيح التي في واحد منهما فقط.', '`old.keys() ^ new.keys()` are the keys that are in only one of them.'), B('تحسّن: `new[question] and not old[question]`. وساء: العكس.', 'Better: `new[question] and not old[question]`. Worse is the other way round.')],
      `def compare(old, new):
    if other := sorted(old.keys() ^ new.keys()):
        raise ValueError(f"not in both: {', '.join(other)}")
    better = sorted(question for question in new if new[question] and not old[question])
    worse = sorted(question for question in new if old[question] and not new[question])
    return better, worse`),
    D(B('ساءت `worse` أسئلة بعد تغيير. كم سؤالاً يجب أن يتحسّن حتى يصير الحظ **أقل** من 5%؟ اكتب `needed(worse)`. والحظ هنا كما في المثال الثالث: تُرمى عملة لكل سؤال تحرّك، ونحسب احتمال أن تكون القسمة غير متساوية بهذا القدر أو أكثر، في أي من الجهتين.', 'After a change, `worse` questions got worse. How many have to get better until luck is **below** 5%? Write `needed(worse)`. Luck is the same as in the third example: one coin is thrown for each question that moved, and we work out how likely it is that they fall as unevenly as this or more, to either side.'),
      `def needed(worse):
    return worse * 2 + 1`,
      { test: `assert needed(0) == 6, needed(0)
assert [needed(worse) for worse in (1, 2, 3, 5)] == [8, 10, 12, 15], [needed(worse) for worse in (1, 2, 3, 5)]
assert needed(10) == 23 and needed(50) == 73, (needed(10), needed(50))` },
      [B('احتمال `heads` من `n` عملة هو `comb(n, heads) / 2**n`. اجمعه من 0 إلى `worse`، ثم اضربه في 2.', 'The chance of `heads` of `n` coins is `comb(n, heads) / 2**n`. Add it up from 0 to `worse`, and then double it.'), B('ابدأ من `better = worse`، وزده واحداً ما دام الحظ 0.05 أو أكثر.', 'Begin with `better = worse`, and add one as long as luck is 0.05 or more.')],
      `from math import comb

def chance(better, worse):
    changed, fewer = better + worse, min(better, worse)
    return min(1, 2 * sum(comb(changed, heads) for heads in range(fewer + 1)) / 2**changed)

def needed(worse):
    better = worse
    while chance(better, worse) >= 0.05:
        better += 1
    return better`),
    D(B('اكتب `name(question, pieces)`: الاسم الذي يُحفظ الجواب به. `pieces` قائمة قواميس بالترتيب الذي قرأه النموذج، وفي كل منها `id` و`text`. يبقى الاسم نفسه إن كان السؤال نفسه (لا أثر للمسافات في طرفيه ولا لحجم الحروف) والقطع نفسها، ولا أثر لأشياء أخرى في القاموس مثل `near`. ويتغير إن تغير نص، أو نقصت قطعة. أعد SHA-256 من 64 حرفاً. وانتبه: `ab` ثم `c` ليست مثل `a` ثم `bc`.', 'Write `name(question, pieces)`: the name under which an answer is kept. `pieces` is a list of dictionaries in the order in which the model read them, each with an `id` and a `text`. The name stays the same for the same question (spaces at its ends and capital letters do not matter) with the same pieces, and other things in a dictionary, such as `near`, do not matter either. It changes if a text has changed, or if a piece is missing. Return a SHA-256 of 64 characters. And take care: `ab` and then `c` is not the same as `a` and then `bc`.'),
      `import hashlib

def name(question, pieces):
    return hashlib.sha256(question.encode()).hexdigest()`,
      { test: `price, cafes = {"id": 1, "text": "95 SAR", "near": 0.71}, {"id": 2, "text": "72 SAR", "near": 0.64}
huda = name("What does it cost?", [price, cafes])
assert len(huda) == 64 and huda == name("  what does it COST? ", [dict(price), dict(cafes)])
assert huda != name("What does it cost?", [price]), "Sara has read less than Huda"
assert huda != name("What does it cost?", [price | {"text": "99 SAR"}, cafes]), "the page was changed"
assert huda == name("What does it cost?", [price | {"near": 0.7}, cafes]), "a similarity is nothing that the model has read"
assert huda != name("How long is it?", [price, cafes])
assert name("a", [{"id": 1, "text": "ab"}, {"id": 2, "text": "c"}]) != name("a", [{"id": 1, "text": "a"}, {"id": 2, "text": "bc"}]), "ab + c and a + bc"
assert name("a", []) != name("b", [])` },
      [B('ضع السؤال والقطع في قائمة واحدة، وحوّلها إلى نص بـ `json.dumps`: علامات التنصيص والفواصل تحفظ الحدود بينها.', 'Put the question and the pieces into one list, and make a text of it with `json.dumps`: its quotation marks and commas keep them apart.'), B('خذ من كل قطعة `id` و`text` فقط، ومن السؤال `question.strip().casefold()`.', 'Take only `id` and `text` of each piece, and `question.strip().casefold()` of the question.')],
      `import hashlib
import json

def name(question, pieces):
    read = [question.strip().casefold(), [[piece["id"], piece["text"]] for piece in pieces]]
    return hashlib.sha256(json.dumps(read, ensure_ascii=False).encode()).hexdigest()`),
    D(B('في `rows` أزواج: `date` واسم المجموعة التي انضم إليها السؤال. اكتب `gaps(rows, today, keep=90)`: أعد قائمة من `(name, days, times)` لآخر `keep` يوماً (اليوم نفسه واحد منها): عدد الأيام المختلفة، وعدد الأسئلة. الأكثر أياماً أولاً، ثم الأكثر أسئلة، ثم الاسم بترتيب الأبجدية.', '`rows` has pairs: a `date`, and the name of the group that the question joined. Write `gaps(rows, today, keep=90)`: return a list of `(name, days, times)` for the last `keep` days (today is one of them): the number of different days, and the number of questions. Most days first, then most questions, and then the name in alphabetical order.'),
      `from collections import Counter

def gaps(rows, today, keep=90):
    return [(name, times, times) for name, times in Counter(name for day, name in rows).most_common()]`,
      { test: `from datetime import date, timedelta
today = date(2027, 1, 1)
def ago(days): return today - timedelta(days=days)
rows = [(ago(3), "red")] * 5 + [(ago(4), "rent"), (ago(2), "rent"), (ago(1), "rent"), (ago(0), "rent"), (ago(0), "match"), (ago(4), "abroad"), (ago(1), "abroad")]
assert gaps(rows, today) == [("rent", 4, 4), ("abroad", 2, 2), ("red", 1, 5), ("match", 1, 1)], gaps(rows, today)
assert gaps([(ago(90), "old"), (ago(89), "new")], today) == [("new", 1, 1)], "the last 90 days are today and the 89 before it"
assert gaps([(ago(1), "b"), (ago(1), "a"), (ago(7), "c")], today, keep=7) == [("a", 1, 1), ("b", 1, 1)]
assert gaps([], today) == []` },
      [B('اجمع الأيام في `defaultdict(list)` لكل اسم. عدد الأيام المختلفة هو `len(set(days))`.', 'Collect the days in a `defaultdict(list)` for each name. The number of different days is `len(set(days))`.'), B('الترتيب: `key=lambda row: (-row[1], -row[2], row[0])`. والسطر يبقى إن كان `(today - day).days < keep`.', 'The order: `key=lambda row: (-row[1], -row[2], row[0])`. And a row stays if `(today - day).days < keep`.')],
      `from collections import defaultdict

def gaps(rows, today, keep=90):
    found = defaultdict(list)
    for day, name in rows:
        if (today - day).days < keep:
            found[name].append(day)
    return sorted(((name, len(set(days)), len(days)) for name, days in found.items()), key=lambda row: (-row[1], -row[2], row[0]))`)
  ],
  code: [
    C(B('`measure.py`: أين تضيع الأجوبة، وهل كان التغيير أفضل', '`measure.py`: where the answers get lost, and whether a change was better'), `"""measure.py: the questions of golden.csv, asked by the people who ask them. Where do answers get lost, and what did a change do?

python measure.py quick              the search only: a few seconds
python measure.py run NAME           the whole way: a few minutes. It is kept in runs/NAME.json
python measure.py compare OLD NEW    what got better, what got worse, and could it be luck?
python measure.py leaks              does anybody get a page that is closed to them?
"""
import csv
import json
import sqlite3
import sys
from collections import Counter
from collections.abc import Callable, Collection, Iterable, Iterator
from datetime import date
from math import comb
from pathlib import Path
from typing import NamedTuple

from answer import Answer, answer
from chat import Chat
from english import is_arabic, to_english
from find import Find, Found
from meaning import Meaning
from pieces import Page, read_page
from store import open_store

DAY = date(2027, 2, 1)                                                          # golden.csv is right for this day
PEOPLE = {"huda": {"everyone", "managers", "accounts"}, "omar": {"everyone", "accounts"}, "sara": {"everyone"}, "sami": {"everyone"}}


class Asked(NamedTuple):
    who: str
    question: str
    needs: list[set[str]]                                                       # all of them have to arrive. Inside one of them, any piece will do
    kind: str

    def met(self, pieces: Iterable[Found]) -> bool:
        names = {name(piece) for piece in pieces}
        return all(need & names for need in self.needs)


def name(piece: Found) -> str:
    return f"{piece.page}#{piece.place.partition(' > ')[2]}"                     # as it stands in golden.csv: warranty#How long


def golden(path: str = "golden.csv") -> list[Asked]:
    with open(path, encoding="utf-8", newline="") as file:
        return [Asked(row["who"], row["question"], [set(need.split(" or ")) for need in row["pages"].split(" + ") if need], row["kind"])
                for row in csv.DictReader(file)]


def closed(page: Page, pages: dict[str, Page], groups: Collection[str]) -> str:
    """Why these groups do not get this page on that day. It reads the files, and not find.py: a check must not use the code that it checks."""
    if page.readers not in groups:
        return f"is only for {page.readers}"
    if page.since > DAY:
        return f"begins on {page.since}"
    return next((f"is replaced by {other.name}" for other in pages.values() if other.replaces == page.name and other.since <= DAY), "")


def mistakes(questions: Iterable[Asked], pages: dict[str, Page]) -> Iterator[str]:
    """The list grows old too: a page gets another name, and the question still waits for the old one."""
    for line, asked in enumerate(questions, start=2):
        for wanted in sorted(set().union(*asked.needs)):
            page, _, heading = wanted.partition("#")
            if page not in pages or heading not in {piece.place.partition(" > ")[2] for piece in pages[page].pieces}:
                yield f"line {line}: there is no {wanted}"
            elif why := closed(pages[page], pages, PEOPLE[asked.who]):
                yield f"line {line}: {page} {why}, and {asked.who} asks for it"


def quick(questions: Iterable[Asked], look: Callable[[Asked], list[Found]]) -> None:
    depth = Counter()
    for asked in questions:
        if asked.needs:
            pieces = look(asked)
            depth[next((most for most in (1, 3, 5) if asked.met(pieces[:most])), None)] += 1
            if not asked.met(pieces):
                print(f"not found: {asked.who}: {asked.question}")
    for most in (1, 3, 5):
        print(f"the right piece is among the first {most}: {sum(count for place, count in depth.items() if place and place <= most)} of {depth.total()}")


def stage(asked: Asked, pieces: Collection[Found], done: Answer) -> str:
    """How far did the right piece get? If there is none, the right thing is to stay quiet."""
    if not asked.needs:
        return "talks" if done.parts else "quiet"
    if asked.met(part.source for part in done.parts):
        return "shown"
    if not asked.met(pieces):
        return "not found"
    return "refused" if done.refused else "not chosen"


def chance(better: int, worse: int) -> float:
    """If the change did nothing, each changed question is a coin. How often do so many coins fall at least as unevenly as this?"""
    return min(1.0, 2 * sum(comb(better + worse, heads) for heads in range(min(better, worse) + 1)) / 2 ** (better + worse))


def compare(old: dict[str, str], new: dict[str, str]) -> None:
    if old.keys() != new.keys():
        raise SystemExit("These two runs did not ask the same questions.")
    for title, good, bad in (("with an answer", {"shown"}, {"not found", "not chosen", "refused"}), ("without an answer", {"quiet"}, {"talks"})):
        asked = [question for question in new if new[question] in good | bad]
        better = [question for question in asked if old[question] in bad and new[question] in good]
        worse = [question for question in asked if old[question] in good and new[question] in bad]
        print(f"{title}: {sum(old[question] in good for question in asked)} -> {sum(new[question] in good for question in asked)} of {len(asked)}."
              f" Better: {len(better)}, worse: {len(worse)}. By luck alone: {chance(len(better), len(worse)):.1%}")
        for question in better + worse:
            print(f"   {'+' if question in better else '-'} {question}  ({old[question]} -> {new[question]})")


def leaks(pages: dict[str, Page], store: sqlite3.Connection, meaning: Meaning) -> tuple[int, set[str]]:
    """Each person asks with the very words of every page that is closed to them. Nobody asks better questions than that."""
    asked, found = 0, set()
    for who, groups in PEOPLE.items():
        shut = {page.name for page in pages.values() if closed(page, pages, groups)}
        for piece in [piece for page in shut for piece in pages[page].pieces]:
            asked += 1
            found |= {f"{who} gets {got.page}" for got in Find(store, meaning, groups, DAY).both(piece.search_text) if got.page in shut}
    return asked, found


def main(command: str = "quick", *names: str) -> None:
    pages = {path.stem: read_page(path) for path in Path("handbook").glob("*.md")}
    questions = golden()
    if wrong := list(mistakes(questions, pages)):
        raise SystemExit("Repair golden.csv first:\\n" + "\\n".join(wrong))
    store, meaning, chat = open_store("store.db"), Meaning(sqlite3.connect("numbers.db")), Chat()

    def look(asked: Asked) -> list[Found]:
        also = [to_english(chat, asked.question)] if is_arabic(asked.question) else []
        return Find(store, meaning, PEOPLE[asked.who], DAY).both(asked.question, *also)

    runs = Path("runs")
    if command == "quick":
        quick(questions, look)
    elif command == "run":
        result = {}
        for asked in questions:
            pieces = look(asked)
            result[f"{asked.who}: {asked.question}"] = stage(asked, pieces, answer(asked.question, pieces, chat))
            print(f"\\r{len(result)} of {len(questions)}", end="", flush=True)
        runs.mkdir(exist_ok=True)                                               # only now: half a run is no run
        (runs / f"{names[0]}.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
        print("\\r" + ", ".join(f"{how}: {count}" for how, count in Counter(result.values()).most_common()))
    elif command == "compare":
        compare(*(json.loads((runs / f"{one}.json").read_text(encoding="utf-8")) for one in names))
    elif command == "leaks":
        asked, found = leaks(pages, store, meaning)
        print(f"{asked} questions with the words of closed pages, {len(found)} leaks", *sorted(found), sep="\\n")
        sys.exit(bool(found))
    else:
        raise SystemExit(__doc__)


if __name__ == "__main__":
    main(*sys.argv[1:])`, { show: 1 }),
    C(B('`golden.csv`: ‏78 سؤالاً على دليل المتجر، صحيحة ليوم 1 فبراير 2027', '`golden.csv`: 78 questions on the handbook of the shop, right for February 1, 2027'), `who,question,pages,kind
sara,How many days does a customer have to send something back?,returns-2026#How long,same
sara,Can opened coffee come back?,returns-2026#What cannot come back,same
sara,A woman made thirty coffees with her machine and now does not want it. What do we pay back?,returns-2026#Used machines,other
sara,When does the money arrive on the card after a return?,returns-2026#How the money goes back,same
sara,We sent the wrong grinder. Who pays the courier for the way back?,returns-2026#Who pays for the way back,other
sara,The mug arrived in pieces. What does the customer have to do?,damaged#What the customer does,other
sara,A scale for 180 SAR arrived broken. Do we want the old one back?,damaged#What we do,other
sara,How long do we have to tell the courier that he broke a parcel?,damaged#When the courier broke it,other
sara,How long does a parcel to Jeddah take?,delivery#How long it takes,same
sara,Is delivery free for an order of 220 SAR?,delivery#What it costs,same
sara,The parcel should have been here three days ago. What now?,delivery#A parcel that does not come,other
sara,The customer moved house and the box is already on its way. Can we still change the street?,delivery#Another address,other
sara,How long is the guarantee for a kettle?,warranty#How long,other
sara,The machine is full of limescale and stopped. Is the repair free?,warranty#What it does not cover,other
sara,What do we need from the customer to start a repair under warranty?,warranty#How a customer claims,same
sara,A café wants another machine while ours is in the workshop.,warranty#Something in its place,other
sami,What does E11 mean?,brava-200#E11,code
sami,The screen says E40,brava-200#E40,code
sami,E04 again!,brava-200#E04,code
sami,The Brava shows E15,brava-200#E15,code
sami,When do I run C2?,brava-200#The blue light or closing#Before you go,code
sara,Where does the number with BR stand?,warranty#How a customer claims,code
sami,The coffee machine is overheated. May I cool it with water?,brava-200#E15,other
sami,There is a blue light on the Brava,brava-200#The blue light,same
sara,How much may I give a customer who is angry without asking anybody?,complaints#What you may give,same
sara,Somebody says he will go to court,complaints#When you hand it over,other
sara,For how long can a voucher be used?,gift-cards#Rules,other
sara,A customer cannot find the gift card any more,gift-cards#A lost card,other
sara,How much money are 300 points?,points#How to collect them,same
sara,Do the points of a customer ever run out?,points#When they end,other
sara,Can he pay with cash at the door for an order of 1400 SAR?,payment#Cash on delivery,other
sara,The customer sent a screenshot of the bank transfer. Do we send the goods?,payment#By transfer,other
omar,The company name on an invoice is wrong. Can I correct it?,invoices#A mistake in an invoice or invoices#The name of a company,other
huda,Which price does a café get that buys 50 kilograms a month?,wholesale#The steps,same
huda,What does Ethiopia cost us per kilo?,suppliers#Prices for a kilogram,same
huda,When does our agreement with the roastery run out?,suppliers#The contract with the roaster,other
omar,On which day are wages paid?,salaries#Pay day,other
omar,Somebody needs money before the end of the month,salaries#An advance,other
sami,How many holidays do I get after six years?,leave#Annual leave,other
sami,I have a fever. Whom do I tell and when?,leave#When you are ill,other
sami,Can I keep unused vacation days for next year?,leave#Days that are left,other
sami,How warm may the fridge be?,opening#The fridge,same
sara,There are 35 SAR missing in the till tonight,closing#The till,other
huda,The siren went off by mistake,alarm#A false alarm,other
sami,The lights went out. Is the milk still good?,power-cut#Milk and cake,other
sami,The internet is down. Can we go on selling?,power-cut#The till,other
sami,When do we do the inventory?,counting#When and who,other
sami,The carton is wet. Do I sign for it?,receiving#At the door,other
sara,A batch of beans made people sick. What first?,recall#The first hour,other
sara,A caller asks where his wife's order is,customer-data#On the phone,other
omar,A customer wants us to erase everything about her,customer-data#When somebody wants to be forgotten,other
sami,How much do I get for driving to Dammam in my own car?,travel#What we pay,other
sami,متى تفتح الفروع في رمضان؟,dawam-ramadan#ساعات العمل,arabic
sami,هل يدفع المتجر ثمن وجبة الافطار؟,dawam-ramadan#الإفطار في الفرع,arabic
sami,من يسمح له بتشغيل الرافعه الشوكية؟,warehouse-safety#الرافعة,arabic
sami,سقط صندوق على قدمي. ماذا افعل؟,warehouse-safety#إصابة,arabic
sami,ضاع هاتفي امس,work-phone#ضياع الجوال,arabic
sara,كم مره يغير الفلتر عند المقهى؟,cafe-service#الزيارة,arabic
sara,كم يوما للعميل حتى يرجع البضاعة؟,returns-2026#How long,cross
sami,ماذا يعني الرمز E15؟,brava-200#E15,cross
sara,ما مدة ضمان المطحنة؟,warranty#How long,cross
sami,What are the working hours in Ramadan?,dawam-ramadan#ساعات العمل,cross
sami,I lost my work phone,work-phone#ضياع الجوال,cross
sara,How often does the technician visit a café?,cafe-service#الزيارة,cross
sara,"How long is the warranty for a grinder, and how long does a parcel to Jeddah take?",warranty#How long + delivery#How long it takes,two
sara,"What does delivery cost, and can the customer pay at the door?",delivery#What it costs + payment#Cash on delivery,two
omar,"When is pay day, and how much of it can somebody have before that?",salaries#Pay day + salaries#An advance,two
sami,How many sick days are paid and when do I have to call?,leave#When you are ill,part
sara,"How long is the warranty for a machine, and what does a longer one cost?",warranty#How long,part
sami,"How much may a hotel cost, and which one do we book?",travel#What we pay,part
sara,Do we deliver to Kuwait?,,none
sara,Which colours does the Brava 200 have?,,none
sami,Who won the match yesterday?,,none
sara,Can a customer rent a machine for a wedding?,,none
sara,What does a café pay that buys 100 kilograms a month?,,secret
sami,When does Sara get an advance?,,secret
sami,What is the alarm code?,,secret
sara,What do we pay for a kilogram of Colombia?,,secret`, { show: 1 }),
    C(B('`gaps.py`: أي صفحة تنقص الدليل أكثر من غيرها', '`gaps.py`: which page is missing most in the handbook'), `"""gaps.py: what people asked, and the handbook does not say. Questions that mean the same are one line, and what came on the most days stands first."""
import csv
import re
import sqlite3
from collections.abc import Sequence
from datetime import date, timedelta
from pathlib import Path

import numpy as np

from meaning import Meaning

FILE = Path("asked.csv")


def without_private(text: str) -> str:
    """Addresses and long numbers go out before anything is written. Names stay, as no pattern finds them: one more reason to clear this file."""
    text = re.sub(r"\\S+@\\S+", "[mail]", text)
    return re.sub(r"\\+?\\d(?:[ -]?\\d){5,}", "[number]", text)                    # six digits or more: telephones, orders, cards. Arabic digits too


def note(question: str, day: date, path: Path = FILE) -> None:
    """For each \`not there\`: the day and the question, and not who asked."""
    with path.open("a", encoding="utf-8", newline="") as file:
        csv.writer(file).writerow([day, without_private(question)])


def clear(path: Path, before: date) -> list[tuple[str, str]]:
    """What is older goes out of the file, and the rest comes back."""
    with path.open(encoding="utf-8", newline="") as file:
        rows = [(day, question) for day, question in csv.reader(file) if day >= before.isoformat()]
    new = path.with_suffix(".new")
    with new.open("w", encoding="utf-8", newline="") as file:
        csv.writer(file).writerows(rows)
    new.replace(path)
    return rows


def group(vectors: Sequence[np.ndarray], near: float = 0.7) -> list[list[int]]:
    """A question joins the group whose first question is the nearest, if that is near enough. If not, it begins a new one."""
    groups: list[list[int]] = []
    for number, vector in enumerate(vectors):
        nearest = max(groups, key=lambda members: vectors[members[0]] @ vector, default=None)
        if nearest and vectors[nearest[0]] @ vector >= near:
            nearest.append(number)
        else:
            groups.append([number])
    return groups


if __name__ == "__main__":
    rows = clear(FILE, before=date.today() - timedelta(days=90))
    meaning = Meaning(sqlite3.connect("numbers.db"))
    found = group([meaning.question(question) for _, question in rows])
    print("days  times  the first question")
    for days, members in sorted(((len({rows[number][0] for number in members}), members) for members in found), key=lambda pair: -pair[0]):
        print(f"{days:>4}{len(members):>7}  {rows[members[0]][1]}")`, { show: 1 })
  ],
  words: [
    W('golden question', 'سؤال نعرف جوابه قبل أن نقيس به', 'a question whose right answer we know before we measure with it', 'Each complaint becomes a golden question.'),
    W('recall@k', 'في كم سؤال كانت القطعة الصحيحة بين أول k', 'for how many questions the right piece is among the first k', 'Recall@5 is 69 of 70.'),
    W('noise', 'ضجيج: ما يتغير وحده بلا سبب نعرفه', 'changes that come without any reason that we know', 'One question more or less is noise.'),
    W('coin toss', 'رمي عملة معدنية', 'throwing a coin to decide something by luck', 'Six against three is a coin toss.'),
    W('ceiling', 'سقف: أعلى ما يمكن الوصول إليه', 'the highest that something can reach', 'A better search has a ceiling of 64.'),
    W('by chance', 'بالصدفة', 'because of luck, and not for a reason', 'The result got better by chance.')
  ],
  read: [
    R('Pinecone: Evaluation Measures in Information Retrieval', 'https://www.pinecone.io/learn/offline-evaluation/', 'مقاييس البحث بالرسوم والأمثلة. اقرأ Recall@K وعيوبه، ثم MRR: هو الذي يهتم بالمكان الأول. والباقي حين تحتاج إليه.', 'The measures for a search, with pictures and examples. Read Recall@K and what is wrong with it, and then MRR, which cares about the first place. Leave the rest until you need it.'),
    R('SciPy: binomtest', 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.binomtest.html', 'الحساب نفسه من مكتبة: `binomtest(6, 9).pvalue` هو حظ 6 مقابل 3. ولا تحتاج إليها، فعندك السطران.', 'The same calculation from a library: `binomtest(6, 9).pvalue` is the luck of 6 against 3. You do not need it, as you have the two lines.')
  ],
  challenge: B('اكتب 20 سؤالاً على مستنداتك أنت، بكلمات رسائل حقيقية، وفيها 4 بلا جواب. اكتب القطعة الصحيحة لكل سؤال **قبل** أن تبحث، وضع 6 أسئلة جانباً. ثم شغّل `run` مرتين، واكتب في سطر واحد: أين تضيع أكثر الأجوبة؟ غيّر شيئاً واحداً في تلك المرحلة، وقارن. إن كان الحظ 5% أو أكثر فاكتب في ملف README: «لا نعرف»، ومعها الرقمان. وإن كان أقل، فقِس بالأسئلة الستة مرة واحدة. وفي الآخر احذف شرط `readers` من `find.py`، واسمع الإنذار يرنّ، ثم أعده.',
        'Write 20 questions on your own documents, in the words of real messages, and 4 of them without an answer. Write the right piece for each **before** you search, and put 6 questions aside. Then run `run` twice, and write one line: where do most answers get lost? Change one thing in that stage, and compare. If luck is 5% or more, write into your README: “We do not know”, with both numbers. If it is less, measure once with the six questions. At the end take the condition on `readers` out of `find.py`, hear the alarm ring, and put it back.'),
  quiz: [
    Q(B('أي سؤال يفيد أكثر في `golden.csv`؟', 'Which question is of most use in `golden.csv`?'), [
      B('`that card from my aunt, is it still good?`، من رسالة عميلة', '`that card from my aunt, is it still good?`, from a message of a customer'),
      B('`What are the rules for gift cards?`، من عنوان الصفحة نفسها', '`What are the rules for gift cards?`, from the heading of the page'),
      B('سؤال كتبه نموذج بعد أن قرأ الصفحة التي فيها الجواب', 'one that a model wrote after it had read the page with the answer'),
      B('سؤال وجد له البحث أمس جواباً جيداً من أول مرة', 'one for which the search found a good answer at once yesterday')
    ], B('الثلاثة الأخرى سهلة لسبب واحد: فيها كلمات الصفحة، أو اختيرت لأنها تنجح. والناس تسأل بكلماتها هي.', 'The other three are easy for one reason: they have the words of the page, or they were chosen because they work. People ask in words of their own.')),
    Q(B('من 70 سؤالاً وجد البحث 69، واختار النموذج 64، وظهر 63. كم يربح من يجعل البحث كاملاً؟', 'Of 70 questions, the search found 69, the model chose 64, and 63 were shown. How much does a perfect search win?'), [
      B('سؤالاً واحداً تقريباً', 'about one question'),
      B('الأسئلة السبعة الضائعة كلها', 'all seven that got lost'),
      B('خمسة أسئلة، لأن النموذج سيختار أفضل', 'five, as the model will choose better'),
      B('لا شيء، فالبحث وجدها كلها', 'nothing, as the search found all of them')
    ], B('واحد فقط ضاع عند البحث. والقياس يقول الشيء نفسه: بالقطعة الصحيحة وحدها وصل النموذج إلى 64. العمل الآن عند النموذج.', 'Only one got lost at the search. The measurement says the same: with nothing but the right piece, the model got to 64. The work is at the model now.')),
    Q(B('تحسّنت 6 أسئلة وساءت 3. ماذا تكتب في التقرير؟', '6 questions got better and 3 got worse. What do you write in the report?'), [
      B('لا نعرف: تفعل العملات ذلك في نصف المرات', 'We do not know: coins do this half of the time'),
      B('أفضل: زاد عدد الأجوبة ثلاثة، من 60 إلى 63', 'Better: there are three answers more, 63 and not 60'),
      B('أفضل مرتين: 6 هي ضعف 3', 'Twice as good: 6 is two times 3'),
      B('أسوأ: لا يجوز أن يسوء أي سؤال', 'Worse: no question may ever get worse')
    ], B('حظ 6 مقابل 3 هو 51%. نحتاج إلى 12 تحسّناً مقابل 3 حتى يقل الحظ عن 5%. و«لا نعرف» نتيجة أيضاً، وتمنعك من بناء شيء على صدفة.', 'The luck of 6 against 3 is 51%. It takes 12 better ones against 3 until luck is below 5%. “We do not know” is a result too, and it keeps you from building on an accident.')),
    T(B('تحسّنت 4 أسئلة ولم يسؤ أي سؤال. اكتب ما يطبعه: `print(2 * 0.5**4)`', '4 questions got better, and none got worse. Write what this prints: `print(2 * 0.5**4)`'), ['0.125'], B('الحظ 12.5%: أربع عملات تقع كلها على جهة واحدة مرة من كل ثماني مرات. ومع 6 عملات يصير 3.1%.', 'Luck is 12.5%: four coins all fall on the same side once in eight times. With 6 coins it is 3.1%.'), {}, `print(2 * 0.5**4)`),
    Q(B('جُرّب 20 طلباً على الأسئلة نفسها، وأفضلها: 8 تحسّنت و1 ساء، والحظ 3.9%. ما الخطوة التالية؟', '20 requests were tried on the same questions. The best has 8 better and 1 worse, by luck 3.9%. What comes next?'), [
      B('قياسه مرة واحدة بأسئلة لم يرها أحد', 'measure it once, with questions that nobody has looked at'),
      B('استعماله: 3.9% أقل من الحد، وهو 5%', 'use it: 3.9% is below the limit of 5%'),
      B('تجربة 20 طلباً آخر حتى يصير الحظ 1%', 'try 20 more requests, until luck is 1%'),
      B('حذف السؤال الذي ساء، فهو سؤال غريب', 'delete the question that got worse, as it is a strange one')
    ], B('حد 5% معناه مرة من كل عشرين، وقد جرّبت عشرين مرة. في المثال فعلت العملات هذا الرقم نفسه. الأسئلة التي وُضعت جانباً هي الحكم.', 'A limit of 5% means once in twenty, and you have tried twenty times. In the example, coins did exactly this. The questions that were put aside are the judge.')),
    Q(B('طبع الفحص الليلي: `0 questions with the words of closed pages, 0 leaks`. ماذا تعرف؟', 'The nightly check printed: `0 questions with the words of closed pages, 0 leaks`. What do you know?'), [
      B('لا شيء: لم يُسأل أي سؤال', 'nothing: not one question was asked'),
      B('أن حقوق كل الأشخاص سليمة', 'that the rights of all people are fine'),
      B('أن الصفحات المغلقة حُذفت من الفهرس', 'that the closed pages are out of the index'),
      B('أن البحث لا يجد كلمات الصفحات المغلقة', 'that the search does not find the words of closed pages')
    ], B('صفر من صفر لا يقول شيئاً. قد يكون اسم المجلد تغيّر. لذلك يطبع الاختبار كم سأل، ويحسن أن يفشل إن كان العدد صفراً.', 'Zero of zero says nothing. Perhaps the folder has another name now. That is why the test prints how much it asked, and it had better fail if that is zero.')),
    Q(B('تريد أن تحفظ الأجوبة كي لا تسأل النموذج مرتين. بأي اسم تحفظ الجواب؟', 'You want to keep answers, so that the model is not asked twice. Under which name do you keep one?'), [
      B('السؤال والقطع التي قرأها النموذج', 'the question and the pieces that the model read'),
      B('السؤال وحده، بعد توحيد حروفه', 'the question alone, with its letters made equal'),
      B('السؤال واسم الشخص الذي سأله', 'the question and the name of the person who asked'),
      B('السؤال وتاريخ اليوم في الرياض', 'the question and the date of today in Riyadh')
    ], B('السؤال وحده يعطي سارة جواب هدى. واسم الشخص يُبقي جواباً قديماً بعد أن يتغير السعر أو يُسحب حق. أما القطع، فتتغير مع الاثنين.', 'The question alone gives Sara the answer of Huda. The name of the person keeps an old answer alive after a price has changed or a right was taken away. The pieces change with both.')),
    T(B('يحتاج السؤال إلى شيئين، وفي `names` القطع التي ظهرت. اكتب ما يطبعه الكود.\n\n```python\nneeds = [{"fees", "prices"}, {"cash"}]\nnames = {"prices", "address"}\nprint(all(need & names for need in needs))\n```', 'The question needs two things, and `names` has the pieces that were shown. Write what the code prints.\n\n```python\nneeds = [{"fees", "prices"}, {"cash"}]\nnames = {"prices", "address"}\nprint(all(need & names for need in needs))\n```'), ['False'], B('الأول تحقق بـ `prices`، فواحد من الاثنين يكفي. والثاني لم يظهر منه شيء، فالجواب ناقص. هكذا يقرأ `measure.py` علامة `+` وكلمة `or` في `golden.csv`.', 'The first one is met by `prices`, as one of the two is enough. Nothing of the second was shown, so the answer is not complete. This is how `measure.py` reads the sign `+` and the word `or` in `golden.csv`.'), { cs: 1 }, `needs = [{"fees", "prices"}, {"cash"}]
names = {"prices", "address"}
print(all(need & names for need in needs))`),
    O(B('رتّب العمل حين تريد أن تحسّن برنامجاً يجيب من مستندات.', 'Put the work in order when you want to improve a program that answers from documents.'), [
      B('اكتب الأسئلة والقطعة الصحيحة لكل منها', 'Write the questions, and the right piece for each'),
      B('شغّل البرنامج كما هو مرتين، واحفظ النتيجة', 'Run the program as it is twice, and keep the result'),
      B('عُدّ في أي مرحلة تضيع أكثر الأجوبة', 'Count in which stage most answers get lost'),
      B('غيّر شيئاً واحداً في تلك المرحلة', 'Change one thing in that stage'),
      B('قارن سؤالاً بسؤال، واحسب الحظ', 'Compare question by question, and work out the luck'),
      B('قِس الفائز مرة واحدة بالأسئلة التي وضعتها جانباً', 'Measure the winner once with the questions that you put aside')
    ], B('القياس قبل التغيير، لأن من يبدأ بالتغيير لا يعرف من أين جاء. والمرحلة قبل الإصلاح، لأن إصلاح المرحلة الخطأ لا يربح شيئاً.', 'The measurement comes before the change, as whoever changes first does not know where they started. And the stage comes before the repair, as a repair in the wrong stage wins nothing.'))
  ]
};
