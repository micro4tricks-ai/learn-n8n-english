// Python week 13, day 4 — all the data and not the first page: numbered pages, cursors, 429 and Retry-After, automatic retries with urllib3 Retry, resuming.
// Checked 2026-12-29 on Python 3.14 with requests 2.34.2 and urllib3 2.7.0 (default methods, backoff formula and Retry-After as its reference page says).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الصفحات والحدود وإعادة المحاولة', 'Pages, limits and retries'),
  goal: B('تأخذ كل البيانات لا أول صفحة منها، وتحترم حدود الخدمة، ويكمل برنامجك وحده بعد عطل قصير.',
    'Take all of the data and not its first page, respect the limits of the service, and have your program go on by itself after a short failure.'),
  learn: [
    L(B('الصفحات المرقمة', 'Numbered pages'),
      B('لا توجد خدمة تعيد مئة ألف سجل في رد واحد. تعيد **صفحة**، وتترك لك طلب الباقي. وهذا ينسى بسهولة: برنامجك يعمل، والتقرير فيه أول 10 منتجات فقط، ولا خطأ.\n\nالشكل الأول: `?page=1&per_page=100`. اطلب صفحة بعد صفحة حتى تنتهي. وتعرف النهاية من واحد من هذه:\n\n- عدد الصفحات في الرد (`pages`)، وهو الأوضح.\n- صفحة فارغة.\n- صفحة أقصر من الحجم المطلوب. واحذر: الخادم قد يعطيك **أقل مما طلبت**. طلبت 100 وحده الأعلى 10، فتظن أن الصفحة الأولى هي الأخيرة.\n\nاكتبها **مولداً** بـ `yield` كما في الأسبوع الثالث: من يستعملها يكتب `for product in all_products()` ولا يعرف شيئاً عن الصفحات.\n\nوفي النهاية قارن العدد بـ `total` إذا أعطته الخدمة. مجموع الضبط نفسه.',
        'No service returns a hundred thousand records in one response. It returns a **page** and leaves it to you to ask for the rest. This is easy to forget: your program works, the report has only the first 10 products, and there is no error.\n\nThe first form is `?page=1&per_page=100`. Ask for page after page until they end. You know the end from one of these:\n\n- The number of pages in the response (`pages`), which is the clearest.\n- An empty page.\n- A page shorter than the size you asked for. Take care: the server may give you **less than you asked for**. You asked for 100 and its limit is 10, so you think that the first page is the last.\n\nWrite it as a **generator** with `yield`: whoever uses it writes `for product in all_products()` and knows nothing of pages.\n\nAt the end compare the count with `total`, if the service gives one. It is the same control total.'),
      `# first run shop_api.py in another window
import requests

BASE = "http://127.0.0.1:8100/v1"

def all_products(session, **filters):
    page = 1
    while True:
        r = session.get(f"{BASE}/products", params=filters | {"page": page, "per_page": 100}, timeout=10)
        r.raise_for_status()
        data = r.json()
        yield from data["items"]
        if page >= data["pages"]:                    # not: len(items) < 100
            return
        page += 1

with requests.Session() as s:
    first = s.get(f"{BASE}/products", params={"per_page": 100}, timeout=10).json()
    print("asked for 100, one page has", len(first["items"]), "of", first["total"])
    products = list(all_products(s))
    print("all pages:", len(products), "| complete:", len(products) == first["total"])
    print("home only:", [p["id"] for p in all_products(s, category="home")])

# prints
# asked for 100, one page has 10 of 23
# all pages: 23 | complete: True
# home only: [3, 6, 9, 12, 15, 18, 21]`),
    L(B('المؤشر: «أكمل من هنا»', 'The cursor: “go on from here”'),
      B('الصفحات المرقمة فيها عيب: أنت في الصفحة الثانية، ودخل طلب جديد في الأول، فانزاح كل شيء. يظهر سجل مرتين، أو يضيع واحد عند الحذف.\n\nلذلك تستعمل الخدمات الكبيرة **مؤشراً** (cursor): كل رد فيه قيمة مثل `next_cursor`، ترسلها في الطلب التالي. ومعناها «أكمل بعد آخر سجل أخذته». وعندما تكون `null` انتهت البيانات.\n\nوقواعده:\n\n- المؤشر نص **لا تفهمه ولا تبنيه**. خذه كما هو وأعده.\n- الخدمة قد تعطي الرابط التالي كاملاً في `next`، أو في عنوان `Link`. وفي requests تجده في `r.links["next"]["url"]`.\n- ضع حداً أعلى لعدد الصفحات. خطأ في الخدمة يعيد المؤشر نفسه يجعل برنامجك يدور إلى الأبد.',
        'Numbered pages have a flaw: you are on page two, a new order comes in at the top, and all of it moves by one. A record shows twice, or one is lost after a deletion.\n\nSo big services use a **cursor**: each response has a value such as `next_cursor`, which you send in the next request. It means “go on after the last record that you took”. When it is `null`, the data has ended.\n\nIts rules:\n\n- The cursor is a text that you **do not read and do not build**. Take it as it is and give it back.\n- A service may give the whole next URL in `next`, or in a `Link` header. In requests you find that in `r.links["next"]["url"]`.\n- Set a limit on the number of pages. A fault in the service that returns the same cursor makes your program turn forever.'),
      `# first run shop_api.py in another window
import requests

def all_orders(session, url, max_pages=1000):
    cursor, seen = None, set()
    for _ in range(max_pages):
        r = session.get(url, params={"cursor": cursor}, timeout=10)      # None is not sent
        r.raise_for_status()
        data = r.json()
        yield from data["data"]
        cursor = data["next_cursor"]
        if cursor is None:
            return
        if cursor in seen:
            raise RuntimeError(f"the service repeats the cursor {cursor!r}")
        seen.add(cursor)
    raise RuntimeError(f"more than {max_pages} pages: is that right?")

with requests.Session() as s:
    s.headers["Authorization"] = "Bearer demo-token"
    orders = list(all_orders(s, "http://127.0.0.1:8100/v1/orders"))
    print(len(orders), "orders, total", sum(o["total"] for o in orders))
    try:
        list(all_orders(s, "http://127.0.0.1:8100/v1/orders", max_pages=2))
    except RuntimeError as e:
        print("stopped:", e)

# prints
# 12 orders, total 1650
# stopped: more than 2 pages: is that right?`),
    L(B('429: الخدمة تقول «أبطئ»', '429: the service says “slow down”'),
      B('كل خدمة لها حد: 60 طلباً في الدقيقة مثلاً. من يتجاوزه يأخذ `429`، ومعه غالباً `Retry-After` فيه عدد الثواني. ومن يتجاهله ويكرر بسرعة قد يُمنع ساعة أو أكثر.\n\nالتصرف السليم:\n\n1. **انتظر ما قالته الخدمة**، لا أقل.\n2. إذا لم تقل شيئاً، فانتظر أطول في كل مرة: 1 ثم 2 ثم 4 ثم 8. هذا **التراجع المتزايد** الذي رأيته في الأسبوع الثامن.\n3. حد أعلى للمحاولات وللانتظار. إذا قالت الخدمة «بعد ساعة» فالأفضل أن يتوقف البرنامج ويقول ذلك.\n\nو`Retry-After` قد تكون تاريخاً بدلاً من عدد، فلا تكتب `int()` دون حماية.\n\nوالأفضل من كل هذا **ألا تصل إلى الحد**: اقرأه في التوثيق، واطلب 100 سجل في الصفحة بدلاً من 10، ولا تطلب ما عندك من قبل.',
        'Every service has a limit, say 60 requests a minute. Whoever passes it gets a `429`, mostly with a `Retry-After` that has the number of seconds. Whoever ignores it and repeats fast may be shut out for an hour or more.\n\nThe right thing to do:\n\n1. **Wait as long as the service said**, and no less.\n2. If it said nothing, wait longer each time: 1, then 2, then 4, then 8. This is the **growing wait** that you saw in week 8.\n3. A limit on the tries and on the wait. If the service says “in an hour”, it is better for the program to stop and say so.\n\n`Retry-After` may be a date and not a number, so do not write `int()` with no protection.\n\nBetter than all of this is **not to reach the limit**: read it in the documentation, ask for 100 records on a page and not 10, and do not ask for what you already have.'),
      `# first run shop_api.py in another window
import time
import requests

def wait_time(response, attempt, longest=60):
    try:
        seconds = float(response.headers["Retry-After"])
    except (KeyError, ValueError):                       # missing, or a date
        seconds = 2 ** attempt
    if seconds > longest:
        raise RuntimeError(f"the service asks us to wait {seconds:.0f} s: run again later")
    return seconds

def polite_get(session, url, tries=4, sleep=time.sleep):
    for attempt in range(tries):
        r = session.get(url, timeout=10)
        if r.status_code != 429:
            r.raise_for_status()
            return r.json()
        seconds = wait_time(r, attempt)
        print(f"  429: waiting {seconds:g} s")
        sleep(seconds)
    raise RuntimeError(f"still 429 after {tries} tries")

time.sleep(2.1)                                          # the practice server counts the last 2 seconds
with requests.Session() as s:
    for n in range(1, 6):
        print("request", n, polite_get(s, "http://127.0.0.1:8100/v1/limited"))

# prints
# request 1 {'ok': True}
# request 2 {'ok': True}
# request 3 {'ok': True}
#   429: waiting 2 s
# request 4 {'ok': True}
# request 5 {'ok': True}`),
    L(B('إعادة المحاولة وحدها', 'Retrying by itself'),
      B('لا تكتب حلقة المحاولات في كل مشروع. المكتبة `urllib3` التي تعمل تحت requests عندها `Retry`، تركبها على الـ session مرة واحدة:\n\n- `total=4`: أربع محاولات بعد الأولى.\n- `backoff_factor=0.5`: الانتظار يزيد في كل مرة. وقيمته المبدئية صفر، أي لا انتظار، فلا تنسها.\n- `status_forcelist`: الحالات التي تستحق الإعادة.\n- `Retry-After` تُحترم وحدها.\n- الأفعال المبدئية ليس فيها **POST**، وهذا مقصود. لا تضفه إلا مع خدمة تقبل مفتاح تكرار.\n\nوبعد آخر محاولة ترفع `RetryError`. ومع `raise_on_status=False` يصلك آخر رد، فتقرأ السبب في جسمه.\n\nوإعادة المحاولة ليست حلاً لكل شيء: 401 و404 و422 لن تتغير مهما كررت. ولذلك ليست في القائمة.',
        'Do not write the loop of tries in every project. The library `urllib3`, which works under requests, has a `Retry` that you mount on the session once:\n\n- `total=4`: four tries after the first.\n- `backoff_factor=0.5`: the wait grows each time. Its default is zero, that is, no wait, so do not forget it.\n- `status_forcelist`: the status codes that are worth a retry.\n- `Retry-After` is respected by itself.\n- The default methods do not have **POST**, on purpose. Add it only with a service that takes an idempotency key.\n\nAfter the last try it raises a `RetryError`. With `raise_on_status=False` you get the last response, and read the reason in its body.\n\nRetrying does not cure everything: 401, 404 and 422 will not change however often you repeat. That is why they are not in the list.'),
      `# first run shop_api.py in another window
import time
import requests
from requests.adapters import HTTPAdapter
from urllib3.util import Retry

def make_session(token=None):
    retry = Retry(total=4, backoff_factor=0.5, status_forcelist=[429, 500, 502, 503, 504], raise_on_status=False)
    s = requests.Session()
    s.mount("http://", HTTPAdapter(max_retries=retry))
    s.mount("https://", HTTPAdapter(max_retries=retry))
    s.headers["User-Agent"] = "stock-script/1.0"
    if token:
        s.headers["Authorization"] = f"Bearer {token}"
    return s

with make_session() as s:
    start = time.monotonic()
    r = s.get("http://127.0.0.1:8100/v1/busy", timeout=10)          # answers 503, 503, then 200
    print(r.status_code, "after", len(r.raw.retries.history), "failed tries")
    print("it waited as the server asked:", time.monotonic() - start >= 2)
    r = s.get("http://127.0.0.1:8100/v1/products/99", timeout=10)
    print(r.status_code, "after", len(r.raw.retries.history), "failed tries")

# prints
# 200 after 2 failed tries
# it waited as the server asked: True
# 404 after 0 failed tries`),
    L(B('ما الجديد منذ أمس؟', 'What is new since yesterday?'),
      B('أول تشغيل يأخذ كل الطلبات، مئة ألف. والثاني؟ لا يحتاج إلا إلى الجديد. هذه **المزامنة التزايدية**:\n\n1. احفظ آخر ما أخذته: أكبر رقم، أو أحدث `updated_at`.\n2. في المرة القادمة اطلب ما بعده: `?since=...`.\n3. احفظ العلامة **بعد** أن تحفظ البيانات، لا قبلها. وإلا ضاع ما بينهما عند الانقطاع.\n4. إذا أمكن فارجع قليلاً إلى الوراء، دقيقة مثلاً. والمكرر لا يضر، لأنك تحفظ في قاموس بالرقم.\n\nوهذا يستعمل `updated_at` لا `created_at` إذا كانت السجلات تتغير: طلب أمس أُلغي اليوم، ورقمه قديم.\n\nوما **حُذف** لا يظهر في الجديد. لذلك تعمل كثير من الشركات مزامنة كاملة مرة في الأسبوع.\n\nوالمثال يعمل في الصفحة، والخادم فيه قائمة عادية.',
        'The first run takes all of the orders, a hundred thousand. And the second? It needs only what is new. This is an **incremental sync**:\n\n1. Save the last thing that you took: the biggest number, or the latest `updated_at`.\n2. Next time ask for what came after it: `?since=...`.\n3. Save the mark **after** you save the data and not before it, or what lies between is lost in a break.\n4. If you can, go back a little, a minute for example. Repeats do no harm, as you keep the records in a dictionary by their number.\n\nUse `updated_at` and not `created_at` if records change: an order of yesterday was cancelled today, and its number is old.\n\nWhat was **deleted** does not show among the new. So many companies do a full sync once a week.\n\nThe example runs on the page, with an ordinary list as the server.'),
      `import json
from pathlib import Path

SERVER = [{"id": 1, "status": "paid", "updated_at": 100}, {"id": 2, "status": "new", "updated_at": 110}]

def changed_since(mark):
    return [dict(o) for o in SERVER if o["updated_at"] >= mark]

def sync(path):
    path = Path(path)
    state = json.loads(path.read_text()) if path.exists() else {"mark": 0, "orders": {}}
    news = changed_since(state["mark"])                      # ">=" may repeat the last one: harmless
    for order in news:
        state["orders"][str(order["id"])] = order            # by number: a repeat replaces itself
    state["mark"] = max([state["mark"]] + [o["updated_at"] for o in news])
    path.write_text(json.dumps(state))                       # the data and the mark in one write
    return len(news), {k: v["status"] for k, v in state["orders"].items()}

Path("sync.json").unlink(missing_ok=True)
print("first: ", sync("sync.json"))
SERVER.append({"id": 3, "status": "new", "updated_at": 130})
SERVER[0].update(status="refunded", updated_at=125)          # an old order that changed
print("second:", sync("sync.json"))
print("third: ", sync("sync.json"))`, null, { run: 1 })
  ],
  practice: [
    P('في مثال الصفحات، غيّر شرط النهاية إلى `len(data["items"]) < 100`.', 'In the pages example change the end condition to `len(data["items"]) < 100`.', '10 منتجات من 23، و`complete: False`. مجموع الضبط هو الذي كشفها.', '10 products of 23, and `complete: False`. The control total is what found it.'),
    P('راقب نافذة الخادم أثناء مثال المؤشر.', 'Watch the window of the server during the cursor example.', 'ثلاثة طلبات للـ 12 طلباً، ثم اثنان للمحاولة المحدودة.', 'Three requests for the 12 orders, then two for the limited try.'),
    P('ابحث في توثيق خدمة تستعملها عن rate limit.', 'Search the documentation of a service that you use for its rate limit.', 'تجد رقماً ومدة، وغالباً أسماء عناوين تخبرك بما بقي لك.', 'You find a number and a period, and often the names of headers that tell you what is left.'),
    P('في مثال `Retry` اجعل `total=1`.', 'In the `Retry` example set `total=1`.', '`503`. وشغّله مرة أخرى فيختلف العدد، لأن الخادم يعد كل الطلبات.', '`503`. Run it again and the number differs, as the server counts all requests.'),
    P('في مثال المزامنة، احذف الطلب 2 من `SERVER` ثم زامن.', 'In the sync example delete order 2 from `SERVER` and then sync.', 'ما زال عندك. المزامنة التزايدية لا ترى الحذف.', 'You still have it. An incremental sync does not see a deletion.'),
    P('احسب: خدمة حدها 60 طلباً في الدقيقة، و20,000 سجل. كم دقيقة مع 10 في الصفحة، ومع 100؟', 'Work it out: a service allows 60 requests a minute, and there are 20,000 records. How many minutes with 10 on a page, and with 100?', 'نحو 33 دقيقة، ونحو 3.3 دقيقة.', 'About 33 minutes, and about 3.3 minutes.')
  ],
  drills: [
    D(B('اكتب المولد `all_items(get_page)`: `get_page(n)` تعيد `{"items": [...], "pages": n}`. أعط كل العناصر من الصفحة 1، ولا تطلب صفحة زائدة. و`pages` قد تكون 0.', 'Write the generator `all_items(get_page)`: `get_page(n)` returns `{"items": [...], "pages": n}`. Give all of the items from page 1 on, with no extra request. `pages` may be 0.'),
      'def all_items(get_page):\n    yield from get_page(1)["items"]\n', { test: 'asked = []\ndef make(pages):\n    def get(n):\n        asked.append(n)\n        return {"items": pages[n - 1] if n <= len(pages) else [], "pages": len(pages)}\n    return get\nassert list(all_items(make([[1, 2], [3], [4, 5]]))) == [1, 2, 3, 4, 5] and asked == [1, 2, 3], str(asked)\nasked.clear()\nassert list(all_items(make([]))) == [] and asked == [1]\nasked.clear()\nassert next(all_items(make([[1], [2]]))) == 1 and asked == [1], "ask for a page only when it is needed"' },
      [B('`while True` و`page` يبدأ من 1.', '`while True`, with `page` starting from 1.'), B('`if page >= data["pages"]: return` بعد `yield from`.', '`if page >= data["pages"]: return` after the `yield from`.')],
      'def all_items(get_page):\n    page = 1\n    while True:\n        data = get_page(page)\n        yield from data["items"]\n        if page >= data["pages"]:\n            return\n        page += 1\n'),
    D(B('اكتب `follow(get, max_pages=100)`: `get(cursor)` تعيد `{"data": [...], "next": مؤشر أو None}`، والبداية `None`. أعد قائمة كل السجلات. وارفع `RuntimeError` إذا تكرر مؤشر أو زادت الصفحات على الحد.', 'Write `follow(get, max_pages=100)`: `get(cursor)` returns `{"data": [...], "next": a cursor or None}`, starting from `None`. Return the list of all records. Raise a `RuntimeError` if a cursor repeats or the pages pass the limit.'),
      'def follow(get, max_pages=100):\n    return get(None)["data"]\n', { test: 'chain = {None: ([1, 2], "a"), "a": ([3], "b"), "b": ([], None)}\nget = lambda c: {"data": chain[c][0], "next": chain[c][1]}\nassert follow(get) == [1, 2, 3]\nassert follow(get, max_pages=3) == [1, 2, 3]\nfor bad, limit in [(lambda c: {"data": [1], "next": "same"}, 100), (get, 2)]:\n    try:\n        follow(bad, limit)\n    except RuntimeError:\n        pass\n    else:\n        raise AssertionError("did not stop")' },
      [B('`for _ in range(max_pages)`، وبعدها `raise`.', '`for _ in range(max_pages)`, and a `raise` after it.'), B('مجموعة للمؤشرات التي مرت.', 'A set of the cursors that went by.')],
      'def follow(get, max_pages=100):\n    out, cursor, seen = [], None, set()\n    for _ in range(max_pages):\n        page = get(cursor)\n        out += page["data"]\n        cursor = page["next"]\n        if cursor is None:\n            return out\n        if cursor in seen:\n            raise RuntimeError(f"the cursor {cursor!r} came twice")\n        seen.add(cursor)\n    raise RuntimeError(f"more than {max_pages} pages")\n'),
    D(B('اكتب `wait_for(headers, attempt, now)`: كم ثانية تنتظر. إذا كانت `Retry-After` عدداً فهو. وإذا كانت تاريخ HTTP فالفرق بينه وبين `now`، ولا يقل عن صفر. وإذا غابت أو لم تُفهم فـ `2 ** attempt`، بحد أعلى 60.', 'Write `wait_for(headers, attempt, now)`: how many seconds to wait. If `Retry-After` is a number, that. If it is an HTTP date, the difference from `now`, and never below zero. If it is missing or not understood, `2 ** attempt`, up to 60.'),
      'def wait_for(headers, attempt, now):\n    return int(headers["Retry-After"])\n', { test: 'from datetime import datetime as _d, timezone as _z\nnow = _d(2026, 11, 3, 10, 0, 0, tzinfo=_z.utc)\nassert wait_for({"Retry-After": "7"}, 0, now) == 7\nassert wait_for({"Retry-After": "Tue, 03 Nov 2026 10:00:30 GMT"}, 0, now) == 30\nassert wait_for({"Retry-After": "Tue, 03 Nov 2026 09:00:00 GMT"}, 0, now) == 0\nassert [wait_for({}, n, now) for n in (0, 1, 3, 9)] == [1, 2, 8, 60]\nassert wait_for({"Retry-After": "soon"}, 2, now) == 4' },
      [B('`from email.utils import parsedate_to_datetime` تفهم تاريخ HTTP.', '`from email.utils import parsedate_to_datetime` understands an HTTP date.'), B('`parsedate_to_datetime("soon")` ترفع `ValueError`.', '`parsedate_to_datetime("soon")` raises a `ValueError`.')],
      'from email.utils import parsedate_to_datetime\n\ndef wait_for(headers, attempt, now):\n    value = headers.get("Retry-After", "")\n    if value.isdecimal():\n        return int(value)\n    try:\n        return max(0, (parsedate_to_datetime(value) - now).total_seconds())\n    except (ValueError, TypeError):\n        return min(60, 2 ** attempt)\n'),
    D(B('اكتب `call(send, sleep, tries=4)`: `send()` تعيد `(الحالة، البيانات)`. مع أقل من 400 أعد البيانات. ومع 429 أو 5xx نم 1 ثم 2 ثم 4 وأعد المحاولة. ومع غيرها ارفع `RuntimeError` فوراً. وبعد آخر محاولة ارفعه أيضاً، ولا تنم بعدها.', 'Write `call(send, sleep, tries=4)`: `send()` returns `(status, data)`. Below 400, return the data. With a 429 or a 5xx, sleep 1, then 2, then 4, and try again. With anything else raise a `RuntimeError` at once. Raise it after the last try too, and do not sleep after that one.'),
      'def call(send, sleep, tries=4):\n    status, data = send()\n    return data\n', { test: 'def run(answers, **k):\n    left, naps = list(answers), []\n    try:\n        got = call(lambda: left.pop(0), naps.append, **k)\n    except RuntimeError:\n        got = "error"\n    return got, naps, len(left)\nassert run([(503, 0), (429, 0), (200, "ok")]) == ("ok", [1, 2], 0), str(run([(503, 0), (429, 0), (200, "ok")]))\nassert run([(404, 0), (200, "ok")]) == ("error", [], 1)\nassert run([(500, 0)] * 9) == ("error", [1, 2, 4], 5), str(run([(500, 0)] * 9))\nassert run([(500, 0)] * 9, tries=1) == ("error", [], 8)' },
      [B('`for attempt in range(tries)`.', '`for attempt in range(tries)`.'), B('نم فقط إذا كانت `attempt < tries - 1`.', 'Sleep only if `attempt < tries - 1`.')],
      'def call(send, sleep, tries=4):\n    for attempt in range(tries):\n        status, data = send()\n        if status < 400:\n            return data\n        if status != 429 and status < 500:\n            break\n        if attempt < tries - 1:\n            sleep(2 ** attempt)\n    raise RuntimeError(f"failed with {status}")\n'),
    D(B('اكتب `merge(state, news)`: `state` فيه `mark` و`rows` (قاموس بالرقم نصاً). أضف السجلات الجديدة أو بدّل القديم بها، لكن لا تبدل سجلاً بأقدم منه حسب `updated_at`. وارفع `mark` إلى أحدث وقت. أعد `(كم أُضيف، كم تغير)`.', 'Write `merge(state, news)`: `state` has a `mark` and `rows` (a dictionary by the number as text). Add the new records or replace the old ones with them, but never replace a record with an older one by its `updated_at`. Raise the `mark` to the latest time. Return `(how many were added, how many changed)`.'),
      'def merge(state, news):\n    for r in news:\n        state["rows"][r["id"]] = r\n    return len(news), 0\n', { test: 's = {"mark": 10, "rows": {"1": {"id": 1, "updated_at": 10, "x": "a"}}}\nassert merge(s, [{"id": 1, "updated_at": 10, "x": "a"}, {"id": 2, "updated_at": 12, "x": "b"}, {"id": 1, "updated_at": 11, "x": "c"}]) == (1, 1), str(s)\nassert s["mark"] == 12 and s["rows"]["1"]["x"] == "c" and list(s["rows"]) == ["1", "2"]\nassert merge(s, [{"id": 1, "updated_at": 9, "x": "old"}]) == (0, 0) and s["rows"]["1"]["x"] == "c" and s["mark"] == 12\nassert merge(s, []) == (0, 0)' },
      [B('المفتاح `str(r["id"])`.', 'The key is `str(r["id"])`.'), B('إذا كان عندك سجل ووقته أحدث أو مساو فتجاوز.', 'If you have the record and its time is later or equal, skip it.')],
      'def merge(state, news):\n    added = changed = 0\n    for r in news:\n        key = str(r["id"])\n        old = state["rows"].get(key)\n        if old and old["updated_at"] >= r["updated_at"]:\n            continue\n        added, changed = added + (old is None), changed + (old is not None)\n        state["rows"][key] = r\n        state["mark"] = max(state["mark"], r["updated_at"])\n    return added, changed\n')
  ],
  code: [
    C(B('كل الصفحات إلى ملف CSV، مع الفحص', 'All pages into a CSV file, with the check'),
      `# first run shop_api.py in another window
import csv
import os
from pathlib import Path
import requests
from requests.adapters import HTTPAdapter
from urllib3.util import Retry

URL, FIELDS = "http://127.0.0.1:8100/v1/products", ["id", "name", "category", "price"]

def pages(session, url):
    page = 1
    while True:
        r = session.get(url, params={"page": page, "per_page": 100}, timeout=10)
        r.raise_for_status()
        data = r.json()
        yield data
        if page >= data["pages"]:
            return
        page += 1

retry = Retry(total=4, backoff_factor=0.5, status_forcelist=[429, 500, 502, 503, 504])
out, count, ids = Path("products.csv"), 0, set()
with requests.Session() as s, open("products.tmp", "w", encoding="utf-8-sig", newline="") as f:
    s.mount("http", HTTPAdapter(max_retries=retry))              # http:// and https://
    writer = csv.DictWriter(f, FIELDS, extrasaction="ignore")    # a new field in the API does not break us
    writer.writeheader()
    for data in pages(s, URL):
        for item in data["items"]:
            if item["id"] not in ids:
                ids.add(item["id"])
                writer.writerow(item)
                count += 1
if count != data["total"]:
    raise SystemExit(f"got {count} of {data['total']}: no file was written")
os.replace("products.tmp", out)
print(count, "products in", out)

# prints
# 23 products in products.csv`, {}),
    C(B('سرعة ثابتة: لا تصل إلى الحد أصلاً', 'A steady speed: never reach the limit at all'),
      `import time

class Pace:
    """At most one call every "gap" seconds: pace = Pace(60 / 50) for a limit of 60 a minute."""
    def __init__(self, gap, clock=time.monotonic, sleep=time.sleep):
        self.gap, self.clock, self.sleep, self.next = gap, clock, sleep, 0.0
    def wait(self):
        delay = self.next - self.clock()
        if delay > 0:
            self.sleep(delay)
        self.next = max(self.clock(), self.next) + self.gap

# ---- a test with a clock that we move by hand ----
now, naps = [100.0], []
def sleep(seconds):
    naps.append(round(seconds, 2))
    now[0] += seconds

pace = Pace(1.2, clock=lambda: now[0], sleep=sleep)
for work in (0, 0.2, 0.2, 5, 0):          # how long our own work took before each call
    now[0] += work
    pace.wait()
print("naps:", naps)`)
  ],
  words: [
    W('pagination', 'تقسيم البيانات إلى صفحات', 'cutting the data into pages', '?page=2&per_page=100'),
    W('cursor', 'علامة تكمل منها القراءة', 'a mark to go on reading from', '"next_cursor": "a1b2"'),
    W('rate limit', 'أعلى عدد طلبات في مدة', 'the highest number of requests in a period', '60 requests a minute'),
    W('Retry-After', 'عنوان يقول كم تنتظر', 'a header that says how long to wait', 'Retry-After: 30'),
    W('Retry (urllib3)', 'إعادة محاولة تركبها على session', 'a retry that you mount on a session', 'Retry(total=4, backoff_factor=0.5)'),
    W('incremental sync', 'أخذ ما تغير منذ آخر مرة فقط', 'taking only what changed since the last time', '?since=2026-11-03'),
    W('sync mark', 'آخر ما وصلت إليه المزامنة', 'the point that the last sync reached', '"mark": 1762164000')
  ],
  read: [
    R('Requests: Advanced usage', 'https://requests.readthedocs.io/en/latest/user/advanced/', 'اقرأ Session Objects وAutomatic Retries وTimeouts.', 'Read Session Objects, Automatic Retries and Timeouts.'),
    R('urllib3: Retry', 'https://urllib3.readthedocs.io/en/stable/reference/urllib3.util.html', 'كل خيار في `Retry` وقيمته المبدئية.', 'Each option of `Retry` and its default.')
  ],
  challenge: B('اكتب `mirror.py`: نسخة محلية من منتجات خادم التدريب وطلباته في JSON، تعمل كل ليلة. تطبع في كل مرة: كم أُضيف وكم تغير وكم اختفى. وتوقف الخادم في منتصفها وتشغلها من جديد، فتكمل ولا تفسد شيئاً.',
    'Write `mirror.py`: a local copy in JSON of the products and orders of the practice server, for a run every night. Each time it prints how many were added, changed and gone. Stop the server in the middle and run it again: it goes on and spoils nothing.'),
  quiz: [
    Q(B('طلبت `per_page=100` فجاء 10 سجلات، و`total` فيها 23. ماذا حدث؟', 'You asked for `per_page=100` and 10 records came, with a `total` of 23. What happened?'), [B('الخادم له حد أعلى للصفحة', 'The server has a page limit'), B('المفتاح لا يسمح بأكثر من عشرة', 'The key allows only ten'), B('باقي السجلات محذوفة', 'The other records are deleted'), B('انقطع الاتصال في المنتصف', 'The connection broke in the middle')], B('لذلك لا تعرف النهاية من طول الصفحة، بل من `pages` أو من المؤشر.', 'So do not take the end from the length of a page, but from `pages` or the cursor.')),
    Q(B('ما ميزة المؤشر على رقم الصفحة؟', 'What does a cursor do better than a page number?'), [B('لا يتأثر بسجل جديد في الأول', 'A new record at the top does not move it'), B('يعيد كل السجلات في رد واحد', 'It returns all the records in one response'), B('يقفز إلى أي صفحة تريدها', 'It jumps to any page that you want'), B('يعمل دون مفتاح', 'It works with no key')], B('يكمل بعد آخر سجل أخذته، فلا تكرار ولا نقص عندما تتغير القائمة.', 'It goes on after the last record you took, so nothing repeats or is lost when the list changes.')),
    T(B('أي عنوان في الرد يخبرك كم تنتظر بعد 429؟', 'Which response header tells you how long to wait after a 429?'), ['Retry-After', 'retry-after'], B('عدد ثوان في الغالب، وقد يكون تاريخاً، فاحمِ التحويل.', 'Mostly a number of seconds, but it may be a date, so protect the conversion.')),
    Q(B('ما الفعل الذي لا تعيده `Retry` وحدها؟', 'Which method does `Retry` not repeat by itself?'), ['POST', 'GET', 'PUT', 'DELETE'], B('لأن تكراره قد ينشئ شيئين. أضفه فقط مع مفتاح تكرار.', 'Because repeating it may create two things. Add it only with an idempotency key.')),
    Q(B('نسيت `backoff_factor` في `Retry`. ماذا يحدث عند 503 بلا `Retry-After`؟', 'You forgot the `backoff_factor` in `Retry`. What happens on a 503 with no `Retry-After`?'), [B('يعيد المحاولات دون انتظار', 'It retries with no wait'), B('ينتظر دقيقة قبل كل محاولة', 'It waits a minute each time'), B('لا يعيد أي محاولة أبداً', 'It never tries again'), B('يرفع `ValueError` من البداية', 'It raises a `ValueError` at the start')], B('قيمته المبدئية صفر، فتنتهي المحاولات كلها قبل أن يعود الخادم.', 'Its default is zero, so all the tries are used up before the server is back.')),
    Q(B('أي رد لا يستحق إعادة المحاولة؟', 'Which response is not worth a retry?'), ['404', '503', '429', '504'], B('ما هو غير موجود الآن لن يظهر بعد ثانيتين. الثلاثة الأخرى حالات عابرة.', 'What does not exist now will not appear in two seconds. The other three pass.')),
    Q(B('في المزامنة التزايدية، متى تحفظ العلامة؟', 'In an incremental sync, when do you save the mark?'), [B('مع البيانات أو بعدها', 'With the data, or after it'), B('قبل أول طلب للخدمة', 'Before the first request'), B('عند أول خطأ فقط', 'Only at the first error'), B('في نهاية كل أسبوع', 'At the end of each week')], B('لو حفظتها أولاً ثم انقطع البرنامج، لما طلبت ما بينهما مرة أخرى أبداً.', 'If you save it first and the program breaks off, what lies between is never asked for again.')),
    T(B('الانتظار يبدأ بثانية ويتضاعف. كم ثانية قبل المحاولة الرابعة بعد الأولى (أي الانتظار الرابع)؟', 'The wait starts at one second and doubles. How many seconds is the fourth wait?'), ['8', '8 s', '8 seconds'], B('1 ثم 2 ثم 4 ثم 8. أي `2 ** 3` لأن العد يبدأ من صفر.', '1, then 2, then 4, then 8. That is `2 ** 3`, as counting starts from zero.')),
    O(B('رتّب سحب كل سجلات خدمة أول مرة.', 'Put in order the first taking of all the records of a service.'), [B('اقرأ الحد وشكل الصفحات في التوثيق', 'Read the limit and the kind of pages in the documentation'), B('جهز session بمفتاح وإعادة محاولة', 'Prepare a session with a key and retries'), B('اسحب الصفحات بمولد', 'Take the pages with a generator'), B('قارن العدد بـ `total`', 'Compare the count with `total`'), B('احفظ البيانات والعلامة', 'Save the data and the mark')], B('المقارنة قبل الحفظ، فلا تكتب نسخة ناقصة فوق نسخة كاملة.', 'The comparison comes before saving, so that a short copy is not written over a full one.'))
  ]
};
