// Python week 36, day 4 — integrations that hold: one small shape for each service and the same questions for all, money and keys at the border, a table of messages (once, or an honest “unknown”), bad hours and a brake, and changing keys without a stop.
// Checked 2027-01-01 with Python 3.14.10 and httpx 0.29.0 and 0.28.1, and the official pages of Google Cloud (key rotation), Stripe and Moyasar (amounts, keys of ours), Slack and Telegram (tokens). No account was used.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تكامل تعتمد عليه', 'An integration that you can rely on'),
  goal: B('يقول برنامجك كل شيء مرة واحدة، أو يقول بصدق: «لا أعرف». وينتقل من Slack إلى Telegram بسطر واحد، ويعيش ساعة سيئة عند خدمة غيرك، ويتغيّر مفتاحه وهو يعمل.',
    'Your program says each thing once, or says honestly: “I do not know”. It moves from Slack to Telegram with one line, lives through a bad hour at somebody else’s service, and gets a new key while it works.'),
  learn: [
    L(B('شكل واحد، وثلاثة أماكن', 'One shape, and three places'),
      B('ماذا يحتاج برنامجك من Slack؟ ثلاثة أشياء: من نحن (`who`)، وقُل (`say`)، وغيّر (`change`). وهذا ما يحتاج إليه من Telegram أيضاً، لذلك أعطينا الصنفين الأسماء نفسها في اليومين الماضيين. هذا **شكل** واحد، كما في `Protocol` من الأسبوع 17، وقلب برنامجك لا يعرف غيره.\n\n**ماذا تكسب؟**\n\n- **مكان ثالث، هو الورق:** `Paper` تطبع ولا ترسل شيئاً. أول تشغيل لكل برنامج جديد عليها: تقرأ ما كان سيصل إلى الناس. ثم قناة للتجارب، ثم الناس.\n- الانتقال من Slack إلى Telegram سطر في الإعدادات.\n- اختبارات بلا شبكة.\n\n**وفي الشكل ما تستعمله وحده.** الخط العريض يُكتب في كل منهما بطريقة، والخيوط عند Slack فقط، فتركناهما خارجه. والعلامات الثلاث التي تغيّرها `safe` هي نفسها عند الاثنين، فنص واحد يصلح لهما.\n\n**لكن البديل قد يكذب عليك.** في المثال `Yes` تقول «نعم» لكل شيء، ومرّ البرنامج عليها بلا خطأ. ثم سألنا الثلاثة الأسئلة الأربعة نفسها، فظهر الفرق. هذا هو **contract test**: ما يعتمد عليه برنامجك، مكتوباً أسئلة يُسأل عنها البديل والحقيقي معاً.\n\nفي `test_channels.py` خمسة أسئلة، وتُسأل للخدمة الحقيقية مرة في الأسبوع، في قناة للتجارب. وحين كتبناها فشل أحدها في أول مرة: رسالتان في ثانية واحدة، والثانية رفضها البديلان معاً، كما يقول توثيق Slack وTelegram. كنا قد نسينا ذلك.',
        'What does your program need from Slack? Three things: who are we (`who`), say it (`say`), and change it (`change`). It needs the same from Telegram, and that is why the two classes got the same names in the last two days. This is one **shape**, like the `Protocol` of week 17, and the heart of your program knows nothing else.\n\n**What do you gain?**\n\n- **A third place, and it is paper:** `Paper` prints, and sends nothing. The first run of each new program goes there, and you read what people would have got. Then comes a channel for tests, and then the people.\n- To move from Slack to Telegram is one line in the settings.\n- Tests need no network.\n\n**The shape has only what you use.** Bold letters are written in a different way in each of the two, and only Slack has threads, so we left both out. The three signs that `safe` changes are the same in both, so one text is good for both.\n\n**But a stand-in may lie to you.** In the example `Yes` says “yes” to everything, and the program ran on it without an error. Then we asked all three the same four questions, and there was the difference. This is a **contract test**: what your program relies on, written as questions, and both the stand-in and the real service have to answer them.\n\n`test_channels.py` has five questions, and the real service is asked as well: once a week, in a channel for tests. When we wrote them, one of them failed on its first run: two messages within a second, and both practice services refused the second one, just as the documentation of Slack and Telegram says. We had forgotten that.'),
      `"""One program, and three places where people read. Then the same four questions for each of the places."""


class Refused(Exception): ...


class Paper:                                          # it prints, and sends nothing
    def __init__(self, show=print): self.messages, self.show = {}, show
    def say(self, place, text):
        number = str(len(self.messages) + 1)
        self.messages[number] = text
        self.show(f"   [{place}] {text}")
        return number
    def change(self, place, number, text):
        if number not in self.messages: raise Refused(f"there is no message {number}")
        self.messages[number] = text
        self.show(f"   [{place}] message {number} is now: {text}")


class Telegram(Paper):                                # a practice Telegram: the same shape, and its limit
    def say(self, place, text):
        if len(text) > 4096: raise Refused("message is too long")
        return super().say(place, text)


class Yes:                                            # “good enough for the tests”: it says yes to everything
    def __init__(self, show=print): pass
    def say(self, place, text): return 1
    def change(self, place, number, text): pass


def evening(channel):                                 # our program. It does not know who is listening
    number = channel.say("Huda", "Chair: 3 left. Order 20?")
    channel.change("Huda", number, "Chair: 20 ordered.")


def refuses(what):
    try: what()
    except Refused: return True
    return False


QUESTIONS = {
    "is the number a text?": lambda c: isinstance(c.say("test", "one"), str),
    "two messages, two numbers?": lambda c: c.say("test", "one") != c.say("test", "one"),
    "does it know its messages?": lambda c: refuses(lambda: c.change("test", "999", "who?")),
    "are 5,000 letters too many?": lambda c: refuses(lambda: c.say("test", "x" * 5000)),
}
for place in (Paper, Telegram, Yes):
    print(f"{place.__name__}:")
    evening(place())                                  # no error, in any of the three
print(f"\\n{'':28}{'Paper':10}{'Telegram':10}Yes")
for question, ask in QUESTIONS.items():
    print(f"{question:28}" + "".join(f"{'yes' if ask(place(show=lambda line: None)) else 'NO':10}" for place in (Paper, Telegram, Yes)).rstrip())`,
      B('اختبر فريق تذكيرات العيادة مع بديل يقبل كل شيء، ونجح 140 اختباراً. في أول صباح حقيقي رفض Telegram أطول رسالة، وهي قائمة مواعيد اليوم كلها، فلم يعرف أي طبيب من سيأتي.', 'A team tested the reminders of a clinic with a stand-in that took everything, and 140 tests passed. On the first real morning Telegram refused the longest message, the list of all appointments, and no doctor knew who was coming.'), { run: 1 }),
    L(B('أرقام تعبر الحدود', 'Numbers that cross a border'),
      B('خدمة الدفع لا تأخذ «19.99». تريد **عدداً صحيحاً بأصغر وحدة في العملة**: الريال 100 هللة، فالمبلغ 1999. هكذا في توثيق Moyasar وStripe، وعند أكثر الخدمات.\n\nوالخطأ المشهور هو `price * 100`. انظر ماذا فعل:\n\n- ‏19.99 ريال صارت **1998** هللة، لأن `float` يحفظ 19.99 أصغر بقليل. هللة ناقصة هنا وهناك، فلا يتطابق الحسابان أبداً.\n- ‏4.500 دينار كويتي صارت 450. والدينار **1000 فلس**، ومثله في البحرين والأردن، والريال العُماني 1000 بيسة. فيدفع الزبون عُشر الثمن.\n- والين الياباني لا كسور له، فصار الثمن مئة ضعف.\n\nالعلاج سطران: `Decimal` من **نص**، وجدول يقول كم خانة بعد الفاصلة لكل عملة (المعيار ISO 4217). والمبلغ لا يسافر وحده: معه عملته دائماً.\n\n**وإن ضاع الجواب؟** طلبت 250 ريالاً وانقطع الخط. هل دُفعت؟ هذه `Unknown`، والمال لا يحتمل التخمين. لذلك تقبل خدمات الدفع **مفتاحاً من عندك**:\n\n- عند Stripe الترويسة `Idempotency-Key`: الطلب الثاني بالمفتاح نفسه لا يدفع شيئاً، ويعيد الجواب الأول. ويعيش المفتاح يوماً على الأقل.\n- وعند Moyasar الحقل `given_id`، ويصير رقم الدفعة نفسها، فتسأل عنها به.\n\nاصنع المفتاح مع الطلب، واحفظه في القاعدة **قبل** أن ترسل. ومن صنع مفتاحاً جديداً في كل محاولة فكأنه بلا مفتاح: في المثال دفع الزبون مرتين.',
        'A payment service does not take “19.99”. It wants a **whole number in the smallest unit of the currency**: a riyal has 100 halalas, so the amount is 1999. That is how it stands in the documentation of Moyasar and of Stripe, and it is so at most services.\n\nThe best known mistake is `price * 100`. Look at what it did:\n\n- 19.99 riyals became **1998** halalas, as a `float` keeps 19.99 a little too small. A halala is missing here and there, and the two accounts never agree.\n- 4.500 dinars of Kuwait became 450. A dinar has **1000 fils**, in Bahrain and Jordan, too, and the riyal of Oman has 1000 baisa. So the customer pays a tenth of the price.\n- The Japanese yen has no smaller coins, so the price was a hundred times too high.\n\nThe cure is two lines: a `Decimal` from a **text**, and a table that says how many digits each currency has after the point (the standard is ISO 4217). And an amount never travels alone: its currency is always with it.\n\n**What if the answer gets lost?** You asked for 250 riyals, and the line broke. Was it paid? This is an `Unknown`, and with money you cannot guess. So payment services take **a key of your own**:\n\n- At Stripe it is the header `Idempotency-Key`: a second request with the same key pays nothing, and gives the first answer again. The key lives for a day at least.\n- At Moyasar it is the field `given_id`. It becomes the number of the payment itself, so you can ask about it.\n\nMake the key together with the order, and save it in the database **before** you send. Whoever makes a new key for each try might as well have none: in the example the customer has paid twice.'),
      `"""What does 19.99 riyals look like for a payment service? And what if its answer gets lost?"""
from decimal import Decimal

AFTER_THE_POINT = {"SAR": 2, "AED": 2, "KWD": 3, "BHD": 3, "JPY": 0}            # ISO 4217


def smallest(price: str, currency: str) -> int:
    """“19.99” riyals are 1999 halalas, and “4.500” dinars of Kuwait are 4500 fils. Only whole numbers go out."""
    exact = Decimal(price).scaleb(AFTER_THE_POINT[currency])
    if exact != int(exact):
        raise ValueError(f"{price} {currency} has too many digits after the point")
    return int(exact)


for price, currency in (("19.99", "SAR"), ("4.500", "KWD"), ("1200", "JPY")):
    print(f"{price:>6} {currency}:  times 100 makes {int(float(price) * 100):>7},  right is {smallest(price, currency):>5}")


class Payments:
    """A payment service, played. It knows our keys: with a key that it has seen, it pays nothing, and gives the old answer."""
    def __init__(self): self.paid, self.lose = {}, True
    def pay(self, key: str, amount: int, currency: str) -> str:
        self.paid.setdefault(key, (amount, currency))
        if self.lose:
            self.lose = False
            raise TimeoutError                                                  # it was paid, and the answer got lost
        return f"paid: {key}"


def try_twice(service, keys) -> str:
    for key in keys:
        try: return service.pay(key, smallest("250.00", "SAR"), "SAR")
        except TimeoutError: pass
    return "?"


for name, keys in {"a new key for each try": ["k-81", "k-82"], "the key of the order": ["order-7", "order-7"]}.items():
    service = Payments()
    answer = try_twice(service, keys)
    print(f"{name:23} -> {answer:14} the customer has paid {sum(amount for amount, _ in service.paid.values()) / 100:.2f}")`,
      B('باع متجر إلى الكويت أول مرة في رمضان، وضُربت الأسعار في 100 كما في السعودية. خرجت 340 علبة تمر بعُشر ثمنها قبل أن يقرأ أحد كشف البنك.', 'A shop sold to Kuwait for the first time in Ramadan, and the prices were multiplied by 100, as at home. 340 boxes of dates had left for a tenth of their price before anybody read the bank statement.'), { run: 1 }),
    L(B('مرة واحدة، أو: لا أعرف', 'Once, or: I do not know'),
      B('ليس في توثيق Slack وTelegram مفتاح كهذا لرسالة ترسلها مرتين. فماذا يرى الناس إن انقطعت الكهرباء لحظة الإرسال؟ في المثال ثلاث طرق:\n\n- **أرسل، ثم اكتب:** انقطعت بينهما، فوصلت الرسالة مرتين.\n- **اكتب، ثم أرسل:** انقطعت بينهما، فلم تصل، والجدول يقول «تمّ».\n- **اكتب «أُرسل الآن»، ثم أرسل، ثم اكتب «تمّ»:** بعد الانقطاع تجد `sending`، فتعرف أنك **لا تعرف**. هذا هو الجواب الصادق الوحيد.\n\nولا طريق رابعاً يضمن «مرة واحدة» عند خدمة لا تأخذ مفتاحك. فاسأل عن كل رسالة وأنت هادئ، قبل أن يحدث شيء: **أيهما أسوأ، مرتان أم ولا مرة؟**\n\n- سؤال بزرين ورقم، مثل `Q-7`: مرتان لا تضران، فأول جواب يقرر. أرسله من جديد.\n- «ادفع إلى المورد 5,000 ريال»: مرتان قد تعنيان 10,000. هنا يفتح إنسان القناة وينظر.\n\n**والرسالة تُكتب مع القرار**، في معاملته نفسها، سطراً في جدول. ثم يأتي من يرسل. اسم هذا النمط **transactional outbox**، وهو `outbox.py` في آخر الصفحة: `post` تكتب، و`send` ترسل واحدة، و`settle` لمن نظر بنفسه.\n\nوفيها فكرة صغيرة تريحك: الصف لا يقول «أرسل هذا»، بل «هكذا يجب أن تبدو الرسالة». إن تغيّر النص قبل أن تخرج، خرجت بالجديد. وإن تغيّر بعد ذلك، غُيّرت في مكانها.\n\n(مع `autocommit=True` لا تفعل `with db:` شيئاً، فاكتب `BEGIN` و`COMMIT` بنفسك.)',
        'The documentation of Slack and Telegram has no such key for a message that you send twice. So what do people see if the power goes off at the moment of sending? The example has three ways:\n\n- **Send, and then make the note:** it went off in between, and the message came twice.\n- **Make the note, and then send:** it went off in between, the message never came, and the table says “done”.\n- **Note “sending now”, send, and then note “done”:** after the power cut you find `sending`, and so you know that you **do not know**. It is the only honest answer.\n\nThere is no fourth way that promises “once” at a service that does not take your key. So ask about each message while you are calm, before anything happens: **which is worse, twice or never?**\n\n- A question with two buttons and a number, such as `Q-7`: twice does no harm, as the first answer decides. Send it again.\n- “Pay the supplier 5,000 SAR”: twice may mean 10,000. Here a person opens the channel and looks.\n\n**The message is written together with the decision**, in the same transaction, as a line in a table. Then the sender comes. This pattern is called a **transactional outbox**, and it is `outbox.py` at the end of this page: `post` writes, `send` sends one, and `settle` is for somebody who has looked.\n\nThere is a small idea in it that makes life easy. A row does not say “send this”, but “this is how the message should look”. If the text changes before it is out, it goes out with the new one. If it changes later, it is changed in its place.\n\n(With `autocommit=True`, a `with db:` does nothing. So write the `BEGIN` and the `COMMIT` yourself.)'),
      `"""The power goes off before the message leaves, or after it. What do people see, and what does our table say?"""
import sqlite3


class Power(BaseException): ...                       # nothing in the program can catch it


class Chat:                                           # a service with no key of ours, like Slack and Telegram
    def __init__(self, off): self.seen, self.off = 0, off
    def say(self):
        if self.off == "before it leaves": self.off = None; raise Power
        self.seen += 1
        if self.off == "after it has left": self.off = None; raise Power


def send_then_note(db, chat):
    for _ in db.execute("SELECT 1 FROM message WHERE state = 'waiting'").fetchall():
        chat.say()
        db.execute("UPDATE message SET state = 'done'")


def note_then_send(db, chat):
    for _ in db.execute("SELECT 1 FROM message WHERE state = 'waiting'").fetchall():
        db.execute("UPDATE message SET state = 'done'")
        chat.say()


def with_sending(db, chat):
    db.execute("UPDATE message SET state = 'unknown' WHERE state = 'sending'")          # we fell in the middle of this one
    for _ in db.execute("UPDATE message SET state = 'sending' WHERE state = 'waiting' RETURNING 1").fetchall():
        chat.say()
        db.execute("UPDATE message SET state = 'done'")


print(f"{'':16}{'the power goes off':20}{'people see':12}the table says")
for way in (send_then_note, note_then_send, with_sending):
    for off in ("never", "before it leaves", "after it has left"):
        db, chat = sqlite3.connect(":memory:", autocommit=True), Chat(off)
        db.execute("CREATE TABLE message (state TEXT)")
        db.execute("INSERT INTO message VALUES ('waiting')")
        for start in range(2):                        # the power comes back, and the program starts again
            try: way(db, chat)
            except Power: pass
        said = db.execute("SELECT state FROM message").fetchone()[0]
        true = (said, chat.seen) in (("done", 1), ("unknown", 0), ("unknown", 1))
        print(f"{way.__name__:16}{off:20}{chat.seen:<12}{said}{'' if true else '   <- not true'}")`,
      B('كان برنامج الرواتب يكتب «أُرسل» قبل أن يرسل. سقط الخادم في وسط القائمة، وقال التقرير إن 212 موظفاً وصلهم الإشعار، ولم يصل إلا إلى 90. ظن الباقون أن الراتب تأخر، واتصلوا كلهم في صباح واحد.', 'The payroll program wrote “sent” before it sent. The server fell in the middle of the list. The report said that 212 people had got their notice, and 90 had. The others thought that their pay was late, and all of them called on the same morning.'), { run: 1 }),
    L(B('ساعة سيئة، وليلة مجنونة', 'A bad hour, and a mad night'),
      B('**الساعة السيئة عند غيرك.** خدمتهم مغلقة 70 دقيقة، وعندك ثلاث رسائل، ولكل منها نهاية:\n\n- «اطلب 20 كرسياً؟» **تنتظر ثم تصل.** من سأل كل ثانية دق الباب 4,201 مرة. ومن ضاعف الانتظار حتى عشر دقائق دقه 13 مرة، ووصلت رسالته بعد الأولى بنصف دقيقة. وإن قالت الخدمة كم تنتظر، مثل `Retry-After`، فلا تسأل قبل ذلك.\n- «نفتح بعد ساعة» **فات وقتها.** حين يعود الخط صارت كذباً، فلا ترسلها. أعطِ كل رسالة وقتاً تنتهي فيه فائدتها: `until`.\n- «مخزون اليوم» إلى قناة أُغلقت: **أبداً.** لا تُعد المحاولة، ولا توقف ما بعدها. تبقى في القائمة التي يقرؤها إنسان، وهي `trouble`.\n\n**والليلة المجنونة عندك أنت.** تغيّرت صفحة متجر، فقرأ برنامجك 400 سعر خاطئ، وعنده 400 سؤال لهدى في الثالثة فجراً. لا خطأ في السجل، وكل سؤال منها سليم وحده.\n\nلذلك ضع **كابحاً** عند آخر باب: 20 رسالة جديدة في الساعة لكل مكان، مهما أراد البرنامج. الباقي ينتظر، ويصلك سطر واحد: «380 تنتظر». والتغيير في رسالة خرجت لا يوقفه الكابح، فهناك من ينتظره.\n\nوالكابح لا يعرف أي رسالة أهم، فهو حزام الأمان وليس السائق. السؤال الذكي يأتي قبله: أكثر من 20 سعراً في ليلة؟ اسأل سؤالاً واحداً: «هل أصدّق هذه الليلة؟».',
        '**The bad hour is at somebody else’s.** Their service is closed for 70 minutes, you have three messages, and each of them ends in its own way:\n\n- “Order 20 chairs?” **waits, and then arrives.** Whoever asked each second knocked 4,201 times. Whoever waited twice as long each time, up to ten minutes, knocked 13 times, and the message came half a minute after the first one. If the service says how long to wait, as with `Retry-After`, do not ask before that.\n- “We open in an hour” is **too late.** When the line is back it is a lie, so do not send it. Give each message a time after which nobody needs it: `until`.\n- “Stock of today” goes to a channel that was closed: **never.** Do not try again, and do not hold up those behind it. It stays in the list that a person reads, and that is `trouble`.\n\n**The mad night is your own.** The page of a shop has changed, your program has read 400 wrong prices, and at three in the morning it has 400 questions for Huda. There is no error in the log, and each question looks fine on its own.\n\nSo put a **brake** on the last door: 20 new messages an hour for each place, whatever the program wants. The rest waits, and you get one line: “380 wait”. A change to a message that is already out is not held up, as somebody is waiting for it.\n\nA brake does not know which message matters most. It is the seat belt, and not the driver. The clever question comes before it: more than 20 prices in one night? Ask one thing only: “Do I believe this night?”'),
      `"""A bad hour: their service is closed for 70 minutes. And a mad night: our own program wants to say 400 things."""
MINUTE, HOUR = 60, 3600


class Later(Exception): ...
class Refused(Exception): ...


def say(place, now):
    if place == "the old channel": raise Refused("is_archived")
    if now < 70 * MINUTE: raise Later("closed")


def evening(wait):
    """Each message knows when it is due again, and how long anybody needs it. The clock is ours, so this takes no time."""
    waiting = [{"text": text, "place": place, "until": until, "due": 0, "tries": 0} for text, place, until in (
        ("Order 20 chairs?", "Huda", 12 * HOUR), ("We open in an hour", "the team", HOUR), ("Stock of today", "the old channel", 12 * HOUR))]
    while waiting:
        one = min(waiting, key=lambda one: one["due"])
        now = one["due"]
        try:
            if now > one["until"]: raise TimeoutError
            one["tries"] += 1
            say(one["place"], now)
            end = f"done after {now / MINUTE:.0f} minutes"
        except Later:
            one["due"] = now + wait(one["tries"])
            continue
        except TimeoutError: end = "too late: nobody needs it any more"
        except Refused as error: end = f"refused ({error}): a person has to look"
        waiting.remove(one)
        print(f"   {one['text']:20}{one['tries']:5} tries   {end}")


print("ask again each second:")
evening(lambda tries: 1)
print("wait longer each time, and at most 10 minutes:")
evening(lambda tries: min(600, 5 * 2 ** tries))


def night(wanted, most):
    """How often does the phone of Huda ring in the first hour?"""
    rang = []
    for number in range(wanted):
        if len([at for at in rang if at > number - HOUR]) < most:       # one a second, and no more than \`most\` in an hour
            rang.append(number)
    return len(rang)


print(f"the page of a shop was broken, and 400 prices look new: the phone rings {night(400, 10 ** 9)} times, and with a brake {night(400, 20)} times")`,
      B('رتّب متجر صفحته من جديد، فصار برنامج المراقبة يقرأ رقم الهاتف في مكان السعر. وصلت إلى المالك 1,900 رسالة قبل الفجر، فأسكت البوت. وبعد شهر جاء تنبيه حقيقي، ولم يقرأه أحد.', 'A shop moved things around on its page, and the watching program read the phone number as the price. The owner got 1,900 messages before dawn, and muted the bot. A month later a real alert came, and nobody read it.'), { run: 1 }),
    L(B('مفتاح يتغيّر والبرنامج يعمل', 'A new key, while the program works'),
      B('كل مفتاح يتغيّر يوماً: تسرّب، أو ذهب من يعرفه، أو مرّ وقته (توصي Google بتسعين يوماً على الأكثر لمفتاح حساب الخدمة). اجعله عملاً من عشر دقائق في صباح عادي، لا ليلة طوارئ. هذا هو **key rotation**، وأول سؤال فيه: **هل تعرف الخدمة مفتاحين في وقت واحد؟**\n\n- **نعم، عند Google:** اصنع الثاني، وضعه في البرنامج. ثم **عطّل** القديم ولا تحذفه، وراقب يوماً. لم يشتكِ أحد؟ احذفه.\n- **لا، عند Telegram:** لكل بوت مفتاح واحد. اختر ساعة هادئة، واطلب الجديد من @BotFather، وضعه، وشغّل البرنامج من جديد. الأخبار تنتظرك عندهم، ورسائلك تنتظر في جدولك. ثم اسأل بالقديم، ويجب أن تسمع `401`.\n\n**وحين يكون الباب بابك أنت**، وشركاؤك يوقّعون بمفتاح منك، فاقبل الاثنين مدة، **واكتب أيهما استُعمل**. في المثال من بدّل في لحظة رفض 13 طلباً. ومن قال «ثلاثة أيام تكفي» رفض ستة، لأن المدرسة بدّلت في اليوم التاسع. ومن انتظر حتى سكت المفتاح القديم لم يرفض شيئاً.\n\n**وقبل هذا كله قائمة**، وهي `KEYS.md` في آخر الصفحة: أين كل مفتاح، وماذا يفعل به من سرقه، وكيف يتغيّر. عمود «من سرقه» يكشف المفاتيح الأكبر مما يجب. ولكل برنامج حساب له وحده، لا حسابك أنت. فحين يتغيّر مفتاح لا يتوقف سواه، ولا يتوقف شيء يوم تترك العمل.',
        'Each key has to change one day: it leaked, or somebody who knows it has left, or its time is up (Google recommends 90 days at most for the key of a service account). Make it ten minutes of work on a normal morning, and not a night of alarm. This is **key rotation**, and its first question is: **does the service know two keys at the same time?**\n\n- **Yes, at Google:** make the second one, and put it into the program. Then **disable** the old one, do not delete it, and watch for a day. Nobody has complained? Delete it.\n- **No, at Telegram:** each bot has one key. Choose a quiet hour, ask @BotFather for the new one, put it in, and start the program again. The news waits for you on their side, and your messages wait in your table. Then ask with the old key: you should hear a `401`.\n\n**When the door is your own**, and partners sign with a key that you gave them, take both for a while, **and write down which one was used**. In the example, whoever changed it at once refused 13 orders. Whoever said “three days are enough” refused six, as the school switched on day nine. And whoever waited until the old key had gone quiet refused none.\n\n**Before all this comes a list**, `KEYS.md` at the end of this page: where each key is, what a thief can do with it, and how it is changed. The column about the thief shows you the keys that are bigger than they should be. And each program has an account of its own, and not yours. Then nothing else stops when a key changes, and nothing stops on the day you leave.'),
      `"""We give three partners a new key. When may the old one go?"""
import hashlib
import hmac

OLD, NEW = b"old key", b"new key"
SWITCHED = {"bakery": 2, "garage": 5, "school": 9}                     # the day on which each of them used the new key for the first time


def sign(key: bytes, body: bytes) -> str:
    return hmac.new(key, body, hashlib.sha256).hexdigest()


def whose(keys: dict[str, bytes], body: bytes, signature: str) -> str | None:
    """Which of our keys was it? None: it was none of them."""
    for name, key in keys.items():
        if hmac.compare_digest(sign(key, body), signature):
            return name
    return None


def two_weeks(keys_on):
    """One message a day from each of them. keys_on(day, last) says which keys are good on this day."""
    refused, last = [], 0                                              # last: the day on which the old key was seen
    for day in range(1, 15):
        keys = keys_on(day, last)
        for partner, switched in SWITCHED.items():
            body = f"{partner}: order of day {day}".encode()
            found = whose(keys, body, sign(NEW if day >= switched else OLD, body))
            if found is None:
                refused.append(f"{partner} day {day}")
            elif found == "old":
                last = day
    return refused, last, "old" in keys


PLANS = {
    "change it at once": lambda day, last: {"new": NEW},
    "both, for three days": lambda day, last: {"new": NEW, "old": OLD} if day <= 3 else {"new": NEW},
    "both, until nobody used the old one for four days": lambda day, last: {"new": NEW, "old": OLD} if day - last <= 4 else {"new": NEW},
}
for name, plan in PLANS.items():
    refused, last, still = two_weeks(plan)
    print(f"{name}:\\n   {len(refused)} orders refused {refused[:3]}\\n   the old key was last used on day {last}, and {'is still good' if still else 'is dead'}")`,
      B('غادر مبرمج الشركة، فغيّر المدير كلمة مرور بريده في اليوم نفسه، وهذا صحيح. لكن 6 برامج كانت ترسل الفواتير من هذا البريد. لم يعرف أحد ذلك إلا بعد 11 يوماً، حين لم يدفع أحد.', 'A programmer left the company, and the manager changed the password of their mail on the same day, as one should. But six programs had been sending the invoices from that mail. Nobody knew until 11 days later, when nobody had paid.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول أضف سؤالاً إلى `QUESTIONS`: `"is an empty text refused?": lambda c: refuses(lambda: c.say("test", "")),`', 'In the first example add a question to `QUESTIONS`: `"is an empty text refused?": lambda c: refuses(lambda: c.say("test", "")),`', 'الثلاثة يقولون `NO`، وTelegram الحقيقي يرفض النص الفارغ. فبديلنا ناقص أيضاً. كل مفاجأة من الخدمة الحقيقية تصير سؤالاً هنا.', 'All three say `NO`, and the real Telegram refuses an empty text. So our stand-in has a gap, too. Each surprise from the real service becomes a question here.'),
    P('في المثال الثاني اطلب `print(smallest("19.999", "SAR"))`.', 'In the second example ask for `print(smallest("19.999", "SAR"))`.', '`ValueError`. لا تقرّب المبلغ بصمت. من أين جاءت الخانة الثالثة؟ من ضريبة أو خصم لم يُقرّب في مكانه. أصلحه هناك.', '`ValueError`. Do not round an amount in silence. Where did the third digit come from? From a VAT or a discount that was not rounded in its own place. Repair it there.'),
    P('في المثال الثالث، في أول سطر من `with_sending`، اكتب `\'waiting\'` مكان `\'unknown\'`.', 'In the third example, in the first line of `with_sending`, write `\'waiting\'` in place of `\'unknown\'`.', 'لا رسالة تضيع، وفي السطر الأخير جاءت مرتين. هذا هو `twice=True` في `outbox.py`، ويصلح لسؤال له رقم.', 'No message is lost, and in the last line it came twice. This is `twice=True` in `outbox.py`, and it is right for a question that has a number.'),
    P('في المثال الرابع اجعل أطول انتظار ساعة: `min(3600, 5 * 2 ** tries)`.', 'In the fourth example let the longest wait be an hour: `min(3600, 5 * 2 ** tries)`.', '10 محاولات بدل 13، ووصل السؤال بعد 15 دقيقة من عودة الخط. وفّرت ثلاثة طلبات، ودفع ثمنها إنسان ينتظر.', '10 tries in place of 13, and the question came 15 minutes after the line was back. You saved three requests, and a person who was waiting has paid for them.'),
    P('في المثال الخامس أضف `"clinic": 99` إلى `SWITCHED`.', 'In the fifth example add `"clinic": 99` to `SWITCHED`.', 'في الخطة الثالثة بقي المفتاح القديم صالحاً: العيادة لم تبدّل. الآن تعرف بمن تتصل. وإن كان المفتاح قد تسرّب، فلا تنتظر أحداً.', 'In the third plan the old key is still good: the clinic has not switched. Now you know whom to call. And if the key has leaked, do not wait for anybody.'),
    P('ضع `outbox.py` مع أدوات الأيام الثلاثة، وشغّل `python try_outbox.py`. ثم نفّذ `uv add --dev pytest`، وشغّل `uv run pytest -q test_channels.py`.', 'Put `outbox.py` next to the tools of the three days, and run `python try_outbox.py`. Then run `uv add --dev pytest`, and `uv run pytest -q test_channels.py`.', 'طلب الدفع عند إنسان، لأن الجواب ضاع. نظرنا فوجدناه في القناة، فقلنا ذلك بـ `settle`، ولم يُرسل مرة ثانية. ثم `15 passed`.', 'The request to pay is with a person, as its answer got lost. We looked, and it was in the channel. So we said that with `settle`, and it was not sent a second time. Then: `15 passed`.')
  ],
  drills: [
    D(B('اكتب `smallest(price, currency)`: تعيد المبلغ عدداً صحيحاً بأصغر وحدة في العملة. ‏`price` نص. بعد الفاصلة ثلاث خانات لـ KWD وBHD وOMR، ولا شيء لـ JPY، وخانتان لغيرها. ارفع `ValueError` إن كان النص ليس رقماً، أو كان المبلغ صفراً أو سالباً، أو فيه جزء أصغر من أصغر وحدة. و`"12.500"` ريال سليمة، لأن الصفر لا يغيّر شيئاً.', 'Write `smallest(price, currency)`: it returns the amount as a whole number in the smallest unit of the currency. `price` is a text. There are three digits after the point for KWD, BHD and OMR, none for JPY, and two for all others. Raise a `ValueError` if the text is not a number, if the amount is zero or less, or if it has a part that is smaller than the smallest unit. `"12.500"` SAR is fine, as the zero changes nothing.'),
      `def smallest(price, currency):
    return int(float(price) * 100)`,
      { test: `for price, currency, right in (("19.99", "SAR", 1999), ("4.5", "KWD", 4500), ("0.001", "BHD", 1), ("1200", "JPY", 1200), ("12.500", "SAR", 1250), ("1.005", "OMR", 1005), ("0.29", "USD", 29), ("99999999.99", "SAR", 9999999999)):
    found = smallest(price, currency)
    assert type(found) is int and found == right, (price, currency, found)
for price, currency in (("19.999", "SAR"), ("1.5", "JPY"), ("0", "SAR"), ("-3", "SAR"), ("12,50", "SAR"), ("", "SAR"), ("NaN", "SAR"), ("Infinity", "KWD")):
    try:
        found = smallest(price, currency)
    except ValueError:
        continue
    raise AssertionError(f"{price!r} {currency} gave {found}")` },
      [B('`Decimal(price).scaleb(3)` يحرّك الفاصلة ثلاث خانات. ثم قارن بـ `int(…)`.', '`Decimal(price).scaleb(3)` moves the point by three digits. Then compare it with its `int(…)`.'), B('نص غريب يرفع `InvalidOperation`، و`int` من `Infinity` يرفع `OverflowError`. حوّلهما إلى `ValueError`.', 'A strange text raises an `InvalidOperation`, and `int` of `Infinity` raises an `OverflowError`. Turn both into a `ValueError`.')],
      `from decimal import Decimal, InvalidOperation

DIGITS = {"KWD": 3, "BHD": 3, "OMR": 3, "JPY": 0}

def smallest(price, currency):
    try:
        exact = Decimal(price).scaleb(DIGITS.get(currency, 2))
        whole = int(exact)
    except (InvalidOperation, OverflowError, ValueError):
        raise ValueError(f"{price!r} is not a price") from None
    if whole != exact or whole <= 0:
        raise ValueError(f"{price} {currency} cannot be paid")
    return whole`),
    D(B('اكتب `promises(channel)`: تجرّب مكاناً يقرأ فيه الناس، وترفع خطأ (أي خطأ) إن كسر وعداً من أربعة: `say(place, text)` تعيد نصاً غير فارغ. ورسالتان لهما رقمان مختلفان. و`change(place, number, text)` مرتين بالنص نفسه لا تضر. وتغيير رقم لا وجود له يرفع `Refused`. وإن وفى بها كلها فلا ترفع شيئاً.', 'Write `promises(channel)`: it tries a place where people read, and raises an error (any error) if the place breaks one of four promises. `say(place, text)` returns a text that is not empty. Two messages have two different numbers. `change(place, number, text)` twice, with the same text, does no harm. And to change a number that does not exist raises `Refused`. If it keeps all of them, nothing is raised.'),
      `class Refused(Exception):
    pass

def promises(channel):
    channel.say("test", "one")`,
      { test: `class Good:
    def __init__(self): self.messages = {}
    def number(self): return f"17.{len(self.messages) + 1:04}"
    def say(self, place, text):
        number = self.number(); self.messages[number] = text
        return number
    def change(self, place, number, text):
        if number not in self.messages: raise Refused("message_not_found")
        self.messages[number] = text
class WholeNumber(Good):
    def say(self, place, text): super().say(place, text); return len(self.messages)
class Empty(Good):
    def say(self, place, text): super().say(place, text); return ""
class OneNumber(Good):
    def number(self): return "17.0001"
class Touchy(Good):
    def change(self, place, number, text):
        if self.messages.get(number) == text: raise ValueError("message is not modified")
        super().change(place, number, text)
class Silent(Good):
    def change(self, place, number, text): self.messages[number] = text
for _ in range(2):
    promises(Good())
for bad in (WholeNumber, Empty, OneNumber, Touchy, Silent):
    try:
        promises(bad())
    except Exception:
        continue
    raise AssertionError(f"{bad.__name__} breaks a promise, and nobody has noticed")` },
      [B('`assert isinstance(number, str) and number` تمسك اثنين من الخمسة.', '`assert isinstance(number, str) and number` catches two of the five.'), B('لآخر وعد: `try`، ثم `except Refused: return`، وبعدهما `raise AssertionError(…)`.', 'For the last promise: a `try`, then `except Refused: return`, and after them `raise AssertionError(…)`.')],
      `class Refused(Exception):
    pass

def promises(channel):
    first, second = channel.say("test", "one"), channel.say("test", "one")
    for number in (first, second):
        assert isinstance(number, str) and number, "the number is not a text"
    assert first != second, "two messages have the same number"
    for _ in range(2):
        channel.change("test", first, "two")
    try:
        channel.change("test", "there is no such number", "who reads this?")
    except Refused:
        return
    raise AssertionError("it has changed a message that does not exist")`),
    D(B('عاد البرنامج بعد انقطاع. اكتب `after_a_start(message)`: ماذا نفعل بهذه الرسالة؟ في القاموس `state` و`number` (نص فارغ إن لم يكن لها رقم) و`twice`. أعد `"send"` أو `"change"` أو `"person"` أو `"nothing"`. ‏`done` و`late`: لا شيء. ‏`refused` و`unknown`: إنسان. ‏`waiting` و`sending` ولها رقم: تغيير، فهو لا يضر مرتين. بلا رقم: أرسلها. إلا إن كانت `sending` و`twice` خطأ، فإنسان ينظر.', 'The program is back after a power cut. Write `after_a_start(message)`: what do we do with this message? The dictionary has `state`, `number` (an empty text if it has none) and `twice`. Return `"send"`, `"change"`, `"person"` or `"nothing"`. `done` and `late`: nothing. `refused` and `unknown`: a person. `waiting` and `sending` with a number: a change, as twice does no harm there. Without a number: send it. But if it is `sending` and `twice` is false, a person has to look.'),
      `def after_a_start(message):
    return "nothing" if message["state"] == "done" else "send"`,
      { test: `table = {("waiting", ""): ("send", "send"), ("waiting", "5"): ("change", "change"), ("sending", ""): ("send", "person"), ("sending", "5"): ("change", "change"),
         ("done", "5"): ("nothing", "nothing"), ("late", ""): ("nothing", "nothing"), ("refused", ""): ("person", "person"), ("refused", "5"): ("person", "person"), ("unknown", ""): ("person", "person")}
for (state, number), answers in table.items():
    for twice, right in zip((True, False), answers):
        found = after_a_start({"state": state, "number": number, "twice": twice})
        assert found == right, (state, number, f"twice={twice}", found, "and not", right)` },
      [B('ابدأ بالحالات الأربع التي لا تنظر إلى شيء غير `state`.', 'Begin with the four states that look at nothing but `state`.'), B('ثم الرقم، ثم سؤال واحد: `sending` وليس `twice`؟', 'Then the number, and then one question: is it `sending`, and not `twice`?')],
      `def after_a_start(message):
    state = message["state"]
    if state in ("done", "late"):
        return "nothing"
    if state in ("refused", "unknown"):
        return "person"
    if message["number"]:
        return "change"
    return "person" if state == "sending" and not message["twice"] else "send"`),
    D(B('اكتب `class Brake`. ‏`Brake(most, seconds)`، و`allow(place, now)` تعيد `True` إن جاز أن تخرج رسالة إلى هذا المكان الآن، وتحسبها. لا أكثر من `most` في أي مدة طولها `seconds`: رسالة خرجت في الثانية 10 مع `seconds=60` لا تُحسب منذ الثانية 70. الأماكن لا تؤثر في بعضها، والرسالة التي مُنعت لا تُحسب.', 'Write `class Brake`. `Brake(most, seconds)`, and `allow(place, now)` returns `True` if a message may go out to this place now, and counts it. No more than `most` within any stretch of `seconds`: a message that went out at second 10 with `seconds=60` does not count from second 70 on. The places do not touch each other, and a message that was held up is not counted.'),
      `class Brake:
    def __init__(self, most, seconds):
        self.most, self.seconds = most, seconds
        self.count = 0

    def allow(self, place, now):
        self.count += 1
        return self.count <= self.most`,
      { test: `brake = Brake(2, 60)
assert [brake.allow("huda", now) for now in (0, 10, 20, 59, 60, 61, 70, 71)] == [True, True, False, False, True, False, True, False]
assert brake.allow("team", 61) and brake.allow("team", 61) and not brake.allow("team", 61), "each place has a brake of its own"
mad = Brake(20, 3600)
went = [second for second in range(7200) if mad.allow("huda", second)]
assert went == [*range(20), *range(3600, 3620)], went[:25]
assert not Brake(0, 60).allow("huda", 0)` },
      [B('احفظ لكل مكان أوقات ما خرج: `self.out.setdefault(place, [])`.', 'Keep the times of what went out, for each place: `self.out.setdefault(place, [])`.'), B('احذف أولاً كل وقت `<= now - seconds`، ثم قارن الطول بـ `most`.', 'First remove each time that is `<= now - seconds`, and then compare the length with `most`.')],
      `class Brake:
    def __init__(self, most, seconds):
        self.most, self.seconds = most, seconds
        self.out = {}

    def allow(self, place, now):
        times = self.out[place] = [at for at in self.out.get(place, []) if at > now - self.seconds]
        if len(times) >= self.most:
            return False
        times.append(now)
        return True`),
    D(B('اكتب `class Keys` لباب يتحقق من التوقيع. ‏`Keys(keys, day)`: قاموس من الاسم إلى المفتاح (بايتات)، ويوم البداية. ‏`whose(body, signature, day)` تعيد اسم المفتاح الذي وقّع، أو `None`، وتتذكر اليوم. التوقيع هو `hmac.new(key, body, hashlib.sha256).hexdigest()`، وقد يصل أي نص مكانه. و`quiet(day, days)` تعيد مجموعة (`set`) بأسماء المفاتيح التي مرّ على آخر استعمال لها `days` يوماً أو أكثر. والمفتاح الذي لم يُستعمل أبداً يُحسب من يوم البداية.', 'Write `class Keys` for a door that checks signatures. `Keys(keys, day)`: a dictionary from name to key (bytes), and the day of the start. `whose(body, signature, day)` returns the name of the key that signed, or `None`, and remembers the day. A signature is `hmac.new(key, body, hashlib.sha256).hexdigest()`, and any text may come in its place. `quiet(day, days)` returns a `set` with the names of the keys whose last use was `days` or more days ago. A key that was never used counts from the day of the start.'),
      `import hashlib
import hmac

class Keys:
    def __init__(self, keys, day):
        self.keys = keys

    def whose(self, body, signature, day):
        for name, key in self.keys.items():
            if hmac.new(key, body, hashlib.sha256).hexdigest() == signature:
                return name

    def quiet(self, day, days):
        return set()`,
      { test: `import hashlib, hmac
sign = lambda key, body: hmac.new(key, body, hashlib.sha256).hexdigest()
keys = Keys({"new": b"n-1", "old": b"o-1"}, 1)
assert keys.whose(b"order", sign(b"o-1", b"order"), 2) == "old" and keys.whose(b"order", sign(b"n-1", b"order"), 2) == "new"
assert keys.whose(b"order!", sign(b"o-1", b"order"), 9) is None and keys.whose(b"order", sign(b"x", b"order"), 9) is None
for strange in ("", "v0=", "é" * 64, "نعم"):
    assert keys.whose(b"order", strange, 9) is None, repr(strange)[:20]
assert keys.quiet(4, 3) == set(), "two days ago is not three days ago"
assert keys.whose(b"order", sign(b"n-1", b"order"), 5) == "new"
assert keys.quiet(5, 3) == {"old"} and keys.quiet(8, 3) == {"new", "old"}
fresh = Keys({"new": b"n", "old": b"o"}, 10)
assert fresh.quiet(12, 3) == set() and fresh.quiet(13, 3) == {"new", "old"}, "never used: count from the start"
assert not hasattr(fresh, "print") and "n-1" not in str(keys.quiet(5, 3))` },
      [B('`compare_digest` ترفع `TypeError` مع نص فيه حرف ليس من ASCII. قارن البايتات: `.encode()`.', '`compare_digest` raises a `TypeError` for a text with a letter that is not ASCII. Compare the bytes: `.encode()`.'), B('ابدأ بـ `self.last = dict.fromkeys(keys, day)`، وغيّره عند كل نجاح.', 'Begin with `self.last = dict.fromkeys(keys, day)`, and change it each time one fits.')],
      `import hashlib
import hmac

class Keys:
    def __init__(self, keys, day):
        self.keys = keys
        self.last = dict.fromkeys(keys, day)

    def whose(self, body, signature, day):
        for name, key in self.keys.items():
            right = hmac.new(key, body, hashlib.sha256).hexdigest()
            if hmac.compare_digest(right.encode(), signature.encode()):
                self.last[name] = day
                return name
        return None

    def quiet(self, day, days):
        return {name for name, last in self.last.items() if day - last >= days}`)
  ],
  code: [
    C(B('`outbox.py`: جدول الرسائل، والشكل، والورق (يحتاج إلى `outside.py`)', '`outbox.py`: the table of messages, the shape, and the paper (it needs `outside.py`)'), `"""outbox.py: what people should see, in a table. It is written together with the decision, and goes out afterwards."""
import json
import sqlite3
from collections.abc import Mapping
from typing import Protocol

from outside import Later, Refused, Unknown

TABLE = """CREATE TABLE IF NOT EXISTS message (
    key TEXT PRIMARY KEY, place TEXT NOT NULL, look TEXT NOT NULL, twice INTEGER NOT NULL, until REAL,
    state TEXT NOT NULL DEFAULT 'waiting' CHECK (state IN ('waiting', 'sending', 'done', 'late', 'refused', 'unknown')),
    number TEXT NOT NULL DEFAULT '', first REAL, due REAL NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0, error TEXT) STRICT"""
MOST, HOUR = 20, 3600                                          # new messages for one place in an hour, whatever the program wants
FALLEN = 300                                                   # after so many seconds of “sending”, nobody is sending any more


class Channel(Protocol):
    """All that our program needs from a place where people read. Slack has it, and Telegram, and Paper."""
    def who(self) -> str: ...
    def say(self, place: str, text: str, buttons: dict[str, str] | None, about: str, /) -> str: ...
    def change(self, place: str, number: str, text: str, buttons: dict[str, str] | None, about: str, /) -> None: ...


class Paper:
    """It prints, and sends nothing: for the first run of each program."""

    def __init__(self) -> None:
        self.messages: list[str] = []

    def who(self) -> str:
        return "paper"

    def say(self, place: str, text: str, buttons: dict[str, str] | None = None, about: str = "") -> str:
        self.messages.append(text)
        print(f"[{place}] {text}", *(f"[{label}]" for label in (buttons or {}).values()))
        return str(len(self.messages))

    def change(self, place: str, number: str, text: str, buttons: dict[str, str] | None = None, about: str = "") -> None:
        if not 1 <= int(number) <= len(self.messages):
            raise Refused(f"there is no message {number}")
        self.messages[int(number) - 1] = text
        print(f"[{place}] message {number} is now: {text}", *(f"[{label}]" for label in (buttons or {}).values()))


def post(db: sqlite3.Connection, key: str, place: str, text: str, buttons: dict[str, str] | None = None, about: str = "", until: float | None = None, twice: bool = True) -> None:
    """Call it inside the transaction of the decision. place: “telegram:1001”. The same key with another text: the message that is out there will change.
    until: after this time nobody needs it. twice: if we do not know whether it went out, is a second one better than none?"""
    db.execute("""INSERT INTO message (key, place, look, twice, until) VALUES (?, ?, ?, ?, ?) ON CONFLICT (key) DO UPDATE
        SET look = excluded.look, until = excluded.until, due = 0, tries = 0, state = CASE WHEN state IN ('sending', 'unknown') THEN state ELSE 'waiting' END
        WHERE look <> excluded.look""", (key, place, json.dumps([text, buttons, about], ensure_ascii=False), twice, until))


def send(db: sqlite3.Connection, lines: Mapping[str, Channel], now: float) -> tuple[str, str] | None:
    """One message, if one is due. Returns its key and what became of it."""
    db.execute("UPDATE message SET state = CASE WHEN twice OR number <> '' THEN 'waiting' ELSE 'unknown' END, error = 'the program fell in the middle' WHERE state = 'sending' AND due <= ?", (now,))
    db.execute("UPDATE message SET state = 'late' WHERE state = 'waiting' AND number = '' AND until < ?", (now,))
    row = db.execute("""UPDATE message SET state = 'sending', due = ?, tries = tries + 1 WHERE key = (SELECT key FROM message AS one
        WHERE state = 'waiting' AND due <= ? AND (number <> '' OR (SELECT count(*) FROM message WHERE place = one.place AND first > ?) < ?)
        ORDER BY number = '', due, rowid LIMIT 1) RETURNING key, place, look, number, tries, twice""", (now + FALLEN, now, now - HOUR, MOST)).fetchone()
    if row is None:
        return None
    key, place, look, number, tries, twice = row
    kind, _, where = place.partition(":")
    try:
        if number:                                             # it is out there: a change, and twice does no harm
            lines[kind].change(where, number, *json.loads(look))
        else:
            number = lines[kind].say(where, *json.loads(look))
    except Later as error:
        state, pause, why = "waiting", error.seconds, str(error)
    except Unknown as error:
        state, pause, why = "waiting" if twice else "unknown", 0, str(error)
    except Exception as error:                                 # one bad message does not stop those behind it
        state, pause, why = "refused", 0, f"{type(error).__name__}: {error}"
    else:                                                      # if somebody has changed the look meanwhile, it waits again
        db.execute("UPDATE message SET state = CASE WHEN look = ? THEN 'done' ELSE 'waiting' END, number = ?, first = coalesce(first, ?), due = 0, tries = 0, error = NULL WHERE key = ?", (look, number, now, key))
        return key, "done"
    db.execute("UPDATE message SET state = ?, due = ?, error = ? WHERE key = ?", (state, now + max(pause, min(600, 5 * 2 ** min(tries, 10))), why, key))
    return key, state


def settle(db: sqlite3.Connection, key: str, number: str = "") -> None:
    """A person has looked. With a number: it is there, and this is its number. Without: it is not there, so send it."""
    db.execute("UPDATE message SET state = 'waiting', number = CASE WHEN ? <> '' THEN ? ELSE number END, due = 0, tries = 0 WHERE key = ? AND state IN ('refused', 'unknown')", (number, number, key))


def trouble(db: sqlite3.Connection, now: float) -> list[str]:
    """What needs a person. An empty list is a good evening."""
    lines = [f"{key}: {state} ({error})" for key, state, error in db.execute("SELECT key, state, error FROM message WHERE state IN ('refused', 'unknown') ORDER BY rowid")]
    for place, waiting in db.execute("""SELECT place, count(*) FROM message AS one WHERE state = 'waiting' AND number = '' GROUP BY place
            HAVING (SELECT count(*) FROM message WHERE place = one.place AND first > ?) >= ?""", (now - HOUR, MOST)):
        lines.append(f"{place}: {waiting} wait, as {MOST} went out within an hour")
    return lines`, { show: 1 }),
    C(B('`try_outbox.py`: قرار، وتغيير، وجواب ضاع', '`try_outbox.py`: a decision, a change, and an answer that got lost'), `"""try_outbox.py: one evening with paper, and a line that breaks at the wrong moment.   python try_outbox.py"""
import sqlite3

import httpx

from outbox import TABLE, Paper, post, send, settle, trouble
from play_slack import PlaySlack, reads
from slackline import Slack, slack

play = PlaySlack({"C-STOCK": True, "C-OLD": False})
broken = []                                                             # what the line does with the next messages


def line(request: httpx.Request) -> httpx.Response:
    """The line to the play. Sometimes the message arrives, and the answer does not."""
    answer = play(request)
    if broken and broken.pop():
        raise httpx.ReadTimeout("no answer", request=request)
    return answer


lines = {"paper": Paper(), "slack": Slack(slack("xoxb-play", httpx.MockTransport(line)))}
db = sqlite3.connect(":memory:", autocommit=True)
db.execute(TABLE)
db.execute("CREATE TABLE orders (product TEXT, pieces INTEGER)")
now = 0.0

print("1. the decision and its message, together:")
db.execute("BEGIN IMMEDIATE")
db.execute("INSERT INTO orders VALUES ('chair', 20)")
post(db, "order-7", "paper:C-STOCK", "20 chairs are ordered.")
db.execute("COMMIT")
print("  ", send(db, lines, now))

print("2. the same key, and another text:")
post(db, "order-7", "paper:C-STOCK", "20 chairs are on their way.")
print("  ", send(db, lines, now), "- and then:", send(db, lines, now))

print("3. no answer, and twice would be bad:")
broken.append(True)
post(db, "pay-7", "slack:C-STOCK", "Please pay the supplier 5,000 SAR.", twice=False)
post(db, "stock", "slack:C-OLD", "Stock of today: 23")
print("  ", send(db, lines, now), send(db, lines, now))
print("   for a person:", *trouble(db, now), sep="\\n      ")

print("4. we have looked: it is there.")
settle(db, "pay-7", play.messages[0]["ts"])
now += 60
print("  ", send(db, lines, now), "- in the channel:", [reads(message["text"]) for message in play.messages])`, { show: 1 }),
    C(B('`test_channels.py`: الأسئلة نفسها لكل مكان', '`test_channels.py`: the same questions for each place'), `"""test_channels.py: what our program relies on, as questions. Each place where people read gets the same ones.
With SLACK_TOKEN and SLACK_ROOM in the environment, the real Slack is asked, too: once a week, and in a channel for tests."""
import os
import time

import httpx
import pytest

from outbox import Paper
from outside import Later, Refused
from play_slack import PlaySlack
from play_tg import PlayTelegram
from slackline import Slack, slack
from tg import Telegram, telegram

PLACES = {
    "paper": lambda: (Paper(), "anywhere"),
    "slack": lambda: (Slack(slack("xoxb-play", httpx.MockTransport(PlaySlack({"C-STOCK": True})))), "C-STOCK"),
    "telegram": lambda: (Telegram(telegram("1:play", httpx.MockTransport(PlayTelegram(started=(1001,))))), "1001"),
}
if "SLACK_TOKEN" in os.environ:
    PLACES["the real Slack"] = lambda: (Slack(slack(os.environ["SLACK_TOKEN"])), os.environ["SLACK_ROOM"])


@pytest.fixture(params=PLACES)
def at(request):
    return PLACES[request.param]()


def said(channel, place, text):
    """Two messages within a second are too many for one place, here and there. So we do what \`Later\` says."""
    try:
        return channel.say(place, text)
    except Later as error:
        time.sleep(error.seconds)
        return channel.say(place, text)


def test_says_who_it_is(at):
    channel, place = at
    assert channel.who()


def test_each_message_has_a_number_of_its_own(at):
    channel, place = at
    first, second = said(channel, place, "one"), said(channel, place, "one")
    assert isinstance(first, str) and first and first != second


def test_a_change_twice_does_no_harm(at):
    channel, place = at
    number = channel.say(place, "20 chairs?", {"yes": "Order 20", "no": "Not now"}, "Q-7")
    for _ in range(2):
        channel.change(place, number, "20 ordered", None, "")


def test_a_message_that_is_not_there_is_refused(at):
    channel, place = at
    with pytest.raises(Refused):
        channel.change(place, "999999999", "who reads this?", None, "")


def test_words_of_other_people(at):
    channel, place = at
    assert channel.say(place, "Chair &lt;5% off&gt; &amp; table")`, { show: 1 }),
    C(B('`KEYS.md`: كل مفتاح في سطر', '`KEYS.md`: a line for each key'), `# KEYS.md: a line for each key. Never the key itself: this file is in Git
| Key | Where it is | What a thief can do with it | In whose name | Two at once? | Last changed |
|---|---|---|---|---|---|
| Google: service account | /srv/assistant/google.json | read and change the one sheet that was shared with it | price-robot | yes, up to 10 | 2027-01-03 |
| Slack: bot token | .env, SLACK_TOKEN | write into the channels where the app was invited | the app “Price assistant” | no | 2027-01-03 |
| Slack: signing secret | .env, SLACK_SECRET | press buttons in the name of anybody | the same | no | 2027-01-03 |
| Telegram: bot token | .env, TELEGRAM_TOKEN | read and write everything as the bot | @price_play_bot | no | 2027-01-03 |

## How to change one
1. Make the new one. Two at once? Then the old one stays good for now. If not: choose a quiet hour.
2. Put it into its place, and start the program again.
3. \`python assistant.py --check\` says for each service who we are. (You will write it on day 6.)
4. Disable the old one, and watch for a day. Then delete it, and write the date above.
5. In the table of messages: what was refused in between goes out with \`settle\`.

It has leaked? Then begin with step 4, now, and the rest after it.`, { show: 1, lang: 'text' })
  ],
  words: [
    W('idempotency key', 'مفتاح من عندك، فلا يُنفّذ الطلب مرتين', 'a key of your own, so that a request is not done twice', 'We saved the idempotency key before we asked for the money.'),
    W('contract test', 'أسئلة تُسأل للبديل وللخدمة الحقيقية معاً', 'the same questions for a stand-in and for the real service', 'The contract test failed for the stand-in, and not for Slack.'),
    W('minor unit', 'أصغر وحدة في العملة، مثل الهللة', 'the smallest unit of a currency, such as the halala', 'In the minor unit, 19.99 riyals are 1999.'),
    W('transactional outbox', 'جدول رسائل يُكتب مع القرار في معاملة واحدة', 'a table of messages, written in the transaction of the decision', 'With a transactional outbox no message is lost when the power fails.'),
    W('key rotation', 'تبديل مفتاح بآخر جديد من غير توقف', 'changing a key for a new one without a stop', 'The key rotation took ten minutes, and nobody noticed.'),
    W('brake', 'حد يوقف برنامجاً يرسل أكثر مما يجب', 'a limit that stops a program which sends too much', 'The brake let 20 messages out, and 380 are waiting.')
  ],
  read: [
    R('Pattern: Transactional outbox', 'https://microservices.io/patterns/data/transactional-outbox.html', 'اقرأ `Problem` و`Solution` و`Result context`. ستعرف كل ما فيها.', 'Read `Problem`, `Solution` and `Result context`. You will know all that is in them.'),
    R('Google Cloud: Service account key rotation', 'https://docs.cloud.google.com/iam/docs/key-rotation', 'اقرأ `Key rotation process`: الخطوات الخمس، ولماذا «عطّل» قبل «احذف».', 'Read `Key rotation process`: the five steps, and why “disable” comes before “delete”.')
  ],
  challenge: B('خذ برنامجاً لك يرسل شيئاً: بريد الأسبوع 12، أو تنبيه الأسبوع 31. اكتب كل رسالة يرسلها في سطر، وأمامها: أيهما أسوأ، مرتان أم ولا مرة؟ ومتى تنتهي فائدتها؟ ثم ضع `outbox.py` بين القرار والإرسال، واكتب للبريد صنفاً له `who` و`say` و`change` (و`change` في البريد رسالة ثانية، فماذا تقول فيها؟). ثم اقطع الكهرباء بيدك: ضع `os._exit(1)` في كل موضع، وشغّل من جديد، واكتب ما رآه الناس. وأخيراً اكتب `KEYS.md` لكل مفاتيحك، واقرأ عمود «من سرقه» بصوت عالٍ.',
    'Take a program of yours that sends something: the mail of week 12, or the alert of week 31. Write down each message that it sends, and next to it: which is worse, twice or never? And when does nobody need it any more? Then put `outbox.py` between the decision and the sending, and write a class for mail that has `who`, `say` and `change` (in mail, a `change` is a second message, so what does it say?). Then pull the plug by hand: put an `os._exit(1)` at each place, start again, and write down what people saw. At the end write a `KEYS.md` for all of your keys, and read the column about the thief aloud.'),
  quiz: [
    Q(B('البديل في اختباراتك يقبل كل شيء. ما الضرر؟', 'The stand-in in your tests takes everything. What is the harm?'),
      [B('تنجح الاختبارات وترفض الخدمة', 'The tests pass, and the service refuses'), B('تصير الاختبارات أبطأ مع الوقت', 'The tests get slower as time goes by'), B('تدفع ثمن كل طلب في الاختبار', 'You pay for each request of a test'), B('لا يعمل البرنامج بلا شبكة', 'The program does not work without a network')],
      B('البديل الذي لا يرفض شيئاً يعطيك شجاعة بلا سبب. اسأله الأسئلة نفسها التي تسألها للخدمة الحقيقية.', 'A stand-in that refuses nothing gives you courage for no reason. Ask it the same questions as the real service.')),
    Q(B('طلبت دفع 250 ريالاً، وانقطع الخط قبل الجواب. ماذا تفعل؟', 'You asked for a payment of 250 riyals, and the line broke before the answer. What do you do?'),
      [B('أطلب من جديد بالمفتاح نفسه', 'Ask again, with the same key'), B('أطلب من جديد بمفتاح جديد', 'Ask again, with a new key'), B('أعدّها مدفوعة، وأرسل البضاعة', 'Count it as paid, and send the goods'), B('أعدّها فاشلة، وألغي الطلب', 'Count it as failed, and drop the order')],
      B('ربما دُفعت. بالمفتاح نفسه تعيد الخدمة الجواب الأول إن دُفعت، وتدفع مرة واحدة إن لم تُدفع.', 'Perhaps it was paid. With the same key the service repeats the first answer if it was, and pays once if it was not.')),
    Q(B('بعد انقطاع وجدت رسالة حالتها `sending` ولا رقم لها. ماذا تعرف؟', 'After a power cut you find a message in the state `sending`, without a number. What do you know?'),
      [B('ربما وصلت، وربما لم تصل', 'Perhaps it arrived, and perhaps not'), B('وصلت، وضاع رقمها فقط', 'It arrived, and only its number is lost'), B('لم تخرج من الجهاز بعد', 'It has not left the computer yet'), B('رفضتها الخدمة لسبب فيها', 'The service refused it, for a good reason')],
      B('سقط البرنامج بين «سأرسل» و«تمّ». لذلك تُرسل من جديد إن كانت مرتان لا تضران، وإلا نظر إنسان في القناة.', 'The program fell between “I am going to” and “done”. So it is sent again if twice does no harm, and if it does, a person looks into the channel.')),
    Q(B('أي رسالة لا تُرسل من جديد عند الشك، بل ينظر إنسان؟', 'Which message is not sent again when in doubt, but looked at by a person?'),
      [B('«ادفع إلى المورد 5,000 ريال»', '“Pay the supplier 5,000 SAR”'), B('«السؤال Q-7: نطلب الكراسي؟»', '“Question Q-7: do we order chairs?”'), B('«صباح الخير، المتجر مفتوح»', '“Good morning, the shop is open”'), B('«انتهى النسخ الاحتياطي الليلة»', '“The backup of tonight is done”')],
      B('مرتان هنا قد تعنيان 10,000. أما السؤال الذي له رقم فأول جواب يقرر فيه، والخبر المكرر يزعج ولا يضر.', 'Here twice may mean 10,000. A question with a number is decided by the first answer, and the same news twice is a nuisance, and no more.')),
    Q(B('رفض Slack رسالة لأن القناة أُغلقت، وخلفها 30 رسالة إلى قنوات أخرى. ما الصواب؟', 'Slack refused a message, as its channel was closed. There are 30 messages behind it, for other channels. What is right?'),
      [B('تُترك لإنسان، وتخرج البقية', 'Leave it for a person, and send the rest'), B('تُعاد كل دقيقة حتى تنجح', 'Try it again each minute until it works'), B('تتوقف كلها حتى يُحل الأمر', 'Stop them all until this one is solved'), B('تُحذف من الجدول بلا كلام', 'Remove it from the table without a word')],
      B('الرفض لا يتغيّر حتى يفعل إنسان شيئاً. فلا معنى للإعادة، ولا ذنب للرسائل التي خلفها.', 'A refusal stays the same until a person does something. So there is no point in trying again, and those behind it have done nothing wrong.')),
    Q(B('صنعت مفتاحاً ثانياً لحساب الخدمة عند Google، ووضعته في البرنامج. ماذا عن القديم؟', 'You made a second key for the service account at Google, and put it into the program. What about the old one?'),
      [B('أعطّله، وأراقب، ثم أحذفه', 'Disable it, watch, and then delete it'), B('أحذفه في اللحظة نفسها', 'Delete it at the very same moment'), B('أتركه احتياطاً للمستقبل', 'Keep it, in case it is needed one day'), B('أضعه في Git حتى لا يضيع', 'Put it into Git, so that it is not lost')],
      B('قد يكون هناك برنامج نسيته. المعطّل يعود بضغطة، والمحذوف لا يعود. ومفتاح يعمل ولا يحتاج إليه أحد هدية لمن يجده.', 'There may be a program that you forgot. A disabled key comes back with a click, and a deleted one does not. And a key that works and that nobody needs is a present for whoever finds it.')),
    T(B('ماذا يطبع هذا؟\n\n```python\nprint(int(19.99 * 100))\n```', 'What does this print?\n\n```python\nprint(int(19.99 * 100))\n```'),
      ['1998'],
      B('‏`19.99 * 100` في `float` هي 1998.9999999999998، و`int` تقطع ما بعد الفاصلة. لذلك نبدأ بـ `Decimal` من نص.', 'As a `float`, `19.99 * 100` is 1998.9999999999998, and `int` cuts off what is after the point. That is why we begin with a `Decimal` from a text.'), null,
      'print(int(19.99 * 100))'),
    T(B('السعر 4.5 دينار كويتي. أي عدد صحيح ترسله إلى خدمة الدفع؟', 'The price is 4.5 dinars of Kuwait. Which whole number do you send to the payment service?'),
      ['4500', '4,500'],
      B('الدينار الكويتي 1000 فلس، أي ثلاث خانات بعد الفاصلة. ومن ضرب في 100 أخذ عُشر الثمن.', 'A dinar of Kuwait has 1000 fils, so there are three digits after the point. Whoever multiplies by 100 gets a tenth of the price.')),
    O(B('مفتاح حساب الخدمة عمره 90 يوماً. رتّب التبديل.', 'The key of the service account is 90 days old. Put the change in order.'),
      [B('اصنع مفتاحاً ثانياً', 'Make a second key'), B('ضعه في البرنامج وشغّله من جديد', 'Put it into the program, and start it again'), B('تأكد أن البرنامج يقرأ الجدول', 'See that the program can read the sheet'), B('عطّل المفتاح القديم', 'Disable the old key'), B('راقب يوماً كاملاً', 'Watch for a whole day'), B('احذف القديم، واكتب التاريخ في `KEYS.md`', 'Delete the old one, and write the date into `KEYS.md`')],
      B('في كل لحظة يوجد مفتاح يعمل. والتعطيل تجربة يمكن الرجوع عنها، والحذف آخر خطوة.', 'At each moment there is a key that works. To disable is a trial that you can take back, and to delete is the end.'))
  ]
};
