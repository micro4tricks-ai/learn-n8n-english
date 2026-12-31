// modules.html: machine learning and the statistics behind it, without libraries
// (type «module», assets/js/modules.js). Every example runs on plain Python.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'ml', order: 19, kind: 'ls', type: 'module',
  title: T('تعلّم الآلة والأرقام التي تخدعك', 'Machine learning, and the numbers that fool you'),
  nav: T('تعلّم الآلة', 'Machine learning'),
  desc: T('قبل أن تدرّب نموذجاً أو تشتري واحداً: كيف تعرف أن الرقم صادق؟ متوسطات، وإنذارات كاذبة، وتجارب، وتسريب، وحدود تختارها من التكلفة. وكل نموذج هنا مبني من الصفر بلا مكتبات، فتعرف ما في داخله.',
    'Before you train a model or buy one: how do you know that the number is honest? Averages, false alarms, experiments, leaks, and limits chosen from cost. Every model here is built from nothing, with no libraries, so you know what is inside.'),
  items: [
    C(['المتوسط يخفي القصة', 'The average hides the story'],
      ['«متوسط وقت الموافقة 20 دقيقة»، بينما تسعة من كل عشرة طلبات انتهت في عشر دقائق أو أقل. طلب واحد طويل سحب الرقم.\n\n- **الوسيط** (median): الحالة التي في المنتصف.\n- **p90**: تسعون بالمئة من الناس انتظروا هذا أو أقل. وهو ما يشعر به صاحب الحظ السيئ.\n- **المتوسط** تحتاج إليه عندما تريد المجموع: المتوسط × العدد.\n\n**القاعدة:** الوسيط و p90 للانتظار والمال، ولا تعرض متوسطاً دون **العدد** الذي خلفه.',
       '«The average approval takes 20 minutes», while nine requests of every ten ended in ten minutes or less. One long request pulled the number up.\n\n- The **median**: the case in the middle.\n- **p90**: ninety percent of people waited this long or less. It is what the unlucky person feels.\n- You need the **mean** when you want a total: mean × count.\n\n**The rule:** median and p90 for waiting and money, and never show an average without the **count** behind it.'],
      [{ run: 'py', code: R`from math import ceil
from statistics import mean, median
minutes = [4, 5, 5, 6, 6, 7, 8, 9, 10, 140]

p90 = sorted(minutes)[ceil(0.9 * len(minutes)) - 1]
print("mean  ", mean(minutes))
print("median", median(minutes))
print("p90   ", p90)
print("faster than the mean:", sum(m < mean(minutes) for m in minutes), "of", len(minutes))`, out: 'mean   20\nmedian 6.5\np90    10\nfaster than the mean: 9 of 10' }]),
    C(['كاشف ممتاز، وأغلب إنذاراته كاذبة', 'An excellent detector whose alarms are mostly false'],
      ['كاشف يمسك 90% من الحالات السيئة، ويخطئ في 5% فقط من السليمة. يبدو رائعاً. لكن إذا كانت حالة واحدة من كل مئة سيئة، فستكون **أغلب** إنذاراته كاذبة، لأن السليمة كثيرة جداً، و5% من الكثير كثير.\n\nهذا اسمه **المعدل الأساسي** (base rate)، وهو سبب إهمال الناس للتنبيهات بعد أسبوع.\n\n**القاعدة:** قبل أن تشتري كاشفاً أو تبني واحداً، احسب بيدك: من كل 10,000 حالة حقيقية، كم إنذاراً صحيحاً وكم كاذباً؟ وهذا ينطبق على نموذج لغوي يصنّف الرسائل كما ينطبق على أي كاشف.',
       'A detector catches 90% of the bad cases and is wrong about only 5% of the good ones. It sounds great. But if one case in a hundred is bad, **most** of its alarms are false, because the good ones are so many, and 5% of a lot is a lot.\n\nThis is called the **base rate**, and it is why people ignore the alerts after a week.\n\n**The rule:** before you buy or build a detector, work it out by hand: of 10,000 real cases, how many true alarms and how many false ones? It is true for a language model that sorts messages, as for any detector.'],
      [{ run: 'py', code: R`def alarms(cases, bad_share, catches, wrongly_flags):
    bad = cases * bad_share
    true, false = bad * catches, (cases - bad) * wrongly_flags
    return f"{true:.0f} true, {false:.0f} false: {true / (true + false):.0%} of alarms are real"

print("1 in 100 is bad: ", alarms(10_000, 0.01, 0.90, 0.05))
print("1 in 10 is bad:  ", alarms(10_000, 0.10, 0.90, 0.05))`, out: '1 in 100 is bad:  90 true, 495 false: 15% of alarms are real\n1 in 10 is bad:   900 true, 450 false: 67% of alarms are real' }]),
    C(['هل الفرق حقيقي أم مصادفة؟', 'Is the difference real, or luck?'],
      ['جرّبت رسالة ترحيب جديدة فردّ العملاء أسرع. هل الرسالة هي السبب، أم حظ خمسة عملاء؟ طريقة لا تحتاج إلى معادلة: **اخلط الأسماء.** إذا كانت الرسالتان متساويتين فالأرقام العشرة كان يمكن أن توزَّع بأي شكل. فكم توزيعاً من كل الممكن يعطي فرقاً بهذا الحجم؟ هذه النسبة هي **p-value**.\n\nو p-value ليست «احتمال أن الفكرة خاطئة»، بل «كم يندر هذا الفرق لو لم يكن هناك فرق».\n\nولتجربة عادلة:\n\n- اكتب قبل البدء: مقياس واحد، والعدد، وتاريخ النهاية.\n- وزّع الناس عشوائياً، وليبق كل شخص في نسخته.\n- لا تتوقف عند أول يوم جيد: النظر كل يوم والتوقف عند الفوز يصنع انتصارات وهمية.\n- إذا اختبرت عشرين فكرة لا تنفع، فستنجح واحدة تقريباً بالمصادفة.',
       'You tried a new welcome message and customers replied faster. Was it the message, or the luck of five customers? A way that needs no formula: **shuffle the labels.** If the two messages were equal, the ten numbers could have been dealt in any way. So of all possible deals, how many give a gap this large? That share is the **p-value**.\n\nA p-value is not «the chance that the idea is wrong»; it is «how rare this gap would be if there were no difference».\n\nFor a fair test:\n\n- Write down before you start: one metric, the size, the end date.\n- Assign people at random, and keep each person in their version.\n- Do not stop at the first good day: looking daily and stopping at a win makes false wins.\n- Test twenty useless ideas and about one will win by luck.'],
      [{ run: 'py', code: R`from itertools import combinations
from statistics import mean

def p_value(a, b):
    everything, gap = a + b, abs(mean(a) - mean(b))
    deals = list(combinations(range(len(everything)), len(a)))
    as_large = 0
    for deal in deals:
        x = [everything[i] for i in deal]
        y = [everything[i] for i in range(len(everything)) if i not in deal]
        as_large += abs(mean(x) - mean(y)) >= gap - 1e-9
    return f"{as_large} of {len(deals)} deals, p = {as_large / len(deals):.3f}"

print("clear gap:  ", p_value([30, 32, 35, 38, 40], [18, 20, 22, 25, 28]))
print("mixed up:   ", p_value([20, 24, 31, 35, 40], [18, 25, 27, 33, 38]))`, out: 'clear gap:   2 of 252 deals, p = 0.008\nmixed up:    186 of 252 deals, p = 0.738' }]),
    C(['المجموع يقول شيئاً، وكل قسم يقول عكسه', 'The total says one thing, and every part says the opposite'],
      ['بوت يحل 68% من التذاكر، والموظفون 50%. نستبدل الموظفين؟ انظر داخل كل نوع: الموظفون **أفضل في السهل وفي الصعب معاً**. ما حدث أن البوت أخذ السهل، والموظفين أخذوا الصعب.\n\nالعامل الخفي هنا هو نوع التذكرة. وفي بيانات الشركات هو غالباً **الحجم**: العميل الكبير يفعل من كل شيء أكثر، فيبدو كل شيء سبباً لبقائه.\n\n**القاعدة:** لـ **ترتيب** الحالات يكفي الارتباط. أما لـ **تغيير** شيء فقارن المتشابه بالمتشابه، ثم جرّب.',
       'A bot solves 68% of the tickets and people solve 50%. Replace the people? Look inside each kind: people are **better at the easy ones and at the hard ones**. What happened is that the bot was given the easy ones and people were given the hard ones.\n\nThe hidden factor here is the kind of ticket. In business data it is usually **size**: a big customer does more of everything, so everything looks like a reason for staying.\n\n**The rule:** to **rank** cases, correlation is enough. To **change** something, compare like with like, then run an experiment.'],
      [{ run: 'py', code: R`#            solved, all
tickets = {("bot", "easy"): (160, 200), ("bot", "hard"): (10, 50),
           ("people", "easy"): (45, 50), ("people", "hard"): (80, 200)}

for who in ("bot", "people"):
    mine = {kind: t for (w, kind), t in tickets.items() if w == who}
    total = sum(s for s, _ in mine.values()) / sum(n for _, n in mine.values())
    print(f"{who:7} overall {total:.0%} | " + " | ".join(f"{kind} {s / n:.0%} of {n}" for kind, (s, n) in mine.items()))`, out: 'bot     overall 68% | easy 80% of 200 | hard 20% of 50\npeople  overall 50% | easy 90% of 50 | hard 40% of 200' }]),
    C(['هل تحتاج إلى نموذج أصلاً؟', 'Do you need a model at all?'],
      ['لا تستخدم تعلّم الآلة عندما: القاعدة معروفة أو يحددها القانون، أو خطأ واحد غير مقبول، أو لن يفعل أحد شيئاً بالجواب، أو لا توجد نتائج سابقة تتعلم منها.\n\nوإذا استخدمته فاكتب الهدف في جملة واحدة كاملة:\n\nلكل **فاتورة**، **يوم إصدارها**، توقّع **هل ستتأخر** **أكثر من 15 يوماً**، ليتصل **المحاسب** بالعميل مبكراً.\n\nخمسة أشياء: الوحدة، واللحظة، والنتيجة، والمدة، والشخص الذي سيتصرف. إذا لم تستطع كتابتها فالمشكلة ليست تقنية. ثم صنّف 50 حالة بيدك: إن اختلف شخصان في التصنيف فلن يتعلم النموذج شيئاً ثابتاً.\n\n**الترتيب:** قاعدة بسيطة، ثم نموذج جاهز، ثم تدريب نموذجك في النهاية.',
       'Do not use machine learning when the rule is known or set by law, when a single error is unacceptable, when nobody will act on the answer, or when there are no past outcomes to learn from.\n\nIf you do use it, write the aim in one full sentence:\n\nFor each **invoice**, **on the day it is issued**, predict **whether it will be late** **by more than 15 days**, so that **the accountant** can call the customer early.\n\nFive things: the unit, the moment, the outcome, the horizon, and the person who will act. If you cannot write it, the problem is not technical. Then label 50 cases by hand: if two people disagree about the labels, the model has nothing steady to learn.\n\n**The order:** a simple rule, then a ready model, and training your own last.']),
    C(['التسريب: نموذج يعرف الجواب مسبقاً', 'A leak: a model that already knows the answer'],
      ['99% من أول محاولة خبر سيئ. أغلب الظن أن معلومة من المستقبل دخلت إلى التدريب: حالة تغيّرت **بعد** الحدث، أو مجموع اليوم استُخدم لقرار مارس، أو العميل نفسه في جهتي التقسيم.\n\nفي المثال: «عدد رسائل التذكير» يتنبأ بالتأخير تماماً، لأن التذكير لا يُرسَل إلا لمن تأخر! ويوم الإصدار تكون القيمة صفراً للجميع، فلا يمسك أحداً.\n\n**القاعدة:** اكتب بجانب كل عمود **متى يصبح معروفاً**. إذا كان بعد لحظة القرار فاحذفه.\n\nوقسّم البيانات كما ستعيش: البيانات المؤرخة تُقسَّم **بالتاريخ** (تعلّم من الماضي واختبر على ما بعده)، وصفوف العميل الواحد تبقى في جهة واحدة. وجزء الاختبار الأخير يُفتح **مرة واحدة**.',
       '99% on the first try is bad news. Most likely some information from the future got into the training: a status that changed **after** the event, today’s total used for a decision in March, or the same customer on both sides of the split.\n\nIn the example, «number of reminders» predicts lateness perfectly, because a reminder is sent only to those who are late! On the day of issue the value is zero for everybody, so it catches nobody.\n\n**The rule:** beside every column write **when it becomes known**. If that is after the moment of decision, drop it.\n\nAnd split the data the way it will live: dated rows are split **by date** (learn from the past, test on what came after), and the rows of one customer stay on one side. The last test part is opened **once**.'],
      [{ run: 'py', code: R`#  (reminders on the day of issue, reminders today, was it late?)
invoices = [(0, 0, False)] * 7 + [(0, 2, True), (0, 1, True), (0, 3, True)]

def score(which):
    guesses = [row[which] > 0 for row in invoices]
    right  = sum(g == row[2] for g, row in zip(guesses, invoices))
    caught = sum(g and row[2] for g, row in zip(guesses, invoices))
    return f"{right} of 10 right, {caught} of 3 late ones caught"

print("on the finished table:", score(1))
print("on the day of issue:  ", score(0))`, out: 'on the finished table: 10 of 10 right, 3 of 3 late ones caught\non the day of issue:   7 of 10 right, 0 of 3 late ones caught' }]),
    C(['اهزم أرخص قاعدة أولاً', 'Beat the cheapest rule first'],
      ['«دقة 88%» لا تعني شيئاً وحدها. إذا كانت 90% من الفواتير تُدفع في موعدها، فقاعدة «لا أحد يتأخر» دقتها 90%، ولا فائدة منها. هذا هو **خط الأساس** (baseline).\n\nاعدّ أربع خانات: أمسكتَه، فاتك، إنذار كاذب، تركتَه بحق. ومنها رقمان:\n\n- **precision**: من بين إنذاراتي، كم كان صحيحاً؟\n- **recall**: من بين الحالات الحقيقية، كم أمسكت؟\n\nثم ضع **سعراً** لكل خطأ. في المثال نموذج **أقل دقة** يوفر نصف الخسارة، لأن فوات فاتورة متأخرة يكلف 180 والاتصال بلا داع يكلف 20.\n\n**القاعدة:** نموذج لا يهزم خط الأساس بوضوح على بيانات لم يرها لا يُستخدم.',
       '«88% accuracy» means nothing alone. If 90% of invoices are paid on time, the rule «nobody is late» is 90% accurate, and useless. That is the **baseline**.\n\nCount four boxes: caught, missed, false alarm, rightly left alone. Two numbers come from them:\n\n- **precision**: of my alarms, how many were right?\n- **recall**: of the real cases, how many did I catch?\n\nThen put a **price** on each error. In the example a **less accurate** model halves the loss, because missing a late invoice costs 180 and an unnecessary call costs 20.\n\n**The rule:** a model that does not clearly beat the baseline on data it has not seen is not used.'],
      [{ run: 'py', code: R`def report(name, caught, missed, false_alarm, all_cases=200):
    right = all_cases - missed - false_alarm
    precision = f"{caught / (caught + false_alarm):.0%}" if caught + false_alarm else "none"
    print(f"{name:14} accuracy {right / all_cases:.1%}  precision {precision:>4}  recall {caught / (caught + missed):.0%}"
          f"  cost {missed * 180 + false_alarm * 20}")

report("nobody is late", caught=0,  missed=20, false_alarm=0)
report("the model",      caught=12, missed=8,  false_alarm=15)`, out: 'nobody is late accuracy 90.0%  precision none  recall 0%  cost 3600\nthe model      accuracy 88.5%  precision  44%  recall 60%  cost 1740' }]),
    C(['الحد قرار عمل، لا رقم 0.5', 'The limit is a business decision, not 0.5'],
      ['النموذج يعطي درجة، وأنت تختار متى تتصرف. الرقم 0.5 لا معنى له إلا إذا كان الخطآن بالسعر نفسه.\n\n- إذا كانت الدرجات احتمالات صادقة، فتصرّف عندما يزيد الاحتمال على: `سعر الإنذار الكاذب ÷ (سعر الإنذار الكاذب + سعر الفوات)`.\n- إذا كانت طاقة الفريق 20 حالة في اليوم، فرتّب وخذ أعلى 20، وانسَ الحد.\n- وتأكد من **صدق الدرجات**: من بين ما أُعطي 0.8، هل يحدث نحو 80% فعلاً؟ والثقة التي يكتبها نموذج لغوي عن نفسه («واثق 95%») ليست احتمالاً محسوباً.\n\nجرّب كل حد على بياناتك واحسب التكلفة، كما في المثال.',
       'The model gives a score; you choose when to act. 0.5 has no meaning unless both errors cost the same.\n\n- If the scores are honest probabilities, act when the probability is above: `cost of a false alarm ÷ (cost of a false alarm + cost of a miss)`.\n- If the team can handle 20 cases a day, sort, take the top 20, and forget the limit.\n- Check that **the scores are honest**: of the cases given 0.8, do about 80% really happen? The confidence a language model writes about itself («95% sure») is not a calculated probability.\n\nTry every limit on your own data and work out the cost, as in the example.'],
      [{ run: 'py', code: R`scored = [(0.95, 1), (0.80, 1), (0.70, 0), (0.60, 1), (0.45, 0), (0.40, 0), (0.30, 1), (0.20, 0), (0.10, 0), (0.05, 0)]
FALSE_ALARM, MISS = 1, 5

def cost(limit):
    return sum(FALSE_ALARM if score >= limit and not real else MISS if score < limit and real else 0 for score, real in scored)

for limit in (0.9, 0.5, 0.3, 0.2, 0.0):
    print(f"act from {limit:.1f}: cost {cost(limit)}")
best = min((s for s, _ in scored), key=cost)
print("cheapest limit:", best)`, out: 'act from 0.9: cost 15\nact from 0.5: cost 6\nact from 0.3: cost 3\nact from 0.2: cost 4\nact from 0.0: cost 6\ncheapest limit: 0.3' }]),
    C(['أول نموذج من الصفر: خط يتعلم', 'A first model from nothing: a line that learns'],
      ['نريد زمن المهمة من عدد عناصرها. النموذج سطر واحد: `الزمن = وزن × العدد + بداية`. و«التعلّم» هو تكرار ثلاث خطوات: خمّن، قس الخطأ (متوسط مربعات الفروق)، حرّك الرقمين قليلاً في الاتجاه الذي يقلل الخطأ.\n\n**حجم الخطوة** تختاره أنت، وهو أشهر سبب للفشل: خطوة صغيرة تصل ببطء، وخطوة كبيرة تقفز فوق الهدف ويكبر الخطأ في كل مرة حتى يصبح `nan`. عندها اقسم الخطوة على عشرة.\n\nوالشبكة العصبية تفعل الشيء نفسه، لكن بملايين الأرقام بدل رقمين.',
       'We want the time of a job from the number of items in it. The model is one line: `time = weight × items + start`. «Learning» is repeating three steps: guess, measure the error (the mean of the squared differences), and move both numbers a little in the direction that lowers the error.\n\nYou choose **the size of the step**, and it is the usual cause of failure: a small step gets there slowly; a large one jumps over the target, and the error grows each time until it becomes `nan`. Then divide the step by ten.\n\nA neural network does the same, with millions of numbers in place of two.'],
      [{ run: 'py', code: R`items, seconds = [1, 2, 3, 4], [5, 7, 9, 11]

def train(step, rounds):
    w = b = 0.0
    for _ in range(rounds):
        errors = [w * x + b - y for x, y in zip(items, seconds)]
        w -= step * 2 * sum(e * x for e, x in zip(errors, items)) / len(items)
        b -= step * 2 * sum(errors) / len(items)
    loss = sum((w * x + b - y) ** 2 for x, y in zip(items, seconds)) / len(items)
    return f"time = {w:.2f} x items + {b:.2f}, error {loss:.3g}"

print("1 round:           ", train(0.05, 1))
print("2000 rounds:       ", train(0.05, 2000))
print("step too large, 10:", train(0.20, 10))`, out: '1 round:            time = 2.25 x items + 0.80, error 2.56\n2000 rounds:        time = 2.00 x items + 3.00, error 4.54e-27\nstep too large, 10: time = -13329.87 x items + -4532.71, error 1.66e+09' }]),
    C(['من الأقرب؟ ولماذا تضلّلك الوحدة', 'Who is nearest, and how the unit misleads you'],
      ['البحث الذكي والتوصيات و RAG كلها تسأل السؤال نفسه: **ما الأقرب؟** كل صف نقطة، والمسافة بين نقطتين تُحسب. لكن العمود ذا الأرقام الكبيرة يبتلع الباقي: فرق 100 ريال يغلب فرق 7 طلبات، مع أن الطلبات أهم.\n\nالعلاج: اقسم كل عمود على **انتشاره** (الانحراف المعياري) قبل القياس، واحسب هذا الرقم من بيانات التدريب وحدها ثم استخدمه نفسه في التشغيل.\n\nوللنصوص نستخدم **تشابه الاتجاه** (cosine): يتجاهل طول النص وينظر إلى معناه.',
       'Smart search, recommendations and RAG all ask the same question: **what is nearest?** Each row is a point, and the distance between two points can be calculated. But the column with large numbers swallows the rest: a gap of 100 riyals beats a gap of 7 orders, although the orders matter more.\n\nThe cure: divide each column by its **spread** (the standard deviation) before measuring. Work that number out from the training data only, and use the same number in production.\n\nFor texts we use **the likeness of direction** (cosine): it ignores the length of the text and looks at what it is about.'],
      [{ run: 'py', code: R`from math import dist, hypot
new = (10, 1000)                                    # orders, riyals spent
known = {"A (left)": (2, 1010), "B (stayed)": (9, 1100)}

def nearest(spread):
    scale = lambda p: [v / s for v, s in zip(p, spread)]
    return min(known, key=lambda name: dist(scale(new), scale(known[name])))
print("raw numbers:", nearest((1, 1)))
print("rescaled:   ", nearest((4, 500)))

def cosine(a, b): return sum(x * y for x, y in zip(a, b)) / hypot(*a) / hypot(*b)
short, long, other = (1, 2, 0), (10, 20, 0), (0, 1, 5)       # how often three words appear
print(f"same topic, longer text: {cosine(short, long):.2f} | another topic: {cosine(short, other):.2f}")`, out: 'raw numbers: A (left)\nrescaled:    B (stayed)\nsame topic, longer text: 1.00 | another topic: 0.18' }]),
    C(['حفظ أم فهم؟', 'Memorised, or understood?'],
      ['نموذج يتألق في العرض ثم يفشل بعد شهر قد **حفظ** أمثلة التدريب بأخطائها. اسمه overfitting. وعلامته: نتيجة ممتازة على التدريب، وأسوأ بوضوح على بيانات جديدة.\n\nفي المثال نموذج يسأل **أقرب جار واحد**: يصيب 100% في التدريب، لأن كل نقطة أقرب إلى نفسها! ونموذج يسأل 15 جاراً يخطئ أكثر في التدريب، ويصيب أكثر فيما لم يره. خُمس التصنيفات عندنا مقلوب عمداً، كما في الواقع.\n\n**القاعدة:** اطبع الرقمين دائماً جنباً إلى جنب: التدريب والجديد. فجوة كبيرة: بسّط النموذج، أو قلّل الأعمدة. كلاهما ضعيف: تحتاج إلى أعمدة أفضل، لا إلى صفوف أكثر.',
       'A model that shines in the demo and fails a month later may have **memorised** the training cases, mistakes included. That is overfitting. Its sign: excellent on the training data, clearly worse on new data.\n\nIn the example one model asks **the single nearest neighbour**: it is 100% right on the training data, because every point is nearest to itself! Another asks 15 neighbours: it is wrong more often on the training data and right more often on data it has not seen. One label in five is flipped on purpose, as happens in real life.\n\n**The rule:** always print both numbers side by side, training and new. A big gap: make the model simpler, or use fewer columns. Both are poor: you need better columns, not more rows.'],
      [{ run: 'py', code: R`import random
random.seed(7)
def cases(n):                                         # large invoices are paid late, but 1 label in 5 is wrong
    sizes = [random.random() * 100 for _ in range(n)]
    return [(s, (s > 50) != (random.random() < 0.2)) for s in sizes]
train, new = cases(200), cases(1000)

def guess(size, k):
    near = sorted(train, key=lambda c: abs(c[0] - size))[:k]
    return sum(late for _, late in near) * 2 > k
def right(data, k): return sum(guess(s, k) == late for s, late in data) / len(data)

for k in (1, 15):
    print(f"{k:2} neighbours: training {right(train, k):.0%}, new cases {right(new, k):.0%}")`, out: ' 1 neighbours: training 100%, new cases 64%\n15 neighbours: training 78%, new cases 76%' }]),
    C(['داخل الشبكة العصبية، بأرقام صغيرة', 'Inside a neural network, in small numbers'],
      ['وحدة واحدة = مجموع موزون ثم **انحناءة** (مثل «هل زاد على حد؟»). ووحدة واحدة ترسم خطاً مستقيماً فقط، فلا تستطيع أن تقول «واحد منهما بالضبط، لا الاثنان». طبقتان تستطيعان. ودون الانحناءة تنهار الطبقات كلها إلى خط واحد مهما كثرت.\n\nو**الانتباه** (attention)، وهو قلب نماذج اللغة، ثلاث خطوات: أعطِ كل كلمة درجة صلة، حوّل الدرجات إلى أوزان مجموعها 1، ثم اخلط بحسب الأوزان. هكذا تأخذ كلمة «هو» معناها ممن قبلها.\n\n**متى تستخدمها؟** للصور والصوت والنص، بنموذج جاهز غالباً. أما جدول من بضعة آلاف صف فجرّب له الانحدار ثم الأشجار (gradient boosting) أولاً.\n\nوالنموذج المولِّد يعطي ما يبدو **مألوفاً**، لا ما هو **صحيح**: يكتب المسودة، ويقرر غيره.',
       'One unit = a weighted sum, then a **bend** (such as «is it above a limit?»). A single unit draws only a straight line, so it cannot say «exactly one of them, not both». Two layers can. Without the bend, all the layers collapse into one straight line, however many there are.\n\n**Attention**, the heart of language models, is three steps: give each word a score for relevance, turn the scores into weights that add up to 1, then mix by those weights. That is how the word «he» gets its meaning from the words before it.\n\n**When to use them?** For images, sound and text, usually with a ready model. For a table of a few thousand rows, try regression and then trees (gradient boosting) first.\n\nA generative model gives what looks **usual**, not what is **true**: it writes the draft, and something else decides.'],
      [{ run: 'py', code: R`from math import exp
on = lambda total, limit: int(total > limit)               # the bend

for a, b in ((0, 0), (0, 1), (1, 0), (1, 1)):
    any_of_them, both = on(a + b, 0.5), on(a + b, 1.5)     # first layer
    print(a, b, "-> exactly one?", on(any_of_them - both, 0.5))   # second layer

scores, values = [2, 1, 0], [10, 20, 30]                   # attention over three words
weights = [exp(s) / sum(map(exp, scores)) for s in scores]
print("weights:", [round(w, 2) for w in weights], "mix:", round(sum(w * v for w, v in zip(weights, values)), 1))`, out: '0 0 -> exactly one? 0\n0 1 -> exactly one? 1\n1 0 -> exactly one? 1\n1 1 -> exactly one? 0\nweights: [0.67, 0.24, 0.09] mix: 14.2' }]),
    C(['النموذج يشيخ: راقب ثلاثة أشياء', 'A model ages: watch three things'],
      ['ثلاثة أمور منفصلة تتغير بعد النشر: **المدخلات** (عملاء من نوع جديد)، و**العلاقة** (ما كان علامة تأخير لم يعد)، و**النتيجة** (أصبح يخطئ أكثر).\n\n- قبل النداء: هل الحقول موجودة، وفي مدى التدريب؟ وبعده: هل الجواب ممكن؟ إن لم يكن، فارجع إلى القاعدة أو إلى شخص.\n- استخدم **دالة تجهيز واحدة** للتدريب وللتشغيل. نسختان مختلفتان قليلاً تفشلان في صمت.\n- سجّل المدخل والجواب ونسخة النموذج، ثم النتيجة الحقيقية عندما تُعرف.\n- أطلق على مراحل: حالات قديمة، ثم بجانب الطريقة الحالية دون أثر، ثم نسبة صغيرة، ثم الجميع.\n\nوللإنذار انظر إلى **حجم** التغير، لا إلى دلالته الإحصائية وحدها: مع بيانات كثيرة يصبح كل فرق تافه «دالاً».',
       'Three separate things change after release: the **inputs** (a new kind of customer), the **relationship** (what was a sign of lateness no longer is), and the **result** (it is wrong more often).\n\n- Before the call: are the fields there, and in the training range? After it: is the answer possible? If not, go back to the rule or to a person.\n- Use **one preparation function** for training and for live use. Two slightly different copies fail in silence.\n- Log the input, the answer and the model version, and later the true outcome.\n- Release in steps: old cases, then running silently beside the current way, then a small share, then everyone.\n\nFor the alarm, look at the **size** of the change, not only at its statistical significance: with a lot of data every trivial gap becomes «significant».'],
      [{ run: 'py', code: R`from math import sqrt
def drift(train_mean, spread, new_mean, rows):
    surprise = (new_mean - train_mean) / (spread / sqrt(rows))      # how unlikely by luck
    size     = (new_mean - train_mean) / spread                     # how large in practice
    act = surprise > 3 and size > 0.2
    return f"surprise {surprise:.1f}, size {size:.2f} -> {'look into it' if act else 'ignore'}"

print("25 rows, mean 57:      ", drift(50, 10, 57, 25))
print("10,000 rows, mean 50.5:", drift(50, 10, 50.5, 10_000))`, out: '25 rows, mean 57:       surprise 3.5, size 0.70 -> look into it\n10,000 rows, mean 50.5: surprise 5.0, size 0.05 -> ignore' }]),
    C(['حالة كاملة: العملاء الذين يرحلون', 'A whole case: customers who leave'],
      ['1. **عرّف:** نسبة الرحيل = من كان عندك أول الشهر ورحل ÷ من كان عندك أول الشهر. العملاء الجدد لا يدخلون، وهذا الخطأ يجمّل الرقم.\n2. **اختر اللحظة:** انظر إلى العميل **قبل** قراره بأسبوعين مثلاً. بيانات آخر يوم تصف الوداع فقط.\n3. **اشرح أولاً:** رتّب العملاء بحسب مقياس واحد، وقسّمهم عشر مجموعات، وارسم نسبة الرحيل في كل واحدة. كثيراً ما تكفي هذه الصورة دون نموذج.\n4. **مقاييس أفضل:** النِّسَب (أخطاء لكل 100 تشغيل)، والتغير عن ماضي العميل نفسه.\n5. **ثم توقّع:** الدرجة تقول من تتصل به، والمقاييس تقول فيمَ تتحدث.\n6. **أثبت:** التوقع لا يمنع أحداً من الرحيل. الفعل يمنع، ولا يثبت ذلك إلا مجموعة صغيرة عشوائية لم تتصل بها.\n\nوالنسبة تتراكم: 4% في الشهر ليست 48% في السنة، بل نحو 39%.',
       '1. **Define:** churn = those you had on the first of the month who left ÷ those you had on the first. New customers are not included; including them makes the number look better.\n2. **Choose the moment:** look at the customer **before** the decision, two weeks for instance. The data of the last day only describes the goodbye.\n3. **Explain first:** sort customers by one metric, cut them into ten groups, and draw the churn of each. Often that picture is enough, with no model.\n4. **Better metrics:** ratios (errors per 100 runs), and change against the customer’s own past.\n5. **Then predict:** the score says whom to call, the metrics say what to talk about.\n6. **Prove it:** a prediction keeps nobody. An action does, and only a small random group that you did not call proves it.\n\nThe rate compounds: 4% a month is not 48% a year; it is about 39%.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers(joined TEXT, left_on TEXT)")
db.executemany("INSERT INTO customers VALUES(?, ?)",
    [("2026-01-05", None)] * 240 + [("2026-01-05", "2026-03-12")] * 10 + [("2026-03-08", None)] * 50)

right, wrong = db.execute("""
    SELECT 100.0 * sum(joined < '2026-03-01' AND left_on < '2026-04-01') / sum(joined < '2026-03-01'),
           100.0 * sum(left_on < '2026-04-01') / count(*)  FROM customers""").fetchone()
print(f"churn in March: {right:.1f}%   (counting new customers too: {wrong:.1f}%)")
print(f"4% a month for a year: {1 - 0.96 ** 12:.0%}")`, out: 'churn in March: 4.0%   (counting new customers too: 3.3%)\n4% a month for a year: 39%' }])
  ],
  mistakes: [
    C(['95% دقة، ولم يُمسَك أحد', '95% accuracy, and nobody was caught'],
      ['5% فقط من الحالات سيئة، والنموذج يقول «سليم» دائماً. اعرض خط الأساس و recall بجانب الدقة، في كل تقرير.',
       'Only 5% of the cases are bad, and the model always says «fine». Show the baseline and recall beside accuracy, in every report.']),
    C(['ممتاز على جهازك، ضعيف عند الناس', 'Excellent on your PC, poor with real people'],
      ['السبب غالباً واحد من اثنين: كودان للتجهيز، أو تقسيم عشوائي لبيانات لها تاريخ. خذ مدخلات الأمس الحقيقية، ومررها على كود التدريب، وقارن رقماً برقم.',
       'The cause is usually one of two: two different preparation codes, or a random split of dated data. Take yesterday’s real inputs, put them through the training code, and compare number by number.']),
    C(['«من يستخدم الميزة س يبقى أطول، فلنفرضها»', '«Users of feature X stay longer, so let us push X»'],
      ['المستخدم النشيط يستخدم كل شيء. قارن بين عملاء من الحجم نفسه، ثم جرّب على نصفهم عشوائياً.',
       'Active users use everything. Compare customers of the same size, then try it on a random half.']),
    C(['مجموعة تُحظر فتبدو سيئة إلى الأبد', 'A blocked group that looks bad for ever'],
      ['قرارات النموذج تصبح بيانات تدريبه القادمة: من رُفض لا نعرف أبداً هل كان سيلتزم. اسمح بنسبة عشوائية صغيرة حيث يكون ذلك عادلاً وآمناً، وقِس الخطأ **لكل مجموعة**. وحذف العمود الحساس لا يكفي: أعمدة أخرى تقوم مقامه.',
       'The model’s decisions become its next training data: we never learn whether a refused person would have paid. Let through a small random share where that is fair and safe, and measure the error **for each group**. Deleting the sensitive column is not enough: other columns stand in for it.'])
  ],
  tasks: [
    K(['بائع يعرض كاشف احتيال: «دقة 98%». عندك 50 ألف عملية شهرياً، منها 100 احتيال. ما الأسئلة الثلاثة التي تطرحها؟', 'A seller offers a fraud detector: «98% accuracy». You have 50,000 transactions a month and 100 are fraud. Which three questions do you ask?'],
      ['1. **كم يمسك من المئة؟** (recall). لأن «لا احتيال أبداً» دقتها 99.8%، أي أفضل من عرضه.\n2. **كم سليمة يوقفها؟** إذا كان 2% من السليمة، فهذا نحو ألف عميل غاضب كل شهر.\n3. **على بيانات من؟** جرّبه على شهر من بياناتك السابقة التي تعرف نتيجتها، وبالترتيب الزمني.\n\nثم احسب: كم موظفاً يراجع ألف إنذار؟',
       '1. **How many of the hundred does it catch?** (recall). Because «never fraud» is 99.8% accurate, which is better than the offer.\n2. **How many good ones does it stop?** At 2% of the good ones, that is about a thousand angry customers a month.\n3. **On whose data?** Try it on a past month of your own, where you know the result, in order of time.\n\nThen work it out: how many staff review a thousand alarms?']),
    K(['اكتب تجربة «النظر كل يوم»: نسختان متطابقتان تماماً، وألف تجربة. كم مرة «يفوز» أحدهما إذا نظرت مرة واحدة؟ وإذا نظرت عشر مرات؟', 'Write the «looking every day» experiment: two identical versions, a thousand trials. How often does one «win» if you look once? And if you look ten times?'],
      ['النسختان متساويتان، فكل فوز وهم. النظر مرة واحدة في النهاية يعطي نحو 5% كما نتوقع، والنظر عشر مرات مع التوقف عند أول فوز يضاعف الأوهام. لذلك نكتب تاريخ النهاية قبل البدء.', 'The versions are equal, so every win is an illusion. One look at the end gives about 5%, as expected; ten looks, stopping at the first win, multiply the illusions. That is why we write the end date before we start.'],
      [{ run: 'py', code: R`import random
from math import sqrt
random.seed(3)

def false_win(looks, people=1000, rate=0.10):
    a = b = seen = 0
    for _ in range(looks):
        for _ in range(people // looks):
            a += random.random() < rate; b += random.random() < rate; seen += 1
        pooled = (a + b) / (2 * seen)
        if abs(a - b) / seen > 1.96 * sqrt(2 * pooled * (1 - pooled) / seen): return True
    return False

once, daily = (sum(false_win(n) for _ in range(1000)) / 1000 for n in (1, 10))
print("one look: about 5%?      ", 0.03 < once < 0.07)
print("ten looks: much worse?   ", daily > 2.5 * once)`, out: 'one look: about 5%?       True\nten looks: much worse?    True' }]),
    K(['اكتب جملة الهدف الكاملة لهذه الفكرة: «نريد ذكاءً اصطناعياً للعملاء الذين سيلغون».', 'Write the full target sentence for this idea: «we want AI for customers who will cancel».'],
      ['مثال: «لكل **عميل اشتراكه شهري**، **في أول كل أسبوع**، توقّع **هل سيلغي** **خلال 30 يوماً**، ليتصل **مدير الحسابات** بأعلى عشرين».\n\nلاحظ ما كشفته الجملة: من سيتصل؟ وكم يستطيع؟ وهل عندنا تاريخ من ألغى فعلاً ومتى؟ إذا لم يوجد، فابدأ بتسجيله اليوم، وعد بعد ستة أشهر.',
       'For example: «for each **customer on a monthly plan**, **at the start of each week**, predict **whether they will cancel** **within 30 days**, so that **the account manager** can call the top twenty».\n\nNotice what the sentence brings out: who will call? How many can they manage? Do we have a record of who really cancelled, and when? If not, start recording it today and come back in six months.']),
    K(['نموذج لغوي يصنّف رسائل العملاء إلى خمسة أنواع. كيف تتأكد منه قبل أن تعتمد عليه؟', 'A language model sorts customers’ messages into five kinds. How do you check it before you rely on it?'],
      ['1. خذ 200 رسالة حقيقية، وصنّفها بيدك (ومع زميل: هل تتفقان؟).\n2. خط الأساس: ما دقة «كل شيء استفسار»؟ وما دقة قاعدة من خمس كلمات مفتاحية؟\n3. جدول 5×5: أي نوع يخلطه بأي نوع؟ وأي خلط **يؤلم**؟ شكوى عاجلة صُنّفت «شكراً» أخطر من العكس.\n4. لا تعتمد على الثقة التي يكتبها. إذا أردت حداً، فاحسبه من نتائجك.\n5. سجّل كل تصنيف مع نسخة النموذج، وراجع عينة كل شهر.',
       '1. Take 200 real messages and label them by hand (with a colleague: do you agree?).\n2. The baseline: how accurate is «everything is a question»? And a rule with five keywords?\n3. A 5×5 table: which kind does it confuse with which? And which confusion **hurts**? An urgent complaint sorted as «thanks» is worse than the opposite.\n4. Do not rely on the confidence it writes. If you want a limit, work it out from your own results.\n5. Log each label with the model version, and review a sample every month.'])
  ],
  quiz: [
    Q(['مرض يصيب واحداً من كل ألف، وفحص يصيب في 99% من الحالتين. ظهرت نتيجتك إيجابية. ما الأرجح؟', 'An illness affects one person in a thousand, and a test is right 99% of the time either way. Your result is positive. What is most likely?'],
      [['أنك مصاب بنسبة 99%', 'You are ill, with a 99% chance'], ['أنك سليم', 'You are healthy'], ['النصف بالنصف', 'Half and half']], 1,
      ['من كل ألف: مصاب واحد تقريباً يُكتشف، ونحو عشرة أصحاء يظهرون إيجابيين. فالاحتمال قرابة 9%، ولهذا يُعاد الفحص.', 'Out of a thousand: about one ill person is found, and about ten healthy people test positive. So the chance is around 9%, which is why the test is repeated.']),
    Q(['ما معنى p = 0.03؟', 'What does p = 0.03 mean?'],
      [['احتمال أن الفكرة خاطئة 3%', 'There is a 3% chance that the idea is wrong'], ['لو لم يكن هناك فرق، لظهر فرق بهذا الحجم في 3% من المرات', 'If there were no difference, a gap this large would appear 3% of the time'], ['الفرق حجمه 3%', 'The difference is 3%']], 1,
      ['وهي لا تقول شيئاً عن حجم الفرق ولا عن أهميته.', 'It says nothing about how large or how important the difference is.']),
    Q(['نموذجك أصاب 99% من أول تجربة. ما أول شيء تفعله؟', 'Your model is 99% right on the first try. What do you do first?'],
      [['تنشره', 'Release it'], ['تبحث عن عمود لا يُعرف إلا بعد الحدث', 'Look for a column that is known only after the event'], ['تزيد البيانات', 'Add more data']], 1,
      ['احذف أقوى عمود وانظر ماذا يبقى.', 'Remove the strongest column and see what is left.']),
    Q(['فوات حالة يكلف 900، والإنذار الكاذب 100. متى تتصرف؟', 'A miss costs 900 and a false alarm costs 100. When do you act?'],
      [['عندما يزيد الاحتمال على 50%', 'When the probability is above 50%'], ['عندما يزيد على 10%', 'When it is above 10%'], ['عندما يزيد على 90%', 'When it is above 90%']], 1,
      ['100 ÷ (100 + 900) = 0.10، بشرط أن تكون الاحتمالات صادقة.', '100 ÷ (100 + 900) = 0.10, provided the probabilities are honest.']),
    Q(['التدريب 98% والجديد 71%. ما العلاج؟', 'Training 98%, new data 71%. What is the cure?'],
      [['نموذج أكبر', 'A bigger model'], ['نموذج أبسط أو أعمدة أقل', 'A simpler model, or fewer columns'], ['تدريب أطول', 'Longer training']], 1,
      ['الفجوة تعني حفظاً. النموذج الأكبر يحفظ أكثر.', 'The gap means memorising. A bigger model memorises more.']),
    Q(['كيف تقسّم مبيعات ثلاث سنوات للاختبار؟', 'How do you split three years of sales for testing?'],
      [['عشوائياً', 'At random'], ['آخر الشهور للاختبار، وما قبلها للتدريب', 'The last months for testing, what came before for training'], ['أول الشهور للاختبار', 'The first months for testing']], 1,
      ['هكذا سيعيش: يتعلم من الماضي ويُسأل عن القادم.', 'That is how it will live: it learns from the past and is asked about the future.'])
  ],
  weeks: [['python', 19, 4], ['python', 32, 1], ['python', 37, 1], ['python', 39, 1], ['n8n', 34, 1]],
  links: [
    { t: 'Google: Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
    { t: 'Google: Rules of Machine Learning', url: 'https://developers.google.com/machine-learning/guides/rules-of-ml' },
    { t: 'An Introduction to Statistical Learning (free)', url: 'https://www.statlearning.com/' },
    { t: 'Dive into Deep Learning (free)', url: 'https://d2l.ai/' },
    { t: 'scikit-learn: User guide', url: 'https://scikit-learn.org/stable/user_guide.html' }
  ]
});
})();
