// Python week 40, day 4 — work that takes longer than one message: a ticket that is written down first, a worker with signs of life, who asks how far it is and how often, stopping half way, and the tasks of the protocol.
// Checked 2027-01-01 with Python 3.14.10 and mcp 2.4.1: 13 tests, and one run with real programs in which the worker was killed half way. The shape of tasks was read in the extension io.modelcontextprotocol/tasks (schema of 2026-07-28) on that day. The library has no server side for it yet.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أعمال أطول من رسالة', 'Work that is longer than a message'),
  goal: B('تبني أدوات لعمل يحتاج إلى دقائق: تذكرة فوراً، ومشغّل يستطيع أن يموت، وإيقاف يقول الحقيقة عما حدث. وتعرف لماذا يكون السؤال «هل انتهى؟» أغلى من العمل نفسه، وكيف تقول الشيء نفسه بلغة البروتوكول.',
        'You build tools for work that takes minutes: a ticket at once, a worker that may die, and a stop that tells the truth about what has happened. You know why the question “is it ready?” can cost more than the work itself, and how to say the same in the language of the protocol.'),
  learn: [
    L(B('التذكرة أولاً', 'The ticket comes first'),
      B('تقرير ديسمبر يحتاج إلى خمسين ثانية، لأن برنامج الصندوق بطيء. والعميل يقطع بعد ثلاثين. في المثال ترى ما يحدث: العميل يقطع، وبرنامجك لا يلاحظ ذلك ويعمل للا أحد. ثم يحاول العميل مرة ثانية وثالثة. ثلاثة تقارير، ولا أحد قرأ واحداً منها.\n\n**لا تجعل المهلة أطول.** المهلة ليست عندك: هي في العميل، وفي الخادم الوسيط، وفي المتصفح. وغداً يحتاج التقرير إلى أربع دقائق.\n\nافعل ما تفعله المغسلة: خذ الملابس، وأعطِ **تذكرة** (ticket)، واعمل بعد ذلك. ثلاث أدوات تكفي:\n\n| الأداة | ماذا تفعل | كم تحتاج |\n|---|---|---|\n| `start_report(month)` | تكتب الرغبة في الجدول، وتعطي التذكرة | أجزاء من الثانية |\n| `check_job(job)` | إلى أين وصل، أو النتيجة | أجزاء من الثانية، أو تنتظر قليلاً |\n| `stop_job(job)` | أوقفه | أجزاء من الثانية |\n\nوالتذكرة مقبض، فكل ما في درس الأمس صحيح هنا: معتمة، ولها صاحب، ولها عمر.\n\n**الترتيب هو كل شيء: أولاً الصف في قاعدة البيانات، ثم الجواب.** لو أجبت أولاً ثم انقطعت الكهرباء، فعند هدى تذكرة لا يعرفها أحد. المواصفة تكتب هذا شرطاً.\n\n**وماذا لو ضاع جواب `start_report`؟** لا تذكرة بعد، فلا مفتاح. الحل في `jobs.py` سطر في قاعدة البيانات: الشخص نفسه، والعمل نفسه، والمعطيات نفسها، **ما دام العمل جارياً**، تعني التذكرة نفسها. فيسأل العميل مرة ثانية، ويحصل على `job_7Kq2` نفسها.\n\n**ومتى لا تحتاج إلى تذكرة؟** إذا كان العمل ينتهي دائماً في ثوانٍ قليلة. ثلاث أدوات وجدول ومشغّل ثمن حقيقي، فلا تدفعه لبحث في فهرس.',
        'The report for December takes fifty seconds, as the program of the cash desk is slow. The client hangs up after thirty. The example shows what happens then: the client hangs up, and your program does not notice, and works on for nobody. Then the client tries a second and a third time. Three reports were made, and nobody has read one of them.\n\n**Do not make the limit longer.** The limit is not yours: it is in the client, in the proxy, and in the browser. And tomorrow the report will take four minutes.\n\nDo what a laundry does: take the clothes, hand out a **ticket**, and work after that. Three tools are enough:\n\n| The tool | What it does | How long it takes |\n|---|---|---|\n| `start_report(month)` | writes the wish into the table, and gives the ticket | parts of a second |\n| `check_job(job)` | how far it is, or the result | parts of a second, or it waits a little |\n| `stop_job(job)` | stops it | parts of a second |\n\nThe ticket is a handle, so all that you learned yesterday is true here: it is opaque, it has an owner, and it has a life time.\n\n**The order is what matters: first the row in the database, and then the answer.** If you answered first, and the power failed after that, Huda would have a ticket that nobody knows. The specification makes this a rule.\n\n**And what if the answer of `start_report` gets lost?** There is no ticket yet, so there is no key. The remedy in `jobs.py` is one line in the database: the same person, the same work and the same arguments, **as long as it is being worked on**, mean the same ticket. So the client asks a second time, and gets the same `job_7Kq2`.\n\n**And when do you not need a ticket?** If the work is always done in a few seconds. Three tools, a table and a worker are a real price. Do not pay it for a look into an index.'),
      `PATIENCE, WORK = 30, 50                                     # seconds: how long the client waits, and how long the report takes


def waits(reports, tries=3):
    """The work is done inside of the request. The client hangs up before it is ready, and tries again."""
    clock = 0
    for n in range(1, tries + 1):
        reports.append(f"report {n}")                       # our program does not notice that nobody listens any more
        clock += PATIENCE
        print(f"  {clock:3} s  the client hangs up. Our program works on, for nobody")
    return clock, None


def ticket(jobs, reports):
    """The wish is written down first, and the answer goes out at once. Somebody else does the work."""
    clock = 0
    if "2026-12" not in jobs:
        jobs["2026-12"] = {"id": "job_7Kq2", "ready": clock + WORK}
        reports.append("report 1")
    print(f"  {clock:3} s  the answer: {jobs['2026-12']['id']}")
    while clock < jobs["2026-12"]["ready"]:
        clock += 20
        print(f"  {clock:3} s  check_job: {'completed' if clock >= jobs['2026-12']['ready'] else 'working'}")
    return clock, "the report"


for name, way in {"everything in one message": lambda made: waits(made), "a ticket": lambda made: ticket({}, made)}.items():
    made = []
    print(name)
    clock, got = way(made)
    print(f"  after {clock} s: {got}. the work was done {len(made)}x")`,
      B('عمل التقرير في `threading.Thread` داخل الخادم، وأجاب الخادم على الفور. ممتاز. ثم أغلقت هدى كلود، فأغلق `stdin`، وانتهى الخادم، وانتهى الخيط معه. التذكرة بقيت تقول `working` حتى الربيع.', 'The report was made in a `threading.Thread` inside of the server, and the server answered at once. Very good. Then Huda closed Claude, so `stdin` was closed, the server ended, and the thread ended with it. The ticket said `working` until spring.'), { run: 1 }),
    L(B('من يعمل، ومن مات', 'Who is working, and who is dead'),
      B('العمل في برنامج آخر: `python reports.py worker`. لا يتكلم مع أي عميل. ينظر في الجدول، ويأخذ أقدم تذكرة، ويعمل. فيستطيع الخادم أن ينتهي مع كل محادثة، ويبقى العمل.\n\nمن الأسبوع 35 تعرف **الإيجار** (lease): يأخذ المشغّل العمل لستين ثانية، ويجددها بعد كل خطوة. هذه علامة الحياة. من سكت دقيقة يُعد ميتاً، ويأخذ العمل غيره.\n\n**الجديد هنا أن إنساناً ينظر إلى التذكرة في الوقت نفسه.** فالحالات وعد له:\n\n| الحالة | معناها | وبعدها |\n|---|---|---|\n| `working` | ننتظر أو نعمل | كل الحالات |\n| `input_required` | ينقصنا جواب إنسان | كل الحالات |\n| `completed` | هذه هي النتيجة | لا شيء |\n| `failed` | انكسر شيء عندنا | لا شيء |\n| `cancelled` | أوقفه أحد | لا شيء |\n\n**الثلاث الأخيرة نهائية.** من قرأ `completed` مرة لا يجوز أن يقرأ `working` بعد ذلك. لهذا يقول كل تغيير **من أي حالة يأتي**: `WHERE status = \'working\'`. وعدد الصفوف يقول هل سُمح به.\n\nفي المثال ثلاثة سباقات يحلها هذا الشرط وحده:\n\n- استيقظت آن بعد أن مات إيجارها، وأرادت أن تنهي العمل: لا.\n- أُوقف العمل بعد أن انتهى: لا.\n- أُوقف العمل، ثم وصل المشغّل إلى آخره: لا.\n\nولا شيء من هذا `if` في بايثون. بين القراءة والكتابة يمر وقت، وفي هذا الوقت يأتي الآخر.\n\nجرّبنا ذلك ببرامج حقيقية: قتلنا المشغّل بعد اليوم الرابع من ثلاثين. بقيت التذكرة `working`. شغّلنا مشغّلاً وخادماً وعميلاً جديدين، وبعد دقيقة أخذ الجديد العمل، وانتهى. التذكرة القديمة هي نفسها.\n\n**وثلاث مرات تكفي.** عمل يقتل كل من يأخذه، مثل ملف يملأ الذاكرة، يصير `failed` بعد المحاولة الثالثة. وإلا ظل يقتلهم إلى الأبد.',
        'The work is done in another program: `python reports.py worker`. It talks to no client. It looks into the table, takes the oldest ticket, and works. So the server can end with each conversation, and the work goes on.\n\nFrom week 35 you know the **lease**: the worker takes a job for sixty seconds, and takes it anew after each step. This is the sign of life. Who was silent for a minute counts as dead, and somebody else takes the job.\n\n**What is new here is that a person looks at the ticket meanwhile.** So each status is a promise to somebody:\n\n| The status | What it means | And after it |\n|---|---|---|\n| `working` | we wait, or we work | any of them |\n| `input_required` | we need the answer of a person | any of them |\n| `completed` | here is the result | nothing |\n| `failed` | something broke on our side | nothing |\n| `cancelled` | somebody has stopped it | nothing |\n\n**The last three are final.** Who has read `completed` once must never read `working` after that. This is why each change says **from which status it comes**: `WHERE status = \'working\'`. The number of rows tells whether it was allowed.\n\nThis condition alone decides three races in the example:\n\n- Ann woke up after her lease had ended, and wanted to finish the job: no.\n- Somebody stopped the job after its end: no.\n- The job was stopped, and then the worker got to the end of it: no.\n\nAnd none of this is an `if` in Python. Between reading and writing there is time, and in this time the other one comes.\n\nWe tried it with real programs: we killed the worker after day four of thirty. The ticket stayed at `working`. We started a new worker, a new server and a new client, and after a minute the new worker took the job and finished it. The old ticket was still good.\n\n**And three times are enough.** A job that kills everybody who takes it, such as a file that fills the memory, becomes `failed` after the third try. Otherwise it would go on killing them for ever.'),
      `import sqlite3

db = sqlite3.connect(":memory:", autocommit=True)
db.executescript("""CREATE TABLE jobs (id TEXT PRIMARY KEY, status TEXT DEFAULT 'working', done INTEGER DEFAULT 0, worker TEXT, lease INTEGER DEFAULT 0);
                    INSERT INTO jobs (id) VALUES ('job_1'), ('job_2')""")


def change(what, where="", **values):
    """Each change says from which state it may come. The number of rows tells whether it was allowed."""
    done = db.execute(f"UPDATE jobs SET {what} WHERE id = :id AND status = 'working' {where}", values).rowcount
    return "yes" if done else "no"


def take(worker, now):
    row = db.execute("""UPDATE jobs SET worker = ?1, lease = ?2 + 60 WHERE id = (SELECT id FROM jobs WHERE status = 'working' AND lease < ?2 ORDER BY id LIMIT 1)
                        RETURNING id""", (worker, now)).fetchone()
    return row[0] if row else None


print("ann takes", take("ann", 100))
print("bob takes", take("bob", 101))
print("cid takes", take("cid", 102), "- both are in work")
print("at 170 cid takes", take("cid", 170), "- ann gave no sign of life for a minute")
print("ann wakes up and wants to finish it:", change("status = 'completed'", "AND worker = :me", id="job_1", me="ann"))
print("cid finishes it:                    ", change("status = 'completed'", "AND worker = :me", id="job_1", me="cid"))
print("somebody stops it, too late:        ", change("status = 'cancelled'", id="job_1"))
print("somebody stops job_2:               ", change("status = 'cancelled'", id="job_2"))
print("bob wants to finish job_2:          ", change("status = 'completed'", "AND worker = :me", id="job_2", me="bob"))
print(db.execute("SELECT id, status FROM jobs").fetchall())`,
      B('فشل التقرير ليلة الجمعة، فجعله سامي `working` بيده في الجدول، ليُعاد. كان كلود قد قال لهدى «فشل»، وطلبت هدى تقريراً جديداً. في الصباح كان هناك تقريران بمجموعين مختلفين. التذكرة النهائية لا تعود، والمحاولة الجديدة تذكرة جديدة.', 'The report failed on Friday night, and Sami set it back to `working` by hand in the table, so that it would be done again. Claude had told Huda “it failed”, and Huda had asked for a new one. In the morning there were two reports with two different sums. A final ticket does not come back, and a new try gets a new ticket.'), { run: 1 }),
    L(B('من يسأل، وكم مرة', 'Who asks, and how often'),
      B('«هل انتهى؟» — «لا». «هل انتهى؟» — «لا». عند الأطفال هذا متعب. عند النموذج هو **غالٍ**: كل سؤال خطوة، وفي كل خطوة يقرأ المحادثة كلها من جديد.\n\nالمثال يحسب عملاً من خمس دقائق:\n\n| من يسأل | مرات | كلمات جزئية (tokens) |\n|---|---|---|\n| النموذج، و`check_job` تجيب فوراً | 100 | 844,000 |\n| النموذج، و`check_job` تنتظر حتى 20 ثانية | 15 | 50,100 |\n| البرنامج، لا النموذج (الدرس 5) | 150 | 0 |\n| لا أحد: «تذكرتك `job_7Kq2`، اسأل عنها متى شئت» | 1 | 2,620 |\n\nالأرقام حساب بافتراضات مكتوبة في أول المثال، لا قياس. لكن النسبة صحيحة: السؤال الكثير أغلى من العمل نفسه.\n\n**فاكتب `wait` في أداتك.** لا تجيب «لا» فوراً، بل تنتظر حتى عشرين ثانية، وتجيب في اللحظة التي ينتهي فيها العمل. اختر رقماً أقل من مهلة العميل. وفي الانتظار `await asyncio.sleep`، لا `time.sleep`، فيجيب الخادم غيره في الوقت نفسه.\n\n**وقل للنموذج متى يكف عن السؤال.** في جواب `start_report` جملة: «إذا كان الشخص لا يريد أن ينتظر، فقل له رقم التذكرة». وإلا بقي النموذج يسأل، لأن أحداً لم يقل له إن هذا مسموح.\n\n**وإذا كان السائل برنامجاً**، فاجعل الوقفات تكبر: 2 ثم 3 ثم 4.5، حتى 30. الأعمال القصيرة تُعرف نتيجتها بسرعة، والطويلة لا يُسأل عنها 150 مرة. والخادم يستطيع أن يقترح رقماً: `pollIntervalMs`.\n\n**والنتيجة لا تبقى إلى الأبد.** اكتب في الوصف كم تبقى (`ttlMs`، وعندنا يوم)، واحسبه من **نهاية** العمل. وإلا انتهى عمر تذكرة انتظرت في الطابور يومين قبل أن يراها أحد.',
        '“Is it ready?” “No.” “Is it ready?” “No.” With children this makes you tired. With a model it is **expensive**: each question is a step, and at each step it reads the whole conversation once more.\n\nThe example works it out for a job of five minutes:\n\n| Who asks | Times | Tokens |\n|---|---|---|\n| the model, and `check_job` answers at once | 100 | 844,000 |\n| the model, and `check_job` waits up to 20 seconds | 15 | 50,100 |\n| the program, and not the model (lesson 5) | 150 | 0 |\n| nobody: “Your ticket is `job_7Kq2`, ask for it whenever you like” | 1 | 2,620 |\n\nThese numbers are worked out from what stands at the top of the example, and were not measured. But the proportion is right: to ask often costs more than the work itself.\n\n**So write a `wait` into your tool.** It does not say “no” at once, but waits up to twenty seconds, and answers at the moment at which the work is done. Take a number that is smaller than the limit of the client. And wait with `await asyncio.sleep`, and not with `time.sleep`, so that the server can answer others meanwhile.\n\n**And tell the model when it may stop asking.** The answer of `start_report` has a sentence: “If the person does not want to wait, tell them the ticket.” Without it the model goes on asking, as nobody has said that it may do something else.\n\n**If a program asks**, let the pauses grow: 2, then 3, then 4.5, up to 30. The result of a short job is known soon, and a long one is not looked at 150 times. And the server can suggest a number: `pollIntervalMs`.\n\n**And a result is not there for ever.** Write into the description how long it is kept (`ttlMs`, a day in our case), and count from the **end** of the work. Otherwise a ticket that waited in the queue for two days would be over before anybody has seen it.'),
      `BEFORE, CALL = 2500, 120                                    # tokens: what the model reads at each step, and what each call and its answer add
LONG = 300                                                  # seconds of work


def model_asks(seconds_between):
    """Each look at the job is a step of the model, and at each step it reads everything once more."""
    looks = -(-LONG // seconds_between)
    return looks, sum(BEFORE + CALL * n for n in range(looks))


print(f"{'a job of five minutes':44}{'looks':>6}{'tokens':>10}")
for name, seconds in {"check_job answers at once, 3 s for each step": 3, "check_job waits up to 20 s for the end": 20}.items():
    looks, tokens = model_asks(seconds)
    print(f"{name:44}{looks:6}{tokens:10,}")
print(f"{'tasks: the program asks, and not the model':44}{LONG // 2:6}{0:10,}")
print(f"{'we tell the person the ticket, and stop':44}{1:6}{BEFORE + CALL:10,}")


def pauses(first=2, most=30, until=300):
    """A program asks often in the beginning, as many jobs are short, and then less and less."""
    clock, pause, found = 0, first, []
    while clock < until:
        clock += pause
        found.append(clock)
        pause = min(most, pause * 1.5)
    return found


times = pauses()
print(f"\\nwith growing pauses: {len(times)} looks and not 150, at", ", ".join(f"{t:.0f}" for t in times[:8]), "… seconds")`,
      B('أعطت الأداة `{"status": "working"}` ولا شيء غير ذلك. سأل الوكيل 212 مرة في ليلة واحدة، ووصل إلى حد النفقة في الثالثة، فلم تُجب رسائل العملاء حتى الصباح. لم يكن التقرير هو الغالي، بل الانتظار.', 'The tool gave `{"status": "working"}`, and nothing else. In one night the agent asked 212 times, and reached its spending limit at three o’clock, so the customers got no answers until the morning. It was not the report that was expensive, but the waiting.'), { run: 1 }),
    L(B('قف، وقل إلى أين وصلت', 'Stop, and say how far you got'),
      B('يُرسل الخادم أربعين رسالة للعملاء. عند السابعة عشرة ترى هدى خطأ في النص، وتضغط «إيقاف». ماذا تريد أن تعرف؟ ليس «تم الإيقاف». بل: **من وصلته الرسالة؟**\n\n**الإيقاف طلب، وليس سكيناً.** لا تقتل البرنامج في وسط خطوة: نصف ملف أسوأ من ملف. فالأداة تكتب `cancelled` في الجدول، والمشغّل ينظر إليه **قبل كل خطوة**. والمواصفة تقول الشيء نفسه: الخادم يعد بأنه سمع، ولا يعد بأنه توقف في الوقت.\n\nلهذا يجب أن تكون للعمل خطوات. في `jobs.py` كل عمل دالة فيها `yield`، وكل `yield` خطوة. فيها تُرى النسبة، وفيها تُجدد علامة الحياة، وفيها يمكن الإيقاف. ثلاثة أشياء في مكان واحد. عمل بلا خطوات لا يمكن إيقافه ولا رؤيته.\n\n**والآن الخطأ الذي وجدناه في برنامجنا نحن.** في المثال، السطر الثاني: يقول «16 أُرسلت»، والحقيقة 17. ضغطت هدى بينما كانت الرسالة 17 في الطريق. أُرسلت، ثم أراد المشغّل أن يكتب «17»، لكن الشرط `WHERE status = \'working\'` رفض، لأن الحالة صارت `cancelled`.\n\nشرط الأمس صحيح للحالة، وخطأ للعدد. **ما حدث يُحسب دائماً، ولو بعد الإيقاف.** في `alive` يُكتب العدد في الحالتين، ويقول الجواب للمشغّل: لا تكمل.\n\n**وماذا يقرأ الإنسان؟** «أُوقف: 17 من 40 رسالة أُرسلت، و23 لم تُرسل». من هنا تستطيع هدى أن تقرر: تصحيح للسبعة عشر، ونص جديد للباقي.\n\n**والخطوة الأخيرة بلا عودة؟** إذا كان في العمل جزء لا يمكن إيقافه، مثل دفعة في البنك، فقل ذلك في وصف الأداة: «بعد أن يبدأ الدفع لا يمكن الإيقاف». الصدق هنا أفضل من زر لا يعمل.',
        'The server sends forty mails to customers. At the seventeenth one Huda sees a mistake in the text, and presses “stop”. What does Huda want to know? Not “it was stopped”, but: **who has got the mail?**\n\n**To stop is a request, and not a knife.** Do not kill the program in the middle of a step: half a file is worse than a file. So the tool writes `cancelled` into the table, and the worker looks at it **before each step**. The specification says the same: the server promises that it has heard you, and does not promise that it stopped in time.\n\nThis is why a job needs steps. In `jobs.py` each job is a function with `yield` in it, and each `yield` is a step. There one can see how far it is, there it gives its sign of life, and there it can be stopped. These are three things in one place. A job without steps can neither be stopped nor be seen.\n\n**And now the mistake that we found in our own program.** Look at the second one in the example: it says “16 were sent”, and really it was 17. Huda pressed the button when mail 17 was on its way. It was sent, and then the worker wanted to write down “17”, but the condition `WHERE status = \'working\'` refused, as the status was `cancelled` by then.\n\nThe condition of lesson 2 is right for the status, and wrong for the number. **What has happened is always counted, even after the stop.** In `alive` the number is written in both cases, and the answer tells the worker: do not go on.\n\n**And what does the person read?** “Cancelled: 17 of 40 mails were sent, and 23 were not.” From here Huda can decide: a correction for the seventeen, and a new text for the others.\n\n**And a last step with no way back?** If a part of the work cannot be stopped, such as a payment at the bank, say so in the description of the tool: “Once the payment has begun, it cannot be stopped.” To be honest is better than a button that does not work.'),
      `import sqlite3


def shop():
    db = sqlite3.connect(":memory:", autocommit=True)
    db.executescript("CREATE TABLE job (status TEXT, done INTEGER); INSERT INTO job VALUES ('working', 0)")
    return db


def worker(db, mails, sent, stop_during=None, honest=True):
    """Forty mails, one after the other. Before each one we look whether anybody still wants it."""
    for n, mail in enumerate(mails, 1):
        if db.execute("SELECT status FROM job").fetchone()[0] != "working":
            return
        if n == stop_during:
            db.execute("UPDATE job SET status = 'cancelled' WHERE status = 'working'")       # Huda presses stop, and mail n is on its way
        sent.append(mail)
        only = "" if honest else "WHERE status = 'working'"                 # what has happened is counted, even after the stop
        db.execute(f"UPDATE job SET done = ? {only}", (n,))
    db.execute("UPDATE job SET status = 'completed' WHERE status = 'working'")


def tell(db):
    """Who pressed stop has to know what is out already, and not only that it stopped."""
    status, done = db.execute("SELECT status, done FROM job").fetchone()
    return f"{status}: {done} of 40 mails were sent" + (f", and {40 - done} were not" if done < 40 else "")


mails = [f"customer {n}" for n in range(1, 41)]
for name, stop, honest in [("nobody stops it", None, True), ("stopped, and counted only while working", 17, False), ("stopped, and all is counted", 17, True)]:
    db, sent = shop(), []
    worker(db, mails, sent, stop, honest)
    print(f"{name}\\n    it says   {tell(db)}\\n    and really {len(sent)}")`,
      B('قال الزر «أُوقف»، فأرسل عمر النص المصحح إلى الجميع من رقم 17 فصاعداً. العميلة رقم 17 حصلت على سعرين مختلفين في رسالتين، وطلبت الأرخص. كان السجل يقول إن الرسالة الأولى لم تُرسل لها.', 'The button said “stopped”, so Omar sent the corrected text to everybody from number 17 on. Customer 17 got two mails with two different prices, and wanted the lower one. The log said that the first mail had never been sent there.'), { run: 1 }),
    L(B('تذاكر في البروتوكول نفسه', 'Tickets in the protocol itself'),
      B('الأدوات الثلاث تعمل مع كل عميل اليوم. لكن النموذج هو من يسأل، وينسى، ويدفع. الأفضل أن يسأل **البرنامج**. لهذا في البروتوكول امتداد اسمه `io.modelcontextprotocol/tasks`:\n\n1. يقول العميل في `clientCapabilities` إنه يعرف المهام (tasks).\n2. يستدعي الأداة كالعادة. ويجيب الخادم بـ `resultType: "task"`، ومعه `taskId` و`pollIntervalMs` و`ttlMs`.\n3. يسأل برنامج العميل بـ `tasks/get`، حتى تصير الحالة نهائية. والنموذج لا يعرف شيئاً عن ذلك.\n4. في `completed` يجد `result`، وهي النتيجة التي كانت الأداة ستعطيها مباشرة.\n\nوالأسماء والحالات هي التي بنيتها في الدرسين 1 و2. لهذا `tickets.py` قصير: يضع ثلاث طرق جديدة فوق `wire.py` وفوق `jobs.py` نفسها.\n\n**أهم سطر فيه:** `if … TASKS not in known: return said`. من لم يقل إنه يعرف المهام لا يحصل على مهمة أبداً، بل على التذكرة نصاً كما في الدرس 1. فيعمل الخادم الواحد مع الاثنين، وترى ذلك في المثال.\n\n**طريقتان لنهاية سيئة**، كما في اليوم الأول:\n\n- `completed` وفيها `isError: true`: قالت الأداة لا، ويستطيع النموذج أن يقرأ السبب.\n- `failed` وفيها `error`: انكسر برنامجنا. لا يستطيع النموذج شيئاً.\n\n**هل تستعمله اليوم؟** انظر أولاً من يعرفه. في 2027-01-01 لم نجد في المكتبة `mcp` 2.4.1 جانب الخادم لهذا الامتداد، وفي الموقع جدول يقول أي العملاء يدعمونه. فابدأ بالأدوات الثلاث. حين يتعلم عملاؤك المهام، تضيف ملفاً واحداً، ولا يتغير الجدول ولا المشغّل.\n\nوهذا درس أكبر من MCP: الصعب في الأعمال الطويلة هو الجدول والحالات والمشغّل. أما كيف تتكلم عنها فطبقة رقيقة، ويمكن أن تكون اثنتين.',
        'The three tools work with every client of today. But it is the model that asks, forgets, and has to be paid for. It is better if the **program** asks. For this the protocol has an extension called `io.modelcontextprotocol/tasks`:\n\n1. The client says in `clientCapabilities` that it knows tasks.\n2. It calls the tool as always. The server answers with `resultType: "task"`, and with `taskId`, `pollIntervalMs` and `ttlMs`.\n3. The program of the client asks with `tasks/get`, until the status is a final one. The model knows nothing about this.\n4. With `completed` there is a `result`, and it is what the tool would have given at once.\n\nThe names and the kinds of status are those that you built in the lessons 1 and 2. This is why `tickets.py` is short: it puts three new methods on top of `wire.py`, and on top of the same `jobs.py`.\n\n**The most important line in it:** `if … TASKS not in known: return said`. Who did not say that it knows tasks never gets one, but the ticket as a text, as in lesson 1. So one server works with both, and you can see it in the example.\n\n**Two ways to end badly**, as on the first day:\n\n- `completed`, with `isError: true` in it: the tool says no, and the model can read why.\n- `failed`, with an `error`: our program broke. The model can do nothing about it.\n\n**Do you use it today?** First look who knows it. On 2027-01-01 we did not find the server side of this extension in the library `mcp` 2.4.1, and the website has a table that says which clients support it. So begin with the three tools. When your clients have learned about tasks, you add one file, and neither the table nor the worker changes.\n\nAnd this is a lesson larger than MCP: what is hard about long jobs is the table, the status and the worker. How you talk about them is a thin layer, and there can be two of them.'),
      `import json

TASKS = "io.modelcontextprotocol/tasks"
JOB = {"taskId": "job_7Kq2", "status": "working", "createdAt": "2027-01-03T10:00:00Z", "lastUpdatedAt": "2027-01-03T10:00:00Z", "ttlMs": 86_400_000, "pollIntervalMs": 2000}


def server(method, params, can):
    """One server for both kinds of clients. Whoever does not say that it knows tasks never gets one."""
    if method == "tools/call" and TASKS in can:
        return {"resultType": "task", **JOB}
    if method == "tools/call":
        return {"resultType": "complete", "isError": False, "content": "started: job_7Kq2. Call check_job with it"}
    JOB["status"] = {"working": "completed"}.get(JOB["status"], JOB["status"])
    done = {"resultType": "complete", "isError": False, "content": "30,465 SAR"}
    return {"resultType": "complete", **JOB} | ({"result": done} if JOB["status"] == "completed" else {})


def client(can):
    """Gives to the model what it may read. A task is the business of this program, and the model never hears of it."""
    result = server("tools/call", {"name": "start_report"}, can)
    print("  <-", result["resultType"], json.dumps({key: result[key] for key in ("taskId", "pollIntervalMs", "content") if key in result}))
    while result["resultType"] == "task" or "taskId" in result:
        result = server("tasks/get", {"taskId": result["taskId"]}, can)     # after pollIntervalMs
        print("  <- tasks/get:", result["status"])
        if result["status"] == "completed":
            result = result["result"]
    return result["content"]


for name, can in {"a client that knows tasks": {TASKS: {}}, "a client that does not": {}}.items():
    print(name)
    print("  the model reads:", client(can))
print("\\nTwo ways to end badly:")
print("  completed, with isError: the tool says no, and the model can read why")
print("  failed, with an error:   our program broke, and the model can do nothing about it")`,
      B('كان الخادم يجيب الجميع بـ `resultType: "task"`، لأن العميل الجديد على مكتب سامي فهمها. وفي n8n قرأ الوكيل جواباً بلا `content`، فكتب للعميل: «لا توجد نتيجة». اسأل أولاً ماذا يعرف الطرف الآخر. مكتوب ذلك في كل رسالة.', 'The server answered everybody with `resultType: "task"`, as the new client on the desk of Sami understood it. In n8n the agent read an answer without `content`, and wrote to the customer: “There is no result.” First look at what the other side knows. It is written in each message.'), { run: 1 })
  ],
  practice: [
    P('شغّل `python reports.py worker` في نافذة، والخادم من عميل في أخرى. ابدأ تقريراً، وأغلق العميل، وافتحه من جديد، واسأل عن التذكرة القديمة.', 'Run `python reports.py worker` in one window, and the server from a client in another one. Start a report, close the client, open it again, and ask for the old ticket.', 'العمل استمر. ثم أعد التجربة، واقتل المشغّل هذه المرة: تبقى التذكرة `working`، وبعد دقيقة يأخذها المشغّل الجديد.', 'The work has gone on. Then try it again, and kill the worker this time: the ticket stays at `working`, and after a minute the new worker takes it.'),
    P('احذف السطر الذي يصنع `one_at_a_time` من `jobs.py`، وشغّل الاختبارات.', 'Take the line that makes `one_at_a_time` out of `jobs.py`, and run the tests.', 'يفشل `test_a_lost_answer_gives_the_same_ticket`. اشرح بكلماتك لماذا فيه `WHERE status = \'working\'`.', '`test_a_lost_answer_gives_the_same_ticket` fails. Say in your own words why it has `WHERE status = \'working\'`.'),
    P('ابحث في عملك عن شيء يحتاج إلى أكثر من عشر ثوانٍ، واكتب خطواته.', 'Find something in your work that takes more than ten seconds, and write down its steps.', 'لكل خطوة: كم تحتاج، وماذا يكون قد حدث إذا توقف العمل بعدها. الخطوة التي تحتاج إلى أكثر من دقيقة تُقسم، أو يطول الإيجار.', 'For each step: how long it takes, and what has happened if the work stops after it. A step that takes more than a minute is divided, or the lease gets longer.'),
    P('غيّر الأرقام في أول المثال الثالث إلى أرقام محادثة حقيقية عندك.', 'Change the numbers at the top of the third example to those of a real conversation of yours.', 'اكتب الفرق بين السطرين الأولين بالريال، بسعر النموذج الذي تستعمله.', 'Write down the difference between the first two lines in riyals, with the price of the model that you use.'),
    P('اكتب الجملة التي تقرؤها هدى بعد إيقاف أكثر أعمالك خطورة.', 'Write the sentence that Huda reads after the most dangerous of your jobs was stopped.', 'فيها ما حدث فعلاً، وما لم يحدث، وما يجب عمله الآن. وليس فيها كلمة «تقريباً».', 'It says what has really happened, what has not, and what has to be done now. The word “about” is not in it.'),
    P('افتح جدول العملاء في موقع MCP، وابحث عن عملائك.', 'Open the table of clients on the MCP website, and look for yours.', 'لكل واحد: هل يعرف tasks؟ واكتب التاريخ بجانب الجواب، فهو يتغير.', 'For each of them: does it know tasks? Write the date next to the answer, as it will change.')
  ],
  drills: [
    D(B('اكتب `move(job, new)`: تغيّر `job["status"]` إذا كان ذلك مسموحاً، وتعطي `True`، وإلا لا تغيّر شيئاً وتعطي `False`. من `working` ومن `input_required` إلى كل حالة أخرى من الخمس. ومن الحالات النهائية إلى لا شيء. والحالة نفسها ليست تغييراً.', 'Write `move(job, new)`: it changes `job["status"]` if this is allowed, and gives `True`. If not, it changes nothing, and gives `False`. From `working` and from `input_required` one can get to any other of the five. From a final status there is no way. And the same status is no change.'),
      `def move(job, new):
    ...`,
      { test: `job = {"id": "j1", "status": "working"}
assert move(job, "input_required") and job["status"] == "input_required"
assert not move(job, "input_required") and move(job, "working") and not move(job, "working")
assert not move(job, "done") and job["status"] == "working"
for final in ("completed", "failed", "cancelled"):
    for first in ("working", "input_required"):
        job = {"status": first}
        assert move(job, final) is True and job == {"status": final}
        for new in ("working", "input_required", "completed", "failed", "cancelled"):
            assert move(job, new) is False and job == {"status": final}, new` },
      [B('مجموعتان: المفتوحة، والنهائية.', 'Two sets: the open ones, and the final ones.'), B('ثلاثة أسئلة قبل التغيير: هل الآن مفتوحة؟ هل الجديدة معروفة؟ هل هي أخرى؟', 'Three questions before the change: is it open now? Is the new one known? Is it another one?')],
      `OPEN, FINAL = {"working", "input_required"}, {"completed", "failed", "cancelled"}

def move(job, new):
    if job["status"] not in OPEN or new not in OPEN | FINAL or new == job["status"]:
        return False
    job["status"] = new
    return True`),
    D(B('اكتب `start(db, owner, args, new_id)`: تكتب عملاً جديداً في `jobs`، وتعطي `id`. وإذا كان للشخص نفسه عمل جارٍ بالمعطيات نفسها، فأعطِ `id` ذلك العمل، ولا تكتب شيئاً. `args` قاموس، وترتيبه لا يهم. في الجدول فهرس فريد يساعدك: `(owner, args) WHERE status = \'working\'`.', 'Write `start(db, owner, args, new_id)`: it writes a new job into `jobs`, and gives its `id`. If the same person has a job with the same arguments that is being worked on, give the `id` of that one, and write nothing. `args` is a dictionary, and its order does not matter. The table has a unique index that helps you: `(owner, args) WHERE status = \'working\'`.'),
      `import json

def start(db, owner, args, new_id):
    ...`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:", autocommit=True)
db.executescript("CREATE TABLE jobs (id TEXT PRIMARY KEY, owner TEXT, args TEXT, status TEXT DEFAULT 'working'); CREATE UNIQUE INDEX one ON jobs (owner, args) WHERE status = 'working'")
count = lambda: db.execute("SELECT count(*) FROM jobs").fetchone()[0]
assert start(db, "huda", {"month": "12", "kind": "sales"}, "j1") == "j1" and count() == 1
assert start(db, "huda", {"kind": "sales", "month": "12"}, "j2") == "j1" and count() == 1
assert start(db, "sami", {"month": "12", "kind": "sales"}, "j3") == "j3" and start(db, "huda", {"month": "11"}, "j4") == "j4"
db.execute("UPDATE jobs SET status = 'completed' WHERE id = 'j1'")
assert start(db, "huda", {"month": "12", "kind": "sales"}, "j5") == "j5" and start(db, "huda", {"month": "12", "kind": "sales"}, "j6") == "j5"
assert count() == 4` },
      [B('`json.dumps(args, sort_keys=True)` يجعل الترتيب لا يهم.', '`json.dumps(args, sort_keys=True)` makes the order unimportant.'), B('أولاً `INSERT … ON CONFLICT DO NOTHING`، ثم اقرأ الصف الجاري: هو لك أو لمن سبقك.', 'First `INSERT … ON CONFLICT DO NOTHING`, and then read the row that is being worked on: it is yours, or the one that was there before.')],
      `import json

def start(db, owner, args, new_id):
    text = json.dumps(args, sort_keys=True)
    db.execute("INSERT INTO jobs (id, owner, args) VALUES (?, ?, ?) ON CONFLICT DO NOTHING", (new_id, owner, text))
    return db.execute("SELECT id FROM jobs WHERE owner = ? AND args = ? AND status = 'working'", (owner, text)).fetchone()[0]`),
    D(B('اكتب `looks(first, factor, most, until)`: قائمة الأوقات بالثواني التي يُسأل فيها عن العمل. الوقفة الأولى `first`، وكل وقفة بعدها هي السابقة ضرب `factor`، ولا تزيد على `most`. وآخر وقت هو `until` بالضبط، ولا يُسأل بعده.', 'Write `looks(first, factor, most, until)`: a list of the times in seconds at which we ask for the job. The first pause is `first`, each one after it is the one before times `factor`, and never more than `most`. The last time is exactly `until`, and nobody asks after it.'),
      `def looks(first, factor, most, until):
    ...`,
      { test: `assert looks(2, 2, 30, 60) == [2, 6, 14, 30, 60]
assert looks(2, 2, 5, 20) == [2, 6, 11, 16, 20]
assert looks(10, 3, 100, 10) == [10] and looks(10, 3, 100, 7) == [7]
assert looks(1, 1, 1, 4) == [1, 2, 3, 4]
assert looks(50, 2, 20, 45) == [20, 40, 45]` },
      [B('`min(clock + pause, until)` يجعل الوقت الأخير صحيحاً.', '`min(clock + pause, until)` makes the last time right.'), B('`most` تنطبق على الوقفة الأولى أيضاً.', '`most` counts for the first pause, too.')],
      `def looks(first, factor, most, until):
    clock, pause, times = 0, first, []
    while clock < until:
        clock = min(clock + min(pause, most), until)
        times.append(clock)
        pause *= factor
    return times`),
    D(B('اكتب `sweep(jobs, now)`: تنظر في كل عمل حالته `working` وإيجاره انتهى (`lease < now`) وله مشغّل. إذا كانت `tries` ثلاثاً أو أكثر، صار `failed`. وإلا صار حراً: `worker` هو `None`. في الحالتين لا يتغير غير ذلك. وأعطِ قائمة `id` لما فشل.', 'Write `sweep(jobs, now)`: it looks at each job that is `working`, has a worker, and whose lease is over (`lease < now`). If `tries` is three or more, it becomes `failed`. Otherwise it is free again: its `worker` is `None`. In both cases nothing else changes. Give a list with the `id` of those that failed.'),
      `def sweep(jobs, now):
    ...`,
      { test: `job = lambda id, lease, tries=1, worker="w", status="working": {"id": id, "status": status, "worker": worker, "lease": lease, "tries": tries}
jobs = [job("a", 90), job("b", 110), job("c", 90, 3), job("d", 90, 5), job("e", 90, 3, status="completed"), job("f", 0, 3, worker=None), job("g", 100, 3)]
assert sweep(jobs, 100) == ["c", "d"]
assert jobs[0] == job("a", 90, 1, None) and jobs[1] == job("b", 110)
assert jobs[2] == job("c", 90, 3, "w", "failed") and jobs[4] == job("e", 90, 3, status="completed")
assert jobs[5] == job("f", 0, 3, worker=None) and jobs[6] == job("g", 100, 3)
assert sweep(jobs, 100) == [] and sweep([], 5) == []` },
      [B('ثلاثة شروط قبل أن تلمس عملاً: جارٍ، وله مشغّل، وانتهى إيجاره.', 'Three conditions before you touch a job: it is being worked on, it has a worker, and its lease is over.'), B('`continue` في أول الحلقة يُبقي الباقي قصيراً.', 'A `continue` at the beginning of the loop keeps the rest short.')],
      `def sweep(jobs, now):
    failed = []
    for job in jobs:
        if job["status"] != "working" or job["worker"] is None or job["lease"] >= now:
            continue
        if job["tries"] >= 3:
            job["status"] = "failed"
            failed.append(job["id"])
        else:
            job["worker"] = None
    return failed`),
    D(B('أنت برنامج العميل. اكتب `next_step(task)` لجواب `tasks/get`: `("wait", ثوانٍ)` لـ `working` من `pollIntervalMs`، وهي 5 ثوانٍ إذا لم تُذكر. و`("ask", inputRequests)` لـ `input_required`. و`("model", result)` لـ `completed`. و`("person", نص)` لـ `failed` من `error["message"]`. و`("person", "stopped")` لـ `cancelled`. وحالة غير معروفة: `ValueError`.', 'You are the program of the client. Write `next_step(task)` for an answer of `tasks/get`: `("wait", seconds)` for `working`, from `pollIntervalMs`, and 5 seconds if it is not there. `("ask", inputRequests)` for `input_required`. `("model", result)` for `completed`. `("person", text)` for `failed`, from `error["message"]`. `("person", "stopped")` for `cancelled`. A status that is not known: `ValueError`.'),
      `def next_step(task):
    ...`,
      { test: `assert next_step({"status": "working", "pollIntervalMs": 2500}) == ("wait", 2.5)
assert next_step({"status": "working"}) == ("wait", 5) and next_step({"status": "working", "pollIntervalMs": 0}) == ("wait", 0)
assert next_step({"status": "input_required", "inputRequests": {"a": 1}}) == ("ask", {"a": 1})
assert next_step({"status": "completed", "result": {"isError": True}}) == ("model", {"isError": True})
assert next_step({"status": "failed", "error": {"code": -32603, "message": "it broke"}}) == ("person", "it broke")
assert next_step({"status": "cancelled"}) == ("person", "stopped")
try:
    next_step({"status": "paused"})
except ValueError:
    pass
else:
    assert False, "an unknown status"` },
      [B('`match task:` مع `case {"status": "failed", "error": {"message": text}}:` يقرأ العمق مباشرة.', '`match task:` with `case {"status": "failed", "error": {"message": text}}:` reads the inner part at once.'), B('`task.get("pollIntervalMs", 5000) / 1000`: الصفر رقم صحيح، فلا تستعمل `or`.', '`task.get("pollIntervalMs", 5000) / 1000`: zero is a fine number, so do not use `or`.')],
      `def next_step(task):
    match task:
        case {"status": "working"}:
            return "wait", task.get("pollIntervalMs", 5000) / 1000
        case {"status": "input_required", "inputRequests": questions}:
            return "ask", questions
        case {"status": "completed", "result": result}:
            return "model", result
        case {"status": "failed", "error": {"message": text}}:
            return "person", text
        case {"status": "cancelled"}:
            return "person", "stopped"
    raise ValueError(f"this status is not known: {task.get('status')}")`)
  ],
  code: [
    C(B('`jobs.py`: الجدول والحالات والمشغّل (بلا مكتبات)', '`jobs.py`: the table, the status and the worker (no libraries)'), `"""jobs.py: tickets for work that takes longer than one message. The ticket is in the database before anybody hears of it, and a worker of its own does the work."""
import json
import secrets
import sqlite3
import time
import traceback
from collections.abc import Callable, Iterator
from contextlib import closing
from typing import Any

TABLES = """
CREATE TABLE IF NOT EXISTS jobs (id TEXT PRIMARY KEY, owner TEXT NOT NULL, kind TEXT NOT NULL, args TEXT NOT NULL, made REAL NOT NULL, changed REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'working' CHECK (status IN ('working', 'completed', 'failed', 'cancelled')),
    done INTEGER NOT NULL DEFAULT 0, total INTEGER, note TEXT NOT NULL DEFAULT '', result TEXT,
    worker TEXT, lease REAL NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0);
-- the same wish of the same person, while it is being worked on, is the same ticket. So a lost answer does not start it twice
CREATE UNIQUE INDEX IF NOT EXISTS one_at_a_time ON jobs (owner, kind, args) WHERE status = 'working';
"""
LEASE, TRIES, KEPT = 60.0, 3, 24 * 3600.0                                    # seconds without a sign of life, starts, and seconds that a result is kept
Step = tuple[int, int, str]                                                  # done, of how many, and a word for the person
Work = Callable[..., Iterator[Step | dict[str, Any]]]


class Jobs:
    def __init__(self, file: str, now: Callable[[], float] = time.time) -> None:
        self.file, self.now = file, now
        with closing(sqlite3.connect(file, autocommit=True)) as db:
            db.execute("PRAGMA journal_mode = WAL")
            db.executescript(TABLES)

    def run(self, sql: str, **values: Any) -> list[dict[str, Any]]:
        with closing(sqlite3.connect(self.file, autocommit=True, timeout=10)) as db:
            db.row_factory = sqlite3.Row
            return [dict(row) for row in db.execute(sql, {"now": self.now(), **values})]

    # ----- for the server: short, and never waiting -----
    def start(self, owner: str, kind: str, args: dict[str, Any]) -> str:
        wish = {"owner": owner, "kind": kind, "args": json.dumps(args, sort_keys=True)}
        self.run("INSERT INTO jobs (id, owner, kind, args, made, changed) VALUES (:id, :owner, :kind, :args, :now, :now) ON CONFLICT DO NOTHING", id="job_" + secrets.token_urlsafe(16), **wish)
        # the newest one: our own, or the one that was running already
        return self.run("SELECT id FROM jobs WHERE owner = :owner AND kind = :kind AND args = :args ORDER BY status = 'working' DESC, made DESC LIMIT 1", **wish)[0]["id"]

    def get(self, id: str, owner: str) -> dict[str, Any] | None:
        """One ticket of this person. Results that are too old are thrown away first."""
        self.run("DELETE FROM jobs WHERE status != 'working' AND changed < :now - :kept", kept=KEPT)
        row = self.run("SELECT id, status, done, total, note, result, made, changed FROM jobs WHERE id = :id AND owner = :owner", id=id, owner=owner)
        return row[0] | {"result": json.loads(row[0]["result"] or "null")} if row else None

    def cancel(self, id: str, owner: str) -> None:
        """Only what is still running can be stopped. The worker sees it before its next step."""
        self.run("UPDATE jobs SET status = 'cancelled', changed = :now WHERE id = :id AND owner = :owner AND status = 'working'", id=id, owner=owner)

    # ----- for the worker -----
    def take(self, worker: str) -> dict[str, Any] | None:
        """The oldest job that nobody holds. Whoever gave no sign of life for a minute does not hold it any more."""
        self.run("UPDATE jobs SET status = 'failed', changed = :now, note = 'the worker has died three times with it' WHERE status = 'working' AND lease < :now AND tries >= :tries", tries=TRIES)
        found = self.run("""UPDATE jobs SET worker = :worker, lease = :now + :lease, tries = tries + 1
                            WHERE id = (SELECT id FROM jobs WHERE status = 'working' AND lease < :now ORDER BY made LIMIT 1) RETURNING id, kind, args""", worker=worker, lease=LEASE)
        return found[0] if found else None

    def alive(self, id: str, worker: str, step: Step) -> bool:
        """After each step. What was done is counted, even if somebody has stopped it meanwhile. False: do not go on, it was stopped, or another worker has it now."""
        row = self.run("""UPDATE jobs SET done = :done, total = :total, note = :note, changed = :now, lease = :now + :lease
                          WHERE id = :id AND worker = :worker AND status IN ('working', 'cancelled') RETURNING status""",
                       id=id, worker=worker, done=step[0], total=step[1], note=step[2], lease=LEASE)
        return bool(row) and row[0]["status"] == "working"

    def end(self, id: str, worker: str, status: str, note: str, result: Any = None) -> None:
        self.run("UPDATE jobs SET status = :status, note = :note, result = :result, changed = :now WHERE id = :id AND worker = :worker AND status = 'working'",
                 id=id, worker=worker, status=status, note=note, result=json.dumps(result, ensure_ascii=False))

    def work(self, kinds: dict[str, Work]) -> bool:
        """One job, from its first step to its end. False: there was nothing to do."""
        worker = secrets.token_hex(8)                                        # new each time: an old worker that wakes up again is not this one
        job = self.take(worker)
        if job is None:
            return False
        try:
            for said in kinds[job["kind"]](**json.loads(job["args"])):
                if isinstance(said, dict):
                    self.end(job["id"], worker, "completed", "", said)
                    break
                if not self.alive(job["id"], worker, said):
                    break
        except Exception:
            traceback.print_exc()                                            # for us
            self.end(job["id"], worker, "failed", "something broke in our program. Trying again will not help, please tell the person")
        return True`, { show: 1 }),
    C(B('`reports.py`: ثلاث أدوات، ومشغّل في نافذته (`uv add "mcp>=2.4"`)', '`reports.py`: three tools, and a worker in a window of its own (`uv add "mcp>=2.4"`)'), `"""reports.py: three tools for a report that takes minutes. They work with every client, as a ticket is only a handle.
python reports.py           the server, for the client
python reports.py worker    the one who does the work, in a window of its own"""
import asyncio
import os
import sys
import time
from collections.abc import Callable, Iterator
from typing import Annotated, Any

from jobs import Jobs, Step
from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import ToolAnnotations
from pydantic import Field

Ticket = Annotated[str, Field(description="the handle that start_report gave, such as job_…")]
LOOK, WRITE = ToolAnnotations(read_only_hint=True, open_world_hint=False), ToolAnnotations(read_only_hint=False, destructive_hint=False, idempotent_hint=True, open_world_hint=False)


def report(month: str, pause: float = 2.0) -> Iterator[Step | dict[str, Any]]:
    """Each yield is a step: here the work can be seen from outside, and here it can be stopped."""
    total = 0.0
    for day in range(1, 31):
        time.sleep(pause)                                                    # the slow program of the cash desk
        total += 1000 + day
        yield day, 30, f"day {day} of {month} is added up"
    yield {"month": month, "total_sar": total}


def make(jobs: Jobs, who: Callable[[], str], pause: float = 0.5) -> MCPServer:
    server = MCPServer("reports", instructions="Reports of the shop. They take about a minute: start_report gives a ticket, and check_job tells how far it is.")

    def mine(job: str) -> dict[str, Any]:
        found = jobs.get(job, who())
        if found is None:
            raise ToolError("there is no job of yours with this handle. Results are kept for a day. start_report makes a new one")
        return found

    @server.tool(annotations=WRITE)
    def start_report(month: Annotated[str, Field(pattern=r"^20\\d\\d-(0[1-9]|1[0-2])$", description="such as 2026-12")]) -> dict[str, str]:
        """Starts the sales report of one month, and gives a ticket at once. The same month twice gives the same ticket, as long as it is being worked on."""
        return {"job": jobs.start(who(), "report", {"month": month}), "next": "call check_job with this ticket. If the person does not want to wait, tell them the ticket"}

    @server.tool(annotations=LOOK)
    async def check_job(job: Ticket, wait: Annotated[int, Field(ge=0, le=20, description="wait up to so many seconds for the end, so that you do not have to ask so often")] = 20) -> dict[str, Any]:
        """How far a job is, and its result when it is done."""
        end = time.monotonic() + wait
        while (found := await asyncio.to_thread(mine, job))["status"] == "working" and time.monotonic() < end:
            await asyncio.sleep(pause)
        told = {"status": found["status"], "done": f"{found['done']} of {found['total'] or '?'}", "note": found["note"]}
        return told | ({"result": found["result"]} if found["status"] == "completed" else {})

    @server.tool(annotations=ToolAnnotations(read_only_hint=False, destructive_hint=True, idempotent_hint=True, open_world_hint=False))
    def stop_job(job: Ticket) -> str:
        """Stops a job before its next step. What is done already stays done. The step that is under way is still finished: check_job tells it afterwards."""
        mine(job)
        jobs.cancel(job, who())
        now = mine(job)
        return f"{now['status']}, after {now['done']} of {now['total'] or '?'} steps"

    return server


if __name__ == "__main__":
    store = Jobs("jobs.db")
    if sys.argv[1:] == ["worker"]:
        while True:
            if not store.work({"report": report}):
                time.sleep(1)
    make(store, lambda: os.environ.get("USERNAME") or os.environ.get("USER", "local")).run()`, { show: 1 }),
    C(B('`tickets.py`: التذاكر نفسها كمهام في البروتوكول، فوق `wire.py` من اليوم الأول', '`tickets.py`: the same tickets as tasks of the protocol, on top of `wire.py` of the first day'), `"""tickets.py: the same tickets in the protocol itself, as the extension io.modelcontextprotocol/tasks, on top of wire.py of day 1.
The program of the client asks how far it is, and not the model. Only a client that says it knows tasks gets one."""
from datetime import UTC, datetime
from typing import Any

from jobs import KEPT, Jobs
from wire import KEY, Refused, Server, Tool

TASKS = "io.modelcontextprotocol/tasks"


class TaskServer(Server):
    def __init__(self, name: str, tools: list[Tool], jobs: Jobs, slow: dict[str, str], owner: str, instructions: str = "") -> None:
        """slow: the tools that become a job, and of which kind"""
        super().__init__(name, tools, instructions)
        self.jobs, self.slow, self.owner = jobs, slow, owner
        self.methods |= {"tasks/get": self.get_task, "tasks/cancel": self.cancel_task, "tasks/update": self.update_task}

    def discover(self, params: dict[str, Any]) -> dict[str, Any]:
        return super().discover(params) | {"capabilities": {"tools": {}, "extensions": {TASKS: {}}}}

    def call_tool(self, params: dict[str, Any]) -> dict[str, Any]:
        """The tool itself looks at the arguments and gives the ticket of a job. What changes is only how we tell it."""
        said, known = super().call_tool(params), params["_meta"][KEY + "clientCapabilities"].get("extensions", {})
        if params.get("name") not in self.slow or said["isError"] or TASKS not in known:
            return said
        return {"resultType": "task"} | self.head(self.find(said["structuredContent"]["job"]))

    def find(self, id: Any) -> dict[str, Any]:
        found = self.jobs.get(id, self.owner) if isinstance(id, str) else None
        if found is None:
            raise Refused(-32602, "there is no such task")
        return found

    @staticmethod
    def head(job: dict[str, Any]) -> dict[str, Any]:
        made, changed = (datetime.fromtimestamp(job[key], UTC).isoformat(timespec="seconds").replace("+00:00", "Z") for key in ("made", "changed"))
        return {"taskId": job["id"], "status": job["status"], "statusMessage": job["note"], "createdAt": made, "lastUpdatedAt": changed, "ttlMs": int(KEPT * 1000), "pollIntervalMs": 2000}

    def get_task(self, params: dict[str, Any]) -> dict[str, Any]:
        job = self.find(params.get("taskId"))
        more = {"completed": {"result": {"resultType": "complete", **self.said(str(job["result"])), "structuredContent": job["result"]}},
                "failed": {"error": {"code": -32603, "message": job["note"]}}}
        return self.head(job) | more.get(job["status"], {})

    def cancel_task(self, params: dict[str, Any]) -> dict[str, Any]:
        self.jobs.cancel(self.find(params.get("taskId"))["id"], self.owner)
        return {}

    def update_task(self, params: dict[str, Any]) -> dict[str, Any]:
        self.find(params.get("taskId"))                                      # our tasks never ask anything, so there is nothing to answer
        return {}`, { show: 1 }),
    C(B('`test_jobs.py`: 13 اختباراً، منها مشغّل يموت وإيقاف في وسط خطوة (`uv add --dev pytest`)', '`test_jobs.py`: 13 tests, among them a worker that dies, and a stop in the middle of a step (`uv add --dev pytest`)'), `# test_jobs.py
import json

import pytest
from jobs import KEPT, LEASE, Jobs
from mcp import Client
from reports import make, report
from tickets import TASKS, TaskServer
from wire import KEY, VERSION, Tool

pytestmark = pytest.mark.anyio


@pytest.fixture
def anyio_backend():
    return "asyncio"


class Clock:
    now = 1_000_000.0

    def __call__(self):
        return self.now


@pytest.fixture
def clock():
    return Clock()


@pytest.fixture
def jobs(tmp_path, clock):
    return Jobs(str(tmp_path / "jobs.db"), clock)


def quick(month):
    yield 1, 2, "half of it"
    yield {"month": month}


def test_a_ticket_from_start_to_end(jobs):
    id = jobs.start("huda", "report", {"month": "2026-12"})
    assert jobs.get(id, "huda")["status"] == "working" and jobs.work({"report": quick})
    job = jobs.get(id, "huda")
    assert (job["status"], job["result"], job["done"], job["total"]) == ("completed", {"month": "2026-12"}, 1, 2)
    assert not jobs.work({"report": quick}) and jobs.get(id, "sami") is None


def test_a_lost_answer_gives_the_same_ticket(jobs):
    ask = lambda who="huda", month="2026-12": jobs.start(who, "report", {"month": month})
    first = ask()
    assert ask() == first and len({first, ask("sami"), ask(month="2026-11")}) == 3
    while jobs.work({"report": quick}):
        pass
    assert ask() != first                                                     # that one is done. Now somebody wants a new one


def test_it_is_stopped_before_the_next_step(jobs):
    id, seen = jobs.start("huda", "report", {}), []

    def slow():
        for n in range(1, 10):
            seen.append(n)
            if n == 3:
                jobs.cancel(id, "sami")                                       # this is not the job of Sami
                assert jobs.get(id, "huda")["status"] == "working"
                jobs.cancel(id, "huda")
            yield n, 10, ""
        yield {"never": True}

    jobs.work({"report": slow})
    job = jobs.get(id, "huda")
    assert seen == [1, 2, 3] and (job["status"], job["done"], job["result"]) == ("cancelled", 3, None)      # the third step was under way, and it counts


def test_what_has_ended_does_not_change_any_more(jobs):
    id = jobs.start("huda", "report", {"month": "x"})
    jobs.work({"report": quick})
    jobs.cancel(id, "huda")
    assert jobs.get(id, "huda")["status"] == "completed"


def test_a_worker_dies_and_another_one_goes_on(jobs, clock):
    id = jobs.start("huda", "report", {"month": "x"})
    first = jobs.take("one")
    assert first["id"] == id and jobs.take("two") is None
    clock.now += LEASE + 1
    assert jobs.take("two")["id"] == id
    assert not jobs.alive(id, "one", (1, 2, "I am back")) and jobs.alive(id, "two", (1, 2, ""))
    jobs.end(id, "one", "completed", "", "the old answer")
    assert jobs.get(id, "huda")["status"] == "working"


def test_a_slow_step_does_not_lose_the_job_if_it_gives_signs_of_life(jobs, clock):
    jobs.start("huda", "report", {})
    job = jobs.take("one")
    for n in range(5):
        clock.now += LEASE - 1
        assert jobs.alive(job["id"], "one", (n, 5, "")) and jobs.take("two") is None


def test_three_deaths_are_enough(jobs, clock):
    id = jobs.start("huda", "report", {})
    for worker in "abc":
        assert jobs.take(worker)
        clock.now += LEASE + 1
    assert jobs.take("d") is None and jobs.get(id, "huda")["status"] == "failed"


def test_our_fault_stays_in_our_log(jobs, capsys):
    def broken():
        yield 1, 2, ""
        raise RuntimeError("password=1234")

    id = jobs.start("huda", "report", {})
    jobs.work({"report": broken})
    job = jobs.get(id, "huda")
    assert job["status"] == "failed" and "1234" not in str(job) and "1234" in capsys.readouterr().err


def test_a_result_is_kept_for_a_day(jobs, clock):
    id = jobs.start("huda", "report", {"month": "x"})
    clock.now += 2 * KEPT                                                     # it waited for two days, and is not thrown away
    jobs.work({"report": quick})
    clock.now += KEPT - 1
    assert jobs.get(id, "huda")
    clock.now += 2
    assert jobs.get(id, "huda") is None


# ----- the three tools -----
async def call(client, tool, **args):
    result = await client.call_tool(tool, args)
    return result.content[0].text if result.is_error or not result.structured_content else result.structured_content.get("result", result.structured_content)


async def test_the_tools(jobs):
    async with Client(make(jobs, lambda: "huda", 0.01)) as client:
        job = (await call(client, "start_report", month="2026-12"))["job"]
        assert (await call(client, "check_job", job=job, wait=0))["status"] == "working"
        jobs.work({"report": lambda month: report(month, 0)})
        told = (await client.call_tool("check_job", {"job": job})).structured_content
        assert told == {"status": "completed", "done": "30 of 30", "note": "", "result": {"month": "2026-12", "total_sar": 30465.0}}
        assert await call(client, "stop_job", job=job) == "completed, after 30 of 30 steps"
        assert "month" in await call(client, "start_report", month="2026-13") and "start_report" in await call(client, "check_job", job="job_guess")
    async with Client(make(jobs, lambda: "sami", 0.01)) as other:
        assert "no job of yours" in await call(other, "check_job", job=job) and "no job of yours" in await call(other, "stop_job", job=job)


# ----- and the same in the protocol -----
def ask(server, method, tasks=True, **params):
    meta = {KEY + "protocolVersion": VERSION, KEY + "clientCapabilities": {"extensions": {TASKS: {}}} if tasks else {}}
    return json.loads(server.handle(json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": {"_meta": meta, **params}})))


@pytest.fixture
def tickets(jobs):
    month = {"type": "object", "properties": {"month": {"type": "string"}}, "required": ["month"]}
    return TaskServer("reports", [Tool("start_report", "The sales report of one month.", month, lambda month: {"job": jobs.start("huda", "report", {"month": month})}),
                                  Tool("today", "What day it is.", {"type": "object"}, lambda: {"day": "2027-01-03"})], jobs, {"start_report": "report"}, "huda")


def test_a_task_in_the_protocol(tickets, jobs):
    assert TASKS in ask(tickets, "server/discover")["result"]["capabilities"]["extensions"]
    task = ask(tickets, "tools/call", name="start_report", arguments={"month": "2026-12"})["result"]
    assert task["resultType"] == "task" and task["status"] == "working" and task["pollIntervalMs"] == 2000 and task["createdAt"].endswith("Z")
    got = ask(tickets, "tasks/get", taskId=task["taskId"])["result"]
    assert got["resultType"] == "complete" and got["status"] == "working" and "result" not in got
    jobs.work({"report": quick})
    got = ask(tickets, "tasks/get", taskId=task["taskId"])["result"]
    assert got["status"] == "completed" and got["result"]["structuredContent"] == {"month": "2026-12"} and got["result"]["isError"] is False


def test_only_for_those_who_know_tasks(tickets):
    said = ask(tickets, "tools/call", tasks=False, name="start_report", arguments={"month": "2026-12"})["result"]
    assert said["resultType"] == "complete" and said["structuredContent"]["job"].startswith("job_")
    assert ask(tickets, "tools/call", name="today", arguments={})["result"]["resultType"] == "complete"
    assert ask(tickets, "tools/call", name="start_report", arguments={})["result"]["isError"]


def test_a_task_is_stopped(tickets, jobs):
    id = ask(tickets, "tools/call", name="start_report", arguments={"month": "2026-12"})["result"]["taskId"]
    assert ask(tickets, "tasks/cancel", taskId=id)["result"]["resultType"] == "complete" and not jobs.work({"report": quick})
    assert ask(tickets, "tasks/get", taskId=id)["result"]["status"] == "cancelled"
    for method in ("tasks/get", "tasks/cancel", "tasks/update"):
        assert ask(tickets, method, taskId="job_guess")["error"]["code"] == -32602`, { show: 1 })
  ],
  words: [
    W('ticket', 'تذكرة', 'a number that you get for work that will be done later', 'You get a ticket, and the report comes later.'),
    W('to poll', 'يسأل مراراً', 'to ask again and again whether something is ready', 'The program polls every two seconds.'),
    W('terminal state', 'حالة نهائية', 'a state after which nothing changes any more', 'Completed is a terminal state.'),
    W('under way', 'جارٍ العمل عليه', 'already begun, and not finished yet', 'The report is under way.'),
    W('to hang up', 'يقطع الاتصال', 'to end a call before the other side has finished', 'The client hangs up after thirty seconds.'),
    W('time to live', 'مدة البقاء', 'how long something is kept before it is thrown away', 'The result has a time to live of one day.')
  ],
  read: [
    R('MCP: tasks', 'https://modelcontextprotocol.io/extensions/tasks/overview', 'الحالات الخمس، وما يجب على الخادم والعميل، خطوة خطوة.', 'The five kinds of status, and what a server and a client have to do, step by step.'),
    R('MCP: client matrix', 'https://modelcontextprotocol.io/extensions/client-matrix', 'أي العملاء يعرفون أي امتداد. انظر إليه قبل أن تبني عليه.', 'Which clients know which extension. Look at it before you build on one.')
  ],
  challenge: B('في `jobs.py` يبدأ العمل من أوله بعد موت المشغّل. للتقرير هذا مقبول، ولأربعين رسالة لا. أضف `seen`: يعرف العمل عند البدء من جديد إلى أي خطوة وصل. واكتب الاختبار أولاً: يموت المشغّل **بعد** إرسال الرسالة 17 و**قبل** أن يكتب ذلك. ماذا تستطيع أن تضمن للعميلة 17، وماذا لا تستطيع بلا مفتاح عند مزود البريد؟',
        'In `jobs.py` a job begins from its first step after a worker has died. For a report this is fine, and for forty mails it is not. Add `seen`: a job that begins anew knows which step it had reached. Write the test first: the worker dies **after** it has sent mail 17, and **before** it has written this down. What can you promise to customer 17, and what can you not promise without a key at the mail provider?'),
  quiz: [
    Q(B('التقرير يحتاج إلى أربع دقائق، والعميل يقطع بعد دقيقة. ماذا تفعل؟', 'The report takes four minutes, and the client hangs up after one. What do you do?'), [
      B('أعطي تذكرة فوراً، ويعمل برنامج آخر', 'give a ticket at once, and let another program work'),
      B('أطلب من العميل مهلة من خمس دقائق', 'ask the client for a limit of five minutes'),
      B('أعمل في خيط داخل الخادم وأجيب فوراً', 'work in a thread of the server, and answer at once'),
      B('أرسل نصف التقرير، والباقي فيما بعد', 'send half of the report, and the rest later')
    ], B('المهلة ليست عندك. والخيط يموت مع الخادم، والخادم في stdio ينتهي حين يُغلق العميل.', 'The limit is not yours. And a thread dies with the server, and in stdio the server ends when the client is closed.')),
    O(B('رتّب ما تفعله `start_report`، وما بعدها.', 'Put in order what `start_report` does, and what comes after it.'), [
      B('تفحص المعطيات: هل هذا شهر؟', 'It checks the arguments: is this a month?'),
      B('تكتب صفاً بحالة `working` في الجدول', 'It writes a row with the status `working` into the table'),
      B('تجيب بالتذكرة', 'It answers with the ticket'),
      B('يأخذ المشغّل الصف بإيجار لدقيقة', 'The worker takes the row, with a lease of one minute'),
      B('يكتب المشغّل النتيجة والحالة النهائية معاً', 'The worker writes the result and the final status together')
    ], B('الصف قبل الجواب: وإلا كانت هناك تذكرة لا يعرفها أحد بعد انقطاع الكهرباء.', 'The row comes before the answer. If not, after a power cut there is a ticket that nobody knows.')),
    T(B('أُوقف العمل، ثم وصل المشغّل إلى نهايته. اكتب ما يطبعه الكود.\n\n```python\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE jobs (id, status)")\ndb.execute("INSERT INTO jobs VALUES (1, \'cancelled\')")\nend = "UPDATE jobs SET status = \'completed\' WHERE id = 1 AND status = \'working\'"\nprint(db.execute(end).rowcount)\n```', 'The job was stopped, and then the worker got to its end. Write what the code prints.\n\n```python\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE jobs (id, status)")\ndb.execute("INSERT INTO jobs VALUES (1, \'cancelled\')")\nend = "UPDATE jobs SET status = \'completed\' WHERE id = 1 AND status = \'working\'"\nprint(db.execute(end).rowcount)\n```'), ['0'], B('لا صف بهذا الشرط، فلم يتغير شيء. الصفر يقول للمشغّل: سبقك أحد.', 'There is no row with this condition, so nothing has changed. The zero tells the worker: somebody was here before you.'), {}, `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE jobs (id, status)")
db.execute("INSERT INTO jobs VALUES (1, 'cancelled')")
end = "UPDATE jobs SET status = 'completed' WHERE id = 1 AND status = 'working'"
print(db.execute(end).rowcount)`),
    Q(B('لماذا تنتظر `check_job` حتى عشرين ثانية، بدل أن تجيب فوراً؟', 'Why does `check_job` wait for up to twenty seconds, and not answer at once?'), [
      B('كل سؤال خطوة للنموذج، وفيها يقرأ كل شيء', 'each question is a step of the model, and it reads everything again'),
      B('تحتاج قاعدة البيانات إلى وقت لتكتب النتيجة', 'the database needs the time to write down the result'),
      B('يعمل المشغّل أسرع حين ينتظر أحد نتيجته', 'the worker is faster when somebody waits for its result'),
      B('يمنع البروتوكول جوابين في الدقيقة نفسها', 'the protocol forbids two answers in the same minute')
    ], B('في الحساب: 100 سؤال و844,000 كلمة جزئية، أو 15 سؤالاً و50,100. والجواب يأتي مع ذلك في اللحظة التي ينتهي فيها العمل.', 'We worked it out: 100 questions and 844,000 tokens, or 15 questions and 50,100. And the answer still comes at the moment at which the work is done.')),
    Q(B('ضغطت هدى «إيقاف» بينما كانت الرسالة 17 في الطريق. ماذا يجب أن تقول التذكرة؟', 'Huda pressed “stop” when mail 17 was on its way. What does the ticket have to say?'), [
      B('أُوقف، و17 أُرسلت', 'cancelled, and 17 were sent'),
      B('أُوقف، و16 أُرسلت', 'cancelled, and 16 were sent'),
      B('أُوقف، ولم يُرسل شيء', 'cancelled, and nothing was sent'),
      B('ما زال يعمل، حتى 40', 'still working, until all 40 are out')
    ], B('ما حدث يُحسب ولو بعد الإيقاف. الشرط على الحالة يحمي الحالة، ويجب ألا يخفي العدد.', 'What has happened counts, even after the stop. The condition on the status protects the status, and it must not hide the number.')),
    Q(B('عميل لا يقول شيئاً عن tasks يستدعي الأداة البطيئة. ماذا يجيب خادمك؟', 'A client that says nothing about tasks calls the slow tool. What does your server answer?'), [
      B('جواباً عادياً، والتذكرة نص فيه', 'a normal answer, with the ticket as a text in it'),
      B('`resultType: "task"`، فقد يفهمها', '`resultType: "task"`, as it may understand it'),
      B('خطأ `-32601`، فهو عميل قديم', 'the error `-32601`, as it is an old client'),
      B('لا شيء، حتى ينتهي العمل كله', 'nothing, until all the work is done')
    ], B('لا تُرسل مهمة إلا لمن قال إنه يعرفها. والأداة `check_job` تعمل مع الجميع، فلا يخسر أحد شيئاً.', 'A task is sent only to those who said that they know tasks. And the tool `check_job` works with everybody, so nobody loses anything.')),
    T(B('كم ثانية مرت بعد السؤال الرابع؟ اكتب ما يطبعه الكود.\n\n```python\nclock, pause = 0, 2\nfor _ in range(4):\n    clock += pause\n    pause = min(pause * 2, 10)\nprint(clock)\n```', 'How many seconds have passed at the fourth question? Write what the code prints.\n\n```python\nclock, pause = 0, 2\nfor _ in range(4):\n    clock += pause\n    pause = min(pause * 2, 10)\nprint(clock)\n```'), ['24'], B('2 ثم 4 ثم 8 ثم 10، لأن الوقفة لا تزيد على 10. المجموع 24.', '2, then 4, then 8, and then 10, as a pause is never longer than 10. Together this is 24.'), {}, `clock, pause = 0, 2
for _ in range(4):
    clock += pause
    pause = min(pause * 2, 10)
print(clock)`),
    Q(B('مات المشغّل في وسط العمل. ماذا ترى هدى إذا سألت بعد خمس ثوانٍ؟', 'The worker died in the middle of a job. What does Huda see five seconds later?'), [
      B('`working`، وآخر خطوة كُتبت', '`working`, and the last step that was written down'),
      B('`failed`، مع سبب موت المشغّل', '`failed`, with the reason for the death of the worker'),
      B('`cancelled`، لأن أحداً لا يعمل', '`cancelled`, as nobody is working'),
      B('لا شيء: التذكرة ماتت معه', 'nothing: the ticket died with it')
    ], B('لا يعرف أحد بعدُ أنه مات، فقد يكون بطيئاً فقط. بعد دقيقة بلا علامة حياة يأخذ العمل مشغّل آخر، والتذكرة هي نفسها.', 'Nobody knows yet that it is dead. It may only be slow. After a minute without a sign of life another worker takes the job, and the ticket is the same.')),
    Q(B('أُعيد جواب `tasks/get` بحالة `completed`، وفيه `isError: true`. من يجب أن يقرأه؟', 'An answer of `tasks/get` has the status `completed`, and `isError: true` in it. Who has to read it?'), [
      B('النموذج: قالت الأداة لا، وتقول لماذا', 'the model: the tool said no, and says why'),
      B('المبرمج وحده: انكسر شيء في الخادم', 'only the programmer: something broke in the server'),
      B('لا أحد: يُعاد العمل من أوله آلياً', 'nobody: the job is done again from the start'),
      B('المشغّل: يكمل من الخطوة الناقصة', 'the worker: it goes on with the missing step')
    ], B('العمل وصل إلى نهايته، والنهاية جواب سلبي يمكن فهمه. أما `failed` فتعني أن برنامجنا نفسه انكسر.', 'The work got to its end, and this end is a no that can be understood. But `failed` means that our program itself broke.'))
  ]
};
