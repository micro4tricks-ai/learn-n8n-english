// Python week 42, day 4 — the data behind a door: a repository in the words of the work, a fake that keeps the same promises, all or nothing with the news at the end, reports that go straight, and what is kept together as one thing.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; the templates with SQLite on a disk and pytest 9.0.2.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('البيانات خلف باب', 'The data behind a door'),
  goal: B('تقرأ قاعدة العمل دون أن ترى SQL، وتختبرها في جزء من الثانية بنسخة لا تكذب، وتحفظ عملاً يلمس ثلاثة جداول كله أو لا شيء، وتقول الخبر بعد أن يصير صحيحاً، وتعرف متى يذهب التقرير من طريق آخر.',
        'You read a rule of the work without seeing SQL, test it in a part of a second with a copy that does not lie, keep a piece of work that touches three tables completely or not at all, tell the news when it has become true, and know when a report takes another road.'),
  learn: [
    L(B('المنطق لا يعرف SQL', 'The work knows no SQL'),
      B('عند هدى قاعدة: لا يشتري العميل بالدين فوق حدّه. أين تعيش هذه القاعدة؟ في مشاريع كثيرة تعيش في وسط دالة فيها `SELECT`، ثم `if`، ثم `UPDATE`، ثم `commit`. لا تستطيع أن تقرأ القاعدة دون أن تقرأ SQL، ولا أن تختبرها دون قاعدة بيانات.\n\nالـ **repository** باب للبيانات، بكلمات العمل:\n\n```\nclass Accounts(Protocol):\n    def of(self, customer) -> Account: ...\n    def keep(self, account) -> None: ...\n    def owing_more_than(self, halalas) -> list[Account]: ...\n```\n\nومن خلفه يعيش كل SQL. والآن انظر إلى `buy` في المثال: أربعة أسطر، تستطيع أن تقرأها لهدى بصوت عالٍ. والقاعدة نفسها في `Account.buy`، وهو صنف لا يعرف أن هناك قاعدة بيانات.\n\n**ما الذي يجعله باباً جيداً؟**\n\n| جيد | تسرّب |\n|---|---|\n| `owing_more_than(20_000)` | `filter(where="owes > 20000")` |\n| يعطي `Account` | يعطي صفاً، أو cursor، أو كائن ORM يسأل القاعدة حين تلمسه |\n| `LookupError`، أو خطأ لك | `sqlite3.OperationalError` |\n| دالة لكل سؤال يسأله العمل | `get_all()`، ثم حلقة |\n\nالسطر الأول هو الأهم. باب فيه `where` ليس باباً، بل نافذة على SQL. يجب أن تعود إلى القائمة وتفهم أسئلة العمل كلها.\n\n**وهل تحتاج إليه دائماً؟** لا. برنامج يقرأ CSV ويكتب تقريراً: لا. صفحة تعرض جدولاً وتعدّل حقلاً: SQLModel أو SQLAlchemy مباشرة يكفي. يستحق ثمنه حين تكون هناك **قواعد**، تختبرها كثيراً، وتتغير لأسباب لا علاقة لها بالجداول.',
        'Huda has a rule: no customer buys on credit above the limit. Where does this rule live? In many projects it lives in the middle of a function with a `SELECT`, then an `if`, then an `UPDATE` and then a `commit`. You cannot read the rule without reading SQL, and cannot test it without a database.\n\nA **repository** is a door to the data, in the words of the work:\n\n```\nclass Accounts(Protocol):\n    def of(self, customer) -> Account: ...\n    def keep(self, account) -> None: ...\n    def owing_more_than(self, halalas) -> list[Account]: ...\n```\n\nAll of the SQL lives behind it. And now look at `buy` in the example: four lines, which you can read aloud to Huda. The rule itself is in `Account.buy`, a class that does not know that there is a database.\n\n**What makes it a good door?**\n\n| Good | It leaks |\n|---|---|\n| `owing_more_than(20_000)` | `filter(where="owes > 20000")` |\n| it gives an `Account` | it gives a row, a cursor, or an ORM object that asks the database when you touch it |\n| a `LookupError`, or an error of your own | `sqlite3.OperationalError` |\n| one function for each question of the work | `get_all()`, and then a loop |\n\nThe first line matters most. A door with a `where` in it is no door, but a window on SQL. You should be able to read the list, and understand all questions that the work asks.\n\n**And do you always need it?** No. A program that reads a CSV and writes a report: no. A page that shows a table and changes a field: SQLModel or SQLAlchemy by itself is enough. It is worth its price when there are **rules**, which you test a lot, and which change for reasons that have nothing to do with tables.'),
      `import sqlite3
from dataclasses import dataclass
from typing import Protocol


@dataclass
class Account:
    customer: str
    limit: int                                                 # in halalas: how much this customer may owe us
    owes: int = 0

    def buy(self, halalas):
        if self.owes + halalas > self.limit:
            raise ValueError(f"{self.customer} would owe {(self.owes + halalas) / 100}, and the limit is {self.limit / 100}")
        self.owes += halalas


class Accounts(Protocol):
    """What the work asks for, in its own words. No SELECT, no row, no cursor."""
    def of(self, customer: str) -> Account: ...
    def keep(self, account: Account) -> None: ...
    def owing_more_than(self, halalas: int) -> list[Account]: ...


class SqlAccounts:
    def __init__(self, db): self.db = db

    def of(self, customer):
        row = self.db.execute("SELECT customer, credit, owes FROM account WHERE customer = ?", (customer,)).fetchone()
        if row is None:
            raise LookupError(f"no account for {customer}")
        return Account(*row)

    def keep(self, account):
        self.db.execute("INSERT INTO account VALUES (?, ?, ?) ON CONFLICT (customer) DO UPDATE SET credit = excluded.credit, owes = excluded.owes", (account.customer, account.limit, account.owes))

    def owing_more_than(self, halalas):
        return [Account(*row) for row in self.db.execute("SELECT customer, credit, owes FROM account WHERE owes > ? ORDER BY owes DESC", (halalas,))]


def buy(customer, halalas, accounts: Accounts):                # the work. You can read it aloud to Huda
    account = accounts.of(customer)
    account.buy(halalas)
    accounts.keep(account)
    return account.owes


db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE account (customer TEXT PRIMARY KEY, credit INTEGER NOT NULL, owes INTEGER NOT NULL CHECK (owes >= 0)) STRICT")
accounts = SqlAccounts(db)
accounts.keep(Account("Reem", 100_000))
accounts.keep(Account("Fahad", 50_000, 45_000))
for customer, halalas in (("Reem", 30_000), ("Fahad", 10_000), ("Maha", 1)):
    try:
        print(customer, "owes", buy(customer, halalas, accounts) / 100)
    except (ValueError, LookupError) as error:
        print(type(error).__name__, error)
print([account.customer for account in accounts.owing_more_than(20_000)])`,
      B('كتب سامي `BaseRepository` فيه `get` و`list` و`filter` و`update` لكل جدول، 14 جدولاً. لم تظهر فيه قاعدة واحدة من قواعد المتجر. صار عنده SQL بأسماء أخرى، وأربعة عشر ملفاً.', 'Sami wrote a `BaseRepository` with `get`, `list`, `filter` and `update` for each of 14 tables. Not one rule of the shop showed in it. It was SQL under other names, in fourteen files.'), { run: 1 }),
    L(B('نسخة مزيفة لا تكذب', 'A fake that does not lie'),
      B('الآن تستطيع أن تضع مكان قاعدة البيانات قاموساً، فتعمل الاختبارات في جزء من الثانية. هذا هو الـ **fake**: يعمل حقاً، لكن في الذاكرة.\n\nوخطره أنه **يقبل ما لا تقبله القاعدة**. انظر إلى `FirstFake` في المثال: خمسة أسطر يكتبها الجميع. والجدول يقول أين كذبت:\n\n| الوعد | SQLite | القاموس |\n|---|---|---|\n| ما حُفظ يعود | نعم | نعم |\n| التغيير يحتاج إلى `keep` | نعم | **لا** |\n| غير موجود: خطأ | نعم | لا، بل `None` |\n| أقل من صفر: مرفوض | نعم | لا |\n| الترتيب بالاسم | نعم | لا، بل بترتيب الإضافة |\n\nالسطر الثاني هو الأخطر. القاموس يعطيك **الكائن نفسه**. تغيّره وتنسى `keep`، فيجد الاختبار القيمة الجديدة، لأنها الكائن نفسه. كل شيء أخضر، وفي الحياة لا يُحفظ شيء. العلاج `deepcopy` عند الدخول وعند الخروج.\n\n**وكيف تعرف أن نسختك لا تكذب؟ اختبر الاثنتين بالاختبارات نفسها.** في القالب `test_store.py` fixture واحدة لها قيمتان، `sql` و`fake`، فيعمل كل اختبار مرتين. إذا نسيت النسخة المزيفة قيداً في الجدول، صار اختبارها أحمر.\n\n**متى تأخذ fake، ومتى القاعدة الحقيقية؟**\n\n- قواعد العمل، بمئات الحالات: fake.\n- الـ repository نفسه: القاعدة الحقيقية دائماً. SQLite في مجلد مؤقت سريعة. ومع PostgreSQL حاوية (الأسبوع 30).\n- مسار كامل أو مساران من الباب إلى القاعدة: الحقيقية.\n\nوإذا كانت اختباراتك مع القاعدة الحقيقية سريعة بما يكفي، فلا تكتب fake أصلاً. ما لم يُكتب لا يكذب.',
        'Now you can put a dictionary in the place of the database, and the tests run in a part of a second. This is a **fake**: it really works, but in the memory.\n\nIts danger is that it **accepts what the database does not**. Look at `FirstFake` in the example: five lines that everybody writes. And the table says where it lied:\n\n| The promise | SQLite | The dictionary |\n|---|---|---|\n| what is kept comes back | yes | yes |\n| a change needs a `keep` | yes | **no** |\n| nobody there: an error | yes | no, a `None` |\n| below zero: refused | yes | no |\n| in the order of names | yes | no, as they were added |\n\nThe second line is the most dangerous one. The dictionary gives you **the object itself**. You change it, and forget the `keep`, and the test finds the new value, as it is the same object. Everything is green, and in real life nothing is kept. The remedy is a `deepcopy` on the way in and on the way out.\n\n**And how do you know that your fake does not lie? Run the same tests on both.** In the template `test_store.py` one fixture has two values, `sql` and `fake`, and so each test runs twice. If the fake has forgotten a limit of the table, its test is red.\n\n**When do you take the fake, and when the real database?**\n\n- rules of the work, with hundreds of cases: the fake.\n- the repository itself: always the real database. SQLite in a temporary folder is fast. For PostgreSQL there is a container (week 30).\n- one or two whole ways from the door to the database: the real one.\n\nAnd if your tests with the real database are fast enough, do not write a fake at all. What was not written cannot lie.'),
      `import sqlite3
from copy import deepcopy
from dataclasses import dataclass


@dataclass
class Account:
    customer: str
    owes: int = 0


class Sql:
    def __init__(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("CREATE TABLE account (customer TEXT PRIMARY KEY, owes INTEGER NOT NULL CHECK (owes >= 0)) STRICT")

    def of(self, customer):
        if row := self.db.execute("SELECT customer, owes FROM account WHERE customer = ?", (customer,)).fetchone():
            return Account(*row)
        raise LookupError(customer)

    def keep(self, account):
        try:
            self.db.execute("INSERT INTO account VALUES (?, ?) ON CONFLICT (customer) DO UPDATE SET owes = excluded.owes", (account.customer, account.owes))
        except sqlite3.IntegrityError as error:
            raise ValueError(str(error)) from error

    def all(self): return [Account(*row) for row in self.db.execute("SELECT customer, owes FROM account ORDER BY customer")]


class FirstFake:                                               # five lines, and it lies four times
    def __init__(self): self.kept = {}
    def of(self, customer): return self.kept.get(customer)
    def keep(self, account): self.kept[account.customer] = account
    def all(self): return list(self.kept.values())


class HonestFake:
    def __init__(self): self.kept = {}

    def of(self, customer):
        if customer not in self.kept:
            raise LookupError(customer)
        return deepcopy(self.kept[customer])                   # a copy, as a database gives one: who forgets keep() has changed nothing

    def keep(self, account):
        if account.owes < 0:
            raise ValueError("owes >= 0")
        self.kept[account.customer] = deepcopy(account)

    def all(self): return [deepcopy(self.kept[name]) for name in sorted(self.kept)]


def raises(kind, call):
    try:
        call()
    except kind:
        return True
    except Exception:
        pass
    return False


def who_forgets_to_keep(box):
    box.keep(Account("Reem", 5))
    box.of("Reem").owes = 99
    return box.of("Reem").owes == 5


PROMISES = {"what is kept comes back": lambda box: (box.keep(Account("Reem", 5)), box.of("Reem"))[1] == Account("Reem", 5),
            "a change needs a keep": who_forgets_to_keep,
            "nobody there: LookupError": lambda box: raises(LookupError, lambda: box.of("Maha")),
            "below zero is refused": lambda box: raises(ValueError, lambda: box.keep(Account("Reem", -1))),
            "all come by name": lambda box: ([box.keep(Account(name)) for name in ("Reem", "Fahad")], [one.customer for one in box.all()])[1] == ["Fahad", "Reem"]}
print(f"{'':27}" + "".join(f"{kind.__name__:>12}" for kind in (Sql, FirstFake, HonestFake)))
for name, promise in PROMISES.items():
    print(f"{name:27}" + "".join(f"{'yes' if promise(kind()) else 'NO':>12}" for kind in (Sql, FirstFake, HonestFake)))`,
      B('كانت عند عمر 300 اختبار خضراء مع القاموس. وفي أول يوم حقيقي: `UNIQUE constraint failed`. القاموس يكتب فوق الطلب القديم بصمت، والقاعدة ترفض. ولو عمل اختبار واحد على الاثنين، لظهر ذلك في أول دقيقة.', 'Omar had 300 green tests with the dictionary. And on the first real day: `UNIQUE constraint failed`. The dictionary writes over the old order in silence, and the database refuses. A single test that runs on both would have shown it in the first minute.'), { run: 1 }),
    L(B('كله أو لا شيء، ثم الخبر', 'All or nothing, and then the news'),
      B('شراء واحد يلمس المخزون والطلب والدين. إذا سقط في المنتصف، فماذا بقي؟\n\nفي المثال `buy_loose` يحفظ كل جزء وحده. طلبت ريم كيسين من القهوة وثلاثة أكواب، وفي المخزون كوب واحد. النتيجة: خطأ، **والقهوة خُصمت، والطلب فيه ثلاثة أكواب غير موجودة، وعندها رسالتا شكر**.\n\nالـ **unit of work** يقول: هذا العمل واحد. يُحفظ كله أو لا شيء. وفي Python هو `with`:\n\n```\nwith Work(db, tell) as work:\n    work.take(product, pieces)\n    work.order(number, product, pieces)\n    work.news.append(...)\n```\n\nالـ transaction تعرفها من الأسبوع 21. والجديد هنا ثلاث قواعد لمكانها:\n\n1. **من يبدأ العمل ينهيه، ولا أحد غيره.** لا `commit` داخل `take` ولا داخل `order`. دالة صغيرة تحفظ وحدها تقطع عمل من استدعاها إلى نصفين، ولا يعرف.\n2. **الأخبار تنتظر.** كل ما يجب أن يُقال يُجمع في `work.news`، ويخرج **بعد** الـ `COMMIT`. قبله ليس صحيحاً بعد.\n3. **العالم الخارجي ليس في الـ transaction.** شركة التوصيل لا تعود بـ `ROLLBACK`. لا تحجز طرداً وأنت تمسك قفل القاعدة: احفظ أولاً أن الحجز مطلوب، ثم يحجزه عامل بعد ذلك.\n\n**وبين الـ `COMMIT` والخبر ثغرة صغيرة:** إذا انقطعت الكهرباء هناك، فالطلب محفوظ، ولم تصل رسالة. لرسالة شكر هذا مقبول. ولحجز طرد لا: اكتب الخبر في جدول **داخل** الـ transaction نفسها. هذا هو صندوق الصادر من الأسبوع 36.\n\n**وإذا كنت تستعمل SQLAlchemy:** الـ `Session` هي unit of work جاهزة. `with Session.begin() as session:` يحفظ في النهاية أو يعود. والقاعدة الأولى تبقى عليك: لا `session.commit()` في الدوال الصغيرة.',
        'A single sale touches the stock, the order and the debt. If it falls in the middle, what is left?\n\nIn the example `buy_loose` keeps each part by itself. Reem wanted two bags of coffee and three mugs, and there is one mug in the stock. The result: an error, **the coffee is counted down, three mugs that do not exist are in the order, and two thank-you messages are out**.\n\nA **unit of work** says: this is one piece of work. All of it is kept, or nothing. In Python it is a `with`:\n\n```\nwith Work(db, tell) as work:\n    work.take(product, pieces)\n    work.order(number, product, pieces)\n    work.news.append(...)\n```\n\nYou know the transaction from week 21. New are three rules about its place:\n\n1. **Whoever begins the work ends it, and nobody else.** There is no `commit` in `take`, and none in `order`. A small function that keeps its own part cuts the work of its caller in two, and the caller does not know.\n2. **The news waits.** All that has to be told is collected in `work.news`, and goes out **after** the `COMMIT`. Before that it is not true yet.\n3. **The world outside is not in the transaction.** A delivery company does not come back with a `ROLLBACK`. Do not book a parcel while you hold the lock of the database: first keep that a booking is wanted, and let a worker book it after that.\n\n**And there is a small gap between the `COMMIT` and the news:** if the power fails there, the order is kept, and no message has gone out. For a thank-you this is fine. For the booking of a parcel it is not: write the news into a table **inside** of the same transaction. This is the outbox of week 36.\n\n**And if you use SQLAlchemy:** its `Session` is a unit of work, ready-made. `with Session.begin() as session:` keeps everything at the end, or goes back. The first rule is still up to you: no `session.commit()` in the small functions.'),
      `import sqlite3


class Work:
    """with Work(db, tell) as work: …   All of it is kept, or nothing. And what there is to tell is told when it is kept."""

    def __init__(self, db, tell): self.db, self.tell, self.news = db, tell, []

    def __enter__(self):
        self.db.execute("BEGIN IMMEDIATE")
        return self

    def __exit__(self, kind, error, trace):
        self.db.execute("ROLLBACK" if kind else "COMMIT")
        if not kind:
            for news in self.news:
                self.tell(news)

    def take(self, product, pieces):                           # no COMMIT in here, and in no other function that does a part of the work
        if self.db.execute("UPDATE stock SET pieces = pieces - ? WHERE product = ? AND pieces >= ?", (pieces, product, pieces)).rowcount != 1:
            raise ValueError(f"not enough {product}")

    def order(self, number, product, pieces):
        self.db.execute("INSERT INTO orders VALUES (?, ?, ?)", (number, product, pieces))


def buy_loose(db, tell, number, lines):                        # each part keeps its own
    for product, pieces in lines:
        db.execute("INSERT INTO orders VALUES (?, ?, ?)", (number, product, pieces))
        tell(f"{number}: thank you for {pieces} x {product}")
        if db.execute("UPDATE stock SET pieces = pieces - ? WHERE product = ? AND pieces >= ?", (pieces, product, pieces)).rowcount != 1:
            raise ValueError(f"not enough {product}")


def buy_together(db, tell, number, lines):
    with Work(db, tell) as work:
        for product, pieces in lines:
            work.take(product, pieces)
            work.order(number, product, pieces)
            work.news.append(f"{number}: thank you for {pieces} x {product}")


for buy in (buy_loose, buy_together):
    db, told = sqlite3.connect(":memory:", autocommit=True), []
    db.executescript("CREATE TABLE stock (product TEXT, pieces INTEGER); INSERT INTO stock VALUES ('coffee', 10), ('mug', 1); CREATE TABLE orders (number TEXT, product TEXT, pieces INTEGER)")
    for number, lines in (("A-1", [("coffee", 2), ("mug", 3)]), ("A-2", [("coffee", 1), ("mug", 1)])):
        try:
            buy(db, told.append, number, lines)
        except ValueError as error:
            print(f"{buy.__name__}: {number} {error}")
    print("   stock ", dict(db.execute("SELECT * FROM stock")))
    print("   orders", db.execute("SELECT * FROM orders").fetchall())
    print("   told  ", told)`,
      B('أضافت سارة `db.commit()` في آخر دالة `take`، «كي لا أنساه». عملت الدالة وحدها في كل اختبار. لكن الاسترجاع يستدعيها بين خطوتين، فصار نصفه يُحفظ دائماً. وبعد شهرين نقص المخزون 31 كوباً.', 'Sara added a `db.commit()` at the end of `take`, “so that I do not forget it”. By itself the function worked in each test. But the code for returns calls it between two steps, and now one half of that was always kept. Two months later 31 mugs were missing in the stock.'), { run: 1 }),
    L(B('التقرير يذهب مباشرة', 'A report goes straight'),
      B('الباب جيد. فكتب سامي تقرير «أفضل العملاء» من خلاله أيضاً: كل الطلبات، وكل طلب مع أسطره وعميله، ثم حلقة تجمع.\n\nالمثال يعدّ: **1,501 سؤال**. ومباشرة بـ SQL: سؤال واحد، والجواب نفسه.\n\nالـ repository يعطيك شيئاً كاملاً لتعمل عليه وتحفظه. والتقرير لا يحفظ شيئاً ولا تهمه القواعد. يريد صفوفاً وأعمدة ومجموعاً. **هما حاجتان مختلفتان، فأعطهما طريقين:**\n\n| | الكتابة | القراءة للعرض |\n|---|---|---|\n| ماذا يمر | شيء واحد كامل | صفوف مسطحة من خمسة جداول |\n| القواعد | كلها | لا شيء منها |\n| الطريق | repository ووحدة عمل | دالة فيها SQL، في ملف `reports.py` |\n| الشكل | أصنافك | ما تحتاج إليه الصفحة بالضبط |\n\nاسم هذا في الكتب CQRS، وهو يبدو أكبر مما هو. لا تحتاج إلى قاعدتين ولا إلى أحداث. تحتاج إلى ملف تجتمع فيه أسئلة القراءة، فيجدها من يغيّر الجدول.\n\n**والخطأ المعاكس موجود أيضاً:** لأن القراءة المباشرة سهلة، يبدأ أحدهم **يكتب** مباشرة: `UPDATE account SET owes = 0` في ملف التقارير. الآن هناك طريق لا يمر بالقاعدة. اجعل اتصال التقارير للقراءة فقط: في PostgreSQL دور له `SELECT` وحده، وفي SQLite `file:shop.db?mode=ro`.\n\n**وكيف تعرف أنك سألت كثيراً؟** كما في الأسبوع الماضي: عدّ. في المثال `set_trace_callback(asked.append)`. واختبار يقول «سؤال واحد، مهما كبرت البيانات» يحميك سنين.',
        'The door is good. So Sami wrote the report “best customers” through it as well: all orders, each with its lines and its customer, and then a loop that adds up.\n\nThe example counts: **1,501 questions**. And straight, with SQL: one question, and the same answer.\n\nA repository gives you a whole thing, to work on it and to keep it. A report keeps nothing, and does not care about rules. It wants rows, columns and a sum. **These are two different needs, so give them two roads:**\n\n| | To write | To read and show |\n|---|---|---|\n| what passes | one whole thing | flat rows out of five tables |\n| the rules | all of them | none of them |\n| the road | a repository and a unit of work | a function with SQL in it, in a file `reports.py` |\n| the form | your classes | exactly what the page needs |\n\nIn books this is named CQRS, and it sounds larger than it is. You need neither two databases nor events. You need a file in which the questions for reading stand together, so that they are found by whoever changes a table.\n\n**And the opposite mistake exists as well:** as it is so easy to read directly, somebody begins to **write** directly: `UPDATE account SET owes = 0` in the file with the reports. Now there is a road that does not pass by the rule. Let the connection of the reports only read: in PostgreSQL a role that only has `SELECT`, and in SQLite `file:shop.db?mode=ro`.\n\n**And how do you know that you ask too much?** As last week: count. In the example it is `set_trace_callback(asked.append)`. And a test that says “one question, however large the data becomes” protects you for years.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer INTEGER, day TEXT); CREATE TABLE line (order_id INTEGER, product TEXT, halalas INTEGER); CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT)")
db.executemany("INSERT INTO customer VALUES (?, ?)", [(number, f"customer {number}") for number in range(1, 41)])
db.executemany("INSERT INTO orders VALUES (?, ?, ?)", [(number, 1 + number % 40, f"2026-12-{1 + number % 28:02}") for number in range(1, 501)])
db.executemany("INSERT INTO line VALUES (?, ?, ?)", [(number, product, 1000 + number) for number in range(1, 501) for product in ("coffee", "mug", "filter")])
db.execute("CREATE INDEX of_order ON line (order_id)")


class Orders:
    """Good for the work on one order: it brings the whole order, with all that belongs to it."""

    def get(self, number):
        number, customer, day = db.execute("SELECT id, customer, day FROM orders WHERE id = ?", (number,)).fetchone()
        name = db.execute("SELECT name FROM customer WHERE id = ?", (customer,)).fetchone()[0]
        return {"number": number, "day": day, "customer": name, "lines": db.execute("SELECT product, halalas FROM line WHERE order_id = ?", (number,)).fetchall()}

    def all(self):
        return [self.get(number) for (number,) in db.execute("SELECT id FROM orders").fetchall()]


def best_through_the_door():
    totals = {}
    for order in Orders().all():
        totals[order["customer"]] = totals.get(order["customer"], 0) + sum(halalas for _, halalas in order["lines"])
    return sorted(totals.items(), key=lambda item: (-item[1], item[0]))[:3]


def best_customers():
    """A report only reads. It may ask the database directly, in its own file, and give back plain rows."""
    return db.execute("""SELECT name, sum(halalas) AS total FROM line JOIN orders ON orders.id = order_id JOIN customer ON customer.id = customer
                         GROUP BY customer.id ORDER BY total DESC, name LIMIT 3""").fetchall()


for way in (best_through_the_door, best_customers):
    asked = []
    db.set_trace_callback(asked.append)
    answer = way()
    db.set_trace_callback(None)
    print(f"{way.__name__:22} {len(asked):>5} questions  {answer}")`,
      B('كانت صفحة «أفضل العملاء» سريعة مع 50 طلباً. وفي موسم التخفيضات صار الطلب 9,000، والصفحة 40 ثانية. فأضاف سامي cache. ثم سأل أحدهم لماذا لا يظهر عميل اليوم. سؤال SQL واحد كان يكفي.', 'The page “best customers” was fast with 50 orders. In the season of the sales there were 9,000, and the page took 40 seconds. So Sami added a cache. Then somebody asked why the customer of today does not show. One question in SQL would have been enough.'), { run: 1 }),
    L(B('ما الذي يُحفظ معاً؟', 'What is kept together?'),
      B('قاعدة: لا أكثر من 20 قطعة في الطرد. أين تفحصها؟ سطر الطلب وحده لا يعرف، فهو يرى قطعه فقط. القاعدة تخص **الأسطر كلها معاً**.\n\nفاجعل الطلب وأسطره شيئاً واحداً له باب واحد. لا يضيف أحد سطراً إلا بـ `order.add(...)`. اسم هذا **aggregate**: مجموعة أشياء تُقرأ معاً وتُحفظ معاً، وتحرسها قواعد واحدة.\n\nفي المثال يرفض الباب القطعة الحادية والعشرين، ويجمع القهوة في سطر واحد. وفي آخره ما يحدث بلا باب: جدول الأسطر، ودالة تضيف سطرها. 26 قطعة، والقهوة مرتين، ولم يكن أي سطر وحده خطأ.\n\n**فأين الحدود؟** ثلاثة أسئلة:\n\n| السؤال | الطلب وأسطره | الطلب والعميل |\n|---|---|---|\n| هل هناك قاعدة على الاثنين **في كل لحظة**؟ | نعم: 20 قطعة | لا |\n| هل يُحذفان معاً؟ | نعم | لا، فالعميل يبقى |\n| هل يعمل عليهما شخصان في الوقت نفسه؟ | لا | نعم، كثيراً |\n| إذن | شيء واحد | شيئان، والطلب يحفظ **رقم** العميل فقط |\n\n**اجعلها صغيرة.** من يضع العميل وطلباته كلها في شيء واحد يقرأ 900 طلب ليغيّر رقم هاتف، ويقفلها كلها. وشخصان يعملان على طلبين مختلفين ينتظر أحدهما الآخر.\n\n**وثلاث قواعد تخرج من هنا:**\n\n1. repository واحد لكل aggregate، لا لكل جدول. لا يوجد `LineRepository`.\n2. من الخارج تشير إلى شيء آخر برقمه، لا بالكائن نفسه.\n3. وحدة عمل واحدة تغيّر شيئاً واحداً **إن أمكن**. وإذا احتاجت إلى اثنين، كما في الدين والبيع، فهذا مسموح ما داما في القاعدة نفسها.\n\n**وشخصان يفتحان الطلب نفسه؟** رقم نسخة على الطلب كله، كما في الأسبوع 30. وهذا سهل الآن، لأن الطلب شيء واحد: نسخة واحدة تكفي لأسطره كلها.',
        'A rule: no more than 20 pieces in a parcel. Where do you check it? A line of the order does not know, as it only sees its own pieces. The rule is about **all lines together**.\n\nSo make the order and its lines one thing with one door. Nobody adds a line but with `order.add(...)`. This is named an **aggregate**: a group of things that are read together and kept together, and guarded by the same rules.\n\nIn the example the door refuses the twenty-first piece, and puts the coffee into a single line. And at its end you see what happens without a door: a table for the lines, and a function that adds its own one. 26 pieces, coffee twice, and no line was wrong by itself.\n\n**So where is the border?** Three questions:\n\n| The question | The order and its lines | The order and the customer |\n|---|---|---|\n| is there a rule about both of them **at each moment**? | yes: 20 pieces | no |\n| are they deleted together? | yes | no, the customer stays |\n| do two people work on them at the same time? | no | yes, often |\n| so they are | one thing | two things, and the order only keeps the **number** of the customer |\n\n**Make them small.** Whoever puts a customer and all orders into one thing reads 900 orders to change a telephone number, and locks all of them. And of two people who work on two different orders one waits for the other.\n\n**And three rules come out of this:**\n\n1. one repository for each aggregate, and not for each table. There is no `LineRepository`.\n2. from outside you point to another thing by its number, and not with the object itself.\n3. a unit of work changes one thing **if possible**. If it needs two, like the debt and the sale, this is allowed as long as they are in the same database.\n\n**And what if two people open the same order?** A version number on the whole order, as in week 30. This is easy now, as the order is one thing: one version is enough for all of its lines.'),
      `from dataclasses import dataclass, field


@dataclass
class Line:
    product: str
    pieces: int
    each: int                                                  # halalas


@dataclass
class Order:
    """The whole order is one thing. The rules go over all of its lines, so nobody gets at a line without going through here."""
    number: str
    customer: str                                              # a name, and not the whole customer: that is another thing, with rules of its own
    _lines: list[Line] = field(default_factory=list)
    sent: bool = False

    @property
    def total(self): return sum(line.pieces * line.each for line in self._lines)

    def add(self, product, pieces, each):
        if self.sent:
            raise ValueError(f"{self.number} is on its way")
        if sum(line.pieces for line in self._lines) + pieces > 20:
            raise ValueError("more than 20 pieces do not fit into one parcel")
        for line in self._lines:
            if line.product == product:
                line.pieces += pieces                          # one line for each product: a rule about two lines
                return
        self._lines.append(Line(product, pieces, each))

    def send(self):
        if not self._lines:
            raise ValueError("an empty parcel")
        self.sent = True


order = Order("A-1042", "Reem")
steps = [lambda: order.send(), lambda: order.add("coffee", 12, 6900), lambda: order.add("coffee", 4, 6900), lambda: order.add("mug", 5, 2900), lambda: order.add("mug", 4, 2900), lambda: order.send(), lambda: order.add("gift", 1, 0)]
for step in steps:
    try:
        step()
        print("ok     ", [(line.product, line.pieces) for line in order._lines], order.total / 100)
    except ValueError as error:
        print("refused", error)

TABLE = [("A-7", "coffee", 12), ("A-7", "mug", 8)]             # and with a table for the lines, and a function that only sees its own line:
TABLE.append(("A-7", "coffee", 6))
print("\\nwithout one door:", sum(pieces for _, _, pieces in TABLE), "pieces in a parcel for 20, and coffee stands there", sum(product == "coffee" for _, product, _ in TABLE), "times")`,
      B('كتب عمر صفحة صغيرة لتصحيح عدد القطع، وفيها `UPDATE line SET pieces = ?`. سريعة وبسيطة. وبعد أسبوع رفضت شركة التوصيل طرداً فيه 34 قطعة. القاعدة كانت موجودة ومختبرة، لكن في الباب الآخر.', 'Omar wrote a small page to correct the number of pieces, with `UPDATE line SET pieces = ?` in it. Quick and simple. A week later the delivery company refused a parcel with 34 pieces. The rule was there, and it was tested, but at the other door.'), { run: 1 })
  ],
  practice: [
    P('ابحث في مشروعك عن دالة فيها `SELECT` و`if` معاً. انقل الـ `if` إلى دالة لا تعرف القاعدة.', 'Look in your project for a function that has a `SELECT` and an `if` in it. Move the `if` into a function that does not know the database.', 'اختبرها الآن بخمسة أسطر بلا قاعدة بيانات. إذا كان ذلك صعباً، فما زالت تعرف شيئاً لا تحتاج إليه.', 'Now test it with five lines, and without a database. If that is hard, it still knows something that it does not need.'),
    P('في `d2.py` احذف `deepcopy` الأولى فقط، ثم الثانية فقط، وشغّله.', 'In `d2.py` take out only the first `deepcopy`, and then only the second, and run it.', 'الأولى يكشفها الوعد الثاني. والثانية لا يكشفها أي وعد في المثال! أضف وعداً: من غيّر الكائن **بعد** `keep` لم يغيّر المحفوظ.', 'The second promise finds the first one. But no promise of the example finds the second! Add one: whoever changes the object **after** the `keep` has not changed what is kept.'),
    P('في `d3.py` أضف إلى `take` سطر `self.db.execute("COMMIT")`، وشغّله.', 'In `d3.py` add the line `self.db.execute("COMMIT")` to `take`, and run it.', '`cannot commit - no transaction is active`. SQLite تصرخ هنا لأن النهاية تحاول أن تحفظ مرة ثانية. ومكتبات كثيرة لا تصرخ، بل تبدأ transaction جديدة بصمت.', '`cannot commit - no transaction is active`, or the same for the rollback. SQLite cries out here, as the end tries to keep it a second time. Many libraries do not, and begin a new transaction in silence.'),
    P('في `d4.py` ضاعف الطلبات إلى ألف، وانظر إلى العددين.', 'In `d4.py` double the orders to a thousand, and look at both numbers.', '3,001 و1. العدد الذي يكبر مع البيانات هو الذي سيؤلمك.', '3,001 and 1. The number that grows with the data is the one that will hurt.'),
    P('في `d5.py` أضف `remove(product)`. هل يجوز أن يفرغ الطلب؟ ومتى؟', 'Add a `remove(product)` to `d5.py`. May the order become empty? And when?', 'قبل الإرسال نعم، فالقاعدة عند `send`. اسأل دائماً: هل تصح القاعدة في كل لحظة، أم عند خطوة واحدة؟', 'Before it is sent, yes, as that rule stands at `send`. Always ask: does a rule hold at each moment, or only at one step?'),
    P('اكتب على ورقة كل جداول مشروعك، وارسم دائرة حول ما يُحفظ معاً.', 'Write all tables of your project on paper, and draw a circle around those that are kept together.', 'كل دائرة repository واحد. وإذا كانت عندك دائرة واحدة حول الجميع، فاسأل السؤال الثالث من الجدول.', 'Each circle is one repository. If you have one circle around everything, ask the third question of the table.')
  ],
  drills: [
    D(B('اكتب `Notes` لجدول `note (id INTEGER PRIMARY KEY, customer TEXT, text TEXT, done INTEGER)`. ‏`add(customer, text)` تعطي الرقم. و`get(number)` تعطي `Note`، وإلا `LookupError`. و`keep(note)` تحفظ تغييراً على ملاحظة موجودة، وإلا `LookupError`. و`open_of(customer)` تعطي الملاحظات غير المنتهية بترتيب الرقم. `done` في الصنف `bool` دائماً. والقيم تذهب بعلامات `?` فقط.', 'Write `Notes` for the table `note (id INTEGER PRIMARY KEY, customer TEXT, text TEXT, done INTEGER)`. `add(customer, text)` gives the number. `get(number)` gives a `Note`, and otherwise a `LookupError`. `keep(note)` keeps a change of a note that is there, and otherwise a `LookupError`. `open_of(customer)` gives the notes that are not done, in the order of their numbers. `done` in the class is always a `bool`. Values only travel with `?` signs.'),
      `from dataclasses import dataclass

@dataclass
class Note:
    number: int
    customer: str
    text: str
    done: bool = False

class Notes:
    def __init__(self, db):
        self.db = db
    ...`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:", autocommit=True)
db.execute("CREATE TABLE note (id INTEGER PRIMARY KEY, customer TEXT NOT NULL, text TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0) STRICT")
notes = Notes(db)
one, two, three = notes.add("Reem", "call her'; DROP TABLE note; --"), notes.add("Fahad", "no sugar"), notes.add("Reem", "a gift")
assert notes.get(one) == Note(one, "Reem", "call her'; DROP TABLE note; --", False) and type(notes.get(one).done) is bool
note = notes.get(one); note.done = True
assert notes.get(one).done is False, "nothing is kept yet"
notes.keep(note)
assert notes.get(one).done is True and [n.number for n in notes.open_of("Reem")] == [three] and notes.open_of("Maha") == []
assert all(isinstance(n, Note) for n in notes.open_of("Fahad"))
for call in (lambda: notes.get(99), lambda: notes.keep(Note(99, "Reem", "x"))):
    try: call(); raise SystemExit("there is no note 99")
    except LookupError: pass
assert db.execute("SELECT count(*) FROM note").fetchone() == (3,)` },
      [B('دالة صغيرة `_note(row)` تحوّل صفاً إلى `Note` في مكان واحد، وفيها `bool(row[3])`.', 'A small function `_note(row)` turns a row into a `Note` at one place, with the `bool(row[3])` in it.'), B('`UPDATE … WHERE id = ?` تعطي `rowcount` يساوي 0 إذا لم توجد. و`lastrowid` تعطي الرقم بعد `INSERT`.', '`UPDATE … WHERE id = ?` has a `rowcount` of 0 if it is not there. And `lastrowid` gives the number after an `INSERT`.')],
      `from dataclasses import dataclass

@dataclass
class Note:
    number: int
    customer: str
    text: str
    done: bool = False

class Notes:
    ASK = "SELECT id, customer, text, done FROM note"

    def __init__(self, db):
        self.db = db

    def _note(self, row):
        number, customer, text, done = row
        return Note(number, customer, text, bool(done))

    def add(self, customer, text):
        return self.db.execute("INSERT INTO note (customer, text) VALUES (?, ?)", (customer, text)).lastrowid

    def get(self, number):
        row = self.db.execute(f"{self.ASK} WHERE id = ?", (number,)).fetchone()
        if row is None:
            raise LookupError(f"no note {number}")
        return self._note(row)

    def keep(self, note):
        done = self.db.execute("UPDATE note SET customer = ?, text = ?, done = ? WHERE id = ?", (note.customer, note.text, int(note.done), note.number))
        if done.rowcount == 0:
            raise LookupError(f"no note {note.number}")

    def open_of(self, customer):
        return [self._note(row) for row in self.db.execute(f"{self.ASK} WHERE customer = ? AND done = 0 ORDER BY id", (customer,))]`),
    D(B('اكتب `FakeStock`، نسخة في الذاكرة من جدول مخزون له هذه الوعود. `put(product, pieces)` تضع العدد، وترمي `ValueError` إذا كان أقل من صفر، ولا يتغير شيء. و`take(product, pieces)` تنقص، وترمي `ValueError` إذا لم يكف أو لم يوجد. و`all()` تعطي قائمة `(product, pieces)` مرتبة بالاسم، لا يغيّر تغييرها المخزون. و`with stock.work():` يعيد كل شيء كما كان إذا خرج منه أي خطأ، ويدع الخطأ يمر. وعمل داخل عمل: `RuntimeError`.', 'Write `FakeStock`, a copy in the memory of a table with the stock that makes these promises. `put(product, pieces)` sets the number, and raises a `ValueError` if it is below zero, and then nothing changes. `take(product, pieces)` counts down, and raises a `ValueError` if there are not enough, or none. `all()` gives a list of `(product, pieces)` in the order of the names, and changing that does not change the stock. `with stock.work():` puts everything back as it was if any error comes out of it, and lets the error pass. A work inside of a work is a `RuntimeError`.'),
      `class FakeStock:
    ...`,
      { test: `stock = FakeStock()
stock.put("mug", 3); stock.put("coffee", 10)
stock.take("mug", 3)
assert stock.all() == [("coffee", 10), ("mug", 0)]
stock.all().clear(); assert len(stock.all()) == 2
def refused(kind, call):
    try: call()
    except kind: return True
    return False
assert refused(ValueError, lambda: stock.take("mug", 1)) and refused(ValueError, lambda: stock.take("tea", 1)) and refused(ValueError, lambda: stock.put("mug", -1))
assert stock.all() == [("coffee", 10), ("mug", 0)], "a refusal changes nothing, and adds nothing"
def falls(error):
    with stock.work():
        stock.take("coffee", 4); stock.put("tea", 1)
        raise error
assert refused(KeyError, lambda: falls(KeyError("x"))) and stock.all() == [("coffee", 10), ("mug", 0)]
assert refused(KeyboardInterrupt, lambda: falls(KeyboardInterrupt())) and stock.all() == [("coffee", 10), ("mug", 0)]
with stock.work(): stock.take("coffee", 4)
assert stock.all()[0] == ("coffee", 6)
def nested():
    with stock.work():
        stock.take("coffee", 1)
        with stock.work(): pass
assert refused(RuntimeError, nested) and stock.all()[0] == ("coffee", 6)
with stock.work(): pass` },
      [B('`@contextmanager`: احفظ `before = dict(self.pieces)`، ثم `try: yield`، وعند `BaseException` أعده وارمِ.', '`@contextmanager`: keep `before = dict(self.pieces)`, then `try: yield`, and at a `BaseException` put it back and raise.'), B('علامة `self.busy` تكشف العمل الداخلي. وأطفئها في `finally`، لكن افحصها **قبل** الـ `try`، وإلا أطفأ الداخلي علامة الخارجي.', 'A mark `self.busy` finds the inner work. Take it off in a `finally`, but look at it **before** the `try`, or the inner one takes off the mark of the outer one.')],
      `from contextlib import contextmanager

class FakeStock:
    def __init__(self):
        self.pieces, self.busy = {}, False

    def put(self, product, pieces):
        if pieces < 0:
            raise ValueError("pieces >= 0")
        self.pieces[product] = pieces

    def take(self, product, pieces):
        if self.pieces.get(product, 0) < pieces:
            raise ValueError(f"not enough {product}")
        self.pieces[product] -= pieces

    def all(self):
        return sorted(self.pieces.items())

    @contextmanager
    def work(self):
        if self.busy:
            raise RuntimeError("there is a work going on already")
        self.busy, before = True, dict(self.pieces)
        try:
            yield self
        except BaseException:
            self.pieces = before
            raise
        finally:
            self.busy = False`),
    D(B('اكتب الصنف `Work(db, tell)` مع `with`. الاتصال `autocommit=True`. ابدأ بـ `BEGIN IMMEDIATE`. و`work.later(text)` تجمع خبراً. عند النجاح: `COMMIT`، ثم كل خبر إلى `tell` بالترتيب. وعند الخطأ: `ROLLBACK` ولا خبر، ويمر الخطأ. وإذا سقط `tell` مع خبر، فالعمل محفوظ، والباقي يُقال، وتجتمع الأخبار التي لم تصل في `work.untold`. واستعمال الكائن نفسه مرة ثانية يبدأ بلا أخبار قديمة.', 'Write the class `Work(db, tell)` for a `with`. The connection has `autocommit=True`. Begin with `BEGIN IMMEDIATE`. `work.later(text)` collects a piece of news. If it goes well: `COMMIT`, and then each piece of news goes to `tell`, in order. At an error: `ROLLBACK`, no news, and the error passes. If `tell` falls with one of them, the work is kept, the others are told, and the news that did not arrive is collected in `work.untold`. When the same object is used a second time, it begins without old news.'),
      `class Work:
    ...`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:", autocommit=True); db.execute("CREATE TABLE t (n INTEGER UNIQUE)")
told, seen = [], []
def tell(text):
    seen.append(db.in_transaction)
    if text == "bad": raise OSError("no line")
    told.append(text)
work = Work(db, tell)
with work as same:
    assert same is work and db.in_transaction
    db.execute("INSERT INTO t VALUES (1)"); work.later("one"); work.later("bad"); work.later("two")
    assert told == []
assert told == ["one", "two"] and work.untold == ["bad"] and seen == [False] * 3, "the news comes after the COMMIT"
try:
    with work:
        db.execute("INSERT INTO t VALUES (2)"); work.later("three")
        db.execute("INSERT INTO t VALUES (1)")
    raise SystemExit("the error has to pass")
except sqlite3.IntegrityError: pass
assert db.execute("SELECT n FROM t").fetchall() == [(1,)] and told == ["one", "two"] and not db.in_transaction
with work: db.execute("INSERT INTO t VALUES (3)")
assert told == ["one", "two"] and work.untold == [], "no old news"` },
      [B('في `__enter__`: `self.news, self.untold = [], []`، ثم `BEGIN IMMEDIATE`، ثم `return self`.', 'In `__enter__`: `self.news, self.untold = [], []`, then `BEGIN IMMEDIATE`, and then `return self`.'), B('في `__exit__` لا تعطِ `True` أبداً. والـ `try` حول كل خبر وحده.', 'Never give back `True` from `__exit__`. The `try` is around each piece of news by itself.')],
      `class Work:
    def __init__(self, db, tell):
        self.db, self.tell = db, tell

    def later(self, text):
        self.news.append(text)

    def __enter__(self):
        self.news, self.untold = [], []
        self.db.execute("BEGIN IMMEDIATE")
        return self

    def __exit__(self, kind, error, trace):
        if kind:
            self.db.execute("ROLLBACK")
            return
        self.db.execute("COMMIT")
        for text in self.news:
            try:
                self.tell(text)
            except Exception:
                self.untold.append(text)`),
    D(B('اكتب `best(db, least)` للتقرير: سؤال SQL **واحد** يعطي `[(name, orders, halalas), …]` لكل عميل مجموع أسطر طلباته `least` أو أكثر. الأكبر أولاً، ثم الاسم. طلب بلا أسطر يُحسب في العدد، ومجموعه صفر. الجداول: `customer (id, name)` و`orders (id, customer)` و`line (order_id, halalas)`.', 'Write `best(db, least)` for a report: **one** question in SQL gives `[(name, orders, halalas), …]` for each customer whose lines in all orders add up to `least` or more. The largest first, and then by name. An order without lines counts in the number, with a sum of zero. The tables: `customer (id, name)`, `orders (id, customer)` and `line (order_id, halalas)`.'),
      `def best(db, least):
    ...`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript('''CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE orders (id INTEGER PRIMARY KEY, customer INTEGER); CREATE TABLE line (order_id INTEGER, halalas INTEGER);
INSERT INTO customer VALUES (1, 'Reem'), (2, 'Fahad'), (3, 'Maha'), (4, 'Reem'), (5, 'Nobody');
INSERT INTO orders VALUES (10, 1), (11, 1), (12, 2), (13, 3), (14, 4);
INSERT INTO line VALUES (10, 100), (10, 200), (12, 300), (13, 50), (14, 20), (14, 40);''')
asked = []
db.set_trace_callback(asked.append)
found = best(db, 60)
db.set_trace_callback(None)
assert found == [("Fahad", 1, 300), ("Reem", 2, 300), ("Reem", 1, 60)], found
assert len(asked) == 1, f"{len(asked)} questions"
assert best(db, 301) == [] and best(db, 0)[-2:] == [("Reem", 1, 60), ("Maha", 1, 50)], "who has never ordered is not in it" ` },
      [B('`LEFT JOIN line`، كي لا يختفي طلب بلا أسطر. و`count(DISTINCT orders.id)`، لأن كل سطر يكرر طلبه.', '`LEFT JOIN line`, so that an order without lines does not disappear. And `count(DISTINCT orders.id)`, as each line repeats its order.'), B('`GROUP BY customer.id`، لا بالاسم: اثنتان اسمهما ريم. والحد في `HAVING`، والصفر بـ `coalesce(sum(halalas), 0)`.', '`GROUP BY customer.id`, and not by name: there are two with the name Reem. The limit stands in a `HAVING`, and the zero comes from `coalesce(sum(halalas), 0)`.')],
      `def best(db, least):
    return db.execute('''SELECT name, count(DISTINCT orders.id), coalesce(sum(halalas), 0) AS total
                         FROM orders JOIN customer ON customer.id = orders.customer LEFT JOIN line ON line.order_id = orders.id
                         GROUP BY customer.id HAVING total >= ? ORDER BY total DESC, name''', (least,)).fetchall()`),
    D(B('اكتب الصنف `Table` لطاولة في مقهى المتجر. `Table(seats)`. و`seat(name)` تُجلس شخصاً، ولا أكثر من المقاعد، ولا الاسم مرتين. و`order(name, product, halalas)` لمن هو جالس فقط. و`leave(name)` لا تجوز إذا كان الشخص لم يدفع. و`pay(name)` تعطي ما عليه وتصفّره. و`total` ما على الطاولة كلها. كل رفض `ValueError`، ولا يتغير معه شيء. و`table.lines` تعطي نسخة `tuple` من `(name, product, halalas)` غير المدفوعة، فلا يضيف أحد من الخارج.', 'Write the class `Table` for a table in the café of the shop. `Table(seats)`. `seat(name)` seats a person, no more than there are seats, and no name twice. `order(name, product, halalas)` is only for somebody who sits there. `leave(name)` is not allowed while this person has not paid. `pay(name)` gives what the person owes, and clears it. `total` is what the whole table owes. Each refusal is a `ValueError`, and changes nothing. `table.lines` gives a `tuple` of `(name, product, halalas)` for what is not paid, so nobody adds to it from outside.'),
      `class Table:
    ...`,
      { test: `table = Table(2)
def refused(call):
    before = table.lines, table.total
    try: call()
    except ValueError: return (table.lines, table.total) == before
    return False
table.seat("Reem"); table.seat("Fahad")
assert refused(lambda: table.seat("Maha")) and refused(lambda: table.order("Maha", "tea", 900)) and refused(lambda: table.order("Reem", "tea", -1))
table.order("Reem", "coffee", 1800); table.order("Fahad", "tea", 900); table.order("Reem", "cake", 2200)
assert table.total == 4900 and table.lines == (("Reem", "coffee", 1800), ("Fahad", "tea", 900), ("Reem", "cake", 2200))
assert refused(lambda: table.leave("Reem")) and table.pay("Reem") == 4000 and table.total == 900 and table.pay("Reem") == 0
table.leave("Reem"); table.seat("Maha")
assert refused(lambda: table.order("Reem", "tea", 900)) and refused(lambda: table.seat("Maha")) and refused(lambda: table.leave("Reem")) and refused(lambda: table.pay("Reem"))
assert isinstance(table.lines, tuple)
try: table.total = 0; raise SystemExit("the total is worked out, and not set")
except AttributeError: pass` },
      [B('افحص كل شيء أولاً، ثم غيّر. هكذا لا يترك الرفض أثراً.', 'Check everything first, and then change it. So a refusal leaves no trace.'), B('`total` و`lines` كلاهما `@property` على قائمة واحدة `_lines`. ما يُحسب لا يختلف عن أصله.', '`total` and `lines` are both a `@property` over a single list `_lines`. What is worked out cannot differ from its source.')],
      `class Table:
    def __init__(self, seats):
        self._seats, self._people, self._lines = seats, [], []

    @property
    def lines(self):
        return tuple(self._lines)

    @property
    def total(self):
        return sum(halalas for _, _, halalas in self._lines)

    def _here(self, name):
        if name not in self._people:
            raise ValueError(f"{name} does not sit here")

    def seat(self, name):
        if name in self._people or len(self._people) >= self._seats:
            raise ValueError(f"no seat for {name}")
        self._people.append(name)

    def order(self, name, product, halalas):
        self._here(name)
        if halalas < 0:
            raise ValueError("no price is below zero")
        self._lines.append((name, product, halalas))

    def pay(self, name):
        self._here(name)
        owes = sum(halalas for who, _, halalas in self._lines if who == name)
        self._lines = [line for line in self._lines if line[0] != name]
        return owes

    def leave(self, name):
        self._here(name)
        if any(who == name for who, _, _ in self._lines):
            raise ValueError(f"{name} has not paid")
        self._people.remove(name)`)
  ],
  code: [
    C(B('`store.py`: بيانات خلف باب، وكله أو لا شيء، ونسخة في الذاكرة', '`store.py`: data behind a door, all or nothing, and a copy in the memory'), `# store.py: the data behind a door, and all or nothing   No library needed
import sqlite3
from contextlib import contextmanager
from copy import deepcopy
from dataclasses import dataclass

TABLES = """CREATE TABLE IF NOT EXISTS account (customer TEXT PRIMARY KEY, credit INTEGER NOT NULL, owes INTEGER NOT NULL CHECK (owes >= 0)) STRICT;
CREATE TABLE IF NOT EXISTS sale (number TEXT PRIMARY KEY, customer TEXT NOT NULL REFERENCES account, halalas INTEGER NOT NULL CHECK (halalas > 0)) STRICT"""


@dataclass
class Account:
    customer: str
    limit: int
    owes: int = 0

    def buy(self, halalas):
        if self.owes + halalas > self.limit:
            raise ValueError(f"{self.customer} is over the limit")
        self.owes += halalas


@dataclass(frozen=True)
class Sale:
    number: str
    customer: str
    halalas: int


class NotThere(LookupError):
    """Nobody has this name."""


class Refused(ValueError):
    """The store does not take it: twice the same number, a wrong amount, or a customer who is not there."""


class SqlStore:
    """with store.work() as work: work.account("Reem"), work.keep(account), work.add(sale), work.news.append(…)"""

    def __init__(self, file, tell=print):
        self.db, self.tell = sqlite3.connect(file, autocommit=True), tell
        self.db.execute("PRAGMA foreign_keys = ON")
        self.db.executescript(TABLES)

    @contextmanager
    def work(self):
        self.news = []
        self.db.execute("BEGIN IMMEDIATE")                                     # a second work inside of this one is an error, and this is good
        try:
            yield self
        except BaseException:
            self.db.execute("ROLLBACK")
            raise
        self.db.execute("COMMIT")
        for news in self.news:                                                 # only now it is true
            self.tell(news)

    def account(self, customer):
        row = self.db.execute("SELECT customer, credit, owes FROM account WHERE customer = ?", (customer,)).fetchone()
        if row is None:
            raise NotThere(customer)
        return Account(*row)

    def keep(self, account):
        self._write("INSERT INTO account VALUES (?, ?, ?) ON CONFLICT (customer) DO UPDATE SET credit = excluded.credit, owes = excluded.owes", account.customer, account.limit, account.owes)

    def add(self, sale):
        self._write("INSERT INTO sale VALUES (?, ?, ?)", sale.number, sale.customer, sale.halalas)

    def sales(self, customer):
        return [Sale(*row) for row in self.db.execute("SELECT number, customer, halalas FROM sale WHERE customer = ? ORDER BY number", (customer,))]

    def _write(self, sql, *values):
        try:
            self.db.execute(sql, values)
        except sqlite3.IntegrityError as error:
            raise Refused(str(error)) from error


class FakeStore:
    """In the memory, for tests. test_store.py asks both stores for the same promises."""

    def __init__(self, tell=print):
        self.accounts, self.sold, self.tell = {}, {}, tell

    @contextmanager
    def work(self):
        self.news, before = [], deepcopy((self.accounts, self.sold))
        try:
            yield self
        except BaseException:
            self.accounts, self.sold = before
            raise
        for news in self.news:
            self.tell(news)

    def account(self, customer):
        if customer not in self.accounts:
            raise NotThere(customer)
        return deepcopy(self.accounts[customer])

    def keep(self, account):
        if account.owes < 0:
            raise Refused("owes >= 0")
        self.accounts[account.customer] = deepcopy(account)

    def add(self, sale):
        if sale.number in self.sold or sale.halalas <= 0 or sale.customer not in self.accounts:
            raise Refused(str(sale))
        self.sold[sale.number] = sale

    def sales(self, customer):
        return sorted((sale for sale in self.sold.values() if sale.customer == customer), key=lambda sale: sale.number)


def sell(store, number, customer, halalas):
    """The work of the shop. It knows neither SQL nor a file."""
    with store.work() as work:
        account = work.account(customer)
        account.buy(halalas)
        work.keep(account)
        work.add(Sale(number, customer, halalas))
        work.news.append(f"{number}: thank you, {customer}")`, { show: 1 }),
    C(B('`test_store.py`: 18 اختباراً، كل وعد مع SQLite ومع النسخة (`uv add --dev pytest`)', '`test_store.py`: 18 tests, each promise with SQLite and with the copy (`uv add --dev pytest`)'), `# test_store.py: each test runs twice, with SQLite and with the fake
import pytest
from store import Account, FakeStore, NotThere, Refused, Sale, SqlStore, sell


@pytest.fixture(params=["sql", "fake"])
def store(request, tmp_path):
    told = []
    store = SqlStore(tmp_path / "shop.db", told.append) if request.param == "sql" else FakeStore(told.append)
    store.told = told
    with store.work() as work:
        work.keep(Account("Reem", 100_000))
    yield store
    if request.param == "sql":
        store.db.close()


def owes(store, customer="Reem"):
    return store.account(customer).owes


def test_a_sale_is_kept_with_all_that_belongs_to_it(store):
    sell(store, "A-2", "Reem", 30_000), sell(store, "A-1", "Reem", 20_000)
    assert owes(store) == 50_000 and [sale.number for sale in store.sales("Reem")] == ["A-1", "A-2"]
    assert store.told == ["A-2: thank you, Reem", "A-1: thank you, Reem"]


def test_over_the_limit_nothing_is_kept_and_nobody_is_thanked(store):
    with pytest.raises(ValueError, match="over the limit"):
        sell(store, "A-1", "Reem", 100_001)
    assert owes(store) == 0 and store.sales("Reem") == [] and store.told == []


def test_the_same_number_twice_takes_the_debt_back_as_well(store):
    sell(store, "A-1", "Reem", 1_000)
    with pytest.raises(Refused):
        sell(store, "A-1", "Reem", 1_000)
    assert owes(store) == 1_000 and len(store.told) == 1


def test_who_forgets_to_keep_has_changed_nothing(store):
    store.account("Reem").owes = 99
    assert owes(store) == 0
    mine = Account("Fahad", 5)
    with store.work() as work:
        work.keep(mine)
    mine.owes = 5
    assert owes(store, "Fahad") == 0


@pytest.mark.parametrize("sale", [Sale("A-1", "Maha", 5), Sale("A-1", "Reem", 0), Sale("A-1", "Reem", -5)])
def test_what_the_database_refuses_the_fake_refuses_too(store, sale):
    with pytest.raises(Refused), store.work() as work:
        work.add(sale)


def test_nobody_there(store):
    with pytest.raises(NotThere):
        sell(store, "A-1", "Maha", 5)
    with pytest.raises(Refused), store.work() as work:
        work.keep(Account("Reem", 5, owes=-1))


def test_one_work_after_another_works_after_a_fall(store):
    with pytest.raises(KeyboardInterrupt), store.work() as work:
        work.keep(Account("Fahad", 5))
        raise KeyboardInterrupt
    with pytest.raises(NotThere):
        store.account("Fahad")
    sell(store, "A-1", "Reem", 5)
    assert owes(store) == 5`, { show: 1 })
  ],
  words: [
    W('repository', 'باب للبيانات بكلمات العمل، وSQL خلفه', 'a door to the data in the words of the work, with the SQL behind it', 'The rule only talks to the repository.'),
    W('unit of work', 'عمل واحد يُحفظ كله أو لا شيء', 'one piece of work that is kept completely or not at all', 'The sale and the debt are one unit of work.'),
    W('fake object', 'بديل يعمل حقاً، لكن في الذاكرة', 'a stand-in that really works, but in the memory', 'Our tests use a fake object in place of the database.'),
    W('aggregate root', 'الباب الوحيد إلى مجموعة أشياء تُحفظ معاً', 'the only door to a group of things that are kept together', 'The order is the aggregate root of its lines.'),
    W('read-only', 'يُقرأ ولا يُكتب', 'it can be read, and not written', 'The reports have a read-only connection.'),
    W('to persist', 'يبقى محفوظاً بعد أن ينتهي البرنامج', 'to stay kept after the program has ended', 'The change is not persisted before the commit.')
  ],
  read: [
    R('Cosmic Python: Repository Pattern', 'https://www.cosmicpython.com/book/chapter_02_repository.html', 'كتاب كامل مجاني على الشبكة. اقرأ منه «Trade-Offs» في آخر الفصل: متى يقول المؤلفان لا تفعل؟', 'A whole book, free to read on the web. Read the trade-offs at the end of the chapter: when do its authors say, do not do it?'),
    R('SQLAlchemy: Session Basics', 'https://docs.sqlalchemy.org/en/20/orm/session_basics.html', 'ابحث عن «begin»: أين تقول الصفحة إن الـ commit يجب أن يقف؟', 'Look for “begin”: where does the page say that the commit should stand?')
  ],
  challenge: B('خذ أهم عمل في مشروعك يلمس أكثر من جدول. اكتب أولاً اختباراً يسقطه في منتصفه بـ `raise`، وانظر ماذا بقي في القاعدة. ثم اجعله وحدة عمل واحدة، وانقل كل رسالة إلى ما بعد الحفظ. بعدها ابحث عن `commit` في الدوال الصغيرة واحذفها. في النهاية اكتب نسخة في الذاكرة لهذا الباب فقط، وشغّل الاختبارات نفسها على الاثنين. واكتب: كم وعداً نسيت النسخة الأولى؟',
        'Take the most important work in your project that touches more than one table. First write a test that lets it fall in the middle with a `raise`, and look at what is left in the database. Then make it one unit of work, and move each message to after the keeping. After that look for each `commit` in the small functions, and take it out. At the end write a copy in the memory for this one door only, and run the same tests on both. And write down: how many promises had the first copy forgotten?'),
  quiz: [
    Q(B('أي دالة تناسب repository جيداً؟', 'Which function fits a good repository?'), [
      B('`owing_more_than(halalas)`', '`owing_more_than(halalas)`'),
      B('`query(sql, values)`', '`query(sql, values)`'),
      B('`filter(where="…")`', '`filter(where="…")`'),
      B('`open_cursor()`', '`open_cursor()`')
    ], B('هي سؤال من أسئلة العمل. والثلاث الأخرى تترك SQL يمر من الباب.', 'It is a question of the work. The other three let SQL through the door.')),
    T(B('نسي أحدهم أن يحفظ، والنسخة المزيفة قاموس. اكتب ما يطبعه الكود.\n\n```python\nkept = {"Reem": {"owes": 5}}\naccount = kept["Reem"]\naccount["owes"] = 99\nprint(kept["Reem"]["owes"])\n```', 'Somebody forgot to keep the change, and the fake is a dictionary. Write what the code prints.\n\n```python\nkept = {"Reem": {"owes": 5}}\naccount = kept["Reem"]\naccount["owes"] = 99\nprint(kept["Reem"]["owes"])\n```'), ['99'], B('القاموس أعطى الكائن نفسه. الاختبار أخضر، وفي القاعدة الحقيقية ما زالت 5.', 'The dictionary gave away the object itself. The test is green, and in the real database it is still 5.'), {}, `kept = {"Reem": {"owes": 5}}
account = kept["Reem"]
account["owes"] = 99
print(kept["Reem"]["owes"])`),
    Q(B('كيف تعرف أن النسخة المزيفة لا تكذب؟', 'How do you know that the fake does not lie?'), [
      B('أشغّل الاختبارات نفسها على الاثنين', 'I run the same tests on both'),
      B('أكتبها في أقصر شكل ممكن', 'I write it as short as possible'),
      B('أراجعها بعيني مرة كل شهر', 'I look through it once a month'),
      B('أضع فيها بيانات حقيقية كثيرة', 'I put real data into it')
    ], B('fixture واحدة بقيمتين. وقيد نسيته النسخة يصير اختباراً أحمر.', 'One fixture with two values. And a limit that the fake has forgotten becomes a red test.')),
    T(B('عمل نجح، وعمل سقط. اكتب ما يطبعه الكود.\n\n```python\nimport sqlite3\ndb = sqlite3.connect(":memory:", autocommit=True)\ndb.execute("CREATE TABLE t (n INTEGER)")\ndb.execute("BEGIN")\ndb.execute("INSERT INTO t VALUES (1)")\ndb.execute("COMMIT")\ndb.execute("BEGIN")\ndb.execute("INSERT INTO t VALUES (2)")\ndb.execute("ROLLBACK")\nprint(db.execute("SELECT count(*) FROM t").fetchone()[0])\n```', 'One work went well, and one fell. Write what the code prints.\n\n```python\nimport sqlite3\ndb = sqlite3.connect(":memory:", autocommit=True)\ndb.execute("CREATE TABLE t (n INTEGER)")\ndb.execute("BEGIN")\ndb.execute("INSERT INTO t VALUES (1)")\ndb.execute("COMMIT")\ndb.execute("BEGIN")\ndb.execute("INSERT INTO t VALUES (2)")\ndb.execute("ROLLBACK")\nprint(db.execute("SELECT count(*) FROM t").fetchone()[0])\n```'), ['1'], B('الثاني لم يبق منه شيء. ولو كان فيه `COMMIT` صغير في المنتصف، لبقي نصفه.', 'Nothing is left of the second one. With a small `COMMIT` in its middle, one half would be left.'), {}, `import sqlite3
db = sqlite3.connect(":memory:", autocommit=True)
db.execute("CREATE TABLE t (n INTEGER)")
db.execute("BEGIN")
db.execute("INSERT INTO t VALUES (1)")
db.execute("COMMIT")
db.execute("BEGIN")
db.execute("INSERT INTO t VALUES (2)")
db.execute("ROLLBACK")
print(db.execute("SELECT count(*) FROM t").fetchone()[0])`),
    Q(B('متى ترسل «شكراً على طلبك»؟', 'When do you send “thank you for your order”?'), [
      B('بعد الـ `COMMIT`', 'after the `COMMIT`'),
      B('قبل الـ `BEGIN`', 'before the `BEGIN`'),
      B('مع كل سطر يُكتب', 'with each line that is written'),
      B('قبل الـ `COMMIT` مباشرة', 'just before the `COMMIT`')
    ], B('قبله ليس صحيحاً بعد. وما لا يجوز أن يضيع يُكتب في صندوق الصادر داخل الـ transaction.', 'Before that it is not true yet. And what must not get lost is written into the outbox, inside of the transaction.')),
    T(B('تقرير من خلال الباب: سؤال للقائمة، وثلاثة لكل طلب. اكتب ما يطبعه الكود.\n\n```python\norders, each_order = 200, 3\nprint(1 + orders * each_order)\n```', 'A report through the door: one question for the list, and three for each order. Write what the code prints.\n\n```python\norders, each_order = 200, 3\nprint(1 + orders * each_order)\n```'), ['601'], B('وبـ SQL مباشرة: 1. التقرير يقرأ فقط، فأعطه طريقه.', 'Straight with SQL it is 1. A report only reads, so give it a road of its own.'), {}, `orders, each_order = 200, 3
print(1 + orders * each_order)`),
    Q(B('من أين تأتي القاعدة «لا أكثر من 20 قطعة في الطرد»؟ من يحرسها؟', '“No more than 20 pieces in a parcel.” Who guards this rule?'), [
      B('الطلب كله، فهو يرى كل أسطره', 'the whole order, as it sees all of its lines'),
      B('كل سطر وحده، عند إضافته', 'each line by itself, when it is added'),
      B('الصفحة، قبل أن ترسل النموذج', 'the page, before it sends the form'),
      B('العميل، فهو صاحب الطلب', 'the customer, as the owner of the order')
    ], B('لا سطر وحده خطأ، والمجموع خطأ. فلا يضيف أحد سطراً إلا من باب الطلب.', 'No line is wrong by itself, and the sum is. So nobody adds a line but through the door of the order.')),
    Q(B('لماذا يحفظ الطلب رقم العميل، لا العميل كله؟', 'Why does the order keep the number of the customer, and not the whole customer?'), [
      B('لكل منهما حياته وقواعده', 'each of them has a life and rules of its own'),
      B('الأرقام أسرع في الفرز', 'numbers are faster to sort'),
      B('العميل قد يكون اسمه طويلاً', 'the name of a customer may be long'),
      B('قواعد البيانات تمنع غير ذلك', 'databases do not allow anything else')
    ], B('وإلا قُرئ العميل وقُفل مع كل طلب، وانتظر شخصان بعضهما بلا سبب.', 'Otherwise the customer is read and locked with each order, and two people wait for each other without a reason.')),
    O(B('رتّب ما يحدث في بيع واحد.', 'Put in order what happens in a single sale.'), [
      B('تبدأ وحدة العمل', 'The unit of work begins'),
      B('يُقرأ الحساب من الباب', 'The account is read through the door'),
      B('القاعدة تقول: تحت الحد', 'The rule says: below the limit'),
      B('يُحفظ الدين والبيع معاً', 'The debt and the sale are kept together'),
      B('تخرج رسالة الشكر', 'The thank-you goes out')
    ], B('إذا قالت القاعدة لا، لم يبق شيء، ولم يُشكر أحد.', 'If the rule says no, nothing is left, and nobody is thanked.'))
  ]
};
