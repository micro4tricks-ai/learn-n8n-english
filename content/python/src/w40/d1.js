// Python week 40, day 1 — what goes over the wire: one message that brings all it needs, an MCP server by hand, two kinds of no, one line for each message, and clients that are older than the server.
// Checked 2027-01-01 with Python 3.14.10 and mcp 2.4.1: the official client talks to the server of this day over stdio, and 9 of 11 messages get the same kind of answer from it and from the library (the other two are in lesson 2). The specification of 2026-07-28 was read on that day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ما يمر في السلك', 'What goes over the wire'),
  goal: B('ترى ما يرسله عميل MCP حقاً، وتكتب خادماً كاملاً بلا مكتبة، يتكلم معه العميل الرسمي. ثم تعرف متى يقرأ النموذج خطأك ومتى لا يراه أبداً، ولماذا يقطع `print` واحد الاتصال، وماذا تفعل مع عملاء أقدم من خادمك.',
        'You see what an MCP client really sends, and write a whole server without a library, which the official client can talk to. Then you know when the model reads your error and when it never gets to see it, why one `print` cuts the line, and what to do with clients that are older than your server.'),
  learn: [
    L(B('رسالة واحدة، ولا أحد يتذكر', 'One message, and nobody remembers'),
      B('في الأسبوع 23 كتبت خادم MCP بمكتبة، في عشرين سطراً. عمل، ولم تر ما يجري. والآن يستعمله ثلاثة: كلود على مكتب هدى، ووكيل في n8n، ومحرر الكود عند سارة. وفي يوم مزدحم تشغّل نسختين من الخادم، فيقول نصف الطلبات: «لم تسلّم عليّ بعد». فلننظر إلى ما يمر في السلك.\n\nكل رسالة كائن JSON فيه ثلاثة أشياء: `method` (ماذا تريد)، و`params` (بماذا)، و`id` (رقم يعود مع الجواب). اسم هذا الشكل JSON-RPC 2.0، وهو أقدم من MCP بكثير.\n\n**حتى نهاية 2025 بدأ الحديث بمصافحة** (handshake): يرسل العميل `initialize`، ويقول الخادم ما عنده، ويتذكر كلاهما ذلك. وهذا التذكر هو المشكلة: النسخة الثانية من الخادم لم تر المصافحة. ومن أعاد تشغيل خادمه نسي الجميع.\n\n**منذ الإصدار 2026-07-28 صار البروتوكول بلا ذاكرة** (stateless). لا مصافحة ولا جلسة. تحمل كل رسالة معها ما يلزم لفهمها، في `_meta`:\n\n| المفتاح | ما فيه |\n|---|---|\n| `io.modelcontextprotocol/protocolVersion` | بأي إصدار أتكلم |\n| `io.modelcontextprotocol/clientCapabilities` | ماذا أستطيع أنا، مثل أن أسأل إنساناً |\n| `io.modelcontextprotocol/clientInfo` | من أنا. يكتبه العميل عن نفسه، فلا تثق به |\n\nفكّر في ظرف بريد: كل ظرف عليه العنوان كاملاً، ولا يقول أحد «مثل الأمس». تكبر الرسالة قليلاً (في المثال من 120 بايت إلى 238)، ومقابل ذلك تستطيع أي نسخة أن تجيب، في أي لحظة، بعد أي إعادة تشغيل.\n\n**والقاعدة التي تخرج من ذلك لبقية الأسبوع:** لا يعرف خادمك إلا شيئين: ما في هذه الرسالة، وما في قاعدة بياناتك.',
        'In week 23 you wrote an MCP server with a library, in twenty lines. It worked, and you did not see what was going on. Now three of them use it: Claude on Huda\'s desk, an agent in n8n, and the code editor of Sara. On a busy day you start two copies of the server, and every second request says: “You have not greeted me yet.” So let us look at what goes over the wire.\n\nEach message is a JSON object with three things in it: `method` (what you want), `params` (with what), and `id` (a number that comes back with the answer). The name of this shape is JSON-RPC 2.0, and it is much older than MCP.\n\n**Until the end of 2025 a talk began with a handshake**: the client sends `initialize`, the server says what it has, and both of them remember it. This remembering is the problem: the second copy of the server has never seen the handshake. And whoever starts the server anew has forgotten everybody.\n\n**Since the version of 2026-07-28 the protocol is stateless.** There is no handshake and no session. Each message brings what is needed to understand it, in `_meta`:\n\n| The key | What is in it |\n|---|---|\n| `io.modelcontextprotocol/protocolVersion` | which version I speak |\n| `io.modelcontextprotocol/clientCapabilities` | what I can do, such as asking a person |\n| `io.modelcontextprotocol/clientInfo` | who I am. The client writes this about itself, so do not trust it |\n\nThink of an envelope: each one has the whole address on it, and nobody writes “same as yesterday”. The message grows a little (in the example from 120 bytes to 238), and for this any copy can answer it, at any moment, after any new start.\n\n**And the rule that follows from it, for the rest of this week:** your server knows only two things: what is in this message, and what is in your database.'),
      `import json

KEY = "io.modelcontextprotocol/"
ORDERS = {"A-1042": "shipped"}


class Old:
    """The way of 2025: first a greeting, and the server remembers who has greeted."""
    def __init__(self):
        self.greeted = False

    def handle(self, message):
        if message["method"] == "initialize":
            self.greeted = True
            return {"result": "hello"}
        if not self.greeted:
            return {"error": "you have not greeted me yet"}
        return {"result": ORDERS[message["params"]["arguments"]["number"]]}


class New:
    """The way of 2026-07-28: each message brings all that is needed."""
    def handle(self, message):
        meta = message["params"]["_meta"]
        if meta[KEY + "protocolVersion"] != "2026-07-28":
            return {"error": "I only speak 2026-07-28"}
        return {"result": ORDERS[message["params"]["arguments"]["number"]]}


def call(new):
    params = {"name": "find_order", "arguments": {"number": "A-1042"}}
    if new:
        params["_meta"] = {KEY + "protocolVersion": "2026-07-28", KEY + "clientCapabilities": {}}
    return {"jsonrpc": "2.0", "id": 7, "method": "tools/call", "params": params}


print("one copy of the server")
old = Old()
old.handle({"method": "initialize"})
print("  old:", old.handle(call(new=False)))
print("  new:", New().handle(call(new=True)))

print("two copies, and the messages take turns")
copies = [Old(), Old()]
copies[0].handle({"method": "initialize"})
print("  old:", [copies[n % 2].handle(call(new=False)) for n in range(1, 4)])
copies = [New(), New()]
print("  new:", [copies[n % 2].handle(call(new=True)) for n in range(1, 4)])

print("the price:", len(json.dumps(call(new=False))), "bytes became", len(json.dumps(call(new=True))))`,
      B('وضعت في الخادم قاموساً `seen = {}` لما طلبه كل عميل. عمل شهراً. ثم شغّلت نسخة ثانية، فصار العميل الواحد يرى طلبه مرة، ولا يراه مرة. لم يكن هناك خطأ في أي سطر، بل في مكان الذاكرة.', 'You put a dictionary into the server, `seen = {}`, for what each client had asked. It worked for a month. Then you started a second copy, and the same client saw its order once, and the next time not. There was no mistake in any line. The memory was in the wrong place.'), { run: 1 }),
    L(B('خادم باليد', 'A server by hand'),
      B('ثلاث طرق تكفي لخادم كامل:\n\n| `method` | السؤال | الجواب |\n|---|---|---|\n| `server/discover` | من أنت، وبأي إصدار تتكلم؟ | الإصدارات، وما عندك، وتعليمات للنموذج |\n| `tools/list` | ما أدواتك؟ | الأسماء والأوصاف وشكل المعطيات |\n| `tools/call` | نفّذ هذه | نص للنموذج، و`isError` |\n\nفي المثال خادم من أربعين سطراً يجيب عن الثلاث، ويرد على كل رسالة فاسدة بدل أن يسقط. اقرأ `handle` أولاً: سطر يدخل، وسطر يخرج، أو لا شيء. والرسالة التي ليس فيها `id` إشعار (notification): لا ينتظر أحد جواباً عنها، فلا ترسل شيئاً.\n\nوفي «الكود» تحت الدروس النسخة الكاملة، `wire.py`. فيها أربعة أشياء زائدة عن المثال:\n\n- **تفحص المعطيات** قبل أن تصل إلى دالتك، وتقول كل ما هو خطأ دفعة واحدة.\n- **لا تكشف أخطاءها**: يذهب الخطأ كاملاً إلى سجلك، ولا يرى العميل اسم أي جدول.\n- **القائمة بالترتيب نفسه دائماً.** يحفظ مزود النموذج ما لم يتغير من أول الطلب، وأوصاف الأدوات في أوله. قائمة يتغير ترتيبها تُدفع كاملة في كل مرة.\n- **`ttlMs`**: كم ميلي ثانية يحق للعميل أن يحفظ الجواب قبل أن يسأل من جديد.\n\nهل هو خادم حقيقي؟ جرّبناه مع عميل المكتبة الرسمية (`try_it.py`)، فقرأ الأدوات واستدعاها. ثم أرسلنا 11 رسالة إليه وإلى خادم من المكتبة، منها الفاسدة. في 9 منها كان الجواب من النوع نفسه. والباقي: كتبنا نحن تعليمات ولم تكتبها المكتبة، وعن أداة لا وجود لها نرد بالخطأ `-32602` كما تقول المواصفة، وتعطي المكتبة (2.4.1) نتيجة فيها `isError`.\n\n**وهل تستعمله في العمل؟** لا. للعمل مكتبة يصونها غيرك. لكن يوم يقول عميل «لا أرى أدواتك»، تعرف الآن أي سطر تنظر إليه.',
        'Three methods are enough for a whole server:\n\n| `method` | The question | The answer |\n|---|---|---|\n| `server/discover` | Who are you, and which versions do you speak? | the versions, what you have, and a few words for the model |\n| `tools/list` | What tools do you have? | the names, the descriptions, and the shape of the arguments |\n| `tools/call` | Do this one | a text for the model, and `isError` |\n\nThe example is a server of forty lines that answers all three, and that replies to each broken message where it might fall over. Read `handle` first: a line goes in, and a line comes out, or nothing. A message without an `id` is a notification: nobody waits for an answer, so you send none.\n\nBelow the lessons, under “code”, is the whole version, `wire.py`. It has four things that the example does not have:\n\n- **It checks the arguments** before they get to your function, and says all that is wrong at once.\n- **It does not show its own faults**: the whole error goes to your log, and the client never sees the name of a table.\n- **The list always has the same order.** The provider of the model keeps what has not changed since the beginning of a request, and the descriptions of the tools stand at its beginning. A list that changes its order is paid for in full each time.\n- **`ttlMs`**: for how many milliseconds the client may keep the answer before it asks again.\n\nIs this a real server? We tried it with the client of the official library (`try_it.py`), which read the tools and called them. Then we sent 11 messages to it and to a server made with the library, broken ones too. To 9 of them the answer was of the same kind. The other two: we have a few words for the model, and the library had none. And for a tool that does not exist we answer with the error `-32602`, as the specification says, while the library (2.4.1) gives a result with `isError`.\n\n**And do you use it at work?** No. For work there is a library that others look after. But on the day on which a client says “I cannot see your tools”, you now know which line to look at.'),
      `import json

VERSION, KEY = "2026-07-28", "io.modelcontextprotocol/"
ORDERS = {"A-1042": {"status": "shipped", "total_sar": 230}}


class Refused(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def find_order(number):
    if number not in ORDERS:
        raise LookupError(f"there is no order {number!r}. The numbers look like A-1042")
    return ORDERS[number]


def answer(method, params):
    version = params.get("_meta", {}).get(KEY + "protocolVersion")
    if version is None:
        raise Refused(-32602, "each request needs _meta")
    if version != VERSION:
        raise Refused(-32022, "Unsupported protocol version")
    if method == "server/discover":
        return {"supportedVersions": [VERSION], "capabilities": {"tools": {}}}
    if method == "tools/list":
        return {"tools": [{"name": "find_order", "inputSchema": {"type": "object", "properties": {"number": {"type": "string"}}, "required": ["number"]}}]}
    if method == "tools/call":
        if params["name"] != "find_order":
            raise Refused(-32602, f"Unknown tool: {params['name']}")
        try:
            return {"content": [{"type": "text", "text": json.dumps(find_order(**params["arguments"]))}], "isError": False}
        except LookupError as error:                        # the model can repair this one
            return {"content": [{"type": "text", "text": error.args[0]}], "isError": True}
    raise Refused(-32601, f"there is no method {method}")


def handle(line):
    number = None
    try:
        message = json.loads(line)
        if "id" not in message:
            return None                                     # a notification gets no answer
        number = message["id"]
        rest = {"result": {"resultType": "complete", **answer(message["method"], message.get("params", {}))}}
    except ValueError:
        rest = {"error": {"code": -32700, "message": "this is no JSON"}}
    except Refused as no:
        rest = {"error": {"code": no.code, "message": str(no)}}
    return json.dumps({"jsonrpc": "2.0", "id": number, **rest})


def line(method, version=VERSION, **params):
    return json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": {"_meta": {KEY + "protocolVersion": version}, **params}})


for text in (
    line("server/discover"),
    line("tools/call", name="find_order", arguments={"number": "A-1042"}),
    line("tools/call", name="find_order", arguments={"number": "1042"}),
    line("tools/call", name="delete_order", arguments={}),
    line("tools/fly"),
    line("tools/list", version="2030-01-01"),
    '{"jsonrpc": "2.0", "method": "notifications/cancelled"}',
    '{"jsonrpc": "2.0", "id": 1, "meth',
):
    said = handle(text)
    if said is None:
        print("(no answer)")
        continue
    said = json.loads(said)
    if "error" in said:
        print("ERROR", said["error"]["code"], said["error"]["message"])
    else:
        print("ok   ", json.dumps({k: v for k, v in said["result"].items() if k != "resultType"}))`,
      B('رد الخادم على رسالة فاسدة بأن سقط: `KeyError: \'method\'`. رسالة واحدة من أداة فحص في الشبكة، وتوقف الخادم عند الثلاثة حتى الصباح. ما يأتي من الخارج يُجاب عنه دائماً، ولو بكلمة «لم أفهم».', 'The server answered a broken message by falling over: `KeyError: \'method\'`. It was one message of a scanner in the network, and the server was down for all three of them until the morning. What comes from outside always gets an answer, even if it is “I did not understand”.'), { run: 1 }),
    L(B('نوعان من «لا»', 'Two kinds of no'),
      B('طلب النموذج الطلبية `1042` بدل `A-1042`. كيف يقول الخادم لا؟ هناك طريقان، ولكل منهما قارئ آخر:\n\n- **خطأ في البروتوكول**: `error` ومعه رقم. يقرؤه **البرنامج** الذي على الطرف الآخر. معناه: الرسالة نفسها فاسدة.\n- **نتيجة فيها `isError: true`**: نص يقرؤه **النموذج**. معناه: فهمت الرسالة، ولم يكن العمل ممكناً، وهذا هو السبب.\n\nفي المثال الخادمان يعرفان الشيء نفسه ويكتبان الجملة نفسها. الأول يضعها في `error`، فلا يراها النموذج أبداً، ويقرأ العميل «حدث خطأ، اتصل بنا». والثاني يضعها في النتيجة، فيصلح النموذج الرقم في الخطوة التالية.\n\n**السؤال الذي يقرر: لو عرف النموذج المزيد، هل كان ينجح؟** نعم: نتيجة فيها `isError`. لا: خطأ في البروتوكول، لأن إنساناً يجب أن يصلح برنامجاً.\n\n| ما حدث | الجواب |\n|---|---|\n| ليس JSON | `-32700` |\n| ليس طلب JSON-RPC | `-32600` |\n| لا توجد طريقة بهذا الاسم | `-32601` |\n| تنقص `_meta`، أو الأداة غير معروفة | `-32602` |\n| لا أتكلم هذا الإصدار | `-32022`، ومعه ما أتكلمه |\n| انكسر شيء عندنا خارج الأداة | `-32603`، بلا تفاصيل |\n| معطى ناقص أو خارج القائمة | `isError`، وما هو الصحيح |\n| لا توجد طلبية بهذا الرقم | `isError`، وكيف يبدو الرقم |\n| المخزن لا يجيب الآن | `isError`، و«لا تحاول الآن» |\n\nانظر إلى السطر الأخير. لا يستطيع النموذج أن يصلح شيئاً، لكن عليه أن **يعرف ذلك**، وإلا كرر الطلب عشرين مرة، أو اخترع جواباً.',
        'The model asked for the order `1042` in place of `A-1042`. How does the server say no? There are two ways, and each has another reader:\n\n- **A protocol error**: `error`, with a number. It is read by the **program** on the other side. It means: the message itself is broken.\n- **A result with `isError: true`**: a text that the **model** reads. It means: I understood the message, the work was not possible, and this is why.\n\nIn the example both servers know the same thing and write the same sentence. The first one puts it into `error`, so the model never gets to see it, and the customer reads “something went wrong, please call us”. The second one puts it into the result, and in the next step the model repairs the number.\n\n**The question that decides: if the model knew more, could it succeed?** Yes: a result with `isError`. No: a protocol error, as a person has to repair a program.\n\n| What happened | The answer |\n|---|---|\n| it is no JSON | `-32700` |\n| it is no JSON-RPC request | `-32600` |\n| there is no method of this name | `-32601` |\n| `_meta` is missing, or the tool is unknown | `-32602` |\n| I do not speak this version | `-32022`, with those that I speak |\n| something broke here, outside of the tool | `-32603`, without details |\n| an argument is missing, or is not in the list | `isError`, and what would be right |\n| there is no order with this number | `isError`, and what a number looks like |\n| the warehouse does not answer now | `isError`, and “do not try again now” |\n\nLook at the last line. The model cannot repair anything, but it has to **know** this. If not, it repeats the call twenty times, or it makes up an answer.'),
      `import json

ORDERS = {"A-1042": "shipped"}
TEACH = "there is no order '1042'. The numbers look like A-1042"


def refuses(number):
    """Each fault is a fault of the message."""
    return {"result": ORDERS[number]} if number in ORDERS else {"error": {"code": -32602, "message": TEACH}}


def explains(number):
    """The message was fine. The work was not possible, and here is why."""
    return {"result": ORDERS[number], "isError": False} if number in ORDERS else {"result": TEACH, "isError": True}


def model(seen):
    """Played: it writes the number as the customer did. If it reads what the numbers look like, it repairs it."""
    return "A-1042" if any("look like A-1042" in text for text in seen) else "1042"


def assistant(server):
    seen = []
    for step in (1, 2, 3):
        asked = model(seen)
        said = server(asked)
        print(f"  {step}. find_order({asked!r}) -> {json.dumps(said)}")
        if "error" in said:                                 # for the program, not for the model
            return "Sorry, something went wrong. Please call us."
        if not said["isError"]:
            return f"Your order is {said['result']}."
        seen.append(said["result"])


for server in (refuses, explains):
    print(server.__name__)
    print("  the customer reads:", assistant(server))`,
      B('أعاد الخادم `"content": "لا توجد طلبية"`، ونسي `isError`. فقرأ النموذج ذلك كأنه نجاح، وكتب للعميلة: «بحثت عن طلبك، وكل شيء على ما يرام». الفشل الذي لا يقول إنه فشل أسوأ من الاثنين.', 'The server gave back “there is no such order”, and forgot `isError`. The model took it for a success, and wrote to the customer: “I have looked up your order, and all is well.” A failure that does not say that it is one is worse than both kinds.'), { run: 1 }),
    L(B('سطر لكل رسالة', 'One line for each message'),
      B('كيف تصل الرسالة؟ هناك طريقان، والرسائل فيهما هي نفسها:\n\n- **stdio**: يشغّل العميل برنامجك على الحاسوب نفسه، ويكتب في `stdin`، ويقرأ من `stdout`. لا عنوان ولا مفتاح: من يستطيع تشغيل البرنامج يستطيع كل شيء.\n- **HTTP**: للخادم عنوان، وكل رسالة طلب `POST` مستقل. هذا هو اليوم 5.\n\nفي stdio **نهاية السطر هي نهاية الرسالة**. ولا شيء غير ذلك يفصل بين رسالتين. ومن هنا تأتي أربعة أخطاء رأيناها كلها، ثلاثة منها في المثال:\n\n1. **`print` في الخادم.** كتب أحدهم «أحمّل 1,204 طلبيات…» ليرى أنه يعمل. قرأ العميل هذا السطر رسالةً، وقطع الاتصال. اكتب في `stderr`، بـ `logging`.\n2. **JSON جميل على عدة أسطر.** `indent=2` للناس، لا للسلك. أما سطر جديد **داخل** نص فيحوّله `json.dumps` إلى `\\n`، فلا مشكلة.\n3. **أبجدية Windows.** يفتح بايثون `stdin` على Windows بأبجدية النظام ما لم تقل غير ذلك. فيصل «أين طلبي؟» حروفاً غريبة، ولا يشتكي أحد، لأن كل رسائل الاختبار كانت بالإنجليزية. سطران في `serve` يحلان ذلك.\n4. **بلا `flush`.** يبقى جوابك في الذاكرة المؤقتة، وينتظر العميل، وينتظر خادمك. لا خطأ ولا سجل، فقط صمت.\n\n**ومتى ينتهي الخادم؟** حين يغلق العميل `stdin`. تنتهي الحلقة `for line in sys.stdin`، وينتهي البرنامج. لا تضع بعدها `while True`، وإلا بقيت على حاسوب هدى عشرون نسخة من الأسبوع الماضي.\n\nولا تعدّ البرنامج الجاري محادثة: يرسل العميل الواحد على السلك نفسه طلبات من محادثات كثيرة، متداخلة. ما يجمعها رقم ترسله أنت (اليوم 3).',
        'How does a message get there? There are two ways, and the messages are the same in both:\n\n- **stdio**: the client starts your program on the same computer, writes to `stdin`, and reads from `stdout`. There is no address and no key: whoever can start the program can do anything.\n- **HTTP**: the server has an address, and each message is a `POST` of its own. This is day 5.\n\nIn stdio **the end of the line is the end of the message**. Nothing else divides one from the next. Four mistakes come from this. We have seen all of them, and three are in the example:\n\n1. **A `print` in the server.** Somebody wrote “loading 1,204 orders …” to see that it works. The client read this line as a message, and hung up. Write to `stderr`, with `logging`.\n2. **Pretty JSON on several lines.** `indent=2` is for people, and not for the wire. But a new line **inside** a text is turned into `\\n` by `json.dumps`, so it does no harm.\n3. **The alphabet of Windows.** On Windows, Python opens `stdin` with the alphabet of the system if you do not say otherwise. So an Arabic question arrives as strange letters, and nobody complains, as all the test messages were in English. Two lines in `serve` take care of this.\n4. **No `flush`.** Your answer stays in the buffer, the client waits, and your server waits. There is no error and no log, only silence.\n\n**And when does the server end?** When the client closes `stdin`. The loop `for line in sys.stdin` ends, and so does the program. Do not put a `while True` after it, or there will be twenty copies of last week on Huda\'s computer.\n\nAnd do not take the running program for a conversation: one client sends requests of many conversations over the same wire, mixed with each other. What holds them together is a number that you hand out (day 3).'),
      `import io
import json
import sys


def server(stdin, stdout, noisy=False):
    """Reads one message from each line, and writes one answer on each line."""
    if noisy:
        print("loading 1,204 orders ...", file=stdout)      # somebody wanted to see that it works
    for line in stdin:
        message = json.loads(line)
        print(json.dumps({"id": message["id"], "result": message["params"]}), file=stdout)


def client(written):
    for line in written.splitlines():
        try:
            print("  got", json.loads(line))
        except ValueError:
            print("  BROKEN:", repr(line))
            return


ask = [{"id": 1, "params": "where is A-1042?"}, {"id": 2, "params": "two\\nlines"}]

print("1. one message on each line")
out = io.StringIO()
server(io.StringIO("".join(json.dumps(m) + "\\n" for m in ask)), out)
client(out.getvalue())

print("2. a print() in the wrong place")
out = io.StringIO()
server(io.StringIO(json.dumps(ask[0]) + "\\n"), out, noisy=True)
client(out.getvalue())

print("3. json.dumps with indent, so that people can read it")
client(json.dumps({"id": 1, "result": "shipped"}, indent=2))

print("4. Arabic, and a Windows computer that was not told UTF-8")
sent = json.dumps({"id": 3, "params": "أين طلبي؟"}, ensure_ascii=False).encode("utf-8") + b"\\n"
for encoding in ("utf-8", "cp1256"):
    text = io.TextIOWrapper(io.BytesIO(sent), encoding=encoding, errors="replace").readline()
    print(f"  {encoding}:", json.loads(text)["params"] == "أين طلبي؟")`,
      B('أضافت سارة مكتبة للرسوم، فطبعت المكتبة تحذيراً في `stdout` عند أول استيراد. من ذلك اليوم قال كلود «الخادم قطع الاتصال»، ولم يتغير في خادمها سطر واحد. شغّله باليد، وانظر إلى أول سطر يخرج: يجب أن يبدأ بـ `{`.', 'Sara added a library for charts, and it printed a warning to `stdout` at the first import. From that day on Claude said “the server has hung up”, and not one line of the server had changed. Start it by hand, and look at the first line that comes out: it has to begin with `{`.'), { run: 1 }),
    L(B('عملاء أقدم من خادمك', 'Clients that are older than your server'),
      B('يتغير البروتوكول كل بضعة أشهر، ولا يتغير العملاء كلهم معه. والإصدار تاريخ: `2025-11-25`، `2026-07-28`. فالأكبر هو الأحدث.\n\nولا تسأل «ما آخر إصدار؟» بل «ماذا يتكلم البرنامج الذي عندي؟». نظرنا في n8n 2.42.5 على حاسوبنا: أحدث إصدار تعرفه مكتبة MCP القديمة فيه (1.26.0) هو `2025-11-25`. ولو كان خادمك جديداً فقط، لرأيت الفشل هناك، مع أن كلود على مكتبك يعمل.\n\nيعطيك المثال الجدول كاملاً. اقرأ منه قاعدتين:\n\n- **يفشل شيئان فقط: قديم مع جديد فقط، وجديد فقط مع قديم.** فمن يتكلم الاثنين يعمل مع الجميع.\n- **الخادم من المكتبة يتكلم الاثنين.** جرّبناه: عميل بـ `mode="legacy"` يحصل على `2025-11-25`، والحديث على `2026-07-28`، من الخادم نفسه بلا سطر إضافي. أما `wire.py` فجديد فقط، ويقول ذلك في رسالة الخطأ: `This server speaks 2026-07-28`.\n\nهذه الجملة أهم مما تبدو. العميل القديم لا يعرف كيف يتقدم إلى الجديد. رسالة الخطأ هي كل ما يراه إنسان عنده، فليكن فيها ما يكفي ليفهم.\n\n**وما الذي اختفى؟** لا `ping` بعد اليوم، ولا `initialize`، ولا `Mcp-Session-Id`. وثلاثة أشياء مهملة (deprecated) لكنها ما زالت تعمل: أن يطلب الخادم من نموذج العميل أن يكتب له (sampling)، وقائمة مجلدات العميل (roots)، والسجل الذي يُرسل إلى العميل (logging). لا تبنِ عليها شيئاً جديداً.\n\nمن يقرأ درساً من 2025 يرى هذه الأسماء في كل صفحة. فانظر دائماً إلى التاريخ فوق الدرس، وهذا الدرس أيضاً.',
        'The protocol changes every few months, and not all clients change with it. A version is a date: `2025-11-25`, `2026-07-28`. So the larger one is the newer one.\n\nAnd do not ask “what is the newest version?”, but “what does the program speak that I have here?”. We looked into n8n 2.42.5 on our computer: the newest version that its older MCP library (1.26.0) knows is `2025-11-25`. If your server were new only, you would see it fail there, although Claude on your desk works.\n\nThe example gives you the whole table. Two rules can be read from it:\n\n- **Only two things fail: old with new only, and new only with old.** Whoever speaks both works with everybody.\n- **A server made with the library speaks both.** We tried it: a client with `mode="legacy"` gets `2025-11-25`, and a new one gets `2026-07-28`, from the same server and without one more line. `wire.py` is new only, and says so in its error: `This server speaks 2026-07-28`.\n\nThis sentence is worth more than it seems. An old client does not know how to get to the new version. The text of the error is all that a person over there will see, so let there be enough in it to understand.\n\n**And what has gone?** There is no `ping` any more, no `initialize`, and no `Mcp-Session-Id`. Three things are deprecated, and still work: that the server lets the model of the client write something (sampling), the list of folders of the client (roots), and the log that is sent to the client (logging). Do not build anything new on them.\n\nWhoever reads a lesson of 2025 finds these names on each page. So always look at the date above a lesson, and above this one, too.'),
      `NEW, OLD = "2026-07-28", "2025-11-25"


def server(speaks):
    """What a server says to the first message. Versions are dates, so the newest one is the largest."""
    def first(method, version):
        if method == "initialize":
            return ("hello", max(v for v in speaks if v <= OLD)) if min(speaks) <= OLD else ("error", f"this server speaks {', '.join(speaks)}")
        if NEW not in speaks:
            return "error", "you have not greeted me yet"   # an old one has never heard of this
        return ("result", version) if version in speaks else ("unsupported", speaks)
    return first


def client(speaks):
    def connect(first):
        if NEW in speaks:
            kind, said = first("server/discover", NEW)
            if kind == "result":
                return f"works, with {said}"
            if kind == "unsupported":
                both = set(speaks) & set(said)
                return f"works, with {max(both)}" if both else "no version in common"
        if min(speaks) <= OLD:                              # no answer that we know: so it is an old one
            kind, said = first("initialize", OLD)
            return f"works, with {said}" if kind == "hello" else f"FAILS: {said}"
        return "FAILS: the server is too old"
    return connect


kinds = {"only old": [OLD], "both": [OLD, NEW], "only new": [NEW]}
for c, mine in kinds.items():
    for s, theirs in kinds.items():
        print(f"client {c:8} + server {s:8} -> {client(mine)(server(theirs))}")`,
      B('قرأت أن الإصدار الجديد بلا جلسات، فحذفت كل ما يخص القديم من خادمك في يوم واحد. كلود على مكتبك عمل. ووكيل n8n الذي يرد على العملاء في الليل صمت، ولم تعرف حتى الصباح. اسأل أولاً من يستعمل خادمك، وبأي إصدار: اكتبه في السجل مع كل طلب.', 'You read that the new version has no sessions, and in one day you took out of your server all that belongs to the old one. Claude on your desk worked. The agent in n8n that answers customers at night was silent, and you did not know until the morning. First ask who uses your server, and with which version: write it into the log with each request.'), { run: 1 })
  ],
  practice: [
    P('أرسل بيدك رسالة إلى `wire.py`: شغّل `python shop.py`، والصق سطراً فيه `server/discover` مع `_meta`، ثم اضغط Enter.', 'Send a message to `wire.py` by hand: start `python shop.py`, paste one line with `server/discover` and `_meta`, and press Enter.', 'سطر واحد يبدأ بـ `{"jsonrpc"`، وفيه `supportedVersions`.', 'One line that begins with `{"jsonrpc"` and has `supportedVersions` in it.'),
    P('احذف `_meta` من السطر نفسه وأرسله مرة أخرى. ثم اكتب `hello` فقط.', 'Take `_meta` out of the same line, and send it again. Then write only `hello`.', 'الأول `-32602` ومعه ما ينقص، والثاني `-32700`. والبرنامج ما زال يعمل بعد الاثنين.', 'The first one is `-32602`, with what is missing, and the second one `-32700`. And after both of them the program still runs.'),
    P('شغّل `try_it.py` مع خادمك من الأسبوع 23 بدل `shop.py`.', 'Run `try_it.py` with your server of week 23 in place of `shop.py`.', 'يعمل بلا تغيير في العميل: هذا هو معنى البروتوكول. واكتب أي إصدار طُبع.', 'It works, and nothing in the client has changed: this is what a protocol is for. Write down which version was printed.'),
    P('ضع `print("ready")` في أول `shop.py`، وشغّل `try_it.py`. ثم حوّله إلى `print("ready", file=sys.stderr)`.', 'Put `print("ready")` at the top of `shop.py`, and run `try_it.py`. Then make it `print("ready", file=sys.stderr)`.', 'اكتب ما قاله العميل في المرة الأولى. قد يتجاوز عميل صبور السطر، وقد ينقطع غيره. وفي الثانية لا مشكلة.', 'Write down what the client said the first time. A patient client may pass over the line, and another one hangs up. The second time there is no trouble.'),
    P('أضف إلى `shop.py` أداة ثالثة: كم طلبية في كل حالة. لا معطيات لها.', 'Give `shop.py` a third tool: how many orders there are in each status. It takes no arguments.', 'تظهر في `tools/list` في مكانها حسب الأبجدية، وتعطي `{"new": 1, "shipped": 1}`. وشكل معطياتها `{"type": "object", "additionalProperties": false}`.', 'It stands in `tools/list` at its place in the alphabet, and gives `{"new": 1, "shipped": 1}`. The shape of its arguments is `{"type": "object", "additionalProperties": false}`.'),
    P('انظر أي إصدار تتكلم البرامج الثلاثة التي تستعملها أنت مع MCP.', 'Find out which version is spoken by the programs that you use with MCP yourself.', 'جدول صغير: البرنامج، وإصداره، وإصدار البروتوكول، ومن أين عرفت ذلك. «لا أعرف» جواب مقبول، وفيه عمل للغد.', 'A small table: the program, its version, the version of the protocol, and how you know. “I do not know” is a fair answer, and it is work for tomorrow.')
  ],
  drills: [
    D(B('اكتب `request(method, number, **params)`: تعطي قاموس رسالة كاملة، فيها `jsonrpc` و`id` و`method` و`params`. وفي `params` تقف `_meta` مع الإصدار `2026-07-28` و`clientCapabilities` فارغة، ثم بقية المعطيات.', 'Write `request(method, number, **params)`: it gives the dictionary of a whole message, with `jsonrpc`, `id`, `method` and `params`. In `params` there is `_meta`, with the version `2026-07-28` and empty `clientCapabilities`, and then the other arguments.'),
      `KEY = "io.modelcontextprotocol/"

def request(method, number, **params):
    ...`,
      { test: `a = request("tools/call", 7, name="find_order", arguments={"number": "A-1042"})
assert a["jsonrpc"] == "2.0" and a["id"] == 7 and a["method"] == "tools/call"
assert a["params"]["name"] == "find_order" and a["params"]["arguments"] == {"number": "A-1042"}
assert a["params"]["_meta"] == {KEY + "protocolVersion": "2026-07-28", KEY + "clientCapabilities": {}}
b = request("tools/list", "x")
assert b["id"] == "x" and list(b["params"]) == ["_meta"]
b["params"]["_meta"][KEY + "clientCapabilities"]["elicitation"] = {}
assert request("tools/list", 1)["params"]["_meta"][KEY + "clientCapabilities"] == {}` },
      [B('ابنِ `_meta` داخل الدالة، لا خارجها: القاموس المشترك يتغير عند الجميع.', 'Build `_meta` inside the function, and not outside: a shared dictionary changes for everybody.'), B('`{"_meta": {...}, **params}` يضع الاثنين معاً.', '`{"_meta": {...}, **params}` puts the two together.')],
      `KEY = "io.modelcontextprotocol/"

def request(method, number, **params):
    meta = {KEY + "protocolVersion": "2026-07-28", KEY + "clientCapabilities": {}}
    return {"jsonrpc": "2.0", "id": number, "method": method, "params": {"_meta": meta, **params}}`),
    D(B('اكتب `faults(schema, values)`: قائمة جمل عما هو خطأ في المعطيات. أولاً كل اسم مطلوب ناقص (`number is missing`)، بترتيب `required`. ثم كل اسم لا وجود له (`there is no id`)، بترتيب المعطيات. ثم كل قيمة خارج `enum`: `status has to be one of new, shipped`.', 'Write `faults(schema, values)`: a list of sentences about what is wrong with the arguments. First each name that is required and missing (`number is missing`), in the order of `required`. Then each name that does not exist (`there is no id`), in the order of the values. Then each value that is not in its `enum`: `status has to be one of new, shipped`.'),
      `def faults(schema, values):
    ...`,
      { test: `s = {"properties": {"number": {"type": "string"}, "status": {"type": "string", "enum": ["new", "shipped"]}}, "required": ["number"]}
assert faults(s, {"number": "A-1"}) == []
assert faults(s, {}) == ["number is missing"]
assert faults(s, {"number": "A-1", "status": "lost"}) == ["status has to be one of new, shipped"]
assert faults(s, {"id": 3, "status": "lost"}) == ["number is missing", "there is no id", "status has to be one of new, shipped"]
assert faults({"type": "object"}, {}) == [] and faults({"type": "object"}, {"a": 1}) == ["there is no a"]` },
      [B('`schema.get("properties", {})`: أداة بلا معطيات ليس فيها هذا المفتاح.', '`schema.get("properties", {})`: a tool without arguments does not have this key.'), B('ثلاث قوائم، واحدة لكل نوع من الأخطاء، ثم اجمعها.', 'Three lists, one for each kind of fault, and then add them up.')],
      `def faults(schema, values):
    known = schema.get("properties", {})
    found = [f"{name} is missing" for name in schema.get("required", []) if name not in values]
    found += [f"there is no {name}" for name in values if name not in known]
    for name, value in values.items():
        allowed = known.get(name, {}).get("enum")
        if allowed is not None and value not in allowed:
            found.append(f"{name} has to be one of {', '.join(allowed)}")
    return found`),
    D(B('اكتب `reply(text, work)`: تقرأ رسالة، وتعطي نص الجواب في سطر واحد، أو `None` لإشعار. ليس JSON: الخطأ `-32700` و`id` هو `None`. إذا رمت `work(method, params)` خطأ `KeyError`: `-32601`. وأي خطأ آخر: `-32603`، والنص `internal error` فقط.', 'Write `reply(text, work)`: it reads a message and gives the text of the answer on one line, or `None` for a notification. No JSON: the error `-32700`, and the `id` is `None`. If `work(method, params)` raises a `KeyError`: `-32601`. Any other error: `-32603`, and the text is only `internal error`.'),
      `import json

def reply(text, work):
    ...`,
      { test: `import json
def work(method, params):
    if method == "crash":
        raise RuntimeError("password=1234")
    return {"list": lambda p: {"tools": ["a\\nb", "قهوة"]}}[method](params)
ask = lambda **m: json.dumps({"jsonrpc": "2.0", **m})
good = reply(ask(id=5, method="list", params={}), work)
assert "\\n" not in good and json.loads(good) == {"jsonrpc": "2.0", "id": 5, "result": {"tools": ["a\\nb", "قهوة"]}}
assert reply(ask(method="list"), work) is None
bad = json.loads(reply("{oh", work))
assert bad["error"]["code"] == -32700 and bad["id"] is None
fly = json.loads(reply(ask(id="n", method="fly"), work))
assert fly["error"]["code"] == -32601 and fly["id"] == "n" and "result" not in fly
crash = json.loads(reply(ask(id=0, method="crash"), work))
assert crash["error"] == {"code": -32603, "message": "internal error"} and crash["id"] == 0` },
      [B('الرقم `0` رقم صحيح: اسأل `"id" not in message`، لا `not message.get("id")`.', 'The number `0` is a fine one: ask `"id" not in message`, and not `not message.get("id")`.'), B('`json.JSONDecodeError` نوع من `ValueError`. أمسكه حول `json.loads` وحدها.', '`json.JSONDecodeError` is a kind of `ValueError`. Catch it around `json.loads` alone.')],
      `import json

def reply(text, work):
    def pack(number, **rest):
        return json.dumps({"jsonrpc": "2.0", "id": number, **rest}, ensure_ascii=False)
    try:
        message = json.loads(text)
    except ValueError:
        return pack(None, error={"code": -32700, "message": "this is no JSON"})
    if "id" not in message:
        return None
    try:
        return pack(message["id"], result=work(message["method"], message.get("params", {})))
    except KeyError:
        return pack(message["id"], error={"code": -32601, "message": "there is no such method"})
    except Exception:
        return pack(message["id"], error={"code": -32603, "message": "internal error"})`),
    D(B('تأتي الرسائل من السلك قطعاً، لا أسطراً. اكتب `Lines` فيها `feed(data)`: تأخذ بايتات، وتعطي قائمة الأسطر التي اكتملت الآن، نصوصاً بلا نهاية السطر. وما لم يكتمل يبقى إلى المرة القادمة. والأسطر الفارغة تُترك.', 'Messages come from the wire in pieces, and not in lines. Write `Lines` with `feed(data)`: it takes bytes, and gives a list of the lines that are complete now, as texts without the end of the line. What is not complete stays for the next time. Empty lines are left out.'),
      `class Lines:
    def feed(self, data):
        ...`,
      { test: `a = Lines()
assert a.feed(b'{"id"') == [] and a.feed(b': 1}') == []
assert a.feed(b'\\n{"id": 2}\\n{"i') == ['{"id": 1}', '{"id": 2}']
assert a.feed(b'd": 3}\\n\\n\\r\\n') == ['{"id": 3}']
word = "قهوة\\n".encode()
b = Lines()
assert [x for n in range(len(word)) for x in b.feed(word[n:n + 1])] == ["قهوة"]
assert a.feed(b"") == [] and Lines().feed(b"x\\r\\n") == ["x"]` },
      [B('احفظ البايتات لا النص: قد تنقطع القطعة في وسط حرف عربي.', 'Keep the bytes, and not the text: a piece can end in the middle of an Arabic letter.'), B('`*done, self.rest = (self.rest + data).split(b"\\n")` يعطي المكتمل والباقي معاً.', '`*done, self.rest = (self.rest + data).split(b"\\n")` gives you what is complete and what is left.')],
      `class Lines:
    def __init__(self):
        self.rest = b""

    def feed(self, data):
        *done, self.rest = (self.rest + data).split(b"\\n")
        texts = [line.decode("utf-8").strip("\\r") for line in done]
        return [text for text in texts if text]`),
    D(B('اكتب `pick(mine, error)`: قال الخادم إنه لا يتكلم إصدارك. `error` هو قاموس الخطأ. أعطِ أحدث إصدار مشترك من `error["data"]["supported"]`. ولا شيء مشترك: `None`. وإذا لم يكن الخطأ `-32022`، فارمِ `ValueError`، لأنه خطأ آخر.', 'Write `pick(mine, error)`: the server said that it does not speak your version. `error` is the dictionary of the error. Give the newest version that both have, from `error["data"]["supported"]`. Nothing in common: `None`. If the error is not `-32022`, raise a `ValueError`, as this is another matter.'),
      `def pick(mine, error):
    ...`,
      { test: `no = lambda *v, code=-32022: {"code": code, "message": "x", "data": {"supported": list(v), "requested": "2030-01-01"}}
assert pick(["2026-07-28", "2025-11-25"], no("2025-06-18", "2025-11-25")) == "2025-11-25"
assert pick(["2025-11-25", "2026-07-28"], no("2026-07-28", "2025-11-25")) == "2026-07-28"
assert pick(["2026-07-28"], no("2025-11-25")) is None and pick(["2026-07-28"], no()) is None
for bad in (no("2026-07-28", code=-32020), {"code": -32601, "message": "no such method"}):
    try:
        pick(["2026-07-28"], bad)
    except ValueError:
        pass
    else:
        assert False, "this is not about the version"` },
      [B('الإصدار تاريخ مكتوب من السنة إلى اليوم، فالنص الأكبر هو الأحدث.', 'A version is a date, written from the year to the day, so the larger text is the newer one.'), B('`max(..., default=None)` يكفي حين لا يوجد شيء مشترك.', '`max(..., default=None)` is enough when there is nothing in common.')],
      `def pick(mine, error):
    if error["code"] != -32022:
        raise ValueError(f"this is not about the version: {error['message']}")
    return max(set(mine) & set(error["data"]["supported"]), default=None)`)
  ],
  code: [
    C(B('`wire.py`: خادم MCP كامل بلا مكتبة', '`wire.py`: a whole MCP server without a library'), `"""wire.py: an MCP server by hand, for the protocol of 2026-07-28. A message goes in, a message comes out, and nothing is remembered."""
import json
import sys
import traceback
from collections.abc import Callable
from dataclasses import dataclass, field
from typing import Any

VERSION, KEY = "2026-07-28", "io.modelcontextprotocol/"
TYPES: dict[str, type | tuple[type, ...]] = {"string": str, "integer": int, "number": (int, float), "boolean": bool, "object": dict, "array": list}


class Refused(Exception):
    """The message itself is wrong. This is for the program on the other side, and no model gets to see it."""

    def __init__(self, code: int, message: str, data: Any = None) -> None:
        super().__init__(message)
        self.code, self.data = code, data


class ToolError(Exception):
    """The message was fine, and the work was not possible. The model reads this, and can do something about it."""


@dataclass(frozen=True)
class Tool:
    name: str
    description: str
    schema: dict[str, Any]
    run: Callable[..., Any]
    hints: dict[str, bool] = field(default_factory=dict)

    def entry(self) -> dict[str, Any]:
        return {"name": self.name, "description": self.description, "inputSchema": self.schema} | ({"annotations": self.hints} if self.hints else {})


def faults(schema: dict[str, Any], values: dict[str, Any]) -> list[str]:
    """What is wrong with these arguments, in words that help to repair them."""
    known = schema.get("properties", {})
    found = [f"{name} is missing" for name in schema.get("required", []) if name not in values]
    for name, value in values.items():
        rule = known.get(name)
        if rule is None:
            found.append(f"there is no {name}. There are: {', '.join(known) or 'no arguments at all'}")
        elif not isinstance(value, TYPES[rule["type"]]) or (isinstance(value, bool) and rule["type"] != "boolean"):
            found.append(f"{name} has to be of the type {rule['type']}, and it is {json.dumps(value)}")
        elif value not in rule.get("enum", [value]):
            found.append(f"{name} has to be one of {', '.join(map(str, rule['enum']))}, and it is {value!r}")
    return found


class Server:
    def __init__(self, name: str, tools: list[Tool], instructions: str = "") -> None:
        self.name, self.instructions = name, instructions
        self.tools = {tool.name: tool for tool in sorted(tools, key=lambda tool: tool.name)}      # always in the same order
        self.methods = {"server/discover": self.discover, "tools/list": self.list_tools, "tools/call": self.call_tool}

    def handle(self, text: str) -> str | None:
        """One message. Whatever happens, the other side gets an answer, and never our stack trace."""
        number = None
        try:
            try:
                message = json.loads(text)
            except ValueError:
                raise Refused(-32700, "this is no JSON") from None
            if not isinstance(message, dict) or message.get("jsonrpc") != "2.0" or not isinstance(message.get("method"), str):
                raise Refused(-32600, "this is no JSON-RPC 2.0 request")
            if "id" not in message:
                return None                                                   # a notification: nobody waits for an answer
            number = message["id"]
            return self.pack(number, result=self.answer(message["method"], message.get("params")))
        except Refused as no:
            return self.pack(number, error={"code": no.code, "message": str(no)} | ({"data": no.data} if no.data else {}))
        except Exception:
            traceback.print_exc(file=sys.stderr)
            return self.pack(number, error={"code": -32603, "message": "something broke here, and we have written it down"})

    def answer(self, method: str, params: Any) -> dict[str, Any]:
        meta = params.get("_meta") if isinstance(params, dict) else None
        if not isinstance(meta, dict) or not {KEY + "protocolVersion", KEY + "clientCapabilities"} <= set(meta):
            raise Refused(-32602, f"each request needs _meta with protocolVersion and clientCapabilities. This server speaks {VERSION}")
        if meta[KEY + "protocolVersion"] != VERSION:
            raise Refused(-32022, "Unsupported protocol version", {"supported": [VERSION], "requested": meta[KEY + "protocolVersion"]})
        if method not in self.methods:
            raise Refused(-32601, f"there is no method {method}")
        return {"resultType": "complete", **self.methods[method](params), "_meta": {KEY + "serverInfo": {"name": self.name, "version": "1"}}}

    @staticmethod
    def pack(number: Any, **rest: Any) -> str:
        return json.dumps({"jsonrpc": "2.0", "id": number, **rest}, ensure_ascii=False)          # on one line: the end of the line is the end of the message

    # ----- the three methods -----
    def discover(self, params: dict[str, Any]) -> dict[str, Any]:
        return {"supportedVersions": [VERSION], "capabilities": {"tools": {}}, "instructions": self.instructions, "ttlMs": 3_600_000, "cacheScope": "public"}

    def list_tools(self, params: dict[str, Any]) -> dict[str, Any]:
        return {"tools": [tool.entry() for tool in self.tools.values()], "ttlMs": 300_000, "cacheScope": "public"}

    def call_tool(self, params: dict[str, Any]) -> dict[str, Any]:
        tool, values = self.tools.get(params.get("name", "")), params.get("arguments") or {}
        if tool is None:
            raise Refused(-32602, f"Unknown tool: {params.get('name')}")
        if not isinstance(values, dict):
            raise Refused(-32602, "arguments has to be an object")
        wrong = faults(tool.schema, values)
        if wrong:
            return self.said("; ".join(wrong), failed=True)
        try:
            value = tool.run(**values)
        except ToolError as error:
            return self.said(str(error), failed=True)
        except Exception:
            traceback.print_exc(file=sys.stderr)                              # for us. Table names and paths do not leave the house
            return self.said(f"{tool.name} has failed, and not because of these arguments. Do not try again now, and tell the person", failed=True)
        return self.said(value if isinstance(value, str) else json.dumps(value, ensure_ascii=False)) | ({} if isinstance(value, str) else {"structuredContent": value})

    @staticmethod
    def said(text: str, failed: bool = False) -> dict[str, Any]:
        return {"content": [{"type": "text", "text": text}], "isError": failed}


def serve(server: Server) -> None:
    """Over stdin and stdout. It ends when the other side closes the line."""
    sys.stdin.reconfigure(encoding="utf-8")                                   # Windows would take its own alphabet
    sys.stdout.reconfigure(encoding="utf-8", newline="\\n")
    for line in sys.stdin:
        said = server.handle(line)
        if said is not None:
            print(said, flush=True)                                           # without flush the client waits, and so do we`, { show: 1 }),
    C(B('`shop.py`: أداتان فوقه', '`shop.py`: two tools on top of it'), `# shop.py: the first server on top of wire.py
from wire import Server, Tool, ToolError, serve

ORDERS = {"A-1042": {"number": "A-1042", "status": "shipped", "total_sar": 230.0},
          "A-1043": {"number": "A-1043", "status": "new", "total_sar": 95.0}}


def find_order(number: str) -> dict[str, object]:
    found = ORDERS.get(number.strip().upper())
    if found is None:
        raise ToolError(f"there is no order {number!r}. The numbers look like A-1042")
    return found


def find_orders(status: str) -> list[str]:
    return [number for number, order in ORDERS.items() if order["status"] == status]


shop = Server("shop", [
    Tool("find_order", "Look up one order by its number. Use find_orders if you do not know the number.",
         {"type": "object", "properties": {"number": {"type": "string", "description": "such as A-1042"}}, "required": ["number"]}, find_order, {"readOnlyHint": True}),
    Tool("find_orders", "The numbers of all orders that have this status.",
         {"type": "object", "properties": {"status": {"type": "string", "enum": ["new", "shipped", "returned"]}}, "required": ["status"]}, find_orders, {"readOnlyHint": True}),
], instructions="Orders of a coffee shop in Jeddah. Prices are in riyals.")

if __name__ == "__main__":
    serve(shop)`, { show: 1 }),
    C(B('`try_it.py`: يتكلم معه عميل المكتبة الرسمية (`uv add "mcp>=2.4"`)', '`try_it.py`: the client of the official library talks to it (`uv add "mcp>=2.4"`)'), `# try_it.py: the client of the official library talks to our server by hand
import asyncio
import sys

from mcp import Client, StdioServerParameters


async def main() -> None:
    async with Client(StdioServerParameters(command=sys.executable, args=["shop.py"])) as client:
        print("the server:", client.server_info.name, "| the protocol:", client.protocol_version)
        for tool in (await client.list_tools()).tools:
            print("-", tool.name, "|", tool.description)
        for name, values in (("find_order", {"number": "a-1042"}), ("find_order", {"number": "77"}), ("find_orders", {"status": "lost"})):
            said = await client.call_tool(name, values)
            print("could not" if said.is_error else "fine     ", "|", said.content[0].text)


asyncio.run(main())`, { show: 1 }),
    C(B('`test_wire.py`: رسائل فاسدة، وجواب لكل منها (`uv add --dev pytest`)', '`test_wire.py`: broken messages, and an answer for each (`uv add --dev pytest`)'), `# test_wire.py
import json

import pytest

from shop import shop
from wire import KEY, VERSION, Server, Tool

META = {KEY + "protocolVersion": VERSION, KEY + "clientCapabilities": {}}


def ask(server, method, number=1, meta=META, **params):
    return json.loads(server.handle(json.dumps({"jsonrpc": "2.0", "id": number, "method": method, "params": {"_meta": meta, **params}})))


def call(name, **values):
    return ask(shop, "tools/call", name=name, arguments=values)


@pytest.mark.parametrize("text, code", [
    ('{"jsonrpc": "2.0", "id": 1, "meth', -32700),
    ("[1, 2]", -32600),
    (json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}), -32602),
    (json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/list", "params": {"_meta": META | {KEY + "protocolVersion": "2030-01-01"}}}), -32022),
    (json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/fly", "params": {"_meta": META}}), -32601),
    (json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"_meta": META, "name": "delete_order"}}), -32602),
    (json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"_meta": META, "name": ["find_order"]}}), -32603),
])
def test_a_wrong_message_gets_a_code_and_never_kills_the_server(text, code):
    assert json.loads(shop.handle(text))["error"]["code"] == code
    assert "tools" in ask(shop, "tools/list")["result"]


@pytest.mark.parametrize("values, helps", [({}, "number is missing"), ({"number": 1042}, "type string"), ({"number": "1042"}, "look like A-1042"), ({"number": "A-1042", "id": 3}, "There are: number")])
def test_the_model_reads_how_to_repair_it(values, helps):
    said = call("find_order", **values)["result"]
    assert said["isError"] and helps in said["content"][0]["text"]


def test_a_fault_of_ours_stays_in_our_log(capsys):
    def broken():
        raise RuntimeError("no such table: salaries")
    said = ask(Server("s", [Tool("broken", "x", {"type": "object"}, broken)]), "tools/call", name="broken")["result"]
    assert said["isError"] and "salaries" not in json.dumps(said)
    assert "salaries" in capsys.readouterr().err


def test_a_notification_gets_no_answer():
    assert shop.handle('{"jsonrpc": "2.0", "method": "notifications/cancelled"}') is None


def test_the_answer_has_the_number_of_its_question_and_stands_on_one_line():
    assert ask(shop, "tools/list", number="n-7")["id"] == "n-7"
    two = Server("s", [Tool("two", "x", {"type": "object"}, lambda: "two\\nlines, and أهلاً")])
    text = two.handle(json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"_meta": META, "name": "two"}}))
    assert "\\n" not in text and "أهلاً" in text`, { show: 1 })
  ],
  words: [
    W('envelope', 'ظرف', 'what a message travels in, with all that is needed to deliver it', 'The version stands on the envelope of each message.'),
    W('stateless', 'بلا ذاكرة', 'it keeps nothing from one request to the next', 'The protocol is stateless, so any copy can answer.'),
    W('handshake', 'مصافحة', 'the first messages, in which two programs agree how they will talk', 'Old clients begin with a handshake.'),
    W('notification', 'إشعار', 'a message to which nobody expects an answer', 'A notification has no id.'),
    W('counterpart', 'الطرف المقابل', 'the one on the other side, who does the same job there', 'The client is the counterpart of our server.'),
    W('to negotiate', 'يتفاوض', 'to talk until both sides can agree', 'They negotiate the version once for each server.')
  ],
  read: [
    R('MCP: key changes in 2026-07-28', 'https://modelcontextprotocol.io/specification/2026-07-28/changelog', 'ما الذي تغير: القائمة نفسها التي قرأناها لهذا اليوم. ابدأ بالنقاط من 1 إلى 3.', 'What has changed: the list that we read for this day. Begin with the points 1 to 3.'),
    R('MCP: versioning and compatibility', 'https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning', 'جدول العملاء والخوادم القديمة والجديدة، كما في الدرس 5.', 'The table of old and new clients and servers, as in lesson 5.')
  ],
  challenge: B('أضف إلى `wire.py` المصافحة القديمة، في أقل من ثلاثين سطراً: إذا جاءت `initialize`، فأجب بـ `2025-11-25`، ومن بعدها اقبل رسائل بلا `_meta`. ثم جرّبه بعميل المكتبة مع `mode="legacy"`. وانتبه إلى السؤال الصعب: أين تحفظ أن العميل سلّم، ولماذا يجوز ذلك في stdio ولا يكفي في HTTP مع نسختين؟',
        'Give `wire.py` the old handshake, in less than thirty lines: if `initialize` comes, answer with `2025-11-25`, and after it accept messages without `_meta`. Then try it with the client of the library and `mode="legacy"`. Mind the difficult question: where do you keep that the client has greeted, and why is this fine with stdio, and not enough with HTTP and two copies?'),
  quiz: [
    Q(B('تعمل نسختان من خادمك. نصف الطلبات يفشل بجملة «لم تسلّم عليّ بعد». ما السبب؟', 'Two copies of your server are running. Half of the requests fail with “you have not greeted me yet”. What is the reason?'), [
      B('حُفظت المصافحة في ذاكرة نسخة واحدة', 'the handshake is in the memory of one copy only'),
      B('وصلت الرسائل بترتيب غير الذي أُرسلت به', 'the messages came in another order than they were sent'),
      B('للنسختين قاعدتا بيانات لا تتفقان', 'the two copies have databases that do not agree'),
      B('يرسل العميل رسائله أسرع مما يجب', 'the client sends its messages faster than it may')
    ], B('النسخة الثانية لم تر التحية. في الإصدار الجديد تحمل كل رسالة ما يلزم، فلا يهم من يجيب عنها.', 'The second copy did not see the greeting. In the new version each message brings what is needed, so it does not matter which one answers.')),
    Q(B('في `clientInfo` مكتوب: `"name": "huda-desktop"`. هل يكفي هذا لتفتح لها تقرير الأرباح؟', 'In `clientInfo` it says: `"name": "huda-desktop"`. Is this enough to open the profit report?'), [
      B('لا، فكل عميل يكتب عن نفسه ما يشاء', 'no, as each client writes about itself what it likes'),
      B('نعم، إذا كان الاسم في قائمة عندنا', 'yes, if the name stands in a list of ours'),
      B('نعم، لأن البروتوكول يفحص هذا الاسم', 'yes, as the protocol checks this name for us'),
      B('لا، إلا إذا جاء مع أول رسالة فقط', 'no, unless it comes with the first message only')
    ], B('هو للسجل وللبحث عن الأخطاء. ومن هو السائل يقوله رمز تفحصه أنت، وهذا في اليوم 5.', 'It is there for the log, and for finding faults. Who is asking is told by a token that you check, and this is day 5.')),
    Q(B('طلب النموذج حالة `lost`، وهي ليست في القائمة. كيف تجيب؟', 'The model asked for the status `lost`, and this is not in the list. How do you answer?'), [
      B('نتيجة فيها `isError`، ومعها الحالات الموجودة', 'a result with `isError`, and the statuses that exist'),
      B('خطأ `-32602`، لأن المعطى غير صحيح', 'the error `-32602`, as the argument is not valid'),
      B('قائمة فارغة، فلا توجد طلبية كهذه', 'an empty list, as there is no such order'),
      B('أقرب حالة إليها، كي لا يتوقف العمل', 'the status that is nearest, so that work goes on')
    ], B('يستطيع النموذج أن يصلح هذا إذا قرأ ما هو مسموح. والقائمة الفارغة أسوأ جواب: تبدو صحيحة، ومعناها «لا طلبات ضائعة».', 'The model can repair this if it reads what is allowed. The empty list is the worst answer: it looks right, and it means “no orders are lost”.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nimport json\ntext = json.dumps({"text": "one\\ntwo"})\nprint(len(text.splitlines()))\n```', 'Write what the code prints.\n\n```python\nimport json\ntext = json.dumps({"text": "one\\ntwo"})\nprint(len(text.splitlines()))\n```'), ['1'], B('يكتب `json.dumps` السطر الجديد حرفين داخل النص، فتبقى الرسالة على سطر واحد. الخطر في `indent`، وفي `print`.', '`json.dumps` writes the new line as two characters inside the text, so the message stays on one line. The danger is in `indent`, and in `print`.'), {}, `import json
text = json.dumps({"text": "one\\ntwo"})
print(len(text.splitlines()))`),
    Q(B('أضفت مكتبة جديدة، ومنذ ذلك الحين يقول كلود إن الخادم يقطع الاتصال. أين تنظر أولاً؟', 'You added a new library, and since then Claude says that the server hangs up. Where do you look first?'), [
      B('إلى أول ما يُكتب في `stdout` عند التشغيل', 'at what is written to `stdout` first when it starts'),
      B('إلى أوصاف الأدوات في `tools/list`', 'at the descriptions of the tools in `tools/list`'),
      B('إلى مفتاح النموذج في إعدادات كلود', 'at the key of the model in the settings of Claude'),
      B('إلى حجم قاعدة البيانات على القرص', 'at the size of the database on the disk')
    ], B('سطر تحذير واحد قبل أول رسالة يكفي. العميل ينتظر JSON في كل سطر، ولا يعرف أن هذا كلام للناس.', 'One line with a warning before the first message is enough. The client expects JSON on each line, and does not know that this was meant for people.')),
    Q(B('عميل قديم يتكلم `2025-11-25` فقط، وخادمك جديد فقط. ماذا يستحق أن تفعله اليوم؟', 'An old client speaks only `2025-11-25`, and your server is new only. What is worth doing today?'), [
      B('تكتب في الخطأ أي إصدار يتكلمه الخادم', 'to say in the error which version the server speaks'),
      B('تجيب على `initialize` بالصمت حتى يتوقف', 'to be silent on `initialize` until the client stops'),
      B('تحوّل رسائله إلى الجديد بلا أن تقول', 'to turn its messages into new ones without a word'),
      B('تطلب من العميل أن يرسل `ping` أولاً', 'to ask the client to send a `ping` first')
    ], B('لا يعرف القديم كيف يتقدم. ما يراه إنسان هناك هو نص الخطأ، فليعرف منه ماذا يحدّث. والحل الكامل خادم يتكلم الاثنين.', 'An old one does not know how to move on. What a person sees over there is the text of the error, so let it tell what has to be updated. The whole answer is a server that speaks both.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nspeaks = ["2025-06-18", "2026-07-28", "2025-11-25"]\nprint(max(v for v in speaks if v < "2026"))\n```', 'Write what the code prints.\n\n```python\nspeaks = ["2025-06-18", "2026-07-28", "2025-11-25"]\nprint(max(v for v in speaks if v < "2026"))\n```'), ['2025-11-25'], B('الإصدارات تواريخ من السنة إلى اليوم، فترتيب النصوص هو ترتيب الزمن. لهذا لا يحتاج أحد إلى أرقام مثل 1.10 بعد 1.9.', 'Versions are dates from the year to the day, so the order of the texts is the order of time. This is why nobody has to think about 1.10 after 1.9.'), {}, `speaks = ["2025-06-18", "2026-07-28", "2025-11-25"]
print(max(v for v in speaks if v < "2026"))`),
    Q(B('لماذا ترسل `tools/list` الأدوات بالترتيب نفسه دائماً؟', 'Why does `tools/list` send the tools in the same order each time?'), [
      B('كي يبقى أول الطلب إلى النموذج كما هو، فيُقرأ من الذاكرة المؤقتة', 'so that the beginning of the request stays the same, and comes from the cache'),
      B('لأن النموذج يختار دائماً أول أداة في القائمة التي يراها', 'because the model always takes the first tool of the list that it sees'),
      B('لأن البروتوكول يرفض القائمة التي تغير ترتيبها بين مرتين', 'because the protocol refuses a list that has changed its order'),
      B('كي يستطيع العميل أن يستدعي الأداة برقمها بدل اسمها', 'so that the client can call a tool by its number and not by its name')
    ], B('الأوصاف في أول كل طلب. إذا تغير حرف فيها، دُفع ثمن كل ما بعدها كاملاً. والأسبوع 23 عرض كم يساوي ذلك.', 'The descriptions stand at the beginning of each request. If one letter of them changes, all that follows is paid for in full. Week 23 showed what this is worth.')),
    O(B('رتّب عمل `handle` في `wire.py`.', 'Put the work of `handle` in `wire.py` in order.'), [
      B('هل هذا JSON؟', 'Is this JSON?'),
      B('هل هو طلب، أم إشعار بلا رقم؟', 'Is it a request, or a notification without a number?'),
      B('هل فيه `_meta`، وأتكلم هذا الإصدار؟', 'Does it have `_meta`, and do I speak this version?'),
      B('هل أعرف هذه الطريقة وهذه الأداة؟', 'Do I know this method, and this tool?'),
      B('هل المعطيات سليمة؟ وبعدها فقط تعمل دالتك', 'Are the arguments in order? Only then does your function run')
    ], B('كل خطوة تحتاج إلى ما قبلها. ولا تصل إلى دالتك إلا رسالة سليمة، فتبقى الدالة قصيرة.', 'Each step needs the one before it. Only a sound message gets to your function, so the function stays short.'))
  ]
};
