// Python week 47, day 3 — the story of one order: steps inside of steps, one number that travels through the queue, where the time really went, what an agent did and what it cost, and which stories to keep.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. traced.py and tree.py ran here with FastAPI 0.170.9 and OpenTelemetry 1.46.2 (errors, a worker, a message without a trace). The two lines for Caddy were checked with `caddy validate` (2.10). No service for monitoring was used, and the OTLP exporter did not run. The rules for traceparent are from the W3C text, the fields for AI calls from the OpenTelemetry GenAI conventions (status: Development), read on the same day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قصة طلب واحد', 'The story of one order'),
  goal: B('تكتب خطوات الطلب الواحد عبر الموقع والطابور والعامل بقصة واحدة، وتجد أين ذهب الوقت حقاً، وتعرف ماذا فعل وكيل الذكاء الاصطناعي وكم كلّف، وتحفظ القصص المهمة دون غيرها.',
        'You write the steps of one order through the site, the queue and the worker as one story, find where the time really went, know what an AI agent did and what it cost, and keep the stories that matter and not the others.'),
  learn: [
    L(B('خطوات داخل خطوات', 'Steps inside of steps'),
      B('طلب واحد أخذ 570 جزءاً من الألف. أين ذهبت؟ السطر العريض يقول كم أخذ كله، والأرقام تقول إن كثيرين مثله. ولا أحد منهما يقول **أين**.\n\nلذلك نكتب لكل خطوة: اسمها، ومتى بدأت، ومتى انتهت، **ومن فوقها**. الخطوة الواحدة اسمها **span**، والقصة كلها **trace**.\n\n```\nPOST /orders          570 ms |######################################\n  prices              150 ms |##########\n    SELECT price       25 ms |#\n    SELECT price       25 ms | #\n    SELECT price       25 ms |   #\n    SELECT price       25 ms |     #\n    SELECT price       25 ms |      #\n    SELECT price       25 ms |        #\n  pay                   90 ms |          ######\n    bank               90 ms |          ######\n  save                 20 ms |                                    #\n```\n\nفي نظرة واحدة ترى ثلاثة أشياء لا يقولها أي رقم:\n\n1. **درج من خطوات متشابهة.** ستة أسئلة إلى القاعدة، واحد بعد الآخر. سؤال واحد بستة منتجات يكفي (الأسبوع 41).\n2. **البنك ليس المشكلة.** الجميع كان يظن ذلك.\n3. **فراغ.** بين `pay` و`save` مرت 310 أجزاء ولا خطوة فيها! شيء يعمل هناك ولم يضع له أحد اسماً. هنا كانت كتابة الفاتورة، وهي أطول ما في القصة.\n\n**الفراغ هو أهم ما في الرسم.** إنه يقول لك أين تضع الخطوة القادمة.\n\nوكيف يعرف `span` من فوقه؟ ‏`ContextVar` مرة أخرى: يحفظ الخطوة المفتوحة الآن، ويعيد السابقة حين تنتهي.\n\n**وكم خطوة تضع؟** واحدة لكل ما **ينتظر**: القاعدة، وشركة أخرى، وملف كبير. لا تضعها حول كل دالة: قصة فيها ألف خطوة لا يقرؤها أحد.',
        'One order took 570 milliseconds. Where did they go? The wide line says how long all of it took, and the numbers say that there are many like it. Neither of them says **where**.\n\nSo for each step we write its name, when it began, when it ended, **and what is above it**. One step is called a **span**, and the whole story a **trace**.\n\n```\nPOST /orders          570 ms |######################################\n  prices              150 ms |##########\n    SELECT price       25 ms |#\n    SELECT price       25 ms | #\n    SELECT price       25 ms |   #\n    SELECT price       25 ms |     #\n    SELECT price       25 ms |      #\n    SELECT price       25 ms |        #\n  pay                   90 ms |          ######\n    bank               90 ms |          ######\n  save                 20 ms |                                    #\n```\n\nAt one look you see three things that no number tells you:\n\n1. **A stair of steps that are alike.** Six questions to the database, one after the other. One question for six products is enough (week 41).\n2. **The bank is not the trouble.** Everybody thought so.\n3. **A gap.** Between `pay` and `save` 310 milliseconds went by without any step! Something works there, and nobody gave it a name. It was the writing of the invoice, the longest thing in the story.\n\n**The gap is the most important part of the picture.** It tells you where to put the next step.\n\nAnd how does a `span` know what is above it? By a `ContextVar` again: it keeps the step that is open now, and puts back the one before when it ends.\n\n**And how many steps do you make?** One for all that **waits**: the database, another company, a large file. Do not put one around each function: a story with a thousand steps is read by nobody.'),
      `import contextvars, itertools, time
from contextlib import contextmanager

inside = contextvars.ContextVar("span", default=None)
numbers, spans = itertools.count(1), []

class Clock:                                      # a clock that we turn by hand, so the numbers are the same each time
    now = 0
    def work(self, ms): self.now += ms
clock = Clock()

@contextmanager
def span(name, **fields):
    """One step: who is above it, when it began, how long it took."""
    above = inside.get()
    me = {"id": next(numbers), "parent": above and above["id"], "name": name, "start": clock.now, **fields}
    token = inside.set(me)
    try:
        yield me
    except Exception as error:
        me["error"] = type(error).__name__
        raise
    finally:
        me["end"] = clock.now
        inside.reset(token)
        spans.append(me)

def order():
    with span("POST /orders"):
        with span("prices"):
            for item in range(6):
                with span("SELECT price"): clock.work(25)
        with span("pay"):
            with span("bank", tries=1): clock.work(90)
        clock.work(310)                            # somebody writes the invoice here, and nobody measures it
        with span("save"): clock.work(20)

order()
def show(parent=None, depth=0):
    for one in sorted((s for s in spans if s["parent"] == parent), key=lambda s: s["start"]):
        bar = " " * (one["start"] // 15) + "#" * max(1, (one["end"] - one["start"]) // 15)
        print(f"{'  ' * depth + one['name']:20} {one['end'] - one['start']:4} ms |{bar}")
        show(one["id"], depth + 1)
show()`,
      B('وضعت خطوة حول النداء إلى شركة الشحن، ونسيت الانتظار **قبله** في صف الاتصالات. الخطوة تقول 80 جزءاً، والعميل انتظر ثانيتين. ضع الخطوة حول الانتظار أيضاً.', 'You put a step around the call to the courier, and forgot the waiting **before** it, in the line for a connection. The step says 80 milliseconds, and the customer waited for two seconds. Put the step around the waiting, too.'), { run: 1 }),
    L(B('رقم واحد يسافر', 'One number that travels'),
      B('الموقع يضع رسالة في الطابور، والعامل يأخذها بعد دقيقة، ثم ينادي خدمة البريد. ثلاثة برامج. فمن يعرف أنها قصة واحدة؟\n\n```\nforgotten: 2 stories\n   site          trace ff08db…  parent none\n   worker        trace 077493…  parent none\n   mail service  trace 077493…  parent f9ff92\ncarried on: 1 story\n   site          trace 98153e…  parent none\n   worker        trace 98153e…  parent 78c766\n   mail service  trace 98153e…  parent 629547\n```\n\nالذي يسافر سطر واحد متفق عليه في كل اللغات، اسمه `traceparent`:\n\n```\n00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\n```\n\nأربعة أجزاء: النسخة، ورقم القصة (32 حرفاً)، ورقم الخطوة التي **أرسلت** (16)، وعلامات: آخر رقم `1` يعني «احفظ هذه القصة».\n\n**في HTTP هو ترويسة.** ‏FastAPI يقرؤها وحده. **وفي الطابور ضعه داخل الرسالة:** حين يأخذها العامل بعد ساعة لا يوجد طلب ولا ترويسات. هذه هي الخطوة التي تُنسى، فتنتهي القصة عند الطابور، وهناك تبدأ أكثر المشكلات.\n\n**وعند كل برنامج:** الرقم الطويل يبقى، ورقم المرسل يتغيّر إلى رقمك أنت.\n\n**وما جاء من الإنترنت ليس صادقاً.** أي زائر يستطيع أن يرسل `traceparent`: يختار رقم قصة موجودة فيخلط قصته بها، أو يضع `01` في كل طلب فتحفظ كل شيء وتدفع. عند الباب العام احذفه وابدأ قصة جديدة. في Caddy سطران:\n\n```\nrequest_header -traceparent\nrequest_header -tracestate\n```\n\nوما ليس بالشكل الصحيح يُرمى كله وتبدأ قصة جديدة: لا تصلح نصفه.',
        'The site puts a message into the queue, the worker takes it a minute later, and then calls the service for mail. Three programs. So who knows that it is one story?\n\n```\nforgotten: 2 stories\n   site          trace ff08db…  parent none\n   worker        trace 077493…  parent none\n   mail service  trace 077493…  parent f9ff92\ncarried on: 1 story\n   site          trace 98153e…  parent none\n   worker        trace 98153e…  parent 78c766\n   mail service  trace 98153e…  parent 629547\n```\n\nWhat travels is one line that all languages have agreed on, called `traceparent`:\n\n```\n00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\n```\n\nIt has four parts: the version, the number of the story (32 signs), the number of the step that **sent** it (16), and flags: a `1` at the end means “keep this story”.\n\n**In HTTP it is a header.** FastAPI reads it by itself. **For a queue, put it inside of the message:** when the worker takes it an hour later there is no request and there are no headers. This is the step that is forgotten, so the story ends at the queue, and that is where most troubles begin.\n\n**And in each program:** the long number stays, and the number of the sender changes to your own.\n\n**And what comes from the internet is not honest.** Any visitor can send a `traceparent`: they choose the number of a story that exists and mix their own into it, or send `01` with each request, so that you keep everything and pay. At the public door, drop it and begin a new story. In Caddy this is two lines:\n\n```\nrequest_header -traceparent\nrequest_header -tracestate\n```\n\nAnd what does not have the right form is thrown away as a whole, and a new story begins: do not repair half of it.'),
      `import re, secrets

def read(header):
    """(trace, parent, flags), or None for everything that is not right."""
    found = re.fullmatch(r"([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})", header or "")
    if not found or found[1] == "ff" or not int(found[2], 16) or not int(found[3], 16):
        return None
    return found[2], found[3], found[4]

class Step:
    def __init__(self, program, header=None):
        known = read(header)
        self.trace, self.parent, self.flags = known or (secrets.token_hex(16), None, "01")
        self.me = secrets.token_hex(8)
        LOG.append((self.trace, program, self.parent, self.me))
    def header(self):                              # the same trace, and I am the parent of what comes next
        return f"00-{self.trace}-{self.me}-{self.flags}"

LOG, queue = [], []

def site(carry):
    step = Step("site")
    message = {"order": 41}
    if carry:
        message["traceparent"] = step.header()     # inside of the MESSAGE: in an hour there is no request any more
    queue.append(message)

def worker():
    message = queue.pop(0)
    step = Step("worker", message.get("traceparent"))
    Step("mail service", step.header())

for carry in (False, True):
    LOG.clear()
    site(carry); worker()
    print("carried on:" if carry else "forgotten:", len({trace for trace, *_ in LOG}), "story" if carry else "stories")
    for trace, program, parent, me in LOG:
        print(f"   {program:13} trace {trace[:6]}…  parent {(parent or 'none')[:6]}")

for bad in ("", "00-" + "0" * 32 + "-00f067aa0ba902b7-01", "00-4BF92F-1-01", "hello\\r\\nSet-Cookie: x"):
    assert read(bad) is None`,
      B('رسالة فشلت، فأعادها الطابور ست مرات. كل المحاولات في القصة نفسها، وهذا جيد: لكن من يقرأ «القصة أخذت ثلاث ساعات» يفهم خطأ. اكتب رقم المحاولة على كل خطوة.', 'A message failed, and the queue gave it out six times. All tries are in the same story, and that is good: but whoever reads “the story took three hours” gets it wrong. Write the number of the try on each step.'), { run: 1 }),
    L(B('أين ذهب الوقت حقاً؟', 'Where did the time really go?'),
      B('الرسم يكفي لقصة واحدة. لكن عندك ألف، وتريد من الحاسوب أن يجيب. والحساب فيه فخ:\n\n```\nadded up, all steps: 1468 ms, and the request took 1240 ms. So do not add.\nPOST /orders   520 ms of its own\nprice          250 ms of its own\nstock          200 ms of its own\nbank           190 ms of its own\nwhere nobody looked: [(720, 1180)]\n```\n\n**لماذا لا نجمع؟** ثلاث خطوات عملت **معاً** (المخزون، والسعر، والشحن): 200 و250 و168، والعميل انتظر 250 فقط. ثم إن `pay` فيها `bank`، فمن يجمعهما يحسب البنك مرتين.\n\n**السؤال الصحيح: كم وقتها هي؟** وقت الخطوة ناقص ما يغطيه من تحتها. والمغطى مرتين يُحسب مرة. اسمه self time. وبه ترى أن `pay` أخذت 420، لكن وقتها هي 40 فقط: البنك هو الذي أخذ.\n\n**وأكبر رقم للطلب نفسه: 520 بلا اسم.** معظمها في مكان واحد، بين 720 و1180. هذا هو الفراغ من الدرس الأول، وجده الحاسوب.\n\n**وماذا تسرّع؟** لو جعلت `stock` في صفر فلن يشعر أحد: العميل ينتظر `price` في الوقت نفسه. الخطوات التي لو قصرت لقصر الكل اسمها critical path، كما في الأسبوع 31: هنا `price`، ثم `pay`، ثم الفراغ، ثم `save`.\n\n| ترى في القصة | غالباً |\n|---|---|\n| درج من خطوات متشابهة | سؤال لكل سطر بدل سؤال واحد |\n| فراغ طويل | عمل بلا اسم، أو انتظار قفل أو اتصال |\n| الخطوة مرتين بالوقت نفسه | محاولة ثانية بعد مهلة (`bank again`) |\n| خطوات متتابعة لا تحتاج بعضها | شغّلها معاً بـ`gather` |\n| خطوة لا تنتهي | البرنامج مات فيها |',
        'For one story the picture is enough. But you have a thousand, and want the computer to answer. There is a trap in the sum:\n\n```\nadded up, all steps: 1468 ms, and the request took 1240 ms. So do not add.\nPOST /orders   520 ms of its own\nprice          250 ms of its own\nstock          200 ms of its own\nbank           190 ms of its own\nwhere nobody looked: [(720, 1180)]\n```\n\n**Why do we not add?** Three steps ran **together** (stock, price and courier): 200, 250 and 168, and the customer waited for only 250. And then `bank` is inside of `pay`, so whoever adds both counts the bank twice.\n\n**The right question: how much is its own?** The time of the step, minus what is covered by the steps below it. And what is covered twice counts once. It is called self time. With it you see that `pay` took 420, but only 40 are its own: it was the bank.\n\n**And the largest number is for the request itself: 520 without a name.** Most of it is in one place, between 720 and 1180. This is the gap of the first lesson, found by the computer.\n\n**And what do you make faster?** If `stock` took zero, nobody would notice: the customer waits for `price` at the same time. The steps that would make the whole thing shorter are called the critical path, as in week 31: here `price`, then `pay`, then the gap, then `save`.\n\n| What you see in the story | Mostly |\n|---|---|\n| a stair of steps that are alike | one question for each row in place of one for all |\n| a long gap | work without a name, or waiting for a lock or a connection |\n| the same step twice, equally long | a second try after a time limit (`bank again`) |\n| steps in a row that do not need each other | run them together with `gather` |\n| a step that never ends | the program died in it |'),
      `SPANS = [  # id, parent, name, start, end in ms
    (1, None, "POST /orders", 0, 1240), (2, 1, "stock", 10, 210), (3, 1, "price", 10, 260), (4, 1, "courier", 12, 180),     # three at the same time
    (5, 1, "pay", 300, 720), (6, 5, "bank", 310, 500), (7, 5, "bank again", 510, 700), (8, 1, "save", 1180, 1230)]

def covered(pieces):
    """How many ms are covered by these (start, end): what runs at the same time counts once."""
    total, until = 0, float("-inf")
    for start, end in sorted(pieces):
        total += max(0, end - max(start, until))
        until = max(until, end)
    return total

def own(one):
    children = [(s, e) for _, parent, _, s, e in SPANS if parent == one[0]]
    return one[4] - one[3] - covered(children)

print("added up, all steps:", sum(e - s for _, _, _, s, e in SPANS[1:]), "ms, and the request took", SPANS[0][4], "ms. So do not add.")
for one in sorted(SPANS, key=own, reverse=True)[:4]:
    print(f"{one[2]:13} {own(one):4} ms of its own")
first = [(s, e) for _, parent, _, s, e in SPANS if parent == 1]
print("where nobody looked:", [(a, b) for a, b in zip([0] + sorted(e for _, e in first), sorted(s for s, _ in first) + [1240]) if b - a > 50])`,
      B('وقت الخادمين مختلف بأربعين جزءاً من الألف، فظهر أن العامل بدأ **قبل** أن يُرسل إليه. الأوقات داخل برنامج واحد دقيقة، وبين برنامجين تقريبية. لا تبنِ حكماً على فرق صغير.', 'The clocks of two servers were forty milliseconds apart, so it looked as if the worker had begun **before** anything was sent to it. Times inside of one program are exact, and between two programs they are not. Do not judge by a small difference.'), { run: 1 }),
    L(B('ماذا فعل الوكيل، وكم كلّف؟', 'What did the agent do, and what did it cost?'),
      B('سألت ريم: «أين طلبي 41؟». أجاب الوكيل بعد 40 ثانية: «لا أعرف». لا خطأ في السجل. لكنه برنامج يختار خطواته بنفسه، فلا تعرف ماذا فعل إلا من القصة:\n\n```\nmodel calls                      5\ntokens in                        20100\ntokens out                       690\ndollars                          0.0696\nno price for                     [\'large-2\']\ntools that failed                3\nasked again with the same words  [(\'track\', \'SW-7\')]\n```\n\n**السطر الأخير هو القصة.** سأل الأداة `track` السؤال نفسه ثلاث مرات، وفشلت ثلاث مرات. لم ينتهِ الوكيل لأنه وجد الجواب، بل لأنه تعب. العلاج ليس في النموذج: أداة ترجع «رقم التتبع غير معروف، لا تحاول مرة أخرى» بدل خطأ عام.\n\n**وانظر إلى الكلمات الداخلة:** 2100، ثم 3900، ثم 4300... كل نداء يحمل كل ما قبله. لذلك تكبر الفاتورة مع **عدد الخطوات**، لا مع طول السؤال.\n\n**والسعر المجهول ليس صفراً.** النموذج `large-2` ليس في الجدول. من يكتب `PRICES.get(model, 0)` يرى فاتورة جميلة وناقصة. اكتب: 0.0696 **على الأقل**، واسم ما لا سعر له.\n\n**ماذا تسجل لكل نداء؟** النموذج الذي طلبته والذي أجاب، والكلمات الداخلة والخارجة وما جاء من الذاكرة المؤقتة، ولماذا توقف، ورقم نسخة التعليمات. وفي OpenTelemetry أسماء لهذه الحقول، مثل `gen_ai.usage.input_tokens`، لكنها ما زالت «قيد التطوير» وقد تتغيّر.\n\n**وماذا لا تسجل وحدك؟** نص السؤال والجواب. فيهما أسماء وعناوين. والوثائق نفسها تجعلهما اختياريين وتحذّر. إن احتجت إليهما لتحسين الوكيل: عيّنة صغيرة، ومدة قصيرة، وإذن.\n\n**والرقم الذي يهم:** ليس كم كلّف النداء، بل كم كلّفت **المهمة التي نجحت**. وكيل رخيص يفشل نصف المرات ليس رخيصاً.',
        'Reem asked: “where is my order 41?”. After 40 seconds the agent answered: “I do not know”. There is no error in the log. But this is a program that chooses its own steps, so you only know what it did from the story:\n\n```\nmodel calls                      5\ntokens in                        20100\ntokens out                       690\ndollars                          0.0696\nno price for                     [\'large-2\']\ntools that failed                3\nasked again with the same words  [(\'track\', \'SW-7\')]\n```\n\n**The last line is the story.** It asked the tool `track` the same question three times, and three times it failed. The agent did not end because it had found the answer, but because it gave up. The cure is not in the model: it is a tool that says “this tracking number is not known, do not try again”, in place of a general error.\n\n**And look at the tokens that go in:** 2100, then 3900, then 4300... Each call carries all that came before. So the bill grows with **the number of steps**, and not with the length of the question.\n\n**And an unknown price is not zero.** The model `large-2` is not in the table. Whoever writes `PRICES.get(model, 0)` sees a bill that is pretty, and not complete. Write: **at least** 0.0696, and the name of what has no price.\n\n**What do you log for each call?** The model that you asked for and the one that answered, the tokens in and out and those from the cache, why it stopped, and the version of your instructions. OpenTelemetry has names for these fields, such as `gen_ai.usage.input_tokens`, but they are still “in development” and may change.\n\n**And what do you not log just like that?** The text of the question and of the answer. There are names and addresses in them. The documents themselves make both of them a choice of yours, with a warning. If you need them to make the agent better: a small sample, for a short time, and with permission.\n\n**And the number that counts:** it is not what a call has cost, but what **a task that succeeded** has cost. A cheap agent that fails half of the time is not cheap.'),
      `PRICES = {"small": (0.10, 0.50), "large": (4.00, 20.00)}          # dollars for a million tokens: in, out

TRACE = [  # the steps of an agent that answers: "where is order 41?"
    {"kind": "model", "model": "large", "in": 2_100, "out": 180}, {"kind": "tool", "name": "find_order", "args": "41", "ok": True},
    {"kind": "model", "model": "large", "in": 3_900, "out": 120}, {"kind": "tool", "name": "track", "args": "SW-7", "ok": False},
    {"kind": "model", "model": "large", "in": 4_300, "out": 90},  {"kind": "tool", "name": "track", "args": "SW-7", "ok": False},
    {"kind": "model", "model": "large", "in": 4_700, "out": 90},  {"kind": "tool", "name": "track", "args": "SW-7", "ok": False},
    {"kind": "model", "model": "large-2", "in": 5_100, "out": 210}]

def cost(step):
    price = PRICES.get(step["model"])
    return None if price is None else (step["in"] * price[0] + step["out"] * price[1]) / 1_000_000

def summary(trace):
    models = [step for step in trace if step["kind"] == "model"]
    tools = [step for step in trace if step["kind"] == "tool"]
    costs = [cost(step) for step in models]
    calls = [(step["name"], step["args"]) for step in tools]
    return {"model calls": len(models), "tokens in": sum(s["in"] for s in models), "tokens out": sum(s["out"] for s in models),
            "dollars": round(sum(c for c in costs if c is not None), 4),
            "no price for": sorted({s["model"] for s, c in zip(models, costs) if c is None}),
            "tools that failed": sum(not step["ok"] for step in tools),
            "asked again with the same words": sorted({call for call in calls if calls.count(call) > 1})}

for name, value in summary(TRACE).items():
    print(f"{name:32} {value}")`,
      B('حفظت نص كل محادثة «للتحليل»، وأرسلته إلى خدمة المراقبة. بعد أشهر كان هناك نسخة ثانية من عناوين كل العملاء، عند شركة لم يسمعوا بها. الأرقام تكفي للفاتورة وللبطء.', 'You kept the text of each talk “to look into it”, and sent it to the service for monitoring. Months later there was a second copy of all customers\' addresses, at a company that they had never heard of. For the bill and for slowness, numbers are enough.'), { run: 1 }),
    L(B('أي قصة تحفظ؟', 'Which story do you keep?'),
      B('كل قصة فيها اثنتا عشرة خطوة، فالحجم اثنا عشر ضعفاً. لا تحفظ الكل. لكن متى تقرر؟\n\n**عند الباب (head).** الطلب دخل الآن: قرعة واحدة، والقرار يسافر في آخر حرف من `traceparent`. سهل ورخيص. لكنك لا تعرف بعد هل ستفشل!\n\n**في النهاية (tail).** انتظر حتى تنتهي كل الخطوات، ثم انظر: هل فيها خطأ؟ هل طالت؟\n\n```\nat the start   182 traces kept,  1 of 47 errors\nat the end     228 traces kept, 47 of 47 errors\nat the start, twenty evenings, errors kept: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 3]\nheld in memory with 50 traces a second, 12 steps, 1 KB, 30 seconds: 18 MB\n```\n\nقرعة واحد من مئة حفظت خطأ واحداً من 47. وفي أربع عشرة أمسية من عشرين لم تحفظ **أي** خطأ. أما الانتظار حتى النهاية فحفظها كلها، بعدد قريب من القصص.\n\n**وما ثمن الانتظار؟**\n\n- كل القصص في الذاكرة حتى تنتهي. (هنا 18 ميغابايت، وهذا قليل.)\n- خطوات القصة الواحدة يجب أن تصل إلى **مكان واحد**. من عنده عشرة خوادم يحتاج إلى برنامج في الوسط يجمعها (OpenTelemetry Collector).\n- وماذا عن قصة لا تنتهي؟ ضع مهلة، وبعدها قرّر بما وصل. والخطوة التي تصل متأخرة تتبع القرار نفسه.\n\n| عندك | افعل |\n|---|---|\n| أقل من عشر قصص في الثانية | احفظ الكل، واحذف بعد أسبوع |\n| أكثر، وخادم واحد | قرّر في النهاية داخل البرنامج |\n| خوادم كثيرة | Collector في الوسط |\n| ملايين، ومعظمها متشابه | قرعة عند الباب، ثم النهاية |\n\n**ولا تنسَ السطر العريض.** هو لكل طلب، وفيه رقم القصة (`trace`). فتبدأ من السطر: «كل طلبات Camel الفاشلة»، ثم تفتح قصة واحدة منها.',
        'Each story has twelve steps, so it is twelve times as large. Do not keep them all. But when do you decide?\n\n**At the door (head).** The request has just come in: one draw, and the decision travels in the last sign of `traceparent`. It is easy and cheap. But you do not know yet whether it will fail!\n\n**At the end (tail).** Wait until all steps are over, and then look: is there an error in it? Did it take long?\n\n```\nat the start   182 traces kept,  1 of 47 errors\nat the end     228 traces kept, 47 of 47 errors\nat the start, twenty evenings, errors kept: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 3]\nheld in memory with 50 traces a second, 12 steps, 1 KB, 30 seconds: 18 MB\n```\n\nA draw of one in a hundred kept one error of 47. And on fourteen evenings of twenty it kept **no** error at all. Waiting for the end kept all of them, with nearly the same number of stories.\n\n**And what does the waiting cost?**\n\n- All stories are in memory until they end. (Here it is 18 megabytes, and that is little.)\n- The steps of one story have to arrive at **one place**. Whoever has ten servers needs a program in the middle that collects them (the OpenTelemetry Collector).\n- And what about a story that never ends? Set a time limit, and then decide with what has arrived. And a step that comes late follows the same decision.\n\n| You have | Do this |\n|---|---|\n| fewer than ten stories a second | keep all, and delete them after a week |\n| more, and one server | decide at the end, inside of the program |\n| many servers | a Collector in the middle |\n| millions, and most of them alike | a draw at the door, and then the end |\n\n**And do not forget the wide line.** There is one for each request, and it has the number of the story (`trace`) in it. So you begin with the line, “all orders with Camel that failed”, and then open one story of them.'),
      `import random

def evening(seed, n=20_000):
    """Traces: how long, and whether something went wrong (most of it far down, in the worker)."""
    rng = random.Random(seed)
    for number in range(n):
        yield {"id": number, "ms": int(rng.lognormvariate(5, 0.6)), "error": rng.random() < 0.002, "draw": rng.random()}

def head(trace):                                   # decided at the door, before anything has happened
    return trace["draw"] < 0.01

def tail(trace):                                   # decided at the end, when all steps are there
    return trace["error"] or trace["ms"] > 1500 or trace["draw"] < 0.01

for name, choose in (("at the start", head), ("at the end", tail)):
    kept = [t for t in evening(7) if choose(t)]
    errors = sum(t["error"] for t in evening(7))
    print(f"{name:13} {len(kept):4} traces kept, {sum(t['error'] for t in kept):2} of {errors} errors")
counts = [sum(t["error"] for t in evening(seed) if head(t)) for seed in range(20)]
print("at the start, twenty evenings, errors kept:", sorted(counts))
# the price of waiting for the end: every trace has to be held until it is over
print("held in memory with 50 traces a second, 12 steps, 1 KB, 30 seconds:", 50 * 12 * 1 * 30 // 1000, "MB")`,
      B('الموقع يقرر في النهاية، والعامل يقرر وحده بقرعة. فبقيت قصص بلا نهاية، وخطوات بلا بداية. القرار واحد للقصة كلها، ومن مكان واحد.', 'The site decides at the end, and the worker decides by itself with a draw. So there were stories without an end, and steps without a beginning. There is one decision for the whole story, from one place.'), { run: 1 })
  ],
  practice: [
    P('في `c1.py` ضع خطوة اسمها `invoice` حول السطر `clock.work(310)`. ماذا يحدث للفراغ؟', 'In `c1.py` put a step called `invoice` around the line `clock.work(310)`. What happens to the gap?', 'يمتلئ، وتصبح الفاتورة أطول خطوة. الآن تعرف ما تنقله إلى العامل.', 'It is filled, and the invoice is now the longest step. Now you know what to move to the worker.'),
    P('في `c1.py` اجعل البنك يرمي `TimeoutError` بعد 90، وضع `order()` داخل `try` و`except TimeoutError`. ما الخطوات التي فيها `error`؟', 'In `c1.py` let the bank raise a `TimeoutError` after the 90, and put `order()` inside of a `try` with `except TimeoutError`. Which steps have an `error`?', '‏`bank` و`pay` والطلب نفسه: الخطأ يصعد. اقرأ أعمقها أولاً، فهناك بدأ.', '`bank`, `pay` and the order itself: the error goes up. Read the deepest one first, as it began there.'),
    P('في `c2.py` أرسل إلى `read` ترويسة صحيحة فيها `ff` في أولها، وأخرى بأحرف كبيرة. ماذا ترجع؟', 'In `c2.py` give `read` a good header that begins with `ff`, and one in capital letters. What comes back?', '‏`None` في المرتين: الأولى ممنوعة في الاتفاق، والثانية ليست بالشكل المتفق عليه.', '`None` both times: the first is forbidden by the agreement, and the second does not have the agreed form.'),
    P('في `c3.py` اجعل `stock` تنتهي عند 110 بدل 210. هل يتغيّر وقت الطلب نفسه (`POST /orders`)؟', 'In `c3.py` let `stock` end at 110 in place of 210. Does the own time of `POST /orders` change?', 'لا، 520 كما كانت: `price` تغطي ذلك الوقت. فلا فائدة من تسريعها.', 'No, it is still 520: `price` covers that time. So there is no use in making it faster.'),
    P('في `c4.py` أضف سعر `large-2` مثل `large`. كم صارت الكلفة؟', 'In `c4.py` add a price for `large-2`, the same as for `large`. What is the cost now?', '‏0.0942. كان ربع الفاتورة غائباً.', '0.0942. A quarter of the bill had been missing.'),
    P('شغّل `traced.py` مع موقعك، وأرسل عشرة طلبات، ثم `python tree.py traces.jsonl`. ما أطول فراغ؟', 'Run `traced.py` with your site, send ten requests, and then `python tree.py traces.jsonl`. Where is the longest gap?', 'أول طلب أطول غالباً: فيه فتح الاتصالات. اترك الأول جانباً وانظر إلى الباقي.', 'The first request is mostly the longest: it opens the connections. Leave it aside, and look at the others.')
  ],
  drills: [
    D(B('اكتب `own_times(spans)`. كل خطوة قاموس فيه `id` و`parent` و`name` و`start` و`end`. أعط قائمة `(name, ms)` لوقت كل اسم **هو**، مجموعاً لكل الخطوات التي لها الاسم نفسه، من الأكبر إلى الأصغر (وعند التساوي بالأبجدية). الأبناء قد يعملون معاً، وقد ينتهي ابن بعد أبيه: احسب فقط ما يقع داخل وقت الأب.', 'Write `own_times(spans)`. Each step is a dictionary with `id`, `parent`, `name`, `start` and `end`. Give a list of `(name, ms)` with the **own** time of each name, added up over all steps with the same name, from the largest to the smallest (and by the alphabet if they are equal). Children may run together, and a child may end after its parent: count only what lies inside the time of the parent.'),
      `def own_times(spans):
    own = {}
    for one in spans:
        children = [c["end"] - c["start"] for c in spans if c["parent"] == one["id"]]
        own[one["name"]] = one["end"] - one["start"] - sum(children)
    return sorted(own.items(), key=lambda pair: -pair[1])`,
      { test: `def S(id, parent, name, start, end): return {"id": id, "parent": parent, "name": name, "start": start, "end": end}
story = [S(1, None, "order", 0, 100), S(2, 1, "stock", 10, 50), S(3, 1, "price", 20, 60), S(4, 1, "sql", 70, 80), S(5, 1, "sql", 80, 85)]
assert own_times(story) == [("price", 40), ("stock", 40), ("order", 35), ("sql", 15)], own_times(story)
late = [S(1, None, "order", 0, 100), S(2, 1, "mail", 90, 400)]
assert own_times(late) == [("mail", 310), ("order", 90)], "only ten of it are inside"
assert own_times([S(1, None, "a", 0, 10), S(2, 1, "b", 20, 30)]) == [("a", 10), ("b", 10)], "it began after the parent was over"
assert own_times([S(1, None, "a", 0, 10), S(2, 1, "b", 0, 10), S(3, 1, "c", 2, 4)]) == [("b", 10), ("c", 2), ("a", 0)]
assert own_times([]) == []` },
      [B('قصّ كل ابن: `max(start)` و`min(end)`، واترك ما صار فارغاً.', 'Cut each child: `max(start)` and `min(end)`, and leave out what is empty then.'), B('امش على القطع مرتبة، واحفظ `until`: آخر لحظة غُطيت.', 'Walk over the pieces in order, and keep `until`: the last moment that was covered.')],
      `def own_times(spans):
    own = {}
    for one in spans:
        pieces = sorted((max(c["start"], one["start"]), min(c["end"], one["end"])) for c in spans if c["parent"] == one["id"])
        covered, until = 0, one["start"]
        for start, end in pieces:
            if end > max(start, until):
                covered += end - max(start, until)
                until = end
        own[one["name"]] = own.get(one["name"], 0) + one["end"] - one["start"] - covered
    return sorted(own.items(), key=lambda pair: (-pair[1], pair[0]))`),
    D(B('اكتب `carry(header, me, new_trace)` الذي يعطي `traceparent` للنداء القادم. إن كانت الترويسة صحيحة فأبقِ رقم القصة والعلامات، وضع `me` مكان المرسل. وإن لم تكن فابدأ قصة `new_trace` بالعلامات `01`. الصحيح: نسخة حرفان، ثم 32، ثم 16، ثم 2، كلها `0-9a-f`، وبينها `-`. والنسخة `ff` خطأ، وكل الأصفار خطأ. والنسخة `00` لا يأتي بعدها شيء، وما فوقها قد يأتي بعده `-` ثم أي شيء: اقرأ الأجزاء الأولى وأرسل دائماً `00`.', 'Write `carry(header, me, new_trace)` that gives the `traceparent` for the next call. If the header is good, keep the number of the story and the flags, and put `me` in the place of the sender. If it is not, begin the story `new_trace` with the flags `01`. Good means: a version of two signs, then 32, then 16, then 2, all of them `0-9a-f`, with `-` between them. The version `ff` is wrong, and so are all zeros. Nothing may follow after version `00`, and after a higher one there may be a `-` and anything: read the first parts, and always send `00`.'),
      `def carry(header, me, new_trace):
    version, trace, parent, flags = header.split("-")
    return f"{version}-{trace}-{me}-{flags}"`,
      { test: `T, P, ME, NEW = "4bf92f3577b34da6a3ce929d0e0e4736", "00f067aa0ba902b7", "1111111111111111", "a" * 32
fresh = f"00-{NEW}-{ME}-01"
assert carry(f"00-{T}-{P}-01", ME, NEW) == f"00-{T}-{ME}-01" and carry(f"00-{T}-{P}-00", ME, NEW) == f"00-{T}-{ME}-00", "the decision stays"
assert carry(f"cc-{T}-{P}-01-what-comes-later", ME, NEW) == f"00-{T}-{ME}-01" == carry(f"cc-{T}-{P}-01", ME, NEW)
for bad in (None, "", "hello", f"00-{T}-{P}", f"ff-{T}-{P}-01", f"00-{'0' * 32}-{P}-01", f"00-{T}-{'0' * 16}-01", f"00-{T.upper()}-{P}-01",
            f"00-{T}-{P}-01-more", f"cc-{T}-{P}-01more", f"00-{T}-{P}-01\\n", f"00-{T[:-1]}-{P}-01", f"0-{T}-{P}-01"):
    assert carry(bad, ME, NEW) == fresh, bad` },
      [B('‏`re.fullmatch(r"([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?", header or "")`.', '`re.fullmatch(r"([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?", header or "")`.'), B('‏`set(trace) == {"0"}` يعني كل الأصفار.', '`set(trace) == {"0"}` means all zeros.')],
      `import re

def carry(header, me, new_trace):
    found = re.fullmatch(r"([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?", header or "")
    if found:
        version, trace, parent, flags, more = found.groups()
        if version != "ff" and set(trace) != {"0"} and set(parent) != {"0"} and not (version == "00" and more):
            return f"00-{trace}-{me}-{flags}"
    return f"00-{new_trace}-{me}-01"`),
    D(B('اكتب `broken_stories(spans)`. كل خطوة فيها `trace` و`id` و`parent` و`program`. أعط قاموساً للقصص التي فيها عيب فقط: `"no start"` إن لم تكن فيها خطوة أبوها `None`، أو `"two starts"` إن كان فيها أكثر من واحدة، أو `"lost: a, b"` إن كان لبعض الخطوات أب غير موجود، مع أسماء البرامج التي كتبت هذه الخطوات مرتبة وبلا تكرار. العيب الأول في هذا الترتيب يكفي.', 'Write `broken_stories(spans)`. Each step has a `trace`, an `id`, a `parent` and a `program`. Give a dictionary with only the stories that have a fault: `"no start"` if there is no step with the parent `None`, `"two starts"` if there is more than one, or `"lost: a, b"` if some steps have a parent that is not there, with the names of the programs that wrote these steps, in order and without repeats. The first fault in this order is enough.'),
      `def broken_stories(spans):
    ids = {one["id"] for one in spans}
    return {one["trace"]: "lost: " + one["program"] for one in spans if one["parent"] not in ids}`,
      { test: `def S(trace, id, parent, program): return {"trace": trace, "id": id, "parent": parent, "program": program}
spans = [S("a", 1, None, "site"), S("a", 2, 1, "worker"),
         S("b", 3, 99, "worker"), S("b", 4, 3, "mail"),
         S("c", 5, None, "site"), S("c", 6, None, "worker"), S("c", 7, 98, "mail"),
         S("d", 8, 97, "worker"), S("d", 9, None, "site"), S("d", 10, 96, "mail"), S("d", 11, 97, "worker"),
         S("e", 12, None, "site"), S("e", 13, 1, "worker")]
assert broken_stories(spans) == {"b": "no start", "c": "two starts", "d": "lost: mail, worker", "e": "lost: worker"}, broken_stories(spans)
assert broken_stories(spans[:2]) == {} and broken_stories([]) == {}` },
      [B('اجمع أولاً: قاموس من `trace` إلى قائمة خطواته. الأب يجب أن يكون في **القصة نفسها**.', 'First collect: a dictionary from `trace` to the list of its steps. The parent has to be in **the same story**.'), B('‏`starts = sum(s["parent"] is None for s in steps)`.', '`starts = sum(s["parent"] is None for s in steps)`.')],
      `def broken_stories(spans):
    stories = {}
    for one in spans:
        stories.setdefault(one["trace"], []).append(one)
    answer = {}
    for trace, steps in stories.items():
        ids = {one["id"] for one in steps}
        starts = sum(one["parent"] is None for one in steps)
        lost = sorted({one["program"] for one in steps if one["parent"] is not None and one["parent"] not in ids})
        if starts != 1:
            answer[trace] = "two starts" if starts else "no start"
        elif lost:
            answer[trace] = "lost: " + ", ".join(lost)
    return answer`),
    D(B('اكتب `bill(tasks, prices)`. ‏`prices` قاموس من النموذج إلى `(in, cached, out)` بالدولار لمليون كلمة. وكل مهمة `{"ok": bool, "calls": [...]}`، وكل نداء فيه `model` و`in` و`out`، وقد يكون فيه `cached`: جزء من `in` جاء من الذاكرة بسعره. أعط `(dollars, complete, per_success)`: المجموع بست منازل لما نعرفه، وهل نعرف كل الأسعار والأعداد (`None` يعني أن الرد انقطع)، والكلفة لكل مهمة **نجحت** بست منازل، أو `None` إن لم تنجح أي مهمة.', 'Write `bill(tasks, prices)`. `prices` is a dictionary from a model to `(in, cached, out)` in dollars for a million tokens. Each task is `{"ok": bool, "calls": [...]}`, and each call has `model`, `in` and `out`, and may have `cached`: a part of `in` that came from the cache, at its own price. Give `(dollars, complete, per_success)`: the sum of what we know with six places, whether all prices and counts are known (`None` means that the answer was cut off), and the cost for each task that **succeeded** with six places, or `None` if none did.'),
      `def bill(tasks, prices):
    total = 0
    for task in tasks:
        for call in task["calls"]:
            price = prices.get(call["model"], (0, 0, 0))
            total += (call["in"] * price[0] + call["out"] * price[2]) / 1_000_000
    return round(total, 6), True, round(total / len(tasks), 6)`,
      { test: `prices = {"small": (0.1, 0.01, 0.5), "large": (4, 0.2, 20)}
def C(model, i, o, **more): return {"model": model, "in": i, "out": o, **more}
two = [{"ok": True, "calls": [C("large", 10_000, 1_000)]}, {"ok": False, "calls": [C("large", 10_000, 1_000), C("small", 1_000_000, 0)]}]
assert bill(two, prices) == (0.22, True, 0.22), "the one that failed was paid for, too"
assert bill([{"ok": True, "calls": [C("large", 10_000, 0, cached=9_000)]}], prices) == (0.0058, True, 0.0058), bill([{"ok": True, "calls": [C("large", 10_000, 0, cached=9_000)]}], prices)
assert bill([{"ok": True, "calls": [C("new", 5, 5), C("small", 1_000_000, 0)]}], prices) == (0.1, False, 0.1)
assert bill([{"ok": True, "calls": [C("small", 1_000_000, None)]}], prices) == (0.1, False, 0.1), "count what you know"
assert bill([{"ok": False, "calls": []}], prices) == (0, True, None) and bill([], prices) == (0, True, None)` },
      [B('السعر المجهول يجعل `complete = False`، ولا يضيف شيئاً.', 'An unknown price makes `complete = False`, and adds nothing.'), B('‏`fresh = call["in"] - call.get("cached", 0)`.', '`fresh = call["in"] - call.get("cached", 0)`.')],
      `def bill(tasks, prices):
    total, complete = 0, True
    for task in tasks:
        for call in task["calls"]:
            price = prices.get(call["model"])
            if price is None:
                complete = False
                continue
            cached = call.get("cached") or 0
            if call["in"] is None or call["out"] is None:
                complete = False
            total += (((call["in"] or cached) - cached) * price[0] + cached * price[1] + (call["out"] or 0) * price[2]) / 1_000_000
    good = sum(task["ok"] for task in tasks)
    return round(total, 6), complete, round(total / good, 6) if good else None`),
    D(B('اكتب الصنف `AtTheEnd(n, patience)`. ‏`add(span, now)` تعطي قائمة الخطوات التي تُكتب الآن (أو `[]`). الخطوات تنتظر حتى تصل خطوة أبوها `None`، أو يمر على أول خطوة في القصة `patience` ثانية **أو أكثر** (افحص كل القصص عند كل نداء، بعد إضافة الخطوة). عندها: تُحفظ القصة كلها إن كان في خطوة `error`، أو أخذت خطوة أكثر من 1000 في `ms`، أو كان `int(trace, 16) % n == 0`. والخطوة التي تصل بعد القرار تتبعه فوراً.', 'Write the class `AtTheEnd(n, patience)`. `add(span, now)` gives the list of the steps to write now (or `[]`). Steps wait until a step with the parent `None` arrives, or until the first step of the story is `patience` seconds old **or more** (look at all stories at each call, after adding the step). Then the whole story is kept if a step has an `error`, if a step took more than 1000 in `ms`, or if `int(trace, 16) % n == 0`. A step that comes after the decision follows it at once.'),
      `class AtTheEnd:
    def __init__(self, n, patience):
        self.n, self.patience = n, patience
    def add(self, span, now):
        return [span] if span["error"] or int(span["trace"], 16) % self.n == 0 else []`,
      { test: `def S(trace, id, parent=1, error=False, ms=5): return {"trace": trace, "id": id, "parent": parent, "error": error, "ms": ms}
def ids(steps): return sorted(one["id"] for one in steps)
k = AtTheEnd(16, 30)
assert k.add(S("a1", 2), 0) == [] and k.add(S("a1", 3, error=True), 1) == []
assert ids(k.add(S("a1", 1, None), 2)) == [1, 2, 3], "one step has an error, so all of it is kept"
assert ids(k.add(S("a1", 4), 9)) == [4], "late, and it follows the decision"
assert k.add(S("a2", 5), 10) == [] and k.add(S("a2", 6, None), 10) == [] and k.add(S("a2", 7, error=True), 11) == [], "decided is decided"
assert ids(k.add(S("b0", 8, None), 12)) == [8], "the draw"
assert ids(k.add(S("b1", 9, None, ms=1001), 12)) == [9] and k.add(S("b2", 10, None, ms=1000), 12) == []
assert k.add(S("c1", 11, error=True), 20) == [] and k.add(S("c2", 12), 25) == [] and k.add(S("d1", 13), 49) == []
assert ids(k.add(S("d1", 14), 50)) == [11], "its first step never came: decide with what is there"
assert k.add(S("d1", 15), 56) == [] and ids(k.add(S("c1", 16), 57)) == [16] ` },
      [B('ثلاثة قواميس: `waiting` (القصة إلى خطواتها)، و`first` (القصة إلى وقت أول خطوة)، و`decided` (القصة إلى القرار).', 'Three dictionaries: `waiting` (a story to its steps), `first` (a story to the time of its first step), and `decided` (a story to the decision).'), B('امش على `list(self.waiting)` لأنك تحذف منه وأنت تمشي.', 'Walk over `list(self.waiting)`, as you delete from it while you walk.')],
      `class AtTheEnd:
    def __init__(self, n, patience):
        self.n, self.patience = n, patience
        self.waiting, self.first, self.decided = {}, {}, {}

    def add(self, span, now):
        trace, out = span["trace"], []
        if trace in self.decided:
            out += [span] if self.decided[trace] else []
        else:
            self.waiting.setdefault(trace, []).append(span)
            self.first.setdefault(trace, now)
        for name in list(self.waiting):
            steps = self.waiting[name]
            if any(one["parent"] is None for one in steps) or now - self.first[name] >= self.patience:
                keep = any(one["error"] or one["ms"] > 1000 for one in steps) or int(name, 16) % self.n == 0
                self.decided[name] = keep
                out += steps if keep else []
                del self.waiting[name], self.first[name]
        return out`)
  ],
  code: [
    C(B('`traced.py`: قصة كل طلب عبر الموقع والعامل، في ملف', '`traced.py`: the story of each request through the site and the worker, in a file'), `"""traced.py: the way of one order through the site and the worker, written into a file.
Needs: uv add "fastapi[standard]"      (OpenTelemetry comes with it)
In main.py:  from traced import start_tracing, step, pack, unpack
             app = FastAPI(telemetry=start_tracing("site"))
A call to another program of yours: headers=pack({})["trace"]"""
import json, os
from contextlib import contextmanager
from opentelemetry import context, propagate, trace
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor, SpanExporter, SpanExportResult

ALLOWED = {"http.request.method", "http.route", "http.response.status_code", "error.type", "code.function.name"}      # and all that begins with shop.

class ToFile(SpanExporter):
    """One line for each step. Later, an exporter for OTLP takes this place and the rest of the code stays."""
    def __init__(self, path):
        self.path = path

    def export(self, spans):
        with open(self.path, "a", encoding="utf-8") as file:
            for one in spans:
                fields = {k: v for k, v in one.attributes.items() if k in ALLOWED or k.startswith("shop.")}
                file.write(json.dumps({"trace": f"{one.context.trace_id:032x}", "id": f"{one.context.span_id:016x}",
                                       "parent": f"{one.parent.span_id:016x}" if one.parent else None, "program": one.resource.attributes["service.name"],
                                       "name": one.name, "start": one.start_time, "end": one.end_time,
                                       "error": one.status.status_code.name == "ERROR", **fields}) + "\\n")
        return SpanExportResult.SUCCESS

def start_tracing(program, path=None):
    """Call it once, when the program starts."""
    provider = TracerProvider(resource=Resource.create({"service.name": program}))
    provider.add_span_processor(BatchSpanProcessor(ToFile(path or os.environ.get("TRACE_FILE", "traces.jsonl"))))      # in the background
    trace.set_tracer_provider(provider)
    return {"tracer_provider": provider, "exclude": lambda scope: scope["path"] in ("/live", "/ready", "/metrics")}

@contextmanager
def step(name, **fields):
    """A step that you name yourself: with step("bank", tries=2) as one: ...  The text of an error is not written."""
    with trace.get_tracer("shop").start_as_current_span(name, record_exception=False, set_status_on_exception=False) as one:
        one.set_attributes({f"shop.{key}": value for key, value in fields.items()})
        try:
            yield one
        except Exception as error:
            one.set_status(trace.StatusCode.ERROR)
            one.set_attribute("error.type", type(error).__name__)
            raise

def pack(message):
    """Before you put a message into the queue: it takes the trace with it."""
    carrier = {}
    propagate.inject(carrier)
    return message | {"trace": carrier}

@contextmanager
def unpack(name, message):
    """In the worker: go on with the story of the one who sent it."""
    token = context.attach(propagate.extract(message.get("trace") or {}))
    try:
        with step(name) as one:
            yield one
    finally:
        context.detach(token)`, { show: 1 }),
    C(B('`tree.py`: يرسم أبطأ القصص أو الفاشلة منها', '`tree.py`: draws the slowest stories, or those that failed'), `"""tree.py: shows the slowest traces, or those with errors. It needs nothing but Python.
Use: python tree.py traces.jsonl          the three slowest
     python tree.py traces.jsonl errors   the last three with an error"""
import json, sys
from collections import defaultdict

def covered(pieces):
    total, until = 0, float("-inf")
    for start, end in sorted(pieces):
        total += max(0, end - max(start, until))
        until = max(until, end)
    return total

def lines(steps):
    """The tree of one trace. A step whose parent never came is shown at the top: it is not lost."""
    known, children = {s["id"] for s in steps}, defaultdict(list)
    for one in sorted(steps, key=lambda s: s["start"]):
        children[one["parent"] if one["parent"] in known else None].append(one)
    begin, end = min(s["start"] for s in steps), max(s["end"] for s in steps)
    scale = 40 / max(1, end - begin)
    def walk(parent, depth):
        for one in children[parent]:
            took, own = one["end"] - one["start"], one["end"] - one["start"] - covered(
                (max(c["start"], one["start"]), min(c["end"], one["end"])) for c in children[one["id"]] if c["start"] < one["end"])
            bar = " " * int((one["start"] - begin) * scale) + "#" * max(1, round(took * scale))
            yield f"{'  ' * depth + one['name']:34} {one['program']:8}{took / 1e6:8.0f} ms {own / 1e6:7.0f} own {'ERROR' if one['error'] else '':6}|{bar}"
            yield from walk(one["id"], depth + 1)
    yield from walk(None, 0)

def main(path, only_errors=False):
    traces = defaultdict(list)
    with open(path, encoding="utf-8") as file:
        for line in file:
            one = json.loads(line)
            traces[one["trace"]].append(one)
    length = lambda steps: max(s["end"] for s in steps) - min(s["start"] for s in steps)
    chosen = [steps for steps in traces.values() if any(s["error"] for s in steps)][-3:] if only_errors else sorted(traces.values(), key=length, reverse=True)[:3]
    for steps in chosen:
        print(f"\\ntrace {steps[0]['trace']}", *lines(steps), sep="\\n")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:] == ["errors"])`, { show: 1 })
  ],
  words: [
    W('trace', 'قصة طلب واحد بكل خطواته', 'the story of one request with all of its steps', 'The trace shows a gap after the payment.'),
    W('span', 'خطوة واحدة لها بداية ونهاية', 'one step with a start and an end', 'Put a span around each call to the bank.'),
    W('context propagation', 'نقل رقم القصة من برنامج إلى آخر', 'carrying the number of the story from one program to the next', 'Context propagation ended at the queue.'),
    W('self time', 'وقت الخطوة ناقص وقت ما تحتها', 'the time of a step minus the steps below it', 'The self time of the payment is only 40 milliseconds.'),
    W('head sampling', 'قرار الحفظ عند بداية الطلب', 'deciding at the start of a request whether to keep it', 'Head sampling misses most of the errors.'),
    W('tail sampling', 'قرار الحفظ بعد انتهاء الطلب', 'deciding after the end of a request whether to keep it', 'Tail sampling keeps each trace with an error.')
  ],
  read: [
    R('OpenTelemetry: traces', 'https://opentelemetry.io/docs/concepts/signals/traces/', 'المفاهيم من مصدرها: الخطوة، ومن فوقها، وما تحمله. اترك الأجزاء عن الإعداد.', 'The ideas from their source: a step, its parent, and what it carries. Leave out the parts about setup.'),
    R('FastAPI: OpenTelemetry', 'https://fastapi.tiangolo.com/advanced/opentelemetry/', 'ما يفعله FastAPI وحده، وكيف ترسله إلى خدمة بمتغيرين في البيئة.', 'What FastAPI does by itself, and how to send it to a service with two environment variables.')
  ],
  challenge: B('خذ موقعاً من أسابيعك السابقة عنده طابور وعامل. أضف `traced.py` إلى الاثنين، و`pack` قبل الإرسال و`unpack` عند الاستلام. ثم اكتب تجربة ترسل طلباً واحداً وتقرأ الملف، وتفشل إن وجدت أكثر من رقم قصة واحد، أو خطوة أبوها غير موجود. ثم أبطئ شيئاً بـ`sleep` وأنت لا تنظر (أو اطلب من غيرك)، وجد مكانه بـ`tree.py` وحده.',
        'Take a site from your earlier weeks that has a queue and a worker. Add `traced.py` to both, with `pack` before sending and `unpack` when a message arrives. Then write a test that sends one order and reads the file, and that fails if there is more than one story number, or a step whose parent is not there. Then make something slow with `sleep` without looking (or ask somebody else to do it), and find the place with `tree.py` alone.'),
  quiz: [
    T(B('خطوة `pay` وتحتها محاولتان إلى البنك. كم وقتها هي؟ اكتب ما يطبعه الكود.\n\n```python\nstart, end = 0, 420\nbank = [(10, 200), (210, 400)]         # the steps below it\nprint(end - start - sum(e - s for s, e in bank))\n```', 'The step `pay` has two tries at the bank below it. How much is its own time? Write what the code prints.\n\n```python\nstart, end = 0, 420\nbank = [(10, 200), (210, 400)]         # the steps below it\nprint(end - start - sum(e - s for s, e in bank))\n```'), ['40'], B('‏420 ناقص 380. البنك هو البطيء، و`pay` تنتظره فقط.', '420 minus 380. The bank is slow, and `pay` only waits for it.'), {}, `start, end = 0, 420
bank = [(10, 200), (210, 400)]         # the steps below it
print(end - start - sum(e - s for s, e in bank))`),
    Q(B('في رسم القصة فراغ طويل بين خطوتين. ماذا يعني؟', 'There is a long gap between two steps in the picture. What does it mean?'), [
      B('عمل أو انتظار لم يسمّه أحد', 'work or waiting that nobody has named'),
      B('أن البرنامج كان متوقفاً في ذلك الوقت', 'that the program was switched off at that time'),
      B('أن الخطوتين عملتا معاً', 'that the two steps ran together'),
      B('أن القياس لا يعمل', 'that the measuring is broken')
    ], B('الوقت مر والعميل ينتظر. ضع خطوة هناك، وستعرف في الطلب القادم.', 'Time went by and the customer waited. Put a step there, and you know with the next request.')),
    T(B('ثلاث خطوات معاً. كم انتظر العميل؟ اكتب ما يطبعه الكود.\n\n```python\nsteps = [(10, 210), (10, 260), (12, 180)]     # all three run together\nprint(max(e for _, e in steps) - min(s for s, _ in steps))\n```', 'Three steps run together. How long did the customer wait? Write what the code prints.\n\n```python\nsteps = [(10, 210), (10, 260), (12, 180)]     # all three run together\nprint(max(e for _, e in steps) - min(s for s, _ in steps))\n```'), ['250'], B('المجموع 618، والانتظار 250. لذلك لا تُجمع أوقات الخطوات.', 'The sum is 618, and the wait is 250. This is why you do not add the times of steps.'), {}, `steps = [(10, 210), (10, 260), (12, 180)]     # all three run together
print(max(e for _, e in steps) - min(s for s, _ in steps))`),
    Q(B('أين تضع `traceparent` حين ترسل رسالة إلى طابور؟', 'Where do you put the `traceparent` when you send a message to a queue?'), [
      B('داخل الرسالة نفسها', 'inside of the message itself'),
      B('في ترويسة الرد على العميل', 'in a header of the answer to the customer'),
      B('في متغير عام في الموقع', 'in a global variable of the site'),
      B('لا مكان له، فالعامل يبدأ قصة', 'nowhere, as the worker begins a story')
    ], B('حين يأخذها العامل لا يوجد طلب. والرسالة هي الشيء الوحيد الذي يصل إليه.', 'When the worker takes it there is no request. The message is the only thing that gets there.')),
    T(B('هذا `traceparent`. كم حرفاً في رقم القصة؟ اكتب ما يطبعه الكود.\n\n```python\nheader = "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"\nprint(len(header.split("-")[1]))\n```', 'This is a `traceparent`. How many signs does the number of the story have? Write what the code prints.\n\n```python\nheader = "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"\nprint(len(header.split("-")[1]))\n```'), ['32'], B('رقم القصة 32 ولا يتغيّر في الطريق. والذي بعده 16 ويتغيّر عند كل برنامج.', 'The number of the story has 32, and does not change on the way. The next one has 16, and changes in each program.'), {}, `header = "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"
print(len(header.split("-")[1]))`),
    Q(B('زائر من الإنترنت يرسل `traceparent` مع كل طلب. ماذا يفعل الباب العام؟', 'A visitor from the internet sends a `traceparent` with each request. What does the public door do?'), [
      B('يرميه ويبدأ قصة جديدة', 'drops it, and begins a new story'),
      B('يستعمله لأنه بالشكل الصحيح', 'uses it, as it has the right form'),
      B('يرفض الطلب برقم 400', 'refuses the request with a 400'),
      B('يحفظه بجانب اسم الزائر', 'stores it next to the visitor\'s name')
    ], B('الشكل الصحيح لا يعني الصدق: قد يخلط قصته بقصتك، أو يجعلك تحفظ كل شيء.', 'The right form does not mean that it is honest: it may mix into your stories, or make you keep everything.')),
    Q(B('نموذج بلا سعر في جدولك. ماذا تكتب في الفاتورة؟', 'A model has no price in your table. What do you write into the bill?'), [
      B('«على الأقل» مع اسم النموذج', '“at least”, with the name of the model'),
      B('صفراً لهذا النموذج وحده', 'zero for this model alone'),
      B('سعر أرخص نموذج عندك', 'the price of your cheapest model'),
      B('لا شيء، وتحذف القصة', 'nothing, and you delete the story')
    ], B('الصفر يبدو جواباً، وهو «لا أعرف». والفرق يظهر في فاتورة آخر الشهر.', 'Zero looks like an answer, and it means “I do not know”. The difference shows in the bill at the end of the month.')),
    Q(B('قرعة واحد من مئة عند الباب. لماذا لا تجد قصة للخطأ الذي يبحث عنه العميل؟', 'A draw of one in a hundred at the door. Why is there no story for the error that a customer asks about?'), [
      B('القرار سبق الخطأ', 'the decision came before the error'),
      B('الأخطاء لا تُكتب في القصص', 'errors are not written into stories'),
      B('القصة أكبر من الملف', 'the story is larger than the file'),
      B('العميل أرسل رقماً خطأ', 'the customer sent a wrong number')
    ], B('عند الباب كل الطلبات متشابهة. فمن كل مئة خطأ يبقى واحد تقريباً، إلا إن قررت في النهاية.', 'At the door all requests look alike. So of a hundred errors about one is kept, unless you decide at the end.')),
    O(B('طلب بطيء. رتّب طريقك من الشكوى إلى السبب:', 'An order was slow. Put in order your way from the complaint to the reason.'), [
      B('تجد السطر العريض للطلب', 'find the wide line of the order'),
      B('تأخذ منه رقم القصة', 'take the number of the story from it'),
      B('تفتح القصة وتبحث عن أكبر وقت أو فراغ', 'open the story, and look for the largest own time or a gap'),
      B('تسأل: هل تتكرر في قصص أخرى؟', 'ask whether it is the same in other stories'),
      B('تصلح، وتقارن p95 قبل وبعد', 'repair it, and compare p95 before and after')
    ], B('قصة واحدة قد تكون صدفة. والرقم في النهاية هو الذي يقول إن الإصلاح نفع الناس.', 'One story may be chance. The number at the end tells you that the repair has helped people.'))
  ]
};
