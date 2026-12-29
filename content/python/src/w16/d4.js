// Python week 16, day 4 — pages built by JavaScript: what requests does not see, the hidden API, JSON inside the page, Playwright (locators, waiting, "Load more", pictures and PDF).
// Checked 2026-12-29 on Python 3.14 with Playwright 1.63.0 driving the installed Edge (channel="msedge"), requests 2.34.2 and beautifulsoup4 4.15.0, against shop_site.py.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صفحات تبنيها الجافاسكربت', 'Pages built by JavaScript'),
  goal: B('تعرف لماذا لا ترى `requests` ما تراه بعينك، وتختار أخف طريق: الرابط الخفي، أو JSON داخل الصفحة، أو متصفح حقيقي.',
    'You know why `requests` does not see what your eyes see, and choose the lightest way: the hidden address, the JSON inside the page, or a real browser.'),
  learn: [
    L(B('ما أرسله الخادم، وما صنعه المتصفح', 'What the server sent, and what the browser made'),
      B('تفتح صفحة فيها خمسة منتجات، و`requests` تعيد الصفحة نفسها بلا منتج واحد. لا خطأ في كودك.\n\nالخادم أرسل صفحة شبه فارغة ومعها سكربت. ثم شغّل المتصفح السكربت، فطلب البيانات بـ `fetch`، ورسمها بـ `createElement`. وأنت كتبت مثلها بيدك في الأسبوع الماضي. و`requests` لا تشغّل السكربت.\n\n**وكيف تعرف في دقيقة؟** في المتصفح طريقتان لرؤية الكود، ولا تتساويان:\n\n- **عرض مصدر الصفحة** (Ctrl+U): ما أرسله الخادم. هو ما تراه `requests`.\n- **فحص العنصر** (Inspect): الصفحة الآن، بعد عمل السكربت.\n\nخذ اسم منتج تراه، وابحث عنه بـ Ctrl+F في المصدر. وجدته؟ يكفيك Beautiful Soup. لم تجده؟ جاء بعد ذلك.\n\n**والطرق ثلاث، من الأخف إلى الأثقل:**\n\n1. الرابط الذي يطلبه السكربت: JSON جاهز.\n2. JSON مخبأ داخل الصفحة نفسها.\n3. متصفح حقيقي يقوده بايثون.\n\nلا تقفز إلى الثالثة.',
        'You open a page with five products, and `requests` returns the same page with not one of them. There is no mistake in your code.\n\nThe server sent a page that is nearly empty, with a script. Then the browser ran the script, which asked for the data with `fetch` and drew it with `createElement`. You wrote the same by hand last week. And `requests` does not run the script.\n\n**How do you know in a minute?** A browser has two ways to see the code, and they are not equal:\n\n- **View page source** (Ctrl+U): what the server sent. It is what `requests` sees.\n- **Inspect**: the page now, after the work of the script.\n\nTake the name of a product that you see, and look for it with Ctrl+F in the source. Is it there? Beautiful Soup is enough. Is it not? It came afterwards.\n\n**There are three ways, from the lightest to the heaviest:**\n\n1. The address that the script asks: JSON ready to use.\n2. JSON hidden inside the page itself.\n3. A real browser that Python drives.\n\nDo not jump to the third.'),
      `# first run shop_site.py in another window
import re

import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8200/new.html", timeout=15)
soup = BeautifulSoup(r.content, "html.parser")
print(r.status_code, soup.h1.get_text())
print("products:", len(soup.select(".new")))
print("Clock in the page:", "Clock" in r.text)

# the script says where the data comes from
print(re.findall(r'fetch\\("([^"]+)"', r.text))

# prints
# 200 New products
# products: 0
# Clock in the page: False
# ['/api/new.json?page=']`,
      B('إضافة `time.sleep(5)` بعد `requests.get` «حتى تكتمل الصفحة». الرد وصل كاملاً، ولا شيء يعمل فيه بعد ذلك.', 'Adding `time.sleep(5)` after `requests.get` “until the page is complete”. The response came whole, and nothing in it works after that.'), {}),
    L(B('الرابط الخفي', 'The hidden address'),
      B('افتح F12، ثم **Network**، ثم **Fetch/XHR**، وأعد تحميل الصفحة. كل سطر طلب أرسله السكربت. اضغط سطراً وانظر في **Response**: هل فيه بياناتك؟ فهذا هو الرابط. وإذا كان في الصفحة زر «المزيد»، فاضغطه وراقب ما يتغير في العنوان، مثل `page=2`.\n\nثم اطلبه أنت بـ `requests`. تأخذ أسماء وأرقاماً جاهزة، بلا HTML ولا محددات، وأخف على الموقع بكثير.\n\n**وثلاثة حدود:**\n\n- هذا الرابط **ليس وعداً**. لم يُكتب لك، وقد يتغير غداً دون إعلان. فافحص شكل الرد كما في الأسبوع 13.\n- ما أغلقه `robots.txt` والشروط مغلق هنا أيضاً. وإذا كان للموقع API رسمي فهو الأفضل.\n- رابط يحتاج إلى رمز دخول **ليس عاماً**. لا تنسخ رمزاً من المتصفح إلى برنامجك لتتجاوز ذلك.\n\nوإذا عمل الرابط في المتصفح ورفض برنامجك، فانظر ما أرسله المتصفح من ترويسات في **Headers**. كثيراً ما يكون الفرق `Accept` أو `Referer`.',
        'Open F12, then **Network**, then **Fetch/XHR**, and load the page again. Each line is a request that the script sent. Click a line and look at **Response**: is your data in it? Then this is the address. If the page has a “Load more” button, press it and watch what changes in the address, such as `page=2`.\n\nThen ask for it yourself with `requests`. You get names and numbers that are ready, with no HTML and no selectors, and it is much lighter on the site.\n\n**Three limits:**\n\n- This address is **no promise**. It was not written for you, and may change tomorrow with no notice. So check the shape of the response as in week 13.\n- What `robots.txt` and the terms close is closed here too. If the site has an official API, that is better.\n- An address that needs a login token is **not public**. Do not copy a token from the browser into your program to get past that.\n\nIf the address works in the browser and refuses your program, look at the headers that the browser sent under **Headers**. The difference is often `Accept` or `Referer`.'),
      `# first run shop_site.py in another window
import time

import requests

def new_products(get_json, max_pages=50):
    """Every product of the "Load more" list, page after page."""
    for page in range(1, max_pages + 1):
        data = get_json(page)
        if not isinstance(data.get("items"), list) or "more" not in data:
            raise ValueError(f"page {page} has another shape: {sorted(data)}")
        yield from data["items"]
        if not data["more"]:
            return
    raise RuntimeError(f"still more after {max_pages} pages")

session = requests.Session()
session.headers["User-Agent"] = "price-watch/1.0 (+https://example.com/bot)"

def get_json(page):
    time.sleep(1)
    r = session.get("http://127.0.0.1:8200/api/new.json", params={"page": page}, timeout=15)
    r.raise_for_status()
    return r.json()

items = list(new_products(get_json))
print(len(items), "products")
for item in items[:2]:
    print(item["id"], item["name"], item["price"])
try:
    list(new_products(lambda page: {"results": []}))
except ValueError as e:
    print("stopped:", e)

# prints
# 15 products
# 20 Clock 255.0
# 19 حبر طابعة 242.5
# stopped: page 1 has another shape: ['results']`,
      B('السعر في JSON رقم عشري `255.0`. حوّله بـ `Decimal(str(price))`، لا `Decimal(price)`.', 'The price in JSON is a decimal number, `255.0`. Turn it with `Decimal(str(price))`, and not `Decimal(price)`.'), {}),
    L(B('JSON داخل الصفحة', 'JSON inside the page'),
      B('أحياناً لا ترى طلباً في Network، والبيانات ليست في العناصر. فابحث في المصدر عن وسم `<script>` فيه بيانات لا كود:\n\n- `<script type="application/ld+json">`: بيانات كتبها الموقع **لمحركات البحث**، بأسماء متفق عليها من schema.org: `Product`، `name`، `offers.price`، `priceCurrency`. موجودة في متاجر كثيرة، وأثبت من أسماء الأصناف.\n- `<script id="__NEXT_DATA__" type="application/json">` وما يشبهه: بيانات الصفحة كلها، تركها إطار العمل لنفسه.\n\nخذ نص الوسم وأعطه لـ `json.loads`.\n\n**واحتط للأشكال.** محتوى `ld+json` قد يكون كائناً واحداً، أو قائمة، أو كائناً فيه `@graph`. و`@type` قد يكون نصاً أو قائمة. و`offers` كائن أو قائمة. والسعر نص أو رقم. اقبلها كلها، وتجاوز الوسم الخراب ولا تتوقف عنده.\n\nوقبل أن تصدقه قارنه مرة بالسعر الظاهر: بعض المواقع تنسى تحديثه.',
        'Sometimes you see no request in Network, and the data is not in the elements. Then look in the source for a `<script>` tag with data in it and no code:\n\n- `<script type="application/ld+json">`: data that the site wrote **for search engines**, with names agreed on at schema.org: `Product`, `name`, `offers.price`, `priceCurrency`. Many shops have it, and it is steadier than class names.\n- `<script id="__NEXT_DATA__" type="application/json">` and the like: all the data of the page, which the framework left for itself.\n\nTake the text of the tag and give it to `json.loads`.\n\n**Be ready for the shapes.** What is in `ld+json` may be one object, a list, or an object with a `@graph`. The `@type` may be a text or a list. The `offers` may be an object or a list. The price is a text or a number. Accept them all, and pass over a broken tag without stopping at it.\n\nBefore you believe it, compare it once with the price that shows: some sites forget to update it.'),
      `import json
from bs4 import BeautifulSoup

def as_list(value):
    return value if isinstance(value, list) else [] if value is None else [value]

def ld_products(html):
    """The products that the page describes for search engines."""
    for tag in BeautifulSoup(html, "html.parser").select('script[type="application/ld+json"]'):
        try:
            data = json.loads(tag.string or "")
        except json.JSONDecodeError:
            continue                                        # one broken tag is not the end
        for block in as_list(data):
            for thing in as_list(block.get("@graph", block)):
                if "Product" in as_list(thing.get("@type")):
                    offer = (as_list(thing.get("offers")) or [{}])[0]
                    yield thing["name"], offer.get("price"), offer.get("priceCurrency")

page = """<script type="application/ld+json">{"@type": "Product", "name": "Stapler",
  "offers": {"@type": "Offer", "price": "34.00", "priceCurrency": "SAR"}}</script>
<script type="application/ld+json">{broken</script>
<script type="application/ld+json">{"@graph": [{"@type": "WebPage", "name": "Shop"},
  {"@type": ["Product", "Thing"], "name": "Clock", "offers": [{"price": 255, "priceCurrency": "SAR"}]}]}</script>
<script type="application/ld+json">[{"@type": "Product", "name": "Glue"}]</script>"""
for product in ld_products(page):
    print(product)`,
      B('استخراج JSON بتعبير نمطي مثل `{.*?}`. يتوقف عند أول قوس يُغلق داخل البيانات. خذ نص الوسم كله.', 'Taking the JSON out with a pattern such as `{.*?}`. It stops at the first bracket that closes inside the data. Take the whole text of the tag.'), { run: 1 }),
    L(B('متصفح يقوده بايثون', 'A browser that Python drives'),
      B('إذا لم تنفع الأولى ولا الثانية، فعندك **Playwright**: تفتح متصفحاً حقيقياً بلا نافذة، وتشغّل السكربت، وتقرأ الصفحة بعد أن تكتمل.\n\nالتثبيت: `python -m pip install playwright`. ثم إما `playwright install chromium`، وهو تنزيل كبير لمتصفح خاص به، أو تستعمل ما على جهازك: `channel="msedge"` أو `channel="chrome"`، ولا تنزّل شيئاً.\n\n**المحدد** `page.locator(".new")` وصف لما تريد، لا عنصر أمسكته. يبحث من جديد كلما استعملته. والأفضل أن تصفه كما يراه الإنسان: `page.get_by_role("button", name="Load more")`. هكذا يبقى صحيحاً ولو تغيرت أسماء الأصناف.\n\n**والانتظار هو الدرس كله:**\n\n- الأفعال، مثل `click` و`fill` و`inner_text`، **تنتظر وحدها** حتى يظهر العنصر، 30 ثانية على الأكثر.\n- `count` و`all_text_contents` **لا تنتظر**: تعطيك ما هو موجود الآن، وقد يكون لا شيء.\n\nفانتظر أول عنصر بـ `.first.wait_for()`، ثم عُدّ.\n\nومحدد يطابق خمسة عناصر ثم `click` يعطي خطأ `strict mode violation`. وهذا يحميك من الضغط على غير ما تقصد. ضيّق المحدد.',
        'If neither the first nor the second works, there is **Playwright**: you open a real browser with no window, it runs the script, and you read the page once it is complete.\n\nTo install: `python -m pip install playwright`. Then either `playwright install chromium`, a big download of a browser of its own, or use what is on your computer: `channel="msedge"` or `channel="chrome"`, with nothing to download.\n\n**A locator**, `page.locator(".new")`, describes what you want, and is not an element that you hold. It looks again each time you use it. It is best to describe it as a person sees it: `page.get_by_role("button", name="Load more")`. It stays right even if the class names change.\n\n**Waiting is the whole lesson:**\n\n- Actions, such as `click`, `fill` and `inner_text`, **wait by themselves** until the element shows, for 30 seconds at most.\n- `count` and `all_text_contents` **do not wait**: they give you what is there now, which may be nothing.\n\nSo wait for the first element with `.first.wait_for()`, and then count.\n\nA locator that fits five elements and then a `click` gives the error `strict mode violation`. It protects you from pressing something you did not mean. Make the locator narrower.'),
      `# python -m pip install playwright        first run shop_site.py in another window
from playwright.sync_api import Error, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")        # or "chrome"; add headless=False to watch it
    page = browser.new_page()
    response = page.goto("http://127.0.0.1:8200/new.html")
    print(response.status, page.title())

    print("at once:", page.locator(".new").count())
    page.locator(".new").first.wait_for()
    print("after the wait:", page.locator(".new").count())
    print(page.locator(".new").all_text_contents()[:3])

    print(page.get_by_text("Glue").inner_text())
    try:
        page.locator(".new").click()
    except Error as e:
        print(str(e).splitlines()[0])
    print(page.goto("http://127.0.0.1:8200/item/99.html").status)
    browser.close()

# prints
# 200 New products
# at once: 0
# after the wait: 5
# ['Clock: 255', 'حبر طابعة: 242.5', 'Envelope: 230']
# Glue: 217.5
# Locator.click: Error: strict mode violation: locator(".new") resolved to 5 elements:
# 404`,
      B('`time.sleep(5)` بدل `wait_for`. تكفي على جهازك، ولا تكفي في يوم بطيء، وتضيع خمس ثوان في كل يوم سريع.', '`time.sleep(5)` in place of `wait_for`. It is enough on your computer, not enough on a slow day, and wastes five seconds on every fast one.'), {}),
    L(B('«المزيد»، والصورة، وPDF', '“Load more”, a picture and a PDF'),
      B('**زر «المزيد».** اضغط ما دام الزر ظاهراً، وبعد كل ضغطة انتظر عنصراً **بعد** آخر ما كان: `locator(".new").nth(before).wait_for()`. وضع حداً أعلى للضغطات، كما في الصفحات.\n\n**الصورة** `page.screenshot(path=..., full_page=True)` أفضل دليل حين يفشل برنامج يعمل ليلاً. في `except` التقط صورة، واحفظ `page.content()`، ثم ارفع الخطأ. في الصباح ترى ما رآه: صفحة دخول؟ رسالة صيانة؟\n\n**وPDF** من صفحات الأسبوع 14: افتح ملفك بـ `Path(...).resolve().as_uri()`، ثم `page.pdf(prefer_css_page_size=True, print_background=True)`. فيحترم `@page` و`@media print`، والعربية فيه سليمة لأن متصفحاً حقيقياً رسمها. فصار عندك تقرير PDF بلا مكتبة أخرى.\n\n**وما لا تفعله به:** لا تتجاوز به اختبار «أنا لست روبوتاً»، ولا تدخل بحساب ليس لك. إذا طلب الموقع إثبات أنك إنسان، فقد قال لا للبرامج.\n\nوأغلقه دائماً: `with sync_playwright()` ثم `browser.close()`. متصفحات منسية تملأ الذاكرة.',
        '**The “Load more” button.** Press as long as it shows, and after each press wait for an element **after** the last one there was: `locator(".new").nth(before).wait_for()`. Put a limit on the presses, as with the pages.\n\n**A picture**, `page.screenshot(path=..., full_page=True)`, is the best evidence when a program that works at night fails. In the `except`, take a picture, keep `page.content()`, and then raise the error. In the morning you see what it saw: a login page? A notice about repairs?\n\n**A PDF** of the pages of week 14: open your file with `Path(...).resolve().as_uri()`, then `page.pdf(prefer_css_page_size=True, print_background=True)`. It respects `@page` and `@media print`, and Arabic comes out right as a real browser drew it. So you have a PDF report with no other library.\n\n**What you do not do with it:** do not use it to get past an “I am not a robot” test, and do not sign in with an account that is not yours. If a site asks for proof that you are a person, it has said no to programs.\n\nAnd always close it: `with sync_playwright()` and then `browser.close()`. Forgotten browsers fill the memory.'),
      `# first run shop_site.py in another window
from pathlib import Path

from playwright.sync_api import TimeoutError as TooSlow, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    page = browser.new_page()
    page.goto("http://127.0.0.1:8200/new.html")
    rows, more = page.locator(".new"), page.get_by_role("button", name="Load more")
    rows.first.wait_for()
    for _ in range(20):                                   # never "while True"
        if not more.is_visible():
            break
        before = rows.count()
        more.click()
        rows.nth(before).wait_for()                       # the first of the new ones
        print(before, "->", rows.count())
    page.screenshot(path="new.png", full_page=True)

    try:
        page.get_by_role("button", name="Buy").click(timeout=800)
    except TooSlow as e:
        print(str(e).splitlines()[0])

    Path("small.html").write_text('<meta charset="utf-8"><style>@page { size: A4; margin: 15mm }</style>'
                                  '<h1 dir="rtl">تقرير الأسعار</h1>', encoding="utf-8")
    page.goto(Path("small.html").resolve().as_uri())
    page.pdf(path="small.pdf", prefer_css_page_size=True, print_background=True)
    browser.close()
print(Path("new.png").read_bytes()[1:4], Path("small.pdf").read_bytes()[:4])

# prints
# 5 -> 10
# 10 -> 15
# Locator.click: Timeout 800ms exceeded.
# b'PNG' b'%PDF'`,
      B('متصفح لكل منتج في حلقة. افتح متصفحاً واحداً، وصفحة واحدة، وانتقل بها. والفتح أبطأ جزء.', 'A browser for each product in a loop. Open one browser and one page, and move with it. Opening is the slowest part.'), {})
  ],
  practice: [
    P('افتح `/new.html` في المتصفح. ابحث عن `Clock` بـ Ctrl+U، ثم في Inspect.', 'Open `/new.html` in the browser. Look for `Clock` with Ctrl+U, and then in Inspect.', 'ليست في المصدر، وهي في Inspect.', 'It is not in the source, and it is in Inspect.'),
    P('افتح Network ثم Fetch/XHR في الصفحة نفسها، واضغط Load more مرتين.', 'Open Network and then Fetch/XHR on the same page, and press Load more twice.', 'ثلاثة طلبات، والفرق بينها `page` فقط. وفي الأخير `more: false`.', 'Three requests that differ only in `page`. In the last, `more: false`.'),
    P('افتح صفحة منتج في متجر تعرفه، وابحث في مصدرها عن `ld+json`.', 'Open a product page of a shop you know, and look in its source for `ld+json`.', 'في كثير منها `"@type": "Product"` ومعه السعر والعملة.', 'Many have `"@type": "Product"` with the price and the currency.'),
    P('شغّل مثال Playwright مع `headless=False, slow_mo=500`.', 'Run the Playwright example with `headless=False, slow_mo=500`.', 'ترى المتصفح يفتح ويعمل أمامك ببطء. هكذا تفهم لماذا يتعثر.', 'You see the browser open and work slowly in front of you. This is how you find out why it stumbles.'),
    P('احذف `.first.wait_for()` من المثال وشغّله ثلاث مرات.', 'Delete `.first.wait_for()` from the example and run it three times.', 'العدد 0. الصفحة وصلت، والبيانات لم تصل بعد.', 'The count is 0. The page came, and the data has not come yet.'),
    P('اصنع PDF من تقرير الأسبوع 14 بـ Playwright، وافتحه.', 'Make a PDF of the week 14 report with Playwright, and open it.', 'رأس الجدول يتكرر في كل صفحة، والألوان موجودة مع `print_background`.', 'The head of the table repeats on every page, and the colours are there with `print_background`.')
  ],
  drills: [
    D(B('اكتب `where_is(html, text)`: `"page"` إذا كان النص خارج وسوم `<script>`، و`"script"` إذا كان داخلها فقط، و`"later"` إذا لم يكن في الصفحة.', 'Write `where_is(html, text)`: `"page"` if the text is outside the `<script>` tags, `"script"` if it is only inside them, and `"later"` if it is not in the page.'),
      'def where_is(html, text):\n    return "page" if text in html else "later"\n',
      { test: 'html = \'<h1>Shop</h1><script type="application/json">{"name": "Clock"}</script><p>Glue</p>\\n<SCRIPT>\\nlet a = "Pen"\\n</SCRIPT>\'\nassert where_is(html, "Glue") == "page"\nassert where_is(html, "Clock") == "script"\nassert where_is(html, "Pen") == "script", "capital letters and new lines"\nassert where_is(html, "Desk") == "later"\nassert where_is("<p>Pen</p>" + html, "Pen") == "page"' },
      [B('احذف الوسوم أولاً: `re.sub(r"<script\\b.*?</script>", "", html, flags=re.S | re.I)`.', 'Take the tags out first: `re.sub(r"<script\\b.*?</script>", "", html, flags=re.S | re.I)`.'), B('بحث في الباقي، ثم في الأصل.', 'Look in what is left, and then in the original.')],
      'import re\n\n\ndef where_is(html, text):\n    visible = re.sub(r"<script\\b.*?</script>", "", html, flags=re.S | re.I)\n    if text in visible:\n        return "page"\n    return "script" if text in html else "later"\n'),
    D(B('اكتب المولد `all_items(get, limit)`: تنادي `get(1)` ثم `get(2)`... وكل رد `{"items": [...], "more": bool}`. تعيد العناصر واحداً واحداً، وتتوقف حين `more` خطأ. وإذا بقي المزيد بعد `limit` صفحات ترفع `RuntimeError`.', 'Write the generator `all_items(get, limit)`: it calls `get(1)`, then `get(2)` and so on, where each response is `{"items": [...], "more": bool}`. It yields the items one by one, and stops when `more` is false. If there is more after `limit` pages, it raises a `RuntimeError`.'),
      'def all_items(get, limit):\n    page = 1\n    while True:\n        data = get(page)\n        yield data["items"]\n        page += 1\n',
      { test: 'data = {1: {"items": [1, 2], "more": True}, 2: {"items": [], "more": True}, 3: {"items": [3], "more": False}}\nassert list(all_items(data.__getitem__, 10)) == [1, 2, 3], "an empty page in the middle is not the end"\nassert list(all_items(data.__getitem__, 3)) == [1, 2, 3]\ntry:\n    list(all_items(data.__getitem__, 2))\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError("say that something is missing")' },
      [B('`for page in range(1, limit + 1)`، و`yield from data["items"]`.', '`for page in range(1, limit + 1)`, and `yield from data["items"]`.'), B('`return` عند الانتهاء، و`raise` بعد الحلقة.', '`return` at the end of the data, and `raise` after the loop.')],
      'def all_items(get, limit):\n    for page in range(1, limit + 1):\n        data = get(page)\n        yield from data["items"]\n        if not data["more"]:\n            return\n    raise RuntimeError(f"more than {limit} pages")\n'),
    D(B('اكتب `product_price(text)`: نص وسم `ld+json`. تعيد سعر أول `Product` فيه `Decimal`، أو `None`. البيانات كائن أو قائمة أو كائن فيه `@graph`، و`offers` كائن أو قائمة. ونص خراب يعطي `None`.', 'Write `product_price(text)`: the text of an `ld+json` tag. It returns the price of the first `Product` in it as a `Decimal`, or `None`. The data is an object, a list, or an object with a `@graph`, and `offers` is an object or a list. A broken text gives `None`.'),
      'import json\nfrom decimal import Decimal\n\n\ndef product_price(text):\n    data = json.loads(text)\n    return Decimal(data["offers"]["price"])\n',
      { test: 'from decimal import Decimal as Dec\nimport json\noffer = {"price": "34.10", "priceCurrency": "SAR"}\nassert product_price(json.dumps({"@type": "Product", "offers": offer})) == Dec("34.10")\nassert product_price(json.dumps([{"@type": "WebPage"}, {"@type": "Product", "offers": [{"price": 255.1}]}])) == Dec("255.1"), "a number, in a list"\nassert product_price(json.dumps({"@graph": [{"@type": "Product", "offers": offer}]})) == Dec("34.10")\nassert product_price(json.dumps({"@type": "Product"})) is None\nassert product_price(json.dumps({"@type": "WebPage"})) is None\nassert product_price("{broken") is None' },
      [B('دالة صغيرة تجعل كل شيء قائمة تختصر الحالات.', 'A small function that turns anything into a list saves the cases.'), B('`Decimal(str(price))` تصلح للنص والرقم.', '`Decimal(str(price))` works for a text and for a number.')],
      'import json\nfrom decimal import Decimal\n\n\ndef as_list(value):\n    if value is None:\n        return []\n    return value if isinstance(value, list) else [value]\n\n\ndef product_price(text):\n    try:\n        data = json.loads(text)\n    except json.JSONDecodeError:\n        return None\n    for block in as_list(data):\n        for thing in as_list(block.get("@graph", block)):\n            if thing.get("@type") == "Product":\n                for offer in as_list(thing.get("offers")):\n                    if offer.get("price") is not None:\n                        return Decimal(str(offer["price"]))\n    return None\n'),
    D(B('هكذا تنتظر Playwright. اكتب `wait_for(check, timeout, clock, sleep)`: تنادي `check()` حتى تعيد قيمة صحيحة، وتعيدها. وبين المحاولات `sleep(0.1)`. وإذا مضى `timeout` من الثواني حسب `clock()` ترفع `TimeoutError`. وتفحص مرة على الأقل.', 'This is how Playwright waits. Write `wait_for(check, timeout, clock, sleep)`: it calls `check()` until that returns a true value, and returns it. Between the tries it does `sleep(0.1)`. Once `timeout` seconds have gone by `clock()`, it raises a `TimeoutError`. It checks at least once.'),
      'def wait_for(check, timeout, clock, sleep):\n    sleep(timeout)\n    return check()\n',
      { test: 'class Time:\n    now = 0.0\n    def clock(self):\n        return self.now\n    def sleep(self, s):\n        self.now += s\nt = Time()\nassert wait_for(lambda: t.now >= 0.25 and "ready", 5, t.clock, t.sleep) == "ready"\nassert 0.25 <= t.now < 0.45, "come back as soon as it is ready"\nt = Time()\nassert wait_for(lambda: 7, 0, t.clock, t.sleep) == 7 and t.now == 0, "one check with no wait"\nt = Time()\ntry:\n    wait_for(lambda: None, 1, t.clock, t.sleep)\nexcept TimeoutError:\n    assert 0.95 <= t.now <= 1.25, t.now\nelse:\n    raise AssertionError("it must give up")' },
      [B('احسب `end = clock() + timeout` قبل الحلقة.', 'Work out `end = clock() + timeout` before the loop.'), B('الفحص أولاً، ثم الوقت، ثم النوم.', 'The check first, then the time, then the sleep.')],
      'def wait_for(check, timeout, clock, sleep):\n    end = clock() + timeout\n    while True:\n        value = check()\n        if value:\n            return value\n        if clock() >= end:\n            raise TimeoutError(f"nothing after {timeout} s")\n        sleep(0.1)\n'),
    D(B('نسخت رابطاً من Network وفيه مرشحات. اكتب `at_page(url, n)`: العنوان نفسه و`page` فيه تساوي `n`، سواء كانت فيه أو لم تكن، وبقية المعاملات كما هي وبترتيبها.', 'You copied an address with filters from Network. Write `at_page(url, n)`: the same address with its `page` equal to `n`, whether it was there or not, and the other parameters as they are and in their order.'),
      'def at_page(url, n):\n    return url + f"&page={n}"\n',
      { test: 'assert at_page("http://a.example/api?cat=5&page=1&sort=new", 3) == "http://a.example/api?cat=5&page=3&sort=new"\nassert at_page("http://a.example/api", 2) == "http://a.example/api?page=2"\nassert at_page("http://a.example/api?q=&tag=a&tag=b", 2) == "http://a.example/api?q=&tag=a&tag=b&page=2", "keep empty and repeated ones"' },
      [B('`parse_qsl(query, keep_blank_values=True)` قائمة أزواج تحفظ الترتيب والتكرار.', '`parse_qsl(query, keep_blank_values=True)` is a list of pairs that keeps the order and the repeats.'), B('`urlsplit(url)._replace(query=urlencode(pairs)).geturl()`', '`urlsplit(url)._replace(query=urlencode(pairs)).geturl()`')],
      'from urllib.parse import parse_qsl, urlencode, urlsplit\n\n\ndef at_page(url, n):\n    parts = urlsplit(url)\n    pairs = parse_qsl(parts.query, keep_blank_values=True)\n    if any(key == "page" for key, _ in pairs):\n        pairs = [(key, n if key == "page" else value) for key, value in pairs]\n    else:\n        pairs.append(("page", n))\n    return parts._replace(query=urlencode(pairs)).geturl()\n')
  ],
  code: [
    C(B('متصفح واحد، وصورة حين يفشل', 'One browser, and a picture when it fails'), `from contextlib import contextmanager
from datetime import datetime
from pathlib import Path

from playwright.sync_api import sync_playwright

@contextmanager
def open_page(evidence="evidence", channel="msedge", show=False):
    """with open_page() as page: ... If anything fails, a picture and the HTML are kept."""
    with sync_playwright() as p:
        browser = p.chromium.launch(channel=channel, headless=not show)
        page = browser.new_page(locale="en-US", timezone_id="Asia/Riyadh")
        page.set_default_timeout(10_000)
        try:
            yield page
        except Exception:
            folder = Path(evidence)
            folder.mkdir(exist_ok=True)
            name = datetime.now().strftime("%Y-%m-%d_%H%M%S")
            page.screenshot(path=folder / f"{name}.png", full_page=True)
            (folder / f"{name}.html").write_text(page.content(), encoding="utf-8")
            raise
        finally:
            browser.close()

if __name__ == "__main__":                               # a trial on the practice site
    with open_page() as page:
        page.goto("http://127.0.0.1:8200/new.html")
        page.locator(".new").first.wait_for()
        print(page.locator(".new").count())`, {}),
    C(B('تقرير HTML إلى PDF', 'An HTML report to a PDF'), `"""python to_pdf.py report.html report.pdf     (with no names: a small trial)"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

def to_pdf(source, target):
    source = Path(source).resolve(strict=True)            # a clear error if the file is not there
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        page = browser.new_page()
        page.goto(source.as_uri(), wait_until="load")
        page.pdf(path=target, prefer_css_page_size=True, print_background=True)
        browser.close()

if __name__ == "__main__":
    if len(sys.argv) == 3:
        source, target = sys.argv[1:]
    else:                                                 # a trial with a small page
        source, target = "trial.html", "trial.pdf"
        Path(source).write_text('<meta charset="utf-8"><h1 dir="rtl">تجربة</h1>', encoding="utf-8")
    to_pdf(source, target)
    print("written:", target)`, {})
  ],
  words: [
    W('hidden API', 'رابط بيانات يستعمله الموقع لنفسه دون أن يعلنه', 'a data address that the site uses for itself without announcing it', 'The page gets its list from a hidden API.'),
    W('page source', 'ما أرسله الخادم قبل أن يعمل أي سكربت', 'what the server sent before any script ran', 'The price is not in the page source.'),
    W('headless browser', 'متصفح حقيقي يعمل بلا نافذة', 'a real browser that works with no window', 'The report is printed by a headless browser.'),
    W('locator', 'وصف لعنصر يُبحث عنه من جديد عند كل استعمال', 'a description of an element that is looked up again at each use', 'The locator fits five elements.'),
    W('Load more', 'زر يضيف عناصر أخرى إلى القائمة نفسها', 'a button that adds other items to the same list', 'Press Load more until it is gone.'),
    W('structured data', 'بيانات يكتبها الموقع لمحركات البحث بأسماء متفق عليها', 'data that a site writes for search engines with agreed names', 'The structured data has the price and the currency.')
  ],
  read: [
    R('Playwright: Locators', 'https://playwright.dev/python/docs/locators', 'كيف تصف العنصر كما يراه الإنسان.', 'How to describe an element as a person sees it.'),
    R('Quotes to Scrape (JavaScript)', 'https://quotes.toscrape.com/js/', 'صفحة تدريب ترسمها الجافاسكربت. ابحث: أين البيانات؟', 'A practice page drawn by JavaScript. Look: where is the data?')
  ],
  challenge: B('اجمع الاقتباسات العشرة من `https://quotes.toscrape.com/js/` **بلا متصفح**. افتح المصدر أولاً: البيانات في الصفحة، داخل السكربت. استخرجها، وقارن بما تعطيه Playwright للصفحة نفسها. كم مرة أسرع؟',
    'Gather the ten quotes of `https://quotes.toscrape.com/js/` **with no browser**. Open the source first: the data is in the page, inside the script. Take it out, and compare it with what Playwright gives for the same page. How many times faster is it?'),
  quiz: [
    Q(B('ترى السعر في Inspect، ولا تجده في `r.text`. لماذا؟', 'You see the price in Inspect, and it is not in `r.text`. Why?'), [B('وضعه السكربت بعد وصول الصفحة', 'A script put it in after the page came'), B('قطعت `requests` الصفحة الطويلة', '`requests` cut a page that was too long'), B('الترميز خاطئ فلم يظهر السعر', 'The encoding is wrong, so it is not shown'), B('حجبه الموقع لأنك لم ترسل `Accept`', 'The site hid it as you sent no `Accept`')], B('Inspect تعرض الصفحة بعد عمل السكربت، و`requests` لا تشغّل السكربت.', 'Inspect shows the page after the work of the script, and `requests` does not run scripts.')),
    Q(B('ما أول ما تجربه حين لا تجد البيانات في المصدر؟', 'What do you try first when the data is not in the source?'), [B('النظر في Network عن طلب JSON', 'Looking in Network for a JSON request'), B('فتح الصفحة بـ Playwright', 'Opening the page with Playwright'), B('زيادة `timeout` في الطلب', 'A longer `timeout` in the request'), B('تجربة `lxml` بدل `html.parser`', 'Trying `lxml` in place of `html.parser`')], B('هذا الطريق أخف وأسرع وأثبت، ولا يحتاج إلى متصفح.', 'It is lighter, faster and steadier, and needs no browser.')),
    Q(B('وجدت رابطاً خفياً، ويعمل فقط مع رمز الدخول الذي في متصفحك. ما الأصح؟', 'You found a hidden address that works only with the login token in your browser. What is right?'), [B('تركه، والبحث عن API رسمي', 'Leave it, and look for an official API'), B('نسخ الرمز إلى ملف `.env`', 'Copy the token to a `.env` file'), B('نسخ الرمز وتجديده كل يوم', 'Copy the token and renew it each day'), B('إرسال الطلب من جهاز آخر', 'Send the request from another computer')], B('الرمز يعني أن البيانات ليست للعامة. اطلب مفتاحاً باسم برنامجك.', 'A token means that the data is not for the public. Ask for a key in the name of your program.')),
    Q(B('ماذا يطبع `page.locator(".new").count()` مباشرة بعد `goto` لصفحة ترسمها الجافاسكربت؟', 'What does `page.locator(".new").count()` print right after `goto` on a page drawn by JavaScript?'), [B('غالباً 0، لأنها لا تنتظر', 'Often 0, as it does not wait'), B('العدد الكامل، لأنها تنتظر', 'The full number, as it waits'), B('خطأ `TimeoutError`', 'A `TimeoutError`'), B('`None` حتى تظهر العناصر', '`None` until the elements show')], B('انتظر `.first.wait_for()` ثم عُدّ. الأفعال وحدها تنتظر.', 'Wait with `.first.wait_for()` and then count. Only the actions wait by themselves.')),
    Q(B('ما معنى `strict mode violation`؟', 'What does `strict mode violation` mean?'), [B('طابق المحدد أكثر من عنصر', 'The locator fits several elements'), B('الموقع يرفض المتصفحات الآلية', 'The site refuses automatic browsers'), B('العنصر موجود لكنه مخفي', 'The element is there but hidden'), B('في سكربت الصفحة خطأ', 'There is an error in the page script')], B('فلا يختار لك عنصراً عشوائياً. ضيّق المحدد، أو قل `.first` إذا قصدته.', 'So it does not choose any one for you. Make the locator narrower, or say `.first` if you mean it.')),
    Q(B('برنامج Playwright فشل الليلة، ويعمل الآن. ما الذي كان سيفيدك؟', 'A Playwright program failed last night, and works now. What would have helped you?'), [B('صورة وHTML وقت الفشل', 'A picture and the HTML of that moment'), B('`time.sleep(60)` في بدايته', 'A `time.sleep(60)` at its start'), B('تشغيله مرتين كل ليلة', 'Running the same program twice every night'), B('`except Exception: pass`', 'An `except Exception: pass`')], B('ترى في الصباح ما رآه البرنامج: صفحة صيانة، أو دخول، أو تصميم جديد.', 'In the morning you see what the program saw: a repairs notice, a login page or a new design.')),
    T(B('ما نوع وسم `<script>` الذي يكتب فيه الموقع بيانات منتجه لمحركات البحث؟ اكتب قيمة `type`.', 'What is the `type` of the `<script>` tag in which a site writes the data of its product for search engines?'), ['application/ld+json', '"application/ld+json"', 'ld+json'], B('بأسماء schema.org المتفق عليها، فلا تتغير مع التصميم.', 'With the agreed names of schema.org, so they do not change with the design.')),
    T(B('ما المعامل في `launch` الذي يجعل Playwright تستعمل Edge المثبت على جهازك؟ اكتب اسمه فقط.', 'Which parameter of `launch` makes Playwright use the Edge on your computer? Write only its name.'), ['channel', 'channel=', 'channel="msedge"', "channel='msedge'"], B('`channel="msedge"`، فلا تحتاج إلى تنزيل متصفح آخر.', '`channel="msedge"`, so there is no other browser to download.')),
    O(B('المنتجات لا تظهر في عناصر مصدر الصفحة. بأي ترتيب تجرّب هذه الطرق؟', 'The products are not in the elements of the page source. In what order do you try these ways?'), [B('API رسمي أو ملف تصدير', 'An official API or an export file'), B('الرابط الخفي الذي يطلبه السكربت', 'The hidden address that the script asks'), B('JSON مخبأ في مصدر الصفحة', 'JSON hidden in the page source'), B('متصفح يقوده Playwright', 'A browser driven by Playwright')], B('كلما نزلت زاد ما ينكسر وما تحمّله للموقع. فلا تنزل درجة إلا لسبب.', 'With each step down, more can break and you load the site more. So go down a step only for a reason.'))
  ]
};
