// Python week 46, day 4 — a queue that loses nothing: a message that is only hidden, the note and the work in one transaction, tries that wait longer and then go aside, one bad message among ten, and queue or log, order or fact.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. worker.py ran with boto3 1.45 against moto 5.2, a stand-in for SQS on this computer: twice the same order, a broken message that went aside after three tries, a message kept hidden for longer than its time. Moving the messages back from aside was not tried (moto cannot do it); it was read in the documents of Amazon SQS. handler.py ran as a usual function.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('طابور لا يضيّع شيئاً', 'A queue that loses nothing'),
  goal: B('تختار مدة الإخفاء أو تجددها، وتكتب العلامة والعمل معاً، وتعطي المحاولات وقتاً أطول من العطل، وتقول أي رسالة فشلت من عشر، وتعرف متى تحتاج إلى طابور ومتى إلى سجل ومتى يكفي جدول.',
        'You choose how long a message is hidden, or renew it, write the note together with the work, give the tries more time than a service is down, say which of ten messages failed, and know when you need a queue, when a log, and when a table is enough.'),
  learn: [
    L(B('لا تختفي، بل تُخفى', 'It is not gone, only hidden'),
      B('في الأسبوع 35 وضعت الوظائف في جدول، وأخذها العمال بعقد له وقت. هذا يكفي متجراً بخادم واحد، ولا تتركه بلا سبب. والسبب المعتاد: برامج كثيرة لا تشترك في قاعدة واحدة، أو دوال تعمل حين يأتي عمل وتختفي بعده. عندها تأخذ **طابوراً جاهزاً** (SQS، أو Pub/Sub، أو Cloud Tasks).\n\nوالفكرة هي العقد نفسه، باسم آخر. من يأخذ رسالة **لا يُخرجها** من الطابور، بل يخفيها عن غيره مدة: **visibility timeout**. فإن انتهى حذفها. وإن مات عادت وحدها، وأخذها غيره. لا يضيع شيء.\n\nوالعادة في SQS ثلاثون ثانية. فماذا لو كان عملك أطول؟\n\n```\nwork   hidden   times done   if the worker dies, the next one starts after\n 10 s    30 s          1       30 s\n 45 s    30 s          2       30 s\n100 s    30 s          4       30 s\n100 s   600 s          1      600 s\n100 s    30 s          1       30 s    renewed every few seconds\n```\n\n- **وقت قصير وعمل طويل:** كل عمل يُعمل مرتين أو أربعاً، في اليوم العادي، بلا أي خطأ في السجل. فقط فاتورة أكبر وعميل يسأل لماذا وصله بريدان.\n- **وقت طويل:** صحيح، لكن من مات عامله ينتظر عشر دقائق.\n- **التجديد** (heartbeat) يأخذ الجيد من الاثنين: وقت قصير، ومن يعمل يقول كل عشرين ثانية «ما زلت هنا». هذا ما يفعله `held` في القالب.\n\nابدأ بالبسيط: قِس أطول عمل عندك، واجعل الإخفاء أطول منه بوضوح. والتجديد لمن يعمل دقائق.\n\n**وعامل لم يجد شيئاً لا يسأل ألف مرة:** `WaitTimeSeconds=20` تجعل الطابور يمسك السؤال حتى تأتي رسالة. كل سؤال له ثمن.',
        'In week 35 you put jobs into a table, and workers took them with a lease. For a shop with one server this is enough, and do not leave it without a reason. The usual reason: many programs that do not share one database, or functions that start when there is work and then are gone. Then you take **a queue that is ready to use** (SQS, Pub/Sub, or Cloud Tasks).\n\nThe idea is the same lease, by another name. Whoever takes a message does **not take it out** of the queue, but hides it from others for a while: the **visibility timeout**. When the work is done, the message is deleted. If the worker dies, it comes back by itself, and another one takes it. Nothing is lost.\n\nAt SQS this is thirty seconds if you say nothing. And what if your work takes longer?\n\n```\nwork   hidden   times done   if the worker dies, the next one starts after\n 10 s    30 s          1       30 s\n 45 s    30 s          2       30 s\n100 s    30 s          4       30 s\n100 s   600 s          1      600 s\n100 s    30 s          1       30 s    renewed every few seconds\n```\n\n- **A short time and long work:** each job is done twice or four times, on a normal day, with no error in the log. There is only a larger bill, and a customer who asks why there were two mails.\n- **A long time:** this is right, but when a worker dies, the message waits for ten minutes.\n- **Renewing** (a heartbeat) has the good side of both: a short time, and whoever works says “I am still here” every twenty seconds. `held` in the template does this.\n\nBegin with what is simple: measure your longest job, and hide the message for clearly longer than that. Renewing is for work that takes minutes.\n\n**And a worker that finds nothing does not ask a thousand times:** with `WaitTimeSeconds=20` the queue holds the question until a message comes. Each question costs money.'),
      `def times_done(work, hidden, renew=False, workers=4):
    """One message, four workers, a clock in seconds. Taking a message only hides it: who is done deletes it."""
    visible_at, deleted, done = 0, False, 0
    busy_until = [0] * workers
    for now in range(0, 1000):
        for who in range(workers):
            if busy_until[who] == now and now > 0:            # ready: delete it
                done, deleted = done + 1, True
            if busy_until[who] <= now and not deleted and now >= visible_at:
                busy_until[who] = now + work                  # take it ...
                visible_at = now + (work + hidden if renew else hidden)       # ... and it is hidden for a while
    return done

print("work   hidden   times done   if the worker dies, the next one starts after")
for work, hidden, renew in ((10, 30, False), (45, 30, False), (100, 30, False), (100, 600, False), (100, 30, True)):
    print(f"{work:>3} s  {hidden:>4} s {times_done(work, hidden, renew):>10}   {hidden:>6} s {'   renewed every few seconds' if renew else ''}".rstrip())`,
      B('حذفت الرسالة أول ما أخذتها، «كي لا تأتي مرتين». ثم أُعيد تشغيل العامل في منتصف العمل: لا رسالة، ولا فاتورة، ولا خطأ. احذف في النهاية دائماً.', 'You deleted the message as soon as you had it, “so that it does not come twice”. Then the worker was started again in the middle of its work: no message, no invoice, and no error. Always delete at the end.'), { run: 1 }),
    L(B('العلامة والعمل معاً', 'The note and the work together'),
      B('الطابور يعد بأن الرسالة تصل **مرة على الأقل**. والمكررة تأتي من ثلاثة أبواب: عامل بطيء (الدرس السابق)، وعامل انتهى ومات قبل أن يحذف، والطابور نفسه أحياناً.\n\nفنكتب دفتراً: «هذه عملتُها». لكن **متى** نكتب فيه؟ في المثال تصل رسالة بخمس وأربعين نقطة لريم، وتنقطع الكهرباء بعد كل خطوة:\n\n```\nthe power is cut after step:  1   2   3\nno book                     90  90  90\nnote it, then do it          0  45  45\ndo it, then note it         90  45  45\nboth in one transaction     45  45  45\n```\n\n- **العلامة أولاً:** انقطعت بعدها، فعادت الرسالة، فقال الدفتر «عُملت». ضاعت نقاط ريم إلى الأبد، والدفتر يقول إن كل شيء بخير.\n- **العمل أولاً:** نقاط مرتين.\n- **الاثنان في معاملة واحدة:** لا توجد لحظة بينهما.\n\n**وما اسم الرسالة في الدفتر؟** ليس رقمها في الطابور! من ضغط «أعد الإرسال» وضع رسالة **جديدة** برقم جديد عن الطلب نفسه. اكتب ما يعنيه العمل: `order-1042`.\n\n**وحين لا يكون العمل في قاعدتك؟** البريد والدفع عند غيرك، فلا معاملة تجمعهما. أمامك:\n\n1. **مفتاح لا يتكرر** ترسله معه (الأسبوع 36)، إن كان الطرف الآخر يقبله. المال بهذا الطريق فقط.\n2. إن لم يقبل، **فاختر الخطأ الذي تفضله**. بريد مرتين أهون من بريد ضائع: اعمل ثم اكتب. رسالة «خصم 50%» مرتين أسوأ من ألا تصل: اكتب ثم اعمل.\n\nالمهم أن تختار أنت، وأن تكتب السبب في سطر.',
        'A queue promises that a message arrives **at least once**. A second copy comes in by three doors: a slow worker (the lesson before), a worker that was done and died before deleting, and sometimes the queue itself.\n\nSo we keep a book: “this one is done”. But **when** do we write in it? In the example a message arrives with forty-five points for Reem, and the power is cut after each step:\n\n```\nthe power is cut after step:  1   2   3\nno book                     90  90  90\nnote it, then do it          0  45  45\ndo it, then note it         90  45  45\nboth in one transaction     45  45  45\n```\n\n- **The note first:** the power went after it, the message came again, and the book said “done”. Reem\'s points are lost for ever, and the book says that all is well.\n- **The work first:** points twice.\n- **Both in one transaction:** there is no moment between them.\n\n**And what is the message called in the book?** Not by its number in the queue! Whoever pressed “send again” put in a **new** message with a new number about the same order. Write what the work means: `order-1042`.\n\n**And when the work is not in your database?** Mail and payment are with somebody else, and no transaction holds both. Then you can:\n\n1. Send **a key that does not repeat** with it (week 36), if the other side takes one. Money goes only this way.\n2. If not, **choose the mistake that you prefer**. A mail that comes twice is better than one that is lost: do it, then note it. “50% off” sent twice is worse than not at all: note it, then do it.\n\nWhat counts is that you choose, and write the reason down in one line.'),
      `import sqlite3

def fresh():
    db = sqlite3.connect(":memory:", autocommit=True)
    db.executescript("CREATE TABLE points (who TEXT PRIMARY KEY, n INT); CREATE TABLE done (id TEXT PRIMARY KEY);"
                     "INSERT INTO points VALUES ('reem', 0)")
    return db

def steps(how, db, message):
    """The steps of each worker, one at a time, so that we can cut the power between any two of them."""
    def seen():
        return db.execute("SELECT 1 FROM done WHERE id = ?", [message["id"]]).fetchone()
    def give():
        db.execute("UPDATE points SET n = n + ? WHERE who = ?", [message["n"], message["who"]])
    def note():
        db.execute("INSERT INTO done VALUES (?)", [message["id"]])
    if how == "no book":
        give(); yield
    elif not seen():
        if how == "note it, then do it":
            note(); yield; give(); yield
        elif how == "do it, then note it":
            give(); yield; note(); yield
        else:
            db.execute("BEGIN IMMEDIATE"); note(); yield; give(); yield; db.execute("COMMIT"); yield

def result(how, cut):
    db = fresh()
    for delivery in range(3):                                  # the queue brings it again until somebody deletes it
        for step, _ in enumerate(steps(how, db, {"id": "m1", "who": "reem", "n": 45})):
            if delivery == 0 and step == cut:
                if db.in_transaction:
                    db.execute("ROLLBACK")                     # what the database does by itself after a power cut
                break
        else:
            if delivery:
                break                                          # all went well: the message is deleted
    return db.execute("SELECT n FROM points").fetchone()[0]

print("the power is cut after step:  1   2   3")
for how in ("no book", "note it, then do it", "do it, then note it", "both in one transaction"):
    print(f"{how:26}", *(f"{result(how, cut):>3}" for cut in (0, 1, 2)))`,
      B('كتبت الدفتر في Redis والنقاط في PostgreSQL. لا توجد معاملة تجمع الاثنين، فعدت إلى السطر الثاني أو الثالث من الجدول. الدفتر يسكن حيث يسكن العمل.', 'You kept the book in Redis, and the points in PostgreSQL. No transaction holds both, so you are back at the second or third line of the table. The book lives where the work lives.'), { run: 1 }),
    L(B('أطول، ثم إلى الجانب', 'Longer, and then aside'),
      B('رسالة فيها `null` مكان المدينة لن تعمل اليوم ولا غداً. ورسالة أخرى سليمة، لكن خدمة البريد متوقفة عشرين دقيقة. والعامل يرى الشيء نفسه: خطأ.\n\nمئتا رسالة، منها اثنتان لا تعملان أبداً، وعطل عشرين دقيقة:\n\n```\n                               tries   done   aside\nagain at once, for ever        43200    198       0\n5 tries at once, then aside      412    147      53\n5 tries, each wait longer        361    198       2   17 and 90\n```\n\n- **بلا حد:** اثنتان أكلتا 43,200 محاولة في يوم. وفي طابور **مرتّب** تقف وراءهما كل الرسائل.\n- **خمس محاولات فوراً:** خمسون رسالة سليمة رُميت، لأن خمس محاولات انتهت في دقائق والعطل عشرون.\n- **كل انتظار أطول من قبله:** المحاولات الخمس تمتد على أكثر من ساعة، فلا يُترك إلا ما لا أمل فيه.\n\n**اسأل: كم يطول عطل تريد أن تنجو منه؟** ثم اجعل مجموع الانتظار أطول منه. والجزء العشوائي كي لا تعود كلها في الثانية نفسها (الأسبوع 8).\n\n**والجانب اسمه dead-letter queue**: طابور عادي تنتقل إليه الرسالة بعد `maxReceiveCount` مرات. وهو ليس سلة مهملات. ثلاثة أشياء تجعله مفيداً:\n\n1. **تنبيه حين يصير عددها أكثر من صفر.** بلا تنبيه ستعرف من العميل.\n2. **من يقرأ ويصلح ثم يعيدها** (redrive) بزر أو أمر. وهي تأتي متأخرة، فعملك يجب أن يتحمّل رسالة عمرها يومان: «قهوتك جاهزة» بعد يومين؟\n3. **مدة أطول للحفظ.** في طابور SQS العادي يُحسب العمر من **أول إرسال**، لا من وصولها إلى الجانب. فضع للجانب أربعة عشر يوماً، وللأصلي أربعة.\n\n**والرقم الذي تراقبه كل يوم: عمر أقدم رسالة.** طابور فيه ألف رسالة تنتهي في دقيقة بخير. وطابور فيه ثلاث عمرها ست ساعات ليس بخير.',
        'A message with `null` in place of the city will not work today, and not tomorrow either. Another one is fine, but the mail service is down for twenty minutes. And the worker sees the same thing: an error.\n\nTwo hundred messages, two of them can never work, and the service is down for twenty minutes:\n\n```\n                               tries   done   aside\nagain at once, for ever        43200    198       0\n5 tries at once, then aside      412    147      53\n5 tries, each wait longer        361    198       2   17 and 90\n```\n\n- **No limit:** two messages ate 43,200 tries in a day. And in a queue that keeps the **order**, all others stand behind them.\n- **Five tries at once:** fifty good messages were thrown aside, as five tries were over in minutes, and the service was down for twenty.\n- **Each wait longer than the one before:** the five tries reach over more than an hour, so only the hopeless ones are left.\n\n**Ask: how long may a service be down, and we still live through it?** Then make all waits together longer than that. The part by chance is there so that they do not all come back in the same second (week 8).\n\n**And “aside” is called a dead-letter queue**: a usual queue, to which a message moves after `maxReceiveCount` times. It is no waste bin. Three things make it useful:\n\n1. **An alarm when there is more than zero in it.** Without one, you will hear of it from the customer.\n2. **Somebody who reads, repairs, and sends them back** (redrive), with a button or a command. They come late, so your work has to stand a message that is two days old: “your coffee is ready”, after two days?\n3. **A longer time to keep them.** In a standard SQS queue the age counts from **when it was first sent**, and not from when it moved aside. So give fourteen days to the one aside, and four to the first one.\n\n**And the number to watch each day: the age of the oldest message.** A queue with a thousand messages that are done within a minute is well. A queue with three that are six hours old is not.'),
      `import random

def day(limit, wait, messages=200, bad=(17, 90), down=(300, 1500)):
    """200 messages, two that can never work, and a mail service that is down for twenty minutes."""
    rng = random.Random(3)
    ready = [(0, number, 1) for number in range(messages)]     # (not before, which, which try)
    tries, aside, done, now = 0, [], 0, 0
    while ready and now < 86_400:
        ready.sort()
        when, number, turn = ready.pop(0)
        now = max(now, when) + 2                               # each try takes two seconds
        tries += 1
        if number not in bad and not down[0] <= now < down[1]:
            done += 1
        elif limit and turn >= limit:
            aside.append(number)
        else:
            ready.append((now + wait(turn, rng), number, turn + 1))
    return tries, done, aside

at_once = lambda turn, rng: 0
longer = lambda turn, rng: min(3600, 30 * 4 ** turn) * rng.uniform(0.5, 1)   # about 1.5 min, 6 min, 24 min, 45 min

print("                               tries   done   aside")
for name, limit, wait in (("again at once, for ever", None, at_once), ("5 tries at once, then aside", 5, at_once),
                          ("5 tries, each wait longer", 5, longer)):
    tries, done, aside = day(limit, wait)
    print(f"{name:28} {tries:>7} {done:>6} {len(aside):>7}   {'17 and 90' if sorted(aside) == [17, 90] else ''}".rstrip())`,
      B('أصلحت الخطأ وأعدت 4,000 رسالة دفعة واحدة، فوقفت خدمة البريد مرة ثانية. أعد عشراً، وانظر، ثم أعد الباقي ببطء.', 'You repaired the fault and sent 4,000 messages back at once, and the mail service went down a second time. Send ten back, have a look, and then send the rest slowly.'), { run: 1 }),
    L(B('واحدة سيئة بين عشر', 'One bad one among ten'),
      B('الدالة لا تأخذ رسالة، بل **دفعة**: حتى عشر رسائل في نداء واحد. أرخص وأسرع. ثم تأتي رسالة سيئة في الوسط.\n\nالقاعدة عند Lambda: **انتهت الدالة بلا خطأ، فالعشر كلها تُحذف. وإن وقع خطأ عادت العشر كلها.**\n\n```\nall_or_nothing  18 mails to 6 customers, aside: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], lost without a word: []\nhides_it         9 mails to 9 customers, aside: [], lost without a word: [7]\nsays_which       9 mails to 9 customers, aside: [7], lost without a word: []\n```\n\n- **الكل أو لا شيء:** رسالة واحدة سيئة، فستة عملاء وصلهم ثلاثة رسائل بريد لكل واحد، وأربعة سليمون في الجانب.\n- **`try` و`pass`:** يبدو هادئاً، وضاعت السابعة بلا أثر. هذا أسوأ الثلاثة، لأن أحداً لن يعرف.\n- **من يقول أيها فشل:** السيئة وحدها تعود، ثم إلى الجانب.\n\nوالجواب شكله هكذا، وأسماء الحقول يجب أن تكون بهذه الحروف:\n\n```json\n{"batchItemFailures": [{"itemIdentifier": "059f36b4-…"}]}\n```\n\n**فخّان يقع فيهما الجميع:**\n\n1. القالب وحده لا يكفي. يجب تشغيل `ReportBatchItemFailures` في إعداد الربط. بدونه يُعد جوابك نجاحاً كاملاً، فتصير `hides_it` وأنت تظن أنك آمن.\n2. كتبت اسم الحقل خطأ، أو رقماً غير موجود؟ يُعد **فشلاً كاملاً** للدفعة.\n\nجرّب كليهما مرة برسالة سيئة واحدة في بيئة التجربة.\n\n**وإن كان الترتيب مهماً** (طابور FIFO) فقف عند أول فشل، وأعد الفاشلة **وكل ما بعدها**. وإلا وصل «أُلغي الطلب» قبل «أُنشئ الطلب».',
        'A function does not take one message, but a **batch**: up to ten in one call. This is cheaper and faster. And then there is a bad one in the middle.\n\nThe rule at Lambda: **if the function ends without an error, all ten are deleted. If there is an error, all ten come back.**\n\n```\nall_or_nothing  18 mails to 6 customers, aside: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], lost without a word: []\nhides_it         9 mails to 9 customers, aside: [], lost without a word: [7]\nsays_which       9 mails to 9 customers, aside: [7], lost without a word: []\n```\n\n- **All or nothing:** a single bad message, and six customers got three mails each, while four good ones are aside.\n- **`try` and `pass`:** it looks calm, and number seven is lost without a trace. This is the worst of the three, as nobody will ever know.\n- **The one that says which failed:** only the bad one comes back, and then goes aside.\n\nThe answer looks like this, and the names of the fields have to be written in exactly this way:\n\n```json\n{"batchItemFailures": [{"itemIdentifier": "059f36b4-…"}]}\n```\n\n**Two traps that everybody steps into:**\n\n1. The code alone is not enough. `ReportBatchItemFailures` has to be on in the settings of the connection. Without it your answer counts as a full success, so you have `hides_it` while you feel safe.\n2. A wrong name for the field, or a number that is not there? This counts as a **full failure** of the batch.\n\nTry both once in the place for trials, with a single bad message.\n\n**And if the order matters** (a FIFO queue), stop at the first failure, and give back the one that failed **and all after it**. Or else “the order was cancelled” arrives before “the order was made”.'),
      `def send(message, sent):
    if message["city"] is None:
        raise ValueError("no city")
    sent.append(message["id"])

def all_or_nothing(batch, sent):
    for message in batch:
        send(message, sent)
    return []                                                  # an error on the way: the whole batch comes again

def hides_it(batch, sent):
    for message in batch:
        try:
            send(message, sent)
        except ValueError:
            pass                                               # "the batch went well"
    return []

def says_which(batch, sent):
    failed = []
    for message in batch:
        try:
            send(message, sent)
        except Exception as error:
            print("   failed:", message["id"], error)
            failed.append(message["id"])
    return failed

def queue(worker, limit=3):
    waiting = [{"id": n, "city": None if n == 7 else "Jeddah", "turn": 0} for n in range(1, 11)]
    sent, aside = [], []
    while waiting:
        for message in waiting:
            message["turn"] += 1
        try:
            failed = worker(waiting, sent)
        except Exception:
            failed = [message["id"] for message in waiting]    # an error means: all of them
        again = [message for message in waiting if message["id"] in failed]
        aside += [message["id"] for message in again if message["turn"] >= limit]
        waiting = [message for message in again if message["turn"] < limit]
    return sent, aside

for worker in (all_or_nothing, hides_it, says_which):
    sent, aside = queue(worker)
    never = sorted(set(range(1, 11)) - set(sent) - set(aside))
    print(f"{worker.__name__:15} {len(sent):>2} mails to {len(set(sent))} customers, aside: {aside}, lost without a word: {never}")`,
      B('الدفعة عشر رسائل، وكل واحدة تأخذ عشر ثوانٍ، والإخفاء ستون. الرسالة الأخيرة تنتظر تسعين ثانية داخل دالتك، فيأخذها غيرك. الوقت يُحسب للدفعة كلها، لا لرسالة.', 'The batch has ten messages, each takes ten seconds, and they are hidden for sixty. The last one waits for ninety seconds inside of your function, and somebody else takes it. The time counts for the whole batch, and not for one message.'), { run: 1 }),
    L(B('طلب، أم خبر؟', 'An order, or news?'),
      B('رسالتان تبدوان متشابهتين:\n\n- **«أرسل فاتورة الطلب 1042».** هذا **أمر** (command). له منفّذ واحد. ومن يرسله يعرف ماذا يريد.\n- **«دُفع الطلب 1042».** هذا **خبر** (event). حدث وانتهى، ولا يُرفض. ومن يرسله لا يعرف من يسمع: البريد، والمخزون، والنقاط، وغداً شيء جديد.\n\nوالأوامر مكانها **طابور**، والأخبار كثيراً ما تحتاج إلى **سجل** (log). الفرق في المثال:\n\n```\nQueue\n   mail   [1041, 1042] and then 1043 goes to the reader for the stock\n   mail   [1044]\n   points [] <- a new reader, a week later\nLog\n   mail   [1041, 1042] and then 1041 goes to the reader for the stock\n   mail   [1043, 1044]\n   points [1041, 1042, 1043, 1044] <- a new reader, a week later\n```\n\nفي الطابور قارئان **يتقاسمان**: رسالة 1043 ذهبت إلى المخزون، فلم يصل بريدها أبداً. هذا ممتاز لعمال متشابهين، وخطأ صامت لقارئين مختلفين. وفي السجل تبقى الأسطر، ولكل قارئ **علامة** (offset) يقف عندها.\n\n| تريد أن | خذ |\n|---|---|\n| ينفّذ أحدهم عملاً واحداً | طابوراً |\n| يسمع ثلاثة بالخبر، ولا حاجة إلى الماضي | موضوعاً (topic) بطابور **لكل** قارئ |\n| يقرأ قارئ جديد أخبار الشهر الماضي، أو تعيد الحساب | سجلاً: Kafka وما يشبهه |\n| متجر بخادم واحد | جدولاً في قاعدتك. حقاً |\n\n**والسجل أثقل:** خطأ في رسالة لا يُرمى جانباً وحده، والقارئ يقف عندها أو يكتبها هو في مكان آخر. والحذف عند طلب العميل أصعب. لا تأخذه لأنه مشهور.\n\n**وماذا في الخبر؟** رقم الطلب، ووقت الحدث، ورقم نسخة الشكل. لا صورة الهوية ولا العنوان كاملاً: كل قارئ جديد يراها، وتبقى في السجل شهوراً. ومن يحتاج إلى أكثر يسأل بالرقم.',
        'Two messages that look alike:\n\n- **“Send the invoice for order 1042.”** This is a **command**. One program does it, and whoever sends it knows what should happen.\n- **“Order 1042 was paid.”** This is **news** (an event). It has happened, and nobody can refuse it. Whoever sends it does not know who listens: the mail, the stock, the points, and tomorrow something new.\n\nCommands belong into a **queue**, and news often needs a **log**. The example shows the difference:\n\n```\nQueue\n   mail   [1041, 1042] and then 1043 goes to the reader for the stock\n   mail   [1044]\n   points [] <- a new reader, a week later\nLog\n   mail   [1041, 1042] and then 1041 goes to the reader for the stock\n   mail   [1043, 1044]\n   points [1041, 1042, 1043, 1044] <- a new reader, a week later\n```\n\nIn a queue two readers **share**: message 1043 went to the stock, so its mail was never sent. This is very good for workers that are all the same, and a silent mistake for two different readers. In a log the lines stay, and each reader has a **bookmark** (offset) of its own.\n\n| You want | Take |\n|---|---|\n| somebody to do one piece of work | a queue |\n| three to hear the news, and the past does not matter | a topic, with a queue for **each** reader |\n| a new reader to read the news of last month, or to calculate again | a log: Kafka, and what is like it |\n| a shop with one server | a table in your database. Really |\n\n**And a log is heavier:** a bad message is not put aside by itself, so the reader stands still there, or writes it to another place. And to delete something when a customer asks is harder. Do not take it because it is famous.\n\n**And what is in the news?** The number of the order, the time when it happened, and the version of the form. No photo of an identity card, and no full address: each new reader sees it, and it stays in the log for months. Whoever needs more asks with the number.'),
      `class Queue:
    """A message is for one worker, and is gone when it is done."""
    def __init__(self): self.waiting = []
    def put(self, message): self.waiting.append(message)
    def take(self, who): return self.waiting.pop(0) if self.waiting else None

class Log:
    """A line stays. Each reader has a bookmark of its own."""
    def __init__(self): self.lines, self.bookmark = [], {}
    def put(self, message): self.lines.append(message)
    def take(self, who):
        at = self.bookmark.get(who, 0)
        if at == len(self.lines):
            return None
        self.bookmark[who] = at + 1
        return self.lines[at]

def read_all(place, who):
    found = []
    while (message := place.take(who)) is not None:
        found.append(message)
    return found

for kind in (Queue, Log):
    place = kind()
    for order in (1041, 1042, 1043, 1044):
        place.put(order)
    print(kind.__name__)
    print("   mail  ", [place.take("mail"), place.take("mail")], "and then", place.take("stock"), "goes to the reader for the stock")
    print("   mail  ", read_all(place, "mail"))
    print("   points", read_all(place, "points"), "<- a new reader, a week later")`,
      B('نسخة تجربة من العامل على حاسوب سامي قرأت من طابور المتجر الحقيقي «لتنظر فقط». أخذت نصف الطلبات إلى حاسوب سامي. لكل بيئة طابورها، ومفتاح لا يفتح طابور غيرها.', 'A trial copy of the worker on Sami\'s computer read from the real queue of the shop, “only to have a look”. It took half of the orders to that computer. Each environment has a queue of its own, and a key that does not open the others.'), { run: 1 })
  ],
  practice: [
    P('في `d1.py` جرّب عملاً من 29 ثانية، ثم 30، ثم 31، مع إخفاء 30. أين يبدأ الخطأ؟ وماذا يعني هذا ليوم بطيء؟', 'In `d1.py` try work of 29 seconds, then 30 and 31, with hidden at 30. Where does the trouble begin? And what does that mean for a slow day?', 'عند الحد تماماً. عمل يأخذ 25 ثانية عادة يتجاوز 30 في أول يوم مزدحم.', 'Right at the edge. Work that usually takes 25 seconds goes over 30 on the first busy day.'),
    P('في `d2.py` اجعل الدفتر في قاعدة ثانية (`sqlite3.connect`) غير قاعدة النقاط، وقسّم المعاملة إلى اثنتين. ماذا يصير السطر الأخير؟', 'In `d2.py` put the book into a second database (another `sqlite3.connect`), and split the transaction into two. What becomes of the last line?', 'يشبه «علامة ثم عمل» أو «عمل ثم علامة»، بحسب ترتيب الـ`COMMIT`. لا توجد معاملة على قاعدتين.', 'It looks like “note, then do” or “do, then note”, by the order of the two `COMMIT`s. There is no transaction over two databases.'),
    P('في `d3.py` اجعل العطل ثلاث ساعات. كم رسالة سليمة في الجانب؟ غيّر الانتظار حتى تنجو كلها.', 'In `d3.py` let the service be down for three hours. How many good messages are aside? Change the waits until all of them live through it.', 'تسع محاولات تكفي هنا. والبديل: دعها في الجانب، وأعدها بزر حين تعود الخدمة.', 'Nine tries are enough here. The other way: leave them aside, and send them back with a button when the service is up again.'),
    P('في `d4.py` اكتب عاملاً رابعاً لطابور مرتّب: يقف عند أول فشل ويعيد الباقي كله.', 'In `d4.py` write a fourth worker for a queue that keeps the order: it stops at the first failure, and gives back all the rest.', 'الرسائل 8 و9 و10 تنتظر حتى تذهب السابعة إلى الجانب، ثم تُرسل. هذا ثمن الترتيب.', 'Messages 8, 9 and 10 wait until number seven is aside, and then they are sent. This is the price of order.'),
    P('اكتب خمس رسائل من مشروعك، وقل عن كل واحدة: أمر أم خبر؟ ومن يقرؤها؟', 'Write down five messages from your own project, and say for each: is it a command or news? And who reads it?', 'الأمر فعل: «أرسل». والخبر ماضٍ: «دُفع». إن لم تستطع أن تسميها فأنت لم تقرر بعد.', 'A command is a verb: “send”. News is in the past: “was paid”. If you cannot name it, you have not decided yet.'),
    P('شغّل `worker.py` مع البديل المحلي: `moto_server -p 5056`، وأنشئ طابوراً وطابوراً جانبياً، وأرسل رسالة `hello`. ماذا يكتب السجل، وأين تنتهي؟', 'Run `worker.py` with the stand-in on your computer: `moto_server -p 5056`. Make a queue and one aside, and send the message `hello`. What does the log say, and where does it end?', '`JSONDecodeError` مع رقم المحاولة، ثم تنتقل وحدها إلى الجانب. اجعل `wait_after` ثانية واحدة للتجربة.', '`JSONDecodeError` with the number of the try, and then it moves aside by itself. Let `wait_after` be one second for the trial.')
  ],
  drills: [
    D(B('اكتب الصنف `Queue(hidden)`. ‏`put(text)` يضيف. و`take(now)` يعطي `(receipt, text)` لأقدم رسالة ظاهرة ويخفيها `hidden` ثانية، أو `None`. والإيصال جديد في كل مرة. و`delete(receipt)` يحذف ويعطي `True`، إلا إذا أخذها غيره بعدك أو حُذفت: عندها `False` ولا يغيّر شيئاً.', 'Write the class `Queue(hidden)`. `put(text)` adds. `take(now)` gives `(receipt, text)` of the oldest message that can be seen, and hides it for `hidden` seconds, or gives `None`. The receipt is a new one each time. `delete(receipt)` deletes and gives `True`, unless somebody else has taken it after you, or it is deleted: then `False`, and nothing changes.'),
      `class Queue:
    def __init__(self, hidden):
        self.hidden, self.messages = hidden, []

    def put(self, text):
        self.messages.append(text)

    def take(self, now):
        return (1, self.messages.pop(0)) if self.messages else None

    def delete(self, receipt):
        return True`,
      { test: `q = Queue(30)
assert q.take(0) is None
q.put("a"); q.put("b")
r1, text = q.take(0)
assert text == "a" and q.take(0)[1] == "b" and q.take(29) is None, "both are hidden"
r2, text = q.take(30)
assert text == "a" and r2 != r1, "the worker was slow, so another one has it"
assert q.delete(r1) is False, "this receipt is old"
assert q.delete(r2) is True and q.delete(r2) is False
assert q.take(31)[1] == "b" and q.take(31) is None and q.take(61)[1] == "b"
q.put("b"); assert q.take(62)[1] == "b", "the same text twice is two messages"` },
      [B('كل رسالة قاموس: النص، ومتى تظهر، وآخر إيصال.', 'Each message is a dictionary: the text, when it can be seen, and the last receipt.'), B('‏`itertools.count(1)` يعطي إيصالات لا تتكرر.', '`itertools.count(1)` gives receipts that do not repeat.')],
      `import itertools

class Queue:
    def __init__(self, hidden):
        self.hidden, self.messages, self.numbers = hidden, [], itertools.count(1)

    def put(self, text):
        self.messages.append({"text": text, "seen_from": 0, "receipt": None})

    def take(self, now):
        for message in self.messages:
            if message["seen_from"] <= now:
                message["seen_from"] = now + self.hidden
                message["receipt"] = next(self.numbers)
                return message["receipt"], message["text"]
        return None

    def delete(self, receipt):
        for message in self.messages:
            if message["receipt"] == receipt:
                self.messages.remove(message)
                return True
        return False`),
    D(B('اكتب `once(db, key, work)`. الاتصال `autocommit=True`، والجدول `done(key PRIMARY KEY)` موجود. شغّل `work(db)` مرة واحدة لكل مفتاح، مع العلامة في معاملة واحدة، وأعط `True`. وإن كان المفتاح موجوداً فأعط `False` ولا تشغّل شيئاً. وإن رمى `work` خطأً فلا يبقى أثر، والخطأ يخرج.', 'Write `once(db, key, work)`. The connection has `autocommit=True`, and the table `done(key PRIMARY KEY)` is there. Run `work(db)` once for each key, in one transaction with the note, and give `True`. If the key is there, give `False` and run nothing. If `work` raises an error, no trace is left, and the error goes out.'),
      `def once(db, key, work):
    if db.execute("SELECT 1 FROM done WHERE key = ?", [key]).fetchone():
        return False
    db.execute("INSERT INTO done VALUES (?)", [key])
    work(db)
    return True`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:", autocommit=True)
db.executescript("CREATE TABLE done (key TEXT PRIMARY KEY); CREATE TABLE points (n INT)")
give = lambda db: db.execute("INSERT INTO points VALUES (45)")
count = lambda table: db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
assert once(db, "order-1", give) is True and once(db, "order-1", give) is False and count("points") == 1
def breaks(db):
    give(db)
    assert db.in_transaction, "the work belongs into the transaction"
    raise KeyError("city")
try:
    once(db, "order-2", breaks)
    assert False, "the error has to go out"
except KeyError:
    pass
assert not db.in_transaction, "the transaction is still open"
assert count("points") == 1 and count("done") == 1, "something was left behind"
assert once(db, "order-2", give) is True and count("points") == 2, "the next try has to work"
assert once(db, "order-2", give) is False and not db.in_transaction` },
      [B('‏`BEGIN IMMEDIATE`، ثم `INSERT … ON CONFLICT DO NOTHING`، و`rowcount == 1` يقول إنها جديدة.', '`BEGIN IMMEDIATE`, then `INSERT … ON CONFLICT DO NOTHING`, and `rowcount == 1` says that it is new.'), B('‏`except BaseException:` ثم `ROLLBACK` ثم `raise` وحدها.', '`except BaseException:`, then `ROLLBACK`, and then `raise` alone.')],
      `def once(db, key, work):
    db.execute("BEGIN IMMEDIATE")
    try:
        new = db.execute("INSERT INTO done VALUES (?) ON CONFLICT DO NOTHING", [key]).rowcount == 1
        if new:
            work(db)
        db.execute("COMMIT")
        return new
    except BaseException:
        db.execute("ROLLBACK")
        raise`),
    D(B('اكتب `next_step(error, tries, limit=5, chance=1.0)`. أعط `("delete", 0)` إن كان `error` هو `None`. و`("aside", 0)` إن كان الخطأ لا يُصلح بالانتظار (`ValueError` أو `KeyError`، وأنواعهما)، أو بلغت `tries` الحد. وإلا `("again", seconds)`: ‏`30 * 4 ** tries`، بحد أقصى 3600، مضروباً في `chance`، وعدداً صحيحاً.', 'Write `next_step(error, tries, limit=5, chance=1.0)`. Give `("delete", 0)` if `error` is `None`. Give `("aside", 0)` if waiting does not repair the error (`ValueError` or `KeyError`, and their kinds), or if `tries` has reached the limit. Else `("again", seconds)`: `30 * 4 ** tries`, at most 3600, times `chance`, and a whole number.'),
      `def next_step(error, tries, limit=5, chance=1.0):
    if error is None:
        return "delete", 0
    return "again", 30`,
      { test: `import json
assert next_step(None, 1) == ("delete", 0) and next_step(None, 9) == ("delete", 0), "it worked, even on the last try"
assert next_step(TimeoutError(), 1) == ("again", 120) and next_step(ConnectionError(), 3) == ("again", 1920)
assert next_step(TimeoutError(), 4) == ("again", 3600) and next_step(TimeoutError(), 5) == ("aside", 0)
assert next_step(TimeoutError(), 2, limit=2) == ("aside", 0)
assert next_step(ValueError("no city"), 1) == ("aside", 0) and next_step(KeyError("city"), 1) == ("aside", 0)
try: json.loads("hello")
except Exception as e: assert next_step(e, 1) == ("aside", 0), "JSONDecodeError is a ValueError"
assert next_step(TimeoutError(), 1, chance=0.55) == ("again", 66) and next_step(TimeoutError(), 4, chance=0.5) == ("again", 1800), "first the limit of an hour, then the chance"
assert type(next_step(TimeoutError(), 1, chance=0.51)[1]) is int` },
      [B('‏`isinstance(error, (ValueError, KeyError))` يرى الأنواع الفرعية أيضاً.', '`isinstance(error, (ValueError, KeyError))` sees the kinds below them too.'), B('‏`int(min(3600, 30 * 4 ** tries) * chance)`.', '`int(min(3600, 30 * 4 ** tries) * chance)`.')],
      `def next_step(error, tries, limit=5, chance=1.0):
    if error is None:
        return "delete", 0
    if isinstance(error, (ValueError, KeyError)) or tries >= limit:
        return "aside", 0
    return "again", int(min(3600, 30 * 4 ** tries) * chance)`),
    D(B('اكتب `handler(event, work, in_order=False)`. لكل سجل في `event["Records"]` نادِ `work(json.loads(record["body"]))`، وأعط `{"batchItemFailures": [{"itemIdentifier": messageId}, …]}` لما فشل. ومع `in_order=True` قف عند أول فشل، وأعد الفاشل وكل ما بعده دون أن تعمل عليه.', 'Write `handler(event, work, in_order=False)`. For each record in `event["Records"]` call `work(json.loads(record["body"]))`, and give `{"batchItemFailures": [{"itemIdentifier": messageId}, …]}` for what failed. With `in_order=True` stop at the first failure, and give back the failed one and all after it, without working on them.'),
      `import json

def handler(event, work, in_order=False):
    for record in event["Records"]:
        try:
            work(json.loads(record["body"]))
        except Exception as error:
            print("failed:", error)
    return {"batchItemFailures": []}`,
      { test: `def E(*bodies): return {"Records": [{"messageId": f"m{i}", "body": b} for i, b in enumerate(bodies)]}
def ids(answer): return [x["itemIdentifier"] for x in answer["batchItemFailures"]]
seen = []
def work(order):
    seen.append(order["n"])
    if order["n"] == 2: raise TimeoutError("slow")
event = E('{"n": 1}', '{"n": 2}', "hello", '{"n": 4}')
assert handler(event, work) == {"batchItemFailures": [{"itemIdentifier": "m1"}, {"itemIdentifier": "m2"}]}
assert seen == [1, 2, 4], seen
seen.clear()
assert ids(handler(event, work, in_order=True)) == ["m1", "m2", "m3"] and seen == [1, 2], seen
assert handler(E('{"n": 1}'), work) == {"batchItemFailures": []} and handler({"Records": []}, work, True) == {"batchItemFailures": []}` },
      [B('‏`json.loads` داخل الـ`try`: رسالة ليست JSON فاشلة مثل غيرها.', '`json.loads` goes inside the `try`: a message that is no JSON has failed like any other.'), B('مع الترتيب: `if in_order and failed:` في أول الحلقة، أضف الرقم واستمر بلا عمل.', 'With the order: `if in_order and failed:` at the top of the loop, add the number, and go on without working.')],
      `import json

def handler(event, work, in_order=False):
    failed = []
    for record in event["Records"]:
        if in_order and failed:
            failed.append({"itemIdentifier": record["messageId"]})
            continue
        try:
            work(json.loads(record["body"]))
        except Exception as error:
            print("failed:", record["messageId"], error)
            failed.append({"itemIdentifier": record["messageId"]})
    return {"batchItemFailures": failed}`),
    D(B('اكتب الصنف `Log`. ‏`put(line)` يضيف ويعطي مكانه (من 0). و`read(who, many=10)` يعطي قائمة `(place, line)` من علامة القارئ، و**لا يحرّك العلامة**. و`done(who, place)` يضع العلامة بعد هذا المكان، ولا يرجعها إلى الخلف أبداً. و`behind(who)` عدد ما لم يُنجز.', 'Write the class `Log`. `put(line)` adds, and gives its place (from 0). `read(who, many=10)` gives a list of `(place, line)` from the reader\'s bookmark, and does **not move the bookmark**. `done(who, place)` puts the bookmark after this place, and never moves it back. `behind(who)` is how many are not done.'),
      `class Log:
    def __init__(self):
        self.lines, self.marks = [], {}

    def put(self, line):
        self.lines.append(line)

    def read(self, who, many=10):
        at = self.marks.get(who, 0)
        self.marks[who] = at + many
        return self.lines[at:at + many]`,
      { test: `log = Log()
assert [log.put(x) for x in "abcd"] == [0, 1, 2, 3]
assert log.read("mail", 2) == [(0, "a"), (1, "b")] == log.read("mail", 2), "reading again after a crash gives the same"
log.done("mail", 1)
assert log.read("mail") == [(2, "c"), (3, "d")] and log.behind("mail") == 2
log.done("mail", 0)
assert log.behind("mail") == 2, "a late note does not move the bookmark back"
assert log.behind("points") == 4 and log.read("points", 1) == [(0, "a")], "a new reader begins at the beginning"
log.done("mail", 3)
assert log.read("mail") == [] and log.behind("mail") == 0
log.put("e"); assert log.read("mail") == [(4, "e")] and log.behind("points") == 5` },
      [B('‏`list(enumerate(self.lines))[at:at + many]` يعطي المكان مع السطر.', '`list(enumerate(self.lines))[at:at + many]` gives the place with the line.'), B('‏`max(self.marks.get(who, 0), place + 1)`.', '`max(self.marks.get(who, 0), place + 1)`.')],
      `class Log:
    def __init__(self):
        self.lines, self.marks = [], {}

    def put(self, line):
        self.lines.append(line)
        return len(self.lines) - 1

    def read(self, who, many=10):
        at = self.marks.get(who, 0)
        return list(enumerate(self.lines))[at:at + many]

    def done(self, who, place):
        self.marks[who] = max(self.marks.get(who, 0), place + 1)

    def behind(self, who):
        return len(self.lines) - self.marks.get(who, 0)`)
  ],
  code: [
    C(B('`worker.py`: يأخذ، ويجدد، ويكتب مرة واحدة، وينتظر أطول (`uv add boto3`)', '`worker.py`: takes, renews, writes once, and waits longer (`uv add boto3`)'), `"""worker.py: takes orders from a queue and gives points, once for each order.

    QUEUE_URL=... uv run python worker.py
"""
import contextlib
import json
import logging
import os
import random
import signal
import sqlite3
import threading

import boto3

sqs = boto3.client("sqs", endpoint_url=os.environ.get("SQS_URL"))      # SQS_URL: only for a stand-in on your computer
QUEUE = os.environ["QUEUE_URL"]
HIDDEN = 60                                                            # seconds; if this worker dies, the next one starts after
stop = threading.Event()


@contextlib.contextmanager
def held(receipt):
    """Keeps the message hidden for as long as we work on it, and no longer."""
    ready = threading.Event()

    def renew():
        while not ready.wait(HIDDEN / 3):
            try:
                sqs.change_message_visibility(QueueUrl=QUEUE, ReceiptHandle=receipt, VisibilityTimeout=HIDDEN)
            except Exception:
                logging.warning("could not renew; another worker may take it, and the book protects us")
    thread = threading.Thread(target=renew, daemon=True)
    thread.start()
    try:
        yield
    finally:
        ready.set()
        thread.join()


def give_points(db, message_id, order):
    """The note and the work in ONE transaction. Says False if it was done before."""
    db.execute("BEGIN IMMEDIATE")
    try:
        new = db.execute("INSERT INTO done VALUES (?) ON CONFLICT DO NOTHING", [message_id]).rowcount == 1
        if new:
            db.execute("INSERT INTO points VALUES (?, ?) ON CONFLICT (who) DO UPDATE SET n = n + excluded.n",
                       [order["customer"], order["total"] // 10])
        db.execute("COMMIT")
        return new
    except BaseException:
        db.execute("ROLLBACK")
        raise


def wait_after(tries):
    """About 1.5 minutes, 6, 24, and then 45: a service that is down has time to come back."""
    return int(min(3600, 30 * 4 ** tries) * random.uniform(0.5, 1))


def one_round(db):
    answer = sqs.receive_message(QueueUrl=QUEUE, MaxNumberOfMessages=1, VisibilityTimeout=HIDDEN,
                                 WaitTimeSeconds=20, MessageSystemAttributeNames=["ApproximateReceiveCount"])
    for message in answer.get("Messages", []):
        receipt, tries = message["ReceiptHandle"], int(message["Attributes"]["ApproximateReceiveCount"])
        try:
            with held(receipt):
                order = json.loads(message["Body"])
                new = give_points(db, f"order-{order['order']}", order)        # the order, and not the number of the message
        except Exception as error:
            logging.error("try %s of %s: %s: %s", tries, message["MessageId"], type(error).__name__, error)
            sqs.change_message_visibility(QueueUrl=QUEUE, ReceiptHandle=receipt, VisibilityTimeout=wait_after(tries))
            continue                                                   # not deleted: it comes again, and in the end goes aside
        sqs.delete_message(QueueUrl=QUEUE, ReceiptHandle=receipt)
        logging.info("order %s: %s", order["order"], "points given" if new else "done before")


def main():
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    signal.signal(signal.SIGTERM, lambda *_: stop.set())               # finish this message, and then go
    db = sqlite3.connect(os.environ.get("DATABASE", "points.db"), autocommit=True, timeout=10)
    db.execute("CREATE TABLE IF NOT EXISTS done (id TEXT PRIMARY KEY)")
    db.execute("CREATE TABLE IF NOT EXISTS points (who TEXT PRIMARY KEY, n INT)")
    while not stop.is_set():
        one_round(db)


if __name__ == "__main__":
    main()`, { show: 1 }),
    C(B('`handler.py`: دالة تقول أي الرسائل فشل', '`handler.py`: a function that says which messages failed'), `"""handler.py: a function that the queue calls with up to ten messages. Says which ones failed."""
import json


def send(order):
    if not order.get("city"):
        raise ValueError("no city")
    print(json.dumps({"order": order["order"], "sent": True}))


def handler(event, context):
    failed = []
    for record in event["Records"]:
        try:
            send(json.loads(record["body"]))
        except Exception as error:
            print(json.dumps({"message": record["messageId"], "error": f"{type(error).__name__}: {error}"}))
            failed.append({"itemIdentifier": record["messageId"]})
    return {"batchItemFailures": failed}            # works only with ReportBatchItemFailures in the settings


if __name__ == "__main__":
    records = [{"messageId": "a", "body": '{"order": 1041, "city": "Jeddah"}'}, {"messageId": "b", "body": '{"order": 1042}'},
               {"messageId": "c", "body": "hello"}]
    print(handler({"Records": records}, None))`, { show: 1 })
  ],
  words: [
    W('visibility timeout', 'المدة التي تُخفى فيها الرسالة عن بقية العمال', 'how long a message is hidden from the other workers', 'The visibility timeout must be longer than the work.'),
    W('FIFO queue', 'طابور يحفظ الترتيب: الأول دخولاً أول خروجاً', 'a queue that keeps the order: first in, first out', 'In a FIFO queue one bad message holds up the others.'),
    W('dead-letter queue', 'طابور جانبي لرسائل فشلت مرات كثيرة', 'a queue aside for messages that failed too often', 'Two messages are in the dead-letter queue: look at them.'),
    W('redrive', 'إعادة الرسائل من الجانب إلى الطابور بعد الإصلاح', 'sending messages back from aside after the repair', 'Fix the bug first, and then start the redrive.'),
    W('event log', 'سجل أخبار يبقى، ويقرؤه كل قارئ وحده', 'a list of news that stays, and that each reader reads alone', 'A new reader begins at the start of the event log.'),
    W('offset', 'علامة القارئ: إلى أي سطر وصل', 'the bookmark of a reader: how far it has come', 'The offset moves only when the work is done.')
  ],
  read: [
    R('Amazon SQS: visibility timeout', 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html', 'اقرأ قسم «Best practices» في النهاية: فيه التجديد وحد الاثنتي عشرة ساعة.', 'Read the section “Best practices” at the end: it has the renewing and the limit of twelve hours.'),
    R('AWS Lambda: handling errors for SQS', 'https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html', 'ابحث عن قائمة «complete failure»: متى يُعد جوابك فشلاً كاملاً.', 'Look for the list under “complete failure”: when your answer counts as a full failure.')
  ],
  challenge: B('خذ عملاً واحداً من مشروعك يحدث بعد الطلب (بريد، أو فاتورة، أو نقاط)، وانقله إلى `worker.py` مع البديل المحلي. ثم اكتب تجربة واحدة تفعل أربعة أشياء معاً: رسالة مكررة، ورسالة ليست JSON، وخدمة ترمي `TimeoutError` مرتين ثم تعمل، وعامل تقتله في منتصف العمل ثم تشغّله. في النهاية يجب أن يقول ثلاثة أرقام الحقيقة نفسها: ما أرسلت، وما في القاعدة، وما في الجانب. واكتب سطراً: كم يطول عطل تنجو منه رسائلك؟',
        'Take one piece of work in your project that happens after an order (a mail, an invoice, or points), and move it to `worker.py` with the stand-in on your computer. Then write one trial that does four things together: a message that comes twice, one that is no JSON, a service that raises `TimeoutError` two times and then works, and a worker that you kill in the middle of its work and start again. In the end three numbers have to tell the same story: what you sent, what is in the database, and what is aside. And write one line: how long may a service be down before your messages do not live through it?'),
  quiz: [
    T(B('عمال كثيرون، ورسالة واحدة. كم عاملاً بدأ العمل عليها؟ اكتب ما يطبعه الكود.\n\n```python\nwork, hidden, now, started = 70, 30, 0, 0\nwhile now < work:              # until the first one is ready and deletes it\n    started += 1\n    now += hidden\nprint(started)\n```', 'Many workers, and one message. How many of them began to work on it? Write what the code prints.\n\n```python\nwork, hidden, now, started = 70, 30, 0, 0\nwhile now < work:              # until the first one is ready and deletes it\n    started += 1\n    now += hidden\nprint(started)\n```'), ['3'], B('تظهر من جديد عند 30 و60، والأول لم ينته بعد. اجعل الإخفاء أطول من العمل، أو جدّده.', 'It can be seen again at 30 and at 60, and the first one is not ready yet. Hide it for longer than the work, or renew.'), {}, `work, hidden, now, started = 70, 30, 0, 0
while now < work:              # until the first one is ready and deletes it
    started += 1
    now += hidden
print(started)`),
    Q(B('متى يحذف العامل الرسالة؟', 'When does the worker delete the message?'), [
      B('بعد أن ينتهي العمل ويُحفظ', 'after the work is done and saved'),
      B('قبل العمل، كي لا يأخذها غيره ويعملها مرة ثانية', 'before the work, so that nobody else does it a second time'),
      B('لا يحذفها، فهي تختفي وحدها', 'never, as it goes away by itself'),
      B('حين يبدأ العمل عليها', 'when the work on it begins')
    ], B('قبل النهاية يعني أن من مات في الوسط أضاعها. والتكرار تعالجه بالدفتر، لا بالحذف المبكر.', 'Before the end means that whoever dies in the middle has lost it. The book takes care of doing it twice, and not early deleting.')),
    Q(B('في الدفتر «عُملت»، ونقاط ريم لم تصل. أي ترتيب يفعل هذا؟', 'The book says “done”, and Reem\'s points never came. Which order does this?'), [
      B('العلامة أولاً ثم العمل', 'the note first, and then the work'),
      B('العمل أولاً ثم العلامة', 'the work first, and then the note'),
      B('الاثنان في معاملة واحدة', 'both in one transaction'),
      B('عمل بلا أي دفتر', 'the work without any book')
    ], B('انقطعت الكهرباء بينهما، فعادت الرسالة إلى دفتر يقول إنها انتهت. هذا أصعب خطأ في الاكتشاف.', 'The power was cut between the two, and the message came back to a book that says it is done. This is the hardest mistake to find.')),
    Q(B('بأي اسم تكتب العمل في الدفتر؟', 'Under which name do you write the work into the book?'), [
      B('برقم الطلب وما عُمل له', 'the number of the order, and what was done for it'),
      B('برقم الرسالة في الطابور', 'the number of the message in the queue'),
      B('بوقت وصول الرسالة', 'the time when the message arrived'),
      B('برقم المحاولة الحالية', 'the number of the present try')
    ], B('من أرسل الطلب نفسه مرة ثانية صنع رسالة برقم جديد. والعمل يُعرف بمعناه، لا بغلافه.', 'Whoever sends the same order again makes a message with a new number. Work is known by its meaning, and not by its envelope.')),
    T(B('أربعة انتظارات بين خمس محاولات، بلا الجزء العشوائي. اكتب ما يطبعه الكود.\n\n```python\nwaits = [min(3600, 30 * 4 ** n) for n in (1, 2, 3, 4)]\nprint(sum(waits) // 60, "minutes")\n```', 'Four waits between five tries, without the part by chance. Write what the code prints.\n\n```python\nwaits = [min(3600, 30 * 4 ** n) for n in (1, 2, 3, 4)]\nprint(sum(waits) // 60, "minutes")\n```'), ['102 minutes', '102minutes'], B('‏2 و8 و32 و60. عطل من ساعة ونصف يمر بسلام، وعطل من ثلاث ساعات لا.', '2, 8, 32 and 60. A service that is down for an hour and a half does no harm, and for three hours it does.'), { sp: 0 }, `waits = [min(3600, 30 * 4 ** n) for n in (1, 2, 3, 4)]
print(sum(waits) // 60, "minutes")`),
    Q(B('دالتك تعطي `batchItemFailures` بشكل صحيح، ومع ذلك تضيع الرسائل السيئة. ما السبب الأغلب؟', 'Your function gives `batchItemFailures` in the right form, and still bad messages get lost. What is the most likely reason?'), [
      B('الإعداد `ReportBatchItemFailures` ليس مشغّلاً', 'the setting `ReportBatchItemFailures` is not on'),
      B('الدفعة أصغر من عشر رسائل', 'the batch has fewer than ten messages'),
      B('الطابور الجانبي ممتلئ بالرسائل القديمة', 'the queue aside is full of old messages'),
      B('الدالة تعمل أسرع من الطابور', 'the function is faster than the queue')
    ], B('بلا الإعداد كل نهاية بلا خطأ نجاح للدفعة كلها، فتُحذف السيئة مع غيرها. جرّبه برسالة سيئة واحدة.', 'Without the setting, each end without an error is a success for the whole batch, and the bad one is deleted with the others. Try it with one bad message.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nqueue = [1041, 1042, 1043]\nmail = queue.pop(0)\nstock = queue.pop(0)           # another reader of the same queue\nprint("the stock hears of", stock)\n```', 'Write what the code prints.\n\n```python\nqueue = [1041, 1042, 1043]\nmail = queue.pop(0)\nstock = queue.pop(0)           # another reader of the same queue\nprint("the stock hears of", stock)\n```'), ['the stock hears of 1042'], B('الطلب 1041 أخذه البريد، فلن يسمع به المخزون أبداً. لكل قارئ مختلف طابوره.', 'Order 1041 went to the mail, so the stock will never hear of it. Each different reader needs a queue of its own.'), { sp: 0 }, `queue = [1041, 1042, 1043]
mail = queue.pop(0)
stock = queue.pop(0)           # another reader of the same queue
print("the stock hears of", stock)`),
    Q(B('متجر بخادم واحد وقاعدة PostgreSQL يريد إرسال البريد بعد الطلب. بماذا تبدأ؟', 'A shop with one server and PostgreSQL wants to send a mail after each order. What do you begin with?'), [
      B('جدول وظائف في القاعدة نفسها', 'a table of jobs in the same database'),
      B('Kafka، لأنه يحفظ كل شيء إلى الأبد', 'Kafka, as it keeps everything for ever'),
      B('طابور SQS مع دالة Lambda', 'an SQS queue with a Lambda function'),
      B('موضوع بطابور لكل قارئ', 'a topic with a queue for each reader')
    ], B('الوعد والطلب في معاملة واحدة (الأسبوع 35)، ولا شيء جديد تحرسه. الباقي حين تظهر الحاجة.', 'The promise and the order are in one transaction (week 35), and there is nothing new to guard. The rest comes when there is a need.')),
    O(B('رتّب ما يفعله عامل جيد برسالة:', 'Put in order what a good worker does with a message.'), [
      B('يأخذها فتُخفى عن غيره', 'takes it, so that it is hidden from others'),
      B('يبدأ معاملة ويكتب العلامة', 'begins a transaction and writes the note'),
      B('يعمل العمل في المعاملة نفسها', 'does the work in the same transaction'),
      B('يحفظ المعاملة', 'commits the transaction'),
      B('يحذف الرسالة من الطابور', 'deletes the message from the queue')
    ], B('إن مات قبل الحفظ فلا أثر، وإن مات بعده عادت الرسالة ووجدت العلامة.', 'If it dies before the commit, there is no trace, and if it dies after it, the message comes again and finds the note.'))
  ]
};
