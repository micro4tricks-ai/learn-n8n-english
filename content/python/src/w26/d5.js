// Python week 26, day 5 — the border of the program: parse and do not only validate, Pydantic outside and dataclasses inside, choosing a shape by a field, there and back again, formats that change.
// Checked 2026-12-30 with Python 3.14.10 and Pydantic 2.13.4 here, and with Python 3.14.2 and Pydantic 2.12.5 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حدود البرنامج: ما يدخل وما يخرج', 'The border of the program: what comes in, and what goes out'),
  goal: B('تبني باباً واحداً لكل ما يأتي من الخارج: يفحص مرة، ويقول كل المشكلات معاً، ويعطي الداخل كائنات صحيحة فقط. وتغيّر شكل البيانات دون أن تكسر القديم.',
    'You build one door for all that comes from outside: it checks once, names all problems together, and gives the inside only right objects. And you change the form of the data without breaking the old one.'),
  learn: [
    L(B('حوّل، ولا تكتف بالفحص', 'Turn it into something, do not only check it'),
      B('قارن بين هاتين:\n\n```\ndef is_valid(raw: dict) -> bool: ...\ndef parse_order(raw: object) -> Order: ...\n```\n\nالأولى تقول «نعم» ثم **ترمي ما عرفته**. ما زال في يدك قاموس، والدالة التالية لا تعلم أنه فُحص، فتفحص ثانية أو تنسى. والثانية تعيد `Order`، ووجوده دليل على أنه فُحص. ومن يطلب `Order` لا يستطيع أن يأخذ ما لم يمر من الباب.\n\nهذه الفكرة لها اسم مشهور: **parse, don’t validate**.\n\n**وقل كل المشكلات معاً.** من أرسل خمسة أخطاء لا يريد أن يعرفها في خمس محاولات. اجمعها في قائمة، ثم ارفع خطأ واحداً يحملها:\n\n```\nproblems: list[str] = []\n...\nif problems:\n    raise Refused(problems)\nreturn Order(...)\n```\n\nو**أين** الخطأ أهم من **ما** هو: `lines[2].quantity: must be above zero` تكفي لمن يصلحه.\n\n**وماذا لا يُفحص هنا؟** ما يحتاج إلى قاعدة بيانات: هل الصنف متوفر؟ هذا سؤال عمل، ومكانه القلب. الباب يسأل عن الشكل فقط.\n\nهذا الدرس بلا مكتبة، لتعرف ما تفعله Pydantic بدلاً منك.',
        'Compare these two:\n\n```\ndef is_valid(raw: dict) -> bool: ...\ndef parse_order(raw: object) -> Order: ...\n```\n\nThe first one says “yes”, and then **throws away what it learned**. You still hold a dictionary, and the next function does not know that it was checked. So it checks again, or forgets to. The second one returns an `Order`, and the fact that there is one proves that it was checked. Whoever asks for an `Order` cannot get something that did not come through the door.\n\nThe idea has a well-known name: **parse, don’t validate**.\n\n**And name all problems together.** Whoever sent five mistakes does not want to learn about them in five tries. Collect them in a list, and then raise one error that carries them:\n\n```\nproblems: list[str] = []\n...\nif problems:\n    raise Refused(problems)\nreturn Order(...)\n```\n\n**Where** the mistake is matters more than **what** it is: `lines[2].quantity: must be above zero` is enough for whoever repairs it.\n\n**And what is not checked here?** What needs a database: is the item in the store? That is a question of the business, and its place is the heart. The door asks only about the shape.\n\nThis lesson uses no library, so that you see what Pydantic does for you.'),
      `from dataclasses import dataclass

class Refused(ValueError):
    def __init__(self, problems: list[str]) -> None:
        super().__init__("; ".join(problems))
        self.problems = problems

@dataclass(frozen=True)
class Line:
    sku: str
    quantity: int

@dataclass(frozen=True)
class Order:
    customer: str
    lines: tuple[Line, ...]

def parse_order(raw: object) -> Order:
    if not isinstance(raw, dict):
        raise Refused([f"an order must be an object, not {type(raw).__name__}"])
    problems: list[str] = []
    customer = raw.get("customer")
    if not isinstance(customer, str) or not customer.strip():
        problems.append("customer: must be a text that is not empty")
    given = raw.get("lines")
    if not isinstance(given, list) or not given:
        problems.append("lines: must have at least one line")
        given = []
    lines = []
    for place, item in enumerate(given):
        match item:
            case {"sku": str(sku), "quantity": int(quantity)} if sku and quantity > 0:
                lines.append(Line(sku, quantity))
            case {"sku": str(sku), "quantity": _} if sku:
                problems.append(f"lines[{place}].quantity: must be a whole number above zero")
            case _:
                problems.append(f"lines[{place}]: needs a sku and a quantity")
    if problems:
        raise Refused(problems)
    return Order(str(customer).strip(), tuple(lines))

print(parse_order({"customer": " Sara ", "lines": [{"sku": "P1", "quantity": 2}]}))
for raw in ({"customer": "", "lines": [{"sku": "P1", "quantity": "2"}, {"quantity": 1}]}, {"customer": "Omar"}, ["P1"]):
    try:
        parse_order(raw)
    except Refused as error:
        print("refused:", *error.problems, sep="\\n   - ")`,
      B('الباب يفحص، ويعيد القاموس نفسه. بعد ثلاثة أشهر أضاف زميل طريقاً ثانياً لاستيراد ملف، ونسي الفحص. لا شيء منعه: النوع `dict` في الحالتين.', 'The door checked, and gave back the same dictionary. Three months later a colleague added a second way in, for a file, and forgot the check. Nothing stopped them: the type was `dict` in both cases.'), { run: 1 }),
    L(B('Pydantic في الخارج، و`dataclass` في الداخل', 'Pydantic outside, a `dataclass` inside'),
      B('عرفت نماذج Pydantic في الأسبوع 21. فلماذا لا نستعملها في كل مكان؟ لأن للاثنين عملاً مختلفاً:\n\n| | نموذج الحدود | كائن القلب |\n|---|---|---|\n| يصف | ما يرسله **غيرك** | ما يعنيه **لك** |\n| يتغير حين | يغيّر غيرك شكله | يتغير عملك |\n| فيه | أسماء غيرك: `custName` | أسماؤك، ومعها القواعد |\n| أداته | Pydantic | `dataclass` ثابت |\n\nوبينهما دالة صغيرة تحمل من هنا إلى هناك:\n\n```\nclass OrderIn(BaseModel):\n    custName: str\n    totalSar: Decimal\n\n    def to_order(self) -> Order:\n        return Order(self.custName, Money.riyals(self.totalSar))\n```\n\nفإن غيّرت الشركة `custName` إلى `customer_name` غداً، تغيّر سطر واحد. ومن دون هذا الفصل كان `custName` في كل ملف عندك.\n\n**لا تكتب الفصل قبل أن تحتاج إليه.** نموذج واحد يكفي حين يكون الشكل شكلك أنت، والبرنامج صغيراً. وعلامة الحاجة: أسماء غريبة في قلب البرنامج، أو `if` عن شكل رد خدمة داخل حساب.\n\n**قاعدة تتكرر؟** ضعها في نوع: \n\n```\nSku = Annotated[str, Field(pattern=r"^P\\d+$")]\nHalalas = Annotated[int, Field(ge=0)]\n```\n\nثم `sku: Sku` في كل نموذج. `Annotated` تحمل النوع ومعه ملاحظات، تقرؤها Pydantic ولا يهتم بها غيرها.\n\nوتستطيع Pydantic أن تفحص `dataclass` عادياً أيضاً: `TypeAdapter(Order).validate_python(raw)`.',
        'You met the models of Pydantic in week 21. So why not use them everywhere? Because the two have different work:\n\n| | A model at the border | An object of the heart |\n|---|---|---|\n| It describes | what **others** send | what it means **to you** |\n| It changes when | they change their form | your business changes |\n| It has | their names: `custName` | your names, and your rules |\n| Its tool | Pydantic | a frozen `dataclass` |\n\nBetween them is a small function that carries from here to there:\n\n```\nclass OrderIn(BaseModel):\n    custName: str\n    totalSar: Decimal\n\n    def to_order(self) -> Order:\n        return Order(self.custName, Money.riyals(self.totalSar))\n```\n\nIf the company turns `custName` into `customer_name` tomorrow, one line changes. Without this separation, `custName` would be in each file that you have.\n\n**Do not write the separation before you need it.** One model is enough when the form is your own and the program is small. The sign that you need it: strange names in the heart of the program, or an `if` about the form of somebody’s answer in the middle of a calculation.\n\n**A rule that comes back?** Put it into a type:\n\n```\nSku = Annotated[str, Field(pattern=r"^P\\d+$")]\nHalalas = Annotated[int, Field(ge=0)]\n```\n\nand then `sku: Sku` in each model. An `Annotated` carries a type with notes on it, which Pydantic reads and nobody else minds.\n\nPydantic can check an ordinary `dataclass` too: `TypeAdapter(Order).validate_python(raw)`.'),
      `from dataclasses import dataclass
from decimal import Decimal
from typing import Annotated

from pydantic import BaseModel, Field, TypeAdapter, ValidationError

@dataclass(frozen=True)
class Line:
    sku: str
    halalas: int

@dataclass(frozen=True)
class Order:                                   # the heart: our names, and no Pydantic
    customer: str
    lines: tuple[Line, ...]

    @property
    def total(self) -> int:
        return sum(line.halalas for line in self.lines)

Sku = Annotated[str, Field(pattern=r"^P\\d+$")]
Riyals = Annotated[Decimal, Field(ge=0, max_digits=9, decimal_places=2)]

class ItemIn(BaseModel):                       # the border: their names
    itemCode: Sku
    priceSar: Riyals

class OrderIn(BaseModel):
    custName: str = Field(min_length=2)
    items: list[ItemIn] = Field(min_length=1, max_length=100)

    def to_order(self) -> Order:
        return Order(self.custName, tuple(Line(i.itemCode, int(i.priceSar * 100)) for i in self.items))

order = OrderIn.model_validate_json('{"custName": "Sara", "items": [{"itemCode": "P1", "priceSar": "12.50"}, {"itemCode": "P7", "priceSar": 8}]}').to_order()
print(order)
print(order.total)

try:
    OrderIn.model_validate({"custName": "S", "items": [{"itemCode": "X1", "priceSar": "1.234"}]})
except ValidationError as error:
    for problem in error.errors():
        print(".".join(str(part) for part in problem["loc"]), "|", problem["msg"])

print(TypeAdapter(Line).validate_python({"sku": "P1", "halalas": "50"}))`,
      B('استعملت نموذج رد البنك في كل البرنامج. غيّر البنك حقلاً واحداً في نسخته الجديدة، فتغير 34 ملفاً في يوم واحد، وفي يوم عطلة.', 'You used the model of the bank’s answer all through the program. The bank changed one field in its new version, and 34 files had to change in a day, on a holiday.'), { run: 1 }),
    L(B('شكل يحدده حقل: أي حدث وصل؟', 'A shape that a field decides: which event is it?'),
      B('عنوان واحد يستقبل أحداثاً مختلفة، ولكل حدث حقول أخرى:\n\n```\n{"kind": "paid", "order": "A-1", "halalas": 9000}\n{"kind": "shipped", "order": "A-1", "tracking": "SM-1"}\n```\n\nنموذج لكل حدث، وفي كل واحد حقل `Literal` يميزه. ثم قل لـ Pydantic أي حقل يقرر:\n\n```\nclass Paid(BaseModel):\n    kind: Literal["paid"]\n    ...\n\nEvent = Annotated[Paid | Shipped, Field(discriminator="kind")]\nevents = TypeAdapter(Event)\nevents.validate_json(text)      # Paid أو Shipped\n```\n\nتقرأ `kind` أولاً، ثم تفحص بنموذج واحد. فيأتي الخطأ عن الحدث الصحيح. ومن دون `discriminator` تجرب كل النماذج، وتعطيك أخطاءها جميعاً.\n\nثم `match event:` ومعها `assert_never`، كما تعلمت.\n\n**وحدث لا تعرفه؟** سيأتي. الخدمة ستضيف أحداثاً ولن تسألك. إن رفضته بـ 422 أعادت إرساله ساعات، وقد توقف الـ webhook كله. القاعدة:\n\n- نوع **لا تعرفه**: اكتبه في السجل، ورد بـ 200.\n- نوع تعرفه **وشكله مكسور**: خطأ حقيقي. احفظ النص، ونبّه نفسك.\n\nفافصل السؤالين: اقرأ `kind` وحدها أولاً.',
        'One address receives different events, and each has other fields:\n\n```\n{"kind": "paid", "order": "A-1", "halalas": 9000}\n{"kind": "shipped", "order": "A-1", "tracking": "SM-1"}\n```\n\nWrite a model for each event, with a `Literal` field that tells it apart. Then tell Pydantic which field decides:\n\n```\nclass Paid(BaseModel):\n    kind: Literal["paid"]\n    ...\n\nEvent = Annotated[Paid | Shipped, Field(discriminator="kind")]\nevents = TypeAdapter(Event)\nevents.validate_json(text)      # a Paid or a Shipped\n```\n\nIt reads the `kind` first, and then checks with one model. So the error is about the right event. Without the `discriminator` it tries all of the models, and gives you the errors of each.\n\nThen comes `match event:` with an `assert_never`, as you have learned.\n\n**And an event that you do not know?** One will come. The service will add events, and will not ask you. If you refuse it with a 422, it is sent again for hours, and the whole webhook may be turned off. The rule:\n\n- A kind that you **do not know**: write it to the log, and answer with 200.\n- A kind that you know, **in a broken shape**: a real error. Keep the text, and warn yourself.\n\nSo keep the two questions apart: read only the `kind` first.'),
      `import json
from typing import Annotated, Literal, assert_never

from pydantic import BaseModel, Field, TypeAdapter, ValidationError

class Paid(BaseModel):
    kind: Literal["paid"]
    order: str
    halalas: int = Field(gt=0)

class Shipped(BaseModel):
    kind: Literal["shipped"]
    order: str
    tracking: str

type Known = Paid | Shipped
EVENTS: TypeAdapter[Known] = TypeAdapter(Annotated[Paid | Shipped, Field(discriminator="kind")])
KINDS = {"paid", "shipped"}

def act(event: Known) -> str:
    match event:
        case Paid():
            return f"{event.order}: got {event.halalas / 100:.2f}"
        case Shipped():
            return f"{event.order}: on its way, {event.tracking}"
        case _:
            assert_never(event)

def receive(text: str) -> tuple[int, str]:
    raw: object = json.loads(text)
    kind = raw.get("kind") if isinstance(raw, dict) else None
    if isinstance(kind, str) and kind not in KINDS:
        return 200, f"left out: a {kind!r} event is new to us"
    try:
        return 200, act(EVENTS.validate_python(raw))
    except ValidationError as error:
        first = error.errors()[0]
        return 422, f"{'.'.join(str(p) for p in first['loc']) or 'event'}: {first['msg']}"

for text in ('{"kind": "paid", "order": "A-1", "halalas": 9000}', '{"kind": "shipped", "order": "A-1", "tracking": "SM-1"}',
             '{"kind": "gift_card_used", "code": "X"}', '{"kind": "paid", "order": "A-1", "halalas": -5}', '{"order": "A-1"}'):
    print(*receive(text))`,
      B('رددت بخطأ على كل حدث جديد من بوابة الدفع. بعد ثلاثة أيام أوقفت البوابة العنوان كله، ومعه أحداث الدفع التي تعرفها.', 'You answered each new event of the payment gateway with an error. After three days the gateway turned off the whole address, together with the payment events that you do know.'), { run: 1 }),
    L(B('ذهاب وعودة', 'There, and back again'),
      B('كائن القلب فيه `Decimal` و`date` و`StrEnum` وكائنات داخل كائنات. و`json.dumps` لا تعرف أكثرها. فتحتاج إلى طريقين: إلى JSON، ومنه.\n\n**اختبار واحد يحرس الاثنين معاً، ويُكتب في سطر:**\n\n```\nassert from_json(to_json(order)) == order\n```\n\nإن نسيت حقلاً في أحد الطريقين فشل. وهو أنفع اختبار في هذا الباب، لأنه لا يعرف شيئاً عن الحقول: أضف حقلاً غداً ويبقى يعمل. ومعه أمثلة صعبة: نص عربي، ومبلغ `0.10`، وقائمة فارغة، و`None`.\n\n**ما يضيع في الطريق عادة:**\n\n| في بايثون | في JSON | الخطر |\n|---|---|---|\n| `Decimal("0.10")` | نص `"0.10"` | رقم عشري يفقد الدقة |\n| `date` | نص `"2027-03-04"` | يوم وشهر مقلوبان |\n| `tuple` | قائمة | يعود `list`، فلا يساوي الأصل |\n| مفتاح `int` في قاموس | نص | `{1: …}` تعود `{"1": …}` |\n| وقت بلا منطقة | نص بلا منطقة | يقرؤه غيرك بتوقيته |\n\n`TypeAdapter` تفعل الطريقين لـ `dataclass` عادي، وتعرف الأنواع كلها:\n\n```\nadapter = TypeAdapter(Order)\ntext = adapter.dump_json(order)\nadapter.validate_json(text) == order\n```\n\nفيبقى القلب بلا Pydantic، والملف الذي يحفظ وحده يستوردها.',
        'An object of the heart has a `Decimal`, a `date`, a `StrEnum`, and objects inside objects. `json.dumps` does not know most of them. So you need two ways: into JSON, and out of it.\n\n**One test guards both, and it is one line:**\n\n```\nassert from_json(to_json(order)) == order\n```\n\nIf you forgot a field on either way, it fails. It is the most useful test in this area, because it knows nothing about the fields: add one tomorrow, and it still works. Give it hard examples: Arabic text, an amount of `0.10`, an empty list, a `None`.\n\n**What mostly gets lost on the way:**\n\n| In Python | In JSON | The danger |\n|---|---|---|\n| `Decimal("0.10")` | the text `"0.10"` | as a number it loses its exactness |\n| a `date` | the text `"2027-03-04"` | day and month changed over |\n| a `tuple` | a list | it returns as a `list`, and is not equal |\n| an `int` key of a dictionary | a text | `{1: …}` returns as `{"1": …}` |\n| a time without a zone | a text without a zone | others read it in their own time |\n\nA `TypeAdapter` goes both ways for an ordinary `dataclass`, and knows all of these types:\n\n```\nadapter = TypeAdapter(Order)\ntext = adapter.dump_json(order)\nadapter.validate_json(text) == order\n```\n\nSo the heart stays without Pydantic, and only the file that stores things imports it.'),
      `import json
from dataclasses import dataclass
from datetime import date
from decimal import Decimal
from enum import StrEnum

from pydantic import TypeAdapter

class Status(StrEnum):
    NEW = "new"
    PAID = "paid"

@dataclass(frozen=True)
class Order:
    number: str
    total: Decimal
    day: date
    status: Status = Status.NEW
    notes: tuple[str, ...] = ()

ORDER = TypeAdapter(Order)

def to_json(order: Order) -> str:
    return ORDER.dump_json(order, indent=None).decode("utf-8")

def from_json(text: str) -> Order:
    return ORDER.validate_json(text)

order = Order("A-1", Decimal("0.10"), date(2027, 3, 4), Status.PAID, ("call first",))
print(to_json(order))
for example in (order, Order("A-2", Decimal("1250.00"), date(2028, 2, 29)), Order("طلب-3", Decimal(0), date(2027, 1, 1), notes=("", "«»"))):
    assert from_json(to_json(example)) == example
print("there and back: equal for all three")

careless = json.loads(json.dumps({"total": float(Decimal("0.10")) * 3, "notes": ("a",), "stock": {1: 5}}))
print(careless)`,
      B('حفظت المبالغ `float` في JSON. بعد آلاف السطور صار المجموع `18450.299999999996`، والمطابقة مع البنك فشلت بفرق هللة.', 'You stored the amounts as a `float` in JSON. After thousands of lines the sum was `18450.299999999996`, and the comparison with the bank failed by one halala.'), { run: 1 }),
    L(B('الشكل سيتغير: كيف لا تكسر القديم؟', 'The form will change: how do you not break the old one?'),
      B('حفظت عندك ألف ملف بشكل اليوم. وغداً تريد حقلاً جديداً، أو تقسم الاسم إلى اثنين. الملفات القديمة لن تتغير وحدها.\n\n**1. ضع رقماً للشكل من أول يوم:** `{"version": 1, ...}`. سطر لا يكلف شيئاً، وغيابه يكلف كثيراً.\n\n**2. ارفع القديم خطوة بعد خطوة، ثم افحص.** دالة صغيرة لكل قفزة، والنموذج واحد: الأحدث.\n\n```\nUPGRADES = {1: from_1_to_2, 2: from_2_to_3}\nwhile raw["version"] < LATEST:\n    raw = UPGRADES[raw["version"]](raw)\n```\n\nفلا يعرف القلب أن هناك شكلاً قديماً. ونسخة **أحدث** مما تعرفه خطأ واضح: «حدّث البرنامج».\n\n**3. تغييرات آمنة وأخرى لا:**\n\n| آمن | يكسر |\n|---|---|\n| حقل جديد له قيمة افتراضية | حذف حقل |\n| قيمة جديدة، إن كان القارئ يتحملها | تغيير اسم أو نوع أو **وحدة** |\n\n**4. صارم أم متسامح مع حقول لا تعرفها؟**\n\n- ملف إعدادات كتبه إنسان: `extra="forbid"`. الخطأ الإملائي يظهر.\n- رد خدمة: `extra="ignore"` (وهي الافتراضية). سيضيفون حقولاً، ولا شأن لك بها.\n\n**5. احفظ مثالاً حقيقياً من كل نسخة** في مجلد الاختبارات، واختباراً يقرؤها كلها. لا تعدّل هذه الملفات أبداً.\n\nوقيمة لا تعرفها في `StrEnum` من خدمة غيرك: اجعل لها مكاناً، `UNKNOWN`، بـ `_missing_`، واكتبها في السجل.',
        'You have stored a thousand files in the form of today. Tomorrow you want a new field, or to split a name into two. The old files will not change by themselves.\n\n**1. Give the form a number from the first day:** `{"version": 1, ...}`. It is a line that costs nothing, and leaving it out costs a lot.\n\n**2. Lift the old one step by step, and then check it.** Write a small function for each step, and have only one model: the latest.\n\n```\nUPGRADES = {1: from_1_to_2, 2: from_2_to_3}\nwhile raw["version"] < LATEST:\n    raw = UPGRADES[raw["version"]](raw)\n```\n\nSo the heart does not know that there was an old form. And a version **newer** than you know is a clear error: “update the program”.\n\n**3. Some changes are safe, and others not:**\n\n| Safe | It breaks things |\n|---|---|\n| a new field with a default | removing a field |\n| a new value, if the reader can bear it | another name, type or **unit** |\n\n**4. Strict, or gentle, about fields that you do not know?**\n\n- A settings file that a person wrote: `extra="forbid"`. A spelling mistake shows.\n- The answer of a service: `extra="ignore"` (which is the default). They will add fields, and that is none of your business.\n\n**5. Keep a real example of each version** in the folder of the tests, with a test that reads all of them. Never change these files.\n\nAs for a value that you do not know in a `StrEnum` from somebody else’s service: give it a place, `UNKNOWN`, with `_missing_`, and write it to the log.'),
      `from enum import StrEnum

from pydantic import BaseModel, ConfigDict, ValidationError

class Status(StrEnum):
    NEW = "new"
    PAID = "paid"
    UNKNOWN = "unknown"

    @classmethod
    def _missing_(cls, value):
        print(f"  log: a status that we do not know: {value!r}")
        return cls.UNKNOWN

class Saved(BaseModel):                        # only the latest form
    model_config = ConfigDict(extra="forbid")
    version: int
    first: str
    last: str
    halalas: int
    status: Status = Status.NEW

def from_1_to_2(raw):                          # one name became two
    first, _, last = raw["name"].partition(" ")
    rest = {key: value for key, value in raw.items() if key != "name"}
    return rest | {"version": 2, "first": first, "last": last}

def from_2_to_3(raw):                          # riyals became halalas
    rest = {key: value for key, value in raw.items() if key != "riyals"}
    return rest | {"version": 3, "halalas": round(raw["riyals"] * 100)}

UPGRADES = {1: from_1_to_2, 2: from_2_to_3}
LATEST = 3

def load(raw: dict) -> Saved:
    version = raw.get("version", 1)            # the first files had no number
    if version > LATEST:
        raise ValueError(f"form {version} is newer than this program ({LATEST}): update it")
    while version < LATEST:
        raw = UPGRADES[version](raw)
        version = raw["version"]
    return Saved.model_validate(raw)

for raw in ({"name": "Sara Ali", "riyals": 12.5}, {"version": 2, "first": "Omar", "last": "", "riyals": 3},
            {"version": 3, "first": "Huda", "last": "Saad", "halalas": 700, "status": "on_hold"}):
    print(load(raw))
for raw in ({"version": 9}, {"version": 3, "first": "A", "last": "B", "halalas": 1, "staus": "paid"}):
    try:
        load(raw)
    except ValidationError as error:
        print("refused:", error.errors()[0]["loc"], error.errors()[0]["msg"])
    except ValueError as error:
        print("refused:", error)`,
      B('غيّرت `total` من ريال إلى هللة، وأبقيت الاسم. الملفات القديمة تُقرأ بلا خطأ، ومبيعات العام الماضي صارت جزءاً من مئة.', 'You changed `total` from riyals to halalas, and kept the name. The old files are read without an error, and the sales of last year became a hundredth.'), { run: 1 })
  ],
  practice: [
    P('ارسم مربعاً لبرنامجك، واكتب حوله كل ما يدخل: ملفات، وردود، وبيئة، وما يكتبه إنسان. ضع علامة عند ما له باب يفحص.', 'Draw a box for your program, and write around it all that comes in: files, answers, the environment, what people type. Mark those that have a door with a check.', 'ما لا علامة عنده هو مكان العطل القادم.', 'What has no mark is the place of the next fault.'),
    P('خذ دالة `is_valid_...` عندك، وحوّلها إلى `parse_...` تعيد كائناً أو ترفع خطأ فيه كل المشكلات.', 'Take an `is_valid_...` of yours, and turn it into a `parse_...` that returns an object or raises an error with all of the problems.', 'الدوال التي بعدها لم تعد تفحص شيئاً.', 'The functions behind it no longer check anything.'),
    P('ابحث في قلب مشروعك عن أسماء حقول خدمة أخرى (مثل `custName` أو `orderId`). كم ملفاً فيه؟', 'Search the heart of your project for the field names of another service (such as `custName` or `orderId`). In how many files are they?', 'المطلوب: ملف واحد، وهو الباب.', 'What you want is one file: the door.'),
    P('اكتب اختبار الذهاب والعودة لأهم كائن تحفظه، بخمسة أمثلة منها نص عربي ومبلغ `0.10`.', 'Write the test there and back again for the most important object that you store, with five examples; among them an Arabic text, and an amount of `0.10`.', 'إن فشل فغالباً `tuple` عادت `list`، أو `Decimal` صارت `float`.', 'If it fails, a `tuple` mostly returned as a `list`, or a `Decimal` became a `float`.'),
    P('أرسل إلى الـ webhook في مشروع الأسبوع 21 حدثاً بنوع لا يعرفه. بماذا يرد؟', 'Send the webhook of your project of week 21 an event of a kind that it does not know. What does it answer?', 'المطلوب: 200 وسطر في السجل.', 'What you want: a 200, and a line in the log.'),
    P('أضف `"version": 1` إلى كل ملف JSON يحفظه برنامجك اليوم.', 'Add a `"version": 1` to each JSON file that your program stores today.', 'سطر واحد عند الكتابة، و`raw.get("version", 1)` عند القراءة.', 'One line when writing, and a `raw.get("version", 1)` when reading.')
  ],
  drills: [
    D(B('اكتب `parse_booking(raw)`: يعيد `Booking(name, people, day)` ثابتاً، أو يرفع `Refused` فيه `problems` بكل المشكلات بهذا الترتيب: `name` (نص غير فارغ بعد إزالة المسافات)، `people` (عدد صحيح من 1 إلى 20، وليس `bool`)، `day` (نص تاريخ `2027-03-04`). كل مشكلة تبدأ باسم الحقل ثم `:`.', 'Write `parse_booking(raw)`: it returns a frozen `Booking(name, people, day)`, or raises a `Refused` that has all problems in `problems`, in this order: `name` (a text that is not empty once the spaces are gone), `people` (a whole number from 1 to 20, and not a `bool`), `day` (a text of a date, `2027-03-04`). Each problem begins with the name of the field and a `:`.'),
      `from dataclasses import dataclass
from datetime import date

@dataclass(frozen=True)
class Booking:
    name: str
    people: int
    day: date

class Refused(ValueError):
    pass

def parse_booking(raw):
    if not raw.get("name"):
        raise Refused("name: missing")
    return Booking(raw["name"], int(raw["people"]), date.fromisoformat(raw["day"]))
`,
      { test: `assert parse_booking({"name": " Sara ", "people": 4, "day": "2027-03-04", "note": "x"}) == Booking("Sara", 4, date(2027, 3, 4))
def fields(raw):
    try:
        parse_booking(raw)
    except Refused as error:
        return [p.split(":")[0] for p in error.problems]
    return []
assert fields({}) == ["name", "people", "day"], "all of them together"
assert fields({"name": "  ", "people": 4, "day": "2027-03-04"}) == ["name"]
for people in (0, 21, "4", 2.5, True, None):
    assert fields({"name": "S", "people": people, "day": "2027-03-04"}) == ["people"], f"people: {people!r}"
for day in ("2027-02-30", "tomorrow", 20270304, None, ""):
    assert fields({"name": "S", "people": 1, "day": day}) == ["day"], f"day: {day!r}"
assert fields({"name": 5, "people": 20, "day": "2027-13-01"}) == ["name", "day"]
assert issubclass(Refused, ValueError)
try:
    parse_booking(["Sara"])
except Refused as error:
    assert error.problems
else:
    assert False, "a list is no booking"` },
      [B('`class Refused(ValueError)` مع `__init__(self, problems)` يحفظ القائمة.', '`class Refused(ValueError)`, with an `__init__(self, problems)` that keeps the list.'), B('لـ `people`: ‏`type(people) is int and 1 <= people <= 20`. وللتاريخ `try` حول `date.fromisoformat`، بعد أن تتأكد أنه نص.', 'For `people`: `type(people) is int and 1 <= people <= 20`. For the date, a `try` around `date.fromisoformat`, once you know that it is a text.')],
      `from dataclasses import dataclass
from datetime import date

@dataclass(frozen=True)
class Booking:
    name: str
    people: int
    day: date

class Refused(ValueError):
    def __init__(self, problems):
        super().__init__("; ".join(problems))
        self.problems = problems

def parse_booking(raw):
    if not isinstance(raw, dict):
        raise Refused(["booking: must be an object"])
    problems = []
    name = raw.get("name")
    if not isinstance(name, str) or not name.strip():
        problems.append("name: must be a text that is not empty")
    people = raw.get("people")
    if type(people) is not int or not 1 <= people <= 20:
        problems.append("people: must be a whole number from 1 to 20")
    day = None
    try:
        day = date.fromisoformat(raw["day"]) if isinstance(raw.get("day"), str) else None
    except ValueError:
        pass
    if day is None:
        problems.append("day: must be a date like 2027-03-04")
    if problems:
        raise Refused(problems)
    return Booking(name.strip(), people, day)
`),
    D(B('شركة التوصيل ترسل `{"trackNo": "SM-1", "wt": "2.40", "st": 3}`. اكتب نموذج Pydantic اسمه `ParcelIn` بأسمائهم، و`to_parcel()` تعيد `Parcel(tracking, grams, state)` من القلب: الوزن بالكيلو نص عشري أكبر من صفر، يصير غرامات صحيحة، والحالة 1 `new` و2 `moving` و3 `arrived`، وغيرها خطأ `ValidationError`. حقل إضافي عندهم لا يهم.', 'The courier sends `{"trackNo": "SM-1", "wt": "2.40", "st": 3}`. Write a Pydantic model `ParcelIn` with their names, and a `to_parcel()` that returns a `Parcel(tracking, grams, state)` of the heart: the weight is in kilos, as a decimal text above zero, and becomes whole grams; the state 1 is `new`, 2 is `moving`, 3 is `arrived`, and anything else is a `ValidationError`. One more field on their side does not matter.'),
      `from dataclasses import dataclass
from pydantic import BaseModel

@dataclass(frozen=True)
class Parcel:
    tracking: str
    grams: int
    state: str

class ParcelIn(BaseModel):
    trackNo: str
    wt: float
    st: int

    def to_parcel(self):
        return Parcel(self.trackNo, self.wt, self.st)
`,
      { test: `from pydantic import ValidationError
def read(**changes):
    return ParcelIn.model_validate({"trackNo": "SM-1", "wt": "2.40", "st": 3} | changes).to_parcel()
assert read() == Parcel("SM-1", 2400, "arrived")
assert read(wt="1.001", st=1) == Parcel("SM-1", 1001, "new"), "exact: go through Decimal"
assert read(wt="0.29", st=2) == Parcel("SM-1", 290, "moving")
assert type(read().grams) is int
assert read(carrier="new field") == read(), "a field that they add is left out"
for wrong in ({"wt": "0"}, {"wt": "-1"}, {"wt": "heavy"}, {"st": 9}, {"st": 0}, {"trackNo": ""}):
    try:
        read(**wrong)
    except ValidationError:
        pass
    else:
        assert False, f"the border must refuse {wrong}"` },
      [B('`wt: Decimal = Field(gt=0)`، و`st: Literal[1, 2, 3]`، و`trackNo: str = Field(min_length=1)`.', '`wt: Decimal = Field(gt=0)`, `st: Literal[1, 2, 3]`, and `trackNo: str = Field(min_length=1)`.'), B('`STATES = {1: "new", 2: "moving", 3: "arrived"}` و`int(self.wt * 1000)`.', '`STATES = {1: "new", 2: "moving", 3: "arrived"}`, and `int(self.wt * 1000)`.')],
      `from dataclasses import dataclass
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, Field

STATES = {1: "new", 2: "moving", 3: "arrived"}

@dataclass(frozen=True)
class Parcel:
    tracking: str
    grams: int
    state: str

class ParcelIn(BaseModel):
    trackNo: str = Field(min_length=1)
    wt: Decimal = Field(gt=0)
    st: Literal[1, 2, 3]

    def to_parcel(self) -> Parcel:
        return Parcel(self.trackNo, int(self.wt * 1000), STATES[self.st])
`),
    D(B('اكتب `receive(raw)` لثلاثة أنواع أحداث (`kind`): ‏`message` فيه `text`، و`location` فيه `lat` و`lon` بين حدودهما (90 و180)، و`contact` فيه `phone`. تعيد `("ok", النموذج)` أو `("unknown", النوع)` أو `("broken", أول حقل خاطئ)`. وحدث بلا `kind` نصي هو `("broken", "kind")`.', 'Write `receive(raw)` for three kinds of event (`kind`): a `message` has a `text`, a `location` has a `lat` and a `lon` within their limits (90 and 180), and a `contact` has a `phone`. It returns `("ok", the model)`, `("unknown", the kind)` or `("broken", the first wrong field)`. An event without a `kind` that is a text is `("broken", "kind")`.'),
      `from pydantic import BaseModel

class Event(BaseModel):
    kind: str
    text: str | None = None
    lat: float | None = None
    lon: float | None = None
    phone: str | None = None

def receive(raw):
    return "ok", Event.model_validate(raw)
`,
      { test: `status, event = receive({"kind": "message", "text": "hi", "extra": 1})
assert status == "ok" and event.text == "hi" and not hasattr(event, "lat"), "one model for each kind"
status, event = receive({"kind": "location", "lat": 24.7, "lon": 46.7})
assert (status, event.lat, event.lon) == ("ok", 24.7, 46.7) and not hasattr(event, "text")
assert receive({"kind": "contact", "phone": "+966551234567"})[0] == "ok"
assert receive({"kind": "sticker", "id": 5}) == ("unknown", "sticker")
assert receive({"kind": "location", "lat": 95, "lon": 46.7}) == ("broken", "lat")
assert receive({"kind": "location", "lat": -90, "lon": -180.5}) == ("broken", "lon")
assert receive({"kind": "message"}) == ("broken", "text")
for raw in ({}, {"kind": None}, {"kind": 5}, {"text": "hi"}):
    assert receive(raw) == ("broken", "kind"), raw` },
      [B('قاموس من النوع إلى النموذج يكفي: `MODELS = {"message": Message, ...}`. وهو طريق آخر غير `discriminator`.', 'A dictionary from the kind to the model is enough: `MODELS = {"message": Message, ...}`. It is another way than a `discriminator`.'), B('أول حقل خاطئ: `error.errors()[0]["loc"][0]`.', 'The first wrong field: `error.errors()[0]["loc"][0]`.')],
      `from pydantic import BaseModel, Field, ValidationError

class Message(BaseModel):
    text: str

class Location(BaseModel):
    lat: float = Field(ge=-90, le=90)
    lon: float = Field(ge=-180, le=180)

class Contact(BaseModel):
    phone: str

MODELS = {"message": Message, "location": Location, "contact": Contact}

def receive(raw):
    kind = raw.get("kind")
    if not isinstance(kind, str):
        return "broken", "kind"
    if kind not in MODELS:
        return "unknown", kind
    try:
        return "ok", MODELS[kind].model_validate(raw)
    except ValidationError as error:
        return "broken", error.errors()[0]["loc"][0]
`),
    D(B('بلا مكتبة: اكتب `to_json(invoice)` و`from_json(text)` لهذا الصنف، بحيث يعود الكائن **مساوياً** للأول، والعربي مقروءاً في النص، والمبلغ نصاً لا رقماً.', 'Without a library: write `to_json(invoice)` and `from_json(text)` for this class, so that the object returns **equal** to the first, Arabic can be read in the text, and the amount is a text and not a number.'),
      `import json
from dataclasses import asdict, dataclass
from datetime import date
from decimal import Decimal

@dataclass(frozen=True)
class Invoice:
    number: str
    day: date
    total: Decimal
    notes: tuple[str, ...] = ()
    paid_on: date | None = None

def to_json(invoice):
    return json.dumps(asdict(invoice), default=str)

def from_json(text):
    return Invoice(**json.loads(text))
`,
      { test: `examples = [
    Invoice("F-1", date(2027, 3, 4), Decimal("0.10")),
    Invoice("F-2", date(2028, 2, 29), Decimal("1250.00"), ("call first", "آجل"), date(2028, 3, 1)),
    Invoice("F-3", date(2027, 1, 1), Decimal("0"), ("",)),
]
for invoice in examples:
    back = from_json(to_json(invoice))
    assert back == invoice, f"{invoice} came back as {back}"
    assert isinstance(back.total, Decimal) and str(back.total) == str(invoice.total), "1250.00 keeps its zeros"
    assert isinstance(back.notes, tuple) and isinstance(back.day, date)
    hash(back)
text = to_json(examples[1])
assert "آجل" in text, "Arabic must stay readable"
assert json.loads(text)["total"] == "1250.00", "a text, and not a number"
assert json.loads(to_json(examples[0]))["paid_on"] is None` },
      [B('`ensure_ascii=False` للعربي. و`default=str` تكفي للكتابة.', '`ensure_ascii=False` for Arabic. For writing, `default=str` is enough.'), B('في القراءة حوّل كل حقل: `date.fromisoformat(raw["day"])` و`Decimal(...)` و`tuple(...)`، وانتبه لـ `None`.', 'When reading, convert each field: `date.fromisoformat(raw["day"])`, `Decimal(...)`, `tuple(...)`, and mind the `None`.')],
      `import json
from dataclasses import asdict, dataclass
from datetime import date
from decimal import Decimal

@dataclass(frozen=True)
class Invoice:
    number: str
    day: date
    total: Decimal
    notes: tuple[str, ...] = ()
    paid_on: date | None = None

def to_json(invoice):
    return json.dumps(asdict(invoice), default=str, ensure_ascii=False)

def from_json(text):
    raw = json.loads(text)
    return Invoice(
        number=raw["number"],
        day=date.fromisoformat(raw["day"]),
        total=Decimal(raw["total"]),
        notes=tuple(raw["notes"]),
        paid_on=date.fromisoformat(raw["paid_on"]) if raw["paid_on"] else None,
    )
`),
    D(B('ملفات الإعدادات لها ثلاثة أشكال. اكتب `upgrade(raw)` تعيد الشكل 3 دون أن تغير القاموس الأصلي. 1 (وقد يكون بلا `version`): ‏`{"mail": "a@x.sa"}`. و2: ‏`{"version": 2, "mails": ["a@x.sa"], "minutes": 5}` (الافتراضي 10 لمن جاء من 1). و3: ‏`{"version": 3, "mails": [...], "seconds": 300}`. ونسخة أحدث أو أصغر من 1 ترفع `ValueError`. وأي مفتاح آخر يبقى.', 'The settings files have three forms. Write `upgrade(raw)` that returns form 3 and does not change the original dictionary. 1 (which may have no `version`): `{"mail": "a@x.sa"}`. 2: `{"version": 2, "mails": ["a@x.sa"], "minutes": 5}` (the default is 10 for one that comes from 1). 3: `{"version": 3, "mails": [...], "seconds": 300}`. A newer version, or one below 1, raises a `ValueError`. Any other key stays.'),
      `def upgrade(raw):
    raw["version"] = 3
    raw["mails"] = [raw.pop("mail")]
    raw["seconds"] = 600
    return raw
`,
      { test: `old = {"mail": "a@x.sa", "name": "shop"}
assert upgrade(old) == {"version": 3, "mails": ["a@x.sa"], "seconds": 600, "name": "shop"}
assert old == {"mail": "a@x.sa", "name": "shop"}, "the original stays as it was"
assert upgrade({"version": 1, "mail": "b@x.sa"}) == {"version": 3, "mails": ["b@x.sa"], "seconds": 600}
second = {"version": 2, "mails": ["a@x.sa", "b@x.sa"], "minutes": 5}
assert upgrade(second) == {"version": 3, "mails": ["a@x.sa", "b@x.sa"], "seconds": 300}
assert second["minutes"] == 5
latest = {"version": 3, "mails": [], "seconds": 7, "extra": True}
assert upgrade(latest) == latest
assert upgrade(upgrade(old)) == upgrade(old), "twice is the same as once"
for version in (4, 99, 0, -1):
    try:
        upgrade({"version": version, "mails": []})
    except ValueError as error:
        assert str(version) in str(error), "say which version"
    else:
        assert False, f"version {version} must be refused"` },
      [B('دالة لكل قفزة تعيد قاموساً جديداً، ثم حلقة `while`.', 'One function for each step that returns a new dictionary, and then a `while` loop.'), B('`new = dict(raw)` ثم `new["mails"] = [new.pop("mail")]`: تغيّر النسخة لا الأصل.', '`new = dict(raw)`, and then `new["mails"] = [new.pop("mail")]`: this changes the copy, and not the original.')],
      `def from_1(raw):
    new = dict(raw)
    new["mails"] = [new.pop("mail")]
    return new | {"version": 2, "minutes": 10}

def from_2(raw):
    new = dict(raw)
    new["seconds"] = new.pop("minutes") * 60
    return new | {"version": 3}

STEPS = {1: from_1, 2: from_2}
LATEST = 3

def upgrade(raw):
    version = raw.get("version", 1)
    if not 1 <= version <= LATEST:
        raise ValueError(f"version {version} is not known here (1 to {LATEST})")
    while version < LATEST:
        raw = STEPS[version](raw)
        version = raw["version"]
    return dict(raw)
`)
  ],
  code: [
    C(B('قالب جاهز: كل المشكلات بشكل يقرؤه من أرسل', 'A ready template: all problems, in a form that the sender can read'), `from pydantic import BaseModel, Field, ValidationError

class Customer(BaseModel):
    name: str = Field(min_length=2)
    age: int = Field(ge=18)

def problems_of(error: ValidationError) -> list[str]:
    return [f"{'.'.join(str(part) for part in e['loc']) or 'data'}: {e['msg']}" for e in error.errors()]

try:
    Customer.model_validate({"name": "S", "age": "ten"})
except ValidationError as error:
    print(*problems_of(error), sep="\\n")`),
    C(B('قالب جاهز: اختبار يقرأ مثالاً من كل نسخة قديمة', 'A ready template: a test that reads one example of each old version'), `# tests/test_old_files.py    with real files in tests/saved/v1.json, v2.json …
import json
from pathlib import Path

import pytest

from app.saved import load

@pytest.mark.parametrize("path", sorted(Path(__file__).with_name("saved").glob("*.json")), ids=lambda path: path.stem)
def test_an_old_file_still_loads(path):
    load(json.loads(path.read_text(encoding="utf-8")))`, { show: 1 })
  ],
  words: [
    W('border', 'الحد الذي تدخل منه البيانات', 'The line where data come in', 'At the border we trust nothing.'),
    W('domain', 'مجال العمل نفسه: قواعده وأسماؤه', 'The business itself: its rules and its names', 'The domain knows orders, and not JSON.'),
    W('discriminator', 'الحقل الذي يحدد أي شكل هذا', 'The field that decides which shape it is', 'The discriminator is the field kind.'),
    W('round trip', 'ذهاب وعودة', 'There and back again', 'A round trip must give an equal object.'),
    W('backward compatible', 'لا يكسر ما كان يعمل', 'Not breaking what worked before', 'A new optional field is backward compatible.'),
    W('Annotated', 'نوع ومعه ملاحظات', 'A type with notes on it', 'Annotated carries the limits of the number.')
  ],
  read: [
    R('Parse, don’t validate', 'https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/', 'المقال الذي سمّى الفكرة. أمثلته بلغة Haskell، واقرأ منه الفكرة لا الكود', 'The article that gave the idea its name. Its examples are in Haskell; read it for the idea, and not for the code'),
    R('Pydantic: discriminated unions', 'https://pydantic.dev/docs/validation/latest/concepts/unions/#discriminated-unions', 'كيف يقرر حقل واحد أي نموذج يُستعمل', 'How one field decides which model is used')
  ],
  challenge: B('خذ ملف JSON حقيقياً حفظه برنامجك قبل أشهر. اكتب له نموذجاً، وترقية إلى الشكل الذي تتمناه، واختباراً يقرأ القديم. ثم احذف كل `if "key" in data` من قلب البرنامج.',
    'Take a real JSON file that your program stored months ago. Write a model for it, an upgrade to the form that you wish for, and a test that reads the old one. Then remove each `if "key" in data` from the heart of the program.'),
  quiz: [
    Q(B('ما الذي تعطيه `parse_order(raw) -> Order` ولا تعطيه `is_valid(raw) -> bool`؟', 'What does `parse_order(raw) -> Order` give you that `is_valid(raw) -> bool` does not?'), [B('دليلاً يبقى بعد الفحص', 'A proof that stays after the check'), B('فحصاً أسرع للبيانات الكبيرة', 'A faster check of large data'), B('بيانات أقل في الذاكرة', 'Fewer data in the memory'), B('فحصاً لقاعدة البيانات', 'A check of the database')], B('من يطلب Order لا يستطيع أن يأخذ قاموساً لم يُفحص. أما True فتُنسى في السطر التالي.', 'Whoever asks for an Order cannot get a dictionary that nobody checked. A True is forgotten on the next line.')),
    Q(B('في الطلب خمسة أخطاء. ماذا يعيد الباب الجيد؟', 'An order has five mistakes. What does a good door return?'), [B('الخمسة معاً، مع مكان كل واحد', 'All five, each with its place'), B('أول خطأ، ليبقى الرد قصيراً', 'The first one, to keep it short'), B('«الطلب غير صحيح» فقط', 'Only “the order is not right”'), B('الطلب بعد إصلاح ما يستطيع', 'The order, repaired where it can')], B('من يصلح يحتاج إلى القائمة كاملة والمكان. والإصلاح الصامت يخفي أن الطرف الآخر مخطئ.', 'Whoever repairs it needs the whole list and the places. A silent repair hides that the other side is wrong.')),
    Q(B('لماذا نموذجان، `OrderIn` و`Order`، لشيء واحد؟', 'Why two models, `OrderIn` and `Order`, for one thing?'), [B('كل واحد يتغير لسبب مختلف', 'Each changes for another reason'), B('Pydantic لا تقبل نموذجاً واحداً', 'Pydantic does not take one model'), B('ليعمل البرنامج أسرع مرتين', 'So that the program is twice as fast'), B('لأن JSON لا يقبل dataclass', 'Because JSON does not take a dataclass')], B('شكل غيرك يتغير حين يريدون، وقلبك حين يتغير عملك. والسطر الذي بينهما يمتص الفرق.', 'Their form changes when they like, and your heart when your business does. The line between them takes up the difference.')),
    Q(B('وصل إلى الـ webhook حدث `refund_v2` لا تعرفه. ما الرد؟', 'The webhook gets an event `refund_v2` that you do not know. What is the answer?'), [B('200، وسطر في السجل', '200, and a line in the log'), B('422، ليعرفوا أنه خطأ', '422, so that they know it is wrong'), B('500، ليعيدوا الإرسال', '500, so that they send it again'), B('لا رد حتى تضيف النوع', 'None, until you add the kind')], B('لم يخطئ أحد: أضافوا نوعاً. والرفض يعيد الإرسال ساعات، وقد يوقف العنوان كله.', 'Nobody made a mistake: they added a kind. Refusing it makes them send it for hours, and may turn off the whole address.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nimport json\n\nstock = {1: ("a", "b")}\nprint(json.loads(json.dumps(stock)))\n```', 'What does this print?\n\n```\nimport json\n\nstock = {1: ("a", "b")}\nprint(json.loads(json.dumps(stock)))\n```'), ["`{'1': ['a', 'b']}`", "`{1: ('a', 'b')}`", "`{1: ['a', 'b']}`", "`{'1': ('a', 'b')}`"], B('المفتاح صار نصاً، والـ tuple صارت قائمة. اختبار الذهاب والعودة يكشف الاثنين.', 'The key became a text, and the tuple became a list. A test there and back again finds both.'), 'import json\nstock = {1: ("a", "b")}\nprint(json.loads(json.dumps(stock)))'),
    Q(B('أي تغيير في شكل ملف محفوظ آمن مع الملفات القديمة؟', 'Which change in the form of a stored file is safe with the old files?'), [B('حقل جديد له قيمة افتراضية', 'A new field with a default'), B('المبلغ بالهللات، بالاسم نفسه', 'Halalas in place of riyals, same name'), B('حقل قديم باسم أوضح', 'An old field with a clearer name'), B('رقم الجوال صار `int`', 'The phone number is now an `int`')], B('والتغيير الثاني أخطرها: يُقرأ بلا خطأ، والأرقام كلها خاطئة. له نسخة جديدة وترقية.', 'The second is the most dangerous one: it is read without an error, and all of the numbers are wrong. It needs a new version and an upgrade.')),
    T(B('أكمل اسم المتغير الذي يحدد الحقل المميز: ‏`Field(____="kind")`', 'Complete the name of the setting that says which field decides: `Field(____="kind")`'), ['discriminator'], B('مع حقل `kind: Literal["paid"]` في كل نموذج. فيأتي خطأ نموذج واحد فقط.', 'Together with a field `kind: Literal["paid"]` in each model. Then you get the errors of one model only.')),
    T(B('أي قيمة لـ `extra` في `ConfigDict` ترفض حقلاً مكتوباً بخطأ إملائي في ملف إعدادات؟', 'Which value of `extra` in a `ConfigDict` refuses a field with a spelling mistake in a settings file?'), ['forbid', '"forbid"', 'extra="forbid"'], B('والافتراضية ignore، وهي المناسبة لرد خدمة تضيف حقولاً مع الوقت.', 'The default is ignore, which suits the answer of a service that adds fields as time goes on.')),
    O(B('رتّب ما يحدث لملف قديم بالشكل 1 عند قراءته.', 'Put in order what happens to an old file in form 1 when it is read.'), [B('قراءة رقم الشكل', 'The number of the form is read'), B('ترقية من 1 إلى 2', 'An upgrade from 1 to 2'), B('ترقية من 2 إلى 3', 'An upgrade from 2 to 3'), B('فحص بنموذج الشكل 3', 'A check with the model of form 3'), B('كائن من القلب', 'An object of the heart')], B('النموذج واحد: الأحدث. وكل ترقية دالة صغيرة لها اختبار، ولا تتغير بعد ذلك.', 'There is one model: the latest. Each upgrade is a small function with a test, and it never changes after that.'))
  ]
};
