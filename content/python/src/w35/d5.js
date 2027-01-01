// Python week 35, day 5 — around each request: middleware as layers and their order, a request number in a ContextVar, the address of a visitor behind a proxy, an audit that is written before and after, and a change that breaks nobody.
// Checked 2027-01-01 with Python 3.14.10, uvicorn 0.58.0 and FastAPI 0.165.0 and 0.170.9. try_front.py was called with real requests: a made-up X-Forwarded-For was believed by a plain uvicorn on the same computer, and not with --no-proxy-headers. Without `max_body_size` (FastAPI 0.164) a body of 60 MB was read and accepted. Deprecation is RFC 9745, and Sunset is RFC 8594.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حول كل طلب', 'Around each request'),
  goal: B('تعطي كل طلب رقماً تجد به قصته كلها، وتعرف من زارك ولو كذب، وتكتب من فعل ماذا وكيف انتهى، وتغيّر واجهتك فلا ينكسر شيء عند أحد.',
    'You give each request a number by which you find its whole story. You know who came, even if they lie. You write down who did what, and how it ended. And you change your API so that nothing breaks for anybody.'),
  learn: [
    L(B('طبقات حول دالتك', 'Layers around your function'),
      B('بعض العمل لا يخص الطرود، ويخص كل طلب: رقم، وسطر في السجل، وحد للحجم. هل تكتبه في عشرين دالة؟ بل مرة واحدة، في **middleware**: تطبيق يحمل تطبيقاً آخر في داخله. يدخل الطلب من الخارج إلى الداخل، ويعود الجواب من الداخل إلى الخارج، كطبقات البصل.\n\nاتبع السطر الأول الذي طبعه المثال. شيئان يفاجئان الناس:\n\n- **آخر طبقة في الكود هي أول من يرى الطلب.** ‏`add_middleware` تلف الجديدة حول كل ما قبلها.\n- **قد لا يصل الطلب إلى دالتك أصلاً.** نال `/parcels/x` رمز 422 قبلها، ومع ذلك مر بالطبقات كلها. لذلك يُكتب سطر السجل في طبقة، لا في الدالة.\n\nوالعقد بين uvicorn وتطبيقك اسمه **ASGI**: دالة واحدة لها `scope` (ما الطلب)، و`receive` (ما يصل)، و`send` (ما تجيب به). تُنادى `send` مرة لبداية الجواب، ثم مرة لكل قطعة. فالطبقة التي تمرر كل قطعة كما جاءت لا تفسد بث الأمس.\n\n**وما الترتيب الصحيح؟** من الخارج إلى الداخل:\n\n1. الرقم والسجل، كي يريا كل شيء، حتى المرفوض.\n2. الرفض الرخيص: جسم كبير، أو طلبات كثيرة.\n3. من أنت؟ وهل هذا لك؟\n4. العمل.\n\nوالثالث عندنا ليس طبقة بل `Depends`: السيارة تعرّف عن نفسها بطريقة والشخص بأخرى، و`/health` لا تسأل أحداً. **ما يخص كل طلب طبقة، وما يخص بعضها `Depends`.**\n\nوحد الحجم لا تكتبه بنفسك: ‏`FastAPI(max_body_size=1_000_000)`، منذ النسخة 0.164. وبدونه **لا حد**: أرسلنا 60 ميجابايت إلى دالة تنتظر طرداً، فقرأتها كلها.',
        'Some work has nothing to do with parcels, and belongs to each request: a number, a line in the log, a limit for the size. Do you write it into twenty functions? No: once, in a **middleware**, which is an app that holds another app. The request goes from the outside in, and the answer comes back from the inside out, like the layers of an onion.\n\nFollow the first line that the example printed. Two things surprise people:\n\n- **The last layer in the code is the first to see the request.** `add_middleware` wraps the new one around all that was there.\n- **A request may never reach your function.** `/parcels/x` got its 422 before that, and still it went through all of the layers. That is why the line of the log is written in a layer, and not in the function.\n\nThe contract between uvicorn and your app is called **ASGI**: one function with a `scope` (what the request is), a `receive` (what arrives) and a `send` (what you answer). `send` is called once for the start of the answer, and then once for each piece. So a layer that passes each piece on as it comes does no harm to the stream of yesterday.\n\n**And what is the right order?** From the outside in:\n\n1. The number and the log, so that they see everything, also what was refused.\n2. Refusing cheaply: a body that is too large, or too many requests.\n3. Who are you? And is this yours?\n4. The work.\n\nThe third is not a layer in our desk, but a `Depends`: a van says who it is in one way and a person in another, and `/health` asks nobody. **What belongs to every request is a layer, and what belongs to some of them is a `Depends`.**\n\nYou do not have to write the limit for the size: `FastAPI(max_body_size=1_000_000)`, since version 0.164. Without it there is **no limit**: we sent 60 megabytes to a function that expects a parcel, and it read them all.'),
      `from fastapi import FastAPI
from fastapi.testclient import TestClient

story = []

class Layer:
    """A middleware is an app that holds another app."""
    def __init__(self, app, name):
        self.app, self.name = app, name

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":                   # the start of the server, and WebSockets, go through here as well
            return await self.app(scope, receive, send)

        async def out(message):
            if message["type"] == "http.response.start":
                story.append(f"{self.name} sees {message['status']}")
            await send(message)

        story.append(f"{self.name} in")
        await self.app(scope, receive, out)
        story.append(f"{self.name} out")

app = FastAPI()
app.add_middleware(Layer, name="inner")               # added first, and nearest to your function
app.add_middleware(Layer, name="outer")               # added last, and the first to see the request

@app.get("/parcels/{number}")
def parcel(number: int):
    story.append("your function")
    return number

web = TestClient(app)
for path in ("/parcels/7", "/parcels/x"):
    story.clear()
    web.get(path)
    print(path, "\\n  ", " > ".join(story))`,
      B('أُضيفت طبقة السجل أولاً، فصارت في الداخل. وكل ما رفضته طبقة الحد لم يظهر في السجل. ظنوا أن الهجوم انتهى، وكان في أشده.', 'The layer that writes the log was added first, so it was inside. Nothing that the limit refused was in the log. They thought that the attack was over, and it was at its height.'), { run: 1 }),
    L(B('رقم لكل طلب', 'A number for each request'),
      B('زبون يقول: «ضغطت الزر ولم يحدث شيء». وفي سجل هذا الصباح 40,000 سطر، مختلطة ببعضها. أي سطر له؟\n\nالعلاج **request id**: رقم يولد مع الطلب، ويُكتب في كل سطر، وفي ترويسة `X-Request-ID`، وفي جواب الخطأ. يقرؤه الزبون لك، فتجد قصته كاملة: هذا ما يفعله آخر المثال.\n\nوكيف يصل الرقم إلى دالة عميقة لا تعرف شيئاً عن الويب؟ لا تمرره في عشر دوال. ولا تضعه في متغير عام: مئة طلب تعمل معاً، فيكتب أحدها فوق الآخر. **`ContextVar`** تبدو كمتغير عام، ولكل طلب فيها قيمته. في المثال ثلاثة طلبات متداخلة، ولم يختلط سطر.\n\nوفي `front.py` ثلاثة قرارات:\n\n- **إن أرسل المنادي رقماً فخذه**، كي تتبع الطلب عبر خدمتين. لكن افحص شكله أولاً: هو نص من الخارج سيدخل سجلك.\n- **سطر JSON واحد لكل طلب**: الرقم، والمسار، والرمز، والزمن، والزائر، ومن هو. فتسأل السجل كما تسأل جدولاً.\n- **المسار `/parcels/{number}`، لا `/parcels/1841`**، فتجمع طلبات الطرود كلها في رقم واحد.\n\n**وما لا يُكتب أبداً:** كلمات المرور، والتصاريح، والمفاتيح، وأجسام الطلبات. يقرأ السجل أناس أكثر مما تظن، ويبقى أطول مما تظن.\n\nوالعامل ليس داخل طلب، فرقمه هو رقم الوظيفة.',
        'A customer says: “I pressed the button, and nothing happened.” The log of this morning has 40,000 lines, all mixed. Which one is theirs?\n\nThe cure is a **request id**: a number that is born with the request, and is written into each line, into a header `X-Request-ID`, and into the answer when something goes wrong. The customer reads it to you, and you find the whole story. This is what the end of the example does.\n\nHow does the number get to a deep function that knows nothing of the web? Do not pass it through ten functions. And do not put it into a global variable: a hundred requests run at once, and one writes over the other. A **`ContextVar`** looks like a global variable, and each request has its own value in it. In the example three requests are mixed, and no line is.\n\nThere are three decisions in `front.py`:\n\n- **If the caller sends a number, take it**, so that you can follow a request through two services. But check its form first: it is a text from outside that goes into your log.\n- **One line of JSON for each request**: the number, the route, the code, the time, the visitor, and who it was. Then you ask the log as you ask a table.\n- **The route is `/parcels/{number}`, and not `/parcels/1841`**, so that all requests for parcels are counted together.\n\n**What is never written down:** passwords, passes, keys, and the bodies of requests. A log is read by more people than you think, and stays for longer than you think.\n\nThe worker is not inside of a request, so its number is the number of the job.'),
      `import asyncio
import json
from contextvars import ContextVar

REQUEST = ContextVar("request", default="-")
lines = []

def log(text):                                        # any function, however deep, and nobody has to pass the number on
    lines.append({"request": REQUEST.get(), "text": text})

async def ask_the_printer(parcel):
    await asyncio.sleep(0.01)
    if parcel == 8:
        log("the printer does not answer")

async def make_label(parcel):
    log(f"label for parcel {parcel}")
    await ask_the_printer(parcel)
    log("done" if parcel != 8 else "gave up")

async def request(number, parcel):
    REQUEST.set(number)                               # each task has a value of its own
    await make_label(parcel)

async def main():
    await asyncio.gather(*(request(f"r-{n}", 6 + n) for n in range(3)))

asyncio.run(main())
for line in lines:
    print(json.dumps(line))
bad = next(line["request"] for line in lines if "does not answer" in line["text"])
print(f"\\nA customer calls and says “{bad}”:", [line["text"] for line in lines if line["request"] == bad])
print("outside of a request:", REQUEST.get())`,
      B('وُضع الرقم في متغير عام. مع شخص واحد عمل. وعلى الخادم كُتب خطأ زبون برقم زبون آخر، فاتصلوا بالشخص الخطأ واعتذروا له.', 'The number was in a global variable. With one person it worked. On the server, the trouble of one customer was written with the number of another, so they called the wrong person to say sorry.'), { run: 1 }),
    L(B('من زارك فعلاً؟', 'Who really came?'),
      B('تريد عنوان الزائر: للسجل، ولحد المحاولات. وخلف خادم وسيط ترى عنواناً واحداً لكل الناس: عنوانه هو. لذلك يكتب الخادم الوسيط العنوان الحقيقي في ترويسة `X-Forwarded-For`.\n\n**والمشكلة أن هذه الترويسة نص، ويستطيع أي زائر أن يرسلها قبله.** الخادم الوسيط لا يمحو ما جاء، بل يضيف في **آخره**. فيصلك `1.1.1.1, 203.0.113.9`: الأول كتبه الزائر، والأخير كتبه خادمك الوسيط.\n\nفاقرأ **من اليمين**. ابدأ بمن فتح الاتصال فعلاً، فلا أحد يكذب في هذا. أهو من خوادمنا؟ خذ العنوان الذي قبله. وأول عنوان ليس لنا هو الزائر. قارن في المثال عمود `first` بعمود `right`.\n\n**ولا تكتب هذا بنفسك في المشروع**، فـuvicorn يفعله. ‏`forwarded_allow_ips` قائمة الخوادم الوسيطة التي يصدّقها، وقيمتها المعتادة جهازك نفسه. وهنا خطآن شائعان:\n\n- الخادم الوسيط في حاوية أخرى، فلا يصدّقه uvicorn، ويصير كل الناس زائراً واحداً.\n- يكتب أحدهم `*` ليحل ذلك، فيصدّق uvicorn كل كاذب.\n\nفي `serve.py` تأتي القائمة من `DESK_PROXIES`. وإن لم تكتبها لا نصدّق أحداً.\n\nوالعنوان ليس هوية: مكتب كامل يخرج بعنوان واحد، وهاتف يغيّر عنوانه في الطريق. هو إشارة، ومن هو الشخص يقوله التصريح.',
        'You want the address of the visitor: for the log, and for a limit on tries. Behind a proxy you see one address for everybody: the one of the proxy. That is why a proxy writes the real address into a header `X-Forwarded-For`.\n\n**The trouble is that this header is a text, and any visitor can send it first.** The proxy does not take away what was there. It adds at the **end**. So you get `1.1.1.1, 203.0.113.9`: the first was written by the visitor, and the last by your proxy.\n\nSo read **from the right**. Begin with the one who really opened the connection, as nobody can lie about that. Is it one of our proxies? Then take the address before it. The first address that is not ours is the visitor. In the example, compare the column `first` with the column `right`.\n\n**Do not write this yourself in a project**, as uvicorn does it. `forwarded_allow_ips` is the list of proxies that it believes, and usually that is only your own computer. Two mistakes are common here:\n\n- The proxy is in another container, so uvicorn does not believe it, and all people become one visitor.\n- Somebody writes `*` to cure that, and uvicorn believes every liar.\n\nIn `serve.py` the list comes from `DESK_PROXIES`. If you do not write it, we believe nobody.\n\nAn address is not an identity: a whole office comes out with one address, and a phone changes its own on the road. It is a hint, and who the person is, the pass will tell.'),
      `from ipaddress import ip_address, ip_network

def visitor(direct, forwarded, ours):
    """\`direct\` is who opened the connection: nobody can lie about that. \`forwarded\` is only a text."""
    networks = [ip_network(network) for network in ours]
    for address in [direct, *(part.strip() for part in reversed(forwarded.split(",")))]:
        try:
            one_of_us = any(ip_address(address) in network for network in networks)
        except ValueError:                            # empty, or nonsense
            break
        direct = address
        if not one_of_us:
            break                                     # the last one that OUR proxy has seen. What stands further left, it only passed on
    return direct

PROXY = ["10.0.0.0/8"]
for story, direct, forwarded, ours in (
    ("a guest, no proxy",                  "203.0.113.9", "", []),
    ("a guest who lies, no proxy",         "203.0.113.9", "1.1.1.1", []),
    ("our proxy, and we do not know it",   "10.0.0.7", "203.0.113.9", []),
    ("our proxy",                          "10.0.0.7", "203.0.113.9", PROXY),
    ("our proxy, and a guest who lies",    "10.0.0.7", "1.1.1.1, 203.0.113.9", PROXY),
    ("two of our proxies",                 "10.0.0.7", "203.0.113.9, 10.0.0.3", PROXY),
):
    print(f"{story:34} first: {(forwarded.split(',')[0] or '-'):12} right: {visitor(direct, forwarded, ours)}")`,
      B('أخذ حد المحاولات أول عنوان في الترويسة. فأرسل المهاجم عنواناً جديداً مع كل محاولة، وجرّب 200,000 كلمة مرور في ليلة واحدة.', 'The limit on tries took the first address of the header. So the attacker sent a new address with each try, and tried 200,000 passwords in one night.'), { run: 1 }),
    L(B('من فعل ماذا، وكيف انتهى؟', 'Who did what, and how did it end?'),
      B('السجل للمبرمج: كثير، ويُمحى بعد أسابيع. أما **audit trail** فهو لإنسان يسأل بعد سنة: «من أعاد 900 ريال؟». قليل، ومرتب، ولا يُمحى.\n\n**اكتب سطرين، لا سطراً:** ‏`asked` قبل العمل، وبعده `done` أو `refused` أو `broke`. لماذا؟ انظر إلى الطرد 10 في المثال: انقطعت الكهرباء في الوسط، فبقي `asked` وحده. هذا ما يجب أن ينظر إليه إنسان. ومن يكتب بعد العمل فقط لا يعرف أن شيئاً بدأ.\n\nوأربع قواعد في `audit.py`:\n\n1. **المرفوض يُكتب أيضاً.** عشر محاولات مرفوضة من شخص واحد خبر مهم.\n2. **حول معاملة العمل، لا داخلها.** حين يفشل العمل تُلغى معاملته، ويجب أن يبقى سطر الرفض.\n3. **لا أحد يعدّل ولا يحذف:** يمنعه `TRIGGER` في القاعدة. هذا باب مغلق، لا خزنة: من يملك ملف القاعدة يملك كل شيء. فانسخ الأسطر إلى مكان آخر أيضاً.\n4. **بلا أسرار، وبأقل ما يكفي عن الناس:** ‏`person 3`، لا الاسم والبريد والهاتف. وبعض الناس يكتب كلمة مروره في خانة البريد، فلا يحفظ الدفتر إلا بريداً نعرفه.\n\n**وماذا تسجل؟** ما يغيّر مالاً، أو صلاحية، أو مصير طرد، ومحاولات الدخول. لا كل قراءة.',
        'The log is for the programmer: there is a lot of it, and it is deleted after some weeks. An **audit trail** is for a person who asks a year later: “who gave back 900 riyals?” It is small and in order, and it is not deleted.\n\n**Write two rows, and not one:** `asked` before the work, and after it `done`, `refused` or `broke`. Why? Look at parcel 10 in the example: the power failed in the middle, so `asked` stands alone. This is where a person has to look. Whoever writes only after the work does not know that something had begun.\n\nThere are four rules in `audit.py`:\n\n1. **What was refused is written, too.** Ten refused tries by one person are important news.\n2. **Around the transaction of the work, and not inside.** When the work fails, its transaction is rolled back, and the row about the refusal has to stay.\n3. **Nobody changes or deletes:** a `TRIGGER` in the database forbids it. This is a closed door, and no safe: whoever has the file of the database has everything. So copy the rows to another place as well.\n4. **No secrets, and about people only what is needed:** `person 3`, and not the name, the email and the phone. Some people type their password into the field for the email, so the audit keeps only an email that we know.\n\n**And what do you write down?** What changes money, or rights, or the fate of a parcel, and each try to sign in. Not every reading.'),
      `import sqlite3
from contextlib import contextmanager

class Problem(Exception): ...

db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript("""
CREATE TABLE audit (id INTEGER PRIMARY KEY, who TEXT, what TEXT, about TEXT, phase TEXT, why TEXT);
CREATE TRIGGER audit_stays BEFORE UPDATE ON audit BEGIN SELECT raise(ABORT, 'the audit is only added to'); END;
CREATE TRIGGER audit_is_kept BEFORE DELETE ON audit BEGIN SELECT raise(ABORT, 'the audit is only added to'); END;""")

@contextmanager
def audited(who, what, about):
    write = lambda phase, why=None: db.execute("INSERT INTO audit (who, what, about, phase, why) VALUES (?, ?, ?, ?, ?)", (who, what, about, phase, why))
    write("asked")                                    # before the work: if the power fails now, this row stays alone
    try:
        yield
    except Problem as error:
        write("refused", str(error))
        raise
    except Exception as error:
        write("broke", type(error).__name__)
        raise
    write("done")

def refund(who, parcel, riyals):
    with audited(who, "refund", f"parcel {parcel}: {riyals} SAR"):
        if riyals > 500:
            raise Problem("more than 500 SAR needs a manager")
        if parcel == 9:
            raise ConnectionError("the bank does not answer")

for parcel, riyals in ((7, 120), (8, 900), (9, 40)):
    try:
        refund("person 3", parcel, riyals)
    except Exception as error:
        print("  ", error)
db.execute("INSERT INTO audit (who, what, about, phase) VALUES ('person 3', 'refund', 'parcel 10: 75 SAR', 'asked')")     # and here the power fails

for row in db.execute("SELECT who, about, phase, coalesce(why, '') FROM audit"):
    print(*row, sep=" | ")
open_ends = "SELECT about FROM audit a WHERE phase = 'asked' AND NOT EXISTS (SELECT 1 FROM audit b WHERE b.about = a.about AND b.id > a.id)"
print("nobody knows how this ended:", [about for (about,) in db.execute(open_ends)])
try:
    db.execute("DELETE FROM audit WHERE who = 'person 3'")
except sqlite3.IntegrityError as error:
    print("person 3 tries to tidy up:", error)`,
      B('كُتب ما نجح فقط. جرّب موظف 60 عملية إرجاع، ورُفض منها 58. وبعد شهر سألوا النظام عنه، فقال: عمليتان عاديتان.', 'Only what had worked was written down. Somebody tried 60 refunds, and 58 were refused. A month later they asked the system, and it said: two ordinary refunds.'), { run: 1 }),
    L(B('غيّر، ولا ينكسر شيء عند أحد', 'Change it, and nothing breaks for anybody'),
      B('ينادي واجهتك كود لا تملكه: هاتف في يد سائق، وسكربت في مخزن. ولن يتغير هؤلاء معك في اللحظة نفسها.\n\n**ما لا يكسر أحداً:** حقل جديد في الجواب، وحقل جديد **اختياري** في الطلب، ومسار جديد.\n\n**وما يكسر:** حقل اختفى، أو صار له اسم آخر، أو صار إلزامياً في الطلب. وأخطرها وحدة أخرى في الحقل نفسه: 500 كانت غرامات، وصارت تُقرأ كيلوغرامات، ولا خطأ يظهر. وانتبه لقيمة جديدة أيضاً: حالة `came back` عند برنامج يعرف ثلاث حالات فقط.\n\n**وإن كان لا بد؟** ضع الجديد بجانب القديم، ثم:\n\n1. ‏`deprecated=True` على القديم، فيظهر مشطوباً في `/docs`.\n2. ترويستان في جوابه: `Deprecation` (منذ متى)، و`Sunset` (متى يتوقف).\n3. **عُدّ من ما زال يناديه**، بالاسم. هذا هو السؤال المهم، وأكثر الفرق لا تعرف جوابه.\n4. راسلهم. وحين يصل العدّ إلى صفر احذف القديم.\n\n**ورقم الإصدار في العنوان؟** إن كان يناديك غرباء فابدأ بـ`/v1` من أول يوم، فهو لا يكلف شيئاً. الحقل الجديد لا يحتاج إلى `/v2`، والشكل الجديد كله يحتاج.\n\nوأفضل حارس اختبار: احفظ `/openapi.json` مع الكود، وليفشل الاختبار إن اختفى منه شيء. سترى الفكرة في آخر تدريب اليوم.',
        'Your API is called by code that is not yours: a phone in the hand of a driver, and a script in a warehouse. They will not change at the same moment as you.\n\n**What breaks nobody:** a new field in the answer, a new **optional** field in the request, and a new path.\n\n**What breaks:** a field that has gone, or has another name, or is now required in the request. The worst is another unit in the same field: 500 were grams, now they are read as kilograms, and no error appears. Look out for a new value, too: a state `came back` in a program that knows only three states.\n\n**And if you have to?** Put the new one next to the old one, and then:\n\n1. `deprecated=True` on the old one, so that it is crossed out in `/docs`.\n2. Two headers in its answer: `Deprecation` (since when), and `Sunset` (when it stops).\n3. **Count who is still calling it**, by name. This is the question that matters, and most teams do not know the answer.\n4. Write to them. When the count is zero, delete the old one.\n\n**And a version number in the address?** If strangers call you, begin with `/v1` on the first day, as it costs nothing then. A new field does not need a `/v2`, and a whole new shape does.\n\nThe best guard is a test: keep your `/openapi.json` together with the code, and let a test fail if something has gone from it. You will see the idea in the last drill of today.'),
      `from collections import Counter
from typing import Annotated
from fastapi import FastAPI, Header, Response
from fastapi.testclient import TestClient

app, still_used = FastAPI(), Counter()
PARCEL = {"id": 7, "city": "Jeddah", "grams": 500, "state": "waiting"}

@app.get("/v2/parcels/{number}")
def parcel(number: int):
    """\`state\` is new since last month. Nothing was taken away and nothing has a new name, so this is still v2, and nobody had to do anything."""
    return PARCEL

@app.get("/v1/parcels/{number}", deprecated=True)
def old(number: int, response: Response, user_agent: Annotated[str, Header()] = "-"):
    """Other names, and kilograms. It goes on working, and it says until when."""
    still_used[user_agent] += 1
    response.headers["Deprecation"] = "@1798761600"                       # since 1 January 2027
    response.headers["Sunset"] = "Wed, 30 Jun 2027 20:59:59 GMT"          # the last second in Riyadh
    response.headers["Link"] = '</docs/parcels>; rel="deprecation"'
    return {"number": PARCEL["id"], "town": PARCEL["city"], "weight": PARCEL["grams"] / 1000}

web = TestClient(app)
print("v2:", web.get("/v2/parcels/7").json())
for caller in ("shop-amal/1.4", "shop-amal/1.4", "warehouse-script"):
    answer = web.get("/v1/parcels/7", headers={"User-Agent": caller})
print("v1:", answer.json(), "until", answer.headers["Sunset"])
print("crossed out in /docs:", web.get("/openapi.json").json()["paths"]["/v1/parcels/{number}"]["get"]["deprecated"])
print("whom do we have to write to?", dict(still_used))`,
      B('صار `weight` اسمه `weight_grams`، «ليكون أوضح». في تلك الليلة توقفت ثلاثة متاجر عن إرسال الطرود، ولم يلاحظ أحدها إلا بعد أسبوع.', '`weight` got the name `weight_grams`, “so that it is clearer”. That night three shops could not send parcels any more, and one of them noticed only a week later.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول بدّل مكان سطري `add_middleware`.', 'In the first example, swap the two lines with `add_middleware`.', 'صار `inner` في الخارج: `inner in > outer in > your function`. الاسم لا يعني شيئاً، والترتيب هو كل شيء.', 'Now `inner` is outside: `inner in > outer in > your function`. The name means nothing, and the order is everything.'),
    P('في المثال الثاني ضع الرقم في متغير عام: `NOW = {}` في الأعلى، و`NOW["id"] = number` في `request`، و`NOW["id"]` في `log`.', 'In the second example, put the number into a global variable: `NOW = {}` at the top, `NOW["id"] = number` in `request`, and `NOW["id"]` in `log`.', 'بعد أول `await` تحمل كل الأسطر الرقم `r-2`. وصار في قصة هذا الزبون `done` مرتين، وهما لغيره.', 'After the first `await`, all lines have the number `r-2`. The story of this customer now has `done` in it twice, and both belong to others.'),
    P('في المثال الثالث اجعل `PROXY = ["0.0.0.0/0"]`، أي: صدّق الجميع.', 'In the third example, set `PROXY = ["0.0.0.0/0"]`, which means: believe everybody.', 'صار الزائر في سطر `a guest who lies` هو `1.1.1.1`. هذا ما تفعله `forwarded_allow_ips="*"`.', 'In the line with our proxy and `a guest who lies`, the visitor is now `1.1.1.1`. This is what `forwarded_allow_ips="*"` does.'),
    P('في المثال الرابع ضع `refund` داخل معاملة: `db.execute("BEGIN")` قبل `try`، و`COMMIT` بعد النجاح، و`ROLLBACK` في `except`.', 'In the fourth example, put `refund` inside a transaction: `db.execute("BEGIN")` before the `try`, a `COMMIT` after it has worked, and a `ROLLBACK` in the `except`.', 'اختفى الطردان 8 و9 من الدفتر، فالرفض أُلغي مع المعاملة. لذلك تكون `audited` حول المعاملة، لا داخلها.', 'Parcels 8 and 9 are gone from the audit, as the refusal was rolled back, too. That is why `audited` goes around the transaction, and not inside.'),
    P('ضع `front.py` و`problems.py` و`try_front.py` في مجلد واحد، وشغّل الأخير. افتح `/parcels/7`، ثم `/parcels/700`، ثم `/parcels/0`.', 'Put `front.py`, `problems.py` and `try_front.py` into one folder, and start the last one. Open `/parcels/7`, then `/parcels/700`, and then `/parcels/0`.', 'في كل جواب خطأ رقم `request`، وهو نفسه في سطر الطرفية. ومع 0 تجد هناك السبب كاملاً، ولم ير الزائر منه شيئاً.', 'Each answer with an error has a `request` number, and the same one is in the terminal. With 0 you find the whole reason there, and the visitor saw nothing of it.'),
    P('والخادم يعمل، أرسل عنواناً كاذباً: `python -c "import requests; requests.get(\'http://127.0.0.1:8040/parcels/7\', headers={\'X-Forwarded-For\': \'6.6.6.6\'})"`. ثم شغّله من جديد مع `--no-proxy-headers` وكرّر.', 'While it runs, send a false address: `python -c "import requests; requests.get(\'http://127.0.0.1:8040/parcels/7\', headers={\'X-Forwarded-For\': \'6.6.6.6\'})"`. Then start it again with `--no-proxy-headers`, and repeat.', 'في المرة الأولى يقول السجل `"visitor": "6.6.6.6"`، لأن الطلب جاء من جهازك، وuvicorn يصدّق جهازك. وفي الثانية يقول `127.0.0.1`.', 'The first time, the log says `"visitor": "6.6.6.6"`, as the request came from your own computer, and uvicorn believes that one. The second time it says `127.0.0.1`.')
  ],
  drills: [
    D(B('اكتب طبقة ASGI اسمها `TooLarge(app, most)`: طلب `http` فيه ترويسة `content-length` أكبر من `most` يُجاب بـ413 وجسم فارغ، **ولا يصل** إلى `app`. وما عدا ذلك يمر كما هو، ومنه `websocket` و`lifespan`. ‏`scope["headers"]` أزواج من `bytes`. والجواب رسالتان: `http.response.start` ومعها `status` و`headers`، ثم `http.response.body` ومعها `body`.', 'Write an ASGI layer `TooLarge(app, most)`: an `http` request with a header `content-length` larger than `most` is answered by a 413 with an empty body, and **does not reach** `app`. Everything else goes through as it is, also `websocket` and `lifespan`. `scope["headers"]` has pairs of `bytes`. The answer is two messages: `http.response.start` with a `status` and `headers`, and then `http.response.body` with a `body`.'),
      `class TooLarge:
    def __init__(self, app, most):
        self.app, self.most = app, most

    async def __call__(self, scope, receive, send):
        await self.app(scope, receive, send)`,
      { test: `import asyncio
reached = []
async def app(scope, receive, send):
    reached.append((scope["type"], await receive()))
    if scope["type"] == "http":
        await send({"type": "http.response.start", "status": 200, "headers": []})
        await send({"type": "http.response.body", "body": b"fine"})
def ask(kind="http", **headers):
    sent = []
    async def receive(): return "a message"
    async def send(message): sent.append(message)
    scope = {"type": kind}
    if kind != "lifespan":
        scope["headers"] = [(name.replace("_", "-").encode(), value.encode()) for name, value in headers.items()]
    asyncio.run(TooLarge(app, 1000)(scope, receive, send))
    return sent
for fine in ({"content_length": "1000"}, {"content_length": "999"}, {}):
    assert [m.get("status") for m in ask(host="desk", **fine)] == [200, None], f"{fine} is fine"
reached.clear()
large = ask(host="desk", content_length="1001")
assert reached == [], "the app has seen it"
assert [m["type"] for m in large] == ["http.response.start", "http.response.body"] and large[0]["status"] == 413, large
assert large[0].get("headers") == [] and large[1].get("body") == b"", large
assert ask("websocket", content_length="5000") == [] and ask("lifespan") == []
assert reached == [("websocket", "a message"), ("lifespan", "a message")], "these go through as they are"` },
      [B('افحص `scope["type"]` أولاً: `lifespan` ليس فيها ترويسات.', 'Check `scope["type"]` first: a `lifespan` has no headers.'), B('`int(dict(scope["headers"]).get(b"content-length", 0))`', '`int(dict(scope["headers"]).get(b"content-length", 0))`')],
      `class TooLarge:
    def __init__(self, app, most):
        self.app, self.most = app, most

    async def __call__(self, scope, receive, send):
        if scope["type"] == "http" and int(dict(scope["headers"]).get(b"content-length", 0)) > self.most:
            await send({"type": "http.response.start", "status": 413, "headers": []})
            await send({"type": "http.response.body", "body": b""})
            return
        await self.app(scope, receive, send)`),
    D(B('في السحابة تتغير عناوين الخوادم الوسيطة كل يوم، لكنك تعرف **عددها**. اكتب `visitor(direct, forwarded, proxies)`: ‏`direct` من فتح الاتصال، و`forwarded` نص الترويسة وقد يكون فارغاً، وكل خادم وسيط يضيف في آخره عنوان من ناداه. أعد عنوان الزائر، أو `None` إن كانت العناوين أقل مما يجب: جاء أحدهم من باب خلفي.', 'In a cloud, the addresses of the proxies change every day, but you know **how many** there are. Write `visitor(direct, forwarded, proxies)`: `direct` is who opened the connection, and `forwarded` is the text of the header, which may be empty. Each proxy adds at its end the address of whoever called it. Return the address of the visitor, or `None` if there are fewer addresses than there must be: somebody came in by the back door.'),
      `def visitor(direct, forwarded, proxies):
    return forwarded.split(",")[0] or direct`,
      { test: `assert visitor("203.0.113.9", "", 0) == "203.0.113.9"
assert visitor("203.0.113.9", "1.1.1.1", 0) == "203.0.113.9", "no proxy of ours, so the header is only a claim"
assert visitor("10.0.0.7", "203.0.113.9", 1) == "203.0.113.9"
assert visitor("10.0.0.7", "1.1.1.1, 203.0.113.9", 1) == "203.0.113.9", "the guest wrote the first one"
assert visitor("10.0.0.7", "203.0.113.9, 10.0.0.3", 2) == "203.0.113.9"
assert visitor("10.0.0.7", "1.1.1.1 ,2.2.2.2,  203.0.113.9 ,10.0.0.3", 2) == "203.0.113.9", "spaces"
assert visitor("203.0.113.9", "", 1) is None, "around the proxy"
assert visitor("10.0.0.7", "203.0.113.9", 2) is None, "around one of the two"` },
      [B('اصنع سلسلة واحدة: عناوين الترويسة، وبعدها `direct`.', 'Make one chain: the addresses of the header, and then `direct`.'), B('الزائر هو `chain[-1 - proxies]`، إن كانت السلسلة أطول من `proxies`.', 'The visitor is `chain[-1 - proxies]`, if the chain is longer than `proxies`.')],
      `def visitor(direct, forwarded, proxies):
    chain = [part.strip() for part in forwarded.split(",") if part.strip()] + [direct]
    return chain[-1 - proxies] if len(chain) > proxies else None`),
    D(B('في السجل سطر JSON لكل طلب (`route` و`status` و`ms`)، وبينها أسطر أخرى: آثار أخطاء، وأرقام، وفراغ. اكتب `summary(text)`: قاموس من كل `route` إلى `(count, broken, slowest)`، أي عدد الطلبات، وكم منها 500 فأكثر، وأكبر `ms`. والترتيب: الأكثر انكساراً أولاً، ثم الأبطأ.', 'The log has a line of JSON for each request (`route`, `status` and `ms`), and between them other lines: tracebacks, numbers, nothing. Write `summary(text)`: a dictionary from each `route` to `(count, broken, slowest)`, which is the number of requests, how many of them had 500 or more, and the largest `ms`. The order: what broke most often comes first, and then the slowest.'),
      `import json

def summary(text):
    routes = {}
    for line in text.splitlines():
        row = json.loads(line)
        routes[row["route"]] = (1, 0, row["ms"])
    return routes`,
      { test: `import json
line = lambda route, status, ms: json.dumps({"request": "x", "route": route, "status": status, "ms": ms})
log = "\\n".join([line("/parcels/{number}", 200, 12), line("/parcels", 201, 90), "Traceback (most recent call last):", '  File "app.py", line 7', "42", '"only a text"', "null", "",
    line("/parcels/{number}", 500, 3), line("/sign-in", 401, 130), line("/parcels/{number}", 404, 5), '{"level": "info", "text": "a line of another program"}', '{"route": "/cut o'])
answer = summary(log)
assert answer == {"/parcels/{number}": (3, 1, 12), "/sign-in": (1, 0, 130), "/parcels": (1, 0, 90)}, answer
assert list(answer) == ["/parcels/{number}", "/sign-in", "/parcels"], "what broke comes first, and then the slowest"
assert summary("") == {} and summary(line("/a", 499, 1) + "\\n" + line("/a", 503, 0)) == {"/a": (2, 1, 1)}` },
      [B('`42` و`null` أيضاً JSON صحيح، لكن ليس فيهما `route`: تُلتقط `TypeError` و`KeyError` مع `ValueError`.', '`42` and `null` are good JSON, too, and have no `route`: catch a `TypeError` and a `KeyError` together with the `ValueError`.'), B('`sorted(routes.items(), key=lambda item: (-item[1][1], -item[1][2]))`', '`sorted(routes.items(), key=lambda item: (-item[1][1], -item[1][2]))`')],
      `import json

def summary(text):
    routes = {}
    for line in text.splitlines():
        try:
            row = json.loads(line)
            route, status, ms = row["route"], row["status"], row["ms"]
        except (ValueError, TypeError, KeyError):
            continue
        count, broken, slowest = routes.get(route, (0, 0, 0))
        routes[route] = (count + 1, broken + (status >= 500), max(slowest, ms))
    return dict(sorted(routes.items(), key=lambda item: (-item[1][1], -item[1][2])))`),
    D(B('اكتب `for_the_log(data)`: نسخة تصلح للسجل من قاموس فيه قواميس وقوائم. كل قيمة يحتوي اسمها `password` أو `secret` أو `token` أو `key` أو `authorization` أو `cookie`، بحروف صغيرة أو كبيرة، تصير `"***"` مهما كانت. والباقي كما هو، والأصل لا يتغير.', 'Write `for_the_log(data)`: a copy of a dictionary, with dictionaries and lists inside it, that may go into the log. A value becomes `"***"`, whatever it is, if its name contains `password`, `secret`, `token`, `key`, `authorization` or `cookie`, in small or in capital letters. The rest stays as it is, and the original does not change.'),
      `def for_the_log(data):
    data.pop("password", None)
    return data`,
      { test: `data = {"email": "a@shop.test", "Password": "x", "headers": {"Authorization": "Bearer 1", "X-Van-Key": "van_1", "Accept": "*/*"},
        "items": [{"grams": 5, "api_key": None}, "text", 7], "refresh_token": {"value": "long"}, "n": None}
before = repr(data)
clean = for_the_log(data)
assert clean == {"email": "a@shop.test", "Password": "***", "headers": {"Authorization": "***", "X-Van-Key": "***", "Accept": "*/*"},
                 "items": [{"grams": 5, "api_key": "***"}, "text", 7], "refresh_token": "***", "n": None}, clean
assert repr(data) == before, "the original has changed"
clean["items"][0]["grams"] = 99
clean["headers"]["Accept"] = "?"
assert repr(data) == before, "it must be a copy all the way down"
assert for_the_log({}) == {} and for_the_log([{"token": 1}]) == [{"token": "***"}]` },
      [B('دالة تنادي نفسها: للقاموس، وللقائمة، وما عداهما يعود كما هو.', 'A function that calls itself: for a dictionary, and for a list, and anything else comes back as it is.'), B('`any(word in name.lower() for word in SECRET)`', '`any(word in name.lower() for word in SECRET)`')],
      `SECRET = ("password", "secret", "token", "key", "authorization", "cookie")

def for_the_log(data):
    if isinstance(data, dict):
        return {name: "***" if any(word in str(name).lower() for word in SECRET) else for_the_log(value) for name, value in data.items()}
    if isinstance(data, list):
        return [for_the_log(item) for item in data]
    return data`),
    D(B('اكتب `breaks(old, new)`: ماذا ينكسر عند من يناديك؟ كل وصف قاموس: `gives` حقول الجواب وأنواعها، و`needs` مجموعة الحقول الإلزامية في الطلب. أعد قائمة مرتبة: `"weight is gone"` لحقل اختفى من الجواب، و`"id: int -> str"` لنوع تغيّر، و`"phone is needed now"` لحقل صار إلزامياً. وما عدا ذلك لا يكسر أحداً.', 'Write `breaks(old, new)`: what will break for those who call you? Each description is a dictionary: `gives` has the fields of the answer and their types, and `needs` is a set of the fields that a request must have. Return a sorted list: `"weight is gone"` for a field that has left the answer, `"id: int -> str"` for another type, and `"phone is needed now"` for a field that has become required. Anything else breaks nobody.'),
      `def breaks(old, new):
    return [] if old == new else ["something has changed"]`,
      { test: `old = {"gives": {"id": "int", "city": "str", "weight": "float"}, "needs": {"city", "weight"}}
assert breaks(old, old) == []
assert breaks(old, {"gives": old["gives"] | {"state": "str"}, "needs": old["needs"]}) == [], "a new field in the answer breaks nobody"
assert breaks(old, {"gives": old["gives"], "needs": {"city"}}) == [], "to ask for less breaks nobody"
new = {"gives": {"id": "str", "city": "str", "grams": "int"}, "needs": {"city", "grams", "phone"}}
assert breaks(old, new) == ["grams is needed now", "id: int -> str", "phone is needed now", "weight is gone"], breaks(old, new)
assert breaks({"gives": {}, "needs": set()}, old) == ["city is needed now", "weight is needed now"]` },
      [B('ثلاث قوائم تجمعها ثم ترتبها. و`new["needs"] - old["needs"]` فرق مجموعتين.', 'Three lists that you put together and sort. `new["needs"] - old["needs"]` is the difference of two sets.'), B('حقل اختفى ليس نوعاً تغيّر: لا تكتبه مرتين.', 'A field that has gone is not a field with another type: do not write it twice.')],
      `def breaks(old, new):
    found = [f"{name} is gone" for name in old["gives"] if name not in new["gives"]]
    found += [f"{name}: {kind} -> {new['gives'][name]}" for name, kind in old["gives"].items() if new["gives"].get(name, kind) != kind]
    found += [f"{name} is needed now" for name in new["needs"] - old["needs"]]
    return sorted(found)`)
  ],
  code: [
    C(B('`front.py`: رقم لكل طلب، وسطر واحد في السجل', '`front.py`: a number for each request, and one line in the log'), `"""front.py: what happens around each request: it gets a number, and leaves one line in the log."""
import json
import re
import secrets
import sys
import time
from collections.abc import Callable
from contextvars import ContextVar

from starlette.datastructures import MutableHeaders
from starlette.types import ASGIApp, Message, Receive, Scope, Send

REQUEST: ContextVar[str] = ContextVar("request", default="-")      # any function may ask for it, however deep it is
GOOD_ID = re.compile(r"[\\w-]{8,64}", re.ASCII)                     # it goes into the log, so not everything is welcome


def to_screen(line: str) -> None:
    print(line, file=sys.stderr, flush=True)


class Front:
    """ASGI middleware. It passes each message on as it comes, so that a stream stays a stream."""

    def __init__(self, app: ASGIApp, write: Callable[[str], None] = to_screen) -> None:
        self.app, self.write = app, write

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            return await self.app(scope, receive, send)
        sent = next((value.decode("latin-1") for name, value in scope["headers"] if name == b"x-request-id"), "")
        number, began, status = sent if GOOD_ID.fullmatch(sent) else secrets.token_hex(8), time.perf_counter(), 500
        state = scope.setdefault("state", {})
        state["id"], state["visitor"] = number, (scope.get("client") or ("-",))[0]
        token = REQUEST.set(number)

        async def out(message: Message) -> None:
            nonlocal status
            if message["type"] == "http.response.start":
                status = message["status"]
                MutableHeaders(scope=message)["X-Request-ID"] = number
            await send(message)

        try:
            await self.app(scope, receive, out)
        finally:
            REQUEST.reset(token)
            route = getattr(scope.get("route"), "path", "no route")            # /parcels/{number}, and not /parcels/1841
            self.write(json.dumps({"request": number, "method": scope["method"], "route": route, "status": status, "ms": round((time.perf_counter() - began) * 1000), "visitor": state["visitor"], "who": state.get("who")}))`, { show: 1 }),
    C(B('`audit.py`: دفتر يُكتب قبل العمل وبعده، ولا يُمحى', '`audit.py`: an audit that is written before and after the work, and never deleted'), `"""audit.py: who tried to do what, and how did it end? Two rows for each, so that a crash in the middle can be seen."""
import sqlite3
import time
from collections.abc import Callable, Iterator
from contextlib import contextmanager

from front import REQUEST
from problems import Problem

SCHEMA = """
CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY, at REAL NOT NULL, request TEXT NOT NULL, who TEXT NOT NULL, what TEXT NOT NULL, about TEXT NOT NULL,
    phase TEXT NOT NULL CHECK (phase IN ('asked', 'done', 'refused', 'broke')), why TEXT) STRICT;
CREATE TRIGGER IF NOT EXISTS audit_stays BEFORE UPDATE ON audit BEGIN SELECT raise(ABORT, 'the audit is only added to'); END;
CREATE TRIGGER IF NOT EXISTS audit_is_kept BEFORE DELETE ON audit BEGIN SELECT raise(ABORT, 'the audit is only added to'); END;
"""


@contextmanager
def audited(db: sqlite3.Connection, who: str, what: str, about: str, clock: Callable[[], float] = time.time) -> Iterator[None]:
    """Put it around the whole of the work, and outside its transaction: a refusal must not be rolled back with it."""
    def write(phase: str, why: str | None = None) -> None:
        db.execute("INSERT INTO audit (at, request, who, what, about, phase, why) VALUES (?, ?, ?, ?, ?, ?, ?)", (clock(), REQUEST.get(), who, what, about, phase, why))

    write("asked")
    try:
        yield
    except Problem as error:
        write("refused", str(error))
        raise
    except BaseException as error:
        write("broke", type(error).__name__)
        raise
    write("done")


def open_ends(db: sqlite3.Connection) -> list[sqlite3.Row]:
    """Asked, and no end. Here somebody has to look."""
    return db.execute("SELECT * FROM audit a WHERE phase = 'asked' AND NOT EXISTS (SELECT 1 FROM audit b WHERE b.request = a.request AND b.what = a.what AND b.about = a.about AND b.id > a.id)").fetchall()`, { show: 1 }),
    C(B('`serve.py`: يشغّل الخادم خلف خادم وسيط', '`serve.py`: starts the server behind a proxy'), `"""serve.py: starts the server, with the settings that matter when it stands behind a proxy: python serve.py --port 8000"""
import argparse

import uvicorn

from app import create_app
from settings import load_or_stop

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    args, settings = parser.parse_args(), load_or_stop()
    uvicorn.run(
        create_app(settings), host=args.host, port=args.port,
        access_log=False,                                          # front.py writes a better line
        forwarded_allow_ips=settings.proxies,                      # whose X-Forwarded-For do we believe? Without this line: everybody on this computer
        timeout_graceful_shutdown=5,                               # an open stream never ends by itself, and would keep the old version alive for ever
    )`, { show: 1 }),
    C(B('`try_front.py`: شاهد الرقم في الجواب وفي الطرفية', '`try_front.py`: see the number in the answer and in the terminal'), `"""try_front.py: one number and one line for each request: uvicorn try_front:app --port 8040 --no-access-log        Open /parcels/7, /parcels/700 and /parcels/0."""
from fastapi import FastAPI

import problems
from front import Front

app = FastAPI()
app.add_middleware(Front)
problems.install(app)


@app.get("/parcels/{number}")
def parcel(number: int) -> dict:
    if number > 100:
        raise problems.NotThere(f"There is no parcel {number}.")
    return {"id": number, "share": 100 / number}                   # and with 0 there is a mistake on our side`, { show: 1 })
  ],
  words: [
    W('middleware', 'طبقة حول التطبيق يمر بها كل طلب وكل جواب', 'a layer around the app, through which each request and each answer goes', 'The middleware adds a header to each answer.'),
    W('ASGI', 'العقد بين الخادم وتطبيق Python الذي يعمل بـ`async`', 'the contract between a server and a Python app that works with `async`', 'FastAPI is an ASGI app, and uvicorn is its server.'),
    W('request id', 'رقم يرافق الطلب في كل سطر يكتبه', 'a number that goes with a request into each line that it writes', 'Tell me the request id, and I will find the reason.'),
    W('context variable', 'متغير له قيمة مستقلة في كل طلب يعمل الآن', 'a variable that has its own value in each request that is running', 'The context variable holds the number of this request.'),
    W('audit trail', 'دفتر لا يُمحى: من فعل ماذا، ومتى، وكيف انتهى', 'a record that is never deleted: who did what, when, and how it ended', 'The audit trail shows who sent the van.'),
    W('sunset date', 'اليوم المعلن الذي يتوقف فيه مسار قديم', 'the day, made known in advance, on which an old path stops', 'The sunset date of this path is 30 June.')
  ],
  read: [
    R('Starlette: Middleware', 'https://starlette.dev/middleware/', 'اقرأ قسم «Pure ASGI Middleware»: الشكل نفسه الذي في `front.py`، مع أخطاء شائعة.', 'Read the part “Pure ASGI Middleware”: the same form as in `front.py`, with some common mistakes.'),
    R('FastAPI: Behind a Proxy', 'https://fastapi.tiangolo.com/advanced/behind-a-proxy/', 'اقرأ أول قسمين عن الترويسات التي يمررها الخادم الوسيط، ثم قارن بـ`serve.py`.', 'Read the first two parts, on the headers that a proxy passes on. Then compare them with `serve.py`.')
  ],
  challenge: B('اجعل الدفتر يكشف الحذف: أضف إلى كل سطر بصمة السطر الذي قبله (`hashlib.sha256`)، واكتب `check(db)` تقول أين انكسرت السلسلة. ثم فكّر: ماذا لو حذف أحدهم آخر سطر فقط؟ وأين تحفظ البصمة الأخيرة؟',
    'Let the audit show when a row was deleted: add to each row the hash of the row before it (`hashlib.sha256`), and write a `check(db)` that says where the chain is broken. Then think: what if somebody deletes only the last row? And where do you keep the last hash?'),
  quiz: [
    Q(B('ترفض `Limit` بعض الطلبات. هل تظهر هذه في سجل `Log`؟\n\n```python\napp.add_middleware(Log)\napp.add_middleware(Limit)\n```', '`Limit` refuses some of the requests. Are these in the log of `Log`?\n\n```python\napp.add_middleware(Log)\napp.add_middleware(Limit)\n```'), [B('لا: `Limit` في الخارج، فلم تصل إلى `Log`', 'No: `Limit` is outside, so they never get to `Log`'), B('نعم: أُضيفت `Log` أولاً، فهي ترى أولاً', 'Yes: `Log` was added first, so it is the first to see them'), B('نعم: كل طبقة ترى كل الطلبات دائماً', 'Yes: each layer always sees all of the requests'), B('لا: الطلب المرفوض لا يُكتب في أي سجل', 'No: a refused request is not written into any log')], B('آخر ما أُضيف هو الخارجي. بدّل السطرين، فيرى السجل كل شيء، حتى المرفوض.', 'What was added last is outside. Swap the two lines, and the log sees everything, also what was refused.')),
    Q(B('لماذا يوضع رقم الطلب في `ContextVar`، لا في متغير عام؟', 'Why is the number of a request in a `ContextVar`, and not in a global variable?'), [B('طلبات تعمل معاً تكتب فوق بعضها', 'Requests that run at once write over each other'), B('المتغير العام أبطأ في القراءة بكثير', 'A global variable is much slower to read'), B('تمنع FastAPI المتغيرات العامة', 'FastAPI does not allow global variables'), B('كي يبقى الرقم بعد إعادة التشغيل', 'So that the number is there after a restart')], B('عند أول `await` يبدأ طلب آخر ويكتب رقمه. وفي `ContextVar` لكل طلب قيمته، فلا يختلط سطران.', 'At the first `await` another request begins, and writes its own number. In a `ContextVar` each request has its value, so no two lines are mixed.')),
    Q(B('عندك خادم وسيط واحد، ووصلت `X-Forwarded-For: 6.6.6.6, 203.0.113.9`. من الزائر؟', 'You have one proxy, and this arrives: `X-Forwarded-For: 6.6.6.6, 203.0.113.9`. Who is the visitor?'), [B('`203.0.113.9`: كتبه خادمك الوسيط', '`203.0.113.9`: your proxy has written it'), B('`6.6.6.6`: الأول هو الأصل دائماً', '`6.6.6.6`: the first one is always the origin'), B('كلاهما: زائران في طلب واحد', 'Both: two visitors in one request'), B('لا يُعرف: الترويسة مكسورة', 'Nobody knows: the header is broken')], B('يضيف الخادم الوسيط في الآخر ما رآه بعينه. وما قبله جاء مع الطلب، وقد يكتبه أي زائر.', 'A proxy adds at the end what it has seen itself. What stands before came with the request, and any visitor may have written it.')),
    Q(B('كتبت `forwarded_allow_ips="*"`، وعندك حد للمحاولات من كل عنوان. ما الخطر؟', 'You wrote `forwarded_allow_ips="*"`, and you have a limit on tries for each address. What is the danger?'), [B('يرسل المهاجم عنواناً جديداً كل مرة', 'An attacker sends a new address each time'), B('يُمنع كل الزوار من أول يوم', 'All visitors are locked out from the first day'), B('يتوقف الخادم الوسيط عن تمرير الطلبات', 'The proxy stops passing on the requests'), B('لا خطر: النجمة تعني خوادمك فقط', 'None: the star means only your own proxies')], B('النجمة تعني «صدّق الجميع». فيصير العنوان نصاً يختاره الزائر، والحد لا يمسك أحداً.', 'The star means “believe everybody”. Then the address is a text that the visitor chooses, and the limit catches nobody.')),
    Q(B('لماذا يكتب `audited` السطر `asked` قبل أن يبدأ العمل؟', 'Why does `audited` write the row `asked` before the work begins?'), [B('إن انقطعت الكهرباء يبقى أثر', 'If the power fails, there is a trace'), B('كي يعمل ما بعده أسرع', 'So that what follows runs faster'), B('لأن قاعدة البيانات تطلب سطرين', 'As the database always asks for two rows'), B('كي يوافق المدير أولاً', 'So that a manager can agree first')], B('`asked` بلا نهاية تقول: بدأ شيء هنا ولم نعرف كيف انتهى. ومن يكتب في النهاية فقط لا يرى ذلك أبداً.', 'An `asked` without an end says: something began here, and we do not know how it ended. Whoever writes only at the end never sees that.')),
    Q(B('أي تغيير في واجهتك لا يكسر من يناديها؟', 'Which change to your API breaks nobody who calls it?'), [B('حقل جديد في الجواب', 'A new field in the answer'), B('غرامات بدل الكيلو في الحقل نفسه', 'Grams in place of kilograms in the same field'), B('اسم أوضح لحقل قديم', 'A clearer name for an old field'), B('حقل جديد إلزامي في الطلب', 'A new field that each request must have')], B('من لا يعرف الحقل الجديد يتجاهله. والثلاثة الأخرى تكسر، وتغيير الوحدة أخطرها، لأن لا خطأ يظهر.', 'Whoever does not know the new field leaves it alone. The other three break something, and another unit is the worst, as no error appears.')),
    T(B('أي وسيط في `@app.get(…)` يجعل المسار مشطوباً في `/docs`؟', 'Which argument of `@app.get(…)` crosses the path out in `/docs`?'), ['deprecated=True', 'deprecated', 'deprecated = True'], B('هو يخبر القارئ فقط، ولا يوقف شيئاً. ومع ترويسة `Sunset` يعرف البرنامج أيضاً متى ينتهي المسار.', 'It only tells the reader, and stops nothing. With a header `Sunset`, a program knows as well when the path will end.')),
    T(B('أضفت الطبقات بهذا الترتيب: `A` ثم `B` ثم `C`. أيها ترى الطلب أولاً؟', 'You added the layers in this order: `A`, then `B`, then `C`. Which one sees the request first?'), ['C', 'c'], B('كل واحدة تلف ما قبلها، فالأخيرة في الخارج. ويعود الجواب بالعكس: `A` ثم `B` ثم `C`.', 'Each one is wrapped around those before it, so the last is outside. The answer comes back the other way: `A`, then `B`, then `C`.')),
    O(B('رتّب رحلة طلب في مشروعنا، من وصوله إلى نهايته.', 'Put the way of a request through our desk in order, from its arrival to its end.'), [B('تعطيه `Front` رقماً', '`Front` gives it a number'), B('تجد FastAPI الدالة من المسار', 'FastAPI finds the function by the path'), B('تقرأ `Depends(who)` التصريح', '`Depends(who)` reads the pass'), B('تعمل دالتك', 'Your function does its work'), B('يأخذ الجواب ترويسة الرقم', 'The answer gets the header with the number'), B('تكتب `Front` سطر السجل', '`Front` writes the line into the log')], B('الطبقة أول من يدخل وآخر من يخرج. لذلك تعرف الزمن كله، والرمز الأخير، ومن كان المنادي.', 'The layer is the first to come in and the last to go out. So it knows the whole time, the final code, and who was calling.'))
  ]
};
