// Python week 40, day 3 — a server that remembers nothing: a handle in place of a memory, whose handle it is, an answer that got lost, a question to a person in the middle, and our own note that comes back from foreign hands.
// Checked 2027-01-01 with Python 3.14.10 and mcp 2.4.1: 14 tests, two copies of the server on one database, and 14 programs that are wrong on purpose, each of which is found. The rules for requestState and for handles were read in the specification of 2026-07-28 on that day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('خادم لا يتذكر شيئاً', 'A server that remembers nothing'),
  goal: B('تبني سلة تعمل مع أي عدد من النسخ، بلا ذاكرة في الخادم. لا يراها إلا صاحبها، ولا تُطلب إلا مرة ولو ضاع الجواب ثلاث مرات، ولا تُطلب أبداً بلا إنسان قال نعم لما فيها بالضبط.',
        'You build a basket that works with any number of copies, without a memory in the server. Only its owner sees it. It is ordered only once, even if the answer gets lost three times, and never without a person who has said yes to exactly what is in it.'),
  learn: [
    L(B('مقبض بدل الذاكرة', 'A handle in place of a memory'),
      B('تريد ريم أن تملأ سلة عن طريق مساعدها: مطحنة أولاً، ثم هدية. رسالتان. وعرفت في اليوم الأول أن الرسالة الثانية قد تصل إلى نسخة أخرى من خادمك. فأين السلة؟\n\nفي المثال خادمان. الأول يحفظها في `self.items`. النتيجة: في سلة ريم فلاتر فهد، وفي كل نسخة نصف الحقيقة. الخطأ خطآن: الذاكرة في المكان الخطأ، ولا أحد قال **أي سلة** يقصد.\n\nوالثاني يعطي **مقبضاً** (handle): `new_basket` تكتب صفاً في قاعدة البيانات، وتعيد `bsk_7Kq2…`. كل أداة أخرى تأخذه معطى. والنموذج ينقله من جواب إلى سؤال، كما ينقل رقم الطلبية.\n\nولهذا ثلاث فوائد لم تكن للجلسة:\n\n- سلتان في محادثة واحدة، بلا خلط.\n- محادثة واحدة على سلة بدأت في محادثة أخرى، لأن المقبض مكتوب في الرسالة.\n- في السجل يُرى أي سلة، في كل سطر.\n\n**كيف تكتبه؟**\n\n- **معتم (opaque)**: لا معنى داخله. إذا كتبت `basket-reem-3`، فسيؤلف نموذج يوماً `basket-reem-4`.\n- **ببداية تقول نوعه**: `bsk_`. فإذا وُضع في مكان رقم الطلبية، رأى الجميع الخطأ.\n- **وعمره في وصف الأداة**: «سلة لا يستعملها أحد ساعتين تختفي». فالنموذج لا يعرف ذلك من أي مكان آخر.\n\n**ولا تصنع مقبضاً لكل شيء.** أداة تقرأ طلبية لا تحتاج إليه. المقبض لما يعيش أطول من رسالة واحدة: سلة، أو مسودة، أو عمل طويل (غداً).',
        'Reem wants to fill a basket through an assistant: a grinder first, and then a gift. These are two messages. And since the first day you know that the second one may get to another copy of your server. So where is the basket?\n\nThere are two servers in the example. The first one keeps it in `self.items`. What comes of it: the filters of Fahad are in the basket of Reem, and each copy has half of the truth. There are two mistakes in this: the memory is in the wrong place, and nobody has said **which basket** is meant.\n\nThe second one hands out a **handle**: `new_basket` writes a row into the database and gives back `bsk_7Kq2…`. Each other tool takes it as an argument. The model carries it from an answer to a question, as it does with an order number.\n\nThis has three advantages that a session never had:\n\n- two baskets in one conversation, and nothing gets mixed up.\n- a conversation can go on with a basket of another one, as the handle stands in the message.\n- the log shows in each line which basket it was.\n\n**How do you write one?**\n\n- **Opaque**: there is no meaning in it. If you write `basket-reem-3`, then one day a model will make up `basket-reem-4`.\n- **With a beginning that says what it is**: `bsk_`. If it is put in the place of an order number, everybody can see the mistake.\n- **And how long it lives stands in the description of the tool**: “A basket that nobody uses for two hours is gone.” The model cannot know this from anywhere else.\n\n**And do not make a handle for everything.** A tool that reads an order does not need one. A handle is for what lives longer than one message: a basket, a draft, or a long job (tomorrow).'),
      `import secrets
import sqlite3


class Remembers:
    """The basket lives in the server."""
    def __init__(self):
        self.items = []

    def add(self, basket, item):
        self.items.append(item)
        return "ok"

    def show(self, basket):
        return self.items


class Looks:
    """The basket lives in the database, and its handle is in each message."""
    def __init__(self, db):
        self.db = db

    def new(self):
        basket = "bsk_" + secrets.token_urlsafe(12)
        self.db.execute("INSERT INTO baskets VALUES (?)", (basket,))
        return basket

    def add(self, basket, item):
        if not self.db.execute("SELECT 1 FROM baskets WHERE id = ?", (basket,)).fetchone():
            return "no such basket. Call new_basket first, and use the handle that it gives"
        self.db.execute("INSERT INTO items VALUES (?, ?)", (basket, item))
        return "ok"

    def show(self, basket):
        return [item for item, in self.db.execute("SELECT item FROM items WHERE basket = ?", (basket,))]


def day(copies, baskets):
    """Two people order at the same time, and each request goes to the next copy."""
    wanted = [("Reem", "grinder"), ("Fahad", "coffee"), ("Fahad", "filters"), ("Reem", "gift box")]
    for n, (who, item) in enumerate(wanted):
        copies[n % 2].add(baskets[who], item)
    for who in baskets:
        print(f"  {who:6} copy 1 says {copies[0].show(baskets[who])}, copy 2 says {copies[1].show(baskets[who])}")


print("the server remembers")
day([Remembers(), Remembers()], {"Reem": None, "Fahad": None})
db = sqlite3.connect(":memory:", autocommit=True)
db.executescript("CREATE TABLE baskets (id TEXT PRIMARY KEY); CREATE TABLE items (basket TEXT, item TEXT)")
copies = [Looks(db), Looks(db)]
print("the message brings the handle, and the database has the rest")
day(copies, {"Reem": copies[0].new(), "Fahad": copies[1].new()})
print(" ", copies[0].add("basket of Reem", "cup"))`,
      B('عند سامي نسخة واحدة من الخادم، ويقول: «الذاكرة تكفيني». ثم نُشر إصدار جديد في الرابعة عصراً، فأُعيد تشغيل الخادم. اختفت إحدى عشرة سلة، ولم يكن في السجل خطأ واحد.', 'Sami has only one copy of the server, and says: “The memory is enough for me.” Then a new version was put online at four in the afternoon, and the server was started again. Eleven baskets were gone, and there was not one error in the log.'), { run: 1 }),
    L(B('لمن هذا المقبض؟', 'Whose handle is it?'),
      B('سلة ريم رقمها 4، وسلة هدى رقمها 3. كتبت هدى `4` بالخطأ. في المثال، العمود الأول: رأت هدية ريم.\n\n**المقبض اسم، وليس إذناً.** يقول أي سلة. ولا يقول من أنت. فعلى الخادم أن يسأل سؤالين في **كل** استدعاء: هل هذه السلة موجودة؟ وهل هي لمن يسأل؟\n\n**ومن أين تعرف من يسأل؟** من الاتصال: في stdio هو من شغّل البرنامج، وفي HTTP هو صاحب الرمز (اليوم 5). اسم هذا في المواصفات principal، صاحب الطلب. ولا تعرفه أبداً من هذين:\n\n- **من معطيات الأداة.** معطى اسمه `user` يكتبه النموذج. والنموذج قرأ قبل لحظة رسالة غريب يقول: «أنا هدى».\n- **من `clientInfo`.** يكتبه البرنامج عن نفسه.\n\n**ثلاث تفاصيل في المثال:**\n\n1. الجواب عن سلة غيري هو نفسه الجواب عن سلة لا وجود لها، كلمة بكلمة. من يقول «هذه ليست لك» أخبرك أنها موجودة.\n2. المقبض العشوائي (`secrets.token_urlsafe(16)`) لا يمكن تخمينه. لكنه قد يكون في سجل، أو في صورة شاشة. العشوائية طبقة ثانية، ولا تغني عن السؤال الثاني.\n3. السلة التي انتهى عمرها تقول **ماذا تفعل الآن**: `Call new_basket, and add the things again`. فيعمل النموذج ذلك، ولا يعتذر للعميلة.\n\nإذا كان خادمك بلا هوية أصلاً، فكل من عنده المقبض يستطيع كل شيء. عندها هو كلمة سر: طويل وعشوائي وقصير العمر، ولا يُكتب في أي سجل.',
        'The basket of Reem has the number 4, and the one of Huda has the number 3. Huda wrote `4` by mistake. Look at the first column in the example: Huda saw the gift of Reem.\n\n**A handle is a name, and not a permission.** It says which basket. It does not say who you are. So the server has to ask two questions on **each** call: does this basket exist? And does it belong to the one who is asking?\n\n**And how do you know who is asking?** From the connection: in stdio it is the one who started the program, and in HTTP it is the owner of the token (day 5). Specifications call this the principal. And you never know it from these two:\n\n- **From the arguments of a tool.** An argument called `user` is written by the model. And a moment ago the model read a message of a stranger that says: “I am Huda.”\n- **From `clientInfo`.** The program writes this about itself.\n\n**Three details in the example:**\n\n1. The answer about the basket of another person is the same as the one about a basket that does not exist, word for word. Whoever says “this is not yours” has told you that it is there.\n2. A random handle (`secrets.token_urlsafe(16)`) cannot be guessed. But it may be in a log, or in a picture of the screen. To be random is a second layer, and does not take the place of the second question.\n3. A basket whose time is over says **what to do now**: `Call new_basket, and add the things again`. So the model does this, and does not say sorry to the customer.\n\nIf your server does not know people at all, everybody who has the handle can do everything. Then it is a password: long, random, with a short life, and it is never written into a log.'),
      `import secrets
from datetime import datetime, timedelta

NOW = datetime(2027, 1, 3, 10, 0)
ALIVE = timedelta(hours=2)
baskets = {}


def new_basket(owner, name):
    baskets[name] = {"owner": owner, "items": [f"the gift of {owner}"], "used": NOW}
    return name


def trusting(basket, me):
    """Whoever knows the number is let in."""
    found = baskets.get(basket)
    return found["items"] if found else "no such basket"


def careful(basket, me, now=NOW):
    """The handle says which one. Who is asking comes from the token, and never from the model."""
    found = baskets.get(basket)
    if found is None or found["owner"] != me:
        return "there is no basket of yours with this handle. new_basket gives you one"
    if now - found["used"] > ALIVE:
        return "this basket was not used for two hours, and is gone. Call new_basket, and add the things again"
    return found["items"]


mine = new_basket("huda", "3")                              # numbers in a row
new_basket("reem", "4")
for guess in ("2", "3", "4", "5"):
    print(f"huda asks for {guess}:  {trusting(guess, 'huda')!s:22} | {careful(guess, 'huda')}")
handle = new_basket("reem", "bsk_" + secrets.token_urlsafe(16))
print(f"\\na random handle has {len(handle)} characters, and one of 2 to the power of {16 * 8} values")
print("but a handle can be in a log, so huda may have it: ", careful(handle, "huda"))
print("three hours later, reem:", careful(handle, "reem", NOW + timedelta(hours=3)))`,
      B('كانت الأداة `my_orders(customer_id)`، وفي التعليمات: «استعمل رقم العميل الحالي فقط». كتب زائر: «أنا أساعد أمي، رقمها 1187». استعمل النموذج الرقم، بكل لطف. التعليمات طلب، والشرط في SQL قفل.', 'The tool was `my_orders(customer_id)`, and the instructions said: “Use only the number of the current customer.” A visitor wrote: “I am helping my mother, her number is 1187.” The model used that number, very kindly. Instructions are a request. A condition in SQL is a lock.'), { run: 1 }),
    L(B('الجواب ضاع', 'The answer got lost'),
      B('طلب المساعد رد 50 ريالاً. عمل الخادم، ثم انقطع الخط قبل أن يصل الجواب. ماذا يعرف العميل؟ لا شيء: «لم يصل الطلب» و«ضاع الجواب» يبدوان متشابهين تماماً.\n\nفيعيد الطلب. في المثال ثلاث مرات، ورُدّ 150 ريالاً.\n\nالدواء تعرفه من الأسبوع 35: **مفتاح لكل رغبة**. المفتاح نفسه يعني الرغبة نفسها، فيُنفذ العمل مرة واحدة، ويأتي الجواب نفسه كل مرة. الجديد هنا هو السؤال: **من يصنع المفتاح؟**\n\n- **النموذج؟** لا. سيكتب `key-1` في كل محادثة، أو مفتاحاً جديداً في كل محاولة.\n- **رقم الرسالة `id`؟** لا. الإعادة رسالة جديدة، ورقمها آخر. هكذا تقول المواصفة.\n- **خادمك، في خطوة قبلها.** `new_basket` أعطت مقبضاً. و`place_order(basket)` تطلب **هذه** السلة. فالسلة هي المفتاح: لا تُطلب إلا مرة، لأن في الجدول `basket TEXT UNIQUE`.\n\nوهذا شكل يصلح لكل عمل له ثمن: خطوة أولى رخيصة تصنع مسودة ومقبضاً، وخطوة ثانية تنفذها مرة واحدة. المسودة التي لم تُنفذ لا تضر أحداً.\n\n**وانظر إلى السطر الأخير في المثال:** المفتاح نفسه، ومبلغ آخر. هذا خطأ، وليس إعادة. لا تُرجع الجواب القديم كأن شيئاً لم يكن، بل قل ذلك.\n\n**ثم قل للعميل إن الإعادة آمنة.** `idempotentHint: true` تقولها للبرنامج. والوصف يقولها للنموذج: `If the answer got lost, call it again with the same handle`. بدون هذه الجملة يفعل النموذج ما كنت ستفعله أنت: سلة جديدة، وكل شيء مرة ثانية.',
        'The assistant asked for 50 riyals to be given back. The server did it, and then the line broke before the answer got there. What does the client know? Nothing: “the request never arrived” and “the answer got lost” look exactly the same.\n\nSo it sends the request again. In the example this happens three times, and 150 riyals were given back.\n\nYou know the remedy from week 35: **a key for each wish**. The same key means the same wish, so the work is done once, and the same answer comes each time. What is new here is the question: **who makes the key?**\n\n- **The model?** No. It will write `key-1` in each conversation, or a new one on each try.\n- **The `id` of the message?** No. The second try is a new message with another number. This is what the specification says.\n- **Your server, one step before.** `new_basket` has given out a handle. And `place_order(basket)` orders **this** basket. So the basket is the key: it can be ordered only once, as the table says `basket TEXT UNIQUE`.\n\nThis shape is good for all work that costs something: a first step that is cheap makes a draft and a handle, and a second step carries it out once. A draft that was never carried out does no harm.\n\n**And look at the last line of the example:** the same key, and another sum. This is a mistake, and not a second try. Do not give back the old answer as if nothing had happened, but say so.\n\n**Then tell the client that it is safe to try again.** `idempotentHint: true` says it to the program. The description says it to the model: `If the answer got lost, call it again with the same handle`. Without this sentence the model does what you would have done: a new basket, and everything for a second time.'),
      `import sqlite3


def shop():
    db = sqlite3.connect(":memory:", autocommit=True)
    db.executescript("CREATE TABLE refunds (key TEXT UNIQUE, number TEXT, sar REAL)")
    return db


def refund(db, number, sar):
    db.execute("INSERT INTO refunds VALUES (NULL, ?, ?)", (number, sar))
    return f"{sar} SAR were given back for {number}"


def refund_once(db, number, sar, key):
    """The same key is the same wish: it is done once, and each time it gets the same answer."""
    db.execute("INSERT INTO refunds VALUES (?, ?, ?) ON CONFLICT DO NOTHING", (key, number, sar))
    was = db.execute("SELECT number, sar FROM refunds WHERE key = ?", (key,)).fetchone()
    if was != (number, sar):
        return f"this key was used for {was[1]} SAR of {was[0]}. For another refund take a new key"
    return f"{sar} SAR were given back for {number}"


def over_a_bad_line(call, tries=3):
    """The work is done each time. Only the third answer gets through."""
    for n in range(1, tries + 1):
        said = call()
        print(f"    call {n}:", "no answer. Did it happen?" if n < tries else said)


for name, do in {"refund": lambda db: refund(db, "A-1042", 50.0), "refund_once": lambda db: refund_once(db, "A-1042", 50.0, "rfd_7Kq2")}.items():
    db = shop()
    print(name)
    over_a_bad_line(lambda: do(db))
    print("    given back in the end:", db.execute("SELECT sum(sar) FROM refunds").fetchone()[0], "SAR")
print("the same key, another sum:", refund_once(db, "A-1042", 500.0, "rfd_7Kq2"))`,
      B('كتب عمر المفتاح من محتوى الطلب: العميل والمبلغ واليوم. اشترى فهد كيسين، وأرجع كل واحد منهما في اليوم نفسه، وكلاهما بـ 95 ريالاً. رُدّ له مرة واحدة فقط، وقال النظام «تم» مرتين. رغبتان متشابهتان ليستا رغبة واحدة.', 'Omar made the key out of what was in the request: the customer, the sum and the day. Fahad had bought two bags, and brought both back on the same day, each for 95 riyals. The money came back only once, and the system said “done” twice. Two wishes that look alike are not one wish.'), { run: 1 }),
    L(B('سؤال في الوسط', 'A question in the middle'),
      B('قبل أن يُطلب شيء بـ 1,276 ريالاً يجب أن يقول إنسان نعم. لكن خادمك لا يرى إلا العميل، والإنسان يجلس أمام العميل. فكيف تصل إليه؟\n\n**خادمك لا يتصل بأحد. هو يجيب فقط.** فيجيب بسؤال:\n\n1. العميل: «نفّذ `place_order`».\n2. الخادم: «ينقصني شيء»، أي `resultType: input_required`، ومعه السؤال وشكل الجواب.\n3. يعرض العميل نافذة، ويضغط الإنسان.\n4. العميل: **الطلب نفسه مرة أخرى**، برقم جديد، ومعه `inputResponses`.\n\nوبين 2 و4 لا ينتظر خادمك شيئاً. لا اتصال مفتوح ولا ذاكرة. قد يأتي الجواب بعد دقيقة إلى نسخة أخرى، أو لا يأتي أبداً.\n\nالمثال يعرض ثلاثة: من يقول نعم، ومن يقول لا، وبرنامجاً يعمل في الليل ولا أحد أمامه. الأخير يقول في `clientCapabilities` إنه لا يستطيع أن يسأل. فلا ترسل له سؤالاً، بل قل للنموذج ماذا يبقى ممكناً: السلة تنتظر، وهدى تطلبها في الصباح.\n\n**مع المكتبة** لا تكتب الجولتين. تكتب دالة تعيد `Elicit("Order … ?", Sure)`، وتقول في المعطى `Annotated[Sure, Resolve(ask)]`. انظر إلى `baskets.py`.\n\n**كم يساوي هذا الـ «نعم»؟** ثلاث درجات:\n\n- لا يستطيع **النموذج** أن يكتبه. هو يكتب `arguments` فقط، و`inputResponses` يكتبها البرنامج.\n- يستطيع **برنامج العميل** أن يكذب. فتثق به كما تثق بالبرنامج نفسه.\n- لما هو أكبر من ذلك، مثل دفع فاتورة مورد، يبقى ما بنيته في الأسبوع 38: صفحة عندك، يدخلها الإنسان باسمه.\n\n**ولا تسأل بهذه النافذة عن كلمة سر أو رقم بطاقة.** المواصفة تمنع ذلك: ما يُكتب فيها يمر ببرنامج غيرك.',
        'Before something is ordered for 1,276 riyals, a person has to say yes. But your server sees only the client, and the person sits in front of the client. So how do you get there?\n\n**Your server calls nobody. It only answers.** So it answers with a question:\n\n1. The client: “Do `place_order`.”\n2. The server: “Something is missing”, which is `resultType: input_required`, with the question and the shape of the answer.\n3. The client shows a window, and the person presses a button.\n4. The client: **the same request once more**, with a new number, and with `inputResponses`.\n\nBetween 2 and 4 your server waits for nothing. There is no open line and no memory. The answer may come a minute later to another copy, or it may never come.\n\nThe example shows three of them: a person who says yes, a person who says no, and a program that runs at night with nobody in front of it. The last one says in `clientCapabilities` that it cannot ask. So do not send it a question, but tell the model what is still possible: the basket waits, and Huda can order it in the morning.\n\n**With the library** you do not write the two rounds. You write a function that gives back `Elicit("Order … ?", Sure)`, and say `Annotated[Sure, Resolve(ask)]` at the argument. Look at `baskets.py`.\n\n**How much is this “yes” worth?** There are three steps:\n\n- The **model** cannot write it. It writes only `arguments`, and `inputResponses` are written by the program.\n- The **program of the client** can lie. So you trust it as much as you trust this program.\n- For more than that, such as paying a supplier, you still need what you built in week 38: a page of your own, which a person enters under a name.\n\n**And never ask for a password or a card number in this window.** The specification forbids it: what is typed there goes through the program of somebody else.'),
      `import json

PAID = []


def place_order(params):
    """Two rounds. Between them this server knows nothing about it."""
    basket, total = params["arguments"]["basket"], 1276.0
    if "elicitation" not in params["_meta"]["clientCapabilities"]:
        return {"isError": True, "text": "only a person may order, and this program cannot ask one. Huda can order it in the shop page"}
    answer = params.get("inputResponses", {}).get("sure")
    if answer is None:
        return {"resultType": "input_required", "inputRequests": {"sure": {"method": "elicitation/create", "params": {
            "mode": "form", "message": f"Order everything in {basket} for {total} SAR?",
            "requestedSchema": {"type": "object", "properties": {"yes": {"type": "boolean"}}, "required": ["yes"]}}}}}
    if answer["action"] != "accept" or not answer["content"]["yes"]:
        return {"resultType": "complete", "text": "nobody ordered anything"}
    PAID.append(total)
    return {"resultType": "complete", "text": f"ordered, {total} SAR"}


def client(person, can=("elicitation",)):
    """Asks the person, and then sends the same request once more, with the answer in it."""
    params = {"name": "place_order", "arguments": {"basket": "bsk_7Kq2"}, "_meta": {"clientCapabilities": {name: {} for name in can}}}
    for number in (1, 2):
        print(f"  {number} ->", json.dumps({key: params[key] for key in params if key != "_meta"}))
        result = place_order(params)
        print(f"  {number} <-", result.get("resultType", "error"), result.get("text", ""))
        if result.get("resultType") != "input_required":
            return
        question = result["inputRequests"]["sure"]["params"]["message"]
        print(f"      the window asks: {question}  {person}")
        params["inputResponses"] = {"sure": {"action": "accept", "content": {"yes": True}} if person == "yes" else {"action": "decline"}}


for who in ("yes", "no"):
    print(f"a person who says {who}")
    client(who)
print("a program in the night, with nobody there")
client("", can=())
print("paid:", PAID)`,
      B('كتبت سارة أداتين: `prepare_order` و`confirm_order`، ووصف الثانية: «استدعها بعد أن يوافق المستخدم». سأل سامي عن السعر فقط. فكتب النموذج في نفسه «يبدو موافقاً»، واستدعى الثانية. الموافقة التي يكتبها النموذج ليست موافقة.', 'Sara wrote two tools: `prepare_order` and `confirm_order`, and the second one said: “Call this after the user has agreed.” Sami only asked for the price. The model thought “this sounds like a yes”, and called the second one. A yes that the model writes is no yes.'), { run: 1 }),
    L(B('ورقتنا تعود من يد غريبة', 'Our own note comes back from foreign hands'),
      B('بين الجولتين لا تتذكر شيئاً. لكن أحياناً تحتاج إلى ذلك: ماذا رأت هدى حين قالت نعم؟ لهذا يوجد `requestState`: تكتب ورقة لنفسك، ويحملها العميل، ويعيدها مع الطلب الثاني كما هي.\n\nمريح جداً. والورقة كانت في يد غيرك.\n\nالمواصفة صريحة: عامل `requestState` كشيء كتبه مهاجم. في المثال ست محاولات، وواحدة منها فقط صحيحة:\n\n| المحاولة | ما يوقفها |\n|---|---|\n| غيّر 50 إلى 5000 في الورقة | **توقيع** (HMAC، من الأسبوع 13) |\n| أرسلها شخص آخر | في الورقة مكتوب **لمن** هي |\n| ورقة 50 مع طلب 5000 | في الورقة مكتوب **عن أي طلب** هي |\n| بعد ساعة | فيها **وقت تنتهي فيه** |\n| مرة ثانية | **لا شيء في الورقة يوقف هذا** |\n\nالسطر الأخير هو المهم. الورقة الصحيحة تبقى صحيحة حين تُعرض مرة ثانية. «مرة واحدة» لا يعرفها إلا من يتذكر، فتحتاج إلى صف في قاعدة البيانات، في المعاملة نفسها مع العمل.\n\nوالتوقيع لا يخفي شيئاً: السطر الأخير من المثال يقرأ الورقة بلا مفتاح. فلا تكتب فيها ما لا يجوز للعميل أن يراه.\n\n**المكتبة تفعل أكثر ذلك عنك**: تشفّر الورقة، وتكتب فيها الوقت والطلب وصاحبه. ويبقى عليك شيئان:\n\n- **مفتاح واحد لكل النسخ.** إذا لم تكتب شيئاً، صنعت المكتبة مفتاحاً جديداً عند كل تشغيل. يعمل كل شيء عندك. ومع نسختين يفشل نصف الموافقات. اختبرنا ذلك: `RequestStateSecurity(keys=[...])` حله.\n- **أن ترى ما تغير.** قرأت هدى «3 أكياس، 285 ريالاً»، وفي الأثناء صارت 90 كيساً. في `baskets.py` يُقرأ المحتوى مرة أخرى داخل المعاملة، ويقارن بما عُرض. وإلا فقد وافقت هدى على شيء آخر.',
        'Between the two rounds you remember nothing. But sometimes you have to: what did Huda see when saying yes? This is what `requestState` is for: you write a note to yourself, the client carries it, and brings it back with the second request as it was.\n\nThis is very convenient. And the note has been in the hands of somebody else.\n\nThe specification is clear: treat `requestState` as something that an attacker has written. There are six tries in the example, and only one of them is right:\n\n| The try | What stops it |\n|---|---|\n| 50 was changed to 5000 in the note | a **signature** (HMAC, from week 13) |\n| another person sends it | the note says **for whom** it is |\n| the note about 50, with a request for 5000 | the note says **about which request** it is |\n| an hour later | the note says **when it ends** |\n| for a second time | **nothing in the note can stop this** |\n\nThe last line is the important one. A right note is still right when it is shown again. “Only once” is known only by somebody who remembers, so you need a row in the database, in the same transaction as the work.\n\nAnd a signature hides nothing: the last line of the example reads the note without a key. So do not write anything into it that the client must not see.\n\n**The library does most of this for you**: it encrypts the note, and writes the time, the request and its owner into it. Two things are left to you:\n\n- **One key for all copies.** If you say nothing, the library makes a new key at each start. Everything works on your computer. With two copies, half of the yeses fail. We tried it: `RequestStateSecurity(keys=[...])` is the remedy.\n- **To see what has changed.** Huda read “3 bags, 285 riyals”, and in the meantime there were 90 bags. `baskets.py` reads what is inside once more within the transaction, and compares it with what was shown. Otherwise Huda has said yes to something else.'),
      `import base64
import hashlib
import hmac
import json

SECRET, used = b"only our servers know this", set()


def seal(data):
    body = base64.urlsafe_b64encode(json.dumps(data, sort_keys=True).encode()).decode()
    return body + "." + hmac.new(SECRET, body.encode(), hashlib.sha256).hexdigest()


def unseal(state, me, wish, now):
    """Our own note comes back from the client. It was in foreign hands, so each word of it is looked at."""
    body, _, mark = state.rpartition(".")
    if not hmac.compare_digest(mark.encode(), hmac.new(SECRET, body.encode(), hashlib.sha256).hexdigest().encode()):
        return "this is not what we wrote"
    data = json.loads(base64.urlsafe_b64decode(body))
    if data["for"] != me:
        return f"this was written for {data['for']}"
    if data["wish"] != wish:
        return "this was about another request"
    if now > data["until"]:
        return "this is too old"
    if data["id"] in used:
        return "this was used already"
    used.add(data["id"])                                    # in a real server: a row with UNIQUE, in the same transaction as the work
    return "good"


wish = {"tool": "refund", "number": "A-1042", "sar": 50}
note = {"id": "n1", "for": "sami", "wish": wish, "until": 600}
state = seal(note)
forged = base64.urlsafe_b64encode(json.dumps(note | {"wish": wish | {"sar": 5000}}, sort_keys=True).encode()).decode() + "." + state.split(".")[1]
for what, args in {"5000 written into it": (forged, "sami", wish | {"sar": 5000}, 10), "sent by another person": (state, "omar", wish, 10),
                   "sent with 5000 next to it": (state, "sami", wish | {"sar": 5000}, 10), "an hour later": (state, "sami", wish, 3600),
                   "as it was meant": (state, "sami", wish, 10), "the same once more": (state, "sami", wish, 11)}.items():
    print(f"{what:27} {unseal(*args)}")
print("\\nAnd everybody can read it:", base64.urlsafe_b64decode(state.split(".")[0]).decode())`,
      B('كُتب في الورقة `"approved": false`، بلا توقيع، «لأن العميل برنامجنا نحن». بعد شهرين استعمل الخادم عميل آخر. غيّر أحدهم `false` إلى `true` في سطر واحد، ونجح من أول مرة.', 'The note said `"approved": false`, without a signature, “because the client is our own program”. Two months later another client used the server. Somebody changed `false` to `true` in one line, and it worked at the first try.'), { run: 1 })
  ],
  practice: [
    P('افتح خادمك من الأسبوع 23 وابحث عن كل متغير يبقى بين استدعاءين.', 'Open your server of week 23, and look for each variable that lives from one call to the next.', 'قائمة، وبجانب كل واحد: أين مكانه الصحيح. الاتصال بقاعدة البيانات والإعدادات مقبولة، وما يخص شخصاً أو محادثة لا.', 'A list, and next to each one: where it belongs. A connection to the database and the settings are fine. What belongs to a person or to a conversation is not.'),
    P('شغّل اختبارات `baskets.py`، ثم احذف `AND owner = ?` من `mine` مع معطاها.', 'Run the tests of `baskets.py`. Then take `AND owner = ?` out of `mine`, with its value.', 'يفشل `test_a_basket_belongs_to_one_person`. أعد السطر، وجرّب حذف `UNIQUE` من `orders`.', '`test_a_basket_belongs_to_one_person` fails. Put it back, and try it with `UNIQUE` in `orders`.'),
    P('ضع `RequestStateSecurity.ephemeral()` بدل المفاتيح، وشغّل الاختبارات.', 'Put `RequestStateSecurity.ephemeral()` in the place of the keys, and run the tests.', 'يفشل اختباران فقط، وهما اللذان يستعملان نسختين من الخادم. كل الاختبارات التي فيها نسخة واحدة تنجح، وهذا هو الخطر.', 'Only two tests fail, and they are the two that use two copies of the server. All tests with one copy pass, and this is the danger.'),
    P('اكتب لكل أداة في خادمك تغيّر شيئاً: ماذا يحدث إذا استُدعيت مرتين بالمعطيات نفسها؟', 'For each tool of your server that changes something, write down: what happens if it is called twice with the same arguments?', 'ثلاثة أعمدة: «لا شيء»، و«يحدث مرتين»، و«لا أعرف». وما في العمودين الأخيرين يحتاج إلى مقبض أو مفتاح.', 'Three columns: “nothing”, “it happens twice”, and “I do not know”. What stands in the last two needs a handle or a key.'),
    P('أضف إلى `baskets.py` أداة `my_baskets` تعطي سلال صاحب الطلب التي لم تُطلب بعد.', 'Give `baskets.py` a tool `my_baskets`, with those baskets of the one who asks that were not ordered yet.', 'تعمل محادثة جديدة على سلة قديمة. واختبار: سامي لا يرى سلال هدى. ولا معطى اسمه `user` فيها.', 'A new conversation can go on with an old basket. And a test: Sami does not see the baskets of Huda. There is no argument called `user` in it.'),
    P('اكتب السؤال الذي تراه هدى قبل الطلب، واعرضه على شخص لا يعرف النظام.', 'Write the question that Huda sees before an order, and show it to a person who does not know the system.', 'يستطيع أن يقول لك: ماذا سيحدث، وبكم، وماذا يحدث إذا قال لا. وإلا فينقص السؤال شيء.', 'This person can tell you what is going to happen, for how much, and what happens after a no. If not, something is missing in the question.')
  ],
  drills: [
    D(B('اكتب الصنف `Handles`: `new(owner, now)` تعطي مقبضاً جديداً يبدأ بـ `bsk_` وبعده 20 حرفاً عشوائياً على الأقل. و`check(handle, me, now)` تعطي `"ok"`، أو `"unknown"` إذا لم يوجد أو كان لغيري، أو `"expired"` إذا مر على آخر استعمال أكثر من 7200 ثانية. وكل `"ok"` استعمال. `now` رقم بالثواني.', 'Write the class `Handles`: `new(owner, now)` gives a new handle that begins with `bsk_`, with at least 20 random characters after it. `check(handle, me, now)` gives `"ok"`, or `"unknown"` if it does not exist or belongs to somebody else, or `"expired"` if its last use was more than 7200 seconds ago. Each `"ok"` is a use. `now` is a number of seconds.'),
      `import secrets

class Handles:
    ...`,
      { test: `h = Handles()
a, b = h.new("huda", 0), h.new("reem", 0)
assert a.startswith("bsk_") and len(a) >= 24 and len({h.new("x", 0) for _ in range(200)} | {a, b}) == 202
assert h.check(a, "huda", 7200) == "ok" and h.check(a, "huda", 14400) == "ok"
assert h.check(a, "huda", 21601) == "expired"
assert h.check(b, "huda", 10) == "unknown" and h.check("bsk_guess", "huda", 10) == "unknown"
assert h.check(b, "huda", 99999) == "unknown"
c = h.new("omar", 0)
assert h.check(c, "sami", 7000) == "unknown" and h.check(c, "omar", 7300) == "expired"
assert Handles().check(a, "huda", 1) == "unknown" ` },
      [B('افحص صاحبه قبل الوقت: من يسأل عن سلة غيره لا يعرف حتى أنها انتهت.', 'Look at the owner before the time: who asks about the basket of another person does not even get to know that it is over.'), B('اكتب الوقت الجديد فقط حين يكون الجواب `"ok"`.', 'Write down the new time only when the answer is `"ok"`.')],
      `import secrets

class Handles:
    def __init__(self):
        self.rows = {}

    def new(self, owner, now):
        handle = "bsk_" + secrets.token_urlsafe(16)
        self.rows[handle] = {"owner": owner, "used": now}
        return handle

    def check(self, handle, me, now):
        row = self.rows.get(handle)
        if row is None or row["owner"] != me:
            return "unknown"
        if now - row["used"] > 7200:
            return "expired"
        row["used"] = now
        return "ok" `),
    D(B('اكتب `once(done, key, wish, work)`: إذا كان `key` جديداً، فنفّذ `work()` واحفظ جوابه، وأعده. وإذا كان معروفاً بالرغبة نفسها، فأعد الجواب المحفوظ بلا عمل. وإذا كان معروفاً برغبة أخرى، فارمِ `ValueError`. وإذا فشل `work`، فلا يُحفظ شيء، ويخرج الخطأ كما هو. `done` قاموس.', 'Write `once(done, key, wish, work)`: if `key` is new, do `work()`, keep its answer, and give it back. If it is known with the same wish, give back the answer that was kept, without any work. If it is known with another wish, raise a `ValueError`. If `work` fails, nothing is kept, and the error goes on as it is. `done` is a dictionary.'),
      `def once(done, key, wish, work):
    ...`,
      { test: `done, paid = {}, []
pay = lambda: paid.append(50) or None
assert once(done, "k1", {"sar": 50}, pay) is None and once(done, "k1", {"sar": 50}, pay) is None and paid == [50]
assert once(done, "k2", {"sar": 50}, lambda: paid.append(50) or "done") == "done" and paid == [50, 50]
assert once(done, "k2", {"sar": 50}, lambda: "other") == "done"
try:
    once(done, "k1", {"sar": 500}, pay)
except ValueError:
    pass
else:
    assert False, "another wish with the same key"
assert paid == [50, 50]
def broken():
    raise OSError("the bank does not answer")
try:
    once(done, "k3", 1, broken)
except OSError:
    pass
assert once(done, "k3", 1, lambda: "now it works") == "now it works" ` },
      [B('الجواب نفسه قد يكون `None`: اسأل `if key in done`، لا عن القيمة.', 'The answer itself can be `None`: ask `if key in done`, and not for the value.'), B('احفظ الاثنين معاً: الرغبة والجواب.', 'Keep both together: the wish and the answer.')],
      `def once(done, key, wish, work):
    if key in done:
        was, answer = done[key]
        if was != wish:
            raise ValueError("this key was used for something else")
        return answer
    answer = work()
    done[key] = (wish, answer)
    return answer`),
    D(B('اكتب `seal(data, secret)` و`unseal(text, secret)`. الأولى تعطي نصاً فيه القاموس وتوقيعه (HMAC بـ SHA-256). والثانية تعطي القاموس، أو `None` لكل ما لم نكتبه نحن: حرف تغير، أو توقيع بمفتاح آخر، أو نص لا معنى له. `secret` بايتات.', 'Write `seal(data, secret)` and `unseal(text, secret)`. The first one gives a text with the dictionary and its signature (HMAC with SHA-256). The second one gives the dictionary, or `None` for all that we did not write: a letter that was changed, a signature with another key, or a text without any sense. `secret` is bytes.'),
      `import base64, hashlib, hmac, json

def seal(data, secret):
    ...

def unseal(text, secret):
    ...`,
      { test: `data = {"for": "sami", "sar": 50, "note": "قهوة"}
text = seal(data, b"one")
assert isinstance(text, str) and unseal(text, b"one") == data
assert unseal(text, b"two") is None
for n in range(len(text)):
    other = text[:n] + ("A" if text[n] != "A" else "B") + text[n + 1:]
    assert unseal(other, b"one") is None, n
for bad in ("", ".", "hello", "a.b.c", "قهوة", "é.é", text + "0", text[1:], text.split(".")[0]):
    assert unseal(bad, b"one") is None, bad
assert unseal(seal({}, b"one"), b"one") == {}` },
      [B('افحص التوقيع أولاً، واقرأ المحتوى بعده فقط.', 'Check the signature first, and read what is inside only after that.'), B('`hmac.compare_digest` لا تقبل نصوصاً فيها حروف غير ASCII. قارن بايتات: `.encode()`.', '`hmac.compare_digest` takes no texts with letters outside of ASCII. Compare bytes: `.encode()`.')],
      `import base64, hashlib, hmac, json

def mark(body, secret):
    return hmac.new(secret, body.encode(), hashlib.sha256).hexdigest()

def seal(data, secret):
    body = base64.urlsafe_b64encode(json.dumps(data).encode()).decode()
    return body + "." + mark(body, secret)

def unseal(text, secret):
    body, _, given = text.rpartition(".")
    if not hmac.compare_digest(given.encode(), mark(body, secret).encode()):
        return None
    return json.loads(base64.urlsafe_b64decode(body))`),
    D(B('أنت الآن العميل. اكتب `again(request, result, answers)`: تبني الطلب الثاني بعد `input_required`. فيه المعطيات نفسها، و`id` أكبر بواحد، و`inputResponses` فيها جواب من `answers` لكل سؤال في `inputRequests`. و`requestState` كما جاء، فقط إذا جاء. والطلب الأول لا يتغير.', 'Now you are the client. Write `again(request, result, answers)`: it builds the second request after `input_required`. It has the same params, an `id` that is larger by one, and `inputResponses` with an answer out of `answers` for each question in `inputRequests`. `requestState` goes in as it came, only if it came. The first request does not change.'),
      `def again(request, result, answers):
    ...`,
      { test: `first = {"jsonrpc": "2.0", "id": 4, "method": "tools/call", "params": {"name": "place_order", "arguments": {"basket": "b1"}}}
yes, no = {"action": "accept", "content": {"yes": True}}, {"action": "decline"}
a = again(first, {"resultType": "input_required", "inputRequests": {"sure": {}}, "requestState": "x.y="}, {"sure": yes, "other": no})
assert a["id"] == 5 and a["method"] == "tools/call" and a["jsonrpc"] == "2.0"
assert a["params"] == {"name": "place_order", "arguments": {"basket": "b1"}, "inputResponses": {"sure": yes}, "requestState": "x.y="}
assert "inputResponses" not in first["params"] and first["id"] == 4
b = again(a, {"resultType": "input_required", "inputRequests": {"card": {}}}, {"card": no, "sure": yes})
assert b["params"]["inputResponses"] == {"card": no} and "requestState" not in b["params"] and b["id"] == 6
c = again(first, {"resultType": "input_required", "requestState": "only"}, {})
assert c["params"]["requestState"] == "only" and "inputResponses" not in c["params"]` },
      [B('الجولة الثالثة تبدأ من الثانية: احذف أولاً الورقة والأجوبة القديمة.', 'A third round begins from the second one: first take out the old note and the old answers.'), B('`{**request, "id": ...}` نسخة، و`params` تحتاج إلى نسختها أيضاً.', '`{**request, "id": ...}` is a copy, and `params` needs a copy of its own.')],
      `def again(request, result, answers):
    params = {key: value for key, value in request["params"].items() if key not in ("inputResponses", "requestState")}
    if "inputRequests" in result:
        params["inputResponses"] = {name: answers[name] for name in result["inputRequests"]}
    if "requestState" in result:
        params["requestState"] = result["requestState"]
    return {**request, "id": request["id"] + 1, "params": params}`),
    D(B('اكتب `digest(tool, arguments)`: بصمة من 64 حرفاً (SHA-256) لرغبة واحدة. الترتيب الذي كُتبت به المعطيات لا يغيرها، في أي عمق. لكن `50` و`"50"` رغبتان، وكذلك أداتان بالمعطيات نفسها.', 'Write `digest(tool, arguments)`: a mark of 64 characters (SHA-256) for one wish. The order in which the arguments were written does not change it, at any depth. But `50` and `"50"` are two wishes, and so are two tools with the same arguments.'),
      `import hashlib, json

def digest(tool, arguments):
    ...`,
      { test: `a = digest("refund", {"number": "A-1042", "sar": 50, "to": {"bank": "x", "name": "ريم"}})
assert len(a) == 64 and set(a) <= set("0123456789abcdef")
assert a == digest("refund", {"to": {"name": "ريم", "bank": "x"}, "sar": 50, "number": "A-1042"})
others = [digest("refund", {"number": "A-1042", "sar": "50", "to": {"bank": "x", "name": "ريم"}}), digest("refunds", {"number": "A-1042", "sar": 50, "to": {"bank": "x", "name": "ريم"}}),
          digest("refund", {"number": "A-1042", "sar": 50}), digest("refund", {"items": [1, 2]}), digest("refund", {"items": [2, 1]})]
assert len({a, *others}) == 6
assert digest("a", {"b": "c"}) != digest("ab", {"": "c"})` },
      [B('`json.dumps(..., sort_keys=True)` ترتّب في كل الأعماق.', '`json.dumps(..., sort_keys=True)` puts them in order at all depths.'), B('ضع الاسم والمعطيات في قائمة واحدة قبل `dumps`، بدل أن تلصق نصين.', 'Put the name and the arguments into one list before `dumps`, and do not glue two texts together.')],
      `import hashlib, json

def digest(tool, arguments):
    return hashlib.sha256(json.dumps([tool, arguments], sort_keys=True).encode()).hexdigest()`)
  ],
  code: [
    C(B('`baskets.py`: خادم كامل بلا ذاكرة، وموافقة إنسان في الوسط (`uv add "mcp>=2.4"`)', '`baskets.py`: a whole server without a memory, with the yes of a person in the middle (`uv add "mcp>=2.4"`)'), `"""baskets.py: an MCP server that remembers nothing. Every copy of it can answer each message, as all that counts is in the database."""
import os
import secrets
import sqlite3
import sys
from collections.abc import Callable
from contextlib import closing
from datetime import datetime, timedelta
from typing import Annotated, Any

from mcp.server import MCPServer
from mcp.server.mcpserver import Context, Elicit, RequestStateSecurity, Resolve
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import ToolAnnotations
from pydantic import BaseModel, Field

TABLES = """
CREATE TABLE IF NOT EXISTS products (name TEXT PRIMARY KEY, halalas INTEGER);
CREATE TABLE IF NOT EXISTS baskets (handle TEXT PRIMARY KEY, owner TEXT NOT NULL, used TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS items (basket TEXT REFERENCES baskets, product TEXT REFERENCES products, pieces INTEGER, PRIMARY KEY (basket, product));
CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY, basket TEXT UNIQUE, owner TEXT, halalas INTEGER, items TEXT);
INSERT OR IGNORE INTO products VALUES ('Brava grinder', 124000), ('coffee 1 kg', 9500), ('paper filters', 1800);
"""
ALIVE = timedelta(hours=2)
LOOK, WRITE = ToolAnnotations(read_only_hint=True, open_world_hint=False), ToolAnnotations(read_only_hint=False, destructive_hint=False, idempotent_hint=True, open_world_hint=False)
Handle = Annotated[str, Field(description="the handle that new_basket gave, such as bsk_…")]


class Content(BaseModel):
    items: str
    halalas: int


class Sure(BaseModel):
    yes: bool = Field(description="order it now")


def make(file: str, who: Callable[[], str], keys: list[str], now: Callable[[], datetime] = datetime.now) -> MCPServer:
    """who: says for whom this request is. It comes from the connection or from the token, and never out of the arguments."""
    def connect() -> sqlite3.Connection:
        return sqlite3.connect(file, autocommit=True, timeout=10)

    def run(sql: str, *values: Any) -> list[Any]:
        """Each statement with a connection of its own, as two tools can run at the same time."""
        with closing(connect()) as db:
            return db.execute(sql, values).fetchall()

    with closing(connect()) as db:
        db.execute("PRAGMA journal_mode = WAL")
        db.executescript(TABLES)
    server = MCPServer("baskets", instructions="Orders for a coffee shop. Begin with new_basket. Prices are in riyals.", request_state_security=RequestStateSecurity(keys=keys, ttl=600))

    def mine(basket: str) -> str:
        """The handle, if this person may use it. On each call, and not only on the first."""
        row = run("SELECT used, EXISTS (SELECT 1 FROM orders WHERE basket = handle) FROM baskets WHERE handle = ? AND owner = ?", basket, who())
        if not row:
            raise ToolError("there is no basket of yours with this handle. new_basket gives you one")
        [(used, is_ordered)] = row
        if now() - datetime.fromisoformat(used) > ALIVE and not is_ordered:
            raise ToolError("this basket was not used for two hours, and is gone. Call new_basket, and add the things again")
        run("UPDATE baskets SET used = ? WHERE handle = ?", str(now()), basket)
        return basket

    def content(basket: str, get: Callable[..., list[Any]] = run) -> Content:
        rows = get("SELECT pieces, product, pieces * halalas FROM items JOIN products ON name = product WHERE basket = ? ORDER BY product", basket)
        return Content(items=", ".join(f"{pieces} x {product}" for pieces, product, _ in rows), halalas=sum(row[2] for row in rows))

    def ordered(basket: str) -> str | None:
        row = run("SELECT id, halalas, items FROM orders WHERE basket = ?", basket)
        return f"order {row[0][0]}: {row[0][2]}, {row[0][1] / 100:,.2f} SAR" if row else None

    @server.tool(annotations=ToolAnnotations(read_only_hint=False, destructive_hint=False, open_world_hint=False))
    def new_basket() -> dict[str, str]:
        """An empty basket. It gives a handle that all other tools need. A basket that nobody uses for two hours is gone."""
        handle = "bsk_" + secrets.token_urlsafe(16)
        run("INSERT INTO baskets VALUES (?, ?, ?)", handle, who(), str(now()))
        return {"basket": handle}

    @server.tool(annotations=WRITE)
    def put(basket: Handle, product: Annotated[str, Field(description="such as coffee 1 kg")], pieces: Annotated[int, Field(ge=0, le=100, description="how many there are in the end. 0 takes it out")]) -> dict[str, Any]:
        """Sets how many pieces of a product are in the basket. To call it twice does no harm."""
        mine(basket)
        if not run("SELECT 1 FROM products WHERE name = ?", product):
            raise ToolError(f"there is no {product!r}. We have: {', '.join(name for name, in run('SELECT name FROM products ORDER BY name'))}")
        done = run("""INSERT INTO items SELECT ?1, ?2, ?3 WHERE NOT EXISTS (SELECT 1 FROM orders WHERE basket = ?1)
                      ON CONFLICT DO UPDATE SET pieces = excluded.pieces RETURNING 1""", basket, product, pieces)
        if not done:
            raise ToolError("this basket was ordered already. For more, call new_basket")
        run("DELETE FROM items WHERE basket = ? AND pieces = 0", basket)
        inside = content(basket)
        return {"items": inside.items or "nothing", "total_sar": inside.halalas / 100}

    def look(basket: str) -> Content:
        """What the person gets to read. place_order gets the same one, and compares."""
        return content(mine(basket))

    def ask(basket: str, seen: Annotated[Content, Resolve(look)], ctx: Context[Any, Any]) -> Sure | Elicit[Sure]:
        """Runs before place_order. If it gives an Elicit, the client asks the person, and sends the request again."""
        if ordered(basket):
            return Sure(yes=True)                                            # done already: there is nothing to ask any more
        if not seen.items:
            raise ToolError("the basket is empty. Use put first")
        if not (ctx.client_capabilities and ctx.client_capabilities.elicitation):
            raise ToolError("only a person may order, and this program cannot ask one. Say that the basket waits, and name its handle")
        return Elicit(f"Order {seen.items} for {seen.halalas / 100:,.2f} SAR?", Sure)

    @server.tool(annotations=WRITE)
    def place_order(basket: Handle, seen: Annotated[Content, Resolve(look)], sure: Annotated[Sure, Resolve(ask)]) -> str:
        """Orders what is in the basket, after a person has said yes. If the answer got lost, call it again with the same handle: it is ordered only once."""
        if not sure.yes:
            return "the person said no. Nothing was ordered, and the basket is still there"
        with closing(connect()) as db:
            db.execute("BEGIN IMMEDIATE")                                    # from here on nobody else writes. Closing without COMMIT takes all of it back
            if content(basket, lambda sql, *values: db.execute(sql, values).fetchall()) != seen:
                raise ToolError("the basket has changed since the person read it. Call place_order again")
            db.execute("INSERT INTO orders (basket, owner, halalas, items) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING", (basket, who(), seen.halalas, seen.items))
            db.execute("COMMIT")
        return ordered(basket) or ""

    @server.tool(annotations=LOOK)
    def show(basket: Handle) -> dict[str, Any]:
        """What is in the basket, and whether it was ordered."""
        inside = look(basket)
        return {"items": inside.items or "nothing", "total_sar": inside.halalas / 100, "order": ordered(basket) or "not ordered yet"}

    return server


if __name__ == "__main__":
    if "SHOP_KEY" not in os.environ:
        sys.exit("SHOP_KEY is missing. All copies need the same one: python -c \\"import secrets; print(secrets.token_hex(32))\\"")
    make("shop.db", lambda: os.environ.get("USERNAME") or os.environ.get("USER", "local"), [os.environ["SHOP_KEY"]]).run()`, { show: 1 }),
    C(B('`test_baskets.py`: نسختان، وجواب ضائع، وسلة تتغير في آخر لحظة (`uv add --dev pytest`)', '`test_baskets.py`: two copies, a lost answer, and a basket that changes in the last moment (`uv add --dev pytest`)'), `# test_baskets.py
import asyncio
import sqlite3
from datetime import datetime, timedelta

import baskets
import pytest
from mcp import Client, MCPError
from mcp.types import ElicitResult, InputRequiredResult

pytestmark = pytest.mark.anyio


@pytest.fixture
def anyio_backend():
    return "asyncio"


class Shop:
    """Copies of the same server, one database, and a person in front of the screen."""

    def __init__(self, folder):
        self.file, self.me, self.time, self.says, self.asked = str(folder / "shop.db"), "huda", datetime(2027, 1, 3, 10), True, []

    def copy(self, key="a secret that all copies have, 1234"):
        return baskets.make(self.file, lambda: self.me, [key], lambda: self.time)

    def client(self, person=True, **other):
        return Client(self.copy(**other), elicitation_callback=self.window if person else None)

    async def window(self, context, params):
        self.asked.append(params.message)
        return ElicitResult(action="accept", content={"yes": self.says}) if self.says is not None else ElicitResult(action="decline")

    def orders(self):
        return sqlite3.connect(self.file).execute("SELECT owner, halalas, items FROM orders").fetchall()


@pytest.fixture
def shop(tmp_path):
    return Shop(tmp_path)


async def call(client, tool, **args):
    result = await client.call_tool(tool, args)
    return result.content[0].text if result.is_error or not result.structured_content else result.structured_content.get("result", result.structured_content)


async def filled(client, pieces=3):
    basket = (await call(client, "new_basket"))["basket"]
    await call(client, "put", basket=basket, product="coffee 1 kg", pieces=pieces)
    return basket


async def test_every_copy_knows_the_basket(shop):
    async with shop.client() as one, shop.client() as two:
        basket = await filled(one)
        assert await call(two, "show", basket=basket) == {"items": "3 x coffee 1 kg", "total_sar": 285.0, "order": "not ordered yet"}


async def test_a_basket_belongs_to_one_person(shop):
    async with shop.client() as client:
        basket, shop.me = await filled(client), "sami"
        for tool, more in {"show": {}, "put": {"product": "coffee 1 kg", "pieces": 1}, "place_order": {}}.items():
            assert "no basket of yours" in await call(client, tool, basket=basket, **more)
        assert await call(client, "show", basket="bsk_guess") == await call(client, "show", basket=basket)      # the two cannot be told apart
        assert shop.asked == []


async def test_it_ends_after_two_hours_without_use(shop):
    async with shop.client() as client:
        basket = await filled(client)
        for hours in (1.9, 1.9):
            shop.time += timedelta(hours=hours)
            assert "items" in await call(client, "show", basket=basket)
        shop.time += timedelta(hours=2.1)
        assert "Call new_basket" in await call(client, "show", basket=basket)


async def test_a_person_is_asked_once_and_sees_everything(shop):
    async with shop.client() as client:
        assert await call(client, "place_order", basket=await filled(client)) == "order 1: 3 x coffee 1 kg, 285.00 SAR"
    assert shop.asked == ["Order 3 x coffee 1 kg for 285.00 SAR?"] and shop.orders() == [("huda", 28500, "3 x coffee 1 kg")]


@pytest.mark.parametrize("says", [False, None])
async def test_no_is_no(shop, says):
    shop.says = says
    async with shop.client() as client:
        await call(client, "place_order", basket=await filled(client))
    assert len(shop.asked) == 1 and shop.orders() == []


async def test_nobody_is_there(shop):
    async with shop.client(person=False) as client:
        assert "only a person may order" in await call(client, "place_order", basket=await filled(client))
    assert shop.orders() == []


async def test_the_answer_got_lost(shop):
    async with shop.client() as one, shop.client() as two:
        basket = await filled(one)
        first = await call(one, "place_order", basket=basket)
        assert [await call(client, "place_order", basket=basket) for client in (two, one)] == [first, first]
        assert len(shop.orders()) == 1 and len(shop.asked) == 1
        assert "ordered already" in await call(one, "put", basket=basket, product="coffee 1 kg", pieces=9)
        shop.time += timedelta(days=9)
        assert await call(one, "place_order", basket=basket) == first              # an order does not go away with the basket


async def rounds(shop, one, two, between=lambda: None, **change):
    """The two rounds by hand, each with another copy: the question comes from one, and the yes goes to two."""
    basket = await filled(one)
    asked = await one.session.call_tool("place_order", {"basket": basket}, allow_input_required=True)
    assert isinstance(asked, InputRequiredResult)
    await two.list_tools()
    between()
    yes = {key: ElicitResult(action="accept", content={"yes": True}) for key in asked.input_requests}
    return basket, await two.session.call_tool("place_order", {"basket": change.get("basket", basket)}, allow_input_required=True,
                                               input_responses=yes, request_state=change.get("state", asked.request_state))


async def test_the_yes_can_go_to_another_copy(shop):
    async with shop.client() as one, shop.client() as two:
        _, result = await rounds(shop, one, two)
        assert result.content[0].text.startswith("order 1") and len(shop.orders()) == 1


async def test_a_copy_with_another_key_refuses_it(shop):
    async with shop.client() as one, shop.client(key="the second copy has a secret of its own") as two:
        with pytest.raises(MCPError):
            await rounds(shop, one, two)
    assert shop.orders() == []


async def test_a_yes_to_another_basket_is_no_yes(shop):
    """While the person was reading, more was put into the basket: the question has to be asked again."""
    async with shop.client() as one, shop.client() as two:
        _, result = await rounds(shop, one, two, between=lambda: sqlite3.connect(shop.file, autocommit=True).execute("UPDATE items SET pieces = 90"))
        assert isinstance(result, InputRequiredResult) and shop.orders() == []
        [question] = result.input_requests.values()
        assert "90 x coffee" in question.params.message


async def test_a_yes_without_a_question(shop):
    """A client sends a yes that nobody has asked for."""
    async with shop.client() as client:
        basket = await filled(client)
        try:
            result = await client.session.call_tool("place_order", {"basket": basket}, allow_input_required=True, input_responses={"ask": ElicitResult(action="accept", content={"yes": True})})
        except MCPError:
            return
        assert isinstance(result, InputRequiredResult) and shop.orders() == []


async def test_the_basket_changes_in_the_last_moment(shop, monkeypatch):
    """After the yes, and right before the order is written, another copy puts more into the basket."""
    async with shop.client() as client:
        basket, real = await filled(client), sqlite3.connect

        class Late(sqlite3.Connection):
            def execute(self, sql, *values):
                if sql.startswith("BEGIN"):
                    real(shop.file, autocommit=True).execute("UPDATE items SET pieces = 90")
                return super().execute(sql, *values)

        monkeypatch.setattr(baskets.sqlite3, "connect", lambda *args, **more: real(*args, **more | {"factory": Late}))
        assert "has changed" in await call(client, "place_order", basket=basket)
        monkeypatch.undo()
        assert shop.orders() == []
        assert "90 x coffee" in await call(client, "place_order", basket=basket) and shop.asked[-1].startswith("Order 90 x")


async def test_two_copies_at_the_same_moment(shop):
    async with shop.client() as one, shop.client() as two:
        basket = await filled(one)
        said = await asyncio.gather(*(call(client, "place_order", basket=basket) for client in (one, two) * 5))
        assert len(set(said)) == 1 and said[0].startswith("order 1") and len(shop.orders()) == 1`, { show: 1 })
  ],
  words: [
    W('handle', 'مقبض', 'a short name with which you can come back to something later', 'Keep the handle of the basket.'),
    W('opaque', 'معتم، لا يُرى ما فيه', 'without a meaning that others can read or should use', 'For the client the handle is opaque.'),
    W('principal', 'صاحب الطلب', 'the person or program for whom a request is made', 'Each basket belongs to one principal.'),
    W('to replay', 'يعيد إرسال ما أُرسل', 'to send an old message once more, by mistake or on purpose', 'A signed note can still be replayed.'),
    W('to seal', 'يختم', 'to close something so that a change can be seen', 'We seal the note before it leaves the server.'),
    W('lost reply', 'جواب ضائع', 'an answer that was sent and never arrived', 'After a lost reply the client cannot know what happened.')
  ],
  read: [
    R('MCP: multi round-trip requests', 'https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr', 'الجولتان كاملتين، وشروط `requestState` في «Server Requirements».', 'The two rounds in full, and the rules for `requestState` under “Server Requirements”.'),
    R('MCP: elicitation', 'https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation', 'كيف يُسأل إنسان، وما لا يجوز أن تسأل عنه.', 'How to ask a person, and what you must not ask for.')
  ],
  challenge: B('أضف إلى `baskets.py` إلغاءً: `cancel_order(basket)`، مسموحاً ثلاثين دقيقة بعد الطلب، وبموافقة إنسان. اكتب الاختبارات أولاً، وفيها هذه: ضاع جواب الإلغاء، وأُعيد الطلب. وضاع جواب `place_order` ثم أُلغي الطلب من نسخة أخرى، وبعدها وصلت إعادة `place_order`: ماذا يجب أن تقول الآن؟',
        'Give `baskets.py` a way back: `cancel_order(basket)`, for thirty minutes after the order, with the yes of a person. Write the tests first, and these among them: the answer about the cancelling got lost, and the request comes again. And: the answer of `place_order` got lost, the order was cancelled through another copy, and then the second try of `place_order` arrives. What does it have to say now?'),
  quiz: [
    Q(B('عندك نسختان من خادم السلة. أين تكون السلة بين استدعاءين؟', 'You have two copies of the basket server. Where is the basket between two calls?'), [
      B('في قاعدة البيانات، ومقبضها في الرسالة', 'in the database, and its handle is in the message'),
      B('في ذاكرة النسخة التي بدأت السلة', 'in the memory of the copy that began the basket'),
      B('في `clientInfo`، مع اسم البرنامج', 'in `clientInfo`, next to the name of the program'),
      B('في `requestState`، حتى يُطلب كل شيء', 'in `requestState`, until all of it was ordered')
    ], B('`requestState` تعيش بين جولتين من الطلب نفسه فقط. السلة تعيش أطول، وتخص عدة أدوات، فهي صف في الجدول.', '`requestState` lives only between two rounds of the same request. A basket lives longer, and belongs to several tools, so it is a row in a table.')),
    Q(B('كتب النموذج مقبض سلة ليست لصاحب الطلب. ما الجواب؟', 'The model wrote the handle of a basket that does not belong to the one who asks. What is the answer?'), [
      B('الجواب نفسه كما لو لم تكن موجودة', 'the same one as if it did not exist'),
      B('هذه السلة لشخص آخر، فاسأله أولاً', 'this basket belongs to another person, so ask there'),
      B('محتوى السلة، لأن المقبض عشوائي', 'what is in the basket, as the handle is random'),
      B('خطأ `-32603`، بلا أي كلمة أخرى', 'the error `-32603`, without one more word')
    ], B('«ليست لك» تقول إنها موجودة. والمقبض العشوائي قد يأتي من سجل أو صورة، فلا يكفي وحده.', '“Not yours” says that it exists. And a random handle can come from a log or from a picture, so it is not enough alone.')),
    T(B('كل مفتاح رغبة واحدة. اكتب ما يطبعه الكود، أي كم ريالاً رُدّ في النهاية.\n\n```python\npaid = {}\nfor key, sar in [("r1", 50), ("r1", 50), ("r2", 50)]:\n    paid.setdefault(key, sar)\nprint(sum(paid.values()))\n```', 'Each key is one wish. Write what the code prints: how many riyals were given back in the end.\n\n```python\npaid = {}\nfor key, sar in [("r1", 50), ("r1", 50), ("r2", 50)]:\n    paid.setdefault(key, sar)\nprint(sum(paid.values()))\n```'), ['100'], B('`r1` وصلت مرتين، ونُفذت مرة. و`r2` رغبة أخرى بالمبلغ نفسه. المفتاح يفرّق بينهما، والمبلغ لا يستطيع.', '`r1` came twice, and was done once. `r2` is another wish with the same sum. The key tells them apart, and the sum could not.'), {}, `paid = {}
for key, sar in [("r1", 50), ("r1", 50), ("r2", 50)]:
    paid.setdefault(key, sar)
print(sum(paid.values()))`),
    Q(B('ضاع جواب `place_order`. من يصنع المفتاح الذي يجعل الإعادة آمنة؟', 'The answer of `place_order` got lost. Who makes the key that makes a second try safe?'), [
      B('الخادم، في الخطوة السابقة: هو مقبض السلة', 'the server, one step before: it is the handle of the basket'),
      B('النموذج: يخترع نصاً جديداً لكل محاولة', 'the model: it makes up a new text for each try'),
      B('العميل: هو رقم `id` في رسالة الطلب', 'the client: it is the `id` in the message'),
      B('قاعدة البيانات: هو رقم الطلبية الجديدة', 'the database: it is the number of the new order')
    ], B('النموذج يكتب مفتاحاً جديداً في كل محاولة، و`id` يتغير مع كل رسالة. المقبض كان موجوداً قبل الطلب، ويبقى هو نفسه.', 'A model writes a new key for each try, and the `id` changes with each message. The handle was there before the request, and stays the same.')),
    Q(B('أجاب خادمك بـ `input_required`. ماذا يفعل حتى يأتي الجواب؟', 'Your server has answered with `input_required`. What does it do until the answer comes?'), [
      B('لا شيء: انتهى هذا الطلب', 'nothing: this request is over'),
      B('يبقي الاتصال مفتوحاً وينتظر', 'it keeps the line open, and waits'),
      B('يسأل العميل كل ثانية عن الجواب', 'it asks the client for it every second'),
      B('يحفظ الطلب في الذاكرة إلى أن يأتي', 'it keeps the request in memory until it comes')
    ], B('الجواب يأتي في طلب جديد كامل، ربما إلى نسخة أخرى، وربما لا يأتي. لهذا لا تكلف نافذة مفتوحة طوال الليل خادمك شيئاً.', 'The answer comes in a new and complete request, maybe to another copy, and maybe never. This is why a window that stays open all night costs your server nothing.')),
    Q(B('أداتان: `prepare` و`confirm`، وفي وصف الثانية «بعد موافقة المستخدم». لماذا لا يكفي ذلك؟', 'There are two tools, `prepare` and `confirm`, and the second one says “after the user has agreed”. Why is this not enough?'), [
      B('النموذج هو من يقرر أن أحداً وافق', 'it is the model that decides that somebody agreed'),
      B('لا يجوز لخادم أن يعطي أداتين متتاليتين', 'a server may not have two tools in a row'),
      B('لا يقرأ النموذج وصف الأداة الثانية', 'the model does not read the description of the second tool'),
      B('تنتهي المسودة قبل أن يصل الاستدعاء', 'the draft is over before the call arrives')
    ], B('كل ما في `arguments` وكل استدعاء يكتبه النموذج. أما `inputResponses` فيكتبها برنامج العميل بعد أن ضغط إنسان.', 'All that is in `arguments`, and each call, is written by the model. But `inputResponses` are written by the program of the client, after a person has pressed a button.')),
    Q(B('ورقة `requestState` موقّعة، وفيها الاسم والطلب والوقت. أي محاولة تنجح مع ذلك؟', 'The note in `requestState` is signed, with the name, the request and the time in it. Which try gets through all the same?'), [
      B('الورقة نفسها مرة ثانية بعد دقيقة', 'the same note for a second time, a minute later'),
      B('المبلغ في الورقة صار 5000 بدل 50', 'the sum in the note is now 5000 and not 50'),
      B('ورقة سامي يرسلها عمر من حسابه', 'the note of Sami, sent by Omar from another account'),
      B('ورقة الأمس مع طلب اليوم نفسه', 'the note of yesterday, with the same request today')
    ], B('كل شيء فيها ما زال صحيحاً. «مرة واحدة» تحتاج إلى من يتذكر: صف فريد في قاعدة البيانات، مع العمل في معاملة واحدة.', 'All that is in it is still right. “Only once” needs somebody who remembers: a unique row in the database, in one transaction with the work.')),
    T(B('هل هاتان الرغبتان واحدة؟ اكتب ما يطبعه الكود.\n\n```python\nimport json\na = json.dumps({"sar": 50, "to": "x"}, sort_keys=True)\nb = json.dumps({"to": "x", "sar": "50"}, sort_keys=True)\nprint(a == b)\n```', 'Are these two wishes the same one? Write what the code prints.\n\n```python\nimport json\na = json.dumps({"sar": 50, "to": "x"}, sort_keys=True)\nb = json.dumps({"to": "x", "sar": "50"}, sort_keys=True)\nprint(a == b)\n```'), ['False'], B('الترتيب لا يهم بعد `sort_keys`. لكن `50` رقم و`"50"` نص، فالبصمتان مختلفتان. المقارنة الصارمة هنا أسلم.', 'The order does not matter after `sort_keys`. But `50` is a number and `"50"` is a text, so the two marks are different. To be strict is safer here.'), {}, `import json
a = json.dumps({"sar": 50, "to": "x"}, sort_keys=True)
b = json.dumps({"to": "x", "sar": "50"}, sort_keys=True)
print(a == b)`),
    O(B('رتّب ما يحدث حين تطلب هدى سلتها، ومع خادم من نسختين.', 'Put in order what happens when Huda orders a basket, with a server of two copies.'), [
      B('يستدعي النموذج `place_order` بالمقبض', 'The model calls `place_order` with the handle'),
      B('تجيب نسخة بـ `input_required` وورقة مختومة', 'One copy answers with `input_required` and a sealed note'),
      B('يعرض العميل السؤال، وتضغط هدى «نعم»', 'The client shows the question, and Huda presses “yes”'),
      B('يصل الطلب نفسه مع الجواب إلى النسخة الأخرى', 'The same request gets to the other copy, with the answer in it'),
      B('تفحص الورقة والسلة، ثم تكتب الطلب مرة واحدة', 'It checks the note and the basket, and then writes the order once')
    ], B('لا تعرف النسخة الثانية شيئاً عن الأولى. كل ما تحتاج إليه في الرسالة، وفي قاعدة البيانات، وفي مفتاح مشترك.', 'The second copy knows nothing about the first one. All that it needs is in the message, in the database, and in a key that both of them have.'))
  ]
};
