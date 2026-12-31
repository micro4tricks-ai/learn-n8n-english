// Python week 31, day 4 — order, retries and missing days: a graph of steps, a failure that stops only what stands on it, a table that remembers what is done, catching up, and when a large tool is worth it.
// Checked 2026-12-31 with Python 3.14.10 here and 3.14.2 in the page; the two ready files with psycopg 3.3.11 on PostgreSQL 16.15.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ترتيب الخطوات، وما يحدث حين تفشل واحدة', 'The order of the steps, and what happens when one fails'),
  goal: B('تكتب خطاً من خطوات يعتمد بعضها على بعض: يعمل ما يمكن معاً، ويوقف الفشل ما بعده فقط، ويكمل في الصباح من حيث وقف، ويلحق الأيام الفائتة وحده.',
    'You write a pipeline of steps that stand on each other: what can run together does, a failure stops only what comes after it, in the morning it goes on from where it stopped, and it catches up on missed days by itself.'),
  learn: [
    L(B('الخطوات شبكة، لا قائمة', 'The steps are a graph, not a list'),
      B('ملف فيه عشر خطوات من أعلى إلى أسفل يخفي سؤالاً: **ماذا يعتمد على ماذا؟** اكتب الاعتماد فقط، والترتيب يخرج وحده. هذا اسمه **DAG**: شبكة أسهمها في اتجاه واحد، بلا دوائر.\n\nوفي بايثون أداة جاهزة لها: `graphlib.TopologicalSorter`. تعطيها `خطوة: {ما قبلها}`، فتعطيك:\n\n- **ترتيباً صحيحاً** بـ `static_order()`.\n- **ما يعمل معاً الآن** بـ `get_ready()`: الطلبات والعملاء وأسعار الصرف لا ينتظر بعضها بعضاً.\n- **`CycleError`** إن كتبت دائرة: كل واحدة تنتظر الأخرى إلى الأبد. تعرفها عند البدء، لا في الثالثة ليلاً.\n\nوتجيبك الشبكة عن سؤال الصباح: أصلحت جدول العملاء، فما الذي أعيده؟ **كل ما يقف عليه، ولا شيء غيره.** آخر سطر في المثال.\n\nواجعل الخطوة بحجم معقول: لها ناتج يمكنك أن تنظر إليه، وتعيدها وحدها دون ضرر. دالة من سطرين ليست خطوة، و«كل العمل» ليست خطوة.',
        'A file with ten steps from top to bottom hides a question: **what stands on what?** Write down only that, and the order comes out by itself. This is called a **DAG**: a graph whose arrows go one way, without circles.\n\nPython has a ready tool for it: `graphlib.TopologicalSorter`. You give it `step: {what comes before}`, and it gives you:\n\n- **A right order**, with `static_order()`.\n- **What can run together now**, with `get_ready()`: the orders, the customers and the exchange rates do not wait for each other.\n- **A `CycleError`** if you wrote a circle, where each waits for the other for ever. You learn that at the start, and not at three in the morning.\n\nThe graph also answers the question of the morning: I have repaired the table of customers, so what do I run again? **All that stands on it, and nothing else.** That is the last line of the example.\n\nGive a step a reasonable size: it has a result that you can look at, and you can run it again by itself without harm. A function of two lines is not a step, and “all of the work” is not a step.'),
      `from graphlib import CycleError, TopologicalSorter

# step: what has to be finished before it
STEPS = {
    "orders": set(), "customers": set(), "rates": set(),
    "clean_orders": {"orders", "rates"}, "clean_customers": {"customers"},
    "daily": {"clean_orders", "clean_customers"}, "monthly": {"daily"}, "send_report": {"daily", "monthly"},
}
print("one after the other:", *TopologicalSorter(STEPS).static_order())

graph = TopologicalSorter(STEPS)
graph.prepare()
while graph.is_active():
    ready = graph.get_ready()                # all of these can run at the same time
    print("together:", *sorted(ready))
    graph.done(*ready)

try:
    TopologicalSorter(STEPS | {"rates": {"monthly"}}).prepare()
except CycleError as error:
    print("impossible:", " -> ".join(error.args[1]))


def needs(step):
    """Everything that a step stands on. If you repair one of these, this step has to run again."""
    return {step}.union(*(needs(other) for other in STEPS[step]))


print("to run again after 'customers':", *[s for s in TopologicalSorter(STEPS).static_order() if "customers" in needs(s)])`,
      B('وضع كل خطوة في سطر `cron` بفاصل عشر دقائق: الأولى 2:00، والثانية 2:10. ذات ليلة أخذت الأولى 14 دقيقة، فعملت الثانية على بيانات أمس. الوقت ليس اعتماداً.', 'They gave each step a line in `cron`, ten minutes apart: the first at 2:00, and the second at 2:10. One night the first took 14 minutes, and the second worked on the data of yesterday. A time is not a dependency.'), { run: 1 }),
    L(B('فشل واحد لا يوقف الجميع', 'One failure does not stop everybody'),
      B('فشلت خطوة العملاء. ماذا تفعل بالباقي؟ ثلاث قواعد:\n\n1. **ما يقف عليها يُتخطى**، ويُكتب السبب: `skipped, because of customers`. لا تشغّله على بيانات قديمة.\n2. **ما لا يقف عليها يكمل.** تقرير المبيعات اليومي لا يحتاج إلى العملاء، فلماذا يتأخر؟\n3. **والأمر كله ينتهي برمز 1**، فيعرف الجدول أن شيئاً لم يتم.\n\nوقبل أن تقول «فشلت»: هل تنفع محاولة ثانية؟ هنا نوعان من الأخطاء:\n\n- **عابر:** شبكة، أو 503، أو قفل. أعد، مع انتظار يتضاعف.\n- **دائم:** عمود ناقص، أو مفتاح خطأ، أو خطأ في الكود. الإعادة تعطي الخطأ نفسه، وتضيع ساعة، وقد تُغضب الخدمة.\n\nلذلك للعابر صنف خاص به: `Passing`. الخطوة هي التي تعرف وتقول. وكل ما عداه لا يُعاد.\n\nوالإعادة تفترض أن **الخطوة آمنة مرتين**. فالمحاولة الأولى ربما كتبت نصف العمل قبل أن تفشل. هذا درس اليوم الأول، وهنا تحتاج إليه كل ليلة.',
        'The step of the customers has failed. What do you do with the rest? Three rules:\n\n1. **What stands on it is skipped**, and the reason is written down: `skipped, because of customers`. Do not run it on old data.\n2. **What does not stand on it goes on.** The daily sales report does not need the customers, so why should it be late?\n3. **The command as a whole ends with a 1**, so that the schedule knows that something was not done.\n\nBefore you say “failed”: would a second try help? There are two kinds of errors here:\n\n- **Passing:** the network, a 503, a lock. Try again, with a wait that doubles.\n- **Permanent:** a missing column, a wrong key, a mistake in the code. Another try gives the same error, wastes an hour, and may annoy the service.\n\nSo the passing ones have a class of their own: `Passing`. It is the step that knows, and says so. All others get no second try.\n\nTrying again takes for granted that **the step is safe to do twice**. The first try may have written half of its work before it failed. That was the lesson of day one, and here you need it every night.'),
      `import time
from graphlib import TopologicalSorter


class Passing(Exception):
    """It may work in a minute: the network, a 503, a lock."""


def attempt(step, tries=3, wait=0.01):
    for n in range(1, tries + 1):
        try:
            return step()
        except Passing:
            if n == tries:
                raise
            time.sleep(wait * 2 ** n)


def run(steps):
    """steps: name -> (what comes before, function). One failure stops only what stands on it."""
    result = {}
    for name in TopologicalSorter({name: before for name, (before, _) in steps.items()}).static_order():
        before, step = steps[name]
        broken = [other for other in before if result[other] != "done"]
        if broken:
            result[name] = f"skipped, because of {', '.join(sorted(broken))}"
            continue
        try:
            attempt(step)
            result[name] = "done"
        except Exception as error:
            result[name] = f"failed: {type(error).__name__}: {error}"
    return result


calls = {"orders": 0, "customers": 0}


def orders():
    calls["orders"] += 1
    if calls["orders"] < 3:
        raise Passing("503")


def customers():
    calls["customers"] += 1
    raise KeyError("city")                   # a mistake in the data: a second try gives the same


STEPS = {"orders": (set(), orders), "customers": (set(), customers), "daily": ({"orders"}, lambda: None),
         "by_city": ({"orders", "customers"}, lambda: None), "report": ({"by_city"}, lambda: None)}
result = run(STEPS)
for name, state in result.items():
    print(f"{name:10}", state)
print("calls:", calls, " exit code:", int(any(state != "done" for state in result.values())))`,
      B('أعاد كل خطأ عشر مرات، بينها خمس دقائق. كلمة المرور انتهت، فعرف ذلك بعد 50 دقيقة بدل ثانية، والخدمة أغلقت الحساب بعد عشر محاولات خاطئة.', 'They tried each error ten times, five minutes apart. The password had expired, and they learned it after 50 minutes in place of one second. The service closed the account after ten wrong tries.'), { run: 1 }),
    L(B('ذاكرة: ما الذي تم؟', 'A memory: what is done?'),
      B('فشل الخط في الخطوة السابعة من عشر. في الصباح أصلحت السبب، وتريد أن **تكمل**، لا أن تبدأ من جديد ثلاث ساعات.\n\nجدول صغير يكفي: اليوم، والخطوة، والحالة، وعدد المحاولات، والخطأ. قبل كل خطوة `running`، وبعدها `done` أو `failed`. والتشغيل التالي يتخطى ما تم.\n\nثلاث نقاط دقيقة:\n\n- **اكتب `done` بعد أن يُحفظ العمل**، لا قبله. وإن أمكن ففي المعاملة نفسها.\n- **`running` قديمة** تعني أن البرنامج مات قبل أن يقول شيئاً (انقطعت الكهرباء). ما دام القفل يضمن أنه لا تشغيل آخر الآن، فأعدها.\n- **الإعادة من خطوة تعيد ما بعدها.** أصلحت قاعدة في `clean`؟ إذن `ready` قديم أيضاً، ولو كُتب بجانبه `done`. لهذا `again_from`.\n\nوانظر إلى `tries`: خطوة تنجح دائماً من المحاولة الثالثة ليست «ناجحة». هي تخبرك أن شيئاً سينكسر قريباً.\n\nوهذا الجدول نفسه يصير غداً مصدر المراقبة.',
        'The pipeline failed at step seven of ten. In the morning you put the cause right, and want to **go on**, and not to begin again for three hours.\n\nA small table is enough: the day, the step, the state, how many tries, and the error. Before each step it says `running`, and after it `done` or `failed`. The next run passes over what is done.\n\nThree fine points:\n\n- **Write `done` after the work is saved**, and not before. If you can, do it in the same transaction.\n- **An old `running`** means that the program died before it could say anything, as when the power went. As long as a lock makes sure that no other run is at work, do it again.\n- **Running a step again means running what comes after it, too.** Have you put a rule in `clean` right? Then `ready` is old as well, even if it says `done`. That is what `again_from` is for.\n\nAnd look at the `tries`: a step that always works on the third try is not “working”. It is telling you that something will break soon.\n\nThis same table becomes the source of your monitoring tomorrow.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("""create table steps (day text, step text, state text not null check (state in ('running', 'done', 'failed')),
              tries integer not null default 1, error text, primary key (day, step))""")
START = """insert into steps (day, step, state) values (?, ?, 'running')
           on conflict (day, step) do update set state = 'running', tries = tries + 1, error = null"""


def run(day, steps, again_from=None):
    """Steps in their right order. What is done stays done, unless you ask for one step again: then all that comes after it runs, too."""
    names = [name for name, _ in steps]
    done = {step for (step,) in db.execute("select step from steps where day = ? and state = 'done'", (day,))}
    if again_from:
        done -= set(names[names.index(again_from):])
    for name, step in steps:
        if name in done:
            print("   ", name, "is done already")
            continue
        with db:
            db.execute(START, (day, name))
        try:
            step(day)
        except Exception as error:
            with db:
                db.execute("update steps set state = 'failed', error = ? where day = ? and step = ?", (repr(error), day, name))
            print("   ", name, "failed:", error)
            return False
        with db:
            db.execute("update steps set state = 'done' where day = ? and step = ?", (day, name))
        print("   ", name, "ran")
    return True


disk = ["full"]


def clean(day):
    if disk:
        raise OSError(f"the disk is {disk.pop()}")


STEPS = [("extract", lambda day: None), ("clean", clean), ("ready", lambda day: None)]
print("night  ", run("2026-06-01", STEPS))
print("morning", run("2026-06-01", STEPS))
print("a rule was put right", run("2026-06-01", STEPS, again_from="clean"))
print(db.execute("select step, state, tries from steps").fetchall())`,
      B('كتب ملفاً فارغاً `done.txt` لكل خطوة. ثم أصلح خطأ في الأولى ونسي حذف ملفات الباقي. عملت الأولى وحدها، وبقي التقرير خطأ، والكل أخضر.', 'They wrote an empty file `done.txt` for each step. Then they repaired a mistake in the first, and forgot to delete the files of the others. Only the first ran, the report was still wrong, and everything was green.'), { run: 1 }),
    L(B('الأيام الفائتة تلحق وحدها', 'Missed days catch up by themselves'),
      B('الخادم كان متوقفاً يومين. الخط الذي يحمّل «أمس» يعمل الليلة بنجاح، ويبقى يومان فارغين إلى أن يلاحظ أحد.\n\nلا تسأل «ما أمس؟»، بل اسأل: **ما الأيام التي لم تتم؟** من أول يوم حتى أمس، ناقص ما في جدول الحالات. في الليلة العادية الجواب يوم واحد. وبعد انقطاع: ثلاثة. **الكود نفسه للحالتين**، ولا يحتاج أحد أن يتذكر.\n\nوضوابط:\n\n- **الأقدم أولاً**، فتاريخ الأسعار يُبنى بالترتيب.\n- **عدد محدود كل ليلة**: لا تطلب سنة كاملة من المتجر في ليلة واحدة. في المثال ثلاثة.\n- **يوم فاسد لا يوقف ما بعده**، إلا إن كانت الأيام تعتمد على بعضها.\n\nوسؤال أخير: **هل اكتمل اليوم عند المصدر؟** فرع أرسل ملفه، وآخر لم يرسل. تحميلك ناجح، والبيانات ناقصة. قارن العدد بالمعتاد: قليل جداً؟ انتظر وجرّب بعد ساعة. وبعد السادسة صباحاً حمّل ما عندك **وأخبر أحداً**. الانتظار إلى الأبد خطأ مثل عدم الانتظار.',
        'The server was off for two days. A pipeline that loads “yesterday” runs well tonight, and two days stay empty until somebody notices.\n\nDo not ask “what is yesterday?”, but: **which days are not done?** From the first day until yesterday, less those in the table of states. On a normal night the answer is one day, and after a break it is three. **It is the same code for both**, and nobody has to remember.\n\nSome limits:\n\n- **The oldest first**, as the history of the prices is built in order.\n- **Only so many each night**: do not ask the shop for a whole year in one night. In the example it is three.\n- **A bad day does not stop those after it**, unless the days stand on each other.\n\nAnd a last question: **is the day complete at the source?** One shop has sent its file, and another has not. Your load works, and the data is not complete. Compare the number with the usual one: is it far too small? Wait, and try again in an hour. After six in the morning, load what you have **and tell somebody**. Waiting for ever is a mistake, just like not waiting.'),
      `from datetime import date, timedelta

DONE = {date(2026, 6, n) for n in (1, 2, 4, 5)}                     # from the table of runs


def missing(done, first, yesterday, most=3):
    """The days that are not done, the oldest first, and only a few at a time."""
    days = (first + timedelta(days=n) for n in range((yesterday - first).days + 1))
    return [day for day in days if day not in done][:most]


def complete(day, count, usual, now_hour):
    """Is the day at the source finished? Or do we wait a little longer?"""
    if count >= usual / 2:
        return "go"
    return "wait" if now_hour < 6 else "go, and tell somebody"


done = set(DONE)
for night in (9, 10):
    yesterday = date(2026, 6, night)
    todo = missing(done, date(2026, 6, 1), yesterday)
    print(f"night after {yesterday:%d %b}: load", [f"{day:%d}" for day in todo])
    done |= set(todo)
print("left:", missing(done, date(2026, 6, 1), date(2026, 6, 10)))
print(complete(date(2026, 6, 10), 12, 400, 2), "|", complete(date(2026, 6, 10), 390, 400, 3), "|", complete(date(2026, 6, 10), 12, 400, 6))`,
      B('اعتمد على إعدادات `cron` ليعوّض الفائت. الجهاز كان مغلقاً ثلاثة أيام، فعمل مرة واحدة بعد التشغيل، وحمّل يوماً واحداً. لا أحد يعوّض الأيام إلا جدول يعرف ما تم.', 'They relied on the settings of the schedule to make up for what was missed. The machine had been off for three days, so it ran once after the start, and loaded one day. Only a table that knows what is done makes up for days.'), { run: 1 }),
    L(B('متى تحتاج إلى أداة كبيرة؟', 'When do you need a large tool?'),
      B('كتبت الآن قلب الأدوات المشهورة: شبكة، وإعادة، وذاكرة، ولحاق. وانظر إلى المثال: مزخرف من عشرة أسطر يعطيك شكلها. فمتى تركّب واحدة؟\n\n| | يكفيك `cron` وكودك | أداة مثل Airflow وPrefect وDagster |\n|---|---|---|\n| الخطوط | واحد إلى خمسة | عشرات، ويعتمد بعضها على بعض |\n| من يعمل عليها | أنت | فريق، وغير المبرمج يريد أن يرى |\n| الإعادة | أمر في الطرفية | زر في صفحة، وتاريخ كل تشغيل |\n| الثمن | لا شيء جديد | خادم وقاعدة وتحديثات تحتاج إلى من يرعاها |\n\nنصيحة: ابدأ بـ `cron` وجدول الحالات. **إن كانت خطواتك دوال تأخذ اليوم، وآمنة مرتين، فالانتقال لاحقاً تغليف، لا كتابة من جديد.** والعكس صحيح: خط سيئ داخل Airflow يبقى سيئاً.\n\nوn8n الذي تعرفه يصلح للخطوط القصيرة بين الخدمات. أما ملايين الصفوف فمكانها القاعدة، وبايثون ينادي.\n\nوالمثال يجيب سؤالاً آخر: **أيها أسرّع؟** العمل كله 31 دقيقة، ومعاً 28. وما يحدد النهاية طريق واحد: `orders -> clean_orders -> daily -> send_report`. لو جعلت العملاء ثانية واحدة فلن يتقدم التقرير دقيقة.',
        'You have now written the heart of the well-known tools: a graph, second tries, a memory, and catching up. Look at the example: a decorator of ten lines gives you the look of them. So when do you install one?\n\n| | `cron` and your code are enough | A tool like Airflow, Prefect or Dagster |\n|---|---|---|\n| Pipelines | One to five | Dozens, which stand on each other |\n| Who works on them | You | A team, and people who do not program want to see |\n| Running again | A command in the terminal | A button on a page, with a history of each run |\n| The price | Nothing new | A server, a database and updates that somebody has to look after |\n\nMy advice: begin with `cron` and a table of states. **If your steps are functions that take the day, and are safe to do twice, then moving later means wrapping them, and not writing them again.** The reverse is true, too: a bad pipeline inside Airflow is still a bad one.\n\nn8n, which you know, is good for short pipelines between services. Millions of rows belong in the database, with Python calling it.\n\nThe example answers another question: **which step should I make faster?** All of the work is 31 minutes, and side by side it is 28. The end is decided by one path: `orders -> clean_orders -> daily -> send_report`. If the customers took a single second, the report would not come a minute earlier.'),
      `from graphlib import TopologicalSorter

STEPS, MINUTES = {}, {}


def step(*after, minutes=1):
    """What large tools give you, in ten lines: a function becomes a step, and says what it stands on."""
    def keep(function):
        STEPS[function.__name__] = {other.__name__ for other in after}
        MINUTES[function.__name__] = minutes
        return function
    return keep


@step(minutes=20)
def orders(): ...


@step(minutes=3)
def customers(): ...


@step(orders, minutes=5)
def clean_orders(): ...


@step(clean_orders, customers, minutes=2)
def daily(): ...


@step(daily, minutes=1)
def send_report(): ...


end, slowest = {}, {}
for name in TopologicalSorter(STEPS).static_order():
    last = max(STEPS[name], key=end.get, default=None)               # the one that keeps us waiting
    slowest[name], end[name] = last, end.get(last, 0) + MINUTES[name]
print("one after the other:", sum(MINUTES.values()), "minutes. Side by side:", max(end.values()))

path, name = [], max(end, key=end.get)
while name:
    path.append(name)
    name = slowest[name]
print("what decides the end:", " -> ".join(reversed(path)))`,
      B('ركّب Airflow لخط واحد من ثلاث خطوات. صار يقضي في رعاية الأداة وقتاً أكثر من الخط، وحين تعطلت هي لم يصل التقرير.', 'They installed Airflow for one pipeline of three steps. They came to spend more time on looking after the tool than on the pipeline, and when the tool broke, the report did not come.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول أضف خطوة `stock` لا تعتمد على شيء، يحتاج إليها `daily`.', 'In the first example, add a step `stock` that stands on nothing, and that `daily` needs.', 'تظهر في أول مجموعة، ولم تفكر في مكانها. هذا ما كسبته من كتابة الاعتماد فقط.', 'It shows up in the first group, and you did not think about its place. That is what you gain by writing only what stands on what.'),
    P('اكتب في الشبكة اسماً خطأ: `"daily": {"clean_order", ...}`.', 'Write a wrong name in the graph: `"daily": {"clean_order", ...}`.', 'لا خطأ! تصير خطوة جديدة بلا دالة، و`daily` لا تنتظر `clean_orders`. لذلك يفحص «كود جاهز» الأسماء المجهولة.', 'There is no error! It becomes a new step without a function, and `daily` does not wait for `clean_orders`. That is why the ready code looks for unknown names.'),
    P('في المثال الثاني اجعل `customers` ترفع `Passing` بدل `KeyError`.', 'In the second example, let `customers` raise a `Passing` in place of the `KeyError`.', 'ثلاث نداءات بدل واحد، ثم الفشل نفسه. الإعادة لا تصلح ما لا يتغير.', 'Three calls in place of one, and then the same failure. Another try does not repair what does not change.'),
    P('في المثال الثالث اجعل البرنامج يموت داخل خطوة: ارفع `KeyboardInterrupt` بدل `OSError`.', 'In the third example, let the program die inside a step: raise a `KeyboardInterrupt` in place of the `OSError`.', 'تبقى الحالة `running`، لأن `except Exception` لا تمسكها. والتشغيل التالي يعيدها، وهذا هو المطلوب.', 'The state stays `running`, as an `except Exception` does not catch it. The next run does it again, which is what you want.'),
    P('في المثال الرابع احذف `[:most]`، وابدأ من `date(2025, 1, 1)`.', 'In the fourth example, take out the `[:most]`, and begin at `date(2025, 1, 1)`.', 'أكثر من 500 يوم في ليلة واحدة. الحد يحمي المصدر، ويحمي صباحك.', 'More than 500 days in a single night. The limit protects the source, and your morning.'),
    P('ارسم خطاً من عملك على ورقة: دائرة لكل خطوة، وسهم لكل اعتماد. ثم اكتب الدقائق.', 'Draw a pipeline from your own work on paper: a circle for each step, and an arrow for what it stands on. Then write the minutes.', 'ستجد غالباً خطوتين تنتظران بلا سبب، وخطوة واحدة تأكل معظم الوقت.', 'You will probably find two steps that wait for no reason, and one that eats most of the time.')
  ],
  drills: [
    D(B('اكتب `waves(steps)`: قاموس `خطوة: مجموعة ما قبلها` إلى قائمة مجموعات تعمل معاً، كل مجموعة قائمة مرتبة. اسم مجهول في الاعتماد: `ValueError` فيه الاسم. ودائرة: `ValueError` أيضاً. ولا تغيّر القاموس.', 'Write `waves(steps)`: from a dictionary `step: set of what comes before` to a list of groups that run together, each a sorted list. An unknown name in what comes before is a `ValueError` with the name. A circle is a `ValueError`, too. Do not change the dictionary.'),
      `from graphlib import TopologicalSorter

def waves(steps):
    return [[name] for name in TopologicalSorter(steps).static_order()]`,
      { test: `steps = {"report": {"daily"}, "daily": {"orders", "customers"}, "orders": set(), "customers": set(), "mail": {"orders"}}
copy = {k: set(v) for k, v in steps.items()}
assert waves(steps) == [["customers", "orders"], ["daily", "mail"], ["report"]], waves(steps)
assert steps == copy and waves({}) == [] and waves({"a": set()}) == [["a"]]
for bad, word in (({"a": {"b"}}, "b"), ({"a": {"b"}, "b": {"a"}}, ""), ({"a": {"a"}}, ""), ({"x": set(), "y": {"x", "zz"}}, "zz")):
    try:
        got = waves(bad)
    except ValueError as error:
        assert word in str(error), (bad, error)
    else:
        raise AssertionError((bad, got))` },
      [B('`prepare()`، ثم حلقة `while graph.is_active()` فيها `get_ready()` و`done(*...)`.', 'A `prepare()`, and then a loop `while graph.is_active()` with `get_ready()` and `done(*...)`.'), B('`CycleError` هي نوع من `ValueError`، فاتركها تخرج.', 'A `CycleError` is a kind of `ValueError`, so let it leave.')],
      `from graphlib import TopologicalSorter

def waves(steps):
    unknown = {other for before in steps.values() for other in before} - steps.keys()
    if unknown:
        raise ValueError(f"unknown steps: {sorted(unknown)}")
    graph = TopologicalSorter(steps)
    graph.prepare()
    result = []
    while graph.is_active():
        ready = graph.get_ready()
        result.append(sorted(ready))
        graph.done(*ready)
    return result`),
    D(B('اكتب `run(steps)`: ‏`steps` قاموس `اسم: (مجموعة ما قبلها، دالة)`، وترتيبه في القاموس عشوائي. شغّل كل خطوة بعد ما قبلها. أعد قاموس `اسم: "done"` أو `"failed"` أو `"skipped"`. الفشل يوقف ما يقف عليه، قريباً أو بعيداً، والباقي يكمل. أمسك `Exception` فقط.', 'Write `run(steps)`: `steps` is a dictionary `name: (set of what comes before, function)`, in any order. Run each step after what comes before it. Return a dictionary `name: "done"`, `"failed"` or `"skipped"`. A failure stops what stands on it, near or far, and the rest goes on. Catch only `Exception`.'),
      `def run(steps):
    result = {}
    for name, (before, function) in steps.items():
        function()
        result[name] = "done"
    return result`,
      { test: `log = []
def ok(name): return lambda: log.append(name)
def bad(name):
    def f():
        log.append(name)
        raise KeyError(name)
    return f
steps = {"report": ({"by_city"}, ok("report")), "by_city": ({"orders", "customers"}, ok("by_city")), "daily": ({"orders"}, ok("daily")),
         "customers": (set(), bad("customers")), "orders": (set(), ok("orders")), "mail": ({"daily"}, ok("mail"))}
got = run(steps)
assert got == {"orders": "done", "customers": "failed", "daily": "done", "mail": "done", "by_city": "skipped", "report": "skipped"}, got
assert sorted(log) == ["customers", "daily", "mail", "orders"] and log.index("orders") < log.index("daily") < log.index("mail"), log
assert run({}) == {}
def stop(): raise KeyboardInterrupt
try:
    run({"a": (set(), stop)})
except KeyboardInterrupt:
    pass
else:
    raise AssertionError("Ctrl+C has to stop everything")` },
      [B('`TopologicalSorter({name: before for name, (before, _) in steps.items()}).static_order()`.', '`TopologicalSorter({name: before for name, (before, _) in steps.items()}).static_order()`.'), B('خطوة تُتخطى إن كان أي شيء قبلها ليس `"done"`، فينتقل التخطي وحده إلى البعيد.', 'A step is skipped if anything before it is not `"done"`, and so the skipping travels by itself.')],
      `from graphlib import TopologicalSorter

def run(steps):
    result = {}
    for name in TopologicalSorter({name: before for name, (before, _) in steps.items()}).static_order():
        before, function = steps[name]
        if any(result[other] != "done" for other in before):
            result[name] = "skipped"
            continue
        try:
            function()
            result[name] = "done"
        except Exception:
            result[name] = "failed"
    return result`),
    D(B('اكتب `again(steps, changed)`: الخطوات التي يجب إعادتها إن تغيّرت الخطوات في `changed`، بترتيب صحيح للتشغيل (والمتساوية أبجدياً غير مطلوب). `steps` قاموس `خطوة: مجموعة ما قبلها`. اسم مجهول في `changed`: `KeyError`.', 'Write `again(steps, changed)`: the steps that have to run again if the steps in `changed` did change, in an order that is right for running. `steps` is a dictionary `step: set of what comes before`. An unknown name in `changed` is a `KeyError`.'),
      `def again(steps, changed):
    return [name for name, before in steps.items() if before & set(changed)]`,
      { test: `steps = {"mail": {"report"}, "report": {"daily", "monthly"}, "monthly": {"daily"}, "daily": {"orders", "rates"}, "by_city": {"orders", "customers"},
         "orders": set(), "customers": set(), "rates": set()}
def check(changed, expected):
    got = list(again(steps, changed))
    assert sorted(got) == sorted(expected), (changed, got)
    for i, name in enumerate(got):
        late = steps[name] & set(got[i:])
        assert not late, (name, "stands on", late, "and runs before it", got)
check(["customers"], ["customers", "by_city"])
check(["rates"], ["rates", "daily", "monthly", "report", "mail"])
check(["mail"], ["mail"])
check(["monthly", "customers"], ["monthly", "report", "mail", "customers", "by_city"])
check([], [])
try:
    again(steps, ["custmers"])
except KeyError:
    pass
else:
    raise AssertionError("a wrong name must not mean: nothing to do")` },
      [B('مر على `static_order()`، واحتفظ بمجموعة ما سيُعاد: خطوة تدخلها إن كانت في `changed`، أو إن كان شيء قبلها فيها.', 'Go through the `static_order()`, and keep a set of what runs again: a step joins it if it is in `changed`, or if anything before it is in the set.')],
      `from graphlib import TopologicalSorter

def again(steps, changed):
    for name in changed:
        steps[name]
    result = []
    for name in TopologicalSorter(steps).static_order():
        if name in changed or steps[name] & set(result):
            result.append(name)
    return result`),
    D(B('اكتب `plan(first, yesterday, state, most=5, tries=3)`: ‏`state` قاموس `يوم: (الحالة، المحاولات)`. أعد `(ما يُحمّل الليلة، ما يحتاج إلى إنسان)`. يُحمّل كل يوم من `first` إلى `yesterday` ليس `"done"`، الأقدم أولاً، وبحد `most`. واليوم الذي فشل `tries` مرات أو أكثر لا يُحمّل، بل يذهب إلى القائمة الثانية، ولا يأخذ مكاناً من الحد.', 'Write `plan(first, yesterday, state, most=5, tries=3)`: `state` is a dictionary `day: (state, tries)`. Return `(what to load tonight, what needs a person)`. Load each day from `first` to `yesterday` that is not `"done"`, the oldest first, and at most `most` of them. A day that has failed `tries` times or more is not loaded, but goes into the second list, and takes no place of the limit.'),
      `from datetime import date, timedelta

def plan(first, yesterday, state, most=5, tries=3):
    return [yesterday], []`,
      { test: `def d(n): return date(2026, 6, n)
assert plan(d(1), d(4), {d(1): ("done", 1), d(2): ("done", 2), d(3): ("done", 1)}) == ([d(4)], []), "a normal night"
state = {d(1): ("done", 1), d(2): ("failed", 3), d(3): ("failed", 1), d(5): ("running", 1), d(6): ("done", 9), d(7): ("failed", 4)}
assert plan(d(1), d(12), state) == ([d(3), d(4), d(5), d(8), d(9)], [d(2), d(7)]), plan(d(1), d(12), state)
assert plan(d(1), d(12), state, most=1) == ([d(3)], [d(2), d(7)])
assert plan(d(5), d(4), {}) == ([], []), "nothing to do yet"
assert plan(date(2026, 2, 27), date(2026, 3, 2), {}) == ([date(2026, 2, 27), date(2026, 2, 28), date(2026, 3, 1), date(2026, 3, 2)], [])
assert plan(d(1), d(1), {d(1): ("running", 5)}) == ([d(1)], []), "only a failure counts, and not a run that was cut off"` },
      [B('`state.get(day, ("new", 0))`، ثم ثلاث حالات: تم، أو فشل كثيراً، أو يُحمّل.', '`state.get(day, ("new", 0))`, and then three cases: done, failed too often, or to be loaded.')],
      `from datetime import date, timedelta

def plan(first, yesterday, state, most=5, tries=3):
    load, person = [], []
    for n in range((yesterday - first).days + 1):
        day = first + timedelta(days=n)
        kind, count = state.get(day, ("new", 0))
        if kind == "done":
            continue
        if kind == "failed" and count >= tries:
            person.append(day)
        else:
            load.append(day)
    return load[:most], person`),
    D(B('اكتب `slowest_path(steps)`: ‏`steps` قاموس `خطوة: (مجموعة ما قبلها، دقائق)`. كل ما يمكن أن يعمل معاً يعمل معاً. أعد `(دقائق النهاية، قائمة الطريق الذي يحددها من أوله إلى آخره)`. قاموس فارغ: `(0, [])`.', 'Write `slowest_path(steps)`: `steps` is a dictionary `step: (set of what comes before, minutes)`. All that can run together does. Return `(the minute of the end, the path that decides it, from its start to its end)`. For an empty dictionary it is `(0, [])`.'),
      `def slowest_path(steps):
    return sum(minutes for _, minutes in steps.values()), list(steps)`,
      { test: `steps = {"send": ({"daily"}, 1), "daily": ({"clean", "customers"}, 2), "clean": ({"orders"}, 5), "orders": (set(), 20), "customers": (set(), 3)}
assert slowest_path(steps) == (28, ["orders", "clean", "daily", "send"]), slowest_path(steps)
steps["customers"] = (set(), 40)
assert slowest_path(steps) == (43, ["customers", "daily", "send"]), slowest_path(steps)
steps["archive"] = ({"orders"}, 60)
assert slowest_path(steps) == (80, ["orders", "archive"]), ("the end is the last step to finish, wherever it is", slowest_path(steps))
assert slowest_path({}) == (0, []) and slowest_path({"a": (set(), 7)}) == (7, ["a"])` },
      [B('لكل خطوة نهاية: دقائقها + أكبر نهاية فيما قبلها. واحفظ من كان صاحب الأكبر.', 'Each step has an end: its minutes plus the largest end of what comes before. Keep who had that largest one.'), B('`max(before, key=end.get, default=None)`.', '`max(before, key=end.get, default=None)`.')],
      `from graphlib import TopologicalSorter

def slowest_path(steps):
    if not steps:
        return 0, []
    end, previous = {}, {}
    for name in TopologicalSorter({n: before for n, (before, _) in steps.items()}).static_order():
        before, minutes = steps[name]
        previous[name] = max(before, key=end.get, default=None)
        end[name] = end.get(previous[name], 0) + minutes
    name = max(end, key=end.get)
    total, path = end[name], []
    while name is not None:
        path.append(name)
        name = previous[name]
    return total, path[::-1]`)
  ],
  code: [
    C(B('`flow.py`: خطوات اليوم بترتيبها، معاً حيث يمكن، وذاكرتها في PostgreSQL', '`flow.py`: the steps of a day in order, side by side where it can, with a memory in PostgreSQL'), `"""flow.py: runs the steps of a day in their right order, side by side where it can, and remembers in PostgreSQL what is done."""
import logging
import time
from collections.abc import Callable
from concurrent.futures import FIRST_COMPLETED, ThreadPoolExecutor, wait
from datetime import date
from graphlib import TopologicalSorter

import psycopg

log = logging.getLogger("flow")
Steps = dict[str, tuple[set[str], Callable[[date], None]]]            # name -> (what comes before, function)

SETUP = """
    create table if not exists steps (day date, step text, state text not null check (state in ('running', 'done', 'failed', 'skipped')),
        tries int not null default 0, error text, started timestamptz, ended timestamptz, primary key (day, step))"""
NOTE = """
    insert into steps (day, step, state, tries, error, started, ended)
    values (%(day)s, %(step)s, %(state)s, (%(state)s = 'running')::int, %(error)s, now(), case when %(state)s <> 'running' then now() end)
    on conflict (day, step) do update set state = excluded.state, error = excluded.error, ended = excluded.ended,
        started = case when excluded.state = 'running' then now() else steps.started end,
        tries = steps.tries + (excluded.state = 'running')::int"""


class Passing(Exception):
    """Raise this for what may work in a minute: a timeout, a 503, a lock. All other errors get no second try."""


def attempt(function, day: date, tries: int, pause: float) -> None:
    for n in range(1, tries + 1):
        try:
            return function(day)
        except Passing as error:
            if n == tries:
                raise
            log.warning("try %s of %s: %s", n, tries, error)
            time.sleep(pause * 2 ** (n - 1))


def run(url: str, day: date, steps: Steps, workers: int = 4, tries: int = 3, pause: float = 30) -> dict[str, str]:
    """Gives the state of each step. Only this thread writes the notes; the steps open connections of their own."""
    graph = TopologicalSorter({name: before for name, (before, _) in steps.items()})
    graph.prepare()                                                   # a circle, or an unknown name below, ends here
    if unknown := {b for before, _ in steps.values() for b in before} - steps.keys():
        raise ValueError(f"unknown steps: {sorted(unknown)}")
    with psycopg.connect(url, autocommit=True) as conn, ThreadPoolExecutor(workers) as pool:
        def note(step: str, new: str, error: str | None = None) -> None:
            state[step] = new
            conn.execute(NOTE, {"day": day, "step": step, "state": new, "error": error})
            log.info("%s %s: %s %s", day, step, new, error or "")

        state = {step: "done" for (step,) in conn.execute("select step from steps where day = %s and state = 'done'", (day,)) if step in steps}
        running = {}
        while graph.is_active():
            for step in graph.get_ready():
                before, function = steps[step]
                if step in state:
                    graph.done(step)
                elif broken := sorted(b for b in before if state[b] != "done"):
                    note(step, "skipped", f"because of {', '.join(broken)}")
                    graph.done(step)
                else:
                    note(step, "running")
                    running[pool.submit(attempt, function, day, tries, pause)] = step
            for future in wait(running, return_when=FIRST_COMPLETED).done if running else ():
                step, error = running.pop(future), future.exception()
                note(step, "failed" if error else "done", repr(error) if error else None)
                graph.done(step)
    return state


def again_from(conn: psycopg.Connection, day: date, steps: Steps, step: str) -> None:
    """Forgets a step and all that stands on it, so that the next run does them again."""
    names, more = {step}, True
    while more:
        more = {name for name, (before, _) in steps.items() if before & names} - names
        names |= more
    conn.execute("delete from steps where day = %s and step = any(%s)", (day, sorted(names)))`, { show: 1 }),
    C(B('`catchup.py`: أمر الجدول، يحمّل كل يوم ناقص', '`catchup.py`: the command for the schedule, which loads each missing day'), `"""catchup.py: the command for the schedule. It loads all days that are missing, one run at a time, and ends with 1 if something is wrong."""
import logging
import os
import sys
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo

import psycopg

import flow
from steps import STEPS                                               # {"extract": (set(), extract), "clean": ({"extract"}, clean), ...}

FIRST = date(2026, 6, 1)
MOST = 7                                                              # days in one night; the rest comes tomorrow

MISSING = """
    select d::date from generate_series(%(first)s::date, %(last)s::date, interval '1 day') d
    where (select count(*) from steps where day = d::date and state = 'done' and step = any(%(names)s)) < cardinality(%(names)s)
    order by d limit %(most)s"""


def main(now: datetime | None = None) -> int:
    url = os.environ["DATABASE_URL"]
    yesterday = (now or datetime.now(ZoneInfo("Asia/Riyadh"))).date() - timedelta(days=1)
    with psycopg.connect(url, autocommit=True) as conn:
        if not conn.execute("select pg_try_advisory_lock(hashtext('night'))").fetchone()[0]:      # let go when this connection ends
            logging.warning("another run is still at work")
            return 1
        conn.execute(flow.SETUP)
        names = sorted(STEPS)
        days = [d for (d,) in conn.execute(MISSING, {"first": FIRST, "last": yesterday, "names": names, "most": MOST})]
        good = True
        for day in days:
            state = flow.run(url, day, STEPS)
            good = good and all(s == "done" for s in state.values())
        logging.info("%s days, %s", len(days), "all done" if good else "NOT all done")
    return 0 if good else 1


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    sys.exit(main())`, { show: 1 })
  ],
  words: [
    W('DAG', 'شبكة خطوات أسهمها في اتجاه واحد بلا دوائر', 'a graph of steps whose arrows go one way, without circles', 'The DAG has eight steps.'),
    W('workflow orchestration', 'تشغيل الخطوات بترتيبها وإعادة ما فشل منها', 'running steps in order, and repeating what failed', 'Airflow is a tool for workflow orchestration.'),
    W('cycle', 'دائرة: كل خطوة تنتظر الأخرى', 'a circle, where each step waits for another', 'There is a cycle between rates and monthly.'),
    W('backlog', 'ما تراكم ولم يُنجز بعد', 'the work that has piled up and is not done yet', 'The backlog of three days was loaded in one night.'),
    W('prerequisite', 'شيء يجب أن يتم قبل غيره', 'something that has to be done before another', 'The rates are a prerequisite of the clean orders.'),
    W('critical path', 'أطول طريق في الشبكة، وهو الذي يحدد النهاية', 'the longest way through the graph, which decides the end', 'The orders are on the critical path.')
  ],
  read: [
    R('graphlib', 'https://docs.python.org/3/library/graphlib.html', 'صفحة قصيرة، وفيها مثال العمل المتوازي بـ `get_ready` و`done`.', 'A short page, with the example of working side by side with `get_ready` and `done`.'),
    R('Apache Airflow: What is Airflow?', 'https://airflow.apache.org/docs/apache-airflow/stable/index.html', 'اقرأ خصوصاً «Why not Airflow»: متى لا تناسبك.', 'Read above all “Why not Airflow”: when it is not for you.')
  ],
  challenge: B('أضف إلى `flow.py` مهلة لكل خطوة، ثم صفحة نصية واحدة تطبع آخر سبعة أيام جدولاً: الأيام صفوف، والخطوات أعمدة، وفي كل خانة ✓ أو ✗ أو –. هذه أول صفحة ستفتحها كل صباح.',
    'Add a time limit for each step to `flow.py`, and then one page of text that prints the last seven days as a table: the days are the rows, the steps are the columns, and in each place there is a ✓, a ✗ or a –. It is the first page that you will open each morning.'),
  quiz: [
    Q(B('ماذا تكتب لـ `TopologicalSorter`؟', 'What do you write for a `TopologicalSorter`?'), [B('ما الذي يسبق كل خطوة', 'What comes before each step'), B('رقم كل خطوة في الترتيب', 'The place of each step in the order'), B('وقت بدء كل خطوة', 'The time at which each step begins'), B('ما الذي يلي كل خطوة', 'What comes after each step')], B('الترتيب ناتج، لا مدخل. تضيف خطوة، ولا تعيد ترقيم شيء.', 'The order comes out, and does not go in. You add a step, and number nothing again.')),
    Q(B('فشلت خطوة العملاء. ماذا يحدث لتقرير لا يحتاج إلى العملاء؟', 'The step of the customers has failed. What happens to a report that does not need them?'), [B('يعمل كالمعتاد', 'It runs as usual'), B('يُتخطى مع الباقي', 'It is skipped with the others'), B('يعمل ببيانات أمس', 'It runs with the data of yesterday'), B('ينتظر إصلاح العملاء', 'It waits until they are repaired')], B('الفشل يوقف ما يقف عليه فقط. لذلك كتبنا الاعتماد الحقيقي.', 'A failure stops only what stands on it. That is why we wrote down what really depends on what.')),
    Q(B('أي خطأ يستحق محاولة ثانية؟', 'Which error is worth a second try?'), [B('503 من المتجر', 'A 503 from the shop'), B('401: المفتاح مرفوض', 'A 401: the key is refused'), B('`KeyError: \'city\'`', '`KeyError: \'city\'`'), B('جدول غير موجود', 'A table that does not exist')], B('العابر يزول وحده. والباقي يعطي النتيجة نفسها كل مرة.', 'What is passing goes away by itself. The others give the same each time.')),
    Q(B('أصلحت قاعدة في `clean`، و`ready` مكتوب بجانبه `done`. ماذا تعيد؟', 'You put a rule in `clean` right, and `ready` says `done`. What do you run again?'), [B('`clean` وكل ما يقف عليه', '`clean`, and all that stands on it'), B('`clean` وحده', 'Only `clean`'), B('`ready` وحده', 'Only `ready`'), B('كل شيء من الاستخراج', 'Everything from the extracting on')], B('الناتج القديم بُني على القاعدة القديمة. والاستخراج لم يتغير، فالخام محفوظ.', 'The old result was built on the old rule. The extracting has not changed, as the raw data was kept.')),
    Q(B('الخادم كان متوقفاً ثلاثة أيام. أي سؤال يجعل الخط يلحق وحده؟', 'The server was off for three days. Which question makes the pipeline catch up by itself?'), [B('ما الأيام التي لم تتم؟', 'Which days are not done?'), B('ما تاريخ أمس؟', 'What is the date of yesterday?'), B('متى عمل الخادم آخر مرة؟', 'When was the server last on?'), B('كم يوماً نحمّل عادة؟', 'How many days do we usually load?')], B('في الليلة العادية الجواب يوم، وبعد الانقطاع أربعة، والكود واحد.', 'On a normal night the answer is one day, after the break it is four, and the code is the same.')),
    Q(B('عندك خطان من أربع خطوات، وتعمل وحدك. بماذا تبدأ؟', 'You have two pipelines of four steps, and work alone. What do you begin with?'), [B('`cron` وجدول حالات', '`cron` and a table of states'), B('Airflow على خادم خاص', 'Airflow on a server of its own'), B('سطر `cron` لكل خطوة بفاصل', 'A line of `cron` for each step, with gaps'), B('تشغيل يدوي كل صباح', 'Running it by hand each morning')], B('وخطوات تأخذ اليوم وآمنة مرتين تنتقل لاحقاً إلى أي أداة بسهولة.', 'And steps that take the day and are safe to do twice move easily to any tool later on.')),
    T(B('أكمل اسم الوحدة: ‏`from ____ import TopologicalSorter`', 'Complete the name of the module: `from ____ import TopologicalSorter`'), ['graphlib'], B('الوحدة في المكتبة القياسية نفسها، فلا تركّب شيئاً.', 'It is in the standard library, so there is nothing to install.')),
    T(B('ماذا يطبع هذا؟\n\n```\nfrom graphlib import TopologicalSorter\nprint(*TopologicalSorter({"c": {"b"}, "b": {"a"}}).static_order())\n```', 'What does this print?\n\n```\nfrom graphlib import TopologicalSorter\nprint(*TopologicalSorter({"c": {"b"}, "b": {"a"}}).static_order())\n```'), ['a b c'], B('كل خطوة تأتي بعد ما قبلها، وإن كُتبت في القاموس بالعكس.', 'Each step comes after what stands before it, even if they were written the other way round.'), null, 'from graphlib import TopologicalSorter\nprint(*TopologicalSorter({"c": {"b"}, "b": {"a"}}).static_order())'),
    O(B('رتّب ما تفعله الليلة لكل خطوة.', 'Put in order what happens for each step at night.'), [B('هل تم كل ما قبلها؟', 'Is all that comes before it done?'), B('أكتب أنها بدأت', 'Write that it has begun'), B('أشغّلها، وأعيد العابر', 'Run it, and repeat what is passing'), B('أكتب أنها تمت أو فشلت', 'Write that it is done, or has failed')], B('ومن مات بينهما تبقى حالته running، فيُعاد في التشغيل التالي.', 'A step that dies in between stays at running, and is done again by the next run.'))
  ]
};
