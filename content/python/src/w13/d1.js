// Python week 13, day 1 — HTTP from the inside: the text of a request and a response, URLs, methods, status codes, and a practice API on the learner's computer.
// Checked 2026-12-29 on Python 3.14 against docs.python.org (urllib, http) and MDN (HTTP overview, status codes).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('HTTP من الداخل', 'HTTP from the inside'),
  goal: B('تقرأ أي طلب ورد كما يسافران في الشبكة، وتبني رابطاً سليماً، وتعرف من رقم الحالة من المخطئ: أنت أم الخادم.',
    'Read any request and response as they travel over the network, build a correct URL, and know from the status code who is at fault: you or the server.'),
  learn: [
    L(B('طلب ورد، وكلاهما نص', 'A request and a response, and both are text'),
      B('المتصفح وتطبيق الهاتف وعقدة HTTP Request في n8n يفعلون الشيء نفسه: يرسلون **طلباً** (request) إلى **خادم** (server)، فيعيد **رداً** (response). واللغة بينهما **HTTP**.\n\nالطلب فيه أربعة أجزاء:\n\n1. **الفعل والمسار:** `POST /v1/orders`.\n2. **العناوين** (headers): معلومات عن الطلب، سطر لكل واحد، مثل `Content-Type: application/json`.\n3. **سطر فارغ.**\n4. **الجسم** (body): البيانات نفسها، وغالباً JSON. وطلب القراءة ليس له جسم.\n\nوالرد مثله، لكن سطره الأول فيه **رقم الحالة**: `HTTP/1.1 201 Created`.\n\nو**API** هي الأبواب التي يفتحها برنامج لبرامج أخرى. كل باب عنوان وفعل، وتوثيق يقول ماذا ترسل وماذا يعود.\n\nالمثال يفك طلباً حقيقي الشكل بأدوات تعرفها. لن تكتب هذا في عملك، لكنك سترى أن الأمر ليس فيه سحر.',
        'The browser, a phone app and the HTTP Request node of n8n all do the same thing: they send a **request** to a **server**, and it returns a **response**. The language between them is **HTTP**.\n\nA request has four parts:\n\n1. **The method and the path:** `POST /v1/orders`.\n2. **The headers:** facts about the request, one on each line, such as `Content-Type: application/json`.\n3. **An empty line.**\n4. **The body:** the data itself, mostly JSON. A request that only reads has no body.\n\nThe response is like it, but its first line has the **status code**: `HTTP/1.1 201 Created`.\n\nAn **API** is the doors that a program opens to other programs. Each door is an address and a method, with documentation that says what you send and what comes back.\n\nThe example takes apart a request of the real form, with tools that you know. You will not write this at work, but you will see that there is no magic in it.'),
      `import json

raw = (
    "POST /v1/orders?notify=true HTTP/1.1\\r\\n"
    "Host: api.shop.example.com\\r\\n"
    "Authorization: Bearer demo-token\\r\\n"
    "Content-Type: application/json\\r\\n"
    "\\r\\n"
    '{"product": 7, "qty": 2}'
)

head, body = raw.split("\\r\\n\\r\\n", 1)              # the empty line parts the head from the body
first, *lines = head.split("\\r\\n")
method, target, version = first.split(" ")
headers = {}
for line in lines:
    name, value = line.split(": ", 1)
    headers[name.lower()] = value                    # Content-Type and content-type are the same header

print("method: ", method)
print("target: ", target)
print("headers:", headers)
print("body:   ", json.loads(body))`, null, { run: 1 }),
    L(B('الرابط وأجزاؤه', 'The URL and its parts'),
      B('`https://shop.example.com:443/v1/products?category=home&page=2`\n\n| الجزء | هنا | معناه |\n|---|---|---|\n| scheme | `https` | الطريقة، والحرف `s` يعني أن الاتصال مشفر |\n| host | `shop.example.com` | أي خادم |\n| port | `443` | أي باب في الخادم، وتُحذف عادة |\n| path | `/v1/products` | أي شيء تريد |\n| query | `category=home&page=2` | خيارات: `مفتاح=قيمة` بينها `&` |\n\n**لا تبنِ الخيارات بيدك.** مسافة أو `&` أو حرف عربي في قيمة يفسد الرابط أو يغير معناه. `urlencode` ترمزها: المسافة تصبح `+`، و`&` تصبح `%26`.\n\nوللقراءة: `urlsplit` تقسم الرابط، و`parse_qs` تعيد قاموساً، وقيمه **قوائم**، لأن المفتاح قد يتكرر.\n\nولا تضع مفتاحاً سرياً في الرابط: الروابط تُحفظ في السجلات وتاريخ المتصفح.',
        '`https://shop.example.com:443/v1/products?category=home&page=2`\n\n| Part | Here | Meaning |\n|---|---|---|\n| scheme | `https` | the way to talk; the `s` means an encrypted connection |\n| host | `shop.example.com` | which server |\n| port | `443` | which door of the server, mostly left out |\n| path | `/v1/products` | which thing you want |\n| query | `category=home&page=2` | options: `key=value` with `&` between them |\n\n**Do not build the query by hand.** A space, an `&` or an Arabic letter in a value breaks the URL or changes its meaning. `urlencode` encodes them: a space becomes `+`, and `&` becomes `%26`.\n\nTo read one, `urlsplit` cuts the URL, and `parse_qs` gives a dictionary whose values are **lists**, since a key may repeat.\n\nNever put a secret key in the URL: URLs are kept in logs and in the history of the browser.'),
      `from urllib.parse import parse_qs, urlencode, urlsplit

params = {"q": "pens & paper", "city": "أبها", "page": 2}
by_hand = f"https://shop.example.com/search?q={params['q']}&page=2"
right = "https://shop.example.com/search?" + urlencode(params)
print(right)

print("by hand:", parse_qs(urlsplit(by_hand).query))       # the "&" cut the value
print("encoded:", parse_qs(urlsplit(right).query))

url = urlsplit("https://shop.example.com:8443/v1/products?page=2#top")
print(url.scheme, url.hostname, url.port, url.path, url.query, url.fragment)`, null, { run: 1 }),
    L(B('الأفعال: أيها آمن أن يتكرر؟', 'The methods: which is safe to repeat?'),
      B('| الفعل | يستعمل في | التكرار |\n|---|---|---|\n| GET | قراءة | آمن، لا يغير شيئاً |\n| POST | إنشاء | **ليس آمناً**: طلبان يصنعان شيئين |\n| PUT | وضع نسخة كاملة مكان القديمة | آمن |\n| PATCH | تعديل جزء | يعتمد على الخدمة |\n| DELETE | حذف | آمن، فالمحذوف محذوف |\n\nالكلمة التي تراها في التوثيق هي **idempotent**: تكراره يترك النتيجة نفسها.\n\nولماذا يهمك؟ لأن الشبكة تنقطع. أرسلت طلب شراء ولم يصل الرد: هل نُفذ؟ لا تعرف. لو كان GET أعدته بلا خوف. أما POST فقد تشتري مرتين.\n\nالحل عند كثير من الخدمات: **مفتاح تكرار** (`Idempotency-Key`). ترسل مع الطلب رقماً مميزاً، وإذا أعدته بالمفتاح نفسه عرف الخادم أنه الطلب نفسه، وأعاد الرد الأول. هي فكرة `sent.json` نفسها، لكن في الخادم.',
        '| Method | Used to | Repeating |\n|---|---|---|\n| GET | read | safe, changes nothing |\n| POST | create | **not safe**: two requests make two things |\n| PUT | put a whole new copy in place of the old | safe |\n| PATCH | change a part | depends on the service |\n| DELETE | delete | safe: what is deleted is deleted |\n\nThe word that you see in documentation is **idempotent**: repeating it leaves the same result.\n\nWhy does it matter? Because networks break. You sent a purchase and no response came: was it done? You do not know. A GET you repeat without fear. With a POST you may buy twice.\n\nThe cure that many services offer is an **idempotency key** (`Idempotency-Key`). You send a unique value with the request, and if you repeat it with the same key the server knows that it is the same request and returns the first response. It is the idea of `sent.json`, but in the server.'),
      `orders, done = [], {}

def create(product, key=None):
    """Stands for the server: a POST that makes an order."""
    if key is not None and key in done:
        return 200, done[key]                 # seen before: the first answer again
    order = {"id": 500 + len(orders), "product": product}
    orders.append(order)
    if key is not None:
        done[key] = order
    return 201, order

def send_on_bad_network(**options):
    create("Bag", **options)                  # done, but the answer was lost on the way
    return create("Bag", **options)           # so the client sends it once more

print(send_on_bad_network(), "| orders made:", len(orders))
orders.clear()
print(send_on_bad_network(key="cart-77"), "| orders made:", len(orders))`, null, { run: 1 }),
    L(B('رقم الحالة: من المخطئ؟', 'The status code: who is at fault?'),
      B('الرقم الأول يكفي لتعرف الاتجاه:\n\n- **2xx** نجح. `200` عادي، و`201` أُنشئ شيء، و`204` نجح ولا جسم في الرد.\n- **3xx** اذهب إلى عنوان آخر. المكتبات تفعل ذلك وحدها في الغالب.\n- **4xx** الخطأ عندك. إعادة الطلب كما هو لن تنفع.\n- **5xx** الخطأ عند الخادم. قد ينجح الطلب نفسه بعد قليل.\n\nوالتي ستراها كل أسبوع:\n\n| الرقم | المعنى | ماذا تفعل |\n|---|---|---|\n| 400 | طلب غير مفهوم | افحص الجسم والخيارات |\n| 401 | لا أعرف من أنت | المفتاح ناقص أو خاطئ |\n| 403 | أعرفك، ولا يحق لك | اطلب الصلاحية |\n| 404 | غير موجود | افحص الرابط والرقم |\n| 422 | مفهوم، والقيم مرفوضة | اقرأ الرسالة في الجسم |\n| 429 | طلبات كثيرة | انتظر ثم أعد |\n| 500 و502 و503 و504 | مشكلة في الخادم | انتظر ثم أعد |\n\nفالذي يستحق الإعادة قليل: 429 وبعض 5xx. و**اقرأ جسم الرد** دائماً، ففيه السبب غالباً.',
        'The first digit is enough to know the direction:\n\n- **2xx** it worked. `200` is ordinary, `201` means that something was created, `204` means it worked and the response has no body.\n- **3xx** go to another address. Libraries mostly do that by themselves.\n- **4xx** the fault is yours. Sending the same request again will not help.\n- **5xx** the fault is on the server. The same request may work in a while.\n\nThose that you will see every week:\n\n| Code | Meaning | What to do |\n|---|---|---|\n| 400 | the request was not understood | check the body and the options |\n| 401 | I do not know who you are | the key is missing or wrong |\n| 403 | I know you, and you may not | ask for the permission |\n| 404 | not found | check the URL and the number |\n| 422 | understood, but the values are refused | read the message in the body |\n| 429 | too many requests | wait and try again |\n| 500, 502, 503, 504 | a problem on the server | wait and try again |\n\nSo few are worth a retry: 429 and some of the 5xx. And always **read the body** of the response: the reason is mostly there.'),
      `from http import HTTPStatus

RETRY = {429, 500, 502, 503, 504}

def advice(code):
    if code < 400:
        return "ok"
    if code in RETRY:
        return "wait, then try again"
    return "our mistake: fix the request" if code < 500 else "report it to the service"

for code in (200, 201, 204, 401, 403, 404, 422, 429, 503):
    print(code, HTTPStatus(code).phrase, "->", advice(code))`, null, { run: 1 }),
    L(B('خادم للتدريب على جهازك', 'A practice server on your computer'),
      B('التدريب على خدمة حقيقية فيه حسابات ومفاتيح وحدود. لذلك لك في هذا الأسبوع خادم صغير على جهازك: `shop_api.py`، في قالب «انسخ واستعمل» الأول تحت الدروس. لا تحتاج الآن إلى فهم كل سطر فيه، فستبني مثله في الأشهر القادمة.\n\n1. احفظه باسم `shop_api.py`.\n2. شغّله في نافذة طرفية: `python shop_api.py`، واتركها مفتوحة.\n3. افتح نافذة ثانية لبرامجك. وكل طلب تراه مسجلاً في النافذة الأولى.\n\nوعنوانه `http://127.0.0.1:8100`. و`127.0.0.1` تعني **هذا الجهاز نفسه**، ولا يصل إليه أحد من الخارج.\n\nوالمثال يكلمه بـ `urllib` المدمجة في بايثون. هي تكفي لبرنامج صغير، لكنها طويلة، ومع 404 ترفع خطأً. وغداً تستعمل مكتبة أريح. ومن الآن: **`timeout` في كل طلب**.\n\nوهذا الخادم للتدريب فقط: فتحه على الإنترنت خطأ.',
        'Training on a real service brings accounts, keys and limits. So this week you have a small server on your own computer: `shop_api.py`, in the first “copy and use” template below the lessons. You do not need to understand each line now; you will build one like it in the coming months.\n\n1. Save it as `shop_api.py`.\n2. Run it in a terminal window: `python shop_api.py`, and leave that window open.\n3. Open a second window for your programs. You will see each request noted in the first one.\n\nIts address is `http://127.0.0.1:8100`. `127.0.0.1` means **this same computer**, and nobody reaches it from outside.\n\nThe example talks to it with `urllib`, which is built into Python. It is enough for a small program, but it is long, and with a 404 it raises an error. On day 2 you will use a more comfortable library. From now on: a **`timeout` in every request**.\n\nThis server is for training only; opening it to the internet would be a mistake.'),
      `# first run shop_api.py in another window
import json
from urllib.error import HTTPError, URLError
from urllib.request import urlopen

BASE = "http://127.0.0.1:8100"

def get(path):
    try:
        with urlopen(BASE + path, timeout=5) as r:
            return r.status, json.load(r)
    except HTTPError as e:                       # the server answered, with 4xx or 5xx
        return e.code, json.load(e)
    except URLError as e:                        # nobody answered
        raise SystemExit(f"no server on {BASE}: is shop_api.py running? ({e.reason})")

print(get("/v1/products/7"))
print(get("/v1/products/99"))
status, data = get("/v1/products?category=home&page=1")
print(status, data["total"], "products, first:", data["items"][0]["name"])

# prints
# (200, {'id': 7, 'name': 'Product 7', 'category': 'office', 'price': 22.5})
# (404, {'error': 'no such product'})
# 200 7 products, first: Product 3`)
  ],
  practice: [
    P('شغّل `shop_api.py` وافتح `http://127.0.0.1:8100/v1/products/7` في المتصفح.', 'Run `shop_api.py` and open `http://127.0.0.1:8100/v1/products/7` in the browser.', 'ترى JSON، وفي نافذة الخادم `GET /v1/products/7 200`. المتصفح عميل HTTP مثل برنامجك.', 'You see JSON, and `GET /v1/products/7 200` in the window of the server. The browser is an HTTP client like your program.'),
    P('افتح أدوات المطور في المتصفح (F12) ثم Network، وحدّث أي صفحة.', 'Open the developer tools of the browser (F12), then Network, and refresh any page.', 'لكل ملف طلب ورد وحالة. اضغط واحداً وانظر إلى Headers.', 'Each file has a request, a response and a status. Click one and look at Headers.'),
    P('أوقف الخادم بـ Ctrl+C وشغّل مثال `urllib`.', 'Stop the server with Ctrl+C and run the `urllib` example.', '`no server on ...`: لا رد أصلاً، وهذا غير رد فيه 404.', '`no server on ...`: there was no response at all, which is not the same as a response with a 404.'),
    P('غيّر `HTTPError` إلى ما بعد `URLError` في المثال، واطلب المنتج 99.', 'Move `HTTPError` to after `URLError` in the example, and ask for product 99.', 'رسالة خاطئة: «لا يوجد خادم». `HTTPError` نوع من `URLError`، فالأخص أولاً كما في الأسبوع الثامن.', 'A wrong message: “no server”. `HTTPError` is a kind of `URLError`, so the narrower one comes first, as in week 8.'),
    P('ضع بحثاً فيه مسافة وحرف عربي في محرك بحث، وانسخ الرابط.', 'Type a search with a space and an Arabic letter into a search engine, and copy the URL.', 'ترى `%D8` وما يشبهها: بايتات UTF-8 للحرف العربي.', 'You see `%D8` and the like: the UTF-8 bytes of the Arabic letter.'),
    P('اطلب `/v1/orders` من المتصفح.', 'Ask for `/v1/orders` from the browser.', '`missing or wrong token` مع الحالة 401. سترسل المفتاح في اليوم الثالث.', '`missing or wrong token` with the status 401. You will send the key on day 3.')
  ],
  drills: [
    D(B('اكتب `parse_response(raw)`: نص رد كامل (الأسطر بينها `\\r\\n`). أعد `(رقم الحالة، قاموس العناوين بأسماء صغيرة، الجسم نصاً)`. وقد لا يوجد جسم.', 'Write `parse_response(raw)`: the text of a whole response (with `\\r\\n` between the lines). Return `(status number, dictionary of headers with lower-case names, body as text)`. There may be no body.'),
      'def parse_response(raw):\n    lines = raw.split("\\r\\n")\n    return lines[0], {}, lines[-1]\n', { test: 'r = "HTTP/1.1 404 Not Found\\r\\nContent-Type: application/json\\r\\nDate: Tue, 03 Nov 2026 10:15:00 GMT\\r\\n\\r\\n{\\"error\\": \\"x\\"}"\ns, h, b = parse_response(r)\nassert s == 404 and b == \'{"error": "x"}\', f"{s!r} {b!r}"\nassert h == {"content-type": "application/json", "date": "Tue, 03 Nov 2026 10:15:00 GMT"}, str(h)\nassert parse_response("HTTP/1.1 204 No Content\\r\\nServer: x\\r\\n\\r\\n") == (204, {"server": "x"}, "")' },
      [B('اقسم مرة واحدة عند `"\\r\\n\\r\\n"`.', 'Split once at `"\\r\\n\\r\\n"`.'), B('`line.split(": ", 1)`: التاريخ فيه نقطتان أيضاً.', '`line.split(": ", 1)`: the date has colons too.')],
      'def parse_response(raw):\n    head, _, body = raw.partition("\\r\\n\\r\\n")\n    first, *lines = head.split("\\r\\n")\n    headers = {}\n    for line in lines:\n        name, value = line.split(": ", 1)\n        headers[name.lower()] = value\n    return int(first.split()[1]), headers, body\n'),
    D(B('اكتب `build_url(base, path, **params)`: وصل سليم بشرطة واحدة بين `base` و`path`، والخيارات مرمزة، وما قيمته `None` لا يدخل. ودون خيارات لا تظهر `?`.', 'Write `build_url(base, path, **params)`: join `base` and `path` with exactly one slash, encode the options, and leave out those that are `None`. With no options no `?` shows.'),
      'def build_url(base, path, **params):\n    return base + "/" + path + "?" + str(params)\n', { test: 'assert build_url("https://a.example/", "/v1/items") == "https://a.example/v1/items"\nassert build_url("https://a.example", "v1/items", q="pens & ink", page=2, city=None) == "https://a.example/v1/items?q=pens+%26+ink&page=2", build_url("https://a.example", "v1/items", q="pens & ink", page=2, city=None)\nassert build_url("https://a.example", "x", page=0) == "https://a.example/x?page=0"' },
      [B('`base.rstrip("/")` و`path.lstrip("/")`.', '`base.rstrip("/")` and `path.lstrip("/")`.'), B('احذف ما هو `None` فقط، فالصفر قيمة.', 'Drop only what is `None`; zero is a value.')],
      'from urllib.parse import urlencode\n\ndef build_url(base, path, **params):\n    url = base.rstrip("/") + "/" + path.lstrip("/")\n    query = urlencode({k: v for k, v in params.items() if v is not None})\n    return f"{url}?{query}" if query else url\n'),
    D(B('اكتب `should_retry(method, status, has_key=False)`: أعد `True` إذا كانت الحالة 429 أو 500 أو 502 أو 503 أو 504، **و**كان التكرار آمناً: GET أو PUT أو DELETE، أو POST معه مفتاح تكرار.', 'Write `should_retry(method, status, has_key=False)`: return `True` if the status is 429, 500, 502, 503 or 504 **and** repeating is safe: GET, PUT or DELETE, or a POST with an idempotency key.'),
      'def should_retry(method, status, has_key=False):\n    return status >= 400\n', { test: 'assert should_retry("GET", 503) and should_retry("get", 429) and should_retry("PUT", 500)\nassert not should_retry("GET", 404) and not should_retry("GET", 200) and not should_retry("GET", 501)\nassert not should_retry("POST", 503) and should_retry("POST", 503, has_key=True)\nassert not should_retry("POST", 422, has_key=True)\nassert should_retry("GET", 503) is True and should_retry("POST", 503) is False' },
      [B('شرطان بينهما `and`، ولكل منهما مجموعة.', 'Two conditions with an `and`, and a set for each.'), B('`method.upper()`.', '`method.upper()`.')],
      'def should_retry(method, status, has_key=False):\n    safe = method.upper() in {"GET", "PUT", "DELETE"} or (method.upper() == "POST" and has_key)\n    return status in {429, 500, 502, 503, 504} and safe\n'),
    D(B('اكتب `summarize(lines)`: أسطر سجل خادم مثل `GET /v1/orders 401`. أعد قاموساً يعد كل فئة: `{"2xx": 3, "4xx": 1}`، بترتيب الفئات، وتجاوز الأسطر الأخرى.', 'Write `summarize(lines)`: lines of a server log such as `GET /v1/orders 401`. Return a dictionary that counts each class: `{"2xx": 3, "4xx": 1}`, in the order of the classes, and skip other lines.'),
      'def summarize(lines):\n    return {line.split()[-1]: 1 for line in lines}\n', { test: 'log = ["the shop API is on http://127.0.0.1:8100", "GET /v1/x 404", "GET /v1/products?page=2 200", "POST /v1/orders 201", "", "GET /v1/busy 503", "GET /200 401"]\ngot = summarize(log)\nassert got == {"2xx": 2, "4xx": 2, "5xx": 1}, str(got)\nassert list(got) == ["2xx", "4xx", "5xx"], str(list(got))' },
      [B('نمط: `[A-Z]+ \\S+ (\\d)\\d\\d` مع `fullmatch`.', 'A pattern: `[A-Z]+ \\S+ (\\d)\\d\\d` with `fullmatch`.'), B('`Counter` ثم `dict(sorted(...))`.', '`Counter`, then `dict(sorted(...))`.')],
      'import re\nfrom collections import Counter\n\ndef summarize(lines):\n    found = (re.fullmatch(r"[A-Z]+ \\S+ (\\d)\\d\\d", line) for line in lines)\n    return dict(sorted(Counter(m[1] + "xx" for m in found if m).items()))\n'),
    D(B('اكتب `clean_url(url)`: للسجلات. احذف قيم الخيارات السرية `token` و`key` و`api_key` وضع مكانها `***`، وأبق الباقي كما هو.', 'Write `clean_url(url)`: for logs. Replace the values of the secret options `token`, `key` and `api_key` with `***`, and keep the rest as it is.'),
      'def clean_url(url):\n    return url.split("?")[0]\n', { test: 'assert clean_url("https://a.example/x?page=2&api_key=abc123&city=Abha") == "https://a.example/x?page=2&api_key=***&city=Abha", clean_url("https://a.example/x?page=2&api_key=abc123&city=Abha")\nassert clean_url("https://a.example/x?TOKEN=zz") == "https://a.example/x?TOKEN=***"\nassert clean_url("https://a.example/x?monkey=1") == "https://a.example/x?monkey=1"\nassert clean_url("https://a.example/x") == "https://a.example/x"' },
      [B('`re.sub` مع `([?&](?:token|key|api_key)=)[^&#]*`.', '`re.sub` with `([?&](?:token|key|api_key)=)[^&#]*`.'), B('الاستبدال `\\1***`، والخيار `re.I`.', 'The replacement is `\\1***`, with the option `re.I`.')],
      'import re\n\ndef clean_url(url):\n    return re.sub(r"([?&](?:token|key|api_key)=)[^&#]*", r"\\1***", url, flags=re.I)\n')
  ],
  code: [
    C(B('خادم التدريب لهذا الأسبوع: احفظه باسم shop_api.py', 'The practice server of this week: save it as shop_api.py'),
      `"""A practice API on your own computer: python shop_api.py   (stop it with Ctrl+C)"""
import json
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

TOKEN = "demo-token"                                     # a training value, not a real secret
CITIES = ["Riyadh", "Jeddah", "Abha", "Hail"]
PRODUCTS = [{"id": n, "name": f"Product {n}", "category": "office" if n % 3 else "home", "price": 5 + n * 2.5}
            for n in range(1, 24)]
ORDERS = [{"id": 100 + n, "city": CITIES[n % 4], "total": 40 + n * 15} for n in range(1, 13)]
created, busy, calls = {}, {"count": 0}, []


class Api(BaseHTTPRequestHandler):
    def reply(self, status, data=None, **headers):
        body = b"" if data is None else json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        for name, value in headers.items():
            self.send_header(name.replace("_", "-"), str(value))
        self.end_headers()
        self.wfile.write(body)

    def allowed(self):
        if self.headers.get("Authorization") == f"Bearer {TOKEN}":
            return True
        self.reply(401, {"error": "missing or wrong token"})
        return False

    def do_GET(self):
        url = urlsplit(self.path)
        q = {k: v[0] for k, v in parse_qs(url.query).items()}
        if not all(q.get(k, "1").isdecimal() for k in ("page", "per_page", "cursor")):
            return self.reply(400, {"error": "page, per_page and cursor are numbers"})
        if url.path == "/v1/products":                   # numbered pages
            found = [p for p in PRODUCTS if q.get("category") in (None, p["category"])]
            page, size = max(int(q.get("page", 1)), 1), min(max(int(q.get("per_page", 10)), 1), 10)
            self.reply(200, {"items": found[(page - 1) * size:page * size], "page": page,
                             "pages": -(-len(found) // size), "total": len(found)})
        elif url.path.startswith("/v1/products/"):       # one product
            found = [p for p in PRODUCTS if str(p["id"]) == url.path.rsplit("/", 1)[1]]
            self.reply(200, found[0]) if found else self.reply(404, {"error": "no such product"})
        elif url.path == "/v1/orders" and self.allowed():  # pages with a cursor
            start = int(q.get("cursor", 0))
            more = start + 5 < len(ORDERS)
            self.reply(200, {"data": ORDERS[start:start + 5], "next_cursor": str(start + 5) if more else None})
        elif url.path == "/v1/slow":                     # answers after 3 seconds
            time.sleep(3)
            self.reply(200, {"ok": True})
        elif url.path == "/v1/busy":                     # fails twice, then works
            busy["count"] += 1
            self.reply(200, {"ok": True}) if busy["count"] % 3 == 0 else self.reply(503, {"error": "busy"}, Retry_After=1)
        elif url.path == "/v1/limited":                  # at most 3 calls in 2 seconds
            now = time.monotonic()
            calls[:] = [t for t in calls if now - t < 2] + [now]
            self.reply(200, {"ok": True}) if len(calls) <= 3 else self.reply(429, {"error": "slow down"}, Retry_After=2)
        elif url.path != "/v1/orders":
            self.reply(404, {"error": "no such address"})

    def do_POST(self):
        raw = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        try:
            data = json.loads(raw)
        except ValueError:
            return self.reply(400, {"error": "the body is not JSON"})
        if self.path.startswith(("/webhook/", "/bot")):  # stands for n8n and for Telegram
            print("received:", self.path.split("/")[-1], json.dumps(data, ensure_ascii=False), flush=True)
            return self.reply(200, {"ok": True})
        if self.path != "/v1/orders":
            return self.reply(404, {"error": "no such address"})
        if not self.allowed():
            return
        if not isinstance(data, dict) or not isinstance(data.get("qty"), int) or data["qty"] < 1:
            return self.reply(422, {"error": "qty must be a whole number above 0"})
        key = self.headers.get("Idempotency-Key")
        if key in created:
            return self.reply(200, created[key])         # the same request again: the same order
        order = {"id": 500 + len(created), "product": data.get("product"), "qty": data["qty"]}
        created[key or f"no key {len(created)}"] = order
        self.reply(201, order, Location=f"/v1/orders/{order['id']}")

    def log_message(self, text, *args):
        print(self.command, self.path, args[1], flush=True)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    print("the shop API is on http://127.0.0.1:8100 — stop it with Ctrl+C", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8100), Api).serve_forever()`, { show: 1 }),
    C(B('طلب POST بالمكتبة المدمجة وحدها', 'A POST request with the built-in library alone'),
      `# first run shop_api.py in another window
import json
from urllib.error import HTTPError
from urllib.request import Request, urlopen

def post_json(url, data, token=None):
    """For a small script on a machine where you cannot install anything."""
    headers = {"Content-Type": "application/json", "User-Agent": "stock-script/1.0"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    request = Request(url, data=json.dumps(data).encode("utf-8"), headers=headers, method="POST")
    try:
        with urlopen(request, timeout=10) as r:
            return r.status, json.load(r)
    except HTTPError as e:
        return e.code, json.load(e)

url = "http://127.0.0.1:8100/v1/orders"
print(post_json(url, {"product": 7, "qty": 2}))
print(post_json(url, {"product": 7, "qty": 0}, token="demo-token"))
status, order = post_json(url, {"product": 7, "qty": 2}, token="demo-token")
print(status, order["product"], order["qty"])

# prints
# (401, {'error': 'missing or wrong token'})
# (422, {'error': 'qty must be a whole number above 0'})
# 201 7 2`, {})
  ],
  words: [
    W('HTTP', 'لغة الطلب والرد بين العميل والخادم', 'the language of request and response between a client and a server', 'GET /v1/products HTTP/1.1'),
    W('API', 'أبواب يفتحها برنامج لبرامج أخرى', 'the doors that a program opens to other programs', 'https://api.example.com/v1'),
    W('endpoint', 'عنوان واحد في API، وله فعل', 'one address of an API, with a method', 'POST /v1/orders'),
    W('HTTP header', 'معلومة عن الطلب أو الرد، في سطر', 'a fact about the request or the response, on one line', 'Content-Type: application/json'),
    W('body', 'بيانات الطلب أو الرد نفسها', 'the data of the request or the response itself', '{"qty": 2}'),
    W('status code', 'رقم يقول ماذا حدث للطلب', 'a number that says what became of the request', '404 Not Found'),
    W('query string', 'خيارات بعد علامة الاستفهام في الرابط', 'options after the question mark of a URL', '?page=2&city=Abha'),
    W('idempotent', 'تكراره يترك النتيجة نفسها', 'repeating it leaves the same result', 'GET, PUT, DELETE')
  ],
  read: [
    R('MDN: Overview of HTTP', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview', 'الصورة كلها في صفحة واحدة.', 'The whole picture on one page.'),
    R('MDN: HTTP status codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status', 'المرجع عندما ترى رقماً لا تعرفه.', 'The reference for a number that you do not know.')
  ],
  challenge: B('أضف إلى `shop_api.py` باباً جديداً: `GET /v1/stats` يعيد عدد المنتجات وأرخص سعر وأغلاه. ثم اكتب برنامجاً يطلبه ويطبعه، وجرّبه من المتصفح أيضاً.',
    'Add a new door to `shop_api.py`: `GET /v1/stats` returns the number of products with the lowest and highest price. Then write a program that asks for it and prints it, and try it from the browser too.'),
  quiz: [
    O(B('رتّب أجزاء طلب HTTP كما يسافر.', 'Put the parts of an HTTP request in the order they travel.'), [B('الفعل والمسار', 'The method and path'), B('العناوين', 'The headers'), B('سطر فارغ', 'An empty line'), B('الجسم', 'The body')], B('السطر الفارغ هو العلامة الوحيدة على انتهاء العناوين وبدء البيانات.', 'The empty line is the only sign that the headers ended and the data starts.')),
    Q(B('رد فيه الحالة 401. ما أول ما تفحصه؟', 'A response has the status 401. What do you check first?'), [B('المفتاح: هل أُرسل وهل هو صحيح؟', 'The key: was it sent, and is it right?'), B('الرابط: هل المسار مكتوب كما في التوثيق؟', 'The URL: is the path as in the documentation?'), B('الخادم: هل هو يعمل الآن أم متوقف؟', 'The server: is it up now or down?'), B('السرعة: هل أرسلت كثيراً؟', 'The speed: did you send too many?')], B('401 تعني أن الخادم لم يعرف من أنت. أما 403 فيعرفك ويمنعك.', '401 means that the server did not know who you are. With 403 it knows you and refuses.')),
    T(B('أي رقم حالة يعني «طلبات كثيرة، انتظر»؟', 'Which status code means “too many requests, wait”?'), ['429'], B('ومعه غالباً عنوان `Retry-After` فيه عدد الثواني.', 'It often comes with a `Retry-After` header that has the number of seconds.')),
    Q(B('انقطعت الشبكة بعد إرسال POST لإنشاء طلب. لماذا لا تعيده فوراً؟', 'The network broke after you sent a POST to create an order. Why not send it again at once?'), [B('قد يكون نُفذ، فيصبح طلبان', 'It may have been done, giving two orders'), B('لأن POST لا يعمل إلا مرة كل دقيقة', 'Because a POST works only once a minute'), B('لأن الخادم يرفض أي طلب بعد الانقطاع', 'Because the server refuses all after a break'), B('لأن الجسم ضاع ولا يمكن بناؤه مرة أخرى', 'Because the body is lost and cannot be rebuilt')], B('ابحث أولاً هل أُنشئ، أو أرسله من البداية بمفتاح تكرار.', 'First look if it was created, or send it from the start with an idempotency key.')),
    Q(B('بحث عن `pens & paper` أعاد نتائج `pens` فقط. ما السبب؟', 'A search for `pens & paper` returned the results of `pens` only. Why?'), [B('الرابط بُني دون `urlencode`', 'The URL was built without `urlencode`'), B('الخادم لا يقبل كلمتين في البحث', 'The server takes only one word'), B('الطلب كان GET وليس POST', 'The request was a GET, not a POST'), B('الرد مقطوع بسبب `timeout`', 'The response was cut by the `timeout`')], B('علامة `&` تفصل الخيارات، فقُطعت القيمة عندها. الترميز يجعلها `%26`.', 'The `&` separates options, so it cut the value there. Encoding turns it into `%26`.')),
    Q(B('ما الذي لا تنفع معه إعادة الطلب نفسه؟', 'Which one is not helped by sending the same request again?'), ['422', '503', '429', '502'], B('القيم مرفوضة، وستُرفض في كل مرة حتى تصلحها.', 'The values are refused, and will be each time until you correct them.')),
    T(B('ماذا تعيد `parse_qs("page=2")["page"]`؟ اكتبه كما يطبعه بايثون.', 'What does `parse_qs("page=2")["page"]` return? Write it as Python prints it.'), ["['2']", '["2"]'], B('قائمة، والقيمة فيها نص. المفتاح قد يتكرر في الرابط.', 'A list, with a text in it. A key may repeat in a URL.'), null, 'from urllib.parse import parse_qs\nprint(parse_qs("page=2")["page"])'),
    Q(B('ما الذي يعنيه العنوان `127.0.0.1`؟', 'What does the address `127.0.0.1` mean?'), [B('هذا الجهاز نفسه', 'This same computer'), B('أول جهاز في الشبكة', 'The first computer of the network'), B('خادم بايثون الرسمي', 'The official server of Python'), B('أي جهاز متصل بالإنترنت', 'Any computer on the internet')], B('خادم يستمع عليه لا يصل إليه أحد من خارج جهازك.', 'Nobody outside your computer reaches a server that listens on it.')),
    Q(B('لماذا لا تضع المفتاح السري في الرابط؟', 'Why do you not put a secret key in the URL?'), [B('الروابط تُحفظ في السجلات', 'URLs are kept in logs'), B('الرابط لا يقبل الأرقام', 'A URL does not take digits'), B('المفتاح يصبح أقصر فيه', 'The key becomes shorter in it'), B('GET لا يقبل خيارات', 'GET does not take options')], B('سجل الخادم والوسطاء وتاريخ المتصفح كلها تحفظ الرابط كاملاً. ضعه في عنوان.', 'The server log, the machines on the way and the browser history all keep the full URL. Put it in a header.'))
  ]
};
