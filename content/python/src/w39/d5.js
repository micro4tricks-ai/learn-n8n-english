// Python week 39, day 5 — after the yes: a gate in front of each change, a few customers first, two lists, sixty answers a week, and a number that moves.
// Checked 2027-01-01 with Python 3.14.10. All numbers come from the examples themselves, in worlds whose truth we know.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بعد كلمة نعم', 'After the yes'),
  goal: B('اليوم تضع بوابة أمام كل تغيير، وتعطي النسخة الجديدة لقليل من العملاء مع قاعدة توقف، وتحوّل كل شكوى إلى حالة، وتقرأ ستين رسالة في الأسبوع وتخرج منها برقم صادق، وتعرف لماذا تحرّك الرقم.',
        'Today you put a gate in front of each change, give a new version to a few customers with a stop rule, make a case of each complaint, read sixty messages a week and get an honest number from them, and find out why the number has moved.'),
  learn: [
    L(B('بوابة أمام كل تغيير', 'A gate in front of each change'),
      B('قالت القاعدة نعم، والنسخة الجديدة تعمل. بعد أسبوعين يغيّر أحدهم كلمة في الطلب، أو إصدار مكتبة، أو وصف أداة. من يلاحظ إن انكسر شيء؟ في الأسبوع 12 وضعت اختبارات تعمل مع كل تغيير. فلنضع القياس هناك أيضاً.\n\nلكن الاختبار العادي يعطي الجواب نفسه دائماً، والنموذج لا. في المثال قائمة من ستين حالة: أربعون صحيحة في كل مرة، وعشرون متقلبة. نسأل مرتين **من غير أن نغيّر شيئاً**:\n\n| البوابة تقول لا إذا | توقف تغييراً سليماً | توقف تغييراً أفسد حالة من كل عشر |\n|---|---|---|\n| نقصت حالة واحدة | 43% | 92% |\n| لم تكن الستون كلها صحيحة | 100% | 100% |\n| نقصت خمس حالات | 5% | 61% |\n| أخطأ واحدة من الأربعين الثابتة، أو نقصت سبع من الباقي | 1% | 99% |\n\nالبوابة الأولى حمراء في كل مرة ثانية. وبعد أسبوعين يضغط الجميع «أعد التشغيل» حتى تصير خضراء. وهكذا تموت البوابات.\n\n**الأخيرة تفصل بين نوعين من الحالات:**\n\n- **الثابتة**: نجحت في كل المرات الخمس، في كل قياس. هذه يجب أن تبقى صحيحة، كل واحدة منها. واحدة تكفي لنتوقف.\n- **المتقلبة**: تُعدّ فقط، ولا يوقف التغييرَ إلا نقص كبير.\n\nومن أين تعرف الثابتة؟ من `answers.db`. ولهذا حفظت كل جواب.\n\nثلاثة أشياء تجعلها تعيش:\n\n- **صغيرة ورخيصة**: ستون حالة مع كل تغيير، والقائمة كلها مرة في الأسبوع وقبل كل نسخة جديدة.\n- **لا تسأل عما لم يتغير.** من غيّر لون زر لا يسأل النموذج. اسم النسخة (`System.name`) هو نفسه، والأجوبة عندنا.\n- **تقول أي حالة**، لا «الجودة 88%». من يقرأ `m047` يفتح الرسالة ويفهم.\n\nوالمفتاح؟ في أسرار الخادم الذي يشغّل الاختبارات، لا في الملفات، وله حد للصرف. وتغيير جاء من غريب لا يرى المفتاح أبداً.',
        'The rule said yes, and the new version is at work. Two weeks later somebody changes a word in the request, the version of a library, or the description of a tool. Who notices if something broke? In week 12 you set up tests that run with each change. Let us put the measurement there, too.\n\nBut an ordinary test always gives the same answer, and a model does not. In the example there is a list of sixty cases: forty are right every time, and twenty change their mind. We ask twice **without changing anything**:\n\n| The gate says no if | it stops a change that is fine | it stops one that broke 1 case in 10 |\n|---|---|---|\n| there is one right case fewer | 43% | 92% |\n| not all sixty are right | 100% | 100% |\n| there are five fewer | 5% | 61% |\n| one of the forty steady ones is wrong, or seven fewer of the rest | 1% | 99% |\n\nThe first gate is red nearly every second time. After two weeks everybody presses “run again” until it is green. This is how gates die.\n\n**The last one divides the cases into two kinds:**\n\n- **The steady ones**: they were right in all five turns, in each measurement. These have to stay right, each of them. One is enough to stop.\n- **The ones that change their mind**: they are only counted, and only a large loss stops the change.\n\nAnd how do you know which ones are steady? From `answers.db`. This is why you kept each answer.\n\nThree things keep it alive:\n\n- **It is small and cheap**: sixty cases with each change, and the whole list once a week and before each new version.\n- **It does not ask about what has not changed.** Whoever changed the colour of a button does not ask the model. The name of the version (`System.name`) is the same, and we have the answers.\n- **It says which case**, and not “quality 88%”. Whoever reads `m047` opens the message and understands.\n\nAnd the key? It is in the secrets of the server that runs the tests, never in the files, and it has a limit for spending. And a change that comes from a stranger never gets to see the key.'),
      `# A gate in front of every change: 60 cases, the program is right in about 90%. How often does the gate stop a change that has changed nothing?
import random

GATES = {
    "not one case fewer than before": lambda old, new: new < old,
    "all 60 have to be right": lambda old, new: new < 60,
    "five cases fewer than before": lambda old, new: new <= old - 5,
}

def cases(rng, broken=0.0):
    """40 cases are always right. 20 are right in 7 of 10 turns. broken: this share of all cases has stopped working."""
    chances = [1.0] * 40 + [0.7] * 20
    return sum(rng.random() < chance * (rng.random() >= broken) for chance in chances)

rng, TIMES = random.Random(1), 4000
print(f"{'the gate says no if':<34} nothing changed   1 in 10 broken   1 in 4 broken")
for name, stops in GATES.items():
    row = []
    for broken in (0.0, 0.10, 0.25):
        row.append(sum(stops(cases(rng), cases(rng, broken)) for _ in range(TIMES)) / TIMES)
    print(f"{name:<34} {row[0]:>15.0%} {row[1]:>16.0%} {row[2]:>15.0%}")

def two_parts(old_sure, new_sure, old_rest, new_rest):
    """What was always right has to stay right, each of it. The rest is only counted."""
    return new_sure < old_sure or new_rest <= old_rest - 7

row = []
for broken in (0.0, 0.10, 0.25):
    stopped = 0
    for _ in range(TIMES):
        sure = sum(rng.random() >= broken for _ in range(40))
        old_rest, new_rest = sum(rng.random() < 0.7 for _ in range(20)), sum(rng.random() < 0.7 * (1 - broken) for _ in range(20))
        stopped += two_parts(40, sure, old_rest, new_rest)
    row.append(stopped / TIMES)
print(f"{'one of the 40 sure ones, or 7 fewer':<34} {row[0]:>14.0%} {row[1]:>16.0%} {row[2]:>15.0%}")`,
      B('كانت البوابة حمراء 40% من الأيام. فكتب أحدهم سطراً يعيد القياس حتى ثلاث مرات ويأخذ أفضلها. صارت خضراء دائماً. وفي مارس مرت منها نسخة نسيت كل رسائل الاسترجاع، لأن واحدة من المحاولات الثلاث كانت محظوظة بما يكفي.', 'The gate was red on 40% of the days. So somebody wrote a line that measured up to three times, and took the best result. Now it was always green. In March a version went through that had forgotten about money back, because one of the three tries was lucky enough.'), { run: 1 }),
    L(B('قليل من العملاء أولاً', 'A few customers first'),
      B('قائمتك 120 رسالة كتبها ناس يعرفون المتجر. والعملاء أغرب من ذلك. فبين «نعم» و«الجميع» ثلاث خطوات:\n\n1. **في الظل** (shadow mode). تقرأ النسخة الجديدة كل رسالة حقيقية، بجانب القديمة، ولا يرى جوابها أحد. تقارن، وتقرأ ما اختلفتا فيه. الثمن: تدفع مرتين لأسبوع. الفائدة: لا يستطيع أحد أن يتأذى. لكن لمن **يفعل** شيئاً، لا تدعه يفعله في الظل: أعطه نسخة من الجداول، أو اكتب ما كان سيفعله فقط.\n2. **لقليل منهم** (canary). تعمل الجديدة عند 5%، ثم 25%، ثم 50%. والعميل نفسه يبقى دائماً في المجموعة نفسها، وإلا رأى اليوم رداً وغداً غيره. تفعل `group` ذلك بسطر واحد، بلا جدول.\n3. **للجميع**، والقديمة جاهزة للعودة بكلمة واحدة.\n\nولكل خطوة **قاعدة توقف** (stop rule) مكتوبة من قبل: متى نرجع، ومن يقرر ليلاً وحده؟ البرنامج هو الذي يقرر. الإنسان يريد دائماً أن «ينتظر ساعة أخرى».\n\nوالآن الفخ. الجديدة عند نصف العملاء، وينظر أحدهم كل مساء، ويقول يوم يصير الفرق «مؤكداً»: فازت! في المثال النسختان **متساويتان**:\n\n| متى ننظر | كم مرة يُعلن فائز لا وجود له |\n|---|---|\n| مرة، في اليوم 28 | 5% |\n| كل أسبوع | 12% |\n| كل مساء | 28% |\n| كل أسبوع، بحد أشد | 5% |\n\nكل نظرة رمية أخرى، ومن يتوقف عند أول رمية تعجبه يفوز دائماً في النهاية. فاكتب اليوم الذي ستقرر فيه، أو استعمل حداً أشد لكل نظرة.\n\n**أما الضرر فانظر إليه كل مساء.** إذا توقفت نسخة سليمة بلا سبب، خسرنا أسبوعاً. وإذا استمرت نسخة ضارة، خسرنا عملاء. الخطآن ليسا بالثمن نفسه (اليوم 2)، فلهما حدان مختلفان. هذا ما تفعله `look`: تقول «توقف» في أي يوم، ولا تقول «أفضل» إلا في اليوم الأخير.',
        'Your list is 120 messages written by people who know the shop. Customers are stranger than that. So there are three steps between “yes” and “everybody”:\n\n1. **In the shadow** (shadow mode). The new version reads each real message next to the old one, and nobody sees its answer. You compare, and read where they differ. The price: you pay twice for a week. The gain: nobody can be hurt. But a program that **does** something must not do it in the shadow: give it a copy of the tables, or only write down what it would have done.\n2. **For a few of them** (canary). The new one works for 5%, then for 25%, then for 50%. The same customer always stays in the same group, or there is one reply today and another one tomorrow. `group` does this in one line, without a table.\n3. **For everybody**, and the old one is ready to come back with one word.\n\nAnd each step has a **stop rule** that was written before: when do we go back, and who decides it alone at night? The program does. A person always wants to “wait for another hour”.\n\nNow the trap. The new one works for half of the customers. Somebody looks each evening, and on the day on which the difference is “certain”, says: it has won! In the example the two versions are **equally good**:\n\n| When we look | How often a winner is called that does not exist |\n|---|---|\n| once, on day 28 | 5% |\n| each week | 12% |\n| each evening | 28% |\n| each week, with a stricter limit | 5% |\n\nEach look is another throw, and whoever stops at the first throw that is pleasant always wins in the end. So write down the day on which you will decide, or use a stricter limit for each look.\n\n**But look for harm each evening.** If a good version is stopped for nothing, we have lost a week. If a harmful one goes on, we have lost customers. The two mistakes do not have the same price (day 2), so they have two limits. This is what `look` does: it can say “stop” on any day, and says “better” only on the last one.'),
      `# The new version gets every second customer. It is exactly as good as the old one. Somebody looks each evening, and stops as soon as it is “certain”.
import math
import random

def z(good_a, good_b, n):
    """How many steps of chance lie between the two shares (the customers of both groups: n)."""
    both = (good_a + good_b) / (2 * n)
    return (good_b - good_a) / n / math.sqrt(max(both * (1 - both), 1e-9) * 2 / n)

def month(rng, looks, limit, days=28, a_day=40):
    """True: on one of these days somebody called a winner."""
    good_a = good_b = 0
    for day in range(1, days + 1):
        good_a += rng.binomialvariate(a_day, 0.8)
        good_b += rng.binomialvariate(a_day, 0.8)
        if day in looks and abs(z(good_a, good_b, day * a_day)) > limit:
            return True
    return False

PLANS = {"one look, on day 28": ({28}, 1.96), "one look each week": ({7, 14, 21, 28}, 1.96), "one look each evening": (set(range(1, 29)), 1.96),
         "each week, with a stricter limit": ({7, 14, 21, 28}, 2.36)}
rng, TIMES = random.Random(7), 2000
print("a winner is called, and there is none:")
for name, (looks, limit) in PLANS.items():
    print(f"  {name:<34} {sum(month(rng, looks, limit) for _ in range(TIMES)) / TIMES:>4.0%}")`,
      B('فاز الزر الجديد في اليوم الرابع: «+11%، مؤكد 95%». أوقفوا التجربة واحتفلوا. في الشهر التالي لم يزد البيع شيئاً. نظر أحدهم إلى سجل التجربة: كانت قد «فازت» القديمة في اليوم الثاني، ولم يذكر ذلك أحد.', 'The new button won on day four: “+11%, 95% certain.” They stopped the trial and celebrated. In the next month they did not sell more. Somebody looked into the log of the trial: on day two the old one had “won”, and nobody had mentioned it.'), { run: 1 }),
    L(B('كل شكوى تصير حالة', 'Each complaint becomes a case'),
      B('كتب عميل: «قلتم إن الآلة لها ضمان خمس سنوات!». هي سنتان. أصلحت الطلب. والآن **قبل** أن تغلق التذكرة: ضع الرسالة في `cases.csv`، وجوابها بجانبها، و`failure` في عمود المصدر. هذه أفضل حالة يمكن أن تحصل عليها: لم يكن أحد سيخترعها، وقد آلمت حقاً. (احذف الاسم والهاتف والعنوان أولاً. الأسبوع 23.)\n\nثلاثة أماكن تجدها فيها، من الأغلى إلى الأرخص:\n\n- ما اشتكى منه العملاء.\n- ما صححه الموظف قبل أن يرسله. كل تصحيح حالة وجوابها معاً، بلا عمل إضافي.\n- ما قال عنه البرنامج «لا أعرف»، وما اختلفت فيه نسختان في الظل.\n\nلكن انظر إلى المثال. البرنامج نفسه لاثني عشر أسبوعاً، صحيح في نحو 85% كل أسبوع. وتدخل خمس شكاوى في القائمة كل أسبوع، فينزل رقمها: 74%، ثم 65%، ثم 56%، ثم 49%. **لم يسُؤ شيء. القائمة هي التي صارت أصعب.** ثم يُصلح أحدهم الطلب، فتقفز إلى 77%، ولا يرى العملاء فرقاً يُذكر.\n\nفلا تجمع سؤالين في قائمة واحدة:\n\n| القائمة | السؤال | ما تنتظره |\n|---|---|---|\n| **ما انكسر مرة** | هل ما زال مُصلَحاً؟ | قريب من 100%، وهي للبوابة |\n| **هذا الأسبوع كما هو** | كم نحن جيدون الآن؟ | 85% اليوم، وهي للتقرير |\n| **ما لا نستطيعه بعد** | هل ننتقل إلى الأمام؟ | تبدأ منخفضة، وهي للعمل القادم |\n\nوقاعدتان لأي قائمة:\n\n- **لها إصدار**، ولا يُقارن رقمان من إصدارين. حين تضيف حالات، قِس النسخة القديمة أيضاً على الإصدار الجديد. أجوبتها محفوظة، فلن تدفع إلا ثمن الحالات الجديدة.\n- **ما يدخلها لا يدخل الطلب.** إذا وضعت الشكوى مثالاً في الطلب، فاخرج بها من القائمة، أو اكتب لها توأماً بكلمات أخرى. تقول `trouble` ذلك.\n\nومتى تحذف حالة؟ حين يتغير المتجر: صار الضمان ثلاث سنوات. الجواب القديم صار خطأ، والنموذج الذي يقول «ثلاث» سيُعدّ مخطئاً. ضع بجانب الحالات التي تعتمد على سعر أو قاعدة وسماً، لتجدها يوم تتغير.',
        'A customer wrote: “You said that the machine has a guarantee of five years!” It is two. You repaired the request. And now, **before** you close the ticket: put the message into `cases.csv`, with its answer next to it, and `failure` in the column for the source. It is the best case that you can get: nobody would have invented it, and it did real harm. (Take out the name, the telephone and the address first. Week 23.)\n\nThere are three places to harvest them, from the most expensive to the cheapest:\n\n- what customers complained about.\n- what the clerk corrected before it was sent. Each correction is a case and its answer together, without any extra work.\n- where the program said “I do not know”, and where two versions differed in the shadow.\n\nBut look at the example. The program is the same for twelve weeks, and right in about 85% each week. Five complaints go into the list each week, and its number goes down: 74%, then 65%, then 56%, then 49%. **Nothing has got worse. It is the list that has become more difficult.** Then somebody repairs the request, it jumps to 77%, and the customers hardly see a difference.\n\nSo do not put two questions into one list:\n\n| The list | The question | What you expect |\n|---|---|---|\n| **what broke once** | is it still repaired? | near 100%, and it is for the gate |\n| **this week as it came** | how good are we now? | 85% today, and it is for the report |\n| **what we cannot do yet** | are we getting on? | it starts low, and it is for the work to come |\n\nAnd two rules for each list:\n\n- **It has an edition**, and two numbers from two editions are not compared. When you add cases, measure the old version with the new edition, too. Its answers are kept, so you only pay for the new cases.\n- **What goes into the list does not go into the request.** If you put the complaint into the request as an example, take it out of the list, or write a twin of it in other words. `trouble` tells you.\n\nAnd when do you delete a case? When the shop changes: the guarantee is three years now. The old answer has become wrong, and a model that says “three” would be counted as mistaken. Put a tag on cases that depend on a price or a rule, so that you find them on the day on which it changes.'),
      `# Huda's list grows by what has gone wrong. The program is the same for twelve weeks. What does its number say?
import random

rng = random.Random(2)
life = lambda: rng.random() < 0.85                                 # the program is right about 85% of all messages, each week

easy_list = [life() for _ in range(100)]                           # the first list: a hundred messages, as they came
growing = list(easy_list)
print("week   the growing list   100 messages of this week")
for week in range(1, 13):
    growing += [False] * 5                                         # five complaints come in, and each of them becomes a case. The program fails them, or nobody would have complained
    if week in (1, 4, 8, 12):
        fresh = [life() for _ in range(100)]
        print(f"{week:>4} {sum(growing) / len(growing):>14.0%} ({len(growing)} cases) {sum(fresh) / len(fresh):>12.0%}")

print("\\nAnd then the instructions are repaired, and 45 of the 60 complaints work:")
repaired = sum(easy_list) + 45
print(f"  the growing list: {repaired / len(growing):.0%}. What the customers see has changed by at most a few points.")
print("  So two lists, and two questions: “does what was broken stay repaired?” and “how good are we this week?”")`,
      B('كان رقم الجودة ينزل كل شهر، فطلبت الإدارة نموذجاً أغلى. وبعد شهرين نزل رقم الغالي أيضاً. ثم سأل موظف جديد: «لماذا في القائمة 400 شكوى و80 رسالة عادية؟». كانوا قد قاسوا اجتهاد من يجمع الشكاوى.', 'The quality number went down each month, so the management asked for a more expensive model. Two months later the number of the expensive one went down, too. Then a new colleague asked: “Why are there 400 complaints in the list, and 80 ordinary messages?” They had measured how hard somebody worked at collecting complaints.'), { run: 1 }),
    L(B('ستون رسالة في الأسبوع', 'Sixty messages a week'),
      B('2,100 رسالة في الأسبوع، وعند هدى وقت لستين. أي ستين؟\n\n**بالصدفة؟** رقم صادق عن الأسبوع كله. لكن البرنامج يجيب عن معظم الرسائل السهلة جيداً، فتقرأ هدى 54 رسالة «كيف حال طلبي؟»، وتجد خطأين حيث يؤلم الخطأ.\n\n**حيث نتوقع الأخطاء؟** عشرون من «كان البرنامج متأكداً»، وعشرون من «لم يكن متأكداً»، وعشرون مما فيه مال أو خطر. تجد الآن 14 خطأ في الأسبوع، وكل منها حالة جديدة. لكن من يعدّ يجد 75% صحيحة، والحقيقة 93%. سيخاف أحدهم، بلا سبب.\n\nفخذ الاثنين: اختر كما تريد، ثم **زِن** (weigh) حين تعدّ. كل نوع يُحسب بقدر ما منه في الأسبوع، لا بقدر ما قرأت منه:\n\n`مجموع (نصيب النوع في الأسبوع × نسبة الصحيح فيما قرأنا منه)`\n\nفيعود 75% إلى 93%، ومعه 14 خطأ وجدتها. ليس هنا سحر: أنت تعرف كم كان من كل نوع، لأن البرنامج يكتب النوع بجانب كل جواب.\n\nثلاثة شروط:\n\n- **لا يُنسى نوع.** نوع لم يُقرأ منه شيء ليس «صفر أخطاء»، بل «لا نعرف». لذلك ترفض `draw` خطة كهذه.\n- **بالصدفة داخل كل نوع.** من يقرأ أول عشرين كل اثنين، يقرأ دائماً رسائل مساء الأحد.\n- **العرض مع الرقم.** ستون رسالة تعطي 93%، وقد تكون أعلى أو أقل بنحو عشر نقاط. لذلك لا يُقارن أسبوع بأسبوع، بل شهر بشهر.\n\nومن يقرأ، فعلى أي شيء يجيب؟ عن السؤال نفسه من اليوم 3، بنعم أو لا، من غير أن يرى ما قاله الحَكَم. وخمسة من الستين يقرؤها اثنان. هكذا تعرف كل شهر إن كان السؤال ما زال يعني الشيء نفسه للجميع.\n\nساعة واحدة في الأسبوع. ومن لا يملكها، فلا يعرف ما يفعله برنامجه.',
        'There are 2,100 messages a week, and Huda has time for sixty. Which sixty?\n\n**At random?** This gives an honest number for the whole week. But the program answers most of the easy messages well, so Huda reads 54 times “how is my order?”, and finds two mistakes where a mistake hurts.\n\n**Where we expect mistakes?** Twenty where the program was sure, twenty where it was not sure, and twenty with money or danger in them. Now Huda finds 14 mistakes a week, and each of them is a new case. But whoever counts finds that 75% are right, and the truth is 93%. Somebody will be alarmed, for nothing.\n\nSo take both: choose as you like, and then **weigh** when you count. Each kind counts as much as there is of it in the week, and not as much as you have read of it:\n\n`the sum of (the share of the kind in the week × what was right of those we read)`\n\nAnd the 75% goes back to 93%, together with the 14 mistakes that were found. There is no magic in this: you know how many of each kind there were, because the program writes the kind next to each answer.\n\nThere are three conditions:\n\n- **No kind is forgotten.** A kind of which nothing was read does not have “no mistakes”. It has “we do not know”. So `draw` refuses such a plan.\n- **At random inside each kind.** Whoever reads the first twenty each Monday always reads the messages of Sunday evening.\n- **The width goes with the number.** Sixty messages give 93%, and it may be about ten points more or less. So do not compare one week with the next. Compare months.\n\nAnd whoever reads, what is the question? It is the same one as on day 3, with yes or no, and without seeing what the judge has said. Five of the sixty are read by two people. In this way you find out each month whether the question still means the same to everybody.\n\nIt is one hour a week. Whoever does not have it does not know what the program is doing.'),
      `# 2,100 messages a week, and people can read 60. Which ones? And what do the 60 say about all of them?
import random

WEEK = {                                              # kind: (how many there are, how many of them the program gets right). In life nobody knows the second number
    "the program was sure": (1_900, 0.96),
    "the program was not sure": (160, 0.60),
    "money or danger is in it": (40, 0.70),
}
ALL = sum(n for n, _ in WEEK.values())
TRUTH = sum(n * share for n, share in WEEK.values()) / ALL

def read(plan, rng):
    """plan: kind -> how many we read. Gives back how many of these were right."""
    return {kind: sum(rng.random() < WEEK[kind][1] for _ in range(many)) for kind, many in plan.items()}

def plain(plan, right):
    return sum(right.values()) / sum(plan.values())

def weighted(plan, right):
    """Each kind counts as much as there is of it in the week, and not as much as we have read."""
    return sum(WEEK[kind][0] * right[kind] / many for kind, many in plan.items()) / ALL

rng = random.Random(3)
EVEN = {"the program was sure": 54, "the program was not sure": 5, "money or danger is in it": 1}
RISKY = {"the program was sure": 20, "the program was not sure": 20, "money or danger is in it": 20}
print(f"the truth about this week: {TRUTH:.1%}\\n")
for name, plan in (("60 at random", EVEN), ("20 of each kind", RISKY)):
    weeks = [read(plan, rng) for _ in range(2000)]
    mistakes = sum(plan[kind] - right[kind] for right in weeks for kind in ("the program was not sure", "money or danger is in it")) / len(weeks)
    print(f"{name}: simply counted {sum(plain(plan, r) for r in weeks) / 2000:.1%}, weighted {sum(weighted(plan, r) for r in weeks) / 2000:.1%}. Mistakes found where they hurt: {mistakes:.1f} a week")`,
      B('قرأ الفريق كل أسبوع ما قيّمه العملاء بنجمة واحدة، وعدّ: «60% من ردودنا سيئة». أوقفت الإدارة المشروع. كان ذلك ثلاثين رداً من ألفين. والذين أجاب البرنامج عن أسئلتهم لم يضغطوا على أي نجمة.', 'Each week the team read what customers had given one star, and counted: “60% of our replies are bad.” The management stopped the project. It was thirty replies of two thousand. Those whose question had been answered never pressed a star.'), { run: 1 }),
    L(B('الرقم تحرّك. لماذا؟', 'The number has moved. Why?'),
      B('كان 90%، وصار 83%. لم يغيّر أحد شيئاً. اجتماع، وقلق، واقتراح بالعودة إلى النسخة القديمة. اسأل أولاً سؤالاً واحداً: **رسائل أخرى، أم أجوبة أخرى؟**\n\nفي المثال لم يتغير أي نوع: الطلبات 95% قبل وبعد، والأسئلة 88%، والشكاوى 66%. لكن الشكاوى كانت مئة، وصارت 350 (تأخرت شاحنة). والشكاوى صعبة دائماً. فنزل المجموع سبع نقاط، **ولم يسُؤ جواب واحد**. لو عدنا إلى النسخة القديمة، لما تغيّر شيء.\n\nيُقسم الفرق إلى جزأين، وتفعل `apart` ذلك في سبعة أسطر:\n\n- **من رسائل أخرى**: تغيّر نصيب كل نوع × كم كنا جيدين فيه.\n- **من أجوبة أخرى**: نصيب كل نوع الآن × كم تغيّرت جودته.\n\nالأول خبر لصاحب المتجر، والثاني خبر لك. اسم هذا الانزلاق البطيء **drift**، وله أربعة أسباب:\n\n| ماذا تغيّر | كيف تعرف |\n|---|---|\n| **الرسائل**: موسم، منتج جديد، عطل | نصيب الأنواع، ونوع لم يكن موجوداً |\n| **النموذج** خلف الاسم نفسه | اسم النموذج في كل جواب (اليوم 1)، وستون حالة من القائمة كل ليلة |\n| **شيء عندنا**: طلب، أداة، دليل المتجر | تاريخ كل تغيير بجانب الرسم |\n| **الحقيقة**: سعر أو قاعدة جديدة | الوسم الذي وضعته في الدرس 3 |\n\nالسطر الثاني هو سبب بقاء القائمة الثابتة. رسائل الأسبوع تتغير، فلا تقول لك إن كان النموذج قد تغيّر. أما الحالات الستون نفسها، والطلب نفسه، فإذا تغيّرت أجوبتها، فالتغيير ليس عندك. اكتب اسم النموذج كاملاً في الإعدادات، واقرأ صفحة المواعيد عند الشركة: لكل نموذج يوم يتوقف فيه.\n\nوما يجب أن يصل إلى هدى يوم الاثنين ليس رسماً بيانياً، بل أربعة أسطر: كم كان وكم صار، ولماذا، وما الجديد، وهل يجب أن تفعل شيئاً. تكتبها `news`.\n\n**وهذا هو الأسبوع كله في جملة واحدة:** لا تقل «يعمل جيداً». قل ماذا قِست، وعلى كم حالة، ومقارنةً بماذا، وكم قد يكون ذلك صدفة.',
        'It was 90%, and now it is 83%. Nobody has changed anything. There is a meeting, there are worries, and somebody wants to go back to the old version. First ask one question: **other messages, or other answers?**\n\nIn the example no kind has changed: orders are at 95% before and after, questions at 88%, and complaints at 66%. But there were a hundred complaints, and now there are 350 (a lorry was late). And complaints are always difficult. So the total went down by seven points, **and not one answer got worse**. Going back to the old version would have changed nothing.\n\nThe step is divided into two parts, and `apart` does this in a few lines:\n\n- **From other messages**: how the share of each kind has changed × how good we were at it.\n- **From other answers**: the share of each kind now × how its quality has changed.\n\nThe first is news for the owner of the shop, and the second is news for you. This slow slide is called **drift**, and it has four causes:\n\n| What has changed | How you find out |\n|---|---|\n| **the messages**: a season, a new product, a fault | the shares of the kinds, and a kind that was not there before |\n| **the model** behind the same name | the name of the model in each answer (day 1), and sixty cases of the list each night |\n| **something of ours**: a request, a tool, the handbook | the date of each change next to the line |\n| **the truth**: a new price or a new rule | the tag that you put there in lesson 3 |\n\nThe second line is why the fixed list stays. The messages of a week change, so they cannot tell you whether the model has changed. But if the answers to the same sixty cases change, with the same request, the change is not on your side. Write the full name of the model into your settings, and read the page with the dates at the company: for each model there is a day on which it stops.\n\nAnd what Huda should get on Monday is no chart. It is four lines: what it was and what it is, why, what is new, and whether there is anything to do. `news` writes them.\n\n**And this is the whole week in one sentence:** do not say “it works well”. Say what you measured, with how many cases, compared with what, and how much of it may be chance. In the long run this is what people trust.'),
      `# The number went from 90% down to 83%. Has the program got worse? First ask whether it got other messages.
BEFORE = {"order": (600, 570), "question": (300, 264), "complaint": (100, 66)}     # kind: (messages, right ones)
AFTER = {"order": (400, 380), "question": (250, 220), "complaint": (350, 231)}

def total(week):
    return sum(right for _, right in week.values()) / sum(n for n, _ in week.values())

def apart(before, after):
    """What came from other messages, and what from other answers. Both together are the whole step."""
    n_before, n_after = sum(n for n, _ in before.values()), sum(n for n, _ in after.values())
    mix = quality = 0.0
    for kind in before:
        share_before, share_after = before[kind][0] / n_before, after[kind][0] / n_after
        right_before, right_after = before[kind][1] / before[kind][0], after[kind][1] / after[kind][0]
        mix += (share_after - share_before) * right_before
        quality += share_after * (right_after - right_before)
    return mix, quality

print("kind         before        after")
for kind in BEFORE:
    (n, right), (m, good) = BEFORE[kind], AFTER[kind]
    print(f"{kind:<10} {right / n:>4.0%} of {n:<5} {good / m:>4.0%} of {m}")
print(f"{'all':<10} {total(BEFORE):>4.0%} {'':<8} {total(AFTER):>4.0%}")
mix, quality = apart(BEFORE, AFTER)
print(f"\\nfrom other messages: {mix:+.1%}. From other answers: {quality:+.1%}")

BROKEN = {"order": (600, 480), "question": (300, 264), "complaint": (100, 66)}
mix, quality = apart(BEFORE, BROKEN)
print(f"another week, {total(BEFORE):.0%} to {total(BROKEN):.0%}. From other messages: {mix:+.1%}. From other answers: {quality:+.1%}. This time somebody has to look at the orders")`,
      B('رجعوا إلى النسخة القديمة في رمضان لأن الرقم نزل ست نقاط. بقي الرقم كما هو. كان الناس يسألون ليلاً عن مواعيد رمضان، وهي أسئلة لم تكن في الدليل. سطر واحد في الدليل أعاد النقاط الست.', 'They went back to the old version in Ramadan, because the number had gone down by six points. The number stayed where it was. People were asking at night about the opening hours in Ramadan, and these did not stand in the handbook. One line in the handbook brought the six points back.'), { run: 1 })
  ],
  practice: [
    P('اختر من `answers.db` الحالات الثابتة: من كان صحيحاً في كل مرة من المرات الخمس. (إذا عندك مرة واحدة فقط، فشغّل `fourth.py v2.txt v4.txt 5` أولاً.) ثم جرّب `gate` بين النسختين.', 'Take the steady cases out of `answers.db`: those that were right in each of the five turns. (If you have only one turn, first run `fourth.py v2.txt v4.txt 5`.) Then try `gate` between the two versions.', 'قائمة بأسماء الحالات التي كانت ثابتة وانكسرت، أو قائمة فارغة. افتح أول رسالة في القائمة واقرأها.', 'A list with the names of the cases that were steady and broke, or an empty list. Open the first message of the list and read it.', `['m014 was always right, and now it is wrong']`),
    P('ضع القياس في GitHub Actions من الأسبوع 12: خطوة تعمل فقط إذا تغيّر ملف `.txt` أو `sorter.py`، وتأخذ المفتاح من الأسرار. ابدأ بعشر حالات.', 'Put the measurement into the GitHub Actions of week 12: a step that runs only if a `.txt` file or `sorter.py` has changed, and takes the key from the secrets. Begin with ten cases.', 'تغيير في `README` لا يسأل النموذج شيئاً. وتغيير كلمة في الطلب يظهر بعد دقيقة، ومعه أسماء الحالات.', 'A change of the `README` does not ask the model anything. A changed word in the request shows up after a minute, with the names of the cases.'),
    P('استعمل `group` مع مئة رقم عميل ونصيب 0.1. ثم ارفع النصيب إلى 0.3، ثم غيّر اسم التجربة.', 'Use `group` with a hundred customer numbers and a share of 0.1. Then raise the share to 0.3, and then change the name of the trial.', 'نحو عشرة في «new»، ثم نحو ثلاثين، ومنهم العشرة الأوائل كلهم. ومع اسم آخر تأتي مجموعة أخرى، كي لا يكون الناس أنفسهم دائماً أول من يجرّب.', 'About ten are in “new”, then about thirty, and all of the first ten are among them. With another name it is another group, so that it is not always the same people who try things first.'),
    P('خذ خمس رسائل صححتها بنفسك في عملك قبل إرسالها، واكتبها حالات: النص بلا أسماء، والجواب الصحيح، و`failure`، ووسم. ثم شغّل `trouble` على القائمة.', 'Take five messages that you corrected yourself at work before they were sent, and write them as cases: the text without names, the right answer, `failure`, and a tag. Then run `trouble` on the list.', 'خمس حالات لم يكن أحد ليخترعها، واسم جديد للقائمة. اكتب الاسمين، القديم والجديد، في سجل صغير مع التاريخ.', 'Five cases that nobody would have invented, and a new name of the list. Write both names, the old one and the new one, into a small log with the date.'),
    P('اكتب خطة قراءة لأسبوع من عملك: ثلاثة أنواع أو أربعة، وكم من كل منها. استعمل `draw`، واقرأ، ثم احسب بـ `whole`.', 'Write a reading plan for a week of your own work: three or four kinds, and how many of each. Use `draw`, read, and then work it out with `whole`.', 'رقمان: النسبة ونصف عرضها. وإذا نسيت نوعاً في الخطة، فترفض `draw` أن تبدأ.', 'Two numbers: the share, and half of its width. If you forgot a kind in the plan, `draw` refuses to begin.', `ValueError: nobody would read anything of: money`),
    P('خذ أي رقم شهري عندك: مبيعات، أو زمن توصيل، أو مرتجعات. قسّمه إلى أنواع لشهرين، واستعمل `apart`.', 'Take any monthly number that you have: sales, delivery times, or returns. Divide it into kinds for two months, and use `apart`.', 'تجد غالباً أن جزءاً من الفرق جاء من أن الأنواع نفسها تغيّر نصيبها. وهذه الطريقة لا تحتاج إلى أي نموذج.', 'You will often find that a part of the step came from the kinds having other shares. This method needs no model at all.')
  ],
  drills: [
    D(B('اكتب `gate(before, after, steady)`. قاموسان: الحالة وهل كانت صحيحة. و`steady` مجموعة أسماء. أعد قائمة مرتبة بالحالات الثابتة التي أخطأت الآن أو **التي لا جواب لها**. الباقي لا يهم هنا.', 'Write `gate(before, after, steady)`. Two dictionaries: the case, and whether it was right. `steady` is a set of names. Give back a sorted list of the steady cases that are wrong now, or **that have no answer**. The others do not matter here.'),
      `def gate(before, after, steady):
    return [case for case in before if before[case] and not after[case]]`,
      { test: `BEFORE = {"m1": True, "m2": True, "m3": False, "m4": True}
assert gate(BEFORE, BEFORE, {"m1", "m2"}) == []
assert gate(BEFORE, BEFORE | {"m2": False, "m1": False}, {"m1", "m2"}) == ["m1", "m2"]
assert gate(BEFORE, BEFORE | {"m4": False}, {"m1", "m2"}) == [], "m4 changes its mind anyway"
assert gate(BEFORE, {"m2": True}, {"m1", "m2"}) == ["m1"], "no answer is no pass"
assert gate(BEFORE, {}, {"m2", "m1"}) == ["m1", "m2"], "a run that fell over must not be green"` },
      [B('ابدأ من `steady`، لا من الأجوبة: ما ليس فيها لا يظهر وحده.', 'Begin with `steady`, and not with the answers: what is not in them does not show up by itself.'), B('`sorted(case for case in steady if not after.get(case, False))`.', '`sorted(case for case in steady if not after.get(case, False))`.')],
      `def gate(before, after, steady):
    return sorted(case for case in steady if not after.get(case, False))`),
    D(B('اكتب `group(customer, share, trial)`: أعد `"new"` لنصيب `share` من العملاء و`"old"` للباقين. العميل نفسه يأخذ الجواب نفسه دائماً، حتى بعد إعادة التشغيل. ومن كان في الجديدة يبقى فيها حين يكبر النصيب. وتجربة أخرى تختار ناساً آخرين.', 'Write `group(customer, share, trial)`: give back `"new"` for the share `share` of the customers, and `"old"` for the others. The same customer always gets the same answer, even after a new start. Whoever had the new one keeps it when the share grows. And another trial takes other people.'),
      `import random

def group(customer, share, trial):
    return "new" if random.random() < share else "old"`,
      { test: `people = [f"customer-{n}" for n in range(4000)]
few = {name for name in people if group(name, 0.1, "reply-3") == "new"}
assert 320 < len(few) < 480, len(few)
assert few == {name for name in people if group(name, 0.1, "reply-3") == "new"}, "the same people each time"
many = {name for name in people if group(name, 0.3, "reply-3") == "new"}
assert few < many and 1080 < len(many) < 1320, "the first ones keep it"
other = {name for name in people if group(name, 0.1, "reply-4") == "new"}
assert len(few & other) < 90, "not always the same people first"
assert all(group(name, 1.0, "x") == "new" and group(name, 0.0, "x") == "old" for name in people[:50])
import hashlib
assert group("a", 0.5, "t") in ("new", "old")` },
      [B('لا `random` ولا `hash()`: الثانية تتغير مع كل تشغيل. استعمل `hashlib.sha256(f"{trial}/{customer}".encode())`.', 'No `random` and no `hash()`: the second one changes with each start. Use `hashlib.sha256(f"{trial}/{customer}".encode())`.'), B('حوّل أول ثمانية أحرف إلى عدد بين 0 و1: `int(text[:8], 16) / 16 ** 8`، ثم قارنه بـ `share`.', 'Make a number between 0 and 1 from the first eight characters: `int(text[:8], 16) / 16 ** 8`. Then compare it with `share`.')],
      `import hashlib

def group(customer, share, trial):
    text = hashlib.sha256(f"{trial}/{customer}".encode()).hexdigest()
    return "new" if int(text[:8], 16) / 16 ** 8 < share else "old"`),
    D(B('اكتب `evening(day, last, away, never)`: كلمة لكل مساء. `away` هو بُعد النسخة الجديدة عن القديمة بخطوات الصدفة (سالب: أسوأ). `"stop"` إذا كان `never` أكبر من صفر أو `away` أقل من −2.5، في أي يوم. وقبل اليوم `last`: `"go on"`. وفي `last`: `"better"` فوق 1.96، و`"worse"` تحت −1.96، وإلا `"open"`.', 'Write `evening(day, last, away, never)`: one word for each evening. `away` says how many steps of chance the new version is away from the old one (negative: worse). `"stop"` if `never` is more than zero or `away` is below −2.5, on any day. Before the day `last`: `"go on"`. On `last`: `"better"` above 1.96, `"worse"` below −1.96, and otherwise `"open"`.'),
      `def evening(day, last, away, never):
    if away > 1.96:
        return "better"
    return "stop" if away < -1.96 else "go on"`,
      { test: `assert evening(3, 28, 2.4, 0) == "go on", "no winner before the day that we wrote down"
assert evening(3, 28, -2.6, 0) == "stop"
assert evening(3, 28, -2.1, 0) == "go on", "not yet certain enough to stop"
assert evening(3, 28, 4.0, 1) == "stop", "it is better, and it did what must never happen"
assert evening(28, 28, 2.4, 0) == "better"
assert evening(28, 28, -2.1, 0) == "worse"
assert evening(28, 28, 1.2, 0) == "open"
assert evening(28, 28, 3.0, 2) == "stop"` },
      [B('الترتيب هو كل شيء: الضرر أولاً، ثم اليوم، ثم الفائز.', 'The order is everything: first the harm, then the day, and then the winner.'), B('`if never or away < -2.5: return "stop"`، ثم `if day < last: return "go on"`.', '`if never or away < -2.5: return "stop"`, and then `if day < last: return "go on"`.')],
      `def evening(day, last, away, never):
    if never or away < -2.5:
        return "stop"
    if day < last:
        return "go on"
    if away > 1.96:
        return "better"
    return "worse" if away < -1.96 else "open"`),
    D(B('اكتب `whole(week, read)`. `week`: النوع وكم رسالة منه في الأسبوع. و`read`: النوع وزوج `(كم قرأنا, كم منها صحيح)`. أعد نسبة الصحيح في الأسبوع كله، وكل نوع بوزنه. ونوع فيه رسائل ولم نقرأ منه شيئاً: `ValueError`.', 'Write `whole(week, read)`. `week`: the kind, and how many messages of it there are in the week. `read`: the kind, and a pair `(how many we read, how many of them are right)`. Give back the share that is right in the whole week, with each kind at its weight. A kind that has messages, and of which we read nothing: `ValueError`.'),
      `def whole(week, read):
    return sum(right for _, right in read.values()) / sum(n for n, _ in read.values())`,
      { test: `WEEK = {"sure": 1900, "not sure": 160, "money": 40}
value = whole(WEEK, {"sure": (20, 19), "not sure": (20, 12), "money": (20, 14)})
assert abs(value - (1900 * 0.95 + 160 * 0.6 + 40 * 0.7) / 2100) < 1e-9, value
assert whole({"a": 10, "b": 0}, {"a": (5, 5)}) == 1.0, "there was nothing of b in this week"
for read in ({"sure": (20, 19), "not sure": (20, 12)}, {"sure": (20, 19), "not sure": (20, 12), "money": (0, 0)}):
    try:
        whole(WEEK, read)
    except ValueError as error:
        assert "money" in str(error), "say which kind it is"
    else:
        assert False, "nothing was read, and this is not the same as no mistakes"` },
      [B('لكل نوع: `n * right / many`، ثم اقسم المجموع على كل رسائل الأسبوع.', 'For each kind: `n * right / many`, and then divide the sum by all messages of the week.'), B('قبل القسمة: `many, right = read.get(kind, (0, 0))`، وإذا كان `many` صفراً فارفع الخطأ.', 'Before you divide: `many, right = read.get(kind, (0, 0))`, and raise the error if `many` is zero.')],
      `def whole(week, read):
    total = 0.0
    for kind, n in week.items():
        if not n:
            continue
        many, right = read.get(kind, (0, 0))
        if not many:
            raise ValueError(f"nobody has read anything of: {kind}")
        total += n * right / many
    return total / sum(week.values())`),
    D(B('اكتب `apart(before, after)`: قاموسان بالأنواع نفسها، وفي كل منهما `(كم رسالة, كم صحيحة)`. أعد `(mix, answers)`: ما جاء من تغيّر الأنصبة، وما جاء من تغيّر الجودة. ومجموعهما هو الفرق كله.', 'Write `apart(before, after)`: two dictionaries with the same kinds, and in each of them `(how many messages, how many right)`. Give back `(mix, answers)`: what came from other shares, and what came from another quality. Together they are the whole step.'),
      `def apart(before, after):
    share = lambda week: sum(right for _, right in week.values()) / sum(n for n, _ in week.values())
    return 0.0, share(after) - share(before)`,
      { test: `BEFORE = {"order": (600, 570), "complaint": (400, 200)}
close = lambda a, b: abs(a - b) < 1e-9
mix, answers = apart(BEFORE, {"order": (200, 190), "complaint": (800, 400)})
assert close(answers, 0) and close(mix, 0.59 - 0.77), (mix, answers)
mix, answers = apart(BEFORE, {"order": (600, 450), "complaint": (400, 200)})
assert close(mix, 0) and close(answers, -0.12), "the same messages, and worse answers"
mix, answers = apart(BEFORE, {"order": (100, 80), "complaint": (100, 60)})
assert close(mix + answers, 0.70 - 0.77) and mix < 0, "both together are the whole step"
assert close(sum(apart(BEFORE, BEFORE)), 0)` },
      [B('لكل نوع: نصيبه قبل وبعد، وجودته قبل وبعد. أربعة أرقام.', 'For each kind: its share before and after, and its quality before and after. Four numbers.'), B('`mix += (share_after - share_before) * good_before`، و`answers += share_after * (good_after - good_before)`.', '`mix += (share_after - share_before) * good_before`, and `answers += share_after * (good_after - good_before)`.')],
      `def apart(before, after):
    many, more = sum(n for n, _ in before.values()), sum(n for n, _ in after.values())
    mix = answers = 0.0
    for kind in before:
        (n, right), (m, good) = before[kind], after[kind]
        mix += (m / more - n / many) * right / n
        answers += m / more * (good / m - right / n)
    return mix, answers`)
  ],
  code: [
    C(B('`ship.py`: البوابة، ومن يجرّب أولاً، ومتى نتوقف', '`ship.py`: the gate, who tries it first, and when we stop'), `"""After the yes: a gate in front of each change, a few customers first, and a rule that stops it again."""
import hashlib
import math
from collections.abc import Collection, Mapping
from dataclasses import dataclass


def gate(before: Mapping[str, bool], after: Mapping[str, bool], sure: Collection[str], loss: int = 7) -> list[str]:
    """Why this change may not go on. Nothing in the list: it may. sure: the cases that were right in every turn. Each of them has to stay right."""
    gone = sorted(before.keys() - after.keys())
    found = [f"no answer to {case}" for case in gone]
    found += [f"{case} was always right, and now it is wrong" for case in sorted(sure) if case in after and not after[case]]
    rest = [case for case in before if case not in sure and case in after]
    fewer = sum(before[case] for case in rest) - sum(after[case] for case in rest)
    if fewer >= loss:
        found.append(f"{fewer} of the other {len(rest)} are wrong now")
    return found


def group(customer: str, share: float, trial: str) -> str:
    """“new” for this share of the customers, and always for the same ones. If the share grows, those who have it keep it."""
    place = int(hashlib.sha256(f"{trial}/{customer}".encode()).hexdigest()[:8], 16) / 16 ** 8
    return "new" if place < share else "old"


@dataclass(frozen=True)
class Plan:
    """Written down before the first customer gets the new version."""
    days: int = 28                                                            # a winner is called on this day, and on no other
    limit: float = 1.96
    harm: float = 2.5                                                         # so far below the old version, and it stops at once
    least: int = 50                                                           # with fewer customers in a group nobody looks at shares


def look(plan: Plan, day: int, old: tuple[int, int], new: tuple[int, int], never: int = 0) -> str:
    """old and new: (customers, how many of them it helped). never: how often the new one did what must not happen. One word for this evening."""
    if never:
        return "stop"
    if min(old[0], new[0]) < plan.least:
        return "go on" if day < plan.days else "open"
    both = (old[1] + new[1]) / (old[0] + new[0])
    chance = math.sqrt(max(both * (1 - both), 1e-9) * (1 / old[0] + 1 / new[0]))
    away = (new[1] / new[0] - old[1] / old[0]) / chance
    if away < -plan.harm:
        return "stop"                                                         # for harm we look each evening: a stop for nothing only costs us time
    if day < plan.days:
        return "go on"
    return "better" if away > plan.limit else "worse" if away < -plan.limit else "open"`, { show: 1 }),
    C(B('`sample.py`: ستون رسالة، ورقم صادق عن الأسبوع كله', '`sample.py`: sixty messages, and an honest number for the whole week'), `"""Sixty answers a week, read by people. More of them where a mistake hurts, and an honest number for the whole week all the same."""
import math
import random
from collections.abc import Mapping, Sequence


def draw(week: Mapping[str, Sequence[str]], plan: Mapping[str, int], rng: random.Random) -> dict[str, list[str]]:
    """week: kind -> the names of all its answers. plan: kind -> how many people read. A kind that the plan forgets is an error, and not a zero."""
    forgotten = [kind for kind, names in week.items() if names and not plan.get(kind)]
    if forgotten:
        raise ValueError(f"nobody would read anything of: {', '.join(forgotten)}")
    return {kind: rng.sample(list(names), min(plan[kind], len(names))) for kind, names in week.items() if names}


def whole(week: Mapping[str, Sequence[str]], read: Mapping[str, Mapping[str, bool]]) -> tuple[float, float]:
    """(share of the whole week that is right, half of its width). read: kind -> {name: right?}. Each kind counts as much as there is of it."""
    everything = sum(len(names) for names in week.values())
    share = wide = 0.0
    for kind, names in week.items():
        if not names:
            continue
        rights, part = list(read[kind].values()), len(names) / everything
        mean = sum(rights) / len(rights)
        careful = (sum(rights) + 1) / (len(rights) + 2)                       # ten of ten is not certain, so its width is not zero
        share += part * mean
        wide += part ** 2 * careful * (1 - careful) / len(rights) * (1 - len(rights) / len(names))
    return share, 1.96 * math.sqrt(wide)`, { show: 1 }),
    C(B('`drift.py`: رسائل أخرى، أم أجوبة أخرى؟', '`drift.py`: other messages, or other answers?'), `"""The number of this week is another one. Other messages, or other answers?"""
from collections.abc import Mapping

Week = Mapping[str, tuple[int, int]]                                          # kind -> (messages, right ones)


def share(week: Week) -> float:
    return sum(right for _, right in week.values()) / sum(n for n, _ in week.values())


def apart(before: Week, after: Week) -> tuple[float, float]:
    """(from other messages, from other answers). Together they are the whole step."""
    many, more = sum(n for n, _ in before.values()), sum(n for n, _ in after.values())
    mix = answers = 0.0
    for kind in before.keys() | after.keys():
        n, right = before.get(kind, (0, 0))
        m, good = after.get(kind, (0, 0))
        was = right / n if n else good / m if m else 0.0                      # a kind that is new: all of it is “other messages”
        now = good / m if m else was
        mix += (m / more - n / many) * was
        answers += m / more * (now - was)
    return mix, answers


def news(before: Week, after: Week, least: float = 0.02) -> list[str]:
    """What a person should know on Monday morning."""
    mix, answers = apart(before, after)
    found = [f"{share(before):.0%} of the answers were right, and now it is {share(after):.0%}"]
    if abs(mix) >= least:
        found.append(f"{mix:+.0%} because other messages arrive. Nobody has to repair the program for this")
    if abs(answers) >= least:
        found.append(f"{answers:+.0%} because of the answers themselves. What was changed: the model, the request, a tool, the facts?")
    found += [f"new: {kind}, {after[kind][0]} messages. Are they in our list?" for kind in after if kind not in before]
    return found`, { show: 1 })
  ],
  words: [
    W('canary', 'قليل من العملاء يجرّبون النسخة الجديدة قبل غيرهم', 'a few customers who get the new version before the others', 'The canary ran for a week with five percent of the customers.'),
    W('shadow mode', 'تعمل النسخة الجديدة بجانب القديمة ولا يرى جوابها أحد', 'the new version works next to the old one, and nobody sees its answers', 'In shadow mode the two versions differed in 40 of 900 messages.'),
    W('drift', 'يتغير الشيء ببطء من غير أن يقرر أحد ذلك', 'a slow change that nobody has decided', 'The drift came from the messages, and not from the model.'),
    W('to harvest', 'يجمع ما نما وحده، مثل حالات من أخطاء حقيقية', 'to collect what has grown by itself, such as cases from real mistakes', 'We harvest five new cases a week from the corrections of Sara.'),
    W('stop rule', 'جملة كُتبت من قبل: متى نتوقف ونرجع', 'a sentence written before: when we stop and go back', 'The stop rule was written before the first customer got it.'),
    W('in the long run', 'على مدى طويل، بعد مرات كثيرة', 'over a long time, after many times', 'In the long run both wordings are equally good.')
  ],
  read: [
    R('Evan Miller: How Not To Run an A/B Test', 'https://www.evanmiller.org/how-not-to-run-an-ab-test.html', 'القصة نفسها من درس اليوم الثاني، بأرقام أخرى، وصفحة واحدة. كُتبت عن الأزرار، وتصح على النماذج.', 'The same story as in the second lesson of today, with other numbers, on one page. It was written about buttons, and is true for models.'),
    R('Anthropic: Demystifying evals for AI agents', 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents', 'اقرأ هذه المرة القسم الأخير: كيف تعمل القوائم والقراءة وآراء العملاء معاً، وما لا يراه كل منها وحده.', 'This time read the last part: how lists, reading and what customers say work together, and what each of them does not see on its own.')
  ],
  challenge: B('اكتب لشيء تغيّره قريباً في حياتك أو عملك خطة من خمسة أسطر: من يجرّبه أولاً، وكم يوماً، وفي أي يوم تقرر، وما الذي يوقفه فوراً، وكيف ترجع. مثلاً: ترتيب جديد للمحل، أو مواعيد نوم، أو مورد. أعط الورقة لغيرك ليذكّرك باليوم. الأصعب فيها كلها ألا تعلن النجاح في اليوم الرابع.',
        'Write a plan of five lines for something that you will soon change in your life or at work: who tries it first, for how many days, on which day you decide, what stops it at once, and how you go back. For example a new order in the shop, a time to sleep, or a supplier. Give the sheet to somebody else, to remind you of the day. The most difficult part of it all is not to call it a success on day four.'),
  quiz: [
    Q(B('البوابة حمراء في 40% من الأيام، مع أن أحداً لم يفسد شيئاً. ما الإصلاح الصحيح؟', 'The gate is red on 40% of the days, though nobody has broken anything. What is the right repair?'), [
      B('نفصل الحالات الثابتة عن المتقلبة، ولكل منهما حد', 'divide steady cases from the others, each with its own limit'),
      B('نقيس ثلاث مرات ونأخذ أفضل نتيجة منها', 'measure three times, and take the best result'),
      B('نحذف كل حالة كانت حمراء ولو مرة واحدة', 'delete each case that was ever red, even if only once'),
      B('نجعلها تحذيراً لا يوقف أي تغيير', 'make it a warning that does not stop anything')
    ], B('التقلب في عشرين حالة يعرفها الجميع. الأربعون الأخرى لا تتقلب، فخطأ واحد فيها خبر حقيقي. أفضل ثلاث محاولات تُخفي عطلاً حقيقياً أيضاً، وتحذير لا يوقف شيئاً لا يقرؤه أحد بعد أسبوع.', 'The change of mind is in twenty cases that everybody knows. The other forty do not change theirs, so a single mistake among them is real news. The best of three tries also hides a real fault, and after a week nobody reads a warning that stops nothing.')),
    Q(B('تجربة لأربعة أسابيع. في اليوم الخامس يقول الحساب: «الجديدة أفضل، مؤكد 95%». ماذا نفعل؟', 'A trial of four weeks. On day five the sum says: “The new one is better, 95% certain.” What do we do?'), [
      B('نستمر حتى اليوم الذي كتبناه', 'we go on until the day that we wrote down'),
      B('نتوقف ونعطي الجديدة للجميع، فقد فازت', 'we stop, and everybody gets the new one, as it has won'),
      B('نتوقف، ونبدأ تجربة أخرى لنتأكد', 'we stop, and begin another trial to be sure'),
      B('نعطيها لعدد أكبر، لأنها تبدو جيدة', 'we give it to more customers, as it looks good')
    ], B('الـ 95% صادقة لمن ينظر مرة واحدة. من ينظر كل مساء شهراً كاملاً يرى فائزاً لا وجود له في أكثر من ربع التجارب. والضرر وحده يُنهي التجربة قبل موعدها.', 'The 95% are true for whoever looks once. Whoever looks each evening for a month sees a winner that does not exist in more than a quarter of all trials. Only harm ends a trial before its day.')),
    Q(B('تضيف كل أسبوع خمس شكاوى إلى القائمة، ورقمها ينزل منذ شهرين. هل البرنامج أسوأ؟', 'You add five complaints to the list each week, and its number has been going down for two months. Is the program worse?'), [
      B('لا نعرف من هذا: القائمة نفسها صارت أصعب', 'this does not tell us: the list itself got harder'),
      B('نعم، فالرقم على القائمة نفسها نزل', 'yes, as the number of the same list has gone down'),
      B('لا، فالشكاوى القديمة لا تُحسب عادة', 'no, because old complaints do not usually count'),
      B('نعم، وإلا لما وصلت شكاوى جديدة', 'yes, or no new complaints would have come in')
    ], B('كل حالة جديدة هي شيء فشل فيه البرنامج، فينزل الرقم ولو لم يتغير شيء. للسؤال «كم نحن جيدون؟» خذ رسائل هذا الأسبوع كما جاءت، أو قارن النسختين على الإصدار نفسه من القائمة.', 'Each new case is something that the program failed, so the number goes down even if nothing has changed. To ask “how good are we?”, take the messages of this week as they came, or compare two versions with the same edition of the list.')),
    Q(B('قرأنا 20 من 1,000 رسالة عادية، وكلها صحيحة، و20 من 100 رسالة خطيرة، ونصفها صحيح. كم هو صحيح في الأسبوع كله؟', 'We read 20 of 1,000 ordinary messages, and all were right, and 20 of 100 dangerous ones, and half of them were right. How much is right in the whole week?'), [
      B('نحو 95%', 'about 95%'),
      B('نحو 75%', 'about 75%'),
      B('نحو 50%', 'about 50%'),
      B('نحو 91%', 'about 91%')
    ], B('(1,000 × 100% + 100 × 50%) / 1,100 = 95%. من يعدّ الأربعين مباشرة يجد 75%. ومع ذلك فالخبر المهم هو النصف: رسالة خطيرة من كل اثنتين خاطئة، ولا يقول الـ 95% شيئاً عنها.', '(1,000 × 100% + 100 × 50%) / 1,100 = 95%. Whoever simply counts the forty finds 75%. And still the important news is the half: every second dangerous message is wrong, and the 95% says nothing about it.'), `share = (1000 * 20 / 20 + 100 * 10 / 20) / 1100
print(f"about {share:.0%}")`),
    Q(B('نزل المجموع من 90% إلى 83%، وبقيت جودة كل نوع كما هي. ما الذي حدث؟', 'The total went from 90% down to 83%, and the quality of each kind stayed the same. What has happened?'), [
      B('وصل أكثر من النوع الصعب', 'more of the difficult kind arrived'),
      B('تغيّر النموذج خلف الاسم نفسه', 'the model behind the same name has changed'),
      B('هناك خطأ في الحساب، فهذا لا يمكن', 'the sum must be wrong, as this cannot be'),
      B('صار البرنامج أسوأ في كل الأنواع قليلاً', 'the program got a little worse at each kind')
    ], B('المجموع متوسط موزون، وقد تغيّرت الأوزان. الرجوع إلى النسخة القديمة لا يصلح شيئاً هنا. لكن كثرة الشكاوى خبر لصاحب المتجر: لماذا يشتكي الناس أكثر هذا الأسبوع؟', 'The total is a mean with weights, and the weights have changed. Going back to the old version repairs nothing here. But so many complaints are news for the owner: why do people complain more this week?')),
    Q(B('نسخة جديدة لمساعد يعيد المال بنفسه. كيف تجرّبها في الظل؟', 'A new version of a helper pays money back on its own. How do you try it in the shadow?'), [
      B('تكتب ما كانت ستفعله، ولا تفعل شيئاً', 'it writes down what it would do, and does nothing'),
      B('تعيد المال مثل القديمة، ثم نقارن المبلغين', 'it pays back like the old one, and we compare the sums'),
      B('تعمل ليلاً فقط، حين تكون الطلبات قليلة', 'it works only at night, when there are few requests'),
      B('تعمل للموظفين أولاً، فهم لن يشتكوا', 'it works for the staff first, as they will not complain')
    ], B('في الظل لا يحدث شيء في العالم، وإلا أُعيد المال مرتين. يمكن أن تعمل أيضاً على نسخة من الجداول، ثم تقارن الصورتين كما في اليوم 2.', 'In the shadow nothing happens in the world, or the money is paid back twice. It can also work on a copy of the tables, and then you compare the two pictures as on day 2.')),
    T(B('في الأسبوع 1,000 رسالة، منها 200 شكوى. البرنامج صحيح في 90% من الباقي وفي 60% من الشكاوى. كم هو صحيح في المجموع؟ اكتب النسبة.', 'There are 1,000 messages in a week, and 200 of them are complaints. The program is right in 90% of the others, and in 60% of the complaints. How much is right in total? Write the percentage.'), ['84%', '84', '84 %', '0.84'], B('(800 × 0.9 + 200 × 0.6) / 1,000 = 84%. وإذا صارت الشكاوى 500، نزل إلى 75%، من غير أن يسوء أي جواب.', '(800 × 0.9 + 200 × 0.6) / 1,000 = 84%. If there were 500 complaints it would go down to 75%, without a single answer getting worse.'), {}, `print(f"{(800 * 0.9 + 200 * 0.6) / 1000:.0%}")`),
    T(B('ما الكلمة الإنجليزية لتغيّر بطيء لم يقرره أحد؟ (كلمة واحدة)', 'What is the word for a slow change that nobody has decided? (one word)'), ['drift', 'a drift', 'the drift'], B('لا أحد يقرره، فلا أحد يعلن عنه. لذلك تقيس الحالات نفسها كل ليلة، وتكتب نصيب كل نوع كل أسبوع: من هذين وحدهما تعرف أنه بدأ، ومن أين.', 'Nobody decides it, so nobody announces it. This is why you measure the same cases each night, and write down the share of each kind each week: these two tell you that it has begun, and where.'), {}),
    O(B('رتّب طريق نسخة جديدة إلى العملاء.', 'Put the way of a new version to the customers in order.'), [
      B('البوابة: الحالات الثابتة ما زالت صحيحة', 'the gate: the steady cases are still right'),
      B('القائمة كلها، والقاعدة تقول نعم', 'the whole list, and the rule says yes'),
      B('في الظل أسبوعاً، ولا يرى جوابها أحد', 'a week in the shadow, and nobody sees its answers'),
      B('لـ 5% من العملاء، ومعها قاعدة توقف', 'for 5% of the customers, with a stop rule'),
      B('للجميع، وستون رسالة يقرؤها إنسان كل أسبوع', 'for everybody, and a person reads sixty messages each week')
    ], B('كل خطوة أغلى من التي قبلها، وتجد ما لا تراه تلك. ولا خطوة أخيرة: بعد «للجميع» يبدأ القياس الذي لا ينتهي.', 'Each step costs more than the one before, and finds what that one cannot see. And there is no last step: after “for everybody” begins the measuring that does not end.'))
  ]
};
