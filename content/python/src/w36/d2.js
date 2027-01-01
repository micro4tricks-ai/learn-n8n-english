// Python week 36, day 2 — Slack: 200 that is not a yes, words of other people in a message, the signature on the bytes that came, three seconds and then the queue, and one message that changes.
// Checked 2027-01-01 with Python 3.14.10, FastAPI 0.170.9 and 0.136.1, httpx 0.29.0 and 0.28.1. The play of Slack was tried with the real libraries slack-sdk 3.53.0 and slack-bolt 1.31.2; no account of Slack was used.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('رسالة يضغط عليها الناس', 'A message that people press'),
  goal: B('ترسل إلى Slack سؤالاً بزرين، وتعرف هل وصل فعلاً، وتتأكد أن الضغطة جاءت من Slack، وتنفذ العمل مرة واحدة ولو ضغط الإنسان ثلاث مرات.',
    'You send a question with two buttons to Slack, know whether it really arrived, make sure that a press comes from Slack, and do the work once, even if a person presses three times.'),
  learn: [
    L(B('‏200 ليست نعم', '200 is not a yes'),
      B('في Slack برنامجك **تطبيق** تصنعه أنت، وله رمز دخول اسمه **bot token** يبدأ بـ `xoxb-`. أعطه أقل ما يلزم: ليرسل ويغيّر رسائله يكفي حق واحد، `chat:write`. وليكتب في قناة يدعوه أحد إليها أولاً بـ `/invite`. وحقوق التطبيق كلها في ملف صغير، **manifest**، تجده في آخر الصفحة. ضعه في Git بجانب الكود، فمن راجع الكود راجع الحقوق.\n\n**وجواب Slack غريب.** يرد على كل شيء تقريباً بـ `200`، والحقيقة داخل الجواب: `"ok": true`، أو `"ok": false` ومعه السبب. في المثال خمس قنوات. البرنامج الواثق قال «أُرسلت» أربع مرات، ووصلت رسالة واحدة.\n\nوهذه الأسباب بكلماتنا الثلاث من أمس:\n\n- `ratelimited` مع `429`: ‏`Later`. اقرأ `Retry-After`. والحد نحو رسالة في الثانية لكل قناة.\n- `not_in_channel` أو `is_archived` أو `invalid_auth`: ‏`Refused`. لن ينجح حتى يفعل إنسان شيئاً.\n- `internal_error` أو `fatal_error`: ‏`Unknown`. يقول التوثيق نفسه إن جزءاً من العمل ربما تمّ.\n\n`outside.py` من أمس تتولى أعطال الخط، و`slackline.py` في آخر الصفحة تترجم كلام Slack فقط.',
        'In Slack your program is an **app** that you make yourself, and it has a pass called a **bot token**, which begins with `xoxb-`. Give it as little as you can: to send, and to change its own messages, one right is enough, `chat:write`. Before it can write into a channel, somebody invites it there with `/invite`. All the rights of the app stand in a small file, the **manifest**, at the end of this page. Put it into Git next to the code, and whoever reviews the code reviews the rights.\n\n**The answers of Slack are strange.** It answers almost everything with a `200`, and the truth is inside: `"ok": true`, or `"ok": false` and a reason. The example has five channels. The trusting program said “sent” four times, and one message arrived.\n\nHere are the reasons in our three words of yesterday:\n\n- `ratelimited` with a `429`: `Later`. Read `Retry-After`. The limit is about one message a second in each channel.\n- `not_in_channel`, `is_archived` or `invalid_auth`: `Refused`. It will not work until a person does something.\n- `internal_error` or `fatal_error`: `Unknown`. The documentation itself says that a part of the work may have been done.\n\n`outside.py` of yesterday looks after the line, and `slackline.py` at the end of this page only translates what Slack says.'),
      `import json
import httpx

# ----- Slack, in a few lines: what it says about each of these channels -----
TROUBLE = {"C-PRICES": "", "C-OWNERS": "not_in_channel", "C-OLD": "is_archived", "C-BUSY": "ratelimited", "C-ILL": "internal_error"}

def slack(request):
    error = TROUBLE[json.loads(request.content)["channel"]]
    if error == "ratelimited":
        return httpx.Response(429, headers={"Retry-After": "30"}, json={"ok": False, "error": error})
    return httpx.Response(200, json={"ok": False, "error": error} if error else {"ok": True, "ts": "1798765432.000100"})

line = httpx.Client(base_url="https://slack.com/api/", headers={"Authorization": "Bearer xoxb-play"}, transport=httpx.MockTransport(slack))
post = lambda channel: line.post("chat.postMessage", json={"channel": channel, "text": "The chair costs 239 from today."})

def trusting(channel):
    post(channel).raise_for_status()                        # good enough for most services, and not for this one
    return "sent"

def careful(channel):
    answer = post(channel)
    told = answer.json()
    if told["ok"]:
        return f"sent, number {told['ts']}"
    if answer.status_code == 429:
        return f"Later: in {answer.headers['Retry-After']} seconds"
    if told["error"] in ("internal_error", "fatal_error"):
        return "Unknown: perhaps it is there, and perhaps not"
    return f"Refused: {told['error']}"

for channel in TROUBLE:
    try:
        says = trusting(channel)
    except httpx.HTTPStatusError as error:
        says = f"error {error.response.status_code}"
    print(f"{channel:9} trusting: {says:10} careful: {careful(channel)}")`,
      B('أُغلقت قناة التنبيهات القديمة وفُتحت قناة جديدة. ظل البرنامج يكتب في القديمة، وSlack يرد بـ `200`، والسجل يقول «أُرسل». بعد ستة أسابيع توقف خادم عن العمل يومين، لأن تنبيهه لم يصل إلى أحد.', 'The old channel for alerts was archived, and a new one was opened. The program went on writing to the old one, Slack answered `200`, and the log said “sent”. Six weeks later a server was down for two days, as its alert had reached nobody.'), { run: 1 }),
    L(B('كلام غيرك داخل رسالتك', 'Words of other people in your message'),
      B('اسم المنتج في المثال جاء من صفحة متجر آخر. وفيه شيئان يفهمهما Slack:\n\n- `<!channel>` ينادي كل من في القناة، في أي ساعة.\n- `<https://…|see the invoice>` رابط، ولا يرى أحد إلى أين يذهب.\n\n**`safe`** تغيّر ثلاث علامات فقط، `&` و`<` و`>`، وهي وحدها لها معنى عند Slack. استعملها على كل كلام ليس لك: اسم منتج، أو ملاحظة زبون، أو رسالة خطأ من خدمة أخرى. ولا تستعملها على رسالتك كلها، وإلا ماتت روابطك أنت.\n\n**وللنص مكانان.** الأزرار تحتاج إلى `blocks`: قسم فيه النص، وصف فيه الأزرار. أما `text` فهو للإشعار: الهاتف لا يعرض غيره، وقارئ الشاشة لا يقرأ غيره. من نسيه أرسل إلى الهاتف إشعاراً بلا كلام. ضع فيه الرسالة كلها.\n\n**والزر يرجع بشيئين:** `action_id` يقول ماذا ضُغط، و`value` يقول عن أي سؤال. ضع فيه رقم السؤال وحده. السعر والكمية وصاحب القرار في قاعدتك. فقد يضغط أحدهم بعد أسبوع، وقد تغيّر كل شيء.\n\nوالحدود: 3000 حرف في القسم، و75 على الزر، و50 قسماً في الرسالة.',
        'The name of the product in the example comes from the page of another shop. There are two things in it that Slack understands:\n\n- `<!channel>` calls everybody in the channel, at any hour.\n- `<https://…|see the invoice>` is a link, and nobody sees where it goes.\n\n**`safe`** changes only three signs, `&`, `<` and `>`, as only these have a meaning for Slack. Use it on all words that are not yours: the name of a product, the note of a customer, an error message of another service. Do not use it on your whole message, or your own links die, too.\n\n**The text has two places.** Buttons need `blocks`: a section with the text, and a row with the buttons. But `text` is for the notice: a phone shows nothing else, and a screen reader reads nothing else. Whoever forgets it sends a notice without words to the phone. Put the whole message into it.\n\n**A button brings back two things:** `action_id` says what was pressed, and `value` says about which question. Put only the number of the question there. The price, the amount and who may decide are in your database. Somebody may press a week later, when all of it has changed.\n\nThe limits: 3,000 characters in a section, 75 on a button, 50 blocks in a message.'),
      `import re

def channel_shows(message):
    """How Slack reads the text of a message."""
    text = message["blocks"][0]["text"]["text"] if message.get("blocks") else message["text"]
    text = re.sub(r"<!(channel|here)>", r"@\\1 (everybody is called)", text)
    text = re.sub(r"<(https?://[^|>]+)\\|([^>]*)>", r"[\\2]", text)
    return text.replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")

phone_shows = lambda message: message.get("text") or "(a message, and nothing more)"

def safe(text):
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def question(text, number, **buttons):
    row = [{"type": "button", "action_id": choice, "value": number, "text": {"type": "plain_text", "text": label}} for choice, label in buttons.items()]
    return [{"type": "section", "text": {"type": "mrkdwn", "text": text}}, {"type": "actions", "elements": row}]

# ----- the name of the product comes from the page of another shop -----
name = "Chair <!channel> <https://thief.example/login|see the invoice>"

print("as it is:", channel_shows({"text": f"*{name}*: now 239"}))
print("safe:    ", channel_shows({"text": f"*{safe(name)}*: now 239"}))

# ----- a message with buttons: two places for the text -----
text = "*Chair*: 3 left. Order 20 from the supplier?"
blocks = question(text, "Q-7", order="Order 20", no="Not now")
print("\\nblocks only:     the phone shows", phone_shows({"blocks": blocks}))
print("blocks and text: the phone shows", phone_shows({"blocks": blocks, "text": text}))
print("the button sends:", blocks[1]["elements"][0]["action_id"], blocks[1]["elements"][0]["value"])`,
      B('زبون كتب في حقل الاسم `<!channel>`. في الثالثة فجراً نادى إشعار الطلب الجديد 140 موظفاً، وكان الطلب بسبعة ريالات.', 'A customer wrote `<!channel>` into the field for the name. At three in the morning the notice of the new order called 140 people. The order was for seven riyals.'), { run: 1 }),
    L(B('هل أرسلها Slack حقاً؟', 'Was it really Slack?'),
      B('حين يضغط إنسان زراً، يرسل Slack طلباً إلى عنوان في خادمك. والعنوان ليس سراً، فقد يرسل إليه أي شخص: «هدى ضغطت: اطلب». لذلك يوقّع Slack كل طلب بسر لا يعرفه غيركما، وهو **signing secret** في صفحة التطبيق.\n\nيوقّع ثلاثة أشياء معاً: `v0`، والوقت، والجسم كما هو. وأنت تحسب التوقيع نفسه وتقارن. في المثال خمسة طلبات، أولها وحده من Slack الآن:\n\n- من يعرف العنوان فقط لا يستطيع أن يوقّع.\n- تغيّر حرف واحد في الطريق، فلم يتطابق.\n- وضغطة قبل عشر دقائق صحيحة لكنها **قديمة**. من سرق طلباً قد يعيد إرساله بعد ساعة، وتوقيعه صحيح. لذلك نرفض ما مرّ عليه أكثر من خمس دقائق.\n- والأخير هو **خطؤك أنت**، وأكثرها حدوثاً: قُرئ الجسم أولاً ثم كُتب من جديد. المعنى نفسه، والبايتات مختلفة، فيُرفض كل طلب صحيح. في FastAPI خذ `await request.body()`، ولا تدع شيئاً يقرؤه قبلك.\n\nبعد التحقق فقط نقرأ: الجسم نموذج فيه حقل واحد، `payload`، وداخله JSON.\n\n**ولا عنوان عام لك؟** عند برنامج على جهاز في المكتب استعمل **Socket Mode**: البرنامج يفتح الخط من الداخل، فلا باب مفتوح ولا توقيع. تحتاج إلى مكتبة `slack-bolt`. وهي تفعل كل ما في هذا الدرس، وأنت الآن تعرف ماذا تفعل.',
        'When a person presses a button, Slack sends a request to an address on your server. The address is no secret, so anybody can send to it: “Huda pressed: order”. That is why Slack signs each request with a secret that only the two of you know, the **signing secret** on the page of the app.\n\nIt signs three things together: `v0`, the time, and the body as it is. You work out the same signature, and compare. The example has five requests, and only the first of them comes from Slack now:\n\n- Somebody who only knows the address cannot sign.\n- One letter was changed on the way, so it does not fit.\n- The press of ten minutes ago is right, but it is **old**. Whoever has stolen a request can send it again an hour later, and its signature is good. So we refuse what is older than five minutes.\n- The last one is **your own mistake**, and the most common one: the body was read first, and then written again. The meaning is the same and the bytes are not, so each good request is refused. In FastAPI take `await request.body()`, and let nothing read it before you.\n\nOnly after this do we read: the body is a form with one field, `payload`, and JSON in it.\n\n**You have no public address?** For a program on a computer in the office, use **Socket Mode**: the program opens the line from the inside, so there is no open door, and no signature. You need the library `slack-bolt` for it. It does all that is in this lesson, and now you know what that is.'),
      `import hashlib
import hmac
import json
import re
from urllib.parse import parse_qs, urlencode

SECRET = b"from the page of the app, and only Slack and we know it"

def signature(secret, sent, body):
    return "v0=" + hmac.new(secret, b"v0:" + sent.encode() + b":" + body, hashlib.sha256).hexdigest()

def signed(headers, body, now):
    """Did Slack send this, and a moment ago? \`body\` is what came, byte for byte."""
    sent = headers.get("X-Slack-Request-Timestamp", "")
    if not re.fullmatch("[0-9]{1,12}", sent) or abs(now - int(sent)) > 300:
        return False                                        # older than five minutes: somebody has kept it
    return hmac.compare_digest(signature(SECRET, sent, body).encode(), headers.get("X-Slack-Signature", "").encode())

# ----- Huda presses a button, and Slack sends this to our address -----
now = 1798765432
told = {"type": "block_actions", "user": {"id": "U-HUDA"}, "actions": [{"action_id": "order", "value": "Q-7"}]}
body = urlencode({"payload": json.dumps(told)}).encode()
headers = {"X-Slack-Request-Timestamp": str(now), "X-Slack-Signature": signature(SECRET, str(now), body)}
print("what comes:", body[:48], "…")
print("Slack:                         ", signed(headers, body, now))

print("somebody who knows our address:", signed({"X-Slack-Request-Timestamp": str(now), "X-Slack-Signature": "v0=1234"}, body, now))
print("one letter is different:       ", signed(headers, body.replace(b"Q-7", b"Q-8"), now))
print("the same press, 10 minutes on: ", signed(headers, body, now + 600))

again = urlencode({"payload": json.dumps(json.loads(parse_qs(body.decode())["payload"][0]), separators=(",", ":"))}).encode()
print("read first, and written again: ", signed(headers, again, now), f"({len(body)} bytes came, and we signed {len(again)})")

press = json.loads(parse_qs(body.decode())["payload"][0])   # only now do we read it
print("\\nso it was", press["user"]["id"], "who pressed", press["actions"][0])`,
      B('وضع فريق العنوان في العمل بلا تحقق، على أن يضيفه لاحقاً. وجده شخص في ملف عام على GitHub، وأرسل إليه ثلاثة أسطر. وافق «المدير» على 22 خصماً وهو نائم.', 'A team put the address to work without the check, and wanted to add it later. Somebody found it in a public file on GitHub, and sent three lines to it. The “manager” agreed to 22 discounts while asleep.'), { run: 1 }),
    L(B('ثلاث ثوانٍ، ثم يضغط الإنسان من جديد', 'Three seconds, and then a person presses again'),
      B('ينتظر Slack جوابك `200` ثلاث ثوانٍ. بعدها يرى الإنسان تحذيراً، مع أن برنامجك ما زال يعمل. وماذا يفعل الإنسان؟ يضغط مرة أخرى. في المثال: 60 كرسياً بدل 20، والبرنامج لم يخطئ في سطر واحد.\n\nالترتيب الصحيح تعرفه من الأسبوع 35:\n\n1. تحقق من التوقيع.\n2. اكتب الضغطة في القاعدة، سطراً واحداً.\n3. أجب `200`.\n4. ثم يأتي العامل، ويأخذ وقته.\n\n**ورقم السؤال مفتاح الجدول.** سؤال واحد، جواب واحد: الضغطة الثانية السريعة لا تجد ما تفعله. وهذا أقوى من إزالة الأزرار، لأن الضغطتين تصلان قبل أن تختفي.\n\n**وكيف تخبر الإنسان بعد ذلك؟** بطريقتين:\n\n- `response_url`: عنوان يأتي مع الضغطة، يكفي خمس مرات خلال 30 دقيقة، بلا رمز دخول. يناسب كلمة خاصة لمن ضغط، لا يراها غيره.\n- `chat.update`: يغيّر رسالتك الأولى في أي وقت، ويراه الجميع. وهو الأصل.\n\nوالأمر المكتوب بشرطة، مثل `/prices`، له القواعد نفسها: التوقيع، وثلاث ثوانٍ، ثم `response_url`.',
        'Slack waits for your `200` for three seconds. Then the person sees a warning, although your program is still at work. What does a person do then? Press again. In the example that makes 60 chairs in place of 20, and there is no wrong line in the program.\n\nYou know the right order from week 35:\n\n1. Check the signature.\n2. Write the press into the database, one line.\n3. Answer `200`.\n4. Then the worker comes, and takes its time.\n\n**The number of the question is the key of the table.** One question, one answer: a second quick press finds nothing to do. This is stronger than to take the buttons away, as both presses arrive before they are gone.\n\n**And how do you tell the person later?** In two ways:\n\n- `response_url`: an address that comes with the press. It is good five times within 30 minutes, without a pass. It suits a private word to the person who pressed, which nobody else can see.\n- `chat.update`: it changes your first message, at any time, and everybody can see it. This is the usual way.\n\nA command with a slash, such as `/prices`, has the same rules: the signature, three seconds, and then the `response_url`.'),
      `import sqlite3

class Clock:
    now = 0.0

clock, chairs = Clock(), []
db = sqlite3.connect(":memory:", autocommit=True)
db.execute("CREATE TABLE work (question TEXT PRIMARY KEY, choice TEXT, who TEXT, done INTEGER DEFAULT 0)")

def order_from_supplier():
    clock.now += 20                                         # the page of the supplier is slow
    chairs.append(20)

def work_first(press):
    order_from_supplier()

def write_it_down(press):
    clock.now += 0.01
    db.execute("INSERT OR IGNORE INTO work (question, choice, who) VALUES (?, ?, ?)", press)     # one question, one answer

def huda_presses(door):
    """Slack waits for three seconds for a 200. Then the person sees a warning. And what does a person do then?"""
    for _ in range(3):
        start = clock.now
        door(("Q-7", "order", "U-HUDA"))
        if clock.now - start <= 3:
            return print(f"  a press: fine, after {clock.now - start:.2f} s")
        print("  a press: a warning after 3 s, so Huda presses again")

print("the work first:")
huda_presses(work_first)
print("  chairs ordered:", sum(chairs))

chairs.clear()
print("write it down first:")
huda_presses(write_it_down)
huda_presses(write_it_down)                                 # two fast fingers
for question, choice, who in db.execute("SELECT question, choice, who FROM work WHERE NOT done").fetchall():      # the worker of week 35
    if choice == "order":
        order_from_supplier()
    db.execute("UPDATE work SET done = 1 WHERE question = ?", (question,))
print("  chairs ordered:", sum(chairs))`,
      B('زر «أعد المبلغ» كان يتصل بالبنك مباشرة، والبنك يرد بعد خمس ثوانٍ في أيام الزحام. في يوم واحد أُعيد المبلغ مرتين إلى 31 زبوناً، وكل موظف رأى تحذيراً فضغط ثانية.', 'The button “pay back” called the bank directly, and on busy days the bank answers after five seconds. In one day 31 customers got their money back twice. Each time somebody had seen a warning, and pressed again.'), { run: 1 }),
    L(B('سطر واحد يتغيّر، لا أربعون سطراً', 'One line that changes, and not forty'),
      B('بعد القرار **غيّر الرسالة نفسها**: ماذا تقرر، ومن قرر، ومتى. والأزرار تختفي. فمن فتح القناة بعد ساعة رأى الحال، لا قصة عليه أن يجمعها.\n\n**والزر في قناة ملك كل من فيها.** ضغط سامي فسمع كلمة لا يراها غيره. افحص `user.id` لا الاسم، لأن كل إنسان يغيّر اسمه متى شاء.\n\n**ورقم الرسالة `ts` نص.** شكله رقم، وهو معرّف. من حوّله إلى رقم فقد صفرين من آخره، ثم سمع `message_not_found`. إنها قاعدة أمس مرة أخرى: هل يجمعها أحد؟\n\n**وأخبار الليلة كلها رسالة واحدة:** سطر يقول كم، وكم منها يحتاج إلى إنسان، والتفاصيل في **خيط** تحتها. أعط `thread_ts` رقم الرسالة الأولى، لا رقم رد من الردود.\n\nوالسؤال قبل كل رسالة: ماذا سيفعل من يقرؤها؟ إن لم يكن هناك فعل، فمكانها السجل أو الخيط. القناة التي تكتب فيها الآلة أربعين سطراً كل ليلة لا يقرؤها أحد بعد أسبوع، ومعها السطر الواحد المهم.',
        'After the decision, **change the message itself**: what was decided, by whom, and when. The buttons go away. Whoever opens the channel an hour later sees how things are, and not a story that they have to put together.\n\n**A button in a channel belongs to everybody in it.** Sami pressed, and got a word that nobody else can see. Check `user.id` and not the name, as people can change their name whenever they like.\n\n**The number of a message, `ts`, is a text.** It looks like a number, and it is an id. Whoever turned it into a number lost two zeros at its end, and then heard `message_not_found`. It is the rule of yesterday again: does anybody add them up?\n\n**All the news of a night is one message:** a line that says how many, and how many of them need a person, and the details in a **thread** below it. Give `thread_ts` the number of the first message, and not the number of an answer.\n\nThe question before each message: what will the reader do? If there is nothing to do, it belongs in the log, or in the thread. When a machine writes forty lines into a channel each night, nobody reads it after a week, and the one line that matters is lost with the rest.'),
      `OWNERS = {"U-HUDA": "Huda"}                                 # by the id: a name can be changed by anybody

class Channel:
    """A channel, and how many lines stand in it in the morning."""
    def __init__(self):
        self.messages, self.lines = {}, 0

    def say(self, text, under=None):
        number = f"1798765432.{len(self.messages) + 1:04}00"
        self.messages[number] = {"text": text, "buttons": not under, "under": under}
        self.lines += under is None                         # an answer in a thread is not a line of the channel
        return number

    def change(self, number, text):
        if number not in self.messages:
            raise LookupError(f"message_not_found: {number}")
        self.messages[number] |= {"text": text, "buttons": False}

channel = Channel()
number = channel.say("*Chair*: 3 left. Order 20 from the supplier?")

def pressed(who, at):
    if who not in OWNERS:
        return f"(only {who} sees this) Only the owners can decide it."
    if not channel.messages[number]["buttons"]:
        return "(too late: it was decided before)"
    channel.change(number, f"*Chair*: 20 ordered. {OWNERS[who]}, {at}")
    return channel.messages[number]["text"]

for who, at in (("U-SAMI", "10:41"), ("U-HUDA", "10:42"), ("U-HUDA", "10:42")):
    print(f"{who}: {pressed(who, at)}")

# ----- the number of a message is a text -----
try:
    channel.change(str(float(number)), "…")
except LookupError as error:
    print("\\nLookupError:", error, "- and we had", number)

# ----- forty prices have changed tonight -----
each, one = Channel(), Channel()
for product in range(40):
    each.say(f"P-{product}: a new price")
top = one.say("Tonight: 40 new prices, 2 need you")
for page in range(4):
    one.say("10 of the prices: …", under=top)
print(f"\\nin the morning: {each.lines} lines, or {one.lines} line and its thread")`,
      B('قناة التنبيهات كانت تستقبل 300 رسالة في اليوم، فكتمها كل الفريق. ثم جاءت الرسالة 301: «القرص امتلأ». قرأها أول شخص يوم الأحد.', 'The channel for alerts got 300 messages a day, so the whole team had muted it. Then came number 301: “the disk is full”. The first person read it on Sunday.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول أضف `"C-NEW": "missing_scope"` إلى `TROUBLE`.', 'In the first example add `"C-NEW": "missing_scope"` to `TROUBLE`.', 'البرنامج الحذر يقول `Refused: missing_scope`. الحل عند إنسان: يضيف الحق في صفحة التطبيق، ثم يثبّت التطبيق من جديد، فيعمل الرمز بالحق الجديد.', 'The careful program says `Refused: missing_scope`. The cure needs a person: add the right on the page of the app, and install the app again. Then the token has the new right.'),
    P('في المثال الثاني اطبع `channel_shows({"text": safe("<https://shop.example/101|P-101>: now 239")})`.', 'In the second example print `channel_shows({"text": safe("<https://shop.example/101|P-101>: now 239")})`.', 'رابطك أنت صار نصاً ميتاً: `<https://shop.example/101|P-101>`. `safe` لكلام غيرك وحده، قبل أن تضعه في رسالتك.', 'Your own link is a dead text now: `<https://shop.example/101|P-101>`. `safe` is for the words of others only, before you put them into your message.'),
    P('في المثال الثالث احسب `headers` بسر آخر: `signature(b"the secret of my other app", …)`.', 'In the third example make the `headers` with another secret: `signature(b"the secret of my other app", …)`.', 'كل شيء `False`. هذا ما تراه في أول يوم: كل ضغطة تجد `401`. افحص أولاً من أي تطبيق نُسخ السر.', 'Everything is `False`. This is what you see on the first day: each press gets a `401`. Check first from which app the secret was copied.'),
    P('في المثال الرابع احذف `PRIMARY KEY` من الجدول.', 'In the fourth example remove `PRIMARY KEY` from the table.', '40 كرسياً. الضغطتان وصلتا، والقاعدة قبلت الاثنتين. الذي كان يمنع هو القيد، لا الكود.', '40 chairs. Both presses arrived, and the database took both. It was the constraint that had stopped the second one, and not the code.'),
    P('في المثال الخامس أضف `"U-SAMI": "Sami"` إلى `OWNERS`، واجعل سامي يضغط بعد هدى.', 'In the fifth example add `"U-SAMI": "Sami"` to `OWNERS`, and let Sami press after Huda.', 'له الحق الآن، وسمع `too late`. من قرر أولاً اسمه في الرسالة. ولو اختلفا، فهما يتكلمان، ولا يقرر البرنامج بينهما.', 'Sami may decide now, and heard `too late`. The name of the person who decided first stands in the message. If the two do not agree, they talk, and the program does not choose between them.'),
    P('نفّذ `uv add "fastapi[standard]"`، ثم شغّل `python try_slack.py`.', 'Run `uv add "fastapi[standard]"`, and then `python try_slack.py`.', 'أربع ضغطات: سامي سمع كلمة خاصة، والطلب الذي تغيّر في الطريق وجد `401`، وضغطة هدى حُسبت، وضغطتها الثانية لم تغيّر شيئاً. والاسم `<!channel>` ظهر نصاً ولم ينادِ أحداً.', 'Four presses: Sami got a private word, the request that was changed on the way got a `401`, the press of Huda counts, and the second one of Huda changed nothing. The name with `<!channel>` is shown as a text, and has called nobody.')
  ],
  drills: [
    D(B('اكتب `meaning(status, told, wait)`: ‏`status` رقم الجواب، و`told` ما فيه (قاموس، أو `None` إن لم يكن JSON)، و`wait` هو `Retry-After` نصاً أو `None`. أعد زوجاً: `("done", ts)`، أو `("later", ثوانٍ)`، أو `("unknown", السبب)`، أو `("refused", السبب)`. ‏`429` أو `ratelimited` أو `service_unavailable` تعني لاحقاً، و30 ثانية إن لم يقل كم. و`internal_error` و`fatal_error` وكل ما هو 500 فأكثر غير معروف. والسبب `"?"` إن لم يوجد.', 'Write `meaning(status, told, wait)`: `status` is the number of the answer, `told` is what it says (a dictionary, or `None` if it is not JSON), and `wait` is `Retry-After` as a text, or `None`. Return a pair: `("done", ts)`, `("later", seconds)`, `("unknown", reason)` or `("refused", reason)`. A `429`, `ratelimited` or `service_unavailable` is later, with 30 seconds if it does not say how long. `internal_error`, `fatal_error`, and all that is 500 or more, is unknown. The reason is `"?"` if there is none.'),
      `def meaning(status, told, wait):
    if status == 200:
        return ("done", told["ts"])
    return ("refused", told["error"])`,
      { test: `assert meaning(200, {"ok": True, "ts": "1.000100"}, None) == ("done", "1.000100")
assert meaning(200, {"ok": False, "error": "not_in_channel"}, None) == ("refused", "not_in_channel")
assert meaning(429, {"ok": False, "error": "ratelimited"}, "12") == ("later", 12)
assert meaning(429, None, None) == ("later", 30), "a 429 without a word"
assert meaning(200, {"ok": False, "error": "ratelimited"}, None) == ("later", 30)
assert meaning(200, {"ok": False, "error": "service_unavailable"}, None) == ("later", 30)
assert meaning(200, {"ok": False, "error": "internal_error"}, None) == ("unknown", "internal_error"), "a part of it may have been done"
assert meaning(503, None, None) == ("unknown", "?")
assert meaning(500, {"ok": False, "error": "fatal_error"}, None) == ("unknown", "fatal_error")
assert meaning(404, None, None) == ("refused", "?")` },
      [B('اجعل `told = told or {}` أولاً، ثم اسأل عن `ok`.', 'Make `told = told or {}` first, and then ask for `ok`.'), B('الترتيب: نعم، ثم لاحقاً، ثم غير معروف، ثم مرفوض لكل ما بقي.', 'The order: yes, then later, then unknown, and then refused for all the rest.')],
      `def meaning(status, told, wait):
    told = told or {}
    error = told.get("error", "?")
    if told.get("ok"):
        return ("done", told["ts"])
    if status == 429 or error in ("ratelimited", "service_unavailable"):
        return ("later", int(wait or 30))
    if status >= 500 or error in ("internal_error", "fatal_error"):
        return ("unknown", error)
    return ("refused", error)`),
    D(B('اكتب `fit(text, limit)`: تجعل كلاماً غريباً آمناً لـ Slack، وطوله `limit` حرفاً على الأكثر **بعد** التغيير. إن كان أطول فاقطعه واجعل آخره `…`، ولا تقطع أبداً في وسط `&amp;`.', 'Write `fit(text, limit)`: it makes words of others safe for Slack, and at most `limit` characters long **after** the change. If it is longer, cut it, and let it end with `…`. Never cut in the middle of an `&amp;`.'),
      `def fit(text, limit):
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return text[:limit]`,
      { test: `assert fit("Chair & desk", 50) == "Chair &amp; desk"
assert fit("<!channel>", 50) == "&lt;!channel&gt;"
assert fit("abcdef", 6) == "abcdef" and fit("abcdefg", 6) == "abcde…"
assert fit("ab&cd", 7) == "ab…", fit("ab&cd", 7)
assert fit("ab&cd", 8) == "ab&amp;…" and fit("ab&cd", 9) == "ab&amp;cd"
for limit in range(1, 40):
    short = fit("a<b>&c" * 20, limit)
    assert len(short) <= limit and short.endswith("…"), (limit, short)
    rest = short.replace("&amp;", "").replace("&lt;", "").replace("&gt;", "")
    assert "&" not in rest and "<" not in rest, (limit, short)` },
      [B('حوّل الحروف حرفاً حرفاً إلى قائمة قطع، فلا تنقسم قطعة.', 'Turn the letters into a list of pieces, one by one, so that no piece can be cut.'), B('إن كان المجموع أطول من الحد، فاحذف قطعاً من الآخر حتى يبقى مكان للحرف `…`.', 'If all of it is longer than the limit, take pieces away from the end until there is room for the `…`.')],
      `def fit(text, limit):
    pieces = [{"&": "&amp;", "<": "&lt;", ">": "&gt;"}.get(letter, letter) for letter in text]
    if sum(map(len, pieces)) <= limit:
        return "".join(pieces)
    while sum(map(len, pieces)) > limit - 1:
        pieces.pop()
    return "".join(pieces) + "…"`),
    D(B('تغيّر السر في صفحة التطبيق، ولا تريد أن تضيع ضغطة في أثناء ذلك. اكتب `which(secrets, sent, body, signature, now)`: تعيد اسم السر الذي وقّع هذا الطلب، أو `None`. ‏`secrets` قاموس من الاسم إلى السر (بايتات)، و`sent` و`signature` نصان كما جاءا في العناوين، و`body` بايتات. وما مرّ عليه أكثر من 300 ثانية، أو وقته ليس رقماً من خانة إلى 12 خانة، فلا أحد وقّعه.', 'You change the secret on the page of the app, and no press should be lost meanwhile. Write `which(secrets, sent, body, signature, now)`: it returns the name of the secret that has signed this request, or `None`. `secrets` is a dictionary from a name to a secret (bytes), `sent` and `signature` are texts as they came in the headers, and `body` is bytes. If it is older than 300 seconds, or its time is not a number of 1 to 12 digits, then nobody has signed it.'),
      `import hashlib
import hmac

def which(secrets, sent, body, signature, now):
    for name, secret in secrets.items():
        ours = hmac.new(secret, body, hashlib.sha256).hexdigest()
        if ours == signature:
            return name`,
      { test: `import hashlib as _h, hmac as _m
_sign = lambda secret, sent, body: "v0=" + _m.new(secret, b"v0:" + sent.encode() + b":" + body, _h.sha256).hexdigest()
both, body = {"old": b"one", "new": b"two"}, b"payload=%7B%22a%22%3A1%7D"
assert which(both, "1000", body, _sign(b"two", "1000", body), 1003) == "new"
assert which(both, "1000", body, _sign(b"one", "1000", body), 1300) == "old", "300 seconds are still good"
assert which(both, "1000", body, _sign(b"one", "1000", body), 1301) is None, "too old"
assert which(both, "1000", body + b"x", _sign(b"one", "1000", body), 1000) is None
assert which(both, "1001", body, _sign(b"one", "1000", body), 1001) is None, "the time is signed, too"
assert which({"new": b"two"}, "1000", body, _sign(b"one", "1000", body), 1000) is None
for strange in ("", "-5", "1e3", "soon", "9" * 5000):
    assert which(both, strange, body, _sign(b"one", strange, body), 1000) is None, strange[:9]
assert which(both, "1000", body, "é", 1000) is None, "a signature with a strange letter"` },
      [B('يوقَّع `b"v0:" + sent.encode() + b":" + body`، وأمام النتيجة `v0=`.', 'What is signed is `b"v0:" + sent.encode() + b":" + body`, and `v0=` stands in front of the result.'), B('`hmac.compare_digest` تريد بايتات إن كان في النص حرف غريب: استعمل `.encode()` للاثنين.', '`hmac.compare_digest` wants bytes if there may be a strange letter in the text: use `.encode()` for both.')],
      `import hashlib
import hmac
import re

def which(secrets, sent, body, signature, now):
    if not re.fullmatch("[0-9]{1,12}", sent) or abs(now - int(sent)) > 300:
        return None
    for name, secret in secrets.items():
        ours = "v0=" + hmac.new(secret, b"v0:" + sent.encode() + b":" + body, hashlib.sha256).hexdigest()
        if hmac.compare_digest(ours.encode(), signature.encode()):
            return name
    return None`),
    D(B('اكتب `decide(presses, owners)`: ‏`presses` قائمة `(who, choice, about)` بترتيب وصولها، و`owners` قاموس من المعرّف إلى الاسم. أول ضغطة من مالك عن سؤال تقرره. أعد زوجاً: قاموس القرارات `{about: (choice, who)}`، وقائمة كلمات خاصة `(who, text)`: لغير المالك `"Only the owners can decide this."`، ولمن تأخر `"Decided before: order (Huda)"`. ومن أعاد ضغطته **نفسها** لا يسمع شيئاً.', 'Write `decide(presses, owners)`: `presses` is a list of `(who, choice, about)` in the order in which they came, and `owners` is a dictionary from an id to a name. The first press of an owner about a question decides it. Return a pair: a dictionary of the decisions `{about: (choice, who)}`, and a list of private words `(who, text)`: for somebody who is not an owner `"Only the owners can decide this."`, and for somebody who is late `"Decided before: order (Huda)"`. Whoever sends the **same** press again hears nothing.'),
      `def decide(presses, owners):
    decisions = {}
    for who, choice, about in presses:
        decisions[about] = (choice, who)
    return decisions, []`,
      { test: `owners = {"U1": "Huda", "U2": "Omar"}
presses = [("U9", "order", "Q-7"), ("U1", "order", "Q-7"), ("U1", "order", "Q-7"), ("U2", "no", "Q-7"), ("U2", "no", "Q-8"), ("U1", "no", "Q-7")]
decisions, words = decide(presses, owners)
assert decisions == {"Q-7": ("order", "U1"), "Q-8": ("no", "U2")}, decisions
assert words == [("U9", "Only the owners can decide this."), ("U2", "Decided before: order (Huda)"), ("U1", "Decided before: order (Huda)")], words
assert decide([], owners) == ({}, [])
late = decide([("U1", "no", "Q-1"), ("U9", "no", "Q-1")], owners)
assert late == ({"Q-1": ("no", "U1")}, [("U9", "Only the owners can decide this.")]), late` },
      [B('أولاً: هل هو مالك؟ ثم: هل تقرر السؤال من قبل؟', 'First: is it an owner? Then: was the question decided before?'), B('الضغطة نفسها مرة أخرى: `decisions[about] == (choice, who)`.', 'The same press again: `decisions[about] == (choice, who)`.')],
      `def decide(presses, owners):
    decisions, words = {}, []
    for who, choice, about in presses:
        if who not in owners:
            words.append((who, "Only the owners can decide this."))
        elif about not in decisions:
            decisions[about] = (choice, who)
        elif decisions[about] != (choice, who):
            before, first = decisions[about]
            words.append((who, f"Decided before: {before} ({owners[first]})"))
    return decisions, words`),
    D(B('اكتب `pages(title, lines, limit=3000)`: الرسالة الأولى ثم ردود الخيط. الأولى `"title: 40"`، أي العنوان وعدد الأسطر. وبعدها الأسطر في صفحات، بينها `"\\n"`، وكل صفحة `limit` حرفاً على الأكثر، ولا ينقسم سطر. والسطر الأطول من الحد وحده في صفحة، مقطوعاً عند الحد. وبلا أسطر أعد قائمة فارغة: لا خبر، لا رسالة.', 'Write `pages(title, lines, limit=3000)`: the first message, and then the answers of its thread. The first one is `"title: 40"`, the title and the number of the lines. Then come the lines in pages, with a `"\\n"` between them. A page has at most `limit` characters, and no line is split. A line that is longer than the limit has a page for itself, cut at the limit. Without any lines return an empty list: no news, no message.'),
      `def pages(title, lines, limit=3000):
    return [f"{title}: {len(lines)}", "\\n".join(lines)]`,
      { test: `assert pages("New prices", ["a", "b"]) == ["New prices: 2", "a\\nb"]
assert pages("New prices", []) == [], "no news, no message"
assert pages("N", ["aaaa", "bbbb", "cc"], 9) == ["N: 3", "aaaa\\nbbbb", "cc"], pages("N", ["aaaa", "bbbb", "cc"], 9)
assert pages("N", ["aaaa", "bbbb", "cc"], 8) == ["N: 3", "aaaa", "bbbb\\ncc"], pages("N", ["aaaa", "bbbb", "cc"], 8)
assert pages("N", ["x", "y" * 12, "z"], 5) == ["N: 3", "x", "yyyyy", "z"]
many = [f"P-{n}: {n * 7} SAR" for n in range(900)]
top, *rest = pages("Tonight", many)
assert top == "Tonight: 900" and "\\n".join(rest).split("\\n") == many and max(map(len, rest)) <= 3000
assert len(rest) == 5, len(rest)` },
      [B('احمل صفحة مفتوحة. إن كان طولها مع `"\\n"` والسطر الجديد أكبر من الحد، فابدأ صفحة جديدة.', 'Keep one open page. If its length with the `"\\n"` and the new line is over the limit, begin a new page.'), B('اقطع السطر أولاً: `line = line[:limit]`. بعدها لا توجد حالة خاصة.', 'Cut the line first: `line = line[:limit]`. Then there is no special case any more.')],
      `def pages(title, lines, limit=3000):
    if not lines:
        return []
    found = []
    for line in lines:
        line = line[:limit]
        if found and len(found[-1]) + 1 + len(line) <= limit:
            found[-1] += "\\n" + line
        else:
            found.append(line)
    return [f"{title}: {len(lines)}", *found]`)
  ],
  code: [
    C(B('`slackline.py`: ما نحتاج إليه من Slack (يحتاج إلى `outside.py` من أمس)', '`slackline.py`: what we need from Slack (it needs `outside.py` of yesterday)'), `"""slackline.py: what we need from Slack, and no more. It talks to Slack, or to play_slack.py."""
import hashlib
import hmac
import json
import re
from collections.abc import Mapping
from urllib.parse import parse_qs

import httpx

from outside import Later, Refused, ask, perhaps, told

HOME = "https://slack.com/api/"
AGAIN = {"ratelimited", "rate_limited", "service_unavailable", "request_timeout"}            # nothing was done
PERHAPS = {"fatal_error", "internal_error"}                                                  # “some aspect of the operation” may have been done


def slack(token: str, transport: httpx.BaseTransport | None = None) -> httpx.Client:
    """The line to Slack, or to the play, if that is the transport."""
    def sign(request: httpx.Request) -> httpx.Request:
        request.headers["Authorization"] = f"Bearer {token}"
        return request
    return httpx.Client(base_url=HOME, auth=sign, timeout=15, transport=transport)


def safe(text: str) -> str:
    """Words of other people, inside a message of ours. Only these three signs have a meaning for Slack."""
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


class Slack:
    def __init__(self, line: httpx.Client) -> None:
        self.line = line

    def _ask(self, method: str, harmless: bool = True, **body) -> dict:
        answer = ask(self.line, "POST", method, harmless, json={name: value for name, value in body.items() if value})
        says = told(answer)
        if says.get("ok"):                                                                   # 200 is not a yes. This is the yes
            return says
        error = says.get("error", f"a strange answer ({answer.status_code})")
        if answer.status_code == 429 or error in AGAIN:
            raise Later(f"{method}: {error}", float(answer.headers.get("Retry-After", 30)))
        if error in PERHAPS:
            raise perhaps(f"{method}: {error}", harmless)
        raise Refused(f"{method}: {error}")

    def who(self) -> str:
        """Who are we? It changes nothing, so it is good for a check."""
        return self._ask("auth.test")["user"]

    def say(self, channel: str, text: str, buttons: dict[str, str] | None = None, about: str = "", under: str = "") -> str:
        """A new message. Returns its number, which is a text. buttons: {"yes": "Order", "no": "Not now"}, and \`about\` comes back with the press."""
        return self._ask("chat.postMessage", harmless=False, channel=channel, thread_ts=under, **looks(text, buttons, about))["ts"]

    def change(self, channel: str, number: str, text: str, buttons: dict[str, str] | None = None, about: str = "") -> None:
        self._ask("chat.update", channel=channel, ts=number, **looks(text, buttons, about))

    def whisper(self, answer: str, text: str) -> None:
        """Only the person who pressed can see it. \`answer\` is the address that came with the press: good five times, and for 30 minutes."""
        ask(self.line, "POST", answer, auth=None, json={"text": text, "replace_original": False})         # no token for an address from a message


def looks(text: str, buttons: dict[str, str] | None, about: str) -> dict:
    """\`text\` is always there: it is all that a phone shows in a notice, and all that a screen reader reads."""
    if not buttons:
        return {"text": text}                                                                # in a change, the old buttons go away
    row = [{"type": "button", "action_id": choice, "value": about, "text": {"type": "plain_text", "text": label}} for choice, label in buttons.items()]
    return {"text": text, "blocks": [{"type": "section", "text": {"type": "mrkdwn", "text": text}}, {"type": "actions", "elements": row}]}


def signed(secret: str, headers: Mapping[str, str], body: bytes, now: float) -> bool:
    """Did Slack send this, and a moment ago? \`body\` is what came, byte for byte, and not what we have read and written again."""
    sent = headers.get("X-Slack-Request-Timestamp", "")
    if not re.fullmatch(r"[0-9]{1,12}", sent) or abs(now - int(sent)) > 300:
        return False
    ours = hmac.new(secret.encode(), f"v0:{sent}:".encode() + body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(f"v0={ours}".encode(), headers.get("X-Slack-Signature", "").encode())


def pressed(body: bytes) -> dict[str, str] | None:
    """Who pressed what. None: Slack tells us of something else. Ask \`signed\` first."""
    told = json.loads(parse_qs(body.decode()).get("payload", ["{}"])[0])
    if told.get("type") != "block_actions" or "message_ts" not in told["container"]:
        return None
    button = told["actions"][0]
    return {"who": told["user"]["id"], "choice": button["action_id"], "about": button.get("value", ""),
            "channel": told["container"]["channel_id"], "message": told["container"]["message_ts"], "answer": told["response_url"]}`, { show: 1 }),
    C(B('`hear_slack.py`: الباب الذي يدق عليه Slack', '`hear_slack.py`: the door at which Slack rings'), `"""hear_slack.py: the door at which Slack rings. It looks who it is, writes the press down, and says 200. The work comes later."""
import time
from collections.abc import Callable
from typing import Annotated

from fastapi import Depends, FastAPI, Request, Response

from slackline import pressed, signed


async def raw(request: Request) -> bytes:
    """The body as it came. We sign these bytes, so nothing may read them as a form first."""
    return await request.body()


def door(secret: str, keep: Callable[[dict[str, str]], None]) -> FastAPI:
    """\`keep\` writes one press into the database. It must be quick: Slack waits for three seconds."""
    app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)

    @app.post("/slack/pressed")
    def slack(request: Request, body: Annotated[bytes, Depends(raw)]) -> Response:
        if not signed(secret, request.headers, body, time.time()):
            return Response(status_code=401)
        if press := pressed(body):
            keep(press)
        return Response()

    return app`, { show: 1 }),
    C(B('`play_slack.py`: ‏Slack للتدريب، بلا حساب', '`play_slack.py`: a practice Slack, with no account'), `"""play_slack.py: a Slack on your own computer, with channels, messages and buttons. It has the habits of the real one. No account, and no internet."""
import hashlib
import hmac
import json
import re
import time
from collections.abc import Callable
from email.utils import formatdate
from urllib.parse import urlencode

import httpx


def reads(text: str) -> str:
    """What people see when a message has this text."""
    text = re.sub(r"<!(channel|here|everyone)>", r"@\\1 (and everybody is called)", text)
    text = re.sub(r"<(https?://[^|>]+)\\|([^>]*)>", r"[\\2]", text)                 # a link: nobody sees where it goes
    return text.replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")


class PlaySlack:
    def __init__(self, channels: dict[str, bool], token: str = "xoxb-play", secret: str = "play-secret",
                 a_second: int = 1, clock: Callable[[], float] = time.time) -> None:
        """channels: the id of each channel, and whether our app was invited."""
        self.channels, self.token, self.secret, self.a_second, self.clock = channels, token, secret, a_second, clock
        self.messages: list[dict] = []
        self.private: list[str] = []                                              # what only the person who pressed can see
        self.doors: dict[str, dict] = {}                                          # response_url, and the message that it belongs to

    def __call__(self, request: httpx.Request) -> httpx.Response:
        answer = self.does(request)
        answer.headers["Date"] = formatdate(self.clock(), usegmt=True)            # each answer of a server brings its time with it
        return answer

    def does(self, request: httpx.Request) -> httpx.Response:
        body, now = json.loads(request.content or b"{}"), self.clock()
        if str(request.url) in self.doors:
            assert "Authorization" not in request.headers, "a token went to an address from a message"
            return self.answered(self.doors[str(request.url)], body, now)
        if request.headers.get("Authorization") != f"Bearer {self.token}":
            return self.no("invalid_auth")
        method = request.url.path.rsplit("/", 1)[1]
        if method == "auth.test":
            return httpx.Response(200, json={"ok": True, "team": "Play", "user": "price_assistant", "user_id": "U-APP", "bot_id": "B-APP"})
        if body.get("channel") not in self.channels:
            return self.no("channel_not_found")
        if not self.channels[body["channel"]]:
            return self.no("not_in_channel")
        if not body.get("text") and not body.get("blocks"):
            return self.no("no_text")
        if not self.allowed(body.get("blocks", [])):
            return self.no("invalid_blocks")
        if method == "chat.update":
            old = next((one for one in self.messages if (one["channel"], one["ts"]) == (body["channel"], body.get("ts"))), None)
            if old is None:
                return self.no("message_not_found")
            old |= {"text": body.get("text", ""), "blocks": body.get("blocks", [])}
            return httpx.Response(200, json={"ok": True, "channel": body["channel"], "ts": old["ts"], "text": old["text"]})
        if sum(one["channel"] == body["channel"] and now - one["at"] < 1 for one in self.messages) >= self.a_second:
            return httpx.Response(429, headers={"Retry-After": "1"}, json={"ok": False, "error": "ratelimited"})
        message = {"channel": body["channel"], "ts": f"{int(now)}.{len(self.messages) + 1:04}00", "at": now, "text": body.get("text", ""),
                   "blocks": body.get("blocks", []), "under": body.get("thread_ts", "")}
        self.messages.append(message)
        return httpx.Response(200, json={"ok": True, "channel": message["channel"], "ts": message["ts"], "message": {"type": "message", "text": message["text"], "ts": message["ts"]}})

    def allowed(self, blocks: list[dict]) -> bool:
        for block in blocks:
            buttons = block.get("elements", []) if block["type"] == "actions" else []
            if len(block.get("text", {}).get("text", "-")) not in range(1, 3001) or any(len(one["text"]["text"]) > 75 or len(one.get("value", "")) > 2000 for one in buttons):
                return False
            if len({one["action_id"] for one in buttons}) < len(buttons):
                return False
        return len(blocks) <= 50

    def answered(self, door: dict, body: dict, now: float) -> httpx.Response:
        """response_url: five times, within 30 minutes, and without a token."""
        if door["left"] == 0 or now - door["at"] > 1800:
            return httpx.Response(404, text="used_url" if door["left"] == 0 else "expired_url")
        door["left"] -= 1
        if str(body.get("replace_original", "")).lower() == "true":
            door["message"] |= {"text": body.get("text", ""), "blocks": body.get("blocks", [])}
        else:
            self.private.append(body.get("text", ""))
        return httpx.Response(200, text="ok")

    def press(self, ts: str, choice: str, who: str = "U-HUDA") -> tuple[dict[str, str], bytes]:
        """Somebody presses a button. Here is what Slack sends to our address: the headers, and the body."""
        message = next(one for one in self.messages if one["ts"] == ts)
        button = next((one for block in message["blocks"] for one in block.get("elements", []) if one["action_id"] == choice), None)
        if button is None:
            raise LookupError(f"there is no button {choice!r} on this message")
        url, now = f"https://hooks.slack.com/actions/T-PLAY/{len(self.doors) + 1}/play", self.clock()
        self.doors[url] = {"message": message, "left": 5, "at": now}
        told = {"type": "block_actions", "user": {"id": who, "username": who[2:].lower(), "team_id": "T-PLAY"}, "team": {"id": "T-PLAY", "domain": "play"}, "api_app_id": "A-PLAY",
                "container": {"type": "message", "message_ts": ts, "channel_id": message["channel"], "is_ephemeral": False},
                "channel": {"id": message["channel"], "name": "play"}, "message": {"type": "message", "text": message["text"], "ts": ts},
                "response_url": url, "actions": [{"type": "button", "action_id": choice, "block_id": "b1", "value": button.get("value", ""), "action_ts": f"{now:.6f}"}]}
        body = urlencode({"payload": json.dumps(told)}).encode()
        return self.sign(body), body

    def sign(self, body: bytes) -> dict[str, str]:
        sent = str(int(self.clock()))
        signature = hmac.new(self.secret.encode(), f"v0:{sent}:".encode() + body, hashlib.sha256).hexdigest()
        return {"Content-Type": "application/x-www-form-urlencoded", "X-Slack-Request-Timestamp": sent, "X-Slack-Signature": f"v0={signature}"}

    def no(self, error: str) -> httpx.Response:
        return httpx.Response(200, json={"ok": False, "error": error})            # yes: 200`, { show: 1 }),
    C(B('`try_slack.py`: سؤال وأربع ضغطات', '`try_slack.py`: a question, and four presses'), `"""try_slack.py: a question with two buttons, and a person who presses. With no account:   python try_slack.py
Your own Slack:   put the token into the environment as SLACK_TOKEN, invite the app into a channel, then   python try_slack.py <the id of the channel>"""
import os
import sqlite3
import sys
import time

import httpx
from fastapi.testclient import TestClient

from hear_slack import door
from outside import Outside
from play_slack import PlaySlack, reads
from slackline import Slack, safe, slack

if sys.argv[1:]:
    try:
        real = Slack(slack(os.environ["SLACK_TOKEN"]))
        print("we are", real.who())
        number = real.say(sys.argv[1], "Hello from my own program")
        time.sleep(3)
        real.change(sys.argv[1], number, "Hello from my own program. This message has changed.")
    except Outside as error:
        print(f"{type(error).__name__}: {error}")
    raise SystemExit

OWNERS = {"U-HUDA": "Huda"}
play = PlaySlack({"C-STOCK": True})
ours = Slack(slack("xoxb-play", httpx.MockTransport(play)))
db = sqlite3.connect(":memory:", check_same_thread=False, autocommit=True)
db.execute("CREATE TABLE work (about TEXT PRIMARY KEY, choice TEXT, who TEXT)")


def keep(press: dict[str, str]) -> None:
    """One question has one answer: the first one counts."""
    if press["who"] not in OWNERS:
        return ours.whisper(press["answer"], "Only the owners can decide this.")
    db.execute("INSERT OR IGNORE INTO work VALUES (:about, :choice, :who)", {name: press[name] for name in ("about", "choice", "who")})


slack_rings = TestClient(door(play.secret, keep))
name = safe("Chair <!channel> -50%")                                       # the name comes from the page of another shop
number = ours.say("C-STOCK", f"*{name}*: 3 left. Order 20 from the supplier?", {"order": "Order 20", "no": "Not now"}, about="Q-7")
print("the channel:", reads(play.messages[0]["text"]), [one["text"]["text"] for one in play.messages[0]["blocks"][1]["elements"]])

for who, choice, change in (("U-SAMI", "order", b""), ("U-HUDA", "order", b"x"), ("U-HUDA", "order", b""), ("U-HUDA", "no", b"")):
    headers, body = play.press(number, choice, who)
    answer = slack_rings.post("/slack/pressed", headers=headers, content=body + change)
    print(f"{who} presses {choice:5} -> {answer.status_code}", "(somebody has changed it on the way)" if change else "", play.private[-1:] if who == "U-SAMI" else "")

for about, choice, who in db.execute("SELECT * FROM work").fetchall():     # a worker would do this, with time
    ours.change("C-STOCK", number, f"*{name}*: {'20 ordered' if choice == 'order' else 'not now'}. {OWNERS[who]}, {time.strftime('%H:%M')}")
print("the channel:", reads(play.messages[0]["text"]), "buttons:", len(play.messages[0]["blocks"]))`, { show: 1 }),
    C(B('`manifest.json`: حقوق التطبيق. ألصقه في صفحة التطبيقات عند From a manifest', '`manifest.json`: the rights of the app. Paste it on the page of your apps, at “From a manifest”'), `{
  "display_information": { "name": "Price assistant", "description": "Asks before it changes anything" },
  "features": { "bot_user": { "display_name": "Price assistant" } },
  "oauth_config": { "scopes": { "bot": ["chat:write"] } },
  "settings": {
    "interactivity": { "is_enabled": true, "request_url": "https://desk.example/slack/pressed" }
  }
}`, { show: 1, lang: 'json' })
  ],
  words: [
    W('bot token', 'رمز دخول لتطبيقك، لا لإنسان', 'the pass of your app, and not of a person', 'The bot token begins with xoxb and never goes into Git.'),
    W('app manifest', 'ملف فيه اسم التطبيق وحقوقه وعناوينه', 'a file with the name, the rights and the addresses of an app', 'The app manifest asks for one right only.'),
    W('signing secret', 'سر توقّع به الخدمة ما ترسله إليك', 'the secret with which a service signs what it sends you', 'We check each request with the signing secret.'),
    W('replay attack', 'إعادة إرسال طلب قديم صحيح التوقيع', 'to send an old request again, with a signature that is good', 'A time limit of five minutes stops a replay attack.'),
    W('fallback text', 'نص يظهر حيث لا تظهر الأزرار والأقسام', 'the text for places that cannot show buttons and sections', 'The phone shows the fallback text.'),
    W('Socket Mode', 'البرنامج يفتح الخط إلى Slack من الداخل', 'the program opens the line to Slack from the inside', 'With Socket Mode we need no public address.')
  ],
  read: [
    R('Slack: Verifying requests from Slack', 'https://docs.slack.dev/authentication/verifying-requests-from-slack/', 'اقرأ الخطوات، وقارنها بالدالة `signed`.', 'Read the steps, and compare them with the function `signed`.'),
    R('Slack: Handling user interaction', 'https://docs.slack.dev/interactivity/handling-user-interaction/', 'اقرأ «Acknowledgment response» و«Message responses».', 'Read “Acknowledgment response” and “Message responses”.')
  ],
  challenge: B('اسأل في رسالة واحدة: «المكتب P-102 بسعر 870 في متجر آخر. ما سعرنا؟» مع ثلاثة أزرار: 870، و860، ولا تغيير. رقم السؤال وحده في الزر، وما يعنيه كل زر في قاعدتك. ثم العب مع `play_slack.py`: اضغط مرتين بسرعة، واضغط باسم شخص ليس مالكاً، وضع `<!channel>` في اسم المنتج. والأصعب: اضغط بعد أن تغيّر السعر في المتجر الآخر. الجواب الصحيح عندها: «هذا السؤال قديم، وهذا سؤال جديد».',
    'Ask in one message: “The desk P-102 costs 870 in another shop. What is our price?” with three buttons: 870, 860, and no change. Only the number of the question is in a button, and what each button means is in your database. Then play with `play_slack.py`: press twice quickly, press as somebody who is not an owner, and put `<!channel>` into the name of the product. The hardest one: press after the price in the other shop has changed. The right answer then is: “This question is old, and here is a new one.”'),
  quiz: [
    Q(B('السجل يقول `200`، ولا أحد يرى الرسالة في القناة. أين تنظر أولاً؟', 'The log says `200`, and nobody can see the message in the channel. Where do you look first?'),
      [B('في `ok` و`error` داخل الجواب', 'At `ok` and `error` in the answer'), B('في العنوان `Retry-After`', 'At the header `Retry-After`'), B('في توقيع الطلب الذي أرسله برنامجك', 'At the signature of the request you sent'), B('في حجم الرسالة بالحروف', 'At the length of the message in letters')],
      B('‏Slack يرد بـ `200` على الرفض أيضاً. والسبب مكتوب: `not_in_channel` أو `is_archived` أو غيرهما.', 'Slack answers a refusal with a `200` as well. The reason is written there: `not_in_channel`, `is_archived`, or another one.')),
    Q(B('برنامجك سمع `not_in_channel`. ما الذي ينجح؟', 'Your program heard `not_in_channel`. What works?'),
      [B('أن يدعوه إنسان إلى القناة', 'A person invites it to the channel'), B('أن ينتظر ثلاثين ثانية ويعيد', 'It waits for thirty seconds and tries again'), B('أن تعطيه حقوق Slack كلها', 'You give it all the rights that Slack has'), B('أن تزيل الأزرار من الرسالة', 'You take the buttons out of the message')],
      B('هذا `Refused`: لن يتغير حتى يفعل إنسان شيئاً. الانتظار لا يغيّره، وكل الحقوق ثمن كبير لخطوة واحدة.', 'This is a `Refused`: it stays the same until a person does something. Waiting changes nothing, and all the rights are a high price for one step.')),
    Q(B('على أي نص تستعمل `safe`؟', 'On which text do you use `safe`?'),
      [B('اسم منتج جاء من متجر آخر', 'The name of a product from another shop'), B('رسالتك كلها قبل أن تُرسل', 'Your whole message, before it is sent'), B('رقم القناة التي ترسل إليها', 'The id of the channel that you send to'), B('الضغطة التي وصلت من Slack', 'The press that came from Slack')],
      B('كلام غيرك وحده، في اللحظة التي يدخل فيها رسالتك. على الرسالة كلها تموت روابطك أنت.', 'Only the words of others, at the moment they go into your message. On the whole message it kills your own links.')),
    Q(B('أضاف زميل طبقة تقرأ النماذج قبل الكود كله، ومنذ ذلك الحين كل ضغطة حقيقية تجد `401`. لماذا؟', 'A colleague added a layer that reads forms before all of your code. Since then each real press gets a `401`. Why?'),
      [B('لم تعد توقّع البايتات التي وصلت', 'You no longer sign the bytes that came'), B('الطبقة تأخذ أكثر من ثلاث ثوانٍ', 'The layer takes more than three seconds'), B('‏Slack لا يرسل إلا JSON', 'Slack sends nothing but JSON'), B('تغيّر السر أمس في صفحة التطبيق', 'The secret on the page of the app has changed')],
      B('قُرئ الجسم ثم كُتب من جديد، والمعنى نفسه، لكن حرفاً واحداً مختلفاً يكفي ليتغير التوقيع كله.', 'The body was read and written again. The meaning is the same, but a single different byte is enough to change the whole signature.')),
    Q(B('وقت الضغطة صحيح التوقيع، وعمره ساعة. لماذا ترفضها؟', 'A press has a good signature, and is an hour old. Why do you refuse it?'),
      [B('ربما يعيد أحدهم إرسال طلب سرقه', 'Somebody may be sending a stolen request again'), B('التوقيع يفسد وحده بعد ساعة', 'A signature goes bad by itself after an hour'), B('‏Slack يغيّر السر كل ساعة', 'Slack changes the secret each hour'), B('القاعدة لا تحفظ وقتاً مضت عليه ساعة', 'The database cannot keep a time that is an hour old')],
      B('التوقيع يثبت من كتبها، لا متى وصلت. لذلك الوقت داخل التوقيع، ونقبل خمس دقائق فقط.', 'A signature proves who wrote it, and not when it arrives. That is why the time is signed as well, and we take five minutes only.')),
    Q(B('الرسالة على الشاشة كاملة، وعلى الهاتف إشعار بلا كلام. ماذا ينقص؟', 'On the screen the message is complete, and the phone has a notice without words. What is missing?'),
      [B('الحقل `text` بجانب `blocks`', 'The field `text` next to `blocks`'), B('الحق `chat:write` للهاتف', 'The right `chat:write` for phones'), B('دعوة الهاتف إلى القناة', 'An invitation of the phone to the channel'), B('تقسيم الرسالة إلى رسالتين', 'A split of the message into two')],
      B('إشعار الهاتف وقارئ الشاشة يقرآن `text` وحده. ضع فيه الرسالة كلها، لا كلمة «رسالة جديدة».', 'The notice of a phone and a screen reader read `text` only. Put the whole message there, and not just “new message”.')),
    T(B('ماذا يطبع هذا؟\n\n```python\nts = "1798765432.000100"\nprint(str(float(ts)) == ts)\n```', 'What does this print?\n\n```python\nts = "1798765432.000100"\nprint(str(float(ts)) == ts)\n```'),
      ['False'],
      B('ضاع صفران من الآخر، فصار رقم رسالة لا توجد. رقم الرسالة معرّف، فيبقى نصاً من أوله إلى آخره.', 'Two zeros at the end are lost, and now it is the number of a message that does not exist. The number of a message is an id, so it stays a text all the way.'), null,
      'ts = "1798765432.000100"\nprint(str(float(ts)) == ts)'),
    T(B('كم ثانية ينتظر Slack جوابك على ضغطة، قبل أن يرى الإنسان تحذيراً؟', 'How many seconds does Slack wait for your answer to a press, before the person sees a warning?'),
      ['3', 'three', '3 seconds'],
      B('ثلاث. لذلك اكتب الضغطة في القاعدة وأجب، ودع العامل يأخذ وقته بعد ذلك.', 'Three. So write the press into the database and answer, and let the worker take its time after that.')),
    O(B('وصلت ضغطة. رتّب ما يحدث.', 'A press arrives. Put what happens in order.'),
      [B('تحقق من التوقيع والوقت', 'Check the signature and the time'), B('اقرأ من ضغط، وعن أي سؤال', 'Read who pressed, and about which question'), B('اكتبها في القاعدة إن كان له الحق', 'Write it into the database, if that person may decide'), B('أجب `200`', 'Answer `200`'), B('العامل يطلب الكراسي', 'The worker orders the chairs'), B('غيّر الرسالة: من قرر، ومتى', 'Change the message: who decided, and when')],
      B('قبل التوقيع لا تقرأ شيئاً، وبعد الكتابة في القاعدة أجب فوراً. العمل الطويل بعد الجواب، والرسالة آخر شيء لأنها تقول ما حدث.', 'Read nothing before the signature is checked, and answer as soon as it is in the database. The long work comes after the answer, and the message last, as it says what has happened.'))
  ]
};
