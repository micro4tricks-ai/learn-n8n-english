// Python week 17, day 6 — review, a project (an order desk that cannot hold a wrong order: money, lines, status moves, two invoices, doors to the outside, all put together by composition), test bank.
// Checked 2026-12-29 on Python 3.14: the tests, the practice day, each command by hand with a file, a webhook address with nobody there. Not sent to a real n8n.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار', 'Review, project and test'),
  goal: B('تبني نظام طلبات لا يقبل طلباً خاطئاً مهما حاولت، من أصناف قصيرة كل واحد منها له عمل واحد، ثم تختبر نفسك في الأسبوع كله.', 'Build an order system that cannot take a wrong order however hard you try, from short classes that each have one job. Then test yourself on the whole week.'),
  review: [
    B('الصنف يجمع البيانات والعمل عليها. واسأل أولاً: ما الحالة التي تعيش بين نداء ونداء؟', 'A class holds data and the work on it together. Ask first: what state lives between one call and the next?'),
    B('افحص القيم عند الصنع، فلا يوجد كائن خاطئ في أي مكان من البرنامج.', 'Check the values when the object is made, so that there is no wrong object anywhere in the program.'),
    B('ما يُحسب لا يُحفظ: `@property` للمجموع.', 'What can be counted is not kept: a `@property` for the total.'),
    B('`@dataclass(frozen=True)` للقيم، و`StrEnum` للحالات، وقاموس واحد لما يُسمح به من انتقالات.', '`@dataclass(frozen=True)` for values, a `StrEnum` for statuses, and one dictionary for the moves that are allowed.'),
    B('الوراثة لـ «هو نوع من» فقط. وما عداها: كائن يأخذ قطعه من الخارج.', 'Inherit only for “is a kind of”. For all else: an object that gets its parts from outside.'),
    B('الشبكة والملفات والوقت أبواب إلى الخارج: كل واحد في صنفه، وله نسخة للفحص.', 'The network, files and time are doors to the outside: each in its own class, with a version for tests.')
  ],
  project: B('**المشروع: مكتب الطلبات** (`orders/`). محل يكتب طلباته في جدول، ففيه كميات صفر، ومجاميع كتبها أحدهم بيده، وطلبات شُحنت قبل أن تُدفع. اكتب نظاماً **لا يستطيع** أن يحمل طلباً كهذا.\n\nخمسة ملفات:\n\n1. **`orders.py`**: ما هو الطلب. `Money` مبلغ بـ `Decimal` مقرب إلى الهللة. و`Line` كمية من 1 إلى 1000. و`Status` وانتقالاتها. و`Order`: يُضاف إليه وهو جديد فقط، ومجموعه محسوب، ولا يتغير إلا بـ `add` و`move_to`. لا ملفات هنا ولا طباعة.\n2. **`invoice.py`**: الأصل `Invoice` فيه ترتيب الأجزاء، وفرعان: نص للشاشة وHTML للعميل. هذا ملخص للعميل، وليس فاتورة ضريبية رسمية، فتلك لها شروط من هيئة الزكاة والضريبة والجمارك.\n3. **`doors.py`**: `FileStore` و`MemoryStore`، و`Printer` و`Webhook` و`Outbox` للفحوص.\n4. **`app.py`**: `OrderDesk` يأخذ مخزناً ومرسِلاً وساعة، ويقودها. و`main` وحدها تعرف القطع الحقيقية.\n5. **`test_orders.py`**.\n\n**قرارات تستحق التفكير:**\n\n- احفظ أولاً ثم أرسل. والرسالة التي فشلت تبقى في الملف، وتخرج في المرة القادمة بترتيبها.\n- الطلب الذي فيه منتج واحد خاطئ لا يُحفظ منه شيء.\n- الخصم قبل الضريبة، والتقريب عند كل مبلغ يظهر، فيساوي المجموع ما يجمعه العميل بيده.\n\nاكتب `orders.py` وفحوصه أولاً. حين تنجح، يصير الباقي سهلاً. ثم جرّب بنفسك: `python app.py new Sara PEN:3 BAG:1 --discount 10`، ثم `pay 1` و`show 1` و`list`.',
    '**The project: an order desk** (`orders/`). A shop writes its orders in a table, so there are quantities of zero, totals that somebody typed by hand, and orders that were shipped before they were paid. Write a system that **cannot** hold an order like that.\n\nFive files:\n\n1. **`orders.py`**: what an order is. `Money` is an amount in `Decimal`, rounded to two digits. A `Line` has a quantity of 1 to 1000. There is `Status` and its moves. An `Order` can be added to only while it is new, its total is counted, and it changes only with `add` and `move_to`. There are no files here, and no printing.\n2. **`invoice.py`**: the parent `Invoice` has the order of the parts, and there are two children: text for the screen and HTML for the customer. This is a summary for the customer, and not an official tax invoice, which has rules set by the tax authority (ZATCA).\n3. **`doors.py`**: `FileStore` and `MemoryStore`, then `Printer`, `Webhook`, and `Outbox` for the tests.\n4. **`app.py`**: an `OrderDesk` takes a store, a notifier and a clock, and leads them. Only `main` knows the real parts.\n5. **`test_orders.py`**.\n\n**Decisions worth your thought:**\n\n- Save first, and then send. A message that failed stays in the file, and goes out the next time, in its order.\n- When one product of an order is wrong, nothing of it is saved.\n- The discount comes before the tax, and each amount that is shown is rounded, so the total is what the customer gets when adding by hand.\n\nWrite `orders.py` and its tests first. When they pass, the rest is easy. Then try it yourself: `python app.py new Sara PEN:3 BAG:1 --discount 10`, then `pay 1`, `show 1` and `list`.'),
  data: `# commands
python test_orders.py
python app.py --practice

# expected answers
ok test_money
ok test_line_and_order_refuse_wrong_values
ok test_numbers
ok test_every_move
ok test_desk
ok test_message_waits_for_the_network
ok test_file_and_back
ok test_invoice
ok test_webhook
all tests passed
  message: new order 1: سارة, 163.01 SAR
  message: new order 2: Omar & Sons, 2,874.98 SAR
  refused: order 1 is new: it cannot become shipped
  message: order 1 is paid
  message: order 1 is shipped
  refused: order 1 is shipped: it cannot become cancelled
  message: order 2 is cancelled
  refused: there is no order 9
Order 1
سارة (shipped)
------------------------------------
Pen <blue> x 5             27.50 SAR
حقيبة ظهر x 1             130.00 SAR
Subtotal                  157.50 SAR
Discount 10%              -15.75 SAR
VAT 15%                    21.26 SAR
Total                     163.01 SAR
steps: [('2027-01-04T10:00', 'paid'), ('2027-01-04T10:30', 'shipped')]
sales: 163.01 SAR of 2 orders`,
  doneIf: [
    B('الناتج يطابق المتوقع.', 'The output matches the expected one.'),
    B('حاولت من `python` أن تصنع طلباً بكمية صفر، أو مجموع مكتوب بيدك، أو حالة لا تصح، ففشلت في الثلاثة.', 'From `python` you tried to make an order with a quantity of zero, a total typed by hand and a status that is not right, and you failed in all three.'),
    B('شغّلت مع `ORDERS_WEBHOOK=http://127.0.0.1:9/x` (لا أحد هناك)، فحُفظ الطلب وبقيت الرسالة، ثم خرجت حين حذفت الإعداد.', 'You ran it with `ORDERS_WEBHOOK=http://127.0.0.1:9/x` (nobody is there): the order was saved and the message waited, and it went out when you took the setting away.'),
    B('فتحت `order-1.html` في المتصفح: الاسم العربي سليم، و`Pen <blue>` ظاهرة كما هي.', 'You opened `order-1.html` in the browser: the Arabic name is right, and `Pen <blue>` shows as it is.'),
    B('أضفت حالة جديدة `returned` بعد `delivered`، وتغير ملف واحد وفحصه فقط.', 'You added a new status, `returned`, after `delivered`, and only one file and its test changed.')
  ],
  solution: B('**لا طلب خاطئ في أي مكان.** `Line` و`Order` و`Money` تفحص عند الصنع، و`from_dict` تصنع بالطريق نفسه. فملف عبث به أحد يُرفض عند القراءة، لا بعد أسبوع في تقرير.\n\n**`MOVES` قاموس واحد.** قاعدة «لا شحن قبل الدفع» سطر فيه، لا `if` في ثلاثة أماكن. والفحص `test_every_move` يجرّب كل حالة مع كل حالة: 25 زوجاً، 5 منها فقط مسموحة.\n\n**الوراثة مرتين فقط.** `TextInvoice` و`HtmlInvoice` نوعان من `Invoice`، والأصل يحفظ الترتيب. و`FileStore` نوع من `MemoryStore` يختلف في القراءة والكتابة. أما `OrderDesk` فلا يرث شيئاً: يأخذ قطعه من الخارج.\n\n**احفظ ثم أرسل.** لو أرسلت أولاً ثم فشل الحفظ، قرأ الناس عن طلب لا وجود له. وقد تصل رسالة مرتين إذا توقف البرنامج بين الإرسال والحفظ، وهذا أهون من أن تضيع.\n\n**وماذا بعد؟** الملف يكفي لشخص واحد يعمل. إذا كتب اثنان معاً ضاع عمل أحدهما. الأسبوع القادم: قاعدة بيانات SQLite، تضع `SqliteStore` مكان `FileStore`، ولا يتغير في `OrderDesk` حرف.',
    '**There is no wrong order anywhere.** `Line`, `Order` and `Money` check when they are made, and `from_dict` makes them in the same way. So a file that somebody played with is refused when it is read, and not a week later in a report.\n\n**`MOVES` is one dictionary.** The rule “no shipping before paying” is one line in it, and not an `if` in three places. The test `test_every_move` tries each status with each status: 25 pairs, of which only 5 are allowed.\n\n**Inheritance only twice.** `TextInvoice` and `HtmlInvoice` are kinds of `Invoice`, and the parent keeps the order of the parts. A `FileStore` is a kind of `MemoryStore` that differs in reading and writing. But an `OrderDesk` inherits nothing: it gets its parts from outside.\n\n**Save, then send.** If you sent first and the saving then failed, people would read about an order that does not exist. A message can come twice if the program stops between sending and saving, and that is better than losing it.\n\n**What next?** The file is enough when one person works. If two write at once, the work of one is lost. Next week: an SQLite database. You put an `SqliteStore` in place of the `FileStore`, and not a letter changes in `OrderDesk`.'),
  solutionCode: `# ----- orders.py -----
"""What an order is. No files, no network and no printing in here."""
from dataclasses import dataclass, field
from decimal import ROUND_HALF_UP, Decimal, InvalidOperation
from enum import StrEnum

VAT = Decimal("0.15")


class OrderError(Exception):
    """The shop does not allow this. The text is for the person who asked."""


@dataclass(frozen=True, order=True)
class Money:
    amount: Decimal

    def __post_init__(self):
        exact = Decimal(self.amount).quantize(Decimal("0.01"), ROUND_HALF_UP)
        object.__setattr__(self, "amount", exact)           # the one place where a frozen object is set

    @classmethod
    def parse(cls, text):
        try:
            amount = Decimal(str(text).replace(",", "").replace("SAR", "").strip())
        except InvalidOperation:
            raise OrderError(f"{text!r} is not a price") from None
        if not amount.is_finite() or amount < 0:
            raise OrderError(f"{text!r} is not a price")
        return cls(amount)

    def __add__(self, other):
        return Money(self.amount + other.amount) if isinstance(other, Money) else NotImplemented

    def __sub__(self, other):
        return Money(self.amount - other.amount) if isinstance(other, Money) else NotImplemented

    def __mul__(self, number):
        return Money(self.amount * number) if isinstance(number, (int, Decimal)) else NotImplemented

    def __str__(self):
        return f"{self.amount:,.2f} SAR"


ZERO = Money(Decimal(0))


@dataclass(frozen=True)
class Line:
    sku: str
    name: str
    quantity: int
    price: Money

    def __post_init__(self):
        if type(self.quantity) is not int or not 1 <= self.quantity <= 1000:
            raise OrderError(f"{self.sku}: the quantity must be 1 to 1000, not {self.quantity!r}")

    @property
    def total(self):
        return self.price * self.quantity


class Status(StrEnum):
    NEW = "new"
    PAID = "paid"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"

    @property
    def next(self):
        return MOVES[self]


MOVES = {
    Status.NEW: (Status.PAID, Status.CANCELLED),
    Status.PAID: (Status.SHIPPED, Status.CANCELLED),
    Status.SHIPPED: (Status.DELIVERED,),
    Status.DELIVERED: (),
    Status.CANCELLED: (),
}


@dataclass
class Order:
    number: int
    customer: str
    lines: list[Line] = field(default_factory=list)
    discount: int = 0                                       # percent
    status: Status = Status.NEW
    history: list[tuple[str, str]] = field(default_factory=list)

    def __post_init__(self):
        self.customer = self.customer.strip()
        if not self.customer:
            raise OrderError("an order needs the name of a customer")
        if type(self.discount) is not int or not 0 <= self.discount <= 50:
            raise OrderError("the discount must be 0 to 50 percent")

    # --- the numbers are counted, never kept
    @property
    def subtotal(self):
        return sum((line.total for line in self.lines), ZERO)

    @property
    def saved(self):
        return self.subtotal * (Decimal(self.discount) / 100)

    @property
    def vat(self):
        return (self.subtotal - self.saved) * VAT

    @property
    def total(self):
        return self.subtotal - self.saved + self.vat

    # --- the only two ways to change an order
    def add(self, line):
        if self.status is not Status.NEW:
            raise OrderError(f"order {self.number} is {self.status}: nothing can be added")
        for index, old in enumerate(self.lines):
            if old.sku == line.sku:
                self.lines[index] = Line(old.sku, old.name, old.quantity + line.quantity, old.price)
                return
        self.lines.append(line)

    def move_to(self, status, at):
        status = Status(status)
        if status not in self.status.next:
            raise OrderError(f"order {self.number} is {self.status}: it cannot become {status}")
        if status is Status.PAID and not self.lines:
            raise OrderError(f"order {self.number} is empty")
        self.status = status
        self.history.append((at.isoformat(timespec="minutes"), str(status)))

    # --- to a file and back
    def to_dict(self):
        lines = [{"sku": x.sku, "name": x.name, "quantity": x.quantity, "price": str(x.price.amount)} for x in self.lines]
        return {"number": self.number, "customer": self.customer, "discount": self.discount,
                "status": str(self.status), "lines": lines, "history": [list(step) for step in self.history]}

    @classmethod
    def from_dict(cls, data):
        lines = [Line(x["sku"], x["name"], x["quantity"], Money.parse(x["price"])) for x in data["lines"]]
        return cls(data["number"], data["customer"], lines, data["discount"], Status(data["status"]),
                   [tuple(step) for step in data["history"]])

# ----- invoice.py -----
"""How an order looks on paper. A summary for the customer, and not an official tax invoice."""
from abc import ABC, abstractmethod
from html import escape


class Invoice(ABC):
    """The order of the parts is here. Each child says only how one part looks."""

    def build(self, order):
        rows = [(f"{line.name} x {line.quantity}", line.total) for line in order.lines]
        sums = [("Subtotal", order.subtotal)]
        if order.discount:
            sums.append((f"Discount {order.discount}%", f"-{order.saved}"))
        sums += [("VAT 15%", order.vat), ("Total", order.total)]
        parts = [self.head(f"Order {order.number}", f"{order.customer} ({order.status})")]
        parts += [self.row(name, str(value)) for name, value in rows]
        parts += [self.row(name, str(value), strong=name == "Total") for name, value in sums]
        return self.page("\\n".join(parts))

    @abstractmethod
    def head(self, title, customer): ...

    @abstractmethod
    def row(self, name, value, strong=False): ...

    def page(self, body):                                   # a child may leave this as it is
        return body


class TextInvoice(Invoice):
    def head(self, title, customer):
        return f"{title}\\n{customer}\\n{'-' * 36}"

    def row(self, name, value, strong=False):
        return f"{name:<20}{value:>16}"


class HtmlInvoice(Invoice):
    def head(self, title, customer):
        return f"<h1>{escape(title)}</h1>\\n<p dir=auto>{escape(customer)}</p>\\n<table>"

    def row(self, name, value, strong=False):
        tag = "th" if strong else "td"
        return f"<tr><{tag} dir=auto>{escape(name)}</{tag}><{tag} class=n>{escape(value)}</{tag}></tr>"

    def page(self, body):
        style = "body{font:16px system-ui;max-width:32rem;margin:2rem auto;padding:0 1rem}" \\
                "table{width:100%;border-collapse:collapse}td,th{padding:.4rem;border-bottom:1px solid #ccc;text-align:start}.n{text-align:end}"
        return ("<!doctype html>\\n<html lang=en><meta charset=utf-8><meta name=viewport content='width=device-width'>\\n"
                f"<title>Order</title><style>{style}</style>\\n{body}\\n</table></html>\\n")

# ----- doors.py -----
"""The doors to the outside: where orders are kept, and where messages go. Each has a version for tests."""
import json
import os
from pathlib import Path

from orders import Order


class MemoryStore:
    """load() -> (orders by number, messages not sent yet) and save(orders, unsent)"""

    def __init__(self):
        self.text = '{"orders": [], "unsent": []}'

    def load(self):
        data = json.loads(self.read())
        orders = [Order.from_dict(item) for item in data["orders"]]
        return {order.number: order for order in orders}, data["unsent"]

    def save(self, orders, unsent):
        data = {"orders": [order.to_dict() for order in orders.values()], "unsent": unsent}
        self.write(json.dumps(data, ensure_ascii=False, indent=1))

    def read(self):
        return self.text

    def write(self, text):
        self.text = text


class FileStore(MemoryStore):
    """The same, in a file. Only reading and writing differ."""

    def __init__(self, path):
        super().__init__()
        self.path = Path(path)

    def read(self):
        return self.path.read_text(encoding="utf-8") if self.path.exists() else self.text

    def write(self, text):
        new = self.path.with_suffix(".new")
        new.write_text(text, encoding="utf-8")
        os.replace(new, self.path)                          # the old file or the new one, never a half


class Printer:
    def send(self, text):
        print("  message:", text)


class Outbox:
    """For tests: keeps the messages, and fails as many times as you ask."""

    def __init__(self, fail=0):
        self.messages, self.fail = [], fail

    def send(self, text):
        if self.fail:
            self.fail -= 1
            raise ConnectionError("no network")
        self.messages.append(text)


class Webhook:
    """Sends to an n8n webhook."""

    def __init__(self, url, session=None):
        if session is None:
            import requests                                 # needed only by who really sends
            session = requests.Session()
        self.url, self.session = url, session

    def send(self, text):
        reply = self.session.post(self.url, json={"text": text}, timeout=10)
        if reply.status_code >= 400:
            raise ConnectionError(f"status {reply.status_code}")

# ----- app.py -----
"""The order desk.   python app.py --practice
python app.py new Sara PEN:3 BAG:1 --discount 10   |  pay 1  |  ship 1  |  deliver 1  |  cancel 1  |  show 1  |  list"""
import argparse
import os
import sys
from datetime import datetime, timedelta

from doors import FileStore, MemoryStore, Printer, Webhook
from invoice import HtmlInvoice, TextInvoice
from orders import ZERO, Line, Money, Order, OrderError, Status

PRODUCTS = {"PEN": ("Pen <blue>", Money.parse("5.50")), "BAG": ("حقيبة ظهر", Money.parse("130")),
            "DESK": ("Desk", Money.parse("1,249.99"))}
STEPS = {"pay": Status.PAID, "ship": Status.SHIPPED, "deliver": Status.DELIVERED, "cancel": Status.CANCELLED}


class OrderDesk:
    """Has a store, a notifier and a clock. It does not know which."""

    def __init__(self, store, notifier, products=PRODUCTS, now=datetime.now):
        self.store, self.notifier, self.products, self.now = store, notifier, products, now
        self.orders, self.unsent = store.load()

    def new(self, customer, items, discount=0):
        order = Order(max(self.orders, default=0) + 1, customer, discount=discount)
        for item in items:
            order.add(self._line(item))
        if not order.lines:
            raise OrderError("an order needs at least one product")
        self.orders[order.number] = order                   # only when all of it is right
        self._done(f"new order {order.number}: {order.customer}, {order.total}")
        return order

    def step(self, number, name):
        order = self.find(number)
        order.move_to(STEPS[name], self.now())
        self._done(f"order {number} is {order.status}")
        return order

    def find(self, number):
        try:
            return self.orders[number]
        except KeyError:
            raise OrderError(f"there is no order {number}") from None

    def sales(self):
        counted = (Status.PAID, Status.SHIPPED, Status.DELIVERED)
        return sum((order.total for order in self.orders.values() if order.status in counted), ZERO)

    def _line(self, item):
        sku, _, quantity = item.partition(":")
        if sku not in self.products:
            raise OrderError(f"{sku!r} is not a product: choose from {', '.join(self.products)}")
        if not (quantity or "1").isdecimal():
            raise OrderError(f"{item!r}: write it like PEN:3")
        name, price = self.products[sku]
        return Line(sku, name, int(quantity or 1), price)

    def _done(self, text):
        """Save first, then tell. A message that fails waits in the file for the next time."""
        self.unsent.append(text)
        self.store.save(self.orders, self.unsent)
        while self.unsent:
            try:
                self.notifier.send(self.unsent[0])
            except OSError:
                return
            self.unsent.pop(0)
            self.store.save(self.orders, self.unsent)


def practice():
    clock = datetime(2027, 1, 4, 9, 0)

    def now():
        nonlocal clock
        clock += timedelta(minutes=30)
        return clock

    store = MemoryStore()
    desk = OrderDesk(store, Printer(), now=now)
    desk.new("سارة", ["PEN:3", "BAG", "PEN:2"], discount=10)
    desk.new("Omar & Sons", ["DESK:2"])
    for number, name in ((1, "ship"), (1, "pay"), (1, "ship"), (1, "cancel"), (2, "cancel"), (9, "pay")):
        try:
            desk.step(number, name)
        except OrderError as e:
            print("  refused:", e)
    again = OrderDesk(store, Printer(), now=now)            # as if the program was closed and opened
    print(TextInvoice().build(again.find(1)))
    print("steps:", again.find(1).history)
    print("sales:", again.sales(), "of", len(again.orders), "orders")


def main(args=None, open_store=FileStore):
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--practice", action="store_true")
    p.add_argument("--data", default="orders.json")
    commands = p.add_subparsers(dest="command")
    new = commands.add_parser("new")
    new.add_argument("customer")
    new.add_argument("items", nargs="+", metavar="SKU:QUANTITY")
    new.add_argument("--discount", type=int, default=0)
    for name in (*STEPS, "show"):
        commands.add_parser(name).add_argument("number", type=int)
    commands.add_parser("list")
    a = p.parse_args(args)
    if a.practice:
        return practice()
    if not a.command:
        return p.print_help()
    url = os.environ.get("ORDERS_WEBHOOK")                  # the one place that knows the real parts
    try:
        desk = OrderDesk(open_store(a.data), Webhook(url) if url else Printer())
        if a.command == "new":
            print(TextInvoice().build(desk.new(a.customer, a.items, a.discount)))
        elif a.command == "show":
            order = desk.find(a.number)
            print(TextInvoice().build(order))
            page = f"order-{order.number}.html"
            with open(page, "w", encoding="utf-8") as file:
                file.write(HtmlInvoice().build(order))
            print("also in", page)
        elif a.command == "list":
            for order in desk.orders.values():
                print(f"{order.number:>4}  {order.status:<10}{order.total!s:>16}  {order.customer}")
            print("sales:", desk.sales())
        else:
            desk.step(a.number, a.command)
    except OrderError as e:
        sys.exit(f"refused: {e}")
    if desk.unsent:
        print(f"{len(desk.unsent)} messages wait for the network", file=sys.stderr)


if __name__ == "__main__":
    main()

# ----- test_orders.py -----
"""python test_orders.py: no network, and only a temporary folder."""
import tempfile
from datetime import datetime
from decimal import Decimal
from pathlib import Path

from app import OrderDesk
from doors import FileStore, MemoryStore, Outbox, Webhook
from invoice import HtmlInvoice, Invoice, TextInvoice
from orders import ZERO, Line, Money, Order, OrderError, Status

NOW = datetime(2027, 1, 4, 9, 30)


def refused(work, *words):
    try:
        work()
    except OrderError as e:
        assert all(word in str(e) for word in words), e
    else:
        raise AssertionError("it was accepted")


def desk(store=None, box=None):
    return OrderDesk(store or MemoryStore(), box or Outbox(), now=lambda: NOW)


def test_money():
    assert str(Money.parse("1,250")) == "1,250.00 SAR" and Money.parse("5 SAR") == Money(Decimal(5))
    assert Money(Decimal("0.005")) == Money(Decimal("0.01")), "a half goes up"
    assert Money.parse("5.50") * 3 + Money.parse("1") == Money.parse("17.50")
    for wrong in ("", "abc", "-5", "nan", "inf"):
        refused(lambda: Money.parse(wrong), "not a price")
    try:
        Money.parse("5") + 5
    except TypeError:
        return
    raise AssertionError("money and a bare number were added")


def test_line_and_order_refuse_wrong_values():
    price = Money.parse("5")
    for quantity in (0, -1, 1001, 2.5, "3", True):
        refused(lambda: Line("PEN", "Pen", quantity, price), "quantity")
    refused(lambda: Order(1, "  "), "name")
    for discount in (-1, 51, 7.5):
        refused(lambda: Order(1, "Sara", discount=discount), "discount")


def test_numbers():
    order = Order(1, "Sara", discount=10)
    assert order.total == ZERO
    order.add(Line("PEN", "Pen", 3, Money.parse("5.50")))
    order.add(Line("BAG", "Bag", 1, Money.parse("130")))
    order.add(Line("PEN", "Pen", 2, Money.parse("5.50")))
    assert [line.quantity for line in order.lines] == [5, 1], "one line for each product"
    assert [str(m.amount) for m in (order.subtotal, order.saved, order.vat, order.total)] == ["157.50", "15.75", "21.26", "163.01"]
    try:
        order.total = ZERO
    except AttributeError:
        return
    raise AssertionError("the total was set by hand")


def test_every_move():
    allowed = {("new", "paid"), ("new", "cancelled"), ("paid", "shipped"), ("paid", "cancelled"), ("shipped", "delivered")}
    line = Line("PEN", "Pen", 1, Money.parse("5"))
    for old in Status:
        for new in Status:
            order = Order(1, "Sara", [line], status=old)
            if (old, new) in allowed:
                order.move_to(new, NOW)
                assert order.status is new and order.history == [("2027-01-04T09:30", new)]
            else:
                refused(lambda: order.move_to(new, NOW), old, new)
                assert order.status is old and not order.history
    refused(lambda: Order(1, "Sara").move_to("paid", NOW), "empty")
    refused(lambda: Order(1, "Sara", [line], status=Status.PAID).add(line), "paid")


def test_desk():
    box = Outbox()
    d = desk(box=box)
    d.new("Sara", ["PEN:2"])
    refused(lambda: d.new("Omar", ["PEN:1", "CAR:1"]), "CAR", "PEN, BAG")
    refused(lambda: d.new("Omar", ["PEN:x"]), "PEN:3")
    refused(lambda: d.new("Omar", []), "at least one")
    assert len(d.orders) == 1 and len(box.messages) == 1, "a wrong order leaves nothing behind"
    d.step(1, "pay")
    refused(lambda: d.step(5, "pay"), "no order 5")
    assert d.new("Omar", ["BAG"]).number == 2
    assert d.sales() == d.find(1).total == Money.parse("12.65")


def test_message_waits_for_the_network():
    store, box = MemoryStore(), Outbox(fail=2)
    desk(store, box).new("Sara", ["PEN"])
    desk(store, box).step(1, "pay")
    assert box.messages == [] and len(store.load()[1]) == 2, "the order is saved, and the messages wait"
    desk(store, box).step(1, "ship")
    assert [m.split()[-1] for m in box.messages] == ["SAR", "paid", "shipped"], "all of them, and in order"
    assert store.load()[1] == []


def test_file_and_back():
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / "orders.json"
        first = desk(FileStore(path))
        first.new("سارة", ["PEN:3", "DESK"], discount=5)
        first.step(1, "pay")
        second = desk(FileStore(path))
        assert second.find(1) == first.find(1) and second.find(1).status is Status.PAID
        assert "سارة" in path.read_text(encoding="utf-8")
        assert [p.name for p in path.parent.iterdir()] == ["orders.json"]


def test_invoice():
    order = Order(7, "Omar & Sons", [Line("PEN", "Pen <blue>", 2, Money.parse("5.50"))])
    text, page = TextInvoice().build(order), HtmlInvoice().build(order)
    assert "Discount" not in text and text.splitlines()[-1].split() == ["Total", "12.65", "SAR"]
    assert "Omar &amp; Sons" in page and "Pen &lt;blue&gt; x 2" in page and "<blue>" not in page
    try:
        Invoice()
    except TypeError:
        return
    raise AssertionError("Invoice alone cannot be built")


def test_webhook():
    class Session:
        code, calls = 200, []

        def post(self, url, json, timeout):
            self.calls.append((url, json))
            return self
        status_code = property(lambda self: self.code)

    session = Session()
    Webhook("http://localhost:5678/webhook/orders", session).send("hi")
    assert session.calls == [("http://localhost:5678/webhook/orders", {"text": "hi"})]
    session.code = 500
    d = desk(box=Webhook("http://localhost:5678/webhook/orders", session))
    d.new("Sara", ["PEN"])
    assert d.unsent and len(d.orders) == 1


if __name__ == "__main__":
    for name, test in list(globals().items()):
        if name.startswith("test_"):
            test()
            print("ok", name)
    print("all tests passed")`,
  pitfalls: [
    B('حفظ المجموع في الملف مع الأسطر. بعد أول تعديل يختلفان، ولا تعرف أيهما الصحيح.', 'Keeping the total in the file together with the lines. After the first change they differ, and you do not know which is right.'),
    B('`float` للمال: `0.1 + 0.2` ليست `0.3`، والفرق يظهر في آخر الشهر. استعمل `Decimal`، ومن نص لا من `float`.', '`float` for money: `0.1 + 0.2` is not `0.3`, and the difference shows at the end of the month. Use `Decimal`, made from a text and not from a `float`.'),
    B('`order.status = "shipped"` مباشرة. يعمل دون شكوى ويتخطى كل القواعد. الطريق الوحيد `move_to`.', '`order.status = "shipped"` directly. It works with no complaint, and jumps over all of the rules. The only way is `move_to`.'),
    B('إضافة الطلب إلى القاموس ثم فحص منتجاته. خطأ في المنتج الثالث يترك نصف طلب. افحص كله ثم أضف.', 'Adding the order to the dictionary, and then checking its products. A mistake in the third one leaves half an order. Check all of it, and then add.')
  ],
  test: [
    Q(B('ما الفرق بين الصنف والكائن؟', 'What is the difference between a class and an object?'), [B('الصنف وصف، والكائن واحد مصنوع منه', 'A class describes; an object is made from it'), B('الصنف للأرقام، والكائن للنصوص والقوائم', 'A class is for numbers; an object is for texts'), B('الصنف في ملف، والكائن في قاعدة بيانات', 'A class is in a file; an object is in a database'), B('لا فرق، هما اسمان للشيء نفسه', 'None: they are two names for the same thing')], B('من صنف واحد `Order` تصنع ألف طلب، لكل واحد بياناته.', 'From the one class `Order` you make a thousand orders, each with its own data.')),
    Q(B('ما `self`؟', 'What is `self`?'), [B('الكائن الذي نوديت عليه الدالة', 'The object the method was called on'), B('الصنف الذي كُتبت فيه الدالة', 'The class that the method is written in'), B('كلمة محجوزة تبدأ بها الدوال', 'A reserved word that starts each method'), B('نسخة من الكائن تعمل عليها الدالة', 'A copy of the object to work on')], B('`order.add(line)` تعني `Order.add(order, line)`. وهو اسم متفق عليه، لا كلمة محجوزة.', '`order.add(line)` means `Order.add(order, line)`. It is an agreed name, and not a reserved word.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nclass Cart:\n    items = []\n    def add(self, x):\n        self.items.append(x)\na, b = Cart(), Cart()\na.add(1)\nprint(len(b.items))\n```', 'What does this code print?\n\n```\nclass Cart:\n    items = []\n    def add(self, x):\n        self.items.append(x)\na, b = Cart(), Cart()\na.add(1)\nprint(len(b.items))\n```'), ['1'], B('القائمة صفة للصنف، يشترك فيها كل الكائنات. اصنعها في `__init__`.', 'The list is an attribute of the class, and all of the objects share it. Make it in `__init__`.'), {}, 'class Cart:\n    items = []\n    def add(self, x):\n        self.items.append(x)\na, b = Cart(), Cart()\na.add(1)\nprint(len(b.items))'),
    Q(B('أين تضع فحص «الكمية من 1 إلى 1000»؟', 'Where do you put the check “the quantity is 1 to 1000”?'), [B('عند صنع `Line`', 'Where a `Line` is made'), B('في كل شاشة تأخذ الكمية', 'In every screen that takes one'), B('قبل طباعة الفاتورة', 'Before the invoice is printed'), B('عند الحفظ في الملف', 'When saving to the file')], B('مكان واحد يمر به كل طريق: الشاشة، والملف، وAPI.', 'It is one place that every road goes through: the screen, the file and the API.')),
    T(B('أي دالة خاصة تعمل حين تكتب `Order(7)`، وتضع القيم الأولى في الكائن؟', 'Which special method runs when you write `Order(7)`, and puts the first values in the object?'), ['__init__', '__init__()', 'init'], B('ولا تعيد شيئاً: عملها أن تملأ `self` بالقيم الأولى.', 'It returns nothing: its job is to fill `self` with the first values.')),
    Q(B('`print(order)` تطبع `<__main__.Order object at 0x...>`. ما الذي ينقص؟', '`print(order)` shows `<__main__.Order object at 0x...>`. What is missing?'), [B('الدالة `__repr__`', 'The method `__repr__`'), B('الدالة `__print__`', 'The method `__print__`'), B('الكلمة `return`', 'The word `return`'), B('الاستيراد `import`', 'An `import` line')], B('أو `@dataclass` التي تكتبها لك. وتفيدك في السجلات وفي رسائل الفحوص.', 'Or a `@dataclass`, which writes it for you. It helps you in logs and in the messages of tests.')),
    Q(B('كيف يُكتب مجموع الطلب؟', 'How do you write the total of an order?'), [B('خاصية تُحسب عند كل قراءة', 'A property, counted at each read'), B('صفة تُحسب في `__init__` ثم تُحفظ', 'An attribute counted in `__init__` and kept'), B('رقم يكتبه من يصنع الطلب بنفسه', 'A number typed by whoever makes the order'), B('صفة للصنف تشترك فيها كل الطلبات', 'A class attribute that all orders share')], B('فلا يمكن أن يختلف عن الأسطر، ولا يستطيع أحد أن يكتبه بيده.', 'So it cannot differ from the lines, and nobody can type it by hand.')),
    T(B('أي مزخرف يجعل `order.total` تعمل بلا قوسين؟', 'Which decorator makes `order.total` work with no brackets?'), ['@property', 'property'], B('تُقرأ كصفة وتعمل كدالة، ولا تقبل الكتابة إلا إذا كتبت لها `setter`.', 'It reads like an attribute and works like a method, and takes no writing unless you give it a `setter`.')),
    Q(B('ما معنى الشرطة السفلية في `self._total`؟', 'What does the underscore in `self._total` mean?'), [B('للداخل: لا تلمسها من خارج الصنف', 'For the inside: leave it alone from outside'), B('بايثون تمنع قراءتها من خارج الصنف', 'Python forbids reading it from outside'), B('قيمتها لا تتغير بعد أن تُكتب أول مرة', 'Its value cannot change after the first time'), B('تشترك فيها كل كائنات الصنف الواحد', 'All of the objects of the class share it')], B('اتفاق بين الناس، لا قفل. والمحرر ينبهك إليه.', 'It is an agreement between people, and not a lock. The editor points it out to you.')),
    Q(B('كتبت `__eq__` في صنف عادي ثم وضعت كائناً منه في `set`. ما الذي يحدث؟', 'You wrote `__eq__` in a plain class, and then put an object of it in a `set`. What happens?'), [B('خطأ: لا يصلح مفتاحاً', 'An error: it is not hashable'), B('يعمل ويحذف الكائنات المكررة', 'It works and drops the equal ones'), B('يعمل، لكن المكرر يبقى فيه', 'It works, but the equal ones stay'), B('يدخل الكائن الأول فقط', 'Only the first object goes in')], B('بايثون تلغي `__hash__` إذا كتبت `__eq__` وحدها. اكتبهما معاً، أو استعمل `@dataclass(frozen=True)`.', 'Python takes `__hash__` away if you write `__eq__` alone. Write both, or use `@dataclass(frozen=True)`.'), 'class P:\n    def __init__(self, n): self.n = n\n    def __eq__(self, o): return self.n == o.n\ntry:\n    {P(1)}\nexcept TypeError as e:\n    print("An error: it is not hashable" if "unhashable" in str(e) else e)'),
    Q(B('لماذا تعيد `__add__` القيمة `NotImplemented` مع نوع غريب؟', 'Why does `__add__` return `NotImplemented` for a strange type?'), [B('لترفع بايثون `TypeError` واضحة', 'So Python raises a clear `TypeError`'), B('لتعود الدالة بصفر بدل الخطأ', 'So that the result is zero and no error'), B('لتُكتب الدالة لاحقاً في الفرع', 'So that a child writes the method later'), B('ليُحوَّل النوع الغريب تلقائياً', 'So that the type is converted for you')], B('وقبل ذلك تسأل بايثون النوع الآخر هل يعرف الجمع. وهي قيمة تُعاد، لا خطأ يُرفع.', 'Before that Python asks the other type whether it can add. It is a value that you return, and not an error that you raise.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nfrom dataclasses import dataclass\n@dataclass\nclass P:\n    x: int\n    y: int = 2\nprint(P(1) == P(1, 2), P(1) is P(1))\n```', 'What does this code print?\n\n```\nfrom dataclasses import dataclass\n@dataclass\nclass P:\n    x: int\n    y: int = 2\nprint(P(1) == P(1, 2), P(1) is P(1))\n```'), ['True False'], B('`dataclass` تقارن القيم. و`is` تسأل هل هما كائن واحد.', 'A `dataclass` compares the values. `is` asks whether they are one object.'), {}, 'from dataclasses import dataclass\n@dataclass\nclass P:\n    x: int\n    y: int = 2\nprint(P(1) == P(1, 2), P(1) is P(1))'),
    Q(B('كيف تعطي حقلاً في `dataclass` قائمة فارغة؟', 'How do you give a field of a `dataclass` an empty list?'), [B('`field(default_factory=list)`', '`field(default_factory=list)`'), B('`tags: list = []`', '`tags: list = []`'), B('`tags: list = list`', '`tags: list = list`'), B('`field(default=list())`', '`field(default=list())`')], B('المصنع يصنع قائمة جديدة لكل كائن. والثانية والرابعة ترفضهما بايثون عند تعريف الصنف.', 'The factory makes a new list for each object. Python refuses the second and the fourth when the class is defined.')),
    Q(B('`@dataclass class Line: quantity: int`. ماذا يحدث مع `Line("three")`؟', '`@dataclass class Line: quantity: int`. What happens with `Line("three")`?'), [B('يُقبل: النوع المكتوب لا يُفحص', 'It is accepted: the type is not checked'), B('يُرفض بـ `TypeError` في الحال', 'It is refused at once with a `TypeError`'), B('يُحوَّل النص إلى الرقم 3', 'The text is turned into the number 3'), B('تصير الكمية `None` بصمت', 'The quantity becomes `None` silently')], B('الأنواع كلام للقارئ وللأدوات. الفحص تكتبه أنت في `__post_init__`.', 'The types are words for the reader and for tools. You write the check yourself, in `__post_init__`.'), 'from dataclasses import dataclass\n@dataclass\nclass Line:\n    quantity: int\nprint("It is accepted: the type is not checked" if Line("three").quantity == "three" else "no")'),
    T(B('أي دالة تعمل بعد `__init__` التي تكتبها `dataclass`، وفيها تفحص القيم؟', 'Which method runs after the `__init__` that a `dataclass` writes, and is where you check the values?'), ['__post_init__', '__post_init__()', 'post_init'], B('وبـ `from_dict` تمر البيانات القادمة من ملف بالفحص نفسه.', 'With `from_dict` the data that comes from a file goes through the same check.')),
    Q(B('`Money` مجمدة (`frozen=True`). كيف «تغير» المبلغ؟', '`Money` is frozen (`frozen=True`). How do you “change” the amount?'), [B('تصنع كائناً جديداً', 'You make a new object'), B('تكتب `m.amount = 5`', 'You write `m.amount = 5`'), B('تحذف الكائن أولاً', 'You delete the object first'), B('تكتب لها `setter`', 'You write a `setter` for it')], B('`replace(m, amount=...)` أو ناتج `m + other`. كالنصوص: لا تتغير، بل يُصنع غيرها.', '`replace(m, amount=...)`, or the result of `m + other`. It is like texts: they do not change, and a new one is made.')),
    Q(B('ما فائدة `StrEnum` بدل النص `"paid"`؟', 'What is the use of a `StrEnum` in place of the text `"paid"`?'), [B('خطأ الكتابة يظهر في الحال', 'A spelling mistake shows at once'), B('يأخذ مساحة أقل في الملف', 'It takes less room in the file'), B('تترجم الحالة إلى العربية', 'It translates the status'), B('تمنع تغيير حالة الطلب', 'It stops the status from changing')], B('`Status.PIAD` خطأ واضح، و`"piad"` نص مقبول يفشل بعد أيام.', '`Status.PIAD` is a clear error, and `"piad"` is an accepted text that fails days later.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nfrom enum import StrEnum\nclass S(StrEnum):\n    NEW = "new"\nprint(S("new") is S.NEW, S.NEW == "new")\n```', 'What does this code print?\n\n```\nfrom enum import StrEnum\nclass S(StrEnum):\n    NEW = "new"\nprint(S("new") is S.NEW, S.NEW == "new")\n```'), ['True True'], B('كل حالة كائن واحد لا يتكرر، وهي نص في الوقت نفسه، فتُحفظ في JSON بلا تحويل.', 'Each status is one object that does not repeat, and it is a text too, so it goes into JSON with no conversion.'), {}, 'from enum import StrEnum\nclass S(StrEnum):\n    NEW = "new"\nprint(S("new") is S.NEW, S.NEW == "new")'),
    Q(B('أين تكتب «لا شحن قبل الدفع»؟', 'Where do you write “no shipping before paying”?'), [B('في قاموس الانتقالات', 'In the dictionary of allowed moves'), B('في زر الشحن على الشاشة فقط', 'Only in the shipping button'), B('في تعليق فوق دالة الشحن', 'In a comment above the shipping method'), B('في `if` داخل كل دالة تشحن', 'In an `if` in each method that ships')], B('مكان واحد تقرأ فيه كل القواعد وتفحصها كلها، ولا طريق حوله.', 'It is one place where you read all of the rules and test them all, with no road around it.')),
    Q(B('كيف تفحص كل الانتقالات بين خمس حالات؟', 'How do you test all of the moves between five statuses?'), [B('حلقتان: كل حالة مع كل حالة', 'Two loops: each with each'), B('فحص الانتقالات المسموحة فقط', 'Test only the moves that are allowed'), B('فحص أول انتقال وآخر انتقال', 'Test the first move and the last one'), B('تجربتها بيدك على الشاشة', 'Try them by hand on the screen')], B('25 زوجاً في ستة أسطر. وأهمها المرفوض، فهو الذي ينساه الناس.', '25 pairs in six lines. The refused ones matter most, as they are what people forget.')),
    Q(B('متى ترث؟', 'When do you inherit?'), [B('حين تصح دائماً جملة «هو نوع من»', 'When “is a kind of” is always true'), B('حين تريد استعمال دالة من صنف آخر', 'When you want a method of another class'), B('حين يكون في الصنفين اسم متشابه', 'When two classes have a name alike'), B('حين يزيد الصنف على مئة سطر', 'When a class is over a hundred lines')], B('لاستعمال دالة من صنف آخر يكفي أن يكون عندك كائن منه.', 'To use a method of another class, it is enough to have an object of it.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nclass A:\n    def __init__(self): self.x = 1\nclass B(A):\n    def __init__(self):\n        super().__init__()\n        self.x += 1\nclass C(B): pass\nprint(C().x)\n```', 'What does this code print?\n\n```\nclass A:\n    def __init__(self): self.x = 1\nclass B(A):\n    def __init__(self):\n        super().__init__()\n        self.x += 1\nclass C(B): pass\nprint(C().x)\n```'), ['2'], B('`C` بلا `__init__`، فتعمل التي في `B`، وهي تنادي التي في `A` أولاً.', '`C` has no `__init__`, so that of `B` runs, and it calls that of `A` first.'), {}, 'class A:\n    def __init__(self): self.x = 1\nclass B(A):\n    def __init__(self):\n        super().__init__()\n        self.x += 1\nclass C(B): pass\nprint(C().x)'),
    Q(B('`class Order(list)` ليحمل أسطره. ما المشكلة؟', '`class Order(list)`, to hold its lines. What is the trouble?'), [B('`order.append("x")` تتخطى كل القواعد', '`order.append("x")` jumps over all the rules'), B('بايثون تمنع الوراثة من الأنواع الجاهزة', 'Python forbids inheriting from its own types'), B('القائمة لا تقبل كائنات من أصنافك', 'A list does not take objects of your classes'), B('لا يمكن أن تمر عليه بحلقة `for`', 'You cannot go over it with a `for` loop')], B('ورثت `sort` و`clear` و`insert` أيضاً. الطلب **عنده** قائمة، وليس قائمة.', 'You inherited `sort`, `clear` and `insert` too. An order **has** a list, and is not one.')),
    Q(B('ما الذي يكسبه الكود من `for n in notifiers: n.send(text)`؟', 'What does the code gain from `for n in notifiers: n.send(text)`?'), [B('نوع جديد لا يغير هذا السطر', 'A new kind does not change this line'), B('الإرسال إلى الجميع في وقت واحد', 'Sending to all at the same time'), B('لا يفشل الإرسال إلى أي منهم', 'Sending never fails for any of them'), B('كل مرسِل يرث من الذي قبله', 'Each one inherits from the one before')], B('بدل `if kind == ...` في ثلاثة أماكن، صنف جديد في ملفه.', 'In place of an `if kind == ...` in three places, there is a new class in its own file.')),
    Q(B('`TypeError: Can\'t instantiate abstract class`. ما المعنى؟', '`TypeError: Can\'t instantiate abstract class`. What does it mean?'), [B('بقيت دالة مجردة لم يكتبها الفرع', 'An abstract method is not written'), B('نسيت أن تمرر معاملاً إلى `__init__`', 'You forgot a parameter for `__init__`'), B('الصنف غير موجود في هذا الملف', 'The class is not in this file'), B('الأصل والفرع لهما الاسم نفسه', 'The parent and child share a name')], B('والرسالة تذكر اسم الدالة الناقصة. اكتبها في الفرع.', 'The message names the missing method. Write it in the child.')),
    T(B('أي مزخرف من `abc` يلزم كل فرع بأن يكتب الدالة؟', 'Which decorator of `abc` makes each child write the method?'), ['@abstractmethod', 'abstractmethod'], B('مع أصل يرث من `ABC`. بلا `ABC` لا أثر له.', 'With a parent that inherits from `ABC`. With no `ABC` it has no effect.')),
    Q(B('ما الذي تكسبه من `OrderDesk(store, notifier, now=...)`؟', 'What do you gain from `OrderDesk(store, notifier, now=...)`?'), [B('فحص بلا ملف ولا شبكة ولا انتظار', 'Tests with no file, network or waiting'), B('لا حاجة إلى فحص الصنف بعد اليوم', 'No need to test the class any more'), B('يحفظ الطلبات في مكانين معاً', 'It saves the orders in two places'), B('يعمل البرنامج بلا دالة `main`', 'The program works with no `main`')], B('القطع نفسها تُبدّل في العمل أيضاً: ملف اليوم، وقاعدة بيانات غداً.', 'The same parts are swapped at work too: a file today, and a database tomorrow.')),
    Q(B('أين تُصنع القطع الحقيقية، مثل `FileStore` و`Webhook`؟', 'Where are the real parts made, such as `FileStore` and `Webhook`?'), [B('في `main` وحدها', 'Only in `main`'), B('في `__init__` كل صنف', 'In the `__init__` of each class'), B('في أول كل ملف', 'At the top of each file'), B('في الفحوص', 'In the tests')], B('مكان واحد يعرف الأسماء والمفاتيح. وبقية الكود لا يعرف إلا الاتفاق.', 'One place knows the names and the keys. The rest of the code knows only the agreement.')),
    Q(B('`Retry(Printer())` فيها `send` مثل `Printer`. لماذا هذا مفيد؟', '`Retry(Printer())` has a `send` like a `Printer`. Why is this useful?'), [B('تأخذ مكانه بلا تغيير', 'It can take its place unseen'), B('ترث منه كل دواله وصفاته', 'It inherits all of its methods'), B('تعمل أسرع من الأصل', 'It works faster than the original'), B('تمنع الأخطاء من الظهور', 'It stops errors from showing')], B('غلاف له الاتفاق نفسه، يضيف فكرة واحدة، ويُركب فوق أي مرسِل.', 'It is a wrapper with the same agreement: it adds one idea, and goes over any sender.')),
    Q(B('خمس دوال تأخذ كلها `(session, base_url, token, ...)`. ما الذي تقوله لك؟', 'Five functions all take `(session, base_url, token, ...)`. What do they tell you?'), [B('هنا صنف مختبئ: عميل لهذا API', 'There is a hidden class: a client'), B('اجعل الثلاثة متغيرات عامة في الملف', 'Make the three into global variables'), B('ادمج الدوال الخمس في دالة واحدة', 'Merge the five into one function'), B('لا شيء، هذا هو الشكل الأفضل دائماً', 'Nothing: this is always the best shape')], B('ما يتكرر يصير صفات، وتبقى المعاملات التي تختلف.', 'What repeats becomes attributes, and the parameters that differ stay.')),
    Q(B('صنف فيه `__init__` ودالة واحدة `run`، ولا يُستعمل إلا `Job(x).run()`. ما الأفضل؟', 'A class has an `__init__` and one method `run`, and is only used as `Job(x).run()`. What is better?'), [B('دالة `run_job(x)`', 'A function `run_job(x)`'), B('إضافة دوال أخرى إليه', 'Adding more methods to it'), B('جعله صنفاً مجرداً', 'Making it an abstract class'), B('تحويله إلى `StrEnum`', 'Turning it into a `StrEnum`')], B('لا حالة تعيش بين النداءات. الدالة أقصر وأوضح.', 'No state lives between the calls. The function is shorter and clearer.')),
    T(B('`Order.from_json(text)` صانع. ما اسم معامله الأول باتفاق الناس؟', '`Order.from_json(text)` is a maker. What do people call its first parameter?'), ['cls', '`cls`'], B('هو الصنف نفسه. وبه يصنع الفرع كائناً من نوعه.', 'It is the class itself. With it a child makes an object of its own kind.')),
    Q(B('`requests.HTTPError` تخرج من عميلك إلى كل البرنامج. ما الأفضل؟', '`requests.HTTPError` comes out of your client into the whole program. What is better?'), [B('خطأ باسمك، مثل `NotFound`', 'Your own error, like `NotFound`'), B('إعادة `None` عند كل خطأ', 'Returning `None` for every error'), B('طباعة الخطأ ثم المتابعة', 'Printing the error and going on'), B('`except:` في كل من يناديه', 'An `except:` in each caller')], B('فلا يعرف بقية البرنامج أنك تستعمل `requests`، وتستطيع تغييرها.', 'So the rest of the program does not know that you use `requests`, and you can change it.')),
    Q(B('متى تعمل `__exit__`؟', 'When does `__exit__` run?'), [B('دائماً عند الخروج، بخطأ أو بدونه', 'Always, with an error or without'), B('فقط إذا انتهى ما في الداخل بنجاح', 'Only if the inside ended with success'), B('فقط إذا وقع خطأ في الداخل', 'Only if there was an error inside'), B('عندما ينتهي البرنامج كله', 'When the whole program ends')], B('ومعاملها الأول `None` إذا لم يقع خطأ. بهذا تفرق بين الحالتين.', 'Its first parameter is `None` when there was no error. This is how you tell the two apart.')),
    Q(B('لماذا الحفظ قبل الإرسال؟', 'Why save before you send?'), [B('لئلا يقرأ الناس عن طلب لم يُحفظ', 'So nobody reads of an unsaved order'), B('لأن الملف أسرع من الشبكة دائماً', 'Because a file is always faster than the network'), B('لأن الرسالة تحتاج إلى رقم الملف', 'Because the message needs the file number'), B('لا فرق بين الترتيبين في الحقيقة', 'There is no real difference in the order')], B('والرسالة التي فشلت تبقى مكتوبة وتخرج لاحقاً. أما طلب ضائع فلا يعود.', 'A message that failed stays written down and goes out later. A lost order does not come back.')),
    Q(B('رسالة قد تصل مرتين، أو قد تضيع. أيهما تختار للطلبات؟', 'A message may come twice, or may be lost. Which do you choose for orders?'), [B('مرتين: التكرار أهون من الضياع', 'Twice: a repeat is better than a loss'), B('الضياع: الناس يكرهون التكرار', 'A loss: people dislike repeats'), B('لا يهم، فالطلب محفوظ عندنا', 'It does not matter: we have the order'), B('نمنع الاثنين دائماً بلا ثمن', 'We always stop both, at no cost')], B('ومع رقم الطلب في الرسالة، يعرف من يستقبلها أنها مكررة. درسته في n8n أيضاً.', 'With the number of the order in the message, whoever gets it knows that it is a repeat. You saw this in n8n too.')),
    Q(B('لماذا `Decimal("0.15")` لا `Decimal(0.15)`؟', 'Why `Decimal("0.15")` and not `Decimal(0.15)`?'), [B('الثانية ليست 0.15 تماماً', 'The second is not exactly 0.15'), B('الثانية ترفع `TypeError`', 'The second raises a `TypeError`'), B('الأولى أسرع في الحساب', 'The first is faster to count with'), B('الثانية تقرب إلى 0.2', 'The second rounds to 0.2')], B('`Decimal(0.15)` تساوي 0.1499999999999999944... فأعطها نصاً دائماً.', '`Decimal(0.15)` is 0.1499999999999999944... So always give it a text.'), 'from decimal import Decimal\nprint("The second is not exactly 0.15" if Decimal(0.15) != Decimal("0.15") else "same")'),
    O(B('رتّب بناء نظام الطلبات.', 'Put the building of the order system in order.'), [B('`Money` و`Line` مع فحوصهما', '`Money` and `Line` with their tests'), B('`Status` و`Order` مع فحوصهما', '`Status` and `Order` with their tests'), B('المخزن في الذاكرة، والمرسِل الوهمي', 'The store in memory and the fake sender'), B('`OrderDesk` يقود القطع', '`OrderDesk`, which leads the parts'), B('الملف والشبكة في `main`', 'The file and the network, in `main`')], B('من الداخل إلى الخارج: القواعد أولاً، والأبواب آخراً.', 'From the inside to the outside: the rules first, and the doors last.')),
    O(B('رتّب ما تعمله `OrderDesk.step` عند الدفع.', 'Put in order what `OrderDesk.step` does when an order is paid.'), [B('تجد الطلب أو ترفض', 'It finds the order, or refuses'), B('تسأل القواعد: هل يصح الانتقال؟', 'It asks the rules: is the move allowed?'), B('تغير الحالة وتكتب في التاريخ', 'It changes the status and the history'), B('تحفظ الطلب والرسالة معاً', 'It saves the order and the message together'), B('ترسل، ثم تحذف ما أُرسل', 'It sends, and then removes what was sent')], B('لو توقف البرنامج في أي خطوة، فالملف صحيح ولا تضيع رسالة.', 'If the program stops at any step, the file is right and no message is lost.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nclass Base:\n    def run(self): return self.step() * 2\n    def step(self): return 1\nclass Child(Base):\n    def step(self): return super().step() + 4\nprint(Child().run())\n```', 'What does this code print?\n\n```\nclass Base:\n    def run(self): return self.step() * 2\n    def step(self): return 1\nclass Child(Base):\n    def step(self): return super().step() + 4\nprint(Child().run())\n```'), ['10'], B('`run` من الأصل تنادي `step` الفرع: (1 + 4) × 2.', '`run` of the parent calls the `step` of the child: (1 + 4) × 2.'), {}, 'class Base:\n    def run(self): return self.step() * 2\n    def step(self): return 1\nclass Child(Base):\n    def step(self): return super().step() + 4\nprint(Child().run())')
  ]
};
