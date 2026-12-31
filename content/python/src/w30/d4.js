// Python week 30, day 4 — Alembic: changing tables while people work. Drafts and what they miss, widen/fill/narrow, locks, an index without a stop, testing the migrations.
// Checked 2026-12-31 with Alembic 1.20.1, SQLAlchemy 2.1.10 and PostgreSQL 16.15; the waits were measured on a table of two million rows with somebody writing to it all the time.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('Alembic: تغيير الجداول والناس يعملون', 'Alembic: changing tables while people work'),
  goal: B('تغيّر جداولك بملفات محفوظة في git، وتقرأ المسودة قبل أن تصدقها، وتضيف عموداً أو فهرساً إلى جدول كبير دون أن يتوقف متجرك، وتختبر ذلك قبل أن يصل إلى الناس.',
    'You change your tables with files that are kept in git, read a draft before you believe in it, add a column or an index to a large table without stopping your shop, and test all this before it reaches people.'),
  learn: [
    L(B('كل تغيير ملف', 'Each change is a file'),
      B('في الأسبوع 18 رقّمت تغييرات قاعدتك بيدك. **Alembic** يفعلها للفريق كله، وهو من صانع SQLAlchemy نفسه. كل تغيير ملف في git، فيه دالتان: `upgrade` إلى الأمام، و`downgrade` إلى الخلف. وفيه اسم الملف الذي قبله، فتصير الملفات **سلسلة**.\n\nوفي القاعدة جدول صغير اسمه `alembic_version`، فيه آخر ما نُفذ. لذلك يكفي أمر واحد في كل مكان: `alembic upgrade head`. حاسوبك، وحاسوب زميلك، والخادم: كلٌّ ينفذ ما ينقصه فقط.\n\n**العمل اليومي:**\n\n1. غيّر `models.py`.\n2. `alembic revision --autogenerate -m "..."`: يقارن النماذج بالقاعدة، ويكتب **مسودة**.\n3. اقرأها وصححها.\n4. `alembic upgrade head` عندك، ثم `alembic check`: هل بقي فرق؟\n5. الملف والنماذج في الـ commit نفسه.\n\n**وثلاث قواعد:**\n\n- ملف نُفذ على الخادم **لا يُعدّل أبداً**. الخادم لن ينفذه ثانية. اكتب ملفاً جديداً.\n- لا تغيّر جدولاً بيدك على الخادم. فالملفات لن تعرف.\n- لا تكتب `create_all` في برنامج حقيقي: تصنع الجدول الناقص، ولا تغيّر جدولاً موجوداً.',
        'In week 18 you numbered the changes of your database by hand. **Alembic** does it for a whole team, and comes from the maker of SQLAlchemy. Each change is a file in git with two functions: `upgrade` goes forward, and `downgrade` goes back. It also names the file before it, so the files make a **chain**.\n\nIn the database is a small table called `alembic_version`, with the last one that was done. So a single command is enough everywhere: `alembic upgrade head`. Your computer, that of a colleague, the server: each does only what it is missing.\n\n**The daily work:**\n\n1. Change `models.py`.\n2. `alembic revision --autogenerate -m "..."` compares the models with the database, and writes a **draft**.\n3. Read it, and correct it.\n4. `alembic upgrade head` on your computer, and then `alembic check`: is there still a difference?\n5. The file and the models go into the same commit.\n\n**And three rules:**\n\n- A file that has run on the server is **never edited**. The server will not run it again. Write a new one.\n- Do not change a table by hand on the server. The files would not know.\n- Do not write a `create_all` in a real program: it makes a table that is missing, and does not change one that is there.'),
      `# in the terminal, once for a project:
#   pip install alembic
#   alembic init migrations          (then put the env.py from the ready code below into migrations/)
#
# then, for each change of models.py:
#   alembic revision --autogenerate -m "customers"       writes a draft: read it, and correct it
#   alembic upgrade head                                 does all that this database has not done yet
#   alembic current                                      where is this database now?
#
# migrations/versions/715cc9150847_customers.py, the draft without its comments:
import sqlalchemy as sa
from alembic import op

revision = "715cc9150847"
down_revision = None                 # the one before this one: so the files make a chain


def upgrade() -> None:
    op.create_table("customers",
        sa.Column("id", sa.BigInteger(), sa.Identity(always=True), nullable=False),
        sa.Column("name", sa.Text(), nullable=False),
        sa.Column("phone", sa.Text(), nullable=True),
        sa.PrimaryKeyConstraint("id", name=op.f("customers_pkey")),
    )


def downgrade() -> None:
    op.drop_table("customers")`,
      B('عدّل ملفاً قديماً ليضيف عموداً نسيه، ونجح على حاسوبه لأنه صنع قاعدته من جديد. على الخادم لم يحدث شيء، وتوقف البرنامج عند أول طلب: العمود غير موجود.', 'They edited an old file to add a column that they had forgotten, and it worked on their computer, as they had made their database anew. On the server nothing happened, and the program broke with the first order: there is no such column.'), { show: 1 }),
    L(B('المسودة لا تعرف قصدك', 'The draft does not know what you mean'),
      B('`--autogenerate` ترى أسماء في القاعدة وأسماء في النماذج. غيّرت `name` إلى `full_name`؟ ترى اسماً ذهب واسماً جاء، فتكتب: أضف عموداً، **واحذف الآخر بكل ما فيه**.\n\nشغّل المثال: فيه أداة صغيرة تفعل ما تفعله Alembic. نفّذنا المسودة حرفياً، فضاعت الأسماء كلها. والصحيح أن تكتب بيدك:\n\n```\nop.alter_column("customers", "name", new_column_name="full_name")\n```\n\n**وما الذي لا تراه أبداً؟** جرّبناها: أضفنا إلى النموذج قاعدة `CheckConstraint` جديدة، فقالت: لا فرق. اكتبها بيدك: `op.create_check_constraint(...)`. وكذلك نقل البيانات، والدوال، والصلاحيات.\n\n**وما الذي تراه وينجح عندك ويفشل على الخادم؟** عمود مطلوب جديد: `city: Mapped[str]`. جدولك فارغ فينجح. وجدول الخادم فيه مئة ألف عميل بلا مدينة: `NotNullViolation`.\n\nلذلك اقرأ كل سطر واسأل: ماذا يحدث **للصفوف الموجودة**؟ و`alembic upgrade head --sql` تطبع SQL دون أن تنفذه: اقرأها قبل كل تغيير مهم.',
        'An `--autogenerate` sees names in the database, and names in the models. Did you change `name` into `full_name`? It sees that one name has gone and another has come, and so it writes: add a column, **and drop the other one with all that is in it**.\n\nRun the example, which has a small tool that does what Alembic does. We followed the draft word for word, and all the names were lost. The right way is to write by hand:\n\n```\nop.alter_column("customers", "name", new_column_name="full_name")\n```\n\n**What does it never see?** We tried it: we gave a model a new `CheckConstraint`, and it said that there was no difference. Write that by hand, with an `op.create_check_constraint(...)`. The same goes for moving data, for functions, and for permissions.\n\n**What does it see that works for you, and fails on the server?** A new column that must be there: `city: Mapped[str]`. Your table is empty, so it works. The table on the server has a hundred thousand customers without a city: `NotNullViolation`.\n\nSo read each line and ask: what happens to **the rows that are there**? An `alembic upgrade head --sql` prints the SQL without running it: read it before each important change.'),
      `from sqlalchemy import Column, Integer, MetaData, String, Table, create_engine, inspect, text


def draft(engine, metadata):
    """What a tool can see: the names in the database, and the names in your models. Nothing more."""
    look, lines = inspect(engine), []
    for table in metadata.sorted_tables:
        there = {column["name"] for column in look.get_columns(table.name)}
        wanted = {column.name for column in table.columns}
        lines += [f"add column {table.name}.{name}" for name in sorted(wanted - there)]
        lines += [f"drop column {table.name}.{name}" for name in sorted(there - wanted)]
    return lines


engine = create_engine("sqlite://")
with engine.begin() as conn:
    conn.execute(text("create table customers (id integer primary key, name text not null)"))
    conn.execute(text("insert into customers (name) values ('Sara'), ('Omar')"))

models = MetaData()                                      # in models.py, somebody turned name into full_name
Table("customers", models, Column("id", Integer, primary_key=True), Column("full_name", String))
print("the draft:", draft(engine, models))

with engine.begin() as conn:                             # following the draft, word for word
    conn.execute(text("alter table customers add column full_name text"))
    conn.execute(text("alter table customers drop column name"))
    print("following it:", conn.execute(text("select * from customers")).all())

with engine.begin() as conn:                             # what the person meant
    conn.execute(text("drop table customers"))
    conn.execute(text("create table customers (id integer primary key, name text not null)"))
    conn.execute(text("insert into customers (name) values ('Sara'), ('Omar')"))
    conn.execute(text("alter table customers rename column name to full_name"))
    print("a rename:", conn.execute(text("select * from customers")).all())
    print("and now the draft is", draft(engine, models))`,
      B('غيّر اسم عمود الهاتف في النموذج، وشغّل المسودة دون أن يقرأها. حُذفت هواتف كل العملاء، ومرّ كل شيء باللون الأخضر، لأن المسودة نفذت ما كُتب فيها بالضبط.', 'They gave the phone column a new name in the model, and ran the draft without reading it. The phones of all customers were dropped, and everything was green, as the draft had done exactly what it said.'), { run: 1 }),
    L(B('وسّع، ثم املأ، ثم ضيّق', 'Widen, fill, and then narrow'),
      B('أثناء النشر يعمل البرنامج القديم والجديد **معاً** دقائق. فكل تغيير يجب أن يقبله الاثنان. رأيت الفكرة في الأسبوع 24، وهنا كاملة على PostgreSQL. نريد مدينة مطلوبة لكل عميل:\n\n1. **وسّع:** عمود جديد يقبل الناقص. القديم لا يلاحظه.\n2. **انشر** البرنامج الجديد: يكتب المدينة مع كل عميل جديد.\n3. **املأ** الصفوف القديمة، قليلاً قليلاً.\n4. **ضيّق:** العمود مطلوب من الآن.\n\nالخطوة 1 قبل البرنامج، والخطوة 4 بعده. فهما **ملفان، ونشرتان**.\n\n**لماذا قليلاً قليلاً؟** تحديث واحد لمليون صف أخذ عندنا 41 ثانية، ومن أراد تعديل أحدها انتظرها كلها. وعلى دفعات من 5,000 حسب `id` كان أطول انتظار أقل من عُشر ذلك. وانظر إلى `and city is null`: ما كتبه البرنامج الجديد لا نلمسه، ولو توقف البرنامج في منتصفه تعيد تشغيله فيكمل.\n\nو`check ... not valid` في الخطوة 4 حيلة مشهورة: القاعدة تحرس **الجديد** فوراً، ثم `validate` تفحص القديم والناس يعملون، ثم `set not null` تصدّقها ولا تفحص شيئاً. لكنها تنفع فقط إن حُفظ كل سطر وحده: `autocommit_block`. في معاملة واحدة يبقى الجدول مقفلاً حتى الآخر. قسناها على مليوني صف: انتظار 0.19 ثانية مقابل 0.02.\n\n**وتغيير الاسم** أطول: القديم يكتب `name`، والجديد يكتب `full_name`. «كود جاهز» أدناه يبقيهما متساويين.',
        'While you deploy, the old and the new program run **side by side** for minutes. So each change must suit both. You saw the idea in week 24, and here it is complete, on PostgreSQL. We want a city that must be there for each customer:\n\n1. **Widen:** a new column that may be missing. The old program does not notice.\n2. **Deploy** the new program: it writes a city with each new customer.\n3. **Fill** the old rows, a little at a time.\n4. **Narrow:** the column must be there from now on.\n\nStep 1 goes before the program, and step 4 after it. So they are **two files, and two deployments**.\n\n**Why a little at a time?** One update of a million rows took 41 seconds here, and whoever wanted to change one of them waited for all of it. In steps of 5,000 by `id`, the longest wait was less than a tenth of that. Look at the `and city is null`: what the new program has written stays as it is, and if the script stops halfway, you start it again and it goes on.\n\nThe `check ... not valid` in step 4 is a well-known trick: the rule guards **what is new** at once, a `validate` then checks what is old while people work, and the `set not null` believes it and checks nothing. But it only helps if each line is saved by itself, with an `autocommit_block`. In a single transaction the table stays locked to the end. We measured it on two million rows: a wait of 0.19 seconds against 0.02.\n\n**A new name** takes longer: the old program writes `name`, and the new one `full_name`. The ready code below keeps both the same.'),
      `# ----- 1. migrations/versions/..._city_may_be_missing.py: runs BEFORE the new program starts -----
def upgrade() -> None:
    op.add_column("customers", sa.Column("city", sa.Text(), nullable=True))      # the old program does not notice it


# ----- 2. the new program starts: it writes a city with each new customer -----


# ----- 3. backfill.py: fills the old rows, a little at a time, while the shop is open -----
import os
import time

from sqlalchemy import create_engine, text

STEP = 5_000
FILL = text("""
    update customers set city = 'unknown'
    where id > :start and id <= :stop and city is null       -- what the new program has written stays as it is
""")

engine = create_engine(os.environ["DATABASE_URL"])
with engine.connect() as conn:
    last = conn.scalar(text("select coalesce(max(id), 0) from customers"))

filled = 0
for start in range(0, last, STEP):
    with engine.begin() as conn:                             # each step is saved, and lets go of its rows
        filled += conn.execute(FILL, {"start": start, "stop": start + STEP}).rowcount
    time.sleep(0.02)                                         # room for the others
print(f"filled {filled:,} rows")


# ----- 4. migrations/versions/..._city_is_required.py: runs AFTER that -----
def upgrade() -> None:
    with op.get_context().autocommit_block():                # each line is saved by itself, and lets go of its lock
        op.execute("alter table customers drop constraint if exists customers_city_there")      # left by a failed try
        op.create_check_constraint("city_there", "customers", "city is not null", postgresql_not_valid=True)
        op.execute("alter table customers validate constraint customers_city_there")
        op.alter_column("customers", "city", nullable=False)
        op.drop_constraint(op.f("customers_city_there"), "customers", type_="check")`,
      B('وضع العمود الجديد وملأه وجعله مطلوباً في ملف واحد. نجح على ألف صف. وعلى الخادم وقف المتجر كله أربعين ثانية، ثم رفضت القاعدة كل طلب من البرنامج القديم حتى انتهى النشر.', 'They put the new column, the filling and the rule into one file. It worked with a thousand rows. On the server the whole shop stood still for forty seconds, and then the database refused every order of the old program until the deployment was over.'), { show: 1 }),
    L(B('أي تغيير يوقف المتجر؟', 'Which change stops the shop?'),
      B('أكثر تغييرات الجداول تطلب قفلاً لا يقبل معه الجدول قارئاً ولا كاتباً. لحظة لا يشعر بها أحد، **إن لم تقرأ الصفوف كلها**. قسنا على مليون صف: كم انتظر من يكتب؟\n\n| التغيير | أطول انتظار |\n|---|---|\n| عمود جديد يقبل الناقص، أو بقيمة ثابتة | 0.02 ثانية |\n| `create index` | 2.7 ثانية |\n| `create index concurrently` | 0.5 ثانية |\n| `set not null` مباشرة | 1.7 ثانية |\n| تغيير نوع عمود إلى `numeric` | 29 ثانية |\n\n(الأرقام من حاسوب مشغول، فخذ منها الترتيب.)\n\n**لكن الخطر الأكبر في السطر الأول.** تغيير يأخذ جزءاً من الثانية ينتظر دوره خلف سؤال طويل، أو خلف `idle in transaction` من أول أمس. **وكل من يأتي بعده يقف خلفه.** فيتوقف المتجر من أجل تغيير لم يبدأ. العلاج `lock_timeout`: إن لم تأخذ القفل في 5 ثوانٍ فاترك، وحاول بعد قليل. وهي في `env.py` أدناه.\n\n**وفهرس `concurrently` له ثمن:** لا يعمل داخل معاملة، وإن فشل ترك فهرساً **معطلاً**. جرّبناها: بعد الفشل كتبنا `create index concurrently if not exists`، فقالت: موجود، ومضت. وهو معطل، لا يسرّع شيئاً. لذلك يبدأ المثال بحذفه.',
        'Most changes of a table ask for a lock with which the table takes no reader and no writer. It is a moment that nobody feels, **as long as it does not read all the rows**. We measured with a million rows: how long did a writer wait?\n\n| The change | The longest wait |\n|---|---|\n| a new column, may be missing or with a fixed value | 0.02 seconds |\n| `create index` | 2.7 seconds |\n| `create index concurrently` | 0.5 seconds |\n| `set not null` directly | 1.7 seconds |\n| changing the type of a column to `numeric` | 29 seconds |\n\n(The numbers are from a busy computer, so take only the order from them.)\n\n**But the greatest danger is in the first line.** A change that takes a part of a second waits for its turn behind a long question, or behind the `idle in transaction` of day one. **And everybody who comes after it stands behind it.** So the shop stops for a change that has not even begun. The remedy is a `lock_timeout`: if you do not get the lock within 5 seconds, let it be, and try again later. It is in the `env.py` below.\n\n**An index made `concurrently` has its price:** it cannot run within a transaction, and if it fails, it leaves a **broken** index behind. We tried it: after the failure we wrote `create index concurrently if not exists`, and it said that the index was there, and went on. But it is broken, and makes nothing faster. That is why the example first drops it.'),
      `# migrations/versions/..._index_on_phone.py: an index on a table that people are writing to
from alembic import op

revision = "9f3a1c5e7b20"
down_revision = "6cdbdd08380f"


def upgrade() -> None:
    with op.get_context().autocommit_block():                # "concurrently" cannot run inside a transaction
        op.execute("drop index concurrently if exists customers_phone_idx")      # a broken one, left by a failed try
        op.create_index(op.f("customers_phone_idx"), "customers", ["phone"], postgresql_concurrently=True)


def downgrade() -> None:
    with op.get_context().autocommit_block():
        op.drop_index(op.f("customers_phone_idx"), "customers", postgresql_concurrently=True)`,
      B('تغيير «بسيط» في ساعة الذروة: عمود يقبل الناقص. انتظر خلف تقرير يعمل منذ عشر دقائق، وانتظر خلفه كل الزوار.', 'A “simple” change at the busiest hour: a column that may be missing. It waited behind a report that had been running for ten minutes, and all visitors waited behind it.'), { show: 1 }),
    L(B('اختبر الهجرات، ورتّب النشر', 'Test the migrations, and order the deployment'),
      B('ثلاثة اختبارات قصيرة تكشف أكثر الأخطاء، وأخذت عندنا أقل من ثانيتين:\n\n1. **رأس واحد.** بدأ زميلان من الملف نفسه، ثم دُمج فرعاهما: صار للسلسلة نهايتان، ويرفض `upgrade head`: `Multiple head revisions are present`. الحل: غيّر `down_revision` في الأحدث، إن لم يُنفذ بعد، أو `alembic merge heads`.\n2. **إلى الأمام، ثم الخلف، ثم الأمام** على قاعدة فارغة.\n3. **الملفات تصنع النماذج:** `alembic check`.\n\nوالرابع بيدك قبل كل تغيير مهم: نفّذه على **نسخة** من قاعدة الخادم، وانظر كم أخذ. فالقاعدة الفارغة لا تكشف عميلاً بلا مدينة، ولا جدولاً كبيراً.\n\n**عند النشر:**\n\n- نسخة احتياطية، ثم `alembic upgrade head` **مرة واحدة**، ثم البرنامج الجديد. لا تكتبها في بداية البرنامج: أربع نسخ منه تبدأ معاً فتتزاحم.\n- مستخدم قاعدة للهجرات يملك الجداول، وآخر للبرنامج لا يستطيع `drop table`.\n\n**والرجوع؟** `downgrade` نافعة عندك وفي الاختبار. أما على الخادم فحذف عمود بعد يوم يحذف ما كتبه الناس فيه. إن أخطأ البرنامج فأعد البرنامج القديم: وسّعت الجدول أولاً، فما زال يعمل. وإن أخطأ الجدول فاكتب ملفاً جديداً إلى الأمام.',
        'Three short tests find most mistakes, and took less than two seconds here:\n\n1. **One head.** Two colleagues started from the same file, and then their branches were merged: the chain now has two ends, and an `upgrade head` refuses: `Multiple head revisions are present`. The remedy: change the `down_revision` of the newer one, if it has not run yet, or use `alembic merge heads`.\n2. **Forward, back, and forward again** on an empty database.\n3. **The files make the models:** `alembic check`.\n\nThe fourth is by hand, before each important change: run it on **a copy** of the database of the server, and see how long it takes. An empty database shows neither a customer without a city, nor a large table.\n\n**When you deploy:**\n\n- A backup, then `alembic upgrade head` **once**, and then the new program. Do not write it into the start of the program: four copies of it start together, and get in the way of each other.\n- One database user for migrations, who owns the tables, and another for the program, who cannot `drop table`.\n\n**And going back?** A `downgrade` is useful on your computer and in tests. On the server, dropping a column after a day drops what people have written into it. If the program is wrong, bring back the old program: you widened the table first, so it still works. If the table is wrong, write a new file that goes forward.'),
      `# tests/test_migrations.py, on an empty database whose name has "test" in it
import os

import pytest
from alembic import command
from alembic.config import Config
from alembic.script import ScriptDirectory
from sqlalchemy import create_engine, inspect

URL = os.environ["DATABASE_URL"]
assert "test" in URL.rsplit("/", 1)[-1], "this empties the database, so it only touches a test database"


@pytest.fixture
def alembic():
    config = Config("alembic.ini")
    command.downgrade(config, "base")
    yield config
    command.downgrade(config, "base")


def test_one_head(alembic):
    assert len(ScriptDirectory.from_config(alembic).get_heads()) == 1      # two people started from the same place


def test_up_down_up(alembic):
    command.upgrade(alembic, "head")
    command.downgrade(alembic, "base")
    assert inspect(create_engine(URL)).get_table_names() == ["alembic_version"]      # the way back is complete
    command.upgrade(alembic, "head")


def test_the_migrations_make_the_models(alembic):
    command.upgrade(alembic, "head")
    command.check(alembic)                                                 # raises if models.py wants something else`,
      B('كتب `alembic upgrade head` في أول سطر من البرنامج. بدأت أربع نسخ معاً، نجحت واحدة، وماتت ثلاث بخطأ «العمود موجود»، وظن المراقب أن النشر فشل فأعاد القديم.', 'They wrote `alembic upgrade head` into the first line of the program. Four copies started together: one succeeded, three died with “the column is already there”, and the watchdog thought that the deployment had failed, and brought back the old one.'), { show: 1 })
  ],
  practice: [
    P('ابدأ Alembic لنماذج أمس على قاعدة فارغة، مع `env.py` من الكود الجاهز.', 'Start Alembic for the models of yesterday on an empty database, with the `env.py` of the ready code.', '`alembic current` تطبع رقماً وبعده `(head)`، و`alembic check` تقول: `No new upgrade operations detected.`', '`alembic current` prints a number and then `(head)`, and `alembic check` says: `No new upgrade operations detected.`'),
    P('غيّر اسم عمود في النموذج، واطلب مسودة، واقرأها دون أن تنفذها.', 'Give a column of the model a new name, ask for a draft, and read it without running it.', '`add_column` ثم `drop_column`. صححها إلى `alter_column` مع `new_column_name`.', 'An `add_column` and then a `drop_column`. Correct it to an `alter_column` with a `new_column_name`.'),
    P('أدخل ألف عميل، ثم أضف عموداً مطلوباً بمسودة، ونفّذها.', 'Put in a thousand customers, add a column that must be there with a draft, and run it.', '`NotNullViolation: column "city" of relation "customers" contains null values`، و`alembic current` لم يتغير.', '`NotNullViolation: column "city" of relation "customers" contains null values`, and `alembic current` has not changed.'),
    P('افتح `psql` في نافذة واكتب `begin; select * from customers;` واتركها. وفي أخرى نفّذ تغييراً على الجدول.', 'Open `psql` in one window, write `begin; select * from customers;`, and leave it. In another, run a change of the table.', 'بعد 5 ثوانٍ: `canceling statement due to lock timeout`، والجدول كما كان.', 'After 5 seconds: `canceling statement due to lock timeout`, and the table is as it was.'),
    P('`alembic upgrade head --sql > plan.sql`، ثم اقرأ الملف.', 'Run `alembic upgrade head --sql > plan.sql`, and read the file.', 'كل أمر سيُرسل، و`BEGIN` و`COMMIT` حول كل ملف. هذا ما تريه لزميل قبل تغيير كبير.', 'Each command that will be sent, with a `BEGIN` and a `COMMIT` around each file. Show this to a colleague before a large change.'),
    P('اصنع ملفين لهما `down_revision` نفسه، ثم `alembic heads`.', 'Make two files with the same `down_revision`, and then run `alembic heads`.', 'سطران. واختبار `test_one_head` يفشل، وهذا ما تريده قبل الدمج.', 'Two lines. The test `test_one_head` fails, which is what you want before a merge.')
  ],
  drills: [
    D(B('اكتب `plan(files, now)`: قاموس من رقم الملف إلى رقم الذي قبله (`None` للأول)، والرقم الحالي في القاعدة (`None` إن كانت فارغة). أعد ما بقي بترتيب التنفيذ. نهايتان: `ValueError` فيها الاثنتان. رقم حالي غير معروف، أو ملف يشير إلى ملف غير موجود: `LookupError`.', 'Write `plan(files, now)`: a dictionary from the number of a file to the one before it (`None` for the first), and the present number of the database (`None` if it is empty). Return what is left, in the order to run it. Two ends are a `ValueError` that names both. A present number that is unknown, or a file that points at one which is not there, is a `LookupError`.'),
      `def plan(files, now):
    return sorted(files)`,
      { test: `files = {"f2": "a9", "a9": None, "03": "f2", "77": "03"}
assert plan(files, None) == ["a9", "f2", "03", "77"], plan(files, None)
assert plan(files, "f2") == ["03", "77"] and plan(files, "77") == [], plan(files, "f2")
assert plan({"x": None}, None) == ["x"]
def error(files, now):
    try:
        return plan(files, now)
    except (ValueError, LookupError) as e:
        return type(e), str(e)
kind, text = error(files | {"c1": "f2"}, "a9")
assert kind is ValueError and "77" in text and "c1" in text and "03" not in text, text
assert issubclass(error(files, "zz")[0], LookupError), "the database has a number that no file has"
assert issubclass(error({"b": "a"}, None)[0], LookupError), "the file before b is missing"` },
      [B('النهاية رقم لا يشير إليه أحد: `files.keys() - set(files.values())`.', 'An end is a number that nobody points at: `files.keys() - set(files.values())`.'), B('امشِ من النهاية إلى الخلف حتى `now`، ثم اقلب القائمة.', 'Walk back from the end until `now`, and then turn the list around.')],
      `def plan(files, now):
    for before in [now, *files.values()]:
        if before is not None and before not in files:
            raise LookupError(f"no file has the number {before}")
    heads = sorted(files.keys() - set(files.values()))
    if len(heads) > 1:
        raise ValueError(f"more than one head: {', '.join(heads)}")
    steps, at = [], heads[0] if heads else None
    while at != now:
        steps.append(at)
        at = files[at]
    return steps[::-1]`),
    D(B('اكتب `draft(before, after)`: قاموسان من اسم العمود إلى نوعه. أعد سطوراً مرتبة: `add city text` و`drop note text` و`change qty integer -> bigint`. وإن حُذف عمود واحد فقط وأضيف واحد فقط **بالنوع نفسه** فاكتب بدلهما `rename? name -> full_name`، ليسأل من يقرأ نفسه.', 'Write `draft(before, after)`: two dictionaries from the name of a column to its type. Return sorted lines: `add city text`, `drop note text` and `change qty integer -> bigint`. If exactly one column went and exactly one came, **with the same type**, write `rename? name -> full_name` in their place, so that the reader asks themselves.'),
      `def draft(before, after):
    lines = [f"add {name} {after[name]}" for name in after if name not in before]
    return lines`,
      { test: `old = {"id": "bigint", "name": "text", "qty": "integer"}
assert draft(old, old) == []
assert draft(old, old | {"city": "text"}) == ["add city text"]
assert draft(old, {"id": "bigint", "full_name": "text", "qty": "integer"}) == ["rename? name -> full_name"]
assert draft(old, {"id": "bigint", "at": "date", "qty": "bigint"}) == ["add at date", "change qty integer -> bigint", "drop name text"], draft(old, {"id": "bigint", "at": "date", "qty": "bigint"})
got = draft(old, {"id": "bigint", "first": "text", "last": "text", "qty": "integer"})
assert got == ["add first text", "add last text", "drop name text"], "two came: which one is it? do not guess"
assert draft(old, {"id": "bigint", "title": "text", "qty": "bigint"}) == ["change qty integer -> bigint", "rename? name -> title"]` },
      [B('المجموعات: `gone = before.keys() - after.keys()`، والعكس.', 'Use sets: `gone = before.keys() - after.keys()`, and the other way round.')],
      `def draft(before, after):
    gone, new = sorted(before.keys() - after.keys()), sorted(after.keys() - before.keys())
    lines = [f"change {name} {before[name]} -> {after[name]}" for name in before.keys() & after.keys() if before[name] != after[name]]
    if len(gone) == len(new) == 1 and before[gone[0]] == after[new[0]]:
        lines.append(f"rename? {gone[0]} -> {new[0]}")
    else:
        lines += [f"add {name} {after[name]}" for name in new] + [f"drop {name} {before[name]}" for name in gone]
    return sorted(lines)`),
    D(B('اكتب `fill(conn, step)`: تملأ `city` الناقصة بـ `\'unknown\'`، وتحفظ (`commit`) بعد كل `step` من أرقام `id`. لا تلمس ما كُتب، وتعيد عدد ما ملأته. ولو توقفت في المنتصف يبقى ما حُفظ، وتشغيلها ثانية يكمل.', 'Write `fill(conn, step)`: it fills a missing `city` with `\'unknown\'`, and saves (`commit`) after each `step` of `id` numbers. It does not touch what has been written, and returns how many it filled. If it stops halfway, what was saved stays, and running it again goes on.'),
      `import sqlite3

def fill(conn, step):
    done = conn.execute("update customers set city = 'unknown'").rowcount
    conn.commit()
    return done`,
      { test: `class Watched(sqlite3.Connection):
    saves, stop_after, sizes = 0, None, None
    def commit(self):
        super().commit()
        self.saves += 1
        if self.saves == self.stop_after:
            raise KeyboardInterrupt
def shop():
    conn = sqlite3.connect(":memory:", factory=Watched)
    conn.execute("create table customers (id integer primary key, city text)")
    conn.executemany("insert into customers values (?, ?)", [(n, "Abha" if n % 5 == 0 else None) for n in range(1, 101) if not 40 <= n < 60])
    sqlite3.Connection.commit(conn)
    return conn
def count(conn, city): return conn.execute("select count(*) from customers where city is ?", (city,)).fetchone()[0]
conn = shop()
assert fill(conn, 10) == 64, "only the missing ones count"
assert count(conn, "Abha") == 16 and count(conn, None) == 0, "do not touch what is written"
assert conn.saves >= 8, f"saved {conn.saves} times: one large change makes everybody wait"
assert fill(conn, 10) == 0
conn = shop()
conn.stop_after = 3
try:
    fill(conn, 10)
except KeyboardInterrupt:
    conn.rollback()
left = count(conn, None)
assert 0 < left < 64, f"after a stop in the middle, {left} are left"
conn.stop_after = None
assert fill(conn, 10) == left and count(conn, None) == 0
conn = shop()
conn.execute("delete from customers")
assert fill(conn, 10) == 0, "an empty table"` },
      [B('`select coalesce(max(id), 0)` أولاً، ثم `range(0, last, step)`.', 'First `select coalesce(max(id), 0)`, and then a `range(0, last, step)`.'), B('الشرط: `id > ? and id <= ? and city is null`.', 'The condition: `id > ? and id <= ? and city is null`.')],
      `import sqlite3

def fill(conn, step):
    last = conn.execute("select coalesce(max(id), 0) from customers").fetchone()[0]
    done = 0
    for start in range(0, last, step):
        done += conn.execute("update customers set city = 'unknown' where id > ? and id <= ? and city is null", (start, start + step)).rowcount
        conn.commit()
    return done`),
    D(B('العمود `name` سيصير `full_name`، والبرنامج القديم يعمل حتى النهاية. اكتب: `widen(conn)`، و`save(conn, id, name)` و`read(conn, id)` للبرنامج الجديد، و`narrow(conn)` التي تحذف `name`، وترفع `RuntimeError` **دون أن تغيّر شيئاً** إن بقي صف لم يُنقل. والقديم قد يغيّر اسماً في أي لحظة قبل `narrow`، وعلى الجديد أن يراه.', 'The column `name` will become `full_name`, and the old program runs until the end. Write `widen(conn)`, then `save(conn, id, name)` and `read(conn, id)` for the new program, and `narrow(conn)`, which drops `name`, and raises a `RuntimeError` **without changing anything** if a row has not been moved. The old program may change a name at any moment before `narrow`, and the new one has to see it.'),
      `def widen(conn):
    conn.execute("alter table customers rename column name to full_name")

def save(conn, id, name):
    conn.execute("insert into customers (id, full_name) values (?, ?) on conflict (id) do update set full_name = excluded.full_name", (id, name))

def read(conn, id):
    return conn.execute("select full_name from customers where id = ?", (id,)).fetchone()[0]

def narrow(conn):
    conn.execute("alter table customers drop column name")`,
      { test: `import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("create table customers (id integer primary key, name text not null)")
def old_save(id, name): conn.execute("insert into customers (id, name) values (?, ?) on conflict (id) do update set name = excluded.name", (id, name))
def old_read(id): return conn.execute("select name from customers where id = ?", (id,)).fetchone()[0]
old_save(1, "Sara")
widen(conn)
old_save(2, "Omar")
assert (old_read(1), read(conn, 1), read(conn, 2)) == ("Sara", "Sara", "Omar"), "old rows, and new rows of the old program"
save(conn, 3, "Huda")
assert (old_read(3), read(conn, 3)) == ("Huda", "Huda"), "the old program must see what the new one writes"
save(conn, 1, "Sara Ali")
assert (old_read(1), read(conn, 1)) == ("Sara Ali", "Sara Ali")
old_save(3, "Huda Saad")
assert read(conn, 3) == "Huda Saad", "the old program changed a name after the new one had written it"
columns = lambda: {row[1] for row in conn.execute("pragma table_info(customers)")}
stale = conn.execute("select count(*) from customers where full_name is not name").fetchone()[0]
if stale:
    try:
        narrow(conn)
    except RuntimeError:
        assert columns() == {"id", "name", "full_name"}, "nothing may change"
    else:
        raise AssertionError("rows were left behind")
    conn.execute("update customers set full_name = name")
narrow(conn)
assert columns() == {"id", "full_name"}, columns()
assert conn.execute("select full_name from customers order by id").fetchall() == [("Sara Ali",), ("Omar",), ("Huda Saad",)]` },
      [B('طريق بلا دوال في القاعدة: الجديد **يكتب في العمودين، ويقرأ من `name`**. فالقديم لا يعرف غيره، وهو الصحيح دائماً حتى `narrow`.', 'A way without functions in the database: the new program **writes both columns, and reads `name`**. The old one knows no other, so it is always right until `narrow`.'), B('`narrow` تعد الصفوف التي فيها `full_name is not name` أولاً. و`is not` في SQLite تقارن الناقص أيضاً.', '`narrow` first counts the rows with `full_name is not name`. In SQLite, an `is not` compares missing values, too.')],
      `def widen(conn):
    conn.execute("alter table customers add column full_name text")

def save(conn, id, name):
    conn.execute("""insert into customers (id, name, full_name) values (?, ?, ?)
                    on conflict (id) do update set name = excluded.name, full_name = excluded.full_name""", (id, name, name))

def read(conn, id):
    return conn.execute("select name from customers where id = ?", (id,)).fetchone()[0]

def narrow(conn):
    left = conn.execute("select count(*) from customers where full_name is not name").fetchone()[0]
    if left:
        raise RuntimeError(f"{left} rows have not been moved")
    conn.execute("alter table customers drop column name")`),
    D(B('اكتب `risks(sql)`: تقرأ ما تطبعه `alembic upgrade head --sql`، وتعيد لكل أمر خطر `(رقم الأمر, السبب)`. الأسباب: `drops data` لـ `drop table` و`drop column`؛ و`blocks writers` لـ `create index` بلا `concurrently`؛ و`fails on old rows` لـ `add column` فيه `not null` بلا `default`؛ و`rewrites the table` لـ `alter column ... type`. الأوامر بينها `;`، ويبدأ العد من 1. التعليقات (`--`) وحالة الحروف لا تهم. وفهرس على جدول صُنع في النص نفسه ليس خطراً.', 'Write `risks(sql)`: it reads what `alembic upgrade head --sql` prints, and returns `(number of the command, reason)` for each dangerous one. The reasons: `drops data` for a `drop table` or a `drop column`; `blocks writers` for a `create index` without a `concurrently`; `fails on old rows` for an `add column` with a `not null` and no `default`; `rewrites the table` for an `alter column ... type`. Commands are separated by `;`, counted from 1. Comments (`--`) and large or small letters do not matter. An index on a table that was made in the same text is no danger.'),
      `def risks(sql):
    found = []
    for number, command in enumerate(sql.split(";"), 1):
        if "drop" in command:
            found.append((number, "drops data"))
    return found`,
      { test: `text = """BEGIN;
-- Running upgrade a -> b; drop table old is only a comment
CREATE TABLE shops (id BIGINT NOT NULL, name TEXT);
CREATE INDEX shops_name_idx ON shops (name);
CREATE UNIQUE INDEX customers_phone_idx
    ON customers (phone);
CREATE INDEX CONCURRENTLY orders_at_idx ON orders (at);
ALTER TABLE customers ADD COLUMN city TEXT NOT NULL;
ALTER TABLE customers ADD COLUMN points BIGINT DEFAULT 0 NOT NULL;
ALTER TABLE customers ADD COLUMN note TEXT;
ALTER TABLE customers
    DROP COLUMN name;
ALTER TABLE orders ALTER COLUMN qty TYPE NUMERIC;
ALTER TABLE orders ALTER COLUMN qty SET NOT NULL;
DROP INDEX old_idx;
ALTER TABLE orders DROP CONSTRAINT orders_type;
DROP TABLE logs;
COMMIT;
"""
want = [(4, "blocks writers"), (6, "fails on old rows"), (9, "drops data"), (10, "rewrites the table"), (14, "drops data")]
assert risks(text) == want, risks(text)
assert risks("") == [] and risks("create index i on t (a);") == [(1, "blocks writers")]` },
      [B('احذف التعليقات أولاً، فقد يكون فيها `;`. ثم اجمع الفراغات: `" ".join(command.lower().split())`.', 'Take the comments out first, as there may be a `;` in them. Then join the spaces: `" ".join(command.lower().split())`.'), B('`re.match(r"create (unique )?index (concurrently )?\\S+ on (\\w+)", ...)`، ومجموعة لأسماء الجداول الجديدة.', '`re.match(r"create (unique )?index (concurrently )?\\S+ on (\\w+)", ...)`, and a set with the names of the new tables.')],
      `import re

def risks(sql):
    found, new = [], set()
    plain = re.sub(r"--.*", "", sql).lower()
    for number, command in enumerate(plain.split(";"), 1):
        command = " ".join(command.split())
        if made := re.match(r"create table (\\w+)", command):
            new.add(made[1])
        index = re.match(r"create (?:unique )?index (concurrently )?\\S+ on (\\w+)", command)
        if re.match(r"drop table|alter table \\w+ drop column", command):
            found.append((number, "drops data"))
        elif index and not index[1] and index[2] not in new:
            found.append((number, "blocks writers"))
        elif " add column " in command and " not null" in command and " default " not in command:
            found.append((number, "fails on old rows"))
        elif re.search(r" alter column \\w+ type ", command):
            found.append((number, "rewrites the table"))
    return found`)
  ],
  code: [
    C(B('`migrations/env.py`: العنوان من البيئة، ولا انتظار طويل', '`migrations/env.py`: the address from the environment, and no long wait'), `"""migrations/env.py: how Alembic reaches your models and your database."""
import logging
import os

from alembic import context
from sqlalchemy import create_engine, pool

from models import Base

logging.basicConfig(format="%(message)s")
logging.getLogger("alembic.runtime.migration").setLevel(logging.INFO)          # say which migration runs

SETTINGS = {
    "target_metadata": Base.metadata,
    "transaction_per_migration": True,          # a failed one leaves the ones before it done, and itself undone
    "compare_server_default": True,             # notice a default that differs, too
}

if context.is_offline_mode():                                    # alembic upgrade head --sql: only print the SQL
    context.configure(dialect_name="postgresql", literal_binds=True, **SETTINGS)
    with context.begin_transaction():
        context.run_migrations()
else:
    # the address comes from the environment, so no password stands in alembic.ini;
    # and a change that cannot get its lock within 5 seconds gives up, instead of stopping the whole shop
    engine = create_engine(os.environ["DATABASE_URL"], poolclass=pool.NullPool,
                           connect_args={"options": "-c lock_timeout=5s"})
    with engine.connect() as connection:
        context.configure(connection=connection, **SETTINGS)
        with context.begin_transaction():
            context.run_migrations()`, { show: 1 }),
    C(B('اسم جديد لعمود، والبرنامجان يعملان معاً', 'A new name for a column, while both programs run'), `"""migrations/versions/..._name_to_full_name.py: a new name for a column, while the old and the new program run side by side."""
import sqlalchemy as sa
from alembic import op

revision = "c4d8e2f6a913"
down_revision = "9f3a1c5e7b20"


def upgrade() -> None:
    op.add_column("customers", sa.Column("full_name", sa.Text(), nullable=True))
    op.alter_column("customers", "name", nullable=True)          # the new program will not send it
    op.execute("""
        create function customers_same_name() returns trigger language plpgsql as $$
        begin
            if tg_op = 'INSERT' then
                new.full_name := coalesce(new.full_name, new.name);
                new.name := new.full_name;
            elsif new.full_name is distinct from old.full_name then
                new.name := new.full_name;
            elsif new.name is distinct from old.name then
                new.full_name := new.name;
            end if;
            return new;
        end $$""")
    op.execute("create trigger customers_same_name before insert or update on customers "
               "for each row execute function customers_same_name()")


def downgrade() -> None:
    op.execute("drop trigger customers_same_name on customers")
    op.execute("drop function customers_same_name()")
    op.alter_column("customers", "name", nullable=False)
    op.drop_column("customers", "full_name")

# Next: fill the old rows (update customers set full_name = name where full_name is null, in steps), start the new program,
# and wait until no old one runs. A last migration makes full_name required, and drops the trigger, the function and name.`, { show: 1 })
  ],
  words: [
    W('schema change', 'تغيير في شكل الجداول', 'a change in the form of the tables', 'Every schema change goes through a file in git.'),
    W('to backfill', 'يملأ القيم الناقصة في الصفوف القديمة', 'to fill in what is missing in the old rows', 'We backfilled two million rows in steps of 5,000.'),
    W('additive change', 'تغيير يضيف فقط، فلا يكسر البرنامج القديم', 'a change that only adds, so the old program still works', 'An additive change can go out before the new program.'),
    W('lock timeout', 'أطول وقت ينتظر فيه أمرٌ قفلاً قبل أن يترك', 'the longest time a command waits for a lock before it gives up', 'With a lock timeout of five seconds, a stuck change gives up by itself.'),
    W('table rewrite', 'كتابة الجدول كله من جديد على القرص', 'writing the whole table to the disk again', 'Changing the type of a column can cause a table rewrite.'),
    W('roll forward', 'يصلح بتغيير جديد إلى الأمام، لا بالرجوع', 'to repair with a new change, instead of going back', 'The column was wrong, so we rolled forward with a new migration.')
  ],
  read: [
    R('Alembic: Tutorial', 'https://alembic.sqlalchemy.org/en/latest/tutorial.html', 'من البداية حتى Downgrading. نفّذ كل أمر على قاعدة فارغة.', 'From the start until “Downgrading”. Run each command on an empty database.'),
    R('Alembic: Auto Generating Migrations', 'https://alembic.sqlalchemy.org/en/latest/autogenerate.html', 'القسم الأهم: What does Autogenerate Detect (and what does it not detect?)', 'The most important part: What does Autogenerate Detect (and what does it not detect?)')
  ],
  challenge: B('خذ قاعدة مشروع عندك صُنعت بلا هجرات. اكتب أول ملف يصف ما فيها، ثم `alembic stamp head` لتقول لها إنها هناك من قبل. وبعدها غيّر اسم عمود فيه بيانات على ثلاث خطوات، والبرنامج القديم يعمل طوال الوقت.',
    'Take the database of a project of yours that was made without migrations. Write a first file that describes what it has, and then an `alembic stamp head` to tell it that it is already there. After that, give a column with data a new name in three steps, with the old program running all the time.'),
  quiz: [
    Q(B('غيّرت `name` إلى `full_name` في النموذج. ماذا تكتب `--autogenerate`؟', 'You changed `name` into `full_name` in the model. What does an `--autogenerate` write?'), [B('إضافة عمود، وحذف الآخر ببياناته', 'Add a column, and drop the other with its data'), B('أمراً واحداً يغيّر الاسم', 'One command that changes the name'), B('لا شيء، فالنوع لم يتغير', 'Nothing, as the type has not changed'), B('سؤالاً لك: هل هو العمود نفسه؟', 'A question to you: is it the same column?')], B('ترى اسماً ذهب واسماً جاء، ولا تعرف أنهما واحد. اكتب alter_column مع new_column_name بيدك.', 'It sees that one name has gone and another has come, and cannot know that they are the same. Write an alter_column with a new_column_name by hand.')),
    Q(B('عمود جديد مطلوب، والجدول فيه مليون صف. ما أول ملف؟', 'A new column must be there, and the table has a million rows. What is the first file?'), [B('عمود يقبل الناقص', 'A column that may be missing'), B('عمود `not null`', 'A column that is `not null`'), B('تحديث لكل الصفوف', 'An update of all rows'), B('جدول جديد ننقل إليه', 'A new table to move to')], B('القديم لا يلاحظه، والجدول لا يُقفل إلا لحظة. ثم ينشر البرنامج، ثم تُملأ الصفوف، ثم تأتي القاعدة.', 'The old program does not notice, and the table is locked for a moment only. Then comes the program, then the filling, and then the rule.')),
    Q(B('ملف نُفذ على الخادم، وفيه خطأ. ماذا تفعل؟', 'A file has run on the server, and there is a mistake in it. What do you do?'), [B('أكتب ملفاً جديداً يصلحه', 'Write a new file that repairs it'), B('أعدّل الملف وأنشره ثانية', 'Edit the file, and deploy it again'), B('أصلح الجدول بيدي على الخادم', 'Repair the table by hand on the server'), B('أحذف الملف من git', 'Delete the file from git')], B('الخادم سجّل أنه نفّذه ولن ينفذه ثانية. والتعديل يجعل قاعدتك غير قاعدته.', 'The server has noted that it ran, and will not run it again. An edit makes your database different from its own.')),
    Q(B('لماذا `lock_timeout` لتغيير يأخذ جزءاً من الثانية؟', 'Why a `lock_timeout` for a change that takes a part of a second?'), [B('قد ينتظر خلف غيره، ويقف الجميع خلفه', 'It may wait behind another, and all stand behind it'), B('ليصير التغيير نفسه أسرع', 'To make the change itself faster'), B('لأن `Alembic` لا تعمل بدونه', 'Because `Alembic` does not work without it'), B('ليُلغى كل سؤال طويل في القاعدة', 'To cancel each long question of the database')], B('الانتظار في الطابور هو الخطر، لا التغيير. بعد 5 ثوانٍ يترك، ويعمل الناس، وتحاول بعد قليل.', 'Standing in the queue is the danger, and not the change. After 5 seconds it gives up, people work on, and you try again later.')),
    Q(B('فشل `create index concurrently` في منتصفه. ماذا بقي؟', 'A `create index concurrently` failed halfway. What is left?'), [B('فهرس معطل باسمه، يجب حذفه', 'A broken index by that name, to be dropped'), B('لا شيء، فكل تغيير يُلغى كاملاً', 'Nothing, as each change is undone as a whole'), B('فهرس يغطي نصف الصفوف ويعمل', 'An index of half of the rows, which works'), B('جدول مقفل حتى إعادة التشغيل', 'A table that is locked until a restart')], B('لأنه يعمل خارج المعاملات. و`if not exists` ستقول إنه موجود وتمضي، وهو لا يسرّع شيئاً.', 'It runs outside of a transaction. An `if not exists` will say that it is there and go on, and it makes nothing faster.')),
    Q(B('متى تُنفذ `alembic upgrade head` عند النشر؟', 'When does `alembic upgrade head` run in a deployment?'), [B('مرة واحدة، قبل بدء البرنامج الجديد', 'Once, before the new program starts'), B('في أول سطر من كل نسخة منه', 'In the first line of each copy of it'), B('بعد أن يعمل الجديد يوماً', 'After the new one has run for a day'), B('مع أول طلب يحتاج إلى العمود', 'With the first request that needs the column')], B('النسخ تبدأ معاً فتتزاحم على التغيير نفسه. وخطوة واحدة قبلها تفشل وحدها، والقديم ما زال يعمل.', 'The copies start together, and fight over the same change. A single step before them fails by itself, with the old program still running.')),
    T(B('أكمل: ينفّذ كل ما بقي: ‏`alembic upgrade ____`', 'Complete it: do all that is left: `alembic upgrade ____`'), ['head'], B('head هي آخر السلسلة. وإن كان لها نهايتان رفض الأمر.', 'The head is the end of the chain. If there are two ends, the command refuses.')),
    T(B('أكمل: يفشل إن كان في `models.py` شيء لم يُكتب له ملف: ‏`alembic ____`', 'Complete it: fails if `models.py` has something for which there is no file: `alembic ____`'), ['check'], B('ضعه في الاختبارات. لكنه لا يرى قاعدة CheckConstraint جديدة، فتلك عليك.', 'Put it into your tests. But it does not see a new CheckConstraint, so that one is up to you.')),
    O(B('رتّب: عمود مطلوب جديد، والمتجر مفتوح طوال الوقت.', 'Put in order: a new column that must be there, with the shop open all the time.'), [B('عمود يقبل الناقص', 'A column that may be missing'), B('نشر برنامج يكتب فيه', 'A deployment of a program that writes it'), B('ملء الصفوف القديمة على دفعات', 'Filling the old rows in steps'), B('قاعدة `not null`', 'The rule `not null`')], B('لو ملأت قبل النشر لأضاف البرنامج القديم صفوفاً ناقصة بعدك.', 'If you filled before the deployment, the old program would add further rows without it after you.'))
  ]
};
