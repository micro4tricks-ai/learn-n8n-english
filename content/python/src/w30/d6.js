// Python week 30, day 6 — review of the week, the project (the tables behind twelve shops: no sale twice, none too many, books that are always right), test bank.
// Checked 2026-12-31 with Python 3.14.10, SQLAlchemy 2.1.10, Alembic 1.20.1, psycopg 3.3.11 and PostgreSQL 16.15: 32 tests, 60 changes on purpose (59 caught; Alembic does not see the last one, and the text says so).
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المشروع: مخزن اثني عشر فرعاً', 'The project: the stock of twelve shops'),
  goal: B('تبني طبقة البيانات لسلسلة متاجر على PostgreSQL حقيقية: لا يُباع أكثر من الموجود، ولا يُسجل طلب مرتين، والدفاتر صحيحة دائماً ولو ضغط الجميع الزر معاً. ثم تختبر نفسك.', 'You build the data layer of a chain of shops on a real PostgreSQL: no more is sold than there is, no order is written twice, and the books are always right, even if everybody presses the button at once. Then test yourself.'),
  review: [
    B('القيم تذهب منفصلة عن SQL، والاتصال من مجمّع واحد، والمعاملة قصيرة: لا انتظار لخدمة أخرى داخلها.', 'Values travel apart from the SQL, connections come from one pool, and a transaction is short: no waiting for another service inside it.'),
    B('ما لا يجوز أبداً قاعدة في الجدول: `check`، و`unique`، ومفتاح أجنبي. والكود يشرح الرفض للمستخدم.', 'What must never happen is a rule of the table: a `check`, a `unique`, a foreign key. The code explains the refusal to the user.'),
    B('مع SQLAlchemy عُدّ الأسئلة. `lazy="raise"` في النموذج، و`selectinload` حيث تحتاج إليها.', 'With SQLAlchemy, count the questions. Put a `lazy="raise"` into the model, and a `selectinload` where you need it.'),
    B('المسودة لا تعرف قصدك. وسّع، ثم انشر، ثم املأ، ثم ضيّق.', 'A draft does not know what you mean. Widen, deploy, fill, and then narrow.'),
    B('`explain (analyze, buffers)` قبل الفهرس وبعده. وما لا يُستعمل يُحذف.', 'An `explain (analyze, buffers)` before the index and after it. What is not used is dropped.'),
    B('اقرأ ثم اكتب: باب للضياع. خطوة واحدة في القاعدة، وترتيب واحد للأقفال.', 'Read and then write: that is how updates get lost. One step in the database, and one order for the locks.')
  ],
  project: B(`**المشروع: مخزن السلسلة**. اثنا عشر فرعاً، و500 صنف، وصندوق في كل فرع، ومتجر على الإنترنت. كلهم يكتبون في قاعدة واحدة، في اللحظة نفسها. تبني الطبقة التي بينهم وبين الجداول.

\`\`\`
uv add sqlalchemy alembic "psycopg[binary]"
uv add --dev pytest
docker start shop-db
docker exec shop-db createdb -U postgres store_practice
docker exec shop-db createdb -U postgres store_test
\`\`\`

ثم ضع العنوانين في البيئة. في PowerShell تكتب \`$env:DATABASE_URL = "..."\`، وفي لينكس وماك \`export DATABASE_URL="..."\`:

- \`DATABASE_URL\`: \`postgresql+psycopg://postgres:practice@127.0.0.1:5440/store_practice\`
- \`TEST_DATABASE_URL\`: العنوان نفسه، وآخره \`store_test\`

الأوامر بترتيبها في آخر البيانات، والاختبارات بـ \`python -m pytest\` من مجلد المشروع.

**الجداول:** \`shops\` و\`products\`، و\`stock\` (ما على الرف الآن)، و\`orders\` و\`lines\`، و\`moves\` (كل تغيير في المخزون وسببه، **تُضاف سطوره ولا تُعدّل أبداً**)، و\`papers\` (أرقام الشحنات والنقلات التي تمت).

**القاعدة الكبرى:** ما على الرف يساوي **دائماً** مجموع حركاته. \`check_books\` تطبع كل فرق، ويجب أن تكون فارغة.

**ما تكتبه في \`store.py\`:**

- \`place_order(session, code, shop_id, items)\`: تبيع كل الأصناف أو لا شيء. والطلب نفسه مرة ثانية (\`code\` نفسه) يعيد الرقم نفسه ولا يبيع شيئاً. والرقم نفسه بمحتوى آخر خطأ.
- \`cancel\`: تعيد البضاعة مرة واحدة، مهما ضغطوا.
- \`receive\` و\`transfer\`: شحنة، ونقل بين فرعين. لكل ورقة رقم، ولا تُنفذ مرتين.
- \`orders_page\` (بلا \`offset\`)، و\`low_stock\`، و\`sales_by_day\` (اليوم بتوقيت الرياض، والأيام الفارغة تظهر).

لا دالة منها تكتب \`commit\`. القرار لمن نادى.

**وفي \`load.py\`:** ملف الشحنة الأولى، ستة آلاف سطر، بـ \`COPY\`. السطر السيئ يُرفض مع سببه، والباقي يدخل.

**وقصة صغيرة في الهجرات:** بدأ المتجر بلا عمود «القناة» (\`till\` أو \`web\`). الملف \`0002\` يضيفه، و\`fill.py\` يملأ القديم، و\`0003\` يجعله مطلوباً.

**اعمل بهذا الترتيب:**

1. النماذج، ثم أول هجرة، ثم \`alembic check\`.
2. \`place_order\` لشخص واحد، مع اختباراتها. ثم \`cancel\` و\`receive\` و\`transfer\`.
3. **اختبار الزحام:** أربعون خيطاً وعشر قطع. اجعله يفشل أولاً بنسخة تقرأ ثم تكتب، لتعرف أنه يكشف.
4. نقل في الاتجاهين معاً. إن رأيت \`DeadlockDetected\` فابحث عن الترتيب.
5. التحميل، ثم التقارير.
6. الهجرتان، واختبار على قاعدة فيها طلبات قديمة.

**وإن أردت أكثر:** مستخدم للقاعدة لا يستطيع \`update\` ولا \`delete\` على \`moves\`. ثم جرّب أن تكسر الدفاتر به.`,
`**The project: the stock of the chain**. There are twelve shops, 500 products, a till in each shop, and an online shop. All of them write into one database, at the same moment. You build the layer between them and the tables.

\`\`\`
uv add sqlalchemy alembic "psycopg[binary]"
uv add --dev pytest
docker start shop-db
docker exec shop-db createdb -U postgres store_practice
docker exec shop-db createdb -U postgres store_test
\`\`\`

Then put the two addresses into the environment. In PowerShell you write \`$env:DATABASE_URL = "..."\`, and on Linux and a Mac \`export DATABASE_URL="..."\`:

- \`DATABASE_URL\`: \`postgresql+psycopg://postgres:practice@127.0.0.1:5440/store_practice\`
- \`TEST_DATABASE_URL\`: the same address, with \`store_test\` at its end

The commands stand in their order at the end of the data, and the tests run with \`python -m pytest\` in the folder of the project.

**The tables:** \`shops\` and \`products\`, \`stock\` (what is on the shelf now), \`orders\` and \`lines\`, \`moves\` (each change of the stock and its reason: **lines are added, and never changed**), and \`papers\` (the numbers of deliveries and transfers that are done).

**The great rule:** what is on the shelf is **always** the sum of its moves. \`check_books\` prints each difference, and has to be empty.

**What you write in \`store.py\`:**

- \`place_order(session, code, shop_id, items)\`: sells all of the items, or nothing. The same order again (the same \`code\`) gives the same number, and sells nothing. The same code with other content is an error.
- \`cancel\`: brings the goods back once, however often they press.
- \`receive\` and \`transfer\`: a delivery, and a move between two shops. Each paper has a number, and is not done twice.
- \`orders_page\` (without an \`offset\`), \`low_stock\`, and \`sales_by_day\` (the day is that of Riyadh, and empty days show up).

None of these functions writes a \`commit\`. That is for the caller to decide.

**In \`load.py\`:** the file of the first delivery, six thousand lines, by \`COPY\`. A bad line is refused with its reason, and the others go in.

**And a small story in the migrations:** the shop began without a column for the channel (\`till\` or \`web\`). The file \`0002\` adds it, \`fill.py\` fills the old orders, and \`0003\` makes it required.

**Work in this order:**

1. The models, then the first migration, and then \`alembic check\`.
2. \`place_order\` for one person, with its tests. Then \`cancel\`, \`receive\` and \`transfer\`.
3. **The test of the rush:** forty threads, and ten pieces. Let it fail first, with a version that reads and then writes, so that you know that it finds the mistake.
4. Transfers in both directions at once. If you see a \`DeadlockDetected\`, look for the order of the rows.
5. The loading, and then the reports.
6. The two migrations, and a test with a database that has old orders in it.

**If you want more:** a database user who can neither \`update\` nor \`delete\` in \`moves\`. Then try to break the books with it.`),
  data: `# ----- make_data.py -----
"""make_data.py: 12 shops, 500 products and a first delivery of 6,000 lines, with a few bad ones. The same on every computer."""
import csv
import random
from pathlib import Path

CITIES = ["Riyadh", "Jeddah", "Dammam", "Abha", "Taif", "Tabuk"]
KINDS = ["Lamp", "Cable", "Adapter", "Fan", "Switch"]


def write(name, header, rows):
    with open(Path("data") / name, "w", encoding="utf-8", newline="") as file:
        csv.writer(file, lineterminator="\\n").writerows([header, *rows])


rng = random.Random(30)
Path("data").mkdir(exist_ok=True)
skus = [f"P{n:03}" for n in range(1, 501)]
write("shops.csv", ["shop", "city"], [[n, CITIES[n % 6]] for n in range(1, 13)])
write("products.csv", ["sku", "name", "halalas"], [[sku, f"{KINDS[n % 5]} {n + 1}", 500 + 25 * rng.randrange(400)] for n, sku in enumerate(skus)])
lines = [[shop, sku, 3 + rng.randrange(60)] for shop in range(1, 13) for sku in skus]
lines[0][2] = 100                                              # P001 in shop 1: the offer that everybody waits for
for shop in (2, 3):                                            # goods for the two shops that send each other something
    lines[500 * (shop - 1) + 1][2] = lines[500 * (shop - 1) + 2][2] = 150
lines[1000][2] = "12.5"
lines[2000][1] = "P999"
lines[3000][0] = 99
lines.insert(4000, list(lines[3999]))
lines.insert(5000, [7, "P010", 0])
write("delivery.csv", ["shop", "sku", "qty"], lines)
print(f"{len(skus)} products, {len(lines):,} lines")

# commands
python make_data.py
python shop.py fresh
python -m alembic upgrade head
python shop.py load data
python shop.py rush
python shop.py report
python shop.py load data
# expected answers
500 products, 6,002 lines
the database is empty
Running upgrade  -> 0001, the first tables
Running upgrade 0001 -> 0002, orders get a channel, may be missing
Running upgrade 0002 -> 0003, the channel is required
12 shops, 500 products, 5,997 lines added, 5 refused
  line 1002  P001  quantity
  line 2002  P999  unknown product
  line 3002  P001  unknown shop
  line 4002  P500  twice in the file
  line 5002  P010  quantity
800 clicks: 200 good answers, 600 refused; 200 transfers; lamps left: 0
shop 1: 100 orders, 100 pieces, 7,400.00 riyals
stock: 5,997 lines, 194,538 pieces, 190 running low
the books are right
first delivery: this one is in the stock already, nothing was changed`,
  doneIf: [
    B('ناتج الأوامر السبعة يساوي المتوقع، والدفاتر صحيحة بعد الزحام.', 'The output of the seven commands is the expected one, and the books are right after the rush.'),
    B('أربعون خيطاً على عشر قطع: باع عشرة، ورُفض ثلاثون، في كل مرة تشغّل فيها الاختبار.', 'Forty threads and ten pieces: ten sold and thirty refused, each time that you run the test.'),
    B('غيّرت `place_order` لتقرأ ثم تكتب، ففشل اختبار الزحام وحده، ونجحت اختبارات الشخص الواحد.', 'You changed `place_order` to read and then write, and only the test of the rush failed, while the tests with one person passed.'),
    B('الاختبارات تبني جداولها بالهجرات، لا بـ `create_all`، وتترك القاعدة فارغة.', 'The tests build their tables with the migrations and not with a `create_all`, and leave the database empty.'),
    B('شغّلت `load data` مرتين، ولم يتغير المخزون في الثانية.', 'You ran `load data` twice, and the stock did not change the second time.'),
    B('تستطيع أن تقول لأي صنف في أي فرع كيف وصل عدده إلى ما هو عليه، من `moves` وحده.', 'For any product in any shop you can say how its number came to be what it is, from `moves` alone.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو على PostgreSQL 16: 32 اختباراً في نحو أربع ثوان. وغيّرنا الكود عمداً 60 مرة، فكشفت الاختبارات 59 منها.

**اقرأه بهذا الترتيب:** \`models.py\` (ما الذي ترفضه القاعدة وحدها؟)، ثم \`change\` في \`store.py\`، ثم \`place_order\`، ثم \`tests/test_rush.py\`.

ولاحظ:

- **كل تغيير في المخزون يمر من \`change\`.** دالة واحدة تغيّر الرف، وتكتب السبب، وترتّب الصفوف: الفرع ثم الصنف. حذفنا الترتيب، فمات اختبار «النقل في الاتجاهين» بـ \`DeadlockDetected\`.
- **الطلب المكرر:** \`on conflict (code) do nothing\` لا تعيد شيئاً، وحين يكون الأول ما زال يعمل **تنتظره**. فإن حُفظ أعدنا رقمه، وإن رُفض أكمل الثاني كأنه الأول. لا فحص في بايثون يستطيع هذا.
- **خطأ وقعنا فيه نحن.** أول نسخة من \`sign\` كتبت \`rowcount == 0\` بعد \`insert\`. وSQLAlchemy لا تعد صفوف \`insert\`، وتعطي \`-1\`. فدخلت الشحنة نفسها مرتين **بلا أي إنذار**، والدفاتر «صحيحة»، لأن الحركات كُتبت مرتين أيضاً. كشفها تشغيل الأمر مرتين. و\`returning\` هي الجواب الصادق.
- **وخطأ آخر كشفه اختبار:** حقل فارغ في CSV يصل \`null\`، و\`null !~ '...'\` ليست صحيحة ولا خاطئة، فمرّ السطر من الفحص. \`coalesce(i.qty, '')\` تغلق الباب.
- **\`begin_nested\` في كل دالة تكتب:** إن رُفض طلب رجع عمله هو وحده، وبقي ما فعله من نادى قبله.
- **الاختبارات نوعان:** \`session\` تتراجع عن كل شيء، وهي سريعة. و\`busy\` تحفظ فعلاً، لأن الخيوط لا ترى ما لم يُحفظ.
- **\`test_the_rules_too\`** موجودة لأن \`alembic check\` لا ترى \`CheckConstraint\`. والتغيير الستون الذي لم يُكشف من العائلة نفسها: حذفنا \`postgresql_where\` من النموذج، ولم تلاحظ. الجدول الحقيقي صحيح، فهو من الهجرة.
- **\`fresh\`** تحذف كل شيء، لذلك ترفض أي قاعدة لا ينتهي اسمها بـ \`_practice\` أو \`_test\`. وكذلك الاختبارات.

**ما ليس فيه:** لا أحد يمنع مستخدماً يملك الجداول من تعديل \`moves\` بيده. ولا حجز لسلة مشتريات لم تُدفع بعد: ذلك حجز له وقت انتهاء، وجدول آخر.`,
`The solution below was tried as it is on PostgreSQL 16: 32 tests, in about four seconds. We changed the code on purpose 60 times, and the tests caught 59 of them.

**Read it in this order:** \`models.py\` (what does the database refuse by itself?), then \`change\` in \`store.py\`, then \`place_order\`, and then \`tests/test_rush.py\`.

Notice:

- **Each change of the stock goes through \`change\`.** One function changes the shelf, writes down why, and puts the rows in order: the shop, and then the product. We took the sorting out, and the test “goods in both directions” died with a \`DeadlockDetected\`.
- **The order that is sent twice:** an \`on conflict (code) do nothing\` gives nothing back, and while the first one is still at work, it **waits for it**. If that one was saved, we return its number, and if it was refused, the second goes on as if it were the first. No check in Python can do this.
- **A mistake of our own.** The first version of \`sign\` had a \`rowcount == 0\` after an \`insert\`. SQLAlchemy does not count the rows of an \`insert\`, and gives \`-1\`. So the same delivery went in twice **without any warning**, and the books were “right”, as the moves were written twice, too. Running the command a second time showed it. A \`returning\` is the honest answer.
- **Another mistake was found by a test:** an empty field of a CSV arrives as \`null\`, and a \`null !~ '...'\` is neither true nor false, so the line got past the check. A \`coalesce(i.qty, '')\` closes that door.
- **A \`begin_nested\` in each function that writes:** if an order is refused, only its own work goes back, and what the caller did before stays.
- **There are two kinds of tests:** \`session\` takes everything back, and is fast. \`busy\` really saves, because threads do not see what has not been saved.
- **\`test_the_rules_too\`** is there because \`alembic check\` does not see a \`CheckConstraint\`. The sixtieth change, the one that was not caught, is of the same family: we took the \`postgresql_where\` out of the model, and it did not notice. The real table is right, as it comes from the migration.
- **\`fresh\`** deletes everything, so it refuses any database whose name does not end in \`_practice\` or \`_test\`. The tests do the same.

**What is not in it:** nobody keeps a user who owns the tables from changing \`moves\` by hand. Nor is there a reservation for a basket that has not been paid: that is a reservation with a time at which it ends, and another table.`),
  solutionCode: `# ----- models.py -----
"""models.py: the tables of the store. What the database itself refuses is written here."""
from datetime import datetime
from typing import Annotated

from sqlalchemy import BigInteger, CheckConstraint, DateTime, ForeignKey, Identity, Index, MetaData, Text, func, text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

Id = Annotated[int, mapped_column(BigInteger, Identity(always=True), primary_key=True)]
Now = Annotated[datetime, mapped_column(server_default=func.now())]


class Base(DeclarativeBase):
    type_annotation_map = {int: BigInteger, str: Text, datetime: DateTime(timezone=True)}
    metadata = MetaData(naming_convention={
        "pk": "%(table_name)s_pkey", "fk": "%(table_name)s_%(column_0_name)s_fkey",
        "uq": "%(table_name)s_%(column_0_N_name)s_key", "ix": "%(table_name)s_%(column_0_N_name)s_idx",
        "ck": "%(table_name)s_%(constraint_name)s"})


class Shop(Base):
    __tablename__ = "shops"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=False)
    city: Mapped[str]


class Product(Base):
    __tablename__ = "products"
    __table_args__ = (CheckConstraint("halalas > 0", name="price"),)
    sku: Mapped[str] = mapped_column(primary_key=True)
    name: Mapped[str]
    halalas: Mapped[int]


class Stock(Base):
    """What is on the shelf now. Always the sum of the moves of this product in this shop."""
    __tablename__ = "stock"
    __table_args__ = (CheckConstraint("qty >= 0", name="qty"), CheckConstraint("low_at >= 0", name="low_at"),
                      Index("stock_low_idx", "shop_id", "sku", postgresql_where=text("qty < low_at")))
    shop_id: Mapped[int] = mapped_column(ForeignKey("shops.id"), primary_key=True)
    sku: Mapped[str] = mapped_column(ForeignKey("products.sku"), primary_key=True, index=True)
    qty: Mapped[int]
    low_at: Mapped[int] = mapped_column(server_default="5")


class Order(Base):
    __tablename__ = "orders"
    __table_args__ = (CheckConstraint("status in ('done', 'cancelled')", name="status"),
                      Index("orders_page_idx", "shop_id", text("at desc"), text("id desc")))
    id: Mapped[Id]
    code: Mapped[str] = mapped_column(unique=True)               # made by the till: the same order sent twice has the same code
    shop_id: Mapped[int] = mapped_column(ForeignKey("shops.id"))
    status: Mapped[str] = mapped_column(server_default="done")
    channel: Mapped[str]
    at: Mapped[Now]
    lines: Mapped[list["Line"]] = relationship(lazy="raise", order_by="Line.sku")


class Line(Base):
    __tablename__ = "lines"
    __table_args__ = (CheckConstraint("qty > 0", name="qty"),)
    order_id: Mapped[int] = mapped_column(ForeignKey("orders.id"), primary_key=True)
    sku: Mapped[str] = mapped_column(ForeignKey("products.sku"), primary_key=True, index=True)
    qty: Mapped[int]
    halalas: Mapped[int]                                         # the price of that moment, for one piece


class Move(Base):
    """Each change of the stock, and why. Lines are only added here, never changed."""
    __tablename__ = "moves"
    __table_args__ = (CheckConstraint("qty <> 0", name="qty"),
                      CheckConstraint("reason in ('delivery', 'sale', 'cancelled', 'transfer')", name="reason"),
                      Index("moves_stock_idx", "shop_id", "sku"))
    id: Mapped[Id]
    shop_id: Mapped[int] = mapped_column(ForeignKey("shops.id"))
    sku: Mapped[str] = mapped_column(ForeignKey("products.sku"), index=True)
    qty: Mapped[int]
    reason: Mapped[str]
    ref: Mapped[str]                                             # the code of the order, of the delivery or of the transfer
    at: Mapped[Now]


class Paper(Base):
    """The codes of deliveries and transfers that are done, so that none is done twice."""
    __tablename__ = "papers"
    code: Mapped[str] = mapped_column(primary_key=True)
    at: Mapped[Now]

# ----- store.py -----
"""store.py: all that the program may do with the tables. No function saves: the caller has the transaction, and commits."""
from datetime import date, datetime

from sqlalchemy import Row, case, func, insert, select, text, tuple_, update
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.orm import Session, selectinload

from models import Line, Move, Order, Paper, Product, Stock


class NotEnough(Exception):
    def __init__(self, sku: str, wanted: int, left: int):
        super().__init__(f"{sku}: {wanted} wanted, {left} left")
        self.sku, self.wanted, self.left = sku, wanted, left


class AlreadyDone(Exception):
    """This code was used before, for something else, or for a paper that is done."""


def checked(items: dict[str, int]) -> dict[str, int]:
    if not items or any(type(qty) is not int or qty <= 0 for qty in items.values()):
        raise ValueError("at least one item, and at least one piece of each")
    return items


def change(session: Session, moves: list[dict]) -> None:
    """Changes the stock, and writes down why. Always in the order shop, sku: so two people never wait for each other."""
    for move in sorted(moves, key=lambda move: (move["shop_id"], move["sku"])):
        shop_id, sku, qty = move["shop_id"], move["sku"], move["qty"]
        if qty > 0:
            add = pg_insert(Stock).values(shop_id=shop_id, sku=sku, qty=qty)
            session.execute(add.on_conflict_do_update(index_elements=["shop_id", "sku"], set_={"qty": Stock.qty + add.excluded.qty}))
            continue
        here = (Stock.shop_id == shop_id, Stock.sku == sku)
        if session.execute(update(Stock).where(*here, Stock.qty >= -qty).values(qty=Stock.qty + qty)).rowcount == 0:
            raise NotEnough(sku, -qty, session.scalar(select(Stock.qty).where(*here)) or 0)
    session.execute(insert(Move), moves)


def sign(session: Session, code: str) -> None:
    # returning, and not rowcount: for an insert, SQLAlchemy does not count, and gives -1
    if session.scalar(pg_insert(Paper).values(code=code).on_conflict_do_nothing().returning(Paper.code)) is None:
        raise AlreadyDone(code)


def place_order(session: Session, code: str, shop_id: int, items: dict[str, int], channel: str = "till",
                at: datetime | None = None) -> int:
    """Sells the items, all of them or none, and gives the number of the order. The same code again gives the same number."""
    items = checked(items)
    values = {"code": code, "shop_id": shop_id, "channel": channel} | ({"at": at} if at else {})
    with session.begin_nested():
        new = session.scalar(pg_insert(Order).values(values).on_conflict_do_nothing(index_elements=["code"]).returning(Order.id))
        if new is None:                                          # it waited here until the other one was saved
            return same_order(session, code, shop_id, items)
        prices = dict(session.execute(select(Product.sku, Product.halalas).where(Product.sku.in_(items))).all())
        if missing := items.keys() - prices.keys():
            raise KeyError(", ".join(sorted(missing)))
        change(session, [{"shop_id": shop_id, "sku": sku, "qty": -qty, "reason": "sale", "ref": code} for sku, qty in items.items()])
        session.execute(insert(Line), [{"order_id": new, "sku": sku, "qty": qty, "halalas": prices[sku]} for sku, qty in items.items()])
    return new


def same_order(session: Session, code: str, shop_id: int, items: dict[str, int]) -> int:
    old = session.execute(select(Order.id, Order.shop_id).where(Order.code == code)).one()
    lines = dict(session.execute(select(Line.sku, Line.qty).where(Line.order_id == old.id)).all())
    if (old.shop_id, lines) != (shop_id, items):
        raise AlreadyDone(f"{code} is another order")
    return old.id


def cancel(session: Session, order_id: int) -> bool:
    """Brings everything back to the shelf. False if it was cancelled before; KeyError if there is no such order."""
    with session.begin_nested():
        order = session.execute(update(Order).where(Order.id == order_id, Order.status == "done").values(status="cancelled")
                                .returning(Order.code, Order.shop_id)).one_or_none()
        if order is None:
            if session.scalar(select(Order.id).where(Order.id == order_id)) is None:
                raise KeyError(order_id)
            return False
        lines = session.execute(select(Line.sku, Line.qty).where(Line.order_id == order_id))
        change(session, [{"shop_id": order.shop_id, "sku": sku, "qty": qty, "reason": "cancelled", "ref": order.code} for sku, qty in lines])
    return True


def receive(session: Session, code: str, shop_id: int, items: dict[str, int]) -> None:
    with session.begin_nested():
        sign(session, code)
        change(session, [{"shop_id": shop_id, "sku": sku, "qty": qty, "reason": "delivery", "ref": code} for sku, qty in checked(items).items()])


def transfer(session: Session, code: str, source: int, target: int, items: dict[str, int]) -> None:
    if source == target:
        raise ValueError("from a shop to itself")
    with session.begin_nested():
        sign(session, code)
        change(session, [{"shop_id": shop, "sku": sku, "qty": sign_ * qty, "reason": "transfer", "ref": code}
                         for sku, qty in checked(items).items() for shop, sign_ in ((source, -1), (target, 1))])


def orders_page(session: Session, shop_id: int, after: tuple[datetime, int] | None = None, size: int = 20):
    """The orders of a shop with their lines, newest first, and what to pass as "after" for the next page (None: the end)."""
    question = select(Order).where(Order.shop_id == shop_id).options(selectinload(Order.lines))
    if after:
        question = question.where(tuple_(Order.at, Order.id) < tuple_(*after))
    found = session.scalars(question.order_by(Order.at.desc(), Order.id.desc()).limit(size + 1)).all()
    page = found[:size]
    return page, (page[-1].at, page[-1].id) if len(found) > size else None


def low_stock(session: Session, shop_id: int) -> list[Row]:
    return list(session.execute(select(Stock.sku, Product.name, Stock.qty).join(Product, Product.sku == Stock.sku)
                                .where(Stock.shop_id == shop_id, Stock.qty < Stock.low_at).order_by(Stock.qty, Stock.sku)))


def sales_by_day(session: Session, shop_id: int, first: date, last: date) -> list[tuple[date, int, int]]:
    """(day, orders, halalas) for each day from first to last, those without a sale too. The day is that of Riyadh."""
    rows = session.execute(text("""
        select day::date, count(distinct o.id), coalesce(sum(l.qty * l.halalas), 0)::bigint
        from generate_series(cast(:first as timestamp), cast(:last as timestamp), interval '1 day') as day
        left join orders o on o.shop_id = :shop and o.status = 'done'
             and o.at >= day at time zone 'Asia/Riyadh' and o.at < (day + interval '1 day') at time zone 'Asia/Riyadh'
        left join lines l on l.order_id = o.id
        group by day order by day"""), {"first": first, "last": last, "shop": shop_id})
    return [tuple(row) for row in rows]


def summary(session: Session) -> list[Row]:
    """(shop, orders, pieces, halalas) for each shop that ever had one. An order with two lines counts once, and a cancelled one not at all."""
    done = case((Order.status == "done", Line.qty), else_=0)
    return list(session.execute(select(Order.shop_id, func.count(Order.id.distinct()).filter(Order.status == "done"), func.sum(done),
                                       func.sum(done * Line.halalas)).join(Line, Line.order_id == Order.id)
                                .group_by(Order.shop_id).order_by(Order.shop_id)))


def check_books(session: Session) -> list[tuple[int, str, int, int]]:
    """(shop, sku, on the shelf, by the moves) wherever the two differ. It has to be empty, always."""
    return [tuple(row) for row in session.execute(text("""
        select shop_id, sku, coalesce(s.qty, 0), coalesce(m.qty, 0)::bigint
        from stock s full join (select shop_id, sku, sum(qty) as qty from moves group by shop_id, sku) m using (shop_id, sku)
        where coalesce(s.qty, 0) <> coalesce(m.qty, 0) order by shop_id, sku"""))]

# ----- load.py -----
"""load.py: a large CSV into the live tables, by COPY, through a waiting room. Each line is either in, or in the list of refused ones."""
import csv
from pathlib import Path

from sqlalchemy import text
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.orm import Session

from models import Product, Shop
from store import sign

REASONS = """
    update incoming i set reason = case
        when coalesce(i.qty, '') !~ '^[0-9]{1,9}$' or i.qty ~ '^0+$' then 'quantity'       -- nothing between two commas is null
        when not exists (select from shops s where s.id::text = i.shop) then 'unknown shop'
        when not exists (select from products p where p.sku = i.sku) then 'unknown product'
        when exists (select from incoming j where j.shop = i.shop and j.sku = i.sku and j.line < i.line) then 'twice in the file'
    end"""
ADD_STOCK = """
    insert into stock (shop_id, sku, qty) select shop::bigint, sku, qty::bigint from incoming where reason is null
    order by shop::bigint, sku collate "C"
    on conflict (shop_id, sku) do update set qty = stock.qty + excluded.qty"""
ADD_MOVES = """
    insert into moves (shop_id, sku, qty, reason, ref)
    select shop::bigint, sku, qty::bigint, 'delivery', :code from incoming where reason is null"""


def catalog(session: Session, folder: Path) -> tuple[int, int]:
    with open(folder / "shops.csv", encoding="utf-8", newline="") as file:
        shops = [{"id": int(row["shop"]), "city": row["city"]} for row in csv.DictReader(file)]
    with open(folder / "products.csv", encoding="utf-8", newline="") as file:
        products = [{"sku": row["sku"], "name": row["name"], "halalas": int(row["halalas"])} for row in csv.DictReader(file)]
    session.execute(pg_insert(Shop).on_conflict_do_nothing(), shops)
    add = pg_insert(Product)
    session.execute(add.on_conflict_do_update(index_elements=["sku"], set_={"name": add.excluded.name, "halalas": add.excluded.halalas}), products)
    return len(shops), len(products)


def delivery(session: Session, code: str, path: Path) -> tuple[int, list[tuple[int, str, str]]]:
    """Adds the file to the stock, and gives (lines added, [(line in the file, sku, reason), ...]). Each code only once."""
    with session.begin_nested():
        sign(session, code)
        session.execute(text("""create temp table incoming (line bigint generated always as identity (start with 2),
                                shop text, sku text, qty text, reason text) on commit drop"""))
        raw = session.connection().connection.driver_connection            # the psycopg connection of this same transaction
        with raw.cursor() as cursor, cursor.copy("copy incoming (shop, sku, qty) from stdin with (format csv, header true)") as copy, \\
                open(path, "rb") as file:
            while block := file.read(1 << 16):
                copy.write(block)
        session.execute(text("create index on incoming (shop, sku, line)"))
        session.execute(text("analyze incoming"))
        session.execute(text(REASONS))
        session.execute(text(ADD_STOCK))
        added = session.execute(text(ADD_MOVES), {"code": code}).rowcount
        refused = [tuple(row) for row in session.execute(text("select line, sku, reason from incoming where reason is not null order by line"))]
        session.execute(text("drop table incoming"))
    return added, refused

# ----- shop.py -----
"""shop.py: the command. fresh | load FOLDER | rush | report. The address is in DATABASE_URL."""
import os
import sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from sqlalchemy import create_engine, func, make_url, select, text
from sqlalchemy.orm import Session

import load
import store
from models import Stock

PEOPLE = 16


def make_engine():
    return create_engine(os.environ["DATABASE_URL"], pool_size=PEOPLE, max_overflow=0, pool_pre_ping=True)


def fresh(engine):
    name = make_url(str(os.environ["DATABASE_URL"])).database
    if not name.endswith(("_practice", "_test")):
        raise SystemExit(f"{name}: only a database whose name ends in _practice or _test is ever emptied")
    with engine.begin() as conn:
        conn.execute(text("drop schema public cascade"))
        conn.execute(text("create schema public"))
    print("the database is empty")


def load_folder(engine, folder):
    with Session(engine) as session:
        shops, products = load.catalog(session, folder)
        try:
            added, refused = load.delivery(session, "first delivery", folder / "delivery.csv")
        except store.AlreadyDone as error:
            raise SystemExit(f"{error}: this one is in the stock already, nothing was changed") from None
        session.commit()
    print(f"{shops} shops, {products} products, {added:,} lines added, {len(refused)} refused")
    for line, sku, reason in refused:
        print(f"  line {line:>4}  {sku}  {reason}")


def rush(engine):
    """400 customers want the 100 lamps, and each presses the button twice. Meanwhile, two shops send each other goods."""
    def buy(n):
        with Session(engine) as session:
            try:
                store.place_order(session, f"rush-{n % 500}", 1, {"P001": 1}, channel="web")
                session.commit()
                return "sold or sold before"
            except store.NotEnough:
                return "refused"

    def send(n):
        source, target = (2, 3) if n % 2 else (3, 2)
        with Session(engine) as session:
            store.transfer(session, f"rush-transfer-{n}", source, target, {"P003": 1, "P002": 1})
            session.commit()
        return "transfers"

    with ThreadPoolExecutor(PEOPLE) as people:
        jobs = [people.submit(send if n % 5 == 4 else buy, n) for n in range(1000)]
        counts = Counter(job.result() for job in jobs)
    with Session(engine) as session:
        left = session.scalar(select(Stock.qty).where(Stock.shop_id == 1, Stock.sku == "P001"))
    print(f"800 clicks: {counts['sold or sold before']} good answers, {counts['refused']} refused; {counts['transfers']} transfers; lamps left: {left}")


def report(engine):
    with Session(engine) as session:
        for shop, orders, pieces, halalas in store.summary(session):
            print(f"shop {shop}: {orders} orders, {pieces} pieces, {halalas // 100:,}.{halalas % 100:02} riyals")
        lines, pieces = session.execute(select(func.count(), func.sum(Stock.qty))).one()
        low = sum(len(store.low_stock(session, shop)) for shop in range(1, 13))
        wrong = store.check_books(session)
    print(f"stock: {lines:,} lines, {pieces:,} pieces, {low} running low")
    print("the books are right" if not wrong else f"THE BOOKS ARE WRONG: {wrong[:5]}")


def main(argv):
    engine = make_engine()
    match argv:
        case ["fresh"]:
            fresh(engine)
        case ["load", folder]:
            load_folder(engine, Path(folder))
        case ["rush"]:
            rush(engine)
        case ["report"]:
            report(engine)
        case _:
            raise SystemExit(__doc__)
    engine.dispose()


if __name__ == "__main__":
    main(sys.argv[1:])

# ----- fill.py -----
"""fill.py: gives the old orders the channel "till", a little at a time. Between migration 0002 and 0003; it can be stopped and run again."""
import os

from sqlalchemy import Engine, create_engine, text

FILL = text("update orders set channel = 'till' where id > :start and id <= :stop and channel is null")


def fill(engine: Engine, step: int = 5_000) -> int:
    with engine.connect() as conn:
        last = conn.scalar(text("select coalesce(max(id), 0) from orders"))
    done = 0
    for start in range(0, last, step):
        with engine.begin() as conn:
            done += conn.execute(FILL, {"start": start, "stop": start + step}).rowcount
    return done


if __name__ == "__main__":
    print(f"{fill(create_engine(os.environ['DATABASE_URL'])):,} orders filled")

# ----- alembic.ini -----
[alembic]
script_location = %(here)s/migrations
prepend_sys_path = .
path_separator = os

# ----- migrations/env.py -----
"""migrations/env.py: how Alembic reaches the models and the database."""
import logging
import os

from alembic import context
from sqlalchemy import create_engine, pool

from models import Base

logging.basicConfig(format="%(message)s")
logging.getLogger("alembic.runtime.migration").addFilter(lambda record: record.getMessage().startswith("Running"))
logging.getLogger("alembic.runtime.migration").setLevel(logging.INFO)

SETTINGS = {"target_metadata": Base.metadata, "transaction_per_migration": True, "compare_server_default": True}

if context.is_offline_mode():
    context.configure(dialect_name="postgresql", literal_binds=True, **SETTINGS)
    with context.begin_transaction():
        context.run_migrations()
else:
    engine = create_engine(os.environ["DATABASE_URL"], poolclass=pool.NullPool, connect_args={"options": "-c lock_timeout=5s"})
    with engine.connect() as connection:
        context.configure(connection=connection, **SETTINGS)
        with context.begin_transaction():
            context.run_migrations()

# ----- migrations/versions/0001_start.py -----
"""the first tables"""
import sqlalchemy as sa
from alembic import op

revision = "0001"
down_revision = None


def identity():
    return sa.Column("id", sa.BigInteger(), sa.Identity(always=True), primary_key=True)


def number(name, *rules, **more):
    return sa.Column(name, sa.BigInteger(), *rules, nullable=False, **more)


def words(name, *rules, **more):
    return sa.Column(name, sa.Text(), *rules, nullable=False, **more)


def now():
    return sa.Column("at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False)


def shop(**more):
    return number("shop_id", sa.ForeignKey("shops.id"), **more)


def product(**more):
    return words("sku", sa.ForeignKey("products.sku"), **more)


def upgrade() -> None:
    op.create_table("papers", sa.Column("code", sa.Text(), primary_key=True), now())
    op.create_table("shops", sa.Column("id", sa.BigInteger(), primary_key=True, autoincrement=False), words("city"))
    op.create_table("products", sa.Column("sku", sa.Text(), primary_key=True), words("name"), number("halalas"),
                    sa.CheckConstraint("halalas > 0", name="price"))
    op.create_table("stock", shop(primary_key=True), product(primary_key=True), number("qty"), number("low_at", server_default="5"),
                    sa.CheckConstraint("qty >= 0", name="qty"), sa.CheckConstraint("low_at >= 0", name="low_at"))
    op.create_table("orders", identity(), words("code", unique=True), shop(), words("status", server_default="done"), now(),
                    sa.CheckConstraint("status in ('done', 'cancelled')", name="status"))
    op.create_table("lines", number("order_id", sa.ForeignKey("orders.id"), primary_key=True), product(primary_key=True),
                    number("qty"), number("halalas"), sa.CheckConstraint("qty > 0", name="qty"))
    op.create_table("moves", identity(), shop(), product(), number("qty"), words("reason"), words("ref"), now(),
                    sa.CheckConstraint("qty <> 0", name="qty"),
                    sa.CheckConstraint("reason in ('delivery', 'sale', 'cancelled', 'transfer')", name="reason"))
    op.create_index("stock_low_idx", "stock", ["shop_id", "sku"], postgresql_where=sa.text("qty < low_at"))
    op.create_index("orders_page_idx", "orders", ["shop_id", sa.text("at desc"), sa.text("id desc")])
    op.create_index("moves_stock_idx", "moves", ["shop_id", "sku"])
    for table in ("stock", "lines", "moves"):
        op.create_index(f"{table}_sku_idx", table, ["sku"])


def downgrade() -> None:
    for table in ("moves", "lines", "orders", "stock", "products", "shops", "papers"):
        op.drop_table(table)

# ----- migrations/versions/0002_channel.py -----
"""orders get a channel, may be missing"""
import sqlalchemy as sa
from alembic import op

revision = "0002"
down_revision = "0001"

# Before the new program starts. The old one goes on, and does not notice. Then: the new program, fill.py, and 0003.


def upgrade() -> None:
    op.add_column("orders", sa.Column("channel", sa.Text(), nullable=True))


def downgrade() -> None:
    op.drop_column("orders", "channel")

# ----- migrations/versions/0003_channel_required.py -----
"""the channel is required"""
from alembic import op

revision = "0003"
down_revision = "0002"

# After fill.py. If an order without a channel is left, the validate says so, and the shop goes on as before.


def upgrade() -> None:
    with op.get_context().autocommit_block():                    # each line lets go of its lock before the next
        op.execute("alter table orders drop constraint if exists orders_channel_there")
        op.create_check_constraint("channel_there", "orders", "channel is not null", postgresql_not_valid=True)
        op.execute("alter table orders validate constraint orders_channel_there")
        op.alter_column("orders", "channel", nullable=False)
        op.drop_constraint(op.f("orders_channel_there"), "orders", type_="check")


def downgrade() -> None:
    op.alter_column("orders", "channel", nullable=True)

# ----- tests/conftest.py -----
import os

import pytest
from alembic import command
from alembic.config import Config
from sqlalchemy import create_engine, make_url, text
from sqlalchemy.orm import Session

from models import Base, Product, Shop
from store import receive

URL = os.environ["TEST_DATABASE_URL"]
if not make_url(URL).database.endswith("_test"):
    raise SystemExit("the tests empty their database, so its name has to end in _test")
os.environ["DATABASE_URL"] = URL                                 # Alembic and shop.py now see only this one


def empty(engine):
    with engine.begin() as conn:
        conn.execute(text("drop schema public cascade"))
        conn.execute(text("create schema public"))


@pytest.fixture(scope="session")
def engine():
    engine = create_engine(URL, pool_size=12)
    empty(engine)
    command.upgrade(Config("alembic.ini"), "head")               # the tables of the migrations, not those of create_all
    with Session(engine) as session:
        session.add_all([Shop(id=1, city="Riyadh"), Shop(id=2, city="Abha")])
        session.add_all([Product(sku="A", name="Lamp", halalas=1000), Product(sku="B", name="Fan", halalas=250), Product(sku="C", name="Cable", halalas=75)])
        session.commit()
    yield engine
    engine.dispose()


@pytest.fixture
def session(engine):
    """Everything a test does in here is taken back, even what it commits."""
    with engine.connect() as conn:
        outer = conn.begin()
        with Session(conn, join_transaction_mode="create_savepoint", expire_on_commit=False) as session:
            receive(session, "opening", 1, {"A": 10, "B": 10})
            session.commit()
            yield session
        outer.rollback()


@pytest.fixture
def busy(engine):
    """For tests with several people at once: these need real commits, so the tables are emptied afterwards."""
    with Session(engine) as session:
        receive(session, "opening", 1, {"A": 10, "B": 100})
        receive(session, "opening 2", 2, {"A": 100, "B": 100})
        session.commit()
    yield engine
    moving = ", ".join(table.name for table in Base.metadata.sorted_tables if table.name not in ("shops", "products"))
    with engine.begin() as conn:
        conn.execute(text(f"truncate {moving}"))

# ----- tests/test_store.py -----
from datetime import date, datetime, timedelta, timezone

import pytest
from sqlalchemy import event, func, select, text
from sqlalchemy.exc import IntegrityError

from models import Line, Move, Order, Stock
from store import (AlreadyDone, NotEnough, cancel, check_books, low_stock, orders_page, place_order, receive, sales_by_day,
                   summary, transfer)


def shelf(session, shop=1):
    return dict(session.execute(select(Stock.sku, Stock.qty).where(Stock.shop_id == shop)).all())


def count(session, table):
    return session.scalar(select(func.count()).select_from(table))


def test_a_sale(session):
    number = place_order(session, "o1", 1, {"B": 4, "A": 1})
    assert shelf(session) == {"A": 9, "B": 6}
    assert session.execute(select(Line.sku, Line.qty, Line.halalas).where(Line.order_id == number).order_by(Line.sku)).all() == [("A", 1, 1000), ("B", 4, 250)]
    assert session.execute(select(Order.status, Order.channel).where(Order.id == number)).one() == ("done", "till")
    assert sorted(session.execute(select(Move.sku, Move.qty, Move.ref).where(Move.reason == "sale"))) == [("A", -1, "o1"), ("B", -4, "o1")]


def test_all_of_it_or_nothing(session):
    place_order(session, "before", 1, {"A": 1})
    with pytest.raises(NotEnough) as error:
        place_order(session, "o1", 1, {"A": 2, "B": 11})
    assert (error.value.sku, error.value.wanted, error.value.left) == ("B", 11, 10)
    assert shelf(session) == {"A": 9, "B": 10}                    # A went back, and the order before is still there
    assert (count(session, Order), count(session, Line)) == (1, 1)
    assert place_order(session, "o1", 1, {"A": 2})                # the code is free again


def test_the_last_piece_can_be_sold(session):
    place_order(session, "o1", 1, {"A": 10})
    assert shelf(session)["A"] == 0
    with pytest.raises(NotEnough):
        place_order(session, "o2", 1, {"A": 1})


@pytest.mark.parametrize("items", [{}, {"A": 0}, {"A": -1}, {"A": 1.5}, {"A": True}])
def test_wrong_quantities(session, items):
    with pytest.raises(ValueError):
        place_order(session, "o1", 1, items)


def test_unknown_product_and_shop(session):
    with pytest.raises(KeyError, match="X, Z"):
        place_order(session, "o1", 1, {"Z": 1, "A": 1, "X": 1})
    with pytest.raises(NotEnough):
        place_order(session, "o1", 2, {"A": 1})                   # known, but never in this shop
    with pytest.raises(IntegrityError):
        place_order(session, "o1", 9, {"A": 1})
    assert count(session, Order) == 0


def test_the_same_order_twice(session):
    first = place_order(session, "o1", 1, {"A": 1, "B": 2})
    assert place_order(session, "o1", 1, {"B": 2, "A": 1}) == first
    assert shelf(session) == {"A": 9, "B": 8}
    for shop, items in [(1, {"A": 1}), (1, {"A": 1, "B": 3}), (2, {"A": 1, "B": 2})]:
        with pytest.raises(AlreadyDone):
            place_order(session, "o1", shop, items)


def test_the_price_of_that_day_stays(session):
    number = place_order(session, "o1", 1, {"A": 2})
    session.execute(text("update products set halalas = 9999 where sku = 'A'"))
    assert summary(session) == [(1, 1, 2, 2000)]
    place_order(session, "o2", 1, {"A": 1, "B": 2})
    assert summary(session) == [(1, 2, 5, 2000 + 9999 + 500)]     # two orders, and not three lines
    assert session.scalar(select(Line.halalas).where(Line.order_id == number)) == 1000


def test_cancel(session):
    number = place_order(session, "o1", 1, {"A": 3, "B": 1})
    assert cancel(session, number) is True
    assert shelf(session) == {"A": 10, "B": 10}
    assert sorted(session.execute(select(Move.sku, Move.qty).where(Move.reason == "cancelled", Move.ref == "o1"))) == [("A", 3), ("B", 1)]
    assert cancel(session, number) is False                       # a second click brings nothing back
    assert shelf(session) == {"A": 10, "B": 10}
    assert summary(session) == [(1, 0, 0, 0)]
    with pytest.raises(KeyError):
        cancel(session, number + 1000)


def test_receive_once(session):
    receive(session, "d1", 2, {"C": 5})
    receive(session, "d2", 2, {"C": 5})
    with pytest.raises(AlreadyDone):
        receive(session, "d1", 2, {"C": 5})
    assert shelf(session, 2) == {"C": 10}


def test_transfer(session):
    transfer(session, "t1", 1, 2, {"A": 4})
    assert (shelf(session)["A"], shelf(session, 2)) == (6, {"A": 4})
    with pytest.raises(AlreadyDone):
        transfer(session, "t1", 1, 2, {"A": 4})
    with pytest.raises(NotEnough):
        transfer(session, "t2", 1, 2, {"A": 1, "B": 11})
    with pytest.raises(NotEnough):
        transfer(session, "t2", 2, 1, {"A": 5})                   # goods arrive in shop 1 before they leave shop 2: none may stay
    with pytest.raises(ValueError):
        transfer(session, "t2", 1, 1, {"A": 1})
    assert (shelf(session), shelf(session, 2)) == ({"A": 6, "B": 10}, {"A": 4})


def test_low_stock(session):
    place_order(session, "o1", 1, {"A": 6, "B": 5})
    assert low_stock(session, 1) == [("A", "Lamp", 4)]            # 5 is not below 5
    place_order(session, "o2", 1, {"B": 4})
    assert low_stock(session, 1) == [("B", "Fan", 1), ("A", "Lamp", 4)]
    assert low_stock(session, 2) == []


def test_sales_by_day_in_riyadh(session):
    def at(day, hour, minute=0):
        return datetime(2026, 6, day, hour, minute, tzinfo=timezone.utc)

    place_order(session, "late", 1, {"A": 1}, at=at(1, 20, 59))   # 23:59 on the first
    place_order(session, "midnight", 1, {"B": 2}, at=at(1, 21))   # 00:00 on the second
    place_order(session, "two lines", 1, {"A": 1, "B": 1}, at=at(2, 9))
    cancel(session, place_order(session, "gone", 1, {"A": 1}, at=at(2, 10)))
    receive(session, "d1", 2, {"A": 1})
    place_order(session, "other shop", 2, {"A": 1}, at=at(2, 10))
    place_order(session, "too late", 1, {"A": 1}, at=at(4, 21))
    assert sales_by_day(session, 1, date(2026, 6, 1), date(2026, 6, 4)) == [
        (date(2026, 6, 1), 1, 1000), (date(2026, 6, 2), 2, 1750), (date(2026, 6, 3), 0, 0), (date(2026, 6, 4), 0, 0)]


def test_pages(session):
    start = datetime(2026, 6, 1, tzinfo=timezone.utc)
    ids = [place_order(session, f"o{n}", 1, {"B": 1}, at=start + timedelta(hours=n // 3)) for n in range(7)]       # three at the same time
    seen, after, asked = [], None, []
    listener = lambda *args: asked.append(args[2])
    event.listen(session.get_bind(), "before_cursor_execute", listener)
    for _ in range(5):
        page, after = orders_page(session, 1, after, size=3)
        seen += [order.id for order in page]
        assert all(line.sku == "B" for order in page for line in order.lines)
        if after is None:
            break
    event.remove(session.get_bind(), "before_cursor_execute", listener)
    assert seen == ids[::-1]
    assert len(asked) <= 2 * 3, "a question for the orders and one for the lines, on each of three pages"
    assert orders_page(session, 1, size=7)[1] is None             # exactly full, and no empty page after it
    assert orders_page(session, 2) == ([], None)


def test_the_books(session):
    number = place_order(session, "o1", 1, {"A": 3})
    receive(session, "d1", 2, {"C": 1})
    transfer(session, "t1", 1, 2, {"B": 2})
    cancel(session, number)
    assert check_books(session) == []
    session.execute(text("update stock set qty = qty + 1 where shop_id = 1 and sku = 'A'"))        # by hand, past the program
    session.execute(text("delete from stock where shop_id = 2 and sku = 'C'"))
    assert check_books(session) == [(1, "A", 11, 10), (2, "C", 0, 1)]

# ----- tests/test_rush.py -----
"""Several people at the same moment. A test with one person never finds these mistakes."""
from concurrent.futures import ThreadPoolExecutor

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from models import Order, Stock
from store import AlreadyDone, NotEnough, cancel, check_books, place_order, receive, transfer


def together(engine, jobs):
    """Runs each job(session) in a thread of its own, saves, and gives the results. An exception is a result, too."""
    def run(job):
        with Session(engine) as session:
            try:
                result = job(session)
                session.commit()
                return result
            except (NotEnough, AlreadyDone) as error:
                return type(error)

    with ThreadPoolExecutor(10) as people:
        return list(people.map(run, jobs))


def shelf(engine, shop, sku):
    with Session(engine) as session:
        assert check_books(session) == []
        return session.scalar(select(Stock.qty).where(Stock.shop_id == shop, Stock.sku == sku))


def test_ten_pieces_forty_people(busy):
    results = together(busy, [lambda s, n=n: place_order(s, f"o{n}", 1, {"A": 1}) for n in range(40)])
    assert results.count(NotEnough) == 30
    assert shelf(busy, 1, "A") == 0


def test_ten_clicks_on_one_button(busy):
    results = together(busy, [lambda s: place_order(s, "same", 1, {"A": 1, "B": 1})] * 10)
    assert len(set(results)) == 1 and results[0] is not NotEnough
    assert shelf(busy, 1, "A") == 9
    with Session(busy) as session:
        assert session.scalar(select(func.count(Order.id))) == 1


def test_ten_people_cancel_one_order(busy):
    [number] = together(busy, [lambda s: place_order(s, "o1", 1, {"A": 4})])
    assert sorted(together(busy, [lambda s: cancel(s, number)] * 10)) == [False] * 9 + [True]
    assert shelf(busy, 1, "A") == 10


def test_the_same_delivery_ten_times(busy):
    assert together(busy, [lambda s: receive(s, "d1", 1, {"A": 5})] * 10).count(AlreadyDone) == 9
    assert shelf(busy, 1, "A") == 15


def test_goods_in_both_directions(busy):
    """Without a fixed order of the rows, the database ends some of these with a DeadlockDetected."""
    jobs = [lambda s, n=n: transfer(s, f"t{n}", 1 + n % 2, 2 - n % 2, {"B": 1} if n % 3 else {"B": 1, "A": 1}) for n in range(120)]
    results = together(busy, jobs)
    assert set(results) <= {None, NotEnough}
    assert shelf(busy, 1, "B") + shelf(busy, 2, "B") == 200
    assert shelf(busy, 1, "A") + shelf(busy, 2, "A") == 110

# ----- tests/test_load.py -----
import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session

import shop
from load import catalog, delivery
from models import Product, Stock
from store import AlreadyDone, check_books


@pytest.fixture
def file(tmp_path):
    def write(*lines):
        path = tmp_path / "delivery.csv"
        path.write_text("\\n".join(["shop,sku,qty", *lines]) + "\\n", encoding="utf-8")
        return path
    return write


def shelf(session):
    return {(row.shop_id, row.sku): row.qty for row in session.execute(select(Stock.shop_id, Stock.sku, Stock.qty))}


def test_good_and_bad_lines(session, file):
    path = file("1,A,5", "2,A,7", "1,X,1", "9,A,1", "one,A,1", "1,C,", "1,C,0", "1,C,-3", "1,C,1.5", "2,A,7", '2,"C",3', "1,B,99999999999999999999")
    added, refused = delivery(session, "d1", path)
    assert added == 3
    assert refused == [(4, "X", "unknown product"), (5, "A", "unknown shop"), (6, "A", "unknown shop"), (7, "C", "quantity"), (8, "C", "quantity"),
                       (9, "C", "quantity"), (10, "C", "quantity"), (11, "A", "twice in the file"), (13, "B", "quantity")]
    assert shelf(session) == {(1, "A"): 15, (1, "B"): 10, (2, "A"): 7, (2, "C"): 3}
    assert check_books(session) == []


def test_the_same_file_twice(session, file):
    delivery(session, "d1", file("1,A,5"))
    with pytest.raises(AlreadyDone):
        delivery(session, "d1", file("1,A,5"))
    delivery(session, "d2", file("1,A,5"))                        # another delivery of the same goods is fine
    assert shelf(session)[1, "A"] == 20


def test_a_broken_file_changes_nothing(session, file):
    with pytest.raises(Exception, match="extra data"):
        delivery(session, "d1", file("1,A,5", "1,B,5,oops"))
    assert shelf(session) == {(1, "A"): 10, (1, "B"): 10}
    delivery(session, "d1", file("1,A,5"))                        # and its code is still free
    assert shelf(session)[1, "A"] == 15


def test_catalog_updates_prices(session, tmp_path):
    (tmp_path / "shops.csv").write_text("shop,city\\n1,Somewhere\\n3,Taif\\n", encoding="utf-8")
    (tmp_path / "products.csv").write_text("sku,name,halalas\\nA,Lamp XL,1200\\nN,New,5\\n", encoding="utf-8")
    assert catalog(session, tmp_path) == (2, 2)
    assert session.execute(select(Product.sku, Product.name, Product.halalas).order_by(Product.sku)).all() == [
        ("A", "Lamp XL", 1200), ("B", "Fan", 250), ("C", "Cable", 75), ("N", "New", 5)]


def test_only_a_practice_database_is_emptied(engine, monkeypatch):
    monkeypatch.setenv("DATABASE_URL", "postgresql+psycopg://user@host/shop")
    with pytest.raises(SystemExit, match="only a database"):
        shop.fresh(engine)
    with Session(engine) as session:
        assert session.scalar(select(Product.sku).where(Product.sku == "A")) == "A"

# ----- tests/test_migrations.py -----
import pytest
from alembic import command
from alembic.config import Config
from alembic.script import ScriptDirectory
from sqlalchemy import CheckConstraint, inspect, text
from sqlalchemy.exc import IntegrityError

from conftest import empty
from fill import fill
from models import Base


@pytest.fixture
def alembic(engine):
    """An empty database at the start, and at the end the shops and products that the other tests expect."""
    config = Config("alembic.ini")
    with engine.connect() as conn:
        shops = conn.execute(text("select id, city from shops")).mappings().all()
        products = conn.execute(text("select sku, name, halalas from products")).mappings().all()
    empty(engine)
    yield config
    empty(engine)
    command.upgrade(config, "head")
    with engine.begin() as conn:
        conn.execute(text("insert into shops values (:id, :city)"), [dict(row) for row in shops])
        conn.execute(text("insert into products values (:sku, :name, :halalas)"), [dict(row) for row in products])


def test_one_head():
    assert len(ScriptDirectory.from_config(Config("alembic.ini")).get_heads()) == 1


def test_up_down_up(alembic, engine):
    command.upgrade(alembic, "head")
    command.check(alembic)                                        # the files make what models.py says
    command.downgrade(alembic, "base")
    assert inspect(engine).get_table_names() == ["alembic_version"]
    command.upgrade(alembic, "head")


def test_the_rules_too(engine):
    """alembic check does not see a CheckConstraint that is only in models.py, or only in the files. This does."""
    for table in Base.metadata.sorted_tables:
        there = {rule["name"] for rule in inspect(engine).get_check_constraints(table.name)}
        assert there == {rule.name for rule in table.constraints if isinstance(rule, CheckConstraint)}, table.name


def test_a_database_with_old_orders(alembic, engine):
    """What an empty database never shows: the rows that are there already."""
    command.upgrade(alembic, "0002")
    with engine.begin() as conn:
        conn.execute(text("insert into shops values (1, 'Abha')"))
        conn.execute(text("insert into orders (code, shop_id, channel) select 'o' || n, 1, case when n % 3 = 0 then 'web' end from generate_series(1, 25) n"))
    with pytest.raises(IntegrityError, match="orders_channel_there"):
        command.upgrade(alembic, "head")
    assert fill(engine, step=10) == 17
    assert fill(engine, step=10) == 0
    command.upgrade(alembic, "head")
    with engine.connect() as conn:
        assert conn.execute(text("select channel, count(*) from orders group by 1 order by 1")).all() == [("till", 17), ("web", 8)]`,
  pitfalls: [
    B('نجحت كل الاختبارات، فنشرت. وفي أول عرض بيعت 140 قطعة من 100. اختباراتك كلها كانت لشخص واحد. اكتب اختبار الزحام قبل أن تثق بأي دالة تنقص عدداً.', 'All tests passed, so you deployed. With the first offer, 140 of 100 pieces were sold. All of your tests had a single person in them. Write the test of the rush before you trust any function that takes a number down.'),
    B('كتبت `commit` داخل `place_order`. ثم احتاج أحدهم إلى تسجيل الطلب ونقاط العميل معاً: فشلت النقاط، والطلب محفوظ. الدالة تعمل، ومن ينادي يحفظ.', 'You wrote a `commit` inside of `place_order`. Then somebody needed the order and the points of the customer together: the points failed, and the order was saved. The function works, and the caller saves.'),
    B('الصندوق صنع `code` جديداً مع كل محاولة، فلم يعد هناك طلب مكرر، بل طلبان. الرقم يُصنع **مرة**، حين يبدأ الطلب، ويبقى مع كل محاولة.', 'The till made a new `code` for each attempt, so there was no repeated order any more, but two orders. The code is made **once**, when the order begins, and stays the same for each attempt.'),
    B('صححت العدد في `stock` بيدك لأنه «خطأ واضح». الآن لا يعرف أحد لماذا يختلف عن الحركات. التصحيح حركة أيضاً: لها سبب، واسم، ووقت.', 'You corrected a number in `stock` by hand, as it was “clearly wrong”. Now nobody knows why it differs from the moves. A correction is a move, too: with a reason, a name and a time.')
  ],
  test: [
    Q(B('لماذا `127.0.0.1` وليس `localhost` في عنوان القاعدة على Windows؟', 'Why `127.0.0.1` and not `localhost` in the address of the database on Windows?'), [B('قد تنتظر `localhost` نحو ثانيتين', '`localhost` may wait for some two seconds'), B('`localhost` لا تعمل مع Docker', '`localhost` does not work with Docker'), B('الأولى مشفرة دائماً، والثانية لا', 'The first is always encrypted, the second never'), B('الثانية تحتاج إلى كلمة سر', 'The second needs a password')], B('تجرب عنوان IPv6 أولاً، ولا أحد يجيب عليه، ثم تعود. قسناها: ثانيتان مقابل جزء من مئة.', 'It first tries the address of IPv6, where nobody answers, and then comes back. We measured two seconds against a few hundredths.')),
    Q(B('أي سطر آمن مع اسم كتبه مستخدم؟', 'Which line is safe with a name that a user wrote?'), ['`conn.execute("select id from c where name = %s", (name,))`', '`conn.execute(f"select id from c where name = \'{name}\'")`', '`conn.execute("select id from c where name = \'%s\'" % name)`', '`conn.execute("select id from c where name = " + repr(name))`'], B('القيمة تسافر منفصلة عن الأمر، فلا تصير جزءاً منه مهما كُتب فيها.', 'The value travels apart from the command, so it never becomes a part of it, whatever is in it.')),
    T(B('`(name)` ليست tuple. ماذا يطبع هذا؟\n\n```\nname = "Sara"\nprint(len((name)), len((name,)))\n```', 'A `(name)` is not a tuple. What does this print?\n\n```\nname = "Sara"\nprint(len((name)), len((name,)))\n```'), ['4 1'], B('الأقواس وحدها لا تصنع tuple، بل الفاصلة. وهذا أشهر خطأ في قيم الأسئلة.', 'The brackets alone do not make a tuple, the comma does. It is the best-known mistake with the values of a question.'), null, 'name = "Sara"\nprint(len((name)), len((name,)))'),
    Q(B('مئة ألف صف جديد. ما الأسرع؟', 'A hundred thousand new rows. What is the fastest?'), ['`COPY`', '`executemany`', B('`execute` في حلقة، و`commit` في الآخر', '`execute` in a loop, and a `commit` at the end'), B('`execute` في حلقة مع `autocommit`', '`execute` in a loop, with `autocommit`')], B('طريق واحد طويل بدل رحلة لكل صف. قسناها: أقل من ربع ثانية، مقابل ثوانٍ، مقابل دقائق.', 'One long road instead of a journey for each row. We measured less than a quarter of a second, against seconds, against minutes.')),
    Q(B('برنامج يقرأ طلباً، ثم يسأل خدمة الشحن 3 ثوانٍ، ثم يحفظ، كلها في معاملة واحدة. ما المشكلة؟', 'A program reads an order, asks the shipping service for 3 seconds, and then saves, all in one transaction. What is the problem?'), [B('الاتصال والأقفال محجوزة 3 ثوانٍ', 'The connection and the locks are held for 3 seconds'), B('القاعدة تلغي المعاملة بعد ثانية واحدة', 'The database ends the transaction by itself after a second'), B('خدمة الشحن لا ترى الطلب', 'The shipping service does not see the order'), B('لا مشكلة، فالقراءة مجانية', 'None, as reading is free')], B('عشرة زوار معاً ينتهي بهم المجمّع، ومن يغيّر الجدول ينتظرهم. اسأل الخدمة خارج المعاملة.', 'Ten visitors together use up the pool, and whoever changes the table waits for them. Ask the service outside of the transaction.')),
    Q(B('كم مجمّع اتصالات يحتاج إليه برنامج ويب واحد؟', 'How many pools of connections does one web program need?'), [B('واحد، يُصنع عند البداية', 'One, made at the start'), B('واحد لكل زائر', 'One for each visitor'), B('واحد لكل جدول', 'One for each table'), B('واحد لكل دالة تسأل القاعدة', 'One for each function that asks the database')], B('مجمّع داخل الدالة يفتح اتصالات جديدة في كل مرة، وهو ما صُنع ليمنعه.', 'A pool inside of a function opens new connections each time, which is just what it was made to prevent.')),
    T(B('بعد خطأ داخل معاملة، كل أمر يُرفض. ما الأمر الذي ينهي ذلك؟ ‏`conn.____()`', 'After an error in a transaction, each command is refused. What ends that? `conn.____()`'), ['rollback'], B('والمعاملة كلها ضاعت. إن أردت أن يفشل صف وحده فضعه في نقطة حفظ.', 'The whole transaction is lost. If a single row may fail, put it into a savepoint.')),
    Q(B('عمود لوقت الموعد، والفروع في أكثر من بلد. أي نوع؟', 'A column for the time of an appointment, with shops in more than one country. Which type?'), ['`timestamptz`', '`timestamp`', '`text`', '`date`'], B('يحفظ لحظة واحدة لا خلاف عليها. أما timestamp فساعة على حائط، ولا أحد يعرف أي حائط.', 'It keeps one moment that nobody can argue about. A timestamp is a clock on a wall, and nobody knows which wall.')),
    Q(B('كيف تحفظ 49.90 ريالاً؟', 'How do you store 49.90 riyals?'), [B('`bigint` بالهللات', '`bigint`, in halalas'), B('`real` بالريالات', '`real`, in riyals'), B('`double precision` بالريالات', '`double precision`, in riyals'), B('`text` بالريالات', '`text`, in riyals')], B('أعداد صحيحة لا تفقد هللة. وnumeric(12, 2) صحيحة أيضاً، لكنها ليست في القائمة.', 'Whole numbers never lose a halala. A numeric(12, 2) would be right, too, but it is not in the list.')),
    Q(B('عميلان يسجلان البريد نفسه في اللحظة نفسها. من يمنع الثاني؟', 'Two customers sign up with the same email at the same moment. What stops the second one?'), [B('فهرس `unique` في القاعدة', 'A `unique` index in the database'), B('`select` قبل `insert`', 'A `select` before the `insert`'), B('شرط `if` في الدالة', 'An `if` in the function'), B('معاملة حول السؤال والكتابة معاً', 'A transaction around the question and the writing')], B('بين السؤال والكتابة لحظة، وفيها يكتب الآخر. القاعدة وحدها ترى الاثنين.', 'Between the question and the writing is a moment, and in it the other one writes. Only the database sees both.')),
    T(B('أكمل، ليُحجز كل موعد مرة لكل غرفة: ‏`exclude using ____ (room_id with =, during with &&)`', 'Complete it, so that no two bookings of a room overlap: `exclude using ____ (room_id with =, during with &&)`'), ['gist'], B('ومعه امتداد btree_gist لأن room_id عدد عادي. والفترة [) كي لا يتصادم موعدان متتاليان.', 'With it goes the extension btree_gist, as room_id is a plain number. The period is [), so that two bookings in a row do not collide.')),
    Q(B('البريد لا يتكرر، إلا لحساب محذوف. أي فهرس؟', 'An email must be unique, except for a deleted account. Which index?'), ['`unique (email) where deleted_at is null`', '`unique (email, deleted_at)`', '`unique (deleted_at)`', '`index (email, deleted_at) where deleted_at is null`'], B('فهرس جزئي: القاعدة للأحياء فقط. أما الثاني فيقبل حسابين حيين، لأن null لا يساوي null.', 'A partial index: the rule is only for the living. The second accepts two living accounts, as a null does not equal a null.')),
    Q(B('مفتاح أجنبي `lines.order_id`. ما الذي لا تصنعه PostgreSQL لك؟', 'There is a foreign key `lines.order_id`. What does PostgreSQL not make for you?'), [B('فهرساً على `lines.order_id`', 'An index on `lines.order_id`'), B('فحص أن الطلب موجود', 'The check that the order is there'), B('منع حذف طلب ما زالت له سطور', 'The refusal to delete an order with lines'), B('فهرس المفتاح في `orders`', 'The index of the key in `orders`')], B('فكل حذف في orders يقرأ lines كلها. أضفه بيدك.', 'So each delete in orders reads all of lines. Add it by hand.')),
    T(B('ماذا يطبع هذا؟\n\n```\nconn.execute("create table s (sku text primary key, qty int)")\nconn.execute("insert into s values (\'A\', 3)")\ndone = conn.execute("update s set qty = qty - 5 where sku = \'A\' and qty >= 5")\nprint(done.rowcount)\n```', 'What does this print?\n\n```\nconn.execute("create table s (sku text primary key, qty int)")\nconn.execute("insert into s values (\'A\', 3)")\ndone = conn.execute("update s set qty = qty - 5 where sku = \'A\' and qty >= 5")\nprint(done.rowcount)\n```'), ['0'], B('لا يكفي المخزون، فلم يوافق أي صف. الصفر هو الجواب: ارفض البيع.', 'There is not enough, so no row fits. The zero is the answer: refuse the sale.'), null, 'import sqlite3\nconn = sqlite3.connect(":memory:")\nconn.execute("create table s (sku text primary key, qty int)")\nconn.execute("insert into s values (\'A\', 3)")\ndone = conn.execute("update s set qty = qty - 5 where sku = \'A\' and qty >= 5")\nprint(done.rowcount)'),
    Q(B('`insert ... on conflict do nothing returning id`، والصف موجود من قبل. ماذا يعود؟', '`insert ... on conflict do nothing returning id`, and the row is there already. What comes back?'), [B('لا شيء', 'Nothing'), B('رقم الصف الموجود', 'The number of the existing row'), B('خطأ `UniqueViolation`', 'An error `UniqueViolation`'), B('صف فيه `NULL`', 'A row with a `NULL`')], B('لم يُكتب صف فلا يعود صف. اسأل عنه بعدها، ولا تكتب fetchone()[0].', 'No row was written, so none comes back. Ask for it afterwards, and do not write a fetchone()[0].')),
    Q(B('في أي عمود تضع `jsonb`؟', 'For what do you use a `jsonb` column?'), [B('صفات تختلف من منتج إلى آخر', 'Properties that differ from product to product'), B('السعر والكمية', 'The price and the quantity'), B('رقم العميل', 'The number of the customer'), B('كل شيء، كي يكون الجدول مرناً', 'All that we have, so that the table stays flexible')], B('ما تبحث به وتحسبه وتربطه يستحق عموداً: له نوع، وقاعدة، واسم لا يُكتب خطأ بصمت.', 'What you search by, calculate with and join on deserves a column: it has a type, a rule, and a name that nobody gets wrong in silence.')),
    T(B('في النموذج: ‏`city: Mapped[str | None]`. هل العمود `nullable`؟ اكتب True أو False.', 'In a model: `city: Mapped[str | None]`. Is the column `nullable`? Write True or False.'), ['True'], B('وبلا None يصير not null. النوع والقاعدة شيء واحد.', 'Without the None it is not null. The type and the rule are one thing.'), null, 'from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column\nclass Base(DeclarativeBase): pass\nclass C(Base):\n    __tablename__ = "c"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    city: Mapped[str | None]\nprint(C.__table__.c.city.nullable)'),
    Q(B('`session.add(customer)`. ماذا أُرسل إلى القاعدة؟', '`session.add(customer)`. What was sent to the database?'), [B('لا شيء بعد', 'Nothing yet'), B('`INSERT` بلا `COMMIT`', 'An `INSERT` without a `COMMIT`'), B('`INSERT` ثم `COMMIT`', 'An `INSERT` and then a `COMMIT`'), B('`SELECT` لترى إن كان موجوداً', 'A `SELECT`, to see whether it is there')], B('يُرسل عند أول سؤال أو عند commit. لذلك يظهر خطأ القاعدة في سطر آخر غير الذي تتوقعه.', 'It is sent with the next question, or with the commit. That is why an error of the database shows up in another line than you expect.')),
    Q(B('صفحة فيها 50 طلباً، ولكل طلب اسم عميله. كم سؤالاً تريد أن ترى؟', 'A page has 50 orders, each with the name of its customer. How many questions do you want to see?'), ['2', '50', '51', '100'], B('سؤال للطلبات وآخر للعملاء مع selectinload. (ومع joinedload واحد يكفي.) وإن رأيت 51 فهي مشكلة N+1.', 'One for the orders, and one for the customers with a selectinload. (With a joinedload, a single one is enough.) If you see 51, it is the N+1 problem.')),
    Q(B('ماذا تفعل `relationship(lazy="raise")`؟', 'What does a `relationship(lazy="raise")` do?'), [B('خطأ إن لمست ما لم تحمّله', 'An error if you touch what you did not load'), B('تحمّل كل شيء من البداية', 'Loads everything from the start'), B('خطأ إن كان العمود ناقصاً', 'An error if the column is missing in the table'), B('ترتّب ما يعود', 'Sorts what comes back')], B('فيكشف أول اختبار الأسئلة الخفية، لا أول يوم مزدحم.', 'So the first test finds the hidden questions, and not the first busy day.')),
    T(B('`and` كلمة بايثون، وتُحسم قبل أن ترى SQLAlchemy شيئاً. ماذا يطبع هذا؟\n\n```\nprint("a" and "b")\n```', 'An `and` is the word of Python, and is decided before SQLAlchemy sees anything. What does this print?\n\n```\nprint("a" and "b")\n```'), ['b'], B('تعيد أحد الطرفين فقط. وفي where يبقى شرط واحد بصمت. اكتب فاصلة بين الشرطين.', 'It gives back only one of the two. In a where, a single condition is left, in silence. Write a comma between them.'), null, 'print("a" and "b")'),
    Q(B('المستخدم يختار الترتيب: `?sort=price`. ما الآمن؟', 'The user chooses the order: `?sort=price`. What is safe?'), [B('قاموس من الكلمات المسموحة إلى الأعمدة', 'A dictionary from the allowed words to columns'), B('`text(f"order by {sort}")` مباشرة', '`text(f"order by {sort}")` directly'), B('نص ملصوق، بعد حذف علامات الاقتباس منه', 'A glued text, after taking the quotes out of it'), B('`order by %s` مع الكلمة كقيمة', '`order by %s`, with the word as a value')], B('اسم العمود ليس قيمة، فلا يُرسل منفصلاً. والأخيرة ترتّب بنص ثابت، أي لا ترتّب شيئاً.', 'The name of a column is not a value, so it cannot travel apart. The last one sorts by a fixed text, that is, by nothing.')),
    T(B('العميل بلا طلبات يجب أن يظهر. أكمل: ‏`select(Customer.name, func.count(Order.id)).____(Customer.orders).group_by(Customer.id)`', 'A customer without orders has to show up. Complete it: `select(Customer.name, func.count(Order.id)).____(Customer.orders).group_by(Customer.id)`'), ['outerjoin'], B('وcount(Order.id) تعطي صفراً له، أما count() فتعطي واحداً: السطر موجود وهو فارغ.', 'A count(Order.id) gives a zero for them, while a count() gives one: the line is there, and empty.')),
    Q(B('`order.halalas += 5` ثم `commit`، وموظف آخر يفعل المثل معاً. ماذا قد يحدث؟', '`order.halalas += 5` and then a `commit`, while a colleague does the same. What may happen?'), [B('تضيع إحدى الزيادتين', 'One of the two additions is lost'), B('يزيد 10 دائماً', 'It always goes up by 10'), B('خطأ عند الثاني دائماً', 'The second always gets an error'), B('يُكتب صفان', 'Two rows are written')], B('كلاهما قرأ الرقم نفسه وكتب الناتج نفسه. اكتب values(halalas=Order.halalas + 5) لتحسبها القاعدة.', 'Both read the same number, and wrote the same result. Write a values(halalas=Order.halalas + 5), so that the database works it out.')),
    Q(B('لماذا تُختبر على PostgreSQL لا على SQLite؟', 'Why do you test on PostgreSQL and not on SQLite?'), [B('الأنواع والأقفال والقواعد ليست نفسها', 'Types, locks and rules are not the same'), B('SQLite أبطأ بكثير في تشغيل الاختبارات', 'SQLite is much slower at running the tests'), B('SQLAlchemy لا تعمل معها', 'SQLAlchemy does not work with it'), B('لا تعرف المعاملات', 'It does not know transactions')], B('اختبار أخضر على قاعدة أخرى لا يقول شيئاً عن timestamptz ولا عن for update ولا عن exclude.', 'A green test on another database says nothing about a timestamptz, a for update or an exclude.')),
    Q(B('`rowcount` بعد `session.execute(insert(...).on_conflict_do_nothing())` تعطي -1. ما الطريقة الصادقة؟', 'After a `session.execute(insert(...).on_conflict_do_nothing())`, the `rowcount` is -1. What is the honest way?'), [B('`returning`، وأنظر هل عاد صف', 'A `returning`, and see whether a row came'), B('أعامل -1 كأنها صفر', 'Treat the -1 like a zero'), B('أسأل `count(*)` قبلها وبعدها', 'Ask for a `count(*)` before and after it'), B('أكرر الأمر حتى تعطي 1', 'Repeat the same command until it gives 1')], B('لا تعد SQLAlchemy صفوف insert. وعدّ الجدول قبلها وبعدها يخطئ مع أول شخص آخر يكتب.', 'SQLAlchemy does not count the rows of an insert. Counting the table before and after is wrong as soon as somebody else writes.')),
    Q(B('أين يعرف الخادم أي هجرات نُفذت عنده؟', 'How does a server know which migrations have run on it?'), [B('من جدول `alembic_version` في القاعدة', 'From the table `alembic_version` in the database'), B('من تاريخ آخر `commit` في git', 'From the date of the last `commit` in git'), B('من ملف `alembic.ini`', 'From the file `alembic.ini`'), B('يقارن الجداول كلها بالنماذج في كل مرة', 'It compares the tables with the models each time')], B('فيه رقم واحد: آخر ملف نُفذ. لذلك لا فائدة من تعديل ملف قديم.', 'It has one number: the last file that ran. That is why editing an old file is of no use.')),
    Q(B('أي سطر في مسودة يجب أن يوقفك؟', 'Which line of a draft should make you stop?'), ['`op.drop_column("customers", "phone")`', '`op.add_column("customers", Column("note", Text()))`', '`op.create_table("notes", ...)`', '`op.drop_index("old_idx")`'], B('قد يكون تغيير اسم رأته الأداة حذفاً. والفهرس يُصنع من جديد، أما البيانات فلا.', 'It may be a new name that the tool saw as a removal. An index can be made again, and data cannot.')),
    O(B('رتّب: عمود جديد مطلوب في جدول كبير، بلا توقف.', 'Put in order: a new required column in a large table, without a stop.'), [B('هجرة تضيفه ويقبل الناقص', 'A migration that adds it, may be missing'), B('برنامج جديد يكتب فيه', 'A new program that writes it'), B('ملء القديم على دفعات', 'Filling the old rows in steps'), B('هجرة تجعله مطلوباً', 'A migration that makes it required')], B('وكل خطوة وحدها آمنة: لو توقفت بعدها يوماً لعمل كل شيء.', 'Each step is safe by itself: if you stopped for a day after any of them, everything would work.')),
    Q(B('لماذا `check (...) not valid` ثم `validate` بدل `set not null` مباشرة؟', 'Why a `check (...) not valid` and then a `validate`, instead of a `set not null` directly?'), [B('الفحص يجري والناس يكتبون', 'The check runs while people write'), B('لأن `not null` لا تعمل مع نص', 'Because `not null` does not work with text'), B('ليُسمح ببعض الصفوف الناقصة', 'To allow a few missing rows'), B('ليصير الجدول أصغر على القرص', 'To make the table smaller on the disk')], B('validate تقرأ الجدول بقفل خفيف. لكن كل سطر يجب أن يُحفظ وحده، وإلا بقي القفل الأول حتى الآخر.', 'A validate reads the table with a light lock. But each line has to be saved by itself, or the first lock stays until the end.')),
    Q(B('هجرة تنتظر قفلاً خلف تقرير طويل. ماذا يحدث لمن يأتي بعدها؟', 'A migration waits for a lock behind a long report. What happens to those who come after it?'), [B('يقفون خلفها كلهم', 'All of them stand behind it'), B('يمرون قبلها', 'They go before it'), B('يُلغى التقرير', 'The report is cancelled'), B('يقرأون نسخة قديمة', 'They read an old copy of it')], B('لذلك lock_timeout: تترك بعد 5 ثوانٍ، ويمر الناس، وتحاول بعد قليل.', 'Hence a lock_timeout: it gives up after 5 seconds, people pass, and you try again later.')),
    T(B('فهرس على جدول حي دون أن يقف الكتّاب: ‏`create index ____ orders_at_idx on orders (at)`', 'An index on a live table without stopping the writers: `create index ____ orders_at_idx on orders (at)`'), ['concurrently'], B('خارج أي معاملة. وإن فشل ترك فهرساً معطلاً يجب حذفه أولاً.', 'Outside of any transaction. If it fails, it leaves a broken index, which has to be dropped first.')),
    Q(B('البرنامج الجديد فيه خطأ، والهجرة وسّعت الجدول فقط. كيف ترجع؟', 'The new program has a mistake, and the migration only widened the table. How do you go back?'), [B('أعيد البرنامج القديم وحده', 'Bring back the old program alone'), B('`alembic downgrade` ثم البرنامج القديم', '`alembic downgrade`, and then the old program'), B('أستعيد النسخة الاحتياطية', 'Restore the backup'), B('أحذف العمود الجديد بيدي', 'Drop the new column by hand')], B('القديم لا يلاحظ عموداً زائداً. وحذفه يضيّع ما كُتب فيه.', 'The old one does not notice an extra column. Dropping it loses what has been written into it.')),
    Q(B('ما أول ما تبحث عنه في خطة سؤال بطيء؟', 'What do you look for first in the plan of a slow question?'), [B('`Seq Scan` يرمي صفوفاً كثيرة', 'A `Seq Scan` that throws many rows away'), B('عدد الأعمدة المكتوبة في `select`', 'The number of columns that stand in the `select`'), B('وقت التخطيط `Planning Time`', 'The `Planning Time`'), B('اسم القاعدة والمستخدم', 'The name of the database and the user')], B('قرأ الكثير وأبقى القليل: هنا يفيد الفهرس.', 'It read much and kept little: this is where an index helps.')),
    Q(B('فهرس على `(city, at)`. أي سؤال لا ينفعه؟', 'There is an index on `(city, at)`. Which question does it not help?'), ['`where at > \'2026-06-01\'`', '`where city = \'Abha\'`', '`where city = \'Abha\' order by at`', '`where city = \'Abha\' and at > \'2026-06-01\'`'], B('الدليل مرتب بالمدينة أولاً. وبلا مدينة يكون التاريخ مبعثراً في كل مكان منه.', 'The book is in the order of cities first. Without a city, the date is spread all over it.')),
    T(B('الفهرس على `lower(email)`، والسؤال يجب أن يطابقه. أكمل: ‏`where ____ = \'sara@example.com\'`', 'The index is on `lower(email)`, and the question has to match it. Complete it: `where ____ = \'sara@example.com\'`'), ['lower(email)'], B('يُستعمل الفهرس حين تكتب التعبير نفسه الذي صُنع عليه.', 'The index is used when you write the same expression that it was made for.')),
    Q(B('لماذا تحتاج صفحات بلا `offset` إلى `id` في الترتيب؟', 'Why do pages without an `offset` need an `id` in the order?'), [B('ليكون لكل صف مكان واحد', 'So that each row has one place'), B('لأن `id` أسرع من التاريخ', 'Because an `id` is faster than a date'), B('ليظهر الرقم في الصفحة', 'So that the number shows on the page'), B('لأن `limit` تطلبه', 'Because a `limit` asks for it')], B('طلبات كثيرة في الثانية نفسها. وبلا فاصل بينها تضيع صفوف بين صفحتين.', 'Many orders share a second. Without something to tell them apart, rows get lost between two pages.')),
    T(B('ما الصفحة التالية بعد `(5, 2)`، والترتيب تنازلي؟\n\n```\nrows = [(5, 3), (5, 2), (5, 1), (4, 9)]\nprint([r for r in rows if r < (5, 2)][0])\n```', 'What comes after `(5, 2)`, when sorted from large to small?\n\n```\nrows = [(5, 3), (5, 2), (5, 1), (4, 9)]\nprint([r for r in rows if r < (5, 2)][0])\n```'), ['(5, 1)', '(5,1)'], B('تقارن بايثون وPostgreSQL الأزواج بالطريقة نفسها: الأول، ثم الثاني عند التساوي.', 'Python and PostgreSQL compare pairs in the same way: the first, and then the second in a tie.'), null, 'rows = [(5, 3), (5, 2), (5, 1), (4, 9)]\nprint([r for r in rows if r < (5, 2)][0])'),
    Q(B('متى تختار `select ... for update`؟', 'When do you choose a `select ... for update`?'), [B('حساب بين القراءة والكتابة', 'Work between reading and writing'), B('كل قراءة من الجدول، للأمان', 'Each reading of the table, to be safe'), B('تقرير طويل عن السنة كلها', 'A long report on the whole year'), B('إدخال صف جديد في الجدول', 'Putting a new row into the table')], B('مثل حساب في بايثون لا تعرفه القاعدة. وإن كان يُكتب في update واحدة فهي أبسط، ولا يقف أحد خلفك.', 'Such as work in Python that the database cannot do. If it fits into a single update, that is simpler, and nobody has to stand behind you.')),
    Q(B('عامل أخذ مهمة بـ `for update skip locked`، ثم انقطعت الكهرباء. ماذا يحدث للمهمة؟', 'A worker took a job with a `for update skip locked`, and then the power went out. What happens to the job?'), [B('تعود حرة لغيره', 'It is free again, for any worker'), B('تبقى مقفلة إلى الأبد', 'It stays locked for ever'), B('تُحذف من الجدول', 'It is deleted from the table'), B('تُسجل منتهية', 'It is noted as done')], B('انتهى الاتصال، فأُلغيت المعاملة وقفلها. لكن ما فعله خارج القاعدة قد يتكرر: اجعله آمناً.', 'The connection ended, so the transaction went back, and its lock with it. But what it did outside of the database may be done twice: make that safe.')),
    Q(B('كيف تمنع القفل المتبادل بين طلبين فيهما الأصناف نفسها؟', 'How do you prevent a deadlock between two orders with the same products?'), [B('كلاهما يغيّر الأصناف بترتيب واحد', 'Both change the products in one order'), B('معاملة أطول لكل منهما', 'A longer transaction for each'), B('إعادة المحاولة بلا حد حتى تنجح', 'Trying again without a limit until it works'), B('حذف المفاتيح الأجنبية', 'Dropping the foreign keys')], B('من بدأ ثانياً ينتظر عند أول صف، ويده فارغة. وإعادة المحاولة شبكة أمان فقط.', 'Whoever comes second waits at the first row, with empty hands. Trying again is only a safety net.')),
    O(B('طلب واحد أُرسل مرتين معاً. رتّب ما يحدث في `place_order`.', 'One order is sent twice at once. Put in order what happens in `place_order`.'), [B('الأول يكتب صف الطلب', 'The first writes the row of the order'), B('الثاني يصطدم بالرقم نفسه، وينتظر', 'The second meets the same code, and waits'), B('الأول يحفظ', 'The first saves'), B('الثاني لا يكتب، ويعيد رقم الأول', 'The second writes nothing, and returns the number of the first')], B('الانتظار تفعله القاعدة وحدها، لأن على الرقم قاعدة unique.', 'The database does the waiting by itself, because there is a unique rule on the code.')),
    Q(B('المخزون 12، ومجموع حركاته 10. ما أول سؤال تسأله؟', 'The stock says 12, and its moves add up to 10. What is your first question?'), [B('من غيّر الرف دون أن يكتب حركة؟', 'Who changed the shelf without writing a move?'), B('أي رقم نكتب لنجعلهما متساويين الآن؟', 'Which number do we write to make them equal?'), B('أي فهرس ينقص الجدول؟', 'Which index is missing?'), B('كيف نحذف الحركات الزائدة؟', 'How do we delete the extra moves?')], B('السبب أولاً: طريق في الكود أو يد على القاعدة. وتصحيح الرقم قبل معرفته يخفي الدليل.', 'The cause comes first: a path in the code, or a hand on the database. Correcting the number before you know it hides the evidence.'))
  ]
};
