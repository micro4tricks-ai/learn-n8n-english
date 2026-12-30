// Python week 17, day 4 — inheritance and composition: super and overriding, one interface for many kinds, abstract classes, Protocol, passing the parts in from outside.
// Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الوراثة والتركيب', 'Inheritance and composition'),
  goal: B('تبني نوعاً من نوع، وتكتب كوداً واحداً يعمل مع أنواع كثيرة، وتعرف لماذا يكون إعطاء الكائن قطعه من الخارج أفضل في أغلب الأحيان.',
    'You build one kind from another, write one piece of code that works with many kinds, and know why it is mostly better to hand an object its parts from outside.'),
  learn: [
    L(B('نوع من نوع: الوراثة', 'A kind of a kind: inheritance'),
      B('`class OutOfStock(Exception): pass` كتبتها في الأسبوع الثامن. ما بين القوسين هو **الأصل**، والجديد **فرع** منه: عنده كل ما عند الأصل، ويزيد عليه أو يغير فيه.\n\n- **يزيد**: دالة جديدة في الفرع.\n- **يغير** (override): دالة بالاسم نفسه في الفرع. بايثون تبحث في الفرع أولاً، ثم في الأصل.\n- **يكمل**: `super().__init__(...)` تنادي نسخة الأصل، ثم تضيف أنت.\n\nوإذا كتبت `__init__` في الفرع ونسيت `super().__init__()`، فصفات الأصل لا تُصنع، ويظهر `AttributeError` بعيداً عن السبب.\n\n**السؤال قبل أن ترث:** هل الجملة «س **هو نوع من** ص» صحيحة دائماً؟ إشعار البريد نوع من الإشعارات: نعم. والطلب نوع من القوائم: لا، الطلب **فيه** قائمة.\n\nو`isinstance(x, Notifier)` صحيحة لكل فرع أيضاً. ولهذا `except OSError` تمسك `FileNotFoundError` و`ConnectionError`: كلها فروع منه.',
        'You wrote `class OutOfStock(Exception): pass` in week 8. What is in the brackets is the **parent**, and the new one is a **child** of it: it has all that the parent has, and adds to it or changes it.\n\n- **It adds**: a new method in the child.\n- **It changes** (overrides): a method of the same name in the child. Python looks in the child first, and then in the parent.\n- **It completes**: `super().__init__(...)` calls the version of the parent, and then you add to it.\n\nIf you write an `__init__` in the child and forget `super().__init__()`, the attributes of the parent are not made, and an `AttributeError` shows far from its cause.\n\n**The question before you inherit:** is the sentence “X **is a kind of** Y” always true? An email notice is a kind of notice: yes. An order is a kind of list: no, an order **has** a list.\n\n`isinstance(x, Notifier)` is true for every child too. This is why `except OSError` catches `FileNotFoundError` and `ConnectionError`: all of them are children of it.'),
      `class Notifier:
    def __init__(self, name):
        self.name = name
        self.sent = 0

    def format(self, text):
        return f"[{self.name}] {text}"

    def send(self, text):
        self.sent += 1
        print(self.format(text))

class Loud(Notifier):
    def format(self, text):                      # changes one step only
        return super().format(text).upper() + "!"

class Limited(Notifier):
    def __init__(self, name, limit):
        super().__init__(name)                   # the parent first
        self.limit = limit

    def send(self, text):
        if self.sent == self.limit:
            print(f"({self.name}: over the limit, not sent)")
        else:
            super().send(text)

for n in (Notifier("shop"), Loud("shop"), Limited("phone", 1)):
    n.send("order 7 is paid")
    n.send("order 8 is new")
print(isinstance(n, Notifier), isinstance(n, Loud), n.sent)
print([c.__name__ for c in Limited.__mro__])
print([c.__name__ for c in FileNotFoundError.__mro__][:3])`,
      B('سلسلة من خمسة أصول بعضها فوق بعض. لتفهم سطراً واحداً تفتح خمسة ملفات. مستوى واحد يكفي في الغالب، واثنان هما الحد.', 'A chain of five parents, one above the other. To understand one line you open five files. One level is mostly enough, and two is the limit.'), { run: 1 }),
    L(B('كود واحد لأنواع كثيرة', 'One piece of code for many kinds'),
      B('`for n in notifiers: n.send(text)` لا تسأل من أي نوع `n`. يكفيها أن عنده `send`. هذا هو **تعدد الأشكال** (polymorphism)، وهو الفائدة الحقيقية من كل ما سبق.\n\nقارن بالبديل:\n\n```\nif kind == "email": ...\nelif kind == "telegram": ...\nelif kind == "sms": ...\n```\n\nنوع رابع يعني أن تفتح هذه السلسلة وتغيرها، وقد تكون مكررة في ثلاثة أماكن. ومع الأصناف تكتب صنفاً رابعاً في ملفه، ولا تلمس ما يعمل.\n\n**وبايثون لا تشترط أصلاً مشتركاً.** أي كائن فيه `send(text)` يصلح، ولو لم يرث شيئاً. وقد استعملت هذا كثيراً: `StringIO` بدل ملف حقيقي، و`FakeSession` بدل `requests.Session` في الأسبوع 13. اسمه **duck typing**: إذا مشى كالبطة وصاح كالبطة، عاملناه كبطة.\n\nوالاتفاق ليس الاسم وحده. إذا كانت `send` ترفع خطأ عند الفشل في صنف، وتعيد `False` في آخر، فالكود المشترك لا يستطيع أن يتعامل معهما. **الاسم، والمعاملات، وما يعود، والأخطاء**: كلها من الاتفاق.',
        '`for n in notifiers: n.send(text)` does not ask what kind `n` is. It is enough that it has a `send`. This is **polymorphism**, and it is the real use of all of the above.\n\nCompare it with the other way:\n\n```\nif kind == "email": ...\nelif kind == "telegram": ...\nelif kind == "sms": ...\n```\n\nA fourth kind means opening this chain and changing it, and it may be repeated in three places. With classes you write a fourth class in its own file, and do not touch what works.\n\n**Python does not ask for a common parent.** Any object with a `send(text)` will do, even if it inherits nothing. You have used this a lot: a `StringIO` in place of a real file, and a `FakeSession` in place of `requests.Session` in week 13. It is called **duck typing**: if it walks like a duck and sounds like a duck, we treat it as a duck.\n\nThe agreement is not only the name. If `send` raises an error on failure in one class and returns `False` in another, the shared code cannot deal with both. **The name, the parameters, what comes back and the errors** are all part of the agreement.'),
      `from io import StringIO

class ToFile:
    """No common parent: only the same method send(text)."""
    def __init__(self, file):
        self.file = file
    def send(self, text):
        self.file.write(text + "\\n")

class ToList:
    def __init__(self):
        self.messages = []
    def send(self, text):
        self.messages.append(text)

class Broken:
    def send(self, text):
        raise ConnectionError("no network")

def send_to_all(notifiers, text):
    """Sends to each one. A failure of one does not stop the others."""
    failed = []
    for n in notifiers:
        try:
            n.send(text)
        except OSError as e:                      # part of the agreement: trouble is an OSError
            failed.append(f"{type(n).__name__}: {e}")
    return failed

page, memory = StringIO(), ToList()
print(send_to_all([ToFile(page), Broken(), memory], "order 7 is paid"))
print(repr(page.getvalue()), memory.messages)`,
      B('`if isinstance(n, ToFile): ... elif isinstance(n, ToList): ...` داخل الدالة المشتركة. عدت إلى سلسلة `if` من باب آخر. انقل الفرق إلى داخل الأصناف.', '`if isinstance(n, ToFile): ... elif isinstance(n, ToList): ...` inside the shared function. You are back at the chain of `if` through another door. Move the difference into the classes.'), { run: 1 }),
    L(B('اتفاق مكتوب: `ABC` و`Protocol`', 'A written agreement: `ABC` and `Protocol`'),
      B('الاتفاق «عنده `send`» في رأسك فقط. ومن يكتب صنفاً جديداً وينساها، يعرف بعد شهر حين تُنادى. طريقتان لكتابة الاتفاق:\n\n**`ABC`** (صنف مجرد): أصل فيه `@abstractmethod`. من يرثه ولا يكتب الدالة، لا يستطيع أن يصنع كائناً: `TypeError` في أول سطر، لا بعد شهر. ويصلح أيضاً لكود مشترك: الأصل يكتب الخطوات الثابتة، ويترك للفروع الخطوة التي تختلف.\n\n**`Protocol`** من `typing`: وصف للشكل المطلوب بلا وراثة. الصنف لا يعرف به أصلاً. ولا يفحصه بايثون وهو يعمل، بل أدوات الأنواع في الأسبوع 22 والمحرر.\n\n**أيهما؟**\n\n- عندك كود مشترك، والفروع لك: `ABC`.\n- تريد فقط أن تقول «أي شيء فيه `send`»، وقد يأتي من مكتبة لا تملكها: `Protocol`.\n- صنفان وبرنامج صغير: لا هذا ولا ذاك. الاسم الواضح يكفي.',
        'The agreement “it has a `send`” is only in your head. Whoever writes a new class and forgets it finds out after a month, when it is called. There are two ways to write the agreement down:\n\n**`ABC`** (an abstract class): a parent with an `@abstractmethod`. Whoever inherits it and does not write the method cannot make an object: a `TypeError` on the first line, and not after a month. It is good for shared code too: the parent writes the steps that do not change, and leaves to the children the step that differs.\n\n**`Protocol`** of `typing`: a description of the shape that is needed, with no inheritance. The class does not even know about it. Python does not check it while it runs; the type tools of week 22 and the editor do.\n\n**Which one?**\n\n- There is shared code, and the children are yours: `ABC`.\n- You only want to say “anything with a `send`”, which may come from a library that is not yours: `Protocol`.\n- Two classes and a small program: neither. A clear name is enough.'),
      `from abc import ABC, abstractmethod
from html import escape

class Report(ABC):
    """The steps are here. Each child says only how a title and a row look."""
    def build(self, title, rows):
        if not rows:
            raise ValueError("a report needs rows")
        return "\\n".join([self.title(title), *(self.row(name, value) for name, value in rows)])

    @abstractmethod
    def title(self, text): ...

    @abstractmethod
    def row(self, name, value): ...

class TextReport(Report):
    def title(self, text):
        return text + "\\n" + "-" * len(text)
    def row(self, name, value):
        return f"{name:<8}{value:>8,}"

class HtmlReport(Report):
    def title(self, text):
        return f"<h1>{escape(text)}</h1>"
    def row(self, name, value):
        return f"<p>{escape(name)}: <b>{value:,}</b></p>"

rows = [("Riyadh", 1250), ("Jeddah & co", 90)]
for kind in (TextReport, HtmlReport):
    print(kind().build("Sales", rows))

class Half(Report):
    def title(self, text):
        return text

for wrong in (Half, Report):
    try:
        wrong()
    except TypeError as e:
        print(e)`,
      B('`ABC` لصنف واحد «احتياطاً للمستقبل». اتفاق بلا طرف ثان. اكتبه حين يأتي النوع الثاني، فتعرف حينها ما المشترك حقاً.', 'An `ABC` for a single class “for the future”. It is an agreement with no second side. Write it when the second kind comes, as only then do you know what is really shared.'), { run: 1 }),
    L(B('التركيب: كائن فيه كائنات', 'Composition: an object that has objects'),
      B('بوت التقارير يرسل رسائل. هل ترث `class ReportBot(TelegramNotifier)`؟ إذن لا يعرف إلا Telegram، والفحص يرسل رسالة حقيقية، وإذا أردت البريد كتبت صنفاً آخر.\n\nالأفضل: البوت **عنده** مرسِل، يأخذه من الخارج:\n\n```\nbot = ReportBot(source, notifier)\n```\n\nهذا هو **التركيب** (composition). وإعطاء القطعة من الخارج اسمه **حقن الاعتماد** (dependency injection)، اسم كبير لفكرة تستعملها منذ أسابيع: `Stopwatch(clock)`، و`walk(folder, config, read, send, now)`.\n\n**وما الذي تكسبه؟**\n\n- في الفحص تعطيه `ToList()` وتنظر في `messages`. لا شبكة ولا انتظار.\n- في العمل تعطيه Telegram، وغداً البريد، دون أن تلمس `ReportBot`.\n- مكان واحد يجمع القطع: `main`. وهو الذي يعرف الأسماء الحقيقية والمفاتيح.\n\n**والقاعدة:** ابدأ بالتركيب. ورِث حين تكون الجملة «هو نوع من» صحيحة، والأصل صغير وثابت.',
        'A report bot sends messages. Do you write `class ReportBot(TelegramNotifier)`? Then it knows nothing but Telegram, a test sends a real message, and if you want email you write another class.\n\nIt is better that the bot **has** a sender, which it gets from outside:\n\n```\nbot = ReportBot(source, notifier)\n```\n\nThis is **composition**. Handing in the part from outside is called **dependency injection**, a big name for an idea you have used for weeks: `Stopwatch(clock)`, and `walk(folder, config, read, send, now)`.\n\n**What do you gain?**\n\n- In a test you give it a `ToList()` and look at `messages`. There is no network and no waiting.\n- At work you give it Telegram, and tomorrow email, without touching `ReportBot`.\n- One place puts the parts together: `main`. It is the one that knows the real names and the keys.\n\n**The rule:** start with composition. Inherit when the sentence “is a kind of” is true, and the parent is small and steady.'),
      `from datetime import date

class ToList:
    def __init__(self):
        self.messages = []
    def send(self, text):
        self.messages.append(text)

class ReportBot:
    """Has a source, a notifier and a clock. It does not know which."""
    def __init__(self, source, notifier, today=date.today):
        self.source, self.notifier, self.today = source, notifier, today

    def run(self):
        orders = self.source()
        if not orders:
            return False                               # nothing to say: no message
        self.notifier.send(f"{self.today()}: {len(orders)} orders, {sum(orders)} SAR")
        return True

box = ToList()
bot = ReportBot(lambda: [120, 80, 50], box, today=lambda: date(2027, 1, 4))
print(bot.run(), box.messages)
print(ReportBot(lambda: [], box).run(), len(box.messages))

class PrintNotifier:
    send = staticmethod(print)

ReportBot(lambda: [99], PrintNotifier(), today=lambda: "today").run()   # another part, the same bot`,
      B('صنع القطعة في الداخل: `self.notifier = TelegramNotifier(os.environ["TOKEN"])` في `__init__`. صار الفحص يحتاج إلى مفتاح حقيقي. اطلبها معاملاً.', 'Making the part inside: `self.notifier = TelegramNotifier(os.environ["TOKEN"])` in `__init__`. Now a test needs a real key. Ask for it as a parameter.'), { run: 1 }),
    L(B('غلاف يضيف شيئاً واحداً', 'A wrapper that adds one thing'),
      B('تريد إعادة المحاولة عند الفشل، مع البريد ومع Telegram ومع ما سيأتي. لا تكتبها في كل صنف. اكتب **غلافاً**: كائن فيه `send` مثلهم، وعنده مرسِل حقيقي يناديه.\n\n```\nnotifier = Retry(TelegramNotifier(...), tries=3)\n```\n\nمن يستعمله لا يعرف أنه غلاف، لأن الاتفاق نفسه. وتركبها بعضها فوق بعض: `Quiet(Retry(Telegram()))`. وصنف يرسل إلى الجميع هو أيضاً مرسِل: `Many([a, b])`.\n\nكل قطعة فيها فكرة واحدة، وتُفحص وحدها بثلاثة أسطر. قارن بالوراثة: `RetryTelegram` و`RetryEmail` و`QuietRetryTelegram`... صنف لكل تركيبة.\n\n**والترتيب له معنى.** `Many([Retry(a), Retry(b)])` تعيد المحاولة لكل واحد وحده. و`Retry(Many([a, b]))` تعيد للجميع، فيصل الخبر مرتين إلى من نجح.\n\nتذكرك هذه الفكرة بـ `@dataclass` و`@property`؟ علامة `@` تضع غلافاً حول دالة. وفي الأسبوع 25 تكتبها بنفسك.',
        'You want new tries on failure, with email, with Telegram and with what will come. Do not write that in every class. Write a **wrapper**: an object with a `send` like theirs, that has a real sender which it calls.\n\n```\nnotifier = Retry(TelegramNotifier(...), tries=3)\n```\n\nWhoever uses it does not know that it is a wrapper, because the agreement is the same. And you put them one over another: `Quiet(Retry(Telegram()))`. A class that sends to all of them is a sender too: `Many([a, b])`.\n\nEach part has one idea in it, and is tested alone in three lines. Compare that with inheritance: `RetryTelegram`, `RetryEmail`, `QuietRetryTelegram` and so on, with a class for each combination.\n\n**The order has a meaning.** `Many([Retry(a), Retry(b)])` tries again for each one alone. `Retry(Many([a, b]))` tries again for all, so the news comes twice to the one that worked.\n\nDoes this idea remind you of `@dataclass` and `@property`? The sign `@` puts a wrapper around a function. In week 25 you write your own.'),
      `class ToList:
    def __init__(self, fail=0):
        self.messages, self.fail = [], fail
    def send(self, text):
        if self.fail:
            self.fail -= 1
            raise ConnectionError("no network")
        self.messages.append(text)

class Retry:
    def __init__(self, inner, tries=3, sleep=lambda seconds: None):
        self.inner, self.tries, self.sleep = inner, tries, sleep
    def send(self, text):
        for number in range(1, self.tries + 1):
            try:
                return self.inner.send(text)
            except OSError:
                if number == self.tries:
                    raise                               # the last failure goes up
                self.sleep(2 ** number)

class NoRepeat:
    """The same text is not sent twice in a row."""
    def __init__(self, inner):
        self.inner, self.last = inner, None
    def send(self, text):
        if text != self.last:
            self.inner.send(text)
            self.last = text                            # only after it went out

box, waits = ToList(fail=2), []
notifier = NoRepeat(Retry(box, sleep=waits.append))
for text in ("shop is down", "shop is down", "shop is up"):
    notifier.send(text)
print(box.messages, waits)
try:
    Retry(ToList(fail=5)).send("x")
except ConnectionError as e:
    print("gave up:", e)`,
      B('غلاف يغير الاتفاق: يعيد `None` حيث كان الأصل يعيد رقم الرسالة، أو يبتلع الخطأ. من يستعمله لم يعد يستطيع أن يثق به.', 'A wrapper that changes the agreement: it returns `None` where the original returned the number of the message, or swallows the error. Whoever uses it cannot trust it any more.'), { run: 1 })
  ],
  practice: [
    P('احذف `super().__init__(name)` من `Limited` وشغّل.', 'Delete `super().__init__(name)` from `Limited` and run it.', '`AttributeError` عن `sent` في `send`، لا في `__init__`. السبب بعيد عن مكان الخطأ.', 'An `AttributeError` about `sent`, in `send` and not in `__init__`. The cause is far from the place of the error.'),
    P('أضف `CsvReport` إلى مثال التقارير.', 'Add a `CsvReport` to the example of the reports.', 'دالتان قصيرتان، ولم تلمس `build` ولا الصنفين الآخرين.', 'Two short methods, and you touched neither `build` nor the two other classes.'),
    P('مرّر إلى `send_to_all` كائناً ليس فيه `send`.', 'Pass `send_to_all` an object with no `send`.', '`AttributeError` عند النداء. وبـ `ABC` كان سيظهر عند صنع الكائن.', 'An `AttributeError` at the call. With an `ABC` it would show when the object is made.'),
    P('اعكس الترتيب: `Retry(NoRepeat(box))`. هل يتغير الناتج؟', 'Turn the order round: `Retry(NoRepeat(box))`. Does the result change?', 'هنا لا، لأن `NoRepeat` تحفظ `last` بعد النجاح فقط. احفظها قبله وانظر.', 'Here it does not, as `NoRepeat` keeps `last` only after a success. Keep it before, and look.'),
    P('ابحث في برنامج لك عن `if kind == ...` تتكرر في مكانين.', 'Look in a program of yours for an `if kind == ...` that shows in two places.', 'كل فرع من السلسلة صنف، وما داخله دالة لها الاسم نفسه.', 'Each branch of the chain is a class, and what is in it is a method of the same name.'),
    P('اكتب جملة «هو نوع من» لكل زوج: عميل مميز وعميل، سيارة ومحرك، مربع وشكل، تقرير وقائمة.', 'Write the sentence “is a kind of” for each pair: a gold customer and a customer, a car and an engine, a square and a shape, a report and a list.', 'الأول والثالث وراثة ممكنة. والثاني والرابع «عنده».', 'The first and the third may inherit. The second and the fourth are “has a”.')
  ],
  drills: [
    D(B('الأصل `Discount` فيه `apply(price)` تعيد السعر كما هو. اكتب `Percent(value)` تخصم نسبة، و`Fixed(amount)` تخصم مبلغاً ولا تنزل تحت الصفر. ثم `best(price, discounts)` تعيد أقل سعر، والسعر نفسه إذا كانت القائمة فارغة.', 'The parent `Discount` has an `apply(price)` that returns the price as it is. Write `Percent(value)`, which takes off a percentage, and `Fixed(amount)`, which takes off an amount and does not go under zero. Then `best(price, discounts)` returns the lowest price, or the price itself if the list is empty.'),
      'class Discount:\n    def apply(self, price):\n        return price\n\n\nclass Percent(Discount):\n    pass\n\n\ndef best(price, discounts):\n    return min(d.apply(price) for d in discounts)\n',
      { test: 'assert isinstance(Percent(10), Discount) and isinstance(Fixed(5), Discount)\nassert Percent(10).apply(200) == 180 and Fixed(50).apply(200) == 150 and Fixed(50).apply(30) == 0\nassert best(200, [Percent(10), Fixed(50), Discount()]) == 150\nassert best(1000, [Percent(10), Fixed(50)]) == 900\nassert best(70, []) == 70\nclass Half:\n    def apply(self, price):\n        return price / 2\nassert best(100, [Half()]) == 50, "any object with apply will do"' },
      [B('`min(..., default=price)`', '`min(..., default=price)`'), B('`max(0, price - self.amount)`', '`max(0, price - self.amount)`')],
      'class Discount:\n    def apply(self, price):\n        return price\n\n\nclass Percent(Discount):\n    def __init__(self, value):\n        self.value = value\n\n    def apply(self, price):\n        return price * (100 - self.value) / 100\n\n\nclass Fixed(Discount):\n    def __init__(self, amount):\n        self.amount = amount\n\n    def apply(self, price):\n        return max(0, price - self.amount)\n\n\ndef best(price, discounts):\n    return min((d.apply(price) for d in discounts), default=price)\n'),
    D(B('أصلح `SavingsAccount`: ترث من `Account`، ولها `rate`. و`add_interest()` تضيف الفائدة بـ `deposit` الأصل فتدخل في `history`. وسحبها يرفض أن ينزل الرصيد تحت 100، والباقي على الأصل.', 'Repair `SavingsAccount`: it inherits from `Account`, and has a `rate`. `add_interest()` adds the interest with the `deposit` of the parent, so that it gets into the `history`. Its `withdraw` refuses to take the balance under 100, and leaves the rest to the parent.'),
      'class Account:\n    def __init__(self, owner):\n        self.owner, self.balance, self.history = owner, 0, []\n\n    def deposit(self, amount):\n        self.balance += amount\n        self.history.append(amount)\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError("not enough")\n        self.balance -= amount\n        self.history.append(-amount)\n\n\nclass SavingsAccount(Account):\n    def __init__(self, owner, rate):\n        self.rate = rate\n\n    def add_interest(self):\n        self.balance += self.balance * self.rate\n\n    def withdraw(self, amount):\n        self.balance -= amount\n',
      { test: 's = SavingsAccount("Sara", 10)\nassert s.owner == "Sara" and s.balance == 0\ns.deposit(500); s.add_interest()\nassert s.balance == 550 and s.history == [500, 50], (s.balance, s.history)\ns.withdraw(450)\nassert s.balance == 100 and s.history == [500, 50, -450]\ntry:\n    s.withdraw(1)\nexcept ValueError:\n    assert s.balance == 100 and len(s.history) == 3\nelse:\n    raise AssertionError("at least 100 must stay")\na = Account("Omar"); a.deposit(50); a.withdraw(50)\nassert a.balance == 0, "the parent is not changed"' },
      [B('`super().__init__(owner)` أولاً.', '`super().__init__(owner)` comes first.'), B('`rate` نسبة مئوية: `self.balance * self.rate / 100`.', '`rate` is a percentage: `self.balance * self.rate / 100`.')],
      'class Account:\n    def __init__(self, owner):\n        self.owner, self.balance, self.history = owner, 0, []\n\n    def deposit(self, amount):\n        self.balance += amount\n        self.history.append(amount)\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError("not enough")\n        self.balance -= amount\n        self.history.append(-amount)\n\n\nclass SavingsAccount(Account):\n    def __init__(self, owner, rate):\n        super().__init__(owner)\n        self.rate = rate\n\n    def add_interest(self):\n        self.deposit(self.balance * self.rate / 100)\n\n    def withdraw(self, amount):\n        if self.balance - amount < 100:\n            raise ValueError("at least 100 must stay")\n        super().withdraw(amount)\n'),
    D(B('اكتب الصنف المجرد `Exporter`: `export(rows)` ترفع `ValueError` إذا كانت `rows` فارغة، وإلا تعيد ناتج `write(rows)` المجردة. ثم `CsvExporter`: أسطر مفصولة بفاصلة. و`CountExporter`: عدد الصفوف نصاً. ولا يُصنع كائن من `Exporter` نفسه.', 'Write the abstract class `Exporter`: `export(rows)` raises a `ValueError` if `rows` is empty, or else returns what the abstract `write(rows)` gives. Then `CsvExporter`: lines with commas between the values. And `CountExporter`: the number of rows as a text. No object can be made of `Exporter` itself.'),
      'class Exporter:\n    def export(self, rows):\n        return self.write(rows)\n',
      { test: 'rows = [("Pen", 5), ("Bag", 130)]\nassert CsvExporter().export(rows) == "Pen,5\\nBag,130"\nassert CountExporter().export(rows) == "2"\nfor kind in (CsvExporter, CountExporter):\n    assert issubclass(kind, Exporter) and "export" not in vars(kind), "export is written once, in the parent"\n    try:\n        kind().export([])\n    except ValueError:\n        pass\n    else:\n        raise AssertionError("empty rows")\ntry:\n    Exporter()\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Exporter is abstract")' },
      [B('`from abc import ABC, abstractmethod` و`class Exporter(ABC):`', '`from abc import ABC, abstractmethod` and `class Exporter(ABC):`'), B('`",".join(map(str, row))` لكل صف.', '`",".join(map(str, row))` for each row.')],
      'from abc import ABC, abstractmethod\n\n\nclass Exporter(ABC):\n    def export(self, rows):\n        if not rows:\n            raise ValueError("nothing to export")\n        return self.write(rows)\n\n    @abstractmethod\n    def write(self, rows): ...\n\n\nclass CsvExporter(Exporter):\n    def write(self, rows):\n        return "\\n".join(",".join(map(str, row)) for row in rows)\n\n\nclass CountExporter(Exporter):\n    def write(self, rows):\n        return str(len(rows))\n'),
    D(B('أصلح `Shop` بالتركيب: يأخذ `store` (قاموس من صنف إلى كمية) و`notifier` من الخارج. `sell(sku, qty)` تنقص الكمية، وترفع `ValueError` إذا لم تكف. وإذا صار الباقي 3 أو أقل، يرسل رسالة واحدة فيها اسم الصنف والباقي، ولا يكررها في كل بيع إلا إذا زاد المخزون فوق 3 ثم نقص.', 'Repair `Shop` with composition: it takes a `store` (a dictionary from an item to a quantity) and a `notifier` from outside. `sell(sku, qty)` takes from the quantity, and raises a `ValueError` if there is not enough. When 3 or fewer are left it sends one message with the name of the item and what is left, and does not repeat it at every sale, unless the stock went over 3 and came down again.'),
      'class Shop:\n    def __init__(self):\n        self.store = {"pen": 10}\n\n    def sell(self, sku, qty):\n        self.store[sku] -= qty\n        if self.store[sku] <= 3:\n            print(f"{sku}: {self.store[sku]} left")\n',
      { test: 'class Box:\n    def __init__(self):\n        self.messages = []\n    def send(self, text):\n        self.messages.append(text)\nbox, store = Box(), {"pen": 10, "bag": 4}\nshop = Shop(store, box)\nshop.sell("pen", 6)\nassert box.messages == [] and store["pen"] == 4\nshop.sell("pen", 1); shop.sell("pen", 1); shop.sell("pen", 1)\nassert len(box.messages) == 1 and "pen" in box.messages[0] and "3" in box.messages[0], box.messages\nshop.sell("bag", 2)\nassert len(box.messages) == 2, "each item has its own message"\nstore["pen"] = 9\nshop.sell("pen", 7)\nassert len(box.messages) == 3, "it came down again"\ntry:\n    shop.sell("pen", 3)\nexcept ValueError:\n    assert store["pen"] == 2\nelse:\n    raise AssertionError("not enough")' },
      [B('أرسل عند **العبور**: كان الباقي فوق 3 قبل البيع، وصار 3 أو أقل بعده.', 'Send at the **crossing**: more than 3 were there before the sale, and 3 or fewer after it.'), B('`if before > 3 >= after:`', '`if before > 3 >= after:`')],
      'class Shop:\n    def __init__(self, store, notifier):\n        self.store, self.notifier = store, notifier\n\n    def sell(self, sku, qty):\n        before = self.store[sku]\n        if qty > before:\n            raise ValueError(f"{sku}: {before} left, {qty} asked")\n        after = self.store[sku] = before - qty\n        if before > 3 >= after:\n            self.notifier.send(f"{sku}: {after} left")\n'),
    D(B('اكتب الغلاف `Many(notifiers)`: `send(text)` ترسل إلى الجميع ولو فشل بعضهم. ثم إذا فشل واحد أو أكثر بـ `OSError`، ترفع `OSError` فيها عدد من فشل. وأخطاء الكود الأخرى تخرج في الحال.', 'Write the wrapper `Many(notifiers)`: `send(text)` sends to all of them, even if some fail. Then, if one or more failed with an `OSError`, it raises an `OSError` with the number of those that failed. Other mistakes in the code come out at once.'),
      'class Many:\n    def __init__(self, notifiers):\n        self.notifiers = notifiers\n\n    def send(self, text):\n        for n in self.notifiers:\n            n.send(text)\n',
      { test: 'class Box:\n    def __init__(self, error=None):\n        self.messages, self.error = [], error\n    def send(self, text):\n        if self.error:\n            raise self.error\n        self.messages.append(text)\na, b = Box(), Box()\nMany([a, b]).send("hi")\nassert a.messages == b.messages == ["hi"]\ntry:\n    Many([Box(ConnectionError("x")), a, Box(TimeoutError("y")), b]).send("two")\nexcept OSError as e:\n    assert "2" in str(e), e\nelse:\n    raise AssertionError("a failure must not be hidden")\nassert a.messages == b.messages == ["hi", "two"], "the others still get it"\ntry:\n    Many([Box(KeyError("bug")), a]).send("z")\nexcept KeyError:\n    pass\nMany([]).send("nobody")\nMany([Many([a]), b]).send("nested")\nassert a.messages[-1] == "nested"' },
      [B('اجمع الأخطاء في قائمة، وارفع بعد الحلقة.', 'Gather the errors in a list, and raise after the loop.')],
      'class Many:\n    def __init__(self, notifiers):\n        self.notifiers = notifiers\n\n    def send(self, text):\n        failed = []\n        for n in self.notifiers:\n            try:\n                n.send(text)\n            except OSError as e:\n                failed.append(f"{type(n).__name__}: {e}")\n        if failed:\n            raise OSError(f"{len(failed)} of {len(self.notifiers)} failed: " + "; ".join(failed))\n')
  ],
  code: [
    C(B('اختيار القطعة من الإعدادات', 'Choosing the part from the settings'), `class Printer:
    def __init__(self, prefix=""):
        self.prefix = prefix
    def send(self, text):
        print(self.prefix + text)

class Nowhere:
    """For a trial run: it takes everything and sends nothing."""
    def send(self, text):
        pass

KINDS = {"print": Printer, "none": Nowhere}               # a new kind is one more line here

def make_notifier(settings):
    """{"kind": "print", "prefix": "> "} -> an object with send(text)."""
    options = dict(settings)
    kind = options.pop("kind", "none")
    if kind not in KINDS:
        raise ValueError(f"unknown kind {kind!r}: choose from {', '.join(sorted(KINDS))}")
    return KINDS[kind](**options)

make_notifier({"kind": "print", "prefix": "> "}).send("order 7 is paid")
make_notifier({}).send("you do not see this")
try:
    make_notifier({"kind": "sms"})
except ValueError as e:
    print(e)`),
    C(B('اتفاق مكتوب بـ `Protocol`', 'An agreement written with `Protocol`'), `from typing import Protocol, runtime_checkable

@runtime_checkable
class Notifier(Protocol):
    """Anything that can send a text. Trouble on the way is an OSError."""
    def send(self, text: str) -> None: ...

class Memory:                                              # it does not inherit, and does not know of Notifier
    def __init__(self) -> None:
        self.messages: list[str] = []
    def send(self, text: str) -> None:
        self.messages.append(text)

def announce(notifier: Notifier, orders: int) -> None:
    if not isinstance(notifier, Notifier):                 # looks for the name of the method only
        raise TypeError(f"{type(notifier).__name__} has no send(text)")
    notifier.send(f"{orders} orders today")

box = Memory()
announce(box, 5)
print(box.messages)
try:
    announce(["not", "a", "notifier"], 5)
except TypeError as e:
    print(e)`)
  ],
  words: [
    W('inheritance', 'أن يأخذ صنف كل ما في صنف آخر ويزيد عليه', 'when a class takes all that another class has, and adds to it', 'Use inheritance for a true “is a kind of”.'),
    W('to override', 'أن تكتب في الفرع دالة بدل دالة الأصل', 'to write a method in the child in place of that of the parent', 'The child overrides `send`.'),
    W('composition', 'أن يحمل الكائن كائنات أخرى يعمل بها', 'when an object holds other objects that it works with', 'Prefer composition to inheritance.'),
    W('polymorphism', 'كود واحد يعمل مع أنواع كثيرة لها الدالة نفسها', 'one piece of code that works with many kinds that have the same method', 'Polymorphism took the place of the long `if`.'),
    W('abstract class', 'صنف ناقص لا يُصنع منه كائن، تكمله فروعه', 'an incomplete class that makes no objects; its children complete it', 'The abstract class asks for `write`.'),
    W('wrapper object', 'كائن يحمل كائناً آخر ويضيف إليه شيئاً واحداً', 'an object that holds another one and adds one thing to it', 'The wrapper object tries again on failure.')
  ],
  read: [
    R('Python Tutorial: Inheritance', 'https://docs.python.org/3/tutorial/classes.html#inheritance', 'الجزء 9.5. اترك الوراثة المتعددة.', 'Part 9.5. Leave multiple inheritance.'),
    R('Python: abc', 'https://docs.python.org/3/library/abc.html', 'المثال الأول و`abstractmethod`.', 'The first example and `abstractmethod`.')
  ],
  challenge: B('خذ مراقب الأسعار من الأسبوع الماضي. اكتب `Shop` صنفاً مجرداً فيه `read_page(html, url)`، وفرعين لمتجرين شكلهما مختلف (اليوم الأول واليوم الثالث من موقع التدريب). ما الذي انتقل إلى الأصل؟ وكم سطراً في كل فرع؟ ثم أسأل نفسك: هل كانت دالة تُمرر من الخارج تكفي؟',
    'Take the price watcher of last week. Write `Shop` as an abstract class with a `read_page(html, url)`, and two children for two shops that look different (day 1 and day 3 of the practice site). What moved to the parent? How many lines are in each child? Then ask yourself: would a function handed in from outside have been enough?'),
  quiz: [
    Q(B('أي جملة تبرر الوراثة؟', 'Which sentence is a good reason to inherit?'), [B('إشعار البريد نوع من الإشعارات', 'An email notice is a kind of notice'), B('الطلب فيه قائمة من المنتجات', 'An order has a list of products in it'), B('الصنفان فيهما دالة متشابهة', 'Two classes have a method that looks alike'), B('أريد أن أكتب أسطراً أقل', 'I want to write fewer lines of code')], B('«هو نوع من» دائماً، لا «عنده» ولا «يشبه». وما عداها تركيب أو دالة مشتركة.', 'It is always “is a kind of”, and not “has a” nor “looks like”. The others are composition or a shared function.')),
    Q(B('كتبت `__init__` في الفرع دون `super().__init__()`. ما الذي يحدث؟', 'You wrote an `__init__` in the child with no `super().__init__()`. What happens?'), [B('صفات الأصل لا تُصنع', 'The parent’s attributes are not made'), B('تناديها بايثون وحدها أولاً', 'Python calls it by itself before yours'), B('خطأ عند تعريف الصنف', 'An error when the class is defined'), B('يفقد الفرع دوال الأصل', 'The child loses the parent’s methods')], B('فيظهر `AttributeError` لاحقاً، في دالة أخرى، بعيداً عن السبب.', 'So an `AttributeError` shows later, in another method, far from its cause.')),
    Q(B('دالة تنادي `n.send(text)` لأي كائن. ما الذي تشترطه بايثون في `n`؟', 'A function calls `n.send(text)` for any object. What does Python ask of `n`?'), [B('أن تكون فيه دالة `send`', 'That it has a `send` method'), B('أن يرث من صنف اسمه `Notifier`', 'That it inherits from a class named `Notifier`'), B('أن يكون من `dataclass`', 'That it is made from a `dataclass`'), B('أن يُكتب نوعه في التعريف', 'That its type is written down')], B('اسمه duck typing. ولهذا يعمل `StringIO` مكان ملف حقيقي.', 'It is called duck typing. This is why a `StringIO` works in place of a real file.')),
    Q(B('ما الذي تضمنه `@abstractmethod`؟', 'What does an `@abstractmethod` make sure of?'), [B('لا كائن من فرع نسي الدالة', 'No object of a child that forgot the method'), B('أن الدالة تعيد النوع الصحيح دائماً', 'That the method always returns the right type'), B('أن الفروع لا تزيد دوال من عندها', 'That children add no methods of their own'), B('أن الدالة لا تُنادى من خارج الصنف', 'That nobody calls the method from outside')], B('الخطأ في أول سطر يصنع الكائن، لا بعد شهر حين تُنادى.', 'The error is on the first line that makes the object, and not a month later when it is called.')),
    Q(B('لماذا يأخذ `ReportBot` المرسِل معاملاً ولا يصنعه بنفسه؟', 'Why does `ReportBot` take the sender as a parameter and not make it itself?'), [B('ليُفحص بمرسِل وهمي، ويُبدّل بسهولة', 'To test it with a fake, and swap it easily'), B('لأن بايثون تمنع صنع كائن داخل كائن', 'As Python forbids an object inside an object'), B('ليصير البوت أسرع عند إرسال الرسائل', 'So that the bot is faster at sending messages'), B('ليرث البوت كل دوال المرسِل تلقائياً', 'So that the bot inherits all of its methods')], B('ومكان واحد، `main`، يعرف أي مرسِل حقيقي وأي مفتاح.', 'And one place, `main`, knows which real sender and which key.')),
    Q(B('`Retry(Many([a, b]))` و`b` فشل مرة. ماذا يصل إلى `a`؟', '`Retry(Many([a, b]))`, and `b` failed once. What does `a` get?'), [B('الرسالة مرتين', 'The message twice'), B('الرسالة مرة واحدة', 'The message once'), B('لا شيء', 'Nothing at all'), B('رسالة عن الخطأ', 'A message about the error')], B('الإعادة للمجموعة كلها. ضع `Retry` حول كل واحد وحده.', 'The new try is for the whole group. Put a `Retry` around each one alone.')),
    T(B('ما الدالة التي تنادي بها نسخة الأصل من داخل الفرع؟', 'Which function do you use to call the parent’s version from inside the child?'), ['super', 'super()', 'super().'], B('`super().send(text)` تعمل ما يعمله الأصل، ثم تزيد عليه أو قبله.', '`super().send(text)` does what the parent does, and you add before it or after it.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nclass A:\n    def name(self): return "a"\n    def show(self): return self.name() + "!"\nclass B(A):\n    def name(self): return "b"\nprint(B().show())\n```', 'What does this code print?\n\n```\nclass A:\n    def name(self): return "a"\n    def show(self): return self.name() + "!"\nclass B(A):\n    def name(self): return "b"\nprint(B().show())\n```'), ['b!', '"b!"'], B('`show` من الأصل، لكن `self` من `B`، فالبحث عن `name` يبدأ من `B`.', '`show` is from the parent, but `self` is a `B`, so the search for `name` starts in `B`.'), {}, 'class A:\n    def name(self): return "a"\n    def show(self): return self.name() + "!"\nclass B(A):\n    def name(self): return "b"\nprint(B().show())'),
    O(B('رتّب بحث بايثون عن `child.send`.', 'Put in order how Python looks for `child.send`.'), [B('في الكائن نفسه', 'In the object itself'), B('في صنف الفرع', 'In the class of the child'), B('في صنف الأصل', 'In the class of the parent'), B('في `object`', 'In `object`'), B('خطأ `AttributeError`', 'An `AttributeError`')], B('أول ما تجده تأخذه وتتوقف. ولهذا تغطي دالة الفرع دالة الأصل.', 'It takes the first one that it finds and stops. This is why the method of the child covers that of the parent.'))
  ]
};
