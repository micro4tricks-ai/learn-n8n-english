// Python week 35, day 4 — the page knows by itself: what polling costs, SSE and the number that brings back what was missed, WebSocket with the check before accept, a room in which one slow listener stops nobody, and two servers behind a proxy.
// Checked 2027-01-01 with Python 3.14.10, FastAPI 0.165.0 and 0.170.9 (`fastapi.sse` came with 0.135) and uvicorn 0.58.0. try_live.py was tried with two Edge windows and a server that was killed and started again: both pages got what they had missed. Without a number in the first block, what happened before the first event was lost. A server with an open stream did not stop until `--timeout-graceful-shutdown` was set.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الصفحة تعرف وحدها', 'The page knows by itself'),
  goal: B('تختار بين السؤال المتكرر وSSE وWebSocket من سؤال واحد: من يتكلم؟ وتكتب بثاً لا يضيع فيه خبر بعد انقطاع، وغرفة لا يوقفها هاتف بطيء، وتعرف لماذا ينكسر هذا كله حين يصير الخادم اثنين.',
    'You choose between polling, SSE and WebSocket by one question: who speaks? You write a stream that loses nothing after a break, and a room that no slow phone can stop. And you know why all of it breaks when one server becomes two.'),
  learn: [
    L(B('كم يكلف السؤال المتكرر؟', 'What does asking again and again cost?'),
      B('شاشة في المكتب تعرض الطرود، وحالتها تتغير طوال اليوم. كيف تعرف الصفحة؟ أسهل جواب أن **تسأل كل بضع ثوانٍ**. اسم هذا **polling**.\n\nاقرأ الأرقام. 200 شاشة تسأل كل 5 ثوانٍ: نحو مليون ونصف طلب في اليوم، و98% من الأجوبة «لا جديد». ومع ذلك يتأخر الخبر. وإن سألت أقل تأخر أكثر.\n\n**ومع هذا ابدأ به.** سطران في الصفحة، ويعمل خلف كل خادم وسيط، ولا خط يبقى مفتوحاً. وهو يكفي حين تكون الشاشات قليلة، أو حين لا يستعجل الخبر: تقدّم تقرير، أو رقم يتغير كل ساعة. واجعل السؤال رخيصاً: «ماذا بعد الرقم 120؟» (`?after=120`)، لا «أعطني كل شيء».\n\n**والبديل طلب واحد يبقى مفتوحاً**، فيتكلم الخادم حين يحدث شيء. وهو نوعان:\n\n| | SSE | WebSocket |\n|---|---|---|\n| من يتكلم؟ | الخادم وحده | الطرفان |\n| بعد الانقطاع | المتصفح يعود وحده، ويقول أين توقف | تكتب ذلك كله بنفسك |\n| ما هو؟ | جواب HTTP لا ينتهي | كلام آخر، وبدايته فقط HTTP |\n\nإذن السؤال الأول ليس «ما الأحدث؟»، بل **«من يتكلم؟»**. لوحة تعرض ما يحدث: SSE. ومحادثة بين موظفين: WebSocket.',
        'A screen in the office shows the parcels, and their state changes all day. How does the page know? The easiest answer: it **asks every few seconds**. This is called **polling**.\n\nRead the numbers. 200 screens that ask each 5 seconds: about one and a half million requests a day, and 98% of the answers are “nothing new”. The news is late all the same. If you ask less, it is later still.\n\n**And yet, begin with it.** It is two lines in the page, it works behind every proxy, and no line stays open. It is enough when there are few screens, or when the news is in no hurry: the progress of a report, or a number that changes each hour. Make the question cheap: “what came after number 120?” (`?after=120`), and not “give me everything”.\n\n**The other way is one request that stays open**, so the server speaks when something happens. There are two kinds:\n\n| | SSE | WebSocket |\n|---|---|---|\n| Who speaks? | Only the server | Both sides |\n| After a break | The browser comes back by itself, and says where it stopped | You write all of that yourself |\n| What is it? | An HTTP answer that does not end | Another language, and only its beginning is HTTP |\n\nSo the first question is not “what is the newest?”. It is **“who speaks?”**. A board that shows what happens: SSE. A chat between colleagues: WebSocket.'),
      `HOURS, SCREENS, NEWS = 10, 200, 3_000                 # one day of a delivery desk

print(f"{'':26} requests a day   the news is late by")
for every in (1, 5, 60):
    requests = SCREENS * HOURS * 3600 // every
    print(f"each screen asks each {every:2} s   {requests:12,}   {every / 2:4.1f} s on average")
print(f"a stream to each screen      {SCREENS * HOURS * 4:9,}   at once (a new stream each 15 minutes)")

changes_per_screen = NEWS / 20                        # a screen shows one shop of twenty
asked = HOURS * 3600 // 5
print(f"\\nAsking each 5 s, one screen asks {asked:,} times to hear {changes_per_screen:.0f} things: {1 - changes_per_screen / asked:.0%} of the answers say “nothing new”.")`,
      B('أربعة موظفين ينظرون إلى عدد طرود الساعة. بُني لهم WebSocket وغرفة وعودة بعد الانقطاع: 300 سطر، وعطل كل أسبوع. وكان سؤال كل دقيقة يكفي، وهو سطر واحد.', 'Four people look at the number of parcels of the hour. For them somebody built a WebSocket, a room, and a way to come back: 300 lines, and trouble each week. To ask once a minute was enough, and that is one line.'), { run: 1 }),
    L(B('SSE: جواب لا ينتهي', 'SSE: an answer that does not end'),
      B('**Server-Sent Events** جواب عادي نوعه `text/event-stream`: نص يصل قطعة بعد قطعة، والخط يبقى مفتوحاً. اقرأ ما طبعه المثال. كل حدث بضعة أسطر، ثم **سطر فارغ**:\n\n- `data` الخبر نفسه، وهو هنا JSON.\n- `event` نوعه، فتسمع الصفحة ما يهمها فقط.\n- `retry` كم ينتظر المتصفح قبل أن يعود.\n- `id` **وهذا هو الكنز.** يحفظه المتصفح، وبعد كل انقطاع يعود **وحده** ويرسل آخر رقم في ترويسة `Last-Event-ID`. فترسل له ما فاته: في المثال الحدث 3 وحده.\n\nوهذا كل ما في الصفحة:\n\n```js\nconst live = new EventSource("/live");\nlive.addEventListener("parcel", (event) => show(JSON.parse(event.data)));\n```\n\n`fastapi.sse` تكتب الشكل عنك، وترسل علامة حياة كل 15 ثانية: سطر يبدأ بـ`:` ولا يعني شيئاً.\n\n**أرسل رقماً من أول لحظة**، قبل أي حدث، كما يفعل `live.py`. جرّبنا بدونه: انقطع الخط قبل الخبر الأول، فعاد المتصفح بلا رقم، وما حدث بينهما ضاع.\n\n**وثلاثة حدود:**\n\n1. ‏`EventSource` لا يرسل ترويسة `Authorization`. في المتصفح تعرف الشخص من كوكي، وبرنامج مثل `listen.py` يرسل الترويسة بنفسه.\n2. مع HTTP/1.1 يفتح المتصفح ستة خطوط للموقع كله، فتعلق النافذة السابعة. ومع HTTP/2 لا يحدث هذا.\n3. هذا الطلب يعيش طويلاً. فلا يحجز اتصالاً من حوض صغير، ولا ينادي شيئاً يوقف حلقة `async`.',
        '**Server-Sent Events** are an ordinary answer of the type `text/event-stream`: a text that arrives piece by piece, while the line stays open. Read what the example printed. Each event is a few lines, and then **an empty line**:\n\n- `data` is the news itself, here as JSON.\n- `event` is its kind, so the page hears only what it needs.\n- `retry` is how long the browser waits before it comes back.\n- `id` **is the treasure.** The browser keeps it. After each break it comes back **by itself**, and sends the last number in a header `Last-Event-ID`. So you send what it has missed: in the example, event 3 alone.\n\nAnd this is all that the page needs:\n\n```js\nconst live = new EventSource("/live");\nlive.addEventListener("parcel", (event) => show(JSON.parse(event.data)));\n```\n\n`fastapi.sse` writes this form for you, and sends a sign of life each 15 seconds: a line that begins with `:` and means nothing.\n\n**Send a number from the first moment**, before any event, as `live.py` does. We tried it without: the line broke before the first news, the browser came back without a number, and what had happened in between was lost.\n\n**There are three limits:**\n\n1. `EventSource` cannot send an `Authorization` header. In a browser you know the person by a cookie, and a program such as `listen.py` sends the header itself.\n2. With HTTP/1.1 a browser opens six lines for the whole site, so the seventh window hangs. With HTTP/2 this does not happen.\n3. This request lives for a long time. So it must not keep a connection of a small pool, and must not call anything that stops the `async` loop.'),
      `import json
from collections.abc import AsyncIterator
from typing import Annotated
from fastapi import FastAPI, Header
from fastapi.sse import EventSourceResponse, ServerSentEvent
from fastapi.testclient import TestClient

EVENTS = [(1, "parcel", {"id": 7, "state": "waiting"}), (2, "label", {"id": 7, "label": "L-1"}), (3, "parcel", {"id": 7, "state": "on the way"})]
app = FastAPI()

@app.get("/live", response_class=EventSourceResponse)
async def live(last_event_id: Annotated[int, Header()] = 0) -> AsyncIterator[ServerSentEvent]:
    yield ServerSentEvent(comment="hello", retry=2000)            # “if we lose each other, come back after 2 seconds”
    for number, kind, data in EVENTS:                             # in real life: while True, and ask the table
        if number > last_event_id:
            yield ServerSentEvent(data=data, event=kind, id=str(number))

web = TestClient(app)
answer = web.get("/live")
print(answer.headers["content-type"], "|", answer.headers["cache-control"])
print(answer.text)

print("after a break, a browser sends the last number that it has seen:")
for line in web.get("/live", headers={"Last-Event-ID": "2"}).text.splitlines():
    if line.startswith("data: "):
        print(json.loads(line.removeprefix("data: ")))`,
      B('بث بلا `id`. دخل المدير المصعد، فانقطع هاتفه ثم عاد وحده، ولم يقل أين توقف. بقيت ثلاثة طرود «في الطريق» على شاشته حتى المساء، وقد سُلّمت ظهراً. ولا خطأ في أي سجل.', 'A stream without an `id`. In a lift, the phone of a manager lost the line and came back by itself, and did not say where it had stopped. Until the evening it showed three parcels “on the way” that had been delivered at noon. There was no error in any log.'), { run: 1 }),
    L(B('WebSocket: الطرفان يتكلمان', 'WebSocket: both sides speak'),
      B('يبدأ WebSocket طلب HTTP، ثم يتفق الطرفان على كلام آخر، ويبقى الخط مفتوحاً للاثنين. خمس قواعد، وكلها في المثال:\n\n1. **افحص من هو قبل `accept()`.** قبلها لا خط ولا غرفة. من يُرفض هنا يسمع المتصفح عنده `403`، وفي الاختبار ترى الرمز 1008.\n2. **كل رسالة تأتي من الخارج**، فافحص شكلها كما تفحص جسم الطلب. والحجم أيضاً: uvicorn يقبل رسالة من 16 ميجابايت، و`--ws-max-size 65536` تكفيك.\n3. **رسالة خاطئة لا تنهي الحديث.** أجب بخطأ، ثم `continue`.\n4. **‏`WebSocketDisconnect` نهاية عادية**، لا خطأ: هكذا ينتهي كل خط. وضع التنظيف في `finally`.\n5. **لا أحد يعود وحده.** الانتظار، والعودة، وما فات: كود تكتبه أنت في الصفحة.\n\n**وكيف تعرف من في المتصفح؟** لا يرسل المتصفح ترويسة من عندك مع WebSocket أيضاً. لذلك في `room.py` خطوتان: طلب عادي بالمفتاح يأخذ **تذكرة**، ثم `/room?ticket=…`. تعمل التذكرة مرة واحدة وخلال 30 ثانية، فإن بقيت في سجل فهي ورقة قديمة.\n\nوانظر إلى ما تدفعه ثمناً للاتجاه الثاني. إن كانت الصفحة ترسل قليلاً فهناك طريق أبسط: **SSE لما يأتي، و`POST` عادي لما يذهب.**',
        'A WebSocket begins as an HTTP request. Then both sides agree on another language, and the line stays open for the two of them. There are five rules, and all are in the example:\n\n1. **Check who it is before `accept()`.** Before it there is no line and no room. A browser that is refused here gets a `403`, and in a test you see the code 1008.\n2. **Each message comes from outside**, so check its form as you check the body of a request. And its size: uvicorn takes a message of 16 megabytes, and `--ws-max-size 65536` is enough for you.\n3. **A wrong message does not end the talk.** Answer with an error, and then `continue`.\n4. **`WebSocketDisconnect` is an ordinary end**, and no error: each line ends like this. Put the tidying into `finally`.\n5. **Nobody comes back by themselves.** To wait, to come back, to ask for what was missed: all this is code that you write in the page.\n\n**And how do you know who is in the browser?** It cannot send a header of yours with a WebSocket, either. So `room.py` has two steps: an ordinary request with the key gets a **ticket**, and then comes `/room?ticket=…`. The ticket works once, and for 30 seconds. If it stays in a log, it is an old piece of paper.\n\nLook at the price of the second direction. If your page sends only a little, there is a simpler way: **SSE for what comes, and an ordinary `POST` for what goes.**'),
      `from typing import Literal
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, WebSocketException
from fastapi.testclient import TestClient
from pydantic import BaseModel, ValidationError

class Said(BaseModel):
    kind: Literal["here", "need help"]
    parcel: int | None = None

app = FastAPI()
PASSES = {"pass-of-van-1": "van 1"}

@app.websocket("/talk")
async def talk(line: WebSocket):
    name = PASSES.get(line.headers.get("x-van-key", ""))
    if name is None:
        raise WebSocketException(1008, "this key is not in use")  # before accept: the line never opens
    await line.accept()
    try:
        while True:
            try:
                said = Said.model_validate_json(await line.receive_text())
            except ValidationError as error:
                await line.send_json({"error": error.errors()[0]["msg"]})
                continue                                          # one bad message does not end the talk
            await line.send_json({"to": name, "answer": "somebody calls you" if said.kind == "need help" else "fine"})
    except WebSocketDisconnect as end:
        print(f"{name} has left ({end.code})")                    # this is how each line ends, and no error

with TestClient(app) as web:
    with web.websocket_connect("/talk", headers={"X-Van-Key": "pass-of-van-1"}) as van:
        for text in ('{"kind": "here", "parcel": 7}', '{"kind": "dance"}', "hello?", '{"kind": "need help"}'):
            van.send_text(text)
            print(f"{text:32} ->", van.receive_json())
    try:
        with web.websocket_connect("/talk", headers={"X-Van-Key": "a guess"}):
            pass
    except WebSocketDisconnect as end:
        print("a guess ->", end.code, end.reason)`,
      B('فُحص المفتاح بعد `accept()`، مع أول رسالة. ومن لم يرسل شيئاً لم يفحصه أحد، وكان في الغرفة. سمع غريب صامت كل ما قيل فيها شهراً كاملاً.', 'The key was checked after `accept()`, with the first message. Whoever sent nothing was never checked, and was in the room. For a whole month, a silent stranger heard all that was said there.'), { run: 1 }),
    L(B('غرفة فيها مستمع بطيء', 'A room with one slow listener'),
      B('لمن نقول الخبر؟ لكل من على الخط. فنحتاج إلى كائن يعرفهم: واحد يدخل، وواحد يخرج، وخبر للجميع. اسمه **connection manager**، والخبر للجميع **broadcast**.\n\nوهذه أول نسخة يكتبها كل الناس:\n\n```python\nfor line in lines:\n    await line.send_text(text)\n```\n\nانظر إلى المثال: هاتف في نفق يحتاج إلى 0.2 ثانية لكل رسالة. فعرف المخزن كل شيء بعد نحو ثانيتين، مع أن خطه سليم. وحاسوب نائم لا يأخذ شيئاً أصلاً، فيقف الجميع معه.\n\n**العلاج طابور قصير لكل مستمع**، ومهمة واحدة تكتب على خطه. تضع `tell` الرسالة بـ`put_nowait` وتمضي. وإن امتلأ الطابور فصاحبه متأخر جداً: أغلق خطه، فيعود ويأخذ ما فاته دفعة واحدة.\n\nولماذا قصير؟ لأن طابوراً بلا حد يملأ ذاكرة الخادم من أجل هاتف واحد.\n\nوثلاث ملاحظات من `room.py`:\n\n- **كاتب واحد لكل خط.** حتى جوابك عن رسالة خاطئة يمر من الطابور نفسه.\n- **«من هنا الآن؟»** أرسل القائمة كلها كل مرة. من يرسل «+ هدى» ثم «− علي» تكفيه رسالة ضائعة لتبقى القائمة خاطئة طوال اليوم.\n- **نافذتان لهدى هما خطان.** فلا تجعل الاسم مفتاحاً في قاموس.',
        'Whom do we tell? Everybody who is on the line. So we need an object that knows them: one comes in, one goes out, and news goes to all. It is called a **connection manager**, and news for all is a **broadcast**.\n\nThis is the first version that everybody writes:\n\n```python\nfor line in lines:\n    await line.send_text(text)\n```\n\nLook at the example: a phone in a tunnel needs 0.2 seconds for each message. So the store knew everything only after about two seconds, though its own line is fine. A sleeping computer takes nothing at all, and then everybody stands still.\n\n**The cure is a short queue for each listener**, and one task that writes on that line. `tell` puts the message there with `put_nowait`, and goes on. If the queue is full, its owner is too far behind: close the line. They come back, and get all that they have missed in one go.\n\nAnd why short? A queue without a limit fills the memory of the server for the sake of one phone.\n\nThree remarks from `room.py`:\n\n- **One writer for each line.** Even your answer to a wrong message goes through the same queue.\n- **“Who is here now?”** Send the whole list each time. If you send “+ Huda” and then “− Ali”, one lost message is enough, and the list is wrong for the rest of the day.\n- **Two windows of Huda are two lines.** So do not make the name a key in a dictionary.'),
      `import asyncio

class Screen:
    """Somebody who listens. \`seconds\` is what one message takes on their line."""
    def __init__(self, name, seconds):
        self.name, self.seconds, self.got = name, seconds, []
    async def send(self, text):
        await asyncio.sleep(self.seconds)
        self.got.append(text)

async def one_after_the_other(screens, news):
    for text in news:
        for screen in screens:
            await screen.send(text)                   # all wait for the phone in the tunnel

class Room:
    def __init__(self, most=5):
        self.most, self.lines = most, {}
    def join(self, screen):
        queue = asyncio.Queue(self.most)
        self.lines[screen.name] = (queue, asyncio.create_task(self.pump(screen, queue)))
    async def pump(self, screen, queue):
        while True:
            await screen.send(await queue.get())
    def tell(self, text):
        """Never waits. Whoever is too far behind is sent away, comes back, and asks for what it has missed."""
        for name, (queue, task) in list(self.lines.items()):
            try:
                queue.put_nowait(text)
            except asyncio.QueueFull:
                task.cancel()
                del self.lines[name]
                print(f"  {name} is {self.most} behind: goodbye, and come back with your last number")

async def main():
    clock, news = asyncio.get_running_loop().time, [f"event {n}" for n in range(1, 9)]
    people = lambda: [Screen("office", 0.001), Screen("phone in a tunnel", 0.2), Screen("store", 0.001)]
    began, screens = clock(), people()
    await one_after_the_other(screens, news)
    print(f"one after the other: {clock() - began:.1f} s until the store knows all")
    began, screens, room = clock(), people(), Room()
    for screen in screens:
        room.join(screen)
    for text in news:
        room.tell(text)
        await asyncio.sleep(0.01)
    print(f"a queue for each:    {clock() - began:.1f} s, and the store has {len(screens[2].got)} of {len(news)}")

asyncio.run(main())`,
      B('حاسوب نائم في فرع بعيد، وخطه ما زال مفتوحاً. كل صباح تجمدت شاشات الشركة كلها، حتى يفتح أحدهم غطاءه. وبحثوا عن السبب أسبوعين في قاعدة البيانات.', 'A laptop slept in a branch far away, and its line was still open. Each morning all the screens of the company were frozen, until somebody opened its lid. They looked for the reason in the database for two weeks.'), { run: 1 }),
    L(B('خادمان، وخادم وسيط أمامهما', 'Two servers, and a proxy in front of them'),
      B('حتى الآن كانت الغرفة في ذاكرة عملية واحدة. وفي الحقيقة خادمان أو أكثر، والخادم الوسيط يعطي كل طلب للتالي. اقرأ المثال: **كل شاشة سمعت نصف الأخبار.** وبعد كل نشر تبدأ الذاكرة فارغة.\n\n**فالخبر يحتاج إلى مكان يراه الجميع:**\n\n- **جدول أحداث.** هذا هو `live.py`. يُكتب الخبر في معاملة الطرد نفسها، وكل بث يسأل كل 0.3 ثانية: «ماذا بعد رقمي؟». بسيط، **ويتذكر**. يكفي مئات المستمعين، لا عشرات الآلاف.\n- **pub/sub.** خدمة تدفع الخبر إلى كل الخوادم فوراً: Redis، أو `LISTEN/NOTIFY` في PostgreSQL. سريعة، **ولا تتذكر**: من لم يكن على الخط فاته. فاستعملها مع الجدول: هي تقول «هناك جديد»، وهو يقول ما هو.\n\n**وللخادم الوسيط طباع:**\n\n1. يقطع الخط الصامت: nginx بعد 60 ثانية. لذلك علامة الحياة كل 15.\n2. يجمع الجواب قبل أن يمرره، فلا يصل شيء. ترويسة `X-Accel-Buffering: no` تمنع ذلك، وFastAPI ترسلها مع SSE.\n3. يحتاج WebSocket في nginx إلى أسطر من أجل `Upgrade`، ولا يحتاج إليها في Caddy.\n\n**وعند النشر** ينقطع الجميع في لحظة واحدة، فلا تدعهم يعودون في لحظة واحدة: انتظر زمناً **عشوائياً**. والخادم القديم لا يتوقف ما دام هناك خط مفتوح، فأعطه مهلة بـ`--timeout-graceful-shutdown`.\n\n**وآخر قاعدة: البث ينتهي مع التصريح.** من أُوقف حسابه في العاشرة لا يجوز أن يسمع حتى المساء.',
        'Until now the room was in the memory of one process. In real life there are two servers or more, and the proxy gives each request to the next one. Read the example: **each screen heard half of the news.** And after each release the memory begins empty.\n\n**So the news needs a place that all of them can see:**\n\n- **A table of events.** This is `live.py`. The news is written in the same transaction as the parcel, and each stream asks every 0.3 seconds: “what came after my number?” It is simple, **and it remembers**. It is enough for hundreds of listeners, and not for tens of thousands.\n- **pub/sub.** A service that pushes news to all servers at once: Redis, or `LISTEN/NOTIFY` in PostgreSQL. It is fast, **and it does not remember**: whoever was not on the line has missed it. So use it together with the table: it says “there is something new”, and the table says what.\n\n**And a proxy has its habits:**\n\n1. It cuts a silent line: nginx after 60 seconds. That is why there is a sign of life each 15.\n2. It collects the answer before it passes it on, so nothing arrives. A header `X-Accel-Buffering: no` stops that, and FastAPI sends it with SSE.\n3. For a WebSocket, nginx needs some lines about `Upgrade`, and Caddy needs none.\n\n**At a release** all of them lose the line at one moment, so do not let them come back at one moment: wait for a **random** time. And the old server does not stop as long as a line is open, so give it a limit with `--timeout-graceful-shutdown`.\n\n**The last rule: the stream ends when the pass does.** Somebody whose account was stopped at ten must not listen until the evening.'),
      `import sqlite3
from fastapi import FastAPI
from fastapi.testclient import TestClient

def create_app(name, database):
    """One process of our server. Two of them run behind the proxy."""
    app, heard = FastAPI(), []                        # heard: who listens HERE, in the memory of this process
    db = sqlite3.connect(database, uri=True, check_same_thread=False, isolation_level=None)
    db.execute("CREATE TABLE IF NOT EXISTS event (id INTEGER PRIMARY KEY, text TEXT)")

    @app.post("/events/{text}")
    def tell(text: str):
        heard.append(text)                            # the room in memory
        db.execute("INSERT INTO event (text) VALUES (?)", (text,))           # the table
        return {"by": name}

    @app.get("/memory")
    def memory():
        return heard

    @app.get("/table")
    def table(after: int = 0):
        return [text for (text,) in db.execute("SELECT text FROM event WHERE id > ? ORDER BY id", (after,))]

    return TestClient(app)

shared = "file:desk?mode=memory&cache=shared"
one, two = create_app("one", shared), create_app("two", shared)
for server, text in ((one, "7 waiting"), (two, "7 on the way"), (one, "8 waiting"), (two, "7 delivered")):
    server.post(f"/events/{text}")                    # the proxy gives each request to the next server

print("a screen at server one hears from memory:", one.get("/memory").json())
print("a screen at server two hears from memory:", two.get("/memory").json())
print("both hear from the table:                ", one.get("/table").json())
print("after a break, from number 2 on:         ", two.get("/table?after=2").json())`,
      B('على جهاز المبرمج عمل كل شيء، وعلى الخادم «أحياناً». كان السبب `--workers 4`: أربع ذاكرات، وكل شاشة تسمع ربع الأخبار تقريباً.', 'On the computer of the programmer all was well, and on the server it worked “sometimes”. The reason was `--workers 4`: four memories, and each screen heard about a quarter of the news.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول اجعل الشاشات 5,000، واقرأ سطر «كل 5 ثوانٍ».', 'In the first example, make it 5,000 screens, and read the line “each 5 s”.', '36 مليون طلب في اليوم، أي 1,000 في الثانية، و98% منها «لا جديد». هنا يبدأ البث يستحق تعبه.', '36 million requests a day, which is 1,000 a second, and 98% of them hear “nothing new”. This is where a stream begins to be worth the work.'),
    P('في المثال الثاني اجعل `Last-Event-ID` هو `"0"`، ثم `"3"`.', 'In the second example, let `Last-Event-ID` be `"0"`, and then `"3"`.', 'مع 0 يصل كل شيء، ومع 3 لا شيء: لم يفته خبر. المتصفح هو الذي يتذكر، والخادم لا يحفظ شيئاً عنه.', 'With 0 everything comes, and with 3 nothing does: no news was missed. It is the browser that remembers, and the server keeps nothing about it.'),
    P('في المثال الثالث أرسل `"parcel": "7"` بين علامتي نص، ثم `7.5`.', 'In the third example, send `"parcel": "7"` as a text, and then `7.5`.', 'النص `"7"` مقبول، فـpydantic يحوّله إلى رقم. و7.5 مرفوض بجملة واضحة. والخط بقي مفتوحاً في الحالتين.', 'The text `"7"` is taken, as pydantic turns it into a number. 7.5 is refused, with a clear sentence. In both cases the line stayed open.'),
    P('في المثال الرابع اجعل `most=20`، ثم `most=1`.', 'In the fourth example, set `most=20`, and then `most=1`.', 'مع 20 لا يخرج أحد، لأن الأخبار ثمانية فقط. ومع 1 يخرج الهاتف من أول تأخر. والمخزن سمع الثمانية كل مرة، وهذا هو المهم.', 'With 20 nobody has to go, as there are only eight pieces of news. With 1 the phone is out at the first delay. The store heard all eight each time, and that is what counts.'),
    P('شغّل `try_live.py` وافتح الصفحة في نافذتين. اضغط الزر، ثم أوقف الخادم بـ`Ctrl+C` وشغّله من جديد، واضغط ثانية.', 'Start `try_live.py`, and open the page in two windows. Press the button. Then stop the server with `Ctrl+C`, start it again, and press once more.', 'الضغطة تظهر في النافذتين. وعند الإيقاف: `lost. I come back by myself`، ثم تعودان وحدهما. احذف الآن `--timeout-graceful-shutdown 1` من الأمر: لن يتوقف الخادم بضغطة واحدة ما دامت الصفحة مفتوحة.', 'Each press shows up in both windows. When you stop it they say `lost. I come back by myself`, and then both are back. Now leave `--timeout-graceful-shutdown 1` out of the command: with the page open, one `Ctrl+C` does not stop the server any more.'),
    P('وهو يعمل، شغّل في طرفية أخرى `python listen.py http://127.0.0.1:8030`. اضغط الزر، ثم أوقف الخادم وشغّله.', 'While it runs, start `python listen.py http://127.0.0.1:8030` in another terminal. Press the button, and then stop the server and start it again.', 'المستمع من Python يرى ما تراه الصفحة. وبعد `lost: …` يعود وحده، ويبدأ بما فاته.', 'The listener in Python sees what the page sees. After a `lost: …` it comes back by itself, and begins with what it has missed.')
  ],
  drills: [
    D(B('اكتب `read(text)`: تأخذ نص بث SSE وتعيد `(events, last_id)`. كل حدث زوج `(event, data)` ينتهي بسطر فارغ، واسمه `"message"` إن لم يُذكر `event`. وعدة أسطر `data` تُجمع بـ`"\\n"`. تجاهل ما يبدأ بـ`:`. وحدث بلا `data` لا يُعاد، لكن رقمه يُحفظ. والحدث الأخير بلا سطر فارغ لم يكتمل، فلا يُحسب هو ولا رقمه.', 'Write `read(text)`: it takes the text of an SSE stream and returns `(events, last_id)`. Each event is a pair `(event, data)` that ends with an empty line, and its name is `"message"` if no `event` is given. Several `data` lines are joined by `"\\n"`. Leave out what begins with `:`. An event without `data` is not returned, but its number counts. If the last event has no empty line yet, it is not complete, so neither it nor its number counts.'),
      `def read(text):
    events, last_id = [], ""
    for line in text.split("\\n"):
        name, _, value = line.partition(":")
        if name == "data":
            events.append(("message", value))
        if name == "id":
            last_id = value
    return events, last_id`,
      { test: `stream = """: hello
id: 4

event: parcel
data: {"id": 7}
id: 5

data: one
data: two: three

:

event: parcel
id: 6

event: label
data: half of it
id: 7
"""
events, last_id = read(stream)
assert events == [("parcel", '{"id": 7}'), ("message", "one\\ntwo: three")], events
assert last_id == "6", f"6 has no data, but it is a number. 7 is not complete. You have {last_id!r}"
assert read("") == ([], "") and read("data: x") == ([], "") and read("data: x\\n") == ([], ""), "no empty line, no event"
assert read("data:x\\n\\ndata:  y\\n\\n") == ([("message", "x"), ("message", " y")], ""), "only one space behind the : is taken away"` },
      [B('اجمع الأسطر في قاموس `fields`، وعند السطر الفارغ أضف الحدث وابدأ قاموساً جديداً.', 'Collect the lines in a dictionary `fields`. At an empty line, add the event and begin a new dictionary.'), B('ما بعد آخر فاصل سطر ليس سطراً كاملاً: `text.split("\\n")[:-1]`. و`value.removeprefix(" ")` تحذف مسافة واحدة.', 'What stands behind the last line break is not a whole line: `text.split("\\n")[:-1]`. And `value.removeprefix(" ")` takes away one space.')],
      `def read(text):
    events, last_id, fields = [], "", {}
    for line in text.split("\\n")[:-1]:
        if line == "":
            if "data" in fields:
                events.append((fields.get("event", "message"), fields["data"]))
            last_id = fields.get("id", last_id)
            fields = {}
            continue
        name, _, value = line.partition(":")
        value = value.removeprefix(" ")
        if name == "data" and "data" in fields:
            value = fields["data"] + "\\n" + value
        if name:
            fields[name] = value
    return events, last_id`),
    D(B('اكتب `event_text(kind, data, number)`: النص الكامل لحدث واحد: `event` ثم `data` ثم `id` ثم سطر فارغ. و`data` قد يكتبه زبون، وفيه فواصل أسطر (`\\n` أو `\\r\\n` أو `\\r`). لكل سطر منه سطر `data:` وحده، وإلا كتب الزبون أحداثاً باسمك. وفاصل سطر في `kind` ⇐ `ValueError`.', 'Write `event_text(kind, data, number)`: the whole text of one event: `event`, then `data`, then `id`, then an empty line. The `data` may come from a customer, with line breaks in it (`\\n`, `\\r\\n` or `\\r`). Each of its lines gets a `data:` line of its own, or else the customer writes events in your name. A line break in `kind` is a `ValueError`.'),
      `def event_text(kind, data, number):
    return f"event: {kind}\\ndata: {data}\\nid: {number}\\n\\n"`,
      { test: `assert event_text("parcel", '{"id": 7}', 3) == 'event: parcel\\ndata: {"id": 7}\\nid: 3\\n\\n'
assert event_text("note", "one\\ntwo", 4) == "event: note\\ndata: one\\ndata: two\\nid: 4\\n\\n"
evil = event_text("note", "hi\\n\\nevent: parcel\\ndata: all is paid", 5)
assert evil.count("\\n\\n") == 1 and "\\nevent:" not in evil, "the customer has written an event of their own"
for ending in ("\\r", "\\r\\n"):
    assert event_text("note", f"hi{ending}id: 999", 6) == "event: note\\ndata: hi\\ndata: id: 999\\nid: 6\\n\\n", repr(ending)
assert event_text("note", "", 7) == "event: note\\ndata: \\nid: 7\\n\\n", "an empty text is data, too"
assert event_text("note", "a\\n", 8).count("data:") == 2, "the last line break belongs to the text"
assert event_text("note", "a\\u2028b", 9).count("data:") == 1, "other characters do not end a line"
for bad in ("par\\ncel", "par\\rcel"):
    try:
        event_text(bad, "x", 1)
    except ValueError:
        continue
    raise AssertionError("a line break in the kind")` },
      [B('`re.split(r"\\r\\n|\\r|\\n", data)` تعطيك أسطر النص.', '`re.split(r"\\r\\n|\\r|\\n", data)` gives you the lines of the text.'), B('لا تستعمل `splitlines()`: تقطع عند رموز أخرى أيضاً، وتنسى السطر الأخير الفارغ.', 'Do not use `splitlines()`: it cuts at other characters, too, and forgets an empty last line.')],
      `import re

def event_text(kind, data, number):
    if "\\n" in kind or "\\r" in kind:
        raise ValueError("a line break in the kind of an event")
    lines = [f"data: {line}" for line in re.split(r"\\r\\n|\\r|\\n", data)]
    return "\\n".join([f"event: {kind}", *lines, f"id: {number}", "", ""])`),
    D(B('المتصفح لا يرسل ترويسة مع WebSocket، فيأخذ تذكرة أولاً. اكتب `Tickets(clock)`: ‏`give(name)` تعيد كلمة عشوائية جديدة من 16 حرفاً على الأقل، و`use(word)` تعيد الاسم **مرة واحدة** وخلال 30 ثانية (والثلاثون مقبولة)، وإلا `None`. والتذاكر التي انتهت لا تبقى في الذاكرة: بعد كل `give` ليس في القاموس `waiting` إلا ما يعمل.', 'A browser cannot send a header with a WebSocket, so it takes a ticket first. Write `Tickets(clock)`: `give(name)` returns a new random word of at least 16 letters, and `use(word)` returns the name **once** and within 30 seconds (30 are still fine), or else `None`. Tickets that have run out do not stay in memory: after each `give`, the dictionary `waiting` has only those that work.'),
      `class Tickets:
    def __init__(self, clock):
        self.clock, self.waiting = clock, {}

    def give(self, name):
        word = f"{name}-{len(self.waiting)}"
        self.waiting[word] = name
        return word

    def use(self, word):
        return self.waiting.get(word)`,
      { test: `class Clock:
    now = 500.0
    def __call__(self): return self.now
clock = Clock()
tickets = Tickets(clock)
word = tickets.give("Huda")
assert tickets.use(word) == "Huda" and tickets.use(word) is None, "once, and no more"
words = {tickets.give("Huda") for _ in range(200)}
assert len(words) == 200 and min(map(len, words)) >= 16, "too easy to guess"
assert Tickets(clock).give("Huda") != Tickets(clock).give("Huda"), "counting is not random"
assert tickets.use("a guess") is None
late, later = tickets.give("Ali"), tickets.give("Ali")
clock.now += 30
assert tickets.use(late) == "Ali", "30 seconds are still fine"
clock.now += 1
assert tickets.use(later) is None, "31 are not"
last = tickets.give("Noor")
assert len(tickets.waiting) == 1 and tickets.use(last) == "Noor", f"{len(tickets.waiting)} tickets are in memory"` },
      [B('`secrets.token_urlsafe(16)`، واحفظ مع الاسم متى تنتهي التذكرة.', '`secrets.token_urlsafe(16)`, and keep with the name when the ticket runs out.'), B('`waiting.pop(word, (None, 0))` تأخذها وتحذفها في خطوة واحدة.', '`waiting.pop(word, (None, 0))` takes it and removes it in one step.')],
      `import secrets

class Tickets:
    def __init__(self, clock):
        self.clock, self.waiting = clock, {}

    def give(self, name):
        now = self.clock()
        self.waiting = {word: (who, until) for word, (who, until) in self.waiting.items() if now <= until}
        word = secrets.token_urlsafe(16)
        self.waiting[word] = (name, now + 30)
        return word

    def use(self, word):
        name, until = self.waiting.pop(word, (None, 0))
        return name if self.clock() <= until else None`),
    D(B('اكتب `Room(most)` بلا `await`. ‏`join(name)` تعيد `deque` جديداً لهذا الخط. و`tell(text)` تضع النص في كل خط، وتعيد أسماء من خرج: من ينتظر عنده `most` من الرسائل يخرج من الغرفة، ويُفرغ طابوره ويوضع فيه `None`. و`names()` قائمة مرتبة بلا تكرار لمن في الغرفة. وقد تفتح هدى نافذتين.', 'Write `Room(most)` without an `await`. `join(name)` returns a new `deque` for this line. `tell(text)` puts the text into each line, and returns the names of those who are out: if `most` messages are waiting for somebody, they leave the room, and their queue is emptied and gets a `None`. `names()` is a sorted list of who is in the room, without repeats. And Huda may have two windows open.'),
      `from collections import deque

class Room:
    def __init__(self, most):
        self.most, self.lines = most, {}

    def join(self, name):
        self.lines[name] = deque()
        return self.lines[name]

    def tell(self, text):
        for queue in self.lines.values():
            queue.append(text)
        return []

    def names(self):
        return sorted(self.lines)`,
      { test: `room = Room(most=3)
one, two, phone = room.join("Huda"), room.join("Huda"), room.join("Ali")
assert room.names() == ["Ali", "Huda"], room.names()
for n in (1, 2, 3):
    assert room.tell(f"event {n}") == [], "three may wait"
    one.clear()
    two.clear()
assert list(phone) == ["event 1", "event 2", "event 3"]
assert room.tell("event 4") == ["Ali"], "a fourth one is too much"
assert list(phone) == [None], "an empty queue with a None: whoever writes on this line closes it"
assert list(one) == list(two) == ["event 4"], "both windows hear it, and notice nothing of Ali"
assert room.names() == ["Huda"] and room.tell("event 5") == [] and list(phone) == [None], "whoever is out hears nothing more"
two.clear()
assert room.tell("event 6") == []
two.clear()
assert room.tell("event 7") == ["Huda"] and list(one) == [None] and list(two) == ["event 7"], "only the window that is behind"
assert room.names() == ["Huda"]` },
      [B('احفظ أزواج `(name, queue)` في قائمة، لا قاموساً مفتاحه الاسم.', 'Keep pairs `(name, queue)` in a list, and not a dictionary with the name as its key.'), B('ابنِ قائمة جديدة لمن يبقى، ولا تحذف من قائمة وأنت تمر عليها.', 'Build a new list of those who stay. Do not remove from a list while you go through it.')],
      `from collections import deque

class Room:
    def __init__(self, most):
        self.most, self.lines = most, []

    def join(self, name):
        queue = deque()
        self.lines.append((name, queue))
        return queue

    def tell(self, text):
        stay, out = [], []
        for name, queue in self.lines:
            if len(queue) < self.most:
                queue.append(text)
                stay.append((name, queue))
            else:
                queue.clear()
                queue.append(None)
                out.append(name)
        self.lines = stay
        return out

    def names(self):
        return sorted({name for name, _ in self.lines})`),
    D(B('الأحداث الأقدم من أسبوع تُحذف. عاد مستمع وقال: آخر ما رأيت `seen`. اكتب `catch_up(kept, seen, most=100)`، و`kept` قائمة `(id, text)` لما بقي، مرتبة وغير فارغة. أعد ما جاء بعد `seen`. وأعد `None` إن كان على الصفحة أن تُحمّل من جديد: حُذف شيء لم يره، أو فاته أكثر من `most`، أو `seen` أكبر من آخر رقم (عاد الجدول من نسخة احتياطية).', 'Events that are older than a week are deleted. A listener comes back and says: the last one I saw was `seen`. Write `catch_up(kept, seen, most=100)`, where `kept` is a list of `(id, text)` with what is left, in order and never empty. Return what came after `seen`. Return `None` if the page has to load again: something was deleted that they had not seen, or they missed more than `most`, or `seen` is larger than the last number (the table came back from a backup).'),
      `def catch_up(kept, seen, most=100):
    return [event for event in kept if event[0] > seen]`,
      { test: `kept = [(n, f"event {n}") for n in range(41, 61)]
assert catch_up(kept, 58) == [(59, "event 59"), (60, "event 60")]
assert catch_up(kept, 60) == [], "nothing was missed, and that is not None"
assert catch_up(kept, 40) == kept, "41 is the next one, so nothing is lost"
assert catch_up(kept, 39) is None, "40 was deleted, and they never saw it"
assert catch_up(kept, 41, most=19) == kept[1:] and catch_up(kept, 41, most=18) is None
assert catch_up(kept, 61) is None, "a number that does not exist yet"` },
      [B('الحد الأدنى السليم هو `kept[0][0] - 1`: رأى كل ما حُذف.', 'The smallest good number is `kept[0][0] - 1`: they have seen all that was deleted.'), B('`[]` تعني «لا جديد»، و`None` تعني «حمّل الصفحة». لا تخلطهما.', '`[]` means “nothing new”, and `None` means “load the page”. Do not mix them up.')],
      `def catch_up(kept, seen, most=100):
    first, last = kept[0][0], kept[-1][0]
    if not first - 1 <= seen <= last:
        return None
    missed = [event for event in kept if event[0] > seen]
    return missed if len(missed) <= most else None`)
  ],
  code: [
    C(B('`live.py`: أحداث في جدول، وبث يبدأ من حيث توقفت', '`live.py`: events in a table, and a stream that begins where you stopped'), `"""live.py: events in a table, and a stream that begins where the listener stopped. Works with any number of servers on one database."""
import asyncio
import json
import sqlite3
import time
from collections.abc import AsyncIterator, Callable

from fastapi.sse import ServerSentEvent

SCHEMA = """
CREATE TABLE IF NOT EXISTS event (id INTEGER PRIMARY KEY AUTOINCREMENT, at REAL NOT NULL, shop TEXT, kind TEXT NOT NULL, data TEXT NOT NULL) STRICT;
"""
EVERY, AT_ONCE = 0.3, 200                                          # seconds between two looks, and rows in one look


def tell(db: sqlite3.Connection, kind: str, data: dict, now: float, shop: str | None = None) -> int:
    """Call it inside the transaction that makes it true: then there is no news without the change, and no change without the news."""
    return db.execute("INSERT INTO event (at, shop, kind, data) VALUES (?, ?, ?, ?)", (now, shop, kind, json.dumps(data))).lastrowid or 0


def last(db: sqlite3.Connection) -> int:
    return db.execute("SELECT coalesce(max(id), 0) FROM event").fetchone()[0]


def after(db: sqlite3.Connection, number: int, shop: str | None) -> list[sqlite3.Row]:
    """What came after this number. A shop sees its own events, and None (the desk) sees all."""
    return db.execute("SELECT * FROM event WHERE id > ? AND (? IS NULL OR shop = ?) ORDER BY id LIMIT ?", (number, shop, shop, AT_ONCE)).fetchall()


async def follow(open_db: Callable[[], sqlite3.Connection], shop: str | None, seen: int | None, until: float) -> AsyncIterator[ServerSentEvent]:
    """\`seen\` is the Last-Event-ID of the listener. The stream ends when the pass does: the listener comes back with a new one."""
    db = await asyncio.to_thread(open_db)
    try:
        newest = await asyncio.to_thread(last, db)
        number = newest if seen is None else min(seen, newest)                 # never more than there is: the table may have come back from a backup
        yield ServerSentEvent(comment="hello", retry=1000, id=str(number))     # a number from the start: if the line breaks before the first event, nothing is missed
        while time.time() < until:
            rows = await asyncio.to_thread(after, db, number, shop)
            for row in rows:
                number = row["id"]
                yield ServerSentEvent(raw_data=row["data"], event=row["kind"], id=str(number))
            if len(rows) < AT_ONCE:
                await asyncio.sleep(EVERY)
    finally:
        db.close()`, { show: 1 }),
    C(B('`listen.py`: يتابع البث من Python، ويعود بعد كل انقطاع', '`listen.py`: follows a stream from Python, and comes back after each break'), `"""listen.py: follows a live page from Python, and comes back after each break: python listen.py http://127.0.0.1:8000"""
import json
import os
import random
import sys
import time
from collections.abc import Callable, Iterable, Iterator
from dataclasses import dataclass

import requests


@dataclass(frozen=True)
class Event:
    kind: str
    data: object


class Reader:
    """Reads a stream line by line, and remembers the last number that was dealt with."""

    def __init__(self) -> None:
        self.seen, self.wait = "", 1.0

    def read(self, lines: Iterable[str]) -> Iterator[Event]:
        fields: dict[str, str] = {}
        for line in lines:
            if line == "":                                         # an empty line ends an event
                if "data" in fields:
                    yield Event(fields.get("event", "message"), json.loads(fields["data"]))
                self.seen = fields.get("id", self.seen)            # only now: whoever asks for the next one has finished with this one
                fields = {}
                continue
            name, _, value = line.partition(":")                   # nothing before the “:” is only a sign of life
            value = value.removeprefix(" ")
            if name == "retry" and value.isdigit():
                self.wait = int(value) / 1000
            elif name == "data" and "data" in fields:              # several lines of data belong together
                fields["data"] += "\\n" + value
            elif name:
                fields[name] = value


def follow(url: str, new_pass: Callable[[], str] = lambda: "") -> Iterator[Event]:
    """Never ends. After a break it comes back, a little later each time, and says where it stopped."""
    reader, token, fresh, failed = Reader(), "", False, 0
    while True:
        headers = ({"Authorization": f"Bearer {token}"} if token else {}) | ({"Last-Event-ID": reader.seen} if reader.seen else {})
        try:
            with requests.get(url, headers=headers, stream=True, timeout=(5, 40)) as answer:       # 40 s: the server says something each 15
                if answer.status_code == 401 and not fresh:
                    token, fresh = new_pass(), True                # no pass yet, or it has run out. Neither is a mistake
                    continue
                if 400 <= answer.status_code < 500 and answer.status_code != 429:
                    raise SystemExit(f"{answer.status_code}: coming back does not help")
                answer.raise_for_status()
                answer.encoding, fresh, failed = "utf-8", False, 0
                yield from reader.read(answer.iter_lines(chunk_size=1, decode_unicode=True))
        except requests.RequestException as error:
            failed += 1
            print(f"lost: {type(error).__name__}", file=sys.stderr)
        time.sleep(reader.wait * 2 ** min(failed, 5) * random.uniform(0.5, 1.5))    # so that not all of them come back at the same moment


def sign_in(home: str) -> str:
    answer = requests.post(f"{home}/sign-in", json={"email": os.environ["DESK_EMAIL"], "password": os.environ["DESK_PASSWORD"]}, timeout=10)
    answer.raise_for_status()
    return answer.json()["access"]


if __name__ == "__main__":
    home = sys.argv[1].rstrip("/")
    for event in follow(f"{home}/live", lambda: sign_in(home)):
        print(event.kind, event.data, flush=True)`, { show: 1 }),
    C(B('`room.py`: غرفة WebSocket بتذاكر وطوابير قصيرة', '`room.py`: a WebSocket room with tickets and short queues'), `"""room.py: a WebSocket room for the people who work now. It lives in the memory of one process, so start one: uvicorn room:app --port 8020 --ws-max-size 65536"""
import asyncio
import contextlib
import json
import os
import secrets
import time
from typing import Annotated, Literal

from fastapi import Body, FastAPI, Header, HTTPException, WebSocket, WebSocketDisconnect, WebSocketException
from pydantic import BaseModel, Field, ValidationError

MOST_BEHIND, TICKET = 20, 30                                       # messages that may wait for one listener, and seconds of a ticket
KEY = os.environ.get("ROOM_KEY", "")
Line = asyncio.Queue[str | None]


class Said(BaseModel):
    kind: Literal["say", "typing"]
    text: str = Field("", max_length=500)


class Room:
    def __init__(self) -> None:
        self.lines: dict[Line, str] = {}

    def give(self, queue: Line, message: dict) -> bool:
        """Never waits. Whoever is too far behind has to leave, and nobody else notices."""
        try:
            queue.put_nowait(json.dumps(message, ensure_ascii=False))
            return True
        except asyncio.QueueFull:
            while not queue.empty():
                queue.get_nowait()
            queue.put_nowait(None)
            return False

    def tell(self, message: dict) -> None:
        gone = [queue for queue in self.lines if not self.give(queue, message)]
        for queue in gone:
            del self.lines[queue]
        if gone:
            self.who_is_here()

    def who_is_here(self) -> None:
        """The whole list each time. Nobody has to add and take away, and nobody gets it wrong."""
        self.tell({"kind": "here", "names": sorted(set(self.lines.values()))})


app, room, tickets = FastAPI(), Room(), dict[str, tuple[str, float]]()


@app.post("/tickets", status_code=201)
async def ticket(name: Annotated[str, Body(embed=True, min_length=2, max_length=30)], x_room_key: Annotated[str, Header()] = "") -> dict:
    """A browser cannot send a header with a WebSocket. So it asks here first, and gets a word that opens the room once."""
    if not KEY or not secrets.compare_digest(x_room_key.encode(), KEY.encode()):
        raise HTTPException(401, "who are you?")
    for old in [word for word, (_, until) in tickets.items() if until < time.monotonic()]:
        del tickets[old]
    word = secrets.token_urlsafe(16)
    tickets[word] = (name, time.monotonic() + TICKET)
    return {"ticket": word}


async def write(line: WebSocket, queue: Line) -> None:
    """Only this one writes to the line."""
    while (text := await queue.get()) is not None:
        await line.send_text(text)
    await line.close(1013, "too far behind: come back")


@app.websocket("/room")
async def enter(line: WebSocket, ticket: str = "") -> None:
    name, until = tickets.pop(ticket, ("", 0.0))
    if until < time.monotonic():
        raise WebSocketException(1008, "who are you?")             # before accept, so there is no line and no room
    await line.accept()
    queue = Line(MOST_BEHIND)
    room.lines[queue] = name
    room.who_is_here()
    writer = asyncio.create_task(write(line, queue))
    try:
        while True:
            try:
                said = Said.model_validate_json(await line.receive_text())
            except ValidationError as error:
                room.give(queue, {"kind": "error", "text": error.errors()[0]["msg"]})
                continue
            room.tell({"kind": said.kind, "name": name, "text": said.text})
    except WebSocketDisconnect:
        pass                                                       # each of them ends like this, and it is no error
    finally:
        writer.cancel()
        with contextlib.suppress(asyncio.CancelledError, WebSocketDisconnect):
            await writer
        if room.lines.pop(queue, None):
            room.who_is_here()`, { show: 1 }),
    C(B('`try_live.py`: صفحة تعرف وحدها، في نافذتين', '`try_live.py`: a page that knows by itself, in two windows'), `"""try_live.py: a page that knows by itself: uvicorn try_live:app --port 8030 --timeout-graceful-shutdown 1        Open http://127.0.0.1:8030 in two windows."""
import time
from collections.abc import AsyncIterator
from typing import Annotated

from fastapi import FastAPI, Header
from fastapi.responses import HTMLResponse
from fastapi.sse import EventSourceResponse, ServerSentEvent

import live
from database import connect, transaction

FILE = "try_live.sqlite"
PAGE = """<!doctype html><meta charset="utf-8"><title>Live</title>
<button onclick="fetch('/parcels/7/delivered', {method: 'POST'})">parcel 7: delivered</button>
<p id="line">…</p><ul id="news"></ul>
<script>
  const live = new EventSource("/live"), line = document.getElementById("line");
  live.onopen = () => line.textContent = "I am listening";
  live.onerror = () => line.textContent = "lost. I come back by myself";
  live.addEventListener("parcel", (event) => {
    const item = document.createElement("li");
    item.textContent = event.lastEventId + ": " + event.data;      // textContent, and never innerHTML
    document.getElementById("news").prepend(item);
  });
</script>"""

app = FastAPI()
first = connect(FILE)                                              # stays open, as in app.py on day 6
first.executescript(live.SCHEMA)


@app.get("/", response_class=HTMLResponse)
def page() -> str:
    return PAGE


@app.post("/parcels/{number}/{state}")
def move(number: int, state: str) -> dict:
    db = connect(FILE)
    try:
        with transaction(db):                                      # in real life the parcel changes here, too
            return {"event": live.tell(db, "parcel", {"id": number, "state": state}, time.time())}
    finally:
        db.close()


@app.get("/live", response_class=EventSourceResponse)
async def follow(last_event_id: Annotated[int | None, Header()] = None) -> AsyncIterator[ServerSentEvent]:
    async for event in live.follow(lambda: connect(FILE), None, last_event_id, time.time() + 3600):
        yield event`, { show: 1 })
  ],
  words: [
    W('polling', 'أن تسأل الصفحة كل بضع ثوانٍ: هل من جديد؟', 'when a page asks every few seconds whether there is something new', 'For ten screens, polling is enough.'),
    W('server-sent events', 'جواب HTTP لا ينتهي، يرسل فيه الخادم خبراً بعد خبر', 'an HTTP answer that does not end, in which the server sends one piece of news after the other', 'The board listens to server-sent events.'),
    W('WebSocket', 'خط مفتوح يتكلم فيه الطرفان متى شاءا', 'an open line on which both sides can speak at any time', 'The chat uses a WebSocket.'),
    W('connection manager', 'كائن يعرف من على الخط الآن', 'an object that knows who is on the line now', 'The connection manager forgets whoever has left.'),
    W('broadcast', 'إرسال خبر واحد إلى كل من يسمع', 'to send one piece of news to everybody who listens', 'We broadcast the new state to all screens.'),
    W('pub/sub', 'خدمة تدفع الخبر إلى كل من اشترك فوراً، ولا تتذكره', 'a service that pushes news at once to all who have subscribed, and does not remember it', 'With pub/sub, each server knows that there is something new.')
  ],
  read: [
    R('FastAPI: Server-Sent Events', 'https://fastapi.tiangolo.com/tutorial/server-sent-events/', 'اقرأ «Resuming with Last-Event-ID»: الفكرة نفسها في عشرة أسطر.', 'Read “Resuming with Last-Event-ID”: the same idea in ten lines.'),
    R('FastAPI: WebSockets', 'https://fastapi.tiangolo.com/advanced/websockets/', 'في المثال الأخير `ConnectionManager` من كل الدروس. ابحث فيه عن الحلقة التي تنتظر الأبطأ.', 'The last example has the `ConnectionManager` of every tutorial. Find the loop in it that waits for the slowest one.')
  ],
  challenge: B('في `room.py` أضف حداً: خمس رسائل في عشر ثوانٍ لكل خط. من زاد يسمع خطأ، ويبقى خطه مفتوحاً. اكتب له اختباراً بساعة من عندك. وفكّر: لماذا لا يكفي أن يكون هذا الحد في الصفحة؟',
    'In `room.py`, add a limit: five messages in ten seconds for each line. Whoever sends more hears an error, and keeps the line. Write a test for it with a clock of your own. And think: why is it not enough to have this limit in the page?'),
  quiz: [
    Q(B('عشرة أشخاص ينظرون إلى رقم يتغير كل ساعة. ماذا تبني؟', 'Ten people look at a number that changes each hour. What do you build?'), [B('صفحة تسأل كل دقيقة', 'A page that asks once a minute'), B('WebSocket وغرفة للعشرة', 'A WebSocket with a room for the ten'), B('بثاً مع جدول أحداث', 'A stream with a table of events'), B('Redis تدفع الرقم للجميع', 'Redis, which pushes the number to all')], B('عشرة طلبات في الدقيقة لا يشعر بها أحد، وفيها سطر واحد قد ينكسر. الأدوات الأخرى تحل مشكلة ليست عندك.', 'Nobody notices ten requests a minute, and there is only one line that can break. The other tools solve a problem that you do not have.')),
    Q(B('لوحة تعرض ما يحدث للطرود، ولا ترسل شيئاً. ماذا تختار، ولماذا؟', 'A board shows what happens to the parcels, and sends nothing. What do you choose, and why?'), [B('SSE: المتصفح يعود وحده', 'SSE: the browser comes back by itself'), B('WebSocket: هو الأحدث من الاثنين', 'WebSocket: it is the newer one of the two'), B('WebSocket: هو آمن من دون HTTPS', 'WebSocket: it is safe without HTTPS'), B('SSE: لا تحتاج إلى خادم', 'SSE: it does not need a server at all')], B('الخادم وحده يتكلم، فخذ الطريق الأبسط: جواب HTTP، وعودة تلقائية، ورقم يقول ما فات.', 'Only the server speaks, so take the simpler way: an HTTP answer, a browser that comes back, and a number that says what was missed.')),
    Q(B('انقطع هاتف دقيقة، ثم عاد المتصفح وحده. كيف يعرف الخادم ما فاته؟', 'A phone was cut off for a minute, and then the browser came back by itself. How does the server know what it has missed?'), [B('من آخر `id` يرسله المتصفح', 'From the last `id`, which the browser sends'), B('من وقت الانقطاع في السجل', 'From the time of the break, in the log'), B('من عنوان الهاتف على الشبكة', 'From the address of the phone on the network'), B('لا يعرف، فيرسل كل شيء من جديد', 'It does not know, and sends everything again')], B('المتصفح يحفظ آخر رقم ويرسله في `Last-Event-ID`. والخادم يقرأ من الجدول ما بعده، ولا يحفظ شيئاً عن هذا الهاتف.', 'The browser keeps the last number, and sends it in `Last-Event-ID`. The server reads from the table what came after it, and keeps nothing about this phone.')),
    Q(B('أين تفحص من الذي يفتح WebSocket؟', 'Where do you check who opens a WebSocket?'), [B('قبل `accept()`', 'Before `accept()`'), B('بعد `accept()` مباشرة', 'Right after `accept()`'), B('مع أول رسالة منه', 'With its first message'), B('عند إغلاق الخط', 'When the line closes')], B('قبلها لا يوجد خط. وبعدها هو في الغرفة، ومن يبقى صامتاً لا تصل منه رسالة تفحصها.', 'Before it there is no line. After it they are in the room, and if they stay silent, no message comes that you could check.')),
    Q(B('الغرفة في الذاكرة، وشغّلتم uvicorn بـ`--workers 4`. ماذا يسمع كل مستخدم؟', 'The room is in memory, and you start uvicorn with `--workers 4`. What does each user hear?'), [B('أخبار من هم عند العامل نفسه', 'The news of those at the same worker'), B('كل الأخبار، وأسرع أربع مرات', 'All of the news, and four times as fast'), B('كل خبر أربع مرات متتالية', 'Each piece of news four times in a row'), B('لا شيء، فالعمال يمنعون WebSocket', 'Nothing, as workers forbid a WebSocket')], B('أربع عمليات، وأربع ذاكرات لا ترى بعضها. ضع الخبر في جدول يراه الجميع، أو شغّل عملية واحدة للغرفة كما في `room.py`.', 'Four processes have four memories, and none sees the others. Put the news into a table that all can see, or start one process for the room, as with `room.py`.')),
    Q(B('هاتف في نفق بين خمسين مستمعاً. ماذا يحدث؟\n\n```python\nfor line in lines:\n    await line.send_text(text)\n```', 'One of fifty listeners is a phone in a tunnel. What happens?\n\n```python\nfor line in lines:\n    await line.send_text(text)\n```'), [B('من بعده في القائمة ينتظرونه', 'Those behind it in the list wait for it'), B('يتأخر هو وحده عن الباقين', 'Only the phone is late, and nobody else'), B('ترفع `send_text` خطأ في الحال', '`send_text` raises an error at once'), B('تتركه الحلقة وتعود إليه لاحقاً', 'The loop leaves it, and comes back later')], B('`await` هنا تعني: انتظر حتى يأخذ الرسالة. طابور لكل خط مع `put_nowait`، ولا ينتظر أحد أحداً.', 'Here `await` means: wait until it has taken the message. With a queue for each line and a `put_nowait`, nobody waits for anybody.')),
    T(B('ما اسم الترويسة التي يقول بها المتصفح أين توقف البث؟', 'What is the name of the header by which a browser says where the stream stopped?'), ['Last-Event-ID', 'last-event-id', 'Last-Event-Id'], B('يرسلها وحده بعد كل انقطاع، إن أرسلت أنت `id` مع كل حدث. وبرنامج مثل `listen.py` يكتبها بنفسه.', 'It sends this by itself after each break, if you send an `id` with each event. A program such as `listen.py` writes it itself.')),
    T(B('300 شاشة، وكل واحدة تسأل كل 5 ثوانٍ. كم طلباً في الثانية؟', '300 screens, and each of them asks every 5 seconds. How many requests a second is that?'), ['60'], B('ستون سؤالاً في الثانية، وأكثر الأجوبة «لا جديد». لهذا اجعل السؤال رخيصاً: `?after=…` مع فهرس.', 'Sixty questions a second, and most of the answers are “nothing new”. So make the question cheap: `?after=…` with an index.'), null, 'print(300 // 5)'),
    O(B('انقطع بث SSE. رتّب ما يحدث حتى يعود كل شيء.', 'An SSE stream has broken. Put what happens in order, until all is well again.'), [B('يلاحظ المتصفح أن الخط انقطع', 'The browser notices that the line is gone'), B('ينتظر بقدر `retry`', 'It waits as long as `retry` says'), B('يطلب `/live` ثانية ومعه آخر رقم', 'It asks for `/live` again, with the last number'), B('يقرأ الخادم ما جاء بعد الرقم', 'The server reads what came after that number'), B('يكمل بما يحدث الآن', 'It goes on with what happens now')], B('لا سطر من هذا في صفحتك. وعليك أنت شيئان في الخادم: `id` مع كل حدث، وجدول يتذكر.', 'None of this is a line in your page. Your part is on the server: an `id` with each event, and a table that remembers.'))
  ]
};
