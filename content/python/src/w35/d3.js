// Python week 35, day 3 — answer now, work later: what BackgroundTasks lose, a job that is written in the same transaction as its reason, one worker for each job and a lease for the one that dies, waits and an end for what fails, and a door for machines with one key each.
// Checked 2027-01-01 with Python 3.14.10, SQLite (WAL) and FastAPI 0.165.0 and 0.170.9; try_jobs.py was run with two workers, and one of them was killed at 40 %: the other took the job 30 s later as “try 2”. Celery 5.7 needs RabbitMQ or Redis and does not support Windows; arq is in maintenance only mode; Procrastinate keeps its jobs in PostgreSQL.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أجب الآن، واعمل بعد قليل', 'Answer now, and work a little later'),
  goal: B('تجيب المتجر في لحظة وتطبع ملصقه بعدها، ولا تضيع وظيفة إن انقطعت الكهرباء، ولا تُعمل مرتين لأن عاملين سألا معاً، وتعرف متى تتوقف عن المحاولة، وتستقبل رسائل السيارات ولو جاءت مرتين.',
    'You answer a shop in a moment and print its label afterwards. No job is lost when the power fails, and none is done twice because two workers asked at once. You know when to stop trying, and you take the messages of the vans even if they come twice.'),
  learn: [
    L(B('بعد الجواب: أسهل أداة، وما تضيّعه', 'After the answer: the easiest tool, and what it loses'),
      B('متجر يُدخل طرداً، والعمل بعده طويل: ملصق، ورسالة، وتقرير. لا تجعله ينتظر. وأسهل أداة في FastAPI هي `BackgroundTasks`: تضيف الدالة، فيُرسل الجواب، ثم تعمل الدالة في الخادم نفسه.\n\nانظر إلى المثال: وصل الجواب، وأُرسلت الرسالة، ثم انكسرت الثانية. **والثالثة لم تعمل أصلاً**: هي تعمل بالترتيب، وأول خطأ يوقف ما بعده. والمنادي لا يعرف شيئاً من هذا، فعنده `200`.\n\nوما لا تراه في المثال أخطر:\n\n- إن انقطعت الكهرباء، أو طال العمل أكثر من مهلة الإيقاف عند النشر (10 ثوانٍ في Docker)، ضاع الباقي بلا أثر.\n- لا مكان تسأل فيه: ماذا بقي؟ وماذا فشل؟\n- العمل الثقيل يأخذ من قوة الخادم الذي يجيب الزبائن.\n\n**متى تكفي إذن؟** لشيء قصير لا يحزن عليه أحد إن ضاع: سطر في إحصاء، أو حذف ملف مؤقت. وكل ما وعدت به إنساناً مكانه جدول.',
        'A shop brings a parcel, and the work after that is long: a label, a message, a report. Do not let it wait. The easiest tool in FastAPI is `BackgroundTasks`: you add a function, the answer is sent, and then the function runs in the same server.\n\nLook at the example: the answer arrived, the message was sent, and then the second one broke. **The third did not run at all**: they run in order, and the first error stops all that follow. The caller knows nothing of it, and has a `200`.\n\nWhat you do not see in the example is worse:\n\n- If the power fails, or if the work takes longer than the time to stop at a release (10 seconds in Docker), the rest is lost without a trace.\n- There is no place to ask: what is left? What has failed?\n- Heavy work takes strength from the server that answers the customers.\n\n**So when is it enough?** For something short that nobody will miss: a line of statistics, or a temporary file to delete. Whatever you have promised to a person belongs into a table.'),
      `from fastapi import BackgroundTasks, FastAPI
from fastapi.testclient import TestClient

app, log = FastAPI(), []

def thank_you(number):
    log.append(f"mail for {number} sent")

def tell_the_store(number):
    raise ConnectionError("the store does not answer")

def count_it(number):
    log.append(f"{number} is counted")

@app.post("/parcels/{number}")
def bring(number: int, later: BackgroundTasks):
    for work in (thank_you, tell_the_store, count_it):
        later.add_task(work, number)
    log.append(f"answer for {number} is ready")
    return {"number": number, "state": "waiting"}

web = TestClient(app, raise_server_exceptions=False)
answer = web.post("/parcels/7")
print("the caller got:", answer.status_code, answer.json())
print("what happened: ", log)
print("what is left to do, and where is it written? Nowhere.")`,
      B('رسالة «وصلنا دفعتك» كانت `BackgroundTask`. وحين يبطؤ خادم البريد تطول، ثم يأتي نشر جديد فيقطعها. الشكاوى قليلة ومتفرقة، فبقي السبب مجهولاً ثلاثة أشهر.', 'The message “we have your payment” was a `BackgroundTask`. When the mail server was slow it took long, and then a new release cut it off. There were few complaints, now and then, so for three months nobody knew why.'), { run: 1 }),
    L(B('الوعد والعمل في معاملة واحدة', 'The promise and the work in one transaction'),
      B('الحل **صف في جدول `job`** يقول ما يجب أن يُعمل، وعملية منفصلة اسمها **العامل** (worker) تأخذ الصفوف واحداً بعد آخر. هذا هو **task queue** في أبسط شكل.\n\nومتى تكتب الصف؟ **في المعاملة نفسها التي تكتب الطرد.** في المثال تنقطع الكهرباء بين السطرين. الطريقة الأولى تركت طرداً بلا ملصق إلى الأبد، ولا أحد يعرف. والثانية: إما الاثنان، وإما لا شيء، فيعيد المتجر الإرسال.\n\nلهذا الطابور هنا في قاعدة بياناتك، لا في خدمة أخرى: لا معاملة تجمع SQLite وخدمة بعيدة.\n\n**وماذا نجيب؟** ‏`202 Accepted`: «أخذته، ولم أنته منه». ومعه ترويسة `Location: /jobs/…`. والصفحة هناك هي **job status**: الحالة، والتقدّم بالمئة، ثم النتيجة أو الخطأ. فيصير تقرير من دقيقتين عدة طلبات سريعة، بدل طلب واحد يقطعه خادم وسيط بعد دقيقة.\n\n**ومتى تأخذ أداة جاهزة؟** جدول كهذا يكفي آلاف الوظائف في الساعة، وتفهم كل سطر فيه. ومع فريق كبير ومواعيد كثيرة: **Celery**، الأقدم والأكبر، وتحتاج إلى RabbitMQ أو Redis، ولا تدعم Windows. و**Procrastinate** تحفظ وظائفها في PostgreSQL، ففيها فكرة اليوم نفسها. و**arq** ما زالت في مشاريع كثيرة، وهي الآن في وضع الصيانة فقط.',
        'The answer is **a row in a table `job`** that says what has to be done, and a separate process, the **worker**, which takes the rows one after the other. This is a **task queue** in its simplest form.\n\nWhen do you write the row? **In the same transaction that writes the parcel.** In the example the power fails between the two lines. The first way left a parcel that never gets a label, and nobody knows. The second way: both of them, or nothing, and then the shop sends it again.\n\nThat is why the queue is in your own database here, and not in another service: no transaction covers both SQLite and a service far away.\n\n**And what do we answer?** `202 Accepted`: “I have taken it, and I am not done with it.” With it comes a header `Location: /jobs/…`. What is there is the **job status**: the state, the progress in percent, and in the end the result or the error. So a report of two minutes becomes a few quick requests, in place of a single one that a proxy cuts off after a minute.\n\n**When do you take something ready-made?** A table like this is enough for thousands of jobs an hour, and you understand every line of it. With a large team and many fixed times there is **Celery**, the oldest and the largest. It needs RabbitMQ or Redis, and does not support Windows. **Procrastinate** keeps its jobs in PostgreSQL, so it has the same idea as today. **arq** is still found in many projects, and is now in maintenance only mode.'),
      `import json
import sqlite3
from contextlib import contextmanager

db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript("""
CREATE TABLE parcel (id INTEGER PRIMARY KEY, city TEXT NOT NULL);
CREATE TABLE job (id INTEGER PRIMARY KEY, kind TEXT NOT NULL, data TEXT NOT NULL, state TEXT NOT NULL DEFAULT 'new');""")

@contextmanager
def transaction():
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
    except BaseException:
        db.execute("ROLLBACK")
        raise
    db.execute("COMMIT")

def add_parcel(city):
    return db.execute("INSERT INTO parcel (city) VALUES (?)", (city,)).lastrowid

def add_job(kind, **data):
    db.execute("INSERT INTO job (kind, data) VALUES (?, ?)", (kind, json.dumps(data)))

def one_after_the_other(city, power=True):
    number = add_parcel(city)
    if not power: raise SystemExit("the power fails")
    add_job("label", parcel=number)

def together(city, power=True):
    with transaction():
        one_after_the_other(city, power)

for bring in (one_after_the_other, together):
    db.executescript("DELETE FROM parcel; DELETE FROM job")
    bring("Jeddah")
    try:
        bring("Abha", power=False)
    except SystemExit as error:
        print(error)
    parcels, jobs = (db.execute(f"SELECT count(*) FROM {name}").fetchone()[0] for name in ("parcel", "job"))
    print(f"{bring.__name__:20} {parcels} parcels, {jobs} jobs:", "fine" if parcels == jobs else "a parcel that never gets a label")`,
      B('كُتب الطرد، ثم أُرسلت الوظيفة إلى Redis. في ليلة توقف Redis عشر دقائق: 140 طرداً بلا ملصق. ولا خطأ في أي سجل، لأن السطر كان داخل `try … except: pass`.', 'The parcel was written, and then the job was sent to Redis. One night Redis was down for ten minutes: 140 parcels without a label. There was no error in any log, as the line stood inside a `try … except: pass`.'), { run: 1 }),
    L(B('عاملان، ووظيفة واحدة', 'Two workers, and one job'),
      B('عاملان أسرع من واحد. ومعهما يظهر خطأ لا تراه على جهازك: كلاهما يسأل «ما التالي؟» في اللحظة نفسها، ويسمعان الجواب نفسه.\n\n**العلاج جملة واحدة تجد وتكتب:** ‏`UPDATE … WHERE id = (SELECT …) RETURNING id`. القاعدة تنفذ الكتابات واحدة بعد أخرى، فيرى الثاني ما كتبه الأول. وفي PostgreSQL تزيد `FOR UPDATE SKIP LOCKED`، فلا ينتظر أحدهما الآخر.\n\n**ومن مات؟** أخذ أ وظيفة ثم انقطعت كهرباؤه، والصف يقول `running` إلى الأبد. لذلك نعطي الوظيفة **إعارة** (lease): لك 30 ثانية، ثم هي لغيرك. والعامل الحي الذي يحتاج إلى وقت أطول يقول كل حين: «ما زلت هنا، ووصلت إلى 40%». في `jobs.py` اسم هذا `beat`.\n\n**ومن استيقظ متأخراً؟** نام أ دقيقة ثم قال: «انتهيت». في المثال رُفض، لأن `finish` تكتب بشرط: الوظيفة ما زالت باسمي. بلا هذا الشرط يكتب البطيء نتيجته فوق نتيجة السريع.\n\n**إذن قد تُعمل الوظيفة مرتين:** أنهى أ عمله كله، ومات قبل أن يقول. لا طابور يعدك بمرة واحدة بالضبط. وما تستطيعه أن تكون الثانية بلا ضرر: رقم الوظيفة مفتاح للطابعة فلا تطبع مرتين، والملصق يُكتب بشرط `WHERE label IS NULL`.',
        'Two workers are faster than one. With them comes a mistake that you never see on your own computer: both ask “what is next?” at the same moment, and hear the same answer.\n\n**The cure is one sentence that finds and writes:** `UPDATE … WHERE id = (SELECT …) RETURNING id`. The database does one write after the other, so the second sees what the first has written. In PostgreSQL you add `FOR UPDATE SKIP LOCKED`, and then neither waits for the other.\n\n**And if one dies?** A took a job, and then its power failed. The row says `running` for ever. That is why we **lend** the job (a lease): you have 30 seconds, and then it belongs to somebody else. A worker that is alive and needs longer says now and then: “I am still here, and I am at 40%.” In `jobs.py` this is called `beat`.\n\n**And if one wakes up late?** A slept for a minute, and then said: “done”. In the example it was refused, as `finish` writes on a condition: the job is still mine. Without the condition, the slow one writes its result over that of the fast one.\n\n**So a job may be done twice:** A did all of the work, and died before it could say so. No queue can promise you exactly once. What you can do is to make the second time harmless: the number of the job is a key for the printer, so it does not print twice, and we write the label on a condition: `WHERE label IS NULL`.'),
      `import sqlite3

db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript("CREATE TABLE job (id INTEGER PRIMARY KEY, state TEXT DEFAULT 'new', worker TEXT, lease_until REAL); INSERT INTO job DEFAULT VALUES; INSERT INTO job DEFAULT VALUES;")

# The wrong way: look, and then mark. Two workers look at the same moment.
look = "SELECT id FROM job WHERE state = 'new' ORDER BY id LIMIT 1"
seen = {worker: db.execute(look).fetchone()[0] for worker in ("A", "B")}
for worker, number in seen.items():
    db.execute("UPDATE job SET state = 'running', worker = ? WHERE id = ?", (worker, number))
print("look, then mark:", seen, "- one job is done twice")
db.execute("UPDATE job SET state = 'new', worker = NULL")

def take(worker, now, lease=30):
    """One sentence that finds the job and marks it. SQLite does one UPDATE after the other."""
    row = db.execute("""UPDATE job SET state = 'running', worker = ?, lease_until = ? WHERE id = (
        SELECT id FROM job WHERE state = 'new' OR (state = 'running' AND lease_until < ?) ORDER BY id LIMIT 1) RETURNING id""", (worker, now + lease, now)).fetchone()
    return row and row[0]

def finish(worker, number):
    done = db.execute("UPDATE job SET state = 'done' WHERE id = ? AND worker = ? AND state = 'running'", (number, worker)).rowcount
    return "done" if done else "too late: it is not yours any more"

print("one sentence:   ", {worker: take(worker, now=0) for worker in ("A", "B", "C")})
print("B:", finish("B", 2))
print("A has lost its power. After 20 s C asks:", take("C", now=20))
print("after 31 s C asks again:", take("C", now=31))
print("A wakes up:", finish("A", 1))
print("C:", finish("C", 1))`,
      B('عاملان، و`SELECT` ثم `UPDATE`. كل صباح وصل رابط الدفع مرتين إلى بعض الزبائن، ودفع بعضهم مرتين. وعلى جهاز المبرمج كان عامل واحد.', 'Two workers, with a `SELECT` and then an `UPDATE`. Each morning some customers got the link for paying twice, and some of them paid twice. On the computer of the programmer there was one worker.'), { run: 1 }),
    L(B('لاحقاً، ثم أبعد، ثم إنسان', 'Later, then later still, and then a person'),
      B('الطابعة خدمة لغيرك، وستقع يوماً. ماذا تفعل بوظيفة فشلت؟\n\n- **ليس فوراً.** من يعيد في اللحظة نفسها يضرب مريضاً. انتظر 5 ثوانٍ، ثم دقيقة.\n- **ليس إلى الأبد.** بعد ثلاث محاولات تصير `failed` ومعها نص الخطأ، وينظر إنسان.\n- **بلا أن يقف الباقون.** الوظيفة تعود إلى الجدول بموعد جديد (`due`)، والعامل يأخذ التالية. في المثال طُبعت Taif بينما Jeddah تنتظر.\n\n**والوظيفة المسمومة** (poison job) لا تنجح أبداً: هنا مدينة لا تعرفها الطابعة. اقرأ آخر سطر: بلا انتظار وبلا نهاية أخذت Atlantis كل المحاولات، وJeddah السليمة خلفها لم تُطبع.\n\nوأخبث منها وظيفة **تقتل العامل**: ملف ضخم يملأ الذاكرة. لا خطأ يُكتب، فتنتهي الإعارة، ويأخذها التالي فيموت. لذلك نعدّ المحاولة عند **الأخذ** لا عند الفشل، وبعد الثالثة يكتب `jobs.py`: ‏`the worker died each time`.\n\n**وكم يجب أن تطول المواعيد؟** أطول من العطل المعتاد. ‏5 ثم 60 تكفي خدمة أُعيد تشغيلها، ولا تكفي عطلاً من ساعة. راجع ما حدث فعلاً في الأشهر الماضية، ثم اختر.',
        'The printer is a service of somebody else, and one day it will be down. What do you do with a job that has failed?\n\n- **Not at once.** Whoever tries again in the same moment hits somebody who is ill. Wait for 5 seconds, and then for a minute.\n- **Not for ever.** After three tries it is `failed`, with the text of the error, and a person has a look.\n- **Without stopping the others.** The job goes back into the table with a new time (`due`), and the worker takes the next one. In the example, Taif was printed while Jeddah was waiting.\n\n**A poison job** can never work: here it is a city that the printer does not know. Read the last line: without a wait and without an end, Atlantis took all of the tries, and Jeddah, which was fine, was never printed.\n\nWorse still is a job that **kills its worker**: a huge file that fills the memory. No error is written, the lease runs out, and the next worker takes it and dies. That is why we count a try when the job is **taken**, and not when it fails. After the third one, `jobs.py` writes: `the worker died each time`.\n\n**And how long should the waits be?** Longer than the usual trouble. 5 and then 60 are enough for a service that was restarted, and not for an hour without it. Look at what really happened in the last months, and then choose.'),
      `import heapq

WAITS, MOST_TRIES = (5, 60), 3                        # after the first failure, and after the second

def run(jobs, printer, give_up=True):
    """Plays one worker. Returns what happened, and when."""
    now, queue, story = 0, [(0, n, name, 1) for n, name in enumerate(jobs)], []
    heapq.heapify(queue)
    while queue and now < 200:
        due, n, name, tries = heapq.heappop(queue)
        now = max(now, due) + 1                       # each try takes a second
        if printer(name, now):
            story.append(f"{now:3} s  {name}: done, try {tries}")
        elif tries == MOST_TRIES and give_up:
            story.append(f"{now:3} s  {name}: FAILED {tries} times, a person has to look")
        else:
            wait = WAITS[tries - 1] if give_up else 0
            heapq.heappush(queue, (now + wait, n, name, tries + 1) if give_up else (0, -1, name, tries + 1))
            story.append(f"{now:3} s  {name}: failed, again in {wait} s")
    return story

def printer(name, now):                               # it is ill until second 8, and it never prints for Atlantis
    return now > 8 and name != "Atlantis"

print("with waits, and an end:")
print(*run(["Jeddah", "Atlantis", "Taif"], printer), sep="\\n")
stuck = run(["Atlantis", "Jeddah", "Taif"], printer, give_up=False)
print(f"\\nat once, and without an end: {len(stuck)} tries for Atlantis, and Jeddah is", "done" if any("Jeddah: done" in line for line in stuck) else "still waiting")`,
      B('طابور بلا حد للمحاولات، ورسالة واحدة إلى رقم هاتف ناقص. في ليلة واحدة أُرسلت إلى خدمة الرسائل 400,000 مرة، والخدمة تحسب كل محاولة.', 'A queue without a limit, and one message to a phone number with a digit missing. In one night it was sent to the message service 400,000 times, and that service charges for each try.'), { run: 1 }),
    L(B('باب للآلات: مفتاح لكل سيارة', 'A door for machines: one key for each van'),
      B('السيارات ليست أشخاصاً. في كل واحدة جهاز يرسل «سُلّم» أو «عاد»، وشبكته تنقطع في الأنفاق. لهذا الباب أربع قواعد:\n\n1. **مفتاح لكل جهاز.** سُرقت سيارة؟ أوقف مفتاحها، ويعمل الباقي. يُعرض المفتاح مرة واحدة، ونحفظ بصمته. وبدايته واضحة (`van_`)، فيعرفه من يجده في سجل أو في كود منشور.\n2. **الجهاز يعدّ رسائله** ويحتفظ بها حتى يسمع جوابنا. لم يسمع؟ يرسل الدفعة نفسها. والمفتاح `(device, number)` في الجدول يجعل الإعادة بلا ضرر.\n3. **احفظ، ثم اشكر، ثم اعمل.** الرسائل ووظيفتها في معاملة واحدة، ثم `202`. من يشكر قبل الحفظ يكذب: الجهاز يمحو ما عنده بعد أن يسمعك.\n4. **المفتاح يقول من المتكلم، لا أن كلامه صحيح.** سيارة قد تتكلم عن طرد ليس فيها، أو سُلّم من قبل. رسالة كهذه تُكتب في `refused`، ولا توقف التي بعدها.\n\nوالترتيب من **الرقم**، لا من ساعة الجهاز: «سُلّم ثم عاد» و«عاد ثم سُلّم» قصتان مختلفتان، وساعات الأجهزة تخطئ. والأرقام تكشف شيئاً آخر: إن وصل 1 و3 فأنت تعرف أن 2 ضاعت.',
        'Vans are not people. In each one there is a device that sends “delivered” or “came back”, and its network is gone in a tunnel. This door has four rules:\n\n1. **One key for each device.** A van was stolen? Stop its key, and the others go on. The key is shown once, and we keep its hash. It has a clear beginning (`van_`), so that whoever finds it in a log or in published code knows what it is.\n2. **The device counts its messages**, and keeps them until it hears our answer. It heard nothing? It sends the same batch again. The key `(device, number)` in the table makes that harmless.\n3. **Store, then say thank you, and then work.** The messages and their job are in one transaction, and then comes the `202`. Whoever says thank you before storing is lying: the device deletes what it has as soon as it hears you.\n4. **The key says who is speaking, and not that it is true.** A van may speak of a parcel that it does not have, or that was delivered before. Such a message is written into `refused`, and does not stop those behind it.\n\nThe order comes from the **number**, and not from the clock of the device: “delivered, then came back” and “came back, then delivered” are two different stories, and the clocks of devices are wrong. The numbers show one more thing: if 1 and 3 have come, you know that 2 is missing.'),
      `import hashlib
import secrets
import sqlite3
from typing import Annotated
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.testclient import TestClient
from pydantic import BaseModel

db = sqlite3.connect(":memory:", check_same_thread=False, isolation_level=None)
db.executescript("""
CREATE TABLE device (name TEXT PRIMARY KEY, hash TEXT UNIQUE, stopped INTEGER DEFAULT 0);
CREATE TABLE message (device TEXT, number INTEGER, text TEXT, PRIMARY KEY (device, number));""")

def add_device(name):
    key = f"van_{secrets.token_urlsafe(32)}"
    db.execute("INSERT INTO device (name, hash) VALUES (?, ?)", (name, hashlib.sha256(key.encode()).hexdigest()))
    return key                                        # shown once. We keep only the hash

def device(x_van_key: Annotated[str, Header()] = ""):
    row = db.execute("SELECT name FROM device WHERE hash = ? AND NOT stopped", (hashlib.sha256(x_van_key.encode()).hexdigest(),)).fetchone()
    if row is None:
        raise HTTPException(401, "this key is not in use")
    return row[0]

class Message(BaseModel):
    number: int                                       # the van counts: 1, 2, 3 …
    text: str

app = FastAPI()

@app.post("/vans/messages", status_code=202)
def messages(batch: list[Message], name: Annotated[str, Depends(device)]):
    new = sum(db.execute("INSERT INTO message VALUES (?, ?, ?) ON CONFLICT DO NOTHING", (name, one.number, one.text)).rowcount for one in batch)
    return {"taken": new, "known already": len(batch) - new}

web, keys = TestClient(app), {name: add_device(name) for name in ("van 1", "van 2")}
batch = [{"number": 1, "text": "parcel 7 delivered"}, {"number": 2, "text": "parcel 9 came back"}]
send = lambda name: web.post("/vans/messages", json=batch, headers={"X-Van-Key": keys[name]}).json()
print("van 1:", send("van 1"))
print("van 1 did not hear our answer in the tunnel, and sends again:", send("van 1"))
print("van 2 counts for itself:", send("van 2"))
db.execute("UPDATE device SET stopped = 1 WHERE name = 'van 2'")
print("van 2 was stolen:", send("van 2"), "| van 1:", send("van 1"))
print("in the table:", db.execute("SELECT count(*) FROM message").fetchone()[0])`,
      B('100 جهاز بمفتاح واحد. باع أحدهم جهازاً قديماً، وفيه المفتاح. وتغييره كان يعني المرور على 99 سيارة في عشر مدن، فلم يغيّره أحد.', '100 devices with one key. Somebody sold an old device, and the key was in it. To change it meant to go to 99 vans in ten cities, so nobody did.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول ضع `count_it` قبل `tell_the_store` في القائمة.', 'In the first example, put `count_it` before `tell_the_store` in the list.', 'الآن عُدّ الطرد، ولم يعرف المخزن. غيّرت الترتيب، فتغيّر من يضيع. ولا سطر يخبرك بذلك.', 'Now the parcel was counted, and the store still does not know. You changed the order, and so you changed who loses. And no line tells you of it.'),
    P('في المثال الثاني اجعل `one_after_the_other` تكتب الوظيفة أولاً ثم الطرد. هل حُلّت المشكلة؟', 'In the second example, let `one_after_the_other` write the job first, and then the parcel. Does that solve it?', 'لا: صارت وظيفة بلا طرد، وعامل يبحث عن طرد لا وجود له. لا ترتيب صحيح لسطرين منفصلين، بل معاملة واحدة.', 'No: now there is a job without a parcel, and a worker who looks for something that does not exist. Two separate lines have no right order. There is only one transaction.'),
    P('في المثال الثالث جرّب `lease=100`، ثم `lease=5`.', 'In the third example, try `lease=100`, and then `lease=5`.', 'مع 100 لا يأخذها C بعد 31 ثانية، فالزبون ينتظر ميتاً. ومع 5 يأخذها وA ما زال يعمل: عمل مزدوج. اختر زمناً أطول من العمل المعتاد، واستعمل `beat` للطويل.', 'With 100, C does not get it after 31 seconds, and the customer waits for somebody who is dead. With 5, C takes it while A is still at work: it is done twice. Choose a time that is longer than the usual work, and use `beat` for the long one.'),
    P('في المثال الرابع اجعل الطابعة مريضة حتى الثانية 80.', 'In the fourth example, let the printer be ill until second 80.', 'الثلاثة `FAILED`، مع أن اثنتين سليمتان. ثلاث محاولات في 66 ثانية لا تكفي. أضف 600 و3600 إلى `WAITS`، وزد `MOST_TRIES`.', 'All three are `FAILED`, though two of them are fine. Three tries within 66 seconds are not enough. Add 600 and 3600 to `WAITS`, and raise `MOST_TRIES`.'),
    P('شغّل `try_jobs.py add`، ثم `try_jobs.py work` في طرفيتين. أغلق إحداهما عند 40%.', 'Run `try_jobs.py add`, and then `try_jobs.py work` in two terminals. Close one of them at 40%.', 'الثانية تكمل وظائفها، وبعد نحو 30 ثانية تأخذ المتروكة: `try 2: 10 %`. بدأت من أولها، لأن التقدّم كان في عقل من مات.', 'The other one goes on with its jobs, and after about 30 seconds it takes the one that was left: `try 2: 10 %`. It began again, as the progress was in the head of the one that died.'),
    P('في المثال الخامس أرسل الدفعة من `van 1` مرة ثالثة وفيها رسالة جديدة رقمها 4.', 'In the fifth example, send the batch of `van 1` a third time, with one new message that has the number 4.', '`taken: 1` و`known already: 2`. والرقم 3 لم يصل بعد، وأنت تعرف ذلك من العدّ وحده.', '`taken: 1` and `known already: 2`. Number 3 has not come yet, and you know that from the counting alone.')
  ],
  drills: [
    D(B('اكتب `take(db, now)`: تعيد رقم أقدم وظيفة حان موعدها (`state = \'new\'` و`due <= now`، الأقدم `due` ثم الأصغر `id`) وتجعلها `running`، أو `None`. بين كل استعلامين لك يعمل عامل آخر، فاجعلها **جملة واحدة**.', 'Write `take(db, now)`: it returns the number of the oldest job that is due (`state = \'new\'` and `due <= now`, the oldest `due` first, and then the smallest `id`) and makes it `running`, or returns `None`. Another worker is at work between any two queries of yours, so make it **one sentence**.'),
      `def take(db, now):
    row = db.execute("SELECT id FROM job WHERE state = 'new' AND due <= ? ORDER BY due, id LIMIT 1", (now,)).fetchone()
    if row is None:
        return None
    db.execute("UPDATE job SET state = 'running' WHERE id = ?", row)
    return row[0]`,
      { test: `import sqlite3
class Busy:
    """A database on which somebody else works, too: after each query of yours, they take a job."""
    def __init__(self, rows, rival):
        self.db, self.rival, self.theirs = sqlite3.connect(":memory:", isolation_level=None), rival, []
        self.db.execute("CREATE TABLE job (id INTEGER PRIMARY KEY, due REAL, state TEXT DEFAULT 'new')")
        self.db.executemany("INSERT INTO job (id, due) VALUES (?, ?)", rows)
    def execute(self, sql, values=()):
        answer = self.db.execute(sql, values).fetchall()
        if self.rival:
            self.theirs += self.db.execute("UPDATE job SET state = 'running' WHERE id = (SELECT id FROM job WHERE state = 'new' AND due <= 10 ORDER BY due, id LIMIT 1) RETURNING id").fetchall()
        class Result:
            fetchone = lambda self: answer[0] if answer else None
            fetchall = lambda self: answer
        return Result()
quiet = Busy([(1, 5), (2, 3), (3, 3), (4, 99)], rival=False)
assert [take(quiet, 10) for _ in range(4)] == [2, 3, 1, None], "the oldest first, and 4 is not due"
assert take(quiet, 99) == 4
both = Busy([(n, 1) for n in range(1, 9)], rival=True)
mine = [take(both, 10) for _ in range(4)]
theirs = [n for (n,) in both.theirs]
assert not set(mine) & set(theirs), f"you have {mine}, and they have {theirs}"
assert None not in mine` },
      [B('ضع `SELECT` داخل `UPDATE`: ‏`WHERE id = (SELECT id FROM job …)`.', 'Put the `SELECT` inside the `UPDATE`: `WHERE id = (SELECT id FROM job …)`.'), B('`RETURNING id` يعيد الصف الذي كتبته، فتقرؤه بـ `fetchone()`.', '`RETURNING id` gives back the row that you wrote, and you read it with `fetchone()`.')],
      `def take(db, now):
    row = db.execute("""UPDATE job SET state = 'running' WHERE id = (
        SELECT id FROM job WHERE state = 'new' AND due <= ? ORDER BY due, id LIMIT 1) RETURNING id""", (now,)).fetchone()
    return row[0] if row else None`),
    D(B('اكتب `after_failure(job, error, now)`. ‏`job` قاموس فيه `tries` (محاولات تمت). أعد قاموساً جديداً: خطأ من نوع `Hopeless`، أو ثالث محاولة ⇐ `state` هي `"failed"`. وإلا `"new"` و`due = now + wait`، والانتظار 5 بعد الأولى و60 بعد الثانية. وفي الحالتين `error` نص مثل `"ValueError: no paper"`. ولا تغيّر القاموس الأصلي.', 'Write `after_failure(job, error, now)`. The `job` is a dictionary with `tries` (those that were made). Return a new dictionary: for an error of the kind `Hopeless`, or after the third try, the `state` is `"failed"`. Else it is `"new"` with `due = now + wait`, where the wait is 5 after the first try and 60 after the second. In both cases `error` is a text such as `"ValueError: no paper"`. Do not change the dictionary that you got.'),
      `class Hopeless(Exception):
    """Trying again will not help."""

def after_failure(job, error, now):
    job["state"] = "new"
    job["due"] = now
    return job`,
      { test: `job = {"id": 7, "tries": 1, "state": "running", "due": 0}
one = after_failure(job, ValueError("no paper"), 100)
assert (one["state"], one["due"], one["error"], one["id"]) == ("new", 105, "ValueError: no paper", 7)
assert job == {"id": 7, "tries": 1, "state": "running", "due": 0}, "the old one stays as it was"
assert after_failure({**job, "tries": 2}, ConnectionError("x"), 100)["due"] == 160
last = after_failure({**job, "tries": 3}, ConnectionError("x"), 100)
assert last["state"] == "failed" and last["error"] == "ConnectionError: x"
class NoSuchCity(Hopeless): ...
assert after_failure(job, NoSuchCity("Atlantis"), 100)["state"] == "failed", "a kind of Hopeless is hopeless, too"
assert after_failure({**job, "tries": 9}, ValueError(), 0)["state"] == "failed"` },
      [B('`isinstance(error, Hopeless) or job["tries"] >= 3`', '`isinstance(error, Hopeless) or job["tries"] >= 3`'), B('`WAITS = (5, 60)` ثم `WAITS[job["tries"] - 1]`. و`{**job, …}` قاموس جديد.', '`WAITS = (5, 60)`, and then `WAITS[job["tries"] - 1]`. `{**job, …}` is a new dictionary.')],
      `WAITS, MOST = (5, 60), 3

class Hopeless(Exception):
    """Trying again will not help."""

def after_failure(job, error, now):
    text = f"{type(error).__name__}: {error}"
    if isinstance(error, Hopeless) or job["tries"] >= MOST:
        return {**job, "state": "failed", "error": text}
    return {**job, "state": "new", "due": now + WAITS[job["tries"] - 1], "error": text}`),
    D(B('وظيفة طويلة يجب أن تقول إنها حية. اكتب `work(items, do, beat, clock, every=10)`: تنادي `do(item)` لكل عنصر بالترتيب، وتنادي `beat(percent)` **قبل** أي عنصر إن مرت `every` ثوانٍ أو أكثر منذ آخر `beat` (أو منذ البداية). والنسبة عدد صحيح لما انتهى. وأعد قائمة ما أعادته `do`.', 'A long job has to say that it is alive. Write `work(items, do, beat, clock, every=10)`: it calls `do(item)` for each item in order, and calls `beat(percent)` **before** an item if `every` seconds or more have passed since the last `beat` (or since the start). The percent is a whole number for what is done. Return a list of what `do` returned.'),
      `def work(items, do, beat, clock, every=10):
    done = []
    for item in items:
        beat(len(done))
        done.append(do(item))
    return done`,
      { test: `class Clock:
    now = 1000.0
    def __call__(self): return self.now
def trial(seconds, every=10):
    clock, beats = Clock(), []
    def do(s):
        clock.now += s
        return s * 2
    answer = work(seconds, do, lambda percent: beats.append((clock.now - 1000, percent)), clock, every)
    assert answer == [s * 2 for s in seconds]
    return beats
assert trial([4] * 10) == [(12, 30), (24, 60), (36, 90)], trial([4] * 10)
assert trial([1] * 5) == [], "a short job has nothing to say"
assert trial([10, 10, 10]) == [(10, 33), (20, 66)] and trial([]) == []
assert trial([25, 1, 1, 9, 1]) == [(25, 20), (36, 80)], "10 seconds after the last beat, and not after the last item"` },
      [B('احفظ وقت آخر `beat`، وابدأ به من `clock()` قبل الحلقة.', 'Keep the time of the last `beat`, and begin with `clock()` before the loop.'), B('`len(done) * 100 // len(items)`', '`len(done) * 100 // len(items)`')],
      `def work(items, do, beat, clock, every=10):
    items, done, last = list(items), [], clock()
    for item in items:
        if clock() - last >= every:
            beat(len(done) * 100 // len(items))
            last = clock()
        done.append(do(item))
    return done`),
    D(B('اكتب `receive(db, device, batch)`: تحفظ كل رسالة في `message (device, number, data)` ووظيفة واحدة في `job (data)` فيها أرقام **الجديدة** فقط (`json.dumps` لقائمة)، في معاملة واحدة. أعد `(new, known)`. لا وظيفة إن لم يكن هناك جديد. ورسالة بلا `number` ترفع `KeyError`، ولا يبقى شيء من الدفعة. الاتصال بـ `isolation_level=None`.', 'Write `receive(db, device, batch)`: it stores each message in `message (device, number, data)`, and one job in `job (data)` with the numbers of the **new** ones only (`json.dumps` of a list), in one transaction. Return `(new, known)`. If nothing is new there is no job. A message without a `number` raises a `KeyError`, and then nothing of the batch stays. The connection has `isolation_level=None`.'),
      `import json

def receive(db, device, batch):
    for message in batch:
        db.execute("INSERT INTO message VALUES (?, ?, ?)", (device, message["number"], json.dumps(message)))
    db.execute("INSERT INTO job VALUES (?)", (json.dumps([m["number"] for m in batch]),))
    return len(batch), 0`,
      { test: `import json, sqlite3
db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript("CREATE TABLE message (device TEXT, number INTEGER, data TEXT, PRIMARY KEY (device, number)); CREATE TABLE job (data TEXT)")
count = lambda table: db.execute(f"SELECT count(*) FROM {table}").fetchone()[0]
jobs = lambda: [json.loads(d) for (d,) in db.execute("SELECT data FROM job")]
assert receive(db, "van 1", [{"number": 1, "state": "delivered"}, {"number": 2}]) == (2, 0) and jobs() == [[1, 2]]
assert receive(db, "van 1", [{"number": 1}, {"number": 2}]) == (0, 2) and len(jobs()) == 1, "nothing new, no job"
assert receive(db, "van 1", [{"number": 2}, {"number": 3}, {"number": 3}]) == (1, 2) and jobs()[-1] == [3]
assert receive(db, "van 2", [{"number": 1}]) == (1, 0), "each van counts for itself"
assert json.loads(db.execute("SELECT data FROM message WHERE device = 'van 1' AND number = 1").fetchone()[0])["state"] == "delivered", "what came first stays"
before = count("message"), count("job")
try:
    receive(db, "van 1", [{"number": 8}, {"state": "delivered"}])
    raise AssertionError("a message without a number")
except KeyError:
    pass
assert (count("message"), count("job")) == before and not db.in_transaction, "all of it, or nothing"` },
      [B('`INSERT … ON CONFLICT DO NOTHING`، ثم `.rowcount` يقول هل كُتب شيء.', '`INSERT … ON CONFLICT DO NOTHING`, and then `.rowcount` says whether something was written.'), B('`BEGIN IMMEDIATE`، ثم `try`، وعند أي خطأ `ROLLBACK` ثم `raise`.', '`BEGIN IMMEDIATE`, then a `try`, and at any error a `ROLLBACK` and then `raise`.')],
      `import json

def receive(db, device, batch):
    db.execute("BEGIN IMMEDIATE")
    try:
        new = [m["number"] for m in batch if db.execute("INSERT INTO message VALUES (?, ?, ?) ON CONFLICT DO NOTHING", (device, m["number"], json.dumps(m))).rowcount]
        if new:
            db.execute("INSERT INTO job VALUES (?)", (json.dumps(new),))
    except BaseException:
        db.execute("ROLLBACK")
        raise
    db.execute("COMMIT")
    return len(new), len(batch) - len(new)`),
    D(B('السيارة تعدّ رسائلها من 1. اكتب `missing(numbers)`: تأخذ الأرقام التي وصلت (بأي ترتيب، وقد تتكرر)، وتعيد الفجوات حتى أكبر رقم، كأزواج `(من، إلى)`.', 'A van counts its messages from 1. Write `missing(numbers)`: it takes the numbers that have come (in any order, and some of them twice), and returns the gaps up to the largest number, as pairs `(from, to)`.'),
      `def missing(numbers):
    return [n for n in range(1, max(numbers)) if n not in numbers]`,
      { test: `assert missing([1, 2, 5, 6, 9]) == [(3, 4), (7, 8)], missing([1, 2, 5, 6, 9])
assert missing([3, 1, 2, 2]) == [] and missing([]) == []
assert missing([4]) == [(1, 3)], "the first ones are missing, too"
assert missing([2, 4, 4, 1]) == [(3, 3)]
assert missing([1, 1_000_000_000]) == [(2, 999_999_999)], "do not count them one by one"` },
      [B('رتّب الأرقام بلا تكرار: `sorted(set(numbers))`.', 'Sort them without repeats: `sorted(set(numbers))`.'), B('قارن كل رقم بالذي قبله، وابدأ من 0.', 'Compare each number with the one before it, and begin with 0.')],
      `def missing(numbers):
    gaps, before = [], 0
    for number in sorted(set(numbers)):
        if number > before + 1:
            gaps.append((before + 1, number - 1))
        before = number
    return gaps`)
  ],
  code: [
    C(B('`jobs.py`: طابور في جدول، بإعارة ومواعيد ونهاية', '`jobs.py`: a queue in a table, with a lease, waits and an end'), `"""jobs.py: work that waits in a table. It survives a power cut, is done by one worker at a time, and gives up in the end."""
import json
import secrets
import sqlite3
import time
from collections.abc import Callable
from dataclasses import dataclass

from database import transaction

SCHEMA = """
CREATE TABLE IF NOT EXISTS job (
    id TEXT PRIMARY KEY, kind TEXT NOT NULL, data TEXT NOT NULL, shop TEXT, key TEXT UNIQUE,
    state TEXT NOT NULL DEFAULT 'new' CHECK (state IN ('new', 'running', 'done', 'failed')),
    tries INTEGER NOT NULL DEFAULT 0, due REAL NOT NULL, lease TEXT, lease_until REAL,
    progress INTEGER NOT NULL DEFAULT 0, result TEXT, error TEXT) STRICT;
CREATE INDEX IF NOT EXISTS job_due ON job (state, due);
"""
LEASE, MOST_TRIES, WAITS = 30.0, 3, (5, 60)                        # seconds of a lease, and the waits after the first and the second failure


class Lost(Exception):
    """Our lease has run out, and another worker has the job."""


@dataclass(frozen=True)
class Job:
    id: str
    kind: str
    data: dict
    tries: int
    lease: str


def add(db: sqlite3.Connection, kind: str, data: dict, now: float, shop: str | None = None, key: str | None = None) -> str:
    """Call it inside the transaction that makes the work necessary. The same key gives the same job."""
    made = secrets.token_hex(8)
    db.execute("INSERT INTO job (id, kind, data, shop, key, due) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (key) DO NOTHING", (made, kind, json.dumps(data), shop, key, now))
    return made if key is None else db.execute("SELECT id FROM job WHERE key = ?", (key,)).fetchone()[0]


def take(db: sqlite3.Connection, now: float, lease: float = LEASE) -> Job | None:
    """The next job, for us alone. One UPDATE finds it and marks it, so two workers never get the same one."""
    with transaction(db):
        db.execute("UPDATE job SET state = 'failed', error = 'the worker died each time' WHERE state = 'running' AND lease_until < ? AND tries >= ?", (now, MOST_TRIES))
        row = db.execute("""UPDATE job SET state = 'running', tries = tries + 1, lease = ?, lease_until = ?, progress = 0 WHERE id = (
            SELECT id FROM job WHERE (state = 'new' AND due <= ?) OR (state = 'running' AND lease_until < ?) ORDER BY due, rowid LIMIT 1)
            RETURNING id, kind, data, tries, lease""", (secrets.token_hex(8), now + lease, now, now)).fetchone()
    return Job(row["id"], row["kind"], json.loads(row["data"]), row["tries"], row["lease"]) if row else None


def _mine(db: sqlite3.Connection, job: Job, change: str, *values: object) -> None:
    if db.execute(f"UPDATE job SET {change} WHERE id = ? AND lease = ? AND state = 'running'", (*values, job.id, job.lease)).rowcount == 0:
        raise Lost(job.id)


def beat(db: sqlite3.Connection, job: Job, progress: int, now: float, lease: float = LEASE) -> None:
    """“I am still here, and this far.” Call it more often than the lease is long."""
    _mine(db, job, "progress = ?, lease_until = ?", progress, now + lease)


def finish(db: sqlite3.Connection, job: Job, result: dict) -> None:
    _mine(db, job, "state = 'done', progress = 100, result = ?, error = NULL", json.dumps(result))


def fail(db: sqlite3.Connection, job: Job, error: str, now: float, for_good: bool = False) -> None:
    """Later, then later still, and then a person has to look."""
    if for_good or job.tries >= MOST_TRIES:
        _mine(db, job, "state = 'failed', error = ?", error)
    else:
        _mine(db, job, "state = 'new', error = ?, due = ?", error, now + WAITS[job.tries - 1])


def step(db: sqlite3.Connection, work: dict[str, Callable[[sqlite3.Connection, Job], dict]], clock: Callable[[], float] = time.time) -> bool:
    """One job, if there is one. An error in a job is written down with the job, and never stops the worker."""
    job = take(db, clock())
    if job is None:
        return False
    try:
        if job.kind not in work:
            fail(db, job, f"nobody knows how to do “{job.kind}”", clock(), for_good=True)
        else:
            finish(db, job, work[job.kind](db, job))
    except Lost:
        pass                                                       # somebody else has it: our result is not needed
    except Exception as error:
        try:
            fail(db, job, f"{type(error).__name__}: {error}", clock())
        except Lost:
            pass
    return True


def look(db: sqlite3.Connection, number: str) -> dict | None:
    """How far is it? The text in \`error\` is for us: it may name our machines. Think before you show it to a customer."""
    row = db.execute("SELECT id, kind, shop, state, tries, progress, result, error FROM job WHERE id = ?", (number,)).fetchone()
    return {**dict(row), "result": json.loads(row["result"]) if row["result"] else None} if row else None`, { show: 1 }),
    C(B('`ingest.py`: باب الآلات', '`ingest.py`: the door for machines'), `"""ingest.py: a door for machines. One key for each device, and what they send is stored before we say thank you."""
import hashlib
import json
import secrets
import sqlite3

from problems import NotKnown

SCHEMA = """
CREATE TABLE IF NOT EXISTS device (name TEXT PRIMARY KEY, hash TEXT NOT NULL UNIQUE, stopped INTEGER NOT NULL DEFAULT 0) STRICT;
CREATE TABLE IF NOT EXISTS message (                               -- handled: its work is done, and this was written together with the work
    device TEXT NOT NULL REFERENCES device (name), number INTEGER NOT NULL, at REAL NOT NULL, data TEXT NOT NULL, handled INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (device, number)) STRICT;
"""


def add_device(db: sqlite3.Connection, name: str) -> str:
    """Shows the key once. If a van is stolen, we stop its key, and all others go on."""
    key = f"van_{secrets.token_urlsafe(32)}"
    db.execute("INSERT INTO device (name, hash) VALUES (?, ?) ON CONFLICT (name) DO UPDATE SET hash = excluded.hash, stopped = 0", (name, hashlib.sha256(key.encode()).hexdigest()))
    return key


def device(db: sqlite3.Connection, key: str) -> str:
    row = db.execute("SELECT name FROM device WHERE hash = ? AND NOT stopped", (hashlib.sha256(key.encode()).hexdigest(),)).fetchone()
    if row is None:
        raise NotKnown("This key is not in use.")
    return row["name"]


def keep(db: sqlite3.Connection, name: str, messages: list[dict], now: float) -> list[int]:
    """Stores them, and returns the numbers that are new. A device without an answer sends again, so a number may come twice."""
    return [message["number"] for message in messages if db.execute("INSERT INTO message (device, number, at, data) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING", (name, message["number"], now, json.dumps(message))).rowcount]`, { show: 1 }),
    C(B('`try_jobs.py`: راقب عاملين، وأوقف أحدهما', '`try_jobs.py`: watch two workers, and stop one of them'), `"""try_jobs.py: watch the queue at work. First: python try_jobs.py add        Then in two terminals: python try_jobs.py work"""
import sqlite3
import sys
import time

import jobs
from database import connect


def slow(db: sqlite3.Connection, job: jobs.Job) -> dict:
    for part in range(1, 11):
        time.sleep(1)
        jobs.beat(db, job, part * 10, time.time())
        print(f"job {job.data['number']}, try {job.tries}: {part * 10} %", flush=True)
    return {"number": job.data["number"]}


if __name__ == "__main__":
    db = connect("try_jobs.sqlite")
    db.executescript(jobs.SCHEMA)
    if sys.argv[1:] == ["add"]:
        for number in range(1, 5):
            jobs.add(db, "slow", {"number": number}, time.time())
    else:
        while True:
            if not jobs.step(db, {"slow": slow}):
                print("nothing to do", flush=True)
                time.sleep(5)`, { show: 1 })
  ],
  words: [
    W('task queue', 'أعمال تنتظر في مكان محفوظ، وعمال يأخذونها', 'work that waits in a safe place, and workers who take it', 'The label goes into the task queue.'),
    W('202 Accepted', 'أخذتُ الطلب، ولم أنته منه بعد', 'the server has taken the request, and is not done with it', 'The report answers with 202 Accepted and an address.'),
    W('job status', 'صفحة تقول أين وصلت الوظيفة وما نتيجتها', 'a page that says how far a job is, and what came of it', 'Ask for the job status every few seconds.'),
    W('Celery', 'أشهر طابور أعمال جاهز في Python، يحتاج إلى RabbitMQ أو Redis', 'the best known ready-made task queue in Python, which needs RabbitMQ or Redis', 'The large team runs its jobs with Celery.'),
    W('lease', 'إعارة لوقت محدد: إن مات العامل عادت الوظيفة', 'a loan for a limited time: if the worker dies, the job comes back', 'The lease ran out, so another worker took the job.'),
    W('poison job', 'وظيفة لا تنجح أبداً، وقد توقف كل ما خلفها', 'a job that can never work, and may stop all those behind it', 'After three tries the poison job waits for a person.')
  ],
  read: [
    R('FastAPI: Background Tasks', 'https://fastapi.tiangolo.com/tutorial/background-tasks/', 'الأداة السهلة، وفي آخر الصفحة تحذير قصير: متى تحتاج إلى أكبر منها.', 'The easy tool. At the end of the page there is a short warning: when you need something larger.'),
    R('Celery: Introduction', 'https://docs.celeryq.dev/en/stable/getting-started/introduction.html', 'اقرأ «What’s a Task Queue?» و«What do I need?». ستعرف الآن معنى كل كلمة فيهما.', 'Read “What’s a Task Queue?” and “What do I need?”. By now you know what each word in them means.')
  ],
  challenge: B('في `jobs.py` أضف `class Hopeless(Exception)`: إن رفعتها الوظيفة فشلت فوراً بلا محاولة ثانية. ثم اكتب لها اختباراً. وفكّر: من يقرر أن الخطأ بلا أمل، الوظيفة أم الطابور؟',
    'In `jobs.py`, add a `class Hopeless(Exception)`: if a job raises it, it fails at once, without a second try. Then write a test for it. And think: who decides that an error is hopeless, the job or the queue?'),
  quiz: [
    Q(B('انكسرت دالة في `BackgroundTasks`. ماذا يرى من أرسل الطلب؟', 'A function in `BackgroundTasks` has broken. What does the one who sent the request see?'), [B('لا شيء: جوابه وصل قبلها', 'Nothing: the answer came before it'), B('`500` بعد بضع ثوانٍ', 'A `500`, after some seconds of waiting'), B('جواباً ثانياً فيه الخطأ', 'A second answer with the error'), B('`202` بدل `200`', 'A `202` in place of a `200`')], B('خرج الجواب قبل أن تبدأ. والوظائف التي بعدها في القائمة لم تعمل أيضاً.', 'The answer went out before it began. And those after it in the list did not run, either.')),
    Q(B('أي عمل تقبل أن تضعه في `BackgroundTasks`؟', 'Which work may go into `BackgroundTasks`?'), [B('عدّ الزيارات لصفحة', 'Counting the visits of a page'), B('إرسال تأكيد الدفع', 'Sending the receipt of a payment'), B('طباعة ملصق الطرد', 'Printing the label of a parcel'), B('إرجاع مبلغ إلى زبون', 'Giving money back to a customer')], B('إن ضاع عدّ زيارة فلا أحد يتأذى. والثلاثة الأخرى وعود، فمكانها صف في جدول.', 'If one visit is not counted, nobody is hurt. The other three are promises, and belong into a row of a table.')),
    Q(B('لماذا تُكتب الوظيفة في معاملة الطرد نفسها؟', 'Why is the job written in the same transaction as the parcel?'), [B('كي لا يوجد أحدهما بلا الآخر', 'So that neither is there without the other'), B('لأن معاملة واحدة أسرع من اثنتين', 'As one transaction is much faster than two'), B('كي يأخذها العامل قبل غيرها', 'So that the worker takes it first'), B('لأن SQLite لا تقبل معاملتين', 'As SQLite does not take two of them')], B('بين سطرين منفصلين لحظة قد تنقطع فيها الكهرباء. وفي المعاملة لا توجد هذه اللحظة.', 'Between two separate lines there is a moment in which the power may fail. In a transaction there is no such moment.')),
    Q(B('وصل رابط الدفع مرتين إلى بعض الزبائن، منذ أن أضفتم عاملاً ثانياً. أين تنظر أولاً؟', 'Since you have a second worker, some customers get the link for paying twice. Where do you look first?'), [B('في الأخذ: `SELECT` ثم `UPDATE`', 'At the taking: a `SELECT`, then an `UPDATE`'), B('في خدمة البريد: قد تكرر الرسائل', 'At the mail service: it may send some of them twice'), B('في المتصفح: ضغطوا الزر مرتين', 'At the browser: they pressed twice'), B('في `due`: المواعيد قريبة جداً', 'At `due`: the times are too close')], B('سؤال ثم كتابة: بينهما يسأل الثاني ويسمع الجواب نفسه. الجملة الواحدة تغلق الفجوة.', 'A question, and then a write: in between, the second one asks and hears the same answer. One sentence closes the gap.')),
    Q(B('الإعارة 30 ثانية، والوظيفة تحتاج إلى 3 دقائق، ولا تنادي `beat`. ماذا يحدث؟', 'The lease is 30 seconds, the job needs 3 minutes, and it does not call `beat`. What happens?'), [B('يبدؤها عامل ثانٍ، فتُعمل مرتين', 'A second worker starts it, so it is done twice'), B('تتوقف عند الثانية 30 وتبدأ غداً', 'It stops at second 30, and begins tomorrow'), B('يرفض الطابور أن يضيفها أصلاً', 'The queue refuses to add it at all'), B('تنتظر القاعدة حتى تنتهي هي', 'The database waits until it is done')], B('بعد 30 ثانية تبدو كأن صاحبها مات. والعامل الأول ما زال يعمل، ولا يعرف أنه خسرها حتى يحاول الكتابة.', 'After 30 seconds it looks as if its owner had died. The first worker is still at it, and does not know that it has lost the job until it tries to write.')),
    Q(B('سيارة لم تسمع جوابك، وأرسلت الدفعة نفسها. ماذا تفعل؟', 'A van did not hear your answer, and sends the same batch. What do you do?'), [B('أحفظ الجديد فقط، وأجيب `202`', 'Store what is new, and answer `202`'), B('أجيب `409`: هذه الدفعة مكررة', 'Answer `409`: this batch is a repeat'), B('أحفظها ثانية، وأنظف الجدول ليلاً', 'Store it again, and tidy up at night'), B('أوقف مفتاحها، فهذا سلوك غريب', 'Stop its key, as this is strange')], B('الإعادة سلوك سليم من جهاز لم يسمع. و`409` تجعله يعيد إلى الأبد، لأنه لا يعرف ما وصل.', 'To send again is right for a device that heard nothing. With a `409` it would go on for ever, as it does not know what has arrived.')),
    T(B('ما الرمز الذي يقول: «أخذت الطلب، ولم أنته منه بعد»؟', 'Which code says: “I have taken it, and I am not done with it yet”?'), ['202', '202 Accepted'], B('ومعه `Location` لمكان تسأل فيه. بلا هذا العنوان يبقى المنادي مع وعد لا يستطيع متابعته.', 'With it comes a `Location` where you can ask. Without that address the caller has a promise, and no way to follow it.')),
    T(B('المواعيد 5 ثم 60 ثانية، وثلاث محاولات، وكل محاولة تفشل فوراً. بعد كم ثانية من الأولى يستسلم الطابور؟', 'The waits are 5 and then 60 seconds, with three tries, and each try fails at once. How many seconds after the first one does the queue give up?'), ['65', '65 s'], B('0، ثم 5، ثم 65. عطل من دقيقتين يكفي ليُفشل كل وظائفك السليمة. هل هذا ما تريد؟', '0, then 5, then 65. Two minutes of trouble are enough to fail all of your good jobs. Is that what you want?'), null, 'print(5 + 60)'),
    O(B('رتّب ما يفعله الخادم بدفعة من سيارة.', 'Put what the server does with a batch of a van in order.'), [B('يعرف السيارة من مفتاحها', 'It knows the van by its key'), B('يفحص شكل الرسائل', 'It checks the shape of the messages'), B('يحفظها مع وظيفتها في معاملة', 'It stores them with their job in a transaction'), B('يجيب `202`', 'It answers `202`'), B('ينقل العامل حالة كل طرد', 'The worker changes the state of each parcel')], B('الشكر بعد الحفظ وقبل العمل. قبل الحفظ كذب، وبعد العمل انتظار طويل على شبكة ضعيفة.', 'Thank you comes after storing and before the work. Before storing it is a lie, and after the work it is a long wait on a weak network.'))
  ]
};
