// Python week 33, day 4 — the network inside the browser: listen, find the address, go on with requests, block what is not needed, and play the strange days.
// Checked 2026-12-31 with Playwright 1.63.0 and Microsoft Edge against portal.py; the drills with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الشبكة داخل المتصفح', 'The network inside the browser'),
  goal: B('تسمع ما تطلبه الصفحة من الخادم، وتأخذ البيانات من مصدرها بدل قراءة الشاشة، وتوقف ما لا تحتاج إليه، وتجرّب برنامجك في أيام لم تأت بعد.',
    'You listen to what the page asks the server for, take the data at its source and not from the screen, stop what you do not need, and try your program on days that have not come yet.'),
  learn: [
    L(B('اسمع ما تطلبه الصفحة', 'Listen to what the page asks for'),
      B('الجدول الذي تراه لم يأت مع الصفحة. جاءت صفحة فارغة، ثم طلبت الجافاسكربت البيانات من عنوان آخر، ورسمتها. في الأسبوع 16 رأيت ذلك بيدك في تبويب Network. والآن يراه برنامجك:\n\n- `page.on("response", f)`: نادِ `f` مع كل جواب. مفيد لتستكشف.\n- `page.expect_response(شرط)`: انتظر جواباً بعينه، ثم خذ منه `.json()`.\n\nوالصورة الثانية أفضل من قراءة الجدول في ثلاثة أشياء:\n\n1. **الأنواع:** `1012` عدد، و`null` ليست نصاً فارغاً.\n2. **أكثر مما على الشاشة:** انظر إلى المثال، فيه `reference`، ولا يظهر في الجدول.\n3. **لا انتظار بالتخمين:** الجواب وصل، إذن البيانات هنا.\n\nوالترتيب كما في التحميل: ابدأ بالانتظار، ثم اضغط.\n\nلكن لاحظ: هذا ما **وصل**، وليس ما **عُرض**. إن كان السؤال «ماذا يرى العميل؟» فاقرأ الشاشة.',
        'The table that you see did not come with the page. An empty page came, then JavaScript asked another address for the data, and drew it. In week 16 you saw that by hand, in the Network tab. Now your program sees it:\n\n- `page.on("response", f)`: call `f` with each answer. It is good for looking around.\n- `page.expect_response(condition)`: wait for one certain answer, and then take its `.json()`.\n\nThe second one is better than reading the table in three ways:\n\n1. **The types:** `1012` is a number, and `null` is not an empty text.\n2. **There is more than on the screen:** see the example, which has a `reference` that the table does not show.\n3. **No guessed waiting:** the answer has come, so the data is here.\n\nThe order is the one of a download: begin to wait, and then click.\n\nBut note that this is what has **arrived**, and not what is **shown**. If the question is “what does the customer see?”, read the screen.'),
      `from playwright.sync_api import expect, sync_playwright

from session import signed_in

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        expect(page.get_by_role("status")).to_contain_text("page 1 of")
        calls = []
        page.on("response", lambda answer: calls.append((answer.request.resource_type, answer.status, answer.url.split("8300")[1])))
        page.reload()
        expect(page.get_by_role("status")).to_contain_text("page 1 of")
        for kind, status, address in calls:                        # what the Network tab of the developer tools shows
            print(f"{kind:9} {status} {address}")

        with page.expect_response(lambda answer: "/api/orders" in answer.url and "page=2" in answer.url) as coming:
            page.get_by_role("button", name="Next page").click()
        data = coming.value.json()
        print("the answer has:", {name: value for name, value in data.items() if name != "items"})
        print("one order in it:", data["items"][0])
        expect(page.get_by_role("status")).to_contain_text("page 2 of")
        print("and on the screen:", page.get_by_role("row").nth(1).get_by_role("cell").all_inner_texts())
    browser.close()

# prints
# document  200 /orders
# fetch     200 /api/orders?page=1&search=
# script    200 /tracker.js
# the answer has: {'page': 2, 'pages': 3, 'total': 23}
# one order in it: {'number': 1011, 'customer': 'Noura C.', 'city': 'Abha', 'total': '250.00', 'status': 'sent', 'reference': 'R-011'}
# and on the screen: ['1011', 'Noura C.', 'Abha', '250.00', 'sent', 'Cancel']`,
      B('كان الجدول يعرض السعر مقرباً: 12.5. والجواب فيه `12.4875`. جمعت الشركة أسعار الشاشة 40,000 مرة، وظهر فرق في المجموع لم يفهمه أحد.', 'The table showed a rounded price of 12.5, and the answer had `12.4875` in it. The company added up the prices of the screen 40,000 times, and nobody understood the difference in the total.'), { show: 1 }),
    L(B('أي عنوان يحمل بياناتي؟', 'Which address has my data?'),
      B('في موقع حقيقي ترى مئة طلب، لا ثلاثة. لا تقرأها واحداً واحداً. خذ من الشاشة **شيئاً نادراً**: اسم عميل، ورقم طلب، ومبلغاً. ثم ابحث: أي جواب فيه الثلاثة؟\n\nالمثال يفعل ذلك. و`answers` هنا قائمة مكتوبة، وفي عملك تملؤها من `page.on("response", ...)`.\n\n**وثلاثة أسباب لأن لا تجد شيئاً:**\n\n- النص على الشاشة **منسّق**: تراه `1,250.00` وهو في الجواب `1250`. ابحث بلا فواصل.\n- الحروف العربية تأتي أحياناً هكذا: `\\u0633`. النص نفسه، بكتابة أخرى. انظر إلى آخر سطرين. ابحث في `json.loads(body)`، لا في النص الخام.\n- البيانات داخل الصفحة نفسها (HTML)، لا في عنوان آخر. عندها عد إلى الأسبوع 16.\n\nوقبل أن تستعمل عنواناً وجدته: **هو باب داخلي، لا وعد.** لم يخبرك به أحد، وقد يتغير غداً بلا إعلان. فاكتبه في الإذن (`permission.toml`)، واسأل صاحب الموقع عنه بالاسم. أحياناً يكون الجواب: «استعمل عنواننا الرسمي، وهذا مفتاحك».',
        'On a real site you see a hundred requests, and not three. Do not read them one by one. Take **something rare** from the screen: the name of a customer, the number of an order, an amount. Then search: which answer has all three in it?\n\nThe example does that. Here, `answers` is a list that I have written; at work you fill it from a `page.on("response", ...)`.\n\n**There are three reasons for finding nothing:**\n\n- The text on the screen has been **formatted**: you see `1,250.00`, and the answer has `1250`. Search without the commas.\n- Arabic letters sometimes come like this: `\\u0633`. It is the same text, written in another way. See the last two lines. Search in a `json.loads(body)`, and not in the raw text.\n- The data is in the page itself (HTML), and not at another address. Then go back to week 16.\n\nBefore you use an address that you have found: **it is a door inside the house, and not a promise.** Nobody told you about it, and it may change tomorrow without notice. So write it into the permission (`permission.toml`), and ask the owner of the site about it by name. Sometimes the answer is: “use our official one, and here is your key”.'),
      `import json


def find_source(seen: list[str], answers: list[dict]) -> list[tuple[int, str]]:
    """Which address does the data come from? \`seen\` holds words from the screen, \`answers\` the traffic of the page."""
    found = []
    for answer in answers:
        hits = sum(word in answer["body"] for word in seen)
        if hits:
            found.append((hits, answer["type"], answer["url"]))
    return [(hits, url) for hits, kind, url in sorted(found, key=lambda f: (-f[0], f[1] != "json"))]


answers = [
    {"url": "/orders", "type": "html", "body": "<h1>Orders</h1><p>Loading…</p>"},
    {"url": "/api/menu", "type": "json", "body": json.dumps({"items": ["Orders", "Reports"]})},
    {"url": "/api/orders?page=1&search=", "type": "json", "body": json.dumps({"items": [{"number": 1001, "customer": "Sara A.", "total": "125.00"}], "total": 23})},
    {"url": "/tracker.js", "type": "script", "body": "/* counts visitors */"},
]
print(find_source(["Sara A.", "125.00", "1001"], answers))
print(find_source(["Orders"], answers), "<- a word that is everywhere tells you nothing")
print(find_source(["سارة"], [{"url": "/api/names", "type": "json", "body": json.dumps({"name": "سارة"})}]), "<- why not?")
print(json.dumps({"name": "سارة"}))

# prints
# [(3, '/api/orders?page=1&search=')]
# [(1, '/api/menu'), (1, '/orders')] <- a word that is everywhere tells you nothing
# [] <- why not?
# {"name": "\\u0633\\u0627\\u0631\\u0629"}`,
      B('بحثت عن «الرياض» فوجدت 40 جواباً: القائمة، والخريطة، والإعلانات. ثم بحثت عن مبلغ `7,312.50`، فوجدت واحداً. الكلمة النادرة توفر ساعة.', 'I searched for “Riyadh” and found 40 answers: the menu, the map, the ads. Then I searched for an amount, `7,312.50`, and found one. A rare word saves you an hour.'), { run: 1 }),
    L(B('المتصفح يدخل، وrequests تكمل', 'The browser signs in, and requests goes on'),
      B('المتصفح ثقيل: مئات الميغابايت، ومعه الصور والخطوط. وأنت تحتاج إليه لشيء واحد غالباً: **الدخول**. بعده خذ ملفات الارتباط منه، وأكمل بـ `requests`:\n\n```\nfor cookie in state["cookies"]:\n    session.cookies.set(cookie["name"], cookie["value"],\n                        domain=cookie["domain"], path=cookie["path"])\n```\n\nانظر إلى المثال: الطلبات نفسها، بلا متصفح، وبأسئلة أقل للبوابة. ومع 300 صفحة يصير الفرق ساعات.\n\n**وانتبه إلى أربعة أشياء:**\n\n- `401` أو تحويل إلى `/login` معناه أن الجلسة انتهت. افتح المتصفح مرة، ثم أكمل. هذا ما تفعله `api.py`.\n- بعض المواقع تطلب رمزاً آخر في الترويسات (CSRF). ستراه في الطلب الأصلي في Network.\n- **الإبطاء ضروري الآن.** المتصفح كان بطيئاً وحده، و`requests` يمكن أن ترسل مئة طلب في الثانية.\n- إن رفض الموقع `requests` وقبل المتصفح، فهو لا يريد برامج. لا تتنكر. اسأل.\n\nوللكتابة (حفظ طلب، حذف) ابق مع النموذج: الصفحة تفحص أشياء قبل الإرسال، والعنوان الداخلي قد لا يفحصها.',
        'A browser is heavy: hundreds of megabytes, with images and fonts. Mostly you need it for a single thing: **signing in**. After that, take its cookies, and go on with `requests`:\n\n```\nfor cookie in state["cookies"]:\n    session.cookies.set(cookie["name"], cookie["value"],\n                        domain=cookie["domain"], path=cookie["path"])\n```\n\nSee the example: the same orders, without a browser, and with fewer questions to the portal. With 300 pages the difference is hours.\n\n**Take care of four things:**\n\n- A `401`, or being sent to `/login`, means that the session has ended. Open the browser once, and go on. This is what `api.py` does.\n- Some sites want one more secret in the headers (CSRF). You see it in the original request, in the Network tab.\n- **Slowing down is needed now.** The browser was slow by itself, and `requests` can send a hundred questions a second.\n- If the site refuses `requests` and accepts the browser, it does not want programs. Do not disguise yourself. Ask.\n\nFor writing (saving an order, deleting one) stay with the form: the page checks things before it sends them, and the address inside may not.'),
      `import requests
from playwright.sync_api import sync_playwright

from orders import all_orders
from session import signed_in

BASE = "http://127.0.0.1:8300"


def asked() -> int:
    return requests.get(f"{BASE}/_state", timeout=10).json()["counts"]["requests"]


def client(state: dict) -> requests.Session:
    """A session of requests that carries the cookies of the browser."""
    session = requests.Session()
    for cookie in state["cookies"]:
        session.cookies.set(cookie["name"], cookie["value"], domain=cookie["domain"], path=cookie["path"])
    return session


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, BASE, "demo") as page:
        start = asked()
        page.reload()
        by_hand = all_orders(page)
        print("read from the screen:", len(by_hand), "orders, and the portal was asked", asked() - start - 1, "times")
        state = page.context.storage_state()
    browser.close()                                                # from here on there is no browser any more

session, rows, number, start = client(state), [], 1, asked()
while True:
    answer = session.get(f"{BASE}/api/orders", params={"page": number}, timeout=30)
    answer.raise_for_status()                                      # 401: the session has ended, sign in with the browser again
    data = answer.json()
    rows += data["items"]
    if number >= data["pages"]:
        break
    number += 1
print("read from the address:", len(rows), "orders, and the portal was asked", asked() - start - 1, "times")
print("the same orders:", [str(o["number"]) for o in rows] == [row[0] for row in by_hand], "| and more about each:", sorted(set(rows[0]) - {"number", "customer", "city", "total", "status"}))

# prints
# read from the screen: 23 orders, and the portal was asked 5 times
# read from the address: 23 orders, and the portal was asked 3 times
# the same orders: True | and more about each: ['reference']`,
      B('صار البرنامج أسرع مئة مرة، وفرح الجميع. بعد ساعتين منع الموقع عنوان الشركة كله، ولم يستطع قسم المشتريات أن يفتحه بيده. سطر `time.sleep(0.2)` كان يكفي.', 'The program was a hundred times faster, and everybody was happy. Two hours later the site had blocked the address of the whole company, and the purchasing department could not open it by hand. A line with `time.sleep(0.2)` would have been enough.'), { show: 1 }),
    L(B('أوقف ما لا تحتاج إليه', 'Stop what you do not need'),
      B('`page.goto` لا تعود إلا حين ينتهي تحميل **كل شيء**: الصور، والخطوط، وعدّاد الزوار. في بوابتنا يأخذ `tracker.js` ثانيتين، ولا يفيدك في شيء.\n\n`page.route("**/*", f)` تضع دالتك بين الصفحة والشبكة. كل طلب يمر بها، ولها ثلاثة أجوبة:\n\n- `route.continue_()`: دعه يمر.\n- `route.abort()`: أوقفه، كأن الشبكة مقطوعة.\n- `route.fulfill(...)`: أجب أنت بدل الخادم. هذا الدرس القادم.\n\nالقاعدة الآمنة: أوقف بالنوع (`image`، `font`، `media`) وبأسماء الغرباء (الإعلانات، والتحليلات). **ولا توقف `script` كله**: هو من يرسم الصفحة.\n\nوبعد كل قاعدة جديدة اسأل: هل ما زالت الأرقام نفسها؟ أحياناً تنتظر الصفحة شيئاً أوقفته أنت.\n\nوإن كان الانتظار وحده هو المشكلة، فجرّب أولاً `page.goto(url, wait_until="domcontentloaded")`، ثم `expect` على ما تحتاج إليه. سطر واحد، وبلا قواعد.',
        'A `page.goto` only comes back when **everything** has loaded: images, fonts, the counter of visitors. In our portal, `tracker.js` takes two seconds, and is of no use to you.\n\n`page.route("**/*", f)` puts your function between the page and the network. Each request goes through it, and it has three answers:\n\n- `route.continue_()`: let it pass.\n- `route.abort()`: stop it, as if the line were down.\n- `route.fulfill(...)`: you answer in place of the server. That is the next lesson.\n\nThe safe rule: stop by kind (`image`, `font`, `media`), and by the names of strangers (ads, analytics). **Do not stop every `script`**: it is what draws the page.\n\nAfter each new rule, ask: are the numbers still the same? Sometimes the page waits for something that you have stopped.\n\nIf the waiting is the only problem, first try a `page.goto(url, wait_until="domcontentloaded")`, and then an `expect` for what you need. It is one line, without any rules.'),
      `import time

from playwright.sync_api import expect, sync_playwright

from session import signed_in

NOT_NEEDED = {"image", "font", "media"}
STRANGERS = ("/tracker.js", "analytics", "ads.")


def only_what_is_needed(route) -> None:
    request = route.request
    if request.resource_type in NOT_NEEDED or any(word in request.url for word in STRANGERS):
        route.abort()
    else:
        route.continue_()


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        failed = []
        page.on("requestfailed", lambda request: failed.append(request.url.split("8300")[1]))
        for name in ("everything", "only what is needed"):
            if name != "everything":
                page.route("**/*", only_what_is_needed)
            start = time.perf_counter()
            page.goto("/orders")
            print(f"{name}: goto came back after", "more than 2 seconds" if time.perf_counter() - start > 2 else "less than 2 seconds", "| not loaded:", failed)
        expect(page.get_by_role("status")).to_contain_text("23 orders")
        print("and the page still works:", page.get_by_role("status").inner_text())
    browser.close()

# prints
# everything: goto came back after more than 2 seconds | not loaded: []
# only what is needed: goto came back after less than 2 seconds | not loaded: ['/tracker.js']
# and the page still works: 23 orders, page 1 of 3`,
      B('أوقف البرنامج كل عنوان فيه `ads.`، ليمنع الإعلانات. وكان ملف الطلبات اسمه `downloads.json`. ظل الجدول فارغاً يومين.', 'The program stopped every address with `ads.` in it, to keep out the ads. The file with the orders was called `downloads.json`. The table stayed empty for two days.'), { show: 1 }),
    L(B('جرّب الأيام التي لم تأت بعد', 'Try the days that have not come yet'),
      B('برنامجك يعمل اليوم، والبوابة سليمة. ماذا سيفعل في يوم بلا طلبات؟ وحين يقول الخادم 500؟ وحين يقول «5 طلبات» ويرسل واحداً؟ لا تستطيع أن تطلب من المورد أن يتعطل. لكن `route.fulfill` تستطيع أن تلعب دوره:\n\n```\npage.route("**/api/orders*", answer_with({"status": 500}))\n```\n\nالصفحة حقيقية، والكود حقيقي، والجواب منك.\n\nوانظر إلى الفرق في النتيجة: يوم بلا طلبات يعطي `[]`، وهذا **صحيح**. والأيام الأربعة الأخرى إما بيانات سليمة وإما `STOPPED`. لا يوجد يوم واحد يعود فيه البرنامج بقائمة فارغة لأن شيئاً تعطل. هذا هو ما تختبره.\n\nوتفصيل صغير يضيّع ساعة: إن كانت دالتك تقبل معاملين، أعطاها Playwright الطلب (`request`) في الثاني. لذلك في المثال دالة تصنع دالة، لا `lambda route, answer=answer`.\n\nضع هذه الأيام في ملف اختبارات، كما في `test_bad_days.py`. وكلما حدث يوم غريب حقاً، أضفه إليها.',
        'Your program works today, and the portal is fine. What will it do on a day without orders? And when the server says 500? And when it says “5 orders”, and sends one? You cannot ask the supplier to break down. But `route.fulfill` can play their part:\n\n```\npage.route("**/api/orders*", answer_with({"status": 500}))\n```\n\nThe page is real, your code is real, and the answer is yours.\n\nLook at the difference in what comes out: a day without orders gives an `[]`, and that is **right**. The other four are either good data or `STOPPED`. There is not a single day on which the program comes back with an empty list because something broke. This is what you are testing.\n\nA small detail that costs an hour: if your function takes two parameters, Playwright puts the `request` into the second one. That is why the example has a function that makes a function, and no `lambda route, answer=answer`.\n\nPut these days into a file of tests, as in `test_bad_days.py`. Each time a really strange day happens, add it.'),
      `from playwright.sync_api import sync_playwright

from orders import all_orders
from session import signed_in

ONE = {"number": 7, "customer": "Sara <b>B.</b>", "city": "Abha", "total": "0.00", "status": "new", "reference": "PO-7"}
BAD_DAYS = {
    "no orders at all": {"json": {"items": [], "page": 1, "pages": 1, "total": 0}},
    "one, with a strange name": {"json": {"items": [ONE], "page": 1, "pages": 1, "total": 1}},
    "it says 5, and sends one": {"json": {"items": [ONE], "page": 1, "pages": 1, "total": 5}},
    "the server has an error": {"status": 500, "body": "Internal Server Error"},
    "the line is down": None,
}


def answer_with(answer: dict | None):
    """A function for page.route: it never lets the question reach the portal."""
    return lambda route: route.fulfill(**answer) if answer else route.abort()


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        for name, answer in BAD_DAYS.items():
            page.route("**/api/orders*", answer_with(answer))
            page.goto("/orders")
            try:
                print(f"{name}: {all_orders(page)}")
            except AssertionError as error:
                print(f"{name}: STOPPED, {str(error).splitlines()[0]}")
            page.unroute("**/api/orders*")
    browser.close()

# prints
# no orders at all: []
# one, with a strange name: [['7', 'Sara <b>B.</b>', 'Abha', '0.00', 'new']]
# it says 5, and sends one: STOPPED, the portal says 5 orders, and we have read 1
# the server has an error: STOPPED, Locator expected to have text 're.compile('\\\\d+ orders, page 1 of \\\\d+')'
# the line is down: STOPPED, Locator expected to have text 're.compile('\\\\d+ orders, page 1 of \\\\d+')'`,
      B('تعطل خادم المورد ليلة، فقرأ البرنامج «0 طلبات»، وألغى كل ما كان عندنا لأنه «لم يعد موجوداً عندهم». لم يجرّب أحد ذلك اليوم قبل أن يأتي.', 'One night the server of the supplier broke down. The program read “0 orders”, and cancelled all that we had, as it was “not there any more”. Nobody had tried that day before it came.'), { show: 1 })
  ],
  practice: [
    P('في المثال الأول اطبع لكل جواب نوع محتواه: `answer.headers.get("content-type")`.', 'In the first example, print the type of the content for each answer: `answer.headers.get("content-type")`.', '`application/json` هو ما تبحث عنه. وعنوانه هو باب البيانات.', 'The `application/json` is the one you are looking for. Its address is the door to the data.'),
    P('افتح موقعاً تستعمله، وتبويب Network، واختر Fetch/XHR، وابحث (Ctrl+F) عن رقم نادر تراه على الشاشة.', 'Open a site that you use, go to the Network tab, choose Fetch/XHR, and search (Ctrl+F) for a rare number from the screen.', 'غالباً جواب واحد. انظر إلى عنوانه، وإلى ما فيه ولا يظهر على الشاشة.', 'Mostly there is one answer. Look at its address, and at what is in it and not on the screen.'),
    P('في مثال `requests` امسح ملفات الارتباط قبل الحلقة: `session.cookies.clear()`.', 'In the example with `requests`, clear the cookies before the loop: `session.cookies.clear()`.', '`401 Client Error`. احذف سطر `raise_for_status` وانظر كم تصير الرسالة غامضة.', '`401 Client Error`. Delete the line with `raise_for_status`, and see how unclear the message gets.'),
    P('شغّل البوابة بـ `--slow 3`، ثم مثال الإيقاف.', 'Start the portal with `--slow 3`, and then run the example that stops things.', 'مع كل شيء: أكثر من 6 ثوان. مع ما تحتاج إليه: أقل من ثانيتين.', 'With everything: more than 6 seconds. With what is needed: less than two.'),
    P('في المثال الأخير أضف يوماً: `{"json": {"error": "please try again later"}}`.', 'In the last example, add a day: `{"json": {"error": "please try again later"}}`.', 'خطأ بحالة 200، وهو شائع. هل قال البرنامج `STOPPED`، أم `[]`؟', 'An error with a status of 200, and that is common. Did the program say `STOPPED`, or `[]`?'),
    P('شغّل `python -m pytest -q test_bad_days.py`، ثم احذف سطر `assert` من `all_orders` وشغّلها ثانية.', 'Run `python -m pytest -q test_bad_days.py`, then delete the line with `assert` from `all_orders`, and run it again.', 'اختبار واحد يفشل: «تقول 5 وترسل واحداً». هذا السطر كان يحرسك.', 'One test fails: “it says 5, and sends one”. That line was guarding you.')
  ],
  drills: [
    D(B('اكتب `should_block(kind, url, own)`: هل نوقف هذا الطلب؟ نعم إن كان النوع `image` أو `font` أو `media`. ونعم إن لم يكن مضيفه (host) هو `own` ولا فرعاً منه مثل `api.shop.test` لـ `shop.test`. وإلا لا. لا توقف `document` أبداً. أعد `True` أو `False`.', 'Write `should_block(kind, url, own)`: do we stop this request? Yes if its kind is `image`, `font` or `media`. Yes, too, if its host is neither `own` nor a part of it, as `api.shop.test` is of `shop.test`. Otherwise no. Never stop a `document`. Return `True` or `False`.'),
      `def should_block(kind, url, own):
    return own not in url`,
      { test: `own = "shop.test"
assert should_block("image", "https://shop.test/logo.png", own) is True
assert should_block("fetch", "https://api.shop.test/orders", own) is False and should_block("script", "https://shop.test/app.js", own) is False
assert should_block("script", "https://ads.example/x.js?from=shop.test", own) is True, "the name is only in the question"
assert should_block("fetch", "https://notshop.test/orders", own) is True, "another site with a similar name"
assert should_block("fetch", "https://shop.test:8443/downloads.json", own) is False
assert should_block("document", "https://pay.example/", own) is False` },
      [B('`urlsplit(url).hostname` من `urllib.parse`: بلا منفذ وبلا مسار.', '`urlsplit(url).hostname` from `urllib.parse`: without a port and a path.'), B('`host == own or host.endswith("." + own)`', '`host == own or host.endswith("." + own)`')],
      `from urllib.parse import urlsplit

def should_block(kind, url, own):
    if kind == "document":
        return False
    host = urlsplit(url).hostname or ""
    return kind in {"image", "font", "media"} or not (host == own or host.endswith("." + own))`),
    D(B('اكتب `cookies_for(state, host)`: ‏`state["cookies"]` فيها `name` و`value` و`domain`. أعد قاموساً `{name: value}` لما يُرسل إلى `host`. ‏`domain` يبدأ بنقطة (`.shop.test`) يعني الموقع وكل فروعه، وبلا نقطة يعني هذا المضيف وحده. إن تكرر الاسم فالمضيف الدقيق (بلا نقطة) يفوز.', 'Write `cookies_for(state, host)`: `state["cookies"]` has a `name`, a `value` and a `domain`. Return a dictionary `{name: value}` of what goes to `host`. A `domain` that begins with a dot (`.shop.test`) means the site and all of its parts, and without a dot only this host. If a name is there twice, the exact host (without a dot) wins.'),
      `def cookies_for(state, host):
    return {c["name"]: c["value"] for c in state["cookies"] if c["domain"] in host}`,
      { test: `c = lambda name, value, domain: {"name": name, "value": value, "domain": domain}
state = {"cookies": [c("session", "exact", "api.shop.test"), c("session", "wide", ".shop.test"), c("lang", "ar", ".shop.test"), c("other", "x", "shop.test"), c("ad", "y", ".ads.example")]}
assert cookies_for(state, "api.shop.test") == {"session": "exact", "lang": "ar"}
assert cookies_for(state, "shop.test") == {"session": "wide", "lang": "ar", "other": "x"}
assert cookies_for(state, "notshop.test") == {}
assert cookies_for({"cookies": []}, "shop.test") == {}` },
      [B('لنقطة في الأول: `host == domain[1:] or host.endswith(domain)`.', 'With a dot at the start: `host == domain[1:] or host.endswith(domain)`.'), B('مرّ مرتين: أولاً ذات النقطة، ثم الدقيقة، فتكتب الدقيقة فوقها.', 'Go through them twice: first those with a dot, then the exact ones, which write over them.')],
      `def cookies_for(state, host):
    wide = {c["name"]: c["value"] for c in state["cookies"] if c["domain"].startswith(".") and (host == c["domain"][1:] or host.endswith(c["domain"]))}
    exact = {c["name"]: c["value"] for c in state["cookies"] if c["domain"] == host}
    return wide | exact`),
    D(B('اكتب `where(word, value, path="")`: ابحث داخل JSON (قواميس وقوائم متداخلة) عن كل مكان فيه القيمة `word`، وأعد قائمة مسارات مثل `"items[0].customer"`. قارن بالنص: `str(value)`، بلا فواصل الآلاف في الطرفين، فتجد `"1,250"` العدد `1250`. لا تطابق جزءاً من نص. المسارات بترتيب ظهورها.', 'Write `where(word, value, path="")`: search inside JSON (dictionaries and lists in each other) for each place that has the value `word`, and return a list of paths like `"items[0].customer"`. Compare as a text, with `str(value)`, without the commas of thousands on both sides, so that `"1,250"` finds the number `1250`. A part of a text does not count. The paths are in the order in which they appear.'),
      `def where(word, value, path=""):
    return [key for key, inner in value.items() if word in str(inner)]`,
      { test: `data = {"total": 23, "items": [{"number": 1001, "customer": "Sara A.", "paid": 1250}, {"number": 1002, "customer": "Omar", "note": "Sara A. knows", "tags": ["new", "Sara A."]}]}
assert where("Sara A.", data) == ["items[0].customer", "items[1].tags[1]"], where("Sara A.", data)
assert where("1,250", data) == ["items[0].paid"]
assert where("23", data) == ["total"] and where("nobody", data) == []
assert where("7", [5, 7]) == ["[1]"]
assert where("x", {"a": {"b": "x"}}) == ["a.b"]` },
      [B('ثلاث حالات: `dict`، و`list`، وقيمة عادية. في الأوليين تنادي الدالة نفسها.', 'There are three cases: a `dict`, a `list`, and a plain value. In the first two the function calls itself.'), B('المسار الجديد: `f"{path}.{key}".lstrip(".")` للقاموس، و`f"{path}[{i}]"` للقائمة.', 'The new path: `f"{path}.{key}".lstrip(".")` for a dictionary, and `f"{path}[{i}]"` for a list.')],
      `def where(word, value, path=""):
    if isinstance(value, dict):
        return [hit for key, inner in value.items() for hit in where(word, inner, f"{path}.{key}".lstrip("."))]
    if isinstance(value, list):
        return [hit for i, inner in enumerate(value) for hit in where(word, inner, f"{path}[{i}]")]
    return [path] if str(value).replace(",", "") == word.replace(",", "") else []`),
    D(B('اكتب `read_all(get)`: ‏`get(page)` تعيد `(status, data)`، و`data` فيها `items` و`page` و`pages` و`total`. اقرأ كل الصفحات وأعد كل العناصر. وارفع `PermissionError` عند `401`، و`RuntimeError` عند أي حالة أخرى غير 200، أو إن لم توجد `items`، أو إن كانت الصفحة التي وصلت غير التي طلبتها، أو إن لم يساوِ العدد `total` في النهاية.', 'Write `read_all(get)`: `get(page)` returns `(status, data)`, and the `data` has `items`, `page`, `pages` and `total`. Read all pages and return all items. Raise a `PermissionError` for a `401`, and a `RuntimeError` for any other status than 200, if there is no `items`, if the page that came is not the one you asked for, or if at the end the number of items is not the `total`.'),
      `def read_all(get):
    status, data = get(1)
    return data.get("items", [])`,
      { test: `def site(items, size=2, **changes):
    pages = max(1, -(-len(items) // size))
    def get(page):
        return 200, {"items": items[(page - 1) * size: page * size], "page": page, "pages": pages, "total": len(items)} | changes
    return get
assert read_all(site([1, 2, 3, 4, 5])) == [1, 2, 3, 4, 5]
assert read_all(site([])) == [], "a day without orders is fine"
def fails(get, kind):
    try:
        read_all(get)
    except kind as error:
        assert type(error) is kind, type(error)
    else:
        raise AssertionError("nobody was told")
fails(lambda page: (401, {"error": "sign in"}), PermissionError)
fails(lambda page: (500, {}), RuntimeError)
fails(lambda page: (200, {"error": "try again later"}), RuntimeError)
fails(site([1, 2, 3], total=9), RuntimeError)
fails(site([1, 2, 3], page=1), RuntimeError)` },
      [B('حلقة `while page <= pages`، والفحوص الأربعة داخلها بعد كل `get`.', 'A loop `while page <= pages`, with the checks inside it, after each `get`.')],
      `def read_all(get):
    rows, page, pages = [], 1, 1
    while page <= pages:
        status, data = get(page)
        if status == 401:
            raise PermissionError("the session has ended")
        if status != 200 or "items" not in data:
            raise RuntimeError(f"page {page}: status {status}, {data}")
        if data["page"] != page:
            raise RuntimeError(f"asked for page {page}, got {data['page']}")
        rows += data["items"]
        page, pages, total = page + 1, data["pages"], data["total"]
    if len(rows) != total:
        raise RuntimeError(f"{total} promised, {len(rows)} received")
    return rows`),
    D(B('اكتب `summary(calls)`: ‏`calls` قائمة `(kind, host, size, ms)` لطلبات صفحة. أعد قائمة `(host, count, size, ms)` لكل مضيف: عدد الطلبات، ومجموع الحجم، و**أطول** زمن (لا مجموعها، فهي تعمل معاً). رتّبها من الأبطأ إلى الأسرع، وعند التساوي بالاسم.', 'Write `summary(calls)`: `calls` is a list of `(kind, host, size, ms)` for the requests of a page. Return a list of `(host, count, size, ms)` for each host: the number of requests, the sum of the sizes, and the **longest** time (not their sum, as they run at the same time). Sort from the slowest to the fastest, and by name if they are equal.'),
      `def summary(calls):
    return sorted((host, 1, size, ms) for kind, host, size, ms in calls)`,
      { test: `calls = [("document", "shop.test", 40, 120), ("fetch", "api.shop.test", 5, 300), ("script", "track.example", 90, 2000), ("image", "shop.test", 500, 300), ("fetch", "api.shop.test", 7, 80)]
got = summary(calls)
assert got == [("track.example", 1, 90, 2000), ("api.shop.test", 2, 12, 300), ("shop.test", 2, 540, 300)], got
assert summary([]) == []` },
      [B('اجمع في قاموس: `count, size, ms = found.get(host, (0, 0, 0))`، ثم `max(ms, ...)`.', 'Collect them in a dictionary: `count, size, ms = found.get(host, (0, 0, 0))`, and then a `max(ms, ...)`.'), B('الترتيب: `key=lambda row: (-row[3], row[0])`', 'The order: `key=lambda row: (-row[3], row[0])`')],
      `def summary(calls):
    found = {}
    for kind, host, size, ms in calls:
        count, total, longest = found.get(host, (0, 0, 0))
        found[host] = (count + 1, total + size, max(longest, ms))
    return sorted(((host, *numbers) for host, numbers in found.items()), key=lambda row: (-row[3], row[0]))`)
  ],
  code: [
    C(B('`api.py`: المتصفح للدخول فقط، و`requests` للقراءة', '`api.py`: the browser only for signing in, and `requests` for reading'), `"""api.py: the browser signs in, and requests does the rest. Needs session.py next to it, and PORTAL_USER and PORTAL_PASSWORD.
python api.py"""
import time

import requests
from playwright.sync_api import sync_playwright

from session import signed_in

BASE = "http://127.0.0.1:8300"


class Portal:
    """Reads the addresses that the page itself reads. A browser is opened only when we are not signed in."""

    def __init__(self, name: str, pause: float = 0.2) -> None:
        self.name, self.pause, self.web, self.browsers = name, pause, None, 0

    def _sign_in(self) -> None:
        self.browsers += 1
        with sync_playwright() as p:
            browser = p.chromium.launch(channel="msedge")
            with signed_in(browser, BASE, self.name) as page:
                state, agent = page.context.storage_state(), page.evaluate("navigator.userAgent")
            browser.close()
        self.web = requests.Session()
        self.web.headers["User-Agent"] = agent                     # some sites tie a session to the browser that began it
        for cookie in state["cookies"]:
            self.web.cookies.set(cookie["name"], cookie["value"], domain=cookie["domain"], path=cookie["path"])

    def get(self, path: str, **params) -> dict:
        for signed_in_again in (False, True):
            if self.web is None:
                self._sign_in()
            answer = self.web.get(BASE + path, params=params, timeout=30, allow_redirects=False)
            if answer.status_code not in (401, 302, 303):          # 401, or sent to the page for signing in
                break
            self.web = None
        answer.raise_for_status()
        if "json" not in answer.headers["Content-Type"]:
            raise ValueError(f"{path} sent {answer.headers['Content-Type']}, and not JSON: the address has changed")
        time.sleep(self.pause)                                     # you are a guest here
        return answer.json()

    def orders(self) -> list[dict]:
        rows, page, pages = [], 1, 1
        while page <= pages:
            data = self.get("/api/orders", page=page)
            rows, page, pages = rows + data["items"], page + 1, data["pages"]
        if len(rows) != data["total"]:
            raise ValueError(f"the portal says {data['total']} orders, and we have {len(rows)}")
        return rows


if __name__ == "__main__":
    portal = Portal("demo")
    print(len(portal.orders()), "orders, browsers opened:", portal.browsers)
    portal.web.cookies.clear()                                     # as if the session had ended
    print(len(portal.orders()), "orders, browsers opened:", portal.browsers)`, { show: 1 }),
    C(B('`test_bad_days.py`: ستة أيام غريبة، قبل أن تأتي', '`test_bad_days.py`: six strange days, before they come'), `"""test_bad_days.py: what does orders.py do on a day when the portal is strange? The page is the real one, the answers are ours.
python portal.py   in another window, and then:   python -m pytest -q test_bad_days.py"""
import pytest
from playwright.sync_api import sync_playwright

from orders import all_orders
from session import signed_in

ONE = {"number": 7, "customer": "Sara B.", "city": "Abha", "total": "50.00", "status": "new", "reference": "PO-7"}


@pytest.fixture(scope="module")
def page():
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
            page.set_default_timeout(3000)
            yield page
        browser.close()


@pytest.fixture
def portal_says(page):
    """portal_says(json=...) or portal_says(status=500): the next answers of /api/orders."""
    def say(**answer):
        page.route("**/api/orders*", lambda route: route.fulfill(**answer))
        page.goto("/orders")
        return all_orders(page)
    yield say
    page.unroute("**/api/orders*")


def test_a_day_without_orders_is_an_empty_list(portal_says):
    assert portal_says(json={"items": [], "page": 1, "pages": 1, "total": 0}) == []


def test_one_order(portal_says):
    assert portal_says(json={"items": [ONE], "page": 1, "pages": 1, "total": 1}) == [["7", "Sara B.", "Abha", "50.00", "new"]]


@pytest.mark.parametrize("answer", [
    {"json": {"items": [ONE], "page": 1, "pages": 1, "total": 5}},             # it says 5, and sends one
    {"json": {"items": [ONE], "page": 2, "pages": 3, "total": 21}},            # we asked for page 1
    {"status": 500, "body": "Internal Server Error"},
    {"json": {"error": "please try again later"}},                             # an error with a status of 200
])
def test_a_strange_answer_stops_the_program(portal_says, answer):
    with pytest.raises(AssertionError):                                        # and never "0 orders today"
        portal_says(**answer)`, { show: 1 })
  ],
  words: [
    W('network traffic', 'حركة الشبكة: كل ما تطلبه الصفحة وما يصلها', 'all that a page asks for and gets', 'Look at the network traffic to find the address.'),
    W('to intercept', 'يعترض الطلب قبل أن يصل', 'to catch something on its way', 'page.route intercepts every request.'),
    W('third-party script', 'كود من موقع آخر داخل الصفحة، كالإعلانات', 'code of another company on the page', 'A third-party script makes the page slow.'),
    W('internal API', 'عنوان بيانات يستعمله الموقع لنفسه، بلا وعد لك', 'an address for data that a site made for itself', 'An internal API may change without notice.'),
    W('to fulfil a request', 'يجيب عن الطلب بدل الخادم', 'to give the answer to a request yourself', 'The test fulfils the request with an empty list.'),
    W('user agent', 'نص يعرّف به المتصفح أو البرنامج نفسه', 'the text with which a browser or a program introduces itself', 'The user agent says that this is Edge.')
  ],
  read: [
    R('Playwright: Network', 'https://playwright.dev/python/docs/network', 'اقرأ Network events وHandle requests.', 'Read “Network events” and “Handle requests”.'),
    R('Playwright: Mock APIs', 'https://playwright.dev/python/docs/mock', 'أمثلة أخرى على `route.fulfill`، ومنها تغيير جواب حقيقي.', 'More examples of `route.fulfill`, and how to change a real answer.')
  ],
  challenge: B('خذ برنامجاً عندك يقرأ من موقع أو من API، واكتب قائمة بخمسة أيام غريبة: لا بيانات، نصف البيانات، خطأ بحالة 200، الصفحة نفسها مرتين، وحقل اختفى. جرّب كل يوم بجواب مصنوع. واكتب بجانب كل واحد ما فعله البرنامج، وما كان يجب أن يفعله.',
    'Take a program of yours that reads from a site or an API, and write a list of five strange days: no data, half of the data, an error with a status of 200, the same page twice, a field that is gone. Try each day with an answer that you have made. Write next to each what the program did, and what it should have done.'),
  quiz: [
    Q(B('متى تقرأ الشاشة بدل الجواب من الخادم؟', 'When do you read the screen, and not the answer of the server?'), [B('حين أسأل ماذا يرى العميل', 'When I ask what the customer sees'), B('حين تكون البيانات كثيرة', 'When there is a lot of data'), B('حين أريد الأنواع الصحيحة', 'When I want the right types'), B('حين تكون الشبكة بطيئة', 'When the network is slower than usual')], B('الجواب هو ما وصل، والشاشة هي ما عُرض. وقد تقرّب الصفحة أو تخفي أو تخطئ.', 'The answer is what has arrived, and the screen is what is shown. The page may round, hide, or make a mistake.')),
    Q(B('بحثت عن اسم عربي في الأجوبة ولم تجده، وهو على الشاشة. ما أول احتمال؟', 'You searched the answers for an Arabic name and did not find it, though it is on the screen. What do you think of first?'), [B('الحروف مكتوبة بصيغة `\\u0633`', 'The letters are written as `\\u0633`'), B('الاسم محذوف من قاعدة البيانات', 'The name was deleted from the database'), B('الموقع يمنع البحث بالعربية', 'The site does not allow a search in Arabic'), B('المتصفح ترجم الصفحة', 'The browser has translated the page')], B('JSON يسمح بكتابة الحرف برقمه. ابحث بعد json.loads، لا في النص الخام.', 'JSON lets you write a letter by its number. Search after a json.loads, and not in the raw text.')),
    Q(B('بعد الدخول بالمتصفح أكملت بـ `requests`، والآن يأتي `401`. ماذا تفعل؟', 'After signing in with the browser you went on with `requests`, and now a `401` comes. What do you do?'), [B('أفتح المتصفح مرة، وآخذ الجلسة الجديدة', 'Open the browser once, and take the new session'), B('أعيد الطلب نفسه مرة بعد مرة حتى يمر', 'Send the same request again and again until it goes through'), B('أغيّر عنوان الشبكة لبرنامجي', 'Change the network address of my program'), B('أتجاهلها، وأكتب صفراً في التقرير', 'Ignore it, and write a zero into the report')], B('401 تعني: لا أعرفك الآن. فالجلسة انتهت، والعلاج دخول واحد، لا إعادة.', '401 means: I do not know you now. The session has ended, and the remedy is to sign in once, and not to try again.')),
    Q(B('الصفحة لا تنتهي من التحميل بسبب عدّاد زوار بطيء. ما أبسط علاج؟', 'A page does not finish loading because of a slow counter of visitors. What is the simplest remedy?'), [B('`wait_until="domcontentloaded"` ثم `expect`', '`wait_until="domcontentloaded"`, then an `expect`'), B('`time.sleep(10)` بعد `goto`', 'A `time.sleep(10)` after the `goto`'), B('إيقاف كل ملفات الجافاسكربت التي تطلبها الصفحة', 'To stop all of the JavaScript files that the page asks for'), B('مهلة من خمس دقائق لكل صفحة', 'A limit of five minutes for each page')], B('لا تنتظر ما لا تحتاج إليه، وانتظر ما تحتاج إليه بالاسم. وإيقاف كل الجافاسكربت يوقف الجدول نفسه.', 'Do not wait for what you do not need, and wait for what you need by name. To stop all of the JavaScript stops the table, too.')),
    Q(B('في اختبار اليوم الغريب، ما النتيجة التي يجب ألا تظهر أبداً؟', 'In a test of a strange day, which result must never come out?'), [B('قائمة فارغة لأن الخادم تعطل', 'An empty list because the server broke down'), B('خطأ واضح في أول ثانية من التشغيل', 'A clear error in the very first second of the run'), B('توقف البرنامج برسالة', 'The program stops with a message'), B('قائمة فارغة ليوم بلا طلبات', 'An empty list for a day without orders')], B('صفر من عطل يشبه صفراً حقيقياً، وما بعده يصدّقه: يحذف ويلغي ويرسل.', 'A zero from a failure looks like a real zero, and all that comes after believes it: it deletes, cancels and sends.')),
    Q(B('وجدت عنواناً داخلياً يعطي كل بيانات الموقع. ما الخطوة التالية؟', 'You have found an address inside a site that gives you all of its data. What comes next?'), [B('أكتبه في الإذن، وأسأل صاحب الموقع عنه', 'Write it into the permission, and ask the owner about it'), B('أقرأ كل ما فيه الليلة، قبل أن يغلقه أحد', 'Read everything in it tonight, before somebody closes the door'), B('أنشره ليستفيد منه غيري', 'Publish it, so that others can use it'), B('أستعمله بصمت، فهو مفتوح', 'Use it in silence, as it is open')], B('هو باب داخلي لا وعد. وقد يعطيك صاحبه عنواناً رسمياً لا يتغير فجأة.', 'It is a door inside the house, and not a promise. The owner may give you an official address that does not change overnight.')),
    T(B('أكمل، ليجيب الاختبار بدل الخادم: ‏`route.____(status=500)`', 'Complete it, so that the test answers in place of the server: `route.____(status=500)`'), ['fulfill'], B('continue_ تدع الطلب يمر، وabort توقفه، وfulfill تجيب عنه.', 'The word continue_ lets a request pass, abort stops it, and fulfill answers it.')),
    T(B('أكمل، لتنتظر جواباً بعينه: ‏`with page.____(lambda r: "/api/orders" in r.url) as coming:`', 'Complete it, to wait for a certain answer: `with page.____(lambda r: "/api/orders" in r.url) as coming:`'), ['expect_response'], B('ثم اضغط داخلها، وخذ coming.value.json() بعد الضغطة.', 'And then a coming.value.json(), after the click.')),
    O(B('رتّب الانتقال من المتصفح إلى `requests`.', 'Put the way from the browser to `requests` in order.'), [B('أسجّل الدخول بالمتصفح', 'Sign in with the browser'), B('آخذ ملفات الارتباط من السياق', 'Take the cookies from the context'), B('أغلق المتصفح', 'Close the browser'), B('أضعها في `requests.Session`', 'Put them into a `requests.Session`'), B('أقرأ الصفحات بهدوء، واحدة بعد أخرى', 'Read the pages calmly, one after the other')], B('ملفات الارتباط تؤخذ قبل الإغلاق، فبعده لا يوجد سياق.', 'The cookies are taken before the closing, as after that there is no context.'))
  ]
};
