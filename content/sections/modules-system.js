// modules.html: designing a system that survives growth and failure (type «module», assets/js/modules.js):
// numbers first, queue or call, repeats, outbox, saga, back-pressure, traces and written decisions.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'system', order: 15, kind: 'ls', type: 'module',
  title: T('تصميم نظام يتحمّل النمو والأعطال', 'Designing a system that survives growth and failure'),
  nav: T('تصميم الأنظمة', 'System design'),
  desc: T('التصميم يبدأ بأرقام لا بصناديق. تتعلم كيف تحسب ما تحتاج إليه، ومتى تنادي ومتى ترسل حدثاً، وكيف لا تضيع رسالة ولا تُنفَّذ مرتين، وكيف تكتب قراراً تفهمه بعد سنة. كل فكرة هنا مثال يعمل.',
    'A design starts with numbers, not boxes. You learn to work out what you need, when to call and when to send an event, how a message is neither lost nor done twice, and how to write a decision you will understand a year from now. Every idea here is an example that runs.'),
  items: [
    C(['المتطلبات أرقام', 'Requirements are numbers'],
      ['«نريد نظاماً سريعاً وموثوقاً» لا يصلح للتصميم. اكتب سطراً لكل سؤال:\n\n- كم طلباً في الثانية وقت الذروة؟\n- كم ينتظر **أبطأ 5%** من الناس؟ (لا المتوسط)\n- كم نكبر خلال سنة؟\n- كم من البيانات يمكن أن يضيع؟ وكم يمكن أن نتوقف؟\n- ما الميزانية؟\n\nوعدد التوقف يفاجئ الناس: 99.9% يعني 43 دقيقة في الشهر، و99.99% يعني أربع دقائق، وهي أقصر من وقت استيقاظك.\n\n**القاعدة:** إذا كان الرقم لا يغيّر التصميم فاحذفه.',
       '«We want a fast and reliable system» is no use for a design. Write one line for each question:\n\n- how many requests a second at the peak?\n- how long do **the slowest 5%** of people wait? (not the average)\n- how much do we grow in a year?\n- how much data may be lost, and how long may we be stopped?\n- what is the budget?\n\nThe numbers for stopping surprise people: 99.9% means 43 minutes a month, and 99.99% means about four minutes, which is less than it takes you to wake up.\n\n**The rule:** if a number would not change the design, drop it.'],
      [{ run: 'py', code: R`month = 30 * 24 * 60                                   # minutes
for promise in (99, 99.9, 99.99):
    print(f"{promise}% -> {month * (100 - promise) / 100:.1f} minutes of stop a month")

weekly_stop = 30 * month / (7 * 24 * 60)
print(f"a planned half hour every week alone allows only {100 - 100 * weekly_stop / month:.2f}%")`, out: '99% -> 432.0 minutes of stop a month\n99.9% -> 43.2 minutes of stop a month\n99.99% -> 4.3 minutes of stop a month\na planned half hour every week alone allows only 99.70%' }]),
    C(['كم نسخة تحتاج؟', 'How many copies do you need?'],
      ['عدد النسخ = حمل الذروة ÷ ما تتحمله النسخة **وهي ما زالت تجيب في الوقت المطلوب**، مقرّباً إلى أعلى. ثم زد واحدة لعطل، وأخرى إذا كان النشر يوقف نسخة أيضاً.\n\nوحساب آخر مفيد (قانون Little): العمل الجاري في اللحظة = ما يصل في الثانية × ما تستغرقه المهمة. عشرون مهمة في الثانية، كل منها 0.4 ثانية: ثمانٍ معاً. فإذا كان عندك خمسة عمال فالطابور سيكبر مهما انتظرت.\n\nواسأل عن كل نسختين: **ما الحدث الواحد الذي يوقفهما معاً؟** نسختان على الجهاز نفسه نسخة واحدة أمام ذلك العطل.\n\nوإذا كان النظام يستطيع أن يتوقف دقائق، فنسخة واحدة مع استرجاع **مجرَّب** تكفي وتوفر الكثير.',
       'Copies = load at the peak ÷ what one copy handles **while still answering in time**, rounded up. Then add one for a failure, and another if a deployment also takes a copy away.\n\nA second useful sum (Little’s law): work going on at any moment = what arrives each second × how long each job takes. Twenty jobs a second, 0.4 seconds each: eight at once. If you have five workers, the queue will grow however long you wait.\n\nAsk about every pair of copies: **which single event stops both?** Two copies on the same machine are one copy for that failure.\n\nIf the system may stop for minutes, one copy with a **tested** restore is enough, and saves a lot.'],
      [{ run: 'py', code: R`from math import ceil

def copies(peak, one_handles, failures=1, deploying=1):
    return ceil(peak / one_handles) + failures + deploying

print("needed for the load:  ", ceil(90 / 40))
print("with a failure and a deployment:", copies(90, 40))
print("working at the same moment:", 20 * 0.4)

backlog = 0
for minute in range(1, 11): backlog += (12 - 10) * 60          # 12 arrive and 10 are done each second
print(f"after 10 minutes: {backlog} waiting, the newest waits {backlog / 10:.0f} seconds")`, out: 'needed for the load:   3\nwith a failure and a deployment: 5\nworking at the same moment: 8.0\nafter 10 minutes: 1200 waiting, the newest waits 120 seconds' }]),
    C(['نداء أم حدث؟', 'A call or an event?'],
      ['| السؤال | نداء (وانتظر) | حدث (وامضِ) |\n|---|---|---|\n| هل أستطيع أن أكمل دون الجواب؟ | لا: دخول، سعر، هل القطعة موجودة | نعم: أُغلقت التذكرة، فأبلغ العميل |\n| إذا توقف الطرف الآخر | أتوقف معه | أكمل، ويصله لاحقاً |\n| أين أبحث عند العطل؟ | سهل: سلسلة واحدة | أصعب: تحتاج إلى رقم تتبع |\n\nسلسلة من ثلاثة نداءات متتالية علامة تحذير: أوقات الانتظار تُجمع، والأعطال تتضاعف.\n\nوللرسائل نوعان، والاسم يكشفهما: «اطبع هذه البطاقة» **أمر** له مستلم واحد. و«أُغلقت التذكرة 71» **حقيقة**، يقرؤها من يشاء، ومن أرسلها لا يعرفهم. للأوامر طابور، وللحقائق سجل (stream) يحتفظ بالترتيب وتستطيع أن تعيد قراءته.\n\n**القاعدة:** نوع واحد من العمال ولا إعادة: طابور، ولو كان جدولاً في قاعدتك. عدة قراء مستقلين أو حاجة إلى الإعادة: سجل.',
       '| The question | A call (and wait) | An event (and go on) |\n|---|---|---|\n| can I continue without the answer? | no: log-in, price, is the part in stock | yes: the ticket was closed, so tell the customer |\n| if the other side stops | I stop with it | I go on, and it gets it later |\n| where do I look when it breaks? | easy: a single chain | harder: you need a trace number |\n\nA chain of three calls in a row is a warning sign: the waits add up, and the failures multiply.\n\nMessages come in two kinds, and the name tells you which: «print this label» is a **command** with one receiver. «Ticket 71 was closed» is a **fact**, read by whoever wants it, and the sender does not know them. Commands go to a queue; facts go to a log (a stream), which keeps the order and can be read again.\n\n**The rule:** one kind of worker and no replay: a queue, even a table in your own database. Several independent readers, or a need to replay: a log.']),
    C(['المحاولات تتضاعف بين الطبقات', 'Retries multiply between layers'],
      ['كل طبقة «تحتاط» فتعيد المحاولة ثلاث مرات. المتصفح، ثم الخادم، ثم المكتبة. فتصبح نقرة واحدة **27 نداء** إلى خدمة متعبة أصلاً، ولا تستطيع أن تقوم.\n\n- أعد المحاولة في **طبقة واحدة**، الأبعد عن العمل عادة.\n- الأخطاء نوعان: **واضح** (رفض الاتصال، اسم غير موجود): الطلب لم يصل، فأعده بأمان. و**غامض** (انتهت المهلة، انقطع الاتصال): ربما نُفِّذ، فلا تعده إلا مع مفتاح يمنع التكرار.\n- مهلتك للخدمة التي تناديها **أقصر** من وعدك لمن يناديك، مع حساب المحاولات.\n\n(أساسيات الإعادة والقاطع في n8n، الأسبوع 27.)',
       'Each layer «plays safe» and tries three times: the browser, then the server, then the library. One click becomes **27 calls** to a service that is already struggling, and it cannot get up.\n\n- Retry in **one layer** only, usually the outermost.\n- Errors come in two kinds. **Clear** (connection refused, unknown name): the request never arrived, so repeat it freely. **Unclear** (a timeout, a broken connection): it may have been done, so repeat it only with a key that prevents doubles.\n- Your time limit for the service you call is **shorter** than what you promised your own caller, retries included.\n\n(The basics of retrying and the circuit breaker are in n8n, week 27.)'],
      [{ run: 'node', code: R`let calls = 0;
const tired = () => { calls++; throw new Error("503"); };
const retry = (work, times) => () => {
  for (let i = 1; ; i++) try { return work(); } catch (e) { if (i === times) throw e; }
};
const click = work => { calls = 0; try { work(); } catch {} return calls; };

console.log("three layers, three tries each:", click(retry(retry(retry(tired, 3), 3), 3)), "calls");
console.log("only the outer layer retries:  ", click(retry(tired, 3)), "calls");`, out: 'three layers, three tries each: 27 calls\nonly the outer layer retries:   3 calls' }]),
    C(['حُفظت التذكرة ولم تُرسَل الرسالة: outbox', 'The ticket was saved and the message never sent: the outbox'],
      ['«احفظ في القاعدة ثم أرسل الرسالة» خطوتان. إذا انهار البرنامج بينهما ضاعت الرسالة إلى الأبد، ولا أحد يعلم.\n\n**الحل:** اكتب الرسالة في جدول `outbox` داخل **المعاملة نفسها** التي تحفظ التذكرة: إما الاثنان أو لا شيء. ثم عامل صغير يقرأ الجدول ويرسل.\n\nوقد يرسل العامل ثم ينهار قبل أن يعلّم السطر، فيرسله مرة أخرى. لذلك يحفظ **المستلم** رقم الحدث ويتجاهل المكرر. النتيجة: لا يضيع شيء، والأثر مرة واحدة.',
       '«Save to the database, then send the message» is two steps. If the program falls over between them, the message is lost for ever and nobody knows.\n\n**The answer:** write the message in an `outbox` table inside **the same transaction** that saves the ticket: both or neither. Then a small worker reads the table and sends.\n\nThe worker may send and then fall over before it marks the row, and so send it again. That is why the **receiver** keeps the number of the event and ignores a double. The result: nothing is lost, and the effect happens once.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript("""
CREATE TABLE tickets(id INTEGER PRIMARY KEY, state TEXT);
CREATE TABLE outbox(id INTEGER PRIMARY KEY, text TEXT, sent INTEGER DEFAULT 0);
CREATE TABLE received(event_id INTEGER PRIMARY KEY, text TEXT);        -- on the receiver’s side
""")
with db:                                                               # both, or neither
    db.execute("BEGIN")
    db.execute("INSERT INTO tickets VALUES (71, 'closed')")
    db.execute("INSERT INTO outbox(text) VALUES ('ticket 71 was closed')")

deliveries = 0
def worker(crash):
    global deliveries
    for event, text in db.execute("SELECT id, text FROM outbox WHERE sent = 0").fetchall():
        deliveries += 1
        db.execute("INSERT OR IGNORE INTO received VALUES (?, ?)", (event, text))
        if crash: return "crashed before marking it"
        db.execute("UPDATE outbox SET sent = 1 WHERE id = ?", (event,))
    return "finished"

print(worker(crash=True)); print(worker(crash=False))
print("delivered", deliveries, "times, effect", db.execute("SELECT count(*) FROM received").fetchone()[0], "time")`, out: 'crashed before marking it\nfinished\ndelivered 2 times, effect 1 time' }]),
    C(['عمل على ثلاث خدمات: خطوة، ولكل خطوة تراجع', 'Work across three services: steps, and an undo for each'],
      ['احجز القطعة، واحجز الفني، وخذ العربون. ثلاث خدمات، ولا توجد معاملة واحدة تغطيها. إذا فشل العربون فمن يعيد القطعة؟\n\nالحل اسمه **saga**: نفّذ خطوة خطوة، ولكل خطوة **خطوة معاكسة** جاهزة (إلغاء الحجز، إرجاع المبلغ، اعتذار). وعند الفشل تراجع بالترتيب العكسي. والتراجع نفسه يجب أن يحتمل التكرار.\n\n- خطوتان أو ثلاث ثابتة: كل خدمة تتفاعل مع حدث التي قبلها.\n- أكثر من ذلك، أو كان أحدهم يسأل «أين طلبي الآن؟»: **منسّق** واحد. و workflow في n8n منسّق طبيعي.',
       'Reserve the part, book the technician, take the deposit. Three services, and no single transaction covers them. If the deposit fails, who gives the part back?\n\nThe answer is called a **saga**: do it step by step, and keep an **opposite step** ready for each one (cancel the booking, refund, apologise). On failure, undo in reverse order. The undo itself must be safe to repeat.\n\n- Two or three fixed steps: each service reacts to the event of the one before.\n- More than that, or somebody asks «where is my order now?»: one **coordinator**. An n8n workflow is a natural coordinator.'],
      [{ run: 'node', code: R`const stock = { part: 5 }, diary = new Set(), log = [];
const steps = [
  { name: "part",       go: () => { stock.part--; },          undo: () => { stock.part++; } },
  { name: "technician", go: () => { diary.add("omar"); },     undo: () => { diary.delete("omar"); } },
  { name: "deposit",    go: () => { throw new Error("card refused"); }, undo: () => {} },
];
function run(steps) {
  const done = [];
  for (const step of steps) {
    try { step.go(); done.push(step); log.push(step.name + " ok"); }
    catch (e) {
      log.push(step.name + " failed: " + e.message);
      for (const s of done.reverse()) { s.undo(); log.push("undo " + s.name); }
      return "cancelled";
    }
  }
  return "confirmed";
}
console.log(run(steps)); console.log(log.join("\n"));
console.log("parts left:", stock.part, "| technician booked:", diary.has("omar"));`, out: 'cancelled\npart ok\ntechnician ok\ndeposit failed: card refused\nundo technician\nundo part\nparts left: 5 | technician booked: false' }]),
    C(['ماذا يحدث عندما يمتلئ الطابور؟', 'What happens when the queue is full?'],
      ['الطابور **ينقل** الانتظار ولا يزيل العمل. إذا كان الواصل أكثر من المنجَز فهو يخفي المشكلة حتى تمتلئ الذاكرة.\n\n- لكل طابور **حد أقصى**، وجواب عن: ماذا نقول لمن وصل بعده؟ `429` (أبطئ) أو `503` (عد لاحقاً)، أو `202` إذا قبلناه حقاً.\n- راقب **عمر أقدم رسالة** لا العدد. ألف رسالة تنتهي في ثانية لا تهم، وثلاث رسائل عالقة منذ ساعة تهم.\n- رسالة لا يمكن أن تنجح أبداً تسدّ الطريق: عدّ المحاولات، ثم اعزلها وأكمل وأنذر.',
       'A queue **moves** the waiting; it does not remove the work. If more arrives than is done, it hides the problem until memory runs out.\n\n- Every queue has a **maximum**, and an answer to: what do we tell those who come after it? `429` (slow down) or `503` (come back later), or `202` if we really accepted it.\n- Watch **the age of the oldest message**, not the count. A thousand messages that finish in a second do not matter; three stuck for an hour do.\n- A message that can never succeed blocks the road: count the tries, then set it aside, go on, and raise an alert.'],
      [{ run: 'py', code: R`import queue
jobs = queue.Queue(maxsize=5)
answers = []
for number in range(1, 9):
    try: jobs.put_nowait({"job": number, "entered": number * 10}); answers.append(202)
    except queue.Full: answers.append(503)
print("answers:", answers)

now = 3600
print("waiting:", jobs.qsize(), "| oldest message:", (now - jobs.queue[0]["entered"]) // 60, "minutes  <- alert on this")`, out: 'answers: [202, 202, 202, 202, 202, 503, 503, 503]\nwaiting: 5 | oldest message: 59 minutes  <- alert on this' }]),
    C(['عقد الحدث: أضف فقط', 'The contract of an event: only add'],
      ['حدثك يقرؤه برنامج لا تعرفه. فغيّر اسم حقل، ويتوقف شيء في قسم آخر يوم الخميس مساء.\n\n- **إضافة** حقل له قيمة افتراضية: آمنة في الاتجاهين.\n- **تغيير اسم، أو حذف، أو تغيير معنى أو نوع:** يكسر القارئ القديم.\n- في الحدث: الحقيقة كاملة، ومعنى واحد، ورقم فريد، ووقت الحدوث.\n\n**القاعدة:** أضف فقط. وللتغيير الكاسر افتح مساراً جديداً (`orders.v2`) بجانب القديم حتى ينتقل القراء. والمثال فاحص بسيط تضعه في اختباراتك.',
       'Your event is read by a program you do not know. Rename a field, and something stops in another department on a Thursday evening.\n\n- **Adding** a field with a default value is safe in both directions.\n- **Renaming, removing, or changing a meaning or a type** breaks the old reader.\n- In the event: the whole fact, one meaning, a unique number, and the time it happened.\n\n**The rule:** only add. For a breaking change, open a new stream (`orders.v2`) beside the old one until the readers have moved. The example is a small checker to put in your tests.'],
      [{ run: 'py', code: R`reader_needs = {"id": int, "status": str, "qty": int}

def problems(event):
    found = [f"{name} is missing" for name in reader_needs if name not in event]
    found += [f"{name} is {type(event[name]).__name__}, not {kind.__name__}"
              for name, kind in reader_needs.items() if name in event and type(event[name]) is not kind]
    return found or ["fine for the old reader"]

print("field added:   ", *problems({"id": 1, "status": "paid", "qty": 2, "city": "Jeddah"}))
print("field renamed: ", *problems({"id": 1, "state": "paid", "qty": 2}))
print("type changed:  ", *problems({"id": 1, "status": "paid", "qty": "2"}))`, out: 'field added:    fine for the old reader\nfield renamed:  status is missing\ntype changed:   qty is str, not int' }]),
    C(['«حفظت ولم أرَ التغيير»', '«I saved it and do not see the change»'],
      ['عندما تقرأ من نسخة (replica) أو من مخزن مؤقت (cache)، قد يحفظ الشخص شيئاً ثم لا يراه، فيحفظه مرة أخرى. سمِّ الوعد الذي تقدمه:\n\n- **ترى ما كتبته أنت** فوراً.\n- **لا تعود إلى الوراء:** لا ترى الجديد ثم القديم.\n- **الجميع يرى الشيء نفسه الآن:** أغلى وعد، فاحتفظ به لما يستحق.\n\n**القاعدة:** المال والمخزون والصلاحيات: من المصدر. القوائم والأعداد والتقارير: من نسخة عمرها مكتوب على الشاشة («حُدّث قبل 5 دقائق»). وبعد أن يكتب المستخدم، اقرأ له من المصدر لدقيقة.\n\nوللمخزن المؤقت: أصلح الاستعلام أولاً. ثم انتبه للحظة انتهائه: عشرون طلباً يصلون معاً فيسألون القاعدة عشرين مرة، إلا إذا سمحت لواحد فقط أن يسأل وينتظره الباقون.',
       'When you read from a replica or a cache, a person may save something and then not see it, so they save it again. Name the promise you make:\n\n- **You see what you wrote** at once.\n- **You never go back:** you do not see the new one and then the old one.\n- **Everybody sees the same thing now:** the dearest promise, so keep it for what deserves it.\n\n**The rule:** money, stock and permissions: from the source. Lists, counts and reports: from a copy whose age is written on the screen («updated 5 minutes ago»). After a user writes, read from the source for that user for a minute.\n\nAbout caches: fix the query first. Then mind the moment it expires: twenty requests arrive together and ask the database twenty times, unless you let one ask while the others wait.'],
      [{ run: 'py', code: R`import threading, time

def run(use_lock):
    cache, asked, lock, start = {}, [], threading.Lock(), threading.Barrier(20)
    def slow_query(): asked.append(1); time.sleep(0.05); return "report"
    def request():
        start.wait()                                     # all 20 at the same moment
        if "report" in cache: return
        if not use_lock: cache["report"] = slow_query(); return
        with lock:
            if "report" not in cache: cache["report"] = slow_query()     # look again, inside
    threads = [threading.Thread(target=request) for _ in range(20)]
    [t.start() for t in threads]; [t.join() for t in threads]
    return len(asked)

print("everyone asks:     more than one query?", run(False) > 1)
print("one asks for all: ", run(True), "query")`, out: 'everyone asks:     more than one query? True\none asks for all:  1 query' }]),
    C(['رقم واحد يتبع الطلب', 'One number that follows the request'],
      ['الطلب يمرّ على خادم ثم طابور ثم عامل. وعندما يشتكي عميل تحتاج إلى القصة كلها. اصنع رقماً عند المدخل، ومرّره في الترويسة، واكتبه في **كل سطر سجل**، و**داخل كل رسالة طابور**. له صيغة قياسية اسمها `traceparent` تفهمها الأدوات.\n\nواحفظ وقت الدخول إلى الطابور أيضاً: عندها ينفصل «الانتظار» عن «العمل». وفي أغلب الشكاوى يكون الانتظار هو الجزء الأكبر، وعلاجه عامل آخر، لا كود أسرع.',
       'A request passes through a server, then a queue, then a worker. When a customer complains you need the whole story. Make a number at the entrance, pass it in a header, and write it on **every log line** and **inside every queue message**. There is a standard form called `traceparent` that tools understand.\n\nKeep the time of entry to the queue as well: then «waiting» and «working» come apart. In most complaints the waiting is the larger part, and its cure is another worker, not faster code.'],
      [{ run: 'node', code: R`import { randomBytes } from "node:crypto";
const lines = [];
const log = (trace, where, what) => lines.push({ trace: trace.split("-")[1], where, what });

function entrance(headers = {}) {                       // accept a number, or make one
  const trace = headers.traceparent ?? "00-" + randomBytes(16).toString("hex") + "-" + randomBytes(8).toString("hex") + "-01";
  log(trace, "server", "order accepted");
  return { trace, order: 91, entered: 0 };              // it travels inside the message
}
function worker(message, started, finished) {
  log(message.trace, "worker", "waited " + (started - message.entered) + " s, worked " + (finished - started) + " s");
}
worker(entrance(), 48, 50);
worker(entrance({ traceparent: "00-" + "a".repeat(32) + "-" + "b".repeat(16) + "-01" }), 3, 5);

for (const l of lines.filter(l => l.trace === "a".repeat(32))) console.log(l.where + ": " + l.what);
console.log("slow one:", lines.find(l => l.what.includes("48")).what);`, out: 'server: order accepted\nworker: waited 3 s, worked 2 s\nslow one: waited 48 s, worked 2 s' }]),
    C(['خدمة واحدة أم خدمات كثيرة؟', 'One service or many?'],
      ['التقسيم يجعل كل جزء أبسط، والكل أصعب: نداءات شبكة، ونسخ، وتتبع، ونشر. ابدأ بتطبيق **واحد** في داخله وحدات واضحة، ثم افصل عندما يوجد سبب تستطيع أن تسميه:\n\n- حد قانوني أو أمني.\n- فريق آخر يعمل عليه.\n- جزء حمله مختلف جداً.\n- جزء يجب أن يبقى إذا توقف الباقي.\n\nلا سبب باسمه؟ لا تفصل. وأول ما يُفصل عادة: العمل البطيء في الخلفية.\n\nوإذا فصلت، فجداول كل خدمة **خاصة بها**. إذا كانت خدمتان تعدّلان الجدول نفسه كل أسبوع، فهما خدمة واحدة.\n\nوضع على كل سهم درجة أهمية: كل سهم من مهم إلى أقل أهمية يحتاج إلى مهلة وبديل. فتوقف «التقييمات» يجب ألا يوقف «الدفع».',
       'Splitting makes each part simpler and the whole harder: network calls, versions, tracing, deployment. Start with **one** application that has clear modules inside, then split when there is a reason you can name:\n\n- a legal or security border;\n- another team works on it;\n- a part with a very different load;\n- a part that must stay up when the rest is down.\n\nNo reason with a name? Do not split. The usual first one is slow background work.\n\nIf you do split, each service’s tables are **its own**. If two services change the same table every week, they are one service.\n\nAnd give every arrow a level of importance: an arrow from something important to something less important needs a time limit and a fallback. If «reviews» stops, «payment» must not.']),
    C(['اكتب القرار، واجعل النقاش 45 دقيقة', 'Write the decision, and keep the discussion to 45 minutes'],
      ['صفحة واحدة تُرسَل قبل يوم: المشكلة، والأرقام، وخياران حقيقيان، وتكلفة كل منهما، وما الذي يغيّر رأينا.\n\nثم الاجتماع: 10 دقائق قراءة صامتة، و20 على **أخطر سهم** («ماذا لو سكت هذا؟»)، و10 على التشغيل والتكلفة، و5 للقرار. تُكتب الاعتراضات، ثم يعمل الجميع بالقرار.\n\nوالسجل (decision record) عشرة أسطر: السياق، القرار، ما رفضناه **ولماذا**، النتائج، موعد المراجعة. وبعد سنة يسأل شخص «لماذا جدول وليس Kafka؟» فيجد الجواب.\n\n**القاعدة:** اكتبه عندما يكلف التراجع أكثر من أسبوع. ولا تعدّل قراراً قديماً: اكتب جديداً يحل محله.',
       'One page, sent the day before: the problem, the numbers, two real options, the cost of each, and what would change our mind.\n\nThen the meeting: 10 minutes of silent reading, 20 on **the riskiest arrow** («what if this one says nothing?»), 10 on running it and what it costs, 5 to decide. Objections are written down, then everyone works by the decision.\n\nThe decision record is ten lines: context, decision, what we refused **and why**, consequences, date to review. A year later somebody asks «why a table and not Kafka?» and finds the answer.\n\n**The rule:** write one when undoing the choice would cost more than a week. Do not edit an old decision: write a new one that replaces it.'],
      [{ code: T(R`# قرار 7: طابور الرسائل جدول في Postgres
التاريخ: 2026-03-02   الحالة: معمول به   المراجعة: 2026-09-01

السياق: 2 رسالة في الثانية وقت الذروة، وعامل واحد، ولا أحد يحتاج إلى إعادة القراءة.
القرار: جدول jobs في قاعدتنا، وعاملان يأخذان المهام بـ SKIP LOCKED.
رفضنا: RabbitMQ: خادم آخر نحرسه، ولا نحتاج إلى سرعته الآن.
النتائج: النسخ الاحتياطي واحد. القاعدة تحمل كتابة إضافية.
نغيّر رأينا إذا: زاد الحمل على 100 في الثانية، أو احتاج فريق ثانٍ إلى الأحداث نفسها.`, R`# Decision 7: the message queue is a table in Postgres
Date: 2026-03-02   Status: in force   Review: 2026-09-01

Context: 2 messages a second at the peak, one worker, nobody needs to read them again.
Decision: a jobs table in our database, and two workers that take jobs with SKIP LOCKED.
Refused: RabbitMQ: another server to look after, and we do not need its speed now.
Consequences: a single backup. The database carries some extra writes.
We change our mind if: the load passes 100 a second, or a second team needs the same events.`) }])
  ],
  mistakes: [
    C(['كل شيء بطيء والمعالج نائم', 'Everything is slow and the processor is asleep'],
      ['الطلبات تنتظر خدمة ميتة بلا مهلة. ضع مهلة لكل نداء خارجي، وحداً لعدد النداءات المتزامنة إلى كل خدمة، كي لا تأخذ واحدة كل العمال.',
       'The requests are waiting for a dead service with no time limit. Put a limit on every outside call, and a cap on simultaneous calls to each service, so that one of them does not take all the workers.']),
    C(['خطأ يشبه جواباً سليماً', 'An error that looks like a good answer'],
      ['الخدمة تعطلت فأعادت قائمة فارغة، ففهم البرنامج التالي أنه «لا يوجد عملاء» وحذفهم جميعاً. اجعل للفشل شكلاً خاصاً به، واجعل الحذف يتوقف إذا كان التغيير أكبر من المعتاد.',
       'The service broke and returned an empty list, so the next program understood «there are no customers» and deleted them all. Give failure a shape of its own, and make deletion stop when the change is larger than usual.'],
      [{ run: 'py', code: R`def sync(ours, theirs):
    if theirs is None:                       return "stop: they did not answer"
    gone = ours - theirs
    if len(gone) > 0.2 * len(ours):          return f"stop: {len(gone)} of {len(ours)} would be deleted, ask a person"
    return f"delete {len(gone)}"

ours = set(range(100))
print(sync(ours, None)); print(sync(ours, set())); print(sync(ours, set(range(3, 100))))`, out: 'stop: they did not answer\nstop: 100 of 100 would be deleted, ask a person\ndelete 3' }]),
    C(['إعادة الأحداث أرسلت 4000 رسالة قديمة', 'Replaying events sent 4,000 old messages'],
      ['الكود نفسه يبني الحالة ويرسل للعملاء. افصل بينهما: وضع «إعادة» يبني الحالة والتأثير الخارجي فيه مطفأ.',
       'The same code builds the state and writes to customers. Separate them: a «replay» mode that builds the state with the outside effects switched off.']),
    C(['كل النسخ أعادت التشغيل لأن الـ cache توقف', 'All the copies restarted because the cache stopped'],
      ['فحص الصحة كان يختبر أشياء اختيارية. القاعدة الرئيسية غائبة: «لست جاهزاً». الـ cache غائب: «أبطأ لكنني حي».',
       'The health check was testing optional things. The main database is gone: «not ready». The cache is gone: «slower, but alive».'])
  ],
  tasks: [
    K(['صمّم على ورقة: تطبيق حجز لعيادة فيها 30 موعداً في اليوم. كم نسخة؟ طابور أم لا؟ خدمة أم خدمات؟', 'Design on paper: a booking app for a clinic with 30 appointments a day. How many copies? A queue or not? One service or several?'],
      ['ثلاثون موعداً في اليوم أقل من طلب في الدقيقة. نسخة **واحدة**، وقاعدة واحدة، ونسخ احتياطي مجرَّب. وجدول بسيط كطابور للتذكيرات، لأن التذكير يستطيع أن ينتظر ولا يجوز أن يضيع.\n\nوالصعب هنا ليس الحمل بل **موعدان في اللحظة نفسها**: قيد فريد على (الطبيب، الوقت) في القاعدة. إذا رسمت خمس خدمات فقد صممت لشركة أخرى.',
       'Thirty appointments a day is less than one request a minute. **One** copy, one database, and a tested backup. A simple table as a queue for the reminders, because a reminder can wait but must not be lost.\n\nThe hard part here is not the load but **two bookings at the same moment**: a unique constraint on (doctor, time) in the database. If you drew five services, you designed for another company.']),
    K(['احسب: 45 مهمة تصل في الثانية، وكل مهمة تستغرق 0.6 ثانية. كم عاملاً تحتاج على الأقل؟ ولماذا لا تكتفي بهذا الرقم؟', 'Work it out: 45 jobs arrive each second and each takes 0.6 seconds. How many workers do you need at least, and why is that number not enough?'],
      ['45 × 0.6 = 27 مهمة جارية في كل لحظة، أي 27 عاملاً مشغولين طوال الوقت. وعند الامتلاء الكامل يكفي تأخر صغير ليكبر الطابور ولا يعود. اعمل عند نحو 70%: قرابة 39 عاملاً، ثم زد لعطل خادم.',
       '45 × 0.6 = 27 jobs going on at any moment, so 27 workers busy all the time. When everything is full, a small delay makes the queue grow and it never comes back. Work at about 70%: some 39 workers, then add for a failed server.'],
      [{ run: 'py', code: R`from math import ceil
busy = 45 * 0.6
print("busy at any moment:", round(busy), "| at 70%:", ceil(busy / 0.7))`, out: 'busy at any moment: 27 | at 70%: 39' }]),
    K(['workflow يحفظ الطلب ثم يرسل واتساب ثم يحدّث جدول المبيعات. الخطوة الثالثة فشلت، فأعاد n8n التشغيل كاملاً. ماذا يحدث؟ وكيف تصلحه؟', 'A workflow saves the order, then sends a WhatsApp message, then updates the sales sheet. The third step failed, and n8n ran the whole thing again. What happens, and how do you fix it?'],
      ['العميل يستلم رسالتين، وقد يُحفظ الطلب مرتين. الإصلاح:\n\n1. الحفظ بمفتاح فريد (رقم الطلب) مع «تجاهل المكرر».\n2. قبل الإرسال: هل سُجل أن رسالة هذا الطلب أُرسلت؟\n3. جدول المبيعات: تحديث **بالمفتاح** لا إضافة سطر.\n4. والأفضل: افصلها. الأول يحفظ ويكتب في outbox، ثم workflow لكل أثر، فتعاد الخطوة الفاشلة وحدها.',
       'The customer gets two messages, and the order may be saved twice. The fix:\n\n1. Save with a unique key (the order number) and «ignore doubles».\n2. Before sending: is it recorded that this order’s message was sent?\n3. The sales sheet: update **by key**, do not add a row.\n4. Better: split it. The first one saves and writes to an outbox, then a workflow for each effect, so that only the failed step is repeated.']),
    K(['اكتب سجل قرار من عشرة أسطر لآخر اختيار تقني اتخذته. ما السطر الذي وجدته أصعب؟', 'Write a ten-line decision record for the last technical choice you made. Which line did you find hardest?'],
      ['عند أغلب الناس هو «ما الذي يغيّر رأينا؟». وهو الأهم، لأنه يحوّل الجدال القادم إلى سؤال له جواب: هل وصلنا إلى ذلك الرقم أم لا؟ وإذا لم تجد خياراً ثانياً رفضته، فأنت لم تختر، بل فعلت أول ما خطر لك.',
       'For most people it is «what would change our mind?». It is also the most important, because it turns the next argument into a question with an answer: have we reached that number or not? And if you cannot name a second option that you refused, you did not choose; you did the first thing that came to mind.'])
  ],
  quiz: [
    Q(['انتهت المهلة وأنت تطلب خصم مبلغ. ماذا تعرف؟', 'A request to charge a card timed out. What do you know?'],
      [['لم يُخصم', 'It was not charged'], ['خُصم', 'It was charged'], ['لا أعرف: قد يكون نُفِّذ', 'I do not know: it may have been done']], 2,
      ['لذلك نرسل مفتاحاً يُنشأ **قبل** أول محاولة، فتعيد الخدمة النتيجة نفسها بدل أن تخصم ثانية.', 'That is why we send a key made **before** the first try, so that the service returns the same result and does not charge again.']),
    Q(['الطابور فيه 5000 رسالة. هل هذه مشكلة؟', 'There are 5,000 messages in the queue. Is that a problem?'],
      [['نعم دائماً', 'Always'], ['يعتمد على عمر أقدم رسالة', 'It depends on the age of the oldest'], ['لا أبداً', 'Never']], 1,
      ['إذا كانت تنتهي في ثوانٍ فلا بأس.', 'If they are done in seconds, it is fine.']),
    Q(['أي تغيير في الحدث آمن للقارئ القديم؟', 'Which change to an event is safe for an old reader?'],
      [['تغيير `status` إلى `state`', 'Renaming `status` to `state`'], ['إضافة حقل `city`', 'Adding a field `city`'], ['جعل `qty` نصاً', 'Turning `qty` into text']], 1,
      ['القارئ القديم يتجاهل ما لا يعرفه.', 'The old reader ignores what it does not know.']),
    Q(['ما فائدة كتابة الرسالة في outbox داخل المعاملة نفسها؟', 'Why write the message to the outbox in the same transaction?'],
      [['أسرع', 'It is faster'], ['إما أن يُحفظ الاثنان أو لا شيء', 'Either both are saved or neither'], ['يمنع التكرار عند المستلم', 'It stops doubles at the receiver']], 1,
      ['ومنع التكرار مهمة المستلم، برقم الحدث.', 'Stopping doubles is the receiver’s job, with the number of the event.']),
    Q(['ثلاث طبقات، وكل طبقة تحاول 4 مرات. كم نداء في أسوأ حالة؟', 'Three layers, each tries 4 times. How many calls in the worst case?'],
      ['12', '64', '7'], 1,
      ['4 × 4 × 4. لذلك نعيد المحاولة في طبقة واحدة.', '4 × 4 × 4. That is why we retry in one layer only.']),
    Q(['تطبيق صغير لفريق واحد وحمل خفيف. البداية الأفضل؟', 'A small app, one team, a light load. The best start?'],
      [['تطبيق واحد بوحدات واضحة', 'One application with clear modules'], ['خدمة لكل جدول', 'A service for every table'], ['Kafka أولاً', 'Kafka first']], 0,
      ['افصل لاحقاً عندما يظهر سبب له اسم.', 'Split later, when a reason with a name appears.'])
  ],
  weeks: [['n8n', 25, 4], ['n8n', 27, 2], ['n8n', 39, 3], ['js', 36, 5], ['python', 46, 4]],
  links: [
    { t: 'microservices.io: Transactional outbox', url: 'https://microservices.io/patterns/data/transactional-outbox.html' },
    { t: 'microservices.io: Saga', url: 'https://microservices.io/patterns/data/saga.html' },
    { t: 'W3C: Trace Context', url: 'https://www.w3.org/TR/trace-context/' },
    { t: 'OpenTelemetry: Observability primer', url: 'https://opentelemetry.io/docs/concepts/observability-primer/' },
    { t: 'Google: Site Reliability Engineering', url: 'https://sre.google/sre-book/table-of-contents/' },
    { t: 'Architecture decision records', url: 'https://adr.github.io/' }
  ]
});
})();
