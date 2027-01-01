// Python week 44, day 4 — a secret, and who sees it: the places where it leaks, chance that can be guessed, a secret that has to be read again, links that carry power, and the first hour after a leak.
// Checked 2027-01-01 with Python 3.14.10 here and in the page (pydantic 2.12.5, cryptography); vault.py and test_no_leak.py with fastapi 0.170.9, cryptography and pytest 9.0.2, also against an app that leaks. The line of httpx 0.29.0 in lesson 1 was printed here. All keys are made up.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('سر، ومن يراه', 'A secret, and who sees it'),
  goal: B('تجد الطرق التي يخرج منها سر لم تكتبه في أي مكان، وتصنع رموزاً لا تُخمَّن، وتحفظ سراً يجب أن يُقرأ من جديد، وترسل رابطاً قوته صغيرة، وتعرف ماذا تفعل في الساعة الأولى بعد التسرب.',
        'You find the ways on which a secret leaves that you never wrote anywhere, make codes that nobody guesses, keep a secret that has to be read again, send a link with little power, and know what to do in the first hour after a leak.'),
  learn: [
    L(B('السر يخرج من حيث لا تنظر', 'A secret leaves where you do not look'),
      B('مفتاح شركة التوصيل ليس في Git. هو في `.env`، كما يجب. ثم سأل عمر: لماذا أراه في شاشة الأخطاء؟\n\nالمثال ستة أسطر، وفي كل سطر طريق:\n\n| الطريق | والعلاج |\n|---|---|\n| `print(settings)`، أو `{settings}` في السجل | `field(repr=False)`، أو `SecretStr` |\n| خطأ من Pydantic: يكتب **القيمة** المرفوضة | `hide_input_in_errors=True` |\n| المفتاح داخل العنوان، والعنوان داخل الخطأ | المفتاح في `headers`، لا في العنوان |\n\nالثاني لا يتوقعه أحد: أرسلت ريم جوالها ومعه ملاحظة، فرفضه النموذج، وكُتب الجوال والملاحظة في السجل. هذا ليس مفتاحاً، لكنه **بيانات شخص**، والسجل يقرؤه كثيرون ويبقى طويلاً.\n\n**وهناك طريق لم تكتبه أنت.** ‏httpx (وأختها الأحدث httpx2) تكتب كل طلب في السجل عند مستوى `INFO`، ومعه العنوان كاملاً:\n\n```\nINFO:httpx:HTTP Request: GET https://api.example/orders?key=abc "HTTP/1.1 200 OK"\n```\n\nإذا كانت الخدمة الأخرى لا تقبل المفتاح إلا في العنوان، فارفع مستوى هذا السجل وحده:\n\n```python\nlogging.getLogger("httpx").setLevel(logging.WARNING)\n```\n\n**وأماكن أخرى للأسرار نفسها:** ‏`docker inspect` يعرض متغيرات البيئة. وما نُسخ إلى صورة Docker في خطوة يبقى فيها ولو حذفته الخطوة التالية. ولقطة الشاشة في طلب المساعدة. والمحادثة مع وكيل برمجي ألصقت فيها ملف `.env`.\n\n**كيف تعرف كل الطرق؟** لا تعرفها. لذلك القالب الثاني يضع **كناري**: مفتاحاً وجوالاً معروفين لا يستعملهما أحد، ويجعل كل شيء يفشل، ثم يبحث عنهما في السجل وفي الأجوبة. إذا وجدهما، فهناك طريق.',
        'The key of the courier is not in Git. It is in `.env`, as it should be. Then Omar asked: why do I see it on the page with the errors?\n\nThe example has six lines, and there is a way out in several of them:\n\n| The way | And the cure |\n|---|---|\n| `print(settings)`, or `{settings}` in the log | `field(repr=False)`, or `SecretStr` |\n| an error of Pydantic: it writes the **value** that was refused | `hide_input_in_errors=True` |\n| the key is in the address, and the address is in the error | the key goes into the `headers`, and not into the address |\n\nNobody expects the second one: Reem sent a mobile number with a note, the model refused it, and both the number and the note were written into the log. This is no key, but it is **data of a person**, and a log is read by many and kept for long.\n\n**And there is a way that you did not write yourself.** httpx (and its newer sister httpx2) writes each request into the log at the level `INFO`, with the whole address:\n\n```\nINFO:httpx:HTTP Request: GET https://api.example/orders?key=abc "HTTP/1.1 200 OK"\n```\n\nIf the other service only takes the key in the address, raise the level of this one log:\n\n```python\nlogging.getLogger("httpx").setLevel(logging.WARNING)\n```\n\n**And there are other places for the same secrets:** `docker inspect` shows the environment variables. What one step copies into a Docker image stays in it, even if the next step deletes it. Then the screenshot in a request for help. And the chat with a coding agent into which you pasted your `.env`.\n\n**How do you know all the ways?** You do not. So the second template puts in a **canary**: a known key and a known mobile number that nobody uses. It makes everything fail, and then looks for them in the log and in the answers. If it finds them, there is a way.'),
      `from dataclasses import dataclass, field
import traceback
from pydantic import BaseModel, ConfigDict, Field, SecretStr, ValidationError

@dataclass
class Settings:
    shop: str
    key: str

@dataclass
class Careful:
    shop: str
    key: str = field(repr=False)

KEY = "example-key-123"
print("1 ", Settings("Riyadh", KEY))
print("2 ", Careful("Riyadh", KEY))
print("3 ", SecretStr(KEY), " and only on purpose:", SecretStr(KEY).get_secret_value())

class Customer(BaseModel):
    name: str
    mobile: str = Field(pattern=r"^05\\d{8}$")

class Quiet(Customer):
    model_config = ConfigDict(hide_input_in_errors=True)

for number, model in ((4, Customer), (5, Quiet)):
    try:
        model(name="Reem", mobile="0551234567 (my mother)")
    except ValidationError as error:
        print(number, "", str(error).splitlines()[2].strip()[:118])

def call(url):
    raise ConnectionError(f"no answer from {url}")

try:
    call("https://api.example/v1/orders?key=" + KEY)
except ConnectionError:
    print("6 ", traceback.format_exc().splitlines()[-1])`,
      B('كتب وكيل برمجي سطراً للتشخيص: `logger.debug(f"config: {config}")`. حُذف بعد ساعة، لكن خدمة السجلات تحتفظ بكل شيء 400 يوم، ويدخلها 11 شخصاً. سر كُتب في سجل هو سر تسرّب: بدّله.', 'A coding agent wrote a line to find a mistake: `logger.debug(f"config: {config}")`. It was deleted an hour later, but the service for the logs keeps everything for 400 days, and 11 people can open it. A secret that was written into a log has leaked: change it.'), { run: 1 }),
    L(B('صدفة يمكن أن تُخمَّن', 'Chance that can be guessed'),
      B('أراد المتجر رموز خصم لا يعرفها أحد، فكتب `random.choices(LETTERS, k=8)`. ثمانية أحرف، أي 2.8 مليون مليون احتمال. يبدو هذا كثيراً.\n\nلكن `random` آلة: من يعرف بدايتها يعرف كل ما يأتي بعدها. في المثال بدأت بالوقت، ولا يعرف الغريب إلا **الساعة** التي صُنع فيها الرمز:\n\n```\nrandom:   MI4VM0VF was found after 2,346 tries\n```\n\nألفان، لا مليونا مليون. وبلا بداية مكتوبة تبدأ Python الآلة من صدفة حقيقية، لكن من يرى عدداً كافياً من نواتجها يحسب الباقي. التوثيق يقولها صراحة: ليست للأمان.\n\n**لكل ما يجب ألا يُخمَّن: `secrets`.**\n\n```python\nsecrets.token_urlsafe(32)          # a key, a link, a reset\nsecrets.choice(LETTERS)            # one letter of a code\nsecrets.randbelow(1_000_000)       # a code of six digits\n```\n\nو`random` تبقى لما لا يخسر فيه أحد: عينة، أو بيانات اختبار، أو ترتيب الأسئلة.\n\n**والرمز القصير يحتاج إلى حارس.** ستة أرقام مليون احتمال فقط. انظر إلى الجدول في المثال: مع خمس محاولات لا خطر. ومع ثلاثة آلاف محاولة: 0.3%. ومن 300 عنوان معاً: **59%**. فالذي يحمي الرمز ليس طوله، بل عدد المحاولات:\n\n- العدّاد على **الحساب** أو الطلب، لا على عنوان الشبكة. العناوين رخيصة.\n- بعد خمس: رمز جديد، والقديم ينتهي.\n- وعمر قصير: عشر دقائق تكفي.\n\n**والطويل لا يحتاج إليه:** ‏`token_urlsafe(32)` لا يُخمَّن ولو جرّبوا كل شيء. لذلك يوضع في الروابط.',
        'The shop wanted codes for a discount that nobody knows, and wrote `random.choices(LETTERS, k=8)`. Eight letters, which is 2.8 million million possible codes. That looks like a lot.\n\nBut `random` is a machine: whoever knows how it began knows all that comes after. In the example it began with the time, and a stranger only knows **the hour** in which the code was made:\n\n```\nrandom:   MI4VM0VF was found after 2,346 tries\n```\n\nTwo thousand, and not two million million. Without a written beginning Python starts the machine from real chance, but whoever sees enough of what it gives can work out the rest. The documentation says it clearly: not for security.\n\n**For all that must not be guessed: `secrets`.**\n\n```python\nsecrets.token_urlsafe(32)          # a key, a link, a reset\nsecrets.choice(LETTERS)            # one letter of a code\nsecrets.randbelow(1_000_000)       # a code of six digits\n```\n\nAnd `random` stays for things in which nobody loses: a sample, data for tests, or the order of questions.\n\n**And a short code needs a guard.** Six digits are only a million possible codes. Look at the table in the example: with five tries there is no danger. With three thousand tries it is 0.3%. And from 300 addresses together: **59%**. So what protects the code is not its length, but the number of tries:\n\n- the counter is on **the account** or the order, and not on the address in the network. Addresses are cheap.\n- after five: a new code, and the old one ends.\n- and a short life: ten minutes are enough.\n\n**And a long one needs no guard:** a `token_urlsafe(32)` is not guessed, even if they try everything. So this is what goes into links.'),
      `import random, secrets, string

LETTERS = string.ascii_uppercase + string.digits

def coupon_by_chance(second):         # random, started with the time of day
    machine = random.Random(second)
    return "".join(machine.choices(LETTERS, k=8))

made_at = 1_800_000_000 + 2_345       # nobody knows the exact second, only the hour
coupon = coupon_by_chance(made_at)

for tries, second in enumerate(range(1_800_000_000, 1_800_003_600), 1):
    if coupon_by_chance(second) == coupon:
        print(f"random:   {coupon} was found after {tries:,} tries")
        break

print(f"secrets:  {''.join(secrets.choice(LETTERS) for _ in range(8))} is one of {len(LETTERS) ** 8:,}\\n")

def chance(possible, tries):          # how likely is one hit, in percent
    return 100 * (1 - (1 - 1 / possible) ** tries)

print("a code of 6 digits, and how many tries somebody gets:")
for title, tries in (("5 tries, then a new code", 5), ("10 a second, for 5 minutes", 3000),
                     ("the same, from 300 addresses", 900_000)):
    print(f"  {title:30} {chance(10 ** 6, tries):8.4f} %")
print(f"  {'token_urlsafe(32), a year long':30} {chance(2 ** 256, 10 ** 12):8.4f} %")`,
      B('كان رقم الطلب «السري» في الرابط هو الوقت بأجزاء الألف من الثانية. من طلب الآن يعرف تقريباً أرقام كل من طلبوا في الدقيقة نفسها. رقم كبير ليس رقماً عشوائياً.', 'The “secret” number of an order in the link was the time in thousandths of a second. Whoever orders now knows about what the numbers are of all who ordered in the same minute. A large number is no random number.'), { run: 1 }),
    L(B('سر يجب أن تقرأه من جديد', 'A secret that you have to read again'),
      B('كلمة مرور العميل لا تقرؤها أبداً، فتحفظ بصمتها فقط (الأسبوع 35). لكن مفتاح شركة التوصيل لكل فرع يجب أن يُرسل كل يوم كما هو. هنا تحتاج إلى **تشفير**: صندوق يُفتح بمفتاح.\n\n| تريد أن | فتستعمل |\n|---|---|\n| تتحقق فقط مما يكتبه شخص | بصمة بطيئة: argon2 |\n| تتحقق من مفتاح طويل أصدرته أنت | بصمة سريعة: sha256 |\n| تعرف أن شخصاً لم يغيّر نصاً | توقيع: HMAC |\n| **تقرأ السر نفسه غداً** | تشفير: Fernet |\n\n‏Fernet من مكتبة `cryptography` صندوق جاهز: لا تختار فيه شيئاً، فلا تخطئ في شيء. وهو يكشف التغيير أيضاً: في المثال تغيّر بت واحد، فرُفض كله.\n\n**وتبديل المفتاح بلا توقف** هو الأسطر المرقمة في المثال:\n\n1. ‏`MultiFernet([new, old])`: يكتب بالجديد، ويقرأ بالاثنين.\n2. ‏`rotate` لكل صف: يُفتح بالقديم، ويُغلق بالجديد.\n3. القديم يخرج من القائمة.\n\n**مما يحمي هذا؟** من نسخة احتياطية ضاعت، ومن شخص يقرأ القاعدة ولا يقرأ الخادم. **ولا يحمي** من شخص دخل الخادم نفسه، فالمفتاح هناك. لذلك المفتاح لا يكون أبداً في القاعدة، ولا في نسختها الاحتياطية. وإلا فقد علّقت مفتاح الخزنة على بابها.\n\n**والسطر الأخير مفاجأة.** نسخنا صف جدة فوق صف الرياض، وفتح الصندوق بلا شكوى: صحيح للمفتاح، وخاطئ للفرع. العلاج في القالب الأول: اسم صاحب السر يدخل الصندوق معه، ويُقارن عند الفتح.\n\n**ومتى لا تشفّر؟** حين يمكن ألا تحتفظ بالشيء أصلاً. رقم بطاقة لم تحفظه لا يُسرق.',
        'You never read the password of a customer, so you only keep its fingerprint (week 35). But the key of the courier for each branch has to be sent each day as it is. For this you need **encryption**: a box that opens with a key.\n\n| You want to | So you use |\n|---|---|\n| only check what a person types | a slow fingerprint: argon2 |\n| check a long key that you gave out yourself | a fast fingerprint: sha256 |\n| know that nobody has changed a text | a signature: HMAC |\n| **read the secret itself tomorrow** | encryption: Fernet |\n\nFernet, from the library `cryptography`, is a ready box: there is nothing to choose in it, so there is nothing to get wrong. And it notices a change as well: in the example one bit was changed, and all of it was refused.\n\n**And to change the key without a stop** are the lines with numbers in the example:\n\n1. `MultiFernet([new, old])`: it writes with the new one, and reads with both.\n2. `rotate` for each row: it is opened with the old one, and closed with the new one.\n3. The old one leaves the list.\n\n**What does this protect you from?** From a backup that got lost, and from somebody who can read the database and not the server. And it **does not protect** you from somebody who is on the server itself, as the key is there. So the key is never in the database, and never in its backup. Otherwise you have hung the key of the safe on its door.\n\n**And the last line is a surprise.** We copied the row of Jeddah over the one of Riyadh, and the box opened without a complaint: right for the key, and wrong for the branch. The cure is in the first template: the name of the owner goes into the box as well, and is compared when it is opened.\n\n**And when do you not encrypt?** When you can do without keeping the thing at all. A card number that you never stored cannot be stolen.'),
      `import sqlite3
from cryptography.fernet import Fernet, InvalidToken, MultiFernet

key_2026, key_2027 = Fernet(Fernet.generate_key()), Fernet(Fernet.generate_key())
box = MultiFernet([key_2026])

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE shops (name TEXT PRIMARY KEY, courier_key BLOB)")
for name, secret in (("Riyadh", b"swift-example-1"), ("Jeddah", b"camel-example-2")):
    db.execute("INSERT INTO shops VALUES (?, ?)", (name, box.encrypt(secret)))

def read(name):
    return box.decrypt(db.execute("SELECT courier_key FROM shops WHERE name = ?", (name,)).fetchone()[0])

print("in the table:", db.execute("SELECT courier_key FROM shops").fetchone()[0][:28], "...")
print("with the key:", read("Riyadh"))

box = MultiFernet([key_2027, key_2026])                  # 1. write with the new one, read with both
for name, old in db.execute("SELECT * FROM shops").fetchall():
    db.execute("UPDATE shops SET courier_key = ? WHERE name = ?", (box.rotate(old), name))   # 2.
box = MultiFernet([key_2027])                            # 3. and now the old key can go
print("new key only:", read("Riyadh"), read("Jeddah"))

changed = bytearray(box.encrypt(b"limit=100"))
changed[30] ^= 1                                         # one bit, somewhere
try:
    box.decrypt(bytes(changed))
except InvalidToken:
    print("one bit was changed: refused")

db.execute("UPDATE shops SET courier_key = (SELECT courier_key FROM shops WHERE name = 'Jeddah') WHERE name = 'Riyadh'")
print("a swapped row:", read("Riyadh"), "<- right for the key, and wrong for the shop")`,
      B('شفّر المبرمج العمود، ووضع المفتاح في جدول `settings` في القاعدة نفسها «مؤقتاً». بعد سنتين ضاعت نسخة احتياطية، ومعها الصندوق ومفتاحه. اكتب على ورقة: أين كل مفتاح، وما الذي يُسرق معه؟', 'The programmer encrypted the column, and put the key into the table `settings` of the same database, “for now”. Two years later a backup got lost, with the box and its key in it. Write on paper: where is each key, and what would be stolen together with it?'), { run: 1 }),
    L(B('رابط يحمل قوة', 'A link that carries power'),
      B('‏«فاتورتك هنا»: رابط في رسالة، بلا تسجيل دخول. من يحمله يرى الفاتورة، فهو **مفتاح** يشبه الرابط. وسيصل إلى أماكن كثيرة: رسالة أُعيد توجيهها، وسجل المتصفح، وشاشة في مقهى.\n\nلذلك اجعله مفتاحاً صغيراً. في المثال يوقّع السر ثلاثة أشياء معاً:\n\n```\nas it was sent:    invoice 1041\nanother number:    no such page\na longer time:     no such page\nanother action:    no such page\n```\n\n- **شيء واحد:** الفاتورة 1041، لا «كل فواتير ريم».\n- **فعل واحد:** ‏`invoice` داخل التوقيع، فلا يصير الرابط إلغاءً للطلب.\n- **وقت:** أسبوع، والتاريخ داخل التوقيع أيضاً.\n- **وطريق للسحب:** جدول صغير بالتوقيعات الملغاة. بعد انتهاء الوقت تحذف السطر منه.\n\n**ولا يغيّر شيئاً حين يُفتح.** برامج البريد تفتح الروابط وحدها لتفحصها. فرابط «أكّد الإلغاء» يعرض صفحة فيها زر، والزر هو الذي يلغي.\n\n**وخطأ خفي في التوقيع:** آخر سطرين في المثال. من يلصق الأجزاء (`104` ثم `11`) يعطي التوقيع نفسه لـ (`1041` ثم `1`). كلاهما `10411`. فوقّع قائمة JSON، لا نصاً ملصوقاً.\n\n**ومفتاح لكل غرض.** مفتاح الروابط ليس مفتاح الـ webhook. إذا ضاع واحد، يتوقف شيء واحد.\n\n**وما البديل عن التوقيع؟** ‏`token_urlsafe(32)` في جدول، ومعه ماذا يفتح وحتى متى. أبسط، ويُسحب بحذف سطر. التوقيع يناسبك حين تكون الروابط كثيرة جداً، أو حين يفحصها خادم بلا قاعدة بيانات.',
        '“Your invoice is here”: a link in a message, without signing in. Whoever carries it sees the invoice, so it is **a key** that looks like a link. And it will get to many places: a message that was passed on, the history of a browser, a screen in a café.\n\nSo make it a small key. In the example the secret signs three things together:\n\n```\nas it was sent:    invoice 1041\nanother number:    no such page\na longer time:     no such page\nanother action:    no such page\n```\n\n- **One thing:** the invoice 1041, and not “all invoices of Reem”.\n- **One action:** `invoice` is in the signature, so the link never becomes the cancelling of an order.\n- **A time:** a week, and the date is in the signature as well.\n- **And a way to take it back:** a small table with the signatures that were cancelled. When the time is over, you delete the line from it.\n\n**And it changes nothing when it is opened.** Mail programs open links by themselves to check them. So a link “confirm the cancelling” shows a page with a button, and it is the button that cancels.\n\n**And there is a hidden mistake with signatures:** see the last two lines of the example. Whoever glues the parts (`104` and then `11`) gives the same signature to (`1041` and then `1`). Both are `10411`. So sign a list as JSON, and not a glued text.\n\n**And there is a key for each purpose.** The key for the links is not the key of the webhook. If one of them gets lost, one thing stops.\n\n**And what else is there but a signature?** A `token_urlsafe(32)` in a table, with what it opens and until when. It is simpler, and you take it back by deleting a line. A signature fits when there are very many links, or when a server without a database has to check them.'),
      `import hashlib, hmac, json, time

KEY = b"example-key-only-for-links"

def sign(*parts):                     # a list as JSON: no two lists give the same text
    return hmac.new(KEY, json.dumps(parts).encode(), hashlib.sha256).hexdigest()[:32]

def link(what, number, until):
    return f"/{what}/{number}?until={until}&sig={sign(what, number, until)}"

def check(what, number, until, sig, now, cancelled=()):
    if not hmac.compare_digest(sign(what, number, until), sig):
        return "no such page"
    if now > until:
        return "this link is over: ask for a new one"
    if sig in cancelled:
        return "no such page"
    return f"{what} {number}"

now = 1_800_000_000
until = now + 7 * 24 * 3600
print(link("invoice", 1041, until))
sig = sign("invoice", 1041, until)
print("as it was sent:   ", check("invoice", 1041, until, sig, now))
print("another number:   ", check("invoice", 1042, until, sig, now))
print("a longer time:    ", check("invoice", 1041, until + 9999, sig, now))
print("another action:   ", check("cancel", 1041, until, sig, now))
print("eight days later: ", check("invoice", 1041, until, sig, now + 8 * 24 * 3600))
print("taken back:       ", check("invoice", 1041, until, sig, now, cancelled={sig}))

def glued(*parts):
    return hmac.new(KEY, "".join(map(str, parts)).encode(), hashlib.sha256).hexdigest()[:32]

print("\\nglued:  invoice 104 + branch 11 and invoice 1041 + branch 1 are", 
      "THE SAME" if glued(104, 11) == glued(1041, 1) else "different")
print("apart: ", "the same" if sign(104, 11) == sign(1041, 1) else "different")`,
      B('رابط «غيّر عنوان التوصيل» كان صالحاً إلى الأبد. باعت مها هاتفها القديم، وفيه الرسالة. بعد سنة ذهبت طرود إلى عنوان آخر. كل رابط له قوة يحتاج إلى يوم ينتهي فيه.', 'The link “change the address for the delivery” was good for ever. Maha sold an old phone with that message in it. A year later parcels went to another address. Each link that carries power needs a day on which it ends.'), { run: 1 }),
    L(B('الساعة الأولى بعد التسرب', 'The first hour after a leak'),
      B('رسالة من GitHub في الثامنة مساءً: مفتاح شركة التوصيل موجود في مستودع عام. ماذا تفعل **أولاً**؟\n\nأغلب الناس يحذفون الملف. هذا آخر شيء يهم: المفتاح في التاريخ، وفي كل نسخة أُخذت، وهناك برامج تقرأ GitHub العام كله، وتستعمل ما تجده خلال دقائق.\n\n**الترتيب:**\n\n1. **اكتب الساعة**، وكل ما تفعله بعدها. ستحتاج إليه.\n2. **أنهِ المفتاح** عند من أصدره. قبل التنظيف، وقبل أن تعرف من وكيف.\n3. **ضع الجديد**، وتأكد أن الخدمة تعمل.\n4. **انظر ماذا حدث به:** سجل شركة التوصيل من لحظة التسرب، لا من لحظة الاكتشاف.\n5. **أخبر هدى.** إذا كانت فيه بيانات عملاء، فهناك قانون: نظام حماية البيانات الشخصية في السعودية يطلب إبلاغ الجهة المختصة خلال 72 ساعة، إذا كان قد يضر بأصحاب البيانات.\n6. **ثم** نظّف، واسأل: أي باب لم يكن في قائمتنا؟\n\n**والتبديل الهادئ شيء آخر.** المثال يحاكي ساعة فيها طلب كل دقيقة:\n\n```\nplan                     refused   minutes that the old key opens the door\nboth for a while               0        40\nforgot to end the old          0        60\nthe key was stolen            15         1\n```\n\n- **تبديل عادي**، مرة في السنة: تعطي الشركة المفتاحين معاً مدة، فلا يُرفض طلب واحد.\n- **مفتاح مسروق:** تقبل 15 طلباً مرفوضاً، كي لا يبقى الباب مفتوحاً إلا دقيقة. لا تحاول أن تجمع الاثنين.\n- **والسطر الثاني أخطرها**، لأنه يبدو نجاحاً: لا طلب مرفوض، والقديم ما زال يعمل إلى الأبد.\n\n**جرّب التبديل في يوم هادئ.** من لم يفعله أبداً سيتعلمه في الثامنة مساءً، ومعه هدى على الهاتف.',
        'A message from GitHub at eight in the evening: the key of the courier is in a public repository. What do you do **first**?\n\nMost people delete the file. That is the last thing that matters: the key is in the history, and in each copy that somebody took, and there are programs that read all of public GitHub and use what they find within minutes.\n\n**The order:**\n\n1. **Write down the time**, and all that you do from now on. You will need it.\n2. **End the key** at the place that gave it out. Before you clean up, and before you know who and how.\n3. **Put in the new one**, and make sure that the service works.\n4. **Look at what was done with it:** the log of the courier since the moment of the leak, and not since the moment that you learned of it.\n5. **Tell Huda.** If there is data of customers in it, there is a law: the Saudi law for the protection of personal data asks you to tell the authority within 72 hours, if it may harm the people whose data it is.\n6. **And then** clean up, and ask: which door was not in our list?\n\n**And a calm change is something else.** The example plays an hour with a request each minute:\n\n```\nplan                     refused   minutes that the old key opens the door\nboth for a while               0        40\nforgot to end the old          0        60\nthe key was stolen            15         1\n```\n\n- **A usual change**, once a year: the courier takes both keys for a while, and not a single request is refused.\n- **A stolen key:** you accept 15 refused requests, so that the door is open for one minute only. Do not try to have both.\n- **And the second line is the most dangerous**, as it looks like a success: nothing was refused, and the old one works for ever.\n\n**Try the change on a calm day.** Whoever has never done it will learn it at eight in the evening, with Huda on the phone.'),
      `OLD, NEW = "key-A", "key-B"

def change(steps):
    """The shop sends a request each minute, and the courier checks the key. Count the refusals."""
    shop, courier, refused, thief = OLD, {OLD}, 0, 0
    for minute in range(60):
        for at, who, value in steps:
            if at == minute:
                if who == "shop":
                    shop = value
                else:
                    courier = value
        refused += shop not in courier
        thief += OLD in courier       # somebody has the old key, and uses it all the time
    return refused, thief

PLANS = {
    "courier first": [(10, "courier", {NEW}), (25, "shop", NEW)],
    "shop first": [(10, "shop", NEW), (25, "courier", {NEW})],
    "both for a while": [(10, "courier", {OLD, NEW}), (25, "shop", NEW), (40, "courier", {NEW})],
    "forgot to end the old": [(10, "courier", {OLD, NEW}), (25, "shop", NEW)],
    "the key was stolen": [(1, "courier", {NEW}), (16, "shop", NEW)],
}
print("plan                     refused   minutes that the old key opens the door")
for name, steps in PLANS.items():
    refused, thief = change(steps)
    print(f"{name:24} {refused:7} {thief:9}")`,
      B('بعد التسرب غيّر الفريق المفتاح في الخدمة، ونجح كل شيء. لم يُنهِ أحد القديم عند شركة التوصيل: «لم نعد نستعمله». أنت لا تستعمله. من وجده يستعمله.', 'After a leak the team changed the key in the service, and all went well. Nobody ended the old one at the courier: “we do not use it any more”. You do not. Whoever found it does.'), { run: 1 })
  ],
  practice: [
    P('اكتب كل أسرار مشروعك في جدول: من يقرأ السر، وماذا يستطيع، ومتى تبدّل آخر مرة، وكيف تنهيه.', 'Write all the secrets of your project into a table: who can read it, what it can do, when it was last changed, and how you end it.', 'إذا كان العمود الأخير فارغاً في سطر، فابدأ به.', 'If the last column of a line is empty, begin with that one.'),
    P('في `d1.py` أضف `frozen=True` إلى `Settings`. هل اختفى المفتاح من السطر الأول؟', 'In `d1.py` add `frozen=True` to `Settings`. Has the key gone from the first line?', 'لا. `frozen` تمنع التغيير، ولا تخفي شيئاً.', 'No. `frozen` stops a change, and hides nothing.'),
    P('ابحث في مشروعك عن `random.` قرب كلمات مثل code وtoken وpassword.', 'Look for `random.` in your project, near words like code, token and password.', 'كل واحد منها يصير `secrets`. سطر واحد لكل مكان.', 'Each of them becomes `secrets`. It is one line at each place.'),
    P('في `d2.py` غيّر عدد الأرقام من 6 إلى 4، أي `10 ** 4`. ما نسبة خمس محاولات؟', 'In `d2.py` go from 6 digits to 4, which is `10 ** 4`. What is the number for five tries?', '0.05%: عميل من كل ألفين. لهذا يُغلق رمز البطاقة بعد ثلاث.', '0.05%: one customer in two thousand. This is why a card is locked after three.', `0.0500`),
    P('في `d3.py` احذف الخطوة 2 (حلقة `rotate`). ماذا يحدث في الخطوة 3؟', 'In `d3.py` take out step 2 (the loop with `rotate`). What happens in step 3?', '`InvalidToken`: الصفوف ما زالت مغلقة بالمفتاح القديم الذي رميته. عُدّ الصفوف قبل أن ترميه.', '`InvalidToken`: the rows are still closed with the old key that you threw away. Count the rows before you do that.'),
    P('بدّل مفتاحاً حقيقياً لك اليوم، بخطوات `both for a while`. كم دقيقة احتجت؟', 'Change a real key of yours today, with the steps of `both for a while`. How many minutes did it take?', 'اكتب الخطوات وأنت تفعلها. هذه ورقة الساعة الثامنة مساءً.', 'Write down the steps while you do them. This is your sheet for eight in the evening.')
  ],
  drills: [
    D(B('اكتب الصنف `Secret(value)`. ‏`str` و`repr` و`f"{s}"` و`f"{s!r}"` و`f"{s:>10}"` تعطي كلها `***`. والقيمة تأتي فقط من `s.reveal()`. ‏`s == other` صحيحة فقط إذا كان الآخر `Secret` بالقيمة نفسها، ومقارنته بنص عادي `False`. لا يمكن وضعه في `json.dumps` (خطأ `TypeError` يكفي)، ولا تظهر القيمة في `vars(s)` كنص. و`bool(Secret(""))` هي `False`.', 'Write the class `Secret(value)`. `str`, `repr`, `f"{s}"`, `f"{s!r}"` and `f"{s:>10}"` all give `***`. The value only comes from `s.reveal()`. `s == other` is only true if the other is a `Secret` with the same value, and comparing it with a usual text is `False`. It cannot go into `json.dumps` (a `TypeError` is enough), and the value does not show as a text in `vars(s)`. And `bool(Secret(""))` is `False`.'),
      `class Secret:
    def __init__(self, value):
        self.value = value

    def __str__(self):
        return "***"`,
      { test: `import json
s = Secret("key-123")
assert [str(s), repr(s), f"{s}", f"{s!r}", f"{s:>10}", "%s" % s, str([s]), str({"k": s})] == ["***"] * 6 + ["[***]", "{'k': ***}"]
assert s.reveal() == "key-123" and "key-123" not in str(vars(s)), vars(s)
assert s == Secret("key-123") and s != Secret("other") and (s == "key-123") is False and ("key-123" == s) is False
assert bool(s) is True and bool(Secret("")) is False
try: json.dumps({"k": s}); raise SystemExit("json.dumps has to fail")
except TypeError: pass
assert len({s, Secret("key-123"), Secret("x")}) == 2, "equal secrets need equal hashes"` },
      [B('لا تحفظ القيمة كصفة نصية. احفظ دالة: `self._reveal = lambda: value`.', 'Do not keep the value as a text in an attribute. Keep a function: `self._reveal = lambda: value`.'), B('`f"{s:>10}"` تنادي `__format__`، فاكتبها أيضاً. ومع `__eq__` تحتاج إلى `__hash__`.', '`f"{s:>10}"` calls `__format__`, so write that as well. And with `__eq__` you need a `__hash__`.')],
      `import hmac

class Secret:
    def __init__(self, value):
        self._reveal = lambda: value

    def reveal(self):
        return self._reveal()

    def __repr__(self):
        return "***"

    def __format__(self, how):
        return "***"

    def __bool__(self):
        return bool(self.reveal())

    def __eq__(self, other):
        return isinstance(other, Secret) and hmac.compare_digest(self.reveal().encode(), other.reveal().encode())

    def __hash__(self):
        return hash(("Secret", self.reveal()))`),
    D(B('اكتب الصنف `Codes(now)` لرموز من ستة أرقام. ‏`new(order)` تعطي رمزاً جديداً كنص من 6 خانات (الأصفار في الأول تبقى)، من `secrets`، وينتهي بعد 600 ثانية، والرمز السابق للطلب نفسه ينتهي. ‏`check(order, code)` تعطي `True` مرة واحدة فقط للرمز الصحيح. بعد **خمس** محاولات خاطئة ينتهي الرمز، ولو كانت السادسة صحيحة. طلب بلا رمز: `False`. ‏`now()` تعطي الثواني، وعند 600 تماماً ما زال صالحاً.', 'Write the class `Codes(now)` for codes of six digits. `new(order)` gives a new code as a text of 6 characters (zeros at the beginning stay), made with `secrets`. It ends after 600 seconds, and an earlier code for the same order ends too. `check(order, code)` gives `True` only once for the right code. After **five** wrong tries the code ends, even if the sixth is right. An order without a code: `False`. `now()` gives the seconds, and at exactly 600 it is still good.'),
      `import random

class Codes:
    def __init__(self, now):
        self.now, self.codes = now, {}

    def new(self, order):
        self.codes[order] = str(random.randint(0, 999_999))
        return self.codes[order]

    def check(self, order, code):
        return self.codes.get(order) == code`,
      { test: `import random, secrets
clock = [1000]
codes = Codes(lambda: clock[0])
random.seed(1); a = [codes.new(f"o{n}") for n in range(300)]
random.seed(1); b = [codes.new(f"o{n}") for n in range(300)]
assert a != b, "this chance can be repeated: use secrets"
assert all(len(c) == 6 and c.isdigit() for c in a + b) and any(c[0] == "0" for c in a + b), "zeros at the beginning stay"
def wrong(code): return "000000" if code != "000000" else "111111"
c = codes.new(1); assert codes.check(1, c) is True and codes.check(1, c) is False, "a code works once"
c = codes.new(2); assert [codes.check(2, wrong(c)) for _ in range(4)] == [False] * 4 and codes.check(2, c) is True
c = codes.new(3); [codes.check(3, wrong(c)) for _ in range(5)]; assert codes.check(3, c) is False, "five wrong tries end it"
c = codes.new(3); assert codes.check(3, c) is True, "a new code begins with new tries"
c = codes.new(4); clock[0] += 600; assert codes.check(4, c) is True
c = codes.new(4); clock[0] += 601; assert codes.check(4, c) is False, "it is over"
c = codes.new(5); d = codes.new(5); assert c == d or codes.check(5, c) is False, "the earlier one has ended"
c = codes.new(6); [codes.check(7, "1") for _ in range(9)]; assert codes.check(6, c) is True and codes.check("nobody", "123456") is False` },
      [B('`f"{secrets.randbelow(1_000_000):06}"`. ولكل طلب احفظ `[code, until, tries_left]`.', '`f"{secrets.randbelow(1_000_000):06}"`. And for each order keep `[code, until, tries_left]`.'), B('عند الصحيح: احذف السطر وأعط `True`. عند الخطأ: أنقص واحداً، وإذا صار صفراً فاحذفه.', 'If it is right: delete the line and give `True`. If it is wrong: take one away, and delete it at zero.')],
      `import hmac
import secrets

class Codes:
    def __init__(self, now):
        self.now, self.codes = now, {}

    def new(self, order):
        code = f"{secrets.randbelow(1_000_000):06}"
        self.codes[order] = [code, self.now() + 600, 5]
        return code

    def check(self, order, code):
        kept = self.codes.get(order)
        if kept is None:
            return False
        if self.now() > kept[1]:
            del self.codes[order]
            return False
        if hmac.compare_digest(kept[0].encode(), str(code).encode()):
            del self.codes[order]
            return True
        kept[2] -= 1
        if kept[2] == 0:
            del self.codes[order]
        return False`),
    D(B('اكتب `make(key, what, number, until)` تعطي نص التوقيع، و`check(key, what, number, until, sig, now)` تعطي `True` أو `False`. ‏`key` هي bytes، والتوقيع HMAC-SHA256 بالستة عشري. أي جزء تغيّر: `False`. بعد `until`: ‏`False`، وفي لحظتها `True`. ولا يجوز أن يتساوى توقيعان لأجزاء مختلفة، مثل `("invoice1", 2)` و`("invoice", 12)`، أو `1` و`"1"`. و`sig` من الخارج، وقد لا تكون نصاً إنجليزياً، أو تكون `None`: ‏`False`، لا خطأ.', 'Write `make(key, what, number, until)`, which gives the signature as a text, and `check(key, what, number, until, sig, now)`, which gives `True` or `False`. `key` is bytes, and the signature is HMAC-SHA256 in base sixteen. If any part was changed: `False`. After `until`: `False`, and at that very moment `True`. Two signatures for different parts must never be equal, like `("invoice1", 2)` and `("invoice", 12)`, or `1` and `"1"`. And `sig` comes from outside, and may not be an English text, or may be `None`: `False`, and no error.'),
      `import hashlib
import hmac

def make(key, what, number, until):
    return hashlib.sha256(f"{what}{number}{until}".encode()).hexdigest()

def check(key, what, number, until, sig, now):
    return make(key, what, number, until) == sig and now < until`,
      { test: `K = b"example-key"
s = make(K, "invoice", 1041, 500)
assert type(s) is str and len(s) == 64 and s == make(K, "invoice", 1041, 500)
assert check(K, "invoice", 1041, 500, s, 400) is True and check(K, "invoice", 1041, 500, s, 500) is True and check(K, "invoice", 1041, 500, s, 501) is False
assert not check(K, "cancel", 1041, 500, s, 1) and not check(K, "invoice", 1042, 500, s, 1) and not check(K, "invoice", 1041, 501, s, 1)
assert not check(b"other-key", "invoice", 1041, 500, s, 1), "without the key anybody can sign"
parts = [("invoice1", 2, 5), ("invoice", 12, 5), ("invoice", 1, 25), ("invoice", "1", 25), ("invoice,1", 2, 5), ('invoice", "1', 2, 5), ("invoice|1", 2, 5)]
assert len({make(K, *p) for p in parts}) == len(parts), "different parts have the same signature"
for bad in (None, "", "\\u0642", 5, s[:-1], s.upper(), [s]):
    assert check(K, "invoice", 1041, 500, bad, 1) is False, bad` },
      [B('وقّع `json.dumps([what, number, until]).encode()`: القائمة لا تخلط الأجزاء، وتفرق بين `1` و`"1"`.', 'Sign `json.dumps([what, number, until]).encode()`: the list does not mix the parts, and tells `1` from `"1"`.'), B('`compare_digest` ترفض نصاً غير إنجليزي بـ `TypeError`. افحص `isinstance(sig, str)`، وقارن `sig.encode()`.', '`compare_digest` refuses a text that is not plain English with a `TypeError`. Check `isinstance(sig, str)`, and compare `sig.encode()`.')],
      `import hashlib
import hmac
import json

def make(key, what, number, until):
    return hmac.new(key, json.dumps([what, number, until]).encode(), hashlib.sha256).hexdigest()

def check(key, what, number, until, sig, now):
    if not isinstance(sig, str):
        return False
    right = make(key, what, number, until)
    return hmac.compare_digest(right.encode(), sig.encode()) and now <= until`),
    D(B('اكتب `tries_allowed(possible, percent)`: أكبر عدد محاولات مختلفة بحيث لا يزيد احتمال أن تصيب إحداها على `percent` في المئة. المحاولات لا تتكرر، فاحتمال `n` محاولة هو `n / possible`. ثم `long_enough(letters, tries, percent)`: أقصر طول لرمز من `letters` حرفاً مختلفاً يتحمل `tries` محاولة بهذا الحد. استعمل أعداداً صحيحة أو `Fraction`، فالأعداد كبيرة. ‏`percent` قد تكون نصاً مثل `"0.001"`.', 'Write `tries_allowed(possible, percent)`: the largest number of different tries such that the chance that one of them hits is not more than `percent` in a hundred. No try is made twice, so the chance of `n` tries is `n / possible`. Then `long_enough(letters, tries, percent)`: the shortest length of a code made of `letters` different characters that can stand `tries` tries within this limit. Use whole numbers or `Fraction`, as the numbers are large. `percent` may be a text like `"0.001"`.'),
      `def tries_allowed(possible, percent):
    return round(possible * float(percent) / 100)

def long_enough(letters, tries, percent):
    ...`,
      { test: `assert tries_allowed(10 ** 6, "0.001") == 10 and tries_allowed(10 ** 6, "0.00015") == 1 and tries_allowed(10 ** 4, 1) == 100
assert tries_allowed(1000, "0.19") == 1, "down, and not to the nearest"
assert tries_allowed(1000, "0.01") == 0 and tries_allowed(36 ** 20, "50") == 36 ** 20 // 2, "no float for such numbers"
assert long_enough(10, 5, "0.001") == 6 and long_enough(10, 10, "0.001") == 6 and long_enough(10, 11, "0.001") == 7
assert long_enough(36, 10 ** 12, "0.0001") == 12 and long_enough(64, 1, 100) == 1, long_enough(36, 10 ** 12, "0.0001")
for tries in (1, 7, 12345, 10 ** 15):
    n = long_enough(32, tries, "0.01"); assert tries_allowed(32 ** n, "0.01") >= tries and (n == 1 or tries_allowed(32 ** (n - 1), "0.01") < tries)` },
      [B('`Fraction(percent)` تقبل النص `"0.001"` والعدد. ثم `possible * Fraction(percent) // 100`.', '`Fraction(percent)` takes the text `"0.001"` and a number. Then `possible * Fraction(percent) // 100`.'), B('الثانية: ابدأ بطول 1، وزد ما دام `tries_allowed(letters ** length, percent) < tries`.', 'The second: begin with the length 1, and go up while `tries_allowed(letters ** length, percent) < tries`.')],
      `from fractions import Fraction

def tries_allowed(possible, percent):
    return int(possible * Fraction(percent) // 100)

def long_enough(letters, tries, percent):
    length = 1
    while tries_allowed(letters ** length, percent) < tries:
        length += 1
    return length`),
    D(B('اكتب الصنف `Keys()` لمفاتيح تقبلها خدمتك. ‏`add(name, key, now)` تحفظ **بصمة** المفتاح (sha256)، لا المفتاح. ‏`check(key, now)` تعطي الاسم أو `None`، وتسجل آخر استعمال. ‏`end(name, now, after=0)`: كل مفاتيح هذا الاسم **الموجودة الآن** تنتهي بعد `after` ثانية (عند `now + after` لا تُقبل). إذا كان لها وقت نهاية أقرب، يبقى الأقرب. ‏`unused(now, seconds)` تعطي قائمة مرتبة بلا تكرار لأسماء فيها مفتاح حي لم يُستعمل (أو لم يُضف) منذ `seconds` أو أكثر.', 'Write the class `Keys()` for the keys that your service takes. `add(name, key, now)` keeps **the fingerprint** of the key (sha256), and not the key. `check(key, now)` gives the name or `None`, and writes down when it was last used. `end(name, now, after=0)`: all keys of this name **that are there now** end after `after` seconds (at `now + after` they are not taken any more). If one has an earlier end already, that stays. `unused(now, seconds)` gives a sorted list, without repeats, of the names that have a living key which was not used (or added) for `seconds` or more.'),
      `class Keys:
    def __init__(self):
        self.keys = {}

    def add(self, name, key, now):
        self.keys[name] = key

    def check(self, key, now):
        return next((name for name, kept in self.keys.items() if kept == key), None)

    def end(self, name, now, after=0):
        self.keys.pop(name, None)

    def unused(self, now, seconds):
        return []`,
      { test: `k = Keys()
k.add("courier", "key-A", 0); k.add("n8n", "key-N", 0)
assert k.check("key-A", 10) == "courier" and k.check("key-X", 10) is None and k.check("", 10) is None
assert "key-A" not in str(vars(k)), "the key itself was kept"
k.end("courier", 100, after=50); k.add("courier", "key-B", 100)
assert k.check("key-A", 149) == "courier" and k.check("key-B", 149) == "courier", "both for a while"
assert k.check("key-A", 150) is None and k.check("key-B", 150) == "courier", "the old one has ended, and the new one has not"
k.end("courier", 200, after=100); k.end("courier", 210); assert k.check("key-B", 210) is None, "at once"
k.add("courier", "key-C", 300); k.end("courier", 300, after=10); k.end("courier", 301, after=500); assert k.check("key-C", 310) is None, "the earlier end stays"
k.add("z", "key-Z1", 0); k.add("z", "key-Z2", 0); k.check("key-N", 900)
assert k.unused(1000, 100) == ["n8n", "z"] and k.unused(1000, 101) == ["z"], k.unused(1000, 100)
k.end("z", 1000); assert k.unused(2000, 5000) == [] and k.unused(2000, 100) == ["n8n"], "a key that has ended is not listed"
k.end("nobody", 1)` },
      [B('قاموس من البصمة إلى `[name, ends, last]`، و`ends` تبدأ بـ `math.inf`.', 'A dictionary from the fingerprint to `[name, ends, last]`, where `ends` begins with `math.inf`.'), B('`end`: ‏`kept[1] = min(kept[1], now + after)` لكل مفاتيح الاسم. والحي: `now < kept[1]`.', '`end`: `kept[1] = min(kept[1], now + after)` for all keys of the name. And a living one has `now < kept[1]`.')],
      `import hashlib
import math

class Keys:
    def __init__(self):
        self.keys = {}

    def _print(self, key):
        return hashlib.sha256(key.encode()).hexdigest()

    def add(self, name, key, now):
        self.keys[self._print(key)] = [name, math.inf, now]

    def check(self, key, now):
        kept = self.keys.get(self._print(key))
        if kept is None or now >= kept[1]:
            return None
        kept[2] = now
        return kept[0]

    def end(self, name, now, after=0):
        for kept in self.keys.values():
            if kept[0] == name:
                kept[1] = min(kept[1], now + after)

    def unused(self, now, seconds):
        return sorted({name for name, ends, last in self.keys.values() if now < ends and now - last >= seconds})`)
  ],
  code: [
    C(B('`vault.py`: سر يُقرأ من جديد، ومعه اسم صاحبه (`uv add cryptography`)', '`vault.py`: a secret that is read again, with the name of its owner (`uv add cryptography`)'), `# vault.py
"""Keep a secret that must be read again (the key of a courier, a token of a customer). Not for passwords."""
import json
import os
from cryptography.fernet import Fernet, InvalidToken, MultiFernet


class Vault:
    """VAULT_KEYS holds one or more keys with commas between them, the newest first.
    Make one with:  python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
    The keys live apart from the database and apart from its backup."""

    def __init__(self, keys=None):
        keys = [key.strip() for key in (keys or os.environ.get("VAULT_KEYS", "")).split(",") if key.strip()]
        if not keys:
            raise RuntimeError("VAULT_KEYS is empty: the service does not start without it")
        self._box = MultiFernet([Fernet(key) for key in keys])

    def close(self, owner, secret):
        """The owner goes into the box as well, so that nobody can swap two rows."""
        return self._box.encrypt(json.dumps([owner, secret]).encode()).decode()

    def open(self, owner, closed):
        try:
            inside, secret = json.loads(self._box.decrypt(closed.encode()))
        except InvalidToken:
            raise ValueError(f"the secret of {owner} cannot be opened: a wrong key, or it was changed") from None
        if inside != owner:
            raise ValueError(f"this secret does not belong to {owner}")
        return secret

    def renew(self, closed):
        """After a new key was put first: for each row. Then the old key can go."""
        return self._box.rotate(closed.encode()).decode()

    def __repr__(self):
        return "Vault(***)"`, { show: 1 }),
    C(B('`tests/test_no_leak.py`: كناري في السجل وفي الأجوبة (`uv add --dev pytest httpx2`)', '`tests/test_no_leak.py`: a canary for the log and the answers (`uv add --dev pytest httpx2`)'), `# tests/test_no_leak.py
"""A canary: values that we know are put in, everything is made to fail, and then we look for them outside."""
import logging
import pytest
from fastapi.testclient import TestClient

KEY = "canary-key-7f3a"
MOBILE = "0550007531"


@pytest.fixture
def app(monkeypatch):
    monkeypatch.setenv("COURIER_KEY", KEY)         # before the app is built
    from app.main import create_app
    return create_app()


FAILURES = [
    ("POST", "/customers", {"name": "Reem", "mobile": MOBILE + " (my mother)"}),   # refused by the model
    ("POST", "/customers", {"name": "x" * 5000, "mobile": MOBILE}),
    ("GET", f"/customers?mobile={MOBILE}", None),                                  # not found
    ("POST", "/orders/1041/send", None),                                           # the courier is down
]


@pytest.mark.parametrize("method, path, body", FAILURES)
def test_nothing_secret_comes_out(app, caplog, capsys, method, path, body):
    for name in ("httpx", "httpx2"):                         # the test client writes its own addresses there
        caplog.set_level(logging.WARNING, logger=name)
    caplog.set_level(logging.DEBUG)                          # this one last: it also sets the level of the handler
    answer = TestClient(app, raise_server_exceptions=False).request(method, path, json=body)
    assert answer.status_code >= 400, "this request was meant to fail"
    printed = capsys.readouterr()
    log = caplog.text + printed.out + printed.err
    assert KEY not in answer.text + log, "the key came out"
    assert MOBILE not in log, "a mobile number is in the log"`, { show: 1 })
  ],
  words: [
    W('encryption', 'صندوق يُغلق ويُفتح بمفتاح', 'a box that is closed and opened with a key', 'Encryption helps when a backup gets lost.'),
    W('at rest', 'وهو محفوظ على القرص، لا وهو يمشي في الشبكة', 'while it lies on a disk, and not while it travels through a network', 'The courier keys are encrypted at rest.'),
    W('canary value', 'قيمة معروفة نضعها لنرى أين تظهر', 'a known value that we put in to see where it comes out', 'The canary value turned up in the log of errors.'),
    W('brute force', 'تجربة كل الاحتمالات واحداً بعد الآخر', 'trying all possible values, one after the other', 'Five tries for each code stop brute force.'),
    W('to revoke', 'أن تنهي مفتاحاً فلا يُقبل بعدها', 'to end a key, so that it is not taken any more', 'First revoke the key, and clean up later.'),
    W('incident response', 'ما نفعله من لحظة التسرب: نوقفه، ثم ننظر، ثم نصلح', 'what we do from the moment of a leak: stop it, look, and then repair', 'Our incident response begins with the time and the key.')
  ],
  read: [
    R('cryptography: Fernet', 'https://cryptography.io/en/latest/fernet/', 'اقرأ عن `MultiFernet.rotate`، ثم آخر قسم: متى لا يناسب Fernet؟', 'Read about `MultiFernet.rotate`, and then the last section: when does Fernet not fit?'),
    R('Python docs: secrets', 'https://docs.python.org/3/library/secrets.html', 'صفحة قصيرة. كم بايتاً يكفي اليوم، حسب رأيها؟', 'A short page. How many bytes are enough today, in its view?')
  ],
  challenge: B('اكتب ورقة واحدة عنوانها «الثامنة مساءً» لأهم سر في مشروعك: أين ينتهي (الرابط والزر)، ومن يستطيع ذلك إذا كنت مسافراً، وكيف يدخل الجديد، وكيف تعرف أن الخدمة تعمل، وأين سجل الاستعمال، ومن تخبر. ثم أعطها لشخص آخر في يوم هادئ، واطلب منه أن يبدّل المفتاح بها وحدها، وأنت صامت. قس الدقائق، وأصلح كل سطر توقف عنده.',
        'Write one sheet with the title “eight in the evening” for the most important secret of your project: where it is ended (the link and the button), who can do it if you are travelling, how the new one gets in, how you know that the service works, where the log of its use is, and whom to tell. Then give it to somebody else on a calm day, and ask them to change the key with this sheet alone, while you say nothing. Measure the minutes, and repair each line at which they stopped.'),
  quiz: [
    Q(B('وجدت مفتاحاً في مستودع عام. ما أول شيء تفعله بعد كتابة الساعة؟', 'You find a key in a public repository. What do you do first, after writing down the time?'), [
      B('أنهي المفتاح عند من أصدره', 'I end the key at the place that gave it out'),
      B('أحذف الملف وأرفع التغيير', 'I delete the file, and push the change'),
      B('أجعل المستودع خاصاً', 'I make the repository private'),
      B('أبحث عمن رفعه ومتى', 'I find out who put it there, and when')
    ], B('ما دام المفتاح يعمل، فكل دقيقة تنظيف هي دقيقة يستعمله فيها غيرك. والنسخ المأخوذة لا تُحذف.', 'As long as the key works, each minute of cleaning up is a minute in which others use it. And copies that were taken cannot be deleted.')),
    T(B('آلتان بالبداية نفسها. اكتب ما يطبعه الكود.\n\n```python\nimport random\na = random.Random(1_800_002_345).randint(0, 999_999)\nb = random.Random(1_800_002_345).randint(0, 999_999)\nprint(a == b)\n```', 'Two machines with the same beginning. Write what the code prints.\n\n```python\nimport random\na = random.Random(1_800_002_345).randint(0, 999_999)\nb = random.Random(1_800_002_345).randint(0, 999_999)\nprint(a == b)\n```'), ['True'], B('من يعرف الثانية يعرف الرمز. للرموز والمفاتيح استعمل `secrets`.', 'Whoever knows the second knows the code. For codes and keys use `secrets`.'), { cs: 1 }, `import random
a = random.Random(1_800_002_345).randint(0, 999_999)
b = random.Random(1_800_002_345).randint(0, 999_999)
print(a == b)`),
    Q(B('كيف تحفظ مفتاح شركة التوصيل الذي ترسله كل يوم؟', 'How do you keep the key of the courier, which you send each day?'), [
      B('مشفراً بـ Fernet، ومفتاحه خارج القاعدة', 'encrypted with Fernet, its key outside the database'),
      B('بصمة argon2، مثل كلمات مرور العملاء', 'as an argon2 fingerprint, like a customer’s password'),
      B('‏sha256 مع ملح عشوائي لكل فرع في الجدول', 'as sha256, with random salt for each branch'),
      B('مشفراً بـ Fernet، ومفتاحه في جدول الإعدادات', 'encrypted with Fernet, its key in the settings table')
    ], B('البصمة لا تُقرأ من جديد، فلا تستطيع إرسالها. ومفتاح في القاعدة نفسها يُسرق معها.', 'A fingerprint cannot be read again, so you could not send it. And a key in the same database is stolen together with it.')),
    T(B('أجزاء توقيعين، ملصوقة. اكتب ما يطبعه الكود.\n\n```python\nprint("".join(["104", "11"]) == "".join(["1041", "1"]))\n```', 'The parts of two signatures, glued together. Write what the code prints.\n\n```python\nprint("".join(["104", "11"]) == "".join(["1041", "1"]))\n```'), ['True'], B('النص نفسه، فالتوقيع نفسه: الفاتورة 104 للفرع 11 تفتح الفاتورة 1041 للفرع 1. وقّع قائمة JSON.', 'It is the same text, so it is the same signature: invoice 104 of branch 11 opens invoice 1041 of branch 1. Sign a JSON list.'), { cs: 1 }, `print("".join(["104", "11"]) == "".join(["1041", "1"]))`),
    Q(B('رمز من ستة أرقام في رسالة. ما الذي يحميه؟', 'A code of six digits in a message. What protects it?'), [
      B('خمس محاولات لكل رمز', 'five tries for each code'),
      B('أنه من `secrets`', 'that it comes from `secrets`'),
      B('حد للطلبات من كل عنوان', 'a limit of requests for each address'),
      B('أن له مليون احتمال', 'that there are a million possible codes')
    ], B('مليون احتمال قليل إذا كانت المحاولات كثيرة، والعناوين رخيصة. اربط العدّاد بالرمز نفسه.', 'A million is little if there are many tries, and addresses are cheap. Tie the counter to the code itself.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Settings:\n    shop: str\n    key: str = field(repr=False)\n\nprint(Settings("Jeddah", "abc"))\n```', 'Write what the code prints.\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Settings:\n    shop: str\n    key: str = field(repr=False)\n\nprint(Settings("Jeddah", "abc"))\n```'), ['Settings(shop=\'Jeddah\')'], B('الحقل موجود ويُقرأ، لكنه لا يظهر حين يُطبع الشيء كله.', 'The field is there and can be read, but it does not show when the whole thing is printed.'), { sp: 0 }, `from dataclasses import dataclass, field

@dataclass
class Settings:
    shop: str
    key: str = field(repr=False)

print(Settings("Jeddah", "abc"))`),
    Q(B('خطأ من Pydantic كتب جوال العميل في السجل. ما الإعداد الذي يمنعه؟', 'An error of Pydantic wrote the mobile number of a customer into the log. Which setting stops that?'), [
      B('`hide_input_in_errors=True`', '`hide_input_in_errors=True`'),
      B('`extra="forbid"`', '`extra="forbid"`'),
      B('`frozen=True`', '`frozen=True`'),
      B('`str_strip_whitespace=True`', '`str_strip_whitespace=True`')
    ], B('الخطأ يبقى ويقول أي حقل ولماذا، لكن بلا القيمة نفسها.', 'The error stays, and says which field and why, but without the value itself.')),
    Q(B('رابط في رسالة: «أكّد إلغاء الطلب». ماذا يحدث حين يُفتح؟', 'A link in a message: “confirm the cancelling of your order”. What happens when it is opened?'), [
      B('تظهر صفحة فيها زر للإلغاء', 'a page appears, with a button to cancel'),
      B('يُلغى الطلب، وتظهر رسالة شكر', 'the order is cancelled, with a thank-you page'),
      B('يُلغى إذا كان التوقيع صحيحاً', 'it is cancelled if the signature is right'),
      B('يُلغى مرة واحدة ثم ينتهي الرابط', 'it is cancelled once, and the link ends')
    ], B('برامج البريد تفتح الروابط وحدها لتفحصها، والتوقيع عندها صحيح أيضاً. الفتح يعرض، والزر يفعل.', 'Mail programs open links by themselves to check them, and the signature is right for them as well. Opening shows, and the button acts.')),
    O(B('رتّب تبديلاً عادياً لمفتاح، بلا طلب مرفوض:', 'Put it in order: a usual change of a key, without a refused request.'), [
      B('اطلب من الشركة مفتاحاً ثانياً، والأول ما زال يعمل', 'ask the courier for a second key, while the first still works'),
      B('ضع الثاني في إعدادات الخدمة', 'put the second one into the settings of the service'),
      B('تأكد أن الطلبات تستعمل الثاني', 'make sure that the requests use the second one'),
      B('أنهِ الأول عند الشركة', 'end the first one at the courier'),
      B('تأكد أن الأول يُرفض فعلاً', 'make sure that the first one really is refused')
    ], B('الخطوة الأخيرة هي التي تُنسى: مفتاح «لم نعد نستعمله» ما زال مفتاحاً.', 'The last step is the one that gets forgotten: a key that “we do not use any more” is still a key.'))
  ]
};
