// Python week 45, day 2 — a service that starts when it is ready and stops politely: who gets the signal, the order of a change, two questions about health, memory and connections counted before the release, and a log that cannot fill the disk.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. The program and compose.yaml ran in Docker 29.10 with three workers: healthy, no write into /app, and a slow request that was finished during the stop. Docker Desktop waited here about 3 s by default and not the 10 s of its documentation.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('يبدأ حين يستعد، ويقف بأدب', 'It starts when it is ready, and stops politely'),
  goal: B('تجعل برنامجك يكمل ما في يده قبل أن يقف، وتبدّل نسخة بنسخة دون أن يرى عميل خطأ، وتفصل «عالق» عن «غير جاهز»، وتحسب الذاكرة والاتصالات قبل النشر، وتضع للسجل حداً.',
        'You let your program finish what it has in its hands before it stops, change one version for another without an error for a customer, tell “stuck” from “not ready”, count memory and connections before the release, and give the log a limit.'),
  learn: [
    L(B('من يسمع الإشارة؟', 'Who hears the signal?'),
      B('كل نشر يبدأ بإيقاف. في الأسبوع 24 عرفت أن `docker stop` يرسل إشارة مهذبة، ثم يقتل. اليوم ترى **من يسمعها**، وكم يُعطى من الوقت.\n\nالإشارة تذهب إلى **العملية رقم 1** في الحاوية، لا إلى غيرها. ومن تكون؟ هذا يقرره شكل سطر `CMD`:\n\n| السطر | رقم 1 | ما يحدث |\n|---|---|---|\n| `CMD uvicorn app.main:app` | `sh` | ‏`sh` لا توصل الإشارة، فيعمل البرنامج حتى يُقتل |\n| `CMD ["uvicorn", "app.main:app"]` | برنامجك | يتوقف عن قبول الجديد، ويكمل ما في يده |\n\nجرّبنا الاثنين بـ Docker الحقيقي: الأول خرج بالرمز 137، والثاني بالرمز 0.\n\n**لكن الشكل الصحيح لا يكفي وحده.** انظر إلى السطر الثاني في المثال: سمع البرنامج الإشارة، وكان في يده تقرير يحتاج إلى 14 ثانية، والصبر 10 ثوان. فقُطع التقرير.\n\n```\nthe same, with stop_grace_period: 30s  ended by itself after 14 s, code 0\n```\n\n**كم ثانية؟** أطول طلب عندك، ثم أضف القليل. ورقمان يجب أن يكونا بهذا الترتيب:\n\n1. البرنامج يعطي نفسه 20 ثانية: `--timeout-graceful-shutdown 20`.\n2. وDocker ينتظر 30: `stop_grace_period: 30s`.\n\nهكذا يقطع البرنامج بنفسه ما طال، ويغلق اتصالاته، ويخرج بالرمز 0. ولو انعكس الرقمان لقُتل قبل أن يودّع.\n\n**لا تعتمد على الرقم الافتراضي.** تقول وثائق Docker إنه 10 ثوان، وعلى جهاز التجربة قتل Docker Desktop الحاوية بعد نحو 3 ثوان. اكتب رقمك، فيكون واحداً في كل مكان.\n\n**وما لا ينتهي أبداً؟** بث مفتوح أو عمل طويل في الخلفية لا يقف بالانتظار. العمل الطويل مكانه طابور وعامل، فيكمله غيره من حيث توقف.',
        'Each release begins with a stop. In week 24 you learned that `docker stop` sends a polite signal, and then kills. Today you see **who hears it**, and how much time it gets.\n\nThe signal goes to **process number 1** in the container, and to no other. And who is that? The form of the `CMD` line decides it:\n\n| The line | Number 1 | What happens |\n|---|---|---|\n| `CMD uvicorn app.main:app` | `sh` | `sh` does not pass the signal on, so the program works until it is killed |\n| `CMD ["uvicorn", "app.main:app"]` | your program | it takes nothing new, and finishes what it has in its hands |\n\nWe tried both with the real Docker: the first ended with code 137, and the second with code 0.\n\n**But the right form alone is not enough.** See the second line of the example: the program heard the signal, it had a report in its hands that needs 14 seconds, and the patience was 10. So the report was cut off.\n\n```\nthe same, with stop_grace_period: 30s  ended by itself after 14 s, code 0\n```\n\n**How many seconds?** Your longest request, and then a little more. And two numbers have to stand in this order:\n\n1. The program gives itself 20 seconds: `--timeout-graceful-shutdown 20`.\n2. And Docker waits for 30: `stop_grace_period: 30s`.\n\nSo the program itself cuts off what takes too long, closes its connections, and ends with code 0. With the numbers the other way round it would be killed before it said goodbye.\n\n**Do not rely on the default.** The documentation of Docker says 10 seconds, and on the machine of this trial Docker Desktop killed the container after about 3. Write your own number, and it is the same everywhere.\n\n**And what never ends?** An open stream or long work in the background does not stop because you wait. Long work belongs in a queue with a worker, and then another one goes on from where it stopped.'),
      `class Program:
    """A web service with four requests in its hands. Each needs some seconds more."""
    def __init__(self):
        self.left, self.open, self.taken = {"order 1": 2, "order 2": 6, "report": 14}, True, 0

    def term(self):                              # the polite signal: no new ones, and finish what is here
        self.open = False

    def second(self):
        if self.open:                            # a new customer each second, as long as the door is open
            self.taken += 1
            self.left[f"new {self.taken}"] = 3
        self.left = {name: s - 1 for name, s in self.left.items() if s > 1}
        return not self.open and not self.left   # True: all done, and it ends by itself

def docker_stop(shell_in_front, limit):
    program = Program()
    if not shell_in_front:
        program.term()                           # the signal goes to process number 1. A shell there keeps it to itself
    for second in range(1, limit + 1):
        if program.second():
            return f"ended by itself after {second} s, code 0, nothing was lost"
    return f"killed after {limit} s, code 137, cut off: {', '.join(program.left)}"

print('CMD uvicorn app.main:app              ', docker_stop(True, 10))
print('CMD ["uvicorn", "app.main:app"]       ', docker_stop(False, 10))
print('the same, with stop_grace_period: 30s ', docker_stop(False, 30))`,
      B('كان سطر التشغيل بلا أقواس، فقُتل البرنامج عند كل نشر. مرة كل أسبوعين وصلت إلى عميل رسالة «تم الدفع» بلا طلب في الجدول. بحث الفريق أشهراً في كود الدفع. كان الخطأ في Dockerfile، وفي دقيقة النشر.', 'The start line had no brackets, so the program was killed at each release. Once in two weeks a customer got a message “paid”, and there was no order in the table. The team looked through the code for payments for months. The mistake was in the Dockerfile, and in the minute of the release.'), { run: 1 }),
    L(B('ترتيب التبديل', 'The order of the change'),
      B('عندك نسخة قديمة تعمل، ونسخة جديدة، وباب أمامهما (Caddy). عميل يصل كل ثانية. ما الترتيب الذي لا يرى فيه أحد خطأ؟\n\n```\nstop the old, start the new                              5 customers saw an error\nstart the new, stop the old at once                      4 customers saw an error\nstart, wait until ready, stop, and let the door notice   3 customers saw an error\nstart, wait until ready, turn the door, then stop        0 customers saw an error\n```\n\n1. **الأول هو ما يفعله `docker compose up -d` عادة:** يوقف الحاوية القديمة، ثم يشغّل الجديدة. للوحة داخلية في السادسة صباحاً هذا كافٍ تماماً.\n2. **الثاني يخلط «بدأ» بـ«جاهز».** الحاوية تعمل منذ ثانية، والبرنامج ما زال يحمّل بياناته.\n3. **الثالث هو الأغرب.** الجديدة جاهزة والقديمة توقفت بأدب، ومع ذلك ثلاثة أخطاء! الباب لا يعرف. ظل يرسل إلى القديمة حتى لاحظ أنها صامتة.\n4. **الرابع يخبر الباب أولاً.** ثم يكمل القديم ما في يده، ثم يقف.\n\nإذن أربع خطوات، وكل واحدة تنتظر التي قبلها:\n\n```\nstart new  ->  /ready says 200  ->  turn the door  ->  stop old (30 s)\n```\n\n**وماذا تحتاج لتفعل هذا؟** أن تعمل النسختان معاً دقيقة أو دقيقتين. فاسأل قبل أي نشر:\n\n- هل تكفي الذاكرة لضعف النسخ؟ (الدرس الرابع)\n- هل تفهم النسختان **الجدول نفسه**؟ القديمة تقرأ صفاً كتبته الجديدة، والعكس. هذا موضوع اليوم الرابع.\n- هل يوجد عمل لا يقبل اثنين؟ مهمة مجدولة ترسل رسالة الصباح سترسلها مرتين.\n\n**ويوجد حد لهذا.** صفر أخطاء له ثمن: باب، ونسختان، وخطوات أكثر. اسأل هدى كم تكلف خمس ثوان في الثالثة فجراً، قبل أن تبنيه.',
        'You have an old copy that works, a new one, and a door in front of both (Caddy). Each second there is a customer. In which order does nobody see an error?\n\n```\nstop the old, start the new                              5 customers saw an error\nstart the new, stop the old at once                      4 customers saw an error\nstart, wait until ready, stop, and let the door notice   3 customers saw an error\nstart, wait until ready, turn the door, then stop        0 customers saw an error\n```\n\n1. **The first is what `docker compose up -d` usually does:** it stops the old container, and then starts the new one. For a page inside the shop at six in the morning that is quite enough.\n2. **The second takes “started” for “ready”.** The container has been running for a second, and the program is still loading its data.\n3. **The third is the strangest.** The new one is ready, the old one has stopped politely, and there are still three errors! The door does not know. It went on sending to the old one until it noticed the silence.\n4. **The fourth tells the door first.** Then the old one finishes what it has in its hands, and then it stops.\n\nSo there are four steps, and each waits for the one before:\n\n```\nstart new  ->  /ready says 200  ->  turn the door  ->  stop old (30 s)\n```\n\n**And what do you need for this?** That both copies work side by side for a minute or two. So ask before each release:\n\n- Is there memory for twice as many copies? (Lesson four)\n- Do both understand **the same table**? The old one reads a row that the new one wrote, and the other way round. That is day four.\n- Is there work that cannot bear two of them? A scheduled task that sends the message of the morning will send it twice.\n\n**And there is a limit to this.** Zero errors has a price: a door, two copies, and more steps. Ask Huda what five seconds at three in the morning cost, before you build it.'),
      `NOTICE = 3                                       # seconds until the door (Caddy) learns by itself that a copy is silent
START = 5                                        # seconds until the new version is ready

def release(steps, seconds=16):
    """One customer each second. How many of them meet a copy that is not there?"""
    old_until, new_from, turned, errors = 99, 99, 99, []
    for now in range(seconds):
        for step in steps.get(now, []):
            if step == "stop old": old_until = now
            if step == "start new": new_from = now + START
            if step == "door to new": turned = now
        noticed = now >= max(old_until + NOTICE, new_from)        # the old one is silent, and the new one answers
        goes_to_new = now >= turned or noticed
        answered = now >= new_from if goes_to_new else now < old_until
        if not answered:
            errors.append(now)
    return errors

PLANS = {
    "stop the old, start the new": {2: ["stop old", "start new"]},
    "start the new, stop the old at once": {2: ["start new"], 3: ["stop old"]},
    "start, wait until ready, stop, and let the door notice": {2: ["start new"], 8: ["stop old"]},
    "start, wait until ready, turn the door, then stop": {2: ["start new"], 8: ["door to new"], 9: ["stop old"]},
}
for title, steps in PLANS.items():
    errors = release(steps)
    print(f"{title:56} {len(errors)} customers saw an error {errors or ''}")`,
      B('عملت النسختان معاً دقيقتين كما يجب، وفي كل منهما مهمة السابعة صباحاً. في ذلك اليوم نُشرت النسخة في السابعة إلا دقيقة، فوصلت رسالة العرض إلى 1,900 عميل مرتين. المهمة المجدولة مكانها حاوية واحدة وحدها.', 'Both copies worked side by side for two minutes, as they should, and each had the task of seven o\'clock in it. That day the release was at one minute to seven, and 1,900 customers got the message about the offer twice. A scheduled task belongs in one container of its own.'), { run: 1 }),
    L(B('سؤالان لا سؤال واحد', 'Two questions, and not one'),
      B('«هل أنت بخير؟» سؤال سيئ، لأن من يسأله يريد واحداً من شيئين:\n\n- **‏`/live`: هل أنت عالق؟** إذا لم يجب، فأعد تشغيله.\n- **‏`/ready`: هل أرسل إليك عملاء؟** إذا قال لا، فلا ترسل أحداً، **واتركه وشأنه**.\n\nما الفرق في الحياة؟ في المثال تغيب قاعدة البيانات 30 ثانية:\n\n```\n/live asks the database: 4 restarts, and customers waited 50 s\n/live asks only itself : 0 restarts, and customers waited 30 s\n```\n\nكانت النسخ الأربع سليمة كلها. سأل أحدهم `/live`، و`/live` سأل القاعدة، فقال لا. فأُعيد تشغيل الأربع **معاً**، ثم احتاجت كل واحدة إلى 30 ثانية لتبدأ. فصار عطل قصير عند غيرك عطلاً أطول عندك.\n\n**القاعدة: اسأل `/live` عما يصلحه إعادة التشغيل فقط.** إعادة تشغيل برنامجك لا تصلح قاعدة بيانات.\n\nاقرأ الجدول في المثال مرة ببطء. خمس حالات وثلاثة قرارات:\n\n| الحالة | القرار |\n|---|---|\n| لا يجيب أصلاً | أعد تشغيله |\n| ‏`/live` نعم، و`/ready` لا | لا ترسل أحداً، واتركه |\n| الاثنان نعم | أرسل العملاء |\n\n**وما الذي يسأل عنه `/ready`؟** ما يحتاج إليه **كل** طلب، وبوقت قصير. القاعدة نعم. أما شركة التوصيل فلا: إذا تعطلت، فالطلبات ما زالت تُحفظ، والملصق ينتظر.\n\n**وثلاث عادات في القالب:**\n\n1. لـ`/ready` مهلته (ثانيتان). سؤال صحة ينتظر دقيقة هو نفسه مريض.\n2. ثلاث مرات «لا» قبل أي قرار، لا مرة واحدة. والتمرين الثاني يكتبها.\n3. الجواب لا يشرح: `"missing": "database"`، بلا نص الخطأ. فيه قد يكون عنوان أو كلمة مرور.\n\n**ومن يقرأ الجواب؟** Docker وحده يكتب `unhealthy` ولا يعيد التشغيل. الذي يتصرف هو نص النشر، أو الباب، أو نظام مثل Kubernetes.',
        '“Are you well?” is a bad question, as whoever asks it wants one of two things:\n\n- **`/live`: are you stuck?** If there is no answer, restart it.\n- **`/ready`: may I send customers to you?** If it says no, send nobody, **and leave it alone**.\n\nWhat is the difference in life? In the example the database is away for 30 seconds:\n\n```\n/live asks the database: 4 restarts, and customers waited 50 s\n/live asks only itself : 0 restarts, and customers waited 30 s\n```\n\nAll four copies were healthy. Somebody asked `/live`, `/live` asked the database, and so it said no. So all four were restarted **together**, and each then needed 30 seconds to begin. A short failure of something else became a longer one of your own.\n\n**The rule: ask `/live` only about what a restart repairs.** Restarting your program does not repair a database.\n\nRead the table of the example once, slowly. Five states and three decisions:\n\n| The state | The decision |\n|---|---|\n| no answer at all | restart it |\n| `/live` yes, and `/ready` no | send nobody, and leave it alone |\n| both yes | send the customers |\n\n**And what does `/ready` ask for?** For what **each** request needs, and not for long. The database, yes. But not the courier: if that is down, orders are still saved, and the label waits.\n\n**And there are three habits in the template:**\n\n1. `/ready` has a time limit of its own (two seconds). A question about health that waits for a minute is ill itself.\n2. Three times “no” before any decision, and not once. The second drill writes this.\n3. The answer does not explain: `"missing": "database"`, without the text of the error. There may be an address or a password in that.\n\n**And who reads the answer?** Docker alone writes `unhealthy`, and restarts nothing. It is the script of the release that acts, or the door, or a system such as Kubernetes.'),
      `def outage(live_asks_database, copies=4, start=30, database_down=(10, 40), end=120):
    """Every 10 seconds somebody asks /live. Three times no answer: restart. A restart takes 30 seconds."""
    fails, back_at = [0] * copies, [0] * copies
    without_service, restarts = 0, 0
    for now in range(end):
        database = not database_down[0] <= now < database_down[1]
        for n in range(copies):
            if now >= back_at[n] and now % 10 == 0:
                fails[n] = 0 if database or not live_asks_database else fails[n] + 1
                if fails[n] == 3:
                    fails[n], back_at[n], restarts = 0, now + start, restarts + 1
        ready = [now >= back_at[n] and database for n in range(copies)]
        without_service += not any(ready)
    return without_service, restarts

print("the database is away for 30 seconds\\n")
for title, asks in (("/live asks the database", True), ("/live asks only itself ", False)):
    seconds, restarts = outage(asks)
    print(f"{title}: {restarts} restarts, and customers waited {seconds} s")

print("\\nand who answers what?")
for state, live, ready in (("starting, loads its data", 200, 503), ("all is well", 200, 200), ("the database is away", 200, 503),
                           ("it is stuck in an endless loop", "---", "---"), ("it was told to stop", 200, 503)):
    what = "restart it" if live != 200 else "send customers" if ready == 200 else "send nobody, and leave it alone"
    print(f"   {state:32} /live {live}  /ready {ready}   {what}")`,
      B('أضاف أحدهم إلى `/live` فحص خدمة الطقس، «لنعرف مبكراً». تعطلت خدمة الطقس ليلة الجمعة، فأُعيد تشغيل المتجر 212 مرة حتى الصباح. ولم يكن في المتجر أي صفحة تعرض الطقس.', 'Somebody added a check of the weather service to `/live`, “so that we know early”. It failed on a Friday night, and the shop was restarted 212 times until the morning. And not one page of the shop showed the weather.'), { run: 1 }),
    L(B('احسب قبل أن تنشر', 'Count before you release'),
      B('«الخادم بطيء، فلنضف عمالاً (workers)». كل عامل نسخة كاملة من برنامجك. كم واحداً يتسع له المكان؟ هذا حساب، لا تجربة.\n\n**الذاكرة:**\n\n```\nworkers   quiet day   full (10 requests each)\n      3      426 MB      750 MB   ok\n      4      568 MB     1000 MB   no room left\n      6      852 MB     1500 MB   killed, code 137\n```\n\nانظر إلى ستة عمال. في يوم هادئ 852 من 1024، وكل شيء أخضر. ثم يأتي الخميس الأبيض، **فيُقتل البرنامج في أكثر ساعة تحتاج إليه**. لذلك احسب بالعمود الثاني، واترك خُمس المكان فارغاً.\n\nومن أين الأرقام؟ من برنامجك: `docker stats` وهو فارغ، ثم وعشرة طلبات معاً.\n\n**ولماذا تضع `mem_limit` أصلاً؟** بلا حد يأكل برنامج واحد ذاكرة الخادم كله، فيختار لينكس ضحية، وقد تكون قاعدة البيانات. مع الحد يقع هو وحده، بالرمز 137، ويعود.\n\n**الاتصالات بقاعدة البيانات:**\n\n```\ncopies x workers x pool\n   2 x 3 x 10 =  60, and 120 during a release   ONLY ON QUIET DAYS\n   4 x 3 x  4 =  48, and  96 during a release   ok\n```\n\nالقاعدة تقبل 100 اتصال، لا أكثر. وكل عامل عنده مجموعته الخاصة. 60 تبدو مريحة، **لكن أثناء النشر تعمل النسختان معاً**، فتصير 120. والذي يفشل هو `/ready` في النسخة الجديدة: لا تجد اتصالاً، فلا تصير جاهزة أبداً.\n\n**فلا ترفع رقم المجموعة حين يبطئ البرنامج.** غالباً المطلوب العكس: أربعة اتصالات تتناوب عليها الطلبات أسرع من أربعين تتزاحم داخل القاعدة. قس أولاً (الأسبوع 41).\n\n**متى عامل آخر، ومتى حاوية أخرى؟** على خادم واحد: عمال في حاوية واحدة، أبسط. وعلى خوادم كثيرة أو في Kubernetes: عملية واحدة في كل حاوية، والنظام يزيد الحاويات.',
        '“The server is slow, so let us add workers.” Each worker is a whole copy of your program. How many are there room for? You count that, and do not try it out.\n\n**The memory:**\n\n```\nworkers   quiet day   full (10 requests each)\n      3      426 MB      750 MB   ok\n      4      568 MB     1000 MB   no room left\n      6      852 MB     1500 MB   killed, code 137\n```\n\nLook at the six workers. On a quiet day it is 852 of 1024, and all is green. Then the day of the great sale comes, **and the program is killed in the very hour in which it is needed most**. So count with the second column, and leave a fifth of the room empty.\n\nAnd where do the numbers come from? From your program: `docker stats` while it is empty, and then with ten requests at once.\n\n**And why set a `mem_limit` at all?** Without one, a single program eats the memory of the whole server, Linux chooses a victim, and that may be the database. With the limit only this one falls, with code 137, and comes back.\n\n**The connections to the database:**\n\n```\ncopies x workers x pool\n   2 x 3 x 10 =  60, and 120 during a release   ONLY ON QUIET DAYS\n   4 x 3 x  4 =  48, and  96 during a release   ok\n```\n\nThe database takes 100 connections, and no more. And each worker has a pool of its own. 60 looks comfortable, **but during a release both versions work side by side**, and that makes 120. What fails is `/ready` of the new version: it gets no connection, and so it never becomes ready.\n\n**So do not raise the size of the pool when the program is slow.** Mostly you need the opposite: four connections that the requests take in turns are faster than forty that push each other inside the database. Measure first (week 41).\n\n**When another worker, and when another container?** On one server: workers in one container, as it is simpler. On many servers or in Kubernetes: one process in each container, and the system adds containers.'),
      `LIMIT, PROGRAM, EACH, SAFETY = 1024, 130, 12, 0.8        # MB for the container, for one worker, for one request in it, and how full it may get
DATABASE_MAX = 100                                       # so many connections, and not one more

def memory(workers, requests):
    return workers * (PROGRAM + requests * EACH)

print("workers   quiet day   full (10 requests each)")
for workers in (1, 2, 3, 4, 6):
    quiet, full = memory(workers, 1), memory(workers, 10)
    note = "ok" if full <= LIMIT * SAFETY else "no room left" if full <= LIMIT else "killed, code 137"
    print(f"{workers:7} {quiet:8} MB {full:8} MB   {note}")

print("\\nconnections to the database: copies x workers x pool")
for copies, workers, pool in ((2, 3, 10), (4, 3, 10), (4, 3, 4)):
    # while a new version starts, the old copies are still there
    usual, release = copies * workers * pool, 2 * copies * workers * pool
    print(f"   {copies} x {workers} x {pool:2} = {usual:3}, and {release:3} during a release  ", "ok" if release <= DATABASE_MAX else "ONLY ON QUIET DAYS" if usual <= DATABASE_MAX else "TOO MANY")`,
      B('رُفع عدد العمال من 3 إلى 6 يوم الأحد، وبقي كل شيء أخضر أربعة أيام. مساء الخميس امتلأت الذاكرة، فقُتلت الحاوية وعادت، ووصلها الزحام نفسه، فقُتلت من جديد. تسع مرات في ساعة. الرقم كان يُحسب على ورقة في دقيقتين.', 'On Sunday the number of workers went from 3 to 6, and for four days all was green. On Thursday evening the memory was full, the container was killed and came back, met the same crowd, and was killed again. Nine times in an hour. Two minutes with a sheet of paper would have shown it.'), { run: 1 }),
    L(B('سجل لا يملأ القرص', 'A log that does not fill the disk'),
      B('في الأسبوع الثامن كتبت السجل في ملف. داخل الحاوية لا تفعل ذلك: الملف يذهب معها عند كل نشر. اكتب إلى **المخرج العادي** (stdout)، وDocker يأخذه من هناك.\n\n**سطر واحد لكل حدث، بصيغة JSON.** انظر إلى السطر الثاني في المثال: رسالة الخطأ فيها سطران، وبقيت سطراً واحداً مع `\\n`. فلا ينكسر البحث، ولا يستطيع أحد أن يزوّر سطراً (الأسبوع 44). و`version` في كل سطر: بعد النشر تسأل «هل الأخطاء من الجديدة؟» فتعرف في ثانية.\n\n**و`flush=True`**، أو `PYTHONUNBUFFERED=1` كما في القالب. بدونهما يجمع Python الأسطر، وإذا قُتل البرنامج ضاعت آخر الأسطر، وهي التي تحتاج إليها.\n\n**والآن المفاجأة.** أين يضع Docker هذه الأسطر؟ في ملف على الخادم، **وبلا أي حد**:\n\n```\n     2,000 orders a day:    7.3 MB a day, and the disk is full after 2,884 days\n   200,000 orders a day:  728.0 MB a day, and the disk is full after 28 days\n```\n\nوحين يمتلئ القرص لا يقف السجل وحده. تقف قاعدة البيانات، والنسخ الاحتياطي، وكل ما يكتب.\n\n**العلاج في `compose.yaml`:**\n\n```\nlogging:\n  driver: local\n  options: { max-size: 20m, max-file: "5" }\n```\n\n‏`local` يدوّر الملفات ويضغطها من نفسه، وتوصي به وثائق Docker. ويبقى `docker logs` يعمل كما هو. والإعداد يسري على الحاويات **الجديدة** فقط.\n\n**لكن للحد ثمن، وهو في آخر سطر من المثال:** مع 50 ميغابايت ومئتي ألف طلب يبقى عندك آخر ساعة ونصف. يقع العطل في الثالثة فجراً، وتنظر في الثامنة، ولا تجد شيئاً. فإما رقم أكبر، أو إرسال السجل إلى مكان آخر. هذا في الأسبوع 47.\n\n**احسبها لمشروعك:** أسطر في اليوم × حجم السطر. ثم اختر كم يوماً تريد أن ترى.',
        'In week eight you wrote the log into a file. Inside a container you do not: the file goes away with it at each release. Write to **standard output** (stdout), and Docker takes it from there.\n\n**One line for each event, as JSON.** See the second line of the example: the message of the error has two lines, and it stayed one line with a `\\n` in it. So a search does not break, and nobody can forge a line (week 44). And `version` is in each line: after a release you ask “do the errors come from the new one?”, and you know in a second.\n\n**And `flush=True`**, or `PYTHONUNBUFFERED=1` as in the template. Without them Python collects the lines, and if the program is killed the last ones are lost, which are the ones that you need.\n\n**And now the surprise.** Where does Docker put these lines? Into a file on the server, **and without any limit**:\n\n```\n     2,000 orders a day:    7.3 MB a day, and the disk is full after 2,884 days\n   200,000 orders a day:  728.0 MB a day, and the disk is full after 28 days\n```\n\nAnd when the disk is full, it is not only the log that stops. The database stops, and the backup, and all that writes.\n\n**The cure is in `compose.yaml`:**\n\n```\nlogging:\n  driver: local\n  options: { max-size: 20m, max-file: "5" }\n```\n\n`local` turns the files over and compresses them by itself, and the documentation of Docker recommends it. `docker logs` goes on working as before. And the setting is only for **new** containers.\n\n**But the limit has a price, and it is in the last line of the example:** with 50 megabytes and two hundred thousand orders you keep the last hour and a half. The failure comes at three in the morning, you look at eight, and there is nothing. So either a larger number, or send the log to another place. That is week 47.\n\n**Count it for your project:** lines in a day × the size of a line. And then choose how many days you want to look back.'),
      `import json, sys
from datetime import datetime, timezone

def line(level, message, **more):
    """One event, one line, to standard output. Docker adds nothing, and takes it from there."""
    now = datetime(2027, 1, 18, 9, 0, tzinfo=timezone.utc).isoformat()
    print(json.dumps({"time": now, "level": level, "message": message, **more}, ensure_ascii=False), file=sys.stdout, flush=True)

line("info", "order saved", order=1041, ms=38, version="1.4.0")
line("error", "no label", order=1042, error="TimeoutError\\nsecond line of it", version="1.4.0")

DISK, FREE_TODAY, LINE, PER_ORDER = 40_000, 21_000, 260, 14      # MB, MB, bytes, lines
def days_left(orders, limit=None):
    day = orders * PER_ORDER * LINE / 1e6
    return None if limit and limit < FREE_TODAY else int(FREE_TODAY / day)

print("\\na disk with 21 GB free, and a log without a limit")
for orders in (2_000, 20_000, 200_000):
    print(f"   {orders:7,} orders a day: {orders * PER_ORDER * LINE / 1e6:6.1f} MB a day, and the disk is full after {days_left(orders):,} days")
print("with max-size 10m and max-file 5: never more than 50 MB. At 200,000 orders that is the last",
      round(50 / (200_000 * PER_ORDER * LINE / 1e6) * 24, 1), "hours")`,
      B('عمل المتجر سبعة أشهر بلا لمسة. ثم توقف كل شيء معاً: الطلبات، والنسخ الاحتياطي، وحتى الدخول إلى الخادم. كان ملف سجل واحد قد بلغ 61 غيغابايت. أغلبه `GET /live 200`.', 'The shop ran for seven months without a touch. Then everything stopped at once: the orders, the backup, and even signing in to the server. One single log file had grown to 61 gigabytes. Most of it was `GET /live 200`.'), { run: 1 })
  ],
  practice: [
    P('في `b1.py` اجعل التقرير 40 ثانية بدل 14، والصبر 30. ماذا يحدث؟ وأين مكان هذا التقرير؟', 'In `b1.py` let the report take 40 seconds in place of 14, with a patience of 30. What happens? And where does such a report belong?', 'يُقتل بعد 30 ثانية بالرمز 137. عمل بهذا الطول مكانه طابور وعامل، لا طلب يُنتظر.', 'It is killed after 30 s with code 137. Work of this length belongs in a queue with a worker, and not in a request that somebody waits for.'),
    P('شغّل حاوية مشروعك، ثم `docker stop -t 30`، ثم `docker inspect -f \'{{.State.ExitCode}}\'`. ما الرقم؟', 'Start the container of your project, then `docker stop -t 30`, and then `docker inspect -f \'{{.State.ExitCode}}\'`. Which number is it?', '‏0 جيد. و137 يعني أن الإشارة لم تصل: ابحث عن `CMD` بلا أقواس، أو نص `sh` ينقصه `exec`.', '0 is good. 137 means that the signal did not arrive: look for a `CMD` without brackets, or for a `sh` script without `exec`.'),
    P('في `b2.py` اجعل `NOTICE = 0`. كم خطأ في الخطة الثالثة؟ ولماذا لا تعتمد على هذا؟', 'In `b2.py` write `NOTICE = 0`. How many errors are in the third plan? And why do you not rely on this?', 'صفر، لأن الباب يعرف في اللحظة نفسها. في الحقيقة يعرف بعد أول سؤال يفشل، أي بعد أول عميل.', 'None, as the door knows at once. In real life it knows after the first question that fails, and so after the first customer.'),
    P('في `b3.py` اجعل `database_down=(10, 25)`. كم مرة يعاد التشغيل الآن؟', 'In `b3.py` write `database_down=(10, 25)`. How many restarts are there now?', 'ولا مرة: سؤالان فقط فشلا، والحد ثلاثة. هذا ما يشتريه لك الصبر.', 'None: only two questions failed, and the limit is three. This is what patience buys you.'),
    P('خذ أرقام برنامجك من `docker stats` وضعها في `b4.py`. كم عاملاً يتسع له خادمك؟', 'Take the numbers of your program from `docker stats`, and put them into `b4.py`. How many workers does your server have room for?', 'قس مرتين: وهو فارغ، ومع عشرة طلبات معاً. الفرق مقسوماً على عشرة هو `EACH`.', 'Measure twice: while it is empty, and with ten requests at once. The difference divided by ten is `EACH`.'),
    P('على خادمك شغّل `docker inspect -f \'{{.HostConfig.LogConfig}}\'` لكل حاوية. أيها بلا حد؟', 'On your server run `docker inspect -f \'{{.HostConfig.LogConfig}}\'` for each container. Which of them has no limit?', '‏`{json-file map[]}` يعني: يكبر حتى يمتلئ القرص. أضف `logging` ثم `docker compose up -d`.', '`{json-file map[]}` means: it grows until the disk is full. Add `logging`, and then `docker compose up -d`.')
  ],
  drills: [
    D(B('اكتب `stop(left, own, docker)`. ‏`left` قاموس من اسم الطلب إلى الثواني التي يحتاج إليها. ‏`own` هو الوقت الذي يعطيه البرنامج لنفسه، و`docker` صبر Docker. أعط `(code, seconds, lost)`. إذا انتهى كل شيء ضمن الوقتين: الرمز 0 بعد أطول طلب. وإلا: إذا كان `own` أصغر من `docker` يقطع البرنامج ما بقي ويخرج بالرمز 0 بعد `own`، وإلا يُقتل بالرمز 137 بعد `docker`. و`lost` مرتبة: كل طلب يحتاج إلى أكثر من ذلك الوقت.', 'Write `stop(left, own, docker)`. `left` is a dictionary from the name of a request to the seconds that it still needs. `own` is the time that the program gives itself, and `docker` is the patience of Docker. Give `(code, seconds, lost)`. If all ends within both times: code 0, after the longest request. If not: if `own` is smaller than `docker`, the program cuts off what is left and ends with code 0 after `own`; otherwise it is killed with code 137 after `docker`. And `lost` is sorted: each request that needs more than that time.'),
      `def stop(left, own, docker):
    return 0, max(left.values()), []`,
      { test: `W = {"report": 14, "order": 2, "export": 25}
assert stop({"order": 2, "report": 14}, 20, 30) == (0, 14, [])
assert stop(W, 20, 30) == (0, 20, ["export"])
assert stop(W, 30, 10) == (137, 10, ["export", "report"]), "killed before it could say goodbye"
assert stop(W, 10, 10) == (137, 10, ["export", "report"]), "at the same moment Docker wins"
assert stop({"a": 10}, 10, 30) == (0, 10, []) and stop({"a": 10}, 30, 10) == (0, 10, []), "just in time"
assert stop({}, 20, 30) == (0, 0, []), "nothing in its hands"
assert stop({"b": 9, "a": 8}, 5, 7) == (0, 5, ["a", "b"])` },
      [B('الوقت الذي يُحسب هو الأصغر: `limit = min(own, docker)`.', 'The time that counts is the smaller one: `limit = min(own, docker)`.'), B('`max(..., default=0)` يحتمل قاموساً فارغاً.', '`max(..., default=0)` can bear an empty dictionary.')],
      `def stop(left, own, docker):
    limit = min(own, docker)
    lost = sorted(name for name, seconds in left.items() if seconds > limit)
    if not lost:
        return 0, max(left.values(), default=0), []
    return (0 if own < docker else 137), limit, lost`),
    D(B('اكتب الصنف `Health(fails=3, passes=2)`. يبدأ غير جاهز. ‏`see(ok)` تأخذ نتيجة سؤال واحد وتعيد الحالة الآن (`True` أو `False`). يصير جاهزاً بعد `passes` نجاحات **متتالية**، وغير جاهز بعد `fails` إخفاقات متتالية. ‏`changes` قائمة بكل حالة انتقل إليها.', 'Write the class `Health(fails=3, passes=2)`. It begins as not ready. `see(ok)` takes the result of one question and gives the state now (`True` or `False`). It becomes ready after `passes` good answers **in a row**, and not ready after `fails` bad ones in a row. `changes` is a list of each state that it moved to.'),
      `class Health:
    def __init__(self, fails=3, passes=2):
        self.ready, self.changes = False, []

    def see(self, ok):
        self.ready = ok
        return self.ready`,
      { test: `def run(text, **more):
    h = Health(**more)
    return "".join("R" if h.see(c == "+") else "." for c in text), h.changes
assert run("++") == (".R", [True]), "one good answer is not enough"
assert run("+-+-++") == (".....R", [True]), "in a row"
assert run("++--+--+--") == (".RRRRRRRRR", [True]), "never three bad ones in a row"
assert run("++---") == (".RRR.", [True, False])
assert run("++---+-++") == (".RRR....R", [True, False, True])
assert run("-----") == (".....", []), "it was not ready before, so nothing has changed"
assert run("+-", fails=1, passes=1) == ("R.", [True, False])
assert run("++++", passes=4)[0] == "...R"` },
      [B('عدّاد واحد يكفي: كم مرة متتالية جاء جواب **يخالف** الحالة الآن.', 'One counter is enough: how many times in a row an answer came that **disagrees** with the present state.'), B('إذا وافق الجواب الحالة، فأعد العدّاد إلى صفر.', 'If the answer agrees with the state, set the counter back to zero.')],
      `class Health:
    def __init__(self, fails=3, passes=2):
        self.fails, self.passes = fails, passes
        self.ready, self.changes, self.against = False, [], 0

    def see(self, ok):
        self.against = self.against + 1 if ok != self.ready else 0
        if self.against == (self.fails if self.ready else self.passes):
            self.ready, self.against = ok, 0
            self.changes.append(ok)
        return self.ready`),
    D(B('اكتب `workers(limit, program, each, requests, copies, pool, connections)`: أكبر عدد من العمال في كل نسخة، بشرطين. الذاكرة وهو ممتلئ، أي `n * (program + requests * each)`، لا تزيد على 80% من `limit`. والاتصالات أثناء النشر، أي ضعف `copies * n * pool`، لا تزيد على `connections` ناقص 5 نتركها للمدير. أعط `(n, reason)`، و`reason` ما يمنع عاملاً آخر: `"memory"` أو `"connections"` أو `"both"`. وقد يكون `n` صفراً.', 'Write `workers(limit, program, each, requests, copies, pool, connections)`: the largest number of workers in each copy, under two conditions. The memory when it is full, which is `n * (program + requests * each)`, is no more than 80% of `limit`. And the connections during a release, which are twice `copies * n * pool`, are no more than `connections` minus 5 that we leave for the administrator. Give `(n, reason)`, where `reason` is what stops one more worker: `"memory"`, `"connections"` or `"both"`. And `n` may be zero.'),
      `def workers(limit, program, each, requests, copies, pool, connections):
    return limit // (program + each), "memory"`,
      { test: `assert workers(1024, 130, 12, 10, 2, 4, 100) == (3, "memory")
assert workers(1024, 130, 12, 10, 4, 4, 100) == (2, "connections"), "96 is more than 95"
assert workers(1024, 130, 12, 10, 2, 7, 100) == (3, "both")
assert workers(1000, 200, 0, 10, 1, 1, 100) == (4, "memory"), "exactly 80 per cent is allowed"
assert workers(1024, 130, 12, 10, 1, 5, 45) == (3, "memory"), "30 of 40, but a fourth has no memory"
assert workers(4096, 130, 12, 10, 2, 5, 45) == (2, "connections"), "exactly 40 of 40"
assert workers(200, 130, 12, 10, 1, 1, 100) == (0, "memory")
assert workers(4096, 130, 12, 10, 4, 10, 50) == (0, "connections")` },
      [B('قسمة صحيحة لكل شرط، ثم الأصغر. وللـ80%: ‏`limit * 8 // (10 * full)` بلا كسور عشرية.', 'One whole division for each condition, and then the smaller. For the 80%: `limit * 8 // (10 * full)`, without decimals.'), B('السبب يأتي من مقارنة الرقمين.', 'The reason comes from comparing the two numbers.')],
      `def workers(limit, program, each, requests, copies, pool, connections):
    full = program + requests * each
    by_memory = limit * 8 // (10 * full)
    by_connections = (connections - 5) // (2 * copies * pool)
    if by_memory == by_connections:
        return by_memory, "both"
    return min(by_memory, by_connections), "memory" if by_memory < by_connections else "connections"`),
    D(B('اكتب الصنف `Desk` بـ`asyncio`. ‏`async with desk.work():` يعني أن طلباً في اليد، ويُنزل العدد حتى إذا فشل الطلب. ‏`await desk.close(limit)` يمنع الجديد (يرفع `Closed` عند الدخول)، وينتظر حتى يفرغ المكتب أو تمر `limit` ثانية، ويعيد كم طلباً بقي. وإذا كان فارغاً فلا ينتظر.', 'Write the class `Desk` with `asyncio`. `async with desk.work():` means that a request is in hand, and the number goes down even if the request fails. `await desk.close(limit)` lets nothing new in (entering raises `Closed`), waits until the desk is empty or `limit` seconds have passed, and gives how many requests are left. If it is empty, it does not wait.'),
      `import asyncio
from contextlib import asynccontextmanager

class Closed(Exception):
    pass

class Desk:
    def __init__(self):
        self.busy = 0

    @asynccontextmanager
    async def work(self):
        self.busy += 1
        yield
        self.busy -= 1

    async def close(self, limit):
        await asyncio.sleep(limit)
        return self.busy`,
      { test: `import time
async def request(desk, gate, fail=False):
    async with desk.work():
        await gate.wait()
        if fail: raise ValueError("a bad order")
async def main():
    desk, gate, stuck = Desk(), asyncio.Event(), asyncio.Event()
    good, bad = asyncio.create_task(request(desk, gate)), asyncio.create_task(request(desk, gate, fail=True))
    await asyncio.sleep(0)
    closing = asyncio.create_task(desk.close(8))
    for _ in range(5): await asyncio.sleep(0)
    assert not closing.done(), "two requests are still in hand"
    try: await request(desk, gate)
    except Closed: pass
    else: raise SystemExit("nothing new after close")
    began = time.monotonic()
    gate.set()
    assert await closing == 0 and time.monotonic() - began < 4, "it ends as soon as the desk is empty"
    await asyncio.gather(good, bad, return_exceptions=True)
    began = time.monotonic()
    assert await Desk().close(8) == 0 and time.monotonic() - began < 4, "an empty desk does not wait"
    desk = Desk()
    slow = asyncio.create_task(request(desk, stuck))
    await asyncio.sleep(0)
    assert await desk.close(0.05) == 1, "one is left, and the time is over"
    slow.cancel()
asyncio.run(main())` },
      [B('`asyncio.Event` باسم `empty`، مرفوع في البداية. الدخول يخفضه، وآخر خروج يرفعه داخل `finally`.', 'An `asyncio.Event` named `empty`, set at the beginning. Entering clears it, and the last one to leave sets it, inside of a `finally`.'), B('`asyncio.wait_for(self.empty.wait(), limit)` مع `suppress(TimeoutError)`.', '`asyncio.wait_for(self.empty.wait(), limit)` with `suppress(TimeoutError)`.')],
      `import asyncio
from contextlib import asynccontextmanager, suppress

class Closed(Exception):
    pass

class Desk:
    def __init__(self):
        self.busy, self.open, self.empty = 0, True, asyncio.Event()
        self.empty.set()

    @asynccontextmanager
    async def work(self):
        if not self.open:
            raise Closed
        self.busy += 1
        self.empty.clear()
        try:
            yield
        finally:
            self.busy -= 1
            if not self.busy:
                self.empty.set()

    async def close(self, limit):
        self.open = False
        with suppress(TimeoutError):
            await asyncio.wait_for(self.empty.wait(), limit)
        return self.busy`),
    D(B('اكتب الصنف `Log(most, files)`. ‏`write(line)` تضيف السطر و`\\n` إلى الملف الحالي. إذا كان سيتجاوز `most` **بايت** (UTF-8)، فابدأ ملفاً جديداً أولاً. ولا يبقى أكثر من `files` ملفات: يُحذف الأقدم. والسطر لا يُقسم أبداً، وسطر أطول من `most` يأخذ ملفاً وحده. ‏`kept` قائمة نصوص الملفات من الأقدم إلى الأحدث، و`lost` عدد الأسطر التي حُذفت.', 'Write the class `Log(most, files)`. `write(line)` adds the line and a `\\n` to the present file. If that would go over `most` **bytes** (UTF-8), begin a new file first. No more than `files` files are kept: the oldest is deleted. A line is never split, and a line that is longer than `most` gets a file of its own. `kept` is a list of the texts of the files from the oldest to the newest, and `lost` is the number of lines that were deleted.'),
      `class Log:
    def __init__(self, most, files):
        self.most, self.files, self.kept, self.lost = most, files, [""], 0

    def write(self, line):
        self.kept[-1] += line + "\\n"`,
      { test: `log = Log(10, 3)
for line in ("one", "two", "three", "four", "five"): log.write(line)
assert log.kept == ["one\\ntwo\\n", "three\\n", "four\\nfive\\n"], log.kept
assert log.lost == 0
log.write("six")
assert log.kept == ["three\\n", "four\\nfive\\n", "six\\n"] and log.lost == 2, (log.kept, log.lost)
log = Log(10, 2)
log.write("\\u0637\\u0644\\u0628"); log.write("\\u0637\\u0644\\u0628")
assert len(log.kept) == 2, "three Arabic letters are six bytes"
log = Log(4, 2)
log.write("a very long line"); log.write("b"); log.write("c")
assert log.kept == ["a very long line\\n", "b\\nc\\n"], "no empty file before a long line"
log.write("another long line"); assert log.lost == 1 and len(log.kept) == 2
log = Log(100, 1)
for n in range(1000): log.write(f"order {n}")
assert len(log.kept) == 1 and log.kept[0].endswith("order 999\\n") and len(log.kept[0]) <= 100 and log.lost == 1000 - log.kept[0].count("\\n")` },
      [B('الحجم هو `len(text.encode())`، لا `len(text)`.', 'The size is `len(text.encode())`, and not `len(text)`.'), B('ملف جديد فقط إذا كان الحالي **غير فارغ** وسيتجاوز الحد. وبعده احذف من الأول ما دام العدد أكبر من `files`.', 'A new file only if the present one is **not empty** and would go over the limit. And then delete from the front as long as there are more than `files`.')],
      `class Log:
    def __init__(self, most, files):
        self.most, self.files, self.kept, self.lost = most, files, [""], 0

    def write(self, line):
        line += "\\n"
        if self.kept[-1] and len((self.kept[-1] + line).encode()) > self.most:
            self.kept.append("")
        self.kept[-1] += line
        while len(self.kept) > self.files:
            self.lost += self.kept.pop(0).count("\\n")`)
  ],
  code: [
    C(B('`app/main.py`: يبدأ حين يستعد، ويقول من هو، ويقف بأدب (`uv add fastapi uvicorn`)', '`app/main.py`: starts when it is ready, says who it is, and stops politely (`uv add fastapi uvicorn`)'), `# app/main.py — starts when it is ready, says so, and ends politely
import asyncio
import os
import sqlite3
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Response

VERSION = {"version": os.environ.get("APP_VERSION", "dev"), "commit": os.environ.get("APP_COMMIT", "unknown")}
DATA = Path(os.environ.get("DATA", "/data")) / "desk.db"


def ask_database():
    with sqlite3.connect(DATA, timeout=1) as db:
        return db.execute("SELECT 1").fetchone()[0]


@asynccontextmanager
async def lifespan(app):
    with sqlite3.connect(DATA) as db:                     # an error here stops the start, and that is right
        db.execute("CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY, item TEXT)")
    print("ready to start", VERSION, flush=True)
    yield
    print("all requests are answered, goodbye", flush=True)    # here you close connections and stop background work


app = FastAPI(lifespan=lifespan)


@app.get("/live")
def live():
    """Am I stuck? It asks nobody else: a restart does not repair a database."""
    return {"live": True}


@app.get("/ready")
async def ready(response: Response):
    """May customers come to me? It asks for what each request needs, and not for long."""
    try:
        await asyncio.wait_for(asyncio.to_thread(ask_database), timeout=2)
        return {"ready": True}
    except (TimeoutError, sqlite3.Error):
        response.status_code = 503
        return {"ready": False, "missing": "database"}


@app.get("/version")
def version():
    return VERSION


@app.post("/orders")
def order(item: str):
    with sqlite3.connect(DATA, timeout=5) as db:
        number = db.execute("INSERT INTO orders (item) VALUES (?)", (item,)).lastrowid
    return {"number": number}`, { show: 1 }),
    C(B('`compose.yaml`: الصورة نفسها، مع حد للذاكرة وللسجل ولوقت الإيقاف', '`compose.yaml`: the same image, with a limit for memory, for the log and for the stop'), `# compose.yaml — one service, with limits.   DESK=ghcr.io/shop/desk@sha256:... docker compose up -d --wait
services:
  desk:
    image: \${DESK:?which image, with its digest?}
    restart: unless-stopped
    ports: ["127.0.0.1:8000:8000"]      # only the door (Caddy) on this server reaches it
    environment:
      DATA: /data
      WEB_CONCURRENCY: "3"              # workers. Count your own memory with \`docker stats\` on a full day
    volumes: ["data:/data"]
    mem_limit: 1g                       # over this: code 137, and only this service falls
    stop_grace_period: 30s              # longer than the 20 s that uvicorn gives itself
    read_only: true                     # it writes into /data and /tmp, and nowhere else
    tmpfs: [/tmp]
    cap_drop: [ALL]
    security_opt: ["no-new-privileges:true"]
    logging:
      driver: local
      options: { max-size: 20m, max-file: "5" }     # never more than 100 MB
volumes:
  data:`, { show: 1 })
  ],
  words: [
    W('exec form', 'شكل `CMD` بأقواس: برنامجك هو العملية رقم 1', 'the form of `CMD` with brackets: your program is process number 1', 'With the exec form, the signal gets to the app.'),
    W('graceful shutdown', 'إيقاف يكمل فيه البرنامج ما في يده أولاً', 'a stop in which the program first finishes what it has in its hands', 'A graceful shutdown took fourteen seconds.'),
    W('liveness', 'هل البرنامج عالق ويحتاج إلى إعادة تشغيل؟', 'is the program stuck, and does it need a restart?', 'A liveness check must not ask the database.'),
    W('memory limit', 'أكبر ذاكرة يُسمح بها للحاوية', 'the most memory that a container may use', 'The container went over its memory limit, and was killed.'),
    W('log rotation', 'بدء ملف سجل جديد وحذف الأقدم', 'beginning a new log file and deleting the oldest', 'Without log rotation, the disk was full after a month.'),
    W('log driver', 'الجزء من Docker الذي يقرر أين تذهب أسطر السجل', 'the part of Docker that decides where the lines of a log go', 'We changed the log driver to `local`.')
  ],
  read: [
    R('Docker docs: docker container stop', 'https://docs.docker.com/reference/cli/docker/container/stop/', 'اقرأ عن الإشارة وعن الوقت الافتراضي، ثم قس وقت جهازك.', 'Read about the signal and the default time, and then measure the time on your machine.'),
    R('Docker docs: JSON File logging driver', 'https://docs.docker.com/engine/logging/drivers/json-file/', 'ابحث عن `max-size`، وعن سبب توصيتهم بـ`local`.', 'Look for `max-size`, and for the reason why they recommend `local`.')
  ],
  challenge: B('اكتب `try_release.sh` لمشروعك: حلقة ترسل طلباً كل نصف ثانية وتعد الأخطاء، وأنت تنشر في نافذة أخرى. انشر أولاً بـ`docker compose up -d` كما هو، واكتب عدد الأخطاء. ثم شغّل النسخة الجديدة على منفذ آخر، وانتظر `/ready`، وغيّر Caddy، وأوقف القديمة بثلاثين ثانية. كم خطأ الآن؟ واكتب في README رقمين: كم يستغرق البدء، وكم يستغرق الإيقاف.',
        'Write a `try_release.sh` for your project: a loop that sends a request each half second and counts the errors, while you release in another window. First release with `docker compose up -d` as it is, and write down the number of errors. Then start the new version on another port, wait for `/ready`, change Caddy, and stop the old one with thirty seconds. How many errors are there now? And write two numbers into the README: how long a start takes, and how long a stop takes.'),
  quiz: [
    Q(B('خرجت الحاوية بالرمز 137 عند كل `docker stop`، والبرنامج يعالج `SIGTERM`. أين تنظر أولاً؟', 'The container ends with code 137 at each `docker stop`, and the program handles `SIGTERM`. Where do you look first?'), [
      B('في شكل سطر `CMD`', 'at the form of the `CMD` line'),
      B('في حد الذاكرة للحاوية', 'at the memory limit of the container'),
      B('في إعداد `restart` داخل compose', 'at the `restart` setting in compose'),
      B('في نسخة Python داخل الصورة', 'at the version of Python in the image')
    ], B('بلا أقواس تكون `sh` هي العملية رقم 1، ولا توصل الإشارة. و137 من الذاكرة يأتي في وقت الزحام، لا عند كل إيقاف.', 'Without brackets `sh` is process number 1, and does not pass the signal on. And 137 from the memory comes at a busy hour, and not at each stop.')),
    T(B('كم طلباً يُقطع؟ اكتب ما يطبعه الكود.\n\n```python\nleft = {"order": 2, "report": 14}      # seconds that each still needs\npatience = 10\nprint(len([name for name, s in left.items() if s > patience]))\n```', 'How many requests are cut off? Write what the code prints.\n\n```python\nleft = {"order": 2, "report": 14}      # seconds that each still needs\npatience = 10\nprint(len([name for name, s in left.items() if s > patience]))\n```'), ['1'], B('التقرير يحتاج إلى 14 ثانية. ارفع `stop_grace_period`، أو انقل التقرير إلى عامل.', 'The report needs 14 seconds. Raise `stop_grace_period`, or move the report to a worker.'), {}, `left = {"order": 2, "report": 14}      # seconds that each still needs
patience = 10
print(len([name for name, s in left.items() if s > patience]))`),
    Q(B('ماذا يسأل `/live`؟', 'What does `/live` ask?'), [
      B('هل أنا عالق؟', 'am I stuck?'),
      B('هل تعمل قاعدة البيانات؟', 'does the database work?'),
      B('هل وصل أول عميل؟', 'has the first customer come?'),
      B('هل تكفي الذاكرة؟', 'is there enough memory?')
    ], B('الجواب «لا» يعني إعادة تشغيل، فاسأل فقط عما تصلحه. القاعدة مكانها `/ready`.', 'A “no” means a restart, so ask only about what that repairs. The database belongs in `/ready`.')),
    T(B('كم عاملاً يتسع له المكان؟ اكتب ما يطبعه الكود.\n\n```python\nlimit, program, each = 1024, 130, 12    # MB\nfull = program + 10 * each\nprint(max(n for n in range(1, 9) if n * full <= limit * 0.8))\n```', 'How many workers are there room for? Write what the code prints.\n\n```python\nlimit, program, each = 1024, 130, 12    # MB\nfull = program + 10 * each\nprint(max(n for n in range(1, 9) if n * full <= limit * 0.8))\n```'), ['3'], B('‏750 أقل من 819، و1000 أكثر. في يوم هادئ كان الرابع سيبدو جيداً.', '750 is less than 819, and 1000 is more. On a quiet day the fourth would have looked fine.'), {}, `limit, program, each = 1024, 130, 12    # MB
full = program + 10 * each
print(max(n for n in range(1, 9) if n * full <= limit * 0.8))`),
    Q(B('تعطلت شركة التوصيل، والطلبات ما زالت تُحفظ. ماذا يقول `/ready`؟', 'The courier is down, and orders are still saved. What does `/ready` say?'), [
      B('‏200، فالمتجر يعمل بدونها', '200, as the shop works without it'),
      B('‏503، لأن جزءاً من النظام تعطل', '503, as a part of the system is down'),
      B('‏503 أول دقيقة، ثم 200', '503 for the first minute, and then 200'),
      B('لا يجيب، حتى يُعاد تشغيله', 'nothing, so that it is restarted')
    ], B('مع 503 يُغلق المتجر كله بسبب ملصق. اسأل فقط عما يحتاج إليه كل طلب.', 'With a 503 the whole shop is closed because of a label. Ask only for what each request needs.')),
    T(B('كم اتصالاً أثناء النشر؟ اكتب ما يطبعه الكود.\n\n```python\ncopies, workers, pool = 2, 4, 5\nprint(2 * copies * workers * pool)        # old and new side by side\n```', 'How many connections are there during a release? Write what the code prints.\n\n```python\ncopies, workers, pool = 2, 4, 5\nprint(2 * copies * workers * pool)        # old and new side by side\n```'), ['80'], B('أربعون في الأيام العادية، وضعفها حين تعمل النسختان معاً. احسب دائماً بالرقم الثاني.', 'Forty on usual days, and twice that while both versions work. Always count with the second number.'), {}, `copies, workers, pool = 2, 4, 5
print(2 * copies * workers * pool)        # old and new side by side`),
    Q(B('النسخة الجديدة جاهزة، والقديمة توقفت بأدب، ومع ذلك رأى ثلاثة عملاء خطأ. لماذا؟', 'The new version is ready, the old one stopped politely, and still three customers saw an error. Why?'), [
      B('لم يعرف الباب أن القديمة ذهبت', 'the door did not know that the old one had gone'),
      B('كانت النسخة الجديدة تحمّل بياناتها', 'the new version was still loading its data'),
      B('قُطعت طلباتهم قبل أن تنتهي', 'their requests were cut off before the end'),
      B('اختلف رقم الإصدار بين النسختين', 'the two copies had different version numbers')
    ], B('غيّر الباب أولاً، ثم أوقف القديمة. الباب يلاحظ وحده، لكن على حساب من يصل في تلك الثواني.', 'First turn the door, and then stop the old one. The door notices by itself, but those who come in these seconds pay for it.')),
    Q(B('‏`docker inspect` يعرض `{json-file map[]}` لحاوية المتجر. ما معناه؟', '`docker inspect` shows `{json-file map[]}` for the container of the shop. What does it mean?'), [
      B('السجل يكبر بلا حد', 'the log grows without a limit'),
      B('السجل مغلق ولا يُحفظ شيء', 'the log is off, and nothing is kept'),
      B('السجل يُرسل إلى خدمة خارجية', 'the log is sent to a service outside'),
      B('تُحفظ آخر خمسة ملفات فقط', 'only the last five files are kept')
    ], B('‏`map[]` إعدادات فارغة، و`json-file` لا يدوّر من نفسه. أضف `max-size` أو استعمل `local`.', '`map[]` means no settings, and `json-file` does not turn over by itself. Add a `max-size`, or use `local`.')),
    O(B('رتّب خطوات نشر لا يرى فيه أحد خطأ:', 'Put the steps of a release in order, so that nobody sees an error.'), [
      B('شغّل النسخة الجديدة بجانب القديمة', 'start the new version next to the old one'),
      B('انتظر حتى يجيب `/ready` بـ200', 'wait until `/ready` answers 200'),
      B('وجّه الباب إلى الجديدة', 'turn the door to the new one'),
      B('أرسل إلى القديمة إشارة الإيقاف', 'send the old one the signal to stop'),
      B('تكمل القديمة طلباتها وتخرج بالرمز 0', 'the old one finishes its requests, and ends with code 0')
    ], B('كل خطوة تنتظر التي قبلها. والقديمة هي طريق الرجوع، فلا توقفها قبل أن يعمل غيرها.', 'Each step waits for the one before. And the old version is the way back, so do not stop it before another one works.'))
  ]
};
