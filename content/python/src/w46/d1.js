// Python week 46, day 1 — what runs, and who pays: a server, a container that goes to zero, a function; the first visitor who waits; how many copies the database can bear; what is lost after the answer; and paying for what a question reads.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. Prices and limits were read on that day at the sites of Google Cloud (Cloud Run, BigQuery) and AWS (Lambda): cheapest regions, without discounts. Nothing was rented, and no account is needed for this week. bill.py was tried with an invented log of 350,000 requests.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ماذا يعمل، ومن يدفع', 'What runs, and who pays'),
  goal: B('تختار بين خادم وحاوية تنزل إلى الصفر ودالة بالحساب، وتعرف من ينتظر البداية الباردة، وتضع حداً للنسخ يحمي قاعدة البيانات والفاتورة، ولا تترك عملاً بعد الجواب، وتقرأ سعر سؤال قبل أن تسأله.',
        'You choose between a server, a container that goes to zero and a function by calculating, know who waits for a cold start, set a limit for the copies that protects the database and the bill, leave no work for after the answer, and read the price of a question before you ask it.'),
  learn: [
    L(B('أربع طرق لاستئجار حاسوب', 'Four ways to rent a computer'),
      B('مكتب المرتجعات يعمل على خادم صغير: ستة دولارات في الشهر، ليلاً ونهاراً، جاء أحد أو لم يأتِ. سأل سامي: «لماذا لا نضعه في السحابة؟» والسؤال الصحيح هو: **من يعتني بماذا، ومتى ندفع؟**\n\n| | من يحدّث النظام؟ | ماذا تدفع حين لا يأتي أحد؟ | أطول عمل |\n|---|---|---|---|\n| **خادم** لك (الأسبوع 24) | أنت | الشهر كله | بلا حد |\n| **حاوية تنزل إلى الصفر** | هم النظام، وأنت الصورة | لا شيء | ساعة لكل طلب |\n| **دالة** (function) | هم، إلا كودك ومكتباتك | لا شيء | نحو نصف ساعة |\n| **خدمة جاهزة**: قاعدة بيانات، ملفات، بريد | هم | بحسب الخدمة | لا يهمك |\n\nالحاوية هي صورة الأسبوع 45 نفسها. والدالة ملف فيه `def handler(event, context)` تناديه السحابة حين يحدث شيء. اسم الاثنتين **بلا خادم** (serverless): الخادم موجود، لكنه ليس شأنك.\n\n**احسب، ولا تخمّن.** يضع المثال أربعة أحمال أمام ثلاث طرق، بأسعار 1 يناير 2027:\n\n- مكتب المرتجعات والمتجر كله اليوم: **لا شيء تقريباً**، لأن في كل شهر قدراً مجانياً.\n- عامل مشغول 14 ساعة في اليوم: الخادم **أرخص خمس مرات**، والدالة لا تقبله أصلاً.\n- المتجر بعد عشر سنوات: السحابة أغلى من خادم صغير، لكن خادماً صغيراً واحداً قد لا يكفيه.\n\nوالقاعدة: **عمل متقطع وقصير يناسبه الصفر، وعمل طويل ومتواصل يناسبه خادم.**\n\n**ولماذا الحاوية أرخص من الدالة في السطر الثالث؟** نسخة الحاوية تجيب عن عدة طلبات معاً وتدفع ثانية واحدة. ونسخة الدالة المعتادة تأخذ طلباً واحداً.',
        'The returns desk runs on a small server: six dollars a month, day and night, whether anybody comes or not. Sami asked: “Why don\'t we put it into the cloud?” The right question is: **who takes care of what, and when do we pay?**\n\n| | Who updates the system? | What do you pay when nobody comes? | Longest work |\n|---|---|---|---|\n| **A server** of your own (week 24) | you | the whole month | no limit |\n| **A container that goes to zero** | they the system, you the image | nothing | an hour for each request |\n| **A function** | they, except for your code and libraries | nothing | about half an hour |\n| **A ready service**: database, files, mail | they | depends on the service | not your concern |\n\nThe container is the very image of week 45. A function is a file with a `def handler(event, context)`, which the cloud calls when something happens. Both are called **serverless**: there is a server, but it is not your business.\n\n**Calculate, and do not guess.** The example puts four loads next to three ways, with the prices of 1 January 2027:\n\n- The returns desk and the whole shop of today: **next to nothing**, as a part of each month is free.\n- A worker that is busy 14 hours a day: a server is **five times cheaper**, and a function does not take it at all.\n- The shop in ten years: the cloud costs more than a small server, but a single small server may not be enough then.\n\nAnd the rule: **work that is short and comes now and then suits the zero, and long steady work suits a server.**\n\n**Why is the container cheaper than the function in the third line?** One copy of a container answers several requests at once, and pays for one second. A copy of a usual function takes one request.'),
      `# prices in dollars, as they stood on 1 January 2027 in the cheapest regions. Look at them again before you decide
SERVER = 6.00                                   # a small server of your own, for a month

def container(requests, seconds, together=1):
    """1 processor and half a GB of memory. You pay while it answers; \`together\`: how many it answers at once, on average."""
    busy = requests * seconds / together
    cpu = max(0, busy - 180_000) * 0.000024
    memory = max(0, busy * 0.5 - 360_000) * 0.0000025
    return cpu + memory + max(0, requests - 2_000_000) / 1e6 * 0.40

def function(requests, seconds):
    """Half a GB of memory. Each copy answers one request at a time."""
    return max(0, requests * seconds * 0.5 - 400_000) * 0.0000166667 + max(0, requests - 1_000_000) / 1e6 * 0.20

HOUR = 3600
LOADS = {
    "returns desk, 300 a day": (9_000, 0.4, 1),
    "the shop, 50,000 a day": (1_500_000, 0.2, 2),
    "the shop in ten years": (30_000_000, 0.2, 8),
    "a worker, busy 14 hours a day": (14 * 30, HOUR, 1),
}
print(f"{'dollars for a month':32}{'server':>8}{'container':>11}{'function':>10}")
for name, (requests, seconds, together) in LOADS.items():
    fits = seconds <= 30 * 60                   # a usual function may run for half an hour at most
    third = f"{function(requests, seconds):10.2f}" if fits else "  too long"
    print(f"{name:32}{SERVER:8.2f}{container(requests, seconds, together):11.2f}{third}")`,
      B('«السحابة أرخص دائماً» أو «أغلى دائماً». كلتاهما جملة بلا حمل. اكتب أولاً: كم طلباً، وكم ثانية، وكم منها معاً.', '“The cloud is always cheaper”, or “always more expensive”. Both are sentences without a load. First write down: how many requests, how many seconds, and how many at once.'), { run: 1 }),
    L(B('الزائر الأول ينتظر', 'The first visitor waits'),
      B('ما ينزل إلى الصفر يجب أن يبدأ من الصفر. حين لا توجد نسخة، يصل الطلب وينتظر حتى تُجلب الصورة، ويبدأ Python، ويستورد المكتبات، ويجيب. اسم هذا **بداية باردة** (cold start)، وطولها من أقل من ثانية إلى بضع ثوانٍ، وأكثرها وقت برنامجك أنت.\n\nوبعد الجواب تبقى النسخة **دافئة** مدة، ربع ساعة على الأكثر في Cloud Run. ومن يأتي فيها لا ينتظر.\n\n**من ينتظر إذن؟** انظر إلى المثال: العملاء يأتون بالصدفة، لا بانتظام.\n\n- زائر واحد في الساعة: **أربعة من كل خمسة ينتظرون**.\n- اثنا عشر في الساعة: واحد من كل عشرين.\n- ستون في الساعة: لا أحد تقريباً.\n\nفالمتجر الصغير الهادئ هو من يشعر بها، لا المتجر المزدحم. وكذلك كل ذروة مفاجئة: نسخة واحدة لا تكفي، فتبدأ ثانية باردة.\n\n**ثلاثة علاجات، بهذا الترتيب:**\n\n1. **ابدأ أسرع.** صورة أصغر، ومكتبات أقل. واستورد الثقيلة داخل الدالة التي تحتاجها. غداً نقيس هذا.\n2. **لا تجعل إنساناً ينتظر.** من يرسل إشعاراً آلياً لا يضره أن ينتظر أربع ثوانٍ.\n3. **ادفع لنسخة تنتظر**، والإعداد اسمه `min-instances`. في المثال نحو 10 دولارات في الشهر، 36 ريالاً. وهذا أكثر من الخادم الصغير! فإن احتجت إليها دائماً فاسأل من جديد: هل الصفر هو ما تريده؟',
        'What goes down to zero has to start from zero. When there is no copy, a request arrives, and waits until the image is fetched, Python starts, the libraries are imported, and your program answers. This is called a **cold start**. It takes from less than a second to a few seconds, and most of that is the time of your own program.\n\nAfter the answer the copy stays **warm** for a while: at Cloud Run a quarter of an hour at most. Whoever comes in that time does not wait.\n\n**So who waits?** Look at the example: customers come by chance, and not at regular times.\n\n- One visitor an hour: **four of five have to wait**.\n- Twelve an hour: one of twenty.\n- Sixty an hour: hardly anybody.\n\nSo it is the small quiet shop that feels it, and not the busy one. And so does each sudden rush: one copy is not enough, and the second one starts cold.\n\n**Three cures, in this order:**\n\n1. **Start faster.** A smaller image, and fewer libraries. Import the heavy ones inside of the function that needs them. We measure this tomorrow.\n2. **Do not let a person wait.** A machine that sends you a message does not mind four seconds.\n3. **Pay for a copy that waits.** The setting is called `min-instances`. In the example it is about 10 dollars a month, or 36 SAR. That is more than the small server! If you always need it, ask again whether zero is what you want.'),
      `import random

START, IDLE = 4.0, 15 * 60              # seconds: until a new copy answers, and until a copy without work is taken away

def day(per_hour, keep_one=False, seed=46):
    """Visitors come by chance. How many of them have to wait for a copy to start?"""
    chance, now, warm_until, came, waited = random.Random(seed), 0, 0, 0, 0
    while True:
        now += chance.expovariate(per_hour / 3600)
        if now > 24 * 3600:
            return came, waited
        came += 1
        if now > warm_until and not keep_one:
            waited += 1
        warm_until = now + IDLE

print(f"{'visitors in an hour':>20}{'in a day':>10}{'had to wait':>13}")
for per_hour in (1, 4, 12, 60):
    came, waited = day(per_hour)
    print(f"{per_hour:20}{came:10}{waited:8} ={waited / came:4.0%}")

month = 30 * 24 * 3600
one_idle = month * 0.0000025 + month * 0.5 * 0.0000025        # a processor and half a GB, waiting
print(f"\\none copy that always waits costs about {one_idle:.2f} dollars a month = {one_idle * 3.75:.0f} SAR, and then nobody waits")`,
      B('تجرب الصفحة بعد النشر مرتين، والثانية سريعة، فتكتب «تعمل بسرعة». أنت دفّأتها بنفسك. انتظر عشرين دقيقة، ثم قس الأولى.', 'You try the page twice after a release, the second time is fast, and you write “it is quick”. You have warmed it up yourself. Wait for twenty minutes, and then measure the first one.'), { run: 1 }),
    L(B('كم نسخة يحتمل المتجر؟', 'How many copies can the shop bear?'),
      B('«تتوسع السحابة وحدها.» هذا صحيح، وهو مشكلة أيضاً: **قاعدة بياناتك لا تتوسع معها.**\n\nعدد النسخ حساب من ثلاثة أرقام:\n\n```\nopen at once = requests per second × seconds for each one\ncopies       = open at once / how many one copy takes\n```\n\n- **ثلاثمئة طلب في الثانية وربع ثانية لكل طلب:** 75 مفتوحة معاً. تكفي أربع نسخ، إن كانت كل نسخة تأخذ عشرين.\n- **قاعدة البيانات بطيئة، والطلب يحتاج إلى ثانيتين:** 600 مفتوحة، و30 نسخة، و150 اتصالاً. القاعدة تقبل 90. فتصير أبطأ، فتزيد النسخ، فتصير أبطأ.\n\nهذا أسوأ ما يحدث في مساء مزدحم: التوسع يضغط على الشيء الوحيد الذي تعطل.\n\n**لذلك إعدادان لا تنشر بدونهما:**\n\n| الإعداد | ماذا يحدّد | من أين الرقم؟ |\n|---|---|---|\n| `concurrency` | كم طلباً تأخذ النسخة معاً | اختبار حمل صغير (الأسبوع 41) |\n| `max-instances` | كم نسخة على الأكثر | اتصالات القاعدة ÷ اتصالات كل نسخة |\n\nوالحد يحمي شيئاً ثانياً: **المال**. من يرسل إليك مليون طلب في ليلة يدفع بك أنت. مع حد 18 نسخة تعرف أسوأ ليلة قبل أن تأتي.\n\nومن يصل بعد الحد؟ ينتظر لحظة في الصف، ثم يسمع `429`. جواب «لا» سريع خير من متجر واقف للجميع.',
        '“The cloud grows by itself.” That is true, and it is a problem as well: **your database does not grow with it.**\n\nThe number of copies comes from three other numbers:\n\n```\nopen at once = requests per second × seconds for each one\ncopies       = open at once / how many one copy takes\n```\n\n- **Three hundred requests a second, a quarter of a second each:** 75 are open at once. Four copies are enough, if each takes twenty.\n- **The database is slow, and a request takes two seconds:** 600 are open, in 30 copies, with 150 connections. The database takes 90. So it gets slower, so there are more copies, so it gets slower.\n\nNothing worse happens on a busy evening: the growing puts weight on the one thing that is in trouble.\n\n**So there are two settings without which you do not release:**\n\n| The setting | What it limits | Where does the number come from? |\n|---|---|---|\n| `concurrency` | how many requests a copy takes at once | a small load test (week 41) |\n| `max-instances` | how many copies there are at most | connections of the database ÷ connections of each copy |\n\nAnd the limit protects something else: **your money**. Whoever sends you a million requests in a night lets you pay. With a limit of 18 copies you know the worst night before it comes.\n\nAnd who comes after the limit? They wait for a moment in the line, and then hear `429`. A quick no is better than a shop that stands still for all.'),
      `from math import ceil

ALLOWED = 90                                    # connections that the database takes, after the ones for us

def copies(per_second, seconds, each):
    """So many requests are open at the same time; each copy takes \`each\` of them."""
    return max(1, ceil(per_second * seconds / each))

print("each copy keeps 5 connections to the database\\n")
print(f"{'':24}{'open at once':>13}{'copies':>8}{'connections':>13}")
for name, per_second, seconds, each in (("a usual evening", 20, 0.25, 20), ("the offer at eight", 300, 0.25, 20), ("the database is slow", 300, 2.0, 20), ("one request per copy", 300, 0.25, 1)):
    n = copies(per_second, seconds, each)
    print(f"{name:24}{per_second * seconds:13.0f}{n:8}{n * 5:13}{'   TOO MANY' if n * 5 > ALLOWED else ''}")

most = ALLOWED // 5
print(f"\\nso the limit is {most} copies, and they take {most * 20} requests at once. The others wait a moment, or hear 429")`,
      B('تركت `max-instances` كما هو لأن الموقع صغير، وهو عند Cloud Run مئة نسخة. ثم أخطأت صفحة وصارت تسأل كل ثانية بدل كل دقيقة، من 400 متصفح. لم يتعطل شيء، ووصلت الفاتورة في آخر الشهر.', 'You left `max-instances` as it was, as the site is small. At Cloud Run that means a hundred copies. Then a page had a mistake and asked each second in place of each minute, from 400 browsers. Nothing broke, and the bill came at the end of the month.'), { run: 1 }),
    L(B('ما بعد الجواب لا يحدث', 'What comes after the answer does not happen'),
      B('على خادمك يعمل البرنامج دائماً. وفي الحاوية التي تدفع لها بالطلب **يأخذ البرنامج المعالج فقط ما دام عنده طلب مفتوح**. يخرج الجواب، فيتجمد كل شيء في منتصف السطر.\n\nوهذا يكسر عادة قديمة: أجب العميل «تم»، ثم أرسل البريد في الخلفية (`BackgroundTasks` في الأسبوع 35).\n\n```\nthe customer hears: ok\nmails sent after an hour: []\nfifteen quiet minutes, the copy is taken away, and lost is: [\'mail for order 1042\']\n```\n\nالأغرب أن هذا **يعمل أحياناً**: إذا جاء طلب آخر بعد ثانية، يتحرك العمل المجمّد معه. فيعمل مع التجربة، ويعمل مع الزحام، ويضيع في الليل.\n\n**أين يذهب العمل إذن؟**\n\n| العمل | مكانه |\n|---|---|\n| ثانية أو اثنتان، والعميل يحتاج إلى النتيجة | قبل الجواب |\n| بعد الجواب | طابور، وعامل يقرأ منه (اليوم الرابع) |\n| كل ليلة في الثالثة | مهمة (job) تبدأ وتعمل وتنتهي، ولا تجيب أحداً |\n| ساعات | مهمة مقسومة إلى أجزاء (غداً)، أو خادم |\n\n**والوقت له نهاية.** الطلب في Cloud Run خمس دقائق إن لم تغيّر شيئاً، وساعة على الأكثر. والدالة في Lambda ثلاث ثوانٍ إن لم تغيّر شيئاً! من ينقل تقريراً يحتاج إلى أربعين ثانية يرى `Task timed out after 3.00 seconds`، ويبحث عن الخطأ في كوده.',
        'On your own server the program is always running. In a container that you pay for by the request, **the program only has a processor as long as a request is open**. The answer goes out, and everything freezes in the middle of the line.\n\nThis breaks an old habit: tell the customer “done”, and send the mail in the background (`BackgroundTasks` in week 35).\n\n```\nthe customer hears: ok\nmails sent after an hour: []\nfifteen quiet minutes, the copy is taken away, and lost is: [\'mail for order 1042\']\n```\n\nThe strangest part is that it **works now and then**: if another request comes a second later, the frozen work moves on with it. So it works when you try it, it works when there are many customers, and it gets lost at night.\n\n**Where does the work go, then?**\n\n| The work | Its place |\n|---|---|\n| a second or two, and the customer needs the result | before the answer |\n| after the answer | a queue, and a worker that reads it (day four) |\n| each night at three | a job that starts, works, ends, and answers nobody |\n| hours | a job in parts (tomorrow), or a server |\n\n**And time has an end.** A request at Cloud Run has five minutes if you change nothing, and an hour at most. A function at Lambda has three seconds if you change nothing! Somebody who moves a report of forty seconds there sees `Task timed out after 3.00 seconds`, and looks for the mistake in the code.'),
      `class Copy:
    """A copy only gets a processor while a request is open. Nothing here is real: a list stands for the work."""
    def __init__(self):
        self.open, self.later, self.done = 0, [], []

    def request(self, handler):
        self.open += 1
        answer = handler(self)
        self.open -= 1                          # the answer has gone, and with it the processor
        return answer

    def time_passes(self):
        while self.later and self.open:         # without an open request nobody works
            self.done.append(self.later.pop(0))

    def taken_away(self):
        lost, self.later = self.later, []
        return lost

QUEUE = []

def says_ok_and_works_later(copy):
    copy.later.append("mail for order 1042")    # a background task: works on your computer, and on your own server
    return "ok"

def writes_it_down_first(copy):
    QUEUE.append("mail for order 1043")         # outside of this copy
    return "ok"

copy = Copy()
print("the customer hears:", copy.request(says_ok_and_works_later))
copy.time_passes()
print("mails sent after an hour:", copy.done)
print("fifteen quiet minutes, the copy is taken away, and lost is:", copy.taken_away())
print("\\nthe customer hears:", Copy().request(writes_it_down_first))
print("still there for the next worker:", QUEUE)`,
      B('أرسلت السجل إلى خدمة المراقبة «في الخلفية» أيضاً. فضاعت آخر ثوانٍ قبل كل نوم، وهي الثواني التي فيها الخطأ. اكتب السجل إلى stdout، والسحابة تجمعه.', 'You sent the log to a monitoring service “in the background” as well. So the last seconds before each sleep were lost, and those were the ones with the error. Write the log to stdout, and the cloud collects it.'), { run: 1 }),
    L(B('الدفع بما تقرؤه', 'Paying for what you read'),
      B('حتى الآن تدفع **للوقت**. وهناك خدمات تدفع فيها **لما يُقرأ**، وأشهرها مخازن البيانات الكبيرة مثل BigQuery: قاعدة للتقارير، فيها كل نقرة منذ ثلاث سنوات، ولا خادم تراه.\n\nالسعر 6.25 دولار لكل تيرابايت يقرؤه سؤالك، والتيرابايت الأول في كل شهر مجاني. يبدو هذا لا شيء. ثم كتب أحدهم صفحة لهدى تسأل كل خمس دقائق:\n\n```\n                                     GB each time  dollars a month\nselect * ... limit 10                       79.72         4,197.80\nwhen, amount                                 5.96           308.07\nwhen, amount, cut by day, 7 days             0.04             0.00\n```\n\nالصفحة نفسها، والأرقام نفسها أمام هدى. **4,198 دولاراً أو لا شيء.**\n\n- **‏`limit 10` لا يوفر شيئاً.** الخدمة تقرأ الأعمدة كلها ثم تعطيك عشرة صفوف. أنت تدفع للقراءة، لا للجواب.\n- **‏`select *` يقرأ عمود المتصفح**، وهو أكبر من كل الباقي، ولا أحد يحتاجه.\n- **الجدول المقسوم بالأيام** يقرأ الأيام السبعة التي سألت عنها فقط.\n\nهذه ملفات الأعمدة من الأسبوع 30 (Parquet)، وعلى مقياس آخر.\n\n**ثلاث عادات:** اسأل عن الحجم قبل التشغيل (`--dry_run` لا يكلف شيئاً)، وضع حداً لكل سؤال (`maximum_bytes_billed`)، واحفظ الجواب ساعة بدل أن تسأل كل خمس دقائق.\n\n**وهل تحتاجه؟** أربعمئة مليون صف: نعم. أربعون ألف طلب: لا. لهذا DuckDB وملف Parquet على حاسوبك يكفيان، وهما بلا فاتورة.',
        'So far you pay for **time**. There are services where you pay for **what is read**. The best known are large stores for data such as BigQuery: a database for reports, with each click of three years, and no server that you can see.\n\nThe price is 6.25 dollars for each terabyte that your question reads, and the first one in each month is free. That sounds like nothing. Then somebody wrote a page for Huda that asks every five minutes:\n\n```\n                                     GB each time  dollars a month\nselect * ... limit 10                       79.72         4,197.80\nwhen, amount                                 5.96           308.07\nwhen, amount, cut by day, 7 days             0.04             0.00\n```\n\nThe same page, and the same numbers in front of Huda. **4,198 dollars, or nothing.**\n\n- **`limit 10` saves nothing.** The service reads all the columns and then gives you ten rows. You pay for the reading, and not for the answer.\n- **`select *` reads the column of the browser.** It is larger than all the others, and nobody needs it.\n- **A table that is cut by day** reads only the seven days that you asked for.\n\nThese are the column files of week 30 (Parquet), at another size.\n\n**Three habits:** ask for the size before you run it (`--dry_run` costs nothing), set a limit for each question (`maximum_bytes_billed`), and keep an answer for an hour in place of asking every five minutes.\n\n**And do you need it?** For four hundred million rows, yes. For forty thousand orders, no. For these, DuckDB and a Parquet file on your computer are enough, and they send no bill.'),
      `PER_TIB, FREE = 6.25, 1.0                       # dollars for 2**40 bytes that a question reads, and what is free each month

ROWS = 400_000_000                              # every click in the shop for three years
COLUMNS = {"when": 8, "customer": 8, "page": 40, "address": 30, "browser": 120, "amount": 8}      # bytes for each row

def read(columns, part=1.0):
    """What a question reads: whole columns, and only the days that it asks for if the table is cut by day."""
    return ROWS * part * sum(COLUMNS[c] for c in columns) / 2**40

QUESTIONS = {
    "select * ... limit 10": read(COLUMNS),
    "when, amount": read(["when", "amount"]),
    "when, amount, cut by day, 7 days": read(["when", "amount"], 7 / 1095),
}
TIMES = 30 * 24 * 12                            # a page for Huda that asks again every five minutes
print(f"{'':36}{'GB each time':>13}{'dollars a month':>17}")
for name, size in QUESTIONS.items():
    print(f"{name:36}{size * 1024:13.2f}{max(0, size * TIMES - FREE) * PER_TIB:17,.2f}")`,
      B('جرّبت السؤال مرة فكلّف نصف دولار، فقلت «رخيص». الصفحة تسأله 8,640 مرة في الشهر. اضرب دائماً في عدد المرات.', 'You tried the question once, it cost half a dollar, and you said “cheap”. The page asks it 8,640 times a month. Always multiply by the number of times.'), { run: 1 })
  ],
  practice: [
    P('في `a1.py` أضف حملك أنت: مشروع من مشاريعك، بعدد طلباته وثوانيه. أي طريقة تفوز؟', 'In `a1.py` add a load of your own: one of your projects, with its requests and seconds. Which way wins?', 'على الأغلب كلها قريبة من الصفر. إذن لا يقرر المال، بل من يحدّث النظام ومن يستيقظ ليلاً.', 'Most likely all are close to zero. Then it is not the money that decides, but who updates the system and who gets up at night.'),
    P('في `a2.py` اجعل `IDLE = 5 * 60`. من يتأثر أكثر: المتجر الهادئ أم المزدحم؟', 'In `a2.py` write `IDLE = 5 * 60`. Who feels it more: the quiet shop, or the busy one?', 'من عنده أربعة أو اثنا عشر زائراً في الساعة. ومن عنده ستون لا يلاحظ إلا القليل.', 'The one with four or twelve visitors an hour. The one with sixty hardly notices.'),
    P('في `a3.py` أضف سطراً لطلب يحتاج إلى عشر ثوانٍ لأنه ينادي نموذج لغة، مع 20 في الثانية. كم نسخة؟', 'In `a3.py` add a line for a request that takes ten seconds as it calls a language model, with 20 in a second. How many copies?', '200 مفتوحة معاً، فعشر نسخ. لكن كل نسخة لا تفعل شيئاً سوى الانتظار، فيمكنها أن تأخذ مئة بدل عشرين.', '200 are open at once, so ten copies. But each of them only waits, so it could take a hundred in place of twenty.'),
    P('في `a4.py` اكتب طلباً ثانياً يصل قبل أن تُؤخذ النسخة، ونادِ `time_passes()` داخله. ماذا ترى؟', 'In `a4.py` write a second request that arrives before the copy is taken away, and call `time_passes()` inside of it. What do you see?', 'خرج بريد العميل الأول أثناء طلب العميل الثاني. لهذا يبدو أنه يعمل.', 'The mail of the first customer went out during the request of the second. That is why it seems to work.'),
    P('شغّل `bill.py` على سجل مشروعك: سطر لكل طلب، بوقت البداية وعدد الثواني.', 'Run `bill.py` on the log of your own project: a line for each request, with its start and its seconds.', 'قارن `1 at once` مع `20 at once`. الفرق هو ما توفره النسخة التي تجيب عن عدة طلبات.', 'Compare `1 at once` with `20 at once`. The difference is what a copy saves that answers several requests.'),
    P('اكتب لهدى ثلاثة أسطر: أين يعمل المكتب اليوم، وكم يكلف، وعند أي رقم تعيدون السؤال.', 'Write three lines for Huda: where the desk runs today, what it costs, and at which number you will ask again.', 'السطر الثالث هو الأهم: قرار له رقم نهاية لا يصير عادة.', 'The third line matters most: a decision with a number at which it ends does not turn into a habit.')
  ],
  drills: [
    D(B('اكتب `cheapest(requests, seconds)`. الخادم 6 دولارات. والحاوية: ‏0.000025 دولار لكل ثانية عمل بعد أول 180,000 ثانية. أعط `("container", السعر)` أو `("server", 6.0)`، والسعر مقرّب إلى منزلتين. وعند التساوي خذ الخادم. والطلب الأطول من 3600 ثانية لا يصلح للحاوية.', 'Write `cheapest(requests, seconds)`. The server costs 6 dollars. The container costs 0.000025 dollars for each second of work after the first 180,000. Give `("container", price)` or `("server", 6.0)`, with the price rounded to two places. If both are equal, take the server. A request of more than 3600 seconds is not for a container.'),
      `def cheapest(requests, seconds):
    price = requests * seconds * 0.000025
    return "container", price`,
      { test: `assert cheapest(9000, 0.4) == ("container", 0.0), cheapest(9000, 0.4)
assert cheapest(1_500_000, 0.2) == ("container", 3.0), cheapest(1_500_000, 0.2)
assert cheapest(420, 3600) == ("server", 6.0), cheapest(420, 3600)
assert cheapest(420_000, 1) == ("server", 6.0), "both cost 6"
assert cheapest(10, 3601) == ("server", 6.0), "too long for a container"
assert cheapest(10, 3600) == ("container", 0.0)` },
      [B('اطرح الثواني المجانية أولاً، ولا تنزل تحت الصفر: `max(0, …)`.', 'Take away the free seconds first, and never go below zero: `max(0, …)`.'), B('افحص طول الطلب الواحد قبل السعر.', 'Check how long a single request is before you look at the price.')],
      `def cheapest(requests, seconds):
    price = max(0, requests * seconds - 180_000) * 0.000025
    if seconds > 3600 or price >= 6:
        return "server", 6.0
    return "container", round(price, 2)`),
    D(B('اكتب `waited(times, idle)`. ‏`times` أوقات وصول الطلبات بالثواني، مرتبة، و`idle` كم ثانية تبقى النسخة بعد آخر طلب. أعط عدد من وجدوا الباب بارداً. من يصل في اللحظة `idle` تماماً ما زال محظوظاً.', 'Write `waited(times, idle)`. `times` are the seconds at which requests arrive, in order, and `idle` is how long a copy stays after the last request. Give the number of those who found it cold. Whoever comes exactly at `idle` is still lucky.'),
      `def waited(times, idle):
    cold = 0
    for when in times:
        if when > idle:
            cold += 1
    return cold`,
      { test: `assert waited([], 900) == 0
assert waited([5], 900) == 1, "the very first one always waits"
assert waited([0, 900, 1800], 900) == 1, "each one came just in time"
assert waited([0, 901], 900) == 2
assert waited([0, 10, 2000, 2010, 9000], 900) == 3` },
      [B('احفظ وقت الطلب السابق، وابدأ بـ `None`.', 'Keep the time of the request before, and begin with `None`.'), B('قارن الفرق بين الاثنين، لا الوقت نفسه.', 'Compare the gap between the two, and not the time itself.')],
      `def waited(times, idle):
    cold, before = 0, None
    for when in times:
        if before is None or when - before > idle:
            cold += 1
        before = when
    return cold`),
    D(B('اكتب `limits(allowed, keep, pool, each)`. القاعدة تقبل `allowed` اتصالاً، نترك منها `keep` لنا، وكل نسخة تأخذ `pool`، وتجيب عن `each` طلباً معاً. وفي أثناء النشر تعمل نسختان من كل شيء. أعط `(max_instances, requests_at_once)`. وإن لم يكفِ المكان لنسخة واحدة فارمِ `ValueError`.', 'Write `limits(allowed, keep, pool, each)`. The database takes `allowed` connections, of which we leave `keep` for ourselves. Each copy takes `pool`, and answers `each` requests at once. During a release there is twice as much of everything. Give `(max_instances, requests_at_once)`. If there is no room for a single copy, raise `ValueError`.'),
      `def limits(allowed, keep, pool, each):
    copies = allowed / pool
    return copies, copies * each`,
      { test: `assert limits(100, 10, 5, 20) == (9, 180), limits(100, 10, 5, 20)
assert limits(100, 0, 5, 1) == (10, 10)
assert limits(25, 4, 5, 80) == (2, 160), "there are no half copies"
assert limits(20, 10, 5, 20) == (1, 20)
for bad in ((20, 11, 5, 20), (5, 5, 1, 1)):
    try:
        limits(*bad)
        raise AssertionError(f"{bad}: there is no room, and nobody said so")
    except ValueError:
        pass` },
      [B('اقسم على ضعف `pool`، لأن النسختين القديمة والجديدة تعملان معاً.', 'Divide by twice the `pool`, as the old and the new version run at once.'), B('القسمة `//` تعطي عدداً كاملاً.', 'The division `//` gives a whole number.')],
      `def limits(allowed, keep, pool, each):
    copies = (allowed - keep) // (2 * pool)
    if copies < 1:
        raise ValueError("no room for a single copy")
    return copies, copies * each`),
    D(B('اكتب `where(task)`. ‏`task` قاموس فيه `seconds`، وربما `customer_waits` و`each_night`. أعط `"before the answer"` إذا كان العميل ينتظر النتيجة والعمل خمس ثوانٍ أو أقل، و`"job"` لما يعمل كل ليلة، و`"server"` لما يزيد على 3600 ثانية، و`"queue"` لغير ذلك. الطول يُفحص أولاً.', 'Write `where(task)`. `task` is a dictionary with `seconds`, and perhaps `customer_waits` and `each_night`. Give `"before the answer"` if the customer waits for the result and the work takes five seconds or less, `"job"` for what runs each night, `"server"` for more than 3600 seconds, and `"queue"` for the rest. Look at the length first.'),
      `def where(task):
    if task["customer_waits"]:
        return "before the answer"
    return "background task"`,
      { test: `assert where({"seconds": 1, "customer_waits": True}) == "before the answer"
assert where({"seconds": 5, "customer_waits": True}) == "before the answer"
assert where({"seconds": 40, "customer_waits": True}) == "queue", "nobody looks at a white page for 40 seconds"
assert where({"seconds": 1}) == "queue", "a mail after the answer"
assert where({"seconds": 600, "each_night": True}) == "job"
assert where({"seconds": 9000, "each_night": True}) == "server"
assert where({"seconds": 3600, "customer_waits": False}) == "queue"` },
      [B('‏`task.get("customer_waits")` لا ينكسر حين يغيب المفتاح.', '`task.get("customer_waits")` does not break when the key is missing.'), B('الترتيب: الطول، ثم الليل، ثم العميل، ثم الطابور.', 'The order is: the length, the night, the customer, and then the queue.')],
      `def where(task):
    if task["seconds"] > 3600:
        return "server"
    if task.get("each_night"):
        return "job"
    if task.get("customer_waits") and task["seconds"] <= 5:
        return "before the answer"
    return "queue"`),
    D(B('اكتب `question_cost(sizes, columns, rows, times, days=None)`. ‏`sizes` بايت لكل عمود، و`columns` قائمة الأعمدة أو `["*"]`، و`times` مرات التشغيل في الشهر. و`days` مثل `(7, 1000)`: سبعة أيام من ألف، إن كان الجدول مقسوماً. أعط السعر مقرّباً إلى منزلتين: 6.25 لكل `2**40` بايت، والأول في الشهر مجاني.', 'Write `question_cost(sizes, columns, rows, times, days=None)`. `sizes` are the bytes of each column, `columns` is the list of columns or `["*"]`, and `times` is how often it runs in a month. `days` is for example `(7, 1000)`: seven days of a thousand, if the table is cut by day. Give the price rounded to two places: 6.25 for each `2**40` bytes, and the first one in a month is free.'),
      `def question_cost(sizes, columns, rows, times, days=None):
    width = sum(sizes[name] for name in columns)
    return rows * width * times / 10**12 * 6.25`,
      { test: `S = {"when": 8, "amount": 8, "browser": 240}
T = 2**40
assert question_cost(S, ["when", "amount"], T // 16, 3) == 12.5, question_cost(S, ["when", "amount"], T // 16, 3)
assert question_cost(S, ["*"], T // 256, 11) == 62.5
assert question_cost(S, ["when"], 1000, 10) == 0, "the first one is free"
assert question_cost(S, ["*"], T // 256, 1000, days=(7, 1000)) == 37.5
assert question_cost(S, ["amount"], T // 8, 1) == 0` },
      [B('النجمة تعني `sum(sizes.values())`.', 'The star means `sum(sizes.values())`.'), B('اطرح التيرابايت المجاني بعد الضرب في عدد المرات.', 'Take away the free terabyte after you have multiplied by the number of times.')],
      `def question_cost(sizes, columns, rows, times, days=None):
    names = sizes if columns == ["*"] else columns
    part = days[0] / days[1] if days else 1
    size = rows * part * sum(sizes[name] for name in names) * times / 2**40
    return round(max(0, size - 1) * 6.25, 2)`)
  ],
  code: [
    C(B('`bill.py`: كم يكلف شهر من سجلك أنت؟ (بلا مكتبات)', '`bill.py`: what would a month of your own log cost? (no libraries)'), `"""bill.py: what would a month cost if your program ran in copies that go to zero? It reads your own log, and guesses nothing.

    uv run python bill.py requests.csv --each 20 --memory 0.5

requests.csv has a line for each request: start,seconds (the start as 2026-12-20T18:04:11.250).
"""
import argparse
import csv
from datetime import datetime
from math import ceil

CPU, MEMORY, REQUEST = 0.000024, 0.0000025, 0.40 / 1e6          # dollars. Seen on 1 January 2027: look again
FREE_CPU, FREE_MEMORY, FREE_REQUESTS = 180_000, 360_000, 2_000_000


def copy_seconds(rows, each):
    """So many seconds were copies busy, and so many copies at the busiest moment. \`each\`: requests that one copy takes at once."""
    steps = sorted([(start, 1) for start, _ in rows] + [(start + seconds, -1) for start, seconds in rows])
    total = most = count = 0
    before = steps[0][0]
    for when, change in steps:
        copies = ceil(count / each)
        total += copies * (when - before)
        most, before, count = max(most, copies), when, count + change
    return total, most


def month(rows, each=20, memory=0.5, cpu=1):
    days = max(1, (max(start for start, _ in rows) - min(start for start, _ in rows)) / 86_400)
    seconds, most = copy_seconds(rows, each)
    seconds, requests = seconds * 30 / days, len(rows) * 30 / days
    dollars = (max(0, seconds * cpu - FREE_CPU) * CPU + max(0, seconds * memory - FREE_MEMORY) * MEMORY
               + max(0, requests - FREE_REQUESTS) * REQUEST)
    return {"requests": round(requests), "busy hours": round(seconds / 3600, 1), "most copies": most, "dollars": round(dollars, 2)}


def main():
    ask = argparse.ArgumentParser()
    ask.add_argument("log")
    ask.add_argument("--each", type=int, default=20)
    ask.add_argument("--memory", type=float, default=0.5)
    args = ask.parse_args()
    with open(args.log, encoding="utf-8", newline="") as file:
        rows = [(datetime.fromisoformat(row["start"]).timestamp(), float(row["seconds"])) for row in csv.DictReader(file)]
    for each in sorted({1, args.each}):
        print(f"{each} at once in a copy:", month(rows, each, args.memory))


if __name__ == "__main__":
    main()`, { show: 1 })
  ],
  words: [
    W('serverless', 'خادم موجود، لكن العناية به ليست شأنك، وتدفع للاستعمال', 'there is a server, but caring for it is not your business, and you pay for the use', 'The returns desk is serverless, so nobody updates Linux.'),
    W('scale to zero', 'لا نسخة تعمل حين لا يأتي أحد', 'no copy runs while nobody comes', 'At night the desk scales to zero and costs nothing.'),
    W('cold start', 'انتظار الطلب الأول حتى تبدأ نسخة', 'the wait of the first request until a copy has started', 'The cold start takes three seconds, mostly our imports.'),
    W('max instances', 'أكثر عدد من النسخ تسمح به', 'the largest number of copies that you allow', 'We set max instances to 9 because of the database.'),
    W('free tier', 'قدر مجاني من الخدمة، كل شهر عادةً', 'a part of a service that costs nothing, mostly each month', 'The whole desk fits into the free tier.'),
    W('spike', 'زيادة كبيرة ومفاجئة في الطلبات', 'a large and sudden rise in the number of requests', 'The offer at eight was a spike of 300 requests a second.')
  ],
  read: [
    R('Cloud Run pricing', 'https://cloud.google.com/run/pricing', 'ابحث عن منطقتك، وقارن سعرها بالأرخص، ثم صحّح الأرقام في `bill.py`.', 'Look for your region, compare it with the cheapest one, and then correct the numbers in `bill.py`.'),
    R('AWS Lambda quotas', 'https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html', 'اقرأ الجدول كله مرة: الذاكرة والوقت وحجم الطلب. ضع خطاً تحت ما يمس مشروعك.', 'Read the whole table once: memory, time, and the size of a request. Mark what touches your project.')
  ],
  challenge: B('خذ مشروعاً من مشاريعك واكتب له صفحة قرار: الحمل بثلاثة أرقام (كم طلباً، وكم ثانية، وكم معاً)، وسعر الشهر بالطرق الثلاث من `bill.py`، وما الذي ينكسر إن نزل إلى الصفر (عمل في الخلفية؟ ملف على القرص؟ جدول زمني داخل البرنامج؟). ثم قرار واحد، ورقم تعيد عنده السؤال. لا تحتاج إلى حساب في أي سحابة.',
        'Take one of your projects, and write a page with a decision: the load in three numbers (how many requests, how many seconds, how many at once), the price of a month in the three ways from `bill.py`, and what breaks if it goes down to zero (work in the background? a file on the disk? a timetable inside of the program?). Then one decision, and a number at which you ask again. You need no account in any cloud.'),
  quiz: [
    Q(B('أي عمل يناسبه خادم أكثر من حاوية تنزل إلى الصفر؟', 'Which work suits a server better than a container that goes to zero?'), [
      B('عامل يعمل 14 ساعة كل يوم', 'a worker that is busy 14 hours a day'),
      B('صفحة يزورها ثلاثون شخصاً في اليوم', 'a page with thirty visitors a day'),
      B('إشعار من شركة التوصيل كل بضع ساعات', 'a message from the courier every few hours'),
      B('تقرير من دقيقتين في آخر كل شهر', 'a report of two minutes at the end of each month')
    ], B('الصفر يوفر حين يكون الهدوء كثيراً. ومن يعمل طوال اليوم يدفع ثمن كل ثانية، والثانية هنا أغلى.', 'Zero saves money where there is a lot of quiet. Work that goes on all day pays for each second, and a second costs more here.')),
    T(B('كم زائراً ينتظر بداية باردة؟ اكتب ما يطبعه الكود.\n\n```python\ntimes = [0, 600, 3000, 3100]       # seconds at which visitors come\nidle = 900\nprint(1 + sum(b - a > idle for a, b in zip(times, times[1:])))\n```', 'How many visitors wait for a cold start? Write what the code prints.\n\n```python\ntimes = [0, 600, 3000, 3100]       # seconds at which visitors come\nidle = 900\nprint(1 + sum(b - a > idle for a, b in zip(times, times[1:])))\n```'), ['2'], B('الأول دائماً، ومن جاء بعد أربعين دقيقة من الصمت. والآخران وجدا نسخة دافئة.', 'The first one always, and the one who came after forty minutes of silence. The other two found a warm copy.'), {}, `times = [0, 600, 3000, 3100]       # seconds at which visitors come
idle = 900
print(1 + sum(b - a > idle for a, b in zip(times, times[1:])))`),
    Q(B('الطلب الأول في الصباح يحتاج إلى أربع ثوانٍ، والبقية إلى عُشر ثانية. ما أول ما تفعله؟', 'The first request in the morning takes four seconds, and all others a tenth of one. What do you do first?'), [
      B('أقيس ما يستورده البرنامج عند البدء', 'measure what the program imports at the start'),
      B('أدفع لنسخة تنتظر طوال الشهر', 'pay for a copy that waits the whole month'),
      B('أضيف معالجاً ثانياً لكل نسخة', 'give each copy a second processor'),
      B('أنتقل إلى خادم كبير', 'move to a large server')
    ], B('أكثر البداية الباردة وقت برنامجك. والعلاج المجاني أولاً، ثم اسأل هل يستحق الباقي 36 ريالاً في الشهر.', 'Most of a cold start is the time of your own program. First comes the cure that is free, and then ask if the rest is worth 36 SAR a month.')),
    T(B('كم نسخة نحتاج؟ اكتب ما يطبعه الكود.\n\n```python\nper_second, seconds, each = 100, 0.5, 10\nprint(int(per_second * seconds / each))      # copies\n```', 'How many copies do we need? Write what the code prints.\n\n```python\nper_second, seconds, each = 100, 0.5, 10\nprint(int(per_second * seconds / each))      # copies\n```'), ['5'], B('خمسون طلباً مفتوحاً معاً، وعشرة في كل نسخة. ولو تضاعف وقت الطلب لتضاعف عدد النسخ.', 'Fifty requests are open at once, with ten in each copy. If a request took twice as long, there would be twice as many copies.'), {}, `per_second, seconds, each = 100, 0.5, 10
print(int(per_second * seconds / each))      # copies`),
    Q(B('لماذا تضع `max-instances` ولو كان موقعك صغيراً؟', 'Why do you set `max-instances` even for a small site?'), [
      B('يحمي قاعدة البيانات والفاتورة', 'it protects the database and the bill'),
      B('يجعل البداية الباردة أقصر', 'it makes a cold start shorter'),
      B('تطلبه السحابة قبل أول نشر', 'the cloud asks for it before the first release'),
      B('يوزع العملاء على المناطق بالتساوي', 'it spreads the customers evenly over the regions')
    ], B('بلا حد يكبر البرنامج مع كل هجوم وكل خطأ في صفحة، وأنت من يدفع، والقاعدة هي أول ما يقع.', 'Without a limit the program grows with each attack and with each mistake in a page. You are the one who pays, and the database is the first to fall.')),
    Q(B('بريد التأكيد يُرسل بعد الجواب في الخلفية. يصل نهاراً، ويضيع بعضه ليلاً. لماذا؟', 'The mail of confirmation is sent after the answer, in the background. By day it arrives, and at night some are lost. Why?'), [
      B('لا معالج للنسخة بعد الجواب', 'the copy has no processor after the answer'),
      B('خادم البريد أبطأ في الليل', 'the mail server is slower at night'),
      B('العملاء لا يقرؤون بريدهم ليلاً', 'customers do not read their mail at night'),
      B('انتهت كلمة مرور البريد', 'the password for the mail has run out')
    ], B('نهاراً يوقظه الطلب التالي فيكمل عمله. وليلاً لا يأتي أحد حتى تُؤخذ النسخة ومعها البريد.', 'By day the next request wakes it up, and the work goes on. At night nobody comes until the copy is taken away, and the mail with it.')),
    T(B('كم تقرأ الصفحة في الشهر؟ اكتب ما يطبعه الكود.\n\n```python\ngb_each_time, times = 80, 30 * 24         # once an hour\nprint(gb_each_time * times // 1000, "TB")\n```', 'How much does the page read in a month? Write what the code prints.\n\n```python\ngb_each_time, times = 80, 30 * 24         # once an hour\nprint(gb_each_time * times // 1000, "TB")\n```'), ['57 TB', '57TB'], B('مرة في الساعة فقط، ومع ذلك نحو 350 دولاراً. اضرب في عدد المرات قبل أن تقول «رخيص».', 'Only once an hour, and still about 350 dollars. Multiply by the number of times before you say “cheap”.'), { sp: 0 }, `gb_each_time, times = 80, 30 * 24         # once an hour
print(gb_each_time * times // 1000, "TB")`),
    Q(B('أضفت `limit 10` إلى سؤال يقرأ جدولاً كبيراً في خدمة تدفع فيها بما تقرؤه. كم وفّرت؟', 'You added `limit 10` to a question for a large table, at a service where you pay for what is read. How much did you save?'), [
      B('لا شيء', 'nothing at all'),
      B('كل الصفوف إلا عشرة', 'all rows except for ten'),
      B('نصف السعر تقريباً', 'about one half of the price'),
      B('يعتمد على عدد الصفوف في الجدول', 'that depends on how many rows there are')
    ], B('الأعمدة تُقرأ كاملة ثم يُقطع الجواب. ما يوفر هو أعمدة أقل، وجدول مقسوم بالأيام.', 'The columns are read as a whole, and then the answer is cut. What saves money is fewer columns, and a table that is cut by day.')),
    O(B('رتّب الطريق إلى قرار: أين يعمل البرنامج؟', 'Put in order the way to a decision: where does the program run?'), [
      B('اكتب الحمل: كم طلباً، وكم ثانية، وكم معاً', 'write down the load: requests, seconds, how many at once'),
      B('ابحث عما ينكسر بلا خادم دائم', 'look for what breaks without a server that is always on'),
      B('احسب سعر الشهر بكل طريقة', 'calculate the price of a month for each way'),
      B('ضع حداً لعدد النسخ', 'set a limit for the number of copies'),
      B('اكتب الرقم الذي تعيد عنده السؤال', 'write down the number at which you ask again')
    ], B('السعر بلا حمل تخمين. والحد قبل النشر، لا بعد أول فاتورة.', 'A price without a load is a guess. And the limit comes before the release, not after the first bill.'))
  ]
};
