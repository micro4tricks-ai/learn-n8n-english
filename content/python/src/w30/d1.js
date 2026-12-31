// Python week 30, day 1 — PostgreSQL from Python: a server and its address, what psycopg does differently from sqlite3, a transaction after an error, a pool, COPY.
// Checked 2026-12-31 with Python 3.14.10, psycopg 3.3.11 and PostgreSQL 16.15 in Docker. The examples need a server, so the page only shows them; the drills run in the page. Times: a busy laptop with six cores.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('PostgreSQL من بايثون', 'PostgreSQL from Python'),
  goal: B('تشغّل خادم PostgreSQL على حاسوبك، وتسأله من بايثون بأمان، وتعرف ماذا يحدث للمعاملة بعد خطأ، وتستعير الاتصالات بدل أن تفتحها، وتُدخل مئة ألف صف في لحظة.',
    'You run a PostgreSQL server on your computer, ask it from Python safely, know what happens to a transaction after an error, borrow connections instead of opening them, and bring in a hundred thousand rows in a moment.'),
  learn: [
    L(B('خادم، لا ملف', 'A server, not a file'),
      B('في الأسبوع 18 كانت قاعدة البيانات ملفاً. **PostgreSQL** برنامج يعمل وحده، وتتصل به البرامج كلها عبر الشبكة. تنتقل إليه حين يكتب كثيرون معاً، أو حين يعمل برنامجك على أكثر من حاسوب، أو حين تريد قواعد أقوى على بياناتك.\n\nشغّله بأمر واحد (تعلمت Docker في الأسبوع 24):\n\n```\ndocker run -d --name shop-db -e POSTGRES_PASSWORD=practice -e POSTGRES_DB=shop -p 127.0.0.1:5440:5432 -v shop-db:/var/lib/postgresql/data postgres:16\npip install "psycopg[binary,pool]"\n```\n\n- `127.0.0.1:` قبل المنفذ: لا يراه إلا حاسوبك.\n- `-v`: تبقى البيانات إن حُذفت الحاوية.\n- كلمة السر هذه للتدريب فقط.\n\n**العنوان سطر واحد**، فيه كل شيء:\n\n```\npostgresql://postgres:practice@127.0.0.1:5440/shop\n           المستخدم  السر      الخادم    المنفذ القاعدة\n```\n\nضعه في `.env` باسم `DATABASE_URL`، ولا تضعه في الكود، ولا تطبعه في السجل: كلمة السر داخله. وإن كان فيها `@` أو `/` فاكتبها بـ `urllib.parse.quote(..., safe="")`، وإلا فهم البرنامج أن نصفها اسم الخادم.\n\n**لماذا `127.0.0.1` وليس `localhost`؟** على ويندوز يجرّب `localhost` العنوان الجديد `::1` أولاً. ولأننا فتحنا المنفذ على `127.0.0.1` وحده، انتظر كل اتصال عندنا **ثانيتين** قبل أن ينجح. ولا خطأ يظهر، فقط برنامج بطيء.',
        'In week 18 the database was a file. **PostgreSQL** is a program that runs by itself, and all your programs connect to it over the network. You move to it when many people write at once, when your program runs on more than one computer, or when you want stronger rules for your data.\n\nOne command starts it (you met Docker in week 24):\n\n```\ndocker run -d --name shop-db -e POSTGRES_PASSWORD=practice -e POSTGRES_DB=shop -p 127.0.0.1:5440:5432 -v shop-db:/var/lib/postgresql/data postgres:16\npip install "psycopg[binary,pool]"\n```\n\n- The `127.0.0.1:` before the port: only your own computer can see it.\n- The `-v`: the data stays when the container is removed.\n- This password is for practice only.\n\n**The address is a single line** with everything in it:\n\n```\npostgresql://postgres:practice@127.0.0.1:5440/shop\n             user     password server    port database\n```\n\nPut it into the `.env` as `DATABASE_URL`, and not into the code, and do not print it into a log: the password is in it. If the password has an `@` or a `/` in it, write it with `urllib.parse.quote(..., safe="")`, or half of it will be taken for the name of the server.\n\n**Why `127.0.0.1` and not `localhost`?** On Windows, `localhost` first tries the newer address `::1`. As we opened the port on `127.0.0.1` alone, each connection waited **two seconds** here before it worked. No error shows, only a slow program.'),
      `import os

import psycopg
from psycopg.rows import dict_row

url = os.environ["DATABASE_URL"]        # postgresql://postgres:practice@127.0.0.1:5433/shop
with psycopg.connect(url, row_factory=dict_row, connect_timeout=5) as conn:
    conn.execute("drop table if exists customers")
    conn.execute("""
        create table customers (
            id bigint generated always as identity primary key,
            name text not null,
            city text)""")
    row = conn.execute("insert into customers (name, city) values (%s, %s) returning id, name", ("Sara", "Abha")).fetchone()
    print(row)
    print(conn.execute("show server_version").fetchone())
# the end of the with-block commits, and closes the connection`,
      B('كتب `-p 5440:5432` على خادم مستأجر. فتح Docker المنفذ للعالم كله رغم الجدار الناري، ووجدت البرامج الآلية القاعدة وكلمة سرها `postgres` في يوم.', 'They wrote `-p 5440:5432` on a rented server. Docker opened the port to the whole world in spite of the firewall, and within a day automatic programs had found the database, whose password was `postgres`.'), { show: 1 }),
    L(B('ما الذي يختلف عن sqlite3؟', 'What is different from sqlite3?'),
      B('المكتبة هي `psycopg` (النسخة 3). ستجد كوداً قديماً كثيراً بـ `psycopg2`، وهي سابقتها.\n\n| | sqlite3 | psycopg |\n|---|---|---|\n| مكان القيمة | `?` | `%s` لكل الأنواع |\n| علامة `%` في السؤال | عادية | تُكتب `%%` إن كانت هناك قيم |\n| قائمة قيم | `in (?, ?, ?)` | `= any(%s)` وقائمة واحدة |\n| صفوف بأسماء | `sqlite3.Row` | `row_factory=dict_row` |\n| نص في عمود أعداد | يُقبل (إلا في STRICT) | خطأ |\n| نهاية `with` | تحفظ ولا تغلق | تحفظ **وتغلق** |\n\nو`%s` ليست تنسيق نصوص بايثون. لا تضع حولها علامات تنصيص، ولا تستعمل `%` بين السؤال والقيم، بل فاصلة. القيم تسافر إلى الخادم **منفصلة** عن السؤال، فلا يستطيع نص خبيث أن يصير جزءاً منه.\n\nأما اسم العمود فليس قيمة. إن جاء من المستخدم فاختره من قائمة مسموحة، أو استعمل `psycopg.sql.Identifier`.\n\n**الأنواع تعود كما هي:** التاريخ `datetime`، و`jsonb` قاموس، و`numeric` هو `Decimal`. وهذه مفاجأة: مجموع عمود `bigint` يعود `Decimal`، فلا يقبله `json.dumps`. اكتب `sum(halalas)::bigint`.\n\n**والأخطاء لها أسماء:** `psycopg.errors.UniqueViolation` و`CheckViolation` وغيرها. و`error.diag.constraint_name` يقول أي قاعدة كُسرت. لا تبحث في نص الرسالة، فقد تأتي بلغة أخرى.',
        'The library is `psycopg` (version 3). You will find much old code with `psycopg2`, the one before it.\n\n| | sqlite3 | psycopg |\n|---|---|---|\n| the place of a value | `?` | `%s`, for every type |\n| a `%` in the question | ordinary | is written `%%` if there are values |\n| a list of values | `in (?, ?, ?)` | `= any(%s)`, and one list |\n| rows with names | `sqlite3.Row` | `row_factory=dict_row` |\n| a text in a column of numbers | is accepted (but not with STRICT) | an error |\n| the end of the `with` | saves, and does not close | saves **and closes** |\n\nThe `%s` is not the text formatting of Python. Put no quotes around it, and no `%` between the question and the values, but a comma. The values travel to the server **apart** from the question, so no nasty text can become a part of it.\n\nThe name of a column is not a value. If it comes from a user, choose it from a list of allowed names, or use a `psycopg.sql.Identifier`.\n\n**The types come back as they are:** a date is a `datetime`, a `jsonb` a dictionary, and a `numeric` a `Decimal`. Here is a surprise: the sum of a `bigint` column comes back as a `Decimal`, which `json.dumps` does not accept. Write `sum(halalas)::bigint`.\n\n**Errors have names:** `psycopg.errors.UniqueViolation`, `CheckViolation` and more. The `error.diag.constraint_name` says which rule was broken. Do not search in the text of the message, it may come in another language.'),
      `import os

import psycopg

with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
    print(conn.execute("select 1 + %s, now()::date > '2020-01-01', 100::bigint * 3, sum(x) from (values (1), (2)) t(x)", (4,)).fetchone())
    names = ["Sara", "Omar"]
    print(conn.execute("select name from customers where name = any(%s)", (names,)).fetchall())
    print(conn.execute("select count(*) from customers where name like 'S%%' and city = %s", ("Abha",)).fetchone())
    for sql, values in [("select * from customers where name = %s", "Sara"),
                        ("select * from customers where name in %s", (("Sara", "Omar"),)),
                        ("select * from customers where id = %s", ("one",))]:
        try:
            with conn.transaction():
                conn.execute(sql, values)
        except (psycopg.Error, TypeError) as error:
            print(type(error).__name__, "|", str(error).splitlines()[0])`,
      B('كتب `(name)` وظنها tuple. هي النص نفسه فقط، وترفضه psycopg بخطأ واضح. الفاصلة هي التي تصنع tuple: `(name,)`.', 'They wrote `(name)` and took it for a tuple. It is only the text itself, and psycopg refuses it with a clear error. It is the comma that makes a tuple: `(name,)`.'), { show: 1 }),
    L(B('خطأ واحد يوقف المعاملة كلها', 'One error stops the whole transaction'),
      B('أول سطر تنفذه يفتح **معاملة** (transaction)، وتبقى مفتوحة حتى `commit` أو `rollback` أو نهاية `with`.\n\nوهنا أكبر فرق عن SQLite: إن فشل سطر واحد، فالمعاملة كلها **معطلة**. كل ما بعده يعطي:\n\n```\ncurrent transaction is aborted, commands ignored until end of transaction block\n```\n\nهذه الرسالة ليست المشكلة. المشكلة في خطأ **قبلها** ابتلعه أحد بـ `except: pass`. ابحث عنه.\n\nتريد أن يفشل صف ويبقى غيره؟ ضعه في نقطة حفظ (savepoint):\n\n```\nwith conn.transaction():\n    conn.execute(...)\n```\n\nداخل معاملة مفتوحة، `conn.transaction()` تضع نقطة حفظ: عند الخطأ ترجع إليها، وتبقى المعاملة سليمة.\n\n**ولا تنم داخل معاملة.** معاملة مفتوحة تمسك أقفالاً، وتمنع القاعدة من تنظيف الصفوف القديمة. فلا تطلب صفحة من الإنترنت، ولا تنتظر المستخدم، بين أول سؤال والـ `commit`. اطلب أولاً، ثم افتح، واكتب، واحفظ. وقد تكون المعاملة مفتوحة بسبب `select` وحده! هذا ما يفاجئ أكثر الناس.',
        'The first line that you run opens a **transaction**, and it stays open until a `commit`, a `rollback`, or the end of the `with`.\n\nHere is the greatest difference from SQLite: if a single line fails, the whole transaction is **out of order**. Everything after it gives:\n\n```\ncurrent transaction is aborted, commands ignored until end of transaction block\n```\n\nThat message is not the problem. The problem is an error **before** it, which somebody swallowed with an `except: pass`. Look for that one.\n\nDo you want one row to fail and the others to stay? Put it behind a savepoint:\n\n```\nwith conn.transaction():\n    conn.execute(...)\n```\n\nInside of an open transaction, a `conn.transaction()` sets a savepoint: after an error it goes back to that point, and the transaction stays healthy.\n\n**And do not sleep in a transaction.** An open one holds locks, and keeps the database from cleaning up old rows. So do not ask for a web page, and do not wait for a user, between the first question and the `commit`. Ask first, and then open, write and save. A mere `select` is enough to open a transaction! That is what surprises most people.'),
      `import os

import psycopg

with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
    conn.execute("create temp table payments (id int primary key, halalas bigint not null check (halalas > 0))")
    conn.commit()

    conn.execute("insert into payments values (1, 5000)")
    try:
        conn.execute("insert into payments values (2, -5)")
    except psycopg.errors.CheckViolation as error:
        print(error.sqlstate, error.diag.constraint_name)
    try:
        conn.execute("select count(*) from payments")
    except psycopg.errors.InFailedSqlTransaction as error:
        print(error)
    conn.rollback()                                         # payment 1 is gone too

    refused = []
    for payment in [(1, 5000), (2, -5), (3, 700), (1, 5000)]:
        try:
            with conn.transaction():                        # a savepoint for each row
                conn.execute("insert into payments values (%s, %s)", payment)
        except psycopg.errors.IntegrityError as error:
            refused.append((payment, error.diag.constraint_name))
    conn.commit()
    print(conn.execute("select * from payments").fetchall())
    print(refused)`,
      B('برنامج يقرأ طلباً، ثم يسأل خدمة الشحن، ثم يكتب. بطؤت الخدمة دقيقتين، فبقيت عشرون معاملة مفتوحة، وتوقف الموقع كله، وخدمة الشحن ليست جزءاً منه أصلاً.', 'A program reads an order, asks the shipping service, and then writes. The service was slow for two minutes, so twenty transactions stayed open and the whole site stood still, although shipping was not even a part of it.'), { show: 1 }),
    L(B('الاتصال غالٍ: استعره من مجمّع', 'A connection is expensive: borrow it from a pool'),
      B('كل اتصال جديد فيه مصافحة وكلمة سر وعملية جديدة على الخادم. والخادم يقبل عدداً محدوداً، وهو 100 في الإعداد الأصلي. فبرنامج ويب يفتح اتصالاً لكل طلب يصير بطيئاً، ثم يتوقف في أول ازدحام.\n\n**المجمّع** (pool) يفتح بضعة اتصالات مرة واحدة، ويعيرها:\n\n```\nwith pool.connection() as conn:\n    conn.execute(...)\n```\n\nعند نهاية `with`: حُفظ العمل، أو تراجع إن حدث خطأ، وعاد الاتصال إلى المجمّع.\n\n- **واحد للبرنامج كله**، يُفتح عند البداية، لا داخل كل دالة.\n- `max_size` صغير: 5 أو 10. اتصالات أكثر من أنوية الخادم بكثير لا تسرّع شيئاً. واضرب في عدد نسخ برنامجك: 4 نسخ في 10 تساوي 40.\n- `timeout`: من لا يجد اتصالاً خلال ثوان يأخذ `PoolTimeout`. وهذا خبر مفيد: شخص ما يمسك اتصالاً ولا يعيده.\n- `check=ConnectionPool.check_connection`: يتأكد أن الاتصال ما زال حياً قبل أن يعيره، فلا تفشل أول عملية بعد إعادة تشغيل الخادم.\n\n**الثمن الذي تدفعه دائماً هو الرحلة.** كل سؤال يذهب إلى الخادم ويعود. وإن كان في مدينة أخرى فقد تكون الرحلة 20 جزءاً من ألف من الثانية. سؤال واحد عن 500 صف أسرع بكثير من 500 سؤال.',
        'Each new connection means a handshake, a password, and a new process on the server. The server accepts only so many of them, 100 with its original settings. So a web program that opens a connection for each request gets slow, and then stands still in the first rush.\n\n**A pool** opens a few connections once, and lends them out:\n\n```\nwith pool.connection() as conn:\n    conn.execute(...)\n```\n\nAt the end of the `with` the work is saved, or taken back after an error, and the connection has returned to the pool.\n\n- **One for the whole program**, opened at its start, and not in each function.\n- A small `max_size`: 5 or 10. Many more connections than the server has cores make nothing faster. And multiply by the copies of your program: 4 copies with 10 are 40.\n- The `timeout`: whoever finds no connection within a few seconds gets a `PoolTimeout`. That is useful news: somebody holds a connection and does not give it back.\n- `check=ConnectionPool.check_connection`: makes sure that the connection is still alive before lending it, so that the first work after a restart of the server does not fail.\n\n**What you always pay is the journey.** Each question goes to the server and comes back. If that is in another city, the journey may take 20 thousandths of a second. One question about 500 rows is far faster than 500 questions.'),
      `import os
import time

import psycopg
from psycopg_pool import ConnectionPool, PoolTimeout

url = os.environ["DATABASE_URL"]


def milliseconds(work, times=40):
    start = time.perf_counter()
    for _ in range(times):
        work()
    return (time.perf_counter() - start) / times * 1000


def new_each_time():
    with psycopg.connect(url) as conn:
        conn.execute("select 1")


with ConnectionPool(url, min_size=2, max_size=5, timeout=1) as pool:
    pool.wait()

    def from_the_pool():
        with pool.connection() as conn:                     # commits, and gives it back
            conn.execute("select 1")

    print(f"a new connection {milliseconds(new_each_time):.1f} ms, from the pool {milliseconds(from_the_pool):.1f} ms")

    taken = [pool.getconn() for _ in range(5)]
    try:
        from_the_pool()
    except PoolTimeout as error:
        print("PoolTimeout:", error)
    for conn in taken:
        pool.putconn(conn)`,
      B('فتح المجمّع داخل الدالة التي تجيب كل طلب. فصار لكل زائر خمسة اتصالات بدل واحد، وقالت القاعدة `too many clients already` مع الزائر العشرين.', 'They opened the pool inside of the function that answers each request. Now each visitor had five connections and not one, and at the twentieth visitor the database said `too many clients already`.'), { show: 1 }),
    L(B('مئة ألف صف: `COPY`', 'A hundred thousand rows: `COPY`'),
      B('قسنا إدخال 100 ألف صف على حاسوب محمول مشغول:\n\n| الطريقة | الوقت |\n|---|---|\n| `execute` لكل صف | نحو خمس دقائق |\n| `executemany` | 7 ثوان |\n| `COPY` | أقل من ربع ثانية |\n\nالصفوف نفسها، والجدول نفسه. الفرق في عدد الرحلات: مئة ألف، ثم دفعات، ثم رحلة واحدة متصلة. وأرقامك ستختلف، لكن الترتيب لن يتغير.\n\n```\nwith cur.copy("copy lines (sku, qty) from stdin") as copy:\n    for row in rows:\n        copy.write_row(row)\n```\n\n`write_row` تكتب `None` كناقص، وتحمي النصوص التي فيها أسطر أو فواصل. و`rows` تستطيع أن تكون مولّداً، فلا تحمل الملف كله.\n\n**لكن `COPY` لا تعرف الرحمة:** صف واحد خاطئ يُسقط الكل. ولا تعرف `on conflict`. فالطريقة المعتادة **غرفة انتظار**:\n\n1. `COPY` إلى جدول مؤقت، وكل أعمدته نصوص، فلا شيء يُرفض.\n2. اسأله: كم صفاً لا يصلح، ولماذا؟\n3. `insert into ... select ... on conflict do update` من الصالح وحده، وفي معاملة واحدة.\n\nستجدها كاملة في «كود جاهز» أدناه. وانتبه إلى صف مكرر داخل الملف نفسه: `on conflict` ترفض أن تعدّل الصف مرتين في أمر واحد، فخذ آخر واحد بـ `distinct on`.',
        'We measured bringing in 100 thousand rows on a busy laptop:\n\n| The way | The time |\n|---|---|\n| an `execute` for each row | about five minutes |\n| an `executemany` | 7 seconds |\n| a `COPY` | less than a quarter of a second |\n\nThe same rows, and the same table. The difference is the number of journeys: a hundred thousand, then in batches, then a single one that keeps flowing. Your numbers will differ, but not their order.\n\n```\nwith cur.copy("copy lines (sku, qty) from stdin") as copy:\n    for row in rows:\n        copy.write_row(row)\n```\n\nA `write_row` writes `None` as a missing value, and protects texts with line ends or tabs in them. The `rows` may be a generator, so you never hold the whole file.\n\n**But a `COPY` knows no mercy:** a single wrong row brings all of it down. And it knows no `on conflict`. So the usual way is a **waiting room**:\n\n1. A `COPY` into a temporary table whose columns are all texts, so that nothing is refused.\n2. Ask it: how many rows are no good, and why?\n3. An `insert into ... select ... on conflict do update` from the good ones alone, in a single transaction.\n\nYou find the whole of it below, under the ready code. Watch out for a row that is twice in the same file: `on conflict` refuses to change a row twice in one command, so take the last one with a `distinct on`.'),
      `import os
import time

import psycopg

rows = [(f"P{n % 5000:04}", n % 90 + 1) for n in range(100_000)]
with psycopg.connect(os.environ["DATABASE_URL"]) as conn, conn.cursor() as cur:
    cur.execute("create temp table lines (sku text not null, qty int not null)")

    start = time.perf_counter()
    for row in rows[:5_000]:
        cur.execute("insert into lines values (%s, %s)", row)
    print(f"execute, one by one:  {(time.perf_counter() - start) * 20:6.1f} s for 100,000")

    start = time.perf_counter()
    cur.executemany("insert into lines values (%s, %s)", rows)
    print(f"executemany:          {time.perf_counter() - start:6.1f} s")

    start = time.perf_counter()
    with cur.copy("copy lines (sku, qty) from stdin") as copy:
        for row in rows:
            copy.write_row(row)
    print(f"copy:                 {time.perf_counter() - start:6.1f} s")
    print(cur.execute("select count(*) from lines").fetchone())`,
      B('أدخل ملف الأسعار بـ `COPY` في الجدول الحي بعد `delete from products`. الصف 40 ألفاً فيه نص مكان السعر، ففشل الأمر. وكان قد كتب `commit` بعد الحذف «للأمان»، فبقي المتجر بلا أصناف.', 'They brought a price list into the live table with a `COPY`, after a `delete from products`. Row 40 thousand had a text in place of the price, and the command failed. They had written a `commit` after the delete “to be safe”, and the shop was left without products.'), { show: 1 })
  ],
  practice: [
    P('شغّل الخادم بالأمر أعلاه، ثم `docker exec -it shop-db psql -U postgres shop`، واكتب `\\dt` ثم `\\q`.', 'Start the server with the command above, then `docker exec -it shop-db psql -U postgres shop`, and type `\\dt` and then `\\q`.', '`Did not find any relations.`: القاعدة تعمل، ولا جداول فيها بعد.', '`Did not find any relations.`: the database works, and has no tables yet.'),
    P('قس اتصالاً بـ `localhost`، وآخر بـ `127.0.0.1`.', 'Measure a connection to `localhost`, and another to `127.0.0.1`.', 'على ويندوز وبهذا الأمر: نحو ثانيتين مقابل أجزاء من مئة من الثانية. على لينكس وماك قد لا تجد فرقاً.', 'On Windows, and with this command: about two seconds against a few hundredths. On Linux and macOS you may see no difference.'),
    P('اكتب كلمة سر خاطئة في العنوان، ثم منفذاً خاطئاً، ثم قاعدة لا وجود لها. اقرأ الرسائل الثلاث.', 'Write a wrong password into the address, then a wrong port, and then a database that does not exist. Read the three messages.', '`password authentication failed`، ثم `Connection refused`، ثم `database ... does not exist`. كل منها يقول أين المشكلة.', '`password authentication failed`, then `Connection refused`, then `database ... does not exist`. Each says where the trouble is.'),
    P('افتح طرفيتين بـ `psql`. في الأولى `begin;` ثم `insert`. ابحث عن الصف في الثانية، ثم اكتب `commit;` في الأولى وابحث ثانية.', 'Open two terminals with `psql`. In the first one, a `begin;` and an `insert`. Look for the row in the second, then write `commit;` in the first, and look again.', 'لا يظهر الصف قبل الـ commit، ويظهر بعده.', 'The row does not show before the commit, and it shows after it.'),
    P('نفّذ سطراً خاطئاً داخل `begin;` في `psql`، ثم `select 1;`.', 'Run a wrong line after a `begin;` in `psql`, and then a `select 1;`.', '`current transaction is aborted`. وعلامة السطر صارت `shop=!#`. اكتب `rollback;`.', '`current transaction is aborted`. The prompt has become `shop=!#`. Write `rollback;`.'),
    P('أدخل ملف CSV عندك بالطرق الثلاث، وقس كلاً منها.', 'Bring in a CSV of yours in the three ways, and measure each.', 'الترتيب نفسه: `COPY` أولاً بفارق كبير.', 'The same order: `COPY` is first, by a long way.')
  ],
  drills: [
    D(B('اكتب `address(user, password, host, port, name)` التي تعطي عنوان PostgreSQL ولو كان في كلمة السر أي رمز، و`for_log(url)` التي تعيد العنوان نفسه و`***` مكان كلمة السر.', 'Write `address(user, password, host, port, name)`, which gives the PostgreSQL address with any sign in the password, and `for_log(url)`, which returns the same address with `***` in place of the password.'),
      `from urllib.parse import quote, urlsplit

def address(user, password, host, port, name):
    return f"postgresql://{user}:{password}@{host}:{port}/{name}"

def for_log(url):
    return url`,
      { test: `from urllib.parse import unquote
url = address("shop app", "p@ss/w:rd#1%", "127.0.0.1", 5440, "shop")
got = urlsplit(url)
assert (got.hostname, got.port, got.path) == ("127.0.0.1", 5440, "/shop"), url
assert unquote(got.username) == "shop app" and unquote(got.password) == "p@ss/w:rd#1%", url
assert "+" not in url, "a space is %20 here, and not a plus"
line = for_log(url)
assert "***" in line and "127.0.0.1:5440/shop" in line and "ss" not in line.replace("postgresql", ""), line
assert for_log("postgresql://me:me@me:1/me") == "postgresql://me:***@me:1/me"
assert for_log("postgresql://db.local/shop") == "postgresql://db.local/shop", "no password, nothing to hide"` },
      [B('`quote(password, safe="")` تحمي حتى الـ `/`.', 'A `quote(password, safe="")` protects even the `/`.'), B('`replace` قد يغيّر أكثر من كلمة السر. قسّم العنوان بـ `urlsplit`، وغيّر `netloc` بـ `_replace`، ثم `geturl()`.', 'A `replace` may change more than the password. Split the address with `urlsplit`, change the `netloc` with `_replace`, and then `geturl()`.')],
      `from urllib.parse import quote, urlsplit

def address(user, password, host, port, name):
    return f"postgresql://{quote(user, safe='')}:{quote(password, safe='')}@{host}:{port}/{quote(name, safe='')}"

def for_log(url):
    parts = urlsplit(url)
    if parts.password is None:
        return url
    before, _, after = parts.netloc.rpartition("@")
    return parts._replace(netloc=before.partition(":")[0] + ":***@" + after).geturl()`),
    D(B('عندك أسئلة كُتبت لـ sqlite3. اكتب `for_psycopg(sql)`: كل `?` تصير `%s`، وكل `%` تصير `%%`. أما `?` داخل نص بين علامتي `\'` فتبقى كما هي.', 'You have questions that were written for sqlite3. Write `for_psycopg(sql)`: each `?` becomes a `%s`, and each `%` a `%%`. But a `?` within a text between two `\'` stays as it is.'),
      `def for_psycopg(sql):
    return sql.replace("?", "%s")`,
      { test: `cases = {
    "select * from t where a = ? and b = ?": "select * from t where a = %s and b = %s",
    "select * from t where name like 'S%' and a = ?": "select * from t where name like 'S%%' and a = %s",
    "select 'why?' , ?": "select 'why?' , %s",
    "select 'it''s ok?' where x = ?": "select 'it''s ok?' where x = %s",
    "select 10 % 3": "select 10 %% 3", "": "",
}
for old, new in cases.items():
    assert for_psycopg(old) == new, (for_psycopg(old), new)` },
      [B('امش حرفاً حرفاً، ومتغير يقول: هل أنا داخل نص؟ كل `\'` تقلبه.', 'Go sign by sign, with a variable that says: am I inside of a text? Each `\'` turns it around.'), B('`\'\'` داخل النص تقلبه مرتين، فيعود كما كان. لا تحتاج إلى حالة خاصة.', 'A `\'\'` inside of a text turns it around twice, so it is as before. No special case is needed.')],
      `def for_psycopg(sql):
    result, inside = [], False
    for sign in sql:
        if sign == "'":
            inside = not inside
        if sign == "?" and not inside:
            result.append("%s")
        elif sign == "%":
            result.append("%%")
        else:
            result.append(sign)
    return "".join(result)`),
    D(B('نقطة الحفظ موجودة في SQLite أيضاً. أصلح `load(db, payments)`: كل صف وحده: الصالح يبقى، والمرفوض يعود في قائمة `(رقم الدفعة, رسالة الخطأ)`. والكل يُحفظ في النهاية مرة واحدة. الاتصال مفتوح بـ `isolation_level=None`، فأنت تكتب `begin` و`savepoint` بنفسك.', 'SQLite has savepoints too. Repair `load(db, payments)`: each row for itself: the good ones stay, and the refused ones come back in a list of `(number of the payment, text of the error)`. All of it is saved once, at the end. The connection was opened with `isolation_level=None`, so you write the `begin` and the `savepoint` yourself.'),
      `import sqlite3

def load(db, payments):
    refused = []
    db.execute("begin")
    for payment in payments:
        try:
            db.execute("insert into payments values (?, ?)", payment)
            db.execute("insert into log values (?)", (payment[0],))
        except sqlite3.IntegrityError as error:
            refused.append((payment[0], str(error)))
    return refused`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript("""create table payments (id integer primary key, halalas integer not null check (halalas > 0));
create table log (id integer primary key);
insert into log values (4);""")
got = load(db, [(1, 500), (2, -5), (3, 70), (4, 90), (1, 1), (5, 10)])
assert [number for number, _ in got] == [2, 4, 1], got
assert "CHECK" in got[0][1] and "log.id" in got[1][1], got
assert not db.in_transaction, "save it at the end"
rows = [r[0] for r in db.execute("select id from payments order by id")]
assert rows == [1, 3, 5], f"payment 4 was refused by the log, so it must not be in payments: {rows}"
assert [r[0] for r in db.execute("select id from log order by id")] == [1, 3, 4, 5]
assert load(db, []) == [] and not db.in_transaction` },
      [B('قبل كل صف: `savepoint one`. وبعد النجاح: `release one`.', 'Before each row a `savepoint one`, and a `release one` after it worked.'), B('عند الخطأ: `rollback to one` ثم `release one`. وفي النهاية `commit`.', 'After an error: a `rollback to one`, and then a `release one`. At the end, a `commit`.')],
      `import sqlite3

def load(db, payments):
    refused = []
    db.execute("begin")
    for payment in payments:
        db.execute("savepoint one")
        try:
            db.execute("insert into payments values (?, ?)", payment)
            db.execute("insert into log values (?)", (payment[0],))
        except sqlite3.IntegrityError as error:
            db.execute("rollback to one")
            refused.append((payment[0], str(error)))
        db.execute("release one")
    db.execute("commit")
    return refused`),
    D(B('ابنِ مجمّعاً صغيراً: `Pool(make, size, timeout)`. الاتصال يُصنع بـ `make()` عند أول حاجة فقط، ولا يزيد العدد على `size`. و`with pool.connection() as c`: عند النجاح `c.commit()`، وعند أي خطأ `c.rollback()` ثم يمر الخطأ، وفي الحالتين يعود الاتصال. وإن لم يفرغ واحد خلال `timeout` فـ `TimeoutError`.', 'Build a small pool: `Pool(make, size, timeout)`. A connection is made with `make()` only when it is first needed, and there are never more than `size`. In a `with pool.connection() as c`: a `c.commit()` when all went well, and after any error a `c.rollback()`, and the error goes on; in both cases the connection returns. If none gets free within the `timeout`, a `TimeoutError`.'),
      `import queue
from contextlib import contextmanager

class Pool:
    def __init__(self, make, size, timeout=1.0):
        self.make, self.timeout = make, timeout
        self.free = queue.Queue()

    @contextmanager
    def connection(self):
        c = self.make()
        yield c
        c.commit()`,
      { test: `class Fake:
    made = 0
    def __init__(self):
        Fake.made += 1
        self.log = []
    def commit(self): self.log.append("commit")
    def rollback(self): self.log.append("rollback")
pool = Pool(Fake, 2, timeout=0.05)
assert Fake.made == 0, "nothing is made before it is needed"
with pool.connection() as a:
    pass
with pool.connection() as b:
    assert b is a, "lend out the one that came back"
assert Fake.made == 1 and a.log == ["commit", "commit"], a.log
try:
    with pool.connection() as c:
        raise KeyError("x")
except KeyError:
    pass
else:
    raise AssertionError("the error has to go on")
assert c.log[-1] == "rollback" and c.log.count("commit") == 2, c.log
with pool.connection() as one, pool.connection() as two:
    assert one is not two and Fake.made == 2
    try:
        with pool.connection():
            raise AssertionError("there are only two")
    except TimeoutError:
        pass
with pool.connection() as one, pool.connection() as two:
    assert Fake.made == 2, "after the timeout, both must be free again"` },
      [B('`queue.LifoQueue` تعطي آخر ما دخل أولاً. ضع فيها `size` مرات `None` عند البداية، ومن يأخذ `None` يصنع اتصالاً.', 'A `queue.LifoQueue` gives out the last one that came in. Put `None` into it `size` times at the start. Whoever takes a `None` makes a connection.'), B('`queue.get(timeout=...)` ترفع `queue.Empty`. والإرجاع في `finally`.', 'A `queue.get(timeout=...)` raises a `queue.Empty`. The return belongs into a `finally`.')],
      `import queue
from contextlib import contextmanager

class Pool:
    def __init__(self, make, size, timeout=1.0):
        self.make, self.timeout = make, timeout
        self.free = queue.LifoQueue()
        for _ in range(size):
            self.free.put(None)

    @contextmanager
    def connection(self):
        try:
            c = self.free.get(timeout=self.timeout)
        except queue.Empty:
            raise TimeoutError(f"no connection within {self.timeout} s") from None
        try:
            if c is None:
                c = self.make()
            try:
                yield c
            except BaseException:
                c.rollback()
                raise
            c.commit()
        finally:
            self.free.put(c)`),
    D(B('ماذا ترسل `COPY` عبر الشبكة؟ نصاً: صف في كل سطر، وبين الأعمدة Tab، والناقص `\\N`. اكتب `copy_text(rows)`. وداخل النصوص: `\\` تصير `\\\\`، وTab تصير `\\t`، ونهاية السطر `\\n`، و`\\r` كذلك. والمنطقي `t` و`f`.', 'What does a `COPY` send over the network? Text: a row in each line, a tab between the columns, and `\\N` for a missing value. Write `copy_text(rows)`. Within the texts a `\\` becomes `\\\\`, a tab `\\t`, a line end `\\n`, and so with a `\\r`. True and False are `t` and `f`.'),
      `def copy_text(rows):
    return "\\n".join("\\t".join(str(value) for value in row) for row in rows)`,
      { test: `assert copy_text([("P1", 3), ("P2", None)]) == "P1\\t3\\nP2\\t\\\\N\\n", repr(copy_text([("P1", 3), ("P2", None)]))
assert copy_text([("a\\tb", "c\\nd", "e\\\\f", "g\\rh")]) == "a\\\\tb\\tc\\\\nd\\te\\\\\\\\f\\tg\\\\rh\\n"
assert copy_text([("\\\\N", "")]) == "\\\\\\\\N\\t\\n", "the text \\\\N is not a missing value, and an empty text is not one either"
assert copy_text([(True, False, 1, 0)]) == "t\\tf\\t1\\t0\\n"
assert copy_text(iter([])) == ""` },
      [B('ابدأ بـ `\\`، ثم البقية. لو بدأت بغيرها لتضاعفت العلامات التي وضعتها أنت.', 'Begin with the `\\`, and then the others. Otherwise you double the signs that you have put in yourself.'), B('`True` هي `1` أيضاً عند المقارنة. اسأل `value is True`.', 'In a comparison, `True` is also `1`. Ask `value is True`.')],
      `def copy_text(rows):
    def one(value):
        if value is None:
            return "\\\\N"
        if value is True or value is False:
            return "t" if value else "f"
        text = str(value).replace("\\\\", "\\\\\\\\")
        return text.replace("\\t", "\\\\t").replace("\\n", "\\\\n").replace("\\r", "\\\\r")
    return "".join("\\t".join(one(value) for value in row) + "\\n" for row in rows)`)
  ],
  code: [
    C(B('`db.py`: المكان الوحيد الذي يعرف القاعدة', '`db.py`: the only place that knows the database'), `"""db.py: the only place in the program that knows how to reach the database."""
import os
from collections.abc import Iterator
from contextlib import contextmanager

import psycopg
from psycopg.rows import DictRow, dict_row
from psycopg_pool import ConnectionPool


def _configure(conn: psycopg.Connection[DictRow]) -> None:
    conn.execute("set timezone to 'Asia/Riyadh'")
    conn.execute("set statement_timeout to '15s'")                       # no question may run for ever
    conn.execute("set idle_in_transaction_session_timeout to '30s'")     # and nobody may fall asleep in a transaction
    conn.commit()


pool = ConnectionPool(
    os.environ["DATABASE_URL"], connection_class=psycopg.Connection[DictRow],
    kwargs={"row_factory": dict_row, "connect_timeout": 5, "application_name": "shop"},
    min_size=2, max_size=5, timeout=5, configure=_configure, check=ConnectionPool.check_connection, open=False)


@contextmanager
def transaction() -> Iterator[psycopg.Connection[DictRow]]:
    """All of it is saved at the end, or none of it."""
    with pool.connection() as conn:
        yield conn


if __name__ == "__main__":
    with pool:                                                           # open it once, when the program starts
        with transaction() as db:
            print(db.execute("select current_setting('TimeZone') as zone, current_setting('statement_timeout') as longest").fetchone())
        try:
            with transaction() as db:
                db.execute("create temp table half (x int)")
                raise RuntimeError("something went wrong in between")
        except RuntimeError:
            with transaction() as db:
                print(db.execute("select to_regclass('half') as half").fetchone())`, { show: 1 }),
    C(B('ملف CSV كبير إلى جدول حي، عبر غرفة انتظار', 'A large CSV into a live table, through a waiting room'), `"""A large CSV into a table that is in use: COPY into a waiting room, look at it, and then move it in one step."""
import csv
import io
import os

import psycopg


def load(conn: psycopg.Connection, file) -> dict[str, int]:
    with conn.transaction(), conn.cursor() as cur:
        cur.execute("create temp table waiting (line bigint generated always as identity, sku text, price text)")
        rows = csv.reader(file)
        next(rows)                                                       # the names of the columns
        with cur.copy("copy waiting (sku, price) from stdin") as copy:
            for sku, price in rows:
                copy.write_row((sku.strip() or None, price.strip() or None))
        good = r"sku is not null and price ~ '^[0-9]{1,9}(\\.[0-9]{1,2})?$'"
        refused = cur.execute(f"select count(*) from waiting where ({good}) is not true").fetchone()[0]
        written = cur.execute(f"""
            insert into products as p (sku, halalas)
            select distinct on (sku) sku, (price::numeric * 100)::bigint from waiting where {good} order by sku, line desc
            on conflict (sku) do update set halalas = excluded.halalas where p.halalas <> excluded.halalas""").rowcount
        cur.execute("drop table waiting")
    return {"refused": refused, "written": written}


if __name__ == "__main__":
    text = "sku,price\\n0007,12.50\\n0008,3\\n0007,13.00\\n,5\\n0009,twelve\\n"
    with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
        conn.execute("create temp table products (sku text primary key, halalas bigint not null)")
        print(load(conn, io.StringIO(text)), conn.execute("select * from products order by sku").fetchall())
        print(load(conn, io.StringIO(text)))                             # the same file again changes nothing`, { show: 1 })
  ],
  words: [
    W('connection string', 'سطر واحد فيه عنوان القاعدة واسم المستخدم وكلمة السر', 'a single line with the address of a database, the user and the password', 'The connection string comes from the environment, never from the code.'),
    W('savepoint', 'نقطة حفظ داخل معاملة، نرجع إليها بعد خطأ', 'a point inside a transaction to which you can go back', 'Each row gets its own savepoint, so one bad row does not stop the rest.'),
    W('connection pool', 'مجمّع اتصالات مفتوحة تُستعار وتُعاد', 'a few open connections that are lent out and given back', 'The connection pool was empty, because one function never returned its connection.'),
    W('network latency', 'زمن الرحلة إلى الخادم والعودة منه', 'the time that a message needs to the server and back', 'With a network latency of 20 ms, five hundred small queries take ten seconds.'),
    W('staging table', 'جدول انتظار تدخله البيانات قبل فحصها', 'a table where data waits until it has been checked', 'We load the file into a staging table first, and only then into products.'),
    W('aborted transaction', 'معاملة تعطلت بعد خطأ، ولا تقبل إلا التراجع', 'a transaction that is out of order after an error, and accepts only a rollback', 'An aborted transaction refuses every command until you roll it back.')
  ],
  read: [
    R('psycopg 3: Basic module usage', 'https://www.psycopg.org/psycopg3/docs/basic/usage.html', 'الاتصال والتنفيذ، وماذا يحدث في نهاية with. ومن القائمة الجانبية: Transactions management.', 'Connecting, running, and what happens at the end of the with. Then “Transactions management” from the menu at the side.'),
    R('psycopg 3: Connection pools', 'https://www.psycopg.org/psycopg3/docs/advanced/pool.html', 'خاصة الجزء عن حجم المجمّع، وعن الاتصالات الميتة.', 'Above all the parts about the size of a pool, and about dead connections.')
  ],
  challenge: B('خذ قاعدة SQLite من مشروع سابق، وانقل جدولاً منها إلى PostgreSQL بـ `COPY`، داخل معاملة واحدة. ثم قارن: عدد الصفوف، ومجموع عمود المال، وأول عشرة صفوف. كم قيمة رفضتها PostgreSQL وكانت SQLite تقبلها؟',
    'Take an SQLite database from an earlier project, and move one of its tables to PostgreSQL with a `COPY`, in a single transaction. Then compare the number of rows, the sum of the money column, and the first ten rows. How many values did PostgreSQL refuse that SQLite had accepted?'),
  quiz: [
    Q(B('الرسالة `current transaction is aborted, commands ignored` ظهرت في السطر 40. أين المشكلة؟', 'The message `current transaction is aborted, commands ignored` appears at line 40. Where is the problem?'), [B('في سطر قبله فشل بصمت', 'In an earlier line that failed'), B('في السطر 40 نفسه', 'In line 40 itself'), B('الخادم توقف عن العمل', 'The server has stopped'), B('المجمّع لم يبق فيه اتصال', 'The pool has no connection left')], B('أول خطأ يعطّل المعاملة، وكل ما بعده يُرفض. ابحث عن except ابتلع الخطأ الأول.', 'The first error puts the transaction out of order, and all after it is refused. Look for the except that swallowed it.')),
    Q(B('كيف تختار العملاء الذين أرقامهم في القائمة `ids` بـ psycopg؟', 'With psycopg, how do you choose the customers whose numbers are in the list `ids`?'), ['`where id = any(%s)`, `(ids,)`', '`where id in %s`, `(ids,)`', '`where id in (%s)`, `ids`', "`where id in ('%s')`, `(ids,)`"], B('قائمة بايثون تصير مصفوفة PostgreSQL، وany تبحث فيها. وتعمل مع قائمة فارغة أيضاً.', 'A Python list becomes a PostgreSQL array, and any looks into it. It works with an empty list, too.')),
    Q(B('تريد أن يفشل صف واحد من ألف، ويُحفظ الباقي. ماذا تفعل؟', 'One row of a thousand may fail, and the others are to be saved. What do you do?'), [B('`with conn.transaction():` حول كل صف', 'A `with conn.transaction():` around each row'), B('`try` و`except: pass` حول كل صف وحدهما', 'Only a `try` with an `except: pass` around each row'), B('`conn.rollback()` بعد كل خطأ', 'A `conn.rollback()` after each error'), B('أكتب الصفوف بـ `executemany`', 'Write the rows with an `executemany`')], B('نقطة حفظ لكل صف. أما rollback فيرمي كل الصفوف السابقة أيضاً.', 'A savepoint for each row. A rollback would throw away all the earlier rows as well.')),
    Q(B('أين تفتح مجمّع الاتصالات في برنامج ويب؟', 'Where do you open the pool of a web program?'), [B('مرة واحدة عند البداية', 'Once, when the program starts'), B('في الدالة التي تجيب كل طلب', 'In the function that answers a request'), B('قبل كل سؤال مباشرة', 'Right before each question'), B('في كل ملف يحتاج إلى القاعدة', 'In each file that needs the database')], B('فائدته أن الاتصالات تبقى مفتوحة بين الطلبات. مجمّع لكل طلب أسوأ من لا مجمّع.', 'Its use is that connections stay open between the requests. A pool for each request is worse than none.')),
    Q(B('لماذا `COPY` أسرع بكثير من `execute` لكل صف؟', 'Why is a `COPY` so much faster than an `execute` for each row?'), [B('رحلة واحدة بدل الآلاف', 'One journey in place of thousands'), B('لأنها لا تفحص القيود', 'It does not check the constraints'), B('لأنها تكتب في الذاكرة فقط', 'It writes only into memory'), B('لأنها تستعمل خيوطاً كثيرة', 'It uses many threads')], B('القيود تُفحص كالمعتاد. الذي يختفي هو انتظار الجواب بعد كل صف.', 'The constraints are checked as always. What is gone is the wait for an answer after each row.')),
    Q(B('الموقع يتوقف كلما بطؤت خدمة الشحن. الكود يقرأ الطلب، ثم يسأل الخدمة، ثم يكتب، داخل `with pool.connection()` واحد. ما الإصلاح؟', 'The site stands still whenever the shipping service is slow. The code reads the order, asks the service, and writes, all in a single `with pool.connection()`. What is the remedy?'), [B('اسأل الخدمة خارج الـ `with`', 'Ask the service outside of the `with`'), B('كبّر `max_size` من 5 إلى 100', 'Raise the `max_size` from 5 to 100'), B('زد `timeout` في المجمّع', 'Give the pool a longer `timeout`'), B('استعمل `executemany`', 'Use an `executemany`')], B('الاتصال محجوز طوال الانتظار. اقرأ وأغلق، ثم اسأل الخدمة، ثم افتح ثانية واكتب.', 'The connection is taken for as long as you wait. Read and close, ask the service, and then open again and write.')),
    T(B('أكمل العلامة التي توضع مكان القيمة في psycopg: ‏`conn.execute("select * from t where id = ____", (5,))`', 'Complete the sign for the place of a value in psycopg: `conn.execute("select * from t where id = ____", (5,))`'), ['%s'], B('وهي نفسها للأعداد والنصوص والتواريخ، وبلا علامات تنصيص حولها.', 'It is the same for numbers, texts and dates, with no quotes around it.')),
    T(B('أكمل: صفوف على شكل قواميس: ‏`psycopg.connect(url, row_factory=____)`', 'Complete it: rows as dictionaries: `psycopg.connect(url, row_factory=____)`'), ['dict_row', 'psycopg.rows.dict_row', 'rows.dict_row'], B('من psycopg.rows. ومعها class_row(Product) التي تعطي كائناً من صنفك.', 'It comes from psycopg.rows, as does class_row(Product), which gives an object of your own class.')),
    O(B('رتّب خطوات إدخال ملف كبير بأمان.', 'Put the steps of bringing in a large file safely in order.'), [B('جدول مؤقت، كل أعمدته نصوص', 'A temporary table with only text columns'), B('`COPY` من الملف إليه', 'A `COPY` from the file into it'), B('عدّ الصفوف التي لا تصلح', 'Count the rows that are no good'), B('`insert ... select ... on conflict` للصالح', 'An `insert ... select ... on conflict` for the good ones'), B('`commit`', '`commit`')], B('فلا يرى أحد جدولاً نصف محدّث، والمرفوض معدود ومعروف.', 'So nobody sees a table that is half updated, and what was refused is counted and known.'))
  ]
};
