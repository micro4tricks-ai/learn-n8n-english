// Python week 42, day 3 — the words of other people stop at the door: adapters, translation, errors, a scale and a printer, and wrappers in the right order.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; the templates with httpx 0.29 and pytest 9. No real scale was connected: its lines are played, and the lesson says so.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كلمات غيرك تقف عند الباب', 'The words of others stop at the door'),
  goal: B('تكتب اتفاقاً صغيراً بكلماتك، وتضع خلفه أي شركة أو جهاز. تترجم حالاتهم ووحداتهم وأوقاتهم وأخطاءهم في مكان واحد، وتقف عند كلمة لا تعرفها، وتختبر قرار الميزان بلا ميزان، وتركّب الأغلفة بالترتيب الذي تقصده.',
        'You write a small agreement in your own words, and put any company or device behind it. You translate their states, units, times and errors at one place, stop at a word that you do not know, test the decision of a scale without a scale, and put wrappers together in the order that you mean.'),
  learn: [
    L(B('واجهة تكتبها أنت', 'An agreement that you write'),
      B('شركة التوصيل الأولى تسمي الرقم `awb` وتريد الوزن بالكيلو. والثانية تريده بالغرام، ودوالها تبدأ بحرف كبير. إذا دخلت هذه الأسماء إلى كود المتجر، صار كل ملف يعرف الشركتين، وكل تغيير عندهما تغييراً عندك.\n\n**الـ adapter** صنف صغير يقف بينكما، مثل محوّل الكهرباء في السفر: من جهة شكل الجدار، ومن جهة شكل جهازك.\n\nوالمهم فيه ليس الصنف، بل **من يكتب الاتفاق**. لا تنسخ مكتبتهم التي فيها ستون دالة. اكتب ما يحتاج إليه المتجر، بكلمات المتجر:\n\n```\nclass Courier(Protocol):\n    def book(self, parcel: Parcel) -> str: ...\n    def cancel(self, tracking: str) -> None: ...\n```\n\nسطران. ودالة العمل `send` في المثال لا يرد فيها اسم شركة. وشركة ثالثة تعني صنفاً ثالثاً من أربعة أسطر، ولا يُلمس شيء آخر.\n\n| الاسم | ماذا يفعل |\n|---|---|\n| adapter | يحوّل **شكلاً** موجوداً إلى الشكل الذي تريده |\n| facade | يضع **باباً بسيطاً** أمام شيء معقد: دالة واحدة تفعل خمس خطوات عندهم |\n| wrapper | الشكل نفسه من الجهتين، ويضيف شيئاً (الدرس الخامس) |\n\n**كيف تعرف أن الاتفاق جيد؟** اسأل: هل يستطيع شخص لم يسمع بهذه الشركات أن يقرأه؟ إذا كان فيه `reason_code` أو `zone`، فقد تسرّبت كلماتهم.\n\n**ومتى لا تحتاج إليه؟** لا تضع adapter أمام `json` أو `datetime`. ضعه أمام ما **لا تملكه** و**قد يتغير**: شركة، خدمة مدفوعة، جهاز، نموذج ذكاء اصطناعي.',
        'The first delivery company calls the number `awb`, and wants the weight in kilos. The second one wants grams, and its functions begin with a capital letter. If these names get into the code of the shop, each file knows both companies, and each change of theirs is a change of yours.\n\nAn **adapter** is a small class that stands between you, like the plug that you take on a journey: on one side it has the shape of the wall, and on the other that of your device.\n\nWhat matters is not the class, but **who writes the agreement**. Do not copy their library with its sixty functions. Write what the shop needs, in the words of the shop:\n\n```\nclass Courier(Protocol):\n    def book(self, parcel: Parcel) -> str: ...\n    def cancel(self, tracking: str) -> None: ...\n```\n\nTwo lines. And no name of a company stands in `send`, the function that does the work. A third company means a third class of four lines, and nothing else is touched.\n\n| The name | What it does |\n|---|---|\n| adapter | turns a **shape** that exists into the one that you want |\n| facade | puts a **simple door** in front of something complicated: one function for five steps of theirs |\n| wrapper | the same shape on both sides, and it adds something (lesson five) |\n\n**How do you know that the agreement is good?** Ask: can somebody read it who has never heard of these companies? If there is a `reason_code` or a `zone` in it, their words have leaked through.\n\n**And when do you not need one?** Do not put an adapter in front of `json` or `datetime`. Put one in front of what you **do not own** and what **may change**: a company, a service that you pay for, a device, an AI model.'),
      `from dataclasses import dataclass
from typing import Protocol


@dataclass(frozen=True)
class Parcel:
    order: str
    city: str
    grams: int


class Courier(Protocol):
    """What the shop needs, in the words of the shop. Two lines, and not the sixty functions of their libraries."""
    def book(self, parcel: Parcel) -> str: ...
    def cancel(self, tracking: str) -> None: ...


class SwiftApi:                                                # the library of one company. We did not write it, and we cannot change it
    def create_shipment(self, payload):
        return {"ok": True, "data": {"awb": f"SW{payload['weight_kg'] * 10:.0f}", "zone": payload["dest"]}}

    def void(self, awb, reason_code): print("   swift: void", awb, reason_code)


class CamelApi:                                                # and that of the other one
    def Order(self, ref, town, grams, cod): return f"{ref}/{town[:3].upper()}/{grams}"
    def Delete(self, number): print("   camel: Delete", number)


class Swift:
    def __init__(self, api): self.api = api
    def book(self, parcel): return self.api.create_shipment({"dest": parcel.city, "weight_kg": parcel.grams / 1000})["data"]["awb"]
    def cancel(self, tracking): self.api.void(tracking, reason_code=7)


class Camel:
    def __init__(self, api): self.api = api
    def book(self, parcel): return self.api.Order(parcel.order, parcel.city, parcel.grams, cod=0)
    def cancel(self, tracking): self.api.Delete(tracking)


def send(parcel: Parcel, courier: Courier, paid: bool) -> str:  # the work of the shop. No name of a company is in it
    tracking = courier.book(parcel)
    if not paid:
        courier.cancel(tracking)
        return "cancelled"
    return tracking


parcel = Parcel("A-1042", "Jeddah", 1250)
for courier in (Swift(SwiftApi()), Camel(CamelApi())):
    print(type(courier).__name__, send(parcel, courier, paid=True), send(parcel, courier, paid=False))`,
      B('كتب سامي `Courier` ونسخ فيه كل دوال الشركة الأولى، 23 دالة، «كي يكون كاملاً». والشركة الثانية لا تعرف نصفها. فصار في الصنف الثاني 12 دالة فيها `raise NotImplementedError`، والمتجر يستعمل ثلاثاً.', 'Sami wrote `Courier`, and copied all functions of the first company into it, 23 of them, “to have it complete”. The second company does not know half of them. So the second class had 12 functions with a `raise NotImplementedError`, and the shop uses three.'), { run: 1 }),
    L(B('مترجم عند الباب', 'A translator at the door'),
      B('تحويل الأسماء سهل. الأخطر هو **المعنى**. شركة التوصيل تقول `OFD`. هل الطرد في الطريق أم عند العميل؟ وتقول `03/12/2026 01:30`: أي يوم، وبتوقيت من؟ وتقول `1,020.50 SAR` نصاً.\n\nإذا تركت هذه القيم تدخل، صار كل سطر في المتجر يسأل: «هل هذا الوزن كيلو أم غرام؟». وبعد سنة يكتب أحدهم `if status in ("DLV", "delivered", "Delivered")`.\n\nفضع **مكاناً واحداً** يترجم كل شيء إلى كلماتك قبل أن يدخل. اسمه anti-corruption layer: طبقة تمنع كلمات غيرك من أن تفسد كلماتك. في المثال دالة واحدة، `from_swift`:\n\n| عندهم | عندنا |\n|---|---|\n| `" sw125"` | `"SW125"` |\n| سبع كلمات للحالة | أربع: `booked` و`on the way` و`delivered` و`problem` |\n| وقت الرياض، نصاً | `datetime` بتوقيت UTC |\n| كيلو | غرام، عدداً صحيحاً |\n| ريال مع فاصلة وكلمة | هللات، عدداً صحيحاً |\n\n**والسطر الأهم هو الذي يقول: لا أعرف.** يوماً ما سترسل الشركة `HELD_CUSTOMS`، ولم تخبر أحداً. ماذا يفعل الكود؟\n\n- `WORDS.get(status, "on the way")`: يكذب، ويبقى الطرد «في الطريق» شهراً.\n- يترك الكلمة تمر: تظهر بعد أسبوع في فاتورة.\n- **يقف ويقول ما وصله بالضبط.** ينظر إنسان، ويضيف سطراً إلى الجدول، وينتهي الأمر في دقيقتين.\n\n**ولا تترجم ما لا تحتاج إليه.** إذا أرسلوا أربعين حقلاً، خذ خمسة. لكن احفظ الرسالة الأصلية كما جاءت في مكان جانبي أياماً: يوم يختلف الحساب، هي الدليل.\n\nوهذا كله صحيح أيضاً لنظام قديم داخل شركتك، لا لشركة أخرى فقط. كلمة `customer` عند المحاسب وعند المستودع ليست الشيء نفسه.',
        'To change names is easy. What is more dangerous is **the meaning**. The delivery company says `OFD`. Is the parcel on its way, or with the customer? It says `03/12/2026 01:30`: which day is it, and by whose clock? And it says `1,020.50 SAR`, as a text.\n\nIf you let these values in, each line in the shop has to ask: “is this weight in kilos or in grams?” And a year later somebody writes `if status in ("DLV", "delivered", "Delivered")`.\n\nSo have **one place** that translates everything into your words before it comes in. It is named anti-corruption layer: a layer that keeps the words of others from spoiling yours. In the example it is one function, `from_swift`:\n\n| With them | With us |\n|---|---|\n| `" sw125"` | `"SW125"` |\n| seven words for the state | four: `booked`, `on the way`, `delivered` and `problem` |\n| the time of Riyadh, as a text | a `datetime` in UTC |\n| kilos | grams, a whole number |\n| riyals with a comma and a word | halalas, a whole number |\n\n**And the most important line is the one that says: I do not know.** One day the company will send `HELD_CUSTOMS`, and has told nobody. What does the code do?\n\n- `WORDS.get(status, "on the way")`: it lies, and the parcel is “on the way” for a month.\n- it lets the word pass: a week later it shows up on an invoice.\n- **it stops, and says exactly what has arrived.** A person looks at it, adds a line to the table, and it is over in two minutes.\n\n**And do not translate what you do not need.** If they send forty fields, take five. But keep the message as it came at a side place for some days: when the sums differ one day, it is the proof.\n\nAll of this is right for an old system inside your company as well, and not only for another company. The word `customer` does not mean the same for the accountant and for the storehouse.'),
      `from dataclasses import dataclass
from datetime import UTC, datetime, timedelta, timezone


@dataclass(frozen=True)
class News:
    """In our words: halalas, grams, UTC, and one of four states."""
    tracking: str
    state: str                                                 # booked, on the way, delivered, problem
    at: datetime
    grams: int
    cost: int


class DoNotKnow(Exception):
    """The other side has said a word that we have never heard. This is for a person."""


WORDS = {"CREATED": "booked", "PICKED": "on the way", "IN_TRANSIT": "on the way", "OFD": "on the way", "DLV": "delivered", "RTO": "problem", "LOST": "problem"}
RIYADH = timezone(timedelta(hours=3))


def from_swift(said):
    """The only place in the whole shop that knows how this company speaks."""
    try:
        return News(tracking=said["awb"].strip().upper(), state=WORDS[said["status"]], at=datetime.strptime(said["time"], "%d/%m/%Y %H:%M").replace(tzinfo=RIYADH).astimezone(UTC),
                    grams=round(float(said["weight"]) * 1000), cost=round(float(said["charge"].removesuffix(" SAR").replace(",", "")) * 100))
    except (KeyError, ValueError, AttributeError) as error:
        raise DoNotKnow(f"swift has said something new: {error!r} in {said}") from error


good = {"awb": " sw125", "status": "OFD", "time": "03/12/2026 01:30", "weight": "1.25", "charge": "1,020.50 SAR"}
for change in ({}, {"status": "HELD_CUSTOMS"}, {"time": "2026-12-03T01:30"}, {"charge": None}):
    try:
        print(from_swift(good | change))
    except DoNotKnow as error:
        print("DoNotKnow:", str(error)[:72])`,
      B('كتب عمر: كل حالة غير معروفة هي «في الطريق». أضافت الشركة كلمة جديدة للطرود التي رفضها العميل. بعد ستة أسابيع كان 80 طرداً في مستودعها، والمتجر يقول للعملاء: «طلبك في الطريق».', 'Omar wrote: each unknown state means “on the way”. The company added a new word for parcels that the customer had refused. Six weeks later 80 parcels stood in their storehouse, and the shop told the customers: “your order is on its way”.'), { run: 1 }),
    L(B('أخطاؤهم كلمات أيضاً', 'Their errors are words, too'),
      B('ترجمت الأسماء والأوقات، ثم كتب أحدهم في كود المتجر `except httpx.ConnectTimeout`. الآن يعرف المتجر أي مكتبة في الداخل، وإذا غيّرتها لم يعد الخطأ يُمسك. **الأخطاء جزء من الاتفاق.**\n\nوما الذي يحتاج المتجر إلى معرفته عن خطأ؟ ليس رقمه. شيئاً واحداً: **ماذا أفعل الآن؟**\n\n| خطؤنا | ما حدث عندهم | ما نفعله |\n|---|---|---|\n| `CourierDown` | لا جواب، أو 429، أو 503 | نعيد بعد قليل، وحدنا |\n| `CourierRefused` | 422: لا توجد مدينة كهذه | إنسان يصلح العنوان |\n| لا يُترجم | `KeyError` في كودنا | نسقط بصوت عالٍ، ونصلح |\n\nالسطر الثالث هو ما يُنسى. من يكتب `except Exception: raise CourierDown` يجعل خطأ إملائياً في كوده يُعاد ألف مرة في الليل، كأن الشركة واقفة. ترجم ما **تعرفه** فقط.\n\n**وثلاثة تفاصيل تساوي ساعات:**\n\n1. `raise ... from error`. الخطأ القديم يبقى في الداخل، في `__cause__`، ويظهر في الـ traceback: «The above exception was the direct cause…». بدونه تعرف أن شيئاً فشل، ولا تعرف لماذا.\n2. **قل ماذا كنت تفعل:** `book A-1042 with swift: no such city (422)`. الخطأ وحده `no such city` لا يقول أي طلب ولا أي شركة.\n3. لا تضع في النص ما هو سر: المفتاح، أو العنوان الكامل إذا كان فيه المفتاح.\n\n**وانتبه إلى `TimeoutError` مع الحجز.** لا جواب لا يعني أنه لم يُحجز. قد يكون الطلب وصل والجواب ضاع. لهذا يرسل القالب `Idempotency-Key` مع كل حجز (الأسبوع 36)، فالإعادة لا تحجز مرتين.',
        'You have translated the names and the times, and then somebody writes `except httpx.ConnectTimeout` in the code of the shop. Now the shop knows which library is inside, and if you change it, the error is not caught any more. **Errors are a part of the agreement.**\n\nAnd what does the shop have to know about an error? Not its number. One thing only: **what do I do now?**\n\n| Our error | What happened with them | What we do |\n|---|---|---|\n| `CourierDown` | no answer, or 429, or 503 | we try again a little later, by ourselves |\n| `CourierRefused` | 422: there is no such city | a person repairs the address |\n| not translated | a `KeyError` in our code | we fall loudly, and repair it |\n\nIt is the third line that gets forgotten. Whoever writes `except Exception: raise CourierDown` has a typing mistake of their own tried again a thousand times in the night, as if the company were down. Only translate what you **know**.\n\n**And three details are worth hours:**\n\n1. `raise ... from error`. The old error stays inside, in `__cause__`, and shows in the traceback: “The above exception was the direct cause…”. Without it you know that something has failed, and not why.\n2. **Say what you were doing:** `book A-1042 with swift: no such city (422)`. The error `no such city` by itself says neither which order nor which company.\n3. Do not put a secret into the text: the key, or the whole address if the key is in it.\n\n**And be careful about a `TimeoutError` with a booking.** No answer does not mean that it was not booked. Perhaps the request arrived, and the answer got lost. This is why the template sends an `Idempotency-Key` with each booking (week 36), so that trying again does not book twice.'),
      `class CourierDown(Exception):
    """Nobody answers now. Try it again later."""


class CourierRefused(Exception):
    """They have understood, and say no. Trying again will not help: a person has to change something."""


class SwiftError(Exception):                                   # from their library
    def __init__(self, code, text):
        super().__init__(text)
        self.code = code


def translated(call, doing):
    """Runs the call. What goes wrong comes out in our words, with what we were doing, and with the old error inside of it."""
    try:
        return call()
    except (TimeoutError, ConnectionError) as error:
        raise CourierDown(f"{doing}: no answer") from error
    except SwiftError as error:
        kind = CourierDown if error.code == 429 or error.code >= 500 else CourierRefused
        raise kind(f"{doing}: {error} ({error.code})") from error


def fails(error):
    def call():
        raise error
    return call


def work(call):                                                # the code of the shop: two cases, and no name of a company
    try:
        return translated(call, "book A-1042 with swift")
    except CourierDown as error:
        return f"later     {error}   <- {type(error.__cause__).__name__}"
    except CourierRefused as error:
        return f"to Noor   {error}   <- {type(error.__cause__).__name__}"


for call in (lambda: "SW125", fails(TimeoutError()), fails(SwiftError(503, "maintenance")), fails(SwiftError(429, "too many")), fails(SwiftError(422, "no such city")), fails(KeyError("awb"))):
    try:
        print(work(call))
    except KeyError as error:
        print("not translated, as this is a mistake of ours:", repr(error))`,
      B('كتبت سارة `except Exception: raise CourierDown("no answer")`. كان الخطأ الحقيقي أن اسم حقل تغيّر. أعاد العامل 400 طلب كل دقيقة طوال الليل، وفي السجل سطر واحد مكرر: `no answer`. وصباحاً اتصلوا بالشركة، وكانت تعمل.', 'Sara wrote `except Exception: raise CourierDown("no answer")`. The real error was that the name of a field had changed. The worker tried 400 orders again each minute, all night, and the log had a single line, again and again: `no answer`. In the morning they called the company, and it was working.'), { run: 1 }),
    L(B('ميزان وطابعة: القرار بعيد عن الجهاز', 'A scale and a printer: the decision stays away from the device'),
      B('في المستودع ميزان على منفذ USB، وطابعة ملصقات. الكود القديم حلقة واحدة: يقرأ الميزان، ويقارن، ويطبع، وفيه ستة `if`. لا يستطيع أحد أن يختبره دون أن يقف بجانب الميزان ويضع عليه طروداً.\n\n**فافصله ثلاثة أجزاء:**\n\n| الجزء | يعرف | في المثال |\n|---|---|---|\n| المترجم | كيف يتكلم الميزان | `read_scale`: من بايتات إلى `(1250, True)` |\n| القرار | قاعدة المتجر | `decide`: أرقام تدخل، وكلمة تخرج |\n| الجهاز | متى يقرأ ومتى يكتب | `Station.step`: سطران بلا تفكير |\n\nالآن كل ما فيه تفكير دالة عادية بلا جهاز. الميزان السالب، والوزن الذي لم يهدأ بعد، والطرد الذي وزنه أقل من المطلوب: كلها أسطر في اختبار. **والجزء الذي يلمس الجهاز رقيق جداً، حتى إنه لا مكان فيه لخطأ.**\n\nولماذا يعمل هذا مع ورقة أيضاً؟ `Station` تحتاج إلى شيء له `readline()` وشيء له `write()`. المنفذ الحقيقي له الدالتان: في مكتبة pyserial يكون `serial.Serial("COM3", 9600, timeout=1)`. والصنف `Paper` في المثال له الدالتان أيضاً.\n\n**ونقول بصدق ما لم نجرّبه:** لم يكن عندنا ميزان حقيقي. شكل السطر `ST,GS,+  1.250kg` شائع، لكن الشكل الدقيق في كتيّب جهازك. ولأن المعرفة كلها في `read_scale`، فلن تغيّر إلا دالة واحدة.\n\n**أربعة أشياء تفعلها الأجهزة ولا تفعلها الملفات:**\n\n1. **نصف سطر.** تقرأ في منتصف الجملة. لهذا `fullmatch`، لا `search`.\n2. **صمت.** `timeout` يعطي `b""`. وهذا جواب له معنى: افحص السلك.\n3. **رقم لم يهدأ.** `US` تعني أنه ما زال يتحرك.\n4. **نص يصير أمراً.** في لغة هذه الطابعات تبدأ الأوامر بـ `^` و`~`. اسم عميل فيه `^` يكسر الملصق، أو يغيّر إعدادات الطابعة. أرسل إليها ما فحصته فقط: رقم الطلب، لا ملاحظة العميل.\n\nوالفكرة نفسها لحساس حرارة، ولبوابة، ولنموذج ذكاء اصطناعي: ما يأتي منه يُترجم، والقرار في كودك، والتنفيذ رقيق.',
        'In the storehouse there is a scale on a USB port, and a printer for labels. The old code is a single loop: it reads the scale, compares and prints, and there are six `if` in it. Nobody can test it without standing next to the scale and putting parcels on it.\n\n**So take it apart into three:**\n\n| The part | It knows | In the example |\n|---|---|---|\n| the translator | how the scale speaks | `read_scale`: from bytes to `(1250, True)` |\n| the decision | the rule of the shop | `decide`: numbers go in, and a word comes out |\n| the device | when to read, and when to write | `Station.step`: two lines without any thinking |\n\nNow everything that needs thinking is an ordinary function without a device. A weight below zero, one that is still moving, a parcel that is lighter than it should be: all of them are lines in a test. **And the part that touches the device is so thin that there is no room for a mistake in it.**\n\nAnd why does it work with paper as well? `Station` needs a thing with a `readline()`, and a thing with a `write()`. The real port has both: in the library pyserial it is `serial.Serial("COM3", 9600, timeout=1)`. And the class `Paper` of the example has both, too.\n\n**And to say honestly what we have not tried:** we did not have a real scale. The form of the line `ST,GS,+  1.250kg` is a common one, but the exact form is in the manual of your device. As all of this knowledge is in `read_scale`, you will only change one function.\n\n**Four things that devices do, and files do not:**\n\n1. **Half a line.** You begin to read in the middle of a sentence. This is why it is `fullmatch`, and not `search`.\n2. **Silence.** The `timeout` gives `b""`. This is an answer with a meaning: check the cable.\n3. **A number that is still moving.** `US` means that it has not come to rest.\n4. **A text that becomes a command.** In the language of these printers commands begin with `^` and `~`. A customer\'s name with a `^` in it breaks the label, or changes the settings of the printer. Only send what you have checked: the number of the order, and not the note of the customer.\n\nAnd it is the same idea for a sensor, for a gate, and for an AI model: what comes from it is translated, the decision is in your code, and the doing is thin.'),
      `import re


def read_scale(line):
    """b'ST,GS,+  1.250kg' -> (1250, True). The only function that knows how the scale speaks. None: that was no line."""
    found = re.fullmatch(rb"(ST|US),(?:GS|NT),([+-])\\s*(\\d+\\.\\d{3})kg\\r?\\n?", line)
    return found and (round(float(found[3]) * 1000) * (-1 if found[2] == b"-" else 1), found[1] == b"ST")


def decide(order_grams, reading, limit=30_000):
    """Only numbers go in, and only a word comes out. No scale, no printer, no light."""
    if reading is None:
        return "check the cable"
    grams, calm = reading
    if grams < 0:
        return "set the scale to zero"
    if grams < 20:
        return "put the parcel on it"
    if not calm:
        return "wait"
    if grams > limit:
        return "too heavy"
    return "print" if abs(grams - order_grams) <= max(50, order_grams // 20) else "open it: the weight is wrong"


class Station:
    """Thin: it asks the scale, and does what was decided. There is nothing in here to think about."""

    def __init__(self, scale, printer): self.scale, self.printer = scale, printer

    def step(self, order, grams):
        said = decide(grams, read_scale(self.scale.readline()))
        if said == "print":
            self.printer.write(f"^XA^FO50,50^FD{order}^FS^XZ".encode("ascii"))
        return said


class Paper:                                                   # a scale and a printer out of paper: two methods are enough
    def __init__(self, *lines): self.lines, self.printed = list(lines), []
    def readline(self): return self.lines.pop(0) if self.lines else b""
    def write(self, data): self.printed.append(data)


desk = Paper(b"", b"US,GS,+  0.004kg\\r\\n", b"US,GS,+  0.910kg\\r\\n", b"ST,GS,+  1.250kg\\r\\n", b"ST,GS,+  0.910kg\\r\\n", b"ST,GS,-  0.012kg\\r\\n", b"ST,GS,+ 31.000kg\\r\\n")
station = Station(desk, desk)
while desk.lines:
    print(f"{desk.lines[0].decode().strip():18} {station.step('A-1042', 1240)}")
print(desk.printed)`,
      B('استعمل سامي `search` بدل `fullmatch`. وصل نصف سطر: من `12.250kg` بقي `2.250kg`. وهذا وزن معقول تماماً. طُبع ملصق بوزن أقل عشرة كيلو، وأرسلت الشركة فاتورة بالفرق وغرامة.', 'Sami used `search` in place of `fullmatch`. Half a line arrived: of `12.250kg` there was only `2.250kg`. This is a perfectly reasonable weight. A label was printed with ten kilos too little, and the company sent a bill for the difference, and a fine.'), { run: 1 }),
    L(B('أغلفة، وترتيبها يغيّر المعنى', 'Wrappers, and their order changes the meaning'),
      B('تريد أن تعيد المحاولة عند الانقطاع، وأن تقيس الوقت، وألا تحجز الطلب مرتين. هل تكتب هذا في `Swift`؟ ثم مرة أخرى في `Camel`؟\n\nاكتب كل واحد منها صنفاً وحده **له الشكل نفسه**: من الخارج `book(order)`، وفي الداخل شركة أخرى، أو غلاف آخر. رأيت هذا في الأسبوع 17. واليوم السؤال الذي يأتي بعده: **بأي ترتيب؟**\n\nالمثال يبني ثلاثة أشكال من القطع نفسها، مع خدمة تسقط مرتين ثم تنجح:\n\n| الترتيب، من الخارج إلى الداخل | ما تراه |\n|---|---|\n| `Retry(Timed(api))` | أربعة أزمنة، كل محاولة وحدها: 100 |\n| `Timed(Retry(api))` | زمنان: 300 ثم 100، وهو ما انتظره العميل |\n| `Timed(Once(Retry(Timed(api))))` | الاثنان، والسؤال الثاني 0، لأن `Once` أجاب |\n\nلا خطأ في أي منها. لكنها تجيب عن سؤالين مختلفين، **ومن يقرأ السجل يجب أن يعرف أيهما يقرأ.** وبعض الترتيبات خطأ فعلاً:\n\n- cache **تحت** الفحص: الفحص يعمل كل مرة، جيد. cache **فوق** فحص الصلاحية: من لا يحق له يأخذ الجواب المحفوظ. رأيت هذا في الأسبوع الماضي.\n- إعادة المحاولة **فوق** إعادة أخرى: 3 × 3 = 9 محاولات. والمكتبة في الداخل قد تعيد وحدها أيضاً، فانظر إلى إعداداتها.\n- transaction **خارج** الإعادة: المحاولة الثانية تعمل في transaction قد فسدت.\n\n**فاكتب البناء في مكان واحد، بسطر يُقرأ:**\n\n```\ncourier = Timed(Once(Retry(Timed(Swift(http), "try"), 5)), "booking")\n```\n\nوهذا السطر وحده هو سياستك كلها. لا تبحث عنها في عشرين ملفاً.\n\n**وغلاف أم decorator بـ `@`؟** `@retry` فوق دالة ثابت عند كتابة الكود. والغلاف يُختار عند التشغيل: في الاختبار بلا إعادة، وفي الليل بعشر. خذ `@` لما لا يتغير أبداً، والغلاف لما يختلف من مكان إلى مكان.',
        'You want to try again when the line breaks, to measure the time, and not to book an order twice. Do you write this into `Swift`? And then once more into `Camel`?\n\nWrite each of them as a class of its own **with the same shape**: from outside `book(order)`, and inside another courier, or another wrapper. You have seen this in week 17. And today comes the question after it: **in which order?**\n\nThe example builds three forms from the same parts, with a service that falls two times and then works:\n\n| The order, from outside to inside | What you see |\n|---|---|\n| `Retry(Timed(api))` | four times, each try by itself: 100 |\n| `Timed(Retry(api))` | two times: 300 and then 100, which is what the customer waited for |\n| `Timed(Once(Retry(Timed(api))))` | both, and the second question takes 0, as `Once` has answered |\n\nNone of them is a mistake. But they answer two different questions, **and whoever reads the log has to know which one it is.** And some orders really are mistakes:\n\n- a cache **below** the check: the check works each time, good. A cache **above** the check of what a person may see: somebody who may not see it gets the answer that was kept. You have seen this last week.\n- a retry **around** another retry: 3 × 3 = 9 tries. And the library inside may try again by itself, so look at its settings.\n- a transaction **around** the retry: the second try works in a transaction that is broken already.\n\n**So write the building at one place, in a line that can be read:**\n\n```\ncourier = Timed(Once(Retry(Timed(Swift(http), "try"), 5)), "booking")\n```\n\nThis one line is your whole policy. You do not have to look for it in twenty files.\n\n**And a wrapper, or a decorator with `@`?** `@retry` above a function is fixed when the code is written. A wrapper is chosen when the program runs: none in a test, and ten tries in the night. Take the `@` for what never changes, and the wrapper for what differs from place to place.'),
      `class Down(Exception):
    pass


class Api:
    """Falls two times, and then works. Each call costs 100 milliseconds."""
    def __init__(self): self.calls = 0

    def book(self, order):
        self.calls += 1
        clock.append(100)
        if self.calls < 3:
            raise Down("no answer")
        return f"SW-{order}"


class Retry:
    def __init__(self, inner, times): self.inner, self.times = inner, times

    def book(self, order):
        for left in reversed(range(self.times)):
            try:
                return self.inner.book(order)
            except Down:
                if not left:
                    raise


class Timed:
    def __init__(self, inner, name): self.inner, self.name = inner, name

    def book(self, order):
        before = sum(clock)
        try:
            return self.inner.book(order)
        finally:
            notes.append(f"{self.name} {sum(clock) - before} ms")


class Once:
    def __init__(self, inner): self.inner, self.known = inner, {}

    def book(self, order):
        if order not in self.known:
            self.known[order] = self.inner.book(order)
        return self.known[order]


for name, build in (("each try is timed", lambda api: Retry(Timed(api, "try"), 5)), ("the whole is timed", lambda api: Timed(Retry(api, 5), "booking")),
                    ("both", lambda api: Timed(Once(Retry(Timed(api, "try"), 5)), "booking"))):
    clock, notes, api = [], [], Api()
    courier = build(api)                                       # from outside each of them looks like a courier: book(order)
    print(f"{name:19}", courier.book("A-1"), courier.book("A-1"), notes, f"{api.calls} calls")`,
      B('في السجل: «الحجز يأخذ 100 ميلي ثانية»، والعملاء يشكون من ثلاث ثوانٍ. كان القياس داخل إعادة المحاولة، فسُجّلت ثلاثون محاولة سريعة، ولم يُسجّل أن العميل انتظرها كلها.', 'The log said: “a booking takes 100 milliseconds”, and the customers complained about three seconds. The clock was inside of the retry, so thirty quick tries were written down, and nobody wrote down that the customer had waited for all of them.'), { run: 1 })
  ],
  practice: [
    P('في `c1.py` أضف شركة ثالثة تريد المدينة رقماً: الرياض 1، جدة 2.', 'Add a third company to `c1.py` that wants the city as a number: Riyadh 1, Jeddah 2.', 'أين وضعت الجدول؟ في الـ adapter، لا في `Parcel`. وماذا يحدث مع أبها؟ يجب أن يكون خطأ يقول اسم المدينة.', 'Where did you put the table? Into the adapter, and not into `Parcel`. And what happens with Abha? It has to be an error that names the city.'),
    P('ابحث في مشروعك عن اسم مكتبة خارجية واحدة: `grep -rn "import httpx\\|import requests"`.', 'Look in your project for the name of one outside library: `grep -rn "import httpx\\|import requests"`.', 'عدد الملفات هو عدد الأماكن التي تتغير يوم تتغير المكتبة. واحد رقم جيد.', 'The number of files is the number of places that change on the day on which the library changes. One is a good number.'),
    P('في `c2.py` بدّل `WORDS[...]` بـ `WORDS.get(..., "on the way")`، وشغّله.', 'In `c2.py` put `WORDS.get(..., "on the way")` in place of `WORDS[...]`, and run it.', 'السطر الثاني يبدو الآن سليماً تماماً. هكذا يبدو الكذب في السجل.', 'The second line now looks perfectly fine. This is what a lie looks like in a log.'),
    P('في `c3.py` احذف `from error`، واجعل `work` لا تمسك شيئاً، واقرأ الـ traceback. ثم جرّب `from None`.', 'In `c3.py` take out the `from error`, let `work` catch nothing, and read the traceback. Then try `from None`.', 'بلا `from` تقول Python: «During handling … another exception occurred»، كأن خطأين حدثا. ومع `from None` يختفي السبب تماماً.', 'Without the `from` Python says: “During handling … another exception occurred”, as if there were two mistakes. With `from None` the reason is gone.'),
    P('في `c4.py` أضف قاعدة: إذا بقي الميزان يتحرك عشر قراءات، فقل «لا تلمس الطاولة». أين تضعها؟', 'Add a rule to `c4.py`: if the scale is still moving after ten readings, say “do not touch the table”. Where do you put it?', 'تحتاج إلى ذاكرة. اجعل العدد معطى لـ `decide`، ودع `Station` تعدّ. هكذا يبقى القرار بلا ذاكرة، وتختبره بسطر.', 'It needs a memory. Make the number an argument of `decide`, and let `Station` count. So the decision has no memory, and a test of it is one line.'),
    P('في `c5.py` ابنِ `Retry(Retry(api, 3), 3)` مع خدمة لا تنجح أبداً. كم استدعاء؟', 'In `c5.py` build `Retry(Retry(api, 3), 3)` around a service that never works. How many calls are there?', 'تسعة. الآن ابحث في توثيق المكتبة التي تستعملها عن كلمة `retries`.', 'Nine. Now look in the documentation of the library that you use for the word `retries`.')
  ],
  drills: [
    D(B('شركة جديدة عندها صنف `Falcon` كما تراه. اكتب `FalconCourier(api)` وفيه `book(order, city, grams)` تعطي رقم التتبع نصاً، و`state(tracking)` تعطي `"booked"` أو `"on the way"` أو `"delivered"`. هم يريدون الوزن بالكيلو **مقرباً إلى الأعلى** عدداً صحيحاً، والمدينة برمزها من `CODES`. مدينة غير موجودة أو حالة غير معروفة: `ValueError` في نصها المدينة أو رقم الحالة.', 'A new company has the class `Falcon`, as you see it. Write `FalconCourier(api)` with `book(order, city, grams)`, which gives the tracking number as a text, and `state(tracking)`, which gives `"booked"`, `"on the way"` or `"delivered"`. They want the weight in kilos, **rounded up** to a whole number, and the city by its code from `CODES`. A city that is not there, or a state that is unknown, is a `ValueError` whose text has the city or the number of the state in it.'),
      `class Falcon:
    def __init__(self):
        self.jobs, self.status = [], 0

    def NewJob(self, *, Reference, CityCode, Kilos):
        self.jobs.append((Reference, CityCode, Kilos))
        return 9000 + len(self.jobs)

    def JobStatus(self, JobNumber):
        assert type(JobNumber) is int, "they only take a number"
        return {"status": self.status}

CODES = {"Riyadh": "RUH", "Jeddah": "JED"}
STATES = {0: "booked", 1: "on the way", 2: "on the way", 5: "delivered"}

class FalconCourier:
    ...`,
      { test: `api = Falcon(); courier = FalconCourier(api)
assert courier.book("A-1", "Jeddah", 1250) == "9001" and courier.book("A-2", "Riyadh", 2000) == "9002" and courier.book("A-3", "Riyadh", 1) == "9003"
assert api.jobs == [("A-1", "JED", 2), ("A-2", "RUH", 2), ("A-3", "RUH", 1)], api.jobs
assert courier.state("9001") == "booked"
api.status = 2; assert courier.state("9001") == "on the way"
for call, word in ((lambda: courier.book("A-4", "Abha", 5), "Abha"), (lambda: courier.state("9001"), "7")):
    api.status = 7
    try:
        call(); raise SystemExit("this had to be an error")
    except ValueError as error: assert word in str(error), error
assert len(api.jobs) == 3, "nothing is booked for a city that we do not know" ` },
      [B('الوزن إلى الأعلى بلا كسور عشرية: `-(-grams // 1000)`.', 'The weight rounded up, without any fractions: `-(-grams // 1000)`.'), B('`KeyError` ليست `ValueError`. افحص `if city not in CODES` أولاً، قبل أن تستدعي شيئاً.', 'A `KeyError` is no `ValueError`. First ask `if city not in CODES`, before you call anything.')],
      `class Falcon:
    def __init__(self):
        self.jobs, self.status = [], 0

    def NewJob(self, *, Reference, CityCode, Kilos):
        self.jobs.append((Reference, CityCode, Kilos))
        return 9000 + len(self.jobs)

    def JobStatus(self, JobNumber):
        assert type(JobNumber) is int, "they only take a number"
        return {"status": self.status}

CODES = {"Riyadh": "RUH", "Jeddah": "JED"}
STATES = {0: "booked", 1: "on the way", 2: "on the way", 5: "delivered"}

class FalconCourier:
    def __init__(self, api):
        self.api = api

    def book(self, order, city, grams):
        if city not in CODES:
            raise ValueError(f"falcon does not drive to {city}")
        return str(self.api.NewJob(Reference=order, CityCode=CODES[city], Kilos=-(-grams // 1000)))

    def state(self, tracking):
        status = self.api.JobStatus(int(tracking))["status"]
        if status not in STATES:
            raise ValueError(f"falcon says a state that we do not know: {status}")
        return STATES[status]`),
    D(B('اكتب `to_halalas(text)`. الشركات ترسل المبالغ بأشكال: `"1,020.50 SAR"` و`"SAR 20"` و`"20.5"` و`"٢٠٫٥ ر.س"`. أعطِ الهللات عدداً صحيحاً. العملة قبل الرقم أو بعده أو غير موجودة: `SAR` أو `ر.س`. والأرقام العربية مقبولة، و`٫` فاصلة عشرية، و`٬` و`,` للآلاف. أكثر من رقمين بعد الفاصلة، أو عملة أخرى، أو سالب، أو أي شيء آخر: `ValueError`. لا تستعمل `float`.', 'Write `to_halalas(text)`. Companies send amounts in several forms: `"1,020.50 SAR"`, `"SAR 20"`, `"20.5"` and the same with Arabic digits, as in the test. Give the halalas as a whole number. The currency stands before or after the number, or is missing: `SAR`, or its Arabic form in `ARABIC`. Arabic digits are accepted, with `\\u066b` as the decimal point, and `\\u066c` or `,` for thousands. More than two digits after the point, another currency, a minus or anything else is a `ValueError`. Do not use `float`.'),
      `import re

ARABIC = "\\u0631.\\u0633"

def to_halalas(text):
    ...`,
      { test: `good = {"1,020.50 SAR": 102050, "SAR 20": 2000, "20.5": 2050, " 0.07 SAR ": 7, "SAR20.00": 2000, "1,234,567": 123456700, "1020.50": 102050,
        "\\u0662\\u0660\\u066b\\u0665 \\u0631.\\u0633": 2050, "\\u0661\\u066c\\u0660\\u0662\\u0660 \\u0631.\\u0633": 102000}
for text, halalas in good.items():
    assert to_halalas(text) == halalas and type(to_halalas(text)) is int, (text, to_halalas(text))
for text in ("20.555", "20 USD", "-5", "", "SAR", "1,02.5", "SAR 20 SAR", "1.020,50", "20.", ".5", "1e3", "nan", "12,3456"):
    try:
        said = to_halalas(text)
    except ValueError:
        continue
    raise AssertionError(f"{text!r} gave {said}")` },
      [B('`str.translate` تحوّل الأرقام العربية والفاصلتين مرة واحدة. ثم احذف العملة من طرف واحد فقط.', '`str.translate` turns the Arabic digits and both signs around at once. Then take the currency off at one side only.'), B('`re.fullmatch(r"(\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.(\\d{1,2}))?", text)`، ثم `int(whole) * 100 + int(part.ljust(2, "0"))`.', '`re.fullmatch(r"(\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.(\\d{1,2}))?", text)`, and then `int(whole) * 100 + int(part.ljust(2, "0"))`.')],
      `import re

ARABIC = "\\u0631.\\u0633"
SIGNS = str.maketrans("\\u0660\\u0661\\u0662\\u0663\\u0664\\u0665\\u0666\\u0667\\u0668\\u0669\\u066b\\u066c", "0123456789.,")

def to_halalas(text):
    left = text.strip()
    for currency in ("SAR", ARABIC):
        if left.startswith(currency):
            left = left.removeprefix(currency)
            break
        if left.endswith(currency):
            left = left.removesuffix(currency)
            break
    found = re.fullmatch(r"([0-9]{1,3}(?:,[0-9]{3})+|[0-9]+)(?:\\.([0-9]{1,2}))?", left.strip().translate(SIGNS))
    if not found:
        raise ValueError(f"this is no amount in riyals: {text!r}")
    whole, part = found[1].replace(",", ""), found[2] or ""
    return int(whole) * 100 + int(part.ljust(2, "0"))`),
    D(B('اكتب الـ context manager ‏`translated(doing, later)`. ما يُرمى داخله ويكون من أنواع `later` (وهي `tuple`) يصير `Down`، وما كان من نوع `Theirs` يصير `Down` إذا كان `code` فيه 429 أو 500 فأكثر، وإلا `Refused`. النص هو `doing` ثم `": "` ثم نص الخطأ القديم، أو اسم نوعه إذا كان نصه فارغاً. والقديم في `__cause__`. وكل خطأ آخر يمر كما هو، وكذلك `Down` و`Refused` إذا رُميا في الداخل.', 'Write the context manager `translated(doing, later)`. What is raised inside of it and is of one of the types `later` (a `tuple`) becomes a `Down`. What is a `Theirs` becomes a `Down` if its `code` is 429, or 500 and above, and otherwise a `Refused`. The text is `doing`, then `": "`, and then the text of the old error, or the name of its type if its text is empty. The old one is in `__cause__`. Each other error passes as it is, and so do `Down` and `Refused` if they are raised inside.'),
      `from contextlib import contextmanager

class Down(Exception): pass
class Refused(Exception): pass
class Theirs(Exception):
    def __init__(self, code, text=""):
        super().__init__(text)
        self.code = code

def translated(doing, later):
    ...`,
      { test: `def said(error, later=(TimeoutError, ConnectionError)):
    try:
        with translated("book A-1", later):
            raise error
    except Exception as out:
        return type(out), str(out), out.__cause__ is error, out is error
assert said(TimeoutError()) == (Down, "book A-1: TimeoutError", True, False)
assert said(ConnectionResetError("line cut")) == (Down, "book A-1: line cut", True, False)
assert said(Theirs(503, "asleep"))[:2] == (Down, "book A-1: asleep") and said(Theirs(429))[:2] == (Down, "book A-1: Theirs") and said(Theirs(500))[0] is Down
assert said(Theirs(422, "no such city")) == (Refused, "book A-1: no such city", True, False) and said(Theirs(499))[0] is Refused
for error in (KeyError("awb"), Down("x"), Refused("y")):
    assert said(error)[3], f"{error!r} has to pass as it is"
assert said(TimeoutError(), later=())[3], "only what stands in later"
with translated("nothing", (TimeoutError,)):
    fine = 1
assert fine == 1` },
      [B('`@contextmanager`، وفي الداخل `try: yield` مع `except later as error:`. الـ tuple تعمل هناك كما هي.', '`@contextmanager`, and inside a `try: yield` with `except later as error:`. The tuple works there as it is.'), B('`str(error) or type(error).__name__`. واختر الصنف أولاً: `kind = Down if … else Refused`، ثم `raise kind(…) from error`.', '`str(error) or type(error).__name__`. Choose the class first: `kind = Down if … else Refused`, and then `raise kind(…) from error`.')],
      `from contextlib import contextmanager

class Down(Exception): pass
class Refused(Exception): pass
class Theirs(Exception):
    def __init__(self, code, text=""):
        super().__init__(text)
        self.code = code

@contextmanager
def translated(doing, later):
    try:
        yield
    except later as error:
        raise Down(f"{doing}: {str(error) or type(error).__name__}") from error
    except Theirs as error:
        kind = Down if error.code == 429 or error.code >= 500 else Refused
        raise kind(f"{doing}: {str(error) or type(error).__name__}") from error`),
    D(B('الميزان يرسل بايتات بلا انتظار، وقد تأتي مقطوعة في أي مكان. اكتب الصنف `Scale` وفيه `feed(data)` تأخذ ما وصل، وتعطي قائمة الأوزان الهادئة بالغرام التي **اكتملت** الآن. السطر الصحيح: `b"ST,GS,+  1.250kg\\r\\n"`. `US` في أوله تعني أنه يتحرك، فيُتخطى. وكل سطر آخر يُتخطى ويُعدّ في `scale.broken`، والسطر الفارغ لا يُعدّ. والسطر الأول بعد البداية قد يكون نصفه الأخير فقط: يُتخطى دائماً، ولا يُعدّ.', 'The scale sends bytes without waiting, and they may come cut at any place. Write the class `Scale` with `feed(data)`, which takes what has arrived, and gives a list of the calm weights in grams that are **complete** now. A good line is `b"ST,GS,+  1.250kg\\r\\n"`. `US` at its beginning means that it is moving, so it is left out. Each other line is left out and counted in `scale.broken`, where an empty line does not count. The first line after the start may only be the second half of one: it is always left out, and not counted.'),
      `import re

class Scale:
    ...`,
      { test: `scale = Scale()
assert scale.feed(b"50kg\\r\\nST,GS,+  1.2") == [] and scale.feed(b"50kg\\r") == [] and scale.feed(b"\\nUS,GS,+  1.300kg\\r\\nST,GS,-  0.0") == [1250]
assert scale.feed(b"12kg\\r\\n") == [-12] and scale.broken == 0
assert scale.feed(b"hello\\r\\n\\r\\nST,GS,+ 1.25kg\\r\\nST,GS,+ 12.000kg\\r\\n") == [12000] and scale.broken == 2
whole = b"xx\\r\\n" + b"".join(b"ST,GS,+%7.3fkg\\r\\n" % (n / 1000) for n in range(1, 400))
for size in (1, 7, 1000):
    other, found = Scale(), []
    for start in range(0, len(whole), size):
        found += other.feed(whole[start:start + size])
    assert found == list(range(1, 400)) and other.broken == 0, size
first = Scale()
assert first.feed(b"ST,GS,+  1.250kg\\r\\n") == [] and first.feed(b"ST,GS,+  1.250kg\\r\\n") == [1250], "the first line is never trusted"
assert Scale().feed(b"") == []` },
      [B('احتفظ بالبقية: `*lines, self.rest = (self.rest + data).split(b"\\n")`. كل ما قبل الأخير مكتمل.', 'Keep the rest: `*lines, self.rest = (self.rest + data).split(b"\\n")`. All but the last one are complete.'), B('الغرام بلا كسور: التقط `(\\d+)\\.(\\d{3})`، ثم `int(a + b)`. والإشارة في مجموعة وحدها.', 'Grams without fractions: catch `(\\d+)\\.(\\d{3})`, and then `int(a + b)`. The sign is a group of its own.')],
      `import re

class Scale:
    def __init__(self):
        self.rest, self.started, self.broken = b"", False, 0

    def feed(self, data):
        *lines, self.rest = (self.rest + data).split(b"\\n")
        found = []
        for line in lines:
            if not self.started:
                self.started = True
                continue
            line = line.strip()
            if not line:
                continue
            read = re.fullmatch(rb"(ST|US),GS,([+-])\\s*(\\d+)\\.(\\d{3})kg", line)
            if not read:
                self.broken += 1
            elif read[1] == b"ST":
                grams = int(read[3] + read[4])
                found.append(-grams if read[2] == b"-" else grams)
        return found`),
    D(B('اكتب غلافين لكل شيء له `book(order)`. `Retry(inner, times)` تعيد عند `Down` فقط، وتحاول `times` مرة على الأكثر، ثم ترمي آخر خطأ. و`Once(inner)` تحفظ الجواب الناجح لكل طلب، ولا تحفظ خطأ. ثم اكتب `build(api, notes, times)` التي تركّبها مع `Noted` الموجودة، بحيث تُكتب في `notes` **كل محاولة حقيقية** على `api` ولا شيء غيرها، ويكون الطلب المحفوظ بلا محاولة.', 'Write two wrappers for anything with a `book(order)`. `Retry(inner, times)` tries again only for a `Down`, with at most `times` tries, and then raises the last error. `Once(inner)` keeps the good answer for each order, and does not keep an error. Then write `build(api, notes, times)`, which puts them together with the `Noted` that is there, in such a way that **each real try** at the `api` is written into `notes`, and nothing else, and an order that was kept needs no try.'),
      `class Down(Exception): pass

class Noted:
    def __init__(self, inner, notes):
        self.inner, self.notes = inner, notes
    def book(self, order):
        self.notes.append(order)
        return self.inner.book(order)

class Retry:
    ...

class Once:
    ...

def build(api, notes, times):
    ...`,
      { test: `class Api:
    def __init__(self, *falls): self.falls, self.calls = list(falls), 0
    def book(self, order):
        self.calls += 1
        if self.falls and (error := self.falls.pop(0)): raise error
        return f"T-{order}"
notes, api = [], Api(Down("1"), Down("2"))
courier = build(api, notes, 3)
assert courier.book("A") == "T-A" == courier.book("A") and notes == ["A"] * 3 and api.calls == 3
assert courier.book("B") == "T-B" and notes == ["A"] * 3 + ["B"]
def falls(api, times):
    try: build(api, [], times).book("A")
    except Exception as error: return repr(error), api.calls
assert falls(Api(Down("1"), Down("2"), Down("3")), 2) == ("Down('2')", 2)
assert falls(Api(ValueError("no city")), 5) == ("ValueError('no city')", 1), "this one will not get better"
api = Api(Down("1")); courier = build(api, [], 1)
try: courier.book("A"); raise SystemExit("one try, and it fell")
except Down: pass
assert courier.book("A") == "T-A", "an error is not kept"
assert Retry(Api(Down("x")), 2).book("Z") == "T-Z" and Once(Api()).book("Z") == "T-Z" ` },
      [B('من الخارج إلى الداخل: المحفوظ يجيب أولاً، ثم الإعادة، ثم الكتابة عند كل محاولة، ثم `api`.', 'From outside to inside: what is kept answers first, then the retry, then the note at each try, and then the `api`.'), B('في `Retry`: حلقة على `range(times)`، و`raise` في الدورة الأخيرة.', 'In `Retry`: a loop over `range(times)`, with a `raise` in its last round.')],
      `class Down(Exception): pass

class Noted:
    def __init__(self, inner, notes):
        self.inner, self.notes = inner, notes
    def book(self, order):
        self.notes.append(order)
        return self.inner.book(order)

class Retry:
    def __init__(self, inner, times):
        self.inner, self.times = inner, times
    def book(self, order):
        for number in range(1, self.times + 1):
            try:
                return self.inner.book(order)
            except Down:
                if number == self.times:
                    raise

class Once:
    def __init__(self, inner):
        self.inner, self.kept = inner, {}
    def book(self, order):
        if order not in self.kept:
            self.kept[order] = self.inner.book(order)
        return self.kept[order]

def build(api, notes, times):
    return Once(Retry(Noted(api, notes), times))`)
  ],
  code: [
    C(B('`couriers.py`: الاتفاق، وشركة حقيقية الشكل، وأخرى من ورق (`uv add httpx`)', '`couriers.py`: the agreement, a company as in real life, and one of paper (`uv add httpx`)'), `# couriers.py: every company that carries parcels, in the words of the shop   uv add httpx
from dataclasses import dataclass
from typing import Protocol
from urllib.parse import quote

import httpx


@dataclass(frozen=True)
class Parcel:
    order: str
    city: str
    phone: str
    grams: int


class CourierDown(Exception):
    """Nobody answers now: try it again later."""


class CourierRefused(Exception):
    """They say no: a person has to change something."""


class Courier(Protocol):
    def book(self, parcel: Parcel) -> str:
        """Gives the tracking number. The same order gives the same number, however often you ask."""
        ...

    def state(self, tracking: str) -> str:
        """booked, on the way, delivered or problem."""
        ...


class Swift:
    """Their words: dest, weight_kg, awb, and a status in capital letters. They end here."""
    STATES = {"CREATED": "booked", "PICKED": "on the way", "IN_TRANSIT": "on the way", "OFD": "on the way", "DLV": "delivered", "RTO": "problem", "LOST": "problem"}

    def __init__(self, http: httpx.Client):                                    # the key and the address come with it: httpx.Client(base_url=…, headers=…, timeout=10)
        self.http = http

    def book(self, parcel):
        sent = {"ref": parcel.order, "dest": parcel.city, "mobile": parcel.phone, "weight_kg": parcel.grams / 1000}
        return self._ask("POST", "/shipments", f"book {parcel.order}", lambda said: str(said["awb"]), json=sent, headers={"Idempotency-Key": parcel.order})

    def state(self, tracking):
        return self._ask("GET", f"/shipments/{quote(tracking, safe='')}", f"state of {tracking}", lambda said: self.STATES[said["status"]])

    def _ask(self, method, path, doing, read, **more):
        try:
            answer = self.http.request(method, path, **more)
        except httpx.TransportError as error:
            raise CourierDown(f"swift, {doing}: {type(error).__name__}") from error
        if answer.status_code == 429 or answer.status_code >= 500:
            raise CourierDown(f"swift, {doing}: HTTP {answer.status_code}")
        if answer.status_code >= 400:
            raise CourierRefused(f"swift, {doing}: {answer.text[:200]}")
        try:
            return read(answer.json())
        except (KeyError, TypeError, ValueError) as error:                     # a word that we have never heard is not a reason to guess
            raise CourierRefused(f"swift, {doing}: an answer that we do not understand, {answer.text[:200]}") from error


class PaperCourier:
    """For tests, and for a day without internet. It keeps the same promises as the real ones, and test_couriers.py checks that."""

    def __init__(self, cities=("Riyadh", "Jeddah", "Dammam")):
        self.cities, self.booked = cities, {}

    def book(self, parcel):
        if parcel.city not in self.cities:
            raise CourierRefused(f"paper, book {parcel.order}: nobody drives to {parcel.city}")
        return self.booked.setdefault(parcel.order, f"P-{len(self.booked) + 1}")

    def state(self, tracking):
        if tracking not in self.booked.values():
            raise CourierRefused(f"paper, state of {tracking}: unknown")
        return "booked"`, { show: 1 }),
    C(B('`test_couriers.py`: الوعود نفسها لكل شركة، و18 اختباراً بلا إنترنت (`uv add --dev pytest`)', '`test_couriers.py`: the same promises for each of them, 18 tests without the internet (`uv add --dev pytest`)'), `# test_couriers.py: each courier keeps the same promises, the one of paper as well
import ast
import json
from pathlib import Path

import httpx
import pytest
from couriers import CourierDown, CourierRefused, PaperCourier, Parcel, Swift

MINE = Parcel("A-1042", "Jeddah", "+966500000042", 1250)


class TheirServer:
    """It answers as their documentation says. What you have really seen from them belongs in here."""

    def __init__(self):
        self.kept, self.broken, self.seen = {}, None, []

    def __call__(self, request):
        self.seen.append(request)
        if isinstance(self.broken, Exception):
            raise self.broken
        if self.broken:
            return self.broken
        if request.method == "POST":
            body = json.loads(request.content)
            if body["dest"] not in ("Riyadh", "Jeddah"):
                return httpx.Response(422, json={"error": "UNKNOWN_DEST"})
            awb = self.kept.setdefault(request.headers["idempotency-key"], {"awb": 7000 + len(self.kept), "status": "CREATED"})
            return httpx.Response(201, json=awb)
        found = [one for one in self.kept.values() if request.url.path.endswith(f"/{one['awb']}")]
        return httpx.Response(200, json=found[0]) if found else httpx.Response(404, json={"error": "NOT_FOUND"})


@pytest.fixture
def server():
    return TheirServer()


@pytest.fixture
def swift(server):
    with httpx.Client(base_url="https://swift.example/v1", transport=httpx.MockTransport(server)) as http:
        yield Swift(http)


@pytest.fixture(params=["swift", "paper"])
def courier(request):
    return request.getfixturevalue("swift") if request.param == "swift" else PaperCourier()


# ----- the promises, for each of them -----
def test_a_booked_parcel_has_a_number_and_a_state(courier):
    tracking = courier.book(MINE)
    assert isinstance(tracking, str) and tracking and courier.state(tracking) == "booked"


def test_the_same_order_is_booked_once(courier):
    other = Parcel("A-1043", "Riyadh", "+966500000043", 500)
    assert courier.book(MINE) == courier.book(MINE) != courier.book(other)


def test_a_city_to_which_nobody_drives_is_refused(courier):
    with pytest.raises(CourierRefused, match="A-1042"):
        courier.book(Parcel("A-1042", "Atlantis", "+966500000042", 1250))


def test_a_number_that_is_not_theirs_is_refused(courier):
    with pytest.raises(CourierRefused):
        courier.state("nothing")


# ----- only for the real one: its words -----
def test_what_we_send_is_in_their_words(swift, server):
    swift.book(MINE)
    assert json.loads(server.seen[0].content) == {"ref": "A-1042", "dest": "Jeddah", "mobile": "+966500000042", "weight_kg": 1.25}


@pytest.mark.parametrize("broken", [httpx.ConnectTimeout("slow"), httpx.ConnectError("no road"), httpx.Response(503), httpx.Response(429)])
def test_later_is_another_error_than_no(swift, server, broken):
    server.broken = broken
    with pytest.raises(CourierDown, match="book A-1042"):
        swift.book(MINE)


@pytest.mark.parametrize("broken", [httpx.Response(200, json={"awb": 1, "status": "HELD"}), httpx.Response(200, json=[]), httpx.Response(200, text="<html>"), httpx.Response(200, json={})])
def test_a_word_that_we_do_not_know_is_not_guessed(swift, server, broken):
    server.broken = broken
    with pytest.raises(CourierRefused, match="do not understand"):
        swift.state("7000")


def test_their_library_has_one_door():
    """Only couriers.py may know httpx. Whoever needs it at a second place has gone around the door."""
    def imports(file):
        for node in ast.walk(ast.parse(file.read_text("utf-8"))):
            if isinstance(node, ast.Import):
                yield from (name.name.split(".")[0] for name in node.names)
            elif isinstance(node, ast.ImportFrom) and not node.level:
                yield node.module.split(".")[0]
    here = Path(__file__).parent
    assert [file.name for file in here.glob("*.py") if "httpx" in imports(file) and not file.name.startswith("test_")] == ["couriers.py"]`, { show: 1 })
  ],
  words: [
    W('adapter', 'يحوّل شكلاً موجوداً إلى الشكل الذي تحتاج إليه', 'it turns a shape that exists into the one that you need', 'Each courier has an adapter of ten lines.'),
    W('facade', 'باب بسيط أمام شيء معقد', 'a simple door in front of something complicated', 'The facade hides five calls behind one.'),
    W('anti-corruption layer', 'مكان يترجم كلمات غيرك قبل أن تدخل', 'a place that translates the words of others before they come in', 'Their status codes end at the anti-corruption layer.'),
    W('vendor', 'شركة تبيعك خدمة أو برنامجاً', 'a company that sells you a service or a program', 'We may change the vendor next year.'),
    W('serial port', 'منفذ ترسل عليه الأجهزة بايتاً بعد بايت', 'a port on which devices send one byte after the other', 'The scale is connected to a serial port.'),
    W('hardware', 'ما تستطيع أن تلمسه من الحاسوب وأجهزته', 'the parts of a computer and its devices that you can touch', 'The tests run without any hardware.')
  ],
  read: [
    R('Microsoft: Anti-corruption Layer pattern', 'https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer', 'اقرأ قسم المشاكل: ما الثمن الذي تدفعه لطبقة كهذه؟', 'Read the part about issues: what is the price of such a layer?'),
    R('Python: Exception chaining', 'https://docs.python.org/3/tutorial/errors.html#exception-chaining', 'شغّل المثالين على الصفحة، وقارن الجملة التي بين الخطأين في كل مرة.', 'Run both examples of the page, and compare the sentence between the two errors.')
  ],
  challenge: B('اختر خدمة خارجية واحدة في مشروعك. اكتب على ورقة، دون أن تفتح كودها، ما يحتاج إليه عملك منها بكلماتك: دالتان أو ثلاث. ثم اكتب الـ adapter، وجدول الكلمات، وخطأين اثنين: «لاحقاً» و«لا». واجعل كل كلمة مجهولة تقف. في النهاية شغّل `grep` عن اسم مكتبتهم: يجب أن يبقى ملف واحد. ثم اكتب نسخة من ورق، وشغّل عليها الاختبارات نفسها. واكتب: أي كلمة من كلماتهم كانت قد وصلت إلى أبعد مكان في كودك؟',
        'Choose one outside service of your project. Write down on paper, without opening its code, what your work needs from it, in your words: two or three functions. Then write the adapter, the table of words, and two errors: “later” and “no”. Let each unknown word stop it. At the end run a `grep` for the name of their library: one file should be left. Then write a copy made of paper, and run the same tests on it. And write down: which of their words had got farthest into your code?'),
  quiz: [
    Q(B('من يقرر أي دوال تكون في الاتفاق `Courier`؟', 'Who decides which functions are in the agreement `Courier`?'), [
      B('ما يحتاج إليه المتجر', 'what the shop needs'),
      B('مكتبة أكبر شركة توصيل', 'the library of the largest courier'),
      B('كل ما تعرفه الشركات معاً', 'all that the companies know together'),
      B('أداة تقرأ توثيقهم', 'a tool that reads their documentation')
    ], B('دالتان بكلمات المتجر. وإلا امتلأت الشركة الثانية بـ `NotImplementedError`.', 'Two functions in the words of the shop. Otherwise the second company is full of `NotImplementedError`.')),
    T(B('الشركة أضافت كلمة ولم تخبر أحداً. اكتب ما يطبعه الكود.\n\n```python\nwords = {"DLV": "delivered", "OFD": "on the way"}\nprint(words.get("RETURNED", "on the way"))\n```', 'The company has added a word, and told nobody. Write what the code prints.\n\n```python\nwords = {"DLV": "delivered", "OFD": "on the way"}\nprint(words.get("RETURNED", "on the way"))\n```'), ['on the way'], B('الطرد رجع، والمتجر يقول إنه في الطريق. كلمة مجهولة يجب أن تقف، لا أن تُخمّن.', 'The parcel came back, and the shop says that it is on its way. An unknown word has to stop, and not be guessed.'), {}, `words = {"DLV": "delivered", "OFD": "on the way"}
print(words.get("RETURNED", "on the way"))`),
    Q(B('ما الفرق بين adapter وfacade؟', 'What is the difference between an adapter and a facade?'), [
      B('الأول يغيّر الشكل، والثاني يبسّط', 'the first changes a shape, and the second makes it simple'),
      B('الأول للأجهزة، والثاني للشبكة', 'the first is for devices, and the second for the network'),
      B('الأول صنف، والثاني دالة دائماً', 'the first is a class, and the second is always a function'),
      B('لا فرق، فهما اسمان لشيء واحد', 'there is none, as they are two names for the same thing')
    ], B('الـ adapter يلائم اتفاقاً عندك. والـ facade باب واحد أمام خطوات كثيرة.', 'An adapter fits an agreement of yours. A facade is one door in front of many steps.')),
    T(B('أين السبب؟ اكتب ما يطبعه الكود.\n\n```python\ndef call():\n    raise TimeoutError("slow")\ntry:\n    try:\n        call()\n    except TimeoutError as error:\n        raise RuntimeError("book A-1: no answer") from error\nexcept RuntimeError as error:\n    print(type(error.__cause__).__name__)\n```', 'Where is the reason? Write what the code prints.\n\n```python\ndef call():\n    raise TimeoutError("slow")\ntry:\n    try:\n        call()\n    except TimeoutError as error:\n        raise RuntimeError("book A-1: no answer") from error\nexcept RuntimeError as error:\n    print(type(error.__cause__).__name__)\n```'), ['TimeoutError'], B('`from error` يبقي القديم في `__cause__`، فترى في السجل الاثنين.', '`from error` keeps the old one in `__cause__`, so you see both in the log.'), {}, `def call():
    raise TimeoutError("slow")
try:
    try:
        call()
    except TimeoutError as error:
        raise RuntimeError("book A-1: no answer") from error
except RuntimeError as error:
    print(type(error.__cause__).__name__)`),
    Q(B('حجزت، وجاء `TimeoutError`. ماذا تعرف؟', 'You booked, and got a `TimeoutError`. What do you know?'), [
      B('لا أعرف هل حُجز أم لا', 'I do not know whether it is booked'),
      B('لم يُحجز، فأعيد بأمان', 'it is not booked, so I can safely try again'),
      B('حُجز، وضاع الرقم فقط', 'it is booked, and only the number is lost'),
      B('الشركة رفضت الطلب', 'the company has refused the order')
    ], B('قد يضيع الطلب في الذهاب أو الجواب في العودة. لهذا يرافق كل حجز `Idempotency-Key`.', 'The request may get lost on the way there, or the answer on the way back. This is why an `Idempotency-Key` goes with each booking.')),
    Q(B('لماذا القرار `decide` دالة بلا ميزان؟', 'Why is the decision `decide` a function without a scale?'), [
      B('كي أختبر كل حالة بسطر، بلا جهاز', 'so that each case is a line in a test, without a device'),
      B('كي يعمل الميزان أسرع في الليل', 'so that the scale works faster in the night'),
      B('لأن Python لا تقرأ المنافذ في صنف', 'because Python cannot read a port in a class'),
      B('كي يحفظ آخر وزن بين القراءات', 'so that it keeps the last weight between two readings')
    ], B('أرقام تدخل وكلمة تخرج. والجزء الذي يلمس الجهاز رقيق، لا تفكير فيه.', 'Numbers go in, and a word comes out. The part that touches the device is thin, and there is no thinking in it.')),
    T(B('إعادة داخل إعادة. كم استدعاء؟ اكتب ما يطبعه الكود.\n\n```python\ncalls = []\ndef retry(call):\n    def again():\n        for _ in range(3):\n            call()\n    return again\nretry(retry(lambda: calls.append(1)))()\nprint(len(calls))\n```', 'A retry in a retry. How many calls are there? Write what the code prints.\n\n```python\ncalls = []\ndef retry(call):\n    def again():\n        for _ in range(3):\n            call()\n    return again\nretry(retry(lambda: calls.append(1)))()\nprint(len(calls))\n```'), ['9'], B('3 × 3. ومكتبة HTTP في الداخل قد تعيد وحدها أيضاً، فتصير 27.', '3 × 3. And the HTTP library inside may try again by itself, which makes 27.'), {}, `calls = []
def retry(call):
    def again():
        for _ in range(3):
            call()
    return again
retry(retry(lambda: calls.append(1)))()
print(len(calls))`),
    Q(B('تريد أن تعرف كم انتظر العميل. أين تضع القياس؟', 'You want to know how long the customer waited. Where do you put the clock?'), [
      B('في الخارج، حول الإعادة كلها', 'outside, around the whole retry'),
      B('في الداخل، عند كل محاولة', 'inside, at each of the tries'),
      B('داخل الـ adapter، بعد الجواب', 'in the adapter, after the answer'),
      B('في الخادم الذي عندهم', 'on the server that they have')
    ], B('القياس في الداخل يقول كم تأخذ محاولة واحدة، وهذا سؤال آخر.', 'A clock on the inside says how long one try takes, and this is another question.')),
    O(B('وصلت رسالة من شركة التوصيل. رتّب طريقها.', 'A message from the courier has arrived. Put its way in order.'), [
      B('تُحفظ كما جاءت، للأيام القادمة', 'It is kept as it came, for the days to come'),
      B('يقرأ المترجم الحقول الخمسة التي نحتاج إليها', 'The translator reads the five fields that we need'),
      B('كلمة مجهولة: يقف، ويسأل إنساناً', 'An unknown word: it stops, and asks a person'),
      B('يخرج كائن بكلماتنا: هللات وUTC', 'A thing in our words comes out: halalas and UTC'),
      B('يقرر كود المتجر ما يفعله', 'The code of the shop decides what to do')
    ], B('كل ما بعد المترجم لا يعرف اسم الشركة. والرسالة الأصلية هي الدليل يوم يختلف الحساب.', 'Nothing after the translator knows the name of the company. And the message as it came is the proof on the day on which the sums differ.'))
  ]
};
