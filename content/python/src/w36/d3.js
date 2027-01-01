// Python week 36, day 3 — Telegram: ask for news or be called, each piece of news once and together with its work, buttons that carry a number, who is writing, and a key that stands in the address.
// Checked 2027-01-01 with Python 3.14.10, httpx 0.29.0 and 0.28.1, and the page of the Bot API 10.5. The play of Telegram was tried with the real library python-telegram-bot 22.8; no account of Telegram was used.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بوت يسمع', 'A bot that hears'),
  goal: B('يسمع برنامجك ما يكتبه الناس في Telegram وما يضغطون عليه: كل خبر مرة واحدة ولو انقطعت الكهرباء، ومن أشخاص تعرفهم وحدهم، ولا يظهر مفتاح البوت في السجل.',
    'Your program hears what people write and press in Telegram: each piece of news once, even if the power goes off; only from people that it knows; and the key of the bot never stands in the log.'),
  learn: [
    L(B('تسأل أنت، أو يُدق بابك', 'You ask, or they ring at your door'),
      B('في الأسبوع 13 أرسلت إلى Telegram. اليوم تسمع منه. وللسماع طريقان، ولا يجتمعان:\n\n- **`getUpdates`: أنت تسأل** «هل من جديد؟». لا يحتاج إلى عنوان عام، فيعمل من جهاز في المكتب. ولا تسأل كل ثانية: مع `timeout=50` يمسك Telegram الخط حتى يحدث شيء، ثم يجيب في لحظته. هذا هو **long polling**.\n- **webhook: هو يدق بابك.** يحتاج إلى خادم له عنوان `https`. وأي جواب غير `2xx` معناه عنده «لم يصل»، فيعيد الإرسال.\n\nمن ترك webhook قديماً ثم سأل بـ `getUpdates` سمع `409`. وشغّل نسخة واحدة فقط من برنامجك: نسختان تسألان معاً تأخذ كل منهما الأخبار من الأخرى.\n\n**ولا يعرف Telegram أن الخبر وصلك** حتى تطلب ما بعده: `offset` يساوي أكبر رقم عندك + 1. وقبل ذلك يعطيك الخبر نفسه كلما سألت.\n\n**ويحفظ الأخبار 24 ساعة فقط.** في المثال أُطفئ جهاز المكتب في عطلة نهاية الأسبوع، فضاعت «لا، انتظر!». وصاحبها يظن أنه قرر. لذلك يبقى كل سؤال مفتوحاً في قاعدتك حتى يأتي جوابه، ويُرسل من جديد إن طال الصمت.',
        'In week 13 you sent messages to Telegram. Today you hear from it. There are two ways to hear, and you cannot have both:\n\n- **`getUpdates`: you ask** “is there anything new?”. It needs no public address, so it works from a computer in the office. Do not ask each second: with `timeout=50` Telegram holds the line until something happens, and then answers at once. This is **long polling**.\n- **A webhook: they ring at your door.** It needs a server with an `https` address. Any answer that is not a `2xx` means “it did not arrive”, so it is sent again.\n\nWhoever has left an old webhook there and then asks with `getUpdates` hears a `409`. And run one copy of your program only: two copies that ask at the same time take the news away from each other.\n\n**Telegram does not know that the news has reached you** until you ask for what comes after it: `offset` is the highest number that you have, plus 1. Before that you get the same news each time you ask.\n\n**And it keeps the news for 24 hours only.** In the example the office computer was off for the weekend, and “no, wait!” was lost. The person who wrote it thinks that it is decided. So each question stays open in your database until its answer comes, and is sent again if there is silence for too long.'),
      `HOUR = {"Fri 17:00": 17, "Fri 19:00": 19, "Sat 20:00": 44, "Sun 08:00": 56}

class Telegram:
    """In a few lines: it keeps the news for us, for 24 hours. Or it rings at our door, if we give it an address."""
    def __init__(self):
        self.news, self.number, self.door = [], 500, None

    def happens(self, when, text):
        self.number += 1
        self.news.append({"update_id": self.number, "hour": HOUR[when], "text": text})
        if self.door:
            self.news = [one for one in self.news if self.door(one) != 200]             # no 200? It tries again later

    def get_updates(self, when, offset=0):
        if self.door:
            return "409 Conflict: a webhook is active"
        self.news = [one for one in self.news if one["update_id"] >= offset and HOUR[when] - one["hour"] < 24]
        return [(one["update_id"], one["text"]) for one in self.news]

telegram = Telegram()
telegram.happens("Fri 17:00", "yes, order 20")
print("Fri 17:00      ", telegram.get_updates("Fri 17:00"))
print("asked again    ", telegram.get_updates("Fri 17:00"), "<- it does not know that we have it")
print("offset=502     ", telegram.get_updates("Fri 17:00", offset=502), "<- “I have all before 502”")

# ----- the office computer is switched off for the weekend -----
telegram.happens("Fri 19:00", "no, wait!")
telegram.happens("Sat 20:00", "order 10 only")
print("\\nSun 08:00      ", telegram.get_updates("Sun 08:00", offset=502), "<- and “no, wait!” is gone")

# ----- or the other way: Telegram calls us -----
telegram.door = lambda news: 200
telegram.happens("Sun 08:00", "good morning")
print("with a webhook ", len(telegram.news), "waiting, and getUpdates says:", telegram.get_updates("Sun 08:00"))`,
      B('بوت الموافقات كان يعمل على جهاز المحاسب. سافر المحاسب أربعة أيام والجهاز مغلق. ضغط المدير «موافق» على 9 طلبات، ولم يصل منها إلا اثنان، ولم يعرف أحد حتى سأل الموردون.', 'The bot for approvals ran on the computer of the accountant, who went on a journey for four days and had switched it off. The manager pressed “yes” on 9 orders. Two of them arrived, and nobody knew until the suppliers asked.'), { run: 1 }),
    L(B('الخبر مرة واحدة، ومعه عمله', 'The news once, and its work with it'),
      B('مع كل خبر عملان: تنفّذ ما فيه، وتكتب «هذا عندي». والكهرباء قد تنقطع بينهما. انظر إلى الأسطر الثلاثة:\n\n- كتب أولاً ثم انقطعت: **صفر** طلبات. ضاع الخبر، لأن Telegram يظن أنه عندك.\n- نفّذ أولاً ثم انقطعت: **طلبان**. جاء الخبر مرة أخرى.\n- الاثنان في **معاملة واحدة**: طلب واحد. إما حدثا معاً، أو لم يحدث شيء ويأتي الخبر من جديد.\n\nهذا ما تفعله `listen.py` في آخر الصفحة. الرقم في جدول، ومنه يُحسب `offset` في الجولة التالية.\n\n**و`handle` تكتب في القاعدة فقط.** لا ترسل رسالة من داخل المعاملة: إن فشلت، عادت القاعدة كما كانت، والرسالة خرجت ولا تعود. أرسل بعد `COMMIT`.\n\n**وعادة غريبة:** بعد أسبوع بلا أخبار يبدأ Telegram من رقم آخر، وقد يكون أصغر. من حفظ أكبر رقم إلى الأبد ظن أن الخبر الجديد قديم. لذلك تنسى `listen.py` الأرقام بعد ستة أيام، بسطر واحد.\n\nومع webhook الجدول نفسه: رقم رأيته من قبل؟ أجب `200`، ولا تفعل شيئاً.',
        'Each piece of news gives you two jobs: do what it says, and write “I have this one”. And the power may go off between the two. Look at the three lines:\n\n- It made the note first, and then the power went off: **no** order. The news is lost, as Telegram thinks that you have it.\n- It did the work first, and then the power went off: **two** orders. The news came again.\n- Both in **one transaction**: one order. Either both happened, or nothing did and the news comes again.\n\nThis is what `listen.py` at the end of the page does. The number is in a table, and the `offset` of the next round comes from there.\n\n**`handle` only writes into the database.** Do not send a message from inside the transaction: if it fails, the database goes back to what it was, but the message is out and does not come back. Send after the `COMMIT`.\n\n**And there is a strange habit:** after a week without news, Telegram begins at another number, and it may be a smaller one. Whoever keeps the highest number for ever takes the new news for old. That is why `listen.py` forgets the numbers after six days, in one line.\n\nWith a webhook it is the same table: you have seen this number before? Answer `200`, and do nothing.'),
      `import sqlite3

class PowerCut(Exception): ...

NEWS = [{"update_id": 501, "text": "order 20 chairs"}]

def get_updates(offset):
    return [one for one in NEWS if one["update_id"] >= offset]

def start(way, cut):
    """One life of the program. \`cut\`: the power goes off in the middle, between the two things that it has to do."""
    after = db.execute("SELECT coalesce(max(number), 0) FROM heard").fetchone()[0]
    for update in get_updates(after + 1):
        note = lambda: db.execute("INSERT INTO heard VALUES (?)", (update["update_id"],))
        work = lambda: db.execute("INSERT INTO orders VALUES (?)", (update["text"],))
        first, second = {"note, then work": (note, work)}.get(way, (work, note))
        if way == "both in one transaction":
            db.execute("BEGIN IMMEDIATE")
        first()
        if cut:
            raise PowerCut
        second()
        if db.in_transaction:
            db.execute("COMMIT")

for way in ("note, then work", "work, then note", "both in one transaction"):
    db = sqlite3.connect(":memory:", autocommit=True)
    db.executescript("CREATE TABLE heard (number INTEGER PRIMARY KEY); CREATE TABLE orders (text TEXT)")
    try:
        start(way, cut=True)
    except PowerCut:
        if db.in_transaction:
            db.execute("ROLLBACK")                          # the database does this by itself when it is opened again
    start(way, cut=False)                                   # the power is back, and the program begins again
    start(way, cut=False)                                   # and the next day
    print(f"{way:24} {db.execute('SELECT count(*) FROM orders').fetchone()[0]} order(s)")`,
      B('بوت الصيدلية كان يرد على كل رسالة ثم يحفظ رقمها. سقط البرنامج مع رسالة فيها صورة، وكلما عاد أرسل الردود العشرة السابقة من جديد. وصل إلى زبون واحد الرد نفسه 46 مرة في ليلة.', 'The bot of a pharmacy answered each message, and then saved its number. It fell over a message with a picture, and each time it came back it sent the ten answers before it again. One customer got the same answer 46 times in a night.'), { run: 1 }),
    L(B('زر يحمل رقماً، لا قصة', 'A button carries a number, not a story'),
      B('الزر تحت الرسالة يرجع بنص اسمه `callback_data`. وله حد صغير: **64 بايت، لا حرفاً**. الحرف العربي بايتان، فسؤال من 40 حرفاً لا يدخل. ضع فيه الاختيار ورقم السؤال، مثل `order:Q-7`، والباقي في قاعدتك.\n\n**ولا تثق به.** التوثيق نفسه يقول إن الرسالة قد لا يكون فيها زر بهذا النص. فالذي يرسله تطبيق على هاتف إنسان، ومن غيّر التطبيق أرسل ما شاء. اسأل دائماً ثلاثة أسئلة:\n\n1. هل عندي سؤال بهذا الرقم؟\n2. هل هو لهذا الإنسان؟\n3. هل هذا واحد من الاختيارات التي عرضتها؟\n\nفي المثال خمس محاولات، واحدة منها غيّرت شيئاً.\n\n**وأجب على كل ضغطة** بـ `answerCallbackQuery`، حتى المرفوضة. وإلا ظل الزر يدور، فيضغط الإنسان من جديد. ومعها كلمة قصيرة إن شئت، حتى 200 حرف.\n\nثم **غيّر الرسالة** بـ `editMessageText`، بلا أزرار، كما فعلت في Slack أمس. وإن سمعت `message is not modified` فهي كذلك من قبل، وهذا نجاح.',
        'The button below a message brings back a text with the name `callback_data`. It has a small limit: **64 bytes, and not letters**. An Arabic letter is two bytes, so a question of 40 letters does not fit. Put the choice and the number of the question there, such as `order:Q-7`, and keep the rest in your database.\n\n**And do not trust it.** The documentation itself says that the message may have no button with this text. It is sent by an app on the phone of a person, and whoever changes the app sends whatever they like. Always ask three questions:\n\n1. Do I have a question with this number?\n2. Is it for this person?\n3. Is this one of the choices that I have offered?\n\nThe example has five tries, and one of them has changed something.\n\n**Answer each press** with `answerCallbackQuery`, even one that you refuse. If you do not, the button goes on spinning, and the person presses again. You can send a short note with it, up to 200 letters.\n\nThen **change the message** with `editMessageText`, without buttons, as you did in Slack yesterday. If you hear `message is not modified`, it looks like that already, and that is a success.'),
      `QUESTIONS = {"Q-7": {"text": "Chair: 3 left. Order 20?", "chat": 1001, "answer": None}}

def button(label, choice, number):
    data = f"{choice}:{number}"
    if len(data.encode()) > 64:                             # bytes, and not letters
        raise ValueError(f"{len(data)} letters, {len(data.encode())} bytes: too long for a button")
    return {"text": label, "callback_data": data}

print(button("Order 20", "order", "Q-7"))
for text in ("Order twenty chairs from the supplier in Jeddah?", "نطلب عشرين كرسياً من المورد الذي في جدة؟"):
    try:
        print("fits:", len(button("Yes", "order", text)["callback_data"].encode()), "bytes")
    except ValueError as error:
        print("ValueError:", error)

spinning, screen = set(), ["Chair: 3 left. Order 20?  [Order 20] [Not now]"]

def press(who, data):
    """The app of that person sends \`data\`. It can be anything: nobody makes sure that there is such a button."""
    spinning.add("press-1")
    try:
        return handle(who, data)
    finally:
        spinning.discard("press-1")                         # answerCallbackQuery: always, whatever happened

def handle(who, data):
    choice, _, number = data.partition(":")
    question = QUESTIONS.get(number)
    if question is None or question["chat"] != who or choice not in ("order", "no"):
        return "I do not know this question."
    if question["answer"]:
        return f"It was decided before: {question['answer']}."
    question["answer"] = choice
    screen[0] = "Chair: 20 ordered." if choice == "order" else "Chair: not now."        # editMessageText
    return "Thank you."

print()
for who, data in ((1001, "order:Q-8"), (666, "order:Q-7"), (1001, "delete everything"), (1001, "order:Q-7"), (1001, "no:Q-7")):
    print(f"{who:5} sends {data:18} -> {press(who, data)}")
print("still spinning:", len(spinning), "| the chat:", screen)`,
      B('وضع مبرمج السعر في الزر ليوفر سؤالاً للقاعدة: `buy:55:2400`. بعد شهر وجد خمسة أجهزة بيعت بريال واحد. لم يخترق أحد الخادم، بل أُرسل إليه `buy:55:1`.', 'A programmer put the price into the button, to save a question to the database: `buy:55:2400`. A month later five devices had been sold for one riyal. Nobody had broken into the server. Somebody had sent it `buy:55:1`.'), { run: 1 }),
    L(B('من هذا؟', 'Who is this?'),
      B('أي إنسان في العالم يجد بوتك باسمه ويكتب إليه. والاسم الذي يصلك اختاره هو لنفسه، فقد يسمي نفسه «Huda». الذي لا يختاره هو رقمه: `from.id`. احفظ الأرقام التي تعرفها، ومن ليس فيها لا يسمع شيئاً.\n\n**وكيف تعرف رقم هدى أول مرة؟** برابط لها وحدها، فيه رمز عشوائي:\n\n`https://t.me/<اسم البوت>?start=<الرمز>`\n\nتضغط هدى، فيرسل Telegram إليك `/start <الرمز>` ومعه رقمها. والرمز كما تعلمت في الأسبوع 35: عشوائي طويل، يعيش ساعة، ويعمل مرة واحدة، وفي القاعدة بصمته فقط. وفي المثال وجد غيرها الرابط بعد ذلك، فلم ينفعه.\n\nوالرابط يحل مشكلة ثانية: **البوت لا يبدأ الكلام**. قبل أن يضغط الإنسان Start تسمع `403`.\n\n**ومع webhook** اسأل أيضاً: هل أرسله Telegram؟ لا توقيع هنا كما في Slack، بل كلمة سر تختارها في `setWebhook`، وتصل مع كل طلب في العنوان `X-Telegram-Bot-Api-Secret-Token`. قارنها بـ `compare_digest`.\n\nوالأرقام كبيرة، حتى 52 بتاً. في جدول `INTEGER` في PostgreSQL لا تدخل، فاستعمل `BIGINT`، أو نصاً كما في أدواتنا. ورقم المجموعة قد يتغيّر: حين تصير **supergroup** تأخذ رقماً جديداً، وتجده في جواب الرفض، في `parameters.migrate_to_chat_id`.',
        'Anybody in the world can find your bot by its name, and write to it. The name that you get is one that they chose for themselves, and they may have chosen “Huda”. What they cannot choose is their number: `from.id`. Keep the numbers that you know, and whoever is not among them hears nothing.\n\n**And how do you learn the number of Huda the first time?** With a link for Huda only, with a random code in it:\n\n`https://t.me/<name of the bot>?start=<code>`\n\nHuda opens it, and Telegram sends you `/start <code>`, together with the number. The code is made as in week 35: long and random, it lives for an hour and works once, and only its hash is in the database. In the example somebody else found the link later, and it was of no use.\n\nThe link solves a second problem: **a bot cannot speak first**. Before a person has pressed Start, you hear a `403`.\n\n**With a webhook**, ask one more thing: was it sent by Telegram? There is no signature as in Slack. You choose a secret word in `setWebhook`, and it comes with each request, in the header `X-Telegram-Bot-Api-Secret-Token`. Compare it with `compare_digest`.\n\nThe numbers are large, up to 52 bits. They do not fit into an `INTEGER` of PostgreSQL, so use a `BIGINT`, or a text as in our tools. And the number of a group may change: when it becomes a **supergroup** it gets a new one, and you find that in the refusal, in `parameters.migrate_to_chat_id`.'),
      `import hashlib
import secrets

people, invited, now = {}, {}, 1_000_000

def invite(name):
    """We run this on our own computer, and give the link to that person, by hand."""
    code = secrets.token_urlsafe(16)
    invited[hashlib.sha256(code.encode()).hexdigest()] = (name, now + 3600)
    return f"https://t.me/price_play_bot?start={code}"

def heard(update):
    sender = update["message"]["from"]
    text = update["message"]["text"]
    if sender["id"] in people:
        return f"Good morning, {people[sender['id']]}."
    command, _, code = text.partition(" ")
    name, until = invited.pop(hashlib.sha256(code.encode()).hexdigest(), ("", 0))         # used once, and gone
    if command != "/start" or until < now:
        return None                                         # a stranger hears nothing, and we do not spend our limits
    people[sender["id"]] = name                             # the number stays for ever. The name is ours, and not theirs
    return f"Good morning, {name}. Now I know you."

says = lambda number, name, text: {"message": {"from": {"id": number, "first_name": name}, "text": text}}

link = invite("Huda")
code = link.partition("=")[2]
print("the link, for Huda only:", link.replace(code, "…"), "with", len(code), "letters")
for who, update in (("a stranger, and the name is free", says(666, "Huda", "/start")),
                    ("a stranger who guesses", says(666, "Huda", "/start 123456")),
                    ("Huda opens the link", says(1001, "H.", f"/start {code}")),
                    ("somebody else finds the link later", says(777, "Ali", f"/start {code}")),
                    ("Huda, a week later, with a new name", says(1001, "Umm Salem", "prices"))):
    print(f"{who:36} {heard(update)}")
print("we know:", people)`,
      B('بوت تقارير المبيعات كان يرد على كل من يكتب `/report`. كتبه موظف في شركة منافسة، وظل أربعة أشهر يقرأ مبيعات كل يوم قبل أن يقرأها المدير.', 'The bot for sales reports answered everybody who wrote `/report`. Somebody at a competitor did, and for four months they read the sales of each day before the manager did.'), { run: 1 }),
    L(B('المفتاح في العنوان', 'The key is in the address'),
      B('في Slack المفتاح في ترويسة الطلب. وفي Telegram هو **جزء من العنوان** نفسه. فكل مكان يكتب العناوين يكتب مفتاحك.\n\nفي المثال لم نكتب المفتاح في السجل أبداً، ومع ذلك ظهر فيه ثلاث مرات: كتبه httpx بنفسه مع كل طلب، لأن السجل على `INFO`. وهو أيضاً في نص الخطأ الذي يرفعه `raise_for_status()`. وهذا السجل قد يُرسل إلى خدمة أخرى، أو إلى زميل ليساعدك.\n\n**قفلان، لا واحد:**\n\n1. ارفع مستوى سجل `httpx` إلى `WARNING`. هذا في أول `tg.py`.\n2. مرشّح على السجل كله يضع `***` مكان المفتاح، أياً كان من كتبه. فالقفل الأول يُنسى يوماً.\n\nولا تضع في رسائل الخطأ عنواناً: اسم الخدمة يكفي، وهذا ما تفعله `ask` في `outside.py`.\n\n**وإن تسرّب المفتاح؟** اطلب مفتاحاً جديداً من @BotFather بـ `/token`، ولا تنتظر حتى تعرف من رآه. لكل بوت مفتاح واحد، فجرّب القديم بعدها: يجب أن تسمع `401`.\n\n**والحدود:** 4096 حرفاً في الرسالة، ونحو رسالة في الثانية للمحادثة الواحدة، و20 في الدقيقة للمجموعة، و30 في الثانية للجميع. ومع `429` يقول لك كم تنتظر: `parameters.retry_after`. فهذه `Later`، ومعها الثواني.',
        'In Slack the key is in a header of the request. In Telegram it is **a part of the address** itself. So each place that writes down addresses writes down your key.\n\nIn the example we never write the key into the log, and still it is there three times: httpx itself wrote it with each request, as the log is set to `INFO`. And it stands in the text of the error that `raise_for_status()` raises. A log like this may go to another service, or to a colleague who wants to help you.\n\n**Two locks, and not one:**\n\n1. Set the log of `httpx` to `WARNING`. This is at the top of `tg.py`.\n2. A filter on the whole log that puts `***` in place of the key, whoever has written it. One day the first lock is forgotten.\n\nAnd never put an address into the text of an error: the name of the service is enough, and this is what `ask` in `outside.py` does.\n\n**What if the key has leaked?** Ask @BotFather for a new one with `/token`, and do not wait until you know who has seen the old one. Each bot has one key, so try the old one afterwards: you should hear a `401`.\n\n**The limits:** 4,096 characters in a message, about one message a second in a chat, 20 a minute in a group, and 30 a second in all. A `429` tells you how long to wait: `parameters.retry_after`. So it is a `Later`, and the seconds come with it.'),
      `import logging
import sys
import httpx

TOKEN = "123456:AAE-this-is-the-key-to-the-bot"

def telegram(request):
    if request.url.path.endswith("/getMe"):
        return httpx.Response(200, json={"ok": True, "result": {"username": "price_play_bot"}})
    return httpx.Response(429, json={"ok": False, "error_code": 429, "description": "Too Many Requests: retry after 7", "parameters": {"retry_after": 7}})

line = httpx.Client(base_url=f"https://api.telegram.org/bot{TOKEN}/", transport=httpx.MockTransport(telegram))
logging.basicConfig(level=logging.INFO, stream=sys.stdout, format="log: %(message)s")

line.post("getMe")                                          # we write nothing, and httpx does
try:
    line.post("sendMessage").raise_for_status()
except httpx.HTTPStatusError as error:
    logging.error("it did not work: %s", str(error).splitlines()[0])

print("\\n----- two locks -----")
logging.getLogger("httpx").setLevel(logging.WARNING)        # 1. httpx is quiet about what goes well

class Hide(logging.Filter):                                 # 2. and whatever a line says, the key is not in it
    def filter(self, record):
        record.msg, record.args = record.getMessage().replace(TOKEN, "***"), ()
        return True

for handler in logging.getLogger().handlers:
    handler.addFilter(Hide())
line.post("getMe")
try:
    line.post("sendMessage").raise_for_status()
except httpx.HTTPStatusError as error:
    logging.error("it did not work: %s", str(error).splitlines()[0])

told = line.post("sendMessage").json()                      # what we need is in the answer, and not in the address
print("wait:", told["parameters"]["retry_after"], "seconds")`,
      B('طلب مبرمج مساعدة في منتدى، ولصق آخر 30 سطراً من السجل. بعد عشر دقائق كان بوت الشركة يرسل إلى 2,100 زبون رابط جائزة وهمية.', 'A programmer asked for help in a forum, and pasted the last 30 lines of the log. Ten minutes later the bot of the company was sending 2,100 customers a link to a prize that did not exist.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول أضف `"Sat 18:00": 42` إلى `HOUR`، وبعد «no, wait!» اسأل مرة في هذا الوقت مع `offset=502`.', 'In the first example add `"Sat 18:00": 42` to `HOUR`, and after “no, wait!” ask once at this time, with `offset=502`.', 'وصل `(502, \'no, wait!\')`، لأن عمره 23 ساعة. لو شُغّل الجهاز مرة في اليوم لما ضاع شيء. وعند 24 ساعة يُنسى.', '`(502, \'no, wait!\')` arrived, as it is 23 hours old. If the computer ran once a day, nothing would be lost. At 24 hours it is forgotten.'),
    P('في المثال الثاني أضف إلى `NEWS` خبراً ثانياً رقمه 502.', 'In the second example add another piece of news to `NEWS`, with the number 502.', '1 ثم 3 ثم 2. الخبر الثاني سليم في الثلاثة، والضرر فقط حيث انقطعت الكهرباء. لذلك لا تراه وأنت تجرّب برنامجك على مكتبك.', '1, then 3, then 2. The second order is fine in all three, and the damage is only where the power went off. That is why you do not see it while you try your program at your desk.'),
    P('في المثال الثالث احذف الأسطر `try` و`finally`، واترك `return handle(who, data)` وحدها.', 'In the third example remove `try` and `finally`, and keep only `return handle(who, data)`.', '`still spinning: 1`. القرارات صحيحة، والإنسان يرى زراً يدور، فيظن أن شيئاً لم يحدث.', '`still spinning: 1`. The decisions are right, but the person sees a button that spins, and thinks that nothing has happened.'),
    P('في المثال الرابع اكتب `now += 7200` بعد سطر `code = …`.', 'In the fourth example write `now += 7200` after the line `code = …`.', 'كل الأجوبة `None`، حتى لهدى: مات الرابط بعد ساعة. اصنع رابطاً جديداً، فهذا أرخص من رابط يعيش إلى الأبد.', 'All of the answers are `None`, even for Huda: the link died after an hour. Make a new one. That is cheaper than a link that lives for ever.'),
    P('في المثال الخامس احذف سطر `setLevel`.', 'In the fifth example remove the line with `setLevel`.', 'عادت أسطر httpx، وفيها `bot***`. القفل الثاني أمسك ما فات الأول.', 'The lines of httpx are back, with `bot***` in them. The second lock caught what the first one had let through.'),
    P('شغّل `python try_tg.py`. ثم، إن أردت، اصنع بوتاً عند @BotFather، وضع مفتاحه في البيئة، وشغّل `python try_tg.py real`.', 'Run `python try_tg.py`. Then, if you like, make a bot at @BotFather, put its key into the environment, and run `python try_tg.py real`.', 'أربعة أخبار، وفي الجولة التالية صفر. والغريب الذي سمى نفسه Huda لم يقرر شيئاً. ومع بوتك الحقيقي ترى رسالتك بعد لحظة من إرسالها، وفيها رقمك.', 'Four pieces of news, and none in the next round. The stranger with the name Huda has decided nothing. With your real bot you see your message a moment after you send it, and your number is in it.')
  ],
  drills: [
    D(B('اكتب `receive(db, news, handle)`. ‏`news` قائمة قواميس فيها `update_id`. لكل خبر معاملة واحدة: رقمه في الجدول `heard`، ثم `handle(db, one)`. الرقم الموجود من قبل يُترك. وإن رفعت `handle` خطأ فلا يبقى من هذا الخبر شيء، ويخرج الخطأ. أعد عدد الأخبار الجديدة. والاتصال `autocommit=True`.', 'Write `receive(db, news, handle)`. `news` is a list of dictionaries with an `update_id`. Each piece has one transaction: its number goes into the table `heard`, and then comes `handle(db, one)`. A number that is there already is left out. If `handle` raises an error, nothing of this piece stays, and the error goes on. Return how many pieces were new. The connection has `autocommit=True`.'),
      `def receive(db, news, handle):
    for one in news:
        db.execute("INSERT INTO heard VALUES (?)", (one["update_id"],))
        handle(db, one)
    return len(news)`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:", autocommit=True)
db.executescript("CREATE TABLE heard (number INTEGER PRIMARY KEY); CREATE TABLE orders (text TEXT)")
count = lambda table: db.execute(f"SELECT count(*) FROM {table}").fetchone()[0]
def work(db, one):
    db.execute("INSERT INTO orders VALUES (?)", (one["text"],))
    if one["text"] == "poison":
        raise RuntimeError("the power")
news = [{"update_id": 7, "text": "a"}, {"update_id": 8, "text": "b"}, {"update_id": 7, "text": "a"}]
assert receive(db, news, work) == 2, "two are new, and one came twice"
assert (count("heard"), count("orders")) == (2, 2) and not db.in_transaction
try:
    receive(db, [{"update_id": 9, "text": "c"}, {"update_id": 10, "text": "poison"}, {"update_id": 11, "text": "d"}], work)
    raise SystemExit("the error has to go on")
except RuntimeError:
    pass
assert not db.in_transaction, "the transaction is still open"
assert (count("heard"), count("orders")) == (3, 3), (count("heard"), count("orders"))
assert receive(db, [{"update_id": 10, "text": "better"}], work) == 1, "number 10 was not done, so it is new"
assert receive(db, [], work) == 0` },
      [B('`INSERT OR IGNORE` مع `.rowcount` تقول لك هل الرقم جديد.', '`INSERT OR IGNORE` and its `.rowcount` tell you whether the number is new.'), B('`BEGIN IMMEDIATE`، ثم `try`، ثم `COMMIT`. وفي `except BaseException`: ‏`ROLLBACK` ثم `raise`.', '`BEGIN IMMEDIATE`, then a `try`, then `COMMIT`. In an `except BaseException`: `ROLLBACK`, and then `raise`.')],
      `def receive(db, news, handle):
    new = 0
    for one in news:
        db.execute("BEGIN IMMEDIATE")
        try:
            if db.execute("INSERT OR IGNORE INTO heard VALUES (?)", (one["update_id"],)).rowcount:
                handle(db, one)
                new += 1
            db.execute("COMMIT")
        except BaseException:
            db.execute("ROLLBACK")
            raise
    return new`),
    D(B('اكتب `read_press(data, who, questions)`: تعيد الزوج `(الاختيار, رقم السؤال)`، أو `None` إن كان في الضغطة أي شيء غريب. ‏`data` نص أو `None`، وشكله `order:Q-7`. و`questions` قاموس: `{"Q-7": {"who": 1001, "choices": ["order", "no"]}}`. السؤال موجود، ولهذا الإنسان، والاختيار مما عرضناه.', 'Write `read_press(data, who, questions)`: it returns the pair `(choice, number of the question)`, or `None` if there is anything strange in the press. `data` is a text or `None`, and looks like `order:Q-7`. `questions` is a dictionary: `{"Q-7": {"who": 1001, "choices": ["order", "no"]}}`. The question exists, it is for this person, and the choice is one that we have offered.'),
      `def read_press(data, who, questions):
    choice, number = data.split(":")
    return choice, number`,
      { test: `questions = {"Q-7": {"who": 1001, "choices": ["order", "no"]}, "Q-8": {"who": 2002, "choices": ["yes"]}, "a:b": {"who": 1001, "choices": ["yes"]}}
assert read_press("order:Q-7", 1001, questions) == ("order", "Q-7")
assert read_press("no:Q-7", 1001, questions) == ("no", "Q-7")
assert read_press("yes:a:b", 1001, questions) == ("yes", "a:b"), "only the first colon divides"
for strange in (None, "", ":", "order", "order:", ":Q-7", "order:Q-9", "yes:Q-7", "ORDER:Q-7", "order: Q-7", "order:Q-7:1", "x" * 500):
    assert read_press(strange, 1001, questions) is None, repr(strange)[:40]
assert read_press("yes:Q-8", 1001, questions) is None, "a question for somebody else"
assert read_press("order:Q-7", "1001", questions) is None, "a text is not that number"` },
      [B('`(data or "").partition(":")` لا ترفع خطأ أبداً.', '`(data or "").partition(":")` never raises an error.'), B('`questions.get(number)` تعطي `None` لرقم غريب. ثم افحص الثلاثة في شرط واحد.', '`questions.get(number)` gives `None` for a strange number. Then check all three in one condition.')],
      `def read_press(data, who, questions):
    choice, _, number = (data or "").partition(":")
    question = questions.get(number)
    if question is None or question["who"] != who or choice not in question["choices"]:
        return None
    return choice, number`),
    D(B('اكتب `hide(text, keys)`: تضع `***` مكان كل مفتاح في سطر السجل. والمفتاح قد يُكتب في عنوان بصيغة `quote(key, safe="")`، فأخفه بالشكلين. وابدأ بالأطول، لأن مفتاحاً قد يكون جزءاً من آخر. ومفتاح فارغ أو `None` (متغير بيئة لم يُضبط) يُترك.', 'Write `hide(text, keys)`: it puts `***` in place of each key in a line of the log. In an address a key may be written as `quote(key, safe="")`, so hide both forms. Begin with the longest, as one key may be a part of another. A key that is empty or `None` (a variable of the environment that was not set) is left out.'),
      `def hide(text, keys):
    for key in keys:
        text = text.replace(key, "***")
    return text`,
      { test: `assert hide("POST https://api.telegram.org/bot12:AB/getMe", ["12:AB"]) == "POST https://api.telegram.org/bot***/getMe"
assert hide("https://proxy.example/?to=bot12%3AAB", ["12:AB"]) == "https://proxy.example/?to=bot***"
assert hide("all is well", ["", None]) == "all is well", "a key that is not set"
assert hide("key=abc-long and abc", ["abc", "abc-long"]) == "key=*** and ***", "the longest first"
assert hide("a b a", ["a"]) == "*** b ***"
assert hide("", ["x"]) == ""` },
      [B('`from urllib.parse import quote`، ثم اصنع مجموعة فيها الشكلان لكل مفتاح.', '`from urllib.parse import quote`, and then make a set with both forms of each key.'), B('`sorted(forms, key=len, reverse=True)`. و`"abc".replace("", "***")` تضع النجوم بين كل الحروف!', '`sorted(forms, key=len, reverse=True)`. And `"abc".replace("", "***")` puts the stars between all of the letters!')],
      `from urllib.parse import quote

def hide(text, keys):
    forms = {form for key in keys if key for form in (key, quote(key, safe=""))}
    for form in sorted(forms, key=len, reverse=True):
        text = text.replace(form, "***")
    return text`),
    D(B('اكتب `class Invites` لروابط الدعوة. ‏`make(name, now)` تعيد رمزاً عشوائياً جديداً: 20 حرفاً على الأقل و64 على الأكثر، من `A-Z a-z 0-9 _ -`. و`use(text, now)` تأخذ الرسالة كلها، مثل `"/start CODE"`، وتعيد الاسم أو `None`. الرمز يعمل مرة واحدة، وخلال 3600 ثانية. ولا تحفظ الرمز نفسه في أي مكان، بل بصمته.', 'Write `class Invites` for links that invite people. `make(name, now)` returns a new random code: at least 20 and at most 64 characters, from `A-Z a-z 0-9 _ -`. `use(text, now)` takes the whole message, such as `"/start CODE"`, and returns the name or `None`. A code works once, and within 3600 seconds. Do not keep the code itself anywhere, but its hash.'),
      `class Invites:
    def __init__(self):
        self.codes = {}

    def make(self, name, now):
        code = str(len(self.codes) + 1)
        self.codes[code] = name
        return code

    def use(self, text, now):
        return self.codes.get(text.removeprefix("/start "))`,
      { test: `import re
invites = Invites()
code, other = invites.make("Huda", 1000), invites.make("Omar", 1000)
assert re.fullmatch("[A-Za-z0-9_-]{20,64}", code) and code != other, code
assert code not in repr(vars(invites)), "whoever reads the memory, or the table, has the code"
assert invites.use("/start", 1001) is None and invites.use("/start x", 1001) is None and invites.use("", 1001) is None
assert invites.use(code, 1001) is None, "without /start it is only a text"
assert invites.use(f"/start {code}", 1001) == "Huda"
assert invites.use(f"/start {code}", 1002) is None, "a code works once"
assert invites.use(f"/start {other}", 4600) == "Omar", "3600 seconds are still good"
late = invites.make("Ali", 5000)
assert invites.use(f"/start {late}", 8601) is None and invites.use(f"/start {late}", 5001) is None, "an old code is gone for good"
assert len({Invites().make("x", 0) for _ in range(50)}) == 50` },
      [B('`secrets.token_urlsafe(16)` تعطي 22 حرفاً من الحروف المسموحة.', '`secrets.token_urlsafe(16)` gives 22 characters, and all of them are allowed.'), B('المفتاح في القاموس `hashlib.sha256(code.encode()).hexdigest()`. و`pop` تأخذه وتحذفه معاً.', 'The key in the dictionary is `hashlib.sha256(code.encode()).hexdigest()`. `pop` takes it and removes it at once.')],
      `import hashlib
import secrets

class Invites:
    def __init__(self):
        self.codes = {}

    def make(self, name, now):
        code = secrets.token_urlsafe(16)
        self.codes[hashlib.sha256(code.encode()).hexdigest()] = (name, now + 3600)
        return code

    def use(self, text, now):
        command, _, code = text.partition(" ")
        if command != "/start":
            return None
        name, until = self.codes.pop(hashlib.sha256(code.encode()).hexdigest(), (None, 0))
        return name if now <= until else None`),
    D(B('اكتب `times(chats)`: ‏`chats` قائمة أرقام المحادثات بترتيب الرسائل. أعد لكل رسالة الثانية التي تُرسل فيها، في أقرب وقت ممكن، تبدأ من 0 وهي عدد صحيح. الشرطان: رسالة واحدة على الأكثر في الثانية لكل محادثة. والمجموعة رقمها سالب، ولها 20 رسالة على الأكثر في أي 60 ثانية. والمحادثات لا تنتظر بعضها.', 'Write `times(chats)`: `chats` is a list of the numbers of chats, in the order of the messages. Return for each message the second in which it is sent, as early as possible, beginning at 0, as a whole number. Two rules: at most one message a second in each chat. And a group has a negative number, and gets at most 20 messages within any 60 seconds. The chats do not wait for each other.'),
      `def times(chats):
    return [number for number, chat in enumerate(chats)]`,
      { test: `assert times([5, 5, 7, 5, 7]) == [0, 1, 0, 2, 1], times([5, 5, 7, 5, 7])
assert times([5] * 100) == list(range(100)), "a person has no limit for the minute"
group = times([-9] * 45)
assert group[:20] == list(range(20)) and group[20:40] == list(range(60, 80)) and group[40:] == list(range(120, 125)), group
mixed = times([-9, 5] * 25)
assert mixed[1::2] == list(range(25)), "the group does not hold up the person"
assert mixed[0::2][19:22] == [19, 60, 61]
assert times([]) == []` },
      [B('احفظ لكل محادثة قائمة أوقاتها السابقة.', 'Keep a list of the earlier times for each chat.'), B('الوقت التالي هو الأكبر من اثنين: آخر وقت + 1، وللمجموعة وقت الرسالة التي قبل 20 رسالة + 60.', 'The next time is the larger of two: the last time + 1, and for a group the time of the message 20 before it, + 60.')],
      `def times(chats):
    before, found = {}, []
    for chat in chats:
        sent = before.setdefault(chat, [])
        second = sent[-1] + 1 if sent else 0
        if chat < 0 and len(sent) >= 20:
            second = max(second, sent[-20] + 60)
        sent.append(second)
        found.append(second)
    return found`)
  ],
  code: [
    C(B('`tg.py`: ما نحتاج إليه من Telegram (يحتاج إلى `outside.py`)', '`tg.py`: what we need from Telegram (it needs `outside.py`)'), `"""tg.py: what we need from Telegram, and no more. It talks to Telegram, or to play_tg.py."""
import logging
from html import escape

import httpx

from outside import Later, Refused, ask, told

logging.getLogger("httpx").setLevel(logging.WARNING)            # it writes each address into the log, and our token is a part of the address


def telegram(token: str, transport: httpx.BaseTransport | None = None) -> httpx.Client:
    """The line to Telegram, or to the play, if that is the transport."""
    return httpx.Client(base_url=f"https://api.telegram.org/bot{token}/", timeout=65, transport=transport)


def safe(text: str) -> str:
    """Words of other people, inside a message of ours."""
    return escape(text, quote=False)


class Telegram:
    def __init__(self, line: httpx.Client) -> None:
        self.line = line

    def _ask(self, method: str, harmless: bool = True, **body):
        answer = ask(self.line, "POST", method, harmless, json={name: value for name, value in body.items() if value})
        says = told(answer)
        if says.get("ok"):
            return says["result"]
        text = says.get("description", f"a strange answer ({answer.status_code})")
        if answer.status_code == 429:
            raise Later(text, float(says.get("parameters", {}).get("retry_after", 30)))
        raise Refused(f"{method}: {text}")

    def who(self) -> str:
        """Who are we? It changes nothing, so it is good for a check."""
        return self._ask("getMe")["username"]

    def news(self, after: int, wait: int = 50) -> list[dict]:
        """What came after number \`after\`. Telegram forgets all that is before it. With no news it holds the line, for \`wait\` seconds."""
        return self._ask("getUpdates", offset=after + 1, timeout=wait, allowed_updates=["message", "callback_query"])

    def say(self, chat: str, text: str, buttons: dict[str, str] | None = None, about: str = "") -> str:
        """A new message. Returns its number. buttons: {"yes": "Order", "no": "Not now"}, and \`about\` comes back with the press."""
        return str(self._ask("sendMessage", harmless=False, chat_id=chat, text=text, parse_mode="HTML", reply_markup=rows(buttons, about))["message_id"])

    def change(self, chat: str, number: str, text: str, buttons: dict[str, str] | None = None, about: str = "") -> None:
        try:
            self._ask("editMessageText", chat_id=chat, message_id=int(number), text=text, parse_mode="HTML", reply_markup=rows(buttons, about))
        except Refused as error:
            if "message is not modified" not in str(error):     # it looks like that already, so all is well
                raise

    def thanks(self, answer: str, text: str = "") -> None:
        """Each press needs this, or its button goes on spinning. The text is a short note, for the person who pressed."""
        try:
            self._ask("answerCallbackQuery", callback_query_id=answer, text=text[:200])
        except Refused:
            pass                                                # too late for a note, and nothing else is lost


def rows(buttons: dict[str, str] | None, about: str) -> dict | None:
    """One row of buttons. What comes back is at most 64 bytes, so it is the number of a question and never its text."""
    if not buttons:
        return None
    row = [{"text": label, "callback_data": f"{choice}:{about}"} for choice, label in buttons.items()]
    if any(len(one["callback_data"].encode()) > 64 for one in row):
        raise ValueError(f"too long for a button: {about!r}")
    return {"inline_keyboard": [row]}


def heard(update: dict) -> dict[str, str] | None:
    """One piece of news, in our own words. All of it comes from a stranger, until you know who it is."""
    if press := update.get("callback_query"):
        choice, _, about = press.get("data", "").partition(":")
        place = press.get("message", {})
        return {"who": str(press["from"]["id"]), "choice": choice, "about": about, "answer": press["id"], "text": "",
                "chat": str(place.get("chat", {}).get("id", "")), "message": str(place.get("message_id", ""))}
    if (message := update.get("message")) and "text" in message and "from" in message:
        return {"who": str(message["from"]["id"]), "choice": "", "about": "", "answer": "", "text": message["text"],
                "chat": str(message["chat"]["id"]), "message": str(message["message_id"])}
    return None                                                 # a picture, a new member, and much more`, { show: 1 }),
    C(B('`listen.py`: كل خبر مرة واحدة', '`listen.py`: each piece of news once'), `"""listen.py: asks Telegram for news, and gives each piece to \`handle\` once, even if the computer falls in the middle."""
import sqlite3
import time
from collections.abc import Callable

from tg import Telegram, heard

TABLE = "CREATE TABLE IF NOT EXISTS heard (number INTEGER PRIMARY KEY, at REAL NOT NULL)"
DAYS = 86_400


def listen(tg: Telegram, db: sqlite3.Connection, handle: Callable[[sqlite3.Connection, dict[str, str]], None], wait: int = 50, now: Callable[[], float] = time.time) -> int:
    """One round. \`handle\` only writes into the database, in the same transaction as the number. Returns how many pieces were new."""
    db.execute("DELETE FROM heard WHERE at < ?", (now() - 6 * DAYS,))               # after a week without news, Telegram begins at another number
    after = db.execute("SELECT coalesce(max(number), -1) FROM heard").fetchone()[0]
    new = 0
    for update in tg.news(after, wait):
        db.execute("BEGIN IMMEDIATE")
        try:
            if db.execute("INSERT OR IGNORE INTO heard VALUES (?, ?)", (update["update_id"], now())).rowcount:
                new += 1
                if found := heard(update):
                    handle(db, found)
            db.execute("COMMIT")
        except BaseException:
            db.execute("ROLLBACK")
            raise
    return new                                                                      # the next round tells Telegram that we have these`, { show: 1 }),
    C(B('`play_tg.py`: ‏Telegram للتدريب، بلا حساب', '`play_tg.py`: a practice Telegram, with no account'), `"""play_tg.py: a Telegram on your own computer, with people who write and press, and one bot. It has the habits of the real one. No account, and no internet.
One thing is different: with no news, getUpdates answers at once, and does not wait."""
import json
import re
import time
from collections.abc import Callable
from html import unescape

import httpx

TAG = re.compile(r"</?(b|i|u|s|code|pre|blockquote)>|<a href=\\"[^\\"]*\\">|</a>")


class PlayTelegram:
    def __init__(self, token: str = "1:play", started: tuple[int, ...] = (), a_second: int = 1, clock: Callable[[], float] = time.time) -> None:
        """started: who has opened a chat with our bot. It cannot write to anybody else."""
        self.token, self.started, self.a_second, self.clock = token, set(started), a_second, clock
        self.waiting: list[tuple[float, dict]] = []                       # the news that our bot has not confirmed
        self.messages: list[dict] = []
        self.spinning: set[str] = set()                                   # buttons with a progress bar, as we have not answered
        self.notes: list[str] = []                                        # the short notes that people saw after a press
        self.webhook, self.number, self.query = "", 500_000_000, 0
        self.does = {"getMe": self.me, "getUpdates": self.updates, "sendMessage": self.send, "editMessageText": self.edit, "answerCallbackQuery": self.answer}

    def __call__(self, request: httpx.Request) -> httpx.Response:
        _, bot, method = request.url.path.split("/")
        if bot != f"bot{self.token}":
            return self.no(401, "Unauthorized")
        if method not in self.does:
            return self.no(404, "Not Found")
        return self.does[method](json.loads(request.content or b"{}"))

    # ----- what people do -----
    def writes(self, who: int, text: str, name: str = "somebody") -> None:
        if text.startswith("/start"):
            self.started.add(who)
        self.messages.append({"chat": who, "id": len(self.messages) + 1, "at": self.clock(), "text": text, "buttons": {}, "ours": False})
        self.happens({"message": {"message_id": len(self.messages), "date": int(self.clock()), "text": text,
                                  "from": {"id": who, "is_bot": False, "first_name": name}, "chat": {"id": who, "type": "private", "first_name": name}}})

    def press(self, who: int, message: int, data: str, name: str = "somebody") -> str:
        """\`data\` is what the app of that person sends. Whoever changes the app can send anything, so nothing is checked here."""
        self.query += 1
        self.spinning.add(str(self.query))
        old = self.messages[message - 1]
        self.happens({"callback_query": {"id": str(self.query), "from": {"id": who, "is_bot": False, "first_name": name}, "chat_instance": "play", "data": data,
                                         "message": {"message_id": message, "date": int(old["at"]), "text": old["text"], "chat": {"id": old["chat"], "type": "private"}}}})
        return str(self.query)

    def happens(self, what: dict) -> None:
        self.number += 1
        self.waiting.append((self.clock(), {"update_id": self.number} | what))

    # ----- what our bot asks for -----
    def me(self, body: dict) -> httpx.Response:
        return self.yes({"id": 1, "is_bot": True, "first_name": "Price assistant", "username": "price_play_bot"})

    def updates(self, body: dict) -> httpx.Response:
        if self.webhook:
            return self.no(409, "Conflict: can't use getUpdates method while webhook is active; use deleteWebhook to delete the webhook first")
        self.waiting = [(at, one) for at, one in self.waiting if one["update_id"] >= body.get("offset", 0) and self.clock() - at < 86_400]
        return self.yes([one for _, one in self.waiting][:body.get("limit", 100)])

    def send(self, body: dict) -> httpx.Response:
        chat, now = int(body["chat_id"]), self.clock()
        if chat not in self.started:
            return self.no(403, "Forbidden: bot can't initiate conversation with a user")
        if wrong := self.wrong(body):
            return wrong
        if sum(one["ours"] and one["chat"] == chat and now - one["at"] < 1 for one in self.messages) >= self.a_second:
            return self.no(429, "Too Many Requests: retry after 1", {"retry_after": 1})
        self.messages.append({"chat": chat, "id": len(self.messages) + 1, "at": now, "text": body["text"], "buttons": self.buttons(body), "ours": True})
        return self.yes(self.shown(self.messages[-1]))

    def edit(self, body: dict) -> httpx.Response:
        old = next((one for one in self.messages if one["ours"] and (one["chat"], one["id"]) == (int(body["chat_id"]), body["message_id"])), None)
        if old is None:
            return self.no(400, "Bad Request: message to edit not found")
        if wrong := self.wrong(body):
            return wrong
        if (old["text"], old["buttons"]) == (body["text"], self.buttons(body)):
            return self.no(400, "Bad Request: message is not modified: specified new message content and reply markup are exactly the same as a current content and reply markup of the message")
        old |= {"text": body["text"], "buttons": self.buttons(body)}
        return self.yes(self.shown(old))

    def answer(self, body: dict) -> httpx.Response:
        if body["callback_query_id"] not in self.spinning:
            return self.no(400, "Bad Request: query is too old and response timeout expired or query ID is invalid")
        self.spinning.discard(body["callback_query_id"])
        self.notes.append(body.get("text", ""))
        return self.yes(True)

    def wrong(self, body: dict) -> httpx.Response | None:
        plain = TAG.sub("", body.get("text", "")) if body.get("parse_mode") == "HTML" else body.get("text", "")
        if not plain.strip():
            return self.no(400, "Bad Request: message text is empty")
        if body.get("parse_mode") == "HTML" and "<" in plain:
            return self.no(400, f"Bad Request: can't parse entities: Unsupported start tag at byte offset {body['text'].index('<')}")
        if len(plain) > 4096:
            return self.no(400, "Bad Request: message is too long")
        if any(not 1 <= len(data.encode()) <= 64 for data in self.buttons(body)):
            return self.no(400, "Bad Request: BUTTON_DATA_INVALID")
        return None

    @staticmethod
    def buttons(body: dict) -> dict[str, str]:
        return {one["callback_data"]: one["text"] for row in body.get("reply_markup", {}).get("inline_keyboard", []) for one in row}

    @staticmethod
    def shown(one: dict) -> dict:
        return {"message_id": one["id"], "date": int(one["at"]), "text": unescape(TAG.sub("", one["text"])), "chat": {"id": one["chat"], "type": "private"}}

    @staticmethod
    def yes(result: object) -> httpx.Response:
        return httpx.Response(200, json={"ok": True, "result": result})

    @staticmethod
    def no(code: int, text: str, more: dict | None = None) -> httpx.Response:
        return httpx.Response(code, json={"ok": False, "error_code": code, "description": text} | ({"parameters": more} if more else {}))`, { show: 1 }),
    C(B('`try_tg.py`: سؤال، وغريب، وضغطتان', '`try_tg.py`: a question, a stranger, and two presses'), `"""try_tg.py: a bot that asks one person, and hears a stranger, too. With no account:   python try_tg.py
Your own bot:   put its token into the environment as TELEGRAM_TOKEN, run   python try_tg.py real   and write something to your bot"""
import os
import sqlite3
import sys

import httpx

from listen import TABLE, listen
from outside import Outside
from play_tg import PlayTelegram
from tg import Telegram, safe, telegram

db = sqlite3.connect(":memory:", autocommit=True)
db.execute(TABLE)
db.execute("CREATE TABLE answers (about TEXT PRIMARY KEY, choice TEXT, who TEXT)")
HUDA, later = "1001", []


def handle(db: sqlite3.Connection, news: dict[str, str]) -> None:
    """Writes into the database. What goes out to people comes after the transaction."""
    if news["who"] != HUDA:
        later.append((news, ""))                                                    # a stranger hears nothing
    elif news["choice"]:
        first = db.execute("INSERT OR IGNORE INTO answers VALUES (?, ?, ?)", (news["about"], news["choice"], news["who"])).rowcount
        later.append((news, "Thank you." if first else "It was decided before."))


if sys.argv[1:] == ["real"]:
    bot = Telegram(telegram(os.environ["TELEGRAM_TOKEN"]))
    try:
        print("we are", bot.who(), "- write something to it. Ctrl+C ends this.")
        while True:
            listen(bot, db, lambda db, news: print(news))
    except (Outside, KeyboardInterrupt) as error:
        raise SystemExit(f"{type(error).__name__}: {error}")

play = PlayTelegram(started=(1001,))
bot = Telegram(telegram("1:play", httpx.MockTransport(play)))
number = bot.say(HUDA, f"<b>{safe('Chair <5% off>')}</b>: 3 left. Order 20?", {"order": "Order 20", "no": "Not now"}, about="Q-7")
print("the chat:", play.messages[0]["text"], play.messages[0]["buttons"])

play.writes(666, "/start", "Huda")                                                  # a stranger, with the name of Huda
play.press(666, int(number), "order:Q-7", "Huda")
play.press(1001, int(number), "order:Q-7", "Huda")
play.press(1001, int(number), "no:Q-7", "Huda")
print("news:", listen(bot, db, handle), "- and in the next round:", listen(bot, db, handle))
for news, text in later:
    if news["answer"]:
        bot.thanks(news["answer"], text)                                            # always, or the button goes on spinning
about, choice, who = db.execute("SELECT * FROM answers").fetchone()
bot.change(HUDA, number, f"<b>{safe('Chair <5% off>')}</b>: 20 ordered.")
bot.change(HUDA, number, f"<b>{safe('Chair <5% off>')}</b>: 20 ordered.")           # twice does no harm
print("decided:", about, choice, "by", who, "- notes:", play.notes, "- still spinning:", len(play.spinning))
print("the chat:", play.messages[0]["text"], play.messages[0]["buttons"])`, { show: 1 })
  ],
  words: [
    W('long polling', 'سؤال يمسك الخادم خطه حتى يحدث شيء', 'a question that the server holds until something happens', 'With long polling the answer comes at once, and we ask only once a minute.'),
    W('update id', 'رقم كل خبر يصل إلى البوت', 'the number of each piece of news for a bot', 'We keep the update id in the same transaction as the work.'),
    W('inline keyboard', 'أزرار تحت الرسالة نفسها', 'buttons below the message itself', 'The inline keyboard has two buttons.'),
    W('callback data', 'نص صغير يرجع مع الضغطة', 'a small text that comes back with a press', 'The callback data is at most 64 bytes long.'),
    W('deep link', 'رابط يفتح التطبيق ومعه رمز', 'a link that opens an app and gives it a code', 'Huda opened the deep link, and now we know the number.'),
    W('supergroup', 'مجموعة كبيرة في Telegram لها رقم جديد', 'a large group in Telegram, with a new number', 'When a group becomes a supergroup, its number changes.')
  ],
  read: [
    R('Telegram Bot API: Getting updates', 'https://core.telegram.org/bots/api#getting-updates', 'اقرأ `Update` و`getUpdates` و`setWebhook`، ولا تقرأ بقية الصفحة.', 'Read `Update`, `getUpdates` and `setWebhook`, and not the rest of the page.'),
    R('Telegram: Deep linking', 'https://core.telegram.org/bots/features#deep-linking', 'اقرأ الجزء عن المحادثات الخاصة ومعامل `start`.', 'Read the part on private chats and the parameter `start`.')
  ],
  challenge: B('اصنع بوتاً صغيراً لبيتك أو لفريقك يسأل كل مساء سؤالاً واحداً بزرين، مثل: «هل نشتري الخبز غداً؟». شخصان يعرفهما البوت، دخل كل منهما بدعوة. أول جواب يقرر، والثاني يسمع من قرر. ثم حاول كسره مع `play_tg.py`: أوقف البرنامج بين الخبر والعمل بـ `raise` في وسط `handle`، واكتب إليه من رقم غريب، واضغط زراً لا وجود له، وأطفئه يوماً كاملاً. بعد كل واحدة قل: ماذا رأى الناس، وماذا في القاعدة؟',
    'Make a small bot for your home or your team that asks one question with two buttons each evening, such as: “Do we buy bread tomorrow?”. It knows two people, and each of them came in with an invitation. The first answer decides, and the second person hears who decided. Then try to break it with `play_tg.py`: stop the program between the news and the work, with a `raise` in the middle of `handle`. Write to it from a strange number, press a button that does not exist, and switch it off for a whole day. After each of these, say what the people saw, and what is in the database.'),
  quiz: [
    Q(B('أُطفئ جهاز البوت من ظهر الجمعة إلى صباح الأحد. أي ضغطات تصلك؟', 'The computer of the bot was off from Friday noon to Sunday morning. Which presses do you get?'),
      [B('ضغطات آخر 24 ساعة', 'Those of the last 24 hours'), B('كلها، بترتيبها', 'All of them, in their order'), B('آخر ضغطة وحدها', 'Only the very last one'), B('لا شيء منها أبداً', 'None of them at all')],
      B('يحفظ Telegram الأخبار 24 ساعة ثم ينساها. لذلك يبقى السؤال مفتوحاً عندك حتى يأتي جوابه.', 'Telegram keeps the news for 24 hours and then forgets it. So a question stays open on your side until its answer comes.')),
    Q(B('منذ أمس يجيب `getUpdates` بـ `409`. ما السبب المرجّح؟', 'Since yesterday `getUpdates` has answered with a `409`. What is the likely reason?'),
      [B('ضبط أحدهم webhook لهذا البوت', 'Somebody has set a webhook for this bot'), B('صارت الأخبار أكثر من مئة', 'There are more than a hundred pieces of news'), B('تغيّر مفتاح البوت عند BotFather', 'The key was changed at BotFather'), B('لم يضغط أحد Start منذ يوم', 'Nobody has pressed Start for a day')],
      B('الطريقان لا يجتمعان. احذف الـ webhook بـ `deleteWebhook`، أو اسمع منه. والمفتاح الخاطئ جوابه `401`.', 'The two ways do not go together. Remove the webhook with `deleteWebhook`, or listen there. A wrong key gets a `401`.')),
    Q(B('رقم الخبر والطلب في معاملة واحدة، وانقطعت الكهرباء في وسطها. ماذا بعد التشغيل؟', 'The number of the news and the order are in one transaction, and the power goes off in the middle. What happens after the start?'),
      [B('يأتي الخبر مرة أخرى ويُنفّذ', 'The news comes again, and is done'), B('يوجد طلب، وليس معه رقم الخبر', 'There is an order without a number'), B('ضاع الخبر، ورقمه محفوظ', 'The news is lost, and its number is there'), B('يُنفّذ الطلب مرتين', 'The order is done twice')],
      B('لم يحدث منهما شيء، فالرقم ليس عندنا، و`offset` يطلب الخبر من جديد. هذا معنى المعاملة الواحدة.', 'Neither of the two has happened, so we do not have the number, and the `offset` asks for it again. This is what one transaction means.')),
    Q(B('ماذا تضع في `callback_data`؟', 'What do you put into `callback_data`?'),
      [B('الاختيار ورقم السؤال', 'The choice, and the number of the question'), B('السعر حتى لا تسأل القاعدة', 'The price, to save a look into the database'), B('نص السؤال كما يراه الإنسان', 'The text of the question as people see it'), B('رقم الإنسان ليثبت من هو', 'The number of the person, as a proof')],
      B('هو 64 بايت على الأكثر، ويستطيع تطبيق معدّل أن يرسل فيه ما يشاء. فالحقيقة في قاعدتك، والزر يحمل رقمها.', 'It is 64 bytes at most, and a changed app can send anything in it. So the truth is in your database, and the button carries its number.')),
    Q(B('وصلت رسالة من «Huda». متى تعرف أنها هدى؟', 'A message comes from “Huda”. When do you know that it is Huda?'),
      [B('حين يكون `from.id` عندك من قبل', 'When you already have its `from.id`'), B('حين يطابق الاسم والصورة', 'When the name and the picture are right'), B('حين تبدأ الرسالة بـ `/start`', 'When the message begins with `/start`'), B('حين تكتب من محادثة خاصة', 'When it comes from a private chat')],
      B('الاسم والصورة يختارهما كل إنسان لنفسه. الرقم يعطيه Telegram، وعرفته أنت أول مرة برابط فيه رمز.', 'People choose their name and their picture. The number is given by Telegram, and you learned it the first time by a link with a code.')),
    Q(B('لم يطبع كودك المفتاح أبداً، وهو في السجل. من كتبه؟', 'Your code never prints the key, and it is in the log. Who wrote it?'),
      [B('‏httpx، لأنه يكتب كل عنوان', 'httpx, as it writes down each address'), B('‏Telegram، في كل جواب', 'Telegram, in each of its answers'), B('‏SQLite، مع كل معاملة', 'SQLite, with each transaction'), B('بايثون، في كل مرة يبدأ فيها البرنامج', 'Python, each time the program starts again')],
      B('المفتاح جزء من العنوان، وhttpx يكتب سطراً لكل طلب على مستوى `INFO`. ارفع مستواه، وضع مرشّحاً على السجل كله.', 'The key is a part of the address, and httpx writes a line for each request at the level `INFO`. Raise its level, and put a filter on the whole log.')),
    T(B('ماذا يطبع هذا؟\n\n```python\nprint(len("نعم".encode()))\n```', 'What does this print?\n\n```python\nprint(len("نعم".encode()))\n```'),
      ['6'],
      B('ثلاثة حروف، وكل حرف عربي بايتان في UTF-8. وحد الزر 64 بايت، أي نحو 32 حرفاً عربياً.', 'Three letters, and each Arabic letter is two bytes in UTF-8. The limit of a button is 64 bytes, so about 32 Arabic letters.'), null,
      'print(len("نعم".encode()))'),
    T(B('أكبر `update_id` عندك هو 731. أي `offset` تطلبه الآن؟', 'The highest `update_id` that you have is 731. Which `offset` do you ask for now?'),
      ['732'],
      B('أكبر رقم + 1. بهذا الطلب يعرف Telegram أن 731 وما قبله عندك، فينساها.', 'The highest number, plus 1. This request tells Telegram that you have 731 and all before it, and it forgets them.')),
    O(B('ضغطت هدى زراً. رتّب ما يفعله البوت.', 'Huda presses a button. Put what the bot does in order.'),
      [B('يستلم الخبر من `getUpdates`', 'It gets the news from `getUpdates`'), B('يفتح معاملة، ويكتب رقم الخبر', 'It opens a transaction, and writes the number of the news'), B('يكتب القرار في المعاملة نفسها', 'It writes the decision, in the same transaction'), B('`COMMIT`', '`COMMIT`'), B('يجيب الضغطة ويغيّر الرسالة', 'It answers the press, and changes the message'), B('يطلب ما بعد هذا الرقم', 'It asks for what comes after this number')],
      B('ما يخرج إلى الناس يأتي بعد `COMMIT`، لأنه لا يعود. والطلب التالي هو الذي يقول لـ Telegram: هذا عندي.', 'What goes out to people comes after the `COMMIT`, as it cannot come back. And the next request is what tells Telegram: I have this one.'))
  ]
};
