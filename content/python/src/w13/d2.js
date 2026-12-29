// Python week 13, day 2 — the requests library: GET with params, what a response holds, POST with JSON, the three errors, Session, testing with a fake session.
// Checked 2026-12-29 on Python 3.14 with requests 2.34.2, its quickstart page (no timeout by default), and open-meteo.com (no key for non-commercial use).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('مكتبة requests', 'The requests library'),
  goal: B('ترسل طلبات القراءة والإنشاء بسطر واحد، وتفحص كل رد قبل استعماله، ولا يتعلق برنامجك أبداً بسبب خادم بطيء.',
    'Send requests that read and create in one line, check each response before you use it, and never let your program hang because of a slow server.'),
  learn: [
    L(B('سطر واحد للقراءة', 'One line to read'),
      B('```\npython -m pip install requests\n```\n\nو`shop_api.py` من اليوم الأول يعمل في نافذة أخرى طوال هذا الأسبوع.\n\n`requests.get(url, params={...}, timeout=10)`:\n\n- `params` قاموس، والمكتبة ترمزه وتضيفه إلى الرابط. وما قيمته `None` لا يُرسل.\n- `r.status_code` رقم الحالة.\n- `r.json()` الجسم بعد تحويله إلى قاموس أو قائمة.\n- `r.text` الجسم نصاً، و`r.content` بايتات، للصور وملفات PDF.\n- `r.headers` عناوين الرد، ولا تهم فيها حالة الحروف.\n- `r.url` الرابط الذي أُرسل فعلاً. اطبعه عندما لا تفهم النتيجة.\n\n**المكتبة ليس لها مهلة من نفسها.** دون `timeout` قد ينتظر برنامجك إلى الأبد، ولا ترى خطأً ولا نتيجة.',
        '```\npython -m pip install requests\n```\n\n`shop_api.py` of day 1 runs in another window all through this week.\n\n`requests.get(url, params={...}, timeout=10)`:\n\n- `params` is a dictionary; the library encodes it and adds it to the URL. What is `None` is not sent.\n- `r.status_code` is the status code.\n- `r.json()` is the body turned into a dictionary or a list.\n- `r.text` is the body as text, and `r.content` as bytes, for images and PDF files.\n- `r.headers` are the headers of the response, where the case of the letters does not matter.\n- `r.url` is the URL that was really sent. Print it when you do not understand the result.\n\n**The library has no time limit of its own.** Without a `timeout` your program may wait forever, and you see neither an error nor a result.'),
      `# first run shop_api.py in another window
import requests

BASE = "http://127.0.0.1:8100/v1"

r = requests.get(f"{BASE}/products", params={"category": "home", "page": 1, "city": None}, timeout=10)
print(r.url)
print(r.status_code, r.headers["content-type"])

data = r.json()
print(data["total"], "products on", data["pages"], "page(s)")
for p in data["items"][:3]:
    print(f"  {p['id']:>3}  {p['name']:<12}{p['price']:>8.2f}")

# prints
# http://127.0.0.1:8100/v1/products?category=home&page=1
# 200 application/json; charset=utf-8
# 7 products on 1 page(s)
#     3  Product 3      12.50
#     6  Product 6      20.00
#     9  Product 9      27.50`),
    L(B('لا تثق بالرد قبل أن تفحصه', 'Do not trust a response before you check it'),
      B('`requests` لا ترفع خطأً مع 404 أو 500. تعطيك الرد وتترك الأمر لك. فمن كتب `r.json()["items"]` مباشرة رأى `KeyError` لا يقول شيئاً عن السبب.\n\nالعادة السليمة بعد كل طلب:\n\n1. `r.raise_for_status()`: ترفع `HTTPError` مع 4xx و5xx، ولا تفعل شيئاً مع النجاح.\n2. `r.json()`: ترفع `requests.JSONDecodeError` إذا لم يكن الجسم JSON.\n\nوالثانية تحدث أكثر مما تظن: صفحة دخول، أو صفحة «الموقع تحت الصيانة» بالحالة 200، وهي HTML. لذلك اطبع أول 200 حرف من `r.text` في رسالة الخطأ.\n\nورسالة `raise_for_status` فيها الرقم والرابط فقط. أما **السبب** ففي الجسم: `{"error": "no such product"}`. الدالة `check` في المثال تجمع الاثنين، وستستعملها بقية الأسبوع.',
        '`requests` raises no error with a 404 or a 500. It gives you the response and leaves it to you. So whoever wrote `r.json()["items"]` directly saw a `KeyError` that says nothing about the cause.\n\nThe right habit after each request:\n\n1. `r.raise_for_status()`: raises an `HTTPError` with 4xx and 5xx, and does nothing on success.\n2. `r.json()`: raises a `requests.JSONDecodeError` if the body is not JSON.\n\nThe second happens more than you think: a sign-in page, or a page saying “down for maintenance” with a status of 200, which is HTML. So put the first 200 characters of `r.text` in the error message.\n\nThe message of `raise_for_status` has only the code and the URL. The **reason** is in the body: `{"error": "no such product"}`. The function `check` in the example joins the two, and you will use it for the rest of the week.'),
      `# first run shop_api.py in another window
import requests

BASE = "http://127.0.0.1:8100/v1"

def check(r):
    """The data of a good response, or an error that says why."""
    try:
        data = r.json()
    except requests.JSONDecodeError:
        raise ValueError(f"{r.status_code}, and not JSON: {r.text[:200]!r}") from None
    if not r.ok:                                       # 400 and above
        reason = data.get("error", data) if isinstance(data, dict) else data
        raise ValueError(f"{r.status_code} from {r.url}: {reason}")
    return data

print(check(requests.get(f"{BASE}/products/7", timeout=10))["name"])

r = requests.get(f"{BASE}/products/99", timeout=10)
print("no error yet:", r.status_code)
try:
    r.raise_for_status()
except requests.HTTPError as e:
    print("raise_for_status:", e)
try:
    check(r)
except ValueError as e:
    print("check:           ", e)

# prints
# Product 7
# no error yet: 404
# raise_for_status: 404 Client Error: Not Found for url: http://127.0.0.1:8100/v1/products/99
# check:            404 from http://127.0.0.1:8100/v1/products/99: no such product`),
    L(B('الإرسال: POST مع JSON', 'Sending: a POST with JSON'),
      B('`requests.post(url, json=data, timeout=10)`: الخيار `json=` يحول القاموس إلى JSON، ويضع `Content-Type: application/json` بنفسه.\n\nوثلاثة خيارات يخلط بينها الناس:\n\n| الخيار | ماذا يرسل | متى |\n|---|---|---|\n| `json=` | JSON في الجسم | معظم خدمات API |\n| `data=` | نموذجاً مثل نماذج صفحات الويب | عندما يطلبه التوثيق |\n| `files=` | ملفاً | رفع صورة أو مستند |\n\nو`data=` مع قاموس لا ترسل JSON، فيرد الخادم 400 أو 422 وأنت تظن أن بياناتك سليمة.\n\nو`headers=` قاموس العناوين. أرسل فيه اسم برنامجك في `User-Agent`، فيعرف صاحب الخدمة من يكلمه.\n\nوبعد الإنشاء تتوقع `201`، والجسم فيه الشيء الذي أُنشئ ورقمه. احفظ هذا الرقم عندك.',
        '`requests.post(url, json=data, timeout=10)`: the option `json=` turns the dictionary into JSON and sets `Content-Type: application/json` by itself.\n\nThree options that people mix up:\n\n| Option | What it sends | When |\n|---|---|---|\n| `json=` | JSON in the body | most APIs |\n| `data=` | a form, like the forms of web pages | when the documentation asks for it |\n| `files=` | a file | uploading an image or a document |\n\n`data=` with a dictionary does not send JSON, so the server answers 400 or 422 while you think that your data is fine.\n\n`headers=` is the dictionary of headers. Send the name of your program in `User-Agent`, so that the owner of the service knows who is calling.\n\nAfter creating something you expect a `201`, with the thing that was made and its number in the body. Keep that number on your side.'),
      `# first run shop_api.py in another window
import requests

URL = "http://127.0.0.1:8100/v1/orders"
headers = {"Authorization": "Bearer demo-token", "User-Agent": "stock-script/1.0"}

r = requests.post(URL, json={"product": 7, "qty": 2}, headers=headers, timeout=10)
print(r.status_code, r.headers["Location"].startswith("/v1/orders/"), r.json()["qty"])

r = requests.post(URL, json={"product": 7, "qty": "two"}, headers=headers, timeout=10)
print(r.status_code, r.json()["error"])

r = requests.post(URL, data={"product": 7, "qty": 2}, headers=headers, timeout=10)      # a form, not JSON
print(r.status_code, r.json()["error"])
print("sent as:", r.request.headers["Content-Type"], "|", r.request.body)

# prints
# 201 True 2
# 422 qty must be a whole number above 0
# 400 the body is not JSON
# sent as: application/x-www-form-urlencoded | product=7&qty=2`),
    L(B('ثلاثة أخطاء، ولكل واحد معنى', 'Three errors, each with its meaning'),
      B('- `requests.ConnectionError`: لم يصل الاتصال. الخادم متوقف، أو العنوان خاطئ، أو لا يوجد إنترنت.\n- `requests.Timeout`: وصل الاتصال ولم يأت الرد في المهلة.\n- `requests.HTTPError`: جاء رد فيه 4xx أو 5xx، من `raise_for_status`.\n\nوكلها أنواع من `requests.RequestException`، فتكفي وحدها عندما لا يهمك الفرق.\n\n**انتبه مع POST.** مع `Timeout` قد يكون الطلب نُفذ والرد تأخر. ومع `ConnectionError` لم يصل غالباً، لكن الاتصال قد ينقطع بعد وصوله. فابحث أولاً في الحالتين.\n\nوالمهلة قد تكون زوجاً: `timeout=(3, 30)` أي 3 ثوان للاتصال و30 لانتظار البيانات. وهي ليست حداً للتنزيل كله، بل لأطول صمت من الخادم.\n\nوما الرقم المناسب؟ ابدأ بـ 10. وللتقارير الثقيلة أكثر. المهم أن يكون هناك رقم.',
        '- `requests.ConnectionError`: the connection was not made. The server is down, the address is wrong, or there is no internet.\n- `requests.Timeout`: the connection was made, and the response did not come in time.\n- `requests.HTTPError`: a response came with 4xx or 5xx, raised by `raise_for_status`.\n\nAll of them are kinds of `requests.RequestException`, which is enough by itself when the difference does not matter to you.\n\n**Take care with a POST.** With a `Timeout` the request may have been done, and the response was late. With a `ConnectionError` it mostly did not arrive, but a connection can also break after it did. So look first in both cases.\n\nThe limit may be a pair: `timeout=(3, 30)` is 3 seconds to connect and 30 to wait for data. It is not a limit on the whole download but on the longest silence of the server.\n\nWhich number is right? Start with 10, and more for heavy reports. What matters is that there is a number.'),
      `# first run shop_api.py in another window
import requests

def try_get(url, timeout):
    try:
        r = requests.get(url, timeout=timeout)
        r.raise_for_status()
        return "ok"
    except requests.Timeout:
        return "no answer in time: maybe later, or a longer limit"
    except requests.ConnectionError:
        return "no connection: wrong address, server down, or no internet"
    except requests.HTTPError as e:
        return f"the server answered {e.response.status_code}"

print(try_get("http://127.0.0.1:8100/v1/products", 5))
print(try_get("http://127.0.0.1:8100/v1/slow", 0.5))
print(try_get("http://127.0.0.1:8199/v1/products", 5))
print(try_get("http://127.0.0.1:8100/v1/nothing", 5))

# prints
# ok
# no answer in time: maybe later, or a longer limit
# no connection: wrong address, server down, or no internet
# the server answered 404`),
    L(B('عميل واحد لكل خدمة، ويمكن اختباره', 'One client for each service, and one you can test'),
      B('لا تنشر `requests.get` في كل ملف. ضع كل ما يخص الخدمة في مكان واحد:\n\n- `requests.Session()` تحمل العناوين المشتركة، وتبقي الاتصال مفتوحاً بين الطلبات، فتكون أسرع. وتغلقها مع `with`.\n- دالة واحدة `call` ترسل وتفحص وتضع المهلة. وبقية الدوال أسماء واضحة: `product(7)` لا رابط طويل.\n- **`session` تأتي من الخارج.** فتمرر في الاختبار كائناً وهمياً يعيد ما تريد، ولا تحتاج إلى خادم ولا إنترنت.\n\nوالأخيرة هي التي تجعل برنامجك قابلاً للاختبار: كيف يتصرف مع 500؟ مع قائمة فارغة؟ لا تنتظر أن تتعطل الخدمة لتعرف.\n\nوالمثال يعمل هنا في الصفحة، لأنه لا يلمس الشبكة.',
        'Do not scatter `requests.get` over every file. Put all that is about the service in one place:\n\n- `requests.Session()` carries the shared headers and keeps the connection open between requests, so it is faster. Close it with a `with`.\n- One function `call` sends, checks and sets the time limit. The rest are clear names: `product(7)` and not a long URL.\n- **The `session` comes from outside.** In a test you pass a fake object that returns what you want, with no server and no internet.\n\nThe last is what makes your program testable: what does it do with a 500? With an empty list? You do not wait for the service to break to find out.\n\nThe example runs here on the page, as it does not touch the network.'),
      `class Shop:
    def __init__(self, session, base):
        self.session, self.base = session, base

    def call(self, method, path, **options):
        r = self.session.request(method, self.base + path, timeout=10, **options)
        if r.status_code >= 400:
            raise RuntimeError(f"{method} {path}: {r.status_code} {r.json().get('error', '')}")
        return r.json()

    def price(self, product_id):
        return self.call("GET", f"/products/{product_id}")["price"]

# ---- the test: no network at all ----
class FakeResponse:
    def __init__(self, status_code, data):
        self.status_code, self.data = status_code, data
    def json(self):
        return self.data

class FakeSession:
    def __init__(self, answers):
        self.answers, self.sent = answers, []
    def request(self, method, url, **options):
        self.sent.append((method, url, options["timeout"]))
        return FakeResponse(*self.answers.pop(0))

fake = FakeSession([(200, {"id": 7, "price": 22.5}), (503, {"error": "busy"})])
shop = Shop(fake, "https://api.example.com/v1")
print(shop.price(7))
try:
    shop.price(8)
except RuntimeError as e:
    print("error:", e)
print(fake.sent[0])
# for real work: with requests.Session() as s: Shop(s, "http://127.0.0.1:8100/v1").price(7)`, null, { run: 1 })
  ],
  practice: [
    P('شغّل المثال الأول واطبع `r.text[:80]`، ثم `type(r.json())`.', 'Run the first example and print `r.text[:80]`, then `type(r.json())`.', 'النص نفسه: مرة حروف، ومرة قاموس.', 'The same text: once as characters, and once as a dictionary.'),
    P('اطلب `/v1/products?page=9`. هل هو خطأ؟', 'Ask for `/v1/products?page=9`. Is it an error?', 'الحالة 200 و`items` فارغة. «لا يوجد شيء» جواب سليم، فافحص القائمة.', 'The status is 200 and `items` is empty. “There is nothing” is a proper answer, so check the list.'),
    P('مرر إلى `check` رد صفحة ويب عادية.', 'Pass the response of an ordinary web page to `check`.', '`200, and not JSON`، ومعه أول الصفحة. هكذا تعرف أنك فتحت العنوان الخاطئ.', '`200, and not JSON`, with the start of the page. This is how you know that you opened the wrong address.'),
    P('غيّر المهلة لـ `/v1/slow` إلى 5.', 'Change the time limit for `/v1/slow` to 5.', '`ok` بعد ثلاث ثوان. لم يكن الخادم معطلاً، بل كان بطيئاً.', '`ok` after three seconds. The server was not broken, only slow.'),
    P('شغّل قالب الطقس تحت هذه الدروس لمدينتك.', 'Run the weather template below these lessons for your city.', 'أول خدمة حقيقية لك، ودون مفتاح.', 'Your first real service, and with no key.'),
    P('أضف إلى `Shop` دالة `create_order` واختبرها بـ `FakeSession`.', 'Add a method `create_order` to `Shop` and test it with the `FakeSession`.', 'افحص في `fake.sent` أن الفعل POST وأن `json` فيه القيم.', 'Check in `fake.sent` that the method is POST and that `json` has the values.')
  ],
  drills: [
    D(B('اكتب `check(r)`: `r` فيه `status_code` و`text` ودالة `json()` ترفع `ValueError` إذا لم يكن JSON. أعد البيانات مع النجاح. وارفع `RuntimeError` فيه رقم الحالة، ومعه `error` من الجسم إن وجد، أو أول 50 حرفاً من النص.', 'Write `check(r)`: `r` has `status_code`, `text`, and a method `json()` that raises a `ValueError` if the body is not JSON. Return the data on success. Otherwise raise a `RuntimeError` with the status code, and with the `error` from the body if there is one, or the first 50 characters of the text.'),
      'def check(r):\n    return r.json()\n', { test: 'import json as _j\nclass _R:\n    def __init__(s, c, t): s.status_code, s.text = c, t\n    def json(s): return _j.loads(s.text)\nassert check(_R(200, \'{"a": 1}\')) == {"a": 1} and check(_R(201, "[]")) == []\nfor r, need in [(_R(404, \'{"error": "no such product"}\'), ["404", "no such product"]), (_R(502, "<html>Bad gateway" + "x" * 99), ["502", "<html>Bad gateway"]), (_R(200, "<html>Sign in"), ["200", "Sign in"]), (_R(400, "[1, 2]"), ["400", "[1, 2]"])]:\n    try:\n        check(r)\n    except RuntimeError as e:\n        assert all(n in str(e) for n in need), str(e)\n        assert "x" * 60 not in str(e), "too long"\n    else:\n        raise AssertionError(f"passed: {r.status_code} {r.text}")' },
      [B('`try: data = r.json()` ثم `except ValueError:` بالنص.', '`try: data = r.json()`, then `except ValueError:` with the text.'), B('الجسم قد يكون قائمة، فافحص `isinstance(data, dict)` قبل `get`.', 'The body may be a list, so check `isinstance(data, dict)` before `get`.')],
      'def check(r):\n    try:\n        data = r.json()\n    except ValueError:\n        raise RuntimeError(f"{r.status_code}, not JSON: {r.text[:50]}") from None\n    if r.status_code >= 400:\n        reason = data.get("error") if isinstance(data, dict) else None\n        raise RuntimeError(f"{r.status_code}: {reason or r.text[:50]}")\n    return data\n'),
    D(B('اكتب `prices(get, ids)`: `get(id)` تعيد قاموساً فيه `price`، أو ترفع `LookupError` إذا لم يوجد المنتج. أعد `(قاموس الأسعار، قائمة ما لم يوجد)`، ولا تطلب الرقم نفسه مرتين.', 'Write `prices(get, ids)`: `get(id)` returns a dictionary with a `price`, or raises a `LookupError` if the product does not exist. Return `(dictionary of prices, list of those not found)`, and never ask for the same number twice.'),
      'def prices(get, ids):\n    return {i: get(i)["price"] for i in ids}, []\n', { test: 'calls = []\ndef get(i):\n    calls.append(i)\n    if i > 90:\n        raise LookupError(i)\n    return {"id": i, "price": i * 2}\nassert prices(get, [3, 99, 3, 5, 99]) == ({3: 6, 5: 10}, [99]), str(calls)\nassert calls == [3, 99, 5], f"asked {calls}"\nassert prices(get, []) == ({}, [])' },
      [B('`dict.fromkeys(ids)` تحذف المكرر وتبقي الترتيب.', '`dict.fromkeys(ids)` removes the repeats and keeps the order.'), B('`try` حول الطلب الواحد، لا حول الحلقة.', 'The `try` goes around one request, not around the loop.')],
      'def prices(get, ids):\n    found, lost = {}, []\n    for i in dict.fromkeys(ids):\n        try:\n            found[i] = get(i)["price"]\n        except LookupError:\n            lost.append(i)\n    return found, lost\n'),
    D(B('اكتب الصنف `FakeSession(answers)`: `answers` قاموس `{(الفعل، الرابط): (الحالة، البيانات)}`. و`request(method, url, **options)` تعيد كائناً فيه `status_code` و`json()`. وغير الموجود حالته 404 وبياناته `{"error": "not found"}`. وتحفظ الطلبات في `sent` أزواجاً.', 'Write the class `FakeSession(answers)`: `answers` is `{(method, url): (status, data)}`. `request(method, url, **options)` returns an object with `status_code` and `json()`. What is not there gets the status 404 and the data `{"error": "not found"}`. It keeps the requests in `sent` as pairs.'),
      'class FakeSession:\n    def __init__(self, answers):\n        self.answers = answers\n', { test: 's = FakeSession({("GET", "https://a/x"): (200, {"n": 1})})\nr = s.request("GET", "https://a/x", timeout=5)\nassert r.status_code == 200 and r.json() == {"n": 1}\nr = s.request("POST", "https://a/x", json={"q": 1})\nassert r.status_code == 404 and r.json() == {"error": "not found"}\nassert s.sent == [("GET", "https://a/x"), ("POST", "https://a/x")], str(s.sent)' },
      [B('صنف صغير ثان للرد: `status_code` و`json`.', 'A second small class for the response: `status_code` and `json`.'), B('`self.answers.get((method, url), (404, {"error": "not found"}))`', '`self.answers.get((method, url), (404, {"error": "not found"}))`')],
      'class FakeResponse:\n    def __init__(self, status_code, data):\n        self.status_code, self.data = status_code, data\n\n    def json(self):\n        return self.data\n\n\nclass FakeSession:\n    def __init__(self, answers):\n        self.answers, self.sent = answers, []\n\n    def request(self, method, url, **options):\n        self.sent.append((method, url))\n        return FakeResponse(*self.answers.get((method, url), (404, {"error": "not found"})))\n'),
    D(B('اكتب `join(orders, customers)`: من ردين، `orders` قائمة فيها `id` و`customer_id` و`total`، و`customers` قائمة فيها `id` و`name`. أعد قائمة `{"order", "name", "total"}` مرتبة من الأكبر إلى الأصغر، وللعميل غير الموجود `"unknown"`.', 'Write `join(orders, customers)`: from two responses, `orders` is a list with `id`, `customer_id` and `total`, and `customers` a list with `id` and `name`. Return a list of `{"order", "name", "total"}` from the biggest to the smallest, with `"unknown"` for a customer that is not there.'),
      'def join(orders, customers):\n    return [{"order": o["id"], "name": c["name"], "total": o["total"]} for o in orders for c in customers]\n', { test: 'o = [{"id": 1, "customer_id": 7, "total": 50}, {"id": 2, "customer_id": 9, "total": 80}, {"id": 3, "customer_id": 7, "total": 60}]\nc = [{"id": 7, "name": "Sara"}, {"id": 8, "name": "Omar"}]\nassert join(o, c) == [{"order": 2, "name": "unknown", "total": 80}, {"order": 3, "name": "Sara", "total": 60}, {"order": 1, "name": "Sara", "total": 50}], str(join(o, c))\nassert join([], c) == []' },
      [B('ابنِ قاموساً `{id: name}` مرة واحدة.', 'Build a dictionary `{id: name}` once.'), B('`sorted(..., key=lambda x: x["total"], reverse=True)`', '`sorted(..., key=lambda x: x["total"], reverse=True)`')],
      'def join(orders, customers):\n    names = {c["id"]: c["name"] for c in customers}\n    rows = [{"order": o["id"], "name": names.get(o["customer_id"], "unknown"), "total": o["total"]} for o in orders]\n    return sorted(rows, key=lambda r: r["total"], reverse=True)\n'),
    D(B('اكتب `explain(error, method)`: `error` أحد النصوص `"connection"` و`"timeout"` و`"http"`. أعد `"retry"` أو `"look first"` أو `"fix"`: مع `"connection"` و`"timeout"` أعد المحاولة، إلا إذا كان الفعل POST أو PATCH فابحث أولاً، ومع `"http"` أصلح. وغير ذلك `ValueError`.', 'Write `explain(error, method)`: `error` is one of the texts `"connection"`, `"timeout"` and `"http"`. Return `"retry"`, `"look first"` or `"fix"`: with `"connection"` and `"timeout"` retry, unless the method is POST or PATCH, where you look first; with `"http"` fix. Anything else is a `ValueError`.'),
      'def explain(error, method):\n    return "retry"\n', { test: 'assert explain("connection", "GET") == "retry" and explain("timeout", "GET") == "retry"\nassert explain("timeout", "POST") == "look first" and explain("connection", "POST") == "look first" and explain("timeout", "patch") == "look first"\nassert explain("http", "GET") == "fix"\ntry:\n    explain("dns", "GET")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("dns passed")' },
      [B('`match error:` أو `if` متتالية.', '`match error:`, or a chain of `if`.'), B('`method.upper() in {"POST", "PATCH"}`', '`method.upper() in {"POST", "PATCH"}`')],
      'def explain(error, method):\n    if error in {"connection", "timeout"}:\n        return "look first" if method.upper() in {"POST", "PATCH"} else "retry"\n    if error == "http":\n        return "fix"\n    raise ValueError(f"unknown error: {error}")\n')
  ],
  code: [
    C(B('طقس مدينتك من خدمة حقيقية دون مفتاح', 'The weather of your city from a real service with no key'),
      `# open-meteo.com: no key for non-commercial use, up to 10,000 calls a day
import requests

CITIES = {"Riyadh": (24.71, 46.68), "Jeddah": (21.49, 39.19), "Abha": (18.22, 42.51)}

def weather(city):
    lat, lon = CITIES[city]
    r = requests.get("https://api.open-meteo.com/v1/forecast", timeout=10, params={
        "latitude": lat, "longitude": lon, "timezone": "Asia/Riyadh",
        "current": "temperature_2m,wind_speed_10m", "daily": "temperature_2m_max,temperature_2m_min", "forecast_days": 1})
    r.raise_for_status()
    data = r.json()
    now, day = data["current"], data["daily"]
    return (f"{city}: {now['temperature_2m']} °C now, wind {now['wind_speed_10m']} km/h, "
            f"today {day['temperature_2m_min'][0]} to {day['temperature_2m_max'][0]} °C")

for city in CITIES:
    try:
        print(weather(city))
    except requests.RequestException as e:
        print(f"{city}: no data ({type(e).__name__})")`, { show: 1 }),
    C(B('تنزيل ملف كبير بأمان', 'Download a big file safely'),
      `# first run shop_api.py in another window
import os
from pathlib import Path
import requests

def download(url, path, limit=200_000_000):
    """Writes to a .part file first: a broken download never looks like a finished one."""
    path, size = Path(path), 0
    part = path.with_name(path.name + ".part")
    try:
        with requests.get(url, stream=True, timeout=(5, 30)) as r, open(part, "wb") as f:   # stream: not all in memory
            r.raise_for_status()
            for chunk in r.iter_content(64 * 1024):
                size += len(chunk)
                if size > limit:
                    raise ValueError(f"bigger than {limit:,} bytes: stopped")
                f.write(chunk)
        os.replace(part, path)
    finally:
        part.unlink(missing_ok=True)
    return size

print(download("http://127.0.0.1:8100/v1/products", "products.json") > 500, Path("products.json").exists())
for url, limit in [("http://127.0.0.1:8100/v1/nothing", 10_000), ("http://127.0.0.1:8100/v1/products", 100)]:
    try:
        download(url, "second.json", limit)
    except (requests.HTTPError, ValueError) as e:
        print("no file:", e)
print(sorted(p.name for p in Path(".").glob("*.json*")))

# prints
# True True
# no file: 404 Client Error: Not Found for url: http://127.0.0.1:8100/v1/nothing
# no file: bigger than 100 bytes: stopped
# ['products.json']`, {})
  ],
  words: [
    W('requests', 'مكتبة HTTP الأشهر في بايثون', 'the best-known HTTP library of Python', 'requests.get(url, timeout=10)'),
    W('params', 'خيارات الرابط في قاموس', 'the options of the URL in a dictionary', 'params={"page": 2}'),
    W('raise_for_status', 'ترفع خطأً مع 4xx و5xx', 'raises an error with 4xx and 5xx', 'r.raise_for_status()'),
    W('ConnectionError', 'لم يصل الاتصال إلى الخادم', 'the connection did not reach the server', 'except requests.ConnectionError:'),
    W('Session', 'اتصال وعناوين مشتركة بين طلبات', 'a connection and headers shared between requests', 'with requests.Session() as s:'),
    W('User-Agent', 'عنوان فيه اسم البرنامج الذي يطلب', 'a header with the name of the program that asks', 'User-Agent: stock-script/1.0'),
    W('fake session', 'كائن يحل محل الشبكة في الاختبار', 'an object that takes the place of the network in a test', 'Shop(FakeSession([...]), base)')
  ],
  read: [
    R('Requests: Quickstart', 'https://requests.readthedocs.io/en/latest/user/quickstart/', 'كل ما في هذا اليوم، بأمثلة أصحاب المكتبة.', 'All of this day, in examples by the makers of the library.'),
    R('Open-Meteo: documentation', 'https://open-meteo.com/en/docs', 'اختر المتغيرات في الصفحة، وانسخ الرابط الذي تبنيه لك.', 'Choose the variables on the page, and copy the URL that it builds for you.')
  ],
  challenge: B('اكتب `city_report.py`: يأخذ أسماء مدن من ملف CSV، ويطلب طقس كل واحدة، ويكتب Excel مرتباً من الأحر إلى الأبرد. ومدينة فشل طلبها تظهر في الورقة بسببها، ولا توقف الباقي. واختبر الدوال بـ `FakeSession`.',
    'Write `city_report.py`: it takes city names from a CSV file, asks for the weather of each, and writes an Excel file from the hottest to the coldest. A city whose request failed shows in the sheet with its reason and does not stop the rest. Test the functions with a `FakeSession`.'),
  quiz: [
    Q(B('كتبت `requests.get(url)` فقط، والخادم لا يرد. ماذا يحدث؟', 'You wrote only `requests.get(url)`, and the server does not answer. What happens?'), [B('قد ينتظر البرنامج إلى الأبد', 'The program may wait forever'), B('يتوقف بعد 10 ثوان بخطأ', 'It stops after 10 seconds'), B('يعيد رداً فيه الحالة 408', 'It returns a response with 408'), B('يعيد المحاولة ثلاث مرات', 'It tries three more times')], B('ليس للمكتبة مهلة من نفسها. اكتب `timeout` في كل طلب.', 'The library has no limit of its own. Write a `timeout` in every request.')),
    Q(B('الخادم رد بـ 404، ثم كتبت `r.json()["name"]`. ماذا ترى غالباً؟', 'The server answered 404, and then you wrote `r.json()["name"]`. What do you mostly see?'), ['KeyError', 'HTTPError', 'ConnectionError', 'Timeout'], B('الرد فيه `{"error": ...}` وليس فيه `name`. افحص الحالة أولاً لترى السبب الحقيقي.', 'The response has `{"error": ...}` and no `name`. Check the status first to see the real cause.')),
    T(B('أي خيار في `requests.post` يرسل قاموساً بصيغة JSON ويضع نوع المحتوى؟', 'Which option of `requests.post` sends a dictionary as JSON and sets the content type?'), ['json', 'json='], B('أما `data=` فترسل نموذجاً مثل نماذج صفحات الويب.', '`data=` sends a form instead, like the forms of web pages.')),
    Q(B('`r.json()` رفعت `JSONDecodeError` والحالة 200. ما الاحتمال الأقرب؟', '`r.json()` raised a `JSONDecodeError` and the status is 200. What is most likely?'), [B('الجسم صفحة HTML', 'The body is an HTML page'), B('القاموس أكبر من الحد المسموح', 'The dictionary is above the limit'), B('الخادم متوقف تماماً عن العمل', 'The server is completely down'), B('نسيت `params` في الطلب', 'You forgot the `params`')], B('صفحة دخول أو صيانة. اطبع `r.text[:200]` وسترى.', 'A sign-in or maintenance page. Print `r.text[:200]` and you will see.')),
    Q(B('طلب POST انتهى بـ `Timeout`. ما الذي تعرفه يقيناً؟', 'A POST ended with a `Timeout`. What do you know for certain?'), [B('لم يصل الرد في المهلة', 'No response came in time'), B('لم يُنفذ الطلب في الخادم', 'The server did not do it'), B('نُفذ الطلب مرة واحدة', 'The server did it once'), B('العنوان مكتوب خطأ', 'The address is wrong')], B('قد يكون نُفذ وقد لا يكون. ابحث قبل الإعادة، أو استعمل مفتاح تكرار.', 'It may have been done or not. Look before you repeat, or use an idempotency key.')),
    T(B('أي صنف في `requests` يجمع كل أخطاء المكتبة تحته؟', 'Which class of `requests` has all of the errors of the library under it?'), ['RequestException', 'requests.RequestException'], B('استعمله عندما يكون التصرف واحداً مهما كان السبب.', 'Use it when what you do is the same, whatever the cause.')),
    Q(B('لماذا تأخذ `Shop` الكائن `session` من الخارج؟', 'Why does `Shop` take the `session` from outside?'), [B('لتختبرها بكائن وهمي', 'To test it with a fake one'), B('لأن بايثون تمنع بناءه في الداخل', 'Python forbids making it inside'), B('ليصبح لكل طلب اتصال جديد', 'To open a connection for each request'), B('لتخفي كلمة المرور', 'To hide the password')], B('الصنف لا يعرف هل يكلم خادماً أم اختباراً، فتجرب حالات لا تستطيع صنعها في الحقيقة.', 'The class does not know if it talks to a server or a test, so you can try cases that you cannot make happen for real.')),
    Q(B('ما الذي تحدده `timeout=(3, 30)`؟', 'What does `timeout=(3, 30)` set?'), [B('3 للاتصال، و30 لانتظار البيانات', '3 to connect, and 30 to wait for data'), B('من 3 إلى 30 محاولة قبل التوقف', 'From 3 to 30 tries before it stops'), B('3 طلبات كل 30 ثانية', '3 requests every 30 seconds'), B('30 ثانية للتنزيل كله مهما كبر', '30 seconds for a whole download')], B('الرقم الثاني لأطول صمت من الخادم، وليس لمدة التنزيل كله.', 'The second number is the longest silence of the server, not the time of the whole download.')),
    O(B('رتّب ما تفعله بعد كل طلب.', 'Put in order what you do in each request.'), [B('أرسله مع `timeout`', 'Send it with a `timeout`'), B('افحص رقم الحالة', 'Check the status code'), B('حول الجسم من JSON', 'Turn the body from JSON'), B('تأكد أن المفاتيح التي تريدها موجودة', 'Make sure the keys you want are there'), B('استعمل البيانات', 'Use the data')], B('كل خطوة تحمي التي بعدها، والخطأ يظهر في مكانه لا بعد عشرة أسطر.', 'Each step protects the next, and an error shows in its place and not ten lines later.'))
  ]
};
