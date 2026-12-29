// Python week 13, day 3 — proving who you are: API key, Bearer, Basic; keeping secrets out of code and logs; OAuth2 tokens that expire; signatures with HMAC.
// Checked 2026-12-29 on Python 3.14 with requests 2.34.2; the signature test values are the ones on GitHub's page on validating webhook deliveries.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المفاتيح والتوقيع', 'Keys and signatures'),
  goal: B('تثبت للخدمة من أنت بالطريقة التي تطلبها، ولا يخرج سرك إلى الكود أو السجلات، وتتأكد أن الرسالة التي وصلتك من صاحبها فعلاً.',
    'Prove who you are to a service in the way it asks, keep your secret out of the code and the logs, and make sure that a message you received is really from who it says.'),
  learn: [
    L(B('ثلاث طرق لتقول من أنت', 'Three ways to say who you are'),
      B('أكثر الخدمات تستعمل واحدة من هذه، والتوثيق يقول لك أيها، في صفحة اسمها Authentication:\n\n1. **مفتاح API** في عنوان خاص بالخدمة: `X-API-Key: abc`.\n2. **رمز Bearer:** `Authorization: Bearer abc`. الأكثر انتشاراً.\n3. **Basic:** اسم وكلمة مرور في عنوان واحد. في requests تكتب `auth=("user", "pass")`.\n\nوانتبه إلى الثالثة: `Basic` تحول النص إلى base64، وهذا **ترميز وليس تشفيراً**. من يرى العنوان يفكه في ثانية. الذي يحمي الثلاثة هو `https`.\n\nو401 تعني أن المفتاح لم يصل أو أنه خاطئ. وأكثر الأسباب: نسيت كلمة `Bearer`، أو مسافة زائدة في آخر المفتاح بعد النسخ، أو مفتاح بيئة التجربة مع عنوان البيئة الحقيقية.',
        'Most services use one of these, and the documentation says which, on a page called Authentication:\n\n1. **An API key** in a header of the service: `X-API-Key: abc`.\n2. **A Bearer token:** `Authorization: Bearer abc`. The most common.\n3. **Basic:** a name and password in one header. In requests you write `auth=("user", "pass")`.\n\nTake care with the third: `Basic` turns the text into base64, which is an **encoding and not encryption**. Whoever sees the header opens it in a second. What protects all three is `https`.\n\nA 401 means that the key did not arrive or is wrong. The most common causes: you forgot the word `Bearer`, there is an extra space at the end of the key after copying, or a key of the trial environment went to the address of the real one.'),
      `import base64

def auth_header(kind, secret, user=""):
    secret = secret.strip()                         # the space that came with the copy
    if not secret:
        raise ValueError("the key is empty")
    if kind == "bearer":
        return {"Authorization": f"Bearer {secret}"}
    if kind == "key":
        return {"X-API-Key": secret}
    if kind == "basic":
        return {"Authorization": "Basic " + base64.b64encode(f"{user}:{secret}".encode()).decode()}
    raise ValueError(f"unknown kind: {kind}")

print(auth_header("bearer", " demo-token \\n"))
print(auth_header("key", "demo-key"))
basic = auth_header("basic", "demo-pass", user="sara")
print(basic)
print("anybody can read it:", base64.b64decode(basic["Authorization"].split()[1]).decode())`, null, { run: 1 }),
    L(B('السر لا يدخل الكود ولا السجل', 'A secret goes neither in the code nor in the log'),
      B('تعلمت في الأسبوع السابع ملف `.env`. والآن قواعد العمل مع المفاتيح:\n\n1. **الكود يقرأ من البيئة** ويتوقف برسالة واضحة إذا غاب المفتاح.\n2. **لا تطبعه.** حتى في التجربة. وإذا احتجت أن تعرف أي مفتاح يعمل فاطبع آخر أربعة أحرف.\n3. **أقل صلاحية تكفي.** برنامج يقرأ الطلبات لا يحتاج إلى مفتاح يحذفها.\n4. **مفتاح لكل برنامج**، فتلغي واحداً دون أن تتوقف البقية.\n5. **تسرب؟ ألغه أولاً** من لوحة الخدمة، ثم ابحث كيف تسرب. حذفه من الكود لا يكفي، لأن Git يحتفظ بالتاريخ.\n\nوالسر يتسرب من مكان لا تتوقعه: رسالة خطأ فيها العناوين كلها، أو كائن طبعته في السجل. الصنف `Secret` في المثال يخفي نفسه عند الطباعة، ولا يعطي القيمة إلا لمن يطلبها صراحة.',
        'You learnt the `.env` file in week 7. Now the rules for work with keys:\n\n1. **The code reads from the environment** and stops with a clear message if the key is not there.\n2. **Do not print it**, not even in a trial. If you need to know which key is in use, print its last four characters.\n3. **The least permission that is enough.** A program that reads orders does not need a key that deletes them.\n4. **One key for each program**, so that you cancel one and the others go on.\n5. **Leaked? Cancel it first** in the panel of the service, then find out how. Deleting it from the code is not enough, as Git keeps the history.\n\nA secret leaks from where you do not expect: an error message with all of the headers in it, or an object that you printed to the log. The class `Secret` in the example hides itself when printed, and gives its value only to whoever asks for it by name.'),
      `import os

class Secret:
    def __init__(self, value):
        self._value = value
    def reveal(self):
        return self._value
    def __repr__(self):
        return f"Secret(…{self._value[-4:]})" if len(self._value) >= 12 else "Secret(…)"

def need(name):
    value = os.environ.get(name, "").strip()
    if not value:
        raise SystemExit(f"{name} is not set: copy .env.example to .env and fill it in")
    return Secret(value)

os.environ["SHOP_TOKEN"] = "demo-token-7431"         # on your computer this comes from .env
token = need("SHOP_TOKEN")
settings = {"base": "https://api.example.com", "token": token}
print("log:", settings)                              # printed by mistake, and nothing leaked
print("sent:", f"Bearer {token.reveal()}" == "Bearer demo-token-7431")

try:
    need("TELEGRAM_TOKEN")
except SystemExit as e:
    print("stopped:", e)`, null, { run: 1 }),
    L(B('مفتاح في Session: مرة واحدة', 'A key in a Session: once'),
      B('ضع المفتاح في `session.headers` مرة واحدة، فيذهب مع كل طلب من هذه الـ session.\n\nوثلاثة أمور:\n\n- **Session لكل خدمة.** لو استعملت واحدة لخدمتين أرسلت مفتاح الأولى إلى الثانية.\n- **التحويل إلى موقع آخر** (3xx): المكتبة تحذف `Authorization` عندما يتغير الخادم، لكنها لا تعرف أن `X-API-Key` سر. فكن حذراً مع الروابط التي تأتيك من الردود.\n- **لا تُوقف فحص الشهادة.** ستجد في الإنترنت من ينصح بـ `verify=False` عند خطأ `SSLError`. هذا يفتح الباب لمن يقف في منتصف الطريق ويأخذ مفتاحك. أصلح السبب: ساعة الجهاز، أو شهادات قديمة، أو شهادة شركتك.\n\nوالمثال يجرب خادم التدريب دون مفتاح، ثم بمفتاح خاطئ، ثم بالصحيح.',
        'Put the key in `session.headers` once, and it goes with every request of that session.\n\nThree things:\n\n- **One session for each service.** If you use one for two services, you send the key of the first to the second.\n- **A redirect to another site** (3xx): the library drops `Authorization` when the server changes, but it does not know that `X-API-Key` is a secret. So take care with URLs that come to you in responses.\n- **Do not turn off the certificate check.** You will find people on the internet who suggest `verify=False` for an `SSLError`. That opens the door to whoever stands in the middle and takes your key. Mend the cause: the clock of the computer, old certificates, or the certificate of your company.\n\nThe example tries the practice server with no key, then with a wrong one, then with the right one.'),
      `# first run shop_api.py in another window
import requests

URL = "http://127.0.0.1:8100/v1/orders"

def first_orders(token):
    with requests.Session() as s:
        if token:
            s.headers["Authorization"] = f"Bearer {token}"
        r = s.get(URL, timeout=10)
        return r.status_code, len(r.json().get("data", [])), r.json().get("error", "")

for token in (None, "wrong", "demo-token"):
    print(f"{token!s:<11}", first_orders(token))

r = requests.get(URL, auth=("sara", "demo-pass"), timeout=10)          # Basic, which this server does not take
print("Basic:     ", r.status_code, "| sent:", r.request.headers["Authorization"][:6] + "…")

# prints
# None        (401, 0, 'missing or wrong token')
# wrong       (401, 0, 'missing or wrong token')
# demo-token  (200, 5, '')
# Basic:      401 | sent: Basic …`),
    L(B('OAuth2: مفتاح يعيش ساعة', 'OAuth2: a key that lives an hour'),
      B('كيف يقرأ برنامج جداولك في Google دون أن تعطيه كلمة مرورك؟ **OAuth2**:\n\n1. البرنامج يرسلك إلى صفحة Google، وأنت توافق على صلاحية محددة.\n2. تعود Google بـ **رمز وصول** (access token) قصير العمر، نحو ساعة، و**رمز تجديد** (refresh token) طويل العمر.\n3. البرنامج يرسل رمز الوصول كأي Bearer. وعندما ينتهي يأخذ جديداً برمز التجديد، ولا يسألك.\n\nهذه الخطوات في متصفح، و n8n يعملها لك في صفحة Credentials. وفي بايثون استعمل المكتبة الرسمية للخدمة، ولا تكتبها بيدك.\n\nوهناك شكل أبسط تكتبه بنفسك، لبرنامج يعمل باسمه هو: ترسل `client_id` و`client_secret` إلى عنوان الرموز، فيعود رمز ومعه `expires_in` بالثواني.\n\nوالمطلوب منك: **احفظ الرمز واستعمله حتى يقترب انتهاؤه**. طلب رمز جديد مع كل نداء بطيء، وبعض الخدمات تمنعه.',
        'How does a program read your sheets at Google without your password? **OAuth2**:\n\n1. The program sends you to a page of Google, where you agree to a certain permission.\n2. Google returns an **access token** with a short life, about an hour, and a **refresh token** with a long one.\n3. The program sends the access token like any Bearer. When it ends, the program takes a new one with the refresh token and does not ask you.\n\nThese steps go through a browser; n8n does them for you on its Credentials page. In Python use the official library of the service and do not write them by hand.\n\nThere is a simpler form that you do write, for a program that acts in its own name: you send a `client_id` and a `client_secret` to the token address, and a token comes back with `expires_in` in seconds.\n\nWhat you have to do: **keep the token and use it until it is close to its end**. Asking for a new one with each call is slow, and some services forbid it.'),
      `import time

class Token:
    """Keeps an access token, and asks for a new one a minute before it ends."""
    def __init__(self, fetch, clock=time.monotonic):
        self.fetch, self.clock = fetch, clock
        self.value, self.ends = None, 0
    def get(self):
        if self.value is None or self.clock() >= self.ends - 60:
            data = self.fetch()
            self.value, self.ends = data["access_token"], self.clock() + data["expires_in"]
        return self.value

# ---- a test with a clock that we move by hand ----
asked = []
def fetch():                                  # for real: requests.post(TOKEN_URL, data={...}, timeout=10).json()
    asked.append(1)
    return {"access_token": f"t{len(asked)}", "expires_in": 3600}

now = [0]
token = Token(fetch, clock=lambda: now[0])
for now[0] in (0, 10, 3000, 3539, 3540, 5000):
    print(f"second {now[0]:>4}: {token.get()}")
print("asked the service", len(asked), "times")`, null, { run: 1 }),
    L(B('من أرسل هذا؟ التوقيع بـ HMAC', 'Who sent this? Signing with HMAC'),
      B('خدمة تنادي عنوانك عندما يحدث شيء: «دُفعت الفاتورة». هذا **webhook**. وعنوانك على الإنترنت، فيستطيع أي أحد أن يرسل إليه «دُفعت الفاتورة».\n\nالحل **توقيع**: بينك وبين الخدمة سر مشترك. تحسب الخدمة `HMAC` من السر وجسم الرسالة، وترسل الناتج في عنوان. وأنت تحسبه بالطريقة نفسها وتقارن. من لا يعرف السر لا يستطيع أن يصنع توقيعاً صحيحاً، ومن غيّر حرفاً في الجسم أفسده.\n\nأربع قواعد:\n\n1. احسب من **البايتات كما وصلت**، قبل `json.loads`. إعادة الكتابة قد تغير مسافة، فيفشل التوقيع.\n2. قارن بـ `hmac.compare_digest` لا بـ `==`، لأن زمنها لا يكشف كم حرفاً صح.\n3. ارفض قبل أن تقرأ المحتوى.\n4. رسالة سليمة قد تُرسل **مرتين**. احفظ رقمها وتجاوز المكرر.\n\nوالقيم في المثال من صفحة GitHub نفسها، فتتأكد أن دالتك مطابقة.',
        'A service calls your address when something happens: “the invoice was paid”. This is a **webhook**. Your address is on the internet, so anybody can send “the invoice was paid” to it.\n\nThe cure is a **signature**: you and the service share a secret. The service computes an `HMAC` from the secret and the body of the message, and sends the result in a header. You compute it the same way and compare. Whoever does not know the secret cannot make a right signature, and whoever changed a letter of the body spoiled it.\n\nFour rules:\n\n1. Compute from **the bytes as they came**, before `json.loads`. Writing them again may change a space, and the signature fails.\n2. Compare with `hmac.compare_digest` and not with `==`, as its time does not give away how many characters were right.\n3. Refuse before you read the content.\n4. A good message may be sent **twice**. Keep its number and skip a repeat.\n\nThe values in the example are from the page of GitHub itself, so you can be sure that your function agrees.'),
      `import hashlib
import hmac

def sign(secret, body):
    return "sha256=" + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()

def is_real(secret, body, header):
    return hmac.compare_digest(sign(secret, body), header or "")

secret, body = "It's a Secret to Everybody", b"Hello, World!"
header = "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17"     # from the page of GitHub

print("as sent:       ", is_real(secret, body, header))
print("body changed:  ", is_real(secret, b"Hello, World?", header))
print("wrong secret:  ", is_real("guess", body, header))
print("no signature:  ", is_real(secret, body, None))

import json
raw = b'{"paid":true, "id":7}'
again = json.dumps(json.loads(raw)).encode()
print("written again: ", sign(secret, raw) == sign(secret, again), raw, "->", again)`, null, { run: 1 })
  ],
  practice: [
    P('أضف مسافة في آخر المفتاح في مثال الخادم، دون `strip`.', 'Add a space at the end of the key in the server example, with no `strip`.', '401، مع أن المفتاح يبدو صحيحاً. ومع سطر جديد `\\n` في آخره: خطأ `InvalidHeader`. لهذا نبدأ بـ `strip`.', 'A 401, though the key looks right. With a new line `\\n` at its end: an `InvalidHeader` error. This is why we start with `strip`.'),
    P('اكتب مفتاحاً خاطئاً لخدمة تعرفها واقرأ جسم الرد 401.', 'Use a wrong key for a service that you know and read the body of the 401.', 'كثير من الخدمات تقول لك ما الناقص بالضبط.', 'Many services tell you exactly what is missing.'),
    P('اطبع `settings` من مثال الأسرار بعد أن تضع النص مكان `Secret`.', 'Print the `settings` of the secrets example after putting the plain text in place of the `Secret`.', 'ظهر المفتاح كاملاً. هكذا يصل إلى ملف السجل.', 'The whole key shows. This is how it reaches a log file.'),
    P('غيّر `expires_in` إلى 30 في مثال الرمز.', 'Change `expires_in` to 30 in the token example.', 'يطلب رمزاً مع كل نداء، لأن هامش الدقيقة أكبر من عمره. فكر في هامش نسبي.', 'It asks for a token with each call, as the margin of a minute is longer than its life. Think of a margin in proportion.'),
    P('غيّر حرفاً واحداً في `header` في مثال التوقيع.', 'Change one character of the `header` in the signature example.', '`False`. لا يوجد «قريب من الصحيح» في التوقيع.', '`False`. There is no “nearly right” in a signature.'),
    P('ابحث في مشاريعك القديمة عن `token =` و`password =` في الكود.', 'Search your old projects for `token =` and `password =` in the code.', 'أي مفتاح حقيقي تجده: ألغه من لوحة الخدمة اليوم، ثم انقله إلى `.env`.', 'Any real key that you find: cancel it in the panel of the service today, then move the new one to `.env`.')
  ],
  drills: [
    D(B('اكتب `verify(secret, body, header)`: `body` بايتات، و`header` مثل `sha256=<hex>` أو `None`. أعد `True` فقط إذا كان التوقيع صحيحاً. وحروف hex قد تأتي كبيرة.', 'Write `verify(secret, body, header)`: `body` is bytes, and `header` is like `sha256=<hex>` or `None`. Return `True` only if the signature is right. The hex may come in capitals.'),
      'import hashlib, hmac\n\ndef verify(secret, body, header):\n    return header.startswith("sha256=")\n', { test: 'h = "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17"\ns = "It\'s a Secret to Everybody"\nassert verify(s, b"Hello, World!", h) is True\nassert verify(s, b"Hello, World!", "sha256=" + h[7:].upper()) is True\nfor bad in (None, "", h[7:], "md5=" + h[7:], h[:-1] + "8", "sha256="):\n    assert verify(s, b"Hello, World!", bad) is False, f"passed {bad!r}"\nassert verify("x", b"Hello, World!", h) is False' },
      [B('`(header or "").partition("=")` تعطي النوع والقيمة.', '`(header or "").partition("=")` gives the kind and the value.'), B('`hmac.compare_digest(good, value.lower())`', '`hmac.compare_digest(good, value.lower())`')],
      'import hashlib, hmac\n\ndef verify(secret, body, header):\n    kind, _, value = (header or "").partition("=")\n    good = hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()\n    return kind == "sha256" and hmac.compare_digest(good, value.lower())\n'),
    D(B('اكتب `mask(headers)`: نسخة من قاموس العناوين للسجل. قيم `Authorization` و`X-API-Key` و`Cookie` تصبح `***`، ومع `Authorization` تبقى أول كلمة: `Bearer ***`. حالة الحروف لا تهم، والأصل لا يتغير.', 'Write `mask(headers)`: a copy of the dictionary of headers for the log. The values of `Authorization`, `X-API-Key` and `Cookie` become `***`, and `Authorization` keeps its first word: `Bearer ***`. The case of the names does not matter, and the original does not change.'),
      'def mask(headers):\n    headers["Authorization"] = "***"\n    return headers\n', { test: 'h = {"authorization": "Bearer abc.def", "Accept": "text/html", "X-Api-Key": "k-1", "COOKIE": "id=5"}\nm = mask(h)\nassert m == {"authorization": "Bearer ***", "Accept": "text/html", "X-Api-Key": "***", "COOKIE": "***"}, str(m)\nassert h["X-Api-Key"] == "k-1", "the original changed"\nassert mask({"Authorization": "abc"}) == {"Authorization": "***"}, "a value with no kind is all secret"' },
      [B('ابنِ قاموساً جديداً في حلقة.', 'Build a new dictionary in a loop.'), B('إذا كانت القيمة كلمة واحدة فكلها سر.', 'If the value is one word, all of it is secret.')],
      'def mask(headers):\n    out = {}\n    for name, value in headers.items():\n        low = name.lower()\n        if low == "authorization" and " " in value:\n            value = value.split()[0] + " ***"\n        elif low in {"authorization", "x-api-key", "cookie"}:\n            value = "***"\n        out[name] = value\n    return out\n'),
    D(B('اكتب الصنف `Token(fetch, clock)`: `get()` تعيد الرمز المحفوظ، وتطلب جديداً بـ `fetch()` إذا لم يوجد أو بقي على انتهائه 60 ثانية أو أقل. و`drop()` تنساه، لاستعمالها عند 401.', 'Write the class `Token(fetch, clock)`: `get()` returns the kept token, and asks for a new one with `fetch()` if there is none or if 60 seconds or less are left. `drop()` forgets it, for use after a 401.'),
      'class Token:\n    def __init__(self, fetch, clock):\n        self.fetch = fetch\n\n    def get(self):\n        return self.fetch()["access_token"]\n\n    def drop(self):\n        pass\n', { test: 'n, now = [0], [1000]\ndef fetch():\n    n[0] += 1\n    return {"access_token": f"t{n[0]}", "expires_in": 300}\nt = Token(fetch, lambda: now[0])\ngot = []\nfor now[0] in (1000, 1239, 1240, 1300):\n    got.append(t.get())\nassert got == ["t1", "t1", "t2", "t2"], str(got)\nt.drop()\nassert t.get() == "t3" and t.get() == "t3"' },
      [B('احفظ لحظة الانتهاء: `self.clock() + data["expires_in"]`.', 'Keep the moment it ends: `self.clock() + data["expires_in"]`.'), B('`drop` تضع `self.value = None`.', '`drop` sets `self.value = None`.')],
      'class Token:\n    def __init__(self, fetch, clock):\n        self.fetch, self.clock = fetch, clock\n        self.value, self.ends = None, 0\n\n    def get(self):\n        if self.value is None or self.ends - self.clock() <= 60:\n            data = self.fetch()\n            self.value = data["access_token"]\n            self.ends = self.clock() + data["expires_in"]\n        return self.value\n\n    def drop(self):\n        self.value = None\n'),
    D(B('اكتب `leaks(text)`: افحص ملف كود قبل حفظه في Git. أعد أرقام الأسطر التي فيها اسم ينتهي بـ `token` أو `key` أو `password` أو `secret`، ثم `=`، ثم نص بين علامتي تنصيص من 8 أحرف أو أكثر. حالة الحروف لا تهم.', 'Write `leaks(text)`: check a code file before it goes into Git. Return the numbers of the lines that have a name ending with `token`, `key`, `password` or `secret`, then `=`, then a quoted text of 8 characters or more. The case does not matter.'),
      'def leaks(text):\n    return [n for n, line in enumerate(text.splitlines(), 1) if "key" in line]\n', { test: 'code = "\\n".join([\'API_KEY = "sk-1234567890"\', \'token = os.environ["SHOP_TOKEN"]\', "db_password=\'hunter2hunter2\'", \'key = "id"\', \'keyboard = "mechanical one"\', \'client_secret = ""\', \'  "token": "abc"\', \'self.token = "abcdefgh"\'])\nassert leaks(code) == [1, 3, 8], str(leaks(code))\nassert leaks("") == []' },
      [B('ابدأ بـ `(token|key|password|secret)\\s*=\\s*`، ثم علامة، ثم 8 أحرف أو أكثر ليست علامة.', 'Start with `(token|key|password|secret)\\s*=\\s*`, then a quote, then 8 or more characters that are not a quote.'), B('`keyboard` لا تطابق، لأن بعد `key` حروفاً لا `=`.', '`keyboard` does not match, as `key` is followed by letters and not by `=`.')],
      'import re\n\nPATTERN = re.compile(r"""(token|key|password|secret)\\s*=\\s*["\'][^"\']{8,}["\']""", re.I)\n\ndef leaks(text):\n    return [n for n, line in enumerate(text.splitlines(), 1) if PATTERN.search(line)]\n'),
    D(B('اكتب `accept(event, seen, now)`: رسالة webhook توقيعها سليم، وفيها `id` و`time` بالثواني. أعد `"old"` إذا مر عليها أكثر من 300 ثانية، و`"repeat"` إذا كان رقمها في `seen`، وإلا فأضفه وأعد `"ok"`.', 'Write `accept(event, seen, now)`: a webhook message whose signature is good, with an `id` and a `time` in seconds. Return `"old"` if more than 300 seconds have passed, `"repeat"` if its number is in `seen`, or else add it and return `"ok"`.'),
      'def accept(event, seen, now):\n    seen.add(event["id"])\n    return "ok"\n', { test: 'seen = set()\nassert accept({"id": "e1", "time": 1000}, seen, 1300) == "ok" and seen == {"e1"}\nassert accept({"id": "e1", "time": 1000}, seen, 1010) == "repeat"\nassert accept({"id": "e2", "time": 1000}, seen, 1301) == "old" and "e2" not in seen\nassert accept({"id": "e3", "time": 1000}, seen, 1001) == "ok"' },
      [B('افحص العمر أولاً، فالقديمة لا تدخل `seen`.', 'Check the age first; an old one does not go into `seen`.'), B('`now - event["time"] > 300`', '`now - event["time"] > 300`')],
      'def accept(event, seen, now):\n    if now - event["time"] > 300:\n        return "old"\n    if event["id"] in seen:\n        return "repeat"\n    seen.add(event["id"])\n    return "ok"\n')
  ],
  code: [
    C(B('استقبال webhook: كل الفحوص بالترتيب', 'Receiving a webhook: all the checks in order'),
      `import hashlib
import hmac
import json

def receive(secret, body, header, seen, limit=100_000):
    """Returns (status code to answer with, event or None). body is the raw bytes."""
    if len(body) > limit:
        return 413, None
    good = "sha256=" + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(good, header or ""):
        return 401, None                               # and nothing about why
    try:
        event = json.loads(body)
        key = event["id"]
    except (ValueError, KeyError, TypeError):
        return 400, None
    if key in seen:
        return 200, None                               # 200, or the service sends it again and again
    seen.add(key)
    return 200, event

def sign(secret, body):
    return "sha256=" + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()

SECRET, seen = "demo-shared-secret", set()
paid = json.dumps({"id": "e1", "type": "invoice.paid", "total": 575}).encode()
print(receive(SECRET, paid, sign(SECRET, paid), seen))
print(receive(SECRET, paid, sign(SECRET, paid), seen))
print(receive(SECRET, paid.replace(b"575", b"1"), sign(SECRET, paid), seen))
print(receive(SECRET, b"[]", sign(SECRET, b"[]"), seen))`),
    C(B('ابحث عن مفاتيح في مجلد قبل رفعه إلى Git', 'Look for keys in a folder before it goes to Git'),
      `import re
import sys
from pathlib import Path

NAMED = re.compile(r"""(token|key|password|secret)\\s*[=:]\\s*["']([^"'\\s]{12,})["']""", re.I)
KNOWN = re.compile(r"\\bghp_\\w{36}|\\bAKIA[0-9A-Z]{16}\\b|-----BEGIN [A-Z ]*PRIVATE KEY-----|\\b\\d{8,10}:[\\w-]{35}\\b")
SKIP = {".git", ".venv", "node_modules", "__pycache__"}

def scan(folder):
    for path in sorted(Path(folder).rglob("*")):
        if not path.is_file() or SKIP & set(path.parts) or path.stat().st_size > 1_000_000:
            continue
        for n, line in enumerate(path.read_text(encoding="utf-8", errors="ignore").splitlines(), 1):
            if NAMED.search(line) or KNOWN.search(line):
                yield f"{path.as_posix()}:{n}"                # the place, never the key itself

Path("trial").mkdir(exist_ok=True)
Path("trial/app.py").write_text('import os\\nTOKEN = os.environ["TOKEN"]\\nold_key = "abcdef-123456-xyz"\\n')
Path("trial/notes.txt").write_text("server key: ask Huda\\n")
found = list(scan("trial"))
print("\\n".join(found) or "clean")
print("exit code would be", 1 if found else 0)               # sys.exit(...) in a real check`)
  ],
  words: [
    W('authentication', 'إثبات من أنت', 'proving who you are', '401 means it failed'),
    W('API key', 'نص سري يعرّف برنامجك عند خدمة', 'a secret text that identifies your program to a service', 'X-API-Key: ...'),
    W('Bearer token', 'رمز يكفي أن تحمله لتدخل', 'a token that lets in whoever carries it', 'Authorization: Bearer ...'),
    W('OAuth2', 'طريقة لإعطاء صلاحية دون كلمة المرور', 'a way to give a permission without the password', 'Sign in with Google'),
    W('access token', 'رمز وصول قصير العمر', 'a token with a short life', 'expires_in: 3600'),
    W('webhook', 'عنوان تناديه خدمة عندما يحدث شيء', 'an address that a service calls when something happens', 'POST /webhook/invoice-paid'),
    W('HMAC', 'توقيع من سر مشترك وبايتات الرسالة', 'a signature made from a shared secret and the bytes of a message', 'hmac.new(secret, body, sha256)'),
    W('signature', 'دليل على من كتب الرسالة وأنها لم تتغير', 'proof of who wrote a message, and that it did not change', 'X-Hub-Signature-256: sha256=...')
  ],
  read: [
    R('hmac', 'https://docs.python.org/3/library/hmac.html', 'صفحة قصيرة، وفيها سبب `compare_digest`.', 'A short page, with the reason for `compare_digest`.'),
    R('GitHub: Validating webhook deliveries', 'https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries', 'مثال حقيقي من خدمة كبيرة، ومعه قيم للاختبار.', 'A real example from a big service, with values to test with.')
  ],
  challenge: B('أضف إلى `shop_api.py` باباً `POST /v1/signed` لا يقبل إلا جسماً بتوقيع صحيح في `X-Signature-256`، ويرد 401 لغيره. واكتب عميلاً يوقع ويرسل، وجرّب أن تغير الجسم بعد التوقيع.',
    'Add a door `POST /v1/signed` to `shop_api.py` that accepts only a body with a right signature in `X-Signature-256`, and answers 401 to anything else. Write a client that signs and sends, and try changing the body after signing.'),
  quiz: [
    Q(B('ما الذي يحمي كلمة المرور في `Basic`؟', 'What protects the password in `Basic`?'), [B('اتصال `https`', 'The `https` connection'), B('ترميز base64 نفسه', 'The base64 encoding itself'), B('طول كلمة المرور', 'The length of the password'), B('كلمة `Basic` في العنوان', 'The word `Basic` in the header')], B('base64 يُفك دون مفتاح. الاتصال المشفر وحده يمنع رؤية العنوان.', 'base64 opens with no key. Only the encrypted connection keeps the header from being seen.')),
    T(B('أكمل العنوان: `Authorization: ____ demo-token`، للرمز الأكثر انتشاراً.', 'Complete the header `Authorization: ____ demo-token`, for the most common kind of token.'), ['Bearer', 'bearer'], B('نسيان هذه الكلمة من أكثر أسباب الرد 401 شيوعاً.', 'Forgetting this word is one of the most common causes of a 401.')),
    Q(B('رفعت مفتاحاً إلى مستودع عام قبل ساعة. ما أول خطوة؟', 'You pushed a key to a public repository an hour ago. What is the first step?'), [B('تلغيه من لوحة الخدمة', 'Cancel it in the panel of the service'), B('تحذف السطر وترفع من جديد', 'Delete the line and push once more'), B('تجعل المستودع خاصاً', 'Make the repository private'), B('تنتظر لترى هل استُعمل', 'Wait to see if anybody used it')], B('هناك برامج تبحث عن المفاتيح طوال الوقت، والتاريخ في Git يبقى. الإلغاء وحده يوقف الضرر.', 'Programs look for keys all the time, and the history of Git stays. Only cancelling stops the harm.')),
    Q(B('خطأ `SSLError`، ووجدت نصيحة بكتابة `verify=False`. ماذا تفعل؟', 'You get an `SSLError`, and find advice to write `verify=False`. What do you do?'), [B('تبحث عن سبب خطأ الشهادة', 'Look for the cause of the certificate error'), B('تكتبها، فالخدمة معروفة وموثوقة', 'Write it, since the service is well known'), B('تكتبها ليلاً فقط عندما لا يراقب أحد', 'Write it only for jobs that run at night'), B('تغير `https` إلى `http` في الرابط', 'Change `https` to `http` in the URL')], B('دون الفحص لا تعرف من تكلم، ومفتاحك يذهب إلى من يقف في المنتصف.', 'Without the check you do not know who you talk to, and your key goes to whoever stands in the middle.')),
    Q(B('لماذا تحسب التوقيع من البايتات كما وصلت، لا من القاموس؟', 'Why do you compute a signature from the bytes as they came and not from the dictionary?'), [B('كتابة JSON من جديد قد تغيره', 'Writing the JSON again may change it'), B('القاموس أبطأ كثيراً في الحساب', 'A dictionary is much slower to compute'), B('`hmac` لا تعمل مع العربية في القاموس', '`hmac` fails with Arabic in a dictionary'), B('البايتات أقصر من القاموس دائماً', 'Bytes are always shorter')], B('مسافة واحدة مختلفة تعطي توقيعاً آخر، مع أن المعنى واحد.', 'One different space gives another signature, even though the meaning is the same.')),
    T(B('أي دالة في الوحدة `hmac` تقارن توقيعين بأمان؟', 'Which function of the module `hmac` compares two signatures safely?'), ['compare_digest', 'hmac.compare_digest', 'compare_digest()'], B('زمن المقارنة لا يعتمد على مكان أول حرف مختلف.', 'Its time does not depend on where the first different character is.')),
    Q(B('الخدمة أعادت `expires_in: 3600`. متى تطلب رمزاً جديداً؟', 'The service returned `expires_in: 3600`. When do you ask for a new token?'), [B('قبيل انتهاء الساعة', 'Shortly before the hour ends'), B('مع كل طلب ترسله', 'With each request that you send'), B('بعد ساعة من أول خطأ', 'An hour after the first error'), B('مرة واحدة في اليوم', 'Once a day')], B('استعمل الرمز المحفوظ، وجدده بهامش دقيقة حتى لا ينتهي في منتصف طلب.', 'Use the one you kept, and renew it with a margin of a minute so that it does not end in the middle of a request.')),
    Q(B('وصل webhook بتوقيع سليم، ورقمه عندك من قبل. بماذا ترد؟', 'A webhook came with a good signature, and you already have its number. What do you answer?'), [B('200 دون أن تنفذ شيئاً', '200, and do nothing'), B('401 لأنه مكرر عندك', '401, as it is a repeat'), B('500 حتى لا يرسله مرة أخرى', '500, so that it stops'), B('200 وتنفذه مرة ثانية', '200, and do it again')], B('الرد بخطأ يجعل الخدمة تعيد الإرسال، والتنفيذ مرتين قد يخصم مرتين.', 'Answering with an error makes the service send it again, and doing it twice may charge twice.')),
    O(B('رتّب معالجة webhook وصل الآن.', 'Put in order the handling of a webhook that has just come.'), [B('خذ البايتات كما هي', 'Take the bytes as they are'), B('افحص التوقيع', 'Check the signature'), B('حول JSON واقرأ الرقم', 'Turn the JSON and read the number'), B('تجاوز المكرر', 'Skip a repeat'), B('نفذ المطلوب', 'Do the work')], B('لا تقرأ محتوى من مجهول، ولا تنفذ قبل أن تتأكد أنه جديد.', 'You read no content from a stranger, and do nothing before you know that it is new.'))
  ]
};
