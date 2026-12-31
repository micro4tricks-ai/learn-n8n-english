// Python week 30, day 3 — SQLAlchemy 2: tables as classes, what a session does and when, the N+1 questions, filters that a user builds, errors and savepoints, tests that leave nothing behind.
// Checked 2026-12-31 with SQLAlchemy 2.1.10 on PostgreSQL 16.15 and SQLite here, and with SQLAlchemy 2.0.48 on SQLite in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('SQLAlchemy: الجداول كأصناف', 'SQLAlchemy: tables as classes'),
  goal: B('تصف جداولك بأصناف بايثون، وتعرف متى يذهب سؤال إلى القاعدة وكم سؤالاً يذهب، وتبني فلتراً مما يختاره المستخدم، وتختبر على قاعدة حقيقية دون أن تترك أثراً.',
    'You describe your tables with Python classes, know when a question goes to the database and how many go, build a filter from what a user chooses, and test on a real database without leaving a trace.'),
  learn: [
    L(B('صنف لكل جدول', 'A class for each table'),
      B('حتى الآن كتبت SQL بيدك. **SQLAlchemy** تكتب أكثره عنك، وأشهر برامج بايثون تستعملها. تصف الجدول مرة واحدة بصنف، والأنواع هي أنواع بايثون التي تعرفها:\n\n```\nclass Customer(Base):\n    __tablename__ = "customers"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str]             # not null\n    city: Mapped[str | None]      # may be missing\n```\n\n- `Mapped[str]` تعني `not null`، و`Mapped[str | None]` تسمح بالناقص.\n- `mapped_column(...)` لما لا يقوله النوع: مفتاح، و`unique=True`، و`index=True`، و`ForeignKey("customers.id")`.\n- `relationship` ليست عموداً، بل طريق من كائن إلى آخر: `order.customer.name`.\n- `create_engine(url)` فيها مجمّع اتصالات جاهز. واحد للبرنامج كله. وعنوانها `postgresql+psycopg://...`.\n\n**اقرأ الجدول الذي سيُصنع قبل أن تصدقه.** المثال يطبع SQL لـ PostgreSQL. وستجد فيه شيئين لا نريدهما: `customer_id INTEGER` (تعلمنا أمس لماذا `bigint`)، و`SERIAL` القديمة. «كود جاهز» أدناه يصلحهما مرة واحدة لكل الجداول بـ `type_annotation_map`.\n\nوستجد في الإنترنت أسلوباً قديماً: `Column(Integer)` و`session.query(...)`. يعمل، لكن محررك لا يفهم أنواعه. اكتب الجديد: `Mapped` و`select`.',
        'So far you wrote your SQL by hand. **SQLAlchemy** writes most of it for you, and the best-known programs in Python use it. You describe a table once, with a class, and the types are the Python types that you know:\n\n```\nclass Customer(Base):\n    __tablename__ = "customers"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str]             # not null\n    city: Mapped[str | None]      # may be missing\n```\n\n- `Mapped[str]` means `not null`, and `Mapped[str | None]` allows a missing value.\n- A `mapped_column(...)` is for what the type does not say: a key, `unique=True`, `index=True`, `ForeignKey("customers.id")`.\n- A `relationship` is not a column, but a way from one object to another: `order.customer.name`.\n- `create_engine(url)` has a pool of connections in it. One for the whole program. Its address is `postgresql+psycopg://...`.\n\n**Read the table that will be made before you believe in it.** The example prints the SQL for PostgreSQL. You will find two things in it that we do not want: `customer_id INTEGER` (yesterday we saw why it should be `bigint`), and the old `SERIAL`. The ready code below puts both right, once for all tables, with a `type_annotation_map`.\n\nOn the internet you will find an older style: `Column(Integer)` and `session.query(...)`. It works, but your editor does not understand its types. Write the new one: `Mapped` and `select`.'),
      `from sqlalchemy import BigInteger, CheckConstraint, ForeignKey, create_engine
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship
from sqlalchemy.schema import CreateTable


class Base(DeclarativeBase):
    pass


class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]                                                # not null
    city: Mapped[str | None]                                         # may be missing
    orders: Mapped[list["Order"]] = relationship(back_populates="customer")


class Order(Base):
    __tablename__ = "orders"
    __table_args__ = (CheckConstraint("halalas > 0", name="positive_amount"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"), index=True)
    halalas: Mapped[int] = mapped_column(BigInteger)
    customer: Mapped[Customer] = relationship(back_populates="orders")


print(CreateTable(Order.__table__).compile(dialect=postgresql.dialect()))

engine = create_engine("sqlite://")                                  # in memory; on the server: postgresql+psycopg://...
Base.metadata.create_all(engine)
with Session(engine) as session:
    session.add(Customer(name="Sara", orders=[Order(halalas=9900), Order(halalas=4500)]))
    session.commit()
    order = session.get(Order, 2)
    print(order.halalas, order.customer.name, len(order.customer.orders))`,
      B('كتب `Index("one_live_email", func.lower("email"), unique=True)`. النص `"email"` هنا كلمة ثابتة، لا اسم العمود، فالفهرس يرى القيمة نفسها في كل صف، ويقبل عميلاً واحداً فقط. وقعنا فيها ونحن نكتب هذا الدرس، وكشفها `\\d customers` قبل أن يكشفها عميل. الصحيح: `func.lower(Customer.email)`.', 'They wrote `Index("one_live_email", func.lower("email"), unique=True)`. The text `"email"` is a fixed word here, and not the name of the column, so the index sees the same value in each row, and accepts a single customer. It happened to us while writing this lesson, and a `\\d customers` found it before a customer did. The right way is `func.lower(Customer.email)`.'), { run: 1 }),
    L(B('الجلسة: متى يذهب السؤال؟', 'The session: when does the question go?'),
      B('`Session` ورقة عمل. تضيف إليها وتغيّر فيها، وهي تكتب SQL **حين تحتاج**:\n\n| تفعل | ماذا يُرسل؟ |\n|---|---|\n| `session.add(x)` | لا شيء بعد |\n| `sara.city = "Taif"` | لا شيء بعد |\n| أي `select` | تُرسل التغييرات أولاً، ثم السؤال |\n| `session.commit()` | تُرسل التغييرات، ويُحفظ كل شيء |\n| `sara.city` بعد `commit` | سؤال جديد، فقد غيّره غيرك |\n\nوللقراءة:\n\n```\nsession.scalars(select(Customer).where(...)).all()     # objects\nsession.execute(select(Customer.name, Customer.city)).all()     # rows\nsession.get(Customer, 5)     # by key, or None\n```\n\nو`.one()` ترفع خطأ إن لم تجد صفاً واحداً بالضبط، و`.one_or_none()` تقبل لا شيء، و`.first()` تأخذ الأول ولا تسأل عن الباقي. اختر ما تقصده فعلاً.\n\n**جلسة لكل عمل:** طلب ويب واحد، أو مهمة واحدة. لا جلسة عالمية للبرنامج، ولا مشاركة بين خيوط.\n\n**خارج الجلسة** الكائن صورة. ما قُرئ منه تراه، وما لم يُقرأ يعطي `DetachedInstanceError`. وبعد `commit` تُنسى القيم، فلا تراها خارجها. الحل: خذ ما تحتاج إليه **داخل** الجلسة، أو `Session(engine, expire_on_commit=False)`.\n\nوأفضل طريقة لتتعلم: `create_engine(url, echo=True)`. تطبع كل سؤال يُرسل.',
        'A `Session` is a work sheet. You add to it and change things in it, and it writes the SQL **when it has to**:\n\n| You do | What is sent? |\n|---|---|\n| `session.add(x)` | nothing yet |\n| `sara.city = "Taif"` | nothing yet |\n| any `select` | first the changes, and then the question |\n| `session.commit()` | the changes, and all of it is saved |\n| `sara.city` after a `commit` | a new question, as others may have changed it |\n\nTo read:\n\n```\nsession.scalars(select(Customer).where(...)).all()     # objects\nsession.execute(select(Customer.name, Customer.city)).all()     # rows\nsession.get(Customer, 5)     # by key, or None\n```\n\n`.one()` raises an error unless there is exactly one row, `.one_or_none()` also accepts nothing, and `.first()` takes the first and does not ask about the others. Choose the one that you really mean.\n\n**One session for each piece of work:** a single web request, or a single job. No global session for the program, and none shared between threads.\n\n**Outside of the session** an object is a photo. What was read is there, and what was not gives a `DetachedInstanceError`. After a `commit` the values are forgotten, so you cannot see them outside. The remedy: take what you need **inside** of the session, or use `Session(engine, expire_on_commit=False)`.\n\nThe best way to learn it is `create_engine(url, echo=True)`. It prints each question that is sent.'),
      `from sqlalchemy import ForeignKey, create_engine, event, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship
from sqlalchemy.orm.exc import DetachedInstanceError


class Base(DeclarativeBase):
    pass


class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(unique=True)
    city: Mapped[str | None]
    orders: Mapped[list["Order"]] = relationship(back_populates="customer")


class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    halalas: Mapped[int]
    customer: Mapped[Customer] = relationship(back_populates="orders")


engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
event.listen(engine, "before_cursor_execute", lambda conn, cur, sql, values, *rest: print("   ", " ".join(sql.split())[:75], values))

with Session(engine) as session:
    session.add_all([Customer(name="Sara", city="Abha"), Customer(name="Omar")])
    print("nothing was sent yet")
    session.commit()

with Session(engine) as session:
    sara = session.scalars(select(Customer).where(Customer.name == "Sara")).one()
    sara.city = "Taif"                                               # only a change of the object
    print("the same object:", session.get(Customer, sara.id) is sara)
    session.commit()                                                 # and here it becomes an update
    print("after the commit:")
    print(sara.city)                                                 # asked again, as others may have changed it

with Session(engine, expire_on_commit=False) as session:
    omar = session.scalars(select(Customer).where(Customer.name == "Omar")).one()
    session.commit()
print("outside of the session:", omar.name)
try:
    omar.orders
except DetachedInstanceError as error:
    print("DetachedInstanceError:", str(error).split(";")[-1].strip()[:52])`,
      B('جلسة واحدة عالمية لبرنامج ويب. ألغى طلب عمله بـ `rollback`، فألغى معه نصف عمل طلب آخر كان يكتب في اللحظة نفسها.', 'A single global session for a web program. One request took its work back with a `rollback`, and with it half of the work of another request that was writing at the same moment.'), { run: 1 }),
    L(B('مئة سؤال بدل اثنين', 'A hundred questions instead of two'),
      B('أشهر عيب في كل برنامج يستعمل أداة كهذه. الكود يبدو بريئاً:\n\n```\nfor customer in session.scalars(select(Customer)):\n    print(customer.name, len(customer.orders))\n```\n\nسؤال للعملاء، ثم **سؤال لكل عميل** عن طلباته. مع مئة عميل: 101 سؤال. اسمها مشكلة **N+1**. على حاسوبك لا تشعر بها، وعلى خادم بعيد كل سؤال رحلة.\n\n**العلاج: قل ماذا ستحتاج، من البداية:**\n\n```\nselect(Customer).options(selectinload(Customer.orders))\n```\n\n- `selectinload`: سؤال ثانٍ واحد يحضر كل الطلبات. الأفضل للقوائم.\n- `joinedload`: `join` في السؤال نفسه. الأفضل لشيء واحد: `joinedload(Order.customer)`.\n- `raiseload`: ترفع خطأ إن لمس أحد ما لم يُحمّل. وفي النموذج نفسه: `relationship(lazy="raise")`. هكذا يكشف أول اختبار المشكلة، لا أول يوم مزدحم.\n\n**والأفضل أحياناً ألا تحضر شيئاً.** تريد مجموعاً أو عدداً؟ لا تحمّل عشرة آلاف كائن لتجمعها في بايثون. اسأل القاعدة: `select(func.sum(Order.halalas))`.\n\nوكيف تعرف؟ عدّ الأسئلة، كما في المثال، واكتب اختباراً يقول: هذه الصفحة لا ترسل أكثر من ثلاثة.',
        'The best-known fault of every program that uses a tool like this. The code looks innocent:\n\n```\nfor customer in session.scalars(select(Customer)):\n    print(customer.name, len(customer.orders))\n```\n\nOne question for the customers, and then **one for each customer** about their orders. With a hundred customers: 101 questions. This is called the **N+1** problem. On your own computer you do not feel it, and on a server far away each question is a journey.\n\n**The cure: say what you will need, from the start:**\n\n```\nselect(Customer).options(selectinload(Customer.orders))\n```\n\n- `selectinload`: a single second question brings all the orders. The best one for lists.\n- `joinedload`: a `join` in the same question. The best one for a single thing: `joinedload(Order.customer)`.\n- `raiseload`: raises an error if anybody touches what was not loaded. In the model itself: `relationship(lazy="raise")`. So the first test finds the problem, and not the first busy day.\n\n**Sometimes it is best to bring nothing at all.** Do you want a sum or a count? Do not load ten thousand objects to add them up in Python. Ask the database: `select(func.sum(Order.halalas))`.\n\nHow do you find out? Count the questions, as in the example, and write a test that says: this page sends no more than three.'),
      `from sqlalchemy import ForeignKey, create_engine, event, func, select
from sqlalchemy.exc import InvalidRequestError
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, raiseload, relationship, selectinload


class Base(DeclarativeBase):
    pass


class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(unique=True)
    city: Mapped[str | None]
    orders: Mapped[list["Order"]] = relationship(back_populates="customer")


class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    halalas: Mapped[int]
    customer: Mapped[Customer] = relationship(back_populates="orders")


engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
asked = []
event.listen(engine, "before_cursor_execute", lambda conn, cur, sql, *rest: asked.append(sql))
with Session(engine) as session:
    session.add_all([Customer(name=f"C{n}", orders=[Order(halalas=n * 100), Order(halalas=50)]) for n in range(1, 101)])
    session.commit()


def total(question):
    asked.clear()
    with Session(engine) as session:
        customers = session.scalars(question).all()
        amount = sum(order.halalas for customer in customers for order in customer.orders)
    return f"{amount:,} halalas, {len(asked)} questions"


print("lazy:         ", total(select(Customer)))
print("selectinload: ", total(select(Customer).options(selectinload(Customer.orders))))
try:
    total(select(Customer).options(raiseload(Customer.orders)))
except InvalidRequestError as error:
    print("raiseload:    ", error)

asked.clear()
with Session(engine) as session:
    question = select(func.sum(Order.halalas)).join(Order.customer).where(Customer.name.like("C%"))
    print("in SQL:       ", f"{session.scalar(question):,} halalas, {len(asked)} question")`,
      B('أضاف سطراً واحداً إلى صفحة الطلبات: `order.customer.city`. نجحت كل الاختبارات، وفيها ثلاثة طلبات. وفي المتجر الحقيقي صارت الصفحة ترسل 201 سؤالاً.', 'They added a single line to the page of orders: `order.customer.city`. All tests passed, with three orders in them. In the real shop the page now sent 201 questions.'), { run: 1 }),
    L(B('فلتر يبنيه المستخدم', 'A filter that a user builds'),
      B('صفحة بحث فيها مدينة ونص وحد أدنى وترتيب، وكلها اختيارية. مع SQL مكتوب تلصق نصوصاً، وهناك يولد الخطأ. وهنا السؤال **كائن** تضيف إليه:\n\n```\nquestion = select(Customer)\nif city:\n    question = question.where(Customer.city == city)\n```\n\nكل `where` جديدة تعني «و». والقيم تذهب منفصلة دائماً.\n\n| تريد | تكتب |\n|---|---|\n| واحد من قائمة | `Customer.id.in_(ids)` |\n| ناقص | `Customer.city.is_(None)` |\n| يحتوي نصاً، بلا فرق بين الحروف | `Customer.name.icontains(text, autoescape=True)` |\n| أو | `or_(a, b)` |\n| ليس | `~a` |\n| مجموع بعد التجميع | `.having(...)` |\n| مع من لا طلبات له | `.outerjoin(Customer.orders)` |\n\n**الترتيب من قائمة مسموحة:** قاموس من كلمة المستخدم إلى العمود. وما ليس فيه يُرفض.\n\n**والفخ الأكبر: `and`.** اكتب شرطين داخل `where` بينهما فاصلة. أما `a and b` فكلمة بايثون، تحسم قبل أن ترى SQLAlchemy شيئاً، ويبقى شرط واحد **بلا أي خطأ**. جرّبناها في المثال: طلبنا عمر من أبها، فجاء كل من في أبها. وإن أردت رمزاً فهو `&` مع أقواس: `(a) & (b)`.',
        'A search page has a city, a text, a minimum and an order, and all of them are optional. With written SQL you glue texts together, and that is where mistakes are born. Here a question is **an object**, and you add to it:\n\n```\nquestion = select(Customer)\nif city:\n    question = question.where(Customer.city == city)\n```\n\nEach further `where` means “and”. The values always travel apart.\n\n| You want | You write |\n|---|---|\n| one of a list | `Customer.id.in_(ids)` |\n| missing | `Customer.city.is_(None)` |\n| has a text in it, large or small letters | `Customer.name.icontains(text, autoescape=True)` |\n| or | `or_(a, b)` |\n| not | `~a` |\n| a sum after grouping | `.having(...)` |\n| also those without orders | `.outerjoin(Customer.orders)` |\n\n**The order comes from a list of what is allowed:** a dictionary from the word of the user to the column. What is not in it is refused.\n\n**The greatest trap is `and`.** Write two conditions in a `where` with a comma between them. An `a and b` is the word of Python, decided before SQLAlchemy sees anything, and a single condition is left **without any error**. We tried it in the example: we asked for Omar from Abha, and got everybody in Abha. If you want a sign, it is `&`, with brackets: `(a) & (b)`.'),
      `from sqlalchemy import ForeignKey, create_engine, func, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(unique=True)
    city: Mapped[str | None]
    orders: Mapped[list["Order"]] = relationship(back_populates="customer")


class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    halalas: Mapped[int]
    customer: Mapped[Customer] = relationship(back_populates="orders")


engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
with Session(engine) as session:
    session.add_all([Customer(name="Sara", city="Abha", orders=[Order(halalas=9900), Order(halalas=300)]),
                     Customer(name="Omar", city="Abha", orders=[Order(halalas=700)]), Customer(name="Huda")])
    session.commit()

SORT = {"name": Customer.name, "spent": func.coalesce(func.sum(Order.halalas), 0).desc()}


def search(session, *, city=None, text="", at_least=0, sort="name"):
    spent = func.coalesce(func.sum(Order.halalas), 0).label("spent")
    question = select(Customer.name, spent, func.count(Order.id).label("orders")).outerjoin(Customer.orders).group_by(Customer.id)
    if city:
        question = question.where(Customer.city == city)
    if text:
        question = question.where(Customer.name.icontains(text, autoescape=True))     # a % in the text is only a %
    if at_least:
        question = question.having(spent >= at_least)
    return session.execute(question.order_by(SORT[sort], Customer.id)).all()          # an unknown sort is a KeyError


with Session(engine) as session:
    print(search(session, sort="spent"))
    print(search(session, city="Abha", at_least=1000))
    print(search(session, text="%"))
    for row in search(session, text="s"):
        print(row.name, row.spent, row.orders)

    wrong = select(Customer.name).where(Customer.city == "Abha" and Customer.name == "Omar")
    right = select(Customer.name).where(Customer.city == "Abha", Customer.name == "Omar")
    print(session.scalars(wrong).all(), session.scalars(right).all())`,
      B('`where(User.id == id and User.active)` في صفحة الدخول. اختفى شرط واحد بصمت، ودخل موظفون أوقفت حساباتهم قبل أشهر.', 'A `where(User.id == id and User.active)` on the sign-in page. One of the conditions vanished in silence, and people whose accounts had been stopped months ago got in.'), { run: 1 }),
    L(B('الأخطاء، وSQL حين تحتاج إليه', 'Errors, and SQL when you need it'),
      B('**الكائنات ليست لكل شيء.** ثلاث طرق في الأداة نفسها، واختر لكل عمل ما يناسبه:\n\n| العمل | الطريقة |\n|---|---|\n| قراءة شيء وتغييره | كائنات في جلسة |\n| ألف صف جديد | `session.execute(insert(Order), rows)` |\n| تغيير صفوف كثيرة، أو رصيد | `update(Order).where(...).values(...)` |\n| تقرير فيه نوافذ وتجميع | `text("select ... where id = :id")` مع قاموس |\n\nفي `text` مكان القيمة `:id`. ولا تلصق شيئاً فيه، كما في أي SQL.\n\nو`values(halalas=Order.halalas + 5)` تحسب **في القاعدة**. أما `order.halalas += 5` فتقرأ، وتحسب في بايثون، وتكتب الرقم الجاهز: لو غيّره آخر بينهما ضاع تغييره.\n\n**بعد خطأ تقف الجلسة.** كل ما بعده يعطي `PendingRollbackError`، حتى `session.rollback()`. وهو الدرس نفسه من أول أمس: المعاملة معطلة. ولصف قد يفشل وحده: `with session.begin_nested():` نقطة حفظ.\n\n**والاختبار:** على PostgreSQL حقيقية، لا على SQLite بدلاً منها. فلا `bigint` هناك، ولا فترات، ولا أقفال. وفي «كود جاهز» حيلة تجعله سريعاً: كل اختبار داخل معاملة تُلغى في آخره. حتى `commit` داخل الاختبار لا يترك أثراً. ثلاثة اختبارات أخذت عندنا أقل من ثلث ثانية.',
        '**Objects are not for everything.** There are three ways in the same tool, so choose what fits the work:\n\n| The work | The way |\n|---|---|\n| read something and change it | objects in a session |\n| a thousand new rows | `session.execute(insert(Order), rows)` |\n| change many rows, or a balance | `update(Order).where(...).values(...)` |\n| a report with windows and groups | `text("select ... where id = :id")` with a dictionary |\n\nIn a `text`, the place of a value is `:id`. Glue nothing into it, as in any SQL.\n\n`values(halalas=Order.halalas + 5)` is worked out **in the database**. An `order.halalas += 5` reads, adds in Python, and writes the finished number: if somebody changed it in between, their change is lost.\n\n**After an error, the session stands still.** Everything gives a `PendingRollbackError`, until a `session.rollback()`. It is the lesson of day one again: the transaction is out of order. For a row that may fail by itself, `with session.begin_nested():` is a savepoint.\n\n**And testing:** on a real PostgreSQL, and not on SQLite in its place. There is no `bigint` there, no periods, no locks. The ready code has a trick that makes it fast: each test runs within a transaction that is taken back at its end. Even a `commit` in the test leaves no trace. Three tests took less than a third of a second here.'),
      `from sqlalchemy import ForeignKey, create_engine, func, insert, select, text, update
from sqlalchemy.exc import IntegrityError, PendingRollbackError
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(unique=True)
    city: Mapped[str | None]
    orders: Mapped[list["Order"]] = relationship(back_populates="customer")


class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    halalas: Mapped[int]
    customer: Mapped[Customer] = relationship(back_populates="orders")


engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
with Session(engine) as session:
    session.add_all([Customer(name="Sara", orders=[Order(halalas=100)]), Customer(name="Omar")])
    session.commit()
    session.execute(insert(Order), [{"customer_id": 2, "halalas": n} for n in (50, 60, 70)])          # many rows, one command
    changed = session.execute(update(Order).where(Order.halalas < 70).values(halalas=Order.halalas + 5)).rowcount
    print("changed:", changed)
    row = session.execute(text("select max(halalas) as top, count(*) as n from orders where customer_id = :id"), {"id": 2}).one()
    print("plain SQL:", row.top, row.n)
    session.commit()

    session.add(Customer(name="Sara"))
    try:
        session.flush()
    except IntegrityError as error:
        print("IntegrityError:", error.orig)
    try:
        session.scalar(select(func.count(Customer.id)))
    except PendingRollbackError:
        print("PendingRollbackError: the session waits for a rollback")
    session.rollback()
    print("after the rollback:", session.scalar(select(func.count(Customer.id))))

    for name in ("Huda", "Sara", "Ali"):
        try:
            with session.begin_nested():                             # a savepoint
                session.add(Customer(name=name))
        except IntegrityError:
            print("there already:", name)
    session.commit()
    print(session.scalars(select(Customer.name).order_by(Customer.id)).all())`,
      B('كل الاختبارات على SQLite، وكلها خضراء. وفي الإنتاج كان رقم هاتف نصي يُكتب في عمود أعداد: قبلته SQLite، ورفضته PostgreSQL في أول طلب.', 'All tests ran on SQLite, and all were green. In production, a phone number as a text was written into a column of numbers: SQLite had accepted it, and PostgreSQL refused it with the first order.'), { run: 1 })
  ],
  practice: [
    P('أضف `echo=True` إلى `create_engine` في المثال الثاني، وشغّله.', 'Add an `echo=True` to the `create_engine` of the second example, and run it.', 'كل سؤال مع قيمه، و`BEGIN` و`COMMIT` في أماكنهما.', 'Each question with its values, and the `BEGIN` and `COMMIT` where they happen.'),
    P('أضف إلى `Order` في المثال الأول عموداً `note: Mapped[str | None]` وآخر `paid: Mapped[bool]`، واقرأ الجدول المطبوع.', 'Add a column `note: Mapped[str | None]` and another `paid: Mapped[bool]` to the `Order` of the first example, and read the printed table.', '`note VARCHAR` بلا `NOT NULL`، و`paid BOOLEAN NOT NULL`.', '`note VARCHAR` without a `NOT NULL`, and `paid BOOLEAN NOT NULL`.'),
    P('في المثال الثالث، جرّب `joinedload` بدل `selectinload`.', 'In the third example, try a `joinedload` in place of the `selectinload`.', 'خطأ يطلب `.unique()`، لأن العميل يتكرر مع كل طلب. مع القوائم `selectinload` أريح.', 'An error that asks for a `.unique()`, as the customer repeats with each order. For lists, `selectinload` is more comfortable.'),
    P('اكتب اختباراً يعد الأسئلة لصفحة من مشروعك، ويفشل إن زادت على ثلاثة.', 'Write a test that counts the questions of a page of your project, and fails if there are more than three.', 'المستمع `before_cursor_execute` من المثال الثالث يكفي.', 'The listener `before_cursor_execute` of the third example is enough.'),
    P('اطبع `select(Customer).where(Customer.city == None)` كنص.', 'Print `select(Customer).where(Customer.city == None)` as a text.', '`WHERE customers.city IS NULL`: فهمت قصدك. و`is_(None)` أوضح لمن يقرأ.', '`WHERE customers.city IS NULL`: it understood you. An `is_(None)` is clearer for the reader.'),
    P('انقل جداول أمس إلى نماذج، واصنعها في قاعدة فارغة، وقارن `\\d orders` في الاثنتين.', 'Turn the tables of yesterday into models, make them in an empty database, and compare the `\\d orders` of both.', 'كل فرق بينهما قاعدة نسيتها في النموذج.', 'Each difference between them is a rule that you forgot in the model.')
  ],
  drills: [
    D(B('اكتب النموذجين: `Product` (جدول `products`): `sku` نص هو المفتاح، و`name` مطلوب، و`halalas` عدد مطلوب وأكبر من صفر أو يساويه، و`color` قد ينقص. و`Line` (جدول `lines`): `id` مفتاح، و`sku` يشير إلى منتج موجود وعليه فهرس، و`qty` مطلوب. و`line.product` و`product.lines` طريقان بينهما.', 'Write the two models: `Product` (table `products`): the text `sku` is the key, a `name` that must be there, `halalas`, a number that must be there and is zero or more, and a `color` that may be missing. `Line` (table `lines`): `id` is the key, `sku` points at a product that exists and has an index, and `qty` must be there. `line.product` and `product.lines` are the ways between them.'),
      `from sqlalchemy import CheckConstraint, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

class Base(DeclarativeBase):
    pass

class Product(Base):
    __tablename__ = "products"
    sku: Mapped[str] = mapped_column(primary_key=True)
    name: Mapped[str | None]

class Line(Base):
    __tablename__ = "lines"
    id: Mapped[int] = mapped_column(primary_key=True)
    sku: Mapped[str]`,
      { test: `from sqlalchemy import create_engine, inspect
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
look = inspect(engine)
null = {(t, c["name"]): c["nullable"] for t in ("products", "lines") for c in look.get_columns(t)}
assert null == {("products", "sku"): False, ("products", "name"): False, ("products", "halalas"): False, ("products", "color"): True,
                ("lines", "id"): False, ("lines", "sku"): False, ("lines", "qty"): False}, null
keys = look.get_foreign_keys("lines")
assert len(keys) == 1 and keys[0]["referred_table"] == "products" and keys[0]["constrained_columns"] == ["sku"], keys
assert [i["column_names"] for i in look.get_indexes("lines")] == [["sku"]], "an index on lines.sku"
with Session(engine) as s:
    s.add(Product(sku="P1", name="Lamp", halalas=0, lines=[Line(qty=2), Line(qty=3)]))
    s.commit()
    line = s.get(Line, 1)
    assert line.product.name == "Lamp" and len(line.product.lines) == 2 and line.product.color is None
    s.add(Product(sku="P2", name="Bad", halalas=-1))
    try:
        s.commit()
    except IntegrityError:
        pass
    else:
        raise AssertionError("a price below zero got in")` },
      [B('القاعدة: `__table_args__ = (CheckConstraint("halalas >= 0"),)`، والفاصلة ضرورية.', 'The rule: `__table_args__ = (CheckConstraint("halalas >= 0"),)`, and the comma is needed.'), B('`lines: Mapped[list["Line"]] = relationship(back_populates="product")`، والعكس في `Line`.', '`lines: Mapped[list["Line"]] = relationship(back_populates="product")`, and the other way round in `Line`.')],
      `from sqlalchemy import CheckConstraint, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

class Base(DeclarativeBase):
    pass

class Product(Base):
    __tablename__ = "products"
    __table_args__ = (CheckConstraint("halalas >= 0", name="price_not_negative"),)
    sku: Mapped[str] = mapped_column(primary_key=True)
    name: Mapped[str]
    halalas: Mapped[int]
    color: Mapped[str | None]
    lines: Mapped[list["Line"]] = relationship(back_populates="product")

class Line(Base):
    __tablename__ = "lines"
    id: Mapped[int] = mapped_column(primary_key=True)
    sku: Mapped[str] = mapped_column(ForeignKey("products.sku"), index=True)
    qty: Mapped[int]
    product: Mapped[Product] = relationship(back_populates="lines")`),
    D(B('الدالة `report(session)` صحيحة، لكنها ترسل سؤالاً لكل عميل. اجعلها ترسل **اثنين على الأكثر** مهما كان عدد العملاء، بالناتج نفسه.', 'The function `report(session)` is right, but sends a question for each customer. Make it send **two at most**, however many customers there are, with the same result.'),
      `from sqlalchemy import ForeignKey, select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

class Base(DeclarativeBase):
    pass

class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    orders: Mapped[list["Order"]] = relationship()

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    halalas: Mapped[int]

def report(session):
    return {c.name: sorted(o.halalas for o in c.orders) for c in session.scalars(select(Customer).order_by(Customer.id))}`,
      { test: `from sqlalchemy import create_engine, event
from sqlalchemy.orm import Session
engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
with Session(engine) as s:
    s.add_all([Customer(name=f"C{n:02}", orders=[Order(halalas=h) for h in range(n % 4, 0, -1)]) for n in range(40)])
    s.commit()
asked = []
event.listen(engine, "before_cursor_execute", lambda conn, cur, sql, *rest: asked.append(sql))
with Session(engine) as s:
    got = report(s)
assert got["C03"] == [1, 2, 3] and got["C04"] == [], got
assert list(got) == [f"C{n:02}" for n in range(40)], "keep the order, and the customers without orders"
assert len(asked) <= 2, f"{len(asked)} questions were sent"` },
      [B('`.options(selectinload(Customer.orders))` على السؤال.', 'An `.options(selectinload(Customer.orders))` on the question.')],
      `from sqlalchemy import ForeignKey, select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, selectinload

class Base(DeclarativeBase):
    pass

class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    orders: Mapped[list["Order"]] = relationship()

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    halalas: Mapped[int]

def report(session):
    question = select(Customer).order_by(Customer.id).options(selectinload(Customer.orders))
    return {c.name: sorted(o.halalas for o in c.orders) for c in session.scalars(question)}`),
    D(B('اكتب `best(session, n)` في **سؤال واحد**: أعلى `n` عملاء بمجموع طلباتهم، كقائمة `(name, total, orders)`. من لا طلبات له مجموعه 0. وعند التساوي بالاسم.', 'Write `best(session, n)` with **one question**: the top `n` customers by the sum of their orders, as a list of `(name, total, orders)`. Those without orders have a total of 0. In a tie, by name.'),
      `from sqlalchemy import ForeignKey, func, select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

class Base(DeclarativeBase):
    pass

class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    orders: Mapped[list["Order"]] = relationship()

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    halalas: Mapped[int]

def best(session, n):
    rows = session.execute(select(Customer.name, func.sum(Order.halalas), func.count()).join(Customer.orders).group_by(Customer.name))
    return [tuple(row) for row in rows][:n]`,
      { test: `from sqlalchemy import create_engine, event
from sqlalchemy.orm import Session
engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
with Session(engine) as s:
    data = [("Omar", [50, 70]), ("Huda", []), ("Sara", [300]), ("Ali", [120]), ("Sara", [10])]
    s.add_all([Customer(name=name, orders=[Order(halalas=h) for h in amounts]) for name, amounts in data])
    s.commit()
asked = []
event.listen(engine, "before_cursor_execute", lambda conn, cur, sql, *rest: asked.append(sql))
with Session(engine) as s:
    got = best(s, 10)
    assert got == [("Sara", 300, 1), ("Ali", 120, 1), ("Omar", 120, 2), ("Sara", 10, 1), ("Huda", 0, 0)], got
    assert best(s, 2) == got[:2]
assert len(asked) == 2, "one question for each call"
assert "LIMIT" in asked[-1].upper(), "let the database cut the list"` },
      [B('عميلتان اسمهما Sara: جمّع بـ `Customer.id`. و`outerjoin` تبقي هدى.', 'Two customers are called Sara: group by `Customer.id`. An `outerjoin` keeps Huda.'), B('`func.coalesce(func.sum(Order.halalas), 0)`، و`func.count(Order.id)` لا تعد الناقص.', '`func.coalesce(func.sum(Order.halalas), 0)`, and a `func.count(Order.id)` does not count the missing.')],
      `from sqlalchemy import ForeignKey, func, select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

class Base(DeclarativeBase):
    pass

class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    orders: Mapped[list["Order"]] = relationship()

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    halalas: Mapped[int]

def best(session, n):
    total = func.coalesce(func.sum(Order.halalas), 0)
    question = (select(Customer.name, total, func.count(Order.id)).outerjoin(Customer.orders)
                .group_by(Customer.id).order_by(total.desc(), Customer.name).limit(n))
    return [tuple(row) for row in session.execute(question)]`),
    D(B('أصلح `search(session, **wanted)`. المسموح: `city` (و`city=None` تعني «بلا مدينة»)، و`text` في أي مكان من الاسم بلا فرق بين الحروف، و`ids` قائمة، و`active`. ما لم يُكتب لا يفلتر. واسم غير معروف: `ValueError`. أعد الأسماء مرتبة.', 'Repair `search(session, **wanted)`. Allowed are: `city` (and `city=None` means “without a city”), a `text` anywhere in the name, in large or small letters, `ids`, a list, and `active`. What is not written does not filter. An unknown name is a `ValueError`. Return the names, sorted.'),
      `from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

class Base(DeclarativeBase):
    pass

class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    city: Mapped[str | None]
    active: Mapped[bool]

def search(session, city=None, text=None, ids=None, active=None):
    question = select(Customer.name).where((not city or Customer.city == city) and (not text or Customer.name.contains(text)))
    return session.scalars(question).all()`,
      { test: `from sqlalchemy import create_engine
from sqlalchemy.orm import Session
engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
with Session(engine) as s:
    s.add_all([Customer(id=1, name="Sara", city="Abha", active=True), Customer(id=2, name="Omar", city="Abha", active=False),
               Customer(id=3, name="Amr 100%", city=None, active=True), Customer(id=4, name="Tamara", city="Taif", active=True)])
    s.commit()
    def names(**wanted): return list(search(s, **wanted))
    assert names() == ["Amr 100%", "Omar", "Sara", "Tamara"], names()
    assert names(city="Abha") == ["Omar", "Sara"] and names(city=None) == ["Amr 100%"], names(city=None)
    assert names(city="Abha", text="SAR") == ["Sara"], names(city="Abha", text="SAR")
    assert names(text="%") == ["Amr 100%"], "a % in the text is only a %"
    assert names(active=False) == ["Omar"] and names(active=True, text="ar") == ["Sara", "Tamara"]
    assert names(ids=[4, 2]) == ["Omar", "Tamara"] and names(ids=[]) == [], "an empty list finds nobody"
    try:
        names(town="Abha")
    except ValueError:
        pass
    else:
        raise AssertionError("town is not known")` },
      [B('قاموس من الاسم إلى دالة تصنع الشرط: `{"city": lambda v: Customer.city == v, ...}`. و`== None` تصير `IS NULL` وحدها.', 'A dictionary from the name to a function that makes the condition: `{"city": lambda v: Customer.city == v, ...}`. An `== None` becomes an `IS NULL` by itself.'), B('`where(*conditions)` تجمعها بـ «و». و`icontains(text, autoescape=True)` للنص.', 'A `where(*conditions)` joins them with “and”. An `icontains(text, autoescape=True)` is for the text.')],
      `from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

class Base(DeclarativeBase):
    pass

class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    city: Mapped[str | None]
    active: Mapped[bool]

FILTERS = {
    "city": lambda value: Customer.city == value,
    "text": lambda value: Customer.name.icontains(value, autoescape=True),
    "ids": lambda value: Customer.id.in_(value),
    "active": lambda value: Customer.active == value,
}

def search(session, **wanted):
    unknown = wanted.keys() - FILTERS.keys()
    if unknown:
        raise ValueError(f"unknown filter: {', '.join(sorted(unknown))}")
    conditions = [FILTERS[name](value) for name, value in wanted.items()]
    return session.scalars(select(Customer.name).where(*conditions).order_by(Customer.name)).all()`),
    D(B('اكتب `move(session, source, target, halalas)`: تنقل مبلغاً بين حسابين وتكتب سطراً في `moves`. الرصيد لا يقل عن صفر، والحسابان موجودان. وإلا `NotEnough` أو `KeyError`، **دون أن يتغير شيء**، ودون أن يضيع عمل سابق في الجلسة نفسها. لا تكتب `commit`، فالقرار لمن نادى. والرصيد يُحسب في القاعدة.', 'Write `move(session, source, target, halalas)`: it moves an amount between two accounts, and writes a line into `moves`. A balance does not go below zero, and both accounts exist. Otherwise a `NotEnough` or a `KeyError`, **with nothing changed**, and without losing earlier work of the same session. Do not write a `commit`: that is for the caller to decide. The balance is worked out in the database.'),
      `from sqlalchemy import select, update
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

class Base(DeclarativeBase):
    pass

class Account(Base):
    __tablename__ = "accounts"
    id: Mapped[int] = mapped_column(primary_key=True)
    halalas: Mapped[int]

class Move(Base):
    __tablename__ = "moves"
    id: Mapped[int] = mapped_column(primary_key=True)
    source: Mapped[int]
    target: Mapped[int]
    halalas: Mapped[int]

class NotEnough(Exception):
    pass

def move(session, source, target, halalas):
    a, b = session.get(Account, source), session.get(Account, target)
    a.halalas -= halalas
    b.halalas += halalas
    session.commit()`,
      { test: `from sqlalchemy import create_engine, event, func
from sqlalchemy.orm import Session
engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
asked = []
event.listen(engine, "before_cursor_execute", lambda conn, cur, sql, *rest: asked.append(sql))
def state(s):
    return dict(s.execute(select(Account.id, Account.halalas)).all()), s.scalar(select(func.count(Move.id)))
with Session(engine) as s:
    s.add_all([Account(id=1, halalas=500), Account(id=2, halalas=0)])
    s.commit()
    s.add(Account(id=3, halalas=7))                      # earlier work of the same session, not saved yet
    asked.clear()
    move(s, 1, 2, 200)
    assert state(s) == ({1: 300, 2: 200, 3: 7}, 1), state(s)
    changes = [q for q in asked if q.startswith("UPDATE")]
    assert changes and all("halalas" in q.split("SET")[1].split("WHERE")[0].partition("=")[2] for q in changes), "let the database add"
    for a, b, n, error in [(1, 2, 301, NotEnough), (1, 9, 10, KeyError), (9, 1, 10, KeyError)]:
        try:
            move(s, a, b, n)
        except error:
            pass
        else:
            raise AssertionError((a, b, n))
        assert state(s) == ({1: 300, 2: 200, 3: 7}, 1), ("something changed", a, b, n, state(s))
    move(s, 1, 2, 300)
    assert state(s)[0][1] == 0, "all of it can be moved"
    s.rollback()
    assert state(s) == ({1: 500, 2: 0}, 0), "move must not commit"` },
      [B('كل شيء داخل `with session.begin_nested():`. خطأ يخرج منها يعيد ما فعلته هي وحدها.', 'All of it goes into a `with session.begin_nested():`. An error that leaves it takes back only what was done in there.'), B('`update(Account).where(Account.id == source, Account.halalas >= halalas).values(halalas=Account.halalas - halalas)`، ثم `.rowcount`. إن كان صفراً: هل الحساب موجود؟', '`update(Account).where(Account.id == source, Account.halalas >= halalas).values(halalas=Account.halalas - halalas)`, and then the `.rowcount`. If it is zero: does the account exist?')],
      `from sqlalchemy import select, update
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

class Base(DeclarativeBase):
    pass

class Account(Base):
    __tablename__ = "accounts"
    id: Mapped[int] = mapped_column(primary_key=True)
    halalas: Mapped[int]

class Move(Base):
    __tablename__ = "moves"
    id: Mapped[int] = mapped_column(primary_key=True)
    source: Mapped[int]
    target: Mapped[int]
    halalas: Mapped[int]

class NotEnough(Exception):
    pass

def move(session, source, target, halalas):
    with session.begin_nested():
        taken = session.execute(update(Account).where(Account.id == source, Account.halalas >= halalas)
                                .values(halalas=Account.halalas - halalas)).rowcount
        if not taken:
            if session.scalar(select(Account.id).where(Account.id == source)) is None:
                raise KeyError(source)
            raise NotEnough(source)
        given = session.execute(update(Account).where(Account.id == target).values(halalas=Account.halalas + halalas)).rowcount
        if not given:
            raise KeyError(target)
        session.add(Move(source=source, target=target, halalas=halalas))`)
  ],
  code: [
    C(B('`models.py`: أساس لكل مشروع على PostgreSQL', '`models.py`: a base for every project on PostgreSQL'), `"""models.py: the tables, with types that fit PostgreSQL and rules that have names."""
from datetime import datetime
from typing import Annotated

from sqlalchemy import BigInteger, CheckConstraint, DateTime, ForeignKey, Identity, Index, MetaData, Text, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

Id = Annotated[int, mapped_column(BigInteger, Identity(always=True), primary_key=True)]
Now = Annotated[datetime, mapped_column(server_default=func.now())]


class Base(DeclarativeBase):
    type_annotation_map = {int: BigInteger, str: Text, datetime: DateTime(timezone=True)}
    metadata = MetaData(naming_convention={                  # the same names on every computer, so a migration can find them
        "pk": "%(table_name)s_pkey", "fk": "%(table_name)s_%(column_0_name)s_fkey",
        "uq": "%(table_name)s_%(column_0_N_name)s_key", "ix": "%(table_name)s_%(column_0_N_name)s_idx",
        "ck": "%(table_name)s_%(constraint_name)s"})


class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[Id]
    name: Mapped[str]
    email: Mapped[str | None]
    deleted_at: Mapped[datetime | None]
    orders: Mapped[list["Order"]] = relationship(back_populates="customer", lazy="raise")      # say what you load


# lower(Customer.email), and not lower("email"): that would be the word itself, the same for every row
Index("one_live_email", func.lower(Customer.email), unique=True, postgresql_where=Customer.deleted_at.is_(None))


class Order(Base):
    __tablename__ = "orders"
    __table_args__ = (CheckConstraint("halalas > 0", name="positive_amount"),)
    id: Mapped[Id]
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id", ondelete="RESTRICT"), index=True)
    halalas: Mapped[int]
    created_at: Mapped[Now]
    customer: Mapped[Customer] = relationship(back_populates="orders", lazy="raise")`, { show: 1 }),
    C(B('`conftest.py`: اختبارات على قاعدة حقيقية بلا أثر', '`conftest.py`: tests on a real database, without a trace'), `"""conftest.py: each test sees the real tables, may even commit, and leaves nothing behind."""
import os
from collections.abc import Iterator

import pytest
from sqlalchemy import Engine, create_engine
from sqlalchemy.orm import Session

from models import Base


@pytest.fixture(scope="session")
def engine() -> Iterator[Engine]:
    url = os.environ["TEST_DATABASE_URL"]                        # postgresql+psycopg://... a database only for tests
    if "test" not in url.rpartition("/")[2]:
        pytest.exit("TEST_DATABASE_URL has to name a database with 'test' in its name")
    engine = create_engine(url)
    Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)
    yield engine
    engine.dispose()


@pytest.fixture
def session(engine: Engine) -> Iterator[Session]:
    with engine.connect() as connection:
        outer = connection.begin()
        with Session(connection, join_transaction_mode="create_savepoint") as session:
            yield session                                        # a commit in the test only closes a savepoint
        outer.rollback()`, { show: 1 })
  ],
  words: [
    W('object-relational mapper', 'أداة تصل أصناف الكود بجداول القاعدة، واختصارها ORM', 'a tool that connects the classes of your code with tables, ORM for short', 'With an object-relational mapper, a row arrives as an object.'),
    W('to flush', 'يرسل التغييرات إلى القاعدة دون أن يحفظها نهائياً', 'to send the changes to the database without saving them for good', 'The session flushes before each query, so you see your own changes.'),
    W('lazy loading', 'تحميل متأخر: يُسأل عن الشيء عند أول لمسة', 'asking for something only when it is first touched', 'Lazy loading inside a loop sends one query for each row.'),
    W('eager loading', 'تحميل مبكر: يُحضر ما ستحتاج إليه من البداية', 'bringing what you will need from the start', 'We added eager loading, and the page went from 101 queries to two.'),
    W('detached object', 'كائن خرج من جلسته، فلا يستطيع أن يسأل القاعدة', 'an object that has left its session, and can no longer ask the database', 'You cannot load the orders of a detached object.'),
    W('naming convention', 'اتفاق على طريقة التسمية', 'an agreed way to give names', 'Thanks to a naming convention, each constraint has the same name everywhere.')
  ],
  read: [
    R('SQLAlchemy: Unified Tutorial', 'https://docs.sqlalchemy.org/en/20/tutorial/index.html', 'اقرأ من ORM Quick Start أولاً، ثم Working with Data. تجاوز ما لا تحتاج إليه الآن.', 'Read the ORM Quick Start first, and then “Working with Data”. Skip what you do not need now.'),
    R('SQLAlchemy: Relationship Loading Techniques', 'https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html', 'الجدول في أول الصفحة، ثم قسم raiseload.', 'The summary at the top, and then the part on raiseload.')
  ],
  challenge: B('اكتب نماذج لقاعدة عندك من قبل، دون أن تغيّر القاعدة. ثم خذ أبطأ صفحة في مشروعك، وعدّ أسئلتها، وانزل بها إلى ثلاثة أو أقل. واكتب اختباراً يمنعها من أن تعود.',
    'Write models for a database that you already have, without changing the database. Then take the slowest page of your project, count its questions, and bring them down to three or fewer. Write a test that keeps them from coming back.'),
  quiz: [
    Q(B('كم سؤالاً يُرسل؟ الجدول فيه 100 عميل، ولا `options`.\n\n```\nfor c in session.scalars(select(Customer)):\n    print(len(c.orders))\n```', 'How many questions are sent? The table has 100 customers, and there are no `options`.\n\n```\nfor c in session.scalars(select(Customer)):\n    print(len(c.orders))\n```'), ['101', '100', '2', '1'], B('واحد للعملاء، وواحد لطلبات كل عميل. ومع selectinload يصيران اثنين.', 'One for the customers, and one for the orders of each. With a selectinload it is two.')),
    Q(B('`where(Customer.city == "Abha" and Customer.name == "Omar")`: ماذا يحدث؟', '`where(Customer.city == "Abha" and Customer.name == "Omar")`: what happens?'), [B('يبقى شرط واحد، بلا خطأ', 'One condition is left, with no error'), B('يعمل الشرطان معاً', 'Both conditions work together'), B('خطأ عند تنفيذ السؤال', 'An error when the question runs'), B('لا يعود أي صف', 'No row comes back')], B('كلمة and تحسمها بايثون قبل أن يصل شيء إلى SQLAlchemy. اكتب فاصلة بين الشرطين.', 'The word and is decided by Python before anything reaches SQLAlchemy. Write a comma between the two conditions.')),
    Q(B('متى يُكتب التغيير `sara.city = "Taif"` في القاعدة ويراه غيرك؟', 'When is the change `sara.city = "Taif"` in the database, where others see it?'), [B('عند `session.commit()`', 'At the `session.commit()`'), B('فوراً مع السطر', 'At once, with the line'), B('عند `session.add(sara)`', 'At a `session.add(sara)`'), B('عند خروج المتغير من الدالة', 'When the variable leaves the function')], B('قد يُرسل قبلها مع أول سؤال (flush)، لكنه داخل معاملتك، ولا يراه أحد حتى الحفظ.', 'It may be sent before, with the next question (a flush), but that is within your transaction, and nobody sees it until you save.')),
    Q(B('تريد مجموع مليون طلب. أي طريقة؟', 'You want the sum of a million orders. Which way?'), ['`session.scalar(select(func.sum(Order.halalas)))`', '`sum(o.halalas for o in session.scalars(select(Order)))`', '`sum(session.scalars(select(Order.halalas)).all())`', '`len(session.scalars(select(Order)).all())`'], B('تجمعها القاعدة، ويعود رقم واحد. البقية تنقل مليون صف عبر الشبكة أولاً.', 'The database adds them up, and a single number comes back. The others first bring a million rows over the network.')),
    Q(B('`Mapped[str | None]` في النموذج. ماذا يعني في الجدول؟', 'There is a `Mapped[str | None]` in the model. What does it mean in the table?'), [B('العمود يقبل `NULL`', 'The column accepts `NULL`'), B('العمود `not null`', 'The column is `not null`'), B('القيمة الأصلية نص فارغ', 'Its default is an empty text'), B('العمود لا يُصنع إلا عند الحاجة', 'The column is made only when needed')], B('وبلا None يصير not null. فالنوع في بايثون والقاعدة في الجدول شيء واحد.', 'Without the None it becomes not null. So the type in Python and the rule in the table are one thing.')),
    Q(B('بعد `IntegrityError` كل سؤال يعطي `PendingRollbackError`. ماذا تفعل؟', 'After an `IntegrityError`, each question gives a `PendingRollbackError`. What do you do?'), [B('`session.rollback()`', '`session.rollback()`'), B('`session.commit()` ثانية', 'Another `session.commit()`'), B('أعيد تشغيل القاعدة', 'Restart the database'), B('`session.expire_all()`', '`session.expire_all()`')], B('المعاملة معطلة حتى تتراجع. وإن توقعت الخطأ فضع الصف في begin_nested من البداية.', 'The transaction is out of order until you go back. If you expect the error, put the row into a begin_nested from the start.')),
    T(B('أكمل: أحضر طلبات كل العملاء بسؤال ثانٍ واحد: ‏`select(Customer).options(____(Customer.orders))`', 'Complete it: bring the orders of all customers with a single second question: `select(Customer).options(____(Customer.orders))`'), ['selectinload', 'orm.selectinload'], B('ولشيء واحد لا قائمة، مثل عميل الطلب، joinedload أنسب.', 'For a single thing and not a list, such as the customer of an order, a joinedload fits better.')),
    T(B('أكمل: صف واحد بالضبط، وإلا خطأ: ‏`session.scalars(select(Customer).where(Customer.email == e)).____()`', 'Complete it: exactly one row, or an error: `session.scalars(select(Customer).where(Customer.email == e)).____()`'), ['one'], B('أما first فتأخذ الأول بصمت، حتى لو كان هناك عشرة، وهذا خطأ كنت تريد أن تراه.', 'A first silently takes the first one, even if there are ten, and that is a mistake which you wanted to see.')),
    O(B('رتّب ما يحدث في اختبار على قاعدة حقيقية لا يترك أثراً.', 'Put in order what happens in a test on a real database that leaves no trace.'), [B('تبدأ معاملة خارجية', 'An outer transaction begins'), B('تُفتح جلسة على الاتصال نفسه', 'A session is opened on the same connection'), B('الاختبار يكتب، و`commit` تغلق نقطة حفظ فقط', 'The test writes, and a `commit` only closes a savepoint'), B('تُلغى المعاملة الخارجية', 'The outer transaction is rolled back')], B('فيبدأ كل اختبار من جداول فارغة، دون أن تُصنع من جديد في كل مرة.', 'So each test begins with empty tables, which are not made again each time.'))
  ]
};
