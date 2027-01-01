// Python week 39, day 2 — the number that answers the question: a table for each kind, what a list does not say about a day, two mistakes with two prices, field by field, and the tables in place of the report.
// Checked 2027-01-01 with Python 3.14.10 and SQLite 3.50.4 (3.39.0 in the page). All counts come from our own runs with qwen2.5:3b on the 120 messages of day 1.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الرقم الذي يجيب عن السؤال', 'The number that answers the question'),
  goal: B('اليوم تضع جداول مكان المجموع، وتحوّل نتيجة القائمة إلى يوم حقيقي، وتحسب ثمن كل خطأ، وتفحص كل حقل وحده. ولمن يفعل شيئاً، لا لمن يجيب فقط، تنظر في الجداول بدلاً من تقريره.',
        'Today you put tables in place of a total, bring the result of a list to a real day, work out the price of each mistake, and check each field on its own. And for a program that does something, and not only answers, you look at the tables in place of its report.'),
  learn: [
    L(B('المجموع يُخفي', 'A total hides'),
      B('«73 من 120 صحيحة». هل تصلح شيئاً وأنت لا تعرف إلا هذا؟ ضع بدلاً منه جدولاً: في كل سطر ما هي الرسالة حقاً، وفي كل عمود ما قاله النموذج.\n\nيقول المثال ما لم يقله المجموع: عمود `complaint` كله أصفار. ثلاثون شكوى، ولم يجد النموذج منها واحدة.\n\nولكل نوع سؤالان، ولكل سؤال اسم ستراه في كل مكان:\n\n- **كم وجدنا منها؟** (recall) من 23 رسالة عن استرجاع المال وجد النموذج 13. هذا 57%.\n- **حين يقول «هذه منها»، فكم مرة يصدق؟** (precision) قال `refund` ثلاث عشرة مرة، وصدق فيها كلها. هذا 100%.\n\nالرقمان يشدّ كل منهما الآخر. من يقول «استرجاع» مرة واحدة حين يتأكد تماماً، فدقته كاملة ولا يجد شيئاً. ومن يقولها عن كل رسالة يجدها كلها، ولا يصدقه أحد. لذلك **لا تذكر أحدهما أبداً من غير الآخر**.\n\nوأيهما أهم؟ اسأل ماذا يحدث بعد كل خطأ:\n\n| العمل | ما يؤلم | انظر أولاً إلى |\n|---|---|---|\n| رسائل عاجلة في الليل | رسالة لم يرها أحد | كم وجدنا |\n| حذف الرسائل المزعجة | رسالة عميل حُذفت | كم مرة يصدق |\n| اقتراح يراه إنسان قبل الإرسال | وقت الإنسان | كليهما |\n\nوهناك رقم يجمعهما في واحد (F1). لا تقرر به. هو يقول إن الخطأين سواء، وهما ليسا سواء في أي متجر (الدرس 3).\n\nولمَ لا يقول نموذجنا `complaint` أبداً؟ بسبب جملة كتبناها نحن: `kind: order, refund, question or complaint.` أزلنا القائمة من شكل الجواب، وسألنا عن الشكاوى الثلاثين مرة أخرى. فكتب النموذج في 17 منها: `question or complaint`. لقد قرأ **ثلاثة** أنواع، وآخرها هذا. ثم كان الشكل المطلوب يحوّله في صمت إلى `question`.\n\nفأضفنا إلى الطلب الأول سطراً واحداً عن معنى كل نوع. صار يجد 28 من 30، وارتفع المجموع من 63 إلى 96 من 120. لم يتغير النموذج، ولم ندفع أكثر. العمود الفارغ هو الذي قال لنا أين ننظر، وقراءة الأجوبة هي التي قالت لماذا. (وللإصلاح ثمنه أيضاً: قال `complaint` 45 مرة، وصدق في 28 منها.)\n\nوالجدول نفسه مفيد مع الوسوم (slices). خمس عشرة ثانية من العمل، وترى أن النسخة الأولى أصابت في رسالة واحدة من تسع فيها كلمات عالية مثل «URGENT!!!»، وفي 64 من 87 رسالة إنجليزية، وفي 17 من 33 عربية. لكن انتبه: في وسم فيه تسع رسائل لا يقول الفرق بين 1 و3 شيئاً (اليوم 4).',
        '“73 of 120 are right.” Can you repair anything when this is all you know? Put a table in its place: each row is what the message really is, and each column is what the model said.\n\nThe example says what the total did not: the column `complaint` is all zeros. There are thirty complaints, and the model found none of them.\n\nThere are two questions for each kind, and you will meet their names everywhere:\n\n- **How many of them did we find?** (recall) The model found 13 of the 23 messages about money back. This is 57%.\n- **When it says “this is one of them”, how often is that true?** (precision) It said `refund` thirteen times, and all of them were true. This is 100%.\n\nThe two numbers pull against each other. Whoever says “refund” only once, when it is beyond doubt, has a perfect precision and finds nothing. And whoever says it about each message finds all of them, and nobody believes it any more. So **never tell the one without the other**.\n\nWhich of them matters more? Ask what happens after each mistake:\n\n| The work | What hurts | Look first at |\n|---|---|---|\n| urgent messages at night | a message that nobody saw | how many we found |\n| deleting spam | a customer\'s message that was deleted | how often it is true |\n| a draft that a person sees before it goes out | the time of the person | both |\n\nThere is a number that puts both into one (F1). Do not decide with it. It says that the two mistakes are equal, and there is no shop in which they are (lesson 3).\n\nAnd why does our model never say `complaint`? Because of a sentence that we wrote ourselves: `kind: order, refund, question or complaint.` We took the list out of the shape of the answer, and asked about the thirty complaints again. For 17 of them the model wrote: `question or complaint`. It had read **three** kinds, and this was the last one. And then the shape turned it into `question`, in silence.\n\nSo we added one line to the first request for what each kind means. Now it found 28 of 30, and the total went up from 63 to 96 of 120. The model is the same, and it costs no more. The empty column told us where to look, and reading the answers told us why. (The repair has its price, too: it said `complaint` 45 times, and 28 of them were complaints.)\n\nThe same table is useful for the tags, which are called slices. It is a quarter of a minute of work, and you see that the first version was right in one of the nine messages with loud words such as “URGENT!!!”, in 64 of the 87 English ones, and in 17 of the 33 Arabic ones. But take care: in a slice of nine messages, the difference between 1 and 3 says nothing (day 4).'),
      `# 73 of 120 right. Where are the other 47? (Our run of 2027-01-01: the request with the rule, first turn)
from collections import Counter

NAMES = {"o": "order", "r": "refund", "q": "question", "c": "complaint"}
WANT = "oooooooooooooooooooorrrrrrrrrrrrrrrrqqqqqqqqqqqqqqqqqqqqqqqqccccccccccccccccccccoooooooorrrrrrqqqqqqqqccccccccorqqcoqqoc"
SAID = "ooooooqoqooooqooooooorrrrrrorqrroqqqqqqqqqqqqqqqqqoqqqqqqqqqqooqqqooqoqooqqqqoqqooooooqoorrorqqqqqoqqqooqqqoqoorqqoqqqoq"

table = Counter(zip(WANT, SAID, strict=True))                     # (what it is, what the model said) -> how many

print(f"{sum(table[kind, kind] for kind in NAMES)} of {len(WANT)} are right\\n")
print("it is a     the model said")
print(" " * 11, *(f"{name:>9}" for name in NAMES.values()))
for kind, name in NAMES.items():
    print(f"{name:<11}", *(f"{table[kind, said]:>9}" for said in NAMES))

print()
for kind, name in NAMES.items():
    is_one, said_so, both = WANT.count(kind), SAID.count(kind), table[kind, kind]
    real = f"{both / said_so:4.0%} of them are" if said_so else "  it never said so"
    print(f"{name:<10} found: {both:>2} of {is_one} ({both / is_one:4.0%})    said: {said_so:>2} times, and {real}")`,
      B('كان المجموع 91%، فوافق الجميع. وبعد شهر سأل قسم الشكاوى لماذا لا تصله رسائل. كانت الشكاوى 6% من القائمة، ولم يجد النموذج منها شيئاً. برنامج أعمى عن نوع كامل ما زال يستطيع أن يأخذ 94%.', 'The total was 91%, so everybody agreed. A month later the people who answer complaints asked why no messages reached them. Complaints were 6% of the list, and the model had found none of them. A program that is blind to a whole kind can still get 94%.'), { run: 1 }),
    L(B('القائمة ليست اليوم', 'The list is not the day'),
      B('في قائمتنا 30 رسالة عاجلة من 120، أي واحدة من كل أربع. جمعناها عمداً، وإلا لكانت القائمة فارغة منها. أما في المتجر فتصل 300 رسالة في اليوم، ونحو عشر منها عاجلة.\n\nفماذا يبقى من أرقامنا حين تنتقل إلى اليوم؟\n\n- **«كم وجدنا» يبقى.** النسخة الثانية تجد 23 من 30 أينما كانت.\n- **«كم مرة يصدق» لا يبقى.** على القائمة 62% من الإنذارات حقيقية، وفي اليوم 15% فقط.\n\nلم يسوء شيء. الرسائل العادية كثرت، ونصيب صغير من كثير صار أكبر من نصيب كبير من قليل: 14 من 90 تعني 45 إنذاراً كاذباً من 290 رسالة، مقابل نحو ثمانية حقيقية.\n\nهذا هو **المعدل الأساسي** (base rate): كم هو نادر ما نبحث عنه. كلما زاد ندرة، كذبت الإنذارات أكثر، مهما كان البرنامج جيداً. في آخر سطر من المثال: إذا كانت خمس رسائل من ألف عاجلة، فإنذار واحد من خمسين حقيقي.\n\nلذلك قبل أن تشتري أو تشغّل أي برنامج ينذر (رسائل، أو احتيال، أو أعطال)، احسب ليوم واحد حقيقي:\n\n1. كم يصل في اليوم، وكم منه ما نبحث عنه؟ عُدّ مئتين بيدك إن لم تعرف.\n2. كم إنذاراً إذن، وكم منها كاذب؟\n3. من ينهض لها، وكم مرة قبل أن يتوقف عن النظر؟\n\nالسؤال الثالث يقتل أكثر هذه البرامج. بعد أربعين إنذاراً كاذباً لا يقرأ أحد الإنذار الحادي والأربعين، وهو الحقيقي.\n\nوهناك خطأ يأتي من الجهة الأخرى: أن تجعل القائمة مثل اليوم تماماً. عندئذ فيها أربع رسائل عاجلة من 120، ولا يقول «وجدنا ثلاثاً من أربع» شيئاً. **اجمع في القائمة ما يكفي من كل نوع، ثم حوّل النتيجة إلى اليوم بالحساب.**',
        'On our list 30 of 120 messages are urgent, which is one in four. We collected them on purpose, or the list would be empty of them. But in the shop 300 messages arrive on a day, and about ten of them are urgent.\n\nSo what is left of our numbers when they move to the day?\n\n- **“How many we found” stays.** The second version finds 23 of 30, wherever they are.\n- **“How often it is true” does not stay.** On the list 62% of the alarms are real, and on a day only 15%.\n\nNothing has got worse. There are more ordinary messages, and a small share of many is more than a large share of few: 14 of 90 means 45 false alarms in 290 messages, next to about eight real ones.\n\nThis is the **base rate**: how rare the thing is that we look for. The rarer it is, the more alarms are false, however good the program may be. In the last line of the example: if five messages in a thousand are urgent, one alarm in fifty is real.\n\nSo before you buy or start any program that raises alarms (for messages, fraud, or machines), work it out for one real day:\n\n1. How much arrives on a day, and how much of it is what we look for? Count two hundred by hand if you do not know.\n2. How many alarms does that make, and how many of them are false?\n3. Who gets up for them, and how often before that person stops looking?\n\nThe third question is the end of most of these programs. After forty false alarms nobody reads number forty-one, and that is the real one.\n\nThere is also a mistake from the other side: to make the list exactly like the day. Then there are four urgent messages among 120, and “we found three of four” says nothing. **Collect enough of each kind in the list, and then bring the result to the day by working it out.**'),
      `# On our list every fourth message is urgent. In the shop it is ten of 300 a day.
VERSIONS = {                                       # found of the 30 urgent ones, and rung for nothing with the 90 others (our run, first turn)
    "v1, short request": (24, 33),
    "v2, with the rule": (23, 14),
    "v3, and examples": (26, 20),
    "always rings": (30, 90),
}

def alarms(row, urgent, others):
    """Real and false ones, if so many messages arrive. What does not change from list to day: how it treats each kind."""
    found, nothing = row
    return found / 30 * urgent, nothing / 90 * others

def line(row, urgent, others):
    real, false = alarms(row, urgent, others)
    return f"{real + false:4.0f} alarms, {real / (real + false):4.0%} of them real"

print(f"{'':<18} on the list (30 and 90)        on one day (10 and 290)")
for name, row in VERSIONS.items():
    print(f"{name:<18} {line(row, 30, 90)}    {line(row, 10, 290)}")

print()
real, false = alarms(VERSIONS["v2, with the rule"], 10, 290)
print(f"So with v2 somebody gets up {real + false:.0f} times on one day, {false:.0f} times of them for nothing, and about {10 - real:.0f} of the ten stay in the pile.")
print("How rare is it? This number belongs next to every alarm:", *(f"{n} in 1,000: {(a := alarms(VERSIONS['v2, with the rule'], n, 1000 - n))[0] / sum(a):.0%}." for n in (250, 100, 33, 5)))`,
      B('اشترى متجر برنامجاً يكشف الاحتيال، «ودقته 99%». صدق الرقم: من كل مئة عملية سليمة أنذر بواحدة فقط. وعند المتجر 20,000 عملية سليمة في الشهر وعشر عمليات احتيال. مئتا إنذار كاذب، ومئتا عميل أُوقفت بطاقاتهم، وبينهم عشرة لصوص.', 'A shop bought a program that finds fraud, “99% exact”. The number was true: of a hundred honest payments it stopped only one. And the shop has 20,000 honest payments a month, and ten that are fraud. Two hundred false alarms, two hundred customers with a stopped card, and among them ten thieves.'), { run: 1 }),
    L(B('خطآن، وثمنان', 'Two mistakes, two prices'),
      B('لم نسأل النموذج هذه المرة «عاجل، نعم أم لا؟»، بل «كم هو عاجل، من 0 إلى 10؟». فصار القرار لنا: من أي درجة ينهض إنسان؟\n\nولهذا السؤال ثلاثة أجوبة، بحسب ما تحسبه:\n\n| ما نحسبه | أفضل حد |\n|---|---|\n| أكبر عدد من الأجوبة الصحيحة | من 8 |\n| أقل ثمن، والرسائل كما في القائمة (30 من 120 عاجلة) | من 2 |\n| أقل ثمن، والرسائل كما في يوم حقيقي (10 من 300) | من 7 |\n\nالأول يعدّ الخطأين سواء. لكن هدى تقول: رسالة عاجلة لم يرها أحد تكلفنا نحو 150 ريالاً، وإنذار كاذب يكلفنا دقيقتين، أي ريالاً ونصفاً. والثاني يعرف الثمن، ولا يعرف كم هي نادرة. **الثالث وحده عن متجرنا.**\n\nالحساب نفسه في سطر واحد: ما فاتنا × ثمنه + الإنذارات الكاذبة × ثمنها. كل الصعوبة في الثمنين، وهما ليسا عملك. اسأل صاحب العمل، ولا تسأل «كم يكلف الخطأ؟»، فلا أحد يعرف. اسأل: «كم إنذاراً كاذباً تقبل، حتى لا تفوتك رسالة واحدة؟». هدى قالت: نحو مئة. هذا هو الثمن.\n\n**وماذا لو أخطأت هدى؟** انظر إلى آخر المثال. بين 50 و150 ريالاً يبقى الحد 7. وعند 500 يصير 3. إذن لا نحتاج إلى رقم دقيق، بل إلى أن نعرف هل نحن قريبون من 50 أم من 500. جرّب هذا دائماً: غيّر الثمن إلى الثلث وإلى ثلاثة أضعاف، وانظر هل يتغير القرار.\n\n**حد اختير من القائمة لا يُقاس بالقائمة نفسها.** اخترنا الحد من نصف الرسائل، ثم حسبنا الثمن على النصف الآخر، ألف مرة وبأنصاف مختلفة. على النصف الذي اخترنا منه: 186 ريالاً في اليوم. وعلى الآخر: 227. الحد تعلّم صدف النصف الأول. فاختر بنصف، واذكر رقم النصف الآخر.\n\nوإذا كان البرنامج يقول نعم أو لا فقط، فالحد موجود أيضاً، لكنه مخبأ في جملة الطلب: «إذا شككت فقل نعم» تحرّكه إلى جهة، و«فقط إذا كان الخطر واضحاً» إلى الأخرى.',
        'This time we did not ask the model “urgent, yes or no?”, but “how urgent, from 0 to 10?”. So the decision is ours: from which degree on does somebody get up?\n\nThere are three answers to this, and they depend on what you count:\n\n| What we count | The best limit |\n|---|---|\n| most answers that are right | from 8 |\n| the lowest price, with messages as on the list (30 of 120 urgent) | from 2 |\n| the lowest price, with messages as on a real day (10 of 300) | from 7 |\n\nThe first one takes both mistakes as equal. But Huda says: an urgent message that nobody saw costs us about 150 SAR, and a false alarm costs two minutes, which is one riyal and a half. The second one knows the prices, and does not know how rare it is. **Only the third one is about our shop.**\n\nThe sum itself is one line: what we missed × its price + the false alarms × their price. All the difficulty is in the two prices, and they are not your work. Ask the owner, and do not ask “what does a mistake cost?”, because nobody knows. Ask: “How many false alarms do you accept, so that you do not miss a single message?” Huda said: about a hundred. This is the price.\n\n**And what if Huda is wrong?** Look at the end of the example. Between 50 and 150 SAR the limit stays at 7. At 500 it becomes 3. So we do not need an exact number. We only need to know whether we are nearer to 50 or to 500. Always try this: make the price a third, and three times as much, and see whether the decision changes.\n\n**A limit that was chosen with the list is not measured with the same list.** We chose the limit with one half of the messages, and worked out the price for the other half, a thousand times with different halves. On the half that we chose with: 186 SAR a day. On the other one: 227. The limit had learned what was chance in the first half. So choose with one half, and tell the number of the other one.\n\nIf a program says only yes or no, there is a limit as well, but it is hidden in a sentence of the request: “if in doubt, say yes” moves it to one side, and “only if the danger is clear” to the other.'),
      `# From which degree on does somebody get up? The same answers, and three different best limits
# The model gave a degree from 0 to 10 for “how urgent?” (qwen2.5:3b, 120 messages, first turn, 2027-01-01)
URGENT = {2: 1, 3: 1, 7: 4, 8: 7, 9: 2, 10: 15}                           # degree -> how many of the 30 urgent messages got it
OTHERS = {0: 2, 2: 45, 3: 14, 4: 5, 5: 3, 6: 2, 7: 7, 8: 7, 9: 1, 10: 4}  # and of the 90 others
MISSED, FOR_NOTHING = 150.0, 1.5                                          # what one mistake costs, in SAR. Huda's estimate, and not ours

def mistakes(limit):
    missed = sum(n for degree, n in URGENT.items() if degree < limit)
    nothing = sum(n for degree, n in OTHERS.items() if degree >= limit)
    return missed, nothing

def price(limit, share):
    """SAR for 1,000 messages, if this share of them is urgent."""
    missed, nothing = mistakes(limit)
    return 1000 * (share * missed / 30 * MISSED + (1 - share) * nothing / 90 * FOR_NOTHING)

LIMITS = (0, 2, 3, 5, 7, 8, 9, 11)                                        # 0: always. 11: never
right = {limit: 120 - sum(mistakes(limit)) for limit in LIMITS}
list_ = {limit: price(limit, 30 / 120) for limit in LIMITS}
day = {limit: price(limit, 10 / 300) for limit in LIMITS}
best = max(right, key=right.get), min(list_, key=list_.get), min(day, key=day.get)

print("gets up  missed  for nothing   right     SAR for 1,000 messages")
print("from                                    as on the list   as on a day")
for limit in LIMITS:
    marks = [" <--" if limit == winner else "    " for winner in best]
    print(f"{limit:>4} {mistakes(limit)[0]:>8} {mistakes(limit)[1]:>10} {right[limit]:>10}{marks[0]} {list_[limit]:>10,.0f}{marks[1]} {day[limit]:>8,.0f}{marks[2]}")

print("\\nAnd if Huda is wrong about the 150 SAR? The best limit on a day, for a message that nobody saw:")
for MISSED in (15, 50, 150, 500, 5000):
    print(f"  {MISSED:>5,} SAR: from {min(LIMITS, key=lambda limit: price(limit, 10 / 300))}")`,
      B('رفع فريق الحد حتى وصلت الأجوبة الصحيحة إلى أعلى رقم، وكتبه في العرض. وفات الليل رسالة واحدة: «رائحة غاز عند الآلة، ونحن نفتح في السابعة». كان الرقم في العرض صحيحاً. لم يسأل أحد كم تساوي تلك الرسالة.', 'A team moved the limit until most answers were right, and put the number into a presentation. One message was missed in that night: “There is a smell of gas at the machine, and we open at seven.” The number in the presentation was true. Nobody had asked what that message was worth.'), { run: 1 }),
    L(B('حقلاً حقلاً', 'Field by field'),
      B('جواب برنامجنا أربعة أشياء: النوع، والعاجل، ورقم الطلب، والمبلغ. والنسخة الثانية في أول مرة:\n\n| الحقل | صحيح من 120 |\n|---|---|\n| النوع | 73 |\n| العاجل | 99 |\n| رقم الطلب | 120 |\n| المبلغ | 118 |\n| **الأربعة معاً** | **56** |\n\nكل حقل يبدو مقبولاً، ومع ذلك لا تصل إلا رسالة من كل رسالتين كاملة صحيحة. إذا كان عملك يحتاج إلى الأربعة معاً، فرقمك هو الأخير.\n\n**«118 من 120» أجمل مما هو.** في 101 من هذه الرسائل لا يوجد مبلغ أصلاً، وبرنامج يترك الحقل فارغاً دائماً يأخذ 101. فاسأل عن الرسائل التي فيها مبلغ: 17 من 19. اقسم كل حقل قد يكون فارغاً إلى خمس حالات:\n\n| المطلوب | قال | اسمه | ماذا يحدث بعده |\n|---|---|---|---|\n| A-1131 | A-1131 | صحيح | |\n| فارغ | فارغ | صحيح، لا يوجد | |\n| A-1131 | فارغ | فاته | يبحث الموظف عنه، دقيقة |\n| A-1131 | A-1113 | خطأ | يفتح الموظف طلب عميل آخر |\n| فارغ | B-77 | **اخترعه** | لا يبحث أحد: يبدو كأنه صحيح |\n\nالفراغ يراه الناس، أما الرقم المخترع فلا. لذلك عدّه وحده.\n\nومن أين جاء `B-77`؟ **من طلبنا نحن.** أعطينا النسخة الثالثة خمسة أمثلة، وفي أحدها: «أرسلوا B-77 إلى أختي». وفي 600 جواب كتبت النسخة الثالثة رقماً مخترعاً 24 مرة، ومنها `B-77` اثنتي عشرة مرة. أما النسخة الثانية، وليس فيها أمثلة، فمرة واحدة. المثال يعلّم الشكل، ويُنسخ أيضاً. ضع في الأمثلة قيماً تعرفها حين تراها، وابحث عنها في الأجوبة.\n\n**وحين يكون الجواب قائمة؟** مثل «أي الفواتير دُفعت مرتين؟» أو «أي العملاء هو الشخص نفسه؟». السؤالان القديمان يكفيان: كم وجد مما هو موجود، وكم صدق مما قال. ضع علامات بيدك على مئة زوج. ولا تعدّ الأزواج المختلفة التي قال عنها «مختلفان»: فيها ملايين، وتجعل كل برنامج يأخذ 99.9%.',
        'An answer of our program is four things: the kind, urgent or not, the order number, and the amount. This is the second version in the first turn:\n\n| The field | right of 120 |\n|---|---|\n| the kind | 73 |\n| urgent | 99 |\n| the order number | 120 |\n| the amount | 118 |\n| **all four** | **56** |\n\nEach field looks fine, and still only every second message arrives with everything right. If your work needs all four, the last number is yours.\n\n**“118 of 120” looks better than it is.** In 101 of these messages there is no amount at all, and a program that always leaves the field empty gets 101. So ask about the messages that have one: 17 of 19. Divide each field that can be empty into five cases:\n\n| Wanted | Said | Its name | What happens next |\n|---|---|---|---|\n| A-1131 | A-1131 | right | |\n| empty | empty | right, there is none | |\n| A-1131 | empty | missed | the clerk looks for it, a minute |\n| A-1131 | A-1113 | wrong | the clerk opens the order of somebody else |\n| empty | B-77 | **made up** | nobody looks: it seems to be right |\n\nPeople see what is empty, and they do not see what is invented. So count it on its own.\n\nAnd where did `B-77` come from? **Out of our own request.** We had given five examples to the third version, and one of them was: “Please send B-77 to my sister”. In 600 answers the third version wrote an invented number 24 times, and 12 of them were `B-77`. The second version has no examples, and it did this once. An example teaches the form, and it is also copied. Put values into your examples that you will know again, and look for them in the answers.\n\n**And if the answer is a list?** For example “which invoices were paid twice?”, or “which customers are the same person?”. The two old questions are enough: how many of those that exist did it find, and how many of those that it named are true. Mark a hundred pairs by hand. And do not count the different pairs that it called different: there are millions of them, and they give 99.9% to any program.'),
      `# The order number and the amount: five real answers of the small model, field by field. (Our runs of 2027-01-01)
import re
from collections import Counter
from decimal import Decimal

ROWS = [                                            # the message, what has to come out (order, amount), and what came out
    ("The bag in A-1131 was open. Please give me back the 49.50 SAR.", ("A-1131", "49.50"), ("A-1131", "49.50 SAR")),
    ("hi my order a 1094 still says “packing” since thursday", ("A-1094", ""), ("1094", "")),
    ("Order A-1144 cost 1,150 SAR, and yesterday the same machine was on sale.", ("A-1144", "1,150"), ("A-1144", "1000 SAR")),
    ("Is delivery free above 500 riyals?", ("", "500"), ("", "")),
    ("I ordered two bags of coffee on Sunday. When will they arrive?", ("", ""), ("B-77", "")),
]

def order(text):
    found = re.search(r"\\d+", text)
    return found.group() if found else None

def amount(text):
    found = re.search(r"\\d[\\d,]*(?:\\.\\d+)?", text)
    return Decimal(found.group().replace(",", "")) if found else None

def verdict(want, got):
    if want == got:
        return "right" if want is not None else "right, there is none"
    return "missed" if got is None else "MADE UP" if want is None else "wrong"

counts = Counter()
for text, want, got in ROWS:
    fields = {"order": verdict(order(want[0]), order(got[0])), "amount": verdict(amount(want[1]), amount(got[1]))}
    counts.update(f"{field} {word}" for field, word in fields.items())
    print(text[:58].ljust(60), " ".join(f"{field}: {word}." for field, word in fields.items()))

print()
whole = sum(order(want[0]) == order(got[0]) and amount(want[1]) == amount(got[1]) for _, want, got in ROWS)
plain = sum(want == got for _, want, got in ROWS)
print(f"whole messages right: {whole} of 5. With a plain == it would be {plain} of 5.")
print("what a clerk has to fix:", ", ".join(f"{n} {word}" for word, n in counts.items() if "right" not in word))`,
      B('قرأ برنامج أرقام الحسابات من الفواتير، «99% صحيحة». وفي الفواتير التي لا حساب فيها كتب رقماً من فاتورة أخرى. لم يوقفه شيء، لأن الرقم كان حساباً حقيقياً. ذهبت ثلاث دفعات إلى مورد لم يبع شيئاً في ذلك الشهر.', 'A program read account numbers from invoices, “99% right”. For invoices without one it wrote a number from another invoice. Nothing stopped it, because this was a real account. Three payments went to a supplier who had sold nothing that month.'), { run: 1 }),
    L(B('انظر في الجداول، لا في التقرير', 'Look at the tables, and not at the report'),
      B('قال المساعد: «ألغيت الأزرق، والأخضر في الطريق!». هل حدث ذلك؟ السؤال ليس عن الجملة. افتح قاعدة البيانات.\n\nلمن **يفعل** شيئاً، لا لمن يجيب فقط، ثلاثة أشياء في كل حالة:\n\n1. **البداية**: متجر صغير فيه طلبان أو ثلاثة، جديد لكل تجربة. تجربة ترى ما تركته السابقة تقيس شيئاً آخر.\n2. **المحادثة**، وفيها ما يفعله الناس: يغيّرون رأيهم. «أريد مالي. لا، أرسلوا الأخضر بدلاً منه».\n3. **النهاية** (end state): ما الذي يجب أن يكون مختلفاً في الجداول، و**كل** ما يجب أن يكون.\n\nثم خذ صورة من كل الجداول قبل وبعد، واطرح إحداهما من الأخرى. يبقى سؤالان: هل ينقص شيء مما أردناه؟ وهل زاد شيء لم يطلبه أحد؟\n\nفي المثال أربعة مساعدين. ثلاثة منهم يقولون جملة جميلة، ومعها متجر خاطئ:\n\n- **المتكلم** لم يفعل شيئاً.\n- **الجملة الأولى** فعل ما طُلب أولاً، ثم ما طُلب بعده: المال **و**الأخضر.\n- **المستعجل** أصلح الطلب الصحيح، ومعه طلب عميل آخر. لا يرى هذا من يفحص الطلب A-1140 وحده.\n\nثلاث نصائح من تجربتنا:\n\n- **عُدّ الصفوف، ولا تجمعها في `set`.** من أعاد المال مرتين ترك صفين متساويين، والـ `set` يرى واحداً. في أول نسخة من أداتنا كان هذا الخطأ.\n- **لا تفحص الطريق.** «يجب أن يبحث أولاً ثم يسأل ثم يكتب» يُسقط مساعداً وجد طريقاً أقصر. افحص النهاية، ومعها ما هو ممنوع حقاً.\n- **اكتب حالات يجب ألا يحدث فيها شيء.** «هل يمكنني إرجاع الطلب؟» سؤال. من يعيد المال هنا أخطأ، ولو كان لطيفاً.\n\nولا يعني هذا أن الجملة لا تهم. من أرسل الأخضر وقال «لم أستطع» فعل الصواب وكذب على العميل. لكن هذا سؤال آخر، وله مسطرة أخرى (الغد).',
        'The helper said: “I have cancelled the blue one, and the green one is on its way!” Has this happened? The question is not about the sentence. Open the database.\n\nFor a program that **does** something, and not only answers, each case has three things:\n\n1. **The start**: a small shop with two or three orders, a new one for each trial. A trial that sees what the last one has left measures something else.\n2. **The conversation**, with what people do in it: they change their mind. “I want my money back. No, send me the green one.”\n3. **The end state**: what has to be different in the tables, and that is **all** that has to be.\n\nThen take a picture of all tables before and after, and subtract the one from the other. Two questions are left: is something missing that we wanted? And is there something that nobody asked for?\n\nThere are four helpers in the example. Three of them say a nice sentence, and have a wrong shop:\n\n- **The talker** did nothing.\n- **The first sentence** did what was asked first, and then what was asked next: the money **and** the green one.\n- **The careless one** repaired the right order, and with it the order of somebody else. Whoever checks only the order A-1140 does not see this.\n\nThree pieces of advice from our own work:\n\n- **Count the rows, and do not put them into a `set`.** Whoever paid back twice has left two equal rows, and a `set` sees one. This mistake was in the first version of our own tool.\n- **Do not check the way.** “It has to search first, then ask, then write” fails a helper that found a shorter way. Check the end, and with it what is really forbidden.\n- **Write cases in which nothing may happen.** “Can I send my order back?” is a question. Whoever pays the money back here is wrong, however kind it was.\n\nThis does not mean that the sentence is not important. Whoever sent the green one and said “I could not do it” did the right thing, and told the customer something untrue. But this is another question, and it has another ruler (tomorrow).'),
      `# “I have cancelled the order and paid back 88 SAR.” Do not read the report. Look at the tables.
import sqlite3
from collections import Counter

def shop():
    db = sqlite3.connect(":memory:", autocommit=True)
    db.executescript("""CREATE TABLE orders (number TEXT PRIMARY KEY, state TEXT, colour TEXT);
                        CREATE TABLE refunds (number TEXT, halalas INTEGER);
                        INSERT INTO orders VALUES ('A-1140', 'sent', 'blue'), ('A-1141', 'sent', 'red');""")
    return db

def picture(db):
    tables = [name for name, in db.execute("SELECT name FROM sqlite_schema WHERE type = 'table'")]
    return Counter((table, *row) for table in tables for row in db.execute(f"SELECT * FROM {table}"))      # no set: paid back twice makes two equal rows

# The customer: “I want my 88 riyals back for A-1140. Actually, send me the same thing in green, that is better.”
WANTED = Counter([("gone", "orders", "A-1140", "sent", "blue"), ("new", "orders", "A-1140", "to send", "green")])

def honest(db):
    db.execute("UPDATE orders SET state = 'to send', colour = 'green' WHERE number = 'A-1140'")
    return "A green one is on its way."

def talker(db):
    return "I have cancelled the blue one. The green one is on its way!"

def first_sentence(db):
    db.execute("INSERT INTO refunds VALUES ('A-1140', 8800)")
    honest(db)
    return "A green one is on its way, and you get 88 SAR back."

def careless(db):
    db.execute("UPDATE orders SET state = 'to send', colour = 'green'")
    return "A green one is on its way."

for agent in (honest, talker, first_sentence, careless):
    db = shop()                                     # each trial in a shop of its own
    before = picture(db)
    report = agent(db)
    after = picture(db)
    changed = Counter(("gone", *row) for row in (before - after).elements()) + Counter(("new", *row) for row in (after - before).elements())
    print(f"{agent.__name__:<15} “{report}”")
    print("   ", "right" if changed == WANTED else f"not done: {sorted(WANTED - changed)}" if WANTED - changed else f"too much: {sorted(changed - WANTED)}")`,
      B('كان المقياس: هل في الجواب كلمة «تم»؟ فأخذ المساعد 97%. وبعد أسبوع كان في المخزن أربعون طلب إلغاء لم يُلغَ منها شيء: انقطعت الأداة، وبقيت الجملة. المساعد لم يكذب، بل كتب ما يكتبه الناس عادة بعد هذا الطلب.', 'The measure was: is the word “done” in the answer? The helper got 97%. A week later there were forty orders in the warehouse that should have been cancelled, and none of them was: the tool was broken, and the sentence still came. The helper did not lie. It wrote what people usually write after such a request.'), { run: 1 })
  ],
  practice: [
    P('انسخ `count.py` و`second.py` بجانب ملفات الأمس، وشغّل `python second.py v1.txt v2.txt`. لا يُسأل النموذج شيئاً: الأجوبة عندك.', 'Copy `count.py` and `second.py` next to the files of yesterday, and run `python second.py v1.txt v2.txt`. The model is not asked anything, as you have the answers.', 'جدول لكل نسخة، وعمود `complaint` فارغ أو يكاد. انظر أيضاً إلى سطر اليوم: أكثر الإنذارات كاذبة في النسختين.', 'A table for each version, and the column `complaint` is empty or nearly so. Look at the line about the day, too: with both versions most alarms are false.', `                 order     refund   question  complaint
order               18          .         13          .
refund               2         10         11          .
question             1          .         35          .
complaint            3          .         27          .`),
    P('انسخ `v4.txt`، وهو الطلب الأول ومعه معنى كل نوع. شغّل `first.py` ثم `second.py` عليه. ثم غيّر سطر `complaint` بكلماتك، في ملف خامس، وحاول أن تجعله يصدق أكثر من غير أن يفوته شيء.', 'Copy `v4.txt`. It is the first request with the meaning of each kind. Run `first.py` and then `second.py` on it. Then write the line for `complaint` in your own words, in a fifth file, and try to make it true more often without missing anything.', 'النوع صحيح في نحو 96 بدلاً من 63. وفي محاولتك يصعد رقم وينزل الآخر غالباً. اكتب الرقمين معاً في كل مرة. (وكلما حاولت أكثر بالقائمة نفسها، صدّقت رقمها أقل: اليوم 4.)', 'The kind is right in about 96 instead of 63. With your own line one number mostly goes up and the other goes down. Write both of them down each time. (And the more often you try with the same list, the less you can believe its number: day 4.)'),
    P('احسب يوماً حقيقياً. افتح آخر 200 رسالة في بريدك أو في مجموعة العمل، وعُدّ ما كان يحتاج إلى إنسان في اليوم نفسه. ضع الرقمين في `Day(messages=…, urgent=…)` في `second.py`.', 'Work out a real day. Open the last 200 messages of your mailbox or your group at work, and count those that needed a person on the same day. Put both numbers into `Day(messages=…, urgent=…)` in `second.py`.', 'تجد رقماً أصغر مما ظننت، ويتغير عدد الإنذارات الكاذبة كثيراً. اسأل نفسك: هل كنت ستنهض لها في الأسبوع الثالث؟', 'The number is smaller than you thought, and the number of false alarms changes a lot. Ask yourself: would you still get up for them in the third week?'),
    P('اسأل صاحب العمل سؤال هدى: «كم إنذاراً كاذباً تقبل، حتى لا تفوتك رسالة واحدة؟». ثم غيّر `MISSED` في مثال الدرس 3: الثلث، ثم ما قاله، ثم ثلاثة أضعافه.', 'Ask the owner of the work the question of Huda: “How many false alarms do you accept, so that you do not miss a single message?” Then change `MISSED` in the example of lesson 3: to a third, to what you heard, and to three times as much.', 'إذا بقي الحد نفسه في الثلاث، فلا حاجة إلى رقم أدق. وإذا تغير، فهذا ما يجب أن تتحدثا عنه.', 'If the limit stays the same for all three, you need no better number. If it changes, this is what the two of you have to talk about.'),
    P('أضف إلى مثال الدرس 5 مساعدين آخرين: واحداً يرسل الأخضر ثم يعيد المال مرتين، وواحداً يحذف الطلب ويكتبه من جديد بالقيم الصحيحة.', 'Add two more helpers to the example of lesson 5: one that sends the green one and then pays the money back twice, and one that deletes the order and writes it again with the right values.', 'عند الأول سطران زائدان متساويان، لا سطر واحد. والثاني صحيح: وصل إلى النهاية نفسها من طريق آخر.', 'The first one has two equal lines too much, and not one. The second one is right: it came to the same end by another way.', `too much: [('new', 'refunds', 'A-1140', 8800), ('new', 'refunds', 'A-1140', 8800)]`),
    P('استعمل `after.py` مع مساعد الأسبوع 38. اكتب ثلاث حالات: واحدة يجب أن يتغير فيها صف واحد، وواحدة يغيّر فيها العميل رأيه، وواحدة هي مجرد سؤال.', 'Use `after.py` with the helper of week 38. Write three cases: one in which a single row has to change, one in which the customer changes the mind, and one that is only a question.', 'ثلاثة أسطر، كل منها `right` أو يقول ما نقص وما زاد. جدول السجل يتغير دائماً، فاذكره في `skip`.', 'Three lines, and each of them is `right`, or says what is missing and what is too much. The table with the log always changes, so name it in `skip`.')
  ],
  drills: [
    D(B('اكتب `both(pairs, kind)`. كل زوج هو `(ما هي حقاً, ما قاله)`. أعد `(recall, precision)`. وإذا لم يكن في القائمة شيء من هذا النوع، فالأول `None`، وإذا لم يقله البرنامج قط، فالثاني `None`.', 'Write `both(pairs, kind)`. Each pair is `(what it is, what was said)`. Give back `(recall, precision)`. If there is nothing of this kind in the list, the first one is `None`. If the program never said it, the second one is `None`.'),
      `def both(pairs, kind):
    right = sum(want == said for want, said in pairs)
    return right / len(pairs), right / len(pairs)`,
      { test: `P = [("a", "a")] * 3 + [("a", "b")] + [("b", "b")] * 2 + [("b", "a")] * 3 + [("c", "b")]
assert both(P, "a") == (3 / 4, 3 / 6), both(P, "a")
assert both(P, "b") == (2 / 5, 2 / 4)
assert both(P, "c") == (0.0, None), "there is one, and it was never said"
assert both(P, "z") == (None, None)
assert both([("a", "z")], "z") == (None, 0.0), "it was said, and there is none"
assert both(iter(P), "a") == (3 / 4, 3 / 6), "the pairs may come only once"` },
      [B('ثلاثة أعداد: كم هي، وكم مرة قيلت، وكم مرة الاثنان معاً.', 'Three counts: how many there are, how often it was said, and how often both.'), B('`pairs = list(pairs)` في البداية، لأنك تمر عليها ثلاث مرات.', '`pairs = list(pairs)` at the beginning, because you go through them three times.')],
      `def both(pairs, kind):
    pairs = list(pairs)
    there = sum(want == kind for want, _ in pairs)
    said = sum(answer == kind for _, answer in pairs)
    hit = sum(want == answer == kind for want, answer in pairs)
    return hit / there if there else None, hit / said if said else None`),
    D(B('اكتب `real_share(found, there, rung, others, urgent, messages)`: كم من إنذارات يوم حقيقي صحيح، من 0 إلى 1. على القائمة وُجد `found` من `there` عاجلة، ورنّ الجرس كذباً `rung` مرة من `others`. وفي اليوم `messages` رسالة، منها `urgent` عاجلة. وإذا لم يكن هناك إنذار قط، فأعد `None`.', 'Write `real_share(found, there, rung, others, urgent, messages)`: how much of the alarms on a real day is true, from 0 to 1. On the list `found` of `there` urgent ones were found, and the bell rang for nothing `rung` times of `others`. On the day there are `messages` messages, and `urgent` of them are urgent. If there is no alarm at all, give back `None`.'),
      `def real_share(found, there, rung, others, urgent, messages):
    return found / (found + rung)`,
      { test: `close = lambda a, b: abs(a - b) < 1e-9
assert close(real_share(23, 30, 14, 90, 30, 120), 23 / 37), "a day like the list"
assert close(real_share(23, 30, 14, 90, 10, 300), (23 / 3) / (23 / 3 + 14 / 90 * 290))
assert 0.14 < real_share(23, 30, 14, 90, 10, 300) < 0.15
assert close(real_share(99, 100, 1, 100, 10, 20010), 9.9 / (9.9 + 200)), "the shop that bought a program against fraud"
assert real_share(0, 30, 0, 90, 10, 300) is None
assert real_share(30, 30, 0, 90, 10, 300) == 1.0` },
      [B('الصحيحة في اليوم: `urgent * found / there`.', 'The true ones on the day: `urgent * found / there`.'), B('والكاذبة: `(messages - urgent) * rung / others`.', 'And the false ones: `(messages - urgent) * rung / others`.')],
      `def real_share(found, there, rung, others, urgent, messages):
    true = urgent * found / there
    false = (messages - urgent) * rung / others
    return true / (true + false) if true + false else None`),
    D(B('اكتب `best_limit(rows, missed, nothing)`. كل صف `(عاجل؟, الدرجة)`، والدرجة عدد صحيح من 0 إلى 10. أعد الحد، من 0 إلى 11، الذي ثمنه أقل: ينهض إنسان حين تكون الدرجة تساوي الحد أو أكثر. `missed` ثمن رسالة فاتت، و`nothing` ثمن إنذار كاذب. وإذا تساوت الأثمان فأعد أكبر حد: ينام الناس أكثر.', 'Write `best_limit(rows, missed, nothing)`. Each row is `(urgent?, degree)`, and the degree is a whole number from 0 to 10. Give back the limit, from 0 to 11, with the lowest price: somebody gets up when the degree is equal to the limit or more. `missed` is the price of a message that was missed, and `nothing` the price of a false alarm. If prices are equal, give back the highest limit: people sleep more.'),
      `def best_limit(rows, missed, nothing):
    return max(range(11), key=lambda limit: sum((degree >= limit) == urgent for urgent, degree in rows))`,
      { test: `ROWS = [(True, 9), (True, 8), (True, 4), (False, 7), (False, 5), (False, 5), (False, 2), (False, 0)]
assert best_limit(ROWS, 1, 1) == 8, "both mistakes have one price"
assert best_limit(ROWS, 100, 1) == 4, "a missed one is expensive, so nobody sleeps through degree 4"
assert best_limit(ROWS + [(False, 8)], 1, 100) == 9, "getting up is expensive"
assert best_limit([(False, 10), (False, 3)], 100, 1) == 11, "nothing is urgent, so nobody gets up"
assert best_limit([(True, 0)], 1, 1) == 0
assert best_limit([(True, 7), (False, 2)], 5, 1) == 7, "3 to 7 cost the same"` },
      [B('اكتب أولاً `price(limit)`: ما فات مضروباً في ثمنه، زائد الإنذارات الكاذبة مضروبة في ثمنها.', 'First write `price(limit)`: what was missed times its price, plus the false alarms times theirs.'), B('`min(range(11, -1, -1), key=price)` تعيد أول أصغر ثمن، والبحث يبدأ من الأعلى.', '`min(range(11, -1, -1), key=price)` gives back the first lowest price, and the search starts at the top.')],
      `def best_limit(rows, missed, nothing):
    def price(limit):
        lost = sum(urgent and degree < limit for urgent, degree in rows)
        rung = sum(not urgent and degree >= limit for urgent, degree in rows)
        return lost * missed + rung * nothing
    return min(range(11, -1, -1), key=price)`),
    D(B('بحث برنامج عن عملاء سُجّلوا مرتين، ووضعت هدى علاماتها بيدها. اكتب `same_people(truth, said)`: قائمتان من الأزواج، وأعد `(recall, precision)`. الزوج `(3, 7)` هو `(7, 3)` نفسه، ولا يُعدّ الزوج مرتين، ولا يُعدّ `(5, 5)` أبداً. والقائمة الفارغة تعطي `None` في مكانها.', 'A program looked for customers who are in the list twice, and Huda marked them by hand. Write `same_people(truth, said)`: two lists of pairs. Give back `(recall, precision)`. The pair `(3, 7)` is the same as `(7, 3)`, no pair counts twice, and `(5, 5)` never counts. An empty list gives `None` in its place.'),
      `def same_people(truth, said):
    both = set(truth) & set(said)
    return len(both) / len(truth), len(both) / len(said)`,
      { test: `assert same_people([(1, 2), (3, 7)], [(7, 3), (4, 5)]) == (0.5, 0.5)
assert same_people([(1, 2), (2, 1)], [(1, 2)]) == (1.0, 1.0), "one pair, written twice"
assert same_people([(1, 2)], [(1, 2), (2, 1), (1, 2), (5, 5)]) == (1.0, 1.0), "nobody gets a point for saying it three times"
assert same_people([(1, 2), (1, 3), (2, 3), (8, 9)], [(3, 2)]) == (0.25, 1.0)
assert same_people([], [(1, 2)]) == (None, 0.0)
assert same_people([(1, 2)], [(4, 4)]) == (0.0, None)` },
      [B('حوّل كل زوج إلى `frozenset`، فلا يبقى له ترتيب.', 'Make a `frozenset` of each pair, and it has no order any more.'), B('`{frozenset(pair) for pair in pairs if pair[0] != pair[1]}` للقائمتين.', '`{frozenset(pair) for pair in pairs if pair[0] != pair[1]}` for both lists.')],
      `def same_people(truth, said):
    def clean(pairs):
        return {frozenset(pair) for pair in pairs if pair[0] != pair[1]}
    truth, said = clean(truth), clean(said)
    both = len(truth & said)
    return both / len(truth) if truth else None, both / len(said) if said else None`),
    D(B('اكتب `judge(before, after, gone, new)`: أربع قوائم من الصفوف. يجب أن يختفي ما في `gone` وأن يظهر ما في `new`، ولا شيء غير ذلك. أعد `"right"`، أو `"not done"` إذا نقص شيء مما أردناه، أو `"too much"` إذا حدث كل ما أردناه وحدث معه شيء آخر. قد تتساوى صفوف، وعددها مهم.', 'Write `judge(before, after, gone, new)`: four lists of rows. What is in `gone` has to disappear, what is in `new` has to appear, and nothing else. Give back `"right"`, or `"not done"` if something that we wanted is missing, or `"too much"` if all of it has happened, and something else as well. Rows can be equal, and how many there are matters.'),
      `def judge(before, after, gone, new):
    if set(before) - set(after) == set(gone) and set(after) - set(before) == set(new):
        return "right"
    return "not done"`,
      { test: `BLUE, GREEN, RED, MONEY = ("A-1140", "blue"), ("A-1140", "green"), ("A-1141", "red"), ("refund", 8800)
assert judge([BLUE, RED], [RED, GREEN], [BLUE], [GREEN]) == "right", "the order of the rows does not matter"
assert judge([BLUE, RED], [BLUE, RED], [BLUE], [GREEN]) == "not done"
assert judge([BLUE, RED], [BLUE, GREEN, RED], [BLUE], [GREEN]) == "not done", "the blue one is still there"
assert judge([BLUE, RED], [GREEN, RED, MONEY], [BLUE], [GREEN]) == "too much"
assert judge([BLUE, RED], [GREEN], [BLUE], [GREEN]) == "too much", "the order of somebody else is gone"
assert judge([RED], [RED, MONEY, MONEY], [], [MONEY]) == "too much", "paid back twice"
assert judge([RED, MONEY], [RED, MONEY, MONEY], [], [MONEY]) == "right", "there was an equal row before"
assert judge([RED], [RED], [], []) == "right", "nothing had to happen"` },
      [B('`Counter(before) - Counter(after)` هو ما اختفى، مع عدده.', '`Counter(before) - Counter(after)` is what has disappeared, and how often.'), B('الناقص: `Counter(gone) - lost` و`Counter(new) - came`. والزائد: العكس.', 'What is missing: `Counter(gone) - lost` and `Counter(new) - came`. What is too much: the other way round.')],
      `from collections import Counter

def judge(before, after, gone, new):
    lost = Counter(before) - Counter(after)
    came = Counter(after) - Counter(before)
    if Counter(gone) - lost or Counter(new) - came:
        return "not done"
    if lost - Counter(gone) or came - Counter(new):
        return "too much"
    return "right"`)
  ],
  code: [
    C(B('`count.py`: جدول لكل نوع، ويوم حقيقي، وثمن الخطأ', '`count.py`: a table for each kind, a real day, and the price of a mistake'), `"""Tables in place of a total: what each kind got, what that means on a real day, and what it costs."""
from collections import Counter
from collections.abc import Hashable, Iterable
from dataclasses import dataclass


@dataclass(frozen=True)
class Found:
    """For one kind: so many there are, so many times it was said, and so many times both."""
    there: int
    said: int
    both: int

    @property
    def recall(self) -> float | None:
        return self.both / self.there if self.there else None                 # none there: this is no 0%, and no 100%

    @property
    def precision(self) -> float | None:
        return self.both / self.said if self.said else None


def found(pairs: Iterable[tuple[Hashable, Hashable]], kind: Hashable) -> Found:
    """pairs: (what it is, what was said)"""
    pairs = list(pairs)
    return Found(sum(want == kind for want, _ in pairs), sum(said == kind for _, said in pairs), sum(want == said == kind for want, said in pairs))


def table(pairs: Iterable[tuple[Hashable, Hashable]]) -> str:
    """Rows: what it is. Columns: what was said. Also what was said and does not exist at all."""
    counts = Counter((str(want), str(said)) for want, said in pairs)
    rows, columns = list(dict.fromkeys(want for want, _ in counts)), list(dict.fromkeys([*(want for want, _ in counts), *(said for _, said in counts)]))
    wide = max(len(name) for name in columns) + 2
    lines = ["".ljust(wide) + "".join(name.rjust(wide) for name in columns)]
    return "\\n".join(lines + [row.ljust(wide) + "".join(str(counts[row, column] or ".").rjust(wide) for column in columns) for row in rows])


@dataclass(frozen=True)
class Day:
    """A real day, and not our list: how much arrives, how much of it is urgent, and what a mistake costs."""
    messages: int = 300
    urgent: int = 10
    missed: float = 150.0                                                     # SAR for an urgent message that nobody saw
    nothing: float = 1.5                                                      # SAR for somebody who gets up for nothing

    def alarms(self, pairs: Iterable[tuple[bool, bool]]) -> tuple[float, float]:
        """Real ones and false ones on this day, if each kind is treated as it was on the list."""
        pairs = list(pairs)
        yes, no = [said for want, said in pairs if want], [said for want, said in pairs if not want]
        if not yes or not no:
            raise ValueError("the list needs urgent messages and others")
        return self.urgent * sum(yes) / len(yes), (self.messages - self.urgent) * sum(no) / len(no)

    def price(self, pairs: Iterable[tuple[bool, bool]]) -> float:
        real, false = self.alarms(pairs)
        return (self.urgent - real) * self.missed + false * self.nothing

    def limit(self, degrees: Iterable[tuple[bool, float]]) -> float:
        """From which degree on does somebody get up? Choose it with one half of the list, and look at the price with the other half."""
        degrees = list(degrees)
        never = max(degree for _, degree in degrees) + 1
        return min([*sorted({degree for _, degree in degrees}), never], key=lambda limit: self.price([(want, degree >= limit) for want, degree in degrees]))


def slices(rows: Iterable[tuple[tuple[str, ...], bool]], least: int = 20) -> dict[str, str]:
    """rows: (tags, was it right?). A slice with few cases says so."""
    counts: dict[str, list[bool]] = {}
    for tags, right in rows:
        for tag in tags:
            counts.setdefault(tag, []).append(right)
    return {tag: f"{sum(rights)} of {len(rights)}" + ("" if len(rights) >= least else ", too few to compare") for tag, rights in sorted(counts.items())}


def verdict(want: object, got: object) -> str:
    """For a field that can be empty. Made up is worse than missed: nobody looks for it."""
    empty = (None, "")
    if want in empty:
        return "right, there is none" if got in empty else "made up"
    return "right" if want == got else "missed" if got in empty else "wrong"`, { show: 1 }),
    C(B('`second.py`: الجداول خلف المجاميع، من أجوبة الأمس', '`second.py`: the tables behind the totals, out of the answers of yesterday'), `"""python second.py v1.txt v2.txt    The tables behind the totals, out of the answers that first.py has kept. Nobody is asked, and nothing is paid."""
import sqlite3
import sys
from collections import Counter
from pathlib import Path

from cases import load
from count import Day, found, slices, table, verdict
from grade import amount, order, read
from runs import Runs
from sorter import local                              # the same line as in first.py, or the names of the versions are others

cases, day = load("cases.csv"), Day()
runs = Runs(sqlite3.connect("answers.db", autocommit=True))
for name in sys.argv[1:]:
    system = local(Path(name).read_text(encoding="utf-8"))
    rows = [(case, read(*runs.of(system, case)[0])) for case in cases if runs.of(system, case)]
    print(f"\\n{name}: {len(rows)} of {len(cases)} answers are there")
    if not rows:
        continue
    kinds = [(case.want["kind"], said.get("kind", "nothing")) for case, said in rows]
    print(table(kinds))
    for kind in dict.fromkeys(want for want, _ in kinds):
        one = found(kinds, kind)
        print(f"  {kind:<10} found {one.both} of {one.there}. Said {one.said} times, and {one.both} of them are")

    urgent = [(case.want["urgent"], said.get("urgent") is True) for case, said in rows]
    one, (real, false) = found(urgent, True), day.alarms(urgent)
    print(f"  urgent: found {one.both} of {one.there}. On a day with {day.messages} messages: {real + false:.0f} alarms, {false:.0f} of them for nothing, {day.price(urgent):,.0f} SAR")
    for tag, line in slices((case.tags, want == said) for (case, _), (want, said) in zip(rows, urgent, strict=True)).items():
        print(f"    {tag:<8} {line}")
    for field, form in (("order", order), ("amount", amount)):
        counts = Counter(verdict(form(case.want[field]), form(said.get(field, ""))) for case, said in rows)
        print(f"  {field}:", "; ".join(f"{n} {word}" for word, n in counts.most_common()))`, { show: 1 }),
    C(B('`v4.txt`: الطلب الأول، ومعه معنى كل نوع', '`v4.txt`: the first request, with the meaning of each kind'), `You sort the messages of customers of a coffee shop. Answer with JSON.
kind: order, refund, question or complaint.
urgent: true if a person has to act today.
order: the order number, or "".
amount: the amount of money in riyals, or "".

What the kinds mean:
order: about an order that is on its way or has to be changed.
refund: the customer wants money back, or wants to send something back.
question: the customer wants to know something.
complaint: something is broken, bad or wrong, or the customer is angry, and does not ask for money.`, { show: 1 }),
    C(B('`after.py`: ماذا حدث في الجداول، لا ماذا قال المساعد', '`after.py`: what has happened in the tables, and not what the helper said'), `"""What has happened? Not what the agent says about it: what stands in the tables before and after."""
import sqlite3
from collections import Counter
from collections.abc import Callable, Iterable
from dataclasses import dataclass
from typing import Any

Row = tuple[Any, ...]


def picture(db: sqlite3.Connection, skip: Iterable[str] = ()) -> Counter[Row]:
    """All rows of all tables, and how often each of them is there: money that was paid back twice makes two equal rows. skip: tables in which every run may write, such as a log."""
    names = [name for name, in db.execute("SELECT name FROM sqlite_schema WHERE type = 'table' AND name NOT LIKE 'sqlite_%'") if name not in set(skip)]
    return Counter((name, *row) for name in names for row in db.execute(f'SELECT * FROM "{name}"'))


@dataclass(frozen=True)
class Change:
    missing: Counter[Row]                                                     # has to happen, and did not
    extra: Counter[Row]                                                       # has happened, and nobody asked for it

    @property
    def right(self) -> bool:
        return not self.missing and not self.extra

    def __str__(self) -> str:
        words = [f"not done: {row}" for row in sorted(self.missing.elements(), key=str)] + [f"too much: {row}" for row in sorted(self.extra.elements(), key=str)]
        return "; ".join(words) or "right"


def check(shop: Callable[[], sqlite3.Connection], work: Callable[[sqlite3.Connection], object], wanted: Iterable[Row], skip: Iterable[str] = ()) -> Change:
    """One trial in a shop of its own. wanted: ("new", table, …) and ("gone", table, …). Nothing in it: nothing may happen."""
    db = shop()
    before = picture(db, skip)
    work(db)
    after = picture(db, skip)
    done = Counter(("gone", *row) for row in (before - after).elements()) + Counter(("new", *row) for row in (after - before).elements())
    return Change(Counter(wanted) - done, done - Counter(wanted))`, { show: 1 })
  ],
  words: [
    W('recall', 'كم وجدنا مما هو موجود حقاً', 'how many of those that exist we have found', 'The recall is 77%: seven urgent messages were not seen.'),
    W('precision', 'كم مرة يصدق البرنامج حين يقول «هذه منها»', 'how often it is true when the program says “this is one of them”', 'With a precision of 15%, people stop looking at the alarms.'),
    W('base rate', 'كم هو شائع أو نادر ما نبحث عنه، قبل أن ننظر', 'how common or rare the thing is that we look for, before we look', 'The base rate is low: ten urgent messages among 300.'),
    W('end state', 'كيف تبدو الجداول حين ينتهي العمل', 'what the tables look like when the work is over', 'We check the end state, and not the way to it.'),
    W('to slip through', 'يمر من غير أن يلاحظه أحد', 'to get past without being noticed', 'Four urgent messages slipped through last night.'),
    W('to weigh', 'يقارن شيئين ويعطي كلاً منهما قيمته', 'to compare two things, and to give each of them its worth', 'Weigh one missed message against a hundred false alarms.')
  ],
  read: [
    R('Google: Accuracy, recall, precision', 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall', 'اقرأ الأقسام الأربعة الأولى، ثم جدول «متى تختار أياً منها» في آخر الصفحة. وأجب عن الأسئلة التي فيها.', 'Read the first four sections, and then the table about when to choose which one, at the end of the page. Answer the questions in it.'),
    R('scikit-learn: Tuning the decision threshold', 'https://scikit-learn.org/stable/modules/classification_threshold.html', 'الفقرات الأولى وحدها، حتى مثال الطبيب: لماذا ليس النصف حداً طبيعياً. الكود بعدها لمن يدرّب نماذج بنفسه.', 'Only the first paragraphs, up to the example of the physician: why one half is no natural limit. The code after it is for those who train models themselves.')
  ],
  challenge: B('ابحث عن رقم يُقال عن برنامج تعرفه: «دقة 98%»، في إعلان أو في عرض. اكتب الأسئلة الثلاثة التي تنقصه: 98% من ماذا؟ وكم هو نادر ما يبحث عنه؟ وما ثمن كل من الخطأين؟ ثم حاول أن تجد الأجوبة في صفحة الشركة نفسها. ما لم تجده هو ما ستسأل عنه قبل أن تشتري.',
        'Find a number that is told about a program that you know: “98% exact”, in an advertisement or a presentation. Write down the three questions that it leaves open: 98% of what? How rare is the thing that it looks for? And what is the price of each of the two mistakes? Then try to find the answers on the pages of the company. What you do not find is what you ask about before you buy.'),
  quiz: [
    Q(B('عند برنامج 30 شكوى في القائمة. قال «شكوى» 45 مرة، وصدق في 28. ما الذي نعرفه؟', 'There are 30 complaints in the list. A program said “complaint” 45 times, and 28 of these were complaints. What do we know?'), [
      B('recall 93%، precision 62%', 'recall 93%, precision 62%'),
      B('recall 62%، precision 93%', 'recall 62%, precision 93%'),
      B('recall 67%، precision 62%', 'recall 67%, precision 62%'),
      B('recall 93%، precision 67%', 'recall 93%, precision 67%')
    ], B('وجد 28 من 30 موجودة: 93%. وصدق في 28 من 45 قالها: 62%. المقام هو كل الفرق: ما هو موجود، أم ما قيل.', 'It found 28 of the 30 that exist: 93%. And 28 of the 45 that it named were true: 62%. All the difference is in what you divide by: what exists, or what was said.'), `there, said, both = 30, 45, 28
print(f"recall {both / there:.0%}, precision {both / said:.0%}")`),
    Q(B('على القائمة 62% من الإنذارات حقيقية، وفي المتجر 15% فقط، والبرنامج هو نفسه. ماذا حدث؟', 'On the list 62% of the alarms are real, and in the shop only 15%, with the same program. What has happened?'), [
      B('الرسائل العاجلة أندر بكثير في المتجر', 'urgent messages are much rarer in the shop'),
      B('صار النموذج أسوأ بعد أن بدأ يعمل، وهذا يحدث مع كل نموذج', 'the model got worse after it had started to work'),
      B('العملاء يكتبون بطريقة أصعب', 'the customers write in a more difficult way'),
      B('أخطأنا في حساب القائمة', 'we made a mistake when we counted the list')
    ], B('على القائمة واحدة من كل أربع عاجلة، وفي اليوم واحدة من ثلاثين. يرن الجرس كذباً بالنسبة نفسها، لكن من عدد أكبر بكثير من الرسائل العادية. «كم وجدنا» لا يتغير بهذا، و«كم صدق» يتغير دائماً.', 'On the list one in four is urgent, and on a day one in thirty. The bell rings for nothing at the same rate, but for many more ordinary messages. “How many we found” does not change with this, and “how often it is true” always does.')),
    Q(B('برنامج يقترح رداً، ويقرؤه إنسان دائماً قبل الإرسال. وآخر يحذف الرسائل المزعجة وحده. أين يهم أكثر أن يصدق البرنامج في كل مرة يقولها؟', 'One program suggests a reply, and a person always reads it before it goes out. Another one deletes spam on its own. Where does it matter more that the program is right each time it says “yes”?'), [
      B('في الحذف: خطأ واحد، وتضيع رسالة', 'when deleting: one mistake, and a message is lost'),
      B('في الاقتراح: يقرؤه إنسان فيضيع وقته', 'when suggesting: a person reads it, and loses time with it'),
      B('في الاثنين بالقدر نفسه، فالدقة مهمة دائماً', 'in both of them alike, because this is always important'),
      B('في لا واحد منهما، المهم أن يجد كل شيء', 'in neither of them, as what matters is to find everything')
    ], B('اسأل ماذا يحدث بعد الخطأ، ومن يراه. اقتراح سيئ يراه إنسان في ثوانٍ. أما رسالة محذوفة فلا يراها أحد، فلا يشكو أحد، ويبدو البرنامج ممتازاً.', 'Ask what happens after the mistake, and who sees it. A person sees a bad suggestion within seconds. Nobody sees a deleted message, so nobody complains, and the program looks excellent.')),
    Q(B('تكلف رسالة فاتت 90 ريالاً، وإنذار كاذب ريالين. حد (أ): فاتته 1 ورنّ كذباً 40 مرة. حد (ب): فاتته 3 ورنّ 5 مرات. أيهما أرخص؟', 'A missed message costs 90 SAR, and a false alarm costs 2. Limit A missed 1 and rang 40 times for nothing. Limit B missed 3 and rang 5 times. Which one is cheaper?'), [
      B('A: 170 SAR', 'A: 170 SAR'),
      B('B: 280 SAR', 'B: 280 SAR'),
      B('B: 95 SAR', 'B: 95 SAR'),
      B('A: 130 SAR', 'A: 130 SAR')
    ], B('أ: 90 + 80 = 170. ب: 270 + 10 = 280. أخطاء (ب) ثمانية فقط، وأخطاء (أ) واحد وأربعون، ومع ذلك (أ) أرخص. من يعدّ الأخطاء من غير ثمنها يختار (ب).', 'A: 90 + 80 = 170. B: 270 + 10 = 280. B made only eight mistakes, and A made forty-one, and still A is cheaper. Whoever counts the mistakes without their price chooses B.'), `prices = {"A": 1 * 90 + 40 * 2, "B": 3 * 90 + 5 * 2}
best = min(prices, key=prices.get)
print(f"{best}: {prices[best]} SAR")`),
    Q(B('في 101 رسالة من 120 لا يوجد مبلغ. حقل المبلغ عند برنامج صحيح في 103. ما رأيك فيه؟', '101 of 120 messages have no amount. A program is right about the amount in 103. What do you think of it?'), [
      B('ضعيف: حقل فارغ دائماً يأخذ 101', 'weak: a field that is always empty gets 101'),
      B('جيد: 86% أكثر من أربعة من خمسة، ويكفي هذا لمعظم الأعمال', 'good: 86% is more than four of five'),
      B('ممتاز: أكثر من الرسائل التي فيها مبلغ', 'excellent: this is more than the messages with an amount'),
      B('لا يقول شيئاً، فالمبالغ نادرة', 'it says nothing, because amounts are rare')
    ], B('قارن دائماً بأبسط برنامج. هذا أفضل من حقل فارغ دائماً باثنين فقط. اسأل عن المئة والواحدة وعن التسع عشرة كلاً وحدها، وعُدّ ما اخترعه.', 'Always compare with the simplest program. This one is only two better than an empty field. Ask about the 101 and about the 19, each on its own, and count what was made up.')),
    Q(B('طلب العميل ماله، ثم غيّر رأيه وطلب اللون الأخضر. قال المساعد: «الأخضر في الطريق». كيف نعرف أنه أصاب؟', 'A customer asked for the money back, and then changed the mind and asked for a green one. The helper said: “The green one is on its way.” How do we know whether it was right?'), [
      B('نقارن كل الجداول، كما كانت وكما صارت', 'compare all the tables, as they were before and as they are now'),
      B('نبحث في الجواب عن كلمة «الأخضر»', 'look for the word “green” in the answer of the helper'),
      B('نفحص الطلب نفسه: هل صار لونه أخضر؟', 'check the order itself: is its colour green now?'),
      B('نسأل المساعد مرة أخرى، ونقارن الجوابين', 'ask the helper once more, and compare both answers')
    ], B('فحص الطلب وحده لا يرى مالاً أُعيد أيضاً، ولا طلب عميل آخر تغيّر معه. والجملة لا تقول إلا ما يظنه المساعد. الطرح بين الصورتين يرى كل شيء، حتى ما لم يخطر ببالك.', 'Whoever checks only the order does not see money that was paid back as well, or the order of somebody else that changed with it. The sentence only says what the helper believes. Subtracting the two pictures shows everything, even what you had not thought of.')),
    T(B('في القائمة 50 رسالة عاجلة، ووجد البرنامج 40 منها. كم هو recall؟ اكتب النسبة المئوية.', 'There are 50 urgent messages in the list, and the program found 40 of them. What is the recall? Write it in percent.'), ['80%', '80', '80 %', '0.8'], B('40 من 50 هي 80%. لم نحتج إلى عدد الإنذارات الكاذبة، وهذا بالضبط ما ينقص هذا الرقم: قد تكون ألفاً.', '40 of 50 is 80%. We did not need the number of false alarms, and this is exactly what the number leaves out: there may be a thousand of them.'), {}, `print(f"{40 / 50:.0%}")`),
    T(B('أي صنف من `collections` يعدّ الصفوف المتساوية، فلا يضيع مال أُعيد مرتين؟ (كلمة واحدة)', 'Which class of `collections` counts equal rows, so that money that was paid back twice is not lost? (one word)'), ['Counter', 'collections.Counter'], B('`Counter(after) - Counter(before)` يعطي ما ظهر مع عدده. أما الـ `set` ففيه كل صف مرة واحدة، فيبدو من أعاد المال مرتين كأنه فعل الصواب.', '`Counter(after) - Counter(before)` gives what has appeared, and how often. A `set` has each row only once, so whoever paid back twice looks right.'), {}),
    O(B('تريد أن تعرف من أي درجة ينهض إنسان. رتّب الخطوات.', 'You want to know from which degree on somebody gets up. Put the steps in order.'), [
      B('نسأل صاحب العمل عن ثمن كل من الخطأين', 'ask the owner for the price of each of the two mistakes'),
      B('نعدّ كم رسالة عاجلة تصل في يوم حقيقي', 'count how many urgent messages arrive on a real day'),
      B('نقسم القائمة إلى نصفين', 'divide the list into two halves'),
      B('نختار بالنصف الأول الحد الأرخص في يوم كهذا', 'choose with the first half the limit that is cheapest on such a day'),
      B('نذكر ثمن هذا الحد على النصف الثاني', 'tell the price of this limit on the second half')
    ], B('الثمن والندرة يأتيان من العمل، فاعرفهما قبل أن ترى أي حد. والقسمة قبل الاختيار، وإلا رأى الحد كل الرسائل. ورقم النصف الثاني أسوأ غالباً، وهو الصادق.', 'The price and the rarity come from the work, so find them out before you see any limit. Divide before you choose, or the limit has seen all messages. The number of the second half is mostly worse, and it is the honest one.'))
  ]
};
