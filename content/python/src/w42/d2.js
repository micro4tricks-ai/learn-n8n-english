// Python week 42, day 2 — patterns: first ask what varies. A function in a dictionary, a table that fills itself, states as data, a fact that others hear, and a wish that waits for a yes.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; the templates with pytest 9.0.2.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الأنماط: ما الذي يتغير؟', 'Patterns: what varies?'),
  goal: B('تختار أصغر أداة تفصل ما يتغير عما يبقى: دالة في قاموس، وجدول يملأ نفسه، وحالات تستطيع أن تفحصها كلها، وحدث يسمعه من يشاء، ورغبة تنتظر الموافقة. وتعرف أي الأنماط القديمة صار سطراً في Python.',
        'You choose the smallest tool that keeps apart what varies and what stays: a function in a dictionary, a table that fills itself, states that you can check completely, an event that is heard by whoever wants, and a wish that waits for a yes. And you know which of the old patterns are a line in Python.'),
  learn: [
    L(B('ما الذي يتغير؟', 'What varies?'),
      B('في 1994 كتب أربعة مبرمجين كتاباً فيه 23 نمطاً، أي حلولاً لها أسماء لمشاكل تتكرر. الأسماء ما زالت مفيدة، فكلمة واحدة تغني عن شرح طويل. لكن الكتاب كُتب للغات لا تستطيع أن تمرّر فيها دالة كأنها قيمة. في Python نصف هذه الأنماط سطر واحد.\n\nفلا تسأل: «أي نمط أستعمل هنا؟». اسأل: **ما الذي يتغير، وما الذي يبقى؟** ثم خذ أصغر أداة تفصل بينهما.\n\nفي المثال يتغير الخصم، ويبقى الباقي: لا أقل من صفر، ثم الضريبة. في الكتاب اسم هذا **strategy**: صنف مجرد، وثلاثة أصناف تحته. وفي Python: دالة في قاموس. الاثنان في المثال، والأجوبة نفسها. والجميل في الدوال أن قاعدة من قواعد سطر واحد: «الأفضل للعميل» هي `max` على الباقي.\n\n| ما في الكتاب | في Python |\n|---|---|\n| strategy: طريقة تختارها وقت التشغيل | دالة، أو قاموس من الدوال |\n| builder: كائن له عشرة خيارات | معطيات بالاسم لها قيم معتادة، أو `dataclass` |\n| singleton: نسخة واحدة للجميع | الملف نفسه يُحمّل مرة. والأفضل: اصنعها مرة ومرّرها |\n| iterator: امشِ على شيء دون أن تعرف ما في داخله | `yield` |\n| template method: خطوات ثابتة وفيها فراغ | معطى هو دالة |\n| decorator: شيء يضيف إلى شيء | `@` من الأسبوع 25، أو كائن يلف كائناً |\n\n**ومتى تحتاج إلى صنف فعلاً؟** حين يحتاج ما يتغير إلى **أكثر من فعل واحد** أو إلى ذاكرة: شركة توصيل تحجز وتلغي وتتتبع. هذا موضوع الغد.\n\n**والقاعدة التي توفر أكثر من كل الأنماط: أضف النمط عند الاختلاف الثاني الحقيقي، لا عند الأول الذي تتخيله.** خصم واحد: سطر `if`. ثلاثة خصومات: قاموس. وما لم يأت بعد لا تعرف شكله.',
        'In 1994 four programmers wrote a book with 23 patterns, which are solutions with a name for problems that come again. The names are still useful, as one word saves a long explanation. But the book was written for languages in which you cannot hand over a function as a value. In Python half of these patterns are a single line.\n\nSo do not ask: “which pattern do I use here?”. Ask: **what varies, and what stays the same?** Then take the smallest tool that keeps the two apart.\n\nIn the example the discount varies, and the rest stays: never below zero, and then the VAT. In the book this is named **strategy**: an abstract class, and three classes below it. In Python it is a function in a dictionary. Both are in the example, with the same answers. And the nice thing about functions is that a rule made of rules is one line: “the best for the customer” is a `max` over the others.\n\n| What is in the book | In Python |\n|---|---|\n| strategy: a way that you choose while the program runs | a function, or a dictionary of functions |\n| builder: an object with ten options | arguments by name with default values, or a `dataclass` |\n| singleton: one copy for everybody | the file itself is loaded once. Better: make it once, and hand it over |\n| iterator: walk through a thing without knowing its inside | `yield` |\n| template method: fixed steps with a gap in them | an argument that is a function |\n| decorator: a thing that adds to another thing | `@` of week 25, or an object that wraps an object |\n\n**And when do you really need a class?** When the thing that varies needs **more than one action**, or a memory: a delivery company books, cancels and tracks. This is the subject of tomorrow.\n\n**And the rule that saves more than all patterns: add a pattern at the second real difference, and not at the first one that you imagine.** One discount: an `if`. Three discounts: a dictionary. And what has not come yet has a shape that you do not know.'),
      `from abc import ABC, abstractmethod


class Discount(ABC):                                           # as the book of 1994 has it, for languages in which a function cannot be handed over
    @abstractmethod
    def off(self, order): ...


class Nothing(Discount):
    def off(self, order): return 0


class Percent(Discount):
    def __init__(self, percent): self.percent = percent
    def off(self, order): return order["total"] * self.percent // 100


class ThirdMugFree(Discount):
    def off(self, order): return order["mugs"] // 3 * 2900


with_classes = {"none": Nothing(), "national day": Percent(10), "mugs": ThirdMugFree()}


def nothing(order): return 0                                   # the same in Python


def percent(percent):
    return lambda order: order["total"] * percent // 100


def third_mug_free(order): return order["mugs"] // 3 * 2900


discounts = {"none": nothing, "national day": percent(10), "mugs": third_mug_free}


def to_pay(order, off):                                        # what stays the same: the order of the steps, the limits, the VAT
    left = max(0, order["total"] - off(order))
    return left + left * 15 // 100


for order in ({"total": 30_000, "mugs": 2}, {"total": 30_000, "mugs": 7}):        # in halalas
    for name in discounts:
        one, two = to_pay(order, with_classes[name].off), to_pay(order, discounts[name])
        print(f"{order['mugs']} mugs, {name:13} {one / 100:>7} {two / 100:>7}")
best = lambda order: max(off(order) for off in discounts.values())                # and a rule made of rules
print("the best for the customer:", to_pay({"total": 30_000, "mugs": 7}, best) / 100)`,
      B('كتب سامي «نظام خصومات» بسبعة أصناف ومصنع وملف إعدادات، لأن «هدى ستطلب المزيد بالتأكيد». بعد سنة هناك خصم واحد. ومن يريد أن يعرف لماذا 10% يفتح سبعة ملفات.', 'Sami wrote a “discount system” with seven classes, a factory and a settings file, as “Huda will surely ask for more”. A year later there is one discount. And whoever wants to know why it is 10% opens seven files.'), { run: 1 }),
    L(B('جدول يملأ نفسه', 'A table that fills itself'),
      B('عندك عشرون تقريراً. كل تقرير جديد يعني دالة جديدة، **ثم** سطراً في القاموس، في ملف آخر. ويُنسى السطر الثاني.\n\nالـ **registry** جدول تسجّل فيه الدالة نفسها بنفسها، بـ decorator فوقها:\n\n```\n@report("sales")\ndef sales(orders): ...\n```\n\nفتصير إضافة تقرير ملفاً جديداً، ولا يُلمس القديم أبداً. والدالة `run` لا تتغير مهما زادت التقارير. لهذا المعنى جملة مشهورة: الكود **مفتوح للإضافة، ومغلق أمام التغيير**. وقد رأيته كثيراً: `@app.get` في FastAPI و`@pytest.fixture` و`@server.tool` جداول تملأ نفسها.\n\n**وثلاثة أشياء تجعلها آمنة:**\n\n1. **اسم مكرر خطأ.** القاموس العادي يأخذ الأخير بصمت، فيختفي تقرير المبيعات لأن أحداً نسخ ملفاً ونسي أن يغيّر الاسم.\n2. **اسم غير موجود: قل ما الموجود.** «لا يوجد `gifts`. الموجود: `late`، `sales`». رسالة توفر على من بعدك فتح الكود.\n3. **الاسم من الخارج يبحث في الجدول فقط.** لا تكتب أبداً `globals()[name]` أو `getattr(module, name)` مع نص جاء من مستخدم، فقد يطلب دالة لم تقصد أن تفتحها.\n\n**والفخ الذي يقع فيه الجميع:** الـ decorator يعمل حين **يُستورد** الملف. إذا كتبت `reports/late.py` ولم يستورده أحد، فالتقرير غير موجود، بلا خطأ. الحل سطر واضح في مكان واحد: `from reports import sales, late`. ويشكو ruff من استيراد لا يُستعمل، فاكتب بجانبه السبب.\n\n**ومتى يكفي قاموس عادي؟** حين تتسع القائمة كلها لشاشة واحدة. قاموس مكتوب باليد تقرؤه مرة فتعرف كل ما فيه. والجدول الذي يملأ نفسه يجب أن تبحث عنه.',
        'You have twenty reports. Each new one means a new function, **and then** a line in the dictionary, in another file. The second line gets forgotten.\n\nA **registry** is a table into which a function enters itself, with a decorator on top of it:\n\n```\n@report("sales")\ndef sales(orders): ...\n```\n\nNow a new report is a new file, and the old ones are never touched. The function `run` does not change, however many reports there are. There is a famous sentence for this: the code is **open for additions, and closed for changes**. And you have seen it often: `@app.get` in FastAPI, `@pytest.fixture` and `@server.tool` are tables that fill themselves.\n\n**And three things make it safe:**\n\n1. **The same name twice is an error.** A plain dictionary takes the last one in silence, and the report of the sales is gone because somebody has copied a file and forgot to change the name.\n2. **For a name that is not there, say what is there.** “There is no `gifts`. There are: `late`, `sales`”. This saves the next one from opening the code.\n3. **A name from outside only looks into the table.** Never write `globals()[name]` or `getattr(module, name)` with a text that came from a user, who may ask for a function that you did not mean to open.\n\n**And the trap into which everybody falls:** the decorator works when the file is **imported**. If you write `reports/late.py` and nobody imports it, the report does not exist, and there is no error. The remedy is a clear line at a single place: `from reports import sales, late`. Ruff complains about an import that is not used, so write the reason next to it.\n\n**And when is a plain dictionary enough?** When the whole list fits on one screen. You read a dictionary that is written by hand once, and know all that is in it. A table that fills itself has to be searched for.'),
      `REPORTS = {}


def report(name):
    """Writes the function into the table. It stays as it is."""
    def enter(function):
        if name in REPORTS:
            raise ValueError(f"there are two reports with the name {name!r}: {REPORTS[name].__name__} and {function.__name__}")
        REPORTS[name] = function
        return function
    return enter


@report("sales")
def sales(orders):
    return sum(order["total"] for order in orders)


@report("late")
def late(orders):
    return sum(order["days"] > 3 for order in orders)


def run(name, orders):                                         # this is never changed again, however many reports there are
    if name not in REPORTS:
        raise ValueError(f"there is no report {name!r}. There are: {', '.join(sorted(REPORTS))}")
    return REPORTS[name](orders)


orders = [{"total": 120, "days": 1}, {"total": 80, "days": 5}]
print(run("sales", orders), run("late", orders))
for name in ("gifts", "sales"):
    try:
        print(run(name, orders)) if name == "gifts" else report(name)(lambda orders: 0)
    except ValueError as error:
        print("ValueError:", error)`,
      B('أضاف عمر تقرير «المرتجعات» في ملف جديد، ونجح على جهازه. وعلى الخادم: «لا يوجد تقرير بهذا الاسم». على جهازه كان اختبار يستورد الملف، وعلى الخادم لا أحد.', 'Omar added the report “returns” in a new file, and it worked. On the server: “there is no report with this name”. On Omar\'s computer a test had imported the file, and on the server nobody did.'), { run: 1 }),
    L(B('الحالات جدول، لا شروط', 'States are a table, and not conditions'),
      B('طلب في المتجر: جديد، ثم مدفوع، ثم معبّأ، ثم مرسل، ثم وصل. وقد يُلغى. في الأسبوع 17 تعلمت أن تمنع انتقالاً خاطئاً. الآن انظر إلى ما يحدث حين تُكتب القواعد شروطاً، شرطاً بعد شرط، في سنة.\n\nفي المثال ست حالات وخمسة أحداث، أي **30 زوجاً**. المسموح منها 7. والشروط تبدو معقولة، لكنها تسمح بتسعة أخرى: طلب جديد يُعبّأ قبل الدفع، وطلب مدفوع «يصل» دون أن يُرسل. لا يرى أحد هذا وهو يقرأ، لأن الشرط يقول ما فكّر فيه كاتبه، **ولا يقول ما لم يفكّر فيه**.\n\nفاكتبها جدولاً، مفتاحه `(الحالة، الحدث)` وقيمته الحالة التالية. وما ليس في الجدول ممنوع. والآن القواعد **بيانات**، وهذا يغيّر كل شيء:\n\n- برنامج يمر على الأزواج الثلاثين كلها في اختبار واحد.\n- برنامج يبحث عن الثقوب: حالة لا يصل إليها شيء، وحالة لا تصل إلى نهاية أبداً.\n- برنامج يرسمها. وهدى تقرأ الرسم، وتقول: «ولماذا لا أستطيع أن ألغي طلباً مرسلاً؟»\n\nالقالب `states.py` يفعل الثلاثة، ويرفض أن يبدأ إذا كان في الجدول ثقب.\n\n**وأين يذهب العمل الذي مع الانتقال؟** إرسال رسالة مثلاً. ليس في الجدول. الجدول يجيب عن سؤال واحد: هل يجوز، وإلى أين؟ وبعد الجواب يعمل الكود الذي سأل. هكذا تختبر القرار بلا بريد ولا قاعدة بيانات.\n\n**وقيد يخص حقيقة أخرى لا يدخل في الجدول أيضاً.** «الإلغاء قبل الساعة السادسة فقط» شرط على الساعة. اكتبه بجانب الجدول. ولا تصنع حالة اسمها `paid_before_six`، وإلا صارت الحالات ستين.\n\nومتى تكفي الشروط؟ حالتان أو ثلاث. والعلامة التي تقول «حان وقت الجدول»: حين تكتب `and state != ...` للمرة الثالثة.',
        'An order in the shop is new, then paid, packed, sent and delivered. And it can be cancelled. In week 17 you learned to forbid a wrong step. Now look at what happens when the rules are written as conditions, one after the other, over a year.\n\nThe example has six states and five events, so **30 pairs**. 7 of them are allowed. The conditions look reasonable, but they let nine others through: a new order is packed before it is paid, and a paid one “arrives” without having been sent. Nobody sees this while reading, as a condition says what its author has thought of, **and not what its author has not thought of**.\n\nSo write it as a table, with `(state, event)` as the key, and the next state as the value. What is not in the table is forbidden. Now the rules are **data**, and this changes everything:\n\n- a program walks through all thirty pairs in a single test.\n- a program looks for holes: a state to which nothing leads, and a state that never comes to an end.\n- a program draws it. And Huda reads the drawing, and says: “and why can I not cancel an order that is on its way?”\n\nThe template `states.py` does all three, and refuses to start if there is a hole in the table.\n\n**And where does the work go that comes with a step?** To send a message, for example. Not into the table. The table answers one question: is it allowed, and where does it lead? After the answer the code that has asked does its work. So you can test the decision without a mail and without a database.\n\n**And a limit that is about another fact does not belong into it either.** “Cancel only before six o\'clock” is a condition on the clock. Write it next to the table. And do not make a state named `paid_before_six`, or there will be sixty of them.\n\nWhen are conditions enough? With two or three states. And the sign that says “it is time for a table” is that you write `and state != ...` for the third time.'),
      `STATES = ["new", "paid", "packed", "sent", "delivered", "cancelled"]
EVENTS = ["pay", "pack", "send", "arrive", "cancel"]


def with_ifs(state, event):
    if event == "pay" and state == "new":
        return "paid"
    elif event == "pack":
        return "packed"                                        # forgotten: only if it is paid
    elif event == "send" and state == "packed":
        return "sent"
    elif event == "arrive":
        return "delivered"                                     # forgotten: only if it was sent
    elif event == "cancel" and state != "sent":
        return "cancelled"                                     # forgotten: delivered
    return state


TABLE = {("new", "pay"): "paid", ("paid", "pack"): "packed", ("packed", "send"): "sent", ("sent", "arrive"): "delivered",
         ("new", "cancel"): "cancelled", ("paid", "cancel"): "cancelled", ("packed", "cancel"): "cancelled"}


def after(state, event):
    try:
        return TABLE[state, event]
    except KeyError:
        raise ValueError(f"an order that is {state} cannot take {event!r}") from None


wrong = [(state, event, with_ifs(state, event)) for state in STATES for event in EVENTS if with_ifs(state, event) != TABLE.get((state, event), state)]
print(f"{len(STATES) * len(EVENTS)} pairs, {len(TABLE)} are allowed. The ifs let {len(wrong)} through that are not:")
for state, event, then in wrong[:4]:
    print(f"   {state} + {event} -> {then}")

print("\\n" + " " * 11 + "".join(f"{event:>11}" for event in EVENTS))                # the table is data, so a program can draw it, and Huda can read it
for state in STATES:
    print(f"{state:11}" + "".join(f"{TABLE.get((state, event), '-'):>11}" for event in EVENTS))`,
      B('طلب «وصل» وهو لم يُرسل: ضغط السائق على الطلب الخطأ. أرسل النظام طلب تقييم إلى العميل، وأغلق الطلب. والطرد على الرف. بعد أسبوعين وجدته نور.', 'An order “arrived” that had not been sent: the driver had pressed on the wrong one. The system asked the customer for a rating, and closed the order. The parcel stood on the shelf. Noor found it two weeks later.'), { run: 1 }),
    L(B('حقيقة حدثت، ومن أراد سمعها', 'A fact has happened, and whoever wants may hear it'),
      B('دفع عميل. فترسل الدالة `pay` رسالة شكر. ثم أضيف سطر للنقاط، ثم سطر للمستودع، ثم سطر لـ Slack. صارت دالة الدفع تعرف ثمانية أشياء لا علاقة لها بالدفع. وإذا سقط برنامج النقاط، لم يستطع أحد أن يدفع.\n\nالحل اسمه **observer**: الدفع يقول «دُفع الطلب A-1»، ولا يعرف من يسمع. ومن يهمه الأمر يسجّل نفسه. في المثال خمسة أسطر.\n\nانظر إلى ما حدث حين سقط برنامج النقاط: وصلت رسالة الشكر، وبدأت التعبئة، **وكُتب الخطأ في مكان يراه أحد**. هذا السطر الأخير هو الفرق بين العزل والإخفاء.\n\n**لكن ليس كل شيء حدثاً.** في المثال نفسه سؤال المخزون استدعاء مباشر. والقاعدة:\n\n| | استدعاء مباشر | حدث |\n|---|---|---|\n| تحتاج إلى الجواب لتكمل | نعم | لا |\n| إذا فشل، يجب أن يفشل الكل | نعم | لا |\n| الاسم | أمر: `take_from_stock` | ماضٍ: `paid` |\n| تريد أن تعرف من يعمل بعده | اضغط على الاسم في المحرر | يجب أن تبحث |\n\nالسطر الأخير هو الثمن. مع عشرين مستمعاً لا يرى أحد في مكان واحد ماذا يحدث بعد الدفع. فضع كل أسطر `bus.on(...)` في ملف واحد، ولا تجعل مستمعاً يطلق حدثاً يسمعه مستمع يطلق حدثاً.\n\n**وثلاثة أشياء تُنسى:**\n\n1. **الحدث بعد الحفظ، لا قبله.** إذا قلت «دُفع» ثم فشل الحفظ، فقد شكرت عميلاً على شيء لم يحدث. يأتي هذا في اليوم الرابع.\n2. **الحدث حقائق صغيرة:** رقم الطلب والعميل، لا كائن الطلب كله، وإلا غيّره مستمع تحت يد الآخر.\n3. هذا الناقل يعيش في الذاكرة. إذا انقطعت الكهرباء بعد الأول، لم يسمع الثاني أبداً. لما لا يجوز أن يضيع عندك صندوق الصادر من الأسبوع 36.',
        'A customer has paid. So the function `pay` sends a thank-you. Then a line is added for the points, one for the storehouse, and one for Slack. Now the function for paying knows eight things that have nothing to do with paying. And when the program for the points is down, nobody can pay.\n\nThe remedy is named **observer**: the payment says “order A-1 is paid”, and does not know who listens. Whoever cares signs up. In the example this takes five lines.\n\nLook at what happened when the program for the points fell: the thank-you arrived, the packing began, **and the error was written down where somebody sees it**. This last part is the difference between keeping things apart and hiding them.\n\n**But not everything is an event.** In the same example the question about the stock is a direct call. The rule is:\n\n| | A direct call | An event |\n|---|---|---|\n| you need the answer to go on | yes | no |\n| if it fails, all of it has to fail | yes | no |\n| its name | an order: `take_from_stock` | the past: `paid` |\n| you want to know who works after it | click on the name in the editor | you have to search |\n\nThe last line is the price. With twenty listeners nobody sees at one place what happens after a payment. So put all lines with `bus.on(...)` into one file, and do not let a listener tell an event that is heard by a listener that tells an event.\n\n**And three things get forgotten:**\n\n1. **The event comes after the saving, and not before it.** If you say “paid”, and then the saving fails, you have thanked a customer for something that did not happen. This comes on day 4.\n2. **An event is made of small facts:** the number of the order and the customer, and not the whole object, or one listener changes it for the next one.\n3. This bus lives in the memory. If the power fails after the first listener, the second one never hears it. For what must not get lost you have the outbox of week 36.'),
      `class Bus:
    """Who wants to know? The one who tells it does not know who listens."""

    def __init__(self):
        self.listeners, self.failed = {}, []

    def on(self, event, listener):
        self.listeners.setdefault(event, []).append(listener)

    def tell(self, event, **facts):
        for listener in self.listeners.get(event, []):
            try:
                listener(**facts)
            except Exception as error:                         # one who falls does not take the others along, and nobody forgets it
                self.failed.append((event, listener.__name__, repr(error)))


def pay(order, bus, stock):
    if stock[order["product"]] < 1:                            # a question whose answer we need: a direct call, and no event
        return "sold out"
    stock[order["product"]] -= 1
    order["paid"] = True
    bus.tell("paid", number=order["number"], customer=order["customer"])          # a fact that is over: whoever wants may listen
    return "paid"


said = []
def thank(number, customer): said.append(f"thank you, {customer}")
def points(number, customer): raise ConnectionError("the program for the points is down")
def pack(number, customer): said.append(f"pack {number}")


bus = Bus()
for listener in (thank, points, pack):
    bus.on("paid", listener)
stock = {"mug": 1}
for number, customer in (("A-1", "Reem"), ("A-2", "Fahad")):
    print(number, pay({"number": number, "customer": customer, "product": "mug"}, bus, stock))
print(said)
print("for the one who looks after it:", bus.failed)`,
      B('وضع عمر `except Exception: pass` في الناقل، «كي لا يوقف مستمع غيره». توقف الخصم من المخزون في يوم الأحد، ولم يعرف أحد حتى الخميس. كل شيء كان يبدو سليماً.', 'Omar put `except Exception: pass` into the bus, “so that no listener stops another one”. On a Sunday the stock was no longer counted down, and nobody knew until Thursday. Everything had looked fine.'), { run: 1 }),
    L(B('رغبة تستطيع أن تنتظر', 'A wish that can wait'),
      B('أراد سامي أن يجعل سعر القهوة 65.00، وكتب 6.50. هل تمنعه؟ لا، فقد يكون قاصداً. اجعلها **تنتظر حتى تقول هدى نعم**.\n\nلكن كيف ينتظر استدعاء دالة؟ `set_price("coffee", 650)` يعمل الآن أو لا يعمل أبداً. لهذا تجعل الرغبة **شيئاً**: `SetPrice(product="coffee", halalas=650, who="Sami")`. لم يحدث شيء بعد، وعندك الآن ما تمسكه بيدك. هذا النمط اسمه **command**.\n\nوما دامت شيئاً، فانظر ما تستطيع أن تفعله بها:\n\n| تريد | تفعل |\n|---|---|\n| أن تنتظر موافقة | احفظها JSON في قاعدة البيانات |\n| أن تعود عنها | تعطيك عند التنفيذ رغبة عكسها |\n| أن تعرف من فعل ماذا | احفظها بعد التنفيذ أيضاً |\n| أن تعيدها بعد انقطاع | هي في الطابور (الأسبوع 35) |\n| أن يقترحها نموذج ذكاء اصطناعي، ويقررها إنسان | النموذج يكتب الرغبة، ولا ينفذها |\n\nالسطر الأخير هو السبب في أن هذا النمط القديم أهم اليوم من أي وقت. استدعاء الأداة في الأسابيع 23 و38 و40 هو هذا بالضبط: اسم وحقائق، وكودك يقرر.\n\n**وما الذي يُحفظ؟ الحقائق، لا الدالة.** `{"kind": "set price", "product": "coffee", "halalas": 650}`. وعند التنفيذ تبحث عن الاسم في جدول (الدرس الثاني). ولا تستعمل `pickle`، فهو ينفذ ما يقرأ.\n\n**والعودة ليست دائماً ممكنة.** السعر يعود. والبريد لا يعود. ولا تحسب القيمة القديمة عند العودة، بل احفظها عند التنفيذ: بينهما قد يكون غيرك غيّرها. ولهذا أيضاً: إذا لم تعد القيمة كما تركتها أنت، فلا تكتب فوقها، بل اسأل.\n\nالقالب `approvals.py` يفعل هذا كله مع SQLite: من طلب لا يوافق لنفسه، والموافقة مرتين لا تعني العمل مرتين، ورغبة عمرها ثلاثة أيام تُطلب من جديد.\n\n**ومتى لا تحتاج إليه؟** إذا لم تنتظر ولم تعد ولم تُسجّل، فاستدعِ الدالة.',
        'Sami wanted to set the price of the coffee to 65.00, and wrote 6.50. Do you forbid it? No, as it may be meant like this. Let it **wait until Huda says yes**.\n\nBut how can a function call wait? `set_price("coffee", 650)` works now, or never. So you make the wish **a thing**: `SetPrice(product="coffee", halalas=650, who="Sami")`. Nothing has happened yet, and you have something that you can hold in your hand. This pattern is named **command**.\n\nAnd as it is a thing, look at what you can do with it:\n\n| You want | You do |\n|---|---|\n| to wait for a yes | keep it as JSON in the database |\n| to take it back | when it is done, it gives you a wish for the way back |\n| to know who did what | keep it after it is done as well |\n| to do it again after a power cut | it is in the queue (week 35) |\n| an AI model to propose it, and a person to decide | the model writes the wish, and does not do it |\n\nThe last line is why this old pattern matters more today than ever. A tool call in weeks 23, 38 and 40 is exactly this: a name and facts, and your code decides.\n\n**And what do you keep? The facts, and not the function.** `{"kind": "set price", "product": "coffee", "halalas": 650}`. When it is time, you look the name up in a table (lesson two). And do not use `pickle`, as that runs what it reads.\n\n**And there is not always a way back.** A price comes back. A mail does not. Do not work out the old value when you go back, but keep it when you do it: somebody else may have changed it in between. And for the same reason, if the value is not the one that you have left there, do not write over it, but ask.\n\nThe template `approvals.py` does all of this with SQLite: whoever asks cannot say yes to it, to say yes twice does not do the work twice, and a wish that is three days old has to be asked anew.\n\n**And when do you not need it?** If it does not wait, does not go back and is not written down, call the function.'),
      `import json
from dataclasses import asdict, dataclass

PRICES = {"coffee": 6900, "mug": 2900}


@dataclass(frozen=True)
class SetPrice:
    """What somebody wants to do, as a thing. Nothing has happened yet."""
    product: str
    halalas: int
    who: str

    def do(self, prices):
        before = prices[self.product]
        prices[self.product] = self.halalas
        return SetPrice(self.product, before, self.who)        # the way back is a command as well

    def needs_yes(self, prices):
        return self.halalas < prices[self.product] * 0.8       # more than a fifth cheaper


done, waiting = [], []


def ask(command):
    if command.needs_yes(PRICES):
        waiting.append(json.dumps(asdict(command)))            # it can wait in a file or in a database until tomorrow
        return "waits for Huda"
    done.append((command, command.do(PRICES)))
    return "done"


print(ask(SetPrice("coffee", 6500, "Sami")), PRICES)
print(ask(SetPrice("coffee", 650, "Sami")), PRICES)            # a zero is missing
print("Huda reads:", waiting[0])
command, back = done.pop()
back.do(PRICES)
print("taken back:", PRICES)`,
      B('جعلت سارة الموافقة زراً يفتح صفحة فيها السعر، ويحفظ ما في الصفحة. فتحتها هدى في الصباح، وغيّر سامي طلبه عند الظهر، وضغطت هدى «موافق» في المساء. وافقت على شيء لم تره. الموافقة تخص رغبة واحدة برقمها، ولا تتغير الرغبة بعد أن تُكتب.', 'Sara made the yes a button on a page that showed the price, and the button saved what the wish said by then. Huda opened it in the morning, Sami changed the wish at noon, and Huda pressed “yes” in the evening, and said yes to something that Huda had not seen. A yes belongs to one wish with its number, and a wish does not change once it is written.'), { run: 1 })
  ],
  practice: [
    P('في `b1.py` أضف «20 ريالاً هدية لمن يشتري لأول مرة»، بالطريقتين.', 'Add “20 riyals as a gift for the first order” to `b1.py`, in both ways.', 'عدّ الأسطر التي كتبتها في كل طريقة. ثم اسأل: أيهما يفهمه زميل لم يقرأ الكتاب؟', 'Count the lines that you wrote in each way. Then ask: which one does a colleague understand who has not read the book?'),
    P('ابحث في مشروعك عن أطول سلسلة `if … elif` على النص نفسه.', 'Look in your project for the longest chain of `if … elif` about the same text.', 'هل كل فرع يفعل شيئاً من النوع نفسه؟ إذن قاموس. وإذا كان كل فرع عالماً وحده، فاتركها، فالقاموس لن يوضح شيئاً.', 'Does each branch do the same kind of thing? Then it is a dictionary. If each one is a world of its own, leave it, as a dictionary would make nothing clearer.'),
    P('في `b3.py` أضف حالة `returned` بعد `delivered`. كم سطراً في الجدول، وكم شرطاً في `with_ifs`؟', 'Add a state `returned` after `delivered` in `b3.py`. How many lines in the table, and how many conditions in `with_ifs`?', 'سطر واحد في الجدول. وفي الشروط عليك أن تراجع كل شرط فيه `!=`، وهذا ما ينساه الجميع.', 'One line in the table. In the conditions you have to look through each one that has a `!=` in it, and this is what everybody forgets.'),
    P('ضع `drawing()` من `states.py` في ملف Markdown بين علامتي mermaid، وارفعه إلى GitHub.', 'Put `drawing()` of `states.py` into a Markdown file, between the signs for mermaid, and push it to GitHub.', 'أرِ الرسم لشخص يعمل في المتجر ولا يبرمج. أول سؤال منه سيكون غالباً عن سهم ناقص.', 'Show the drawing to somebody who works in the shop and does not program. The first question is mostly about an arrow that is missing.'),
    P('في `b4.py` بدّل ترتيب الأسطر الثلاثة التي تسجّل المستمعين. ثم اجعل `pay` ترسل الحدث قبل أن تنقص المخزون.', 'In `b4.py` change the order of the three listeners. Then let `pay` tell the event before it counts the stock down.', 'الترتيب الأول لا يهم، وهكذا يجب أن يكون. والثاني يشكر فهد على كوب لم يحصل عليه.', 'The first order does not matter, and this is how it should be. The second change thanks Fahad for a mug that was sold out.'),
    P('في `b5.py` اجعل `back.do` ترفض إذا لم يعد السعر 6500.', 'In `b5.py` let the way back refuse if the price is not 6500 any more.', 'تحتاج الرغبة العكسية إلى حقل رابع: القيمة التي تتوقع أن تجدها. هذا هو القفل المتفائل من الأسبوع 30 بثوب آخر.', 'The way back needs a fourth field: the value that it expects to find. This is the optimistic locking of week 30 in another dress.')
  ],
  drills: [
    D(B('اكتب `best_price(total, rules)`. `rules` قاموس من اسم إلى دالة تأخذ المجموع بالهللات وتعطي الخصم. أعطِ `(name, left)` للقاعدة التي تترك الأقل للدفع، ولا أقل من صفر أبداً. عند التساوي الاسم الأول أبجدياً. والقاعدة التي ترمي خطأ تُتخطى. وإذا لم تبق قاعدة، أو كان الأفضل لا يخصم شيئاً، فأعطِ `(None, total)`. وخصم سالب لا يُقبل: تخطّ قاعدته.', 'Write `best_price(total, rules)`. `rules` is a dictionary from a name to a function that takes the total in halalas, and gives the discount. Give `(name, left)` for the rule that leaves the least to pay, which is never below zero. If two are equal, take the first name in the alphabet. Leave out a rule that raises an error. If no rule is left, or the best one takes nothing off, give `(None, total)`. A discount below zero is not accepted: leave out its rule.'),
      `def best_price(total, rules):
    ...`,
      { test: `def broken(total): raise KeyError("city")
rules = {"ten": lambda total: total // 10, "gift": lambda total: 2000, "broken": broken, "evil": lambda total: -500}
assert best_price(30_000, rules) == ("ten", 27_000)
assert best_price(5_000, rules) == ("gift", 3_000)
assert best_price(1_500, rules) == ("gift", 0), "never below zero"
assert best_price(20_000, rules) == ("gift", 18_000), "equal: by name"
assert best_price(1_000, {"z": lambda total: 5_000, "a": lambda total: 1_000}) == ("a", 0), "both leave nothing to pay"
assert best_price(900, {"broken": broken, "evil": rules["evil"]}) == (None, 900) == best_price(900, {})
assert best_price(900, {"zero": lambda total: 0}) == (None, 900)` },
      [B('اجمع `(left, name)` لكل قاعدة نجحت، ثم خذ `min`. التساوي يُحسم بالاسم وحده.', 'Collect `(left, name)` for each rule that worked, and take the `min`. Equal ones are settled by the name.'), B('خذ فقط ما خصمه أكبر من صفر، فتختفي حالتا الصفر والسالب معاً.', 'Only take discounts above zero, and the cases of zero and below are both gone.')],
      `def best_price(total, rules):
    found = []
    for name, rule in rules.items():
        try:
            off = rule(total)
        except Exception:
            continue
        if off > 0:
            found.append((max(0, total - off), name))
    if not found:
        return None, total
    left, name = min(found)
    return name, left`),
    D(B('اكتب الصنف `Registry`. `@table.add("name")` يسجّل دالة ويعطيها كما هي. الاسم يُحفظ بلا مسافات حوله وبحروف صغيرة. والمكرر `ValueError`، إلا إذا كانت الدالة نفسها. و`table.get(name)` تجد الاسم بالتنظيف نفسه، وإلا `KeyError` في نصها كل الأسماء الموجودة مرتبة، وبينها `", "`. و`len(table)` تعطي العدد. ولكل `Registry` جدول وحدها.', 'Write the class `Registry`. `@table.add("name")` enters a function, and gives it back as it is. The name is kept without spaces around it, and in small letters. The same name twice is a `ValueError`, unless it is the same function. `table.get(name)` finds a name that is cleaned in the same way, and otherwise raises a `KeyError` whose text has all names that exist, sorted, with `", "` between them. `len(table)` gives their number. Each `Registry` has a table of its own.'),
      `class Registry:
    ...`,
      { test: `reports, others = Registry(), Registry()
@reports.add(" Sales ")
def sales(): return 1
@reports.add("late")
def late(): return 2
assert sales() == 1 and sales.__name__ == "sales", "the function stays as it is"
assert reports.get("SALES") is sales and reports.get("late ") is late and len(reports) == 2 and len(others) == 0
assert reports.add("sales")(sales) is sales and len(reports) == 2
try:
    reports.add("Late")(lambda: 3); raise SystemExit("two with one name")
except ValueError: pass
assert reports.get("late") is late
try:
    reports.get("gifts"); raise SystemExit("there is no such report")
except KeyError as error:
    assert "late, sales" in str(error)` },
      [B('دالة داخل دالة: `add(self, name)` تعطي `enter(function)`، وهذه تعطي `function`.', 'A function in a function: `add(self, name)` gives `enter(function)`, and this gives `function`.'), B('`self.table.setdefault(name, function) is not function` تقول في سطر واحد: الاسم مأخوذ من غيرها.', '`self.table.setdefault(name, function) is not function` says in one line: another one has this name.')],
      `class Registry:
    def __init__(self):
        self.table = {}

    def __len__(self):
        return len(self.table)

    def add(self, name):
        def enter(function):
            if self.table.setdefault(name.strip().lower(), function) is not function:
                raise ValueError(f"there is a {name!r} already")
            return function
        return enter

    def get(self, name):
        try:
            return self.table[name.strip().lower()]
        except KeyError:
            raise KeyError(f"no {name!r}. There are: {', '.join(sorted(self.table))}") from None`),
    D(B('اكتب `holes(start, table, ends)`. `table` من `(state, event)` إلى الحالة التالية. أعطِ ثلاث قوائم مرتبة: حالات لا يصل إليها شيء من `start`، وحالات ليست في `ends` ولا تصل إلى أي نهاية، ونهايات يخرج منها حدث. كل حالة تظهر في `start` أو `table` أو `ends` تُحسب. ومن لا يُوصل إليه يُفحص في القائمة الثانية أيضاً.', 'Write `holes(start, table, ends)`. `table` goes from `(state, event)` to the next state. Give three sorted lists: states to which nothing leads from `start`, states that are not in `ends` and never come to an end, and ends that an event leads out of. Each state counts that stands in `start`, `table` or `ends`. One that is never reached is looked at in the second list as well.'),
      `def holes(start, table, ends):
    ...`,
      { test: `good = {("new", "pay"): "paid", ("paid", "send"): "sent", ("new", "stop"): "off"}
assert holes("new", good, {"sent", "off"}) == ([], [], [])
assert holes("new", good, {"sent"}) == ([], ["off"], [])
assert holes("new", good | {("lost", "find"): "paid"}, {"sent", "off"}) == (["lost"], [], [])
assert holes("new", good | {("sent", "back"): "new"}, {"sent", "off"}) == ([], [], ["sent"])
assert holes("a", {("a", "x"): "b", ("b", "x"): "a"}, {"c"}) == (["c"], ["a", "b"], []), "a circle, and an end that nobody reaches"
assert holes("a", {}, {"a"}) == ([], [], []) and holes("a", {}, set()) == ([], ["a"], [])
long = {(n, "on"): n + 1 for n in range(3000)}
assert holes(0, long, {3000}) == ([], [], []), "deeper than Python likes to go" ` },
      [B('دالة واحدة تكفي للقائمتين: `reach(starts, arrows)` تمشي بقائمة انتظار، لا باستدعاء نفسها.', 'One function is enough for both lists: `reach(starts, arrows)` walks with a waiting list, and does not call itself.'), B('للقائمة الثانية امشِ **إلى الخلف** من النهايات: اقلب الأسهم. ما لم تصل إليه لا ينتهي أبداً.', 'For the second list walk **backwards** from the ends: turn the arrows around. What you do not reach never ends.')],
      `def holes(start, table, ends):
    def reach(starts, arrows):
        seen, left = set(starts), list(starts)
        while left:
            for then in arrows.get(left.pop(), ()):
                if then not in seen:
                    seen.add(then)
                    left.append(then)
        return seen

    there, back = {}, {}
    for (state, _), then in table.items():
        there.setdefault(state, []).append(then)
        back.setdefault(then, []).append(state)
    states = {start, *ends, *there, *back}
    return sorted(states - reach([start], there)), sorted(states - reach(ends, back)), sorted(set(ends) & there.keys())`),
    D(B('اكتب الصنف `Bus`. `bus.on(event, listener)` تسجّل، وتعطي دالة بلا معطيات تلغي التسجيل، واستدعاؤها مرتين لا يضر. و`bus.tell(event, **facts)` تستدعي المستمعين بالترتيب الذي سجّلوا به، وتعطي قائمة `(listener, error)` لمن سقط منهم، ولا يوقف أحدهم الآخر. من يسجّل نفسه أو يلغي نفسه **أثناء** `tell` لا يغيّر شيئاً في هذه الجولة. والمستمع نفسه مسجّل مرتين يُستدعى مرتين.', 'Write the class `Bus`. `bus.on(event, listener)` signs a listener up, and gives a function without arguments that signs it off, where calling it twice does no harm. `bus.tell(event, **facts)` calls the listeners in the order in which they signed up, and gives a list of `(listener, error)` for those that fell, where none stops another. Whoever signs up or off **during** a `tell` does not change anything in this round. A listener that has signed up twice is called twice.'),
      `class Bus:
    ...`,
      { test: `bus, said = Bus(), []
def one(number): said.append(("one", number))
def bad(number): raise OSError("down")
def two(number): said.append(("two", number))
off = bus.on("paid", one); bus.on("paid", bad); bus.on("paid", two); bus.on("sent", two)
found = bus.tell("paid", number=7)
assert said == [("one", 7), ("two", 7)] and [(listener, type(error)) for listener, error in found] == [(bad, OSError)]
assert bus.tell("nobody listens") == []
off(); off(); said.clear()
bus.tell("paid", number=8)
assert said == [("two", 8)]
again = Bus(); count = []
first, second = again.on("x", lambda: count.append(1)), None
same = lambda: count.append(2)
second, third = again.on("x", same), again.on("x", same)
second(); again.tell("x")
assert count == [1, 2], "only one of the two is off"
late, rounds = Bus(), []
def once():
    rounds.append("once"); stop(); late.on("x", lambda: rounds.append("new"))
stop = late.on("x", once); late.on("x", lambda: rounds.append("after"))
late.tell("x")
assert rounds == ["once", "after"], rounds
late.tell("x")
assert rounds == ["once", "after", "after", "new"]` },
      [B('امشِ على نسخة: `list(...)`. هكذا لا يغيّر أحد القائمة تحت قدميك.', 'Walk over a copy: `list(...)`. So nobody changes the list under your feet.'), B('لتلغي هذا التسجيل بالضبط، لا الآخر المساوي له: أعطِ كل تسجيل رقماً أو كائناً خاصاً، واحذف من قاموس بـ `pop(key, None)`.', 'To take off exactly this one, and not the other one that is equal: give each sign-up a number or an object of its own, and take it out of a dictionary with `pop(key, None)`.')],
      `class Bus:
    def __init__(self):
        self.listeners, self.number = {}, 0

    def on(self, event, listener):
        self.number += 1
        number, table = self.number, self.listeners.setdefault(event, {})
        table[number] = listener
        return lambda: table.pop(number, None) and None

    def tell(self, event, **facts):
        fallen = []
        for listener in list(self.listeners.get(event, {}).values()):
            try:
                listener(**facts)
            except Exception as error:
                fallen.append((listener, error))
        return fallen`),
    D(B('اكتب الصنف `Prices` حول قاموس أسعار. `set(product, halalas)` تغيّر أو تضيف. و`undo()` تعود عن آخر تغيير، و`redo()` تعيد آخر ما عدنا عنه، وكل منهما تعطي `True` إذا وجدت شيئاً وإلا `False`. تغيير جديد يمسح ما يمكن إعادته. والعودة عن إضافة تحذف المنتج. و`set` بالقيمة الموجودة نفسها لا تُحسب تغييراً. والقاموس الحالي في `prices.now`، وهو نسخة مما أُعطي.', 'Write the class `Prices` around a dictionary with prices. `set(product, halalas)` changes or adds one. `undo()` takes the last change back, and `redo()` does again what was taken back last, where both give `True` if there was something, and otherwise `False`. A new change clears what can be done again. Taking back an addition removes the product. A `set` with the value that is there already does not count as a change. The dictionary of this moment is in `prices.now`, and is a copy of what was handed over.'),
      `class Prices:
    ...`,
      { test: `mine = {"mug": 2900}
prices = Prices(mine)
prices.set("mug", 2500); prices.set("coffee", 6900); prices.set("mug", 2500)
assert prices.now == {"mug": 2500, "coffee": 6900} and mine == {"mug": 2900}
assert prices.undo() is True and prices.now == {"mug": 2500}, "the third one was no change"
assert prices.undo() is True and prices.now == {"mug": 2900} and prices.undo() is False
assert prices.redo() is True and prices.redo() is True and prices.now == {"mug": 2500, "coffee": 6900} and prices.redo() is False
prices.undo(); prices.set("mug", 2500)
assert prices.redo() is True, "no change, so nothing was cleared"
prices.undo(); prices.set("mug", 1)
assert prices.redo() is False and prices.now == {"mug": 1}
assert prices.undo() is True and prices.now == {"mug": 2500}
free = Prices({}); free.set("gift", 0)
assert free.undo() is True and free.now == {}, "zero is a price, and not the same as nothing" ` },
      [B('احفظ لكل تغيير `(product, before, after)`. و`before` هي `None` إذا لم يكن موجوداً.', 'Keep `(product, before, after)` for each change, where `before` is `None` if it was not there.'), B('دالة واحدة `_put(product, value)` تحذف عند `None` وتكتب عند غيرها، فتصير `undo` و`redo` سطرين.', 'One function `_put(product, value)` removes at `None` and writes otherwise, and `undo` and `redo` become short.')],
      `class Prices:
    def __init__(self, prices):
        self.now, self.done, self.back = dict(prices), [], []

    def _put(self, product, value):
        if value is None:
            self.now.pop(product, None)
        else:
            self.now[product] = value

    def set(self, product, halalas):
        before = self.now.get(product)
        if before == halalas:
            return
        self._put(product, halalas)
        self.done.append((product, before, halalas))
        self.back.clear()

    def undo(self):
        if not self.done:
            return False
        self.back.append(self.done.pop())
        product, before, _ = self.back[-1]
        self._put(product, before)
        return True

    def redo(self):
        if not self.back:
            return False
        self.done.append(self.back.pop())
        product, _, after = self.done[-1]
        self._put(product, after)
        return True`)
  ],
  code: [
    C(B('`states.py`: ما يجوز أن يحدث للطلب، جدولاً يفحص نفسه ويرسم نفسه', '`states.py`: what may happen to an order, as a table that checks and draws itself'), `# states.py: what may happen to an order, as a table that a program can check, and a person can read   No library needed
from collections import deque


class States:
    """order = States("new", {("new", "pay"): "paid", …}, ends={"delivered", "cancelled"})      order.after("new", "pay") -> "paid" """

    def __init__(self, start, table, ends):
        self.start, self.table, self.ends = start, dict(table), set(ends)
        self.states = {start, *ends, *(state for state, _ in table), *table.values()}
        self.events = {event for _, event in table}
        if problems := self.problems():
            raise ValueError("; ".join(problems))              # when the program starts, and not in the night

    def after(self, state, event):
        if (state, event) not in self.table:
            may = sorted(one for where, one in self.table if where == state)
            raise ValueError(f"{state!r} cannot take {event!r}. It can take: {', '.join(may) or 'nothing, this is an end'}")
        return self.table[state, event]

    def reached(self, start):
        seen, queue = {start}, deque([start])
        while queue:
            here = queue.popleft()
            for (state, _), then in self.table.items():
                if state == here and then not in seen:
                    seen.add(then)
                    queue.append(then)
        return seen

    def problems(self):
        found = [f"nothing leads to {state!r}" for state in sorted(self.states - self.reached(self.start))]
        found += [f"{state!r} is an end, and goes on" for state in sorted(self.ends & {state for state, _ in self.table})]
        found += [f"{state!r} never comes to an end" for state in sorted(self.states - self.ends) if not self.reached(state) & self.ends]
        return found

    def drawing(self):
        """For a page in GitHub or in a wiki: between \`\`\`mermaid and \`\`\`."""
        return "\\n".join(["stateDiagram-v2", f"    [*] --> {self.start}", *(f"    {state} --> {then}: {event}" for (state, event), then in self.table.items()),
                          *(f"    {state} --> [*]" for state in sorted(self.ends))])`, { show: 1 }),
    C(B('`approvals.py`: رغبة تنتظر «نعم»، وتُنفّذ مرة واحدة', '`approvals.py`: a wish that waits for a yes, and is done once'), `# approvals.py: somebody wants to do something that needs a yes. It waits in the database, and is done once
import json
import sqlite3
import time

TABLE = """CREATE TABLE IF NOT EXISTS wish (id INTEGER PRIMARY KEY, kind TEXT NOT NULL, facts TEXT NOT NULL, who TEXT NOT NULL, asked REAL NOT NULL,
    state TEXT NOT NULL DEFAULT 'waits' CHECK (state IN ('waits', 'done', 'refused')), by TEXT, decided REAL) STRICT"""


class Approvals:
    """kinds = {"set price": function(db, **facts)}. The function writes with this db, so the work and the 'done' are kept together, or neither of them."""

    def __init__(self, file, kinds, clock=time.time, days=3):
        self.db = sqlite3.connect(file, autocommit=True)
        self.db.execute(TABLE)
        self.kinds, self.clock, self.seconds = kinds, clock, days * 86400

    def ask(self, who, kind, **facts):
        if kind not in self.kinds:
            raise ValueError(f"nobody knows how to do {kind!r}. Known: {', '.join(sorted(self.kinds))}")
        return self.db.execute("INSERT INTO wish (kind, facts, who, asked) VALUES (?, ?, ?, ?)", (kind, json.dumps(facts, ensure_ascii=False), who, self.clock())).lastrowid

    def waiting(self):
        return self.db.execute("SELECT id, kind, facts, who FROM wish WHERE state = 'waits' AND asked > ? ORDER BY id", (self.clock() - self.seconds,)).fetchall()

    def decide(self, number, by, yes):
        """Gives 'done' or 'refused'. Who presses twice, or as the second one, gets an error and no second work."""
        self.db.execute("BEGIN IMMEDIATE")
        try:
            row = self.db.execute("SELECT kind, facts, who, asked, state FROM wish WHERE id = ?", (number,)).fetchone()
            if row is None:
                raise ValueError(f"there is no wish {number}")
            kind, facts, who, asked, state = row
            if state != "waits":
                raise ValueError(f"wish {number} is {state} already")
            if by == who and yes:
                raise PermissionError(f"{who} cannot say yes to a wish of their own")
            if yes and self.clock() - asked >= self.seconds:
                raise ValueError(f"wish {number} is too old: ask again, as the world has moved on")
            if yes:
                self.kinds[kind](self.db, **json.loads(facts))
            state = "done" if yes else "refused"
            self.db.execute("UPDATE wish SET state = ?, by = ?, decided = ? WHERE id = ?", (state, by, self.clock(), number))
            self.db.execute("COMMIT")
            return state
        except BaseException:
            self.db.execute("ROLLBACK")
            raise`, { show: 1 }),
    C(B('`test_states.py`: 11 اختباراً للملفين (`uv add --dev pytest`)', '`test_states.py`: 11 tests for both files (`uv add --dev pytest`)'), `# test_states.py
import pytest
from approvals import Approvals
from states import States

TABLE = {("new", "pay"): "paid", ("paid", "pack"): "packed", ("packed", "send"): "sent", ("sent", "arrive"): "delivered", ("new", "cancel"): "cancelled", ("paid", "cancel"): "cancelled"}
ENDS = {"delivered", "cancelled"}


def test_every_pair_is_either_in_the_table_or_refused():
    order = States("new", TABLE, ENDS)
    for state in order.states:
        for event in order.events:
            if (state, event) in TABLE:
                assert order.after(state, event) == TABLE[state, event]
            else:
                with pytest.raises(ValueError, match=f"'{state}' cannot take '{event}'"):
                    order.after(state, event)


@pytest.mark.parametrize("change, ends, said", [({("lost", "find"): "paid"}, ENDS, "nothing leads to 'lost'"), ({("delivered", "pack"): "packed"}, ENDS, "'delivered' is an end, and goes on"),
                                                ({("new", "wait"): "waiting", ("waiting", "wait"): "waiting"}, ENDS, "'waiting' never comes to an end")])
def test_a_table_with_a_hole_does_not_start(change, ends, said):
    with pytest.raises(ValueError, match=said):
        States("new", TABLE | change, ends)


def test_the_drawing_has_each_arrow():
    drawn = States("new", TABLE, ENDS).drawing()
    assert drawn.count("-->") == len(TABLE) + 1 + len(ENDS) and "new --> paid: pay" in drawn


class Clock:
    now = 1_000_000.0

    def __call__(self):
        return self.now


@pytest.fixture
def shop(tmp_path):
    def set_price(db, product, halalas):
        db.execute("UPDATE price SET halalas = ? WHERE product = ?", (halalas, product))
        if halalas < 0:
            raise ValueError("no price is below zero")
    shop = Approvals(tmp_path / "shop.db", {"set price": set_price}, Clock())
    shop.db.executescript("CREATE TABLE price (product TEXT PRIMARY KEY, halalas INTEGER); INSERT INTO price VALUES ('coffee', 6900)")
    shop.price = lambda: shop.db.execute("SELECT halalas FROM price").fetchone()[0]
    yield shop
    shop.db.close()


def test_nothing_happens_before_the_yes_and_then_once(shop):
    number = shop.ask("Sami", "set price", product="coffee", halalas=4900)
    assert shop.price() == 6900 and [row[0] for row in shop.waiting()] == [number]
    assert shop.decide(number, "Huda", yes=True) == "done" and shop.price() == 4900 and shop.waiting() == []
    shop.db.execute("UPDATE price SET halalas = 5900")
    with pytest.raises(ValueError, match="done already"):
        shop.decide(number, "Huda", yes=True)
    assert shop.price() == 5900


def test_a_no_changes_nothing(shop):
    assert shop.decide(shop.ask("Sami", "set price", product="coffee", halalas=1), "Huda", yes=False) == "refused" and shop.price() == 6900


def test_nobody_says_yes_to_a_wish_of_their_own(shop):
    number = shop.ask("Sami", "set price", product="coffee", halalas=1)
    with pytest.raises(PermissionError):
        shop.decide(number, "Sami", yes=True)
    assert shop.price() == 6900 and shop.decide(number, "Sami", yes=False) == "refused"


def test_work_that_falls_leaves_nothing_behind(shop):
    number = shop.ask("Sami", "set price", product="coffee", halalas=-5)
    with pytest.raises(ValueError, match="below zero"):
        shop.decide(number, "Huda", yes=True)
    assert shop.price() == 6900 and len(shop.waiting()) == 1, "it still waits"


def test_an_old_wish_is_asked_anew(shop):
    number = shop.ask("Sami", "set price", product="coffee", halalas=4900)
    shop.clock.now += 3 * 86400
    assert shop.waiting() == []
    with pytest.raises(ValueError, match="too old"):
        shop.decide(number, "Huda", yes=True)
    assert shop.price() == 6900


def test_an_unknown_wish_is_refused_when_it_is_asked(shop):
    with pytest.raises(ValueError, match="Known: set price"):
        shop.ask("Sami", "give a gift")`, { show: 1 })
  ],
  words: [
    W('design pattern', 'حل له اسم لمشكلة تتكرر', 'a solution with a name for a problem that comes again', 'Do not start with a design pattern, start with a problem.'),
    W('strategy', 'طريقة تُختار وقت التشغيل', 'a way of doing something that is chosen while the program runs', 'Each discount is a strategy.'),
    W('registry', 'جدول تسجّل فيه الأجزاء نفسها', 'a table into which parts enter themselves', 'The report is missing in the registry.'),
    W('transition table', 'جدول: من أي حالة، وبأي حدث، إلى أين', 'a table: from which state, with which event, to where', 'Add one row to the transition table.'),
    W('observer', 'من يسمع حدثاً دون أن يعرفه من أعلنه', 'one who hears of an event without being known to the one who tells it', 'The mail is only an observer of the payment.'),
    W('reversible', 'تستطيع أن تعود عنه', 'it can be taken back', 'A new price is reversible, a sent mail is not.')
  ],
  read: [
    R('Python Design Patterns: a guide by Brandon Rhodes', 'https://python-patterns.guide/', 'افتح صفحة «The Strategy Pattern» أو «The Singleton Pattern»، واقرأ أول فقرة «Verdict» في كل منهما.', 'Open one of the pages on the patterns of the book, and read its “Verdict” first.'),
    R('Mermaid: State diagrams', 'https://mermaid.js.org/syntax/stateDiagram.html', 'قارن ما في الصفحة مع ما يكتبه `drawing()`: ماذا تعني `[*]`؟', 'Compare the page with what `drawing()` writes: what does `[*]` mean?')
  ],
  challenge: B('خذ شيئاً في عملك له حالات: طلب، أو إجازة، أو فاتورة. اكتب جدوله على ورقة مع من يعمل به كل يوم، لا وحدك. ثم أعطه لـ `states.py`، وانظر هل يرفض أن يبدأ. أرِ الرسم للشخص نفسه، واسأله سؤالاً واحداً: «ما الذي حدث العام الماضي ولا تجده هنا؟». أضف السهم الناقص، واكتب اختباراً يمر على كل الأزواج. واكتب كم زوجاً كان كودك القديم يسمح به دون أن تعرف.',
        'Take something in your work that has states: an order, a holiday or an invoice. Write its table on paper together with somebody who works with it each day, and not alone. Then give it to `states.py`, and see whether it refuses to start. Show the drawing to the same person, and ask one question: “what happened last year that you do not find here?” Add the arrow that is missing, and write a test that walks through all pairs. And write down how many pairs your old code let through without your knowing.'),
  quiz: [
    Q(B('عندك خصم واحد، وقد يأتي غيره «يوماً ما». ماذا تكتب اليوم؟', 'You have one discount, and another one may come “some day”. What do you write today?'), [
      B('سطر `if` واحداً', 'a single `if`'),
      B('صنفاً مجرداً لكل خصم', 'an abstract class for discounts'),
      B('جدولاً يملأ نفسه', 'a table that fills itself'),
      B('ملف إعدادات للخصومات', 'a settings file for discounts')
    ], B('أضف النمط عند الاختلاف الثاني الحقيقي. ما لم يأت بعد لا تعرف شكله.', 'Add a pattern at the second real difference. You do not know the shape of what has not come yet.')),
    T(B('أي قاعدة تعطي أكبر خصم لـ 150 ريالاً؟ اكتب ما يطبعه الكود.\n\n```python\nrules = {"none": lambda total: 0, "tenth": lambda total: total // 10, "gift": lambda total: 20}\nprint(max(rules, key=lambda name: rules[name](150)))\n```', 'Which rule gives the largest discount for 150 riyals? Write what the code prints.\n\n```python\nrules = {"none": lambda total: 0, "tenth": lambda total: total // 10, "gift": lambda total: 20}\nprint(max(rules, key=lambda name: rules[name](150)))\n```'), ['gift'], B('العُشر 15، والهدية 20. والقاعدة التي تختار بين القواعد سطر واحد.', 'A tenth is 15, and the gift is 20. And the rule that chooses among the rules is one line.'), {}, `rules = {"none": lambda total: 0, "tenth": lambda total: total // 10, "gift": lambda total: 20}
print(max(rules, key=lambda name: rules[name](150)))`),
    T(B('نسخ أحدهم دالة ونسي الاسم. اكتب ما يطبعه الكود.\n\n```python\ntable = {}\ndef enter(name):\n    def add(function):\n        table[name] = function\n        return function\n    return add\n@enter("sales")\ndef one(): return 1\n@enter("sales")\ndef two(): return 2\nprint(len(table), table["sales"]())\n```', 'Somebody has copied a function, and forgot the name. Write what the code prints.\n\n```python\ntable = {}\ndef enter(name):\n    def add(function):\n        table[name] = function\n        return function\n    return add\n@enter("sales")\ndef one(): return 1\n@enter("sales")\ndef two(): return 2\nprint(len(table), table["sales"]())\n```'), ['1 2'], B('ضاعت الأولى بصمت. لهذا يرفض الـ registry الجيد اسماً مكرراً.', 'The first one is gone in silence. This is why a good registry refuses the same name twice.'), {}, `table = {}
def enter(name):
    def add(function):
        table[name] = function
        return function
    return add
@enter("sales")
def one(): return 1
@enter("sales")
def two(): return 2
print(len(table), table["sales"]())`),
    Q(B('التقرير الجديد مسجّل بـ `@report`، والخادم يقول إنه غير موجود. ما الأقرب؟', 'The new report has its `@report`, and the server says that it does not exist. What is most likely?'), [
      B('لم يستورد أحد ملفه', 'nobody has imported its file'),
      B('اسمه أطول من المسموح', 'its name is longer than allowed'),
      B('الـ decorator تحت الدالة', 'the decorator is below the function'),
      B('القاموس امتلأ قبله', 'the dictionary was already full')
    ], B('الـ decorator يعمل حين يُقرأ الملف. وملف لم يستورده أحد لم يُقرأ.', 'A decorator works when the file is read. And a file that nobody has imported was not read.')),
    T(B('كم زوجاً ممنوع؟ اكتب ما يطبعه الكود.\n\n```python\ntable = {("new", "pay"): "paid", ("paid", "send"): "sent"}\nstates, events = {"new", "paid", "sent"}, {"pay", "send"}\nprint(len(states) * len(events) - len(table))\n```', 'How many pairs are forbidden? Write what the code prints.\n\n```python\ntable = {("new", "pay"): "paid", ("paid", "send"): "sent"}\nstates, events = {"new", "paid", "sent"}, {"pay", "send"}\nprint(len(states) * len(events) - len(table))\n```'), ['4'], B('3 × 2 = 6 أزواج، واثنان في الجدول. اختبار واحد يمر على الستة كلها.', '3 × 2 = 6 pairs, and two of them are in the table. A single test walks through all six.'), {}, `table = {("new", "pay"): "paid", ("paid", "send"): "sent"}
states, events = {"new", "paid", "sent"}, {"pay", "send"}
print(len(states) * len(events) - len(table))`),
    Q(B('«هل بقي من هذا الكوب شيء؟» تحتاج `pay` إلى الجواب. حدث أم استدعاء؟', '“Is one of these mugs left?” `pay` needs the answer. Is it an event, or a call?'), [
      B('استدعاء مباشر', 'a direct call'),
      B('حدث اسمه `ask_stock`', 'an event named `ask_stock`'),
      B('حدثان، ذهاباً وإياباً', 'two events, there and back'),
      B('حدث ثم `sleep` حتى يأتي', 'an event, and then a `sleep`')
    ], B('الحدث يقول ما حدث، ولا ينتظر جواباً. ومن يحتاج إلى الجواب يسأل مباشرة.', 'An event says what has happened, and does not wait for an answer. Whoever needs the answer asks directly.')),
    Q(B('سقط مستمع أثناء `tell`. ماذا يفعل الناقل الجيد؟', 'A listener falls during a `tell`. What does a good bus do?'), [
      B('يكمل مع الباقين، ويكتب الخطأ', 'it goes on with the others, and writes the error down'),
      B('يوقف الدفع كله، ويعيد المال', 'it stops the whole payment, and gives the money back'),
      B('يكمل بصمت، فالمستمع ليس مهماً', 'it goes on in silence, as a listener is not important'),
      B('يستدعي المستمع نفسه حتى ينجح', 'it calls the same listener until it works')
    ], B('العزل دون كتابة هو إخفاء. من يعتني بالبرنامج يجب أن يرى القائمة.', 'To keep them apart without a note is to hide it. Whoever looks after the program has to see the list.')),
    Q(B('رغبة تنتظر الموافقة حتى الغد. ماذا تحفظ في قاعدة البيانات؟', 'A wish waits for a yes until tomorrow. What do you keep in the database?'), [
      B('اسمها وحقائقها، بصيغة JSON', 'its name and its facts, as JSON'),
      B('الدالة نفسها، بـ `pickle`', 'the function itself, with `pickle`'),
      B('نص الكود الذي سيعمل', 'the text of the code that will run'),
      B('لا شيء، بل أبقيها في الذاكرة', 'nothing, it stays in the memory')
    ], B('`pickle` ينفذ ما يقرأ، والذاكرة تضيع عند إعادة التشغيل. والحقائق يستطيع إنسان أن يقرأها.', '`pickle` runs what it reads, and the memory is lost at a new start. Facts can be read by a person.')),
    O(B('رتّب طريق سعر رخيص جداً من سامي إلى المتجر.', 'Put the way of a very low price from Sami to the shop in order.'), [
      B('يكتب سامي الرغبة، ولا يتغير شيء', 'Sami writes the wish, and nothing changes'),
      B('تُحفظ الرغبة برقمها', 'The wish is kept with its number'),
      B('تقرأ هدى هذه الرغبة، وتقول نعم', 'Huda reads this wish, and says yes'),
      B('يُغيّر السعر، ويُكتب «تم»، معاً', 'The price changes and “done” is written, together'),
      B('يسمع المستمعون أن السعر تغيّر', 'The listeners hear that the price has changed')
    ], B('السعر و«تم» في transaction واحدة. والحدث في الآخر، فهو يقول ما حدث فعلاً.', 'The price and the “done” are in one transaction. The event comes last, as it says what has really happened.'))
  ]
};
