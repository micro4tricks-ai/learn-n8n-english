// Python week 31, day 2 — bringing only what is new: a mark that is saved with the rows, an overlap for what comes late, the newest version wins, what was deleted, and pages that move while you read.
// Checked 2026-12-31 with Python 3.14.10 here and 3.14.2 in the page; the two ready files with psycopg 3.3.11 on PostgreSQL 16.15 and httpx.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أحضر الجديد فقط، ولا تنسَ شيئاً', 'Bring only what is new, and miss nothing'),
  goal: B('تحضر كل ليلة ما تغيّر منذ آخر مرة، وتكمل من حيث انقطعت، ولا يضيع منك طلب تأخر، ولا يبقى عندك طلب حُذف.',
    'Each night you bring what has changed since the last time, go on from where you broke off, lose no order that came late, and keep none that was deleted.'),
  learn: [
    L(B('علامة تُحفظ مع الصفوف', 'A mark that is saved with the rows'),
      B('إحضار كل شيء كل ليلة (full load) بسيط ولا يخطئ. ابدأ به، وابقَ عليه ما دام يأخذ دقائق. وحين يصير ساعات تحضر **ما تغيّر فقط** (incremental). وتحتاج إلى **علامة** (high-water mark): آخر وقت رأيته.\n\nوأين تحفظها؟ هنا يقع أكثر الناس. الصفوف في القاعدة والعلامة في ملف، ثم انقطع العمل بينهما:\n\n- حُفظت العلامة قبل الصفوف: تلك الصفوف **ضاعت إلى الأبد**، ولا خطأ.\n- حُفظت بعدها: ستأتي ثانية. مزعج، لكنه غير ضار إن كان التحميل يحتمل التكرار.\n\nوالأفضل من الاثنين: **في القاعدة نفسها، وفي المعاملة نفسها.** إما الصفوف وعلامتها، وإما لا شيء. انظر في المثال ماذا بقي بعد انقطاع الشبكة: كأن الصفحة لم تُقرأ.\n\nوقواعد صغيرة:\n\n- العلامة **من البيانات** (أكبر `changed` وصلك)، لا من ساعة حاسوبك. الساعتان تختلفان.\n- احفظها مع **كل صفحة**، لا في آخر الليلة، فتكمل من الصفحة 40.\n- اطلب مرتباً بوقت التغيير. بلا ترتيب، علامة آخر صف لا تعني شيئاً.',
        'Bringing everything each night, a full load, is simple and makes no mistakes. Begin with it, and stay with it as long as it takes minutes. When it takes hours, you bring **only what has changed**: an incremental load. For that you need a **mark** (a high-water mark, or a watermark): the latest time that you have seen.\n\nWhere do you save it? This is where most people fall. The rows are in the database and the mark is in a file, and then the work breaks off between the two:\n\n- The mark was saved before the rows: those rows are **lost for ever**, without an error.\n- It was saved after them: they will come again. That is a nuisance, but does no harm if your loading can bear it.\n\nBetter than both: **in the same database, and in the same transaction.** Either the rows and their mark, or nothing. See in the example what was left after the network had gone: as if the page had never been read.\n\nAnd some small rules:\n\n- The mark comes **from the data** (the largest `changed` that you got), and not from the clock of your computer. The two clocks differ.\n- Save it with **each page**, and not at the end of the night, so that you can go on from page 40.\n- Ask for the rows in the order of their change. Without an order, the mark of the last row means nothing.'),
      `import sqlite3

SHOP = [(1, "09:00", 100), (2, "09:05", 200), (3, "09:10", 300), (4, "09:20", 400)]          # id, time of the last change, amount


def changed_since(mark, limit=2):
    return sorted((row for row in SHOP if row[1] > mark), key=lambda row: row[1])[:limit]


db = sqlite3.connect(":memory:")
db.execute("create table orders (id integer primary key, changed text not null, halalas integer not null)")
db.execute("create table marks (source text primary key, mark text not null)")
db.execute("insert into marks values ('orders', '')")
db.commit()


def step(crash=False):
    """One page: the rows and the mark are saved together, or neither of them."""
    with db:
        [mark] = db.execute("select mark from marks where source = 'orders'").fetchone()
        rows = changed_since(mark)
        if not rows:
            return 0
        db.executemany("insert into orders values (?, ?, ?)", rows)
        if crash:
            raise ConnectionError("the network is gone")
        db.execute("update marks set mark = ? where source = 'orders'", (rows[-1][1],))
        return len(rows)


def state():
    return [id for (id,) in db.execute("select id from orders")], db.execute("select mark from marks").fetchone()[0]


print(step(), state())
try:
    step(crash=True)
except ConnectionError as error:
    print(error, state(), "<- as if this page had never been read")
while step():
    print("next page", state())
SHOP.append((5, "09:30", 500))
print(step(), "new order", state())`,
      B('كتب `mark = datetime.now()` بعد التحميل. التحميل أخذ أربع دقائق، وكل طلب تغيّر أثناءها لم يره أحد أبداً. اختفى نحو طلبين كل ليلة.', 'They wrote a `mark = datetime.now()` after the loading. The loading took four minutes, and nobody ever saw the orders that had changed in the meantime. About two orders vanished each night.'), { run: 1 }),
    L(B('ما يصل متأخراً', 'What comes late'),
      B('العلامة 10:05. تسأل: «ما تغيّر **بعد** 10:05؟» وقد يفوتك شيئان:\n\n- **الثانية نفسها:** طلب آخر تغيّر في 10:05 أيضاً، بعد أن قرأت بلحظة.\n- **حُفظ متأخراً:** طلب وقته 10:03، لكن المتجر حفظه في 10:06، لأن معاملته كانت طويلة. حين سألت أول مرة لم يكن موجوداً، والآن هو «قبل العلامة».\n\nوالعلاج **تداخل** (overlap): اطلب من قبل العلامة بعشر دقائق. ستعود صفوف رأيتها، فتحتاج إلى تحميل لا يضره التكرار. في المثال الدالة الدقيقة فقدت طلبين، والحذرة لم تفقد شيئاً.\n\n**وكم التداخل؟** أطول من أطول معاملة في المتجر. اسأل صاحبه، أو قس: كم مرة أحضر التداخل صفاً **جديداً**؟ إن كان الجواب «أحياناً» فهو قصير.\n\nوفوق ذلك **شبكة أمان**: مرة في الأسبوع أعد آخر 30 يوماً كاملة. تحصل على ما فات، وتعرف كم كان. وإن كان دائماً صفراً فأنت مطمئن بدليل، لا بأمل.',
        'The mark is 10:05. You ask: “what has changed **after** 10:05?” Two things may slip past you:\n\n- **The same second:** another order changed at 10:05, too, a moment after you had read.\n- **Saved late:** an order has the time 10:03, but the shop saved it at 10:06, as its transaction was a long one. When you first asked, it was not there, and now it is “before the mark”.\n\nThe remedy is an **overlap**: ask from ten minutes before the mark. Rows that you have seen will come back, so your loading must not mind that. In the example the exact function lost two orders, and the careful one lost none.\n\n**How long is the overlap?** Longer than the longest transaction of the shop. Ask its owner, or measure: how often did the overlap bring a **new** row? If the answer is “sometimes”, it is too short.\n\nOn top of that comes a **safety net**: once a week, load the last 30 days as a whole. You get what slipped past, and learn how much it was. If it is always zero, you are at ease because of a proof, and not because of a hope.'),
      `import sqlite3
from datetime import datetime, timedelta

SHOP = {}                                                          # what the shop has: id -> (changed, amount)


def at(clock):
    return datetime.fromisoformat(f"2026-06-01T{clock}")


def fetch(since):
    return [(id, changed.isoformat(), halalas) for id, (changed, halalas) in SHOP.items() if changed > since]


def make(overlap):
    db = sqlite3.connect(":memory:")
    db.execute("create table orders (id integer primary key, changed text not null, halalas integer not null)")
    mark = at("00:00:00")

    def run():
        nonlocal mark
        rows = fetch(mark - overlap)
        with db:
            db.executemany("""insert into orders values (?, ?, ?) on conflict (id) do update
                              set changed = excluded.changed, halalas = excluded.halalas
                              where excluded.changed > orders.changed""", rows)
        if rows:
            mark = max(mark, max(datetime.fromisoformat(row[1]) for row in rows))
        return sorted(id for (id,) in db.execute("select id from orders"))
    return run


exact, careful = make(timedelta(0)), make(timedelta(minutes=10))
SHOP[1] = (at("10:00:00"), 100)
SHOP[2] = (at("10:05:00"), 200)
print("first run ", exact(), careful())
SHOP[3] = (at("10:05:00"), 300)                                    # the same second as the last one that we saw
SHOP[4] = (at("10:03:00"), 400)                                    # began at 10:03, was saved by the shop at 10:06
print("second run", exact(), careful())`,
      B('غيّر `>` إلى `>=` وظن أنه حل المشكلة. حل نصفها: الثانية نفسها. أما الطلب الذي حُفظ متأخراً ثلاث دقائق فما زال يضيع.', 'They changed the `>` to a `>=`, and thought that this was the solution. It solved half of it: the same second. The order that was saved three minutes late is still lost.'), { run: 1 }),
    L(B('الأحدث يفوز، لا الأخير وصولاً', 'The newest wins, and not the last to arrive'),
      B('مع التداخل وإعادة المحاولة تصل الصفوف **بغير ترتيب**. الطلب 7 دُفع في 10:00، وشُحن في 11:00. وصلت «شُحن» أولاً، ثم أعيدت محاولة قديمة فوصلت «دُفع». `upsert` العادي يكتب آخر ما وصل: عاد الطلب إلى الخلف!\n\nسطر واحد يصلحها:\n\n```\non conflict (id) do update set ...\nwhere excluded.changed > orders.changed\n```\n\nانظر إلى `rowcount` في المثال: `[1, 0, 0]`. الأول جديد، والثاني قديم فأُهمل، والثالث مكرر فأُهمل. وهذا الرقم مفيد في التقرير: **وصل 3، منها 1 جديد.**\n\nومع ملف واحد فيه الطلب مرتين: في PostgreSQL يرفض `insert ... on conflict` أن يغيّر الصف نفسه مرتين في أمر واحد. خذ أحدثهما قبله: `distinct on (id) ... order by id, changed desc`. وهو في «كود جاهز».\n\n**وبلا وقت تغيير من المصدر؟** اسأل عن رقم نسخة أو تسلسل. وإن لم يوجد شيء، فأحضر اليوم كاملاً واستبدله، كما فعلت أمس. لا تخترع الوقت من عندك.',
        'With an overlap and with second tries, rows arrive **out of order**. Order 7 was paid at 10:00, and sent at 11:00. The “sent” arrived first, and then an old attempt was repeated, and “paid” came. A plain upsert writes what came last: the order has gone backwards!\n\nOne line puts it right:\n\n```\non conflict (id) do update set ...\nwhere excluded.changed > orders.changed\n```\n\nLook at the `rowcount` in the example: `[1, 0, 0]`. The first is new, the second is older and was left out, and the third is a repeat, and was left out, too. This number is useful in a report: **3 arrived, 1 of them was news.**\n\nWith one file that has the order twice: in PostgreSQL, an `insert ... on conflict` refuses to change the same row twice in one command. Take the newest of them before that: `distinct on (id) ... order by id, changed desc`. It is in the ready code.\n\n**And if the source gives no time of change?** Ask for a version number, or a sequence. If there is nothing at all, bring the whole day and replace it, as you did yesterday. Do not make up a time of your own.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("create table orders (id integer primary key, status text not null, changed text not null)")

ALWAYS = """insert into orders values (?, ?, ?)
            on conflict (id) do update set status = excluded.status, changed = excluded.changed"""
ONLY_NEWER = ALWAYS + " where excluded.changed > orders.changed"


def play(command, events):
    db.execute("delete from orders")
    touched = [db.execute(command, event).rowcount for event in events]
    return db.execute("select status, changed from orders where id = 7").fetchone(), touched


# the shop paid at 10:00 and sent at 11:00; page two arrives before page one, because of a second try
events = [(7, "sent", "11:00"), (7, "paid", "10:00"), (7, "sent", "11:00")]
print("the last to arrive wins:", play(ALWAYS, events[:2]))
print("the newest wins:        ", play(ONLY_NEWER, events))`,
      B('قارن الوقتين نصين: `"9:30" > "10:15"` صحيحة، لأن `9` أكبر من `1`. الأوقات تُحفظ بشكل ISO كامل، أو `timestamptz`.', 'They compared the times as texts: `"9:30" > "10:15"` is true, as a `9` is larger than a `1`. Keep times in the full ISO form, or as a `timestamptz`.'), { run: 1 }),
    L(B('ما حُذف لا يقول شيئاً', 'What was deleted says nothing'),
      B('تسأل: «ما الذي تغيّر؟» والطلب المحذوف ليس في الجواب. لا أحد يخبرك. فيبقى عندك إلى الأبد، ومجموعك أكبر من مجموع المتجر بقليل، كل يوم أكثر.\n\nثلاثة حلول، من الأفضل:\n\n1. **المصدر يضع علامة:** `deleted: true` ووقت تغيير، بدل الحذف. اطلبها، فكثير من الواجهات تدعمها.\n2. **قارن الأرقام:** اطلب قائمة `id` وحدها (خفيفة)، مرة كل ليلة أو أسبوع. ما عندك وليس فيها فقد ذهب.\n3. **استبدل الفترة كاملة:** آخر 30 يوماً.\n\nوفي المثال الحل الثاني، وفيه عادتان مهمتان:\n\n- **لا تحذف، بل ضع علامة:** `gone_at`. ليسأل أحد «أين ذهب الطلب 7؟» فتجيبه. والجداول الجاهزة تتجاهله.\n- **حد للعقل:** إن اختفى أكثر من خُمس الطلبات، فالأرجح أن القائمة ناقصة، لا أن المتجر أفلس. توقف ونبّه.\n\nالقاعدة عامة: **كل خطوة تحذف تحتاج إلى حد**. فالخطأ في الإضافة يُرى، والخطأ في الحذف يُنسى.',
        'You ask: “what has changed?” A deleted order is not in the answer. Nobody tells you. So it stays with you for ever, and your total is a little larger than that of the shop, more so each day.\n\nThere are three solutions, the best one first:\n\n1. **The source leaves a sign:** a `deleted: true` with a time of change, in place of deleting. Ask for it, as many services can do that.\n2. **Compare the numbers:** ask for a list of the `id` alone, which is light, once a night or once a week. What you have and the list does not is gone.\n3. **Replace the whole period:** the last 30 days.\n\nThe example has the second one, with two important habits:\n\n- **Do not delete, but mark:** `gone_at`. When somebody asks “where is order 7?”, you can answer. The ready tables leave it out.\n- **A limit of common sense:** if more than a fifth of the orders have vanished, the list is probably incomplete, and the shop has not gone out of business. Stop, and say so.\n\nThe rule is a general one: **each step that deletes needs a limit**. A mistake in adding is seen, and a mistake in deleting is forgotten.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("create table orders (id integer primary key, halalas integer not null, gone_at text)")
db.executemany("insert into orders (id, halalas) values (?, ?)", [(n, n * 100) for n in range(1, 11)])
db.commit()


def mark_the_gone(all_ids, now, most=0.2):
    """all_ids: every id that the shop has now. Ours that are not among them are marked, not deleted."""
    with db:
        db.execute("create temp table seen (id integer primary key)")
        db.executemany("insert into seen values (?)", [(id,) for id in all_ids])
        ours = db.execute("select count(*) from orders where gone_at is null").fetchone()[0]
        gone = [id for (id,) in db.execute("select id from orders where gone_at is null and id not in (select id from seen)")]
        db.execute("drop table seen")
        if len(gone) > most * ours:
            raise ValueError(f"{len(gone)} of {ours} orders are gone? More likely, the list is not complete")
        db.executemany("update orders set gone_at = ? where id = ?", [(now, id) for id in gone])
    return gone


print("gone:", mark_the_gone([1, 2, 3, 4, 5, 6, 8, 9, 10, 11], "2026-06-01"))
print(db.execute("select count(*), sum(halalas) from orders where gone_at is null").fetchone())
try:
    mark_the_gone([1, 2, 3], "2026-06-08")                         # the list broke off after page one
except ValueError as error:
    print(error)
print(db.execute("select count(*) from orders where gone_at is null").fetchone()[0], "orders are still there")`,
      B('أعاد المتجر صفحة واحدة من عشر بسبب عطل. حُذفت تسعة أعشار الطلبات عندنا، ونجح الخط باللون الأخضر، ووصل المدير تقرير مبيعات فيه 90% أقل.', 'Because of a fault, the shop gave one page of ten. Nine tenths of our orders were deleted, the pipeline ended in green, and the manager got a sales report with 90% less.'), { run: 1 }),
    L(B('صفحات تتحرك وأنت تقرأ', 'Pages that move while you read'),
      B('تطلب التغييرات في صفحات: 1، ثم 2، ثم 3. وبين الأولى والثانية غيّر أحد الطلب 2، فانتقل إلى آخر القائمة، وتقدم كل ما بعده خطوة. الطلب الذي كان أول الصفحة 2 صار آخر الصفحة 1، وأنت لن تعود إليها. **ضاع الطلب 4**، ولا أحد غيّره!\n\nرأيت الفكرة في الأسبوع الماضي: لا تقل «الصفحة 2»، بل قل **«ما بعد هذا الصف»**. وهنا الصف هو الوقت والرقم معاً: `(changed, id)`. فطلبات كثيرة تتغير في الثانية نفسها، حين يستورد المتجر ملفاً مثلاً.\n\nوانظر إلى آخر سطر: الطلب 2 جاء مرتين. هذا صحيح: تغيّر بعد أن قرأناه، ونريد نسخته الجديدة. والقاعدة «الأحدث يفوز» تتكفل بالباقي.\n\n**وإن لم تدعم الواجهة إلا أرقام الصفحات؟** تداخل من الصفحات: بعد آخر صفحة أعد من البداية حتى لا يأتي جديد. أو اقرأ من الأحدث إلى الأقدم. أو اعتمد على إعادة الأسبوع.\n\nوكثير من الواجهات تعطيك `next_cursor`: نصاً لا تفهمه. هو هذه الفكرة نفسها، مغلفة. احفظه كما هو، ولا تصنعه بنفسك.',
        'You ask for the changes in pages: 1, then 2, then 3. Between the first and the second, somebody changed order 2. It moved to the end of the list, and everything after it went up by one. The order that had been the first of page 2 is now the last of page 1, and you will not go back there. **Order 4 is lost**, and nobody had even changed it!\n\nYou saw the idea last week: do not say “page 2”, but **“what comes after this row”**. Here the row is the time and the number together: `(changed, id)`. Many orders change in the same second, for example when the shop imports a file.\n\nLook at the last line: order 2 came twice. That is right: it changed after we had read it, and we want its new version. The rule “the newest wins” takes care of the rest.\n\n**And if the service only knows page numbers?** Use an overlap of pages: after the last page, begin again until nothing new comes. Or read from the newest to the oldest. Or rely on the load of the week.\n\nMany services give you a `next_cursor`: a text that you do not understand. It is this same idea, wrapped up. Keep it as it is, and do not make one yourself.'),
      `SHOP = [(n, f"10:{n:02}") for n in range(1, 10)]                   # (id, time of the last change), nine orders


def by_page(number, size=3):
    return sorted(SHOP, key=lambda row: (row[1], row[0]))[(number - 1) * size:number * size]


def after(mark, size=3):
    return sorted(((changed, id) for id, changed in SHOP if (changed, id) > mark))[:size]


def change(id):
    """Somebody changes an order while we are reading: it moves to the end of the list."""
    SHOP[:] = [(n, changed) if n != id else (n, "10:59") for n, changed in SHOP]


seen, number = [], 1
while page := by_page(number):
    seen += [id for id, changed in page]
    if number == 1:
        change(2)
    number += 1
print("by page number:", seen, "missing:", sorted(set(range(1, 10)) - set(seen)))

SHOP[:] = [(n, f"10:{n:02}") for n in range(1, 10)]
seen, mark = [], ("", 0)
while page := after(mark):
    seen += [id for changed, id in page]
    if mark == ("", 0):
        change(2)
    mark = page[-1]                                                # save this with the rows: a restart begins here
print("after the last row:", seen, "missing:", sorted(set(range(1, 10)) - set(seen)))`,
      B('قرأ 200 صفحة بالأرقام في عشر دقائق، والمتجر يعمل. كل ليلة تنقص عشرون طلباً، غيرها كل مرة. والعدد الكلي يبدو معقولاً، فلم يشك أحد.', 'They read 200 pages by number in ten minutes, while the shop was open. Each night some twenty orders were missing, other ones each time. The number of all looked reasonable, so nobody had a doubt.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول انقل `update marks` إلى معاملة أخرى قبل إدخال الصفوف، ثم شغّل الانقطاع.', 'In the first example, move the `update marks` into another transaction before the rows are written, and then let it crash.', 'الطلبان 3 و4 لا يأتيان أبداً، والبرنامج يقول إن كل شيء تم.', 'Orders 3 and 4 never come, and the program says that all is done.'),
    P('في المثال الثاني اجعل التداخل دقيقة واحدة.', 'In the second example, make the overlap one minute.', 'يصل الطلب 3، ويضيع الطلب 4. تداخل قصير أسوأ من لا شيء، لأنه يطمئنك.', 'Order 3 arrives, and order 4 is lost. A short overlap is worse than none, as it makes you feel safe.'),
    P('اطبع عدد ما وصل وعدد ما كان جديداً فعلاً لكل تشغيل.', 'For each run, print how many rows arrived, and how many were really news.', 'الفرق بينهما هو ما أعاده التداخل. راقبه: قفزة فيه تعني أن شيئاً تغيّر عند المصدر.', 'The difference is what the overlap brought again. Watch it: a jump means that something has changed at the source.'),
    P('في المثال الرابع مرّر قائمة فارغة.', 'In the fourth example, pass an empty list.', '`9 of 9 orders are gone?`، ولا شيء تغيّر.', '`9 of 9 orders are gone?`, and nothing has changed.'),
    P('اقرأ وثائق واجهة تستعملها، وابحث: هل تعطي وقت التغيير؟ والمحذوف؟ وهل صفحاتها بأرقام أم بمؤشر؟', 'Read the documentation of a service that you use, and look: does it give the time of change? What was deleted? Are its pages by number, or by cursor?', 'ثلاثة أسطر تكتبها في أول ملف الاستخراج، توفر عليك أسبوعاً.', 'Three lines to write at the top of your extracting file, which save you a week.'),
    P('في المثال الخامس غيّر الطلب 2 مع كل صفحة، لا مع الأولى فقط.', 'In the fifth example, change order 2 with each page, and not only with the first.', 'الطريقة الثانية تنتهي، لأن وقته لا يتغير بعد أول مرة. ولو كان الوقت يتقدم لتبعته: ضع حداً لعدد الصفحات.', 'The second way ends, as its time does not change after the first. If the time went on, you would follow it: put a limit on the number of pages.')
  ],
  drills: [
    D(B('اكتب `pull(db, fetch)`: `fetch(mark)` تعيد صفحة صفوف `(id, changed, halalas)` بعد العلامة `(changed, id)`، أو قائمة فارغة. احفظ كل صفحة في `orders` مع علامتها في `marks` (صف واحد: `changed, id`) في معاملة واحدة، ثم أكمل حتى تنتهي. البداية `("", 0)` إن كان `marks` فارغاً. أعد عدد الصفوف التي وصلت. وخطأ من `fetch` يخرج، ويبقى ما حُفظ.', 'Write `pull(db, fetch)`: `fetch(mark)` returns a page of rows `(id, changed, halalas)` after the mark `(changed, id)`, or an empty list. Save each page into `orders` together with its mark in `marks` (a single row: `changed, id`) in one transaction, and go on until the end. If `marks` is empty, begin with `("", 0)`. Return how many rows arrived. An error of `fetch` leaves, and what was saved stays.'),
      `def pull(db, fetch):
    mark, count = ("", 0), 0
    while rows := fetch(mark):
        mark = (rows[-1][1], rows[-1][0])
        db.execute("delete from marks")
        db.execute("insert into marks values (?, ?)", mark)
        db.commit()
        db.executemany("insert into orders values (?, ?, ?)", rows)
        count += len(rows)
    db.commit()
    return count`,
      { test: `import sqlite3
class Broken(sqlite3.Connection):
    fail_after = None
    def executemany(self, *args):
        if self.fail_after is not None:
            self.fail_after -= 1
            if self.fail_after < 0:
                raise sqlite3.OperationalError("disk is full")
        return super().executemany(*args)
db = sqlite3.connect(":memory:", factory=Broken)
db.execute("create table orders (id integer primary key, changed text, halalas integer)")
db.execute("create table marks (changed text, id integer)")
SHOP = [(n, f"10:{n // 3:02}", n * 10) for n in range(1, 9)]
asked = []
def fetch(mark):
    asked.append(mark)
    if len(asked) == 9:
        raise ConnectionError("no network")
    return sorted((r for r in SHOP if (r[1], r[0]) > mark), key=lambda r: (r[1], r[0]))[:3]
def ids(): return [i for (i,) in db.execute("select id from orders order by id")]
db.fail_after = 1
try:
    pull(db, fetch)
except sqlite3.OperationalError:
    pass
assert not db.in_transaction, "an open transaction was left behind"
assert ids() == [1, 2, 3] and db.execute("select * from marks").fetchall() == [("10:01", 3)], ("page two was not saved, so its mark must not be", ids(), db.execute("select * from marks").fetchall())
db.fail_after = None
assert pull(db, fetch) == 5 and ids() == list(range(1, 9)), ids()
assert asked[2] == ("10:01", 3), "begin where you stopped"
SHOP[0] = (1, "11:00", 999)
assert pull(db, fetch) == 1 and db.execute("select halalas from orders where id = 1").fetchone() == (999,), "a changed order comes again"
while len(asked) < 8:
    asked.append(None)
try:
    pull(db, fetch)
except ConnectionError:
    pass
else:
    raise AssertionError("the caller has to hear of it")` },
      [B('اقرأ العلامة من `marks` أولاً. ثم `with db:` حول الصفوف والعلامة معاً.', 'First read the mark from `marks`. Then put a `with db:` around the rows and the mark together.'), B('`insert or replace` تكفي هنا لطلب وصل من قبل.', 'An `insert or replace` is enough here for an order that came before.')],
      `def pull(db, fetch):
    mark, count = db.execute("select changed, id from marks").fetchone() or ("", 0), 0
    while rows := fetch(mark):
        mark = (rows[-1][1], rows[-1][0])
        with db:
            db.executemany("insert or replace into orders values (?, ?, ?)", rows)
            db.execute("delete from marks")
            db.execute("insert into marks values (?, ?)", mark)
        count += len(rows)
    return count`),
    D(B('اكتب `merge(table, rows)`: `table` قاموس من `id` إلى صف، وكل صف قاموس فيه `id` و`changed` (نص ISO). الأحدث يفوز، والتعادل يُهمل. أعد `{"new": n, "updated": n, "old": n}`. وقد يكون الطلب مرتين في `rows`، والعد بترتيب الوصول.', 'Write `merge(table, rows)`: `table` is a dictionary from an `id` to a row, and each row is a dictionary with an `id` and a `changed` (an ISO text). The newest wins, and a tie is left out. Return `{"new": n, "updated": n, "old": n}`. An order may be twice in `rows`, and you count in the order of arrival.'),
      `def merge(table, rows):
    for row in rows:
        table[row["id"]] = row
    return {"new": len(rows), "updated": 0, "old": 0}`,
      { test: `def r(id, changed, status): return {"id": id, "changed": changed, "status": status}
table = {7: r(7, "2026-06-01T11:00:00+03:00", "sent")}
rows = [r(7, "2026-06-01T10:00:00+03:00", "paid"), r(8, "2026-06-01T09:00:00+03:00", "new"), r(8, "2026-06-01T09:30:00+03:00", "paid"),
        r(7, "2026-06-01T11:00:00+03:00", "copy"), r(9, "2026-06-01T08:00:00+03:00", "new"), r(9, "2026-06-01T06:00:00+00:00", "paid")]
got = merge(table, rows)
assert got == {"new": 2, "updated": 2, "old": 2}, got
assert {k: v["status"] for k, v in table.items()} == {7: "sent", 8: "paid", 9: "paid"}, table
assert merge(table, rows) == {"new": 0, "updated": 0, "old": 6}, "the same rows again are no news"` },
      [B('الطلب 9: الساعة 06:00 بـ UTC هي 09:00 في الرياض. قارن `datetime.fromisoformat(...)`، لا النصوص.', 'Order 9: 06:00 in UTC is 09:00 in Riyadh. Compare `datetime.fromisoformat(...)`, and not the texts.')],
      `from datetime import datetime

def merge(table, rows):
    count = {"new": 0, "updated": 0, "old": 0}
    for row in rows:
        have = table.get(row["id"])
        if have is None:
            kind = "new"
        elif datetime.fromisoformat(row["changed"]) > datetime.fromisoformat(have["changed"]):
            kind = "updated"
        else:
            kind = "old"
        count[kind] += 1
        if kind != "old":
            table[row["id"]] = row
    return count`),
    D(B('اكتب `window(mark, now, overlap=10, first_days=30, most_days=7)`: تعيد `(من, إلى)` لما ستطلبه. الأوقات `datetime` بمنطقة، و`overlap` بالدقائق. بلا علامة (`None`): آخر `first_days` يوماً. ولا تطلب أكثر من `most_days` في المرة، فالباقي في المرة القادمة. ولا يزيد «إلى» على الآن. وعلامة بعد الآن بأكثر من ساعة: `ValueError`.', 'Write `window(mark, now, overlap=10, first_days=30, most_days=7)`: it returns `(from, to)`, what to ask for. The times are `datetime` with a zone, and the `overlap` is in minutes. Without a mark (`None`) it is the last `first_days` days. Never ask for more than `most_days` at a time, as the rest comes next time. The “to” is never after now. A mark that is more than an hour after now is a `ValueError`.'),
      `from datetime import datetime, timedelta

def window(mark, now, overlap=10, first_days=30, most_days=7):
    return mark, now`,
      { test: `from datetime import timezone
def t(day, hour=0, minute=0, zone=timezone.utc): return datetime(2026, 6, day, hour, minute, tzinfo=zone)
now = t(20, 12)
assert window(t(20, 11), now) == (t(20, 10, 50), now)
assert window(None, now) == (t(20, 12) - timedelta(days=30), t(20, 12) - timedelta(days=23)), window(None, now)
assert window(t(1), now, overlap=0) == (t(1), t(8)), "after a long break: a week at a time"
assert window(t(13, 12), now) == (t(13, 11, 50), t(20, 11, 50))
lo, hi = window(t(20, 12, 30), now)
assert lo <= hi <= now, ("never ask for the future", lo, hi)
riyadh = timezone(timedelta(hours=3))
assert window(t(20, 14, 0, riyadh), now) == (t(20, 10, 50), now), "another zone, the same moment"
try:
    window(t(20, 13, 1), now)
except ValueError:
    pass
else:
    raise AssertionError("a mark in the future: somebody saved nonsense")` },
      [B('احسب البداية: `mark - overlap`، ولا تجعلها بعد الآن. ثم النهاية: `min(now, start + most_days)`.', 'Work out the start: `mark - overlap`, but never after now. Then the end: `min(now, start + most_days)`.')],
      `from datetime import datetime, timedelta

def window(mark, now, overlap=10, first_days=30, most_days=7):
    if mark is None:
        start = now - timedelta(days=first_days)
    elif mark > now + timedelta(hours=1):
        raise ValueError(f"the mark {mark} is in the future")
    else:
        start = min(mark - timedelta(minutes=overlap), now)
    return start, min(now, start + timedelta(days=most_days))`),
    D(B('اكتب `gone(ours, theirs, most=0.2)`: الأرقام التي عندنا وليست عند المتجر، مرتبة. إن زادت على نسبة `most` مما عندنا: `ValueError` فيها العددان. وإن كان ما عندنا 5 أو أقل فلا معنى للنسبة: اسمح باختفاء واحد. و`theirs` قد تكون مولداً، وفيها تكرار.', 'Write `gone(ours, theirs, most=0.2)`: the numbers that we have and the shop does not, sorted. If they are more than the share `most` of ours, it is a `ValueError` with both numbers. If we have 5 or fewer, a share makes no sense: let one be gone. `theirs` may be a generator, with repeats in it.'),
      `def gone(ours, theirs, most=0.2):
    return [id for id in ours if id not in theirs]`,
      { test: `assert gone([3, 1, 2, 5, 4, 6, 8, 7, 10, 9], (n for n in [1, 2, 2, 3, 4, 6, 7, 8, 9, 10, 11])) == [5]
assert gone(range(10), range(2, 10)) == [0, 1], "exactly a fifth is allowed"
def error(*args, **kw):
    try:
        return gone(*args, **kw)
    except ValueError as e:
        return str(e)
text = error(range(100), range(50))
assert isinstance(text, str) and "50" in text and "100" in text, text
assert isinstance(error(range(10), []), str), "an empty list is a fault, not an empty shop"
assert error([1, 2, 3], [1, 2]) == [3], "one of three may go"
assert isinstance(error([1, 2, 3], [1]), str), "two of three may not"
assert error([], [1, 2]) == [] and error([], []) == []
assert error(range(100), range(50), most=0.5) == list(range(50, 100))` },
      [B('اجعل كل واحدة `set` مرة واحدة في البداية، فالمولد يُقرأ مرة.', 'Make each of them a `set` once at the start, as a generator can be read only once.'), B('الحد: `max(1, most * len(ours))` للصغير فقط.', 'The limit: 1 for the small ones, and `most * len(ours)` for the others.')],
      `def gone(ours, theirs, most=0.2):
    ours, theirs = set(ours), set(theirs)
    missing = sorted(ours - theirs)
    limit = 1 if len(ours) <= 5 else most * len(ours)
    if len(missing) > limit:
        raise ValueError(f"{len(missing)} of {len(ours)} are gone, which is too many to believe")
    return missing`),
    D(B('اكتب المولد `pages(get)`: `get(cursor)` تعيد `(rows, next_cursor)`، وتبدأ بـ `None`، والنهاية حين يكون التالي `None`. أعطِ كل صفحة غير فارغة. خطأ `ConnectionError` لصفحة: أعد الصفحة نفسها حتى 3 محاولات، ثم اتركه يخرج. ومؤشر رأيته من قبل: `RuntimeError`، كي لا تدور إلى الأبد.', 'Write the generator `pages(get)`: `get(cursor)` returns `(rows, next_cursor)`, begins with `None`, and it is the end when the next one is `None`. Yield each page that is not empty. For a `ConnectionError`, try the same page again, up to 3 times in all, and then let it leave. A cursor that you have seen before is a `RuntimeError`, so that you do not go round for ever.'),
      `def pages(get):
    cursor = None
    while True:
        rows, cursor = get(cursor)
        yield rows
        if not rows:
            return`,
      { test: `def shop(book, faults=()):
    faults, calls = dict(faults), []
    def get(cursor):
        calls.append(cursor)
        if faults.get(cursor, 0) > 0:
            faults[cursor] -= 1
            raise ConnectionError(cursor)
        return book[cursor]
    return get, calls
book = {None: ([1, 2], "a"), "a": ([], "b"), "b": ([3], "c"), "c": ([4], None)}
get, calls = shop(book, {"b": 2})
assert list(pages(get)) == [[1, 2], [3], [4]], "an empty page in the middle is not the end"
assert calls == [None, "a", "b", "b", "b", "c"], calls
get, calls = shop(book, {"b": 3})
seen = []
try:
    for page in pages(get):
        seen.append(page)
except ConnectionError:
    pass
else:
    raise AssertionError("after three tries the caller has to hear of it")
assert seen == [[1, 2]] and calls == [None, "a", "b", "b", "b"], (seen, calls)
get, calls = shop({None: ([1], "a"), "a": ([2], "b"), "b": ([3], "a")})
seen = []
try:
    for page in pages(get):
        seen.append(page)
        assert len(seen) < 9, "it goes round for ever"
except RuntimeError:
    pass
else:
    raise AssertionError("the cursor a came twice")
assert calls == [None, "a", "b"], "notice it before you ask again"
assert list(pages(lambda cursor: ([], None))) == []` },
      [B('`for attempt in range(3)`، وفي `except` : إن كانت الأخيرة فـ `raise` وحدها.', '`for attempt in range(3)`, and in the `except`: if it was the last one, a bare `raise`.'), B('`seen = {None}`، وافحص المؤشر الجديد قبل أن تسأل به.', '`seen = {None}`, and check the new cursor before you ask with it.')],
      `def pages(get):
    cursor, seen = None, {None}
    while True:
        for attempt in range(3):
            try:
                rows, following = get(cursor)
                break
            except ConnectionError:
                if attempt == 2:
                    raise
        if rows:
            yield rows
        if following is None:
            return
        if following in seen:
            raise RuntimeError(f"the cursor {following} came twice")
        seen.add(following)
        cursor = following`)
  ],
  code: [
    C(B('`extract.py`: التغييرات صفحة بعد صفحة، مع إعادة المحاولة', '`extract.py`: the changes, page after page, with second tries'), `"""extract.py: brings what has changed, page after page, and can go on after a break."""
import os
import time
from collections.abc import Iterator

import httpx

PASSING = {408, 429, 500, 502, 503, 504}                          # worth another try; a 401 or a 404 is not


def get(client: httpx.Client, params: dict, tries: int = 4) -> dict:
    for attempt in range(1, tries + 1):
        try:
            answer = client.get("/orders", params=params)
            if answer.status_code not in PASSING:
                answer.raise_for_status()
                return answer.json()
            wait = answer.headers.get("Retry-After", "")
        except httpx.TransportError:                               # no answer at all: a cut line, a timeout
            wait = ""
        if attempt < tries:
            time.sleep(min(int(wait) if wait.isdecimal() else 2 ** attempt, 60))
    raise ConnectionError(f"/orders gave no good answer in {tries} tries, params {params}")


def changed_after(client: httpx.Client, mark: tuple[str, int], size: int = 200) -> Iterator[tuple[list[dict], tuple[str, int]]]:
    """Gives (rows, mark) for each page. Save the two together, and a restart begins with the page that is missing."""
    while True:
        rows = get(client, {"changed_after": mark[0], "id_after": mark[1], "limit": size})["orders"]
        if not rows:
            return
        new = (rows[-1]["changed"], rows[-1]["id"])
        if new <= mark:                                            # otherwise a mistake of the shop keeps us here for ever
            raise ValueError(f"the page after {mark} ends at {new}")
        mark = new
        yield rows, mark
        if len(rows) < size:
            return


def make_client() -> httpx.Client:
    return httpx.Client(base_url=os.environ["SHOP_URL"], headers={"Authorization": f"Bearer {os.environ['SHOP_TOKEN']}"}, timeout=30)`, { show: 1 }),
    C(B('`keep.py`: صفحة وعلامتها في PostgreSQL، والأحدث يفوز', '`keep.py`: a page and its mark in PostgreSQL, and the newest wins'), `"""keep.py: a page of changes into PostgreSQL, together with the mark. Running it twice, or in the wrong order, does no harm."""
import psycopg

SETUP = """
    create table if not exists orders (id bigint primary key, city text not null, halalas bigint not null,
                                       changed timestamptz not null, gone_at timestamptz);
    create table if not exists marks (source text primary key, changed timestamptz not null, id bigint not null);"""

MERGE = """
    insert into orders as o (id, city, halalas, changed)
    select distinct on (id) id, city, halalas, changed from page order by id, changed desc       -- twice in one page? the newest
    on conflict (id) do update set city = excluded.city, halalas = excluded.halalas, changed = excluded.changed, gone_at = null
    where excluded.changed > o.changed"""


def read_mark(conn: psycopg.Connection, source: str):
    row = conn.execute("select changed, id from marks where source = %s", (source,)).fetchone()
    return row or ("2000-01-01T00:00:00+00:00", 0)


def keep(conn: psycopg.Connection, source: str, rows: list[tuple], mark: tuple) -> int:
    """rows: (id, city, halalas, changed). Gives how many of them were news."""
    with conn.transaction():
        conn.execute("create temp table page (id bigint, city text, halalas bigint, changed timestamptz) on commit drop")
        with conn.cursor().copy("copy page from stdin") as copy:
            for row in rows:
                copy.write_row(row)
        news = conn.execute(MERGE).rowcount
        conn.execute("""insert into marks values (%s, %s, %s)
                        on conflict (source) do update set changed = excluded.changed, id = excluded.id""", (source, *mark))
    return news`, { show: 1 })
  ],
  words: [
    W('full load', 'إحضار البيانات كلها في كل مرة', 'bringing all of the data each time', 'A full load takes four minutes, so we keep it.'),
    W('incremental load', 'إحضار ما تغيّر فقط منذ آخر مرة', 'bringing only what has changed since the last time', 'The incremental load needs a mark.'),
    W('high-water mark', 'علامة الارتفاع: آخر نقطة وصلت إليها في المصدر', 'the furthest point of the source that you have reached', 'Save the high-water mark together with the rows.'),
    W('overlap', 'تداخل: تطلب من قبل العلامة بقليل', 'asking from a little before the mark', 'An overlap of ten minutes catches what was saved late.'),
    W('late-arriving data', 'بيانات تصل بعد وقتها', 'data that arrives after its time', 'Late-arriving data changed the total of Monday.'),
    W('out of order', 'بغير ترتيبها الصحيح', 'not in the right order', 'Messages can arrive out of order.')
  ],
  read: [
    R('Airbyte: Incremental Sync — Append + Deduped', 'https://docs.airbyte.com/platform/using-airbyte/core-concepts/sync-modes/incremental-append-deduped', 'كيف تكتبها أداة مشهورة: المؤشر، والمفتاح، وما لا تراه (المحذوف).', 'How a well-known tool writes it down: the cursor, the key, and what it cannot see (what was deleted).'),
    R('Stripe API: Pagination', 'https://docs.stripe.com/api/pagination', 'واجهة حقيقية صفحاتها «ما بعد هذا»، لا أرقام.', 'A real service whose pages are “after this one”, and not numbers.')
  ],
  challenge: B('حوّل خط أمس إلى تدريجي. ثم اكتب متجراً مزيفاً يغيّر الطلبات عشوائياً، ويحفظ بعضها متأخراً، ويحذف بعضها، ويعطي 503 أحياناً. شغّل خطك مئة ليلة، وقارن جدولك بالمتجر في النهاية: يجب أن يتطابقا.',
    'Turn the pipeline of yesterday into an incremental one. Then write a fake shop that changes orders at random, saves some of them late, deletes some, and answers with a 503 now and then. Run your pipeline for a hundred nights, and compare your table with the shop at the end: the two must be the same.'),
  quiz: [
    Q(B('أين تُحفظ العلامة؟', 'Where do you save the mark?'), [B('مع الصفوف في معاملة واحدة', 'With the rows, in one transaction'), B('في ملف، قبل حفظ الصفوف', 'In a file, before the rows are saved'), B('في متغير داخل البرنامج', 'In a variable of the program'), B('في ملف السجل مع الوقت', 'In the log file, with the time')], B('فإما الاثنان وإما لا شيء. ولو حُفظت العلامة وحدها ضاعت الصفوف إلى الأبد.', 'So it is both or neither. If only the mark were saved, the rows would be lost for ever.')),
    Q(B('طلب وقته 10:03 حفظه المتجر في 10:06، والعلامة 10:05. ماذا يحضره؟', 'An order has the time 10:03, was saved by the shop at 10:06, and the mark is 10:05. What brings it?'), [B('تداخل من عشر دقائق', 'An overlap of ten minutes'), B('`>=` بدل `>`', 'A `>=` in place of the `>`'), B('تشغيل الخط أسرع', 'A faster pipeline'), B('ترتيب بـ `id`', 'Sorting by `id`')], B('وقته قبل العلامة، فلا يراه أي سؤال يبدأ منها. ابدأ من قبلها، واجعل التكرار غير ضار.', 'Its time is before the mark, so no question that begins there sees it. Begin earlier, and make repeats harmless.')),
    Q(B('وصلت نسخة قديمة من طلب بعد نسخته الجديدة. ماذا يفعل `upsert` بلا شرط؟', 'An old version of an order arrives after its new one. What does an upsert without a condition do?'), [B('يكتب القديمة فوق الجديدة', 'It writes the old over the new'), B('يهملها، فالرقم موجود', 'It leaves it out, as the id exists'), B('يكتب صفاً ثانياً', 'It writes a second row'), B('يرفع خطأ', 'It raises an error')], B('آخر من وصل يفوز. أضف where excluded.changed > orders.changed.', 'The last to arrive wins. Add a where excluded.changed > orders.changed.')),
    Q(B('حُذف طلب من المتجر، وأنت تسأل عن التغييرات كل ليلة. كيف تعرف؟', 'An order was deleted in the shop, and you ask for the changes each night. How do you find out?'), [B('أقارن قائمة الأرقام كلها', 'Compare the list of all ids'), B('يأتي مع التغييرات فارغاً', 'It comes with the changes, empty'), B('ينقص المجموع عندي وحده', 'My total goes down by itself'), B('أزيد التداخل إلى ساعة', 'Make the overlap an hour')], B('الغائب لا يظهر في أي جواب. قارن، أو اطلب من المصدر علامة حذف.', 'What is absent shows up in no answer. Compare, or ask the source for a sign of the deletion.')),
    Q(B('المقارنة تقول إن 90% من الطلبات اختفت. ماذا يفعل الخط؟', 'The comparison says that 90% of the orders are gone. What does the pipeline do?'), [B('يتوقف وينبّه', 'It stops, and says so'), B('يحذفها كلها', 'It deletes them all'), B('يحذف نصفها احتياطاً', 'It deletes half, to be careful'), B('يكمل ويكتبها في السجل', 'It goes on, and writes it in the log')], B('الأرجح أن القائمة ناقصة. كل خطوة تحذف تحتاج إلى حد لا تتجاوزه.', 'The list is probably incomplete. Each step that deletes needs a limit that it does not cross.')),
    Q(B('تقرأ التغييرات بأرقام الصفحات، وتغيّر طلب قرأته. من قد يضيع؟', 'You read the changes by page number, and an order that you have read changes. Which one may be lost?'), [B('أول طلب في الصفحة التالية', 'The first order of the next page'), B('الطلب الذي تغيّر', 'The order that changed'), B('آخر طلب في القائمة', 'The last order of the list'), B('لا أحد', 'None')], B('انتقل المتغير إلى الآخر فتقدم الجميع خطوة، وقفز واحد إلى الصفحة التي انتهيت منها.', 'The changed one moved to the end, so all went up by one, and one jumped into the page that you had finished.')),
    T(B('أكمل، لتفوز النسخة الأحدث: ‏`on conflict (id) do update set ... where ____.changed > orders.changed`', 'Complete it, so that the newest version wins: `on conflict (id) do update set ... where ____.changed > orders.changed`'), ['excluded'], B('هي الصف الذي أردت إدخاله. وorders هو الموجود.', 'It is the row that you wanted to insert, while orders is the one that is there.')),
    T(B('ماذا يطبع هذا؟\n\n```\nprint("9:30" > "10:15")\n```', 'What does this print?\n\n```\nprint("9:30" > "10:15")\n```'), ['True'], B('مقارنة نصوص، حرفاً بحرف. فالأوقات تُكتب بصفر في أولها أو تُحوّل إلى datetime.', 'It compares texts, letter by letter. So write times with a zero in front, or turn them into a datetime.'), null, 'print("9:30" > "10:15")'),
    O(B('رتّب ما يحدث لكل صفحة.', 'Put in order what happens for each page.'), [B('أقرأ العلامة من القاعدة', 'Read the mark from the database'), B('أطلب ما بعدها', 'Ask for what comes after it'), B('أدمج الصفوف، والأحدث يفوز', 'Merge the rows, and the newest wins'), B('أحدّث العلامة وأحفظ الكل', 'Move the mark, and save all of it')], B('والطلب من الشبكة خارج المعاملة، كي لا تبقى مفتوحة وأنت تنتظر.', 'The question to the network is outside of the transaction, so that it does not stay open while you wait.'))
  ]
};
