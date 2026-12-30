// Python week 21, day 2 — Pydantic: a model for what comes in, what it converts and refuses, rules of your own, a model for what goes out, and models outside an API.
// Checked 2026-12-30 with Pydantic 2.13 and FastAPI 0.165.0 on Python 3.14.10 (the page has 2.12.5 and 0.136.1).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('البيانات عند الباب: Pydantic', 'Data at the door: Pydantic'),
  goal: B('تصف شكل البيانات التي تقبلها والتي تعيدها، فتُفحص وحدها، ويعرف المرسل كل أخطائه مرة واحدة.',
    'You describe the shape of the data that you take and return, so that it is checked by itself, and the sender learns of all the mistakes at once.'),
  learn: [
    L(B('نموذج لجسم الطلب', 'A model for the body of a request'),
      B('الطلب الجديد لا يسعه العنوان: عميل وأصناف وملاحظة. يأتي في **جسم** الطلب بصيغة JSON. و**Pydantic** مكتبة تصف شكله بصنف:\n\n```\nclass OrderIn(BaseModel):\n    customer: str = Field(min_length=2, max_length=80)\n    quantity: int = Field(ge=1, le=1000)\n    note: str = ""\n```\n\nيشبه `dataclass` من الأسبوع 17، وفوقها أنه **يفحص ويحول** حين يُصنع.\n\nوحين يكون متغير الدالة من هذا النوع تعرف FastAPI أنه في الجسم:\n\n```\n@app.post("/orders", status_code=201)\ndef create(order: OrderIn):\n    order.customer        # نص، ومفحوص\n```\n\n- بلا قيمة افتراضية: لازم. وبقيمة: اختياري.\n- `Field` فيها الحدود: `min_length` و`max_length` للنصوص والقوائم، و`gt` و`ge` و`lt` و`le` للأرقام، و`pattern` لنمط Regex.\n\nوإن خالف الجسم الشكل جاء **422** ومعه قائمة **بكل** الأخطاء، ولكل واحد `loc` و`msg`. فيصلحها المرسل كلها مرة واحدة.',
        'A new order does not fit into an address: a customer, items and a note. It comes in the **body** of the request, as JSON. **Pydantic** is a library that describes its shape with a class:\n\n```\nclass OrderIn(BaseModel):\n    customer: str = Field(min_length=2, max_length=80)\n    quantity: int = Field(ge=1, le=1000)\n    note: str = ""\n```\n\nIt looks like the `dataclass` of week 17, and on top of that it **checks and converts** when it is made.\n\nWhen a parameter of the function has this type, FastAPI knows that it is in the body:\n\n```\n@app.post("/orders", status_code=201)\ndef create(order: OrderIn):\n    order.customer        # a text, and checked\n```\n\n- With no default it is needed. With one it is optional.\n- `Field` holds the limits: `min_length` and `max_length` for texts and lists, `gt`, `ge`, `lt` and `le` for numbers, and `pattern` for a regular expression.\n\nIf the body breaks the shape, a **422** comes with a list of **all** the mistakes, each with its `loc` and `msg`. So the sender repairs all of them in one go.'),
      `from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

class OrderIn(BaseModel):
    customer: str = Field(min_length=2, max_length=80)
    sku: str = Field(pattern=r"^[A-Z]{1,5}-\\d+$")
    quantity: int = Field(ge=1, le=1000)
    note: str = ""

app = FastAPI()

@app.post("/orders", status_code=201)
def create(order: OrderIn):
    return {"id": 1, "customer": order.customer, "pieces": order.quantity}

client = TestClient(app)
good = client.post("/orders", json={"customer": "Sara", "sku": "PEN-1", "quantity": 3})
print(good.status_code, good.json())

bad = client.post("/orders", json={"customer": "S", "sku": "pen", "note": 5})
print(bad.status_code)
for mistake in bad.json()["detail"]:                  # four mistakes, and all of them at once
    print("  ", ".".join(map(str, mistake["loc"])), "|", mistake["msg"])`,
      B('إرسال القاموس بـ `data=` بدل `json=`. يصل نموذج ويب لا JSON، والجواب 422 يقول إن الجسم ليس قاموساً.', 'Sending the dictionary with `data=` in place of `json=`. A web form arrives and not JSON, and the 422 says that the body is no dictionary.'), { run: 1 }),
    L(B('ماذا يحول، وماذا يرفض؟', 'What does it convert, and what does it refuse?'),
      B('الأصل في Pydantic أن تحول ما هو واضح: `"3"` إلى 3، و`"2027-01-04"` إلى `date`. وترفض ما يضيع معلومة: `3.7` لا تصير `int`.\n\nوقواعد تفاجئ:\n\n- **رقم في حقل نص يُرفض**: `{"phone": 551234567}` خطأ، لأن الصفر الأول ضاع أصلاً.\n- **`bool` تقبل نصوصاً**: `"yes"` و`"off"` و`"1"`.\n- **`str | None` بلا قيمة افتراضية لازم!** معناها: قد يكون `null`، لا أنه قد يغيب. اكتب `= None` ليصير اختيارياً.\n- **الحقول الزائدة تُهمل بصمت.** من كتب `quantitty` خطأً في حقل اختياري لا يعلم. فشدد:\n\n```\nclass OrderIn(BaseModel):\n    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)\n```\n\nو`str_strip_whitespace` تزيل المسافات قبل الفحص، فلا يمر اسم كله مسافات.\n\n**والمال `Decimal`** (الأسبوع الثاني). ويُكتب في JSON **نصاً** `"115.00"`، فلا يفقد شيئاً. و`date` و`datetime` يُكتبان بصيغة ISO.\n\nو`Literal["cash", "card"]` لقائمة مغلقة من القيم.',
        'By default Pydantic converts what is clear: `"3"` to 3, and `"2027-01-04"` to a `date`. It refuses what would lose something: `3.7` does not become an `int`.\n\nSome rules surprise:\n\n- **A number in a text field is refused**: `{"phone": 551234567}` is a mistake, as the zero in front was already lost.\n- **`bool` takes texts**: `"yes"`, `"off"` and `"1"`.\n- **`str | None` with no default is needed!** It means that it may be a `null`, and not that it may be missing. Write `= None` to make it optional.\n- **Extra fields are left out in silence.** Someone who writes `quantitty` by mistake for an optional field never finds out. So be strict:\n\n```\nclass OrderIn(BaseModel):\n    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)\n```\n\n`str_strip_whitespace` takes the spaces away before the check, so a name that is all spaces does not get through.\n\n**Money is a `Decimal`** (week 2). In JSON it is written as **a text**, `"115.00"`, so nothing is lost. A `date` and a `datetime` are written in the ISO shape.\n\n`Literal["cash", "card"]` is for a closed list of values.'),
      `from datetime import date
from decimal import Decimal
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, ValidationError

class Payment(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    order: int
    amount: Decimal = Field(gt=0, decimal_places=2)
    way: Literal["cash", "card", "transfer"]
    day: date
    note: str | None = None

payment = Payment.model_validate({"order": "1007", "amount": "115.00", "way": "card", "day": "2027-01-04"})
print(payment)
print(payment.model_dump_json())

tries = {"order": 1007.5}, {"amount": "0"}, {"amount": "1.999"}, {"way": "cheque"}, {"day": "04/01/2027"}, {"nota": "late"}, {"note": 5}
good = {"order": 1007, "amount": "115.00", "way": "card", "day": "2027-01-04"}
for change in tries:
    try:
        Payment.model_validate(good | change)
    except ValidationError as error:
        print(change, "->", error.errors()[0]["msg"])`,
      B('`note: str | None` والظن أنه اختياري. كل طلب بلا `note` يعود 422، والرسالة `Field required`.', '`note: str | None`, and thinking that it is optional. Each request with no `note` comes back as a 422 that says `Field required`.'), { run: 1 }),
    L(B('نموذج داخل نموذج، وقواعدك أنت', 'A model inside a model, and rules of your own'),
      B('الطلب فيه أصناف، ولكل صنف شكله. فاجعل النموذج حقلاً في نموذج:\n\n```\nclass Line(BaseModel):\n    sku: str\n    quantity: int = Field(ge=1, le=1000)\n\nclass OrderIn(BaseModel):\n    lines: list[Line] = Field(min_length=1, max_length=100)\n```\n\nومكان الخطأ دقيق: `body.lines.2.quantity`، أي الصنف الثالث. و**`max_length` على كل قائمة**، فمن يرسل مليون سطر يشغل خادمك بلا فائدة.\n\nولقاعدة لا تسعها `Field`:\n\n- **`@field_validator("phone")`** لحقل واحد. يأخذ القيمة، ويعيد القيمة (نظيفة)، أو يرفع `ValueError`.\n- **`@model_validator(mode="after")`** حين تجمع القاعدة حقلين: `end` بعد `start`. يعيد `self`.\n\nورسالة `ValueError` تصل إلى المرسل في 422، فاكتبها له.\n\n**وما مكانه هنا؟** ما يُعرف من البيانات وحدها. أما «هل الصنف موجود في المخزن؟» فسؤال لقاعدة البيانات، ومكانه الـ endpoint، ورمزه 404 أو 409.',
        'An order has items, and each item has its own shape. So let a model be a field of a model:\n\n```\nclass Line(BaseModel):\n    sku: str\n    quantity: int = Field(ge=1, le=1000)\n\nclass OrderIn(BaseModel):\n    lines: list[Line] = Field(min_length=1, max_length=100)\n```\n\nThe place of a mistake is exact: `body.lines.2.quantity`, which is the third item. Put a **`max_length` on each list**, as someone who sends a million lines keeps your server busy for nothing.\n\nFor a rule that `Field` cannot say:\n\n- **`@field_validator("phone")`** is for one field. It takes the value, and returns the value (cleaned), or raises a `ValueError`.\n- **`@model_validator(mode="after")`** is for a rule about two fields: the `end` is after the `start`. It returns `self`.\n\nThe message of the `ValueError` gets to the sender in the 422, so write it for them.\n\n**What belongs here?** What you can tell from the data alone. “Is the item in the store?” is a question for the database, and belongs in the endpoint, with the code 404 or 409.'),
      `import re
from datetime import date
from pydantic import BaseModel, Field, ValidationError, field_validator, model_validator

class Line(BaseModel):
    sku: str
    quantity: int = Field(ge=1, le=1000)

class Rental(BaseModel):
    phone: str
    start: date
    end: date
    lines: list[Line] = Field(min_length=1, max_length=100)

    @field_validator("phone")
    @classmethod
    def clean_phone(cls, value):
        match = re.fullmatch(r"(?:\\+?966|0)?(5\\d{8})", re.sub(r"[\\s-]", "", value))
        if not match:
            raise ValueError("write a Saudi mobile number, like 0551234567")
        return "+966" + match[1]

    @model_validator(mode="after")
    def dates_in_order(self):
        if self.end < self.start:
            raise ValueError("the end is before the start")
        return self

good = {"phone": "055 123-4567", "start": "2027-01-04", "end": "2027-01-06", "lines": [{"sku": "TENT", "quantity": 2}]}
rental = Rental.model_validate(good)
print(rental.phone, (rental.end - rental.start).days, "days,", rental.lines[0].quantity, "pieces")

for change in ({"end": "2027-01-01"}, {"phone": "12", "lines": [{"sku": "TENT", "quantity": 1}, {"sku": "ROPE", "quantity": 0}]}, {"lines": []}):
    try:
        Rental.model_validate(good | change)
    except ValidationError as error:
        for mistake in error.errors():
            print(mistake["loc"], mistake["msg"])`,
      B('فاحص ينسى `return value`. يصير الحقل `None` في كل طلب، ولا يظهر أي خطأ.', 'A validator that forgets its `return value`. The field becomes a `None` in each request, and no error shows.'), { run: 1 }),
    L(B('ما يخرج: نموذج للجواب', 'What goes out: a model for the answer'),
      B('في قاعدة بياناتك أعمدة لا يراها المنادي: سعر التكلفة، وكلمة سر مشفرة، وملاحظة داخلية. ومن يعيد الصف كما هو يسربها يوماً ما.\n\n**نموذج للخروج** يقول ما يخرج، ولا شيء غيره:\n\n```\n@app.get("/products/{sku}")\ndef product(sku: str) -> ProductOut:\n    return DATABASE[sku]      # فيه cost\n```\n\nما ليس في `ProductOut` **يُحذف من الجواب**. ومثلها `response_model=ProductOut` في المزخرف، وتكتبها حين يختلف نوع ما تعيده.\n\nوإن خالف جوابك النموذج فالخطأ خطؤك، والرمز 500.\n\n**ثلاثة نماذج لشيء واحد**، ولا واحد للجميع:\n\n- `ProductIn`: ما يرسله المنادي. لا `id` فيه، فأنت من يعطيه.\n- `ProductOut`: ما يراه.\n- `ProductPatch`: كل حقوله اختيارية، للتعديل.\n\n**و`PATCH` فيها فخ:** حقل لم يُرسل غير حقل أُرسل `null`. و`model_dump(exclude_unset=True)` تعطيك ما أُرسل فقط:\n\n```\nchanges = patch.model_dump(exclude_unset=True)\n```',
        'Your database has columns that the caller must not see: the cost price, a hashed password, an internal note. If you return the row as it is, one day it leaks them.\n\n**A model for the way out** says what goes out, and nothing else does:\n\n```\n@app.get("/products/{sku}")\ndef product(sku: str) -> ProductOut:\n    return DATABASE[sku]      # it has a cost\n```\n\nWhat is not in `ProductOut` **is dropped from the answer**. `response_model=ProductOut` in the decorator does the same, for when the type that you return is another one.\n\nIf your answer breaks the model, the mistake is yours, and the code is 500.\n\n**Three models for one thing**, and not one for all:\n\n- `ProductIn`: what the caller sends. It has no `id`, as you are the one who gives it.\n- `ProductOut`: what the caller sees.\n- `ProductPatch`: all fields optional, for changes.\n\n**`PATCH` has a trap:** a field that was not sent differs from a field that was sent as `null`. `model_dump(exclude_unset=True)` gives you only what was sent:\n\n```\nchanges = patch.model_dump(exclude_unset=True)\n```'),
      `from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

class ProductOut(BaseModel):
    sku: str
    price: float
    note: str | None = None

class ProductPatch(BaseModel):
    price: float | None = Field(None, gt=0)
    note: str | None = None

app = FastAPI()
ROWS = {"PEN": {"sku": "PEN", "price": 5.5, "note": "blue", "cost": 1.2, "supplier": "secret"}}

def find(sku):
    if sku not in ROWS:
        raise HTTPException(404, f"no item {sku}")
    return ROWS[sku]

@app.get("/products/{sku}", response_model=ProductOut)
def product(sku: str):
    return find(sku)                                  # all columns; the model lets three out

@app.patch("/products/{sku}", response_model=ProductOut)
def change(sku: str, patch: ProductPatch):
    changes = patch.model_dump(exclude_unset=True)    # only what was sent
    if changes.get("price", 1) is None:
        raise HTTPException(422, "the price cannot be empty")
    find(sku).update(changes)
    return ROWS[sku]

client = TestClient(app)
print(client.get("/products/PEN").json())
print(client.patch("/products/PEN", json={"price": 6}).json())       # the note stays
print(client.patch("/products/PEN", json={"note": None}).json())     # the note was cleared on purpose
print(client.patch("/products/PEN", json={"price": None}).status_code, "| inside:", ROWS["PEN"]["cost"])`,
      B('نموذج واحد `User` للدخول والخروج وفيه `password`. فيعود الحقل في كل جواب، ويظهر في سجل n8n.', 'One model `User` for the way in and the way out, with a `password` in it. The field comes back in each answer, and shows in the n8n log.'), { run: 1 }),
    L(B('Pydantic بلا API', 'Pydantic with no API'),
      B('كل بيانات من خارج برنامجك تحتاج إلى باب: ملف JSON من زميل، وجواب خدمة، وصفوف CSV، وناتج نموذج ذكاء (الأسبوع 23). والنموذج نفسه يفحصها:\n\n- `Model.model_validate(قاموس)`\n- `Model.model_validate_json(نص)` أسرع من `json.loads` ثم الفحص.\n- `TypeAdapter(list[Model]).validate_python(قائمة)` لقائمة بلا نموذج يلفها.\n- `obj.model_dump()` قاموس بأنواع بايثون، و`model_dump(mode="json")` قاموس يصلح لـ JSON.\n\n**و`ValidationError`** فيها كل الأخطاء: `error.errors()` قائمة قواميس. وهي تحل محل فواحص `if` الطويلة من الأسبوع 13.\n\n**ولبيانات كثيرة** لا ترفض الملف كله لسطر واحد: افحص كل سطر وحده، واجمع المرفوض مع رقمه وسببه.\n\n**و`dataclass` أم Pydantic؟** عند الحدود، حيث البيانات غريبة: Pydantic. وفي الداخل، بعد أن فُحصت: `dataclass` أخف ولا تحتاج إلى تثبيت.\n\nوإن كان اسم الحقل في JSON غير ما تريد: `Field(alias="orderId")`.',
        'All data from outside your program needs a door: a JSON file from a colleague, the answer of a service, the rows of a CSV, and what an AI model writes (week 23). The same model checks them:\n\n- `Model.model_validate(a_dictionary)`\n- `Model.model_validate_json(a_text)` is faster than a `json.loads` and then the check.\n- `TypeAdapter(list[Model]).validate_python(a_list)` for a list with no model around it.\n- `obj.model_dump()` is a dictionary with Python types, and `model_dump(mode="json")` one that fits into JSON.\n\n**A `ValidationError`** holds all the mistakes: `error.errors()` is a list of dictionaries. It takes the place of the long `if` checks of week 13.\n\n**With a lot of data**, do not refuse the whole file for one line: check each line by itself, and collect the refused ones with their number and the reason.\n\n**A `dataclass`, or Pydantic?** At the border, where the data is strange: Pydantic. Inside, once it is checked: a `dataclass` is lighter, and needs no install.\n\nIf the name in the JSON is not the one you want: `Field(alias="orderId")`.'),
      `import csv
import io
from datetime import date
from pydantic import BaseModel, Field, TypeAdapter, ValidationError

class Row(BaseModel):
    order: int = Field(alias="orderId")
    day: date
    total: float = Field(ge=0)

text = """orderId,day,total
1001,2027-01-02,115
1002,02/01/2027,80.5
abc,2027-01-03,-4
1004,2027-01-04,60
"""
good, refused = [], []
for number, line in enumerate(csv.DictReader(io.StringIO(text)), start=2):       # line 1 holds the names
    try:
        good.append(Row.model_validate(line))
    except ValidationError as error:
        refused.append((number, "; ".join(f"{m['loc'][0]}: {m['msg']}" for m in error.errors())))

print("good:", [row.order for row in good], sum(row.total for row in good))
for number, why in refused:
    print("line", number, "|", why)

print(good[0].model_dump())
print(good[0].model_dump(mode="json", by_alias=True))
numbers = TypeAdapter(dict[str, int]).validate_json('{"PEN": 3, "PAD": "12"}')
print(numbers)`,
      B('`except ValidationError: pass`. الأسطر المرفوضة تختفي، والمجموع ينقص، ولا أحد يعرف لماذا.', '`except ValidationError: pass`. The refused lines vanish, the total is too small, and nobody knows why.'), { run: 1 })
  ],
  practice: [
    P('افتح `/docs` لتطبيق فيه `OrderIn`، وانظر أسفل الصفحة إلى Schemas.', 'Open `/docs` for an app with an `OrderIn`, and look at Schemas, at the bottom of the page.', 'الحقول وحدودها مكتوبة، بلا سطر توثيق منك.', 'The fields and their limits are written there, with no documentation from you.'),
    P('أرسل من n8n جسماً ينقصه حقلان. ماذا ترى في العقدة الحمراء؟', 'From n8n send a body with two fields missing. What do you see in the red node?', '422 وفي التفاصيل `detail` فيها الحقلان معاً.', 'A 422, and in the details a `detail` with both fields.'),
    P('احذف `= None` من حقل `str | None` وأرسل بدونه.', 'Remove the `= None` from a field `str | None`, and send without it.', '`Field required`. ثم أرسله `null`: يُقبل.', '`Field required`. Then send it as `null`: it is taken.'),
    P('أضف `extra="forbid"` واكتب اسم حقل خطأً.', 'Add `extra="forbid"`, and misspell the name of a field.', '`Extra inputs are not permitted`. وبدونها: صمت.', '`Extra inputs are not permitted`. Without it: silence.'),
    P('خذ جواباً حقيقياً من خدمة تستعملها، واكتب له نموذجاً فيه الحقول التي تحتاج إليها فقط.', 'Take a real answer from a service that you use, and write a model for it with only the fields that you need.', 'البقية تُهمل، وهذا هو المطلوب هنا.', 'The rest is left out, and here that is what you want.'),
    P('اطبع `model_dump()` لشيء فيه `date`، ثم جرّب `json.dumps` عليه.', 'Print the `model_dump()` of something with a `date`, and then try `json.dumps` on it.', '`TypeError`. و`model_dump(mode="json")` تحلها.', 'A `TypeError`. `model_dump(mode="json")` solves it.')
  ],
  drills: [
    D(B('اكتب `CustomerIn`: `name` من 2 إلى 60 حرفاً بعد إزالة المسافات، و`email` بنمط بسيط (شيء ثم `@` ثم شيء فيه نقطة، بلا مسافات)، و`city` واحدة من `Riyadh` و`Jeddah` و`Abha`، و`age` اختياري من 18 إلى 120، وحقل زائد يُرفض. ثم `POST /customers` تعيد 201 والعميل كما فُحص.', 'Write `CustomerIn`: a `name` of 2 to 60 letters after the spaces are taken away, an `email` with a simple pattern (something, then `@`, then something with a dot in it, with no spaces), a `city` that is one of `Riyadh`, `Jeddah` and `Abha`, and an optional `age` from 18 to 120. An extra field is refused. Then `POST /customers` returns a 201 and the customer as checked.'),
      'from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\n\n\nclass CustomerIn(BaseModel):\n    name: str\n    email: str\n    city: str\n    age: int | None\n\n\n@app.post("/customers")\ndef create(customer: CustomerIn):\n    return customer\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app)\ngood = {"name": "  Sara ", "email": "sara@example.com", "city": "Riyadh"}\na = c.post("/customers", json=good)\nassert a.status_code == 201 and a.json() == {"name": "Sara", "email": "sara@example.com", "city": "Riyadh", "age": None}, a.text\nassert c.post("/customers", json=good | {"age": 18}).json()["age"] == 18\nfor change in ({"name": "  S  "}, {"name": "x" * 61}, {"email": "sara"}, {"email": "sara@example"}, {"email": "a b@example.com"}, {"city": "Cairo"}, {"age": 17}, {"age": 121}, {"nam": "x"}):\n    a = c.post("/customers", json=good | change)\n    assert a.status_code == 422 and len(a.json()["detail"]) == 1, (change, a.text)' },
      [B('`model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)`', '`model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)`'), B('`pattern=r"^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$"`، و`Literal[...]` للمدينة.', '`pattern=r"^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$"`, and a `Literal[...]` for the city.')],
      'from typing import Literal\n\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel, ConfigDict, Field\n\napp = FastAPI()\n\n\nclass CustomerIn(BaseModel):\n    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)\n    name: str = Field(min_length=2, max_length=60)\n    email: str = Field(pattern=r"^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$", max_length=200)\n    city: Literal["Riyadh", "Jeddah", "Abha"]\n    age: int | None = Field(None, ge=18, le=120)\n\n\n@app.post("/customers", status_code=201)\ndef create(customer: CustomerIn):\n    return customer\n'),
    D(B('اكتب `Coupon` بـ Pydantic: `code` يصير حروفاً كبيرة بلا مسافات حوله وطوله من 3 إلى 12، و`percent` أكبر من 0 وحتى 50، و`start` و`end` تاريخان، ولا يكون `end` قبل `start`. ودالة `active(day)` تعيد هل يعمل في ذلك اليوم (الطرفان داخلان).', 'Write `Coupon` with Pydantic: the `code` becomes capital letters with no spaces around it, and is 3 to 12 long, the `percent` is above 0 and up to 50, `start` and `end` are dates, and the `end` is not before the `start`. A method `active(day)` tells whether it works on that day (both ends are included).'),
      'from datetime import date\n\nfrom pydantic import BaseModel\n\n\nclass Coupon(BaseModel):\n    code: str\n    percent: float\n    start: date\n    end: date\n\n    def active(self, day):\n        return self.start < day < self.end\n',
      { test: 'from pydantic import ValidationError\ngood = {"code": " eid27 ", "percent": 50, "start": "2027-03-01", "end": "2027-03-10"}\nk = Coupon.model_validate(good)\nassert k.code == "EID27", repr(k.code)\nassert [k.active(date(2027, 3, d)) for d in (1, 5, 10, 11)] == [True, True, True, False]\nCoupon.model_validate(good | {"end": "2027-03-01"})\nfor change in ({"code": " a "}, {"code": "x" * 13}, {"percent": 0}, {"percent": 50.5}, {"end": "2027-02-28"}):\n    try:\n        Coupon.model_validate(good | change)\n        ok = False\n    except ValidationError as e:\n        ok = True\n    assert ok, change' },
      [B('`@field_validator("code", mode="before")` لا يلزم: `ConfigDict(str_strip_whitespace=True, str_to_upper=True)` تكفي، أو فاحص يعيد `value.strip().upper()`.', 'No `@field_validator("code", mode="before")` is needed: `ConfigDict(str_strip_whitespace=True, str_to_upper=True)` is enough, or a validator that returns `value.strip().upper()`.'), B('`@model_validator(mode="after")` يقارن التاريخين ويعيد `self`.', 'A `@model_validator(mode="after")` compares the two dates, and returns `self`.')],
      'from datetime import date\n\nfrom pydantic import BaseModel, ConfigDict, Field, model_validator\n\n\nclass Coupon(BaseModel):\n    model_config = ConfigDict(str_strip_whitespace=True, str_to_upper=True)\n    code: str = Field(min_length=3, max_length=12)\n    percent: float = Field(gt=0, le=50)\n    start: date\n    end: date\n\n    @model_validator(mode="after")\n    def dates_in_order(self):\n        if self.end < self.start:\n            raise ValueError("the end is before the start")\n        return self\n\n    def active(self, day):\n        return self.start <= day <= self.end\n'),
    D(B('`POST /orders` تأخذ `customer` وقائمة `lines` من 1 إلى 50 (`sku` و`quantity` من 1 إلى 100)، وتعيد 201 و`{"customer", "pieces", "net", "total"}`، والمجموع مع 15% مقرباً. صنف ليس في `PRICES` رمزه 404 ونصه `unknown: X, Y` بكل الأصناف المجهولة بترتيب ورودها بلا تكرار.', '`POST /orders` takes a `customer` and a list `lines` of 1 to 50 (`sku`, and a `quantity` from 1 to 100), and returns a 201 with `{"customer", "pieces", "net", "total"}`, the total with 15% and rounded. An item that is not in `PRICES` is a 404 with the text `unknown: X, Y`, naming all of the unknown ones in the order they came, with no repeats.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\nPRICES = {"PEN": 5.5, "PAD": 12, "BAG": 130}\n\n\n@app.post("/orders")\ndef create(order: dict):\n    return {"total": sum(PRICES[line["sku"]] for line in order["lines"])}\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app)\nsend = lambda *lines, **more: c.post("/orders", json={"customer": "Sara", "lines": [{"sku": s, "quantity": q} for s, q in lines]} | more)\na = send(("PEN", 2), ("BAG", 1))\nassert a.status_code == 201 and a.json() == {"customer": "Sara", "pieces": 3, "net": 141, "total": 162.15}, a.text\na = send(("CAR", 1), ("PEN", 1), ("BUS", 1), ("CAR", 2))\nassert a.status_code == 404 and a.json()["detail"] == "unknown: CAR, BUS", a.text\nassert send().status_code == 422 and send(*[("PEN", 1)] * 51).status_code == 422\na = send(("PEN", 1), ("PEN", 0))\nassert a.status_code == 422 and a.json()["detail"][0]["loc"] == ["body", "lines", 1, "quantity"], a.text\nassert c.post("/orders", json={"lines": []}).status_code == 422' },
      [B('نموذجان: `Line`، و`OrderIn` فيه `lines: list[Line] = Field(min_length=1, max_length=50)`.', 'Two models: `Line`, and an `OrderIn` with `lines: list[Line] = Field(min_length=1, max_length=50)`.'), B('`dict.fromkeys(...)` تزيل التكرار وتحفظ الترتيب.', '`dict.fromkeys(...)` drops the repeats, and keeps the order.')],
      'from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nPRICES = {"PEN": 5.5, "PAD": 12, "BAG": 130}\n\n\nclass Line(BaseModel):\n    sku: str\n    quantity: int = Field(ge=1, le=100)\n\n\nclass OrderIn(BaseModel):\n    customer: str = Field(min_length=1, max_length=80)\n    lines: list[Line] = Field(min_length=1, max_length=50)\n\n\n@app.post("/orders", status_code=201)\ndef create(order: OrderIn):\n    unknown = dict.fromkeys(line.sku for line in order.lines if line.sku not in PRICES)\n    if unknown:\n        raise HTTPException(404, "unknown: " + ", ".join(unknown))\n    net = sum(PRICES[line.sku] * line.quantity for line in order.lines)\n    return {"customer": order.customer, "pieces": sum(line.quantity for line in order.lines), "net": round(net, 2), "total": round(net * 1.15, 2)}\n'),
    D(B('جدول `USERS` فيه `password_hash` و`salary`. اكتب `GET /users/{id}` تعيد `id` و`name` و`phone` فقط، و`PATCH /users/{id}` تغير `name` (لا يُقبل فارغاً ولا `null`) و`phone` (يُقبل `null` فيُمسح). ما لم يُرسل يبقى، وأي حقل آخر يُرفض 422، ومستخدم غير موجود 404.', 'The table `USERS` has a `password_hash` and a `salary`. Write `GET /users/{id}`, which returns only `id`, `name` and `phone`, and `PATCH /users/{id}`, which changes the `name` (an empty one or a `null` is not taken) and the `phone` (a `null` is taken, and clears it). What is not sent stays, any other field is refused with a 422, and a user that is not there is a 404.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\nUSERS = {1: {"id": 1, "name": "Sara", "phone": "0551234567", "password_hash": "x9", "salary": 9000}}\n\n\n@app.get("/users/{user_id}")\ndef user(user_id: int):\n    return USERS[user_id]\n\n\n@app.patch("/users/{user_id}")\ndef change(user_id: int, patch: dict):\n    USERS[user_id].update(patch)\n    return USERS[user_id]\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app)\nassert c.get("/users/1").json() == {"id": 1, "name": "Sara", "phone": "0551234567"}, c.get("/users/1").text\nassert c.get("/users/2").status_code == 404 and c.patch("/users/2", json={}).status_code == 404\nassert c.patch("/users/1", json={"name": "Sara Ali"}).json() == {"id": 1, "name": "Sara Ali", "phone": "0551234567"}\nassert c.patch("/users/1", json={"phone": None}).json() == {"id": 1, "name": "Sara Ali", "phone": None}\nfor wrong in ({"salary": 1}, {"id": 5}, {"name": None}, {"name": ""}):\n    assert c.patch("/users/1", json=wrong).status_code == 422, wrong\nassert USERS[1] == {"id": 1, "name": "Sara Ali", "phone": None, "password_hash": "x9", "salary": 9000}, USERS' },
      [B('حقل اختياري لا يقبل `null`: `name: str = Field("", min_length=1)`. الافتراضي لا يُفحص، وتزيله `exclude_unset`.', 'An optional field that does not take a `null`: `name: str = Field("", min_length=1)`. The default is not checked, and `exclude_unset` leaves it out.'), B('`response_model=UserOut` على الاثنين، و`extra="forbid"` في نموذج التعديل.', '`response_model=UserOut` on both, and `extra="forbid"` in the model for changes.')],
      'from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, ConfigDict, Field\n\napp = FastAPI()\nUSERS = {1: {"id": 1, "name": "Sara", "phone": "0551234567", "password_hash": "x9", "salary": 9000}}\n\n\nclass UserOut(BaseModel):\n    id: int\n    name: str\n    phone: str | None\n\n\nclass UserPatch(BaseModel):\n    model_config = ConfigDict(extra="forbid")\n    name: str = Field("", min_length=1, max_length=80)      # never None; the empty default is left out below\n    phone: str | None = None\n\n\ndef find(user_id):\n    if user_id not in USERS:\n        raise HTTPException(404, f"no user {user_id}")\n    return USERS[user_id]\n\n\n@app.get("/users/{user_id}", response_model=UserOut)\ndef user(user_id: int):\n    return find(user_id)\n\n\n@app.patch("/users/{user_id}", response_model=UserOut)\ndef change(user_id: int, patch: UserPatch):\n    row = find(user_id)\n    row.update(patch.model_dump(exclude_unset=True))\n    return row\n'),
    D(B('اكتب `read_items(text)` لنص JSON من خدمة أخرى: قائمة أشياء فيها `sku` نص غير فارغ، و`unitPrice` رقم أكبر من صفر، وحقول أخرى تُهمل. تعيد زوجاً: قائمة `(sku, price)` للصالح، وقائمة نصوص للمرفوض مثل `item 2: unitPrice`، بأسماء الحقول الخاطئة مفصولة بفاصلة. ونص ليس قائمة JSON يرفع `ValueError`.', 'Write `read_items(text)` for a JSON text from another service: a list of things with a `sku` that is a text and not empty, a `unitPrice` that is a number above zero, and other fields that are left out. Return a pair: a list of `(sku, price)` for the good ones, and a list of texts for the refused, like `item 2: unitPrice`, with the names of the wrong fields joined by a comma. A text that is no JSON list raises a `ValueError`.'),
      'import json\n\n\ndef read_items(text):\n    return [(item["sku"], item["unitPrice"]) for item in json.loads(text)], []\n',
      { test: 'good, bad = read_items(\'[{"sku": "PEN", "unitPrice": "5.5", "color": "blue"}, {"sku": "PAD", "unitPrice": 0}, {"sku": "", "price": 3}, 7, {"sku": "BAG", "unitPrice": 130}]\')\nassert good == [("PEN", 5.5), ("BAG", 130.0)], good\nassert bad[:2] == ["item 2: unitPrice", "item 3: sku, unitPrice"] and bad[2].startswith("item 4") and len(bad) == 3, bad\nassert read_items("[]") == ([], [])\nfor wrong in ("{}", "not json", "", \'{"items": []}\'):\n    try:\n        read_items(wrong)\n        ok = False\n    except ValueError:\n        ok = True\n    assert ok, wrong' },
      [B('`class Item(BaseModel)` فيه `price: float = Field(alias="unitPrice", gt=0)`.', 'A `class Item(BaseModel)` with `price: float = Field(alias="unitPrice", gt=0)`.'), B('`", ".join(str(m["loc"][0]) for m in error.errors() if m["loc"])`. وعنصر ليس قاموساً ليس له `loc`.', '`", ".join(str(m["loc"][0]) for m in error.errors() if m["loc"])`. An item that is no dictionary has no `loc`.')],
      'import json\n\nfrom pydantic import BaseModel, Field, ValidationError\n\n\nclass Item(BaseModel):\n    sku: str = Field(min_length=1)\n    price: float = Field(alias="unitPrice", gt=0)\n\n\ndef read_items(text):\n    items = json.loads(text)                      # a JSONDecodeError is a ValueError too\n    if not isinstance(items, list):\n        raise ValueError("the answer is not a list")\n    good, bad = [], []\n    for number, raw in enumerate(items, start=1):\n        try:\n            item = Item.model_validate(raw)\n            good.append((item.sku, item.price))\n        except ValidationError as error:\n            fields = ", ".join(str(mistake["loc"][0]) for mistake in error.errors() if mistake["loc"])\n            bad.append(f"item {number}: {fields or \'not a dictionary\'}")\n    return good, bad\n')
  ],
  code: [
    C(B('أخطاء 422 برسالة قصيرة يفهمها موظف', 'The 422 mistakes as short lines for an office worker'), `from pydantic import BaseModel, Field, ValidationError

WORDS = {"missing": "is missing", "extra_forbidden": "is not a field we know", "int_parsing": "must be a whole number",
         "greater_than_equal": "is too small", "less_than_equal": "is too large"}

def in_words(mistakes):
    """error.errors(), or the detail of a 422, as one line for each mistake."""
    lines = []
    for mistake in mistakes:
        place = " ".join(str(part + 1) if isinstance(part, int) else part for part in mistake["loc"] if part not in ("body", "query"))
        lines.append(f"{place} {WORDS.get(mistake['type'], mistake['msg'])}")
    return lines

class Line(BaseModel):
    sku: str
    quantity: int = Field(ge=1, le=100)

class Order(BaseModel):
    customer: str
    lines: list[Line]

try:
    Order.model_validate({"lines": [{"sku": "PEN", "quantity": 0}, {"quantity": "two"}]})
except ValidationError as error:
    print("\\n".join(in_words(error.errors())))`),
    C(B('إعدادات من البيئة، مفحوصة قبل البداية', 'Settings from the environment, checked before the start'), `from pydantic import BaseModel, Field, SecretStr, ValidationError

class Settings(BaseModel):
    api_key: SecretStr = Field(min_length=16)             # a print never shows it
    database: str = "shop.db"
    max_rows: int = Field(500, ge=1, le=10_000)

def load(environment, prefix="SHOP_"):
    values = {name[len(prefix):].lower(): value for name, value in environment.items() if name.startswith(prefix)}
    try:
        return Settings.model_validate(values)
    except ValidationError as error:
        missing = ", ".join(prefix + str(mistake["loc"][0]).upper() for mistake in error.errors())
        raise SystemExit(f"check these settings: {missing}") from None

settings = load({"SHOP_API_KEY": "demo-key-for-the-lesson", "SHOP_MAX_ROWS": "50", "PATH": "/bin"})   # in a real program: os.environ
print(settings)
print(len(settings.api_key.get_secret_value()), "letters")
try:
    load({"SHOP_API_KEY": "short", "SHOP_MAX_ROWS": "0"})
except SystemExit as stop:
    print(stop)`)
  ],
  words: [
    W('request body', 'جسم الطلب: ما يُرسل معه من بيانات', 'the data that a request carries', 'The order is in the request body.'),
    W('Pydantic', 'مكتبة تصف شكل البيانات وتفحصها', 'a library that describes the shape of data and checks it', 'Pydantic turned the text into a date.'),
    W('constraint', 'حد يجب أن تلتزم به القيمة', 'a limit that a value must keep to', 'The quantity has two constraints: at least 1, and at most 1000.'),
    W('nested', 'داخل شيء من نوعه', 'inside another thing of its kind', 'The order has a nested list of lines.'),
    W('to leak', 'يتسرب', 'to get out when it should not', 'The cost price leaked in the answer.'),
    W('partial update', 'تعديل جزء من الشيء فقط', 'a change to only a part of something', 'PATCH is for a partial update.')
  ],
  read: [
    R('FastAPI: Request Body', 'https://fastapi.tiangolo.com/tutorial/body/', 'النموذج والمسار والاستعلام معاً في دالة واحدة.', 'A model, a path and a query together in one function.'),
    R('Pydantic: Models', 'https://pydantic.dev/docs/validation/latest/concepts/models/', 'اقرأ أول الصفحة حتى Nested models.', 'Read the first part, up to Nested models.')
  ],
  challenge: B('خذ أقدم سكربت عندك يقرأ ملفاً من غيرك (CSV أو JSON أو Excel)، وضع Pydantic عند بابه. كم سطراً من فواحص `if` حذفت؟ وكم خطأً في الملف لم تكن تعرفه؟',
    'Take your oldest script that reads a file from someone else (CSV, JSON or Excel), and put Pydantic at its door. How many lines of `if` checks did you delete? And how many mistakes in the file had you not known about?'),
  quiz: [
    Q(B('`note: str | None` في نموذج، والطلب ليس فيه `note`. ماذا يحدث؟', 'A model has `note: str | None`, and the request has no `note`. What happens?'), [B('422: الحقل لازم', 'A 422: the field is needed'), B('تصير `note` قيمتها `None`', '`note` becomes a `None`'), B('تصير `note` نصاً فارغاً', '`note` becomes an empty text'), B('تُحذف `note` من النموذج', '`note` is dropped from the model')], B('النوع يقول ما يُقبل، و`= None` هي التي تجعله اختيارياً.', 'The type says what is taken, and it is the `= None` that makes it optional.')),
    Q(B('الجسم فيه حقل خاطئ في السطر الثالث من `lines`. أين تجد مكانه؟', 'The body has a wrong field in the third of the `lines`. Where do you find its place?'), [B('في `loc`: `body, lines, 2, quantity`', 'In `loc`: `body, lines, 2, quantity`'), B('في `msg`: `line 3 is wrong`', 'In `msg`: `line 3 is wrong`'), B('في رمز الحالة: 4223', 'In the status code: 4223'), B('في ترويسة من الجواب اسمها `X-Error`', 'In a header of the answer that is named `X-Error`')], B('`loc` طريق من الخارج إلى الداخل، والعد من الصفر.', '`loc` is a path from the outside to the inside, and it counts from zero.')),
    Q(B('قاعدة البيانات تعيد صفاً فيه `cost`، والدالة عليها `response_model=ProductOut` بلا `cost`. ماذا يصل إلى المنادي؟', 'The database returns a row with a `cost`, and the function has a `response_model=ProductOut` with no `cost`. What does the caller get?'), [B('الصف بلا `cost`', 'The row with no `cost`'), B('الصف كاملاً كما هو', 'The whole row, as it is'), B('الصف و`cost` قيمته `null`', 'The row, with `cost` as `null`'), B('خطأ 500 لحقل زائد', 'A 500, for an extra field')], B('النموذج مصفاة عند الباب: لا يخرج إلا ما كُتب فيه.', 'The model is a filter at the door: only what is written in it goes out.')),
    Q(B('كيف تعرف في `PATCH` أن المستخدم أراد مسح الهاتف، لا أنه لم يذكره؟', 'In a `PATCH`, how do you know that the user wanted to clear the phone, and did not just leave it out?'), [B('`model_dump(exclude_unset=True)`', '`model_dump(exclude_unset=True)`'), B('`model_dump(exclude_none=True)`', '`model_dump(exclude_none=True)`'), B('`if patch.phone is None:`', '`if patch.phone is None:`'), B('`if not patch.phone:`', '`if not patch.phone:`')], B('تعيد ما أُرسل فقط: `{"phone": None}` إن أُرسل، و`{}` إن لم يُرسل.', 'It gives only what was sent: `{"phone": None}` if it was, and `{}` if it was not.')),
    Q(B('«الصنف غير موجود في المخزن». أين تفحص هذا؟', '“The item is not in the store.” Where do you check this?'), [B('في الـ endpoint، بعد سؤال قاعدة البيانات', 'In the endpoint, after asking the database'), B('في `Field(pattern=...)` لاسم الصنف', 'In a `Field(pattern=...)` for the item'), B('في `@model_validator` للطلب كله', 'In a `@model_validator` for the whole order'), B('في نموذج الجواب `OrderOut`', 'In the model of the answer, `OrderOut`')], B('النموذج يفحص الشكل. وما يحتاج إلى قاعدة البيانات عمل الـ endpoint، ورمزه 404 أو 409.', 'The model checks the shape. What needs the database is the work of the endpoint, with a 404 or a 409.')),
    Q(B('أرسل n8n `{"phone": 551234567}` والحقل `phone: str`. ماذا يحدث؟', 'n8n sent `{"phone": 551234567}`, and the field is `phone: str`. What happens?'), [B('422، ولا يُحول إلى نص', 'A 422: it is not made a text'), B('يصير النص `"551234567"`', 'It becomes the text `"551234567"`'), B('يصير النص `"0551234567"`', 'It becomes the text `"0551234567"`'), B('يصل رقماً كما هو', 'It arrives as the number it is')], B('الصفر الأول ضاع قبل أن يصل. فالرفض ينبهك إلى إصلاح المصدر.', 'The zero in front was lost before it came. So the refusal tells you to repair the source.'), 'from pydantic import BaseModel\nclass A(BaseModel):\n    phone: str\ntry:\n    A(phone=551234567)\nexcept ValueError:\n    print("A 422: it is not made a text")'),
    T(B('أي إعداد في `ConfigDict` يرفض الحقول التي لا يعرفها النموذج؟ اكتبه مع قيمته.', 'Which setting in `ConfigDict` refuses the fields that the model does not know? Write it with its value.'), ['extra="forbid"', "extra='forbid'", 'extra=forbid', 'extra = "forbid"'], B('الأصل `"ignore"`: تُهمل بصمت، فلا يعلم من أخطأ في الاسم.', 'The default is `"ignore"`: they are left out in silence, so whoever misspelled the name never finds out.')),
    T(B('أي دالة في النموذج تفحص قاموساً جاء من ملف، بلا API؟ اكتب اسمها.', 'Which method of a model checks a dictionary that came from a file, with no API? Write its name.'), ['model_validate', 'model_validate()', 'Model.model_validate', '.model_validate()'], B('وإن كان عندك نص JSON لم يُقرأ بعد فاستعمل `model_validate_json` مباشرة.', 'If you have a JSON text that is not read yet, use `model_validate_json` directly.')),
    O(B('رتّب ما يمر به الجسم في `POST /orders`.', 'Put in order what a body goes through in `POST /orders`.'), [B('يُقرأ نص JSON', 'The JSON text is read'), B('تُحول الحقول إلى أنواعها', 'The fields are turned into their types'), B('تُفحص الحدود', 'The limits are checked'), B('تعمل فواحصك `@field_validator`', 'Your `@field_validator` runs'), B('يُفحص النموذج كله `@model_validator`', 'The whole is checked by `@model_validator`'), B('تُنادى دالتك', 'Your function is called')], B('كل خطوة تثق بما قبلها: فاحصك يأخذ نوعاً صحيحاً، ودالتك تأخذ شيئاً كاملاً.', 'Each step trusts the one before: your validator gets the right type, and your function gets a thing that is whole.'))
  ]
};
