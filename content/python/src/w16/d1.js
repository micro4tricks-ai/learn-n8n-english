// Python week 16, day 1 — before you collect: is there an API or a file, robots.txt, terms and personal data, good manners, looking at the page, and what the program really gets.
// Checked 2026-12-29 on Python 3.14 (urllib.robotparser in 3.14.2: first rule that fits wins, no wildcards; in 3.14.10, seen 2026-12-31: the longest rule wins, wildcards work; in both 403 closes the site, 404 opens it, 500 gives no permission) and with shop_site.py in Edge.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قبل أن تجمع: هل يجوز؟ وما الأسهل؟', 'Before you collect: may I, and what is easier?'),
  goal: B('تعرف متى يكون جمع البيانات مقبولاً، وتقرأ `robots.txt` من كودك، وتنظر إلى الصفحة نظرة تختصر نصف العمل.',
    'You know when collecting data is acceptable, read `robots.txt` from your code, and look at a page in a way that saves half of the work.'),
  learn: [
    L(B('آخر الحلول لا أولها', 'The last resort, not the first'),
      B('**جمع البيانات من الصفحات** (web scraping) أن يقرأ برنامجك صفحة كُتبت للبشر، ويخرج منها بيانات. وهو هش: يتغير شكل الصفحة فيتعطل. لذلك هو آخر طريق.\n\nاسأل بهذا الترتيب:\n\n1. **هل يوجد ملف؟** «تصدير إلى Excel» أو «تحميل CSV». وفي الجهات الحكومية بوابات بيانات مفتوحة.\n2. **هل توجد API رسمية؟** ابحث عن اسم الموقع مع `API`. ما تعلمته في الأسبوع 13 يكفيك.\n3. **هل يوجد RSS أو خريطة موقع؟** `/feed` و`/sitemap.xml`. ملفات كُتبت للبرامج.\n4. **هل تسأل صاحب الموقع؟** رسالة قصيرة للمورد: «نحتاج أسعاركم ملفاً كل أسبوع». وهذا ينجح أكثر مما تظن.\n5. **ثم** اجمع من الصفحات.\n\nهذا الأسبوع كله على موقع تدريب صغير يعمل **على جهازك**: `shop_site.py`. فلا تزعج أحداً، وتجرب الأخطاء بأمان. تجده في قسم الأكواد. احفظه وشغله في نافذة وحده.',
        '**Collecting data from pages** (web scraping) is when your program reads a page that was written for people, and takes data out of it. It breaks easily: the look of the page changes and it stops. So it is the last way.\n\nAsk in this order:\n\n1. **Is there a file?** “Export to Excel” or “Download CSV”. Governments have open data portals.\n2. **Is there an official API?** Search for the name of the site with `API`. What you learned in week 13 is enough.\n3. **Is there an RSS feed or a sitemap?** `/feed` and `/sitemap.xml`. These files were written for programs.\n4. **Can you ask the owner?** A short message to the supplier: “We need your prices as a file every week”. This works more often than you think.\n5. **Then** collect from the pages.\n\nThis whole week is on a small practice site that runs **on your computer**: `shop_site.py`. You bother nobody, and you can try mistakes in safety. You find it in the code section. Save it, and run it in a window of its own.'),
      `# first run shop_site.py in another window
import requests

BASE = "http://127.0.0.1:8200"
for path in ["/robots.txt", "/sitemap.xml", "/feed", "/"]:
    r = requests.get(BASE + path, timeout=10)
    print(r.status_code, path, r.headers["Content-Type"] if r.ok else "")

# prints
# 200 /robots.txt text/plain
# 404 /sitemap.xml
# 404 /feed
# 200 / text/html`,
      B('البدء بالكود قبل السؤال. ساعتان في قراءة صفحة، ثم تكتشف زر «تحميل CSV» في أسفلها.', 'Starting with the code before the question. Two hours of reading a page, and then you find the “Download CSV” button at the bottom of it.'), {}),
    L(B('ما يجوز وما لا يجوز', 'What is fine and what is not'),
      B('كون الصفحة مفتوحة للجميع لا يعني أن كل استعمال لها مقبول. أربعة أشياء تفحصها قبل أول سطر:\n\n1. **شروط الاستخدام.** ابحث في الصفحة عن `automated` أو `scraping` أو «آلي». إذا منعته الشروط، فلا تفعل، واطلب إذناً.\n2. **البيانات الشخصية.** أسماء وأرقام وصور أشخاص: اتركها. لها أنظمة تحميها، ومنها نظام حماية البيانات الشخصية في السعودية، ولو كانت منشورة.\n3. **حقوق المحتوى.** سعر منتج معلومة. أما المقال والصورة والوصف الطويل فعمل شخص. لا تعد نشرها.\n4. **ما وراء الدخول أو الحماية.** لا تتجاوز تسجيل دخول ولا CAPTCHA ولا منعاً. المنع جواب واضح.\n\nوهذا إرشاد عام لا رأي قانوني. إذا كان العمل لشركة أو تجارياً، فاسأل من يعرف الأنظمة.\n\n**أمثلة مقبولة عادة:** أسعار منتجات عامة لمقارنة داخلية، ومراقبة صفحة عندكم أنتم، وجدول رسمي منشور.\n\n**وأمثلة مرفوضة:** جمع أرقام جوالات من إعلانات، ونسخ مقالات موقع إلى موقعك، ودخول بحساب ليس لك.',
        'That a page is open to all does not mean that every use of it is fine. Four things to check before the first line:\n\n1. **The terms of use.** Search the page for `automated` or `scraping`. If the terms forbid it, do not do it, and ask for permission.\n2. **Personal data.** Names, numbers and photos of people: leave them. Laws protect them, among them the Personal Data Protection Law in Saudi Arabia, even when they are published.\n3. **The rights in the content.** The price of a product is a fact. An article, a photo or a long description is the work of a person. Do not publish it again.\n4. **What is behind a login or a guard.** Do not go around a sign-in, a CAPTCHA or a block. A block is a clear answer.\n\nThis is general guidance and not a legal opinion. If the work is for a company or for business, ask someone who knows the law.\n\n**Mostly fine:** public product prices for comparing inside your team, watching a page of your own, an official table that was published.\n\n**Not fine:** collecting mobile numbers from adverts, copying the articles of a site to yours, going in with an account that is not yours.'),
      `# a small gate: the answers of a person, before any code runs
QUESTIONS = {
    "api_or_file": ("Is there an API or a file?", False),
    "terms_forbid": ("Do the terms forbid it?", False),
    "personal_data": ("Are there personal data in it?", False),
    "behind_login": ("Is it behind a login or a block?", False),
    "will_republish": ("Will we publish it again?", False),
}

def decide(answers):
    stops = [text for key, (text, good) in QUESTIONS.items() if answers.get(key) is not good]
    return ("go", []) if not stops else ("stop and ask", stops)

prices = dict.fromkeys(QUESTIONS, False)
print(decide(prices))
print(decide(prices | {"personal_data": True}))
print(decide({"terms_forbid": False})[0], "- a question with no answer is not a yes")`,
      B('«الكل يفعله» ليست فحصاً. اكتب في ملف المشروع سطراً: ماذا قرأت من الشروط، ومتى.', '“Everybody does it” is not a check. Write a line in the project file: what you read in the terms, and when.'), { run: 1 }),
    L(B('`robots.txt` من كودك', '`robots.txt` from your code'),
      B('في جذر أغلب المواقع ملف نصي `robots.txt` يقول للبرامج ما الذي لا تزوره:\n\n```\nUser-agent: *\nDisallow: /admin/\nCrawl-delay: 1\n```\n\nو`User-agent` اسم البرنامج، و`*` الجميع. و`Crawl-delay` ثوان بين الطلبات، يكتبها بعض المواقع.\n\nليس قفلاً، بل طلب مكتوب، ونحن نحترمه. وبايثون تقرؤه: `urllib.robotparser`.\n\n**وتفاصيل قسناها في بايثون 3.14:**\n\n- **قاعدتان تناسبان المسار نفسه؟** جاء `Disallow: /admin/` قبل `Allow: /admin/public/`. النسخ الأقدم، ومنها 3.14.2 التي تعمل في هذه الصفحة، تطبق **الأولى** فتمنع الاثنين. والأحدث، مثل 3.14.10، تطبق **الأطول** كما يقول المعيار، فتسمح بـ `/admin/public/`.\n- والنجمة داخل المسار، مثل `/*.pdf$`: الأقدم لا تفهمها، والأحدث تفهمها. فاقرأ الملف بعينك مرة.\n- الملف غير موجود (404): كل شيء مسموح. وممنوع (403): كل شيء ممنوع. وعطل (500): `can_fetch` تعيد `False`، وهذا سليم: لا تعرف، إذن لا.\n- إذا وُجد قسم باسم برنامجك، فهو وحده الذي ينطبق عليك، لا قسم `*`.',
        'At the root of most sites there is a text file `robots.txt` that tells programs what not to visit:\n\n```\nUser-agent: *\nDisallow: /admin/\nCrawl-delay: 1\n```\n\n`User-agent` is the name of the program, and `*` is everybody. `Crawl-delay` is the seconds between requests, which some sites write.\n\nIt is not a lock but a written request, and we respect it. Python reads it: `urllib.robotparser`.\n\n**Details that we measured in Python 3.14:**\n\n- **Do two rules fit the same path?** Say that `Disallow: /admin/` comes before `Allow: /admin/public/`. Older versions, such as the 3.14.2 that runs on this page, use the **first** one, and both are closed. Newer ones, such as 3.14.10, use the **longest** one, as the standard says, and `/admin/public/` is open.\n- A star inside the path, such as `/*.pdf$`: the older ones do not understand it, and the newer ones do. So read the file once with your own eyes.\n- No file (404): all is allowed. Refused (403): all is closed. A fault (500): `can_fetch` returns `False`, which is right: you do not know, so no.\n- If there is a part with the name of your program, it alone is for you, and not the part of `*`.'),
      `from urllib.robotparser import RobotFileParser

text = """User-agent: *
Disallow: /admin/
Allow: /admin/public/
Disallow: /cart
Crawl-delay: 2

User-agent: price-watch
Disallow: /private/
"""
rules = RobotFileParser()
rules.parse(text.splitlines())             # from a site: rules.set_url(".../robots.txt"); rules.read()

for agent, path in [("other", "/products"), ("other", "/admin/public/a"), ("other", "/cart"),
                    ("price-watch", "/cart"), ("price-watch", "/private/x")]:
    print(f"{agent:<12}{path:<18}{rules.can_fetch(agent, path)}")
print("wait:", rules.crawl_delay("other"), rules.crawl_delay("price-watch"))

empty = RobotFileParser()                  # nothing was read yet
print("before reading:", empty.can_fetch("other", "/products"))`,
      B('إنشاء `RobotFileParser(url)` دون نداء `read()`: كل شيء `False`، فتظن أن الموقع مغلق.', 'Making a `RobotFileParser(url)` with no call of `read()`: all of it is `False`, and you think that the site is closed.'), { run: 1 }),
    L(B('آداب الزائر', 'The manners of a visitor'),
      B('برنامجك يستطيع أن يطلب مئة صفحة في الثانية. وموقع متجر صغير قد يتوقف بسببك، فيخسر عملاءه. لذلك:\n\n- **طلب واحد في كل مرة**، وبينها ثانية على الأقل، أو ما يقوله `Crawl-delay` إذا كان أكثر.\n- **عرّف بنفسك** في `User-Agent`: اسم البرنامج وطريقة للتواصل، مثل صفحة لشركتك. لا تتنكر في صورة متصفح.\n- **احفظ ما أخذته** ولا تطلبه مرتين. وهو درس بعد غد.\n- **خذ ما تحتاجه فقط**، في وقت هادئ، لا كل الموقع كل ساعة.\n- **إذا جاء 429 أو 503 فأبطئ**، وإذا جاء 403 فتوقف. لا تبحث عن طريق آخر.\n\nوهذه الآداب تفيدك أيضاً: البرنامج الهادئ لا يُمنع، ويعمل بعد سنة.\n\nالكود يجمعها في مكان واحد: دالة `get` لا يطلب أحد من البرنامج صفحة إلا عن طريقها. فإذا نسيت القاعدة في مكان، لم تنسها الدالة.',
        'Your program can ask for a hundred pages a second. The site of a small shop may stop because of you, and lose its customers. So:\n\n- **One request at a time**, with a second at least between them, or what `Crawl-delay` says if that is more.\n- **Say who you are** in the `User-Agent`: the name of the program and a way to reach you, such as a page of your company. Do not dress up as a browser.\n- **Keep what you took**, and do not ask for it twice. That is the lesson of the day after tomorrow.\n- **Take only what you need**, at a quiet time, and not the whole site every hour.\n- **If a 429 or a 503 comes, slow down**, and if a 403 comes, stop. Do not look for another way in.\n\nThese manners are good for you too: a quiet program is not blocked, and still works a year later.\n\nThe code brings them together in one place: a function `get`, and nobody in the program asks for a page in any other way. If you forget the rule somewhere, the function does not.'),
      `# first run shop_site.py in another window
import time
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

import requests

class Refused(Exception):
    """robots.txt or the site said no."""

def visitor(base, agent, least=1.0):
    session = requests.Session()
    session.headers["User-Agent"] = agent
    rules = RobotFileParser(urljoin(base, "/robots.txt"))
    rules.read()
    wait = max(least, rules.crawl_delay(agent) or 0)
    last = 0.0

    def get(url):
        nonlocal last
        if not rules.can_fetch(agent, url):
            raise Refused(f"robots.txt closes {url}")
        time.sleep(max(0.0, last + wait - time.monotonic()))
        response = session.get(url, timeout=15)
        last = time.monotonic()
        if response.status_code == 403:
            raise Refused(f"the site refused {url}")
        response.raise_for_status()
        return response
    return get

BASE = "http://127.0.0.1:8200"
get = visitor(BASE, "price-watch/1.0 (+https://example.com/bot)")
start = time.monotonic()
for page in (1, 2, 3):
    print(page, len(get(f"{BASE}/catalogue/page-{page}.html").content) > 500)
print("three pages took about", round(time.monotonic() - start), "seconds")
try:
    get(BASE + "/admin/users")
except Refused as e:
    print("stopped:", e)

# prints
# 1 True
# 2 True
# 3 True
# three pages took about 2 seconds
# stopped: robots.txt closes http://127.0.0.1:8200/admin/users`,
      B('`time.sleep(1)` بعد كل طلب في مكان واحد، ثم طلب آخر في دالة أخرى دون انتظار. اجعل الانتظار داخل `get` نفسها.', 'A `time.sleep(1)` after each request in one place, and another request in another function with no wait. Put the wait inside `get` itself.'), {}),
    L(B('انظر إلى الصفحة كما يراها برنامجك', 'Look at the page as your program sees it'),
      B('افتح `http://127.0.0.1:8200/catalogue/page-1.html`، واضغط بالزر الأيمن على سعر ثم Inspect. تبحث عن شيئين:\n\n1. **صندوق يتكرر** لكل منتج: `<article class="product">`.\n2. **علامة ثابتة** لكل قيمة داخله: `.price` و`h3 a`. فضّل اسماً له معنى على اسم مولد مثل `css-1x2y3z`، فهذا يتغير مع كل تحديث.\n\nوانتبه: النص الظاهر قد يكون **مقصوصاً**، والكامل في خاصية. في موقعنا الاسم داخل `title`.\n\n**ثم أهم خطوة:** ما في Elements ليس ما يصل إلى برنامجك. المتصفح ينفذ JavaScript، و`requests` لا ينفذها. فافتح المصدر بـ Ctrl+U وابحث عن القيمة بـ Ctrl+F:\n\n- **موجودة**: `requests` مع Beautiful Soup، وهو درس غد.\n- **غير موجودة**: السكربت أحضرها من عنوان آخر. افتح Network ثم Fetch/XHR وحدّث الصفحة. ستجد غالباً JSON جاهزاً، وهو أفضل من الصفحة نفسها.\n\nوفي المثال الفحص نفسه من الكود، على صفحتين.',
        'Open `http://127.0.0.1:8200/catalogue/page-1.html`, press a price with the right button and choose Inspect. You are looking for two things:\n\n1. **A box that repeats** for each product: `<article class="product">`.\n2. **A steady mark** for each value in it: `.price` and `h3 a`. Take a name with a meaning over a made-up one such as `css-1x2y3z`, which changes with every update.\n\nTake care: the text that shows may be **cut short**, with the whole of it in an attribute. On our site the name is in the `title`.\n\n**Then the most important step:** what is in Elements is not what gets to your program. The browser runs JavaScript, and `requests` does not. So open the source with Ctrl+U, and look for the value with Ctrl+F:\n\n- **It is there**: `requests` with Beautiful Soup, the lesson of tomorrow.\n- **It is not there**: a script brought it from another address. Open Network, then Fetch/XHR, and reload the page. You will mostly find ready JSON, which is better than the page itself.\n\nIn the example the same check is made from code, on two pages.'),
      `# first run shop_site.py in another window
import time

import requests

BASE = "http://127.0.0.1:8200"

def where_is(path, value):
    """Is a value that you see in the browser also in what the server sends?"""
    html = requests.get(BASE + path, timeout=10).content.decode("utf-8")
    time.sleep(1)
    if value in html:
        return "in the HTML: requests is enough"
    return f"not there: look in Network, {html.count('<script')} script(s) in the page"

print("page 1:  ", where_is("/catalogue/page-1.html", "SAR 55.00"))
print("new.html:", where_is("/new.html", "Clock"))

data = requests.get(BASE + "/api/new.json", params={"page": 1}, timeout=10).json()   # found in Network
print("the address behind it:", [p["name"] for p in data["items"]][:1], "more:", data["more"])

# prints
# page 1:   in the HTML: requests is enough
# new.html: not there: look in Network, 1 script(s) in the page
# the address behind it: ['Clock'] more: True`,
      B('نسخ المحدد من F12 بـ `Copy selector`: يعطيك `body > main > article:nth-child(4) > p`. أول إعلان يُضاف فوقها يكسره.', 'Copying the selector out of F12 with `Copy selector`: it gives you `body > main > article:nth-child(4) > p`. The first advert that is added above it breaks it.'), {})
  ],
  practice: [
    P('احفظ `shop_site.py` من قسم الأكواد، وشغله: `python shop_site.py 1`، وافتح `http://127.0.0.1:8200/`.', 'Save `shop_site.py` from the code section, run `python shop_site.py 1`, and open `http://127.0.0.1:8200/`.', 'صفحة «Practice shop». وفي النافذة سطر لكل طلب. اترك النافذة مفتوحة.', 'A page “Practice shop”, and in the window a line for each request. Leave the window open.'),
    P('افتح `/robots.txt` في موقعنا، ثم في موقعين تعرفهما.', 'Open `/robots.txt` on our site, and then on two sites that you know.', 'ثلاثة أساليب مختلفة. ابحث عن `Disallow` وعن سطر `Sitemap`.', 'Three different styles. Look for `Disallow`, and for a `Sitemap` line.'),
    P('اقرأ شروط الاستخدام لموقع كنت تنوي جمع أسعاره، واكتب جملة: يسمح أم يمنع أم لا يذكر؟', 'Read the terms of use of a site whose prices you had in mind, and write a sentence: does it allow, forbid, or say nothing?', 'إذا لم يذكر، فاكتب رسالة قصيرة لصاحبه. واحفظ الجواب مع المشروع.', 'If it says nothing, write a short message to the owner. Keep the answer with the project.'),
    P('افتح `/new.html` من موقعنا، ثم Ctrl+U وابحث عن `Clock`، ثم انظر في Network.', 'Open `/new.html` on our site, then Ctrl+U and look for `Clock`, then look in Network.', 'لا وجود له في المصدر، وهو في `new.json?page=1`. افتح هذا العنوان وحده.', 'It is not in the source, and it is in `new.json?page=1`. Open that address by itself.'),
    P('شغّل مثال الدرس الرابع، وراقب نافذة الموقع.', 'Run the example of lesson 4, and watch the window of the site.', 'سطر في الثانية تقريباً. غيّر `least` إلى 3 وأعد.', 'About one line a second. Change `least` to 3 and run it again.'),
    P('اكتب ورقة من خمسة أسطر لموقع تريد مراقبته: الملف أو API، والشروط، و`robots.txt`، والصندوق، ومحدد السعر.', 'Write a note of five lines for a site that you want to watch: the file or API, the terms, `robots.txt`, the box, and the selector of the price.', 'هذه الورقة هي نصف المشروع. وإذا توقفت عند السطر الثاني، فقد وفرت أسبوعاً.', 'This note is half of the project. If you stopped at its second line, you saved a week.')
  ],
  drills: [
    D(B('اكتب `allowed(robots, agent, paths)`: `robots` نص الملف. تعيد قائمة المسارات المسموحة فقط، بترتيبها. والنص الفارغ يعني أن كل شيء مسموح.', 'Write `allowed(robots, agent, paths)`: `robots` is the text of the file. It returns the list of the paths that are allowed only, in their order. An empty text means that all are allowed.'),
      'from urllib.robotparser import RobotFileParser\n\n\ndef allowed(robots, agent, paths):\n    rules = RobotFileParser()\n    return [p for p in paths if rules.can_fetch(agent, p)]\n',
      { test: 'R = "User-agent: *\\nDisallow: /admin/\\nDisallow: /cart\\n\\nUser-agent: slowbot\\nDisallow: /\\n"\nassert allowed(R, "watch", ["/", "/cart", "/admin/x", "/p1"]) == ["/", "/p1"]\nassert allowed(R, "slowbot", ["/", "/p1"]) == []\nassert allowed("", "watch", ["/a", "/b"]) == ["/a", "/b"]' },
      [B('ينقص نداء `parse` بأسطر النص.', 'A call of `parse` with the lines of the text is missing.'), B('`robots.splitlines()`', '`robots.splitlines()`')],
      'from urllib.robotparser import RobotFileParser\n\n\ndef allowed(robots, agent, paths):\n    rules = RobotFileParser()\n    rules.parse(robots.splitlines())\n    return [p for p in paths if rules.can_fetch(agent, p)]\n'),
    D(B('اكتب `wait_for(last, now, delay)`: كم ثانية تنتظر قبل الطلب التالي؟ `last` وقت الطلب السابق أو `None` إذا كان هذا أول طلب. ولا تعد عدداً سالباً أبداً.', 'Write `wait_for(last, now, delay)`: how many seconds do you wait before the next request? `last` is the time of the last request, or `None` if this is the first. Never return a negative number.'),
      'def wait_for(last, now, delay):\n    return last + delay - now\n',
      { test: 'assert wait_for(None, 50.0, 2) == 0\nassert wait_for(100.0, 100.5, 2) == 1.5\nassert wait_for(100.0, 107.0, 2) == 0\nassert wait_for(0.0, 0.5, 2) == 1.5, "a time of 0.0 is a time"' },
      [B('`max(0, ...)`', '`max(0, ...)`'), B('افحص `last is None`، فالصفر وقت صحيح.', 'Check for `last is None`, as zero is a real time.')],
      'def wait_for(last, now, delay):\n    if last is None:\n        return 0\n    return max(0, last + delay - now)\n'),
    D(B('اكتب `next_step(status)`: ماذا يفعل برنامجك مع كل رد؟ `"read"` مع 200. و`"slow down"` مع 429 و503. و`"stop"` مع 401 و403. و`"skip"` مع 404 و410. و`"try later"` مع باقي 5xx. وأي شيء آخر `"look"`.', 'Write `next_step(status)`: what does your program do with each response? `"read"` for a 200. `"slow down"` for 429 and 503. `"stop"` for 401 and 403. `"skip"` for 404 and 410. `"try later"` for the other 5xx. Anything else is `"look"`.'),
      'def next_step(status):\n    if status == 200:\n        return "read"\n    return "try later"\n',
      { test: 'want = {200: "read", 429: "slow down", 503: "slow down", 401: "stop", 403: "stop", 404: "skip", 410: "skip", 500: "try later", 502: "try later", 301: "look", 418: "look"}\nfor status, step in want.items():\n    assert next_step(status) == step, f"{status}: {next_step(status)}"' },
      [B('الحالات الخاصة أولاً، ثم `500 <= status < 600`.', 'The special cases first, and then `500 <= status < 600`.')],
      'def next_step(status):\n    if status == 200:\n        return "read"\n    if status in (429, 503):\n        return "slow down"\n    if status in (401, 403):\n        return "stop"\n    if status in (404, 410):\n        return "skip"\n    if 500 <= status < 600:\n        return "try later"\n    return "look"\n'),
    D(B('اكتب `best_source(found)`: `found` قائمة بما وجدته في الموقع، مثل `["html", "api"]`. تعيد أفضلها بهذا الترتيب: `file` ثم `api` ثم `feed` ثم `hidden json` ثم `html` ثم `browser`. وإذا لم يوجد شيء معروف فأعد `None`.', 'Write `best_source(found)`: `found` is a list of what you found on the site, such as `["html", "api"]`. It returns the best of them in this order: `file`, `api`, `feed`, `hidden json`, `html`, `browser`. If nothing in it is known, return `None`.'),
      'def best_source(found):\n    return sorted(found)[0]\n',
      { test: 'assert best_source(["html", "api"]) == "api"\nassert best_source(["browser", "html", "hidden json"]) == "hidden json"\nassert best_source(["browser"]) == "browser"\nassert best_source(["API", "x"]) is None\nassert best_source([]) is None' },
      [B('مرّ على الترتيب لا على ما وجدته: أول ما تجده منه هو الجواب.', 'Go over the order and not over what you found: the first of it that is there is the answer.'), B('`next((s for s in ORDER if s in found), None)`', '`next((s for s in ORDER if s in found), None)`')],
      'ORDER = ["file", "api", "feed", "hidden json", "html", "browser"]\n\n\ndef best_source(found):\n    return next((s for s in ORDER if s in found), None)\n'),
    D(B('اكتب `check_agent(agent)`: تعيد `True` إذا كان نص `User-Agent` صادقاً: فيه اسم وإصدار في الأول مثل `price-watch/1.0`، وفيه عنوان يبدأ بـ `https://`، وليس فيه كلمة `Mozilla` ولا اسم مكتبة `python-requests`.', 'Write `check_agent(agent)`: it returns `True` if the text of the `User-Agent` is honest: it starts with a name and a version such as `price-watch/1.0`, has an address that starts with `https://`, and has neither the word `Mozilla` nor the library name `python-requests`.'),
      'def check_agent(agent):\n    return "/" in agent\n',
      { test: 'assert check_agent("price-watch/1.0 (+https://example.com/bot)") is True\nfor bad in ["Mozilla/5.0 (+https://example.com)", "python-requests/2.34.2", "price-watch (+https://example.com/bot)", "price-watch/1.0", "", " watch/1 https://example.com"]:\n    assert check_agent(bad) is False, bad' },
      [B('`re.match(r"[\\w-]+/\\d", agent)` للاسم والإصدار.', '`re.match(r"[\\w-]+/\\d", agent)` for the name and the version.'), B('`re.match` تعيد كائناً أو `None`، فحوّل النتيجة بـ `bool`.', '`re.match` returns an object or `None`, so turn the result with `bool`.')],
      'import re\n\n\ndef check_agent(agent):\n    named = re.match(r"[\\w-]+/\\d", agent)\n    hiding = "Mozilla" in agent or "python-requests" in agent\n    return bool(named) and "https://" in agent and not hiding\n')
  ],
  code: [
    C(B('موقع التدريب لهذا الأسبوع: احفظه باسم shop_site.py', 'The practice site of this week: save it as shop_site.py'),
      `"""A practice shop on your own computer: python shop_site.py 1   (day 1, 2 or 3; stop it with Ctrl+C)"""
import json
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

PORT = 8200
NAMES = ["دفتر A5", "Pen <blue>", "حقيبة ظهر", "Desk lamp", "Paper A4", "مقص", "Stapler", "Marker & board", "كرسي مكتب",
         "Folder", "Calculator", "آلة طباعة", "Mouse", "Keyboard", "لوح أبيض", "Ruler", "Glue", "Envelope", "حبر طابعة", "Clock"]
ROBOTS = "User-agent: *\\nDisallow: /admin/\\nDisallow: /cart\\nCrawl-delay: 1\\n"
PAGE = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{title}</title></head><body><h1>{title}</h1>{body}</body></html>'
calls = []


def esc(text):
    return text.replace("&", "&amp;").replace("<", "&lt;")


def products(day):
    """Day 2 has other prices, one product less and one more. Day 3 has the prices of day 2 in another layout."""
    items = [{"id": n, "name": name, "price": 5 + n * 12.5, "stock": n * 3 % 11} for n, name in enumerate(NAMES, 1)]
    items[6]["price"] = None                                  # number 7: "Price on request"
    if day > 1:
        items[2]["price"], items[8]["price"], items[12]["price"] = 34.0, 129.9, 167.51
        items = [p for p in items if p["id"] != 18] + [{"id": 21, "name": "Headset", "price": 1249.0, "stock": 4}]
    return items


def card(p, day):
    price = "Price on request" if p["price"] is None else f"SAR {p['price']:,.2f}"
    price = f'<p class="price">{price}</p>' if day < 3 else f'<div data-role="amount"><b>{price}</b></div>'
    return (f'<article class="product"><h3><a href="../item/{p["id"]}.html" title="{esc(p["name"])}">{esc(p["name"][:9])}</a></h3>'
            f'{price}<p class="stock {"in" if p["stock"] else "out"}">{p["stock"]} left</p></article>')


def answer(path, query, day):
    """(status, type, body) of one address."""
    items = products(day)
    if path == "/robots.txt":
        return 200, "text/plain", ROBOTS
    if path == "/":
        return 200, "text/html", PAGE.format(title="Practice shop", body='<a href="catalogue/page-1.html">Products</a> <a href="new.html">New</a>')
    if path.startswith("/catalogue/page-") and path[16:-5].isdecimal():
        number, last = int(path[16:-5]), -(-len(items) // 8)
        if 1 <= number <= last:
            cards = "".join(card(p, day) for p in items[number * 8 - 8:number * 8])
            link = f'<li class="next"><a href="page-{number + 1}.html">next</a></li>' if number < last else ""
            return 200, "text/html", PAGE.format(title=f"Products, page {number} of {last}", body=f"<main>{cards}</main><ul>{link}</ul>")
    if path.startswith("/item/"):
        found = [p for p in items if path == f"/item/{p['id']}.html"]
        if found and found[0]["id"] == 13:
            return 500, "text/html", PAGE.format(title="Something went wrong", body="")
        if found:
            p = found[0]
            rows = f'<tr><th>SKU</th><td>SH-{p["id"]:03}</td></tr><tr><th>Stock</th><td>{p["stock"]}</td></tr><tr><th>Weight</th><td>{p["id"] * 40} g</td></tr>'
            return 200, "text/html", PAGE.format(title=esc(p["name"]), body=f"{card(p, day)}<table>{rows}</table>")
    if path == "/new.html":                                   # the products are not in this HTML: a script brings them
        script = """let page = 0;
async function more() {
  const data = await (await fetch("/api/new.json?page=" + ++page)).json();
  for (const p of data.items) { const li = document.createElement("li"); li.className = "new"; li.textContent = p.name + ": " + p.price; document.querySelector("#list").append(li); }
  document.querySelector("#more").hidden = !data.more;
}
document.querySelector("#more").addEventListener("click", more); setTimeout(more, 900);"""
        return 200, "text/html", PAGE.format(title="New products", body=f'<ul id="list"></ul><button id="more" hidden>Load more</button><script>{script}</script>')
    if path == "/api/new.json":
        number = int(query["page"][0]) if query.get("page", [""])[0].isdecimal() else 1
        rows = [{"id": p["id"], "name": p["name"], "price": p["price"]} for p in items if p["price"]][::-1][number * 5 - 5:number * 5] if 0 < number < 4 else []
        return 200, "application/json", json.dumps({"items": rows, "more": 0 < number < 3})
    return 404, "text/html", PAGE.format(title="Not found", body="")


class Shop(BaseHTTPRequestHandler):
    day, quiet = 1, False

    def do_GET(self):
        url, now = urlsplit(self.path), time.monotonic()
        calls[:] = [t for t in calls if now - t < 1] + [now]
        status, kind, body = answer(url.path, parse_qs(url.query), self.day)
        if len(calls) > 15:
            status, kind, body = 429, "text/plain", "Slow down"
        self.send_response(status)
        self.send_header("Content-Type", kind)                # no charset here, as on many real sites
        self.end_headers()
        self.wfile.write(body.encode("utf-8"))

    def log_message(self, *args):
        if not self.quiet:
            super().log_message(*args)


if __name__ == "__main__":
    Shop.day = int(sys.argv[1]) if sys.argv[1:] in (["1"], ["2"], ["3"]) else 1
    print(f"day {Shop.day}: http://127.0.0.1:{PORT}/")
    try:
        ThreadingHTTPServer(("127.0.0.1", PORT), Shop).serve_forever()
    except KeyboardInterrupt:
        print("stopped")`, { show: 1 }),
    C(B('ما الذي يعرضه الموقع لبرنامجك؟', 'What does the site offer your program?'), `"""python look.py http://127.0.0.1:8200   shows what is there before you write any code"""
import sys
import time

import requests

AGENT = {"User-Agent": "price-watch/1.0 (+https://example.com/bot)"}


def look(base):
    for path in ("/robots.txt", "/sitemap.xml", "/feed", "/rss.xml", "/openapi.json", "/llms.txt"):
        try:
            r = requests.get(base.rstrip("/") + path, headers=AGENT, timeout=10)
        except requests.RequestException as e:
            raise SystemExit(f"no answer from {base}: {type(e).__name__}")
        kind = r.headers.get("Content-Type", "?").split(";")[0]
        print(f"{path:<15}{r.status_code}  {kind if r.ok else ''}")
        time.sleep(1)


if __name__ == "__main__":
    look(sys.argv[1] if len(sys.argv) == 2 else "http://127.0.0.1:8200")`, {})
  ],
  words: [
    W('web scraping', 'جمع البيانات من صفحات كُتبت للبشر', 'collecting data from pages that were written for people', 'Web scraping is the last resort.'),
    W('robots.txt', 'ملف يطلب من البرامج ألا تزور أماكن من الموقع', 'a file that asks programs not to visit parts of a site', 'robots.txt closes the admin pages.'),
    W('terms of use', 'شروط استخدام الموقع', 'the rules for using a site', 'Read the terms of use first.'),
    W('open data', 'بيانات نشرتها جهة ليستعملها الجميع', 'data that was published for everybody to use', 'The city has an open data portal.'),
    W('politeness', 'أن يعمل برنامجك دون أن يزعج الموقع', 'when your program works and does not trouble the site', 'Politeness means one request at a time.'),
    W('source', 'النص الذي أرسله الخادم قبل أن يغيره المتصفح', 'the text that the server sent, before the browser changed it', 'The price is not in the page source.')
  ],
  read: [
    R('Google: Introduction to robots.txt', 'https://developers.google.com/search/docs/crawling-indexing/robots/intro', 'ما هذا الملف وما ليس هو.', 'What this file is and what it is not.'),
    R('Python: urllib.robotparser', 'https://docs.python.org/3/library/urllib.robotparser.html', 'الدوال القليلة التي استعملناها.', 'The few functions that we used.')
  ],
  challenge: B('اختر ثلاثة مواقع يهمك محتواها في عملك، واكتب لكل واحد ورقة: هل يوجد ملف أو API؟ ماذا تقول الشروط و`robots.txt`؟ هل البيانات في المصدر أم يحضرها سكربت؟ وما قرارك؟ ثم أرسل إلى صاحب واحد منها رسالة قصيرة مهذبة تطلب فيها ملفاً أو API.',
    'Choose three sites whose content matters to your work, and write a note for each: is there a file or an API? What do the terms and `robots.txt` say? Is the data in the source, or does a script bring it? What is your decision? Then send the owner of one of them a short polite message asking for a file or an API.'),
  quiz: [
    Q(B('تحتاج أسعار مورد كل أسبوع. ما أول ما تفعله؟', 'You need the prices of a supplier every week. What do you do first?'), [B('أسأل عن ملف أو API', 'Ask for a file or an API'), B('أفتح F12 وأكتب المحدد', 'Open F12 and write a selector'), B('أشغل متصفحاً من بايثون', 'Drive a browser from Python'), B('أنسخها يدوياً وأكررها', 'Copy them by hand each time')], B('الملف لا يتعطل حين يتغير شكل الموقع. والمورد يريد أن يبيع لك.', 'A file does not break when the look of the site changes. And the supplier wants to sell to you.')),
    Q(B('الصفحة مفتوحة للجميع، وفيها أسماء وأرقام جوالات. هل تجمعها؟', 'A page is open to all, and has names and mobile numbers. Do you collect them?'), [B('لا، فهي بيانات شخصية ولو كانت منشورة', 'No, it is personal data, even if published'), B('نعم، ما دامت الصفحة دون تسجيل دخول', 'Yes, as long as there is no login'), B('نعم، إذا كان `robots.txt` لا يمنع الصفحة', 'Yes, if `robots.txt` does not close the page'), B('لا، لأن الأرقام تتغير كثيراً مع الوقت', 'No, as the numbers change too often')], B('النشر لا يعطي إذناً بالجمع والاستعمال. والأنظمة تحمي صاحب البيانات.', 'Publishing gives no permission to collect and use. The laws protect the person the data is about.')),
    Q(B('`robots.txt` فيه `Disallow: /cart` أولاً، ثم قسم باسم برنامجك ليس فيه إلا `Disallow: /private/`. هل `/cart` مسموح لبرنامجك؟', '`robots.txt` first has `Disallow: /cart` for `*`, and then a part with the name of your program that has only `Disallow: /private/`. Is `/cart` allowed for your program?'), [B('نعم، فقسمه وحده ينطبق عليه', 'Yes, only its own part is for it'), B('لا، فالمنع العام يشمل الجميع', 'No, the general rule is for all'), B('لا، حتى يُكتب له `Allow: /cart`', 'No, unless it has an `Allow: /cart`'), B('نعم، لأن `/cart` ليست صفحة', 'Yes, as `/cart` is not a page')], B('البرنامج يأخذ القسم الذي فيه اسمه، ويترك قسم `*` كله.', 'A program takes the part with its name, and leaves the whole part of `*`.')),
    Q(B('جاء 403 في الصفحة العاشرة. ماذا يفعل برنامجك؟', 'A 403 came on the tenth page. What does your program do?'), [B('يتوقف، ويخبرك', 'Stops, and tells you'), B('يغير `User-Agent` ويعيد', 'Changes the `User-Agent` and tries again'), B('ينتظر دقيقة ثم يعيد', 'Waits a minute and tries again'), B('يكمل من الصفحة 11', 'Goes on from page 11')], B('المنع جواب. وتغيير الهوية التفاف عليه، لا حل.', 'A refusal is an answer. Changing who you are goes around it and solves nothing.')),
    Q(B('السعر ظاهر في Elements، ولا تجده في Ctrl+U. ماذا يعني ذلك؟', 'The price shows in Elements, and you do not find it with Ctrl+U. What does it mean?'), [B('سكربت أحضره بعد وصول الصفحة', 'A script brought it after the page came'), B('الموقع يخفيه عن البرامج عمداً', 'The site hides it from programs'), B('المتصفح حفظه من زيارة سابقة', 'The browser kept it from before'), B('السعر مكتوب داخل ملف CSS', 'The price is in the CSS file')], B('فابحث في Network عن JSON الذي أحضره، واطلبه مباشرة.', 'So look in Network for the JSON that brought it, and ask for that.')),
    Q(B('أي محدد يعيش أطول؟', 'Which selector lives the longest?'), ['.product .price', 'div > div:nth-child(3) > p', '.css-1x2y3z', 'p'], B('له معنى، فيبقى مع تغير الشكل. والباقي يتغير مع أول تحديث أو يمسك كل شيء.', 'It has a meaning, so it stays when the look changes. The others change with the first update, or catch everything.')),
    T(B('ما اسم الملف في جذر الموقع الذي يقول للبرامج ما الذي لا تزوره؟', 'What is the name of the file at the root of a site that tells programs what not to visit?'), ['robots.txt', '/robots.txt'], B('اقرأه بعينك مرة، ثم اجعل برنامجك يقرؤه كل مرة.', 'Read it once with your own eyes, and then have your program read it every time.')),
    T(B('`robots.txt` يعيد 404. هل `can_fetch` تعيد `True` أم `False`؟', '`robots.txt` returns a 404. Does `can_fetch` return `True` or `False`?'), ['True'], B('لا ملف يعني لا منع. أما 403 و500 فتعطيان `False`.', 'No file means that nothing is closed. A 403 and a 500 give `False`.')),
    O(B('رتّب ما تفعله قبل كتابة كود الجمع.', 'Put in order what you do before writing the code.'), [B('ابحث عن ملف أو API', 'Look for a file or an API'), B('اقرأ الشروط و`robots.txt`', 'Read the terms and `robots.txt`'), B('حدد الصندوق المتكرر في F12', 'Find the repeating box in F12'), B('تأكد أن القيمة في المصدر', 'Make sure that the value is in the source'), B('اكتب الكود', 'Write the code')], B('كل خطوة قد تنهي العمل قبل ما بعدها، وهذا توفير لا خسارة.', 'Each step may end the work before the next, which is a saving and not a loss.'))
  ]
};
