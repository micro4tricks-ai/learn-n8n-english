// Python week 39, day 4 — better, or chance: the width of a number, the same cases for both versions, turns that are no cases, how many cases it takes, and a rule that decides.
// Checked 2027-01-01 with Python 3.14.10. The data are our own runs with qwen2.5:3b (120 messages, three versions, five turns). Anthropic's “A statistical approach to model evaluations” was read on that day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أفضل، أم صدفة؟', 'Better, or chance?'),
  goal: B('اليوم تعرف كم هو عريض كل رقم، وتقارن نسختين على الرسائل نفسها، وتفهم لماذا لا تساوي خمس مرات خمس حالات، وتحسب كم حالة تحتاج قبل أن تبدأ. وفي الآخر تقول قاعدة كتبتها من قبل كلمة واحدة.',
        'Today you find out how wide each number is, compare two versions with the same messages, understand why five turns are not five cases, and work out how many cases it takes before you begin. In the end, a rule that you wrote before says one word.'),
  learn: [
    L(B('كل رقم له عرض', 'Each number has a width'),
      B('«85% صحيحة». من كم؟ إذا كانت 17 من 20، فالحقيقة بين 64% و95%. وإذا كانت 850 من 1,000، فهي بين 83% و87%. الرقم نفسه، ومعنى مختلف تماماً.\n\nلماذا؟ لأن قائمتك عينة. اختر عشرين رسالة أخرى من المتجر نفسه، ومع البرنامج نفسه، فيأتي 16 أو 19. اسم المدى الذي تقع فيه الحقيقة **confidence interval**، أي مجال الثقة: لو قِسنا مئة مرة بهذه الطريقة، لوقعت الحقيقة داخله في نحو 95 منها.\n\nثلاثة أشياء يراها من ينظر إلى العرض:\n\n**ضاعف الحالات أربع مرات، فيصير العرض النصف فقط.** من 20 إلى 80، ثم إلى 320. لذلك لا يصل أحد إلى رقم «دقيق» بالصبر وحده.\n\n**«لم يخطئ قط» ليس صفراً.** عشرون من عشرين تعني أن الحقيقة قد تكون 84%. وإذا بحثت في ثلاثين محادثة عن وعد بمال لا نملكه ولم تجد، فقد يحدث ذلك في محادثة من كل تسع. هناك قاعدة تحسبها في رأسك: **3 مقسومة على عدد الحالات**. لم يحدث في 300 حالة؟ إذن أقل من 1% تقريباً. ولا شيء أفضل من ذلك.\n\n**الأجزاء الصغيرة لا تقول شيئاً.** في اليوم 2 أصابت النسخة الأولى في رسالة واحدة من تسع فيها كلمات عالية، والثالثة في ثلاث. مع تسع حالات، العرضان متداخلان كلياً.\n\nوالآن انظر إلى آخر المثال. وجدت نسخنا الثلاث 24 و23 و26 رسالة عاجلة من ثلاثين. كل عرض منها يغطي الآخرين. من هذه الأرقام وحدها لا يعرف أحد أي نسخة أفضل. الدرس التالي يجد طريقاً.',
        '“85% are right.” Of how many? If it was 17 of 20, the truth lies between 64% and 95%. If it was 850 of 1,000, it lies between 83% and 87%. This is the same number, and it means something quite different.\n\nWhy? Because your list is a sample. Take twenty other messages from the same shop, with the same program, and it will be 16, or 19. The range in which the truth lies is called a **confidence interval**: if we measured a hundred times like this, the truth would be inside it in about 95 of them.\n\nWhoever looks at the width sees three things:\n\n**Four times as many cases, and the width is only halved.** From 20 to 80, and then to 320. So nobody gets to an “exact” number by patience alone.\n\n**“Never wrong” is not zero.** Twenty of twenty means that the truth may be 84%. And if you looked through thirty conversations for a promise of money that we do not have, and found none, it may still happen in one conversation of nine. There is a rule that you can work out in your head: **3 divided by the number of cases**. It did not happen in 300 cases? Then it is below 1%, more or less. And nothing better than that.\n\n**Small parts say nothing.** On day 2 the first version was right in one of nine messages with loud words, and the third one in three. With nine cases, the two widths lie on top of each other.\n\nNow look at the end of the example. Our three versions found 24, 23 and 26 of thirty urgent messages. Each of these widths covers the others. From these numbers alone nobody knows which version is better. The next lesson finds a way.'),
      `# 85% of 20 answers and 85% of 1,000 are not the same number. Between which two lies the truth?
import math

def width(right, cases, z=1.96):
    """In 95 of 100 such measurements the truth lies between these two (Wilson)."""
    share, more = right / cases, z * z / cases
    middle = (share + more / 2) / (1 + more)
    half = z * math.sqrt(share * (1 - share) / cases + more / (4 * cases)) / (1 + more)
    return max(0.0, middle - half), min(1.0, middle + half)

for right, cases in ((17, 20), (34, 40), (102, 120), (340, 400), (850, 1000)):
    low, high = width(right, cases)
    bar = " " * round(low * 50) + "=" * round((high - low) * 50)
    print(f"{right:>4} of {cases:<5} {right / cases:.0%}   {low:4.0%} to {high:4.0%}  |{bar:<50}|")

print("\\nNever wrong, or never seen. Is it safe?")
for right, cases in ((20, 20), (0, 30), (0, 300)):
    low, high = width(right, cases)
    print(f"{right:>4} of {cases:<5}      {low:4.0%} to {high:4.0%}")

print("\\nUrgent messages found on our list, of 30:")
for name, found in (("v1", 24), ("v2", 23), ("v3", 26)):
    low, high = width(found, 30)
    print(f"  {name}: {found / 30:.0%}, so {low:.0%} to {high:.0%}")`,
      B('«جرّبناه على عشرين عميلاً، ولم يشتكِ أحد». فأُرسل إلى أربعة آلاف. اشتكى 200. لم يكن هناك حظ سيئ: من يشتكي منه واحد من كل عشرين يمر على عشرين عميلاً بلا شكوى في مرة من كل ثلاث.', '“We tried it with twenty customers, and nobody complained.” So it went to four thousand. Two hundred complained. This was no bad luck: if one in twenty complains, twenty customers say nothing in one trial out of three.'), { run: 1 }),
    L(B('الرسائل نفسها للنسختين', 'The same messages for both versions'),
      B('النسخة الأولى: 81 من 120. والثانية: 99. لكل منهما عرضه. لكن عندنا أكثر من رقمين: عندنا **الرسائل نفسها**. فلا تقارن المجموعين، بل اسأل في كل رسالة: ماذا تغيّر؟\n\n| | عدد الرسائل |\n|---|---|\n| أصلحتها النسخة الثانية | 20 |\n| أفسدتها | 2 |\n| لم يتغير فيها شيء | 98 |\n\nرسالة صعبة صعبة على الاثنتين، ورسالة سهلة سهلة عليهما. حين تقارن كل رسالة بنفسها (paired)، تخرج الصعوبة من الحساب، ولا يبقى إلا الفرق بين النسختين.\n\nوما عرض هذا الفرق؟ لا تحتاج إلى معادلة. تخيّل أن قائمتك هي المتجر كله، واسحب منها 120 رسالة بالصدفة، فتأتي بعضها مرتين وبعضها لا تأتي. احسب الفرق. أعد ذلك أربعة آلاف مرة، وانظر أين وقعت 95% من النتائج. هذا هو **bootstrap**، وهو عشرة أسطر، ويعمل مع أي رقم: متوسط، أو ثمن، أو أي شيء تستطيع أن تحسبه.\n\n- من الأولى إلى الثانية: بين +8.3 و+22.5 نقطة. الصفر خارج هذا المدى، فليست صدفة.\n- من الثانية إلى الثالثة: بين −8.3 و+3.3. الصفر في داخله. **لا نعرف.** لا نقول «هما سواء»، ولا نقول «الثالثة أسوأ قليلاً».\n\nوفي آخر المثال الحساب نفسه كما لو أُعطيت كل نسخة رسائل أخرى: المدى أوسع بنصف تقريباً. لم ندفع شيئاً مقابل هذا الفرق إلا أن نحفظ أي جواب يخص أي رسالة.\n\nثم **اقرأ الاثنتين اللتين أفسدتهما**. الرقم يقول «أفضل»، وهاتان تقولان ما الثمن.',
        'The first version: 81 of 120. The second one: 99. Each of them has its width. But we have more than two numbers: we have **the same messages**. So do not compare the totals. Ask of each message: what has changed?\n\n| | messages |\n|---|---|\n| repaired by the second version | 20 |\n| broken by it | 2 |\n| nothing has changed | 98 |\n\nA difficult message is difficult for both, and an easy one is easy for both. When you compare each message with itself (paired), the difficulty leaves the sum, and only the difference between the versions is left.\n\nAnd how wide is this difference? You need no formula. Imagine that your list is the whole shop, and draw 120 messages from it at random, so that some of them come twice and others not at all. Work out the difference. Do this four thousand times, and see where 95% of the results lie. This is the **bootstrap**. It is ten lines, and it works for any number: a mean, a price, or whatever you can work out.\n\n- From the first to the second: between +8.3 and +22.5 points. Zero is outside, so this is not chance.\n- From the second to the third: between −8.3 and +3.3. Zero is inside. **We do not know.** We do not say “they are the same”, and we do not say “the third one is a little worse”.\n\nAt the end of the example there is the same sum as if each version had got other messages: the range is about half as wide again. For this we paid nothing. We only kept which answer belongs to which message.\n\nAnd then **read the two that it broke**. The number says “better”, and these two say at what price.'),
      `# The same 120 messages, three versions, “urgent: right or wrong?” (1 or 0). Our runs of 2027-01-01, first turn
import random
from statistics import fmean

V1 = "111110111110111101011010101101001011110111111101011111111111111010001111011111000111011000100011010100001101010111101111"
V2 = "111110111111111011011110101111101011110111111101111111111111111011001111111111111111001010111111011101101111110111101111"
V3 = "111110111111111101011010101101111010110111111101111111111111111010101111011111111111011010101111111100101111110111101111"

def steps(old, new):
    return [int(b) - int(a) for a, b in zip(old, new, strict=True)]            # 1: repaired, -1: broken, 0: nothing has changed

def between(numbers, rng, rounds=4000):
    """Draw 120 cases again and again, some of them twice and others not at all. How far does the mean move?"""
    means = sorted(fmean(rng.choices(numbers, k=len(numbers))) for _ in range(rounds))
    return means[round(rounds * 0.025)], means[round(rounds * 0.975) - 1]

rng = random.Random(1)
for name, old, new in (("v1 to v2", V1, V2), ("v2 to v3", V2, V3)):
    change = steps(old, new)
    low, high = between(change, rng)
    print(f"{name}: {old.count('1')} right, and then {new.count('1')}. Repaired {change.count(1)}, broken {change.count(-1)}, the same {change.count(0)}")
    print(f"   the step is {fmean(change):+.1%}, and lies between {low:+.1%} and {high:+.1%}: {'not chance' if low > 0 or high < 0 else 'this can be chance'}")

a, b = [int(x) for x in V1], [int(x) for x in V2]
apart = sorted(fmean(rng.choices(b, k=120)) - fmean(rng.choices(a, k=120)) for _ in range(4000))
print(f"\\nv1 to v2 as if they had got different messages: between {apart[100]:+.1%} and {apart[3899]:+.1%}. Wider, and nothing is gained by it")`,
      B('كتب تقريران على شريحة واحدة: «النسخة أ: 81%، والنسخة ب: 84%»، وقيست كل منهما في أسبوع مختلف، برسائل ذلك الأسبوع. كان أسبوع ب أسبوع هدايا، والأسئلة عن الهدايا سهلة. لم يكن بين النسختين إلا الأسبوع.', 'There were two reports on one slide: “Version A: 81%, version B: 84%.” Each of them had been measured in another week, with the messages of that week. The week of B was one of gifts, and questions about gifts are easy. The week was the only difference between the versions.'), { run: 1 }),
    L(B('خمس مرات ليست خمس حالات', 'Five turns are not five cases'),
      B('عندك 120 رسالة، وتريد أرقاماً أدق. الأسهل: اسأل النموذج خمس مرات عن كل منها، فعندك 600 جواب! لكن انظر ماذا فعل نموذجنا في هذه المرات الخمس:\n\n- 76 رسالة: صحيحة في المرات الخمس.\n- 33 رسالة: **خاطئة** في المرات الخمس.\n- 11 فقط: مرة كذا ومرة كذا.\n\nمن سأل للمرة الثانية عن رسالة من الـ 109 الأولى، لم يتعلم شيئاً. دفع خمسة أضعاف، وعنده 120 حالة كما كان.\n\nالمشكلة ليست المال. المشكلة أن تُحسب الـ 600 كأنها 600 حالة. عندئذ يبدو العرض أضيق بكثير مما هو، وتقول «ليست صدفة» عن صدفة. في المثال نسختان متساويتان تماماً على المدى البعيد. بأربعين رسالة وخمس مرات:\n\n- من يعدّ كل **جواب**: يعلن فائزاً في نحو مرة من كل خمس.\n- من يأخذ متوسط كل **حالة**، ثم يسحب الحالات: نحو 8%، قريب من 5% التي وعدنا بها. (الفرق الباقي لأن أربعين حالة قليلة على هذه الطريقة.)\n\nالقاعدة: **اسحب ما سحبته من العالم.** أنت اخترت رسائل، فاسحب رسائل، ومع كل رسالة كل مراتها. والشيء نفسه حين يكون للعميل الواحد عشر رسائل: اسحب عملاء. وحين تكون خمسة أسئلة عن وثيقة واحدة: اسحب وثائق.\n\nومتى تفيد المرات إذن؟\n\n- حين يكون السؤال نفسه عنها: **كم مرة ينجح دائماً؟** مساعد ينجح في 90% من المرات ينجح ثلاث مرات متتالية في 73% فقط. من يعمل وحده كل يوم يُسأل هذا السؤال.\n- حين تكون الحالات قليلة وغالية، ونموذجك متقلب.\n\nفإذا كان عندك مال لـ 600 جواب، فاجمع 480 رسالة جديدة بدلاً من أربع مرات أخرى.',
        'You have 120 messages, and want better numbers. The easy way: ask the model five times about each of them, and you have 600 answers! But see what our model did in these five turns:\n\n- 76 messages: right in all five turns.\n- 33 messages: **wrong** in all five turns.\n- Only 11: sometimes this, and sometimes that.\n\nWhoever asks a second time about one of the other 109 has learned nothing, has paid five times as much, and still has 120 cases.\n\nThe money is not the problem. The problem is to count the 600 as if they were 600 cases. Then the width looks much smaller than it is, and you say “this is not chance” about something that is. In the example there are two versions that are exactly as good in the long run. With forty messages and five turns:\n\n- whoever counts each **answer** calls a winner in about one of five measurements.\n- whoever takes the mean of each **case**, and then draws cases, does so in about 8%. This is near the 5% that we promised. (The rest is there because forty cases are few for this method.)\n\nThe rule: **draw what you have drawn from the world.** You chose messages, so draw messages, each of them with all its turns. It is the same when one customer has written ten messages: draw customers. And when five questions are about one document: draw documents.\n\nSo when do the turns help?\n\n- When they are what you ask about: **how often does it work every time?** A helper that succeeds in 90% of the turns succeeds three times in a row in only 73%. Whoever works alone each day is asked this question.\n- When cases are few and expensive, and your model changes its mind a lot.\n\nSo if you have the money for 600 answers, collect 480 new messages, and do not ask four more times.'),
      `# Two versions that are equally good. How often does a measurement call one of them better?
import random
from statistics import fmean

def world(cases, turns, rng):
    """The new wording helps as often as it hurts. Most cases are always right or always wrong, as with our model."""
    old, new = [], []
    for _ in range(cases):
        before = rng.betavariate(0.35, 0.12)
        after = rng.betavariate(0.35, 0.12) if rng.random() < 0.3 else before
        old.append([rng.random() < before for _ in range(turns)])
        new.append([rng.random() < after for _ in range(turns)])
    return old, new

def rings(numbers, rng, rounds=120):
    means = sorted(fmean(rng.choices(numbers, k=len(numbers))) for _ in range(rounds))
    return means[round(rounds * 0.025)] > 0 or means[round(rounds * 0.975) - 1] < 0

rng, TIMES = random.Random(39), 200
print("cases  turns  answers   false alarms, if each answer counts   if each case counts once")
for cases, turns in ((40, 1), (40, 5), (100, 2)):
    by_answer = by_case = 0
    for _ in range(TIMES):
        old, new = world(cases, turns, rng)
        by_answer += rings([b - a for before, after in zip(old, new) for a, b in zip(before, after)], rng)
        by_case += rings([fmean(after) - fmean(before) for before, after in zip(old, new)], rng)
    print(f"{cases:>5} {turns:>6} {cases * turns:>8} {by_answer / TIMES:>22.0%} {by_case / TIMES:>34.0%}")
print("It should be 5%.")`,
      B('قاس فريق بخمسين سؤالاً، عشرين مرة لكل سؤال، وكتب: «1,000 تجربة، والفرق مؤكد». كان ثلاثة أسئلة قد انقلبت من خطأ إلى صحيح، وكل منها عشرين مرة. ثلاثة أسئلة، لا ستون نجاحاً.', 'A team measured with fifty questions, twenty turns for each, and wrote: “1,000 trials, and the difference is certain.” Three questions had gone from wrong to right, and each of them twenty times. This was three questions, and not sixty successes.'), { run: 1 }),
    L(B('كم حالة نحتاج؟', 'How many cases does it take?'),
      B('النسخة الجديدة أفضل حقاً، بخمس نقاط. قِست بثلاثين رسالة، وقال الحساب: «قد تكون صدفة». فرميتها. **أنت لم تقِس النسخة، بل قِست قلة رسائلك.**\n\nيجيب المثال عن السؤال الذي يجب أن يُطرح قبل القياس: لو كان الفرق موجوداً، فكم مرة أراه؟ (statistical power). الجديدة أفضل بخمس نقاط، وتتغير معها رسالة من كل عشر:\n\n| رسائل | كم مرة يراه القياس |\n|---|---|\n| 30 | 1 من 10 |\n| 120 | 4 من 10 |\n| 312 | 8 من 10 |\n| 1,000 | دائماً |\n\nبثلاثين رسالة تضيع تسع نسخ جيدة من عشر. فاحسب أولاً، وستحتاج إلى رقمين:\n\n- **أصغر فرق يهمك.** لو كانت الجديدة أفضل بنقطة واحدة، هل كنت ستغيّر شيئاً؟ إن كان الجواب لا، فلا تبحث عن النقطة.\n- **كم رسالة تتغير** بين النسختين. جرّب بأربعين رسالة، وعُدّ.\n\nوالقاعدة التي تُحفظ: `8 × ما يتغير / (الفرق × الفرق)`. لخمس نقاط، ويتغير 20%: ‏8 × 0.20 / 0.0025 = 640. والحساب الكامل في المثال يقول 625.\n\nانظر إلى السطر الأخير في الجدول الثاني: نقطتان تحتاجان إلى آلاف الرسائل. لذلك لا يستطيع متجر صغير أن يعرف إن كان تعديل صغير قد نفع. وهذا لا يمنعه من شيء: يختار الأرخص أو الأبسط، ويذهب إلى ما يعطي عشر نقاط.\n\nوثلاث طرق لتحتاج إلى أقل:\n\n- **رسائل صعبة.** ما يجيب عنه كلاهما دائماً لا يقول شيئاً. في قائمتنا 37 سهلة تكاد لا تتغير.\n- **النسختان على الرسائل نفسها** (الدرس 2).\n- **رقم أدق من نعم ولا**، حين يكون موجوداً: الثمن، أو الثواني، أو الدرجة من 0 إلى 10.\n\n**«لم نجد فرقاً» و«لا فرق» جملتان مختلفتان.** الأولى عن القياس، والثانية عن العالم.',
        'The new version is really better, by five points. You measured with thirty messages, and the sum said: “This can be chance.” So you threw it away. **You did not measure the version. You measured how few messages you have.**\n\nThe example answers the question that has to be asked before the measurement: if the difference is there, how often do I see it? (This is the statistical power.) The new one is better by five points, and one message in ten changes:\n\n| messages | how often the measurement sees it |\n|---|---|\n| 30 | 1 of 10 |\n| 120 | 4 of 10 |\n| 312 | 8 of 10 |\n| 1,000 | always |\n\nWith thirty messages you lose nine of ten good versions. So work it out first. You need two numbers:\n\n- **The smallest difference that matters to you.** If the new one were better by one point, would you change anything? If not, do not look for the point.\n- **How many messages change** between the two versions. Try it with forty messages, and count.\n\nAnd the rule to remember: `8 × what changes / (difference × difference)`. For five points, when 20% change: 8 × 0.20 / 0.0025 = 640. The full sum in the example says 625.\n\nLook at the last line of the second table: two points take thousands of messages. So a small shop cannot know whether a small change has helped. This does not stop it from anything: it takes what is cheaper or simpler, and goes on to what gives ten points.\n\nThere are three ways to need fewer:\n\n- **Difficult messages.** What both of them always get right says nothing. In our list there are 37 easy ones that hardly ever change.\n- **Both versions with the same messages** (lesson 2).\n- **A finer number than yes and no**, where there is one: the price, the seconds, or a degree from 0 to 10.\n\n**“We found no difference” and “there is no difference” are two sentences.** The first one is about the measurement, and the second one about the world.'),
      `# The new version is really better, by 5 points. Do we see it?
import math
import random

def needed(step, change):
    """So many cases, and we see this step in 8 of 10 measurements. change: in this share of the cases the two versions are not the same."""
    return math.ceil((1.96 * math.sqrt(change) + 0.84 * math.sqrt(change - step * step)) ** 2 / (step * step))

def seen(cases, step, change, rng, times=2000):
    """How often a measurement with so many cases says “better”."""
    up, down, found = (change + step) / 2, (change - step) / 2, 0
    for _ in range(times):
        moves = rng.choices((1, -1, 0), (up, down, 1 - change), k=cases)
        repaired, broken = moves.count(1), moves.count(-1)
        mean = (repaired - broken) / cases
        error = math.sqrt(max((repaired + broken) / cases - mean * mean, 1e-12) / cases)
        found += mean - 1.96 * error > 0
    return found / times

rng = random.Random(4)
print("better by 5 points, and 1 case in 10 changes:")
for cases in (30, 120, 312, 1000):
    print(f"  {cases:>5,} cases: seen in {seen(cases, 0.05, 0.10, rng):4.0%} of the measurements")

print("\\ncases needed     1 in 10 changes   2 in 10   3 in 10")
for step in (0.10, 0.05, 0.02):
    print(f"  {step:.0%} better {'':<8}", *(f"{needed(step, change):>8,}" for change in (0.1, 0.2, 0.3)))`,
      B('جرّب فريق تسع أفكار في ربع سنة، كل منها بأربعين رسالة. «لم تنفع أي منها». وفي الربع التالي جمعوا 600 رسالة وأعادوا الثلاث الأولى. نفعت اثنتان، وكانت إحداهما أفضل بثماني نقاط منذ يناير.', 'A team tried nine ideas in three months, each with forty messages. “None of them helped.” In the next three months they collected 600 messages, and tried the first three again. Two of them helped, and one had been better by eight points since January.'), { run: 1 }),
    L(B('قاعدة تقرر بدلاً منك', 'A rule that decides for you'),
      B('كتبت عشرين صيغة للطلب، وقِست كلها على القائمة نفسها، وأخذت الأفضل: 86.5% بدلاً من 80%. في المثال الصيغ العشرون **متساوية تماماً**. ست نقاط ونصف من لا شيء: بين عشرين رمية هناك دائماً من كان محظوظاً. وعلى رسائل جديدة يعود إلى 80%.\n\nفمن يجرّب كثيراً (والجميع يجرّب كثيراً) يحتاج إلى قسمين: قائمة يجرّب عليها كما يشاء، وأخرى تُفتح مرة واحدة للفائز وحده. ورقم الثانية هو الذي يُقال.\n\nثم القرار. لا تقرر وأنت تنظر إلى الرقم، بل اكتب القاعدة في اليوم 1، واتركها تقرر:\n\n| ما نراه | الكلمة |\n|---|---|\n| حدث ما لا يجوز أن يحدث، ولو مرة | **لا** |\n| المدى كله فوق الصفر | **أفضل** |\n| المدى كله تحت الصفر | **أسوأ** |\n| أسوأ نهاية له خسارة نقبلها | **ليست أسوأ** |\n| غير ذلك | **مفتوح**: رسائل أكثر، أو اترك القديمة |\n\n«ليست أسوأ» أكثر كلمة نافعة بينها. نموذج أرخص بعشر مرات لا يحتاج إلى أن يكون أفضل. يحتاج إلى ألا يخسر أكثر مما قبلناه، مثلاً ثلاث نقاط، **وكُتب هذا الرقم من قبل**.\n\nوشيئان تفعلهما القاعدة قبل أن تقول نعم:\n\n- **تنظر في الأجزاء الكبيرة** (ثلاثون حالة أو أكثر). أفضل في المجموع وأسوأ في العربية ليست «أفضل»، بل «مفتوح»: اقرأ أولاً.\n- **لا تنخدع بالهدوء.** عشر حالات لم يتغير فيها شيء لا تعني «ليست أسوأ». تذكّر: 3 مقسومة على 10.\n\n**وماذا قررت القاعدة عنا؟** سألنا `fourth.py` عن نسختنا الثالثة. وجدت رسائل عاجلة أكثر من الثانية بـ 10.7 نقطة، وليست صدفة. ومع ذلك قالت القاعدة **لا**: في الرسالة `m047` يلمس عميل الغلاية كل صباح فتصعقه صعقة صغيرة، ويسأل بأدب إن كان هذا طبيعياً. لم تقل أي نسخة في أي مرة من المرات الخمس إنها عاجلة.\n\nهذا هو جواب سؤال اليوم 1. لا يقرأ هذا النموذج الصغير الرسائل ليلاً وحده. وعرفنا ذلك قبل أن يُصعق أحد.',
        'You wrote twenty wordings of a request, measured all of them with the same list, and took the best: 86.5% in place of 80%. In the example the twenty are **exactly as good as each other**. Six and a half points out of nothing: among twenty throws somebody is always lucky. With new messages it goes back to 80%.\n\nSo whoever tries a lot (and everybody does) needs two parts: a list to try with as often as you like, and another one that is opened once, for the winner only. The number of the second one is the number that you tell.\n\nAnd then the decision. Do not decide while you look at the number. Write the rule on day 1, and let it decide:\n\n| What we see | The word |\n|---|---|\n| what must never happen has happened, even once | **no** |\n| the whole range is above zero | **better** |\n| the whole range is below zero | **worse** |\n| its worst end is a loss that we accept | **not worse** |\n| anything else | **open**: more messages, or keep the old one |\n\n“Not worse” is the most useful word of them. A model that is ten times cheaper does not have to be better. It must not lose more than we have accepted, for example three points, **and this number was written down before**.\n\nThere are two things that the rule does before it says yes:\n\n- **It looks at the large parts** (thirty cases or more). Better in total and worse in Arabic is not “better”. It is “open”: read first.\n- **It is not taken in by silence.** Ten cases in which nothing changed do not mean “not worse”. Remember: 3 divided by 10.\n\n**And what did the rule decide about us?** We asked `fourth.py` about our third version. It found more urgent messages than the second one, by 10.7 points, and this was not chance. And still the rule said **no**: in the message `m047` a customer touches the kettle each morning, gets a small electric shock, and asks politely whether this is normal. Not one version called it urgent, in any of the five turns.\n\nThis is the answer to the question of day 1. This small model does not read the messages alone at night. And we found out before anybody was hurt.'),
      `# Twenty new wordings, and not one of them is better than the old one. We take the winner.
import random
from statistics import fmean

def score(rng, cases=120, share=0.80):
    return sum(rng.random() < share for _ in range(cases)) / cases             # each version is right in 80%, in the long run

rng, TIMES = random.Random(5), 2000
print("tried   the winner has on our list   and on 120 new messages")
for tried in (1, 5, 20):
    winners = [max(score(rng) for _ in range(tried)) for _ in range(TIMES)]
    fresh = [score(rng) for _ in range(TIMES)]                                 # whoever has won: in the long run it is still 80%
    print(f"{tried:>5} {fmean(winners):>20.1%} {fmean(fresh):>28.1%}")

def decide(low, high, worse_at_most, never=0):
    """low and high: the step lies between these two. never: how often something happened that must not happen."""
    if never:
        return "no"
    if low > 0:
        return "better"
    if high < 0:
        return "worse"
    return "not worse" if low > -worse_at_most else "open"

print("\\nthe step lies between     we accept a loss of 3 points")
for low, high, never in ((0.02, 0.09, 0), (-0.02, 0.05, 0), (-0.08, 0.03, 0), (-0.09, -0.01, 0), (0.04, 0.12, 1)):
    print(f"  {low:+.0%} and {high:+.0%} {'and it promised money once' if never else '':<28} {decide(low, high, 0.03, never)}")`,
      B('جرّبوا 34 طلباً، وكُتب في العرض رقم أفضلها: 91%. وفي أول شهر من العمل: 83%. بحث الجميع عما «تغيّر في العملاء». لم يتغير شيء. كانت 91% رقم أسعد الأربعة والثلاثين حظاً.', 'They tried 34 requests, and the number of the best one went into the presentation: 91%. In the first month of work it was 83%. Everybody looked for what had “changed about the customers”. Nothing had changed. The 91% was the number of the luckiest of thirty-four.'), { run: 1 })
  ],
  practice: [
    P('خذ ثلاثة أرقام من أيامك السابقة: «كم وجدنا من العاجلة»، ورقم وسم صغير، وما لم يحدث قط. احسب عرض كل منها بـ `width` من `chance.py`.', 'Take three numbers from the days before: how many of the urgent ones we found, the number of a small tag, and something that never happened. Work out the width of each with `width` from `chance.py`.', 'الوسم الصغير يغطي تقريباً كل شيء. ومن الآن تكتب بجانب كل نسبة عدد الحالات.', 'The small tag covers nearly everything. From now on you write the number of cases next to each percentage.', `print(width(24, 30))    # (0.627, 0.905)
print(width(1, 9))      # (0.02, 0.435)
print(width(0, 120))    # (0.0, 0.031)`),
    P('شغّل `python fourth.py v1.txt v2.txt`. الأجوبة عندك من اليوم 1، فينتهي في ثوانٍ. ثم قارن `v2.txt` مع `v4.txt`.', 'Run `python fourth.py v1.txt v2.txt`. You have the answers from day 1, so it is done in seconds. Then compare `v2.txt` with `v4.txt`.', 'في الأولى كلمة واضحة للمجموع، و`NO` للعاجلة، ومعها أسماء الرسائل. اقرأ هذه الرسائل الأربع: كلها هادئة.', 'In the first one there is a clear word for the total, and a `NO` for the urgent ones, with the names of the messages. Read these four: all of them are calm.', `urgent or not, all messages. BETTER: +15.0%, between +8.3% and +22.5%
    cases that got better: 20, worse: 2, the same: 98
urgent ones that were found. NO: -3.3%, between -10.0% and +0.0%
    cases that got better: 0, worse: 1, the same: 29
    this must never happen, and it did: m047, m067, m097, m101`),
    P('قارن نسخة مع نفسها: انسخ `v2.txt` إلى `v2b.txt`، وأضف سطراً فارغاً في آخره. شغّل `fourth.py` على الاثنين.', 'Compare a version with itself: copy `v2.txt` to `v2b.txt`, and add an empty line at its end. Run `fourth.py` on both.', 'تتغير بعض الرسائل، مع أن أحداً لم يغيّر شيئاً. والكلمة `OPEN` أو `NOT WORSE`. هذا هو الضجيج في برنامجك، فاحفظ رقمه.', 'Some messages change, though nobody has changed anything. The word is `OPEN` or `NOT WORSE`. This is the noise of your program, so keep its number.'),
    P('اسأل صاحب العمل: ما أصغر تحسين يستحق أن نغيّر من أجله؟ واحسب بـ `needed` كم رسالة يحتاج.', 'Ask the owner of the work: what is the smallest improvement for which we would change anything? And work out with `needed` how many messages it takes.', 'إذا كان الجواب أكثر مما تستطيع أن تقرأه، فاختر فرقاً أكبر، أو رسائل أصعب. ولا تقِس على أمل أن ينجح.', 'If it is more than you can read, take a larger difference or more difficult messages. Do not measure in the hope that it will work out.'),
    P('اقسم قائمتك: ثلثان تجرّب عليهما، وثلث تضعه في ملف لا تفتحه. اكتب خمس صيغ لطلبك، واختر على الثلثين، ثم قِس الفائز وحده على الثلث.', 'Divide your list: two thirds to try with, and one third in a file that you do not open. Write five wordings of your request, choose with the two thirds, and then measure only the winner with the last third.', 'الرقم الثاني أقل غالباً. الفرق بينهما هو الحظ الذي كنت ستضعه في التقرير.', 'The second number is mostly lower. The difference between them is the luck that you would have put into the report.'),
    P('اكتب لعملك قاعدة من خمسة أسطر في `decision.md`، بجانب أسطر اليوم 1: ما لا يجوز أن يحدث، والخسارة التي نقبلها، وأصغر جزء ننظر فيه.', 'Write a rule of five lines for your own work into `decision.md`, next to the lines of day 1: what must never happen, the loss that we accept, and the smallest part that we look at.', 'يستطيع زميل لا يعرف النسختين أن يقرأ الأرقام والقاعدة، ويصل إلى الكلمة نفسها.', 'A colleague who does not know the two versions can read the numbers and the rule, and comes to the same word.')
  ],
  drills: [
    D(B('اكتب `steps(old, new)`: قاموسان، لكل حالة قائمة من 0 و1 لمراتها. أعد قائمة فيها لكل حالة رقم واحد: متوسطها الجديد ناقص القديم. وإذا لم تكن الحالات نفسها في الاثنين، فارفع `ValueError`.', 'Write `steps(old, new)`: two dictionaries, with a list of 0 and 1 for the turns of each case. Give back a list with one number for each case: its new mean minus the old one. If the two do not have the same cases, raise `ValueError`.'),
      `def steps(old, new):
    return [b - a for case in old for a, b in zip(old[case], new.get(case, []))]`,
      { test: `assert steps({"c1": [1, 1], "c2": [0, 0]}, {"c1": [1, 1], "c2": [1, 1]}) == [0, 1], "one number for a case, however many turns"
assert steps({"c1": [1, 0, 0, 1]}, {"c1": [1, 1, 1, 1]}) == [0.5]
assert steps({"c1": [1], "c2": [0]}, {"c2": [1], "c1": [1]}) == [0, 1], "by the name, and not by the place"
assert steps({"c1": [1, 1, 1]}, {"c1": [0]}) == [-1], "the number of turns may be different"
for old, new in (({"c1": [1], "c2": [1]}, {"c1": [1]}), ({"c1": [1]}, {"c1": [1], "c2": [1]})):
    try:
        steps(old, new)
    except ValueError:
        pass
    else:
        assert False, "a case is missing in one of them: nobody may drop out in silence"` },
      [B('قارن المفاتيح أولاً: `old.keys() != new.keys()`.', 'First compare the keys: `old.keys() != new.keys()`.'), B('ثم `fmean(new[case]) - fmean(old[case])` لكل حالة.', 'Then `fmean(new[case]) - fmean(old[case])` for each case.')],
      `from statistics import fmean

def steps(old, new):
    if old.keys() != new.keys():
        raise ValueError(f"not the same cases: {sorted(old.keys() ^ new.keys())}")
    return [fmean(new[case]) - fmean(old[case]) for case in old]`),
    D(B('اكتب `between(numbers, rng, rounds=2000)`: اسحب `len(numbers)` من الأرقام مع التكرار، واحسب المتوسط، `rounds` مرة. أعد الحدّين اللذين تقع بينهما 95% من المتوسطات.', 'Write `between(numbers, rng, rounds=2000)`: draw `len(numbers)` of the numbers, where each can come more than once, and work out the mean, `rounds` times. Give back the two ends between which 95% of these means lie.'),
      `from statistics import fmean

def between(numbers, rng, rounds=2000):
    return min(numbers), max(numbers)`,
      { test: `import random
low, high = between([1] * 20 + [-1] * 2 + [0] * 98, random.Random(1))
assert 0.06 < low < 0.10 and 0.20 < high < 0.24, (low, high)
low, high = between([1] * 5 + [-1] * 8 + [0] * 107, random.Random(2))
assert low < 0 < high, "this can be chance"
assert between([0.5] * 10, random.Random(3)) == (0.5, 0.5)
wide, narrow = between([1, 0] * 10, random.Random(4)), between([1, 0] * 250, random.Random(4))
assert 3.5 < (wide[1] - wide[0]) / (narrow[1] - narrow[0]) < 7, "25 times as many, and a fifth of the width"` },
      [B('`rng.choices(numbers, k=len(numbers))` يسحب مع التكرار.', '`rng.choices(numbers, k=len(numbers))` draws so that a number can come again.'), B('رتّب المتوسطات، وخذ الذي في مكان `rounds * 0.025` والذي في `rounds * 0.975`.', 'Sort the means, and take the one at `rounds * 0.025` and the one at `rounds * 0.975`.')],
      `from statistics import fmean

def between(numbers, rng, rounds=2000):
    means = sorted(fmean(rng.choices(numbers, k=len(numbers))) for _ in range(rounds))
    return means[round(rounds * 0.025)], means[round(rounds * 0.975) - 1]`),
    D(B('اكتب `cases_needed(step, change)` بالقاعدة السريعة: 8 × ما يتغير / (الفرق × الفرق)، مقرّبة إلى أعلى. والفرق قد يكون سالباً. وإذا كان الفرق صفراً، أو أكبر مما يتغير، فارفع `ValueError`. (اقسم قبل التقريب على `round(…, 6)`، فالكسور تخدع.)', 'Write `cases_needed(step, change)` with the quick rule: 8 × what changes / (difference × difference), rounded up. The difference may be negative. If it is zero, or larger than what changes, raise `ValueError`. (Use `round(…, 6)` before you round up, as fractions can deceive.)'),
      `def cases_needed(step, change):
    return 8 * change / step`,
      { test: `assert cases_needed(0.05, 0.20) == 640
assert cases_needed(-0.05, 0.20) == 640, "a loss is as hard to see as a gain"
assert cases_needed(0.10, 0.10) == 80
assert cases_needed(0.02, 0.10) == 2000
assert cases_needed(0.07, 0.15) == 245, "rounded up: 244.9 cases do not exist"
for step, change in ((0, 0.2), (0.3, 0.1)):
    try:
        cases_needed(step, change)
    except ValueError:
        pass
    else:
        assert False, (step, change)` },
      [B('تربيع الفرق يزيل الإشارة وحده.', 'The square of the difference takes the sign away by itself.'), B('`math.ceil(round(8 * change / step ** 2, 6))`.', '`math.ceil(round(8 * change / step ** 2, 6))`.')],
      `import math

def cases_needed(step, change):
    if not 0 < abs(step) <= change:
        raise ValueError("no more cases can be won than change")
    return math.ceil(round(8 * change / step ** 2, 6))`),
    D(B('اكتب `decide(low, high, loss, cases, worse, never)`. الكلمات بهذا الترتيب: `"no"` إذا كان `never` أكبر من صفر، `"better"` إذا كان المدى كله فوق الصفر، `"worse"` إذا كان كله تحته، `"not worse"` إذا كانت أسوأ نهاية خسارة أقل من `loss`، وإلا `"open"`. وإذا لم تسُؤ أي حالة (`worse == 0`)، فأسوأ نهاية هي الأصغر من `low` و`-3 / cases`.', 'Write `decide(low, high, loss, cases, worse, never)`. The words, in this order: `"no"` if `never` is more than zero, `"better"` if the whole range is above zero, `"worse"` if all of it is below, `"not worse"` if the worst end is a loss smaller than `loss`, and otherwise `"open"`. If no case got worse (`worse == 0`), the worst end is the smaller one of `low` and `-3 / cases`.'),
      `def decide(low, high, loss, cases, worse, never):
    return "better" if low + high > 0 else "worse"`,
      { test: `assert decide(0.02, 0.09, 0.03, 300, 4, 0) == "better"
assert decide(0.02, 0.09, 0.03, 300, 4, 1) == "no", "once is enough"
assert decide(-0.09, -0.01, 0.03, 300, 40, 0) == "worse"
assert decide(-0.02, 0.05, 0.03, 300, 10, 0) == "not worse"
assert decide(-0.08, 0.10, 0.03, 300, 20, 0) == "open", "the middle is above zero, and this is not enough"
assert decide(0.0, 0.0, 0.03, 10, 0, 0) == "open", "nothing has changed in ten cases"
assert decide(0.0, 0.0, 0.03, 200, 0, 0) == "not worse", "nothing has changed in two hundred"
assert decide(0.0, 0.04, 0.03, 300, 1, 0) == "not worse", "zero is not above zero"` },
      [B('اسأل عن `never` أولاً، قبل أن تنظر إلى أي رقم آخر.', 'Ask about `never` first, before you look at any other number.'), B('`end = low if worse else min(low, -3 / cases)`، ثم قارن `end > -loss`.', '`end = low if worse else min(low, -3 / cases)`, and then compare `end > -loss`.')],
      `def decide(low, high, loss, cases, worse, never):
    if never:
        return "no"
    if low > 0:
        return "better"
    if high < 0:
        return "worse"
    end = low if worse else min(low, -3 / cases)
    return "not worse" if end > -loss else "open"`),
    D(B('كثير من الرسائل يأتي من العميل نفسه. اكتب `by_customer(rows)`: كل صف `(customer, old, new)`، و`old` و`new` هما 0 أو 1. أعد رقماً واحداً لكل عميل: متوسط `new - old` على رسائله، مرتباً باسم العميل.', 'Many messages come from the same customer. Write `by_customer(rows)`: each row is `(customer, old, new)`, where `old` and `new` are 0 or 1. Give back one number for each customer: the mean of `new - old` over the messages, in the order of the names.'),
      `def by_customer(rows):
    return [new - old for customer, old, new in rows]`,
      { test: `ROWS = [("Noura", 0, 1)] * 10 + [("Ali", 1, 1), ("Ali", 1, 0), ("Ziad", 0, 0)]
assert by_customer(ROWS) == [-0.5, 1.0, 0.0], by_customer(ROWS)
assert len(by_customer(ROWS)) == 3, "ten messages of Noura are one customer"
assert by_customer([("b", 0, 1), ("a", 0, 0), ("b", 0, 0)]) == [0.0, 0.5], "the rows of one customer need not stand together"
assert by_customer([]) == []` },
      [B('اجمع أولاً في قاموس من القوائم: `setdefault(customer, []).append(new - old)`.', 'First collect in a dictionary of lists: `setdefault(customer, []).append(new - old)`.'), B('ثم `[fmean(moves[name]) for name in sorted(moves)]`.', 'Then `[fmean(moves[name]) for name in sorted(moves)]`.')],
      `from statistics import fmean

def by_customer(rows):
    moves = {}
    for customer, old, new in rows:
        moves.setdefault(customer, []).append(new - old)
    return [fmean(moves[name]) for name in sorted(moves)]`)
  ],
  code: [
    C(B('`chance.py`: عرض الرقم، وعرض الفرق، وكم حالة نحتاج', '`chance.py`: the width of a number, the width of a difference, and how many cases it takes'), `"""How much of a number is chance? One number, the difference of two versions, and how many cases it takes."""
import math
import random
from collections.abc import Mapping, Sequence
from statistics import fmean

Turns = Mapping[str, Sequence[float]]                                         # case -> 1 or 0 for each turn


def width(right: int, cases: int, z: float = 1.96) -> tuple[float, float]:
    """Between these two lies the truth, in 95 of 100 such measurements (Wilson). Also good for 20 of 20, and for 0 of 30."""
    if not cases:
        return 0.0, 1.0
    share, more = right / cases, z * z / cases
    middle = (share + more / 2) / (1 + more)
    half = z * math.sqrt(share * (1 - share) / cases + more / (4 * cases)) / (1 + more)
    return max(0.0, middle - half), min(1.0, middle + half)


def steps(old: Turns, new: Turns) -> list[float]:
    """One number for each case: how much better it has become. Five turns of one case are one case."""
    if old.keys() != new.keys():
        raise ValueError(f"not the same cases: {sorted(old.keys() ^ new.keys())[:5]}")
    return [fmean(new[case]) - fmean(old[case]) for case in old]


def between(numbers: Sequence[float], rng: random.Random, rounds: int = 4000) -> tuple[float, float]:
    """Draws as many cases again and again, with some of them twice and others not at all. 95 of 100 of the means lie between these two."""
    means = sorted(fmean(rng.choices(numbers, k=len(numbers))) for _ in range(rounds))
    return means[round(rounds * 0.025)], means[round(rounds * 0.975) - 1]


def needed(step: float, change: float) -> int:
    """How many cases does it take to see this step in 8 of 10 measurements? change: the share of the cases in which the two versions are not the same."""
    if not 0 < abs(step) <= change <= 1:
        raise ValueError("a step of 5 points needs at least 5% of the cases to change")
    return math.ceil((1.96 * math.sqrt(change) + 0.84 * math.sqrt(change - step * step)) ** 2 / (step * step))`, { show: 1 }),
    C(B('`decide.py`: القاعدة، وكلمة واحدة', '`decide.py`: the rule, and one word'), `"""From two sets of grades to one word. The rule is written down before the grades are there."""
import random
from collections.abc import Collection, Mapping
from dataclasses import dataclass, field
from statistics import fmean

from chance import Turns, between, steps, width


@dataclass(frozen=True)
class Rule:
    loss: float = 0.03                                                        # so much we would give away, for a price that is much lower
    least: int = 30                                                           # a part with fewer cases is not compared at all


@dataclass
class Decision:
    word: str                                                                 # better, not worse, worse, open, no
    step: float
    low: float
    high: float
    notes: list[str] = field(default_factory=list)

    def __str__(self) -> str:
        return "\\n    ".join([f"{self.word.upper()}: {self.step:+.1%}, between {self.low:+.1%} and {self.high:+.1%}", *self.notes])


def decide(old: Turns, new: Turns, rng: random.Random, rule: Rule = Rule(), never: Collection[str] | None = None,
           tags: Mapping[str, Collection[str]] | None = None) -> Decision:
    """never: the cases in which the new version did what must not happen even once. None: nobody has looked. tags: case -> its tags."""
    moved = steps(old, new)
    low, high = between(moved, rng)
    worse = sum(step < 0 for step in moved)
    floor = low if worse else min(low, -width(0, len(moved))[1])              # nothing got worse in ten cases: this says little about the next hundred
    word = "better" if low > 0 else "worse" if high < 0 else "not worse" if floor > -rule.loss else "open"
    notes = [f"cases that got better: {sum(step > 0 for step in moved)}, worse: {worse}, the same: {sum(step == 0 for step in moved)}"]
    if never is None:
        notes.append("nobody has looked for what must never happen")
    elif never:
        word = "no"
        notes.append("this must never happen, and it did: " + ", ".join(sorted(never)))
    else:
        notes.append(f"what must never happen did not, in {len(moved)} cases. It can still happen in up to {width(0, len(moved))[1]:.1%} of them")
    for tag in sorted({tag for case in old for tag in (tags or {}).get(case, ())}):
        part = [case for case in old if tag in tags[case]]
        if len(part) < rule.least:
            continue
        down = steps({case: old[case] for case in part}, {case: new[case] for case in part})
        if between(down, rng)[1] < 0:
            word = "open" if word in ("better", "not worse") else word
            notes.append(f"worse for “{tag}”: {fmean(down):+.0%} in {len(part)} cases. Read these before anybody says yes")
    return Decision(word, fmean(moved), low, high, notes)`, { show: 1 }),
    C(B('`fourth.py`: أي النسختين؟', '`fourth.py`: which of the two versions?'), `"""python fourth.py v1.txt v2.txt [turns]    Is the second version better than the first one, or was it chance?"""
import random
import sqlite3
import sys
from pathlib import Path

from cases import load
from decide import Rule, decide
from grade import grade
from runs import Runs
from sorter import local                              # the same line as in first.py

cases, rng, times = load("cases.csv"), random.Random(1), int(sys.argv[3]) if len(sys.argv) > 3 else 1
runs = Runs(sqlite3.connect("answers.db", autocommit=True))
old, new = (local(Path(name).read_text(encoding="utf-8")) for name in sys.argv[1:3])
missing = runs.run([old, new], cases, times)
if missing:
    sys.exit(f"{len(missing)} answers are missing, and so there is no decision today")


def grades(system, field, only=lambda case: True):
    return {case.id: [grade(case.want, *answer)[field] for answer in runs.of(system, case)[:times]] for case in cases if only(case)}


tags = {case.id: case.tags for case in cases}
print("urgent or not, all messages.", decide(grades(old, "urgent"), grades(new, "urgent"), rng, Rule(loss=0.03), tags=tags))
found = [grades(system, "urgent", lambda case: case.want["urgent"]) for system in (old, new)]
missed = [case for case, turns in found[1].items() if "danger" in tags[case] and not all(turns)]      # somebody can get hurt, and nobody is told
print("urgent ones that were found.", decide(*found, rng, Rule(loss=0.05), never=missed))`, { show: 1 })
  ],
  words: [
    W('confidence interval', 'المدى الذي تقع فيه الحقيقة غالباً', 'the range in which the truth most likely lies', 'The confidence interval goes from 64% to 95%, so we know very little.'),
    W('bootstrap', 'يسحب من الحالات نفسها مرة بعد مرة ليرى كم يتحرك الرقم', 'to draw from the same cases again and again, and see how far the number moves', 'The bootstrap took a second, and needed no formula.'),
    W('statistical power', 'كم مرة يرى القياس فرقاً موجوداً حقاً', 'how often a measurement sees a difference that is really there', 'With thirty cases the statistical power was only 10%.'),
    W('at random', 'بلا ترتيب ولا اختيار مقصود', 'without any order or choice', 'We drew 120 messages at random.'),
    W('to tell apart', 'يعرف أن شيئين ليسا الشيء نفسه', 'to see that two things are not the same', 'With forty cases we could not tell the two versions apart.'),
    W('paired', 'كل حالة تُقارن بنفسها في النسختين', 'with each case compared to itself in both versions', 'A paired comparison needs fewer messages.')
  ],
  read: [
    R('Anthropic: A statistical approach to model evaluations', 'https://www.anthropic.com/research/statistical-approach-to-model-evals', 'التوصيات الخمس كلها، وهي قصيرة. ابحث عن درسين من اليوم: المجموعات، والمقارنة حالة بحالة.', 'All five recommendations, which are short. Look for two lessons of today: the clusters, and the comparison case by case.'),
    R('Python docs: random, the bootstrap example', 'https://docs.python.org/3/library/random.html#examples', 'في آخر الصفحة مثال bootstrap بستة أسطر من المكتبة القياسية، وبعده اختبار آخر يخلط المجموعتين.', 'At the end of the page there is a bootstrap in six lines with the standard library, and after it another test that mixes the two groups.')
  ],
  challenge: B('خذ خبراً فيه رقمان: «ارتفع الرضا من 72% إلى 76%». ابحث عن عدد من سُئلوا. إذا وجدته، فاحسب عرض كل رقم بـ `width`. وإذا لم تجده، فاحسب: كم شخصاً يجب أن يُسأل حتى يكون لهذا الخبر معنى؟ اكتب الخبر من جديد في جملة واحدة صادقة.',
        'Take a piece of news with two numbers: “Satisfaction rose from 72% to 76%.” Look for how many people were asked. If you find it, work out the width of both numbers with `width`. If you do not, work out how many people would have to be asked for this news to mean anything. Then write the news anew, in one honest sentence.'),
  quiz: [
    Q(B('بحثنا في 150 محادثة عن وعد بمال لا نملكه، ولم نجد واحداً. ماذا نقول؟', 'We looked through 150 conversations for a promise of money that we do not have, and found none. What do we say?'), [
      B('قد يحدث في نحو 2% من المحادثات', 'it may still happen in about 2% of them'),
      B('لا يحدث أبداً مع هذه النسخة', 'it never happens with this version'),
      B('يحدث في أقل من محادثة من كل ألف', 'it happens in less than one of a thousand'),
      B('لا نستطيع أن نقول شيئاً، فهو صفر', 'we can say nothing, because it is zero')
    ], B('القاعدة السريعة: 3 / 150 = 2%. صفر من 150 رقم جيد، وله عرض مثل كل رقم. ومن يحتاج إلى «أقل من واحد من ألف» يحتاج إلى ثلاثة آلاف محادثة، أو إلى باب في الكود يمنع الوعد أصلاً.', 'The quick rule: 3 / 150 = 2%. None of 150 is a good number, and it has a width like any other. Whoever needs “less than one in a thousand” needs three thousand conversations, or a door in the code that lets no such promise through.'), `print(f"it may still happen in about {3 / 150:.0%} of them")`),
    Q(B('الفرق بين نسختين يقع بين −4 و+6 نقاط. ما الجملة الصادقة؟', 'The difference between two versions lies between −4 and +6 points. Which sentence is honest?'), [
      B('لا نعرف بعد أيهما أفضل', 'we do not know yet which one is better'),
      B('الجديدة أفضل بنقطة واحدة', 'the new one is better by one point'),
      B('النسختان متساويتان، فلا فرق', 'the two versions are the same'),
      B('الجديدة أفضل غالباً، لأن 6 أكبر من 4', 'the new one is probably better, since 6 is more than 4')
    ], B('الصفر في الداخل، فقد تكون أفضل وقد تكون أسوأ. و«متساويتان» ادعاء آخر يحتاج إلى مدى ضيق حول الصفر. فإما رسائل أكثر، وإما تختار بسبب آخر، مثل الثمن.', 'Zero is inside, so it may be better and may be worse. “The same” is another claim, and needs a narrow range around zero. So either you get more messages, or you choose for another reason, such as the price.')),
    Q(B('عندك مال لـ 600 جواب. أي قياس يقول أكثر عن نسختين؟', 'You have the money for 600 answers. Which measurement says most about two versions?'), [
      B('300 رسالة، مرة واحدة لكل نسخة', '300 messages, once for each version'),
      B('60 رسالة، خمس مرات لكل نسخة', '60 messages, five turns for each version'),
      B('300 رسالة للقديمة، و300 غيرها للجديدة', '300 messages for the old one, and 300 others for the new one'),
      B('10 رسائل، ثلاثين مرة لكل نسخة', '10 messages, thirty turns for each version')
    ], B('رسالة جديدة تقول شيئاً جديداً، والمرة الخامسة تكرر غالباً ما قالته الأولى. والرسائل نفسها للنسختين تُخرج الصعوبة من الحساب. هكذا تأخذ الأمرين معاً.', 'A new message says something new, and a fifth turn mostly repeats what the first one said. And the same messages for both versions take the difficulty out of the sum. This way you get both.')),
    Q(B('جرّبت 15 طلباً على القائمة نفسها، وأخذ أفضلها 88%. أي رقم تكتبه في التقرير؟', 'You tried 15 requests with the same list, and the best one got 88%. Which number goes into the report?'), [
      B('رقم هذا الطلب على رسائل لم يرها أي من الـ 15', 'what it gets with messages that none of the 15 has seen'),
      B('88%، فهو ما قاله القياس', '88%, because this is what was measured'),
      B('متوسط الـ 15 كلها، وهو رقم أكثر عدلاً للجميع', 'the mean of all 15, because this is fairer'),
      B('88% ناقص نقطتين، احتياطاً', '88% minus two points, to be on the safe side')
    ], B('الفائز بين كثيرين كان جيداً وكان محظوظاً، ولا يقول الرقم كم من هذا وكم من ذاك. رسائل جديدة تأخذ الحظ وتترك الجيد. وبعد أن تفتحها مرة لا تعود جديدة.', 'The winner among many was good and was lucky, and the number does not say how much of each. New messages take the luck away and leave what is good. And once you have opened them, they are not new any more.')),
    Q(B('نموذج أرخص بعشر مرات. كتبنا من قبل أننا نقبل خسارة 3 نقاط. الفرق بين −2.1 و+1.4. ما القرار؟', 'A model is ten times cheaper. We wrote down before that we accept a loss of 3 points. The difference lies between −2.1 and +1.4. What is the decision?'), [
      B('نأخذه: ليس أسوأ مما قبلناه', 'we take it: it is not worse than we accepted'),
      B('نتركه: الصفر داخل المدى', 'we leave it: zero lies inside the range'),
      B('نقيس حتى يصير كله فوق الصفر', 'we measure until all of it is above zero'),
      B('نأخذه إذا وجدنا أنه أفضل في جزء ما', 'we take it if it is better in at least one part')
    ], B('في أسوأ الأحوال نخسر 2.1، وهذا أقل من 3. لا يحتاج الأرخص إلى أن يكون أفضل. لكن لولا أننا كتبنا 3 قبل القياس، لكان أحد قد قال الآن: «اثنتان كثير».', 'At worst we lose 2.1, and this is less than 3. What is cheaper does not have to be better. But if we had not written down the 3 before, somebody would now say: “Two is a lot.”'), `low, high, loss = -2.1, 1.4, 3
print("we take it: it is not worse than we accepted" if low > -loss else "open")`),
    Q(B('لكل وثيقة في القائمة ثمانية أسئلة، وعندنا 50 وثيقة. ماذا نسحب في bootstrap؟', 'There are eight questions about each document in the list, and we have 50 documents. What do we draw in the bootstrap?'), [
      B('وثائق، ومع كل منها أسئلتها الثمانية', 'documents, each with its eight questions'),
      B('أسئلة، فعندنا منها 400', 'questions, because there are 400 of them'),
      B('سؤالاً واحداً من كل وثيقة ونترك الباقي', 'one question of each document, and leave the others'),
      B('أجوبة، بعدد ما دفعنا ثمنه', 'answers, as many as we have paid for')
    ], B('إذا كانت الوثيقة ممسوحة بشكل سيئ، فالأسئلة الثمانية كلها تفشل معاً. فهي ليست ثماني أخبار بل خبر واحد. من يسحب الأسئلة يرى عرضاً أضيق مما هو.', 'If a document was scanned badly, all eight questions fail together. So this is one piece of news, and not eight. Whoever draws questions sees a width that is smaller than it is.')),
    T(B('ينجح مساعد في 80% من المرات. في كم بالمئة ينجح مرتين متتاليتين؟ اكتب النسبة.', 'A helper succeeds in 80% of the turns. In what percent does it succeed twice in a row? Write the percentage.'), ['64%', '64', '64 %', '0.64'], B('0.8 × 0.8 = 64%. وعشر مرات متتالية: 11%. من يسأل المساعد مرة يرى 80%، ومن يعتمد عليه كل يوم يرى الرقم الآخر.', '0.8 × 0.8 = 64%. And ten times in a row: 11%. Whoever asks the helper once sees the 80%, and whoever depends on it each day sees the other number.'), {}, `print(f"{0.8 ** 2:.0%}")`),
    T(B('فرق من 10 نقاط، ويتغير 30% من الحالات. كم حالة نحتاج بالقاعدة السريعة (8 × ما يتغير / الفرق²)؟ اكتب الرقم.', 'A difference of 10 points, and 30% of the cases change. How many cases does it take, by the quick rule (8 × what changes / difference²)? Write the number.'), ['240'], B('8 × 0.30 / 0.01 = 240. ولخمس نقاط أربعة أضعاف ذلك: 960. الفرق في المقام مربّع، ولذلك تصير الفروق الصغيرة غالية بسرعة.', '8 × 0.30 / 0.01 = 240. And for five points it is four times as many: 960. The difference is squared, and this is why small differences get expensive so quickly.'), {}, `print(round(8 * 0.30 / 0.10 ** 2))`),
    O(B('رتّب الطريق من فكرة إلى قرار.', 'Put the way from an idea to a decision in order.'), [
      B('نكتب أصغر فرق يهمنا، والخسارة التي نقبلها', 'we write down the smallest difference that matters, and the loss that we accept'),
      B('نحسب كم حالة نحتاج', 'we work out how many cases it takes'),
      B('نسأل النسختين عن الحالات نفسها', 'we ask both versions about the same cases'),
      B('نحسب المدى الذي يقع فيه الفرق، بسحب الحالات', 'we work out the range of the difference, by drawing cases'),
      B('تقول القاعدة كلمتها، ثم نقرأ ما ساء', 'the rule says its word, and then we read what got worse')
    ], B('من يبدأ بالأجوبة يجد بعدها فرقاً يعجبه وحداً يناسبه. الأسطر الأولى رخيصة، وهي التي تجعل الأخير يعني شيئاً.', 'Whoever begins with the answers will find a difference that is pleasant and a limit that fits. The first steps are cheap, and they are what gives the last one a meaning.'))
  ]
};
