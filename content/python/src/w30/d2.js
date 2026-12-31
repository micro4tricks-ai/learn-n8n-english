// Python week 30, day 2 — tables that refuse wrong data: types that fit, named rules, rules between rows, jsonb with measure, and one command where people write two.
// Checked 2026-12-31 with PostgreSQL 16.15, psycopg 3.3.11 and Python 3.14.10. The examples need a server, so the page only shows them; the drills run in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('جداول ترفض البيانات الخاطئة', 'Tables that refuse wrong data'),
  goal: B('تختار نوعاً يناسب كل عمود، وتكتب قواعد لا يستطيع أي برنامج أن يكسرها، ومنها قواعد بين الصفوف، وتترجم الخطأ إلى جملة يفهمها المستخدم.',
    'You choose a type that fits each column, write rules that no program can break, among them rules between rows, and turn the error into a sentence that a user understands.'),
  learn: [
    L(B('النوع أول قاعدة', 'The type is the first rule'),
      B('كل برنامج يكتب في قاعدتك فيه خطأ لم يُكتشف بعد. والجدول آخر من يستطيع أن يقول لا. وأول «لا» هي النوع:\n\n| ما تخزنه | النوع | لا تستعمل |\n|---|---|---|\n| رقم الصف | `bigint generated always as identity` | `serial` في جدول جديد |\n| مال | `bigint` بالهللات، أو `numeric(12, 2)` | `float8` |\n| لحظة حدثت | `timestamptz` | `timestamp` |\n| يوم | `date` | نصاً |\n| نص | `text` | `varchar(255)` بلا سبب |\n| نعم أو لا | `boolean` | 0 و1 |\n| حالة | `text` مع `check` | رقماً لا يعرف أحد معناه |\n\n**لماذا `bigint` لا `int`؟** يقف `int` عند 2,147,483,647. جدول حركات كبير يصل إليها، ويومها يتوقف الإدخال كله، وتغيير النوع في جدول كبير يقفله دقائق أو ساعات.\n\n**`timestamptz` لا يخزن المنطقة.** يخزن اللحظة نفسها بـ UTC، ويعرضها بمنطقة الاتصال. وهذا ما تريده. لكن تحويلها إلى يوم **يعتمد على منطقة الاتصال**: طلب في الرياض الساعة 1:30 ليلاً يوم 2 مارس، يومه على خادم UTC هو 1 مارس. فقل المنطقة دائماً:\n\n```\n(created_at at time zone \'Asia/Riyadh\')::date\n```\n\n**والقسمة:** `7 / 2` تعطي 3، كما في لغات كثيرة وليس كما في بايثون.',
        'Each program that writes into your database has a mistake that nobody has found yet. The table is the last one that can say no. The first “no” is the type:\n\n| What you store | The type | Not this |\n|---|---|---|\n| the number of a row | `bigint generated always as identity` | `serial` in a new table |\n| money | `bigint` in halalas, or `numeric(12, 2)` | `float8` |\n| a moment that happened | `timestamptz` | `timestamp` |\n| a day | `date` | a text |\n| a text | `text` | `varchar(255)` for no reason |\n| yes or no | `boolean` | 0 and 1 |\n| a status | `text` with a `check` | a number that nobody can read |\n\n**Why `bigint`, and not `int`?** An `int` ends at 2,147,483,647. A large table of movements gets there, and on that day all inserting stops, and to change the type of a large table locks it for minutes or hours.\n\n**A `timestamptz` does not store a time zone.** It stores the moment itself, in UTC, and shows it in the time zone of the connection. That is what you want. But turning it into a day **depends on the time zone of the connection**: an order in Riyadh at 1:30 in the night of 2 March has the day 1 March on a server in UTC. So always say the zone:\n\n```\n(created_at at time zone \'Asia/Riyadh\')::date\n```\n\n**And dividing:** `7 / 2` gives 3, as in many languages, and not as in Python.'),
      `import os

import psycopg

with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
    conn.execute("set timezone to 'UTC'")
    print(conn.execute("select 0.1::float8 + 0.2::float8, 0.1::numeric + 0.2::numeric, 7 / 2").fetchone())
    order = "2026-03-02 01:30+03"                            # half past one at night, in Riyadh
    print(conn.execute("select %s::timestamptz::date, (%s::timestamptz at time zone 'Asia/Riyadh')::date", (order, order)).fetchone())
    for sql in ["select 2147483647 + 1", "select '12a'::int", "select '2026-02-30'::date"]:
        try:
            conn.execute(sql)
        except psycopg.Error as error:
            print(type(error).__name__, "|", error.diag.message_primary)`,
      B('خزّن وقت الموعد بـ `timestamp` بلا منطقة. انتقل الخادم من الرياض إلى سحابة على UTC، فوصلت رسائل التذكير بعد الموعد بثلاث ساعات.', 'They stored the time of an appointment as a `timestamp` with no zone. The server moved from Riyadh to a cloud on UTC, and the reminders came three hours after the appointment.'), { show: 1 }),
    L(B('قواعد لها أسماء', 'Rules with names'),
      B('خمس قواعد تعرفها من الأسبوع 18: `primary key` و`not null` و`unique` و`check` و`references`. والجديد طريقة استعمالها:\n\n**1. سمّ القاعدة.** `constraint positive_amount check (halalas > 0)`. يصل الاسم إلى بايثون في `error.diag.constraint_name`، فتعرف بالضبط ماذا حدث، وتحوّله إلى جملة للمستخدم (انظر «كود جاهز»).\n\n**2. قاعدة بين عمودين:** المدفوع له وقت دفع.\n\n```\ncheck (status = \'new\' or paid_at is not null)\n```\n\n**3. `unique` على جزء من الجدول.** عميل حُذف (حذفاً ناعماً، بـ `deleted_at`) ثم عاد بالبريد نفسه. القاعدة: بريد واحد بين **الأحياء**، بلا فرق بين حرف كبير وصغير:\n\n```\ncreate unique index one_live_email on customers (lower(email)) where deleted_at is null;\n```\n\n**4. `check` تسمح بالناقص!** `check (halalas > 0)` مع `null` جوابها «لا أدري»، ولا ترفض إلا «لا». فاكتب `not null` معها. وكذلك `unique` تقبل أكثر من `null`.\n\n**5. ماذا يحدث لأبناء الصف المحذوف؟** `on delete restrict` ترفض الحذف، و`cascade` تحذف الأبناء معه. الأولى لما له قيمة، مثل الطلبات. والثانية لما لا معنى له وحده، مثل سطور الطلب.\n\n**6. المفتاح الأجنبي لا يصنع فهرساً.** بدون `create index on orders (customer_id)` يقرأ حذف عميل واحد جدول الطلبات كله.',
        'You know five rules from week 18: `primary key`, `not null`, `unique`, `check` and `references`. What is new is how to use them:\n\n**1. Give the rule a name.** `constraint positive_amount check (halalas > 0)`. The name arrives in Python as `error.diag.constraint_name`, so you know exactly what happened, and turn it into a sentence for the user (see the ready code).\n\n**2. A rule between two columns:** what is paid has a time of payment.\n\n```\ncheck (status = \'new\' or paid_at is not null)\n```\n\n**3. `unique` on a part of the table.** A customer was deleted (softly, with a `deleted_at`), and came back with the same e-mail. The rule is: one e-mail among **the living**, with no difference between large and small letters:\n\n```\ncreate unique index one_live_email on customers (lower(email)) where deleted_at is null;\n```\n\n**4. A `check` lets the missing through!** For a `null`, the answer of `check (halalas > 0)` is “I do not know”, and it refuses only a “no”. So write a `not null` with it. A `unique`, too, accepts more than one `null`.\n\n**5. What happens to the children of a deleted row?** `on delete restrict` refuses the delete, and `cascade` deletes the children with it. The first is for what has a value, like orders. The second is for what means nothing by itself, like the lines of an order.\n\n**6. A foreign key makes no index.** Without a `create index on orders (customer_id)`, deleting a single customer reads the whole table of orders.'),
      `import os

import psycopg

SCHEMA = """
drop table if exists orders, customers;
create table customers (
    id bigint generated always as identity primary key,
    name text not null check (name <> ''),
    email text,
    deleted_at timestamptz
);
create unique index one_live_email on customers (lower(email)) where deleted_at is null;

create table orders (
    id bigint generated always as identity primary key,
    customer_id bigint not null references customers on delete restrict,
    status text not null default 'new' constraint known_status check (status in ('new', 'paid', 'sent')),
    halalas bigint not null constraint positive_amount check (halalas > 0),
    paid_at timestamptz,
    created_at timestamptz not null default now(),
    constraint paid_has_a_time check (status = 'new' or paid_at is not null)
);
create index on orders (customer_id);
"""

with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
    conn.execute(SCHEMA)
    conn.execute("insert into customers (name, email) values ('Sara', 'Sara@shop.sa'), ('Omar', null), ('Huda', null)")
    for sql in ["insert into customers (name, email) values ('Sara 2', 'sara@SHOP.sa')",
                "insert into orders (customer_id, halalas) values (99, 500)",
                "insert into orders (customer_id, halalas) values (1, 0)",
                "insert into orders (customer_id, halalas, status) values (1, 500, 'payed')",
                "insert into orders (customer_id, halalas, status) values (1, 500, 'paid')",
                "insert into orders (customer_id, halalas) values (1, 500)",
                "delete from customers where id = 1"]:
        try:
            print("ok:", conn.execute(sql).statusmessage)
        except psycopg.errors.IntegrityError as error:
            print(f"{type(error).__name__}: {error.diag.constraint_name}")`,
      B('فحص البريد المكرر في بايثون: `select`، ثم إن لم يوجد `insert`. ضغط زائر الزر مرتين، ففحص الطلبان معاً، ولم يجد أي منهما شيئاً، وكتب الاثنان.', 'They checked for a repeated e-mail in Python: a `select`, and if nothing was found an `insert`. A visitor pressed the button twice, both requests checked at the same moment, neither found anything, and both wrote.'), { show: 1 }),
    L(B('قاعدة بين الصفوف: لا تداخل', 'A rule between rows: no overlap'),
      B('في مشروع الأسبوع الماضي كان هناك فخ: عرضان على الصنف نفسه في يوم واحد. كتبنا فحصاً في بايثون، يعمل حين يعمل التقرير. والأفضل ألا يدخل العرض الثاني أصلاً.\n\n`unique` لا تكفي: التاريخان مختلفان، لكن الفترتين تتداخلان. وعند PostgreSQL قاعدة لهذا بالضبط:\n\n```\nconstraint one_offer_a_day\n    exclude using gist (sku with =, daterange(start, stop) with &&)\n```\n\nتُقرأ هكذا: **ارفض** صفاً إن وُجد آخر له `sku` **يساويه** (`=`)، وفترته **تتقاطع** معه (`&&`).\n\n- `daterange(start, stop)` فترة بدايتها داخلة ونهايتها خارجة، كما اتفقنا. فعرض يبدأ يوم ينتهي الأول مقبول.\n- للحظات بدل الأيام: `tstzrange(starts_at, ends_at)`.\n- تحتاج إلى `create extension btree_gist` مرة واحدة، لأن `=` على نص ليست من عمل هذا الفهرس عادة.\n- `@>` تسأل: هل في الفترة هذا اليوم؟\n\nالقاعدة نفسها تحمي غرفة من حجزين، وموظفاً من ورديتين، وسيارة من سائقين. وإن ألغي حجز؟ أضف `where (status <> \'cancelled\')` في آخرها.\n\nوهي تعمل ولو حجز شخصان في الجزء نفسه من الثانية. أما فحص بايثون فلا يستطيع هذا.',
        'There was a trap in the project of last week: two offers for the same item on one day. We wrote a check in Python, which works when the report runs. It is better if the second offer never gets in.\n\n`unique` is not enough: the dates are different, but the periods overlap. PostgreSQL has a rule for exactly this:\n\n```\nconstraint one_offer_a_day\n    exclude using gist (sku with =, daterange(start, stop) with &&)\n```\n\nRead it like this: **refuse** a row if there is another whose `sku` is **equal** (`=`), and whose period **overlaps** with it (`&&`).\n\n- `daterange(start, stop)` is a period with its start in it and its end out of it, as we agreed. So an offer that begins on the day on which the first one ends is accepted.\n- For moments in place of days: `tstzrange(starts_at, ends_at)`.\n- It needs a `create extension btree_gist` once, as an `=` on a text is not what this kind of index does by itself.\n- `@>` asks: is this day in the period?\n\nThe same rule protects a room from two bookings, an employee from two shifts, and a car from two drivers. And if a booking is cancelled? Add a `where (status <> \'cancelled\')` at its end.\n\nIt works even if two people book in the same fraction of a second. A check in Python cannot do that.'),
      `import os

import psycopg

with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
    conn.execute("create extension if not exists btree_gist")      # so that sku can be compared inside of the rule
    conn.execute("drop table if exists offers")
    conn.execute("""
        create table offers (
            id bigint generated always as identity primary key,
            sku text not null,
            percent int not null check (percent between 1 and 90),
            start date not null,
            stop date not null,
            check (start < stop),
            constraint one_offer_a_day exclude using gist (sku with =, daterange(start, stop) with &&)
        )""")
    add = "insert into offers (sku, percent, start, stop) values (%s, %s, %s, %s)"
    for offer in [("0007", 15, "2026-03-10", "2026-03-12"),
                  ("0007", 5, "2026-03-12", "2026-03-20"),             # begins on the day on which the other one ends
                  ("0008", 5, "2026-03-11", "2026-03-20"),             # another item
                  ("0007", 30, "2026-03-19", "2026-03-25")]:
        try:
            conn.execute(add, offer)
            print("ok     ", offer)
        except psycopg.errors.ExclusionViolation as error:
            print("refused", offer, error.diag.constraint_name)
    print(conn.execute("select percent from offers where sku = '0007' and daterange(start, stop) @> date '2026-03-12'").fetchall())`,
      B('كتب `daterange(start, stop, \'[]\')` بنهاية داخلة، وبقيت بقية البرنامج بنهاية خارجة. رُفضت عروض صحيحة تبدأ يوم ينتهي ما قبلها، وظن الفريق أن القاعدة معطلة فحذفها.', 'They wrote `daterange(start, stop, \'[]\')`, with the end in it, while the rest of the program had it out. Good offers that began when another ended were refused, the team thought that the rule was broken, and removed it.'), { show: 1 }),
    L(B('`jsonb`: للمختلف، لا للكسل', '`jsonb`: for what differs, not for laziness'),
      B('القميص له مقاس، والمصباح له قدرة، والعطر له حجم. هل تصنع ثلاثين عموداً أكثرها فارغ؟ هنا مكان `jsonb`: عمود فيه قاموس.\n\n| تكتب | يعطيك |\n|---|---|\n| `details->>\'color\'` | نصاً، أو `null` |\n| `details->\'watts\'` | القيمة بنوعها |\n| `details @> %s` مع `Jsonb({...})` | هل يحتوي هذا؟ |\n| `details ? \'watts\'` | هل المفتاح موجود؟ |\n| `details \\|\\| %s` | يضيف أو يغيّر مفاتيح |\n\nوللبحث السريع: `create index on products using gin (details)`، وتستعمله `@>` و`?`، لا `->>`.\n\n**ما تخسره:** لا نوع، ولا `not null`، ولا مفتاح أجنبي. والأسوأ: **خطأ في اسم المفتاح لا يعطي خطأ**. `details->>\'colour\'` تعطي `null` بهدوء، والتقرير يقول صفر.\n\nفالقاعدة:\n\n- تفلتر به، أو تجمعه، أو كل صف يملكه؟ **عمود.**\n- يختلف من صنف إلى صنف، وتعرضه فقط؟ `jsonb`.\n- رد خدمة خارجية، تحفظه كما وصل لتعود إليه؟ `jsonb`، بجانب الأعمدة التي استخرجتها منه.\n\nواكتب له على الأقل `check (jsonb_typeof(details) = \'object\')`. وهناك أيضاً نوع اسمه `json`، يحفظ النص كما هو، ولا تحتاج إليه غالباً.',
        'A shirt has a size, a lamp has watts, a perfume has a volume. Do you make thirty columns, most of them empty? This is the place for `jsonb`: a column with a dictionary in it.\n\n| You write | It gives you |\n|---|---|\n| `details->>\'color\'` | a text, or `null` |\n| `details->\'watts\'` | the value, with its type |\n| `details @> %s` with a `Jsonb({...})` | does it contain this? |\n| `details ? \'watts\'` | is the key there? |\n| `details \\|\\| %s` | adds or changes keys |\n\nTo search fast: `create index on products using gin (details)`. It serves `@>` and `?`, but not `->>`.\n\n**What you lose:** no type, no `not null`, no foreign key. And the worst: **a mistake in the name of a key is no error**. A `details->>\'colour\'` quietly gives `null`, and the report says zero.\n\nSo the rule is:\n\n- Do you filter by it, or add it up, or does each row have it? **A column.**\n- Does it differ from item to item, and you only show it? `jsonb`.\n- Is it the answer of an outside service, kept as it came so that you can go back to it? `jsonb`, next to the columns that you took out of it.\n\nWrite at least a `check (jsonb_typeof(details) = \'object\')` for it. There is also a type `json`, which keeps the text as it is, and you will hardly need it.'),
      `import os

import psycopg
from psycopg.types.json import Jsonb

with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
    conn.execute("drop table if exists products")
    conn.execute("""
        create table products (
            sku text primary key,
            halalas bigint not null check (halalas >= 0),
            details jsonb not null default '{}' check (jsonb_typeof(details) = 'object')
        )""")
    with conn.cursor() as cur:
        cur.executemany("insert into products values (%s, %s, %s)", [
            ("P1", 9900, Jsonb({"color": "black", "size": "XL", "tags": ["new", "gift"]})),
            ("P2", 4500, Jsonb({"color": "white", "watts": 60})),
            ("P3", 700, Jsonb({}))])
    print(conn.execute("select sku, details->>'color', details->'watts' from products order by sku").fetchall())
    print(conn.execute("select sku from products where details @> %s", (Jsonb({"tags": ["gift"]}),)).fetchall())
    print(conn.execute("select sku from products where details ? 'watts' and (details->>'watts')::int > 50").fetchall())
    conn.execute("update products set details = details || %s where sku = 'P3'", (Jsonb({"color": "blue"}),))
    print(conn.execute("select details from products where sku = 'P3'").fetchone())
    print(conn.execute("select count(*) from products where details->>'colour' = 'black'").fetchone(), "<- a name with a typo, and no error")
    try:
        conn.execute("insert into products values ('P4', 1, '[1, 2]')")
    except psycopg.errors.CheckViolation as error:
        print(error.diag.constraint_name)`,
      B('وضع كل شيء في عمود `data jsonb` واحد «كي يكون مرناً». بعد سنة كان السعر في بعض الصفوف نصاً، وفي بعضها عدداً، وفي بعضها تحت اسم `Price`. كانت المرونة ديناً.', 'They put everything into a single `data jsonb`, “to stay flexible”. After a year the price was a text in some rows, a number in others, and called `Price` in some more. The flexibility had been a debt.'), { show: 1 }),
    L(B('أمر واحد، حيث يكتب الناس اثنين', 'One command, where people write two'),
      B('«اقرأ، ثم قرر، ثم اكتب» فيها فجوة: بين القراءة والكتابة قد يغيّر شخص آخر الصف. وأمر واحد لا فجوة فيه، ورحلة واحدة بدل اثنتين.\n\n**أضف أو عدّل:**\n\n```\ninsert into stock as s (shop, sku, qty) values (%s, %s, %s)\non conflict (shop, sku) do update set qty = s.qty + excluded.qty\nreturning qty\n```\n\n`excluded` هو الصف الذي حاولت إدخاله. وتحتاج `on conflict` إلى `unique` أو `primary key` على الأعمدة نفسها.\n\n**بِع إن كان يكفي:**\n\n```\nupdate stock set qty = qty - 6\nwhere shop = \'S1\' and sku = \'0007\' and qty >= 6\nreturning qty\n```\n\nعاد صف؟ تم البيع، وهذا ما بقي. لم يعد شيء (`None`)؟ لا يكفي، ولم يتغير شيء. **الشرط داخل الأمر**، لا في بايثون قبله.\n\n**`returning` بعد كل كتابة** تعطيك ما كُتب فعلاً: الرقم الجديد، والقيم الأصلية، والناتج. فلا تكتب `select` بعدها أبداً.\n\n**وعدة خطوات في أمر:** `with gone as (delete ... returning *) insert into archive select * from gone` تنقل الصفوف إلى الأرشيف دون أن تضيع بين الأمرين.\n\nوملاحظة عن `on conflict do nothing`: إن كان الصف موجوداً فلا تعيد `returning` شيئاً. ورقم `identity` يُستهلك رغم ذلك، فالفجوات في الأرقام طبيعية. لا تبن عليها رقم فاتورة متسلسلاً.',
        '“Read, then decide, then write” has a gap in it: somebody else may change the row between the reading and the writing. A single command has no gap, and one journey in place of two.\n\n**Add it, or change it:**\n\n```\ninsert into stock as s (shop, sku, qty) values (%s, %s, %s)\non conflict (shop, sku) do update set qty = s.qty + excluded.qty\nreturning qty\n```\n\n`excluded` is the row that you tried to insert. An `on conflict` needs a `unique` or a `primary key` on the same columns.\n\n**Sell it if there is enough:**\n\n```\nupdate stock set qty = qty - 6\nwhere shop = \'S1\' and sku = \'0007\' and qty >= 6\nreturning qty\n```\n\nDid a row come back? It is sold, and this is what is left. Did nothing come back (`None`)? There is not enough, and nothing has changed. **The condition is in the command**, and not in Python before it.\n\n**A `returning` after each write** gives you what was really written: the new number, the default values, the result. So never write a `select` after it.\n\n**And several steps in a command:** `with gone as (delete ... returning *) insert into archive select * from gone` moves rows to the archive, and they cannot get lost between two commands.\n\nA note on `on conflict do nothing`: if the row is there, the `returning` gives nothing. The number of an `identity` is used up all the same, so gaps in the numbers are normal. Do not build a gapless invoice number on them.'),
      `import os

import psycopg

with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
    conn.execute("drop table if exists stock")
    conn.execute("""create table stock (shop text, sku text, qty int not null check (qty >= 0),
                    changed_at timestamptz not null default now(), primary key (shop, sku))""")
    receive = """
        insert into stock as s (shop, sku, qty) values (%s, %s, %s)
        on conflict (shop, sku) do update set qty = s.qty + excluded.qty, changed_at = now()
        returning qty, (xmax = 0) as is_new"""
    print(conn.execute(receive, ("S1", "0007", 5)).fetchone())
    print(conn.execute(receive, ("S1", "0007", 3)).fetchone())

    sell = "update stock set qty = qty - %(n)s where shop = %(shop)s and sku = %(sku)s and qty >= %(n)s returning qty"
    print(conn.execute(sell, {"shop": "S1", "sku": "0007", "n": 6}).fetchone())
    print(conn.execute(sell, {"shop": "S1", "sku": "0007", "n": 6}).fetchone(), "<- not enough, and nothing changed")

    print(conn.execute("""
        with gone as (delete from stock where qty < 5 returning shop, sku, qty)
        select count(*), sum(qty) from gone""").fetchone())`,
      B('كتب `on conflict do nothing` ثم `fetchone()[0]`. نجحت كل الاختبارات، لأن كل بريد فيها جديد. وأول عميل عاد أعطى `TypeError: \'NoneType\' object is not subscriptable`.', 'They wrote an `on conflict do nothing` and then `fetchone()[0]`. All tests passed, as each e-mail in them was new. The first customer who came back gave a `TypeError: \'NoneType\' object is not subscriptable`.'), { show: 1 })
  ],
  practice: [
    P('افتح `psql` واكتب `\\d orders` بعد تشغيل المثال الثاني.', 'Open `psql`, and type `\\d orders` after running the second example.', 'الأعمدة وأنواعها، ثم الفهارس، ثم كل قاعدة باسمها.', 'The columns with their types, then the indexes, and then each rule with its name.'),
    P('اكتب جدول `bookings` لغرف: لا حجزان متداخلان لغرفة واحدة، إلا إن أُلغي أحدهما.', 'Write a table `bookings` for rooms: no two bookings of a room overlap, unless one of them is cancelled.', '`exclude using gist (room with =, tstzrange(starts_at, ends_at) with &&) where (status <> \'cancelled\')`.', '`exclude using gist (room with =, tstzrange(starts_at, ends_at) with &&) where (status <> \'cancelled\')`.'),
    P('جرّب: `insert into orders (customer_id, halalas) values (1, null)` مرة مع `not null`، ومرة بدونها مع `check` وحدها.', 'Try `insert into orders (customer_id, halalas) values (1, null)` once with the `not null`, and once without it, with the `check` alone.', 'مع `check` وحدها يدخل الصف. الناقص لا يكسر `check`.', 'With the `check` alone the row gets in. A missing value does not break a `check`.'),
    P('خذ جدولاً من مشروعك، واكتب بجانب كل عمود: ما أسوأ قيمة تستطيع أن تدخل فيه اليوم؟', 'Take a table of a project of yours, and write next to each column: what is the worst value that could get into it today?', 'كل جواب هو قاعدة ناقصة. اكتب أهم ثلاث.', 'Each answer is a missing rule. Write the three most important ones.'),
    P('شغّل السؤال الثاني في «كود جاهز» على قاعدة عندك: مفاتيح أجنبية بلا فهرس.', 'Run the second question of the ready code on a database of yours: foreign keys without an index.', 'كل سطر يظهر يستحق `create index`، إلا في الجداول الصغيرة.', 'Each line that shows deserves a `create index`, except in small tables.'),
    P('نفّذ `insert ... on conflict do nothing returning id` مرتين للصف نفسه، ثم أدخل صفاً جديداً.', 'Run an `insert ... on conflict do nothing returning id` twice for the same row, and then insert a new one.', 'الثانية لا تعيد شيئاً، والصف الجديد يقفز رقمه بواحد.', 'The second one returns nothing, and the number of the new row jumps by one.')
  ],
  drills: [
    D(B('اكتب `SCHEMA` لحجز الغرف (SQLite، لكن القواعد نفسها): `rooms` باسم لا يتكرر. و`bookings` فيها `room_id` لغرفة موجودة، و`guest` ليس فارغاً، و`day`، و`status` واحد من `booked` و`cancelled` و`done`، و`rating` من 1 إلى 5 ولا يُكتب إلا مع `done`. ولا حجزان لغرفة واحدة في يوم واحد، إلا الملغى. ولا تُحذف غرفة لها حجوزات.', 'Write the `SCHEMA` for booking rooms (SQLite, but the same rules): `rooms`, with a name that does not repeat. `bookings` has a `room_id` of a room that exists, a `guest` that is not empty, a `day`, a `status` that is one of `booked`, `cancelled` and `done`, and a `rating` from 1 to 5 that is written only with `done`. No two bookings of a room on one day, except for cancelled ones. A room with bookings cannot be deleted.'),
      `SCHEMA = """
create table rooms (id integer primary key, name text not null);
create table bookings (
    id integer primary key,
    room_id integer,
    guest text,
    day text,
    status text,
    rating integer
);
"""`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("pragma foreign_keys = on")
db.executescript(SCHEMA)
def run(sql, *values):
    try:
        with db:
            db.execute(sql, values)
        return True
    except sqlite3.IntegrityError:
        return False
add = "insert into bookings (room_id, guest, day, status, rating) values (?, ?, ?, ?, ?)"
assert run("insert into rooms (id, name) values (1, 'Oud')") and run("insert into rooms (id, name) values (2, 'Amber')")
assert not run("insert into rooms (name) values ('Oud')"), "the name of a room does not repeat"
assert run(add, 1, "Sara", "2027-01-05", "cancelled", None) and run(add, 1, "Omar", "2027-01-05", "booked", None)
assert not run(add, 1, "Huda", "2027-01-05", "booked", None), "two bookings on one day"
assert not run(add, 1, "Huda", "2027-01-05", "done", 5), "done and booked on one day"
assert run(add, 2, "Huda", "2027-01-05", "booked", None), "another room is free"
assert run(add, 1, "Huda", "2027-01-05", "cancelled", None), "cancelled ones do not count"
assert not run(add, 9, "Ali", "2027-01-06", "booked", None), "no such room"
assert not run(add, None, "Ali", "2027-01-06", "booked", None), "a room is needed"
assert not run(add, 1, "", "2027-01-06", "booked", None) and not run(add, 1, None, "2027-01-06", "booked", None), "a guest is needed"
assert not run(add, 1, "Ali", None, "booked", None), "a day is needed"
assert not run(add, 1, "Ali", "2027-01-06", "payed", None) and not run(add, 1, "Ali", "2027-01-06", None, None), "the status"
assert not run(add, 1, "Ali", "2027-01-06", "booked", 5), "a rating before the stay"
assert run(add, 1, "Ali", "2027-01-06", "done", 5) and run(add, 1, "Ali", "2027-01-07", "done", None), "a rating may be missing"
assert not run(add, 1, "Ali", "2027-01-08", "done", 6) and not run(add, 1, "Ali", "2027-01-08", "done", 0), "1 to 5"
assert not run("delete from rooms where id = 1"), "this room has bookings"` },
      [B('حجز واحد حي: `create unique index ... on bookings (room_id, day) where status <> \'cancelled\'`.', 'One living booking: `create unique index ... on bookings (room_id, day) where status <> \'cancelled\'`.'), B('التقييم: `check (rating is null or (status = \'done\' and rating between 1 and 5))`.', 'The rating: `check (rating is null or (status = \'done\' and rating between 1 and 5))`.')],
      `SCHEMA = """
create table rooms (id integer primary key, name text not null unique);
create table bookings (
    id integer primary key,
    room_id integer not null references rooms on delete restrict,
    guest text not null check (guest <> ''),
    day text not null,
    status text not null check (status in ('booked', 'cancelled', 'done')),
    rating integer check (rating is null or (status = 'done' and rating between 1 and 5))
);
create unique index one_booking_a_day on bookings (room_id, day) where status <> 'cancelled';
"""`),
    D(B('اكتب `day_of(day, zone="Asia/Riyadh")`: تأخذ `date`، وتعيد لحظتين بـ UTC، `(start, stop)`، ليستعملهما السؤال `created_at >= %s and created_at < %s`. يجب أن تعمل مع أي منطقة، حتى في يوم تتغير فيه الساعة.', 'Write `day_of(day, zone="Asia/Riyadh")`: it takes a `date`, and returns two moments in UTC, `(start, stop)`, for the question `created_at >= %s and created_at < %s`. It has to work with any zone, even on a day when the clock is changed.'),
      `from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

def day_of(day, zone="Asia/Riyadh"):
    start = datetime(day.year, day.month, day.day)
    return start, start + timedelta(hours=24)`,
      { test: `from datetime import date, datetime, timezone, timedelta
start, stop = day_of(date(2027, 3, 2))
assert start == datetime(2027, 3, 1, 21, tzinfo=timezone.utc), start
assert stop == datetime(2027, 3, 2, 21, tzinfo=timezone.utc), stop
assert start.utcoffset() == timedelta(0) and stop.utcoffset() == timedelta(0), "return them in UTC"
start, stop = day_of(date(2026, 3, 29), "Europe/Paris")
assert stop - start == timedelta(hours=23), f"on that day the clock went forward: {stop - start}"
start, stop = day_of(date(2026, 10, 25), "Europe/Paris")
assert stop - start == timedelta(hours=25), stop - start
assert day_of(date(2026, 12, 31))[1] == day_of(date(2027, 1, 1))[0], "no gap and no overlap between two days"` },
      [B('النهاية ليست «24 ساعة بعد البداية»، بل بداية اليوم التالي.', 'The end is not “24 hours after the start”, but the start of the next day.'), B('`datetime.combine(day, time(), tzinfo=ZoneInfo(zone)).astimezone(timezone.utc)`.', '`datetime.combine(day, time(), tzinfo=ZoneInfo(zone)).astimezone(timezone.utc)`.')],
      `from datetime import datetime, time, timedelta, timezone
from zoneinfo import ZoneInfo

def day_of(day, zone="Asia/Riyadh"):
    def midnight(d):
        return datetime.combine(d, time(), tzinfo=ZoneInfo(zone)).astimezone(timezone.utc)
    return midnight(day), midnight(day + timedelta(days=1))`),
    D(B('أصلح `receive` و`sell` ليكون كل منهما **أمراً واحداً**. `receive` تضيف الكمية وتعيد الرصيد الجديد. و`sell` تعيد ما بقي، أو `None` إن لم يكف، دون أن يتغير شيء.', 'Repair `receive` and `sell`, so that each of them is **a single command**. `receive` adds the quantity, and returns the new stock. `sell` returns what is left, or `None` if there is not enough, with nothing changed.'),
      `def receive(db, shop, sku, qty):
    row = db.execute("select qty from stock where shop = ? and sku = ?", (shop, sku)).fetchone()
    if row is None:
        db.execute("insert into stock values (?, ?, ?)", (shop, sku, qty))
        return qty
    db.execute("update stock set qty = ? where shop = ? and sku = ?", (row[0] + qty, shop, sku))
    return row[0] + qty

def sell(db, shop, sku, qty):
    row = db.execute("select qty from stock where shop = ? and sku = ?", (shop, sku)).fetchone()
    if row is None or row[0] < qty:
        return None
    db.execute("update stock set qty = ? where shop = ? and sku = ?", (row[0] - qty, shop, sku))
    return row[0] - qty`,
      { test: `import sqlite3
class Counter:
    def __init__(self):
        self.db, self.calls = sqlite3.connect(":memory:"), 0
        self.db.execute("create table stock (shop text, sku text, qty integer not null check (qty >= 0), primary key (shop, sku))")
    def execute(self, *a):
        self.calls += 1
        return self.db.execute(*a)
db = Counter()
def one(function, *a):
    db.calls = 0
    result = function(db, *a)
    assert db.calls == 1, f"{function.__name__} sent {db.calls} commands"
    return result
assert one(receive, "S1", "P1", 5) == 5 and one(receive, "S1", "P1", 3) == 8 and one(receive, "S2", "P1", 1) == 1
assert one(sell, "S1", "P1", 6) == 2 and one(sell, "S1", "P1", 3) is None and one(sell, "S1", "P9", 1) is None
assert one(sell, "S1", "P1", 2) == 0, "the last ones can be sold"
assert db.db.execute("select * from stock order by shop").fetchall() == [("S1", "P1", 0), ("S2", "P1", 1)]` },
      [B('`insert into stock as s values (?, ?, ?) on conflict (shop, sku) do update set qty = s.qty + excluded.qty returning qty`.', '`insert into stock as s values (?, ?, ?) on conflict (shop, sku) do update set qty = s.qty + excluded.qty returning qty`.'), B('في `sell` الشرط `and qty >= ?`. و`fetchone()` تعطي صفاً أو `None`: لا تكتب `[0]` قبل أن تسأل.', 'In `sell`, the condition is `and qty >= ?`. A `fetchone()` gives a row or `None`: do not write `[0]` before you have asked.')],
      `def receive(db, shop, sku, qty):
    return db.execute("""insert into stock as s values (?, ?, ?)
        on conflict (shop, sku) do update set qty = s.qty + excluded.qty returning qty""", (shop, sku, qty)).fetchone()[0]

def sell(db, shop, sku, qty):
    row = db.execute("update stock set qty = qty - ? where shop = ? and sku = ? and qty >= ? returning qty",
                     (qty, shop, sku, qty)).fetchone()
    return None if row is None else row[0]`),
    D(B('اكتب `plain_words(messages)`، وهي `with` تحوّل خطأ القاعدة إلى `NotAllowed` برسالة من القاموس `{اسم القاعدة: جملة}`. قاعدة لا يعرفها القاموس، أو خطأ من نوع آخر: يمر كما هو. واحفظ الخطأ الأصلي في `__cause__`.', 'Write `plain_words(messages)`, a `with` that turns an error of the database into a `NotAllowed` with a sentence from the dictionary `{name of the rule: sentence}`. A rule that the dictionary does not know, or an error of another kind, goes on as it is. Keep the original error in the `__cause__`.'),
      `from contextlib import contextmanager

class IntegrityError(Exception):           # as in psycopg: the name of the rule is in error.diag.constraint_name
    def __init__(self, name):
        super().__init__(f'violates constraint "{name}"')
        self.diag = type("Diag", (), {"constraint_name": name})()

class NotAllowed(ValueError):
    pass

@contextmanager
def plain_words(messages):
    try:
        yield
    except Exception:
        raise NotAllowed("something is wrong")`,
      { test: `messages = {"one_live_email": "This e-mail is taken."}
def outcome(error):
    try:
        with plain_words(messages):
            if error:
                raise error
        return "fine"
    except Exception as e:
        return e
taken = IntegrityError("one_live_email")
got = outcome(taken)
assert type(got) is NotAllowed and str(got) == "This e-mail is taken." and got.__cause__ is taken, repr(got)
for other in (IntegrityError("orders_pkey"), IntegrityError(None), KeyError("x"), ValueError("not from the database")):
    assert outcome(other) is other, f"this one must go on as it is: {other!r}"
assert outcome(None) == "fine"` },
      [B('أمسك `IntegrityError` وحدها.', 'Catch only the `IntegrityError`.'), B('`raise` وحدها تعيد رفع الخطأ نفسه. و`raise NotAllowed(...) from error` تحفظ السبب.', 'A bare `raise` raises the same error again. A `raise NotAllowed(...) from error` keeps the cause.')],
      `from contextlib import contextmanager

class IntegrityError(Exception):           # as in psycopg: the name of the rule is in error.diag.constraint_name
    def __init__(self, name):
        super().__init__(f'violates constraint "{name}"')
        self.diag = type("Diag", (), {"constraint_name": name})()

class NotAllowed(ValueError):
    pass

@contextmanager
def plain_words(messages):
    try:
        yield
    except IntegrityError as error:
        message = messages.get(error.diag.constraint_name)
        if message is None:
            raise
        raise NotAllowed(message) from error`),
    D(B('عندك عمود `jsonb` كبر. اكتب `columns(rows, share=0.8)`: أي المفاتيح تستحق أن تصير أعمدة؟ من يوجد (وليس `None`) في 80% من الصفوف على الأقل، وقيمه كلها من نوع واحد. أعد قاموساً من المفتاح إلى `"text"` أو `"bigint"` أو `"numeric"` أو `"boolean"`. والأعداد الصحيحة مع العشرية معاً `numeric`. وما قيمته قائمة أو قاموس يبقى مكانه.', 'You have a `jsonb` column that has grown. Write `columns(rows, share=0.8)`: which keys deserve to become columns? Those that are there (and not `None`) in at least 80% of the rows, with values that are all of one type. Return a dictionary from the key to `"text"`, `"bigint"`, `"numeric"` or `"boolean"`. Whole and decimal numbers together are `numeric`. A key whose value is a list or a dictionary stays where it is.'),
      `def columns(rows, share=0.8):
    return {key: "text" for key in rows[0]}`,
      { test: `rows = [{"color": "black", "price": 5, "new": True, "tags": ["a"], "w": 1, "mixed": 1, "id": 1},
        {"color": "white", "price": 7.5, "new": False, "tags": [], "w": 2, "mixed": "1", "id": 2},
        {"color": "blue", "price": 3, "new": True, "tags": [], "mixed": 2, "id": 3},
        {"color": None, "price": 1, "new": True, "tags": [], "mixed": 2, "id": 4},
        {"color": "red", "price": 2, "new": False, "tags": [], "mixed": 2, "id": 5}]
got = columns(rows)
assert got == {"color": "text", "price": "numeric", "new": "boolean", "id": "bigint"}, got
assert columns(rows, share=1) == {"price": "numeric", "new": "boolean", "id": "bigint"}
assert columns(rows, share=0.4)["w"] == "bigint"
assert columns([]) == {}
assert columns([{"flag": True}, {"flag": 1}]) == {}, "True and 1 are not the same type"` },
      [B('اجمع لكل مفتاح مجموعة أنواع: `type(value)`، وعدد مرات وجوده.', 'For each key collect a set of the types, `type(value)`, and how often it is there.'), B('قاموس من مجموعة الأنواع إلى الاسم: `{frozenset({int}): "bigint", frozenset({int, float}): "numeric", ...}`.', 'A dictionary from the set of types to the name: `{frozenset({int}): "bigint", frozenset({int, float}): "numeric", ...}`.')],
      `def columns(rows, share=0.8):
    names = {frozenset({str}): "text", frozenset({bool}): "boolean", frozenset({int}): "bigint",
             frozenset({float}): "numeric", frozenset({int, float}): "numeric"}
    kinds, count = {}, {}
    for row in rows:
        for key, value in row.items():
            if value is not None:
                kinds.setdefault(key, set()).add(type(value))
                count[key] = count.get(key, 0) + 1
    return {key: names[frozenset(kind)] for key, kind in kinds.items()
            if frozenset(kind) in names and count[key] >= share * len(rows)}`)
  ],
  code: [
    C(B('من خطأ القاعدة إلى جملة يفهمها المستخدم', 'From an error of the database to a sentence for the user'), `"""Errors that the database finds, in words that a user understands."""
import os
from contextlib import contextmanager

import psycopg

MESSAGES = {
    "one_live_email": "This e-mail already belongs to a customer.",
    "orders_customer_id_fkey": "There is no such customer, or the customer still has orders.",
    "positive_amount": "The amount has to be above zero.",
}


class NotAllowed(ValueError):
    """Something that the user can put right."""


@contextmanager
def in_plain_words():
    try:
        yield
    except psycopg.errors.IntegrityError as error:
        message = MESSAGES.get(error.diag.constraint_name or "")
        if message is None:
            raise                                       # a rule that nobody thought of: that is for the log, and not for the user
        raise NotAllowed(message) from error


with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
    for customer, halalas in [(1, -5), (99, 100), (2, 100)]:
        try:
            with in_plain_words(), conn.transaction():
                print("order", conn.execute("insert into orders (customer_id, halalas) values (%s, %s) returning halalas",
                                            (customer, halalas)).fetchone())
        except NotAllowed as error:
            print(error)`, { show: 1 }),
    C(B('أي قواعد تحرس قاعدتك؟ ومفاتيح أجنبية بلا فهرس', 'Which rules guard your database? And foreign keys without an index'), `-- Which rules does this database guard? Run it in psql, or with conn.execute(...)
select conrelid::regclass as "table", conname as rule,
       case contype when 'p' then 'primary key' when 'f' then 'foreign key' when 'u' then 'unique'
                    when 'c' then 'check' when 'x' then 'exclude' end as kind,
       pg_get_constraintdef(oid) as definition
from pg_constraint
where connamespace = 'public'::regnamespace and contype in ('p', 'f', 'u', 'c', 'x')
order by 1, 3, 2;

-- Foreign keys without an index on their column: deleting a customer reads the whole orders table
select conrelid::regclass as "table", a.attname as "column"
from pg_constraint c
join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
where c.contype = 'f'
  and not exists (select from pg_index i where i.indrelid = c.conrelid and i.indkey[0] = c.conkey[1]);`, { lang: 'sql' })
  ],
  words: [
    W('identity column', 'عمود رقم تعطيه القاعدة وحدها', 'a column whose number is given by the database alone', 'The id is an identity column, so nobody can choose the number.'),
    W('partial index', 'فهرس على جزء من صفوف الجدول', 'an index that covers only a part of the rows', 'A partial index allows one active subscription for each customer.'),
    W('exclusion constraint', 'قاعدة ترفض صفين يتعارضان، مثل حجزين متداخلين', 'a rule that refuses two rows which conflict, like two bookings at once', 'The exclusion constraint stopped the second booking of the room.'),
    W('soft delete', 'حذف ناعم: يُعلَّم الصف محذوفاً ويبقى', 'to mark a row as deleted while it stays in the table', 'With a soft delete, every query must leave out the deleted rows.'),
    W('to violate a rule', 'يكسر قاعدة', 'to break a rule', 'The new row violates the rule that amounts are positive.'),
    W('atomic update', 'تعديل في أمر واحد لا يتدخل أحد في وسطه', 'a change in a single command that nobody can get in between', 'An atomic update never sells the same item twice.')
  ],
  read: [
    R('PostgreSQL: Constraints', 'https://www.postgresql.org/docs/current/ddl-constraints.html', 'كل القواعد في صفحة واحدة، بأمثلة قصيرة. ابدأ بـ Check ثم Foreign Keys.', 'All of the rules on one page, with short examples. Begin with check, and then foreign keys.'),
    R('PostgreSQL wiki: Don’t Do This', 'https://wiki.postgresql.org/wiki/Don%27t_Do_This', 'أخطاء شائعة في الأنواع، ولماذا هي أخطاء. اقرأ قسمي التاريخ والنص.', 'Common mistakes with types, and why they are mistakes. Read the parts on dates and on texts.')
  ],
  challenge: B('خذ قاعدة مشروعك في الأسبوع 24، واكتب لها خمس قواعد جديدة بأسماء. ثم اكتب لكل واحدة اختباراً يحاول كسرها بـ SQL مباشر، لا عبر برنامجك. كم صفاً موجوداً اليوم يكسر واحدة منها؟ (`alter table ... add constraint` ستخبرك.)',
    'Take the database of your project of week 24, and write five new rules for it, with names. For each one, write a test that tries to break it with plain SQL, and not through your program. How many rows that are there today break one of them? (An `alter table ... add constraint` will tell you.)'),
  quiz: [
    Q(B('العمود `halalas bigint check (halalas > 0)`. هل يدخل صف قيمته `null`؟', 'The column is `halalas bigint check (halalas > 0)`. Does a row with a `null` get in?'), [B('نعم، حتى تكتب `not null`', 'Yes, until you write `not null`'), B('لا، لأن `null` ليس أكبر من صفر', 'No, as `null` is not above zero'), B('لا، لأن الأعداد لا تكون ناقصة', 'No, as numbers cannot be missing'), B('نعم، ويُكتب صفراً', 'Yes, and it is written as zero')], B('جواب المقارنة «لا أدري»، و check لا ترفض إلا «لا» الصريحة.', 'The answer of the comparison is “I do not know”, and a check refuses only a clear no.')),
    Q(B('عميل حُذف حذفاً ناعماً، ثم سجّل ثانية بالبريد نفسه. أي قاعدة تسمح له وتمنع التكرار بين الأحياء؟', 'A customer was softly deleted, and signs up again with the same e-mail. Which rule lets them in, and still stops doubles among the living?'), ['`create unique index ... (lower(email)) where deleted_at is null`', '`email text not null unique check (deleted_at is null)`', '`primary key (email, deleted_at)`', '`create index ... (lower(email)) where deleted_at is null`'], B('الفهرس الفريد على جزء من الجدول لا يرى المحذوفين. والأخير فهرس عادي لا يمنع شيئاً.', 'A unique index on a part of the table does not see the deleted ones. The one without the word unique is an ordinary index, and stops nothing.')),
    Q(B('برنامج يفحص بـ `select` أن البريد جديد، ثم يكتب بـ `insert`. لماذا لا يكفي؟', 'A program checks with a `select` that the e-mail is new, and then writes with an `insert`. Why is that not enough?'), [B('قد يكتبه آخر بين الأمرين', 'Another may write it in between'), B('`select` لا ترى كل الصفوف', 'A `select` does not see all rows'), B('`insert` أبطأ من `select`', 'An `insert` is slower than a `select`'), B('البريد قد يكون ناقصاً', 'The e-mail may be missing')], B('القاعدة وحدها ترى الجميع. اترك الفحص للرسالة اللطيفة، والمنع لـ unique.', 'Only the database sees everybody. Keep the check for a kind message, and leave the stopping to a unique.')),
    Q(B('أين تضع قدرة المصباح، وهي في 3% من الأصناف، وتُعرض في صفحة الصنف فقط؟', 'Where do you put the watts of a lamp, which 3% of the items have, and which only show on the page of the item?'), [B('في عمود `jsonb` للتفاصيل', 'In a `jsonb` column for details'), B('في عمود `watts not null`', 'In a column `watts not null`'), B('في جدول جديد لكل صنف', 'In a new table for each item'), B('داخل اسم الصنف', 'In the name of the item')], B('تختلف من صنف إلى صنف، ولا تُجمع ولا تُفلتر. لو صارت فلتراً في المتجر، فاجعلها عموداً.', 'It differs from item to item, and is not added up or filtered by. If it becomes a filter in the shop, make it a column.')),
    Q(B('`update stock set qty = qty - 6 where ... and qty >= 6 returning qty` أعادت `None`. ماذا حدث؟', 'An `update stock set qty = qty - 6 where ... and qty >= 6 returning qty` gave `None`. What happened?'), [B('لا يكفي، ولم يتغير شيء', 'There is not enough, and nothing changed'), B('بيعت القطع وبقي صفر', 'The pieces were sold, and zero are left'), B('صارت الكمية سالبة', 'The quantity is now negative'), B('المعاملة تعطلت وتحتاج إلى `rollback`', 'The transaction is out of order and needs a `rollback`')], B('لا صف وافق الشرط، فلا صف تغيّر ولا صف عاد. ولو بقي صفر لعاد 0.', 'No row met the condition, so none was changed and none came back. If zero were left, a 0 would have come back.')),
    Q(B('طلب الساعة 1:30 ليلاً يوم 2 مارس في الرياض، والاتصال على UTC. ماذا تعطي `created_at::date`؟', 'An order came at 1:30 in the night of 2 March in Riyadh, and the connection is on UTC. What does `created_at::date` give?'), [B('1 مارس', '1 March'), B('2 مارس', '2 March'), B('خطأ في التاريخ', 'An error in the date'), B('يوماً مختلفاً كل مرة', 'Another day each time')], B('اللحظة نفسها هي 22:30 يوم 1 مارس بـ UTC. اكتب at time zone \'Asia/Riyadh\' قبل التحويل إلى يوم.', 'The same moment is 22:30 on 1 March in UTC. Write at time zone \'Asia/Riyadh\' before you turn it into a day.')),
    T(B('أكمل: أعطني رقم الصف الجديد في الأمر نفسه: ‏`insert into customers (name) values (%s) ____ id`', 'Complete it: give me the number of the new row in the same command: `insert into customers (name) values (%s) ____ id`'), ['returning'], B('وتعمل مع update وdelete أيضاً، فتعرف ما تغيّر دون سؤال آخر.', 'It works with an update and a delete, too, so you know what was changed without another question.')),
    T(B('أكمل اسم الصف الذي حاولت إدخاله: ‏`on conflict (sku) do update set price = ____.price`', 'Complete the name for the row that you tried to insert: `on conflict (sku) do update set price = ____.price`'), ['excluded'], B('أما الصف الموجود فاسمه اسم الجدول، أو الاسم القصير الذي أعطيته بـ as.', 'The row that is there goes by the name of the table, or by the short name that you gave it with as.')),
    O(B('رتّب ما يحدث حين يكسر المستخدم قاعدة، في برنامج جيد.', 'In a good program, put in order what happens when a user breaks a rule.'), [B('القاعدة ترفض الصف', 'The database refuses the row'), B('psycopg ترفع `IntegrityError`', 'psycopg raises an `IntegrityError`'), B('نقطة الحفظ تعيد المعاملة سليمة', 'The savepoint makes the transaction healthy again'), B('الكود يقرأ اسم القاعدة', 'The code reads the name of the rule'), B('المستخدم يرى جملة مفهومة', 'The user sees a sentence that makes sense')], B('والاسم الذي لا يعرفه الكود يذهب إلى السجل، ولا يُعرض للمستخدم كما هو.', 'A name that the code does not know goes into the log, and is not shown to the user as it is.'))
  ]
};
