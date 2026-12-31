// Python week 30, day 5 — why a question is slow, and what happens when two people meet: EXPLAIN ANALYZE, which index, pages without offset, lost updates, locks, a queue in a table, deadlocks.
// Checked 2026-12-31 with PostgreSQL 16.15 and psycopg 3.3.11 on a table of a million orders. The times are from one laptop: take the order from them, not the numbers.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('لماذا هو بطيء؟ ومن سبق من؟', 'Why is it slow, and who came first?'),
  goal: B('تسأل القاعدة كيف أجابت، وتختار الفهرس الذي يحتاج إليه السؤال، وتقسم قائمة طويلة إلى صفحات سريعة، وتبيع آخر قطعة لعميل واحد فقط مهما كان عدد من ضغطوا الزر.',
    'You ask the database how it found an answer, choose the index that a question needs, cut a long list into fast pages, and sell the last piece to one customer only, however many pressed the button.'),
  learn: [
    L(B('اسأل القاعدة: كيف أجبت؟', 'Ask the database: how did you find it?'),
      B('لا تخمّن. ضع `explain (analyze, buffers)` قبل السؤال، فتنفذه القاعدة وتقول ماذا فعلت. (وهو **ينفذ** فعلاً: `explain analyze delete` تحذف!)\n\nاقرأه **من الداخل إلى الخارج**، وابحث عن أربعة أشياء:\n\n- **من أين جاءت الصفوف؟** `Seq Scan`: قرأ الجدول كله. `Index Scan`: ذهب إلى مكانها. `Index Only Scan`: كفاه الفهرس.\n- **`Rows Removed by Filter`:** قرأها ثم رماها. رقم كبير هنا يعني أن فهرساً ينقصك.\n- **`Buffers`:** كم صفحة لمس (8 كيلوبايت للواحدة). أصدق من الوقت، لأنها لا تتغير بين تشغيل وآخر.\n- **`rows=` مرتين:** ما توقعته القاعدة، وما وجدته. فرق كبير يعني أنها تخطط على معلومات قديمة: `analyze orders`.\n\nفي مثالنا مليون طلب، وسؤال كل صفحة عميل: آخر عشرة طلبات. بلا فهرس لمست 11,478 صفحة لتجد عشرة صفوف. ومع الفهرس الصحيح **16 صفحة**: من 29 إلى أقل من 0.1 ميلي ثانية.\n\nولماذا يهمك 29 ميلي ثانية؟ لأن السؤال يعمل على كل نوى الخادم معاً. عشرون زائراً في اللحظة نفسها، ويقف الجميع.',
        'Do not guess. Put `explain (analyze, buffers)` before a question, and the database runs it and says what it did. (It really **runs** it: an `explain analyze delete` deletes!)\n\nRead it **from the inside out**, and look for four things:\n\n- **Where did the rows come from?** `Seq Scan`: it read the whole table. `Index Scan`: it went to their place. `Index Only Scan`: the index was enough.\n- **`Rows Removed by Filter`:** read, and thrown away. A large number here means that an index is missing.\n- **`Buffers`:** how many pages it touched, 8 kilobytes each. This is more honest than the time, as it does not change from one run to the next.\n- **`rows=`, twice:** what the database expected, and what it found. A large difference means that it plans with old knowledge: `analyze orders`.\n\nIn our example there are a million orders, and the question of each customer page: the last ten orders. Without an index it touched 11,478 pages to find ten rows. With the right index it was **16 pages**: from 29 to less than 0.1 milliseconds.\n\nWhy should 29 milliseconds matter to you? Because the question works on several cores of the server at once. Twenty visitors at the same moment, and everybody stands still.'),
      `import os

import psycopg

with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
    conn.execute("drop table if exists orders")
    conn.execute("""create table orders (id bigint generated always as identity primary key, customer_id bigint not null,
                    status text not null, halalas bigint not null, at timestamptz not null, email text not null)""")
    conn.execute("""
        insert into orders (customer_id, status, halalas, at, email)
        select 1 + (random() * 50000)::int, case when random() < 0.01 then 'open' else 'done' end, 1000 + (random() * 90000)::int,
               timestamptz '2026-01-01' + n * interval '31.5 seconds', 'User' || n || '@example.com'
        from generate_series(1, 1000000) n""")
    conn.execute("analyze orders")                    # count anew what is in the table: the plans are made from it

    def explain(question):
        for (line,) in conn.execute("explain (analyze, buffers) " + question):
            print("   ", line)

    question = "select * from orders where customer_id = 77 order by at desc limit 10"
    print("without an index")
    explain(question)
    conn.execute("create index orders_customer_at_idx on orders (customer_id, at desc)")
    print("with (customer_id, at desc)")
    explain(question)`,
      B('جرّب السؤال على جدول فيه مئة صف فرأى `Seq Scan` رغم الفهرس، فظن أن الفهرس معطل. القاعدة على حق: قراءة صفحة واحدة أسرع من فتح فهرس. جرّب على جدول بحجم الحقيقي.', 'They tried the question on a table with a hundred rows, saw a `Seq Scan` in spite of the index, and thought that the index was broken. The database is right: reading a single page is faster than opening an index. Try with a table of the real size.'), { show: 1 }),
    L(B('أي فهرس؟ ولماذا لا يُستعمل؟', 'Which index, and why is it not used?'),
      B('الفهرس دليل هاتف مرتب. نافع إن عرفت **أول** ما رُتب به.\n\n**ترتيب الأعمدة:** ما تساويه أولاً، ثم ما ترتّب به أو تأخذ منه مدى. لـ `where customer_id = 77 order by at desc` الفهرس `(customer_id, at desc)`: يقف عند العميل ويقرأ عشرة ويتوقف. وهو ينفع لـ `customer_id` وحده، ولا ينفع لـ `at` وحده.\n\n**لماذا لا يُستعمل فهرس موجود؟** قسنا كل واحدة:\n\n| السؤال | الوقت | السبب |\n|---|---|---|\n| `at::date = \'2026-06-01\'` | 52 | دالة حول العمود |\n| `at >= ... and at < ...` | 0.8 | مدى على العمود نفسه |\n| `lower(email) = ...` | 132 | الفهرس على `email` |\n| مع فهرس على `lower(email)` | 0.03 | |\n| `status = \'done\'` | 60 | 99 من كل 100: قراءة الكل أسرع |\n\n(بالميلي ثانية.) وكذلك `like \'%ali%\'`: لا أحد يبحث في دليل الهاتف عن حرف في وسط الاسم.\n\n**فهرس جزئي:** 1 من كل 100 طلب مفتوح، وهي ما تسأل عنه كل دقيقة. `where status = \'open\'` في الفهرس نفسه: 240 كيلوبايت بدل 21 ميجابايت.\n\n**وكل فهرس له ثمن:** يُكتب فيه مع كل صف جديد. انظر آخر المثال: فهرس `email` حجمه 39 ميجابايت، ولم يستعمله أحد. احذف ما لا يُستعمل، إلا ما هو قاعدة: مفتاح أو `unique`.',
        'An index is a telephone book in order. It helps if you know the **first** thing by which it is ordered.\n\n**The order of columns:** first what you compare with an equals sign, and then what you sort by, or take a range of. For `where customer_id = 77 order by at desc` the index is `(customer_id, at desc)`: it goes to the customer, reads ten, and stops. It also helps with `customer_id` alone, and does not help with `at` alone.\n\n**Why is an index not used that is there?** We measured each one:\n\n| The question | Time | The reason |\n|---|---|---|\n| `at::date = \'2026-06-01\'` | 52 | a function around the column |\n| `at >= ... and at < ...` | 0.8 | a range on the column itself |\n| `lower(email) = ...` | 132 | the index is on `email` |\n| with an index on `lower(email)` | 0.03 | |\n| `status = \'done\'` | 60 | 99 of each 100: reading all is faster |\n\n(In milliseconds.) The same goes for `like \'%ali%\'`: nobody can look up a letter in the middle of a name in a telephone book.\n\n**A partial index:** 1 of each 100 orders is open, and those are what you ask about each minute. With `where status = \'open\'` in the index itself, it has 240 kilobytes instead of 21 megabytes.\n\n**And each index has its price:** it is written with each new row. Look at the end of the example: the index on `email` takes 39 megabytes, and nobody has used it. Drop what is not used, except for what is a rule: a key, or a `unique`.'),
      `import os

import psycopg

with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:         # the table of the first example
    conn.execute("drop index if exists orders_lower_email_idx")
    for index in ("create index if not exists orders_at_idx on orders (at)",
                  "create index if not exists orders_email_idx on orders (email)",
                  "create index if not exists orders_open_idx on orders (at) where status = 'open'"):
        conn.execute(index)

    def look(title, question):
        plan = conn.execute("explain (analyze, format json) " + question).fetchone()[0][0]
        node, names = plan["Plan"], []
        while node:                                                      # walk down to where the rows come from
            names.append(node["Node Type"] + (f" on {node['Index Name']}" if "Index Name" in node else ""))
            node = node.get("Plans", [None])[0]
        print(f"{plan['Execution Time']:8.2f} ms  {title:<34} {names[-1]}")

    look("a function around the column", "select count(*) from orders where at::date = '2026-06-01'")
    look("a range on the column", "select count(*) from orders where at >= '2026-06-01' and at < '2026-06-02'")
    look("lower(email)", "select id from orders where lower(email) = 'user500@example.com'")
    conn.execute("create index if not exists orders_lower_email_idx on orders (lower(email))")
    conn.execute("analyze orders")
    look("lower(email), and an index for it", "select id from orders where lower(email) = 'user500@example.com'")
    look("open orders, 1 of 100", "select id from orders where status = 'open' order by at limit 20")
    look("done orders, 99 of 100", "select sum(halalas) from orders where status = 'done'")

    conn.execute("select pg_stat_force_next_flush()")                    # write down the counts now, and not in a moment
    print("\\nindexes that nobody has used since the counting began:")
    for row in conn.execute("""select indexrelname, pg_size_pretty(pg_relation_size(indexrelid)) from pg_stat_user_indexes
                               where relname = 'orders' and idx_scan = 0 order by 1"""):
        print("   ", *row)`,
      B('أضاف فهرساً لكل عمود «للاحتياط». أحد عشر فهرساً على جدول الطلبات. لم يسرع سؤال واحد عما كان، وصار إدخال ملف اليوم يأخذ أربعة أضعاف وقته.', 'They added an index for each column, “to be safe”. Eleven indexes on the table of orders. Not a single question became faster than before, and loading the file of the day took four times as long.'), { show: 1 }),
    L(B('صفحات لا تبطؤ ولا تكرر', 'Pages that do not slow down, and do not repeat'),
      B('«الصفحة 2» تُكتب عادة: `limit 20 offset 20`. وفيها عيبان:\n\n**تبطؤ كلما تقدمت.** `offset 500000` تعني: اقرأ نصف مليون وارمها. قسناها على مليون طلب، ومعها فهرس مناسب: 218 ميلي ثانية، والصفحة الأولى أقل من واحد.\n\n**وتكرر أو تنسى.** وصل طلب جديد وأنت تقرأ الصفحة الأولى، فنزل كل شيء خطوة: آخر طلب رأيته صار أول الصفحة التالية. في المثال يظهر الطلب 9 مرتين. ولو حُذف طلب لاختفى آخر ولم تره أبداً. وهذا أسوأ حين يقرأ **برنامج** كل الصفحات، لا إنسان.\n\n**البديل: قل أين توقفت، لا كم قرأت:**\n\n```\nselect day, id from orders\nwhere (day, id) < (%s, %s)      -- the last row of the page before\norder by day desc, id desc\nlimit 20\n```\n\nالفهرس يذهب إلى المكان مباشرة: 0.1 ميلي ثانية للصفحة الأولى وللمليون. واسمها **keyset pagination**.\n\nو`id` في الترتيب ضرورية: طلبات كثيرة في اليوم نفسه، وبدونها لا يوجد ترتيب واحد، فتضيع صفوف بين صفحتين.\n\n**ثمنها:** لا «اذهب إلى الصفحة 57»، بل «التالي». وللقوائم الصغيرة `offset` كافية. وعدد الكل `count(*)` يقرأ كل شيء: لا تكتبه في كل صفحة.',
        '“Page 2” is mostly written as `limit 20 offset 20`. It has two faults:\n\n**It gets slower, the further you go.** An `offset 500000` means: read half a million, and throw them away. We measured it with a million orders and a fitting index: 218 milliseconds, while the first page takes less than one.\n\n**It repeats, or leaves out.** A new order came in while you were reading page one, so all moved down by one: the last order that you saw is now the first of the next page. In the example, order 9 appears twice. If an order had been deleted, another would have vanished without your ever seeing it. It is worse when **a program** reads all the pages, and not a person.\n\n**Instead, say where you stopped, and not how much you read:**\n\n```\nselect day, id from orders\nwhere (day, id) < (%s, %s)      -- the last row of the page before\norder by day desc, id desc\nlimit 20\n```\n\nThe index goes straight to the place: 0.1 milliseconds for the first page, and for the millionth row. This is called **keyset pagination**.\n\nThe `id` in the order is needed: many orders share a day, and without it there is no single order, so rows get lost between two pages.\n\n**Its price:** there is no “go to page 57”, only “next”. For small lists an `offset` is enough. The number of all, a `count(*)`, reads everything: do not write it on each page.'),
      `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("create table orders (id integer primary key, day text not null, halalas integer not null)")
conn.executemany("insert into orders values (?, ?, ?)", [(n, f"2026-06-{1 + n // 4:02}", n * 100) for n in range(1, 13)])
conn.execute("create index orders_page_idx on orders (day desc, id desc)")


def by_number(page, size=4):
    return conn.execute("select id, day from orders order by day desc, id desc limit ? offset ?", (size, page * size)).fetchall()


def after(last=None, size=4):
    """The page after the row (day, id). The id is there because many orders share a day."""
    where, values = ("where (day, id) < (?, ?)", last) if last else ("", ())
    return conn.execute(f"select day, id from orders {where} order by day desc, id desc limit ?", (*values, size)).fetchall()


first_a, first_b = by_number(0), after()
conn.execute("insert into orders values (13, '2026-06-30', 5000)")        # a new order, while somebody reads page one

print("page number:", [id for id, day in first_a], [id for id, day in by_number(1)], "<- 9 for the second time")
print("after a row:", [id for day, id in first_b], [id for day, id in after(first_b[-1])])

for question in ("select id from orders order by day desc, id desc limit 4 offset 8",
                 "select id from orders where (day, id) < ('2026-06-03', 9) order by day desc, id desc limit 4"):
    print(conn.execute("explain query plan " + question).fetchone()[3])`,
      B('تقرير ليلي يقرأ كل الطلبات بـ `offset`، بلا `id` في الترتيب. كل ليلة نقصت بضعة طلبات وتكررت أخرى، والمجموع قريب من الصحيح، فلم ينتبه أحد شهرين.', 'A report reads all orders each night with an `offset`, without an `id` in the order. Each night a few orders were missing and others came twice, and as the sum was nearly right, nobody noticed for two months.'), { run: 1 }),
    L(B('اثنان في اللحظة نفسها', 'Two at the same moment'),
      B('في المخزن عشر قطع، و30 عميلاً يضغطون الزر. الدالة الأولى تبدو صحيحة: اقرأ العدد، وإن كفى فانقص منه واحداً. باعت **30**، وبقي في الجدول 6!\n\nقرأ ثمانية معاً «10»، وكتب كل منهم «9». سبع مبيعات اختفت. هذا **تحديث ضائع**. ولا يظهر عندك أبداً، لأنك وحدك. والقاعدة `check (qty >= 0)` لم تنفع، فالرقم لم ينزل تحت الصفر.\n\nوالمعاملة **وحدها لا تمنعه**. ثلاثة علاجات، بهذا الترتيب:\n\n1. **خطوة واحدة في القاعدة:** `update stock set qty = qty - 1 where sku = %s and qty >= 1`، ثم انظر `rowcount`. صفر يعني: لم يبق. الأبسط والأسرع. وعرفته من أول أمس.\n2. **اقفل ثم اقرأ:** `select ... for update`. حين تحتاج إلى حساب في بايثون بين القراءة والكتابة. من يأتي بعدك **ينتظر**: 0.7 ثانية بدل 0.1. فلا تسأل خدمة أخرى وأنت تمسك القفل.\n3. **رقم نسخة:** `where id = %s and version = %s`. لنموذج يفتحه إنسان عشر دقائق: لا تقفل، بل قل له عند الحفظ: غيّره زميلك.\n\nواختبره بخيوط كثيرة، كما في المثال. اختبار بشخص واحد لا يكشفه أبداً.',
        'There are ten pieces in stock, and 30 customers press the button. The first function looks right: read the number, and if it is enough, take one off. It sold **30**, and there are 6 left in the table!\n\nEight people read “10” together, and each of them wrote “9”. Seven sales had vanished. This is a **lost update**. You never see it on your computer, as you are alone. The rule `check (qty >= 0)` was no help, as the number never went below zero.\n\nA transaction **alone does not prevent it**. There are three remedies, in this order:\n\n1. **One step in the database:** `update stock set qty = qty - 1 where sku = %s and qty >= 1`, and then look at the `rowcount`. Zero means that nothing is left. This is the simplest and the fastest. You know it from two days ago.\n2. **Lock, and then read:** `select ... for update`. For when you have to work something out in Python between the reading and the writing. Whoever comes after you **waits**: 0.7 seconds instead of 0.1. So do not ask another service while you hold the lock.\n3. **A version number:** `where id = %s and version = %s`. For a form that a person has open for ten minutes: lock nothing, and tell them when they save that a colleague has changed it.\n\nTest it with many threads, as in the example. A test with one person never finds it.'),
      `import os
import time
from concurrent.futures import ThreadPoolExecutor

from psycopg_pool import ConnectionPool

pool = ConnectionPool(os.environ["DATABASE_URL"], min_size=8, max_size=8, open=True)


def read_then_write(customer):
    with pool.connection() as conn:
        qty = conn.execute("select qty from stock where sku = 'P1'").fetchone()[0]
        time.sleep(0.02)                                          # any work: a price, a message, a slow network
        if qty < 1:
            return False
        conn.execute("update stock set qty = %s where sku = 'P1'", (qty - 1,))
        return True


def in_one_step(customer):
    with pool.connection() as conn:
        time.sleep(0.02)
        return conn.execute("update stock set qty = qty - 1 where sku = 'P1' and qty >= 1").rowcount == 1


def lock_first(customer):
    with pool.connection() as conn:
        qty = conn.execute("select qty from stock where sku = 'P1' for update").fetchone()[0]       # the others wait here
        time.sleep(0.02)
        if qty < 1:
            return False
        conn.execute("update stock set qty = %s where sku = 'P1'", (qty - 1,))
        return True


for sell in (read_then_write, in_one_step, lock_first):
    with pool.connection() as conn:
        conn.execute("create table if not exists stock (sku text primary key, qty integer not null check (qty >= 0))")
        conn.execute("insert into stock values ('P1', 10) on conflict (sku) do update set qty = 10")
    start = time.perf_counter()
    with ThreadPoolExecutor(8) as people:
        sold = sum(people.map(sell, range(30)))
    seconds = time.perf_counter() - start
    with pool.connection() as conn:
        left = conn.execute("select qty from stock where sku = 'P1'").fetchone()[0]
    print(f"{sell.__name__:<16} 10 in stock, sold {sold:>2}, left {left}, {seconds:.2f} s")
pool.close()`,
      B('كتب `with conn.transaction():` حول القراءة والكتابة واطمأن. المعاملة تحفظ الكل أو لا شيء، لكنها لا تمنع آخر من أن يقرأ الرقم نفسه قبل أن تحفظ.', 'They wrote a `with conn.transaction():` around the reading and the writing, and felt safe. A transaction saves all or nothing, but does not keep another from reading the same number before you save.'), { show: 1 }),
    L(B('طابور مهام، وقفل متبادل', 'A queue of jobs, and a deadlock'),
      B('**طابور في جدول.** أربعة عمال يأخذون من قائمة واحدة، ولا تريد أن يأخذ اثنان المهمة نفسها:\n\n```\nselect id from jobs where done_by is null\norder by id limit 1\nfor update skip locked\n```\n\n`skip locked` تعني: ما أمسكه غيري تجاوزه، ولا تنتظر. وإن مات عامل في المنتصف انتهت معاملته، وعادت المهمة إلى القائمة **وحدها**. لبرنامج صغير يغنيك هذا عن Redis وعن خدمة أخرى تراقبها. وللمهام الطويلة لا تُبقِ المعاملة مفتوحة ساعة: اكتب «أخذها فلان في الساعة كذا»، واحفظ، ثم اعمل.\n\n**والقفل المتبادل:** طلب فيه P1 ثم P2، وآخر فيه P2 ثم P1. كل منهما يمسك ما يريده الآخر، وينتظر إلى الأبد. تكتشفه PostgreSQL بعد ثانية، وتلغي أحدهما: `DeadlockDetected`.\n\n**العلاج: ترتيب واحد دائماً.** `for sku in sorted(items)`. لا أكثر.\n\nوشبكة أمان لما نسيته: أعد المعاملة **كلها** من أول سطر. لكنها شبكة، لا علاج: جرّبنا ستة عمال بترتيب متعاكس، وفشل أحدهم **خمس مرات متتالية**.\n\nو`idle in transaction` من أول أمس أصل أكثر «توقف كل شيء فجأة». في «كود جاهز» سؤال يقول من يمسك من.',
        '**A queue in a table.** Four workers take from one list, and you do not want two of them to take the same job:\n\n```\nselect id from jobs where done_by is null\norder by id limit 1\nfor update skip locked\n```\n\nA `skip locked` means: pass over what another one holds, and do not wait. If a worker dies in the middle, its transaction ends, and the job goes back to the list **by itself**. For a small program, this saves you Redis, and one more service to watch. For long jobs, do not keep a transaction open for an hour: write “taken by this one at that time”, save, and then do the work.\n\n**And a deadlock:** one order has P1 and then P2, and another P2 and then P1. Each holds what the other wants, and waits for ever. PostgreSQL finds out after a second, and takes one of them back: `DeadlockDetected`.\n\n**The remedy is always the same order.** `for sku in sorted(items)`. No more than that.\n\nAs a safety net for what you forgot, run the **whole** transaction again from its first line. But it is a net, and not a remedy: we tried six workers with opposite orders, and one of them failed **five times in a row**.\n\nThe `idle in transaction` of day one is behind most cases of “all of a sudden everything stood still”. The ready code has a question that says who holds up whom.'),
      `import os
import time
from concurrent.futures import ThreadPoolExecutor

import psycopg
from psycopg_pool import ConnectionPool

pool = ConnectionPool(os.environ["DATABASE_URL"], min_size=4, max_size=4, open=True)
with pool.connection() as conn:
    conn.execute("drop table if exists jobs")
    conn.execute("create table jobs (id integer primary key, tries integer not null default 0, done_by text)")
    conn.execute("insert into jobs (id) select generate_series(1, 20)")
    conn.execute("create table if not exists stock (sku text primary key, qty integer not null check (qty >= 0))")
    conn.execute("insert into stock values ('P1', 10), ('P2', 10) on conflict (sku) do update set qty = 10")


def worker(name):
    """Takes one job after another. If it dies in the middle, its transaction ends, and the job is free again."""
    done = 0
    while True:
        with pool.connection() as conn:
            job = conn.execute("select id from jobs where done_by is null order by id limit 1 for update skip locked").fetchone()
            if job is None:
                return done
            time.sleep(0.01)                                                     # the work
            conn.execute("update jobs set done_by = %s where id = %s", (name, job[0]))
            done += 1


with ThreadPoolExecutor(4) as workers:
    print("20 jobs, by worker:", list(workers.map(worker, "abcd")))


def order(skus):
    try:
        with pool.connection() as conn:
            for sku in skus:
                conn.execute("update stock set qty = qty - 1 where sku = %s", (sku,))
                time.sleep(0.2)                                                  # holds the first, and wants the second
        return "ok"
    except psycopg.errors.DeadlockDetected as error:
        return type(error).__name__


with ThreadPoolExecutor(2) as people:
    print("each in their own order:", sorted(people.map(order, (["P1", "P2"], ["P2", "P1"]))))
    print("always in the same order:", list(people.map(order, (sorted(["P1", "P2"]), sorted(["P2", "P1"])))))
pool.close()`,
      B('نسي `order by` وكتب `for update` بلا `skip locked`. أربعة عمال، وكلهم يقفون خلف المهمة الأولى نفسها: صارت أربعة أسرع قليلاً من واحد.', 'They wrote a `for update` without the `skip locked`. Four workers, and all stood behind the same first job: four were hardly faster than one.'), { show: 1 })
  ],
  practice: [
    P('اصنع جدول المثال الأول، ثم اسأل عن طلبات عميل بلا `limit`. ماذا تغيّر في الخطة؟', 'Make the table of the first example, and then ask for the orders of a customer without a `limit`. What changes in the plan?', 'صفوف أكثر من الفهرس نفسه. عدد `Buffers` قريب من عدد الصفوف، لأن كل طلب في صفحة أخرى.', 'More rows from the same index. The number of `Buffers` is close to the number of rows, as each order lies on another page.'),
    P('اسأل عن نصف الجدول مرتين: `where at >= \'2026-06-01\'`، ثم `where customer_id > 25000`. لماذا اختلفت الخطتان؟', 'Ask for half of the table twice: `where at >= \'2026-06-01\'`, and then `where customer_id > 25000`. Why are the plans different?', 'الأولى بالفهرس: الطلبات على القرص مرتبة بالوقت أصلاً. والثانية `Seq Scan`: صفوفها مبعثرة في كل الصفحات.', 'The first uses the index: on the disk, the orders already lie in the order of time. The second is a `Seq Scan`: its rows are spread over all pages.'),
    P('احذف `id` من ترتيب المثال الثالث ومن شرطه، وشغّله.', 'Take the `id` out of the order and the condition of the third example, and run it.', 'تختفي طلبات اليوم نفسه من الصفحة الثانية. هذا هو الخطأ الذي لا ينتبه إليه أحد.', 'The other orders of the same day vanish from the second page. This is the mistake that nobody notices.'),
    P('في المثال الرابع احذف `time.sleep` من الدالة الأولى، وشغّله ثلاث مرات.', 'In the fourth example, take the `time.sleep` out of the first function, and run it three times.', 'ما زالت تبيع أكثر من 10 (عندنا 30 في كل مرة). اللحظة بين السطرين تكفي وحدها.', 'It still sells more than 10 (30 each time on our computer). The moment between the two lines is enough by itself.'),
    P('شغّل المثال الخامس، وأوقفه بـ `Ctrl+C` في منتصف الطابور، ثم انظر `select * from jobs`.', 'Run the fifth example, stop it with `Ctrl+C` in the middle of the queue, and look at `select * from jobs`.', 'لا مهمة «نصف منتهية»: كل واحدة لها اسم عامل، أو ما زالت حرة.', 'No job is “half done”: each has the name of a worker, or is still free.'),
    P('افتح نافذتي `psql`، وفي الأولى `begin; update stock set qty = 1 where sku = \'P1\';` وفي الثانية التحديث نفسه. ثم شغّل أول سؤال من الكود الجاهز في ثالثة.', 'Open two `psql` windows. In the first write `begin; update stock set qty = 1 where sku = \'P1\';`, and the same update in the second. Then run the first question of the ready code in a third.', 'سطر واحد: من ينتظر، ومن يمسكه، وحالته `idle in transaction`.', 'One line: who waits, who holds it up, and that its state is `idle in transaction`.')
  ],
  drills: [
    D(B('اكتب `add_indexes(conn)`: الثلاثة الأقل، بحيث لا يقرأ أي سؤال من الثلاثة الجدول كله ولا يحتاج إلى ترتيب منفصل: طلبات عميل من الأحدث، والطلبات المفتوحة من الأقدم (فهرس جزئي)، وعميل ببريده بلا فرق بين الحروف.', 'Write `add_indexes(conn)`: the three that are needed, so that none of the three questions reads the whole table, or needs a separate sort: the orders of a customer, newest first; the open orders, oldest first (a partial index); and a customer by email, in large or small letters.'),
      `def add_indexes(conn):
    conn.execute("create index a on orders (customer_id)")
    conn.execute("create index b on orders (status)")
    conn.execute("create index c on customers (email)")`,
      { test: `import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("create table orders (id integer primary key, customer_id integer not null, status text not null, at text not null)")
conn.execute("create table customers (id integer primary key, email text not null)")
add_indexes(conn)
def plan(question): return " / ".join(row[3] for row in conn.execute("explain query plan " + question))
for question in ("select id, at from orders where customer_id = 7 order by at desc limit 10",
                 "select id, at from orders where status = 'open' order by at limit 20",
                 "select id from customers where lower(email) = 'sara@example.com'"):
    got = plan(question)
    assert ("USING INDEX" in got or "USING COVERING INDEX" in got) and "TEMP B-TREE" not in got, (question, got)
rows = conn.execute("select sql from sqlite_master where type = 'index' and sql is not null").fetchall()
assert len(rows) == 3, f"{len(rows)} indexes: each one is written with each new row"
assert any("where" in sql.lower() for (sql,) in rows), "1 of 100 orders is open: a partial index"` },
      [B('ما يُقارن بالمساواة أولاً، ثم الترتيب: `(customer_id, at)`. وقاعدة البيانات تقرأ الفهرس من الجهتين.', 'First what is compared with an equals sign, and then the order: `(customer_id, at)`. A database can read an index from both ends.'), B('`create index ... on orders (at) where status = \'open\'`، و`on customers (lower(email))`.', '`create index ... on orders (at) where status = \'open\'`, and `on customers (lower(email))`.')],
      `def add_indexes(conn):
    conn.execute("create index orders_customer_at_idx on orders (customer_id, at desc)")
    conn.execute("create index orders_open_idx on orders (at) where status = 'open'")
    conn.execute("create index customers_lower_email_idx on customers (lower(email))")`),
    D(B('اكتب `page(conn, after=None, size=3)`: صفحة طلبات من الأحدث (`at` ثم `id`)، كزوج `(rows, next)`. الصفوف `(id, at)`، و`next` ما تعطيه للنداء التالي، أو `None` في آخر صفحة. لا تستعمل `offset`، ولا تعطِ صفحة أخيرة فارغة.', 'Write `page(conn, after=None, size=3)`: a page of orders, newest first (`at`, and then `id`), as a pair `(rows, next)`. The rows are `(id, at)`, and `next` is what you give to the next call, or `None` on the last page. Do not use an `offset`, and do not give a last page that is empty.'),
      `def page(conn, after=None, size=3):
    start = after or 0
    rows = conn.execute("select id, at from orders order by at desc limit ? offset ?", (size, start)).fetchall()
    return rows, start + size`,
      { test: `import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("create table orders (id integer primary key, at text not null)")
days = [1, 5, 5, 5, 5, 2, 9, 5, 3]
conn.executemany("insert into orders values (?, ?)", [(n, f"2026-06-{day:02}") for n, day in enumerate(days, 1)])
want = [7, 8, 5, 4, 3, 2, 9, 6, 1]
seen, after, calls = [], None, 0
while True:
    rows, after = page(conn, after)
    seen += [row[0] for row in rows]
    calls += 1
    if calls == 1:
        conn.execute("insert into orders values (50, '2026-06-20')")      # a new order arrives while somebody reads
        conn.execute("delete from orders where id = 7")                   # and an old one is taken back
    if after is None or calls > 9:
        break
assert seen == want, seen
assert calls == 3, f"{calls} calls for nine orders, three on a page"
rows, after = page(conn, size=100)
assert len(rows) == 9 and after is None
conn.execute("delete from orders")
assert page(conn) == ([], None)` },
      [B('اطلب `size + 1` صفاً: إن جاء الزائد فهناك صفحة أخرى، ولا تعطِه.', 'Ask for `size + 1` rows: if the extra one comes, there is another page. Do not hand it out.'), B('`where (at, id) < (?, ?) order by at desc, id desc`.', '`where (at, id) < (?, ?) order by at desc, id desc`.')],
      `def page(conn, after=None, size=3):
    where, values = ("where (at, id) < (?, ?)", after) if after else ("", ())
    rows = conn.execute(f"select id, at from orders {where} order by at desc, id desc limit ?", (*values, size + 1)).fetchall()
    more, rows = len(rows) > size, rows[:size]
    return rows, (rows[-1][1], rows[-1][0]) if more else None`),
    D(B('الدالة `sell(conn, sku, qty)` تقرأ ثم تكتب، فتضيع مبيعات. اجعلها خطوة واحدة: تعيد ما بقي، أو `None` إن لم يكفِ. وكمية صفر أو أقل: `ValueError`. ومنتج غير معروف: `KeyError`.', 'The function `sell(conn, sku, qty)` reads and then writes, so sales get lost. Make it a single step: it returns what is left, or `None` if there is not enough. A quantity of zero or less is a `ValueError`. An unknown product is a `KeyError`.'),
      `def sell(conn, sku, qty):
    left = conn.execute("select qty from stock where sku = ?", (sku,)).fetchone()[0]
    if left < qty:
        return None
    conn.execute("update stock set qty = ? where sku = ?", (left - qty, sku))
    return left - qty`,
      { test: `import sqlite3
class Busy:
    """Another customer buys one piece after each question that this one asks."""
    def __init__(self): 
        self.conn, self.others = sqlite3.connect(":memory:"), 0
        self.conn.execute("create table stock (sku text primary key, qty integer not null)")
        self.conn.execute("insert into stock values ('P1', 10), ('P2', 0)")
    def execute(self, sql, values=()):
        cursor = self.conn.execute(sql, values)
        rows = cursor.fetchall()
        self.others += self.conn.execute("update stock set qty = qty - 1 where sku = 'P1' and qty >= 1").rowcount
        class Result:
            rowcount = cursor.rowcount
            fetchone = lambda self: rows.pop(0) if rows else None
            fetchall = lambda self: list(rows)
        return Result()
    def left(self): return self.conn.execute("select qty from stock where sku = 'P1'").fetchone()[0]
shop, sold = Busy(), 0
for _ in range(12):
    if sell(shop, "P1", 1) is not None:
        sold += 1
assert sold + shop.others + shop.left() == 10, f"10 in stock, sold {sold}, others {shop.others}, left {shop.left()}"
shop = Busy()
assert sell(shop, "P1", 4) == 6, "what was left right after this sale"
assert sell(shop, "P1", 6) is None and sell(shop, "P2", 1) is None
for args, error in [(("P1", 0), ValueError), (("P1", -5), ValueError), (("P9", 1), KeyError)]:
    before = shop.left()
    try:
        sell(shop, *args)
    except error:
        pass
    else:
        raise AssertionError(args)` },
      [B('`update stock set qty = qty - ? where sku = ? and qty >= ? returning qty`.', '`update stock set qty = qty - ? where sku = ? and qty >= ? returning qty`.'), B('لم يعد صف؟ اسأل الآن إن كان المنتج موجوداً. لا تكتب بعدها شيئاً.', 'No row came back? Now ask whether the product exists. Write nothing after that.')],
      `def sell(conn, sku, qty):
    if qty <= 0:
        raise ValueError("sell at least one")
    row = conn.execute("update stock set qty = qty - ? where sku = ? and qty >= ? returning qty", (qty, sku, qty)).fetchone()
    if row:
        return row[0]
    if conn.execute("select 1 from stock where sku = ?", (sku,)).fetchone() is None:
        raise KeyError(sku)
    return None`),
    D(B('نموذج يفتحه موظفان معاً. اكتب `load(conn, id)` تعيد قاموساً فيه `name` و`phone` و`version`، و`save(conn, id, form)` التي تحفظ وتزيد الرقم وتعيد الرقم الجديد. إن حفظ غيره قبله: `Changed`، وفيه ما في القاعدة الآن (`error.now`)، ولا يُكتب شيء. وعميل غير موجود: `KeyError`.', 'Two members of staff have the same form open. Write `load(conn, id)`, which returns a dictionary with `name`, `phone` and `version`, and `save(conn, id, form)`, which saves, raises the number, and returns the new one. If somebody else saved before, it is a `Changed` with what the database has now (`error.now`), and nothing is written. A customer that does not exist is a `KeyError`.'),
      `class Changed(Exception):
    def __init__(self, now):
        super().__init__("somebody else saved this first")
        self.now = now

def load(conn, id):
    row = conn.execute("select name, phone, version from customers where id = ?", (id,)).fetchone()
    return dict(zip(("name", "phone", "version"), row))

def save(conn, id, form):
    conn.execute("update customers set name = ?, phone = ? where id = ?", (form["name"], form["phone"], id))
    return form["version"]`,
      { test: `import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("create table customers (id integer primary key, name text, phone text, version integer not null default 1)")
conn.execute("insert into customers (id, name, phone) values (1, 'Sara', '0500000001'), (2, 'Omar', '0500000002')")
mine, yours = load(conn, 1), load(conn, 1)
mine["name"] = "Sara Ali"
assert save(conn, 1, mine) == 2 and load(conn, 1) == {"name": "Sara Ali", "phone": "0500000001", "version": 2}
yours["phone"] = "0599999999"
try:
    save(conn, 1, yours)
except Changed as error:
    assert error.now == {"name": "Sara Ali", "phone": "0500000001", "version": 2}, error.now
else:
    raise AssertionError("the name Sara Ali was lost")
assert load(conn, 1)["phone"] == "0500000001", "nothing may be written"
again = load(conn, 1) | {"phone": "0599999999"}
assert save(conn, 1, again) == 3 and load(conn, 1)["name"] == "Sara Ali"
assert load(conn, 2)["version"] == 1, "only this customer"
for call in (lambda: load(conn, 9), lambda: save(conn, 9, again)):
    try:
        call()
    except KeyError:
        pass
    else:
        raise AssertionError("there is no customer 9")` },
      [B('`update ... set version = version + 1 where id = ? and version = ?`، ثم `rowcount`.', '`update ... set version = version + 1 where id = ? and version = ?`, and then the `rowcount`.'), B('صفر صفوف: `raise Changed(load(conn, id))`، و`load` ترفع `KeyError` وحدها إن لم يوجد.', 'No rows: `raise Changed(load(conn, id))`, where `load` by itself raises the `KeyError` if there is none.')],
      `class Changed(Exception):
    def __init__(self, now):
        super().__init__("somebody else saved this first")
        self.now = now

def load(conn, id):
    row = conn.execute("select name, phone, version from customers where id = ?", (id,)).fetchone()
    if row is None:
        raise KeyError(id)
    return dict(zip(("name", "phone", "version"), row))

def save(conn, id, form):
    done = conn.execute("update customers set name = ?, phone = ?, version = version + 1 where id = ? and version = ?",
                        (form["name"], form["phone"], id, form["version"])).rowcount
    if not done:
        raise Changed(load(conn, id))
    return form["version"] + 1`),
    D(B('اكتب `read_plan(text)` لخطة `explain (analyze, buffers)`: قاموس فيه `ms` (وقت التنفيذ)، و`scans` (أسماء ما قرأ الجدول كله: `Seq Scan` و`Parallel Seq Scan`)، و`thrown` (مجموع `Rows Removed by Filter` مضروباً في `loops` سطرها)، و`guess` (أكبر خطأ في التوقع: الأكبر مقسوماً على الأصغر، ولا تقسم على صفر: خذ 1).', 'Write `read_plan(text)` for a plan of `explain (analyze, buffers)`: a dictionary with `ms` (the execution time), `scans` (the tables that were read as a whole: `Seq Scan` and `Parallel Seq Scan`), `thrown` (the sum of `Rows Removed by Filter`, times the `loops` of its line), and `guess` (the worst expectation: the larger divided by the smaller, and to avoid dividing by zero, take 1).'),
      `import re

def read_plan(text):
    return {"ms": float(re.search(r"Time: ([\\d.]+)", text)[1]), "scans": [], "thrown": 0, "guess": 1.0}`,
      { test: `one = """Limit  (cost=17572.50..17573.67 rows=10 width=59) (actual time=25.452..28.872 rows=10 loops=1)
  ->  Sort  (cost=16572.48..16572.50 rows=9 width=59) (actual time=22.354..22.355 rows=5 loops=3)
        ->  Parallel Seq Scan on orders  (cost=0.00..16572.33 rows=9 width=59) (actual time=1.675..22.271 rows=6 loops=3)
              Filter: (customer_id = 77)
              Rows Removed by Filter: 333328
Planning Time: 0.175 ms
Execution Time: 29.174 ms"""
assert read_plan(one) == {"ms": 29.174, "scans": ["orders"], "thrown": 999984, "guess": 1.8}, read_plan(one)
two = """Nested Loop  (cost=0.42..88.79 rows=4 width=59) (actual time=0.025..9.500 rows=2000 loops=1)
  ->  Seq Scan on customers c  (cost=0.00..1.05 rows=1 width=8) (actual time=0.010..0.020 rows=0 loops=1)
        Filter: (city = 'Abha'::text)
        Rows Removed by Filter: 5
  ->  Index Scan using orders_customer_idx on orders  (cost=0.42..8.44 rows=20 width=59) (actual time=0.003..0.004 rows=10 loops=1)
        Filter: (status = 'open'::text)
        Rows Removed by Filter: 7
Execution Time: 9.612 ms"""
assert read_plan(two) == {"ms": 9.612, "scans": ["customers"], "thrown": 12, "guess": 500.0}, read_plan(two)` },
      [B('امشِ على السطور، واحفظ آخر `loops` رأيته، فسطر `Rows Removed` بعده.', 'Go line by line, and keep the last `loops` that you saw, as a `Rows Removed` line comes after it.'), B('كل سطر عقدة: `re.search(r"rows=(\\d+) .*actual time=\\S+ rows=(\\d+) loops=(\\d+)", line)`.', 'Each line of a node: `re.search(r"rows=(\\d+) .*actual time=\\S+ rows=(\\d+) loops=(\\d+)", line)`.')],
      `import re

def read_plan(text):
    plan, loops = {"ms": 0.0, "scans": [], "thrown": 0, "guess": 1.0}, 1
    for line in text.splitlines():
        if node := re.search(r"rows=(\\d+) .*actual time=\\S+ rows=([\\d.]+) loops=(\\d+)", line):
            expected, found, loops = max(float(node[1]), 1), max(float(node[2]), 1), int(node[3])
            plan["guess"] = max(plan["guess"], expected / found, found / expected)
        if scan := re.search(r"Seq Scan on (\\w+)", line):
            plan["scans"].append(scan[1])
        if thrown := re.search(r"Rows Removed by Filter: (\\d+)", line):
            plan["thrown"] += int(thrown[1]) * loops
        if done := re.search(r"Execution Time: ([\\d.]+) ms", line):
            plan["ms"] = float(done[1])
    return plan`)
  ],
  code: [
    C(B('`again.py`: معاملة تُعاد إن التقى اثنان', '`again.py`: a transaction that runs again if two people met'), `"""again.py: does a piece of work in one transaction, and does it once more if the database says that two people met."""
import random
import time

from psycopg.errors import DeadlockDetected, LockNotAvailable, SerializationFailure

TRY_AGAIN = (DeadlockDetected, SerializationFailure, LockNotAvailable)


def again(pool, work, *args, tries=5):
    """work(conn, *args) runs from its first line each time, so it must do nothing but database work: no mail, no payment."""
    for attempt in range(1, tries + 1):
        try:
            with pool.connection() as conn:
                return work(conn, *args)
        except TRY_AGAIN:                                    # the transaction was taken back, so nothing is half done
            if attempt == tries:
                raise
            time.sleep(random.uniform(0, 0.05 * 2 ** attempt))      # not all at the same moment again


def sell(conn, items):
    """items: {sku: qty}. All of it, or none. Always in the order of the sku, so two orders do not wait for each other."""
    for sku in sorted(items):
        cursor = conn.execute("update stock set qty = qty - %s where sku = %s and qty >= %s", (items[sku], sku, items[sku]))
        if cursor.rowcount == 0:
            raise ValueError(f"not enough of {sku}")         # leaves the transaction, and what was taken goes back`, { show: 1 }),
    C(B('أربعة أسئلة حين تبطؤ القاعدة', 'Four questions for when the database is slow'), `-- Who is waiting, and for whom? Run it while something stands still.
select waiting.pid, left(waiting.query, 60) as waits, now() - waiting.query_start as since,
       blocker.pid as blocked_by, blocker.state, left(blocker.query, 60) as its_last_command
from pg_stat_activity waiting
cross join unnest(pg_blocking_pids(waiting.pid)) as b(pid)
join pg_stat_activity blocker on blocker.pid = b.pid;

-- Transactions that somebody forgot to end. The remedy is in the program. To end one now: select pg_terminate_backend(pid).
select pid, now() - xact_start as open_for, left(query, 60) as last_command
from pg_stat_activity
where state = 'idle in transaction' and now() - xact_start > interval '1 minute'
order by open_for desc;

-- Large tables that are read from start to end, again and again: perhaps an index is missing.
select relname, seq_scan, idx_scan, n_live_tup as rows, pg_size_pretty(pg_relation_size(relid)) as size
from pg_stat_user_tables
where n_live_tup > 10000 and seq_scan > 100
order by seq_scan * n_live_tup desc
limit 10;

-- Indexes that nobody uses, but each new row has to be written into. Keep the keys and the unique ones: they are rules.
select s.relname, s.indexrelname, pg_size_pretty(pg_relation_size(s.indexrelid)) as size
from pg_stat_user_indexes s
join pg_index i using (indexrelid)
where s.idx_scan = 0 and not i.indisunique
order by pg_relation_size(s.indexrelid) desc;`, { show: 1, lang: 'sql' })
  ],
  words: [
    W('selective', 'انتقائي: شرط يبقي صفوفاً قليلة، فينفعه الفهرس', 'leaving only a few rows, so an index helps', 'The condition is not selective: it matches 99 of 100 rows.'),
    W('sequential scan', 'قراءة الجدول كله من أوله إلى آخره', 'reading a whole table from start to end', 'A sequential scan of a small table is fine.'),
    W('keyset pagination', 'صفحات تبدأ بعد آخر صف رأيته', 'pages that begin after the last row that you saw', 'With keyset pagination, page 5,000 is as fast as page one.'),
    W('lost update', 'تغيير ضاع لأن آخر كتب فوقه', 'a change that vanished because another was written over it', 'Two people saved the form, and it ended in a lost update.'),
    W('row lock', 'قفل على صف واحد حتى تنتهي معاملتك', 'a lock on a single row until your transaction ends', 'Hold a row lock for as short a time as you can.'),
    W('optimistic locking', 'لا تقفل، بل اكشف عند الحفظ أن غيرك سبقك', 'locking nothing, and finding out on saving that somebody was faster', 'Optimistic locking uses a version number in each row.')
  ],
  read: [
    R('PostgreSQL: Using EXPLAIN', 'https://www.postgresql.org/docs/16/using-explain.html', 'اقرأ القسم 14.1.2 عن EXPLAIN ANALYZE، ثم الباقي حين تحتاج إليه.', 'Read part 14.1.2 on EXPLAIN ANALYZE, and the rest when you need it.'),
    R('Use The Index, Luke!', 'https://use-the-index-luke.com/no-offset', 'صفحة قصيرة عن الصفحات بلا offset، من كتاب مجاني كامل عن الفهارس.', 'A short page on pages without an offset, from a complete free book on indexes.')
  ],
  challenge: B('خذ أكثر ثلاثة أسئلة تكراراً في مشروعك، وضعها في جدول فيه مليون صف مصنوع. اكتب لكل منها عدد `Buffers` قبل الفهرس وبعده. ثم اكتب اختباراً يبيع آخر قطعة لعشرين خيطاً معاً، ويثبت أن واحداً فقط أخذها.',
    'Take the three most frequent questions of your project, and put a million made-up rows into their tables. Write down the number of `Buffers` of each, before the index and after it. Then write a test that sells the last piece to twenty threads at once, and proves that only one of them got it.'),
  quiz: [
    Q(B('سؤال كل صفحة: `where customer_id = 7 order by at desc limit 10`. أي فهرس؟', 'The question of each page is `where customer_id = 7 order by at desc limit 10`. Which index?'), ['`(customer_id, at desc)`', '`(at desc, customer_id)`', '`(customer_id)`, `(at)`', '`(id, customer_id, at)`'], B('المساواة أولاً، ثم الترتيب. يقف عند العميل، ويقرأ عشرة صفوف مرتبة جاهزة، ويتوقف.', 'What is equal comes first, and then the order. It goes to the customer, reads ten rows that are already in order, and stops.')),
    Q(B('يوجد فهرس على `at`، والسؤال `where at::date = \'2026-06-01\'` بطيء. لماذا؟', 'There is an index on `at`, and `where at::date = \'2026-06-01\'` is slow. Why?'), [B('الدالة حول العمود تخفيه عن الفهرس', 'The function hides the column from the index'), B('الفهارس لا تعمل مع التواريخ إطلاقاً', 'Indexes do not work with dates at all'), B('الجدول يحتاج إلى `analyze` بعد كل سؤال', 'The table needs an `analyze` after each question'), B('لا يوجد `limit` في آخر السؤال', 'There is no `limit` at the end of the question')], B('اكتب مدى: من أول اليوم إلى أول التالي. من 52 إلى أقل من 1 ميلي ثانية في مثالنا.', 'Write a range: from the start of the day to the start of the next. From 52 to less than 1 millisecond in our example.')),
    Q(B('ثمانية خيوط تشغّل هذا معاً، والعدد 10. ما الخطر؟\n\n```\nqty = conn.execute("select qty from stock where sku = \'P1\'").fetchone()[0]\nif qty >= 1:\n    conn.execute("update stock set qty = %s where sku = \'P1\'", (qty - 1,))\n```', 'Eight threads run this together, with 10 in stock. What is the danger?\n\n```\nqty = conn.execute("select qty from stock where sku = \'P1\'").fetchone()[0]\nif qty >= 1:\n    conn.execute("update stock set qty = %s where sku = \'P1\'", (qty - 1,))\n```'), [B('يُباع أكثر من الموجود', 'More is sold than there is'), B('ينزل العدد تحت الصفر', 'The number goes below zero'), B('يحدث قفل متبادل', 'There is a deadlock'), B('ترفض القاعدة السؤال الثاني', 'The database refuses the second question')], B('يقرأ الجميع 10 ويكتبون 9: ثماني مبيعات، ونقصت قطعة واحدة. اجعلها update واحدة فيها الشرط.', 'All read 10 and write 9: eight sales, and one piece less. Make it a single update with the condition in it.')),
    Q(B('صفحات بـ `offset`، ووصل طلب جديد بين الصفحة 1 و2. ماذا ترى؟', 'There are pages with an `offset`, and a new order comes in between pages 1 and 2. What do you see?'), [B('آخر طلب رأيته يظهر ثانية', 'The last order that you saw appears again'), B('الطلب الجديد في أول الصفحة 2', 'The new order at the top of page 2'), B('خطأ: تغيّر الجدول أثناء القراءة', 'An error: the table changed while reading'), B('لا فرق، فالقاعدة تتذكر مكانك', 'No difference, as the database remembers your place')], B('نزل كل شيء خطوة، والقاعدة تعد من جديد. ومع where (at, id) < (...) تبدأ من حيث توقفت.', 'Everything moved down by one, and the database counts anew. With a where (at, id) < (...) you begin where you stopped.')),
    Q(B('طلبان: الأول يأخذ P1 ثم P2، والثاني P2 ثم P1. أحدهما يفشل بـ `DeadlockDetected`. ما العلاج؟', 'Two orders: the first takes P1 and then P2, the second P2 and then P1. One fails with a `DeadlockDetected`. What is the remedy?'), [B('ترتيب واحد: `sorted(items)`', 'One order: `sorted(items)`'), B('مجمّع اتصالات أكبر للجميع', 'A larger pool of connections'), B('وقت أطول قبل أن يُكتشف القفل', 'A longer time before it is found'), B('فهرس على `sku`', 'An index on `sku`')], B('حين يبدأ الجميع بـ P1 ينتظر الثاني من البداية، ولا يمسك شيئاً يريده الأول.', 'When everybody begins with P1, the second one waits at the start, and holds nothing that the first one wants.')),
    Q(B('في الخطة: `Rows Removed by Filter: 333328`. ماذا يعني؟', 'A plan says `Rows Removed by Filter: 333328`. What does that mean?'), [B('قرأ صفوفاً كثيرة ورماها', 'It read many rows, and threw them away'), B('حذف هذه الصفوف من الجدول', 'It deleted these rows from the table'), B('صفوف معطلة تحتاج إلى إصلاح', 'Broken rows that need a repair'), B('ما وفّره عليك الفهرس', 'What the index saved you')], B('عمل ضائع: قُرئت ولم توافق الشرط. فهرس يذهب إلى الصفوف المطلوبة يزيله.', 'Work for nothing: they were read, and did not fit the condition. An index that goes to the wanted rows removes it.')),
    T(B('أكمل: خذ مهمة، وتجاوز ما يمسكه غيرك: ‏`select id from jobs where done_by is null limit 1 for update ____`', 'Complete it: take a job, and pass over those that others hold: `select id from jobs where done_by is null limit 1 for update ____`'), ['skip locked'], B('بدونها يقف كل العمال خلف المهمة الأولى نفسها.', 'Without it, all workers stand behind the same first job.')),
    T(B('أكمل: نفّذ السؤال، واعرض خطته وما لمسه من صفحات: ‏`explain (____, buffers) select ...`', 'Complete it: run the question, and show its plan and the pages that it touched: `explain (____, buffers) select ...`'), ['analyze'], B('وبلا analyze ترى توقعاً فقط، دون تنفيذ. وهذا ما تريده مع delete.', 'Without an analyze you see only an expectation, and nothing runs. That is what you want with a delete.')),
    O(B('صفحة بطيئة. رتّب ما تفعله.', 'A page is slow. Put in order what you do.'), [B('أجد السؤال البطيء', 'Find the slow question'), B('أقرأ خطته مع `explain (analyze, buffers)`', 'Read its plan with an `explain (analyze, buffers)`'), B('أضيف الفهرس الذي يحتاج إليه', 'Add the index that it needs'), B('أقرأ الخطة ثانية: هل استُعمل؟', 'Read the plan again: is it used?')], B('والخطوة الأخيرة هي التي تُنسى: فهرس لا يُستعمل يكلّف في كل كتابة ولا يعطي شيئاً.', 'The last step is the one that people forget: an index that is not used costs something with each write, and gives nothing.'))
  ]
};
