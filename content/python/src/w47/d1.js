// Python week 47, day 1 — one line that answers: an event with all that was known for each piece of work, questions that nobody had planned, a list of what may go out, and what to keep when there is too much.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. events.py and ask.py ran here with 20,000 made-up orders (DuckDB), with tasks that were cancelled, and behind a FastAPI middleware with functions that are not async. The advice about sensitive data was read in the documents of OpenTelemetry on the same day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('سطر واحد يجيب', 'One line that answers'),
  goal: B('تكتب سطراً واحداً لكل عمل فيه كل ما عرفته عنه، وتسأل الأسطر «من يتأذى؟»، وتمنع الأسرار من الخروج بقائمة ما يُسمح، وتحفظ القليل دون أن تفقد خطأ واحداً.',
        'You write one line for each piece of work with all that you knew about it, ask the lines “who is hit?”, keep secrets inside with a list of what may go out, and store little without losing a single error.'),
  learn: [
    L(B('من الذي يتأذى؟', 'Who is hit?'),
      B('الثلاثاء مساءً: ثمانية طلبات من كل مئة تفشل. والصفحة تعمل، والخادم هادئ، وعند هدى كل شيء بخير. في السجل أربعون ألف سطر مثل «بدأ الدفع» و«انتهى الدفع».\n\nالسؤال ليس «هل يوجد خطأ؟». السؤال: **من يتأذى، ومن لا يتأذى؟** وما يختلف بينهما هو السبب، أو يقف بجانبه.\n\nالأسطر الكثيرة لا تجيب: رقم النسخة في سطر، والمدينة في سطر آخر، والخطأ في ثالث. لذلك نكتب **سطراً واحداً لكل عمل، في نهايته، وفيه كل ما عرفناه**. اسمه **wide event**: حدث عريض.\n\n```\n321 of 4000 orders failed: 8.0%. Who is hit?\n\napp      worst: 5.2       21.4%\ncourier  worst: Camel     21.1%\nitems    worst: 1          9.3%\ncity     worst: Abha       8.5%\npay      worst: card       8.5%\n\napp and courier together: (\'5.2\', \'Camel\') 62.6%   <- here it is\n```\n\nاقرأ السطرين الأولين: النسخة الجديدة تفشل مرة من خمس، وشركة Camel كذلك. أيهما السبب؟ **الاثنان معاً.** النسخة الجديدة مع Camel فقط. ولم يخطط أحد لهذا السؤال: كان ممكناً لأن الحقلين **في السطر نفسه**.\n\n**ماذا تضع في السطر؟**\n\n| السؤال | الحقول |\n|---|---|\n| ما العمل، وكيف انتهى؟ | `event`، `result`، نوع الخطأ، `ms` |\n| أي برنامج؟ | رقم النسخة، الخادم، متى بدأ |\n| أي عميل وأي طلب؟ | المدينة، عدد القطع، طريقة الدفع |\n| ماذا فعلنا في الطريق؟ | عدد المحاولات، هل جاء من الذاكرة، أي شركة شحن |\n\n**رقم النسخة أولاً.** أكثر المشكلات تبدأ بعد نشر شيء. بلا هذا الحقل تخمّن، ومعه تعرف في دقيقة.',
        'Tuesday evening: eight orders of a hundred fail. And the page is up, the server is calm, and at Huda\'s desk all is well. In the log there are forty thousand lines such as “payment begins” and “payment is done”.\n\nThe question is not “is there an error?”. The question is: **who is hit, and who is not?** What is different between the two is the reason, or stands next to it.\n\nMany lines do not answer: the version is in one line, the city in another, and the error in a third. So we write **one line for each piece of work, at its end, with all that we knew**. It is called a **wide event**.\n\n```\n321 of 4000 orders failed: 8.0%. Who is hit?\n\napp      worst: 5.2       21.4%\ncourier  worst: Camel     21.1%\nitems    worst: 1          9.3%\ncity     worst: Abha       8.5%\npay      worst: card       8.5%\n\napp and courier together: (\'5.2\', \'Camel\') 62.6%   <- here it is\n```\n\nRead the first two lines: the new version fails one time in five, and so does the courier Camel. Which one is it? **Both together.** Only the new version with Camel. And nobody had planned this question: it was possible because the two fields are **in the same line**.\n\n**What do you put into the line?**\n\n| The question | The fields |\n|---|---|\n| what was it, and how did it end? | `event`, `result`, the kind of error, `ms` |\n| which program? | the version, the server, when it started |\n| which customer and which order? | the city, how many items, how it was paid |\n| what did we do on the way? | how many tries, whether it came from the cache, which courier |\n\n**The version comes first.** Most troubles begin after something was published. Without this field you guess, and with it you know in a minute.'),
      `import random
from collections import defaultdict

def evening(n=4000):
    """One event for each order that was tried, with all that we knew at that moment."""
    rng = random.Random(4)
    for number in range(n):
        event = {"app": rng.choice(["5.1", "5.1", "5.2"]), "city": rng.choice(["Riyadh", "Jeddah", "Abha"]),
                 "courier": rng.choice(["Swift", "Camel", "Falcon"]), "pay": rng.choice(["card", "cash"]), "items": rng.randint(1, 4)}
        broken = event["app"] == "5.2" and event["courier"] == "Camel"           # nobody knows this yet
        event["ok"] = rng.random() > (0.6 if broken else 0.01)
        yield event

events = list(evening())
bad = sum(not e["ok"] for e in events)
print(f"{bad} of {len(events)} orders failed: {bad / len(events):.1%}. Who is hit?\\n")

def split(events, *fields):
    groups = defaultdict(list)
    for event in events:
        groups[tuple(event[field] for field in fields)].append(not event["ok"])
    worst = max(groups, key=lambda key: sum(groups[key]) / len(groups[key]))
    return sum(groups[worst]) / len(groups[worst]), worst

names = [name for name in events[0] if name != "ok"]
for share, worst, field in sorted(((*split(events, name), name) for name in names), reverse=True):
    print(f"{field:8} worst: {worst[0]!s:8} {share:6.1%}")
share, worst = split(events, "app", "courier")
print(f"\\napp and courier together: {worst} {share:.1%}   <- here it is")`,
      B('مجموعة فيها طلب واحد فشل تعني «100% فشل» وتقف في أول القائمة. اطلب حداً أدنى للعدد قبل أن ترتب، وإلا طاردت عميلاً واحداً كتب رقم بطاقته خطأ.', 'A group with one order that failed is “100% failed”, and stands at the top of the list. Ask for a smallest number before you sort, or else you run after one customer who mistyped a card number.'), { run: 1 }),
    L(B('كل دالة تضيف ما تعرفه', 'Each function adds what it knows'),
      B('من يعرف عدد المحاولات؟ دالة الدفع. ومن يعرف المجموع؟ دالة السعر. ومن يكتب السطر؟ البداية. فهل نمرر قاموساً إلى كل دالة في المشروع؟\n\nلا. عرفت `ContextVar` في الأسبوع 35، وحملت فيها رقم الطلب. هنا تحمل **السطر كله**، وكل دالة تقول `note(...)`:\n\n```\n{"event": "order", "request": "r1", "items": 1, "total": 65, "pay": "card", "tries": 2, "result": "ok"}\n{"event": "order", "request": "r2", "items": 2, "total": 130, "pay": "card", "tries": 2, "result": "error", "error": "TimeoutError: the bank does not answer"}\n{"event": "order", "request": "r3", "items": 1, "total": 65, "pay": "card", "tries": 2, "result": "ok"}\n```\n\nالثلاثة عملت **في الوقت نفسه**، ولم يختلط شيء: لكل مهمة قاموسها. وجرّبناها خلف FastAPI: دالة عادية بلا `async` تضيف إلى السطر نفسه أيضاً.\n\n**وثلاث قواعد:**\n\n1. **يُكتب في `finally`.** السطر الذي تحتاج إليه أكثر هو سطر العمل الذي فشل.\n2. **ما عرفته قبل الخطأ يبقى.** في `r2` ترى المجموع وعدد المحاولات، مع أن الدفع فشل.\n3. **السجل لا يكسر الطلب.** إن تعذّر تحويل قيمة إلى JSON فاكتب سطراً أقصر. لا تجعل عميلاً يخسر طلبه لأن الكتابة عنه فشلت.\n\n**والعمل الطويل سطران.** استيراد يأخذ ساعة، وفي الدقيقة الأربعين نفدت الذاكرة. من يُقتل لا يصل إلى `finally`، فلا سطر. اكتب سطراً قصيراً عند البداية (`import started`)، ومن بدأ ولم ينتهِ يظهر.\n\nوفي القوالب `events.py`: هذه الفكرة كاملة، مع ما في الدرسين القادمين. وللمشاريع الكبيرة مكتبة جاهزة معروفة اسمها `structlog` تفعل الشيء نفسه.',
        'Who knows how many tries there were? The function that pays. Who knows the total? The function for the price. And who writes the line? The beginning. So do we hand a dictionary to each function of the project?\n\nNo. You met `ContextVar` in week 35, and it carried the number of the request. Here it carries **the whole line**, and each function says `note(...)`:\n\n```\n{"event": "order", "request": "r1", "items": 1, "total": 65, "pay": "card", "tries": 2, "result": "ok"}\n{"event": "order", "request": "r2", "items": 2, "total": 130, "pay": "card", "tries": 2, "result": "error", "error": "TimeoutError: the bank does not answer"}\n{"event": "order", "request": "r3", "items": 1, "total": 65, "pay": "card", "tries": 2, "result": "ok"}\n```\n\nAll three ran **at the same time**, and nothing was mixed up: each task has its own dictionary. We tried it behind FastAPI too: a usual function without `async` also adds to the same line.\n\n**And three rules:**\n\n1. **It is written in `finally`.** The line that you need most is the line of the work that failed.\n2. **What you knew before the error stays.** In `r2` you see the total and the number of tries, although the payment failed.\n3. **A log does not break an order.** If a value cannot become JSON, write a shorter line. Do not let a customer lose an order because writing about it has failed.\n\n**And long work has two lines.** An import takes an hour, and after forty minutes the memory is full. Whoever is killed does not reach `finally`, so there is no line. Write a short line at the start (`import started`), and what has begun and not ended can be seen.\n\nIn the templates there is `events.py`: this idea in full, with what comes in the next two lessons. For large projects there is a well-known library called `structlog` that does the same.'),
      `import asyncio, contextvars, json

current = contextvars.ContextVar("event")

def note(**fields):
    """Any function may add what it knows. It does not have to know the request."""
    current.get().update(fields)

async def price(items):
    await asyncio.sleep(0.01)
    note(items=len(items), total=65 * len(items))

async def pay(card):
    await asyncio.sleep(0.02)
    note(pay="card", tries=2)
    if card == "old":
        raise TimeoutError("the bank does not answer")

async def order(number, items, card):
    event = {"event": "order", "request": number}
    token = current.set(event)
    try:
        await price(items)
        await pay(card)
        event["result"] = "ok"
    except Exception as error:
        event |= {"result": "error", "error": f"{type(error).__name__}: {error}"}
    finally:
        print(json.dumps(event))                       # once, at the end, whatever has happened
        current.reset(token)

async def main():
    await asyncio.gather(order("r1", ["beans"], "new"), order("r2", ["beans", "gift"], "old"), order("r3", ["gift"], "new"))

asyncio.run(main())`,
      B('نسيت `current.reset(token)` في عامل يأخذ الرسائل واحدة بعد أخرى. فأضافت الرسالة الثانية إلى سطر الأولى، وظهر أن عميلاً دفع مرتين. ابدأ كل عمل بقاموس جديد، وأغلقه في `finally`.', 'You forgot `current.reset(token)` in a worker that takes one message after the other. So the second message added to the line of the first, and it looked as if a customer had paid twice. Begin each piece of work with a new dictionary, and close it in `finally`.'), { run: 1 }),
    L(B('قائمة بما يُسمح، لا بما يُمنع', 'A list of what may, not of what may not'),
      B('السطر العريض مغرٍ: ضع الطلب كله! وفيه كلمة مرور، ورقم جوال، وبطاقة. والسجل يُنسخ ويُقرأ ويُرسل إلى شركة أخرى، ولا أحد يحذفه.\n\nهذا سطر واحد بطريقتين:\n\n```\nhide_the_bad - leaked: [\'reem@example.com\', \'0501234567\', \'Bearer abc\', \'0507654321\', \'t-99\']\nkeep_the_good - leaked: nothing\n{"event": "order", "ms": 212, "total": 450, "result": "ok", "person": "0bd82401c6", "left_out": ["Authorization", "card_no", "mobile", "note", "password", "x"]}\n```\n\nالأولى تخفي ما فيه `password` أو `token` أو `card`. وهي تبدو ذكية، وتسرّب خمسة أشياء: رقماً اسمه `mobile`، ورقماً داخل ملاحظة، ومفتاحاً داخل قاموس. **لا أحد يستطيع أن يكتب كل ما هو خطير.**\n\nوالثانية تقلب السؤال: ما ليس في القائمة **لا يخرج**. رأيت الفكرة نفسها في الأسبوع 44 مع العناوين. وحين يضيف سامي حقلاً جديداً لا يتسرب شيء، بل يظهر اسمه في `left_out`.\n\n**وكيف أعرف أنه العميل نفسه؟** نكتب علامة بدل الاسم: `hmac` بمفتاح سري. العميل نفسه يأخذ العلامة نفسها، ولا تُقرأ منها هويته.\n\n**ولماذا لا يكفي `sha256` وحده؟** أرقام الجوال مئة مليون تقريباً، والحاسوب يجربها كلها في دقائق. المفتاح السري هو الذي يمنع ذلك. ومع هذا **تبقى العلامة بيانات شخصية**: من عنده المفتاح يعود بها إلى صاحبها.\n\n**ورسالة الخطأ أيضاً.** ‏`ValueError: reem@example.com is not valid`: المكتبة كتبت البريد في الرسالة. لذلك يكتب القالب **نوع** الخطأ فقط.\n\n| اكتب | بدل |\n|---|---|\n| عدد القطع والمجموع | قائمة ما اشترى |\n| المدينة | العنوان |\n| علامة | البريد والجوال |\n| «البطاقة رُفضت» | رد البنك كاملاً |',
        'The wide line is tempting: put the whole order in! And there is a password in it, a mobile number and a card. And a log is copied, read and sent to another company, and nobody deletes it.\n\nHere is one line in two ways:\n\n```\nhide_the_bad - leaked: [\'reem@example.com\', \'0501234567\', \'Bearer abc\', \'0507654321\', \'t-99\']\nkeep_the_good - leaked: nothing\n{"event": "order", "ms": 212, "total": 450, "result": "ok", "person": "0bd82401c6", "left_out": ["Authorization", "card_no", "mobile", "note", "password", "x"]}\n```\n\nThe first one hides whatever has `password`, `token` or `card` in its name. It looks clever, and it leaks five things: a number called `mobile`, a number inside of a note, a key inside of a dictionary. **Nobody can write down all that is dangerous.**\n\nThe second one turns the question around: what is not on the list **does not go out**. You saw the same idea in week 44 with addresses. And when Sami adds a new field nothing leaks, and its name shows up in `left_out`.\n\n**And how do I know that it is the same customer?** We write a mark in place of the name: `hmac` with a secret key. The same customer gets the same mark, and nobody can read from it who it is.\n\n**And why is `sha256` alone not enough?** There are about a hundred million mobile numbers, and a computer tries all of them in minutes. It is the secret key that stops this. And still the mark **stays personal data**: whoever has the key can go back to the person.\n\n**The message of an error, too.** `ValueError: reem@example.com is not valid`: the library wrote the mail address into the message. This is why the template writes only the **kind** of error.\n\n| Write | In place of |\n|---|---|\n| the number of items and the total | the list of what was bought |\n| the city | the address |\n| a mark | mail address and mobile number |\n| “the card was refused” | the whole answer of the bank |'),
      `import hashlib, hmac, json, re

KEY = b"only-for-the-log"                              # from a secret, and not from the code

EVENT = {"event": "order", "ms": 212, "total": 450, "result": "ok", "who": "reem@example.com",
         "password": "pa55", "mobile": "0501234567", "Authorization": "Bearer abc", "card_no": "4111111111111111",
         "note": "call me at 0507654321 please", "x": {"token": "t-99"}}
SECRETS = ["reem@example.com", "pa55", "0501234567", "Bearer abc", "4111111111111111", "0507654321", "t-99"]

def hide_the_bad(event):
    """A list of what is forbidden."""
    return {k: "***" if re.search("password|token|secret|card", k, re.I) else v for k, v in event.items()}

ALLOWED = {"event": str, "ms": int, "total": int, "result": str}

def keep_the_good(event):
    """A list of what may go in. A person becomes a mark: the same person, the same mark, and no name."""
    clean = {k: v for k, v in event.items() if type(v) is ALLOWED.get(k)}
    if "who" in event:
        clean["person"] = hmac.new(KEY, event["who"].encode(), hashlib.sha256).hexdigest()[:10]
    left_out = sorted(event.keys() - clean.keys() - {"who"})
    return clean | {"left_out": left_out}              # so that you notice a new field

for clean in (hide_the_bad, keep_the_good):
    line = json.dumps(clean(EVENT))
    print(clean.__name__, "- leaked:", [s for s in SECRETS if s in line] or "nothing")
print(line)`,
      B('تسرّب البريد إلى السجل سنة كاملة، ثم أُصلح الكود. والنسخ القديمة باقية: في الخادم، وفي النسخ الاحتياطية، وعند شركة المراقبة. اكتب سطراً تجريبياً فيه بريد وكلمة مرور، وتجربة تفشل إن ظهر أحدهما.', 'Mail addresses leaked into the log for a whole year, and then the code was repaired. The old copies are still there: on the server, in the backups, and at the company for monitoring. Write a trial line with a mail address and a password in it, and a test that fails if one of them shows up.'), { run: 1 }),
    L(B('ماذا تبقي حين يكثر؟', 'What do you keep when it is too much?'),
      B('مئتا ألف سطر في اليوم. الربع أسئلة «هل أنت حي؟»، وتسعة وتسعون من كل مئة من الباقي طلبات سليمة تشبه بعضها. وشركة المراقبة تأخذ على كل سطر.\n\n**الترتيب مهم: احذف ما لا معنى له أولاً، ثم أبقِ كل غريب، ثم خذ عينة من العادي.**\n\n```\nwritten: 7,951 of 200,000 events = 4.0%\nfailed:     262 kept, and there were 262\nall orders: 153,757 by weight, and there were 150,000\nwithout the weight the error rate looks like 3.3%, and it is 0.2%\n```\n\nكتبنا 4% فقط، ولم نفقد خطأ واحداً. لكن انظر إلى السطر الأخير: من يعدّ الأسطر المحفوظة يرى 3.3% أخطاء، والحقيقة 0.2%. **لأننا أبقينا كل الأخطاء، وواحداً من عشرين من السليم.**\n\nلذلك في كل سطر `weight`: كم حدثاً يمثّل؟ الخطأ يمثّل نفسه (1)، والسليم يمثّل عشرين. **اجمع الأوزان، ولا تعدّ الأسطر.** والنتيجة تقريبية (153 ألفاً بدل 150)، وهذا يكفي لسؤال «من يتأذى».\n\n**ولماذا لا نستعمل `random`؟** الطلب الواحد يمر بالموقع، ثم بالعامل، ثم بالفاتورة. لو اختار كل برنامج وحده لبقي نصف القصة. لذلك نحسب من **رقم الطلب** نفسه: كل البرامج تقول نعم معاً، أو لا معاً.\n\nوانتبه: لا تستعمل `hash()` الجاهزة هنا. نتيجتها للنص تختلف في كل تشغيل.\n\n**ومتى تبدأ العينات؟** ليس اليوم. متجر فيه ألفا طلب في اليوم يكتب أقل من ميغابايت واحد: أبقِ كل شيء. ابدأ حين ترى المبلغ في الفاتورة.\n\n**وكم تحفظ؟** قرار تكتبه مرة واحدة: مثلاً التفاصيل ثلاثون يوماً، والأعداد اليومية سنتان. وما لا موعد لحذفه يبقى إلى الأبد.',
        'Two hundred thousand lines a day. A quarter of them are the question “are you alive?”, and of the rest ninety-nine in a hundred are orders that went well and look alike. And the company for monitoring takes money for each line.\n\n**The order counts: first drop what means nothing, then keep all that is strange, and then take a sample of what is usual.**\n\n```\nwritten: 7,951 of 200,000 events = 4.0%\nfailed:     262 kept, and there were 262\nall orders: 153,757 by weight, and there were 150,000\nwithout the weight the error rate looks like 3.3%, and it is 0.2%\n```\n\nWe wrote only 4%, and lost not one error. But look at the last line: whoever counts the kept lines sees 3.3% errors, and the truth is 0.2%. **Because we kept all of the errors, and one in twenty of those that went well.**\n\nSo each line has a `weight`: how many events does it stand for? An error stands for itself (1), and one that went well stands for twenty. **Add up the weights, and do not count the lines.** The result is not exact (153 thousand in place of 150), and this is enough for the question “who is hit”.\n\n**And why do we not use `random`?** One order goes through the site, then the worker, then the invoice. If each program chose by itself, half of the story would be left. So we work it out from **the number of the request**: all programs say yes together, or no together.\n\nAnd take care: do not use the built-in `hash()` here. For a text it gives something else each time the program starts.\n\n**And when do you begin with samples?** Not today. A shop with two thousand orders a day writes less than one megabyte: keep everything. Begin when you see the amount on the bill.\n\n**And how long do you keep it?** You write this down once: for example the details for thirty days, and the daily numbers for two years. What has no date for deleting stays for ever.'),
      `import hashlib, random

def day(n=200_000, seed=2):
    rng = random.Random(seed)
    for i in range(n):
        health = i % 4 == 0                            # the door asks /live again and again
        yield {"request": f"r{i}", "path": "/live" if health else "/orders",
               "ms": 1 if health else int(rng.lognormvariate(4.6, 0.6)), "ok": health or rng.random() > 0.002}

def one_in(request, n):
    """The same answer for the same request, in each program: so a story is kept whole, or not at all."""
    return int(hashlib.sha256(request.encode()).hexdigest()[:8], 16) % n == 0

def keep(event, n=20):
    """0: throw away. Else: for how many events this one stands."""
    if event["path"] == "/live":
        return 0
    if not event["ok"] or event["ms"] > 1000:
        return 1                                       # all that is strange stays
    return n if one_in(event["request"], n) else 0

events = list(day())
kept = [(event, weight) for event in events if (weight := keep(event))]
real = [e for e in events if e["path"] != "/live"]
print(f"written: {len(kept):,} of {len(events):,} events = {len(kept) / len(events):.1%}")
print(f"failed:     {sum(not e['ok'] for e, _ in kept)} kept, and there were {sum(not e['ok'] for e in real)}")
print(f"all orders: {sum(w for _, w in kept):,} by weight, and there were {len(real):,}")
print(f"without the weight the error rate looks like {sum(not e['ok'] for e, _ in kept) / len(kept):.1%}, and it is {sum(not e['ok'] for e in real) / len(real):.1%}")`,
      B('أخذت واحداً من مئة من كل شيء، «حتى تكون عادلة». في تلك الليلة فشل أربعون طلباً، ولم يبقَ منها سطر واحد. الأخطاء لا تدخل القرعة.', 'You took one in a hundred of everything, “to be fair”. In that night forty orders failed, and not one line of them was left. Errors do not take part in the draw.'), { run: 1 }),
    L(B('البعيد يحكي عن نفسه', 'What is far away tells about itself'),
      B('في المستودع أربع طابعات ملصقات، كل واحدة حاسوب صغير عليه برنامج Python. لا شاشة لها. وكل صباح يسأل عمر: «لماذا ملصقات البوابة ناقصة؟».\n\nكل طابعة ترسل كل دقيقة «أنا حية». وهذا ما نراه:\n\n```\nonly “I am alive”: north ok, south ok, gate ok, office SILENT\n\nnorth   well, version 2.3\nsouth   1 restart(s) that nobody wanted: power cut, after 1h 39m, version 2.3\ngate    2 restart(s) that nobody wanted: out of memory, after 0h 46m, version 2.1\noffice  never started today: ask somebody to look at the plug\n```\n\nفي السطر الأول `gate ok`: وهي حية فعلاً، لأنها **تموت وتعود** كل ست وأربعين دقيقة. من يسأل «هل هي حية؟» لا يراها أبداً. ومن يقرأ **سطر البداية** يراها فوراً: نسخة قديمة، والذاكرة تنفد.\n\n**سطر البداية، خمسة حقول:**\n\n1. رقم النسخة. (ثلاث طابعات على 2.3، وواحدة نُسيت على 2.1.)\n2. **لماذا بدأت؟** تشغيل عادي، أو نفدت الذاكرة، أو انقطعت الكهرباء، أو نشر.\n3. كم عاشت قبل ذلك.\n4. ما الذي يكاد ينفد: القرص، والذاكرة، والبطارية أو الجهد في الأجهزة الصغيرة.\n5. وقت الجهاز. ساعة متأخرة عشر دقائق تجعل كل سطر آخر يكذب.\n\n**وهذا لكل ما لا تراه،** لا للطابعات فقط: عامل الرسائل، والمهمة الليلية، وبرنامج على حاسوب عميل.\n\n**ومن أين أعرف السبب؟** يكتب البرنامج ملفاً صغيراً عند الإغلاق السليم. إن بدأ ولم يجده فقد مات دون أن يقول شيئاً. وللحاوية يكتب Docker ذلك: `docker inspect` يقول `OOMKilled` ورقم الخروج.\n\n**والصمت خبر أيضاً.** ‏`office` لم ترسل شيئاً، فلا سطر لها في أي مكان. لذلك نمشي على **قائمة ما يجب أن يكون**، لا على قائمة من تكلم.',
        'In the warehouse there are four label printers, and each of them is a small computer with a Python program on it. They have no screen. And each morning Omar asks: “why are labels missing at the gate?”.\n\nEach printer sends “I am alive” once a minute. And this is what we see:\n\n```\nonly “I am alive”: north ok, south ok, gate ok, office SILENT\n\nnorth   well, version 2.3\nsouth   1 restart(s) that nobody wanted: power cut, after 1h 39m, version 2.3\ngate    2 restart(s) that nobody wanted: out of memory, after 0h 46m, version 2.1\noffice  never started today: ask somebody to look at the plug\n```\n\nThe first line says `gate ok`: and it is alive indeed, because it **dies and comes back** every forty-six minutes. Whoever asks “is it alive?” never sees it. Whoever reads **the line of the start** sees it at once: an old version, and the memory is used up.\n\n**The line of the start, five fields:**\n\n1. The version. (Three printers are on 2.3, and one was forgotten on 2.1.)\n2. **Why did it start?** Switched on as usual, out of memory, a power cut, or something was published.\n3. How long it had been running before.\n4. What is nearly used up: the disk, the memory, and the battery or the voltage on small devices.\n5. The clock of the device. A clock that is ten minutes late makes each of the other lines a lie.\n\n**And this is for all that you do not see,** not only for printers: the worker for messages, the job at night, a program on a customer\'s computer.\n\n**And how do I learn the reason?** The program writes a small file when it is closed properly. If it starts and the file is not there, it had died without a word. For a container Docker writes it down: `docker inspect` says `OOMKilled` and the exit code.\n\n**And silence is news, too.** `office` has sent nothing, so there is no line about it anywhere. This is why we walk over **the list of what should be there**, and not over the list of those who spoke.'),
      `# the label printers of the shop are small computers in the warehouse. Each one says something when it starts
STARTS = [
    {"device": "north", "at": "08:00", "version": "2.3", "why": "switched on", "ran_before": "9h 50m", "free_mb": 180},
    {"device": "south", "at": "08:01", "version": "2.3", "why": "switched on", "ran_before": "9h 48m", "free_mb": 176},
    {"device": "gate",  "at": "08:02", "version": "2.1", "why": "switched on", "ran_before": "9h 51m", "free_mb": 91},
    {"device": "gate",  "at": "08:47", "version": "2.1", "why": "out of memory", "ran_before": "0h 45m", "free_mb": 90},
    {"device": "gate",  "at": "09:33", "version": "2.1", "why": "out of memory", "ran_before": "0h 46m", "free_mb": 91},
    {"device": "south", "at": "09:40", "version": "2.3", "why": "power cut", "ran_before": "1h 39m", "free_mb": 176},
]
LAST_WORD = {"north": "09:59", "south": "09:58", "gate": "09:59", "office": "yesterday 18:10"}

print("only “I am alive”:", ", ".join(f"{name} {'ok' if at.startswith('09:5') else 'SILENT'}" for name, at in LAST_WORD.items()))
print()
for name in LAST_WORD:
    mine = [s for s in STARTS if s["device"] == name]
    strange = [s for s in mine if s["why"] != "switched on"]
    if not mine:
        print(f"{name:7} never started today: ask somebody to look at the plug")
    elif strange:
        last = strange[-1]
        print(f"{name:7} {len(strange)} restart(s) that nobody wanted: {last['why']}, after {last['ran_before']}, version {last['version']}")
    else:
        print(f"{name:7} well, version {mine[-1]['version']}")`,
      B('جعلت Docker يعيد تشغيل العامل كلما سقط، فاختفت الشكوى. كان يسقط ثلاثمئة مرة في اليوم، ويفقد رسالة كل مرة. إعادة التشغيل تشتري لك وقتاً، لكنها تخفي السبب: عدّها.', 'You let Docker start the worker again each time it fell, and the complaints were gone. It fell three hundred times a day, and lost a message each time. Starting again buys you time, but it hides the reason: count it.'), { run: 1 })
  ],
  practice: [
    P('في `a1.py` اجعل شرط `broken` شرطاً على المدينة وحدها (`event["city"] == "Abha"`). أي سطر يتغيّر؟ وهل تحتاج إلى حقلين؟', 'In `a1.py` let `broken` depend on the city alone (`event["city"] == "Abha"`). Which line changes? Do you need two fields?', 'تصعد `city` وحدها إلى القمة بنحو 60%، والباقي متقارب. حقل واحد يكفي هذه المرة.', '`city` goes to the top by itself, with about 60%, and the rest is alike. This time one field is enough.'),
    P('في `a1.py` اكتب `if name not in ("ok", "app")` في سطر `names`، واحذف آخر سطرين، كأنك نسيت أن تسجل رقم النسخة. ماذا بقي أمامك؟', 'In `a1.py` write `if name not in ("ok", "app")` in the line of `names`, and delete the last two lines, as if you had forgotten to log the version. What is left?', 'ترى Camel عند 21%، فتتصل بالشركة وتسأل، والخطأ عندك أنت.', 'You see Camel at 21%, call the company and ask, and the mistake is on your own side.'),
    P('في `a2.py` انقل `print` من `finally` إلى آخر `try`. كم سطراً يظهر؟ وأي سطر غاب؟', 'In `a2.py` move the `print` from `finally` to the end of `try`. How many lines are there? Which one is gone?', 'سطران. وغاب `r2`: الوحيد الذي تحتاج إليه.', 'Two lines. `r2` is gone: the only one that you need.'),
    P('في `a3.py` أضف إلى `EVENT` حقلاً جديداً `iban`. ماذا تفعل كل دالة به؟', 'In `a3.py` add a new field `iban` to `EVENT`. What does each function do with it?', 'الأولى تكتبه كاملاً. والثانية تكتب اسمه فقط في `left_out`.', 'The first one writes it in full. The second writes only its name, in `left_out`.'),
    P('في `a4.py` بدّل `one_in` بسطر `return random.random() < 1 / n`، وشغّله مرتين على الطلبات نفسها. هل بقيت الطلبات نفسها؟', 'In `a4.py` replace `one_in` with the line `return random.random() < 1 / n`, and run it twice on the same orders. Are the same orders kept?', 'لا. ولو كان الموقع والعامل برنامجين لبقي من الطلب نصفه.', 'No. And if the site and the worker were two programs, only half of an order would be left.'),
    P('افتح سجل أي برنامج كتبته. اختر آخر خطأ فيه، وحاول أن تجيب من السجل وحده: أي نسخة؟ أي عميل؟ كم محاولة؟', 'Open the log of any program that you wrote. Take the last error in it, and try to answer from the log alone: which version? Which customer? How many tries?', 'كل سؤال بلا جواب هو حقل ناقص. أضفه اليوم، لا في ليلة المشكلة.', 'Each question without an answer is a missing field. Add it today, and not in the night of the trouble.')
  ],
  drills: [
    D(B('اكتب `worst(events, fields, least=20)`. كل حدث قاموس فيه `"ok"`. جرّب كل حقل وحده، وكل حقلين معاً، بترتيب `fields`. أعط `(group, rate)` للمجموعة التي نسبة فشلها أعلى، و`group` قاموس من الحقول إلى القيم. اترك المجموعات التي فيها أقل من `least` حدثاً. عند التساوي فضّل الحقل الواحد. الحقل الغائب قيمته `None`. وإن لم تبقَ مجموعة فأعط `(None, 0)`.', 'Write `worst(events, fields, least=20)`. Each event is a dictionary with `"ok"` in it. Try each field by itself, and each two together, in the order of `fields`. Give `(group, rate)` for the group with the highest share of failures, where `group` is a dictionary from fields to values. Leave out groups with fewer than `least` events. If two are equal, prefer the single field. A missing field has the value `None`. If no group is left, give `(None, 0)`.'),
      `from itertools import combinations

def worst(events, fields, least=20):
    groups = {}
    for event in events:
        for field in fields:
            groups.setdefault((field, event[field]), []).append(not event["ok"])
    best = max(groups, key=lambda key: sum(groups[key]) / len(groups[key]))
    return {best[0]: best[1]}, sum(groups[best]) / len(groups[best])`,
      { test: `def E(app, courier, ok, n): return [{"app": app, "courier": courier, "ok": ok}] * n
shop = E("5.1", "Camel", True, 50) + E("5.2", "Swift", True, 50) + E("5.2", "Camel", False, 30) + E("5.2", "Camel", True, 20) + E("5.1", "Swift", True, 50)
assert worst(shop, ["app", "courier"]) == ({"app": "5.2", "courier": "Camel"}, 0.6), worst(shop, ["app", "courier"])
one = E("5.1", "Mule", False, 3)
assert worst(shop + one, ["app", "courier"])[0] == {"app": "5.2", "courier": "Camel"}, "three orders are not a pattern"
assert worst(shop + one, ["app", "courier"], least=3) == ({"courier": "Mule"}, 1.0), "equal: the single field is enough"
assert worst([{"ok": False}] * 20 + [{"ok": True, "app": "1"}] * 20, ["app"]) == ({"app": None}, 1.0), "a missing field"
assert worst(shop[:5], ["app"]) == (None, 0) and worst([], ["app"]) == (None, 0)` },
      [B('اجمع تحت مفتاح هو `tuple` من أزواج: `tuple((f, event.get(f)) for f in chosen)`. وفي النهاية `dict(key)`.', 'Collect under a key that is a `tuple` of pairs: `tuple((f, event.get(f)) for f in chosen)`. At the end, `dict(key)`.'), B('مفتاح المقارنة: `(rate, -len(key))`. الأقصر يفوز عند التساوي.', 'The key for comparing: `(rate, -len(key))`. The shorter one wins if they are equal.')],
      `from itertools import combinations

def worst(events, fields, least=20):
    choices = [(field,) for field in fields] + list(combinations(fields, 2))
    groups = {}
    for event in events:
        for chosen in choices:
            key = tuple((field, event.get(field)) for field in chosen)
            groups.setdefault(key, []).append(not event["ok"])
    rates = {key: sum(failed) / len(failed) for key, failed in groups.items() if len(failed) >= least}
    if not rates:
        return None, 0
    best = max(rates, key=lambda key: (rates[key], -len(key)))
    return dict(best), rates[best]`),
    D(B('اكتب `clean(event, allowed, key)`. ‏`allowed` قاموس من اسم الحقل إلى نوع (`int`، `str`) أو مجموعة قيم مسموحة. يبقى الحقل إن كان نوعه **هو نفسه** النوع (و`True` ليست عدداً هنا)، أو كانت قيمته في المجموعة. والنص يُقطع عند 80 حرفاً. وإن كان في الحدث `"who"` فأضف `"person"`: أول 10 أحرف من `hmac` بـ`sha256` للنص بأحرف صغيرة وبلا فراغات حوله، والمفتاح `key` (بايتات). وأضف `"left_out"` دائماً: أسماء ما لم يخرج مرتبة، بلا `who`.', 'Write `clean(event, allowed, key)`. `allowed` is a dictionary from the name of a field to a type (`int`, `str`) or to a set of allowed values. A field stays if its type is **exactly** this type (and `True` is no number here), or if its value is in the set. A text is cut at 80 signs. If `"who"` is in the event, add `"person"`: the first 10 signs of the `hmac` with `sha256` of the text in small letters and without spaces around it, with the key `key` (bytes). Always add `"left_out"`: the names of what did not go out, in order, without `who`.'),
      `import hashlib, hmac

def clean(event, allowed, key):
    good = {name: value for name, value in event.items() if name not in ("password", "token")}
    if "who" in event:
        good["person"] = hashlib.sha256(event["who"].encode()).hexdigest()[:10]
    return good`,
      { test: `import hashlib, hmac
allowed = {"event": str, "ms": int, "result": {"ok", "error"}, "note": str}
got = clean({"event": "order", "ms": 12, "result": "ok", "mobile": "0501234567", "who": " Reem@example.com", "token": "t"}, allowed, b"k1")
mark = hmac.new(b"k1", b"reem@example.com", hashlib.sha256).hexdigest()[:10]
assert got == {"event": "order", "ms": 12, "result": "ok", "person": mark, "left_out": ["mobile", "token"]}, got
assert clean({"who": "reem@example.com"}, allowed, b"k1")["person"] == mark != clean({"who": "reem@example.com"}, allowed, b"k2")["person"]
assert clean({"ms": True, "event": 5, "result": "0501234567"}, allowed, b"k") == {"left_out": ["event", "ms", "result"]}
assert clean({"result": ["ok"], "ms": 3}, allowed, b"k") == {"ms": 3, "left_out": ["result"]}, "a list cannot be looked up in a set"
assert clean({"note": "x" * 500}, allowed, b"k") == {"note": "x" * 80, "left_out": []}` },
      [B('‏`type(value) is rule` للنوع. و`isinstance(True, int)` صواب، لذلك لا تكفي.', '`type(value) is rule` for a type. `isinstance(True, int)` is true, so it is not enough.'), B('قائمة في `value in {...}` ترمي `TypeError`. اسأل أولاً إن كانت القيمة `str` أو `int`.', 'A list in `value in {...}` raises a `TypeError`. First ask whether the value is a `str` or an `int`.')],
      `import hashlib, hmac

def clean(event, allowed, key):
    def fits(name, value):
        rule = allowed.get(name)
        if isinstance(rule, set):
            return isinstance(value, (str, int)) and value in rule
        return type(value) is rule
    good = {name: value[:80] if isinstance(value, str) else value for name, value in event.items() if fits(name, value)}
    left_out = sorted(name for name in event if name not in good and name != "who")
    if "who" in event:
        good["person"] = hmac.new(key, event["who"].strip().lower().encode(), hashlib.sha256).hexdigest()[:10]
    return good | {"left_out": left_out}`),
    D(B('اكتب `weight(event, n)`. أعط 0 لمسار `/live` أو `/ready` إن نجح (`event["ok"]`)، و1 لما فشل **ولو كان هذا المسار**، و1 لما زاد على 1000 في `ms`. وغير ذلك: احسب `int(sha256(request).hexdigest()[:8], 16) % n`، وأعط `n` إن كان صفراً، وإلا 0.', 'Write `weight(event, n)`. Give 0 for the path `/live` or `/ready` if it went well (`event["ok"]`), 1 for what failed, **even on these paths**, and 1 for more than 1000 in `ms`. Else work out `int(sha256(request).hexdigest()[:8], 16) % n`, and give `n` if it is zero, and 0 if not.'),
      `import hashlib, random

def weight(event, n):
    return n if random.random() < 1 / n else 0`,
      { test: `import hashlib
def E(request="r1", path="/orders", ok=True, ms=20): return {"request": request, "path": path, "ok": ok, "ms": ms}
assert weight(E(path="/live"), 1) == 0 and weight(E(path="/ready"), 1) == 0
assert weight(E(path="/live", ok=False), 10) == 1, "a failed health check is news"
assert weight(E(ok=False), 10**9) == 1 and weight(E(ms=1001), 10**9) == 1
assert weight(E(ms=1000), 1) == 1 and weight(E(), 1) == 1
def drawn(r): return int(hashlib.sha256(r.encode()).hexdigest()[:8], 16) % 10 == 0
names = [f"r{i}" for i in range(3000)]
got = [weight(E(r), 10) for r in names]
assert got == [10 if drawn(r) else 0 for r in names], "the same answer in each program"
assert 2400 < sum(got) < 3600` },
      [B('ابدأ بالفشل: هو الأقوى. ثم المسارات، ثم البطيء، ثم القرعة.', 'Begin with the failure: it is the strongest. Then the paths, then what is slow, then the draw.'), B('‏`request.encode()` قبل `sha256`.', '`request.encode()` before `sha256`.')],
      `import hashlib

def weight(event, n):
    if not event["ok"]:
        return 1
    if event["path"] in ("/live", "/ready"):
        return 0
    if event["ms"] > 1000:
        return 1
    number = int(hashlib.sha256(event["request"].encode()).hexdigest()[:8], 16)
    return n if number % n == 0 else 0`),
    D(B('اكتب `rates(kept, field)`: من أسطر محفوظة فيها `"weight"` (وإن غاب فهو 1) و`"result"`. أعط قاموساً من قيمة الحقل إلى `(count, rate)`: العدد التقريبي الحقيقي، ونسبة ما ليس `"ok"` بثلاث منازل. والترتيب من أعلى نسبة إلى أقلها. اترك الأسطر التي ليس فيها الحقل.', 'Write `rates(kept, field)`: from kept lines that have a `"weight"` (if it is missing it is 1) and a `"result"`. Give a dictionary from the value of the field to `(count, rate)`: about how many there really were, and the share of those that are not `"ok"`, with three places. The order is from the highest share to the lowest. Leave out lines that do not have the field.'),
      `def rates(kept, field):
    answer = {}
    for event in kept:
        value = event[field]
        count, failed = answer.get(value, (0, 0))
        answer[value] = (count + 1, failed + (event["result"] != "ok"))
    return {value: (count, round(failed / count, 3)) for value, (count, failed) in answer.items()}`,
      { test: `def E(city, result, weight, n): return [{"city": city, "result": result, "weight": weight}] * n
kept = E("Riyadh", "ok", 20, 50) + E("Riyadh", "error", 1, 10) + E("Abha", "ok", 20, 5) + E("Abha", "error", 1, 25)
assert rates(kept, "city") == {"Abha": (125, 0.2), "Riyadh": (1010, 0.01)}, rates(kept, "city")
assert list(rates(kept, "city")) == ["Abha", "Riyadh"], "the worst one first"
assert rates([{"result": "error", "city": "Abha"}, {"result": "ok", "city": "Abha", "weight": 3}, {"result": "error"}], "city") == {"Abha": (4, 0.25)}
assert rates([], "city") == {}` },
      [B('اجمع `event.get("weight", 1)` في العددين معاً: الكل، وما فشل.', 'Add `event.get("weight", 1)` to both sums: all, and those that failed.'), B('‏`dict(sorted(..., key=lambda item: -item[1][1]))` يحفظ الترتيب.', '`dict(sorted(..., key=lambda item: -item[1][1]))` keeps the order.')],
      `def rates(kept, field):
    counts = {}
    for event in kept:
        if field not in event:
            continue
        one = counts.setdefault(event[field], [0, 0])
        weight = event.get("weight", 1)
        one[0] += weight
        if event["result"] != "ok":
            one[1] += weight
    answer = {value: (count, round(failed / count, 3)) for value, (count, failed) in counts.items()}
    return dict(sorted(answer.items(), key=lambda item: -item[1][1]))`),
    D(B('اكتب `health(expected, lines, now)`. ‏`expected` أسماء الأجهزة. وكل سطر `(minute, device, kind)`، و`kind` هي `"alive"` أو `"start"` (تشغيل مقصود) أو `"crash"` (بداية بعد سقوط). أعط قاموساً لكل جهاز متوقع: `"never"` إن لم يتكلم، أو `"silent"` إن كان آخر كلامه قبل أكثر من 5 دقائق، أو `"restarting"` إن سقط مرتين أو أكثر في آخر 120 دقيقة، أو `"well"`. الأسطر ليست مرتبة، وقد يكون فيها جهاز لا تعرفه: اتركه.', 'Write `health(expected, lines, now)`. `expected` has the names of the devices. Each line is `(minute, device, kind)`, and `kind` is `"alive"`, `"start"` (on purpose) or `"crash"` (a start after it fell). Give a dictionary for each expected device: `"never"` if it never spoke, `"silent"` if it spoke last more than 5 minutes ago, `"restarting"` if it fell twice or more in the last 120 minutes, or `"well"`. The lines are in no order, and there may be a device that you do not know: leave it.'),
      `def health(expected, lines, now):
    last = {}
    for minute, device, kind in lines:
        last[device] = minute
    return {device: "well" if now - minute <= 5 else "silent" for device, minute in last.items()}`,
      { test: `lines = [(595, "gate", "alive"), (599, "north", "alive"), (480, "north", "start"), (527, "gate", "crash"), (573, "gate", "crash"),
         (400, "south", "crash"), (590, "south", "crash"), (597, "south", "alive"), (530, "roof", "alive"), (599, "guest", "alive"), (100, "gate", "alive")]
got = health(["north", "south", "gate", "roof", "office"], lines, 600)
assert got == {"north": "well", "south": "well", "gate": "restarting", "roof": "silent", "office": "never"}, got
assert health(["a"], [(0, "a", "crash"), (1, "a", "crash")], 100) == {"a": "silent"}, "it does not speak now: this comes first"
assert health(["a"], [(480, "a", "crash"), (600, "a", "crash")], 600) == {"a": "restarting"}, "exactly 120 minutes still counts"
assert health([], lines, 600) == {}` },
      [B('امش على `expected`، لا على `lines`: من لم يتكلم لا سطر له.', 'Walk over `expected`, and not over `lines`: whoever did not speak has no line.'), B('آخر كلام هو `max(...)` للدقائق، فالأسطر ليست مرتبة.', 'When it spoke last is the `max(...)` of the minutes, as the lines are in no order.')],
      `def health(expected, lines, now):
    answer = {}
    for device in expected:
        mine = [(minute, kind) for minute, name, kind in lines if name == device]
        falls = sum(kind == "crash" and now - minute <= 120 for minute, kind in mine)
        if not mine:
            answer[device] = "never"
        elif now - max(minute for minute, _ in mine) > 5:
            answer[device] = "silent"
        else:
            answer[device] = "restarting" if falls >= 2 else "well"
    return answer`)
  ],
  code: [
    C(B('`events.py`: سطر واحد لكل عمل، بقائمة ما يُسمح وبعينة لها وزن', '`events.py`: one line for each piece of work, with a list of what may go out and a sample with weights'), `"""events.py: one line for each piece of work, with all that was known about it.

    with work("order", request=request_id) as event:
        event["items"] = 3
        ...
        note(courier="Camel")          # from any function below, it needs no argument
"""
import contextvars, hashlib, json, sys, time
from contextlib import contextmanager

VERSION = "5.2"                         # the version of the program: the first thing that you will ask for
KEEP_ONE_IN = 20                        # of what went well and fast
SLOW_MS = 1000

# only what stands here goes out. A set means: one of these words, and nothing else
ALLOWED = {"event": str, "request": str, "version": str, "ms": int, "result": {"ok", "error"}, "error": str,
           "items": int, "total": int, "tries": int, "city": {"Riyadh", "Jeddah", "Abha"}, "courier": {"Swift", "Camel", "Falcon"},
           "pay": {"card", "cash"}}

_current = contextvars.ContextVar("event", default=None)

def note(**fields):
    event = _current.get()
    if event is not None:               # called from a test or from the shell: nothing to add to
        event.update(fields)

def clean(event):
    def fits(name, value):
        rule = ALLOWED.get(name)
        return value in rule if isinstance(rule, set) else type(value) is rule
    good = {name: value[:80] if isinstance(value, str) else value for name, value in event.items()
            if name in ALLOWED and isinstance(value, (str, int)) and fits(name, value)}
    left_out = sorted(str(name) for name in event if name not in good)
    return good | ({"left_out": left_out} if left_out else {})

def weight(event):
    """0: do not write it. Else: for how many events this one stands."""
    if event["result"] != "ok" or event["ms"] > SLOW_MS:
        return 1
    number = int(hashlib.sha256(str(event.get("request", "")).encode()).hexdigest()[:8], 16)
    return KEEP_ONE_IN if number % KEEP_ONE_IN == 0 else 0

@contextmanager
def work(name, out=None, **fields):
    event = {**fields, "event": name, "version": VERSION, "result": "ok"}
    token, started = _current.set(event), time.perf_counter()
    try:
        yield event
    except BaseException as error:      # also when the task is cancelled
        event.update(result="error", error=type(error).__name__)       # the name only: a message may hold a mail address
        raise
    finally:
        _current.reset(token)
        event["ms"] = round((time.perf_counter() - started) * 1000)
        try:
            stands_for = weight(event)
            if stands_for:
                print(json.dumps(clean(event) | {"weight": stands_for}), file=out or sys.stdout, flush=True)
        except Exception as error:      # a broken log must never break an order
            print(f"events.py: {type(error).__name__}", file=sys.stderr)`, { show: 1 }),
    C(B('`ask.py`: يسأل ملف الأحداث «من يتأذى؟». يحتاج إلى `uv add duckdb`', '`ask.py`: asks the file of events “who is hit?”. It needs `uv add duckdb`'), `"""ask.py: who is hit? Needs: uv add duckdb
Use: python ask.py events.jsonl version courier      (no field: look at each one by itself)"""
import sys
import duckdb

def ask(path, fields, least=20):
    db = duckdb.connect()
    db.execute("CREATE TABLE events AS SELECT * FROM read_json_auto(?, format = 'newline_delimited', union_by_name = true)", [path])
    columns = [row[0] for row in db.execute("DESCRIBE events").fetchall()]
    if unknown := set(fields) - set(columns):
        raise SystemExit(f"no such field: {', '.join(sorted(unknown))}. There are: {', '.join(columns)}")
    for group in [fields] if fields else [[c] for c in columns if c not in ("request", "ms", "result", "error", "weight", "left_out")]:
        names = ", ".join(f'"{name}"' for name in group)            # only names that are columns: checked above
        rows = db.execute(f"""SELECT {names}, sum(weight) AS work, sum(weight) FILTER (result <> 'ok') AS failed
                              FROM events GROUP BY ALL HAVING sum(weight) >= ? ORDER BY coalesce(failed, 0) / work DESC LIMIT 3""", [least]).fetchall()
        print(" and ".join(group))
        for *values, work, failed in rows:
            print(f"   {' + '.join(map(str, values)):24} {int(failed or 0):5} of {int(work):6} failed  {(failed or 0) / work:6.1%}")

if __name__ == "__main__":
    ask(sys.argv[1], sys.argv[2:])`, { show: 1 })
  ],
  words: [
    W('wide event', 'سطر واحد لكل عمل، فيه كل ما عرفناه عنه', 'one line for each piece of work, with all that we knew about it', 'One wide event for each order is enough.'),
    W('telemetry', 'ما يرسله البرنامج عن نفسه وهو يعمل', 'what a program sends about itself while it runs', 'The telemetry of the shop leaves out all names.'),
    W('sampling', 'حفظ بعض الأحداث بدل كلها', 'keeping some of the events in place of all', 'With sampling we write four percent of the lines.'),
    W('pseudonym', 'علامة ثابتة بدل اسم الشخص', 'a fixed mark in place of the name of a person', 'The log has a pseudonym for each customer.'),
    W('uptime', 'كم مضى والبرنامج يعمل بلا توقف', 'how long a program has been running without a break', 'The uptime of the gate printer is never more than an hour.'),
    W('crash loop', 'برنامج يسقط ويعود ويسقط بلا نهاية', 'a program that falls, starts again and falls without end', 'A crash loop looks healthy to a simple check.')
  ],
  read: [
    R('OpenTelemetry: handling sensitive data', 'https://opentelemetry.io/docs/security/handling-sensitive-data/', 'اقرأ عن جمع الأقل، ولماذا لا تكفي البصمة (hash) حين تكون القيم قليلة.', 'Read about collecting less, and why a hash is not enough when there are few possible values.'),
    R('structlog: context variables', 'https://www.structlog.org/en/stable/contextvars.html', 'الفكرة نفسها في مكتبة جاهزة. اقرأ التحذير في أعلى الصفحة عن FastAPI.', 'The same idea in a ready library. Read the warning about FastAPI at the top of the page.')
  ],
  challenge: B('ضع `events.py` في أحد مشاريعك: سطر واحد لكل طلب أو لكل مهمة، وفيه عشرة حقول على الأقل، وأولها رقم النسخة. ثم اكتب تجربة ترسل بريداً ورقم جوال وكلمة مرور **في كل مكان ممكن** (حقل، وملاحظة، ورسالة خطأ)، وتفشل إن ظهر أحدها في الملف. ثم اكسر شيئاً لنوع واحد من الطلبات، وأعط الملف لشخص آخر: هل يجد السبب بـ`ask.py` وحده؟',
        'Put `events.py` into one of your projects: one line for each request or job, with at least ten fields, the version first. Then write a test that sends a mail address, a mobile number and a password **wherever it is possible** (a field, a note, the message of an error), and that fails if one of them shows up in the file. Then break something for one kind of request, and give the file to somebody else: do they find the reason with `ask.py` alone?'),
  quiz: [
    Q(B('لماذا سطر عريض واحد أفضل من عشرة أسطر قصيرة؟', 'Why is one wide line better than ten short ones?'), [
      B('كل الحقول معاً، فتسأل عن أي اثنين منها', 'all fields are together, so you can ask about any two'),
      B('يأخذ مساحة أقل دائماً على القرص', 'it always takes less room on the disk'),
      B('يقرؤه الإنسان أسهل من الأسطر القصيرة', 'a person reads it more easily than short lines'),
      B('لا يحتاج إلى وقت ولا إلى تاريخ', 'it needs no time and no date')
    ], B('السبب كان «النسخة الجديدة مع Camel». لو كان كل حقل في سطر وحده لما سألت هذا السؤال أصلاً.', 'The reason was “the new version with Camel”. With each field in a line of its own you could not even ask this question.')),
    T(B('سطران سليمان وزن كل منهما 20، وخطآن وزن كل منهما 1. اكتب ما يطبعه الكود.\n\n```python\nlines = [("ok", 20), ("ok", 20), ("error", 1), ("error", 1)]     # result, weight\nfailed = sum(w for result, w in lines if result == "error")\nprint(f"{failed / sum(w for _, w in lines):.0%}")\n```', 'Two lines that went well stand for 20 each, and two errors for 1 each. Write what the code prints.\n\n```python\nlines = [("ok", 20), ("ok", 20), ("error", 1), ("error", 1)]     # result, weight\nfailed = sum(w for result, w in lines if result == "error")\nprint(f"{failed / sum(w for _, w in lines):.0%}")\n```'), ['5%', '5'], B('لو عددنا الأسطر لقلنا 50%. والحقيقة 2 من 42، لأن الأخطاء بقيت كلها والسليم واحد من عشرين.', 'Counting the lines we would say 50%. The truth is 2 of 42, as all errors were kept and only one in twenty of the rest.'), {}, `lines = [("ok", 20), ("ok", 20), ("error", 1), ("error", 1)]     # result, weight
failed = sum(w for result, w in lines if result == "error")
print(f"{failed / sum(w for _, w in lines):.0%}")`),
    Q(B('أين تُكتب عبارة كتابة السطر؟', 'Where does the writing of the line stand?'), [
      B('في `finally`', 'in `finally`'),
      B('بعد آخر سطر في `try`', 'after the last line of `try`'),
      B('في أول الدالة', 'at the top of the function'),
      B('في `except` فقط', 'only in `except`')
    ], B('هناك تصل مع النجاح ومع الخطأ ومع الإلغاء. وفي أول الدالة لا تعرف شيئاً بعد.', 'You get there after success, after an error and when the task is cancelled. At the top of the function you know nothing yet.')),
    T(B('حدث خطأ في منتصف العمل. اكتب ما يطبعه الكود.\n\n```python\ndef work():\n    event = {"result": "ok"}\n    try:\n        event["items"] = 2\n        1 / 0\n        event["total"] = 130\n    except ZeroDivisionError:\n        event["result"] = "error"\n    finally:\n        print(len(event))\nwork()\n```', 'There was an error in the middle of the work. Write what the code prints.\n\n```python\ndef work():\n    event = {"result": "ok"}\n    try:\n        event["items"] = 2\n        1 / 0\n        event["total"] = 130\n    except ZeroDivisionError:\n        event["result"] = "error"\n    finally:\n        print(len(event))\nwork()\n```'), ['2'], B('‏`result` و`items`. ما عُرف قبل الخطأ يبقى في السطر، وما بعده لم يصل إليه أحد.', '`result` and `items`. What was known before the error stays in the line, and nobody got to what comes after.'), {}, `def work():
    event = {"result": "ok"}
    try:
        event["items"] = 2
        1 / 0
        event["total"] = 130
    except ZeroDivisionError:
        event["result"] = "error"
    finally:
        print(len(event))
work()`),
    Q(B('أي حقل يُضاف أولاً إلى كل سطر؟', 'Which field do you add to each line first?'), [
      B('رقم نسخة البرنامج', 'the version of the program'),
      B('اسم العميل الكامل', 'the full name of the customer'),
      B('نص الطلب كله', 'the whole text of the request'),
      B('اسم المبرمج الذي كتبه', 'the name of the programmer')
    ], B('أكثر المشكلات تبدأ بعد نشر. بهذا الحقل تعرف في دقيقة هل ترجع إلى النسخة السابقة.', 'Most troubles begin after publishing. With this field you know in a minute whether to go back to the version before.')),
    Q(B('تخفي كل حقل في اسمه `password` أو `card`. أين الخطأ في هذه الطريقة؟', 'You hide each field with `password` or `card` in its name. What is wrong with this way?'), [
      B('ما لم تفكر فيه يخرج كما هو', 'whatever you did not think of goes out as it is'),
      B('تأخذ وقتاً طويلاً في كل طلب', 'it takes a long time for each request'),
      B('تخفي أيضاً رقم النسخة والوقت', 'it hides the version and the time, too'),
      B('تحذف السطر كله من السجل', 'it deletes the whole line from the log')
    ], B('الجوال داخل ملاحظة، والمفتاح داخل قاموس. القائمة المسموحة تقلب السؤال، فلا يخرج الجديد وحده.', 'The mobile number in a note, and the key in a dictionary. A list of what may go out turns it around, so nothing new goes out by itself.')),
    T(B('الحقل `ms` يجب أن يكون عدداً، وجاءت `True`. اكتب ما يطبعه الكود.\n\n```python\nprint(type(True) is int, isinstance(True, int))\n```', 'The field `ms` has to be a number, and `True` came. Write what the code prints.\n\n```python\nprint(type(True) is int, isinstance(True, int))\n```'), ['False True'], B('‏`True` نوع من الأعداد عند `isinstance`. ومع `type(...) is` تسأل عن النوع نفسه فقط.', 'For `isinstance`, `True` is a kind of number. With `type(...) is` you ask for exactly this type.'), {}, `print(type(True) is int, isinstance(True, int))`),
    Q(B('طابعة البوابة ترسل «أنا حية» كل دقيقة، وملصقات ناقصة. ما الحقل الذي يكشف السبب؟', 'The printer at the gate says “I am alive” each minute, and labels are missing. Which field shows the reason?'), [
      B('لماذا بدأت، وكم عاشت قبل ذلك', 'why it started, and how long it ran before'),
      B('كم مرة أرسلت «أنا حية» اليوم', 'how often it said “I am alive” today'),
      B('عدد الطابعات في المستودع', 'how many printers there are in the warehouse'),
      B('اسم الموظف عند البوابة', 'the name of the person at the gate')
    ], B('تسقط وتعود قبل أن يلاحظ أحد، فتبدو حية دائماً. سطر البداية يقول: نفدت الذاكرة، بعد 46 دقيقة.', 'It falls and comes back before anybody notices, so it always looks alive. The line of the start says: out of memory, after 46 minutes.')),
    O(B('مئتا ألف سطر في اليوم. رتّب ما تقرره لكل سطر:', 'Two hundred thousand lines a day. Put in order what you decide for each line.'), [
      B('هل فشل؟ يبقى', 'did it fail? It stays'),
      B('هل هو سؤال «هل أنت حي؟»؟ يُترك', 'is it the question “are you alive?”? It is dropped'),
      B('هل كان بطيئاً؟ يبقى', 'was it slow? It stays'),
      B('قرعة من رقم الطلب', 'a draw from the number of the request'),
      B('يُكتب مع وزنه', 'it is written with its weight')
    ], B('الفشل أولاً، فسؤال «هل أنت حي؟» الذي فشل خبر مهم. والقرعة في الآخر، للعادي فقط.', 'The failure comes first, as a failed “are you alive?” is important news. The draw comes last, and only for what is usual.'))
  ]
};
