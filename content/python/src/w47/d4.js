// Python week 47, day 4 — wake me only when: a promise in numbers and what may go wrong, how fast it is being used up, three answers in place of two, what is slow and still certain, and the alerts about strangers.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. bell.py ran here over made-up days (the bank away, a slow leak, a restart of the counters, no numbers, a night with few orders, five calm days). The windows and factors (14.4, 6, 1) and the warning about few requests were read in Google's SRE workbook on the same day; the shop's numbers are made up.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أيقظني فقط حين...', 'Wake me only when...'),
  goal: B('تحوّل «هل الموقع بخير؟» إلى وعد بالأرقام، وتكتب تنبيهاً يرن حين يتأذى العملاء ويسكت حين ينتهي الأمر، ولا تخلط بين «بخير» و«لا أعرف»، وترى ما سيمتلئ بعد شهر ومن يجرب كلمات مرور مسروقة.',
        'You turn “is the site all right?” into a promise in numbers, write an alert that rings when customers are hit and stops when it is over, never take “I do not know” for “well”, and see what will be full in a month and who is trying out stolen passwords.'),
  learn: [
    L(B('كم خطأ مسموح؟', 'How many errors are allowed?'),
      B('سألت هدى: «هل الموقع بخير؟». وصلها أربعون تنبيهاً هذا الأسبوع، وفي كل مرة كان كل شيء يعمل بعد دقيقة. الآن لا يقرؤها أحد.\n\nالمشكلة في السؤال. لا يوجد موقع بلا أخطاء. السؤال: **كم خطأ نقبل قبل أن يستيقظ أحد؟** والجواب رقم تختاره هدى، لا أنت.\n\n**1. ماذا يريد العميل؟** أن يطلب، ويعرف في ثانيتين أن الطلب وصل. نسبة ما نجح هكذا اسمها SLI: الرقم الذي نقيسه.\n\n**2. كم نعد به؟** ‏99.5% في ثلاثين يوماً. اسم الوعد **SLO**.\n\n**3. وما بقي مسموح.** اسمه **error budget**: ميزانية الأخطاء.\n\n```\npromise   may fail a month   and if all fail at once\n   99 %       600 orders       432 minutes\n 99.5 %       300 orders       216 minutes\n 99.9 %        60 orders        43 minutes\n99.99 %         6 orders         4 minutes\n\nday 15: 259 of 300 spent = 86%, and the month is at 50%\n    141  version 5.2 with Camel on the 12th\n     96  the bank was away on the 3rd\n     22  here and there\nso: 41 left: first repair what costs the most, then new things\n```\n\n**لماذا ليس 99.99؟** أربع دقائق في الشهر. لا أحد يستيقظ ويصلح شيئاً في أربع دقائق، وإعادة تشغيل الخادم مرة تأكلها كلها. كل «تسعة» جديدة تكلف أكثر من التي قبلها، والعميل الذي ينقطع هاتفه أكثر من ذلك لا يلاحظ.\n\n**وهذه الميزانية تنهي نقاشاً قديماً:** «ننشر الميزة الجديدة أم نصلح؟». بقي كثير: انشر. صُرف أسرع من الأيام: أصلح أكبر سطر أولاً. لا أحد يحتاج إلى أن يرفع صوته.\n\n**وقِس من الباب،** لا من داخل البرنامج. البرنامج الميت لا يكتب أخطاء.',
        'Huda asked: “is the site all right?”. Forty alerts had come this week, and each time everything worked again after a minute. Now nobody reads them.\n\nThe trouble is in the question. There is no site without errors. The question is: **how many errors do we accept before somebody gets up?** And the answer is a number that Huda chooses, and not you.\n\n**1. What does the customer want?** To order, and to know within two seconds that it has arrived. The share for which this went well is called SLI: the number that we measure.\n\n**2. How much do we promise?** 99.5% in thirty days. The promise is called an **SLO**.\n\n**3. And what is left over is allowed.** It is called the **error budget**.\n\n```\npromise   may fail a month   and if all fail at once\n   99 %       600 orders       432 minutes\n 99.5 %       300 orders       216 minutes\n 99.9 %        60 orders        43 minutes\n99.99 %         6 orders         4 minutes\n\nday 15: 259 of 300 spent = 86%, and the month is at 50%\n    141  version 5.2 with Camel on the 12th\n     96  the bank was away on the 3rd\n     22  here and there\nso: 41 left: first repair what costs the most, then new things\n```\n\n**Why not 99.99?** Four minutes a month. Nobody gets up and repairs something in four minutes, and a single restart of the server uses up all of them. Each new “nine” costs more than the one before, and a customer whose phone is cut off more often than that does not notice.\n\n**And this budget ends an old discussion:** “do we publish the new thing, or do we repair?”. Much is left: publish. It is used up faster than the days go by: first repair the largest line. Nobody has to raise their voice.\n\n**And measure at the door,** and not inside of the program. A dead program writes no errors.'),
      `ORDERS = 2_000 * 30                                   # tries to order in 30 days

print("promise   may fail a month   and if all fail at once")
for promise in (99, 99.5, 99.9, 99.99):
    share = (100 - promise) / 100
    print(f"{promise:5} %  {ORDERS * share:8.0f} orders   {30 * 24 * 60 * share:7.0f} minutes")

PROMISE = 99.5
SPENT = {"the bank was away on the 3rd": 96, "version 5.2 with Camel on the 12th": 141, "here and there": 22}
DAY = 15
budget = round(ORDERS * (100 - PROMISE) / 100)
spent = sum(SPENT.values())
print(f"\\nday {DAY}: {spent} of {budget} spent = {spent / budget:.0%}, and the month is at {DAY / 30:.0%}")
for what, count in sorted(SPENT.items(), key=lambda pair: -pair[1]):
    print(f"   {count:4}  {what}")
left = budget - spent
print("so:", "publish as you like" if spent / budget < DAY / 30 else f"{left} left: first repair what costs the most, then new things")`,
      B('كتبت «99.9%» في الصفحة الأولى لأن الجميع يكتبها. ثم سأل عميل عن تعويض. الوعد الداخلي شيء، وما تكتبه في العقد شيء آخر أقل منه.', 'You wrote “99.9%” on the front page, as everybody writes it. Then a customer asked for money back. What you promise inside is one thing, and what stands in a contract is another, and lower.'), { run: 1 }),
    L(B('كم سرعة الصرف؟', 'How fast is it used up?'),
      B('متى يرن الهاتف؟ أول محاولة: «إن زادت الأخطاء على 1% في دقيقة». جربناها على شهر كامل:\n\n```\n                                              rang after ... minutes, and went on for ... too long\nrule                        calm month          bank away  3.5% fail all day     one bad minute\neach minute above 1%        341 alarms           1, +1104              1, +1           1, +1110\n1 hour alone                  0 alarms            15, +46                 no                 no\n1 hour and 5 minutes          0 alarms             15, +4                 no                 no\n6 hours and 30 minutes        0 alarms            27, +27            297, +4                 no\n```\n\n341 تنبيهاً في شهر **لم يحدث فيه شيء**. في الليل يأتي عشرون طلباً في الدقيقة، فخطأ واحد يعني 5%.\n\n**الفكرة الجديدة: burn rate.** لا نسأل «كم نسبة الأخطاء؟»، بل «كم مرة أسرع من المسموح؟». واحد يعني أن الميزانية تنتهي مع نهاية الشهر بالضبط. و14.4 يعني أن ساعة واحدة تأكل 2% من الشهر كله، وفي يومين لا يبقى شيء.\n\n**ونافذتان معاً:**\n\n- **الطويلة** (ساعة) تقول: هذا مهم، وليس دقيقة سيئة.\n- **القصيرة** (خمس دقائق) تقول: ما زال يحدث **الآن**. بدونها يرن الهاتف 46 دقيقة بعد أن عاد البنك، ومعها أربعاً.\n\n**ولا تكفي قاعدة واحدة.** ‏3.5% من الأخطاء طوال اليوم: القاعدة السريعة لا تراها أبداً، والبطيئة تراها بعد خمس ساعات. لذلك في القالب ثلاث:\n\n| تأكل | في | السرعة | ماذا يحدث |\n|---|---|---|---|\n| 2% | ساعة | 14.4 | هاتف، ليلاً ونهاراً |\n| 5% | ست ساعات | 6 | هاتف |\n| 10% | ثلاثة أيام | 1 | مهمة للغد |\n\nهذه أرقام Google للبداية. غيّرها بعد شهر بما رأيته أنت.\n\n**ومتجرك صغير؟** ثلاثة طلبات في الليل، وفشل واحد: 33%! ضع حداً أدنى: خمسة أخطاء على الأقل.',
        'When does the phone ring? The first try: “if more than 1% fail in a minute”. We tried it on a whole month:\n\n```\n                                              rang after ... minutes, and went on for ... too long\nrule                        calm month          bank away  3.5% fail all day     one bad minute\neach minute above 1%        341 alarms           1, +1104              1, +1           1, +1110\n1 hour alone                  0 alarms            15, +46                 no                 no\n1 hour and 5 minutes          0 alarms             15, +4                 no                 no\n6 hours and 30 minutes        0 alarms            27, +27            297, +4                 no\n```\n\n341 alerts in a month in which **nothing happened**. At night twenty requests come in a minute, so a single error is 5%.\n\n**The new idea: the burn rate.** We do not ask “which share fails?”, but “how many times faster than allowed?”. One means that the budget ends exactly with the month. And 14.4 means that a single hour eats 2% of the whole month, and after two days nothing is left.\n\n**And two windows together:**\n\n- **The long one** (an hour) says: this matters, and is not one bad minute.\n- **The short one** (five minutes) says: it is still happening **now**. Without it the phone rings for 46 minutes after the bank is back, and with it for four.\n\n**And one rule is not enough.** 3.5% of errors all day: the quick rule never sees it, and the slow one sees it after five hours. So there are three in the template:\n\n| It eats | in | The speed | What happens |\n|---|---|---|---|\n| 2% | one hour | 14.4 | the phone, day and night |\n| 5% | six hours | 6 | the phone |\n| 10% | three days | 1 | a task for tomorrow |\n\nThese are Google\'s numbers to begin with. Change them after a month, by what you have seen yourself.\n\n**And is your shop small?** Three orders in the night, and one fails: 33%! Set a smallest number: at least five errors.'),
      `import random
from itertools import accumulate

PROMISE, DAYS = 0.005, 30                             # half a percent may fail
BUDGET = PROMISE * 200 * 60 * 24 * DAYS               # bad answers that a month may have

def month(seed, trouble):
    """For each minute: answers, and how many were bad. 200 a minute by day, 20 at night."""
    rng = random.Random(seed)
    for minute in range(DAYS * 1440):
        n = 200 if 480 <= minute % 1440 < 1440 else 20
        share = next((s for begin, long, s in trouble if begin <= minute < begin + long), 0.001)
        yield n, rng.binomialvariate(n, share)

def alarms(minutes, rule):
    """When did the alarm begin to ring, and when did it stop?"""
    all_n, all_bad = ([0, *accumulate(x)] for x in zip(*minutes))
    def burn(now, window):                            # 1: the budget is used up exactly at the end of the month
        then = max(0, now - window)
        return (all_bad[now] - all_bad[then]) / max(1, all_n[now] - all_n[then]) / PROMISE
    rings, was = [], False
    for now in range(1, len(all_n)):
        rings_now = rule(lambda window: burn(now, window))
        if rings_now and not was:
            rings.append([now, None])
        if was and not rings_now:
            rings[-1][1] = now
        was = rings_now
    return rings

RULES = {"each minute above 1%": lambda burn: burn(1) > 2,
         "1 hour alone":  lambda burn: burn(60) > 14.4,
         "1 hour and 5 minutes": lambda burn: burn(60) > 14.4 and burn(5) > 14.4,
         "6 hours and 30 minutes": lambda burn: burn(360) > 6 and burn(30) > 6}
AT = 10 * 1440 + 720                                  # day 10, noon
TROUBLE = {"bank away": [(AT, 90, 0.30)], "3.5% fail all day": [(AT, 1400, 0.035)], "one bad minute": [(AT, 1, 1.0)]}
print(f"{'rang after ... minutes, and went on for ... too long':>98}")
print(f"{'rule':25} {'calm month':>12}", *(f"{what:>18}" for what in TROUBLE))
calm = list(month(1, []))
for name, rule in RULES.items():
    cells = [f"{len(alarms(calm, rule))} alarms"]
    for trouble in TROUBLE.values():
        rings = [(begin - AT, end - AT - trouble[0][1]) for begin, end in alarms(list(month(1, trouble)), rule) if AT < begin <= AT + 1440]
        cells.append(f"{rings[0][0]}, +{max(0, rings[-1][1])}" if rings else "no")
    print(f"{name:25} {cells[0]:>12}", *(f"{cell:>18}" for cell in cells[1:]))`,
      B('تنبيه يرن ولا أحد يحتاج إلى فعل شيء هو أسوأ من لا تنبيه: يعلّم الناس أن يتجاهلوا. بعد كل رنة اسأل: ماذا فعلنا؟ إن كان الجواب «لا شيء» فغيّر القاعدة أو احذفها هذا الأسبوع.', 'An alert where nobody has to do anything is worse than none: it teaches people to ignore them. After each ring ask: what did we do? If the answer is “nothing”, change the rule or delete it this week.'), { run: 1 }),
    L(B('ثلاثة أجوبة، لا اثنان', 'Three answers, and not two'),
      B('ليلة الخميس انقطع الموقع أربع ساعات. والتنبيهات؟ كلها خضراء. انظر إلى السطر الثالث والرابع:\n\n```\na usual hour                         ok     ok     ok\nthe bank is away                     ALARM  ALARM  ALARM: 28% fail\nthe shop cannot be reached           ok     ok     ALARM: 0 requests, and usually 880 at this hour\nthe page is up, the button is dead   ok     ok     ALARM: 110 requests, and usually 880 at this hour\nfour at night, one mistake           ALARM  ALARM  ok (too few to judge)\nfour at night, all fail              ALARM  ALARM  LOOK: 5 of 6 failed\nthe program for numbers has died     (no line at all: nobody asks) UNKNOWN: nobody could read the numbers\n```\n\n**لا طلبات، فلا أخطاء، فكل شيء بخير!** العمود الأول يحوّل القسمة على صفر إلى صفر. والثاني أخطر لأنه يبدو صادقاً: `nan`. وكل مقارنة مع `nan` جوابها `False`، فلا ينبّه أبداً.\n\n**الجواب الثالث هو «لا أعرف».** وهو ليس «بخير».\n\n- **قِس العدد أيضاً.** ‏0 بدل 880 في هذه الساعة. يكفيك «المعتاد» من الأسابيع الماضية، كما في الأسبوع 31.\n- **انتبه إلى المواسم.** في رمضان ينتقل الزحام إلى ما بعد منتصف الليل. قارن بأيام رمضان نفسها، أو أوقف هذه القاعدة وحدها شهراً واكتب في التقويم متى تعود.\n- **ومن يراقب المراقب؟** إن مات برنامج الأرقام فلن يقول لك. ضع نبضاً (أمس) يصل كل دقيقة إلى خدمة **خارج** خادمك، وهي تتصل بك حين يتوقف النبض.\n\n**نبّه على ما يشعر به العميل، لا على السبب.** ‏«المعالج 95%» ليس خبراً: قد يكون عملاً جيداً. و«العملاء ينتظرون» خبر مهما كان السبب. استثناء واحد: ما سيؤذي غداً بالتأكيد، مثل قرص يمتلئ.',
        'On Thursday night the site was away for four hours. And the alerts? All green. Look at the third and the fourth line:\n\n```\na usual hour                         ok     ok     ok\nthe bank is away                     ALARM  ALARM  ALARM: 28% fail\nthe shop cannot be reached           ok     ok     ALARM: 0 requests, and usually 880 at this hour\nthe page is up, the button is dead   ok     ok     ALARM: 110 requests, and usually 880 at this hour\nfour at night, one mistake           ALARM  ALARM  ok (too few to judge)\nfour at night, all fail              ALARM  ALARM  LOOK: 5 of 6 failed\nthe program for numbers has died     (no line at all: nobody asks) UNKNOWN: nobody could read the numbers\n```\n\n**No requests, so no errors, so all is well!** The first column turns a division by zero into zero. The second is more dangerous, as it looks honest: `nan`. Each comparison with `nan` is `False`, so it never rings.\n\n**The third answer is “I do not know”.** And it does not mean “well”.\n\n- **Measure the traffic, too.** 0 in place of 880 at this hour. What is “usual” comes from the last weeks, as in week 31.\n- **Take care of the seasons.** In Ramadan the busy hours move to after midnight. Compare with other days of Ramadan, or switch this one rule off for a month, and write into the calendar when it comes back.\n- **And who watches the watcher?** If the program for numbers dies, it will not tell you. Send a heartbeat (yesterday) each minute to a service **outside** of your server, and it calls you when the heartbeat stops.\n\n**Ring for what the customer feels, and not for the reason.** “The processor is at 95%” is no news: it may be good work. “Customers are waiting” is news, whatever the reason is. There is one exception: what will certainly hurt tomorrow, such as a disk that fills up.'),
      `import math

def careless(errors, requests):
    rate = errors / requests if requests else 0       # “no requests, so no errors”
    return "ALARM" if rate > 0.02 else "ok"

def nan(errors, requests):
    rate = errors / requests if requests else math.nan
    return "ALARM" if rate > 0.02 else "ok"           # every comparison with nan is False!

def careful(errors, requests, usual):
    """Three answers, and not two."""
    if requests is None:
        return "UNKNOWN: nobody could read the numbers"
    if usual >= 20 and requests < usual * 0.3:
        return f"ALARM: {requests} requests, and usually {usual} at this hour"
    if requests < 20:
        return "ok (too few to judge)" if errors < 3 else f"LOOK: {errors} of {requests} failed"
    return f"ALARM: {errors / requests:.0%} fail" if errors / requests > 0.02 else "ok"

CASES = [("a usual hour", 3, 900, 880), ("the bank is away", 250, 880, 880), ("the shop cannot be reached", 0, 0, 880),
         ("the page is up, the button is dead", 0, 110, 880), ("four at night, one mistake", 1, 6, 8), ("four at night, all fail", 5, 6, 8)]
for what, errors, requests, usual in CASES:
    print(f"{what:36} {careless(errors, requests):6} {nan(errors, requests):6} {careful(errors, requests, usual)}")
print(f"{'the program for numbers has died':36} {'(no line at all: nobody asks)':13} {careful(0, None, 880)}")`,
      B('وضعت التنبيه في الموقع نفسه: «إن تعطلت فأرسل بريداً». تعطل الخادم كله، ومعه من يرسل البريد. المراقب يجلس في بيت آخر.', 'You put the alert into the site itself: “if I am broken, send a mail”. The whole server went down, and the one who sends the mail with it. The watcher sits in another house.'), { run: 1 }),
    L(B('البطيء المؤكد', 'Slow, and certain'),
      B('القرص فيه 56% فارغة. تنبيهك «عند 10%» نائم. ومنذ أسبوع تُحفظ كل صورة مرتين:\n\n```\nfree now: 282 GB = 56% of the disk. An alarm at 10% says nothing.\nwith the pace of all 67 days: full in 203 days\nwith the pace of one week:    full in 31 days\n\nanswers that moved: 22%, most of all other +22%\nno error, no slow answer. Somebody has renamed “price” to “how much” in the form.\n```\n\n**لا تسأل «كم بقي؟»، بل «متى ينتهي؟».** رأيت هذا مع الفاتورة في الأسبوع الماضي. و`linear_regression` تعطيك ميل الخط.\n\n**وأي مدة؟** الشهران الهادئان يخفيان الأسبوع الأخير: 203 أيام بدل 31. خذ أسبوعاً: فيه يوم الجمعة ونهاية الأسبوع، وليس فيه التاريخ القديم. ونبّه قبل الوقت الذي تحتاج إليه للإصلاح: أسبوعان للقرص، وثلاثون يوماً للشهادة.\n\nوالشيء نفسه لكل ما ينفد: اتصالات القاعدة، وأرقام الطلبات في عمود صغير، وحد البريد في الشهر.\n\n**والنصف الثاني من المخرجات عن برنامج ذكي.** نموذج يصنف رسائل العملاء. لا خطأ، ولا بطء، لكن أجوبته **انتقلت**: «أخرى» كانت 7% وصارت 29%. غيّر أحدهم كلمة في النموذج على الموقع، ولم يقل لأحد.\n\nلذلك تسجل كل أسبوع لكل برنامج يقرر وحده:\n\n1. **نصيب كل جواب.** كم انتقل؟ نصف مجموع الفروق: صفر يعني كما كان، وواحد يعني لا شيء مشترك.\n2. **شكل المدخلات.** متوسط الطول، ونسبة الفارغ.\n3. **الحقيقة حين تصل.** بعد أسبوع يعرف عمر أي الرسائل كان خطأ. هذا هو الرقم الحقيقي، والأول والثاني إنذار مبكر فقط.\n\n**ونبّه على حجم التغيّر، لا على مستواه.** ‏29% ليست سيئة وحدها. من 7 إلى 29 في أسبوع: سؤال.',
        '56% of the disk is free. Your alert “at 10%” is asleep. And since a week each photo is stored twice:\n\n```\nfree now: 282 GB = 56% of the disk. An alarm at 10% says nothing.\nwith the pace of all 67 days: full in 203 days\nwith the pace of one week:    full in 31 days\n\nanswers that moved: 22%, most of all other +22%\nno error, no slow answer. Somebody has renamed “price” to “how much” in the form.\n```\n\n**Do not ask “how much is left?”, but “when does it end?”.** You saw this last week with the bill. And `linear_regression` gives you the slope of the line.\n\n**And over which time?** The two calm months hide the last week: 203 days in place of 31. Take one week: it has a Friday and a weekend in it, and not the old history. And ring earlier than the time that you need to repair it: two weeks for the disk, and thirty days for the certificate.\n\nIt is the same for all that can be used up: connections of the database, order numbers in a small column, the limit of mails for a month.\n\n**And the second half of the output is about a clever program.** A model sorts the messages of customers. No error, nothing slow, but its answers have **moved**: “other” was 7% and is now 29%. Somebody had changed a word in the form on the site, and told nobody.\n\nSo each week you write down for every program that decides by itself:\n\n1. **The share of each answer.** How much has moved? Half of the sum of the differences: zero means as before, and one means nothing in common.\n2. **The shape of what goes in.** The mean length, and the share of empty ones.\n3. **The truth, when it arrives.** A week later Omar knows which messages were sorted wrongly. This is the real number, and the first two are only an early warning.\n\n**And ring for the size of the change, and not for the level.** 29% is not bad by itself. From 7 to 29 in a week: that is a question.'),
      `from statistics import linear_regression, mean

FREE = [412 - 1.1 * day for day in range(60)] + [346 - 1.1 * 1 - 9 * day for day in range(1, 8)]      # GB free, each evening
#       two calm months                         and since a week the photos are stored twice

def days_left(free):
    slope, start = linear_regression(range(len(free)), free)
    return free[-1] / -slope if slope < 0 else None

print(f"free now: {FREE[-1]:.0f} GB = {FREE[-1] / 500:.0%} of the disk. An alarm at 10% says nothing.")
print(f"with the pace of all 67 days: full in {days_left(FREE):.0f} days")
print(f"with the pace of one week:    full in {days_left(FREE[-7:]):.0f} days")

# the same question for a program that sorts messages: what did it get, and what did it answer?
WEEKS = {"usual": {"where is it": 410, "give back": 120, "price": 260, "other": 60}, "last week": {"where is it": 395, "give back": 118, "price": 90, "other": 245}}

def moved(before, after):
    """0: the same shares. 1: nothing in common."""
    a, b = sum(before.values()), sum(after.values())
    return {k: after.get(k, 0) / b - before.get(k, 0) / a for k in before | after}

shift = moved(*WEEKS.values())
print(f"\\nanswers that moved: {sum(map(abs, shift.values())) / 2:.0%}, most of all", max(shift, key=lambda k: abs(shift[k])), f"{max(shift.values(), key=abs):+.0%}")
print("no error, no slow answer. Somebody has renamed “price” to “how much” in the form.")`,
      B('حذف أحدهم ملفات قديمة يوم الأربعاء، فقفز الفارغ إلى أعلى، وقال الخط: «القرص يكبر، لن ينتهي أبداً». بعد كل تنظيف ابدأ الحساب من جديد.', 'Somebody deleted old files on Wednesday, so the free space jumped up, and the line said: “the disk is growing, it never ends”. After each clean-up begin the calculation again.'), { run: 1 }),
    L(B('حين يطرق الغريب الباب', 'When a stranger knocks'),
      B('كل التنبيهات حتى الآن عن شيء تعطل. وهناك نوع آخر: **كل شيء يعمل جيداً، لمن لا يجب أن يعمل له.** الدخول نجح، والسر قُرئ، والموقع سريع.\n\n```\nmany names from one address: 198.51.100.7, 60 names. Slow this address down\nmany tries for one name: huda, 25 times. A second step, and no lock (or else anybody can lock the owner out)\nhuda came in from a new address, 192.0.2.99, after 25 failed tries. ASK NOW, by phone\nbackup read bank-key, and it never needs it\n```\n\n**عدد الدخول الفاشل وحده لا يقول شيئاً.** ريم نسيت كلمة المرور أربع مرات، وهذا يوم عادي. الذي يهم هو **الشكل**:\n\n- **أسماء كثيرة من عنوان واحد.** ستون اسماً، محاولة لكل اسم. العدّ لكل اسم لا يراها أبداً: محاولة واحدة! هذه قائمة كلمات مرور سُرقت من موقع آخر، ويجربونها عندك.\n- **محاولات كثيرة لاسم واحد.** لا تقفل الحساب: وإلا أقفل أي شخص حساب هدى متى شاء. أبطئ، واطلب خطوة ثانية.\n- **نجاح بعد فشل طويل، من مكان جديد، لحساب قوي.** هذا وحده يستحق الهاتف ليلاً.\n- **سر قرأه من لا يحتاج إليه.** السحابة تكتب كل قراءة لسر. قائمة القرّاء قصيرة ومعروفة (الأسبوع 46)، فأي اسم جديد خبر.\n- **رفض كثير (403) من برنامج لا من إنسان.** إما أن قاعدة جديدة كسرت شيئاً، أو أن أحداً يجرب مفتاحاً مسروقاً. الاثنان خبر.\n\n**وماذا تفعل الرسالة؟** «اسأل الآن، **بالهاتف**». لا بالبريد: إن كان الحساب مسروقاً فالذي يقرأ بريده هو السارق.\n\n**واكتب هذه السطور حيث لا يصل إليها من دخل.** أول ما يفعله اللص هو حذف السجل. نسخة إلى مكان آخر، بمفتاح يضيف ولا يحذف.\n\n**وعناوين الناس بيانات شخصية.** تحتاج إليها لهذا العمل: احفظها مدة قصيرة مكتوبة، وليقرأها اثنان.',
        'All alerts until now were about something that broke. There is another kind: **everything works well, for somebody for whom it should not.** The login succeeded, the secret was read, and the site is quick.\n\n```\nmany names from one address: 198.51.100.7, 60 names. Slow this address down\nmany tries for one name: huda, 25 times. A second step, and no lock (or else anybody can lock the owner out)\nhuda came in from a new address, 192.0.2.99, after 25 failed tries. ASK NOW, by phone\nbackup read bank-key, and it never needs it\n```\n\n**The number of failed logins alone says nothing.** Reem forgot a password four times, and that is a usual day. What counts is **the shape**:\n\n- **Many names from one address.** Sixty names, with one try for each. Counting for each name never sees it: one try! This is a list of passwords that was stolen from another site, and they are trying it out on yours.\n- **Many tries for one name.** Do not lock the account: or else anybody can lock Huda out whenever they like. Slow it down, and ask for a second step.\n- **Success after long failure, from a new place, for a powerful account.** This alone is worth the phone at night.\n- **A secret was read by somebody who does not need it.** The cloud writes down each reading of a secret. The list of readers is short and known (week 46), so each new name is news.\n- **Many refusals (403) from a program, and not from a person.** Either a new rule has broken something, or somebody is trying out a stolen key. Both are news.\n\n**And what does the message say to do?** “Ask now, **by phone**”. Not by mail: if the account is stolen, the one who reads its mail is the thief.\n\n**And write these lines where somebody who got in cannot reach them.** The first thing a thief does is to delete the log. Send a copy to another place, with a key that can add and not delete.\n\n**And people\'s addresses are personal data.** You need them for this work: keep them for a short time that is written down, and let two people read them.'),
      `from collections import defaultdict

LOG = ([("login", f"user{n}", "198.51.100.7", False) for n in range(60)]                     # one address, sixty names, one try each
       + [("login", "reem", "203.0.113.4", False)] * 4 + [("login", "reem", "203.0.113.4", True)]      # somebody forgot a password
       + [("login", "huda", "192.0.2.50", False)] * 25                                       # one name, again and again
       + [("login", "huda", "192.0.2.99", True)]                                             # the owner, from a new address
       + [("secret", "site", "bank-key", True)] * 40 + [("secret", "backup", "bank-key", True)]        # who needs this key?
       + [("login", f"guest{n}", f"198.51.100.{n}", n % 30 != 0) for n in range(100, 190)])   # a usual evening

KNOWN = {"huda": {"192.0.2.1"}}                       # the addresses of those with great power
READERS = {"bank-key": {"site"}}

names, tries = defaultdict(set), defaultdict(int)
for kind, who, where, ok in LOG:
    if kind == "login" and not ok:
        names[where].add(who)
        tries[who] += 1
for where, who in names.items():
    if len(who) >= 10:
        print(f"many names from one address: {where}, {len(who)} names. Slow this address down")
for who, count in tries.items():
    if count >= 10:
        print(f"many tries for one name: {who}, {count} times. A second step, and no lock (or else anybody can lock the owner out)")
for kind, who, where, ok in LOG:
    if kind == "login" and ok and who in KNOWN and where not in KNOWN[who]:
        print(f"{who} came in from a new address, {where}{', after ' + str(tries[who]) + ' failed tries' if tries[who] else ''}. ASK NOW, by phone")
    if kind == "secret" and who not in READERS[where]:
        print(f"{who} read {where}, and it never needs it")`,
      B('جاء ألف دخول فاشل في ساعة، فأوقف سامي كل الدخول من ذلك البلد. كان نصف العملاء يستعملون الشبكة نفسها. أبطئ العنوان الواحد أولاً، واسأل من سيتأذى قبل أن تغلق باباً.', 'A thousand failed logins came in an hour, and Sami stopped all logins from that country. Half of the customers were using the same network. First slow down the single address, and ask who will be hit before you close a door.'), { run: 1 })
  ],
  practice: [
    P('في `d1.py` اجعل `PROMISE = 99.9`. ماذا يقول عن اليوم 15؟', 'In `d1.py` set `PROMISE = 99.9`. What does it say about day 15?', '‏259 من 60: انتهت الميزانية أكثر من أربع مرات، و`left` سالب. الوعد أكبر من الموقع: إما تغيّره، أو تصلح كثيراً.', '259 of 60: the budget is used up more than four times, and `left` is below zero. The promise is larger than the site: either you change it, or you repair a lot.'),
    P('في `d2.py` أضف القاعدة `"5 minutes alone": lambda burn: burn(5) > 14.4`. كم تنبيهاً في الشهر الهادئ؟ وكيف ترى دقيقة واحدة سيئة؟', 'In `d2.py` add the rule `"5 minutes alone": lambda burn: burn(5) > 14.4`. How many alerts are there in the calm month? And what does it do with one bad minute?', 'لا تنبيه في الهدوء هنا، لكنها تستيقظ للدقيقة الواحدة، وقد مضت قبل أن تجد حذاءك.', 'No alert in the calm here, but it wakes you up for the single minute, which is over before you have found your shoes.'),
    P('في `d3.py` ما جواب الدوال الثلاث عن `errors=0, requests=250, usual=880`؟', 'In `d3.py`, what do the three functions say about `errors=0, requests=250, usual=880`?', 'بخير، بخير، ثم تنبيه: أقل من ثلث المعتاد.', 'Well, well, and then an alarm: it is less than a third of the usual.'),
    P('في `d4.py` أضف إلى آخر `FREE` يوماً بعد تنظيف: `FREE.append(FREE[-1] + 120)`. ماذا تقول `days_left(FREE[-7:])`؟', 'In `d4.py` add a day after a clean-up to the end of `FREE`: `FREE.append(FREE[-1] + 120)`. What does `days_left(FREE[-7:])` say?', '‏`None`: «لا ينتهي أبداً». والصور ما زالت تُحفظ مرتين.', '`None`: “it never ends”. And the photos are still stored twice.'),
    P('في `d5.py` وزّع الستين اسماً على ستين عنواناً. هل يظهر شيء؟ وماذا تقيس إذن؟', 'In `d5.py` spread the sixty names over sixty addresses. Does anything show up? So what do you measure?', 'لا شيء. قس نسبة الفاشل من كل الدخول في الساعة مقارنة بالمعتاد: الشكل تغيّر، والمجموع لا يكذب.', 'Nothing. Measure the share of failed logins of all in an hour, compared with the usual: the shape has changed, and the sum does not lie.'),
    P('املأ القالب «ماذا نعد» لمشروعك. اسأل صاحبه عن الرقم، لا عن النظام.', 'Fill in the template “what we promise” for your own project. Ask its owner for the number, and not about the system.', 'السؤال المفيد: «كم طلباً يفشل في الشهر قبل أن تغضب؟».', 'The useful question: “how many orders may fail in a month before you get angry?”.')
  ],
  drills: [
    D(B('اكتب `verdict(losses, expected, promise, day, days)`. ‏`losses` قاموس من السبب إلى عدد ما فشل، و`expected` عدد المحاولات المتوقع في المدة كلها. الميزانية `round(expected * (100 - promise) / 100)`. أعط `(word, left, first)`: الكلمة `"stop"` إن انتهت (صُرفت كلها أو أكثر)، أو `"repair"` إن كانت نسبة المصروف أكبر من نسبة الأيام التي مضت، أو `"publish"`. و`left` ما بقي (لا يقل عن صفر). و`first` أكبر سبب (وعند التساوي الأول بالأبجدية)، أو `None`.', 'Write `verdict(losses, expected, promise, day, days)`. `losses` is a dictionary from a reason to how many failed, and `expected` is how many tries we expect in the whole time. The budget is `round(expected * (100 - promise) / 100)`. Give `(word, left, first)`: the word is `"stop"` if it is used up (all of it or more), `"repair"` if the share that is spent is larger than the share of days that have passed, or `"publish"`. `left` is what is left (never below zero). `first` is the largest reason (the first in the alphabet if they are equal), or `None`.'),
      `def verdict(losses, expected, promise, day, days):
    budget = expected * (100 - promise) / 100
    spent = sum(losses.values())
    return ("publish" if spent < budget else "stop"), budget - spent, max(losses)`,
      { test: `got = verdict({"bank": 96, "camel": 141, "other": 22}, 60_000, 99.5, 15, 30)
assert got == ("repair", 41, "camel"), got
assert verdict({"bank": 96}, 60_000, 99.5, 15, 30) == ("publish", 204, "bank")
assert verdict({"b": 150, "a": 150}, 60_000, 99.5, 30, 30) == ("stop", 0, "a")
assert verdict({"a": 500}, 60_000, 99.5, 2, 30) == ("stop", 0, "a"), "never below zero"
assert verdict({"a": 150}, 60_000, 99.5, 15, 30)[0] == "publish", "exactly as fast as the days"
assert verdict({}, 60_000, 99.9, 1, 30) == ("publish", 60, None)` },
      [B('أكبر سبب: `min(losses, key=lambda name: (-losses[name], name))`.', 'The largest reason: `min(losses, key=lambda name: (-losses[name], name))`.'), B('قارن `spent * days` مع `budget * day`، بلا قسمة.', 'Compare `spent * days` with `budget * day`, without dividing.')],
      `def verdict(losses, expected, promise, day, days):
    budget = round(expected * (100 - promise) / 100)
    spent = sum(losses.values())
    first = min(losses, key=lambda name: (-losses[name], name)) if losses else None
    if spent >= budget:
        word = "stop"
    else:
        word = "repair" if spent * days > budget * day else "publish"
    return word, max(0, budget - spent), first`),
    D(B('اكتب `rings(looks, now, promise, limit=14.4, fewest=5)`. ‏`looks` ثلاثيات `(minute, all, bad)` مرتبة لعدّادين لا يعودان إلى الصفر. السرعة في نافذة = نسبة الفاشل فيها ÷ المسموح (`1 - promise / 100`)، وتُحسب بين أول قراءة وآخر قراءة من `now - window` إلى `now`. أعط `True` إن زادت السرعة على `limit` في آخر 60 دقيقة **وفي** آخر 5، وفشل في الستين `fewest` على الأقل. وأعط `None` إن كان في آخر 5 دقائق أقل من قراءتين. ونافذة بلا أي طلب سرعتها صفر.', 'Write `rings(looks, now, promise, limit=14.4, fewest=5)`. `looks` has `(minute, all, bad)` in order, for two counters that never go back to zero. The speed in a window is the share that failed in it, divided by what is allowed (`1 - promise / 100`), worked out between the first and the last look from `now - window` to `now`. Give `True` if the speed is above `limit` in the last 60 minutes **and** in the last 5, and at least `fewest` failed in the sixty. Give `None` if there are fewer than two looks in the last 5 minutes. A window without any request has the speed zero.'),
      `def rings(looks, now, promise, limit=14.4, fewest=5):
    inside = [look for look in looks if look[0] >= now - 60]
    total, bad = inside[-1][1] - inside[0][1], inside[-1][2] - inside[0][2]
    return bad / total / (1 - promise / 100) > limit`,
      { test: `def run(bad_from, bad_to, share, n=100, until=200):
    looks, a, b = [], 0, 0
    for minute in range(until):
        a += n
        b += round(n * share) if bad_from <= minute < bad_to else 0
        looks.append((minute, a, b))
    return looks
bank = run(100, 130, 0.30)
assert rings(bank, 99, 99.5) is False and rings(bank, 105, 99.5) is False, "five minutes are not yet an hour's trouble"
assert rings(bank, 120, 99.5) is True
assert rings(bank, 140, 99.5) is False, "it is over: the last five minutes were well"
few = run(150, 160, 1.0, n=1)
assert rings(few, 153, 99.5) is False and rings(few, 156, 99.5) is True, "three of three at night, and then six"
assert rings(bank, 300, 99.5) is None and rings([], 5, 99.5) is None, "no numbers: this is not “well”"
assert rings(run(0, 0, 0, n=0), 100, 99.5) is False` },
      [B('دالة داخلية `change(window)` تعطي `(total, bad)`، أو `None` إن كانت القراءات أقل من اثنتين.', 'An inner function `change(window)` that gives `(total, bad)`, or `None` if there are fewer than two looks.'), B('لا تأخذ قراءات بعد `now`: الاختبار يسأل عن الماضي.', 'Do not take looks after `now`: the test asks about the past.')],
      `def rings(looks, now, promise, limit=14.4, fewest=5):
    def change(window):
        inside = [look for look in looks if now - window <= look[0] <= now]
        if len(inside) < 2:
            return None
        return inside[-1][1] - inside[0][1], inside[-1][2] - inside[0][2]
    def speed(total, bad):
        return bad / total / (1 - promise / 100) if total else 0
    short = change(5)
    if short is None:
        return None
    long = change(60)
    return speed(*short) > limit and speed(*long) > limit and long[1] >= fewest`),
    D(B('اكتب `judge(errors, requests, usual)` بأربعة أجوبة: `"unknown"` إن كان `errors` أو `requests` هو `None` أو `nan`. ثم `"quiet"` إن كان المعتاد 20 أو أكثر وجاء أقل من 30% منه. ثم `"few"` إن جاء أقل من 20 طلباً وفشل أقل من 3. ثم `"bad"` إن فشل أكثر من 2%، وإلا `"ok"`. و`usual` قد يكون `None`: عندها لا تقل `"quiet"`.', 'Write `judge(errors, requests, usual)` with these answers: `"unknown"` if `errors` or `requests` is `None` or `nan`. Then `"quiet"` if the usual is 20 or more, and less than 30% of it came. Then `"few"` if fewer than 20 requests came, and fewer than 3 failed. Then `"bad"` if more than 2% failed, else `"ok"`. `usual` may be `None`: then do not say `"quiet"`.'),
      `def judge(errors, requests, usual):
    if not requests:
        return "ok"
    return "bad" if errors / requests > 0.02 else "ok"`,
      { test: `nan = float("nan")
assert [judge(3, 900, 880), judge(250, 880, 880), judge(0, 0, 880), judge(0, 263, 880), judge(0, 264, 880)] == ["ok", "bad", "quiet", "quiet", "ok"]
assert [judge(None, 5, 8), judge(0, None, 880), judge(nan, 900, 880), judge(0, nan, 880)] == ["unknown"] * 4, "no number is no good news"
assert [judge(1, 6, 8), judge(3, 6, 8), judge(0, 0, 8)] == ["few", "bad", "few"]
assert [judge(18, 900, None), judge(19, 900, None), judge(0, 0, None)] == ["ok", "bad", "few"]
assert judge(200, 200, 880) == "quiet", "few came: this is the first thing to say"` },
      [B('‏`math.isnan(x)` لا تقبل `None`: افحص `None` أولاً.', '`math.isnan(x)` does not take `None`: check for `None` first.'), B('‏`nan != nan` صواب، وهي طريقة قصيرة للفحص.', '`nan != nan` is true, and it is a short way to check.')],
      `import math

def judge(errors, requests, usual):
    if any(value is None or math.isnan(value) for value in (errors, requests)):
        return "unknown"
    if usual is not None and usual >= 20 and requests < usual * 0.3:
        return "quiet"
    if requests < 20 and errors < 3:
        return "few"
    return "bad" if errors / requests > 0.02 else "ok"`),
    D(B('اكتب `days_left(free, most=7)`. ‏`free` الفارغ كل مساء. استعمل آخر `most` قراءات فقط، ولا ترجع إلى ما قبل **آخر تنظيف** (آخر مرة زاد فيها الفارغ عن اليوم السابق: تبدأ من ذلك اليوم نفسه). إن بقي أقل من 3 قراءات فأعط `None` (لا أعرف بعد). وإن لم ينقص فأعط `float("inf")`. وإلا أعط الأيام حتى يصير صفراً، مقربة إلى أسفل، بالميل من `linear_regression`.', 'Write `days_left(free, most=7)`. `free` is what is free each evening. Use only the last `most` numbers, and do not go back beyond **the last clean-up** (the last time that there was more than on the day before: begin with this day itself). If fewer than 3 are left, give `None` (we do not know yet). If it does not shrink, give `float("inf")`. Else give the days until it is zero, rounded down, with the slope from `linear_regression`.'),
      `from statistics import linear_regression

def days_left(free, most=7):
    slope, _ = linear_regression(range(len(free)), free)
    return int(free[-1] / -slope)`,
      { test: `assert days_left([100, 90, 80, 70]) == 7
assert days_left([500 - i for i in range(50)] + [440 - 20 * i for i in range(7)]) == 16, "the old months do not count"
assert days_left([100, 80, 60, 200, 180, 160]) == 8, "begin at the clean-up"
assert days_left([100, 80, 60, 200, 180]) is None, "two evenings are too few"
assert days_left([50, 50, 50, 50]) == float("inf") and days_left([5, 4]) is None and days_left([]) is None
assert days_left([30, 20, 10, 0]) == 0
assert days_left([90, 80, 70, 69, 68, 67], most=3) == 67` },
      [B('ابحث عن آخر `i` فيه `free[i] > free[i - 1]`، ثم `free[i:]`، ثم `[-most:]`.', 'Look for the last `i` with `free[i] > free[i - 1]`, then take `free[i:]`, and then `[-most:]`.'), B('‏`slope >= 0` تعني أنه لا ينقص.', '`slope >= 0` means that it does not shrink.')],
      `from statistics import linear_regression

def days_left(free, most=7):
    start = max((i for i in range(1, len(free)) if free[i] > free[i - 1]), default=0)
    recent = free[start:][-most:]
    if len(recent) < 3:
        return None
    slope, _ = linear_regression(range(len(recent)), recent)
    return float("inf") if slope >= 0 else int(recent[-1] / -slope + 1e-9)`),
    D(B('اكتب `strangers(log, window=600, names=10)`. ‏`log` رباعيات `(second, name, address, ok)` **غير مرتبة**. أعط قاموساً مرتباً من العنوان إلى أكبر عدد من الأسماء **المختلفة** التي فشل دخولها منه خلال أي `window` ثانية متتالية (الفرق بين أول وآخر محاولة `window` أو أقل)، فقط حين يصل العدد إلى `names`.', 'Write `strangers(log, window=600, names=10)`. `log` has `(second, name, address, ok)`, **in no order**. Give an ordered dictionary from the address to the largest number of **different** names whose login failed from there within any `window` seconds in a row (between the first and the last try there are `window` seconds or less), only if the number reaches `names`.'),
      `def strangers(log, window=600, names=10):
    seen = {}
    for second, name, address, ok in log:
        if not ok:
            seen.setdefault((address, second // window), set()).add(name)
    return {address: len(who) for (address, _), who in seen.items() if len(who) >= names}`,
      { test: `spray = [(595 + n, f"user{n}", "bad", False) for n in range(12)]
home = [(n * 5, "reem", "home", False) for n in range(50)]
office = [(n * 400, f"staff{n}", "office", False) for n in range(20)]
good = [(n, f"guest{n}", "cafe", True) for n in range(40)]
import random
log = spray + home + office + good
random.Random(1).shuffle(log)
assert strangers(log) == {"bad": 12}, strangers(log)
assert strangers([(0, "a", "x", False), (600, "b", "x", False)], names=2) == {"x": 2}
assert strangers([(0, "a", "x", False), (601, "b", "x", False)], names=2) == {}
assert list(strangers([(0, "a", "z", False), (1, "b", "z", False), (0, "a", "c", False), (1, "b", "c", False)], names=2)) == ["c", "z"]
assert strangers([]) == {}` },
      [B('سلال ثابتة من عشر دقائق تقسم الهجوم نصفين. لكل محاولة انظر إلى ما بعدها خلال النافذة.', 'Fixed boxes of ten minutes cut the attack in two. For each try look at what comes after it within the window.'), B('لكل عنوان قائمة مرتبة، و`max(len({...}) for ...)`.', 'For each address keep an ordered list, and take `max(len({...}) for ...)`.')],
      `def strangers(log, window=600, names=10):
    tries = {}
    for second, name, address, ok in sorted(log):
        if not ok:
            tries.setdefault(address, []).append((second, name))
    answer = {}
    for address, mine in sorted(tries.items()):
        most = max(len({name for second, name in mine if start <= second <= start + window}) for start, _ in mine)
        if most >= names:
            answer[address] = most
    return answer`)
  ],
  code: [
    C(B('`bell.py`: نافذتان، وثلاثة أجوبة، ورسالة واحدة بدل أربعين', '`bell.py`: two windows, three answers, and one message in place of forty'), `"""bell.py: when does somebody have to get up? Two windows, three answers, and one message and not forty.
It needs nothing but Python. Feed it every minute with two counters: all answers, and the bad ones."""
import json, os
from datetime import datetime, timedelta

PROMISE = 99.5                                    # percent that have to go well, over 30 days
RULES = [  # (how loud, long window, short window, how many times too fast)
    ("page",   timedelta(hours=1), timedelta(minutes=5),  14.4),      # 2% of the month in an hour: somebody gets up
    ("page",   timedelta(hours=6), timedelta(minutes=30), 6),         # 5% in six hours
    ("ticket", timedelta(days=3),  timedelta(hours=6),    1)]         # slow: tomorrow, in the daytime
FEWEST_BAD = 5                                    # at night three orders come: one that fails is no fire
OLDEST = timedelta(minutes=5)                     # numbers older than this: we know nothing
QUIET = timedelta(minutes=15)                     # so long it must be well before we say “over”
AGAIN = {"page": timedelta(hours=4), "unknown": timedelta(hours=4), "ticket": timedelta(days=1)}      # a reminder
LOUD = ["ok", "ticket", "unknown", "page"]

def added(looks, now, window):
    """(all, bad) in this time, from counters that may begin again at zero."""
    inside = [look for look in looks if now - window <= look[0] <= now]
    total = bad = 0
    for (_, all_1, bad_1), (_, all_2, bad_2) in zip(inside, inside[1:]):
        again = all_2 < all_1
        total += all_2 if again else all_2 - all_1
        bad += bad_2 if again else max(0, bad_2 - bad_1)
    return total, bad

def judge(looks, now, promise=PROMISE):
    """looks: (time, all, bad) in order. Gives (state, why)."""
    if not looks or now - looks[-1][0] > OLDEST:
        return "unknown", f"no numbers since {looks[-1][0]:%H:%M}" if looks else "no numbers at all"
    allowed = 1 - promise / 100
    for loud, long, short, limit in RULES:
        if now - looks[0][0] < short:             # just started: too early to say
            continue
        total, bad = added(looks, now, long)
        total_short, bad_short = added(looks, now, short)
        if bad >= FEWEST_BAD and total_short and bad / total / allowed > limit and bad_short / total_short / allowed > limit:
            return loud, f"{bad} of {total} failed in {long.total_seconds() / 3600:.0f} h, {bad / total:.1%}"
    return "ok", ""

class Bell:
    """Remembers what it has said, in a file, so that a restart does not ring again."""
    def __init__(self, path, send, steps):
        self.path, self.send, self.steps = path, send, steps
        self.open = {}
        if os.path.exists(path):
            with open(path, encoding="utf-8") as file:
                self.open = json.load(file)

    def hear(self, name, state, why, now):
        stamp, old = now.isoformat(timespec="minutes"), self.open.get(name)
        if old is None:
            if state != "ok":
                self.open[name] = {"state": state, "since": stamp, "said": stamp, "calm_since": None}
                self.send(state, f"NEW: {name}. {why}. First steps: {self.steps[name]}")
        elif LOUD.index(state) > LOUD.index(old["state"]):
            old.update(state=state, said=stamp, calm_since=None)
            self.send(state, f"LOUDER: {name}. {why}. First steps: {self.steps[name]}")
        elif state == old["state"]:
            old["calm_since"] = None
            if now - datetime.fromisoformat(old["said"]) >= AGAIN[state]:
                old["said"] = stamp
                self.send(state, f"STILL: {name}, since {old['since']}. {why}")
        else:                                     # calmer than before: wait, and then say so once
            old["calm_since"] = old["calm_since"] or stamp
            if now - datetime.fromisoformat(old["calm_since"]) >= QUIET:
                self.send(old["state"], f"{'OVER' if state == 'ok' else 'CALMER, now a ' + state}: {name}, it began {old['since']}")
                old.update(state=state, said=stamp, calm_since=None)
                if state == "ok":
                    del self.open[name]
        with open(self.path + ".new", "w", encoding="utf-8") as file:
            json.dump(self.open, file)
        os.replace(self.path + ".new", self.path)`, { show: 1 }),
    C(B('`PROMISE.md`: ماذا نعد، وكيف نعدّ، ومن يستيقظ ومتى', '`PROMISE.md`: what we promise, how we count, and who gets up for what'), `# What we promise: orders

**The customer wants:** to press "order", and to know within two seconds that it has worked.

| | |
|---|---|
| What counts as a try | each \`POST /orders\` with a valid cart. Robots and our own tests do not count |
| What is good | the answer is 201 or "the card was refused", and it came in under 2 seconds |
| What is bad | 5xx, no answer, or slower. **Also:** an order that was paid and never got to the warehouse |
| Where we measure | at the door (Caddy), and not in the program: a dead program writes no errors |
| The promise | 99.5% in 30 days. Of 60,000 tries, 300 may be bad |
| Who decided | Huda, on 2027-01-05. We look at it again every three months |

## When it is used up

- **Less than half of it is gone:** we publish as we like.
- **More is gone than days have passed:** first the largest line in the list of losses, then new things.
- **All of it is gone:** only repairs, until the 30 days are good again. Huda can say otherwise, in writing.

## Who gets up, and for what

| Signal | How loud | First steps |
|---|---|---|
| 2% of the month in one hour | phone, day and night | \`runbooks/orders.md\` |
| 5% of the month in six hours | phone, day and night | \`runbooks/orders.md\` |
| 10% in three days | a task for the next working day | look at the list of losses |
| no numbers for 5 minutes | phone, in the daytime | \`runbooks/monitoring.md\` |
| the disk is full in less than 14 days | a task | \`runbooks/disk.md\` |

Each alert that rang and where nobody had to do anything is changed or deleted within a week.`, { show: 1 })
  ],
  words: [
    W('SLO', 'وعد بالأرقام: كم نسبة ما يجب أن ينجح', 'a promise in numbers: which share has to go well', 'Our SLO is 99.5 percent in thirty days.'),
    W('error budget', 'عدد الأخطاء المسموح به في المدة', 'how many errors are allowed in a given time', 'Half of the error budget is gone.'),
    W('burn rate', 'كم مرة أسرع من المسموح نستهلك الميزانية', 'how many times faster than allowed the budget is used up', 'A burn rate of 14 wakes somebody up.'),
    W('on call', 'من يجيب على الهاتف هذا الأسبوع إن تعطل شيء', 'the one who answers the phone this week if something breaks', 'Sami is on call until Sunday.'),
    W('capacity planning', 'حساب متى ينفد شيء قبل أن ينفد', 'working out when something will be used up before it is', 'Capacity planning says that the disk lasts a month.'),
    W('credential stuffing', 'تجربة كلمات مرور مسروقة من موقع آخر', 'trying out passwords that were stolen from another site', 'Credential stuffing uses one try for each name.')
  ],
  read: [
    R('Google SRE workbook: alerting on SLOs', 'https://sre.google/workbook/alerting-on-slos/', 'ست محاولات، من السيئة إلى الجيدة، ولكل منها لماذا لا تكفي. اقرأ الجزء عن الخدمات الصغيرة أيضاً.', 'Six tries, from bad to good, and for each one why it is not enough. Read the part about small services, too.'),
    R('Google SRE workbook: implementing SLOs', 'https://sre.google/workbook/implementing-slos/', 'كيف تختار الرقم الأول دون أن تنتظر الكمال.', 'How to choose the first number without waiting until it is perfect.')
  ],
  challenge: B('اكتب `PROMISE.md` لموقع عندك، واملأ كل سطر. ثم خذ `bell.py` واكتب له شهراً من الأرقام المصنوعة، فيه ستة أشياء: انقطاع كامل، وتسرب بطيء، ودقيقة سيئة، وإعادة تشغيل العدّادات، وساعة بلا أرقام، وليلة بثلاثة طلبات. كم رنة جاءت؟ يجب أن ترن لثلاثة فقط. ثم جرّب عشرة أشهر هادئة ببذور مختلفة: كل رنة فيها تكلفك ثقة هدى.',
        'Write a `PROMISE.md` for a site of yours, and fill in each line. Then take `bell.py` and write a month of made-up numbers for it, with six things in it: a full outage, a slow leak, one bad minute, counters that begin again, an hour without numbers, and a night with three orders. How often did it ring? It should ring for three of them only. Then try ten calm months with other seeds: each ring in them costs you Huda\'s trust.'),
  quiz: [
    T(B('كم طلباً يجوز أن يفشل في الشهر؟ اكتب ما يطبعه الكود.\n\n```python\ntries, promise = 60_000, 99.5\nprint(round(tries * (100 - promise) / 100))\n```', 'How many orders may fail in a month? Write what the code prints.\n\n```python\ntries, promise = 60_000, 99.5\nprint(round(tries * (100 - promise) / 100))\n```'), ['300'], B('هذه هي ميزانية الأخطاء. ما دامت باقية تنشر، وحين تنتهي تصلح فقط.', 'This is the error budget. As long as some of it is left you publish, and when it is gone you only repair.'), {}, `tries, promise = 60_000, 99.5
print(round(tries * (100 - promise) / 100))`),
    Q(B('من يختار رقم الوعد؟', 'Who chooses the number of the promise?'), [
      B('صاحب المتجر نفسه', 'the owner of the shop'),
      B('المبرمج، لأنه يعرف الخادم', 'the programmer, who knows the server'),
      B('شركة الاستضافة في العقد', 'the hosting company, in the contract'),
      B('لا أحد: يجب أن يكون 100%', 'nobody: it has to be 100%')
    ], B('الرقم قرار عن العملاء والمال. ومهمتك أن تقول ماذا يكلف كل «تسعة» جديدة.', 'The number is a decision about customers and money. Your part is to say what each new “nine” costs.')),
    T(B('لم يأتِ أي طلب، فالنسبة `nan`. اكتب ما يطبعه الكود.\n\n```python\nrate = float("nan")          # no requests came\nprint("ALARM" if rate > 0.02 else "ok")\n```', 'No request came, so the rate is `nan`. Write what the code prints.\n\n```python\nrate = float("nan")          # no requests came\nprint("ALARM" if rate > 0.02 else "ok")\n```'), ['ok'], B('كل مقارنة مع `nan` جوابها `False`. لذلك افحص «هل عندي أرقام؟» قبل أن تقارن.', 'Each comparison with `nan` is `False`. So check “do I have numbers?” before you compare.'), {}, `rate = float("nan")          # no requests came
print("ALARM" if rate > 0.02 else "ok")`),
    Q(B('لماذا نافذة قصيرة بجانب الطويلة؟', 'Why is there a short window next to the long one?'), [
      B('ليسكت حين تنتهي المشكلة', 'so that it stops when the trouble is over'),
      B('ليرن قبل أن تبدأ المشكلة', 'so that it rings before the trouble begins'),
      B('لتأخذ الأرقام ذاكرة أقل', 'so that the numbers take less memory'),
      B('ليرن مرتين، فلا ينساه أحد', 'so that it rings twice and nobody forgets it')
    ], B('الطويلة تتذكر ساعة كاملة، فتبقى ترن بعد الإصلاح. والقصيرة تقول: هل ما زال يحدث؟', 'The long one remembers a full hour, so it goes on ringing after the repair. The short one says whether it is still happening.')),
    T(B('يفشل 3% والمسموح نصف بالمئة. كم مرة أسرع؟ اكتب ما يطبعه الكود.\n\n```python\nallowed = 0.005              # half a percent\nfailing = 0.03\nprint(round(failing / allowed))\n```', '3% fail, and half a percent is allowed. How many times faster is this? Write what the code prints.\n\n```python\nallowed = 0.005              # half a percent\nfailing = 0.03\nprint(round(failing / allowed))\n```'), ['6'], B('بهذه السرعة تنتهي ميزانية الشهر في خمسة أيام. يرن بعد ساعات، لا بعد دقائق.', 'At this speed the budget of the month is gone in five days. It rings after hours, and not after minutes.'), {}, `allowed = 0.005              # half a percent
failing = 0.03
print(round(failing / allowed))`),
    Q(B('القرص فيه 56% فارغة، ويمتلئ 9 غيغابايت كل يوم منذ أسبوع. أي تنبيه يفيد؟', '56% of a disk is free, and for a week it has been filling up by 9 GB a day. Which alert helps?'), [
      B('«يمتلئ خلال أيام»', '“it is full in 14 days”'),
      B('«أقل من 10% فارغة»', '“less than 10% is free”'),
      B('«زاد ملف اليوم»', '“there is one more file today”'),
      B('«متوسط السنة تغيّر»', '“the mean of the year has changed”')
    ], B('النسبة ترن قبل أيام قليلة من النهاية. والوقت الباقي يعطيك ما تحتاج إليه للإصلاح.', 'A share rings a few days before the end. The time that is left gives you what you need for the repair.')),
    Q(B('ستون اسماً، وفشل دخول واحد لكل اسم، من عنوان واحد. ماذا ترى لو عددت الفشل لكل اسم؟', 'Sixty names with one failed login each, all from one address. What do you see if you count failures for each name?'), [
      B('لا شيء غريب', 'nothing strange'),
      B('ستين حساباً مقفلاً', 'sixty locked accounts'),
      B('هجوماً على هدى', 'an attack on Huda'),
      B('خطأ في صفحة الدخول', 'a fault in the login page')
    ], B('هكذا تُجرَّب كلمات مرور مسروقة. اسأل أيضاً: كم اسماً مختلفاً من العنوان الواحد؟', 'This is how stolen passwords are tried out. Also ask: how many different names come from one address?')),
    Q(B('رن الهاتف خمس مرات هذا الشهر، ولم يكن هناك ما يُفعل. ماذا تفعل بالقاعدة؟', 'The phone rang five times this month, and there was nothing to do. What do you do with the rule?'), [
      B('تغيّرها هذا الأسبوع', 'change it this week'),
      B('تبقيها، فقد تنفع يوماً', 'keep it, as it may help one day'),
      B('ترسلها إلى عدد أكبر من الناس', 'send it to more people'),
      B('تخفض صوت الهاتف في الليل', 'turn the phone down at night')
    ], B('كل رنة بلا عمل تعلّم الناس ألا ينظروا. والمرة السادسة ستكون الحقيقية.', 'Each ring without work teaches people not to look. And the sixth time will be the real one.')),
    O(B('دخل أحدهم بحساب هدى من مكان جديد بعد 25 محاولة فاشلة. رتّب:', 'Somebody came in with Huda\'s account from a new place, after 25 failed tries. Put in order what you do.'), [
      B('تتصل بهدى بالهاتف', 'call Huda by phone'),
      B('تُنهي كل الجلسات المفتوحة للحساب', 'end all open sessions of the account'),
      B('تغيّر هدى كلمة المرور من جهاز آخر', 'Huda changes the password on another device'),
      B('تقرأ ماذا فعل الحساب منذ الدخول', 'read what the account has done since the login'),
      B('تضيف خطوة ثانية للحسابات القوية', 'add a second step for powerful accounts')
    ], B('اسأل أولاً، فقد تكون هدى في سفر. ثم أخرج الموجود، وإلا بقي يعمل بعد تغيير الكلمة.', 'Ask first, as Huda may be on a journey. Then put out whoever is in, or else they go on working after the password has changed.'))
  ]
};
