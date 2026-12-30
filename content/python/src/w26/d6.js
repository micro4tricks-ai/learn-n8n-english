// Python week 26, day 6 — review, the project (the hall: values and states that cannot be wrong, a border, two stores behind one agreement), test bank.
// Checked 2026-12-30 with Python 3.14.10, pydantic 2.13, pytest 9.1 and pyright 1.1.414 (strict, no errors): 70 tests, and twenty-eight changes on purpose, each caught by a test.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: حجز القاعة', 'Project: the hall'),
  goal: B('تبني قلب نظام حجوزات لا يستطيع أن يحمل حجزاً خاطئاً، وتضع خلفه مخزنين باتفاق واحد. ثم تختبر نفسك.', 'You build the heart of a booking system that cannot hold a wrong booking, and put two stores behind it with one agreement. Then test yourself.'),
  review: [
    B('ما يُفتح يُغلق في كل نهاية: `try/finally` حول `yield`. ومن يمسك الخطأ يعيد رفعه.', 'What is opened is closed at every ending: a `try/finally` around the `yield`. And who catches the error raises it again.'),
    B('القيمة تفحص نفسها عند الصنع، فلا يفحصها أحد بعد ذلك. التنظيف في صانع، والفحص في `__post_init__`.', 'A value checks itself when it is made, and nobody checks it again. Clean in a maker, check in `__post_init__`.'),
    B('حالات تختلف حقولها = أصناف مختلفة. و`assert_never` في آخر كل `match`.', 'States with different fields are different classes. And an `assert_never` at the end of each `match`.'),
    B('الاتفاق (`Protocol`) يكتبه من يحتاج إليه، بأقل عدد من الدوال.', 'An agreement (`Protocol`) is written by the one who needs it, with as few methods as possible.'),
    B('الأنواع لا تعمل عند التشغيل. ما يأتي من الخارج يُفحص بكود يعمل، عند الباب، مرة واحدة.', 'Types do nothing while the program runs. What comes from outside is checked by code that runs, at the door, once.'),
    B('`Any` ينتشر. حوّل ما أتى من الخارج إلى نوعك في أول سطر.', '`Any` spreads. Turn what came from outside into a type of your own in the first line.')
  ],
  project: B(`**المشروع: \`hall/\`**. قاعة مناسبات تُحجز بالساعة. والأخطاء التي حدثت في الدفتر القديم: حجزان في وقت واحد، وحجز «مؤكد» بلا إيصال، ومبلغ مُعاد لم يحسبه أحد، وجوال لا يصل إليه شيء. **المطلوب نظام لا تستطيع أن تكتب فيه أياً من هذه.**

**تكتب خمسة ملفات:**

1. **\`values.py\`**: \`Money\` (هللات)، و\`Phone\` (شكل واحد \`+9665…\`)، و\`Slot\` (يوم وساعة بداية وساعة نهاية، والنهاية ليست منه).
2. **\`bookings.py\`**: ثلاثة أصناف \`Requested\` و\`Confirmed\` و\`Cancelled\`، والقواعد:
   - الساعة 300 ريال، وفوقها ضريبة 15٪.
   - لا يؤكَّد إلا حجز مطلوب، وبإيصال.
   - من ألغى قبل سبعة أيام أو أكثر يعود إليه المبلغ كله، وقبل يومين أو أكثر نصفه، وبعد ذلك لا شيء. ومن لم يدفع لا يعود إليه شيء.
3. **\`desk.py\`**: عمل المكتب: \`request\` و\`confirm\` و\`cancel\`. وفيه اتفاقان: \`Store\` و\`Sender\`. لا يعرف هذا الملف SQLite ولا JSON.
4. **\`border.py\`**: \`read_request(text)\` تحوّل نموذج الموقع إلى كائناتك أو تعيد **كل** المشاكل. و\`to_text\` و\`from_text\` للحفظ والقراءة.
5. **\`stores.py\`**: \`MemoryStore\` و\`SqliteStore\`.

**الشروط:**

- \`values.py\` و\`bookings.py\` لا يستوردان شيئاً من خارج بايثون.
- السؤال «هل القاعة فارغة؟» والحفظ في **معاملة واحدة**، والرسالة بعدها.
- رسالة لم تصل لا تلغي حجزاً: يُكتب رقمه في \`desk.not_told\`.
- اختبارات المخزن تُكتب مرة واحدة وتعمل على المخزنين.
- فاحص الأنواع في الوضع الصارم لا يقول شيئاً. (\`pyright\`، أو \`mypy --strict\`)

**اعمل بهذا الترتيب:**

1. \`values.py\` مع اختباراته. اكتب أولاً جدول التداخل على ورقة: حجز 16–20، وثانٍ 20–22، هل يتداخلان؟
2. \`bookings.py\`، بلا مخزن ولا شبكة. جرّب أن تصنع \`Confirmed\` بلا إيصال: يجب ألا تستطيع.
3. \`desk.py\` مع \`MemoryStore\` فقط. النظام يعمل كاملاً الآن، ولا ملف على القرص.
4. \`border.py\`، ثم \`SqliteStore\`. شغّل عليه اختبارات المخزن نفسها.
5. \`python demo.py\`. ثم أضف صنفاً رابعاً \`Finished\` إلى \`type Booking\`، وشغّل الفاحص، وعُدّ الأسطر التي يذكرها.

**وإن أردت أكثر:** ضع \`Desk\` خلف FastAPI. ستكتب ثلاثة عناوين، ولن تغير سطراً في الملفات الثلاثة الأولى.`,
`**The project: \`hall/\`**. A hall for events is booked by the hour. These went wrong in the old book: two bookings at the same time, a “confirmed” booking without a receipt, a refund that nobody worked out, and a phone number that nothing reaches. **You want a system in which none of these can be written down.**

**You write five files:**

1. **\`values.py\`**: \`Money\` (halalas), \`Phone\` (one form, \`+9665…\`), and \`Slot\` (a day, an hour of the start and an hour of the end, and the end is not in it).
2. **\`bookings.py\`**: three classes, \`Requested\`, \`Confirmed\` and \`Cancelled\`, and the rules:
   - An hour is 300 riyals, with 15% VAT on top.
   - Only a requested booking is confirmed, and with a receipt.
   - Cancelled seven days before or earlier, all of the money goes back; two days before or earlier, half of it; after that, nothing. Who did not pay gets nothing back.
3. **\`desk.py\`**: the work of the desk: \`request\`, \`confirm\` and \`cancel\`. It has two agreements: \`Store\` and \`Sender\`. This file knows nothing of SQLite or JSON.
4. **\`border.py\`**: \`read_request(text)\` turns the form of the site into your objects, or gives back **all** of the problems. And \`to_text\` and \`from_text\` are for saving and reading.
5. **\`stores.py\`**: \`MemoryStore\` and \`SqliteStore\`.

**The conditions:**

- \`values.py\` and \`bookings.py\` import nothing from outside Python.
- The question “is the hall free?” and the saving are in **one transaction**, and the message comes after it.
- A message that did not go out does not undo a booking: its number goes into \`desk.not_told\`.
- The tests of the store are written once, and run with both stores.
- A type checker in strict mode has nothing to say. (\`pyright\`, or \`mypy --strict\`)

**Work in this order:**

1. \`values.py\` with its tests. First draw the overlaps on paper: a booking 16–20, and another 20–22. Do they overlap?
2. \`bookings.py\`, with no store and no network. Try to make a \`Confirmed\` without a receipt: you must not be able to.
3. \`desk.py\` with the \`MemoryStore\` alone. The whole system works now, without a file on the disk.
4. \`border.py\`, and then \`SqliteStore\`. Run the same tests of the store on it.
5. \`python demo.py\`. Then add a fourth class \`Finished\` to \`type Booking\`, run the checker, and count the lines that it names.

**If you want more:** put \`Desk\` behind FastAPI. You will write three addresses, and change no line in the first three files.`),
  data: `# ----- demo.py -----
"""One morning at the desk, first with the store in memory and then with a file. Both print the same."""
import contextlib
import io
import json
import tempfile
from datetime import date
from pathlib import Path

from hall.border import Refused, read_request
from hall.bookings import NotAllowed
from hall.desk import Desk
from hall.stores import MemoryStore, SqliteStore
from hall.values import Phone

TODAY = date(2027, 3, 1)


class Screen:
    """In place of a real messenger. It has a \`send\`, so it is a Sender: it needs no word from us."""

    def send(self, to: Phone, text: str) -> None:
        print(f"   to {to.number}: {text}")


FORMS = [
    {"fullName": "Noura", "mobile": "0501234567", "day": "2027-03-20", "fromHour": 16, "toHour": 20},
    {"fullName": "Sami", "mobile": "+966 55 765 4321", "day": "2027-03-20", "fromHour": 19, "toHour": 22},
    {"fullName": "Sami", "mobile": "+966 55 765 4321", "day": "2027-03-20", "fromHour": 20, "toHour": 22},
    {"fullName": "", "mobile": "12345", "day": "2027-03-32", "fromHour": 10, "toHour": 12},
    {"fullName": "Huda", "mobile": "0533334444", "day": "2027-03-05", "fromHour": 9, "toHour": 12},
]


def morning(desk: Desk) -> None:
    for form in FORMS:
        print(f"{form['fullName'] or '(no name)'} asks for {form['day']}, {form['fromHour']} to {form['toHour']}")
        try:
            desk.request(*read_request(json.dumps(form)), TODAY)
        except Refused as error:
            for problem in error.problems:
                print("   not clear,", problem)
        except NotAllowed as error:
            print("   no:", error)
    print("The payments, and a change of mind")
    desk.confirm("H-1", "R-77")
    desk.confirm("H-3", "R-78")
    desk.cancel("H-3", "ill", TODAY)
    desk.cancel("H-1", "a bigger hall", TODAY)
    try:
        desk.confirm("H-1", "R-79")
    except NotAllowed as error:
        print("   no:", error)
    print("20 March now:", [f"{b.number} {type(b).__name__}" for b in desk.store.on(date(2027, 3, 20))])


def printed_by(desk: Desk) -> str:
    with contextlib.redirect_stdout(io.StringIO()) as out:
        morning(desk)
    return out.getvalue()


in_memory = printed_by(Desk(MemoryStore(), Screen()))
with tempfile.TemporaryDirectory() as folder:
    store = SqliteStore(str(Path(folder) / "hall.db"))
    with contextlib.closing(store):
        in_file = printed_by(Desk(store, Screen()))
print(in_memory, end="")
print("the file gives the same:", in_file == in_memory)

# commands
python demo.py
# expected answers
Noura asks for 2027-03-20, 16 to 20
   to +966501234567: H-1: we keep 2027-03-20 16:00-20:00 for you. To pay: 1,380.00 SAR
Sami asks for 2027-03-20, 19 to 22
   no: the hall is taken: 2027-03-20 16:00-20:00
Sami asks for 2027-03-20, 20 to 22
   to +966557654321: H-2: we keep 2027-03-20 20:00-22:00 for you. To pay: 690.00 SAR
(no name) asks for 2027-03-32, 10 to 12
   not clear, fullName: String should have at least 2 characters
   not clear, mobile: Value error, not a Saudi mobile: '+96612345'
   not clear, day: Input should be a valid date or datetime, day value is outside expected range
Huda asks for 2027-03-05, 9 to 12
   to +966533334444: H-3: we keep 2027-03-05 09:00-12:00 for you. To pay: 1,035.00 SAR
The payments, and a change of mind
   to +966501234567: H-1: 2027-03-20 16:00-20:00 is yours. Receipt R-77
   to +966533334444: H-3: 2027-03-05 09:00-12:00 is yours. Receipt R-78
   to +966533334444: H-3: cancelled. You get back 517.50 SAR
   to +966501234567: H-1: cancelled. You get back 1,380.00 SAR
   no: H-1 was cancelled: a bigger hall
20 March now: ['H-1 Cancelled', 'H-2 Requested']
the file gives the same: True`,
  doneIf: [
    B('ناتج `demo.py` يساوي المتوقع سطراً بسطر، والملف يعطي ما تعطيه الذاكرة.', 'The output of `demo.py` is the expected one, line by line, and the file gives what the memory gives.'),
    B('حاولت أن تصنع حجزاً مؤكداً بلا إيصال، ومبلغاً سالباً، ووقتاً ينتهي قبل أن يبدأ، ولم تستطع.', 'You tried to make a confirmed booking without a receipt, an amount below zero and a slot that ends before it starts, and could not.'),
    B('اختبارات المخزن مكتوبة مرة واحدة وتعمل على المخزنين.', 'The tests of the store are written once, and run with both stores.'),
    B('الفاحص الصارم لا يبلغ عن شيء، ولا `Any` ولا `cast` ولا `# type: ignore` في كودك.', 'The strict checker reports nothing, and there is no `Any`, `cast` or `# type: ignore` in your code.'),
    B('أضفت حالة رابعة، وقرأت كل سطر أبلغ عنه الفاحص، ثم وجدت بنفسك المكان الذي لم يبلغ عنه.', 'You added a fourth state, read each line that the checker named, and then found by yourself the place that it did not name.'),
    B('غيّرت خمسة أسطر عمداً، واحداً في كل مرة، وفشل اختبار في كل مرة.', 'You changed five lines on purpose, one at a time, and a test failed each time.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 70 اختباراً في أقل من ثانية، و28 تغييراً مقصوداً كشف كلاً منها اختبار، و\`pyright\` في الوضع الصارم بلا ملاحظات.

**اقرأ الحل بهذا الترتيب:** \`desk.py\` (ماذا يحتاج المكتب؟)، ثم \`bookings.py\`، ثم \`tests/test_stores.py\`، ثم الباقي.

ولاحظ:

- **الفاحص وجد أربعة أماكن لا خمسة.** عند إضافة \`Finished\` يبلغ عن أربعة أسطر \`assert_never\`. لكن القاموس \`STATES\` في \`border.py\` ناقص أيضاً، ولا يقول الفاحص عنه شيئاً: ستحفظ الحجز ولن تستطيع قراءته. ما يكشفه هو اختبار الذهاب والعودة، حين تضيف إليه الحالة الجديدة. **الأنواع والاختبارات يكمل بعضها بعضاً.**
- **\`Requested\` و\`Confirmed\` فيهما أربعة حقول متشابهة.** كتبناها مرتين عمداً. الوراثة تختصر ثلاثة أسطر، وتجعل \`Confirmed\` نوعاً من \`Requested\`، فيصير تأكيد المؤكد مقبولاً عند الفاحص.
- **\`BEGIN IMMEDIATE\`** لا \`BEGIN\`. الأولى تمنع كاتباً آخر من لحظة السؤال. والثانية تنتظر حتى الكتابة، فيرى موظفان أن القاعة فارغة، ثم يفشل أحدهما بخطأ من قاعدة البيانات لا يفهمه العميل.
- **المعاملة في الذاكرة** تحفظ نسخة من القاموس وتعيدها. تكفي النسخة السطحية لأن الحجوزات \`frozen\`: لا أحد يغير حجزاً من الداخل.
- **\`from_text\` تفحص من جديد.** Pydantic تنادي \`__post_init__\` عند صنع كائناتك، فلا يدخل صف عدّله أحد بيده في قاعدة البيانات.
- **\`percent\` بلا \`float\`.** نصف الهللة يُرفع إلى هللة، وهذا قرار مكتوب ومختبر.

**ما ليس فيه:** رقم الحجز من عدد الصفوف. يصلح لأننا لا نحذف حجزاً أبداً. إن حذفت يوماً تكرر رقم، فاستعمل عداداً في جدول. وإعادة إرسال ما في \`not_told\` عمل لبرنامج آخر: هو في الذاكرة الآن، ويضيع مع إيقاف البرنامج.`,
`The solution below was tried as it is: 70 tests in less than a second, 28 changes on purpose, each caught by a test, and no remark from \`pyright\` in strict mode.

**Read the solution in this order:** \`desk.py\` (what does the desk need?), then \`bookings.py\`, then \`tests/test_stores.py\`, and then the rest.

Notice:

- **The checker found four places, and not five.** When you add \`Finished\`, it names the four lines with \`assert_never\`. But the dict \`STATES\` in \`border.py\` is not complete either, and the checker says nothing about it: you could save the booking, and not read it. What finds it is the round trip test, once you add the new state to it. **Types and tests complete each other.**
- **\`Requested\` and \`Confirmed\` have the same fields, but for one.** We wrote them twice on purpose. Inheritance saves a few lines, and makes \`Confirmed\` a kind of \`Requested\`; then the checker agrees to confirm what is confirmed.
- **\`BEGIN IMMEDIATE\`**, and not \`BEGIN\`. The first keeps other writers out from the moment of the question. The second waits until the writing: two people at the desk both see a free hall, and then one of them fails with an error of the database that no customer understands.
- **The transaction in memory** keeps a copy of the dict, and puts it back. A shallow copy is enough because the bookings are \`frozen\`: nobody changes one from inside.
- **\`from_text\` checks again.** Pydantic calls \`__post_init__\` when it makes your objects, so a row that somebody changed by hand in the database does not come in.
- **\`percent\` has no \`float\`.** Half a halala goes up to a whole one, and that is a decision, written down and tested.

**What is not in it:** the number of a booking comes from the count of the rows. That is fine because we never delete a booking. If you delete one some day, a number comes twice; then use a counter in a table. And to send again what is in \`not_told\` is the work of another program: for now it is in memory, and is lost when the program stops.`),
  solutionCode: `# ----- hall/__init__.py -----
"""Bookings of a hall. values and bookings are the heart; border and stores are the outside."""

# ----- hall/values.py -----
"""Small values that cannot be wrong."""
import re
from dataclasses import dataclass
from datetime import date
from typing import Self


@dataclass(frozen=True, slots=True, order=True)
class Money:
    halalas: int

    def __post_init__(self) -> None:
        if self.halalas < 0:
            raise ValueError(f"an amount cannot be below zero: {self.halalas}")

    def __add__(self, other: Self) -> Self:
        return type(self)(self.halalas + other.halalas)

    def percent(self, part: int) -> Self:
        """Rounded to a whole halala, and a half goes up."""
        return type(self)((self.halalas * part + 50) // 100)

    def __str__(self) -> str:
        return f"{self.halalas // 100:,}.{self.halalas % 100:02} SAR"


@dataclass(frozen=True, slots=True)
class Phone:
    number: str

    def __post_init__(self) -> None:
        if not re.fullmatch(r"\\+9665\\d{8}", self.number):
            raise ValueError(f"not a Saudi mobile: {self.number!r}")

    @classmethod
    def parse(cls, text: str) -> Self:
        digits = re.sub(r"[\\s()-]", "", text)
        return cls("+966" + re.sub(r"^(\\+966|00966|966|0)", "", digits))


@dataclass(frozen=True, slots=True, order=True)
class Slot:
    """Whole hours of one day. The hour of the end is not in it."""
    day: date
    start: int
    end: int

    def __post_init__(self) -> None:
        if not 0 <= self.start < self.end <= 24:
            raise ValueError(f"not a part of a day: {self.start} to {self.end}")

    @property
    def hours(self) -> int:
        return self.end - self.start

    def overlaps(self, other: Self) -> bool:
        return self.day == other.day and self.start < other.end and other.start < self.end

    def __str__(self) -> str:
        return f"{self.day} {self.start:02}:00-{self.end:02}:00"

# ----- hall/bookings.py -----
"""The rules: what a booking is in each state, and how it gets from one to the next."""
from dataclasses import dataclass
from datetime import date
from typing import assert_never

from .values import Money, Phone, Slot

HOUR = Money(300_00)
VAT = 15


class NotAllowed(Exception):
    """The request is clear, and the rules say no."""


@dataclass(frozen=True, slots=True, kw_only=True)
class Requested:
    number: str
    name: str
    phone: Phone
    slot: Slot
    price: Money


@dataclass(frozen=True, slots=True, kw_only=True)
class Confirmed:
    number: str
    name: str
    phone: Phone
    slot: Slot
    price: Money
    receipt: str


@dataclass(frozen=True, slots=True, kw_only=True)
class Cancelled:
    number: str
    name: str
    phone: Phone
    slot: Slot
    reason: str
    refund: Money


type Booking = Requested | Confirmed | Cancelled


def price_of(slot: Slot) -> Money:
    net = Money(HOUR.halalas * slot.hours)
    return net + net.percent(VAT)


def confirm(booking: Booking, receipt: str) -> Confirmed:
    match booking:
        case Requested():
            return Confirmed(number=booking.number, name=booking.name, phone=booking.phone, slot=booking.slot, price=booking.price, receipt=receipt)
        case Confirmed():
            raise NotAllowed(f"{booking.number} is confirmed already, with {booking.receipt}")
        case Cancelled():
            raise NotAllowed(f"{booking.number} was cancelled: {booking.reason}")
        case _:
            assert_never(booking)


def refund_for(price: Money, days_left: int) -> Money:
    if days_left >= 7:
        return price
    return price.percent(50) if days_left >= 2 else Money(0)


def cancel(booking: Booking, reason: str, today: date) -> Cancelled:
    match booking:
        case Requested():
            refund = Money(0)                  # nothing was paid yet
        case Confirmed():
            refund = refund_for(booking.price, (booking.slot.day - today).days)
        case Cancelled():
            raise NotAllowed(f"{booking.number} was cancelled before")
        case _:
            assert_never(booking)
    return Cancelled(number=booking.number, name=booking.name, phone=booking.phone, slot=booking.slot, reason=reason, refund=refund)


def holds_the_hall(booking: Booking) -> bool:
    match booking:
        case Requested() | Confirmed():
            return True
        case Cancelled():
            return False
        case _:
            assert_never(booking)


def message(booking: Booking) -> str:
    match booking:
        case Requested():
            return f"{booking.number}: we keep {booking.slot} for you. To pay: {booking.price}"
        case Confirmed():
            return f"{booking.number}: {booking.slot} is yours. Receipt {booking.receipt}"
        case Cancelled():
            return f"{booking.number}: cancelled. You get back {booking.refund}"
        case _:
            assert_never(booking)

# ----- hall/desk.py -----
"""The work of the desk. It says what it needs from outside, and does not know who gives it."""
from contextlib import AbstractContextManager
from datetime import date
from typing import Protocol

from .bookings import Booking, NotAllowed, Requested, cancel, confirm, holds_the_hall, message, price_of
from .values import Phone, Slot


class Store(Protocol):
    def transaction(self) -> AbstractContextManager[None]:
        """All that is put inside of it stays, or none of it if there is an error."""
        ...

    def new_number(self) -> str: ...
    def put(self, booking: Booking) -> None: ...

    def get(self, number: str) -> Booking:
        """KeyError if there is none."""
        ...

    def on(self, day: date) -> list[Booking]: ...


class Sender(Protocol):
    def send(self, to: Phone, text: str) -> None: ...


class Desk:
    def __init__(self, store: Store, sender: Sender) -> None:
        self.store = store
        self.sender = sender
        self.not_told: list[str] = []

    def request(self, name: str, phone: Phone, slot: Slot, today: date) -> Requested:
        if slot.day < today:
            raise NotAllowed(f"{slot.day} is over")
        with self.store.transaction():
            for other in self.store.on(slot.day):
                if holds_the_hall(other) and other.slot.overlaps(slot):
                    raise NotAllowed(f"the hall is taken: {other.slot}")
            booking = Requested(number=self.store.new_number(), name=name, phone=phone, slot=slot, price=price_of(slot))
            self.store.put(booking)
        self._tell(booking)
        return booking

    def confirm(self, number: str, receipt: str) -> Booking:
        with self.store.transaction():
            booking = confirm(self.store.get(number), receipt)
            self.store.put(booking)
        self._tell(booking)
        return booking

    def cancel(self, number: str, reason: str, today: date) -> Booking:
        with self.store.transaction():
            booking = cancel(self.store.get(number), reason, today)
            self.store.put(booking)
        self._tell(booking)
        return booking

    def _tell(self, booking: Booking) -> None:
        # After the transaction: no other customer waits for the network, and a lost message does not lose a booking.
        try:
            self.sender.send(booking.phone, message(booking))
        except OSError:
            self.not_told.append(booking.number)

# ----- hall/border.py -----
"""The door: what others send becomes our own objects, and our objects become text and return."""
from datetime import date
from typing import Annotated

from pydantic import AfterValidator, BaseModel, ConfigDict, Field, TypeAdapter, ValidationError, model_validator
from pydantic_core import to_json

from .bookings import Booking, Cancelled, Confirmed, Requested
from .values import Phone, Slot


class Refused(ValueError):
    """What came in is not clear. \`problems\` names all of the places."""

    def __init__(self, problems: list[str]) -> None:
        super().__init__("; ".join(problems))
        self.problems = problems


def _is_phone(text: str) -> str:
    Phone.parse(text)
    return text


class RequestIn(BaseModel):
    """The form on the site, with the names that the site uses."""
    model_config = ConfigDict(str_strip_whitespace=True)

    fullName: str = Field(min_length=2, max_length=80)
    mobile: Annotated[str, AfterValidator(_is_phone)]
    day: date
    fromHour: int = Field(ge=8, le=23)
    toHour: int = Field(ge=9, le=24)

    @model_validator(mode="after")
    def _end_after_start(self) -> "RequestIn":
        if self.toHour <= self.fromHour:
            raise ValueError("toHour must be after fromHour")
        return self


def read_request(text: str) -> tuple[str, Phone, Slot]:
    try:
        form = RequestIn.model_validate_json(text)
    except ValidationError as error:
        raise Refused([f"{'.'.join(str(part) for part in e['loc']) or 'form'}: {e['msg']}" for e in error.errors()]) from None
    return form.fullName, Phone.parse(form.mobile), Slot(form.day, form.fromHour, form.toHour)


STATES: dict[str, TypeAdapter[Requested] | TypeAdapter[Confirmed] | TypeAdapter[Cancelled]] = {
    "requested": TypeAdapter(Requested),
    "confirmed": TypeAdapter(Confirmed),
    "cancelled": TypeAdapter(Cancelled),
}


def to_text(booking: Booking) -> tuple[str, str]:
    """The name of the state, and the rest as JSON."""
    return type(booking).__name__.lower(), to_json(booking).decode("utf-8")


def from_text(state: str, text: str) -> Booking:
    """The checks run again: a row that somebody changed by hand does not come in."""
    return STATES[state].validate_json(text)

# ----- hall/stores.py -----
"""Two stores with one agreement: a file of SQLite for work, and the memory for tests and for a trial."""
import sqlite3
from collections.abc import Generator
from contextlib import contextmanager
from datetime import date

from .bookings import Booking
from .border import from_text, to_text

TABLE = """CREATE TABLE IF NOT EXISTS bookings (
    number TEXT PRIMARY KEY,
    day TEXT NOT NULL,
    state TEXT NOT NULL,
    data TEXT NOT NULL
) STRICT"""


class SqliteStore:
    def __init__(self, path: str, wait: float = 5) -> None:
        self.db = sqlite3.connect(path, timeout=wait, autocommit=True)
        self.db.execute(TABLE)
        self.db.execute("CREATE INDEX IF NOT EXISTS bookings_day ON bookings (day)")

    @contextmanager
    def transaction(self) -> Generator[None]:
        self.db.execute("BEGIN IMMEDIATE")     # from here on no other writer gets in between our question and our answer
        try:
            yield
        except BaseException:
            self.db.execute("ROLLBACK")
            raise
        else:
            self.db.execute("COMMIT")

    def new_number(self) -> str:
        count: int = self.db.execute("SELECT count(*) FROM bookings").fetchone()[0]
        return f"H-{count + 1}"

    def put(self, booking: Booking) -> None:
        state, data = to_text(booking)
        self.db.execute(
            "INSERT INTO bookings VALUES (?, ?, ?, ?) ON CONFLICT (number) DO UPDATE SET day = excluded.day, state = excluded.state, data = excluded.data",
            (booking.number, booking.slot.day.isoformat(), state, data),
        )

    def get(self, number: str) -> Booking:
        row = self.db.execute("SELECT state, data FROM bookings WHERE number = ?", (number,)).fetchone()
        if row is None:
            raise KeyError(number)
        return from_text(*row)

    def on(self, day: date) -> list[Booking]:
        rows = self.db.execute("SELECT state, data FROM bookings WHERE day = ? ORDER BY rowid", (day.isoformat(),))
        return [from_text(state, data) for state, data in rows]

    def close(self) -> None:
        self.db.close()


class MemoryStore:
    def __init__(self) -> None:
        self.kept: dict[str, Booking] = {}

    @contextmanager
    def transaction(self) -> Generator[None]:
        before = dict(self.kept)
        try:
            yield
        except BaseException:
            self.kept = before
            raise

    def new_number(self) -> str:
        return f"H-{len(self.kept) + 1}"

    def put(self, booking: Booking) -> None:
        self.kept[booking.number] = booking

    def get(self, number: str) -> Booking:
        return self.kept[number]

    def on(self, day: date) -> list[Booking]:
        return [booking for booking in self.kept.values() if booking.slot.day == day]

    def close(self) -> None:
        pass

# ----- conftest.py -----


# ----- tests/test_values.py -----
from datetime import date

import pytest

from hall.values import Money, Phone, Slot

DAY = date(2027, 3, 4)


def test_money_is_exact_and_cannot_be_below_zero():
    assert Money(10) + Money(20) == Money(30)
    assert str(Money(1_035_05)) == "1,035.05 SAR"
    with pytest.raises(ValueError, match="below zero"):
        Money(-1)


@pytest.mark.parametrize("halalas, part, expected", [(1000, 15, 150), (3, 50, 2), (1, 15, 0), (90_000, 15, 13_500)])
def test_a_part_of_an_amount_is_a_whole_number_of_halalas(halalas, part, expected):
    assert Money(halalas).percent(part) == Money(expected)


@pytest.mark.parametrize("text", ["0501234567", "+966 50 123 4567", "00966501234567", "966-50-123-4567", "501234567"])
def test_one_phone_has_one_form(text):
    assert Phone.parse(text) == Phone("+966501234567")


@pytest.mark.parametrize("text", ["", "0112345678", "05012345", "05012345678", "+971501234567", "call me"])
def test_what_is_not_a_saudi_mobile_does_not_come_in(text):
    with pytest.raises(ValueError, match="not a Saudi mobile"):
        Phone.parse(text)


@pytest.mark.parametrize("start, end", [(10, 10), (12, 10), (-1, 5), (20, 25)])
def test_a_slot_is_a_part_of_one_day(start, end):
    with pytest.raises(ValueError, match="not a part of a day"):
        Slot(DAY, start, end)


@pytest.mark.parametrize("start, end, answer", [(16, 20, True), (17, 18, True), (12, 17, True), (19, 22, True), (12, 16, False), (20, 23, False)])
def test_slots_that_only_touch_do_not_overlap(start, end, answer):
    ours, other = Slot(DAY, 16, 20), Slot(DAY, start, end)
    assert ours.overlaps(other) is answer
    assert other.overlaps(ours) is answer


def test_the_same_hours_of_another_day_are_free():
    assert not Slot(DAY, 16, 20).overlaps(Slot(date(2027, 3, 5), 16, 20))

# ----- tests/test_bookings.py -----
from datetime import date

import pytest

from hall.bookings import Cancelled, Confirmed, NotAllowed, Requested, cancel, confirm, holds_the_hall, message, price_of
from hall.values import Money, Phone, Slot

SLOT = Slot(date(2027, 3, 20), 16, 20)
ASKED = Requested(number="H-1", name="Noura", phone=Phone("+966501234567"), slot=SLOT, price=price_of(SLOT))
PAID = confirm(ASKED, "R-77")


def test_the_price_is_by_the_hour_with_the_vat():
    assert price_of(SLOT) == Money(1_380_00)


def test_to_confirm_keeps_all_and_adds_the_receipt():
    assert PAID == Confirmed(number="H-1", name="Noura", phone=ASKED.phone, slot=SLOT, price=ASKED.price, receipt="R-77")


@pytest.mark.parametrize("today, refund", [(date(2027, 3, 13), 1_380_00), (date(2027, 3, 14), 690_00), (date(2027, 3, 18), 690_00), (date(2027, 3, 19), 0), (date(2027, 3, 25), 0)])
def test_the_refund_goes_down_as_the_day_comes(today, refund):
    assert cancel(PAID, "ill", today).refund == Money(refund)


def test_who_did_not_pay_gets_nothing_back():
    assert cancel(ASKED, "ill", date(2027, 3, 1)).refund == Money(0)


def test_the_ways_that_are_closed():
    gone = cancel(PAID, "ill", date(2027, 3, 1))
    with pytest.raises(NotAllowed, match="confirmed already, with R-77"):
        confirm(PAID, "R-78")
    with pytest.raises(NotAllowed, match="was cancelled: ill"):
        confirm(gone, "R-78")
    with pytest.raises(NotAllowed, match="was cancelled before"):
        cancel(gone, "again", date(2027, 3, 2))


def test_only_a_cancelled_booking_gives_the_hall_back():
    gone = cancel(PAID, "ill", date(2027, 3, 1))
    assert [holds_the_hall(one) for one in (ASKED, PAID, gone)] == [True, True, False]


def test_each_state_has_its_message():
    gone: Cancelled = cancel(PAID, "ill", date(2027, 3, 1))
    assert "To pay: 1,380.00 SAR" in message(ASKED)
    assert "Receipt R-77" in message(PAID)
    assert "You get back 1,380.00 SAR" in message(gone)

# ----- tests/test_desk.py -----
from datetime import date

import pytest

from hall.bookings import NotAllowed
from hall.desk import Desk
from hall.stores import MemoryStore
from hall.values import Phone, Slot

TODAY, DAY, PHONE = date(2027, 3, 1), date(2027, 3, 20), Phone("+966501234567")


class Outbox:
    def __init__(self):
        self.sent, self.broken = [], False

    def send(self, to, text):
        if self.broken:
            raise ConnectionError("no network")
        self.sent.append((to, text))


@pytest.fixture
def desk():
    return Desk(MemoryStore(), Outbox())


def test_a_request_is_kept_and_the_customer_is_told(desk):
    booking = desk.request("Noura", PHONE, Slot(DAY, 16, 20), TODAY)
    assert desk.store.get("H-1") == booking
    assert desk.sender.sent == [(PHONE, "H-1: we keep 2027-03-20 16:00-20:00 for you. To pay: 1,380.00 SAR")]


def test_the_hall_is_not_given_twice_and_nobody_is_told(desk):
    desk.request("Noura", PHONE, Slot(DAY, 16, 20), TODAY)
    with pytest.raises(NotAllowed, match="taken: 2027-03-20 16:00-20:00"):
        desk.request("Sami", PHONE, Slot(DAY, 19, 22), TODAY)
    assert len(desk.store.on(DAY)) == len(desk.sender.sent) == 1


def test_the_next_booking_can_start_when_the_first_ends(desk):
    desk.request("Noura", PHONE, Slot(DAY, 16, 20), TODAY)
    assert desk.request("Sami", PHONE, Slot(DAY, 20, 22), TODAY).number == "H-2"


def test_a_cancelled_slot_is_free_again(desk):
    desk.request("Noura", PHONE, Slot(DAY, 16, 20), TODAY)
    desk.cancel("H-1", "ill", TODAY)
    assert desk.request("Sami", PHONE, Slot(DAY, 16, 20), TODAY).number == "H-2"


def test_yesterday_is_over_and_today_is_not(desk):
    with pytest.raises(NotAllowed, match="is over"):
        desk.request("Noura", PHONE, Slot(date(2027, 2, 28), 16, 20), TODAY)
    assert desk.request("Noura", PHONE, Slot(TODAY, 16, 20), TODAY).number == "H-1"


def test_confirm_and_cancel_are_kept(desk):
    desk.request("Noura", PHONE, Slot(DAY, 16, 20), TODAY)
    assert desk.confirm("H-1", "R-77") == desk.store.get("H-1")
    assert desk.cancel("H-1", "ill", TODAY) == desk.store.get("H-1")
    assert len(desk.sender.sent) == 3


def test_a_message_that_does_not_go_out_does_not_lose_the_booking(desk):
    desk.sender.broken = True
    booking = desk.request("Noura", PHONE, Slot(DAY, 16, 20), TODAY)
    assert desk.store.get("H-1") == booking
    assert desk.not_told == ["H-1"]

# ----- tests/test_border.py -----
import json
from datetime import date

import pytest

from hall.bookings import Requested, cancel, confirm, price_of
from hall.border import Refused, from_text, read_request, to_text
from hall.values import Phone, Slot

GOOD = {"fullName": "  Noura  ", "mobile": "050 123 4567", "day": "2027-03-20", "fromHour": 16, "toHour": 20}
SLOT = Slot(date(2027, 3, 20), 16, 20)
ASKED = Requested(number="H-1", name="Noura", phone=Phone("+966501234567"), slot=SLOT, price=price_of(SLOT))


def test_a_good_form_becomes_our_own_objects():
    assert read_request(json.dumps(GOOD)) == ("Noura", Phone("+966501234567"), SLOT)


def test_all_of_the_problems_come_at_once():
    with pytest.raises(Refused) as error:
        read_request('{"fullName": " ", "mobile": "123", "day": "2027-02-30", "fromHour": 6, "toHour": 20}')
    assert [one.split(":")[0] for one in error.value.problems] == ["fullName", "mobile", "day", "fromHour"]


@pytest.mark.parametrize("change, place", [({"toHour": 16}, "form"), ({"fromHour": "x"}, "fromHour"), ({"toHour": 25}, "toHour")])
def test_each_problem_says_where_it_is(change, place):
    with pytest.raises(Refused) as error:
        read_request(json.dumps(GOOD | change))
    assert [one.split(":")[0] for one in error.value.problems] == [place]


def test_text_that_is_not_json_is_refused_too():
    with pytest.raises(Refused, match="form"):
        read_request("hello")


@pytest.mark.parametrize("booking", [ASKED, confirm(ASKED, "R-77"), cancel(ASKED, "ill", date(2027, 3, 1))], ids=["requested", "confirmed", "cancelled"])
def test_out_and_in_gives_the_same_booking(booking):
    assert from_text(*to_text(booking)) == booking


def test_a_row_that_somebody_broke_does_not_come_in():
    state, text = to_text(ASKED)
    with pytest.raises(ValueError, match="not a Saudi mobile"):
        from_text(state, text.replace("+966501234567", "+966"))

# ----- tests/test_stores.py -----
"""One agreement and two stores: each test here runs with both of them."""
import sqlite3
from datetime import date

import pytest

from hall.bookings import Requested, confirm, price_of
from hall.stores import MemoryStore, SqliteStore
from hall.values import Phone, Slot


@pytest.fixture(params=["memory", "sqlite"])
def store(request, tmp_path):
    store = MemoryStore() if request.param == "memory" else SqliteStore(str(tmp_path / "hall.db"))
    yield store
    store.close()


def booking(number, day=20, start=16):
    slot = Slot(date(2027, 3, day), start, start + 2)
    return Requested(number=number, name="Noura", phone=Phone("+966501234567"), slot=slot, price=price_of(slot))


def test_what_is_put_comes_back_equal(store):
    store.put(booking("H-1"))
    assert store.get("H-1") == booking("H-1")


def test_a_number_that_is_not_there_is_a_key_error(store):
    with pytest.raises(KeyError):
        store.get("H-9")


def test_to_put_again_replaces_and_does_not_add(store):
    store.put(booking("H-1"))
    store.put(confirm(booking("H-1"), "R-1"))
    assert store.on(date(2027, 3, 20)) == [confirm(booking("H-1"), "R-1")]


def test_a_day_has_only_its_own_bookings_in_the_order_they_came(store):
    for one in (booking("H-1", start=18), booking("H-2", day=21), booking("H-3", start=9)):
        store.put(one)
    assert [one.number for one in store.on(date(2027, 3, 20))] == ["H-1", "H-3"]


def test_each_number_is_new(store):
    assert store.new_number() == "H-1"
    store.put(booking("H-1"))
    assert store.new_number() == "H-2"


def test_an_error_inside_a_transaction_takes_all_of_it_back(store):
    store.put(booking("H-1"))
    with pytest.raises(RuntimeError), store.transaction():
        store.put(confirm(booking("H-1"), "R-1"))
        store.put(booking("H-2", day=21))
        raise RuntimeError("the power went")
    assert store.get("H-1") == booking("H-1")
    assert store.on(date(2027, 3, 21)) == []


def test_a_transaction_without_an_error_stays(store):
    with store.transaction():
        store.put(booking("H-1"))
    assert store.get("H-1") == booking("H-1")


def test_the_file_keeps_the_bookings_and_lets_in_one_writer_at_a_time(tmp_path):
    first, second = (SqliteStore(str(tmp_path / "hall.db"), wait=0) for _ in range(2))
    with first.transaction():
        with pytest.raises(sqlite3.OperationalError, match="locked"), second.transaction():
            pass
        first.put(booking("H-1"))
    assert second.get("H-1") == booking("H-1")
    first.close()
    second.close()`,
  pitfalls: [
    B('سألت «هل القاعة فارغة؟» قبل المعاملة، ثم فتحتها للحفظ. نجحت كل الاختبارات، لأنها موظف واحد. ومع موظفين حُجزت القاعة مرتين. السؤال والحفظ في معاملة واحدة.', 'You asked “is the hall free?” before the transaction, and opened it only to save. All of the tests passed, because they are a single person. With two people at the desk, the hall was booked twice. The question and the saving belong in one transaction.'),
    B('أرسلت الرسالة داخل المعاملة. خدمة الرسائل تأخرت عشرين ثانية، فوقف المكتب كله، لأن كل كاتب آخر ينتظر. الشبكة بعد المعاملة دائماً.', 'You sent the message inside the transaction. The message service took twenty seconds, and the whole desk stood still, since every other writer waits. The network always comes after the transaction.'),
    B('كتبت `end >= start` في التداخل بدلاً من `end > start`. فصار الحجز الذي يبدأ عند نهاية سابقه مرفوضاً، وبقيت القاعة فارغة بين كل حجزين. اختبر الحدّ نفسه، لا وسط المدى فقط.', 'You wrote `end >= start` for the overlap, and not `end > start`. A booking that starts when the last one ends was refused, and the hall stood empty between bookings. Test the edge itself, and not only the middle.'),
    B('اشتكى الفاحص فكتبت `# type: ignore`. كان محقاً: الدالة تعيد `None` أحياناً. ظهر الخطأ بعد شهر عند عميل. اقرأ الرسالة قبل أن تسكتها.', 'The checker complained, and you wrote `# type: ignore`. It was right: the function sometimes returns `None`. The error showed a month later, with a customer. Read the message before you silence it.')
  ],
  test: [
    Q(B('دالة عليها `@contextmanager` فيها `yield` بلا `try`. وقع خطأ داخل `with`. ماذا يحدث للسطر الذي بعد `yield`؟', 'A function under `@contextmanager` has its `yield` without a `try`. There is an error inside the `with`. What about the line after the `yield`?'), [B('لا يعمل', 'It does not run'), B('يعمل ثم يُرفع الخطأ', 'It runs, and then the error is raised'), B('يعمل ويختفي الخطأ', 'It runs, and the error is gone'), B('يعمل مرتين', 'It runs twice')], B('الخطأ يُرفع عند سطر yield نفسه، فتقفز الدالة إلى خارجها. التنظيف مكانه `finally`.', 'The error is raised at the yield itself, and the function jumps out. Cleaning up belongs in a `finally`.'), 'from contextlib import contextmanager\nran = []\n@contextmanager\ndef f():\n    yield\n    ran.append(1)\ntry:\n    with f(): 1/0\nexcept ZeroDivisionError: print("It does not run" if not ran else "no")'),
    Q(B('معاملة تلتقط الخطأ وتكتب `ROLLBACK`، ثم تنتهي الدالة بلا `raise`. ما الذي يراه الموظف؟', 'A transaction catches the error and does a `ROLLBACK`, and then the function ends without a `raise`. What does the person at the desk see?'), [B('«تم الحجز»، ولا حجز', '“Booked”, and no booking'), B('رسالة الخطأ الأصلية', 'The message of the first error'), B('خطأ `StopIteration`', 'A `StopIteration` error'), B('الحجز محفوظ نصفه', 'A booking that is half saved')], B('اختفى الخطأ، فأكمل البرنامج كأن كل شيء نجح. من يمسك خطأً لا يعالجه يعيد رفعه.', 'The error is gone, and the program goes on as if all had worked. Who catches an error and does not cure it raises it again.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nfrom contextlib import ExitStack\n\nwith ExitStack() as stack:\n    for name in "abc":\n        stack.callback(print, name, end="")\n```', 'What does this print?\n\n```\nfrom contextlib import ExitStack\n\nwith ExitStack() as stack:\n    for name in "abc":\n        stack.callback(print, name, end="")\n```'), ['`cba`', '`abc`', '`a`', '`c`'], B('من الأخير إلى الأول، كما تخلع الحذاء قبل الجورب. وتعمل كلها حتى إن فشل واحد منها.', 'From the last to the first, as you take off the shoes before the socks. And all of them run, even when one fails.'), 'from contextlib import ExitStack\nwith ExitStack() as stack:\n    for name in "abc":\n        stack.callback(print, name, end="")'),
    Q(B('أين تضع `suppress(FileNotFoundError)`؟', 'Where do you put a `suppress(FileNotFoundError)`?'), [B('حول سطر الحذف وحده', 'Around the line that deletes, alone'), B('حول الدالة كلها، ليكون أسهل', 'Around the whole function, which is easier'), B('في أول الملف، مرة واحدة', 'At the top of the file, once'), B('حول قراءة الإعدادات والحذف معاً', 'Around the settings and the deleting')], B('بعد الخطأ يقفز إلى نهاية with ويترك الباقي. وكلما كبر ما بداخله أخفى أخطاء لا تعرفها.', 'After the error it jumps to the end of the with, and leaves out the rest. The more is inside of it, the more errors it hides.')),
    Q(B('`with db:` في `sqlite3` ليست مثل `with open(...)`. ما الفرق؟', '`with db:` in `sqlite3` is not like `with open(...)`. How do they differ?'), [B('لا تغلق الاتصال', 'It does not close the connection'), B('لا تثبت التغييرات', 'It does not commit the changes'), B('لا تعمل إلا مرة واحدة', 'It works only one time'), B('تمسك الخطأ وتخفيه', 'It catches the error and hides it')], B('تثبت أو تتراجع فقط. للإغلاق استعمل `contextlib.closing`، كما في demo.py.', 'It commits or rolls back, and that is all. To close, use `contextlib.closing`, as demo.py does.'), 'import sqlite3\ndb = sqlite3.connect(":memory:")\nwith db: pass\ndb.execute("select 1"); print("It does not close the connection")'),
    Q(B('لماذا الفحص في `__post_init__` وليس في دالة `validate()`؟', 'Why is the check in `__post_init__`, and not in a method `validate()`?'), [B('لا أحد يستطيع أن ينساه', 'Nobody can forget it'), B('يعمل أسرع عند الصنع', 'It is faster when making one'), B('لأن `frozen` تمنع الدوال', 'Because `frozen` allows no methods'), B('لأن الفاحص يقرؤه قبل التشغيل', 'Because the checker reads it first')], B('كائن موجود = كائن صحيح. أما validate فتعتمد على أن يتذكرها كل من يصنع كائناً.', 'An object that exists is a right object. A validate depends on everyone who makes one to remember it.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Slot:\n    start: int\n    end: int\n\nprint(len({Slot(9, 12), Slot(9, 12), Slot(12, 9)}))\n```', 'What does this print?\n\n```\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Slot:\n    start: int\n    end: int\n\nprint(len({Slot(9, 12), Slot(9, 12), Slot(12, 9)}))\n```'), ['`2`', '`1`', '`3`', '`TypeError`'], B('المتساويان واحد في المجموعة. والثالث وقت مقلوب قُبل، لأنه لا فحص في `__post_init__`.', 'The two equal ones are one in a set. The third is a slot upside down, and it was taken, since there is no check in a `__post_init__`.'), 'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Slot:\n    start: int\n    end: int\nprint(len({Slot(9, 12), Slot(9, 12), Slot(12, 9)}))'),
    Q(B('حجز 16–20 وحجز 20–22. لماذا لا يتداخلان عندنا؟', 'A booking 16–20 and one 20–22. Why do they not overlap here?'), [B('النهاية ليست من الوقت', 'The end is not in the slot'), B('بينهما ساعة للتنظيف', 'There is an hour to clean up'), B('الثاني أقصر من الأول', 'The second one is shorter'), B('لأنهما لعميلين مختلفين', 'They are of two customers')], B('مثل `range(16, 20)`: عشرون ليست منه. وبذلك طول الوقت هو النهاية ناقص البداية، بلا زيادة واحد.', 'As in `range(16, 20)`: twenty is not in it. So the length is the end minus the start, without a plus one.'), 'a, b = range(16, 20), range(20, 22)\nprint("The end is not in the slot" if not set(a) & set(b) else "no")'),
    Q(B('أي شرط يكشف **كل** أنواع التداخل بين مدتين نهايتهما خارجهما؟', 'Which condition finds **every** kind of overlap of two slots whose end is not in them?'), ['`a.start < b.end and b.start < a.end`', '`a.start <= b.start and b.end <= a.end`', '`a.start == b.start or a.end == b.end`', '`a.start < b.start and b.start < a.end`'], B('كل واحدة تبدأ قبل أن تنتهي الأخرى. الثاني يجد الاحتواء فقط، والرابع ينسى التي بدأت قبلها.', 'Each one starts before the other one ends. The second finds only what is wholly inside, and the fourth forgets the one that started earlier.'), 'from itertools import combinations\nS = list(combinations(range(6), 2))\nok = all((a[0] < b[1] and b[0] < a[1]) == bool(set(range(*a)) & set(range(*b))) for a in S for b in S)\nprint("a.start < b.end and b.start < a.end" if ok else "no")'),
    Q(B('صنف `frozen` فيه `tags: list[str]`. ما الذي ما زال ممكناً؟', 'A `frozen` class has `tags: list[str]`. What is still possible?'), ['`order.tags.append("x")`', '`order.tags = ["x", "y"]`', '`del order.tags`', '`order.city = "x"`'], B('التجميد يمنع وضع قيمة جديدة في الحقل، لا تغيير القائمة نفسها. استعمل `tuple[str, ...]`.', 'Freezing stops a new value in the field, and not a change of the list itself. Use a `tuple[str, ...]`.'), 'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass O:\n    tags: list\no = O([])\no.tags.append("x")\nprint(\'order.tags.append("x")\' if o.tags == ["x"] else "no")'),
    Q(B('لماذا لا نجعل `Confirmed` يرث `Requested` لنختصر الحقول؟', 'Why does `Confirmed` not inherit from `Requested`, to save the fields?'), [B('يصير المؤكد مقبولاً مكان المطلوب', 'What is confirmed would pass for requested'), B('الأصناف `frozen` لا ترث', 'Classes that are `frozen` cannot inherit'), B('تزيد الذاكرة لكل حجز في القائمة', 'Each booking in the list takes more memory'), B('لا تعمل `match` مع الوراثة أبداً', 'A `match` never works with inheritance')], B('الوراثة تعني «هو نوع من». والمؤكد ليس مطلوباً: لو كان كذلك لقبلته `confirm` مرة ثانية.', 'To inherit means “is a kind of”. A confirmed booking is not a requested one: if it were, `confirm` would take it again.')),
    Q(B('في `cancel` يعيد فرع `Requested` صفراً، وفرع `Confirmed` يحسب. ما الذي تكسبه مقارنة بصنف واحد فيه `paid: bool`؟', 'In `cancel` the branch of `Requested` gives zero, and the one of `Confirmed` works it out. What do you win over a single class with `paid: bool`?'), [B('لا حجز مدفوع بلا إيصال', 'There is no paid booking without a receipt'), B('عدد أقل من الأسطر في البرنامج كله', 'The whole program has fewer lines of code'), B('سرعة أكبر عند حساب المبلغ', 'The amount is worked out much faster'), B('لا حاجة إلى الاختبارات بعد ذلك', 'You need no more tests after that')], B('الإيصال حقل إجباري في `Confirmed`. مع `paid=True` و`receipt=None` تستطيع أن تكتب حالة لا معنى لها.', 'The receipt is a required field of `Confirmed`. With `paid=True` and `receipt=None` you could write down a state that means nothing.')),
    Q(B('عميل غيّر جواله. هل هو العميل نفسه؟ وماذا يعني ذلك للصنف؟', 'A customer has a new phone number. Is it the same customer? And what does that mean for the class?'), [B('نعم، فقارن بالرقم التعريفي', 'Yes, so compare by the id'), B('لا، فقارن بكل الحقول', 'No, so compare all of the fields'), B('نعم، فاجعله `value object`', 'Yes, so make it a value object'), B('لا، فاصنع عميلاً جديداً', 'No, so make a new customer')], B('العميل له هوية تبقى مع تغير صفاته. والمبلغ والوقت بلا هوية: قيمتهما هي كل ما فيهما.', 'A customer has an identity that stays when the data change. An amount and a slot have none: their value is all there is.')),
    Q(B('`def newest[T](items: Sequence[T]) -> T`. ماذا يعرف الفاحص عن `newest(bookings)` إن كانت `list[Confirmed]`؟', '`def newest[T](items: Sequence[T]) -> T`. What does the checker know of `newest(bookings)` with a `list[Confirmed]`?'), ['`Confirmed`', '`T`', '`object`', '`Sequence[Confirmed]`'], B('T تأخذ نوع ما أدخلته، ويخرج النوع نفسه. مع `object` كنت ستفقده وتكتب cast.', 'The T takes the type of what goes in, and the same type comes out. With `object` you would lose it, and write a cast.')),
    Q(B('دالة تقرأ قائمة ولا تغيرها. أي نوع تطلب؟', 'A function reads a list and does not change it. Which type does it ask for?'), ['`Sequence[Booking]`', '`list[Booking]`', '`list[Any]`', '`MutableSequence[Booking]`'], B('تقبل `list[Confirmed]` و`tuple` أيضاً، وتمنعك من الإضافة خطأً. اطلب أقل ما تحتاج إليه.', 'It takes a `list[Confirmed]` and a `tuple` too, and keeps you from adding by mistake. Ask for the least that you need.')),
    Q(B('أضفت `Finished` إلى `type Booking`، ودالة `message` آخرها `case _: return ""` بدلاً من `assert_never`. ماذا يحدث؟', 'You add `Finished` to `type Booking`, and `message` ends with `case _: return ""` in place of `assert_never`. What happens?'), [B('رسالة فارغة، بلا أي تنبيه', 'An empty message, and no warning'), B('الفاحص يبلغ عن السطر', 'The checker names that line'), B('خطأ عند تشغيل `match`', 'An error when the `match` runs'), B('تُستعمل رسالة `Confirmed`', 'The message of `Confirmed` is used')], B('الفرع العام يبتلع الحالة الجديدة. و`assert_never` تجعل الفاحص يعدّ لك كل مكان نسيته.', 'The general branch swallows the new state. With `assert_never` the checker counts the places that you forgot.')),
    Q(B('وصلت حالة لا تتوقعها إلى `assert_never(booking)` والبرنامج يعمل. ماذا يحدث؟', 'While the program runs, an unexpected state reaches `assert_never(booking)`. What happens?'), ['`AssertionError`', '`TypeError`', '`None`', '`NotImplementedError`'], B('لها عملان: الفاحص يقرؤها قبل التشغيل، وترفع خطأ عند التشغيل إن وصل إليها شيء.', 'It does two jobs: the checker reads it before the run, and it raises an error in the run if anything gets there.'), 'from typing import assert_never\ntry: assert_never(5)\nexcept Exception as e: print(type(e).__name__)'),
    Q(B('`CustomerId = NewType("CustomerId", int)`. ماذا يمنع؟', '`CustomerId = NewType("CustomerId", int)`. What does it stop?'), [B('خلطه برقم آخر، عند الفاحص', 'A mix-up with another number, in the checker'), B('رقماً سالباً، عند التشغيل', 'A number below zero, while the program runs'), B('جمعه مع رقم، عند التشغيل', 'Adding a number to it, while the program runs'), B('حفظه في قاعدة البيانات كما هو', 'Saving it to a database as it is')], B('عند التشغيل هو int عادي بلا أي فحص. إن احتجت إلى فحص القيمة فاصنع `value object`.', 'While the program runs it is a plain int, with no check. If the value needs a check, make a value object.')),
    Q(B('`SqliteStore` لا ترث `Store`، وتُقبل مكانها. لماذا؟', '`SqliteStore` does not inherit from `Store`, and is taken for one. Why?'), [B('فيها الدوال نفسها بالأنواع نفسها', 'It has the same methods, with the same types'), B('لأن اسمها ينتهي بالكلمة `Store`', 'Because its name ends with the word `Store`'), B('لأنها مسجلة في ملف الإعدادات', 'Because it is registered in the settings file'), B('لأن الفاحص لا يفحص الأصناف', 'Because the checker does not look at classes')], B('الاتفاق بالشكل. لذلك تقبل مكتبة كتبها غيرك ولا تعرف اتفاقك أصلاً.', 'The agreement is about the shape. That is why it takes a library that somebody else wrote, and that knows nothing of your agreement.')),
    Q(B('لماذا `Store` مكتوب في `desk.py` وليس في `stores.py`؟', 'Why is `Store` written in `desk.py`, and not in `stores.py`?'), [B('المكتب هو من يحتاج إليه', 'The desk is the one that needs it'), B('`stores.py` صار ملفاً طويلاً', '`stores.py` has become a long file'), B('بايثون تمنع استيراده من هناك', 'Python does not let you import it from there'), B('`Protocol` لا تعمل بجانب `sqlite3`', 'A `Protocol` does not work next to `sqlite3`')], B('بذلك لا يستورد القلب شيئاً من الخارج. الخارج هو الذي يعرف القلب.', 'That way the heart imports nothing from outside. It is the outside that knows the heart.')),
    Q(B('اتفاق `Store` فيه عشرون دالة، والمكتب يستعمل خمساً. ما الضرر؟', 'The agreement `Store` has twenty methods, and the desk uses five. What is the harm?'), [B('كل مخزن للاختبار يكتب عشرين', 'Every store for a test has to write twenty'), B('الدوال الزائدة تبطئ المكتب', 'The methods that are not used slow the desk'), B('الفاحص يتوقف بعد عشر دوال', 'The checker stops after ten methods'), B('لا ضرر: قد نحتاج إليها يوماً ما', 'None: we may need them some day')], B('الاتفاق طلب، فاطلب ما تستعمله. وإن احتاج إليها آخر فله اتفاقه.', 'An agreement is a request, so ask for what you use. If somebody else needs the others, that one has an agreement too.')),
    Q(B('`@runtime_checkable` على `Sender`. ماذا تطبع `isinstance(5, Sender)` و`isinstance([], Sender)`، وفي الاتفاق دالة واحدة `append(self, x)`؟', '`Sender` is `@runtime_checkable`, and its one method is `append(self, x)`. What do `isinstance(5, Sender)` and `isinstance([], Sender)` print?'), ['`False True`', '`True True`', '`False False`', '`True False`'], B('السؤال عن الاسم فقط: القائمة فيها append. ولا يفحص عدد المتغيرات ولا أنواعها.', 'It asks for the name alone: a list has an append. It checks neither the number of the parameters nor their types.'), 'from typing import Protocol, runtime_checkable\n@runtime_checkable\nclass Sender(Protocol):\n    def append(self, x): ...\nprint(isinstance(5, Sender), isinstance([], Sender))'),
    Q(B('بعد `data = json.loads(text)` كتبت `data["prise"]` خطأً. لماذا سكت الفاحص؟', 'After `data = json.loads(text)` you wrote `data["prise"]` by mistake. Why did the checker keep silent?'), [B('`json.loads` تعيد `Any`', '`json.loads` returns `Any`'), B('الفاحص لا يقرأ القواميس', 'The checker does not read dicts'), B('الخطأ الإملائي يظهر بعد الحفظ', 'A wrong letter shows after saving'), B('لأن `text` نص وليس ملفاً', 'Because `text` is a text and not a file')], B('كل ما يخرج من Any هو Any. اكتب `data: object` أو مرره إلى نموذج Pydantic فوراً.', 'All that comes out of an Any is Any. Write `data: object`, or hand it to a Pydantic model at once.')),
    Q(B('ما الفرق بين `cast(Booking, x)` و`isinstance(x, Confirmed)`؟', 'How does `cast(Booking, x)` differ from `isinstance(x, Confirmed)`?'), [B('`cast` لا تفحص شيئاً', '`cast` checks nothing'), B('`cast` ترفع خطأ عند الفشل', '`cast` raises an error if it fails'), B('`isinstance` للفاحص فقط', '`isinstance` is for the checker only'), B('`cast` تحوّل القيمة إلى `Booking`', '`cast` turns the value into a `Booking`')], B('هي وعد للفاحص: «صدقني». و`isinstance` تعمل حقاً، والفاحص يفهمها أيضاً.', 'It is a promise to the checker: “believe me”. An `isinstance` really runs, and the checker understands it too.'), 'from typing import cast\nprint("cast checks nothing" if cast(int, "x") == "x" else "no")'),
    Q(B('مزخرف `retry` مكتوب بـ `[**P, R]`. ما الذي يحفظه `**P`؟', 'The decorator `retry` is written with `[**P, R]`. What does the `**P` keep?'), [B('متغيرات الدالة وأنواعها', 'The parameters of the function, with types'), B('نوع ما تعيده الدالة', 'The type of what the function returns'), B('إعدادات المزخرف وقيمها', 'The settings of the decorator, with values'), B('أخطاء الدالة المتوقعة', 'The errors that the function may raise')], B('و`R` تحفظ نوع الناتج. بلا P يقبل الفاحص أي نداء، حتى الناقص.', 'And the `R` keeps the type of the result. Without the P, the checker takes any call, even one with something missing.')),
    Q(B('نموذج الموقع فيه `mobile` و`fromHour`. لماذا لا تدخل هذه الأسماء إلى `bookings.py`؟', 'The form of the site has `mobile` and `fromHour`. Why do these names not go into `bookings.py`?'), [B('الموقع قد يغيرها وحده', 'The site may change them alone'), B('بايثون لا تقبل حرفاً كبيراً في الوسط', 'Python takes no capital in the middle'), B('الأسماء القصيرة أسرع في التشغيل', 'Short names are faster to run'), B('Pydantic تحذفها بعد الفحص', 'Pydantic removes them after the check')], B('القلب له أسماؤه. وتغيير النموذج يغير border.py وحده، لا القواعد والاختبارات كلها.', 'The heart has names of its own. A change of the form then changes border.py alone, and not the rules and all of the tests.')),
    Q(B('ماذا يعيد `read_request` حين تكون أربعة حقول خاطئة؟', 'What does `read_request` give when four fields are wrong?'), [B('خطأ واحد فيه المشاكل الأربع', 'One error that holds the four problems'), B('أول مشكلة، ثم الثانية في الطلب التالي', 'The first problem, and the next one next time'), B('الحقول الصحيحة وحدها، والباقي `None`', 'Only the fields that are right, the rest `None`'), B('`False`، ليقرر المكتب ما يفعل بها', '`False`, and the desk decides what to do')], B('من يملأ نموذجاً يريد أن يصلحه مرة واحدة. و`Refused.problems` قائمة فيها مكان كل مشكلة.', 'Who fills in a form wants to put it right in one go. `Refused.problems` is a list with the place of each problem.')),
    Q(B('عدّل أحدهم صفاً في قاعدة البيانات بيده، فصار الجوال `+966`. متى يظهر ذلك؟', 'Somebody changed a row in the database by hand, and the phone is now `+966`. When does that show?'), [B('عند قراءة الصف', 'When the row is read'), B('عند إرسال الرسالة', 'When the message is sent'), B('عند تشغيل الفاحص', 'When the checker runs'), B('لا يظهر أبداً', 'It never shows')], B('`from_text` تصنع `Phone` من جديد، فتعمل `__post_init__`. خطأ قريب من سببه أفضل من رسالة لا تصل.', '`from_text` makes a new `Phone`, and so `__post_init__` runs. An error near its cause is better than a message that never gets there.')),
    Q(B('اختبار الذهاب والعودة: `from_text(*to_text(b)) == b`. أي خطأ يكشفه؟', 'The round trip test: `from_text(*to_text(b)) == b`. Which mistake does it find?'), [B('حقلاً لا يُحفظ', 'A field that is not saved'), B('سعراً حُسب خطأ', 'A price that was worked out wrong'), B('حجزين في وقت واحد', 'Two bookings at the same time'), B('رسالة لم تصل', 'A message that did not arrive')], B('ما ضاع عند الحفظ يجعل العائد مختلفاً. لكنه لا يعرف أن السعر نفسه خطأ: هذا لاختبار آخر.', 'What was lost in saving makes the returned one different. But it does not know that the price itself is wrong: that is for another test.')),
    Q(B('شكل الملف المحفوظ يحتاج إلى حقل جديد إجباري. ما الطريق؟', 'The form of the stored file needs a new field that is required. What is the way?'), [B('رقم شكل جديد، ودالة ترقية', 'A new form number, and an upgrade'), B('تعديل كل الملفات القديمة بيدك', 'Change all of the old files by hand'), B('`except KeyError: pass` عند القراءة', '`except KeyError: pass` when reading'), B('نموذج ثانٍ يُجرب إن فشل الأول', 'A second model, tried if the first fails')], B('الملف القديم يمر على الترقية ثم على النموذج الأخير. فيبقى نموذج واحد في البرنامج كله.', 'An old file goes through the upgrade, and then to the latest model. So there is one model in the whole program.')),
    Q(B('لماذا السؤال عن القاعة والحفظ داخل `transaction()` واحدة؟', 'Why are the question about the hall and the saving inside one `transaction()`?'), [B('كي لا يحجز آخر بينهما', 'So that nobody books in between'), B('لأن القراءة تحتاج إلى `COMMIT`', 'Because reading needs a `COMMIT`'), B('ليصير الكود أقصر بسطر', 'To make the code a line shorter'), B('كي تُرسل الرسالة قبل الحفظ', 'So that the message goes out first')], B('بين «هي فارغة» و«احفظ» وقت قصير، وفيه قد يحجز موظف آخر. `BEGIN IMMEDIATE` تغلق هذا الوقت.', 'Between “it is free” and “save” there is a short time, and another person may book in it. `BEGIN IMMEDIATE` closes that gap.')),
    Q(B('لماذا تعمل اختبارات المخزن نفسها على `MemoryStore` أيضاً؟', 'Why do the same tests of the store run with the `MemoryStore` too?'), [B('كي تصدق اختبارات المكتب التي تستعمله', 'So that you can trust the tests of the desk that use it'), B('لأن `pytest` تطلب مثالين لكل اختبار', 'Because `pytest` asks for two examples for each of the tests'), B('كي يصير عدد الاختبارات أكبر في التقرير', 'So that the number of the tests in the report looks bigger'), B('لأن الذاكرة أبطأ من الملف وتحتاج إلى قياس', 'Because the memory is slower than a file, and has to be measured')], B('بديل لا يتصرف كالأصل يجعل الاختبارات تنجح والبرنامج يفشل. الاتفاق ليس الأسماء فقط، بل السلوك أيضاً.', 'A stand-in that does not act like the real one lets the tests pass while the program fails. An agreement is not only names, but also how things behave.')),
    T(B('ماذا يطبع هذا؟\n\n```\nprint((3 * 50 + 50) // 100)\n```', 'What does this print?\n\n```\nprint((3 * 50 + 50) // 100)\n```'), ['2'], B('نصف ثلاث هللات هو 1.5، والنصف يُرفع إلى 2. هكذا تعمل `percent` بأعداد صحيحة.', 'Half of three halalas is 1.5, and the half goes up to 2. This is how `percent` works with whole numbers.'), null, 'print((3 * 50 + 50) // 100)'),
    T(B('أي كلمة تكتبها قبل التنظيف ليعمل في كل نهاية، مع خطأ أو بلا خطأ؟', 'Which word do you write before the cleaning up, so that it runs at every ending, with an error or without?'), ['finally', 'finally:'], B('وتعمل أيضاً مع `return` و`break` ومع Ctrl+C. و`except` وحدها لا تكفي.', 'It runs with a `return`, a `break` and Ctrl+C too. An `except` alone is not enough.')),
    T(B('أكمل السطر لتكون للكائن قائمة حقول ثابتة: ‏`@dataclass(frozen=True, ____=True)`', 'Complete the line, so that the object keeps a fixed list of fields: `@dataclass(frozen=True, ____=True)`'), ['slots'], B('قائمة حقول ثابتة، وذاكرة أقل لكل كائن. نافعة حين تصنع آلافاً منه.', 'A fixed list of fields, and less memory for each object. It helps when you make thousands of them.')),
    T(B('أي دالة من `typing` تكتبها في `case _:` ليبلغك الفاحص عن حالة منسية؟', 'Which function of `typing` do you write in the `case _:`, so that the checker tells you of a forgotten state?'), ['assert_never', 'assert_never()', 'assert_never(booking)', 'typing.assert_never'], B('متغيرها من نوع `Never`، أي لا قيمة له. فإن بقيت حالة لم تُعالج ظهر خطأ في هذا السطر.', 'Its parameter has the type `Never`, which has no value. If a state is left over, this line gets an error.')),
    T(B('أي صنف من `typing` ترثه لتكتب اتفاقاً بالشكل، لا يرثه أحد بعدك؟', 'Which class of `typing` do you inherit to write an agreement by shape, which nobody has to inherit after you?'), ['Protocol', 'typing.Protocol'], B('اكتبه بجانب الكود الذي يحتاج إليه، بأقل عدد من الدوال.', 'Write it next to the code that needs it, with as few methods as you can.')),
    T(B('ما الرقم المطبوع؟\n\n```\nfrom contextlib import suppress\n\nn = 0\nfor text in ["4", "x", "5"]:\n    with suppress(ValueError):\n        n += int(text)\n        n += 1\nprint(n)\n```', 'Which number is printed?\n\n```\nfrom contextlib import suppress\n\nn = 0\nfor text in ["4", "x", "5"]:\n    with suppress(ValueError):\n        n += int(text)\n        n += 1\nprint(n)\n```'), ['11'], B('مع "x" يقفز إلى نهاية with، فلا يُجمع شيء ولا يُضاف واحد. ثم تكمل الحلقة: 5 + 6.', 'With "x" it jumps to the end of the with: nothing is added, and no one either. Then the loop goes on: 5 + 6.'), null, 'from contextlib import suppress\nn = 0\nfor text in ["4", "x", "5"]:\n    with suppress(ValueError):\n        n += int(text)\n        n += 1\nprint(n)'),
    T(B('أكمل نوع الناتج لدالة عليها `@contextmanager` ولا تعطي شيئاً بعد `as`: ‏`-> ____[None]`', 'Complete the type of the result of a function under `@contextmanager` that gives nothing after `as`: `-> ____[None]`'), ['Generator', 'collections.abc.Generator', 'typing.Generator'], B('كانت تُكتب `Iterator[None]`، والفاحص يقول الآن إنها قديمة. والسبب أن `with` تحتاج إلى مولد حقاً: ترفع فيه الخطأ.', 'It used to be written `Iterator[None]`, and the checker now says that this is dated. The reason: the `with` really needs a generator, since it raises the error in it.')),
    O(B('رتّب ما يحدث عند `desk.request(...)` لوقت فارغ.', 'Put in order what happens at `desk.request(...)` for a free slot.'), [B('`BEGIN IMMEDIATE`', '`BEGIN IMMEDIATE`'), B('سؤال عن حجوزات اليوم', 'The bookings of the day are read'), B('حفظ الحجز', 'The booking is saved'), B('`COMMIT`', '`COMMIT`'), B('إرسال الرسالة', 'The message is sent')], B('الرسالة في النهاية: لا ينتظر أحد الشبكة، ولا تصل رسالة عن حجز لم يُحفظ.', 'The message comes last: nobody waits for the network, and no message goes out for a booking that was not saved.')),
    O(B('رتّب رحلة نموذج جاء من الموقع حتى يصير حجزاً.', 'Put in order the way of a form from the site until it is a booking.'), [B('نص JSON', 'A JSON text'), B('`RequestIn` تفحص الشكل', '`RequestIn` checks the shape'), B('`Phone` و`Slot`', '`Phone` and `Slot`'), B('`Desk` تسأل عن القواعد', '`Desk` asks about the rules'), '`Requested`'], B('شكل البيانات عند الباب، وقواعد العمل في الداخل. «الجوال ناقص» خطأ شكل، و«القاعة محجوزة» قاعدة.', 'The shape of the data at the door, the rules of the business inside. “The phone is too short” is about the shape, “the hall is taken” is a rule.')),
    O(B('رتّب بناء برنامج كهذا، من الأسهل اختباراً إلى الأصعب.', 'Put in order how to build a program like this, from the easiest to test to the hardest.'), [B('القيم الصغيرة', 'The small values'), B('الحالات والقواعد', 'The states and the rules'), B('المكتب مع مخزن في الذاكرة', 'The desk, with a store in memory'), B('المخزن في ملف', 'The store in a file'), B('الخدمة على الشبكة', 'The service on the network')], B('كل خطوة تقف على ما قبلها وقد اختُبر. وفي الخطوة الثالثة يعمل النظام كله بلا ملف ولا شبكة.', 'Each step stands on the one before it, which is tested. At the third step the whole system works, without a file and without a network.'))
  ]
};
