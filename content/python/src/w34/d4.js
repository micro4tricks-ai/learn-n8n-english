// Python week 34, day 4 — reading thousands of pages: each shop described as data, each field on its own with a reason when it fails, what is written for machines, the share of pages read, and the saved page that lets you repair a night without one request.
// Checked 2027-01-01 with Python 3.14.10 and beautifulsoup4 against shops.py, also with --new-look. "<li>Rice<li>Tea" gives another tree with lxml than with html.parser: tried with both.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اقرأ آلاف الصفحات، واعرف متى أخطأت', 'Read thousands of pages, and know when you are wrong'),
  goal: B('تضيف متجراً جديداً بخمسة أسطر من الوصف لا بكود جديد، وتقرأ كل حقل وحده، وتعرف في الليلة نفسها أن الموقع غيّر شكله، وتصلح القراءة صباحاً بلا طلب واحد.',
    'You add a new shop with five lines of description and no new code, read each field on its own, learn on the same night that a site has a new look, and repair the reading in the morning without a single request.'),
  learn: [
    L(B('المتجر وصف، لا كود', 'A shop is a description, and no code'),
      B('مع ثلاثة متاجر تكتب ثلاث دوال: `read_dune` و`read_palm` و`read_coral`. مع أربعين متجراً عندك أربعون دالة متشابهة، وفي كل منها إصلاح نسيته في الباقي.\n\nما الذي يختلف حقاً؟ **أين** الاسم، و**أين** السعر. هذه بيانات، فضعها في ملف `shops.toml`، واكتب دالة واحدة تقرأ أي متجر بوصفه:\n\n- متجر جديد: خمسة أسطر في الملف.\n- موقع غيّر شكله: سطر واحد يتغير، ولا كود يُنشر.\n- وزميل لا يبرمج يستطيع أن يراجع الملف: «السعر في `p.price`».\n\nوالحد: الوصف ليس لغة برمجة. إن احتاج متجر إلى شيء غريب حقاً فاكتب له دالة صغيرة، ولا تخترع للملف شروطاً وحلقات.\n\n**واذكر القارئ باسمه:** ‏`BeautifulSoup(html, "html.parser")`. الصفحات فيها HTML ناقص، وكل قارئ يصلحه بطريقته. الصفحة نفسها تعطي مع `lxml` شجرة أخرى، فإن تركت الاسم تغيّرت نتائجك يوم يُثبَّت `lxml` على الخادم. و`lxml` أسرع كثيراً، فإن اخترته فاختره في كل مكان.',
        'For three shops you write three functions: `read_dune`, `read_palm` and `read_coral`. For forty shops you have forty functions that look alike, and in each of them a repair that you forgot in the others.\n\nWhat really differs? **Where** the name is, and **where** the price is. That is data. Put it into a file `shops.toml`, and write one function that reads any shop by its description:\n\n- A new shop: five lines in the file.\n- A site with a new look: one line changes, and no code goes out.\n- A colleague who does not program can check the file: “the price is in `p.price`”.\n\nThe limit: a description is no programming language. If a shop needs something truly strange, write a small function for it, and do not invent conditions and loops for the file.\n\n**Call the parser by its name:** `BeautifulSoup(html, "html.parser")`. There is incomplete HTML on real pages, and each parser repairs it in its own way. The same page gives another tree with `lxml`. If you leave the name out, your results change on the day that `lxml` gets installed on the server. `lxml` is much faster; if you choose it, choose it everywhere.'),
      `import tomllib

from bs4 import BeautifulSoup

SHOPS = tomllib.loads("""
[dune]
name = "h1.title"
price = "p.price"

[palm]
name = "h1"
price = "div.cost"
""")

PAGES = {"dune": '<h1 class="title">Honey</h1><p class="price">SAR 84.50</p>',
         "palm": '<h1>Honey</h1><div class="cost"><span>82</span><sup>75</sup></div>'}


def read(html, rules):                                      # one function for all of the shops
    page = BeautifulSoup(html, "html.parser")
    return {field: [tag.get_text(".", strip=True) for tag in page.select(css)] for field, css in rules.items()}


for shop, html in PAGES.items():
    print(shop, read(html, SHOPS[shop]))`,
      B('عند الشركة 38 دالة، واحدة لكل متجر، كتبها أربعة أشخاص. اكتُشف أن السعر «قبل الخصم» يُقرأ أحياناً بدل السعر. أُصلح في 11 دالة، وقال الجميع إنه أُصلح.', 'The company had 38 functions, one for each shop, by four different people. It came out that the price “before the discount” was read at times in place of the price. It was repaired in 11 of the functions, and everybody said that it was repaired.'), { run: 1 }),
    L(B('كل حقل وحده، ومعه السبب', 'Each field on its own, with a reason'),
      B('`try` واحدة حول الصفحة كلها: إن غاب التقييم ضاع السعر معه. و`try` واحدة لكل حقل، ثم `None`: عندك السعر، لكنك لا تعرف لماذا غاب التقييم.\n\nالأفضل نتيجتان لكل صفحة: ‏**القيم**، و**ما لم يُقرأ مع سببه**. وعندك ثلاث حالات، لا اثنتان:\n\n1. **قُرئ.**\n2. **غير موجود:** ‏`0 of .stock`.\n3. **موجود لكنه غير معقول:** سعران، أو سعر 0، أو كلمة لا نعرفها.\n\nوالثالثة هي التي تنقذك. القاعدة: **واحد بالضبط، وإلا فلا.** ‏`select_one` تأخذ الأول وتسكت، والأول قد يكون السعر القديم المشطوب، أو سعر «قد يعجبك أيضاً». انظر إلى الأرز في المثال: رقمان، فلا نختار بل نقول.\n\nوانتبه إلى حقل يُقرأ من **الغياب**: «لا توجد كلمة Not available، إذن متوفر». إن غيّر الموقع شكله اختفت الكلمة من كل الصفحات، وصار كل شيء متوفراً. لذلك في `shops.toml` مع `absent` يوجد `beside`: الغياب يُصدَّق فقط إن كنا في الصفحة التي نعرفها.\n\nوكذلك «أي شيء غير In stock يعني نفد». كلمة جديدة ليست «لا».',
        'One `try` around the whole page: if the rating is not there, the price is lost with it. One `try` for each field, and then a `None`: you have the price, but you do not know why there is no rating.\n\nBetter are two results for each page: the **values**, and **what could not be read, with the reason**. There are three cases, and not two:\n\n1. **It was read.**\n2. **It is not there:** `0 of .stock`.\n3. **It is there, and makes no sense:** two prices, a price of 0, a word that we do not know.\n\nThe third one saves you. The rule: **exactly one, or none.** `select_one` takes the first and says nothing, and the first may be the old price that is crossed out, or the price of “you may also like”. Look at the rice in the example: there are two numbers, and we do not choose but say so.\n\nMind a field that is read from what is **not** there: “there is no ‘Not available’, so it is in stock”. If the site gets a new look, that text is gone from all pages, and everything is in stock. So in `shops.toml` there is a `beside` with each `absent`: nothing there only counts on a page that we know.\n\nThe same goes for “anything but ‘In stock’ means sold out”. A new word is no “no”.'),
      `import re

from bs4 import BeautifulSoup


def one(page, css):
    found = page.select(css)
    if len(found) != 1:
        raise ValueError(f"{len(found)} of {css}")
    return found[0].get_text(" ", strip=True)


def money(text):
    numbers = re.findall(r"\\d+(?:\\.\\d+)?", text)
    if len(numbers) != 1:
        raise ValueError(f"{len(numbers)} numbers in {text!r}")
    return float(numbers[0])


def in_stock(text):
    if text not in ("In stock", "Sold out"):                # a new word is no “no”
        raise ValueError(f"neither yes nor no: {text!r}")
    return text == "In stock"


FIELDS = {"name": lambda page: one(page, "h1"), "price": lambda page: money(one(page, ".price")), "stock": lambda page: in_stock(one(page, ".stock"))}


def read(html):
    page, values, unread = BeautifulSoup(html, "html.parser"), {}, {}
    for field, how in FIELDS.items():
        try:
            values[field] = how(page)
        except ValueError as error:
            unread[field] = str(error)                      # this field only: the others go on
    return values, unread


for html in ['<h1>Honey</h1><p class="price">SAR 84.50</p><p class="stock">In stock</p>',
             '<h1>Dates</h1><p class="price">Ask for the price</p><p class="stock">In stock</p>',
             '<h1>Rice</h1><p class="price">was 60.00, now 49.00</p><p class="stock">Sold out</p>',
             '<h1>Tea</h1><p class="price">SAR 21.00</p><div>You may also like <p class="price">SAR 99.00</p></div>']:
    print(*read(html))`,
      B('قرأ البرنامج أول `.price` في الصفحة. في موسم العروض وضع المتجر السعر القديم أولاً. لم يظهر خطأ واحد، ورفع العميل أسعاره لأن «المنافس رفعها».', 'A program read the first `.price` of a page. In the season of the sales, the shop put the old price first. There was not a single error, and the client raised their prices, as “the competitor had raised theirs”.'), { run: 1 }),
    L(B('ما كُتب للآلات أصلاً', 'What was written for machines'),
      B('كثير من المتاجر تضع في الصفحة نسخة ثانية من بيانات المنتج، لا يراها الزائر: **JSON-LD**. تكتبها لمحركات البحث، بأسماء متفق عليها في schema.org: ‏`name`، و`offers.price`، و`availability`.\n\nابحث عنها أولاً. التصميم يتغير كل سنة، وهذه لا تكاد تتغير، لأن ظهورهم في البحث يتوقف عليها.\n\nلكن شكلها يختلف من متجر إلى متجر، فاقرأها بصبر:\n\n- قد يكون في الصفحة عدة قطع: مسار التنقل، والشركة، والمنتج. خذ التي `@type` فيها هو `Product`، وقد يكون `@type` قائمة.\n- قد تكون القطعة قائمة، أو داخل `@graph`.\n- `offers` شيء واحد أو قائمة.\n- السعر نص غالباً: `"183.00"`.\n- `availability` عنوان كامل، والمهم آخره: `InStock`.\n\n**ولا تصدّقها دائماً.** يكتبها أحياناً برنامج آخر غير الذي يعرض الصفحة، فيبقى فيها سعر الشهر الماضي. في أول يوم مع متجر جديد قارنها بما يراه الزائر في عشرين صفحة. إن اتفقا فاستعملها، وأعد المقارنة على صفحات قليلة كل أسبوع.\n\nوإن لم تجدها فانظر في تبويب Network كما فعلت في الأسبوع 16. وإن استعملت عنواناً غير موثّق فاكتب أنت توثيقه: ما يأخذه، ومثال لما يعيده، وتاريخ التجربة، ومن أذن لك.',
        'Many shops put a second copy of the data of a product on its page, one that visitors do not see: **JSON-LD**. They write it for search engines, with the names that schema.org has agreed on: `name`, `offers.price`, `availability`.\n\nLook for that first. A design changes each year, and this hardly ever does, as the place of the shop in a search depends on it.\n\nBut its form differs from shop to shop, so read it with patience:\n\n- There may be more than one piece on a page: the way through the menus, the company, the product. Take the one whose `@type` is `Product`, and that may be a list.\n- A piece may be a list, or be within an `@graph`.\n- `offers` is a single thing or a list.\n- The price is mostly a text: `"183.00"`.\n- `availability` is a whole address, and its end is what matters: `InStock`.\n\n**Do not always believe it.** At times it is written by another program than the one that shows the page, and still has the price of last month. On the first day with a new shop, compare it with what a visitor sees on twenty pages. If they agree, use it, and compare a few pages each week.\n\nIf there is none, look at the tab Network, as in week 16. If you then use an address that nobody has documented, write that page yourself: what it takes, a sample of what it returns, the date you tried it, and who gave you permission.'),
      `import json

from bs4 import BeautifulSoup

HTML = """<h1>Honey Asir</h1><p>Ask for the price in our branch.</p>
<script type="application/ld+json">{"@type": "BreadcrumbList", "name": "Home"}</script>
<script type="application/ld+json">{"@graph": [{"@type": "WebPage"},
  {"@type": ["Product"], "name": "Honey Asir", "offers": [{"price": "183.00", "priceCurrency": "SAR", "availability": "https://schema.org/InStock"}]}]}</script>"""


def product(html):
    for script in BeautifulSoup(html, "html.parser").select('script[type="application/ld+json"]'):
        data = json.loads(script.string)
        for item in data if isinstance(data, list) else data.get("@graph", [data]):
            kind = item.get("@type")
            if "Product" in (kind if isinstance(kind, list) else [kind]):
                return item


found = product(HTML)
offer = found["offers"][0] if isinstance(found["offers"], list) else found["offers"]
print(found["name"], offer["price"], offer["priceCurrency"], offer["availability"].rsplit("/", 1)[-1])`,
      B('قرأ البرنامج السعر من JSON-LD: دقة 100%، بلا أي خطأ، سنة كاملة. ثم سأل العميل لماذا لا يرى أي عرض من عروض المتجر. كان الخصم يُحسب في الصفحة، ولا يدخل في JSON-LD.', 'A program read the price from the JSON-LD: 100% of the pages, and no error, for a whole year. Then the client asked why they never saw a sale of this shop. The discount was worked out on the page, and never got into the JSON-LD.'), { run: 1 }),
    L(B('نسبة ما قُرئ', 'The share of what was read'),
      B('مع عشرين صفحة تنظر بعينك. مع عشرين ألفاً تنظر إلى رقم: **نسبة القراءة** (parse rate): من كل مئة صفحة منتج، كم صفحة قُرئ فيها هذا الحقل؟\n\nثلاث قواعد تجعل الرقم مفيداً:\n\n1. **لكل حقل، لا للصفحة.** «98% من الصفحات سليمة» قد تخفي أن السعر وحده سقط إلى 60%.\n2. **قارن بالمعتاد، لا بالمئة.** التقييم موجود في 40% من المنتجات دائماً، فالأربعون عنده سليمة. والسعر عند 97%، فستون عنده كارثة.\n3. **اقسم حسب نوع الصفحة.** صفحة قائمة ليس فيها سعر، وهذا ليس خطأ.\n\nإن سقط حقل فجأة في أكثر الصفحات فهو **تغيير في شكل الموقع** (layout change). وإن سقط في 2% فهناك نوع من الصفحات لم تره من قبل: افتح ثلاثاً منها.\n\n**والنسبة لا ترى كل شيء.** انظر إلى آخر المثال: كل الأسعار 84.5. القراءة 100%، والمقروء خطأ: ربما سعر التوصيل في رأس كل صفحة. فأضف سؤالين رخيصين: هل قيمة واحدة تتكرر في أكثر من نصف الصفحات؟ وهل تغيّر الليلة أكثر من ثلث الأسعار؟ كلاهما ممكن، وكلاهما يستحق أن ينظر إنسان.',
        'With twenty pages you look with your own eyes. With twenty thousand you look at a number, the **parse rate**: of a hundred pages of products, on how many was this field read?\n\nThree rules make the number useful:\n\n1. **For each field, and not for the page.** “98% of the pages are fine” may hide that the price alone has fallen to 60%.\n2. **Compare it with what is usual, and not with a hundred.** Only 40% of the products ever have a rating, so forty is fine there. The price is at 97%, so sixty is a disaster.\n3. **Count each kind of page on its own.** The page of a list has no price, and that is no error.\n\nIf a field falls all of a sudden on most pages, that is a **layout change**. If it falls on 2%, there is a kind of page that you have not seen before: open three of them.\n\n**The rate does not see everything.** Look at the end of the example: all of the prices are 84.5. The reading is at 100%, and what was read is wrong: perhaps the price of the delivery, at the top of each page. So add two cheap questions: is there one value on more than half of the pages? Have more than a third of the prices changed tonight? Both can happen, and both are worth the eyes of a person.'),
      `from collections import Counter

usual = {"name": 1.00, "price": 0.97, "stock": 0.99, "rating": 0.40}                 # the share of pages, over the last weeks
tonight = [{"name": "Honey", "price": 84.5, "stock": True}] * 60 + [{"name": "Rice", "stock": True}] * 38 + [{"name": "Tea"}] * 2

read = Counter(field for page in tonight for field in page)
for field, before in usual.items():
    rate = read[field] / len(tonight)
    print(f"{field:7} {rate:4.0%}   as a rule {before:4.0%}   {'<- ALARM' if rate < before - 0.1 else ''}")

prices = Counter(page["price"] for page in tonight if "price" in page)
price, times = prices.most_common(1)[0]
if times > 0.5 * sum(prices.values()):
    print(f"{times} of {sum(prices.values())} prices are {price}: is that really the price?")`,
      B('كان الإنذار: «أقل من 90% من الصفحات سليمة». غيّر الموقع مكان السعر في صفحات الإلكترونيات فقط، وهي 8%. بقيت النسبة فوق 90، وبقيت أسعار الإلكترونيات قديمة ثلاثة أشهر.', 'The alarm was: “fewer than 90% of the pages are fine”. The site moved the price on the pages of its electronics only, which were 8%. The number stayed above 90, and the prices of the electronics stayed old for three months.'), { run: 1 }),
    L(B('احفظ الصفحة، وأصلح في الصباح', 'Save the page, and repair in the morning'),
      B('الثالثة صباحاً، والمتجر بشكل جديد، و6,000 صفحة لم يُقرأ سعرها. ماذا يفعل برنامجك؟\n\n**ما لا يفعله:** لا يكتب أسعاراً فارغة فوق أسعار أمس، ولا يقول إن المنتجات اختفت، ولا يعيد تنزيلها.\n\n**ما يفعله:** يحفظ الصفحة كما وصلت (raw HTML)، ويضعها في **الحجر** (quarantine): لم تُقرأ، وهذا سببها. وبيانات أمس تبقى، ومعها تاريخها. ثم رسالة واحدة: «متجر palm: السعر 0% بدل 100%».\n\nفي الصباح تفتح صفحة محفوظة واحدة، وتغيّر سطراً في `shops.toml`، وتشغّل `reread.py` على الملفات. لا طلب واحد إلى الموقع، وتعيد حتى تصح. والصفحات من الليلة نفسها، فلا فجوة في بياناتك.\n\n**كم يكلف ذلك؟** ‏HTML يتكرر فيه النص كثيراً، و`gzip` يجعله عُشر حجمه تقريباً. 6,000 صفحة بمئة كيلوبايت هي 600 ميجابايت، ومضغوطة نحو 60.\n\n**وكم تبقى؟** أياماً، حتى تطمئن إلى القراءة. ثم تُمسح وحدها. فيها عمل غيرك، وربما أسماء ناس (اليوم الأول)، ولا تحتاج إليها بعد شهر.\n\n**والصور والملفات؟** احفظ الرابط، إلا إن كنت ستفتح الملف كثيراً أو قد يختفي، وكان ذلك من حقك.',
        'It is three in the morning, the shop has a new look, and there are 6,000 pages whose price could not be read. What does your program do?\n\n**What it does not do:** it does not write empty prices over those of yesterday, does not say that the products are gone, and does not download them again.\n\n**What it does:** it saves the page as it came (the raw HTML), and puts it into **quarantine**: not read, and this is why. The data of yesterday stays, with its date. Then one message: “shop palm: the price is at 0%, and not at 100%”.\n\nIn the morning you open one saved page, change a line in `shops.toml`, and run `reread.py` on the files. There is not one request to the site, and you try until it is right. The pages are from that very night, so there is no gap in your data.\n\n**What does it cost?** HTML repeats itself a lot, and `gzip` makes it about a tenth of its size. 6,000 pages of a hundred kilobytes are 600 megabytes, and about 60 once they are packed.\n\n**How long do they stay?** For days, until you are sure of the reading. Then they are wiped without anybody having to think of it. The work of others is in there, and perhaps the names of people (day 1), and you will not need it a month from now.\n\n**What about pictures and files?** Save the link, unless you will open the file often or it may vanish, and you have the right to keep it.'),
      `import gzip
from pathlib import Path

from bs4 import BeautifulSoup

raw = Path("raw")
raw.mkdir(exist_ok=True)
for n in range(1, 6):                                        # tonight, the shop has a new look
    html = f'<main><h2 class="name">Honey {n}</h2><b class="now">{80 + n}.50</b> <s class="was">99.00</s></main>' + "<p>Free delivery</p>" * 40
    (raw / f"{n}.html.gz").write_bytes(gzip.compress(html.encode()))


def read_all(css):
    prices = []
    for file in sorted(raw.glob("*.html.gz")):
        found = BeautifulSoup(gzip.decompress(file.read_bytes()), "html.parser").select(css)
        prices.append(found[0].get_text() if len(found) == 1 else None)
    return prices


print("at night:      ", read_all(".cost"))
print("in the morning:", read_all("b.now"), "and not one request")
print(sum(file.stat().st_size for file in raw.iterdir()), "bytes for five pages")
print(BeautifulSoup("<ul><li>Rice<li>Tea</ul>", "html.parser").select_one("li").get_text("|"))`,
      B('قرأ البرنامج الصفحة ورماها. حين اكتُشف أن سعر المقاس الكبير كان يُقرأ بدل الصغير، كانت أسعار 40 يوماً خاطئة في الجدول، ولا طريق إليها: لا أحد يستطيع أن يطلب صفحة الشهر الماضي.', 'A program read the page and threw it away. When it came out that it had read the price of the large size in place of the small one, the prices of 40 days were wrong in the table, and there was no way back to them: nobody can ask for a page of last month.'), { run: 1 })
  ],
  practice: [
    P('شغّل `crawl.py` على المتجر الأول، ثم `python reread.py dune crawl/8401`.', 'Run `crawl.py` with the first shop, and then `python reread.py dune crawl/8401`.', '`83 pages`، وكل حقل 100%. ولم يذهب أي طلب إلى المتجر في المرة الثانية: تأكد من `/_state`.', '`83 pages`, and each field at 100%. The second command sent no request to the shop: see for yourself in its `/_state`.'),
    P('أوقف المتاجر، وشغّلها مع `--new-look --port 8471`، وازحف إلى `http://127.0.0.1:8472`، ثم اقرأ بوصف `palm`.', 'Stop the shops, start them with `--new-look --port 8471`, crawl `http://127.0.0.1:8472`, and then read it with the description `palm`.', 'ثلاثة إنذارات، والسبب مكتوب: ‏`0 × .cost .riyals`. لاحظ أن التوفر لم يصر «متوفر» في كل الصفحات، والفضل لـ `beside`.', 'Three alarms, and the reason is there: `0 × .cost .riyals`. See that the stock has not become “yes” on all pages: that is because of `beside`.'),
    P('أصلح `shops.toml` ليقرأ الشكل الجديد، ولا تلمس الكود ولا المتجر.', 'Repair `shops.toml` for the new look, without touching the code or the shop.', 'الاسم في `h2.name`، والسعر في `b.now` لا `s.was`، والتوفر كلمة في `i`. شغّل `reread.py` حتى ترى 100% ثلاث مرات.', 'The name is in `h2.name`, the price in `b.now` and not in `s.was`, and the stock is a word in the `i`. Run `reread.py` until you see 100% three times.'),
    P('اجعل الاسم في `palm` يقبل الشكلين: `css = ["h1", "h2.name"]`، واقرأ المجلدين.', 'Let the name of `palm` accept both looks: `css = ["h1", "h2.name"]`, and read both folders.', 'الاثنان 100%. الموقع قد يغيّر شكله قسماً بعد قسم، وفي تلك الأسابيع تحتاج إلى الوصفين معاً.', 'Both are at 100%. A site may change its look category by category, and during those weeks you need both.'),
    P('في المثال الثاني غيّر `len(found) != 1` إلى `not found`.', 'In the second example, change `len(found) != 1` to `not found`.', 'صار للشاي سعر: 21.0. هذه المرة صحيح، بالحظ: لو جاء «قد يعجبك أيضاً» في أعلى الصفحة لصار 99.', 'Now the tea has a price: 21.0. This time it is right, by luck: with “you may also like” at the top of the page, it would be 99.'),
    P('افتح صفحة منتج في ثلاثة متاجر تعرفها، واعرض المصدر (Ctrl+U)، وابحث عن `ld+json`.', 'Open the page of a product in three shops that you know, show the source (Ctrl+U), and look for `ld+json`.', 'إن وجدته فقارن `price` بالسعر الظاهر، خصوصاً على منتج عليه خصم.', 'If it is there, compare its `price` with the one that you see, above all for a product with a discount.')
  ],
  drills: [
    D(B('اكتب `money(text)`: أعد السعر `Decimal`، أو ارفع `ValueError` إن لم يكن في النص **رقم واحد بالضبط**، أو كان صفراً. الفاصلة تفصل الآلاف: `SAR 1,234.50`. و`1,5` ليست آلافاً: ارفع خطأً ولا تخمّن.', 'Write `money(text)`: return the price as a `Decimal`, or raise a `ValueError` if there is not **exactly one number** in the text, or if it is zero. A comma divides the thousands: `SAR 1,234.50`. `1,5` are no thousands: raise an error, and do not guess.'),
      `def money(text):
    return float(text.replace("SAR", "").replace(",", ""))`,
      { test: `from decimal import Decimal
assert money("SAR 1,234.50") == Decimal("1234.50") and isinstance(money("SAR 5"), Decimal)
assert money("84.50 SAR") == Decimal("84.5") and money("SAR 12,345,678") == 12345678 and money("SAR 1234") == 1234
for bad in ("was 60.00, now 49.00", "Ask for the price", "", "SAR 0.00", "SAR 1,5", "SAR 12,34"):
    try:
        got = money(bad)
    except ValueError:
        continue
    raise AssertionError(f"{bad!r} gave {got}")` },
      [B('نمطان مع `|`: بالآلاف `\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?`، وبلا فواصل `\\d+(?:\\.\\d+)?`.', 'Two patterns with a `|`: with thousands `\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?`, and without commas `\\d+(?:\\.\\d+)?`.'), B('`1,5` يعطي رقمين مع `findall`، فيرفع الخطأ وحده.', 'With `findall`, `1,5` gives two numbers, and so it raises the error without more work.')],
      `import re
from decimal import Decimal

def money(text):
    numbers = re.findall(r"\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?", text)
    if len(numbers) != 1:
        raise ValueError(f"{len(numbers)} numbers in {text!r}")
    value = Decimal(numbers[0].replace(",", ""))
    if value == 0:
        raise ValueError("a price of zero")
    return value`),
    D(B('اكتب `read(page, fields)`: ‏`fields` قاموس من اسم الحقل إلى دالة تأخذ `page`. أعد `(values, unread)`: القيم، وما رفع خطأً مع نوع الخطأ ونصه: `"KeyError: \'b\'"`. وقيمة `None` لم تُقرأ أيضاً: السبب `"nothing"`. لكن `False` و`0` والنص الفارغ قيم.', 'Write `read(page, fields)`: `fields` is a dictionary from the name of a field to a function that takes the `page`. Return `(values, unread)`: the values, and those that raised an error, with the type of the error and its text: `"KeyError: \'b\'"`. A `None` was not read either: its reason is `"nothing"`. But `False`, `0` and an empty text are values.'),
      `def read(page, fields):
    try:
        return {name: how(page) for name, how in fields.items()}, {}
    except Exception as error:
        return {}, {"page": str(error)}`,
      { test: `fields = {"name": lambda p: p["name"], "price": lambda p: float(p["price"]), "stock": lambda p: p["left"] > 0, "rating": lambda p: p.get("rating")}
assert read({"name": "Tea", "price": "21", "left": 0, "rating": 4}, fields) == ({"name": "Tea", "price": 21.0, "stock": False, "rating": 4}, {})
values, unread = read({"price": "ask", "left": 3}, fields)
assert values == {"stock": True}, "one missing field does not take the others with it"
assert unread == {"name": "KeyError: 'name'", "price": "ValueError: could not convert string to float: 'ask'", "rating": "nothing"}, unread
assert read({}, {}) == ({}, {}) and read({"n": 0}, {"n": lambda p: p["n"]}) == ({"n": 0}, {})` },
      [B('`try` داخل الحلقة، لا حولها.', 'Put the `try` inside the loop, and not around it.'), B('`f"{type(error).__name__}: {error}"`', '`f"{type(error).__name__}: {error}"`')],
      `def read(page, fields):
    values, unread = {}, {}
    for name, how in fields.items():
        try:
            value = how(page)
        except Exception as error:
            unread[name] = f"{type(error).__name__}: {error}"
            continue
        if value is None:
            unread[name] = "nothing"
        else:
            values[name] = value
    return values, unread`),
    D(B('اكتب `product(scripts)`: قائمة نصوص JSON-LD من صفحة. أعد `(الاسم، السعر، متوفر؟)` لأول `Product`، أو `None`. القطعة قد تكون قاموساً، أو قائمة، أو فيها `@graph`، وقد تكون معطوبة: تخطّها. و`@type` نص أو قائمة. و`offers` قاموس أو قائمة: خذ الأول. السعر `float`، و`availability` تنتهي بـ `InStock` حين يكون متوفراً.', 'Write `product(scripts)`: a list of the JSON-LD texts of a page. Return `(name, price, in stock?)` of the first `Product`, or `None`. A piece may be a dictionary, a list, or have an `@graph`, and it may be broken: skip it then. `@type` is a text or a list. `offers` is a dictionary or a list: take the first. The price is a `float`, and `availability` ends with `InStock` if it is in stock.'),
      `import json

def product(scripts):
    data = json.loads(scripts[0])
    return data["name"], float(data["offers"]["price"]), data["offers"]["availability"] == "InStock"`,
      { test: `import json
tea = {"@type": "Product", "name": "Tea", "offers": {"price": "21.00", "availability": "https://schema.org/InStock"}}
rice = {"@type": ["Thing", "Product"], "name": "Rice", "offers": [{"price": 49, "availability": "OutOfStock"}, {"price": 60, "availability": "InStock"}]}
menu = {"@type": "BreadcrumbList", "name": "Home"}
assert product([json.dumps(tea)]) == ("Tea", 21.0, True)
assert product(["{broken", json.dumps(menu), json.dumps({"@graph": [menu, rice]})]) == ("Rice", 49.0, False)
assert product([json.dumps([menu, tea])]) == ("Tea", 21.0, True)
assert product([json.dumps(menu)]) is None and product([]) is None
assert product([json.dumps({"@type": "ProductGroup", "name": "All teas"}), json.dumps(tea)]) == ("Tea", 21.0, True), "a ProductGroup is no Product"` },
      [B('حوّل كل قطعة إلى قائمة أولاً: `data if isinstance(data, list) else data.get("@graph", [data])`', 'Make a list of each piece first: `data if isinstance(data, list) else data.get("@graph", [data])`'), B('والنوع كذلك: `kind if isinstance(kind, list) else [kind]`، ثم `"Product" in …`.', 'Do the same with the type: `kind if isinstance(kind, list) else [kind]`, and then `"Product" in …`.')],
      `import json

def product(scripts):
    for text in scripts:
        try:
            data = json.loads(text)
        except json.JSONDecodeError:
            continue
        for item in data if isinstance(data, list) else data.get("@graph", [data]):
            kind = item.get("@type")
            if "Product" in (kind if isinstance(kind, list) else [kind]):
                offer = item["offers"][0] if isinstance(item["offers"], list) else item["offers"]
                return item["name"], float(offer["price"]), offer["availability"].endswith("InStock")
    return None`),
    D(B('اكتب `alarms(pages, usual, drop=0.1)`: ‏`pages` قائمة قواميس بما قُرئ من كل صفحة منتج، و`usual` النسبة المعتادة لكل حقل. أعد أسماء الحقول التي نزلت نسبتها عن المعتاد بأكثر من `drop`، مرتبة من أكبر نزول. ومع أقل من 20 صفحة أعد قائمة فارغة.', 'Write `alarms(pages, usual, drop=0.1)`: `pages` is a list of dictionaries with what was read from each page of a product, and `usual` is the usual share for each field. Return the names of the fields whose share has fallen by more than `drop` below the usual one, the largest fall first. With fewer than 20 pages, return an empty list.'),
      `def alarms(pages, usual, drop=0.1):
    return [name for name in usual if sum(name in page for page in pages) / len(pages) < 0.9]`,
      { test: `pages = [{"name": "x", "price": 1, "stock": False}] * 60 + [{"name": "x", "stock": True}] * 35 + [{"name": "x"}] * 5
usual = {"name": 1.0, "price": 0.97, "stock": 0.99, "rating": 0.4, "old_price": 0.05}
assert alarms(pages, usual) == ["rating", "price"], alarms(pages, usual)
assert alarms(pages, usual, drop=0.02) == ["rating", "price", "old_price", "stock"]
assert alarms(pages[:19], {"rating": 0.9}) == [] and alarms([], usual) == []` },
      [B('`fall = usual[name] - share`، واحفظ `(fall, name)`.', '`fall = usual[name] - share`, and keep `(fall, name)`.'), B('افحص العدد أولاً، قبل القسمة.', 'Check the number of pages first, before you divide.')],
      `def alarms(pages, usual, drop=0.1):
    if len(pages) < 20:
        return []
    falls = [(before - sum(name in page for page in pages) / len(pages), name) for name, before in usual.items()]
    return [name for fall, name in sorted(falls, key=lambda pair: -pair[0]) if fall > drop]`),
    D(B('اكتب `night(read, pages, table)`: ‏`pages` قاموس من العنوان إلى HTML، و`read(html)` تعيد `(values, unread)`. إن لم يكن `unread` فارغاً فضع الصفحة في الحجر: `{العنوان: {"html": …, "why": …}}`، واترك صف أمس كما هو. وإلا فحدّث `table[url]` بالقيم. أعد الحجر. وصفحة واحدة تكسر `read` بأي خطأ تذهب إلى الحجر أيضاً، و`why` حينها `{"page": نص الخطأ}`.', 'Write `night(read, pages, table)`: `pages` is a dictionary from an address to its HTML, and `read(html)` returns `(values, unread)`. If `unread` is not empty, put the page into quarantine, `{address: {"html": …, "why": …}}`, and leave the row of yesterday as it is. If it is empty, put the values into `table[url]`. Return the quarantine. A page that breaks `read` with any error goes into quarantine, too, and then `why` is `{"page": the text of the error}`.'),
      `def night(read, pages, table):
    for url, html in pages.items():
        table[url] = read(html)[0]
    return {}`,
      { test: `def read(html):
    if html == "?":
        raise RuntimeError("no page at all")
    return ({"name": html}, {"price": "0 of .price"}) if "price" not in html else ({"name": html, "price": 5}, {})
table = {"/1": {"name": "old", "price": 4}, "/2": {"name": "old", "price": 7}}
got = night(read, {"/1": "tea price", "/2": "new look", "/3": "?", "/4": "rice price"}, table)
assert table == {"/1": {"name": "tea price", "price": 5}, "/2": {"name": "old", "price": 7}, "/4": {"name": "rice price", "price": 5}}, table
assert got == {"/2": {"html": "new look", "why": {"price": "0 of .price"}}, "/3": {"html": "?", "why": {"page": "no page at all"}}}, got` },
      [B('`try` حول `read` وحدها، وفي الخطأ: `values, unread = {}, {"page": str(error)}`.', 'A `try` around `read` alone, and in case of an error: `values, unread = {}, {"page": str(error)}`.')],
      `def night(read, pages, table):
    quarantine = {}
    for url, html in pages.items():
        try:
            values, unread = read(html)
        except Exception as error:
            values, unread = {}, {"page": str(error)}
        if unread:
            quarantine[url] = {"html": html, "why": unread}
        else:
            table[url] = values
    return quarantine`)
  ],
  code: [
    C(B('`shops.toml`: كل متجر في بضعة أسطر', '`shops.toml`: each shop in a few lines'), `# shops.toml: how to read each shop. A new shop is a new part here, and no new code.
# goods: the form of a product page   lists: pages that lead to goods, the first is where we begin   leads: links that send you on to a product
# css: ways to find it, the best one first   parts: pieces that belong together   ld: a path in the JSON-LD   yes: the text that means True
# absent: True if this is not on the page — but only if \`beside\` is there      between: what is possible for a number

[dune]
home = "http://127.0.0.1:8401"
goods = "/product/#"
lists = ["/products?page=#"]
files = "product_*.html"
[dune.fields]
name = { css = ["h1.title"] }
price = { css = ["p.price"], kind = "money", between = [5, 5000] }
stock = { css = ["p.stock"], yes = "In stock", no = "Sold out" }

[palm]
home = "http://127.0.0.1:8402"
goods = "/item/#"
lists = ["/", "/shop?p=#"]
leads = "/p/#"
files = "item_*.html"
[palm.fields]
name = { css = ["h1"] }
price = { parts = [".cost .riyals", ".cost sup"], kind = "money", between = [5, 5000] }
stock = { absent = "em.out", beside = "div.cost" }

[coral]
home = "http://127.0.0.1:8403"
goods = "/goods/#"
lists = ["/"]
files = "goods_*.html"
[coral.fields]
name = { ld = "name" }
price = { ld = "offers.price", kind = "money", between = [5, 5000] }
stock = { ld = "offers.availability", yes = "InStock", no = "OutOfStock" }`, { show: 1, lang: 'toml' }),
    C(B('`reading.py`: قارئ واحد لكل المتاجر', '`reading.py`: one reader for all of the shops'), `"""reading.py: reads a page by a description from shops.toml. Each field on its own: a value, or the reason why there is none."""
import json
import re
import tomllib
from decimal import Decimal
from pathlib import Path

from bs4 import BeautifulSoup

SHOPS = tomllib.loads(Path(__file__).with_name("shops.toml").read_text(encoding="utf-8"))
NUMBER = re.compile(r"\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?")


class Unread(Exception):
    """This field is not on the page, or is not what it should be."""


def ld_product(page: BeautifulSoup) -> dict:
    """The Product in the JSON-LD of the page, wherever it is in there."""
    for script in page.select('script[type="application/ld+json"]'):
        try:
            data = json.loads(script.string or "")
        except json.JSONDecodeError:
            continue
        for item in (data if isinstance(data, list) else data.get("@graph", [data]) if isinstance(data, dict) else []):
            kind = item.get("@type") if isinstance(item, dict) else None
            if "Product" in (kind if isinstance(kind, list) else [kind]):
                return item
    raise Unread("no product in the JSON-LD")


def one(page: BeautifulSoup, css: str) -> str:
    found = page.select(css)
    if len(found) != 1:
        raise Unread(f"{len(found)} × {css}")                      # two prices are as bad as none: which one is it?
    return found[0].get_text(" ", strip=True)


def text_of(page: BeautifulSoup, rule: dict) -> str:
    if "ld" in rule:
        value = ld_product(page)
        for step in rule["ld"].split("."):
            value = value[0] if isinstance(value, list) and value else value
            value = value.get(step) if isinstance(value, dict) else None
        if value in (None, ""):
            raise Unread(f"no {rule['ld']} in the JSON-LD")
        return str(value)
    if "parts" in rule:
        return ".".join(one(page, css) for css in rule["parts"])
    problems = []
    for css in rule["css"]:
        try:
            return one(page, css)
        except Unread as error:
            problems.append(str(error))
    raise Unread(", ".join(problems))


def value_of(page: BeautifulSoup, rule: dict) -> str | bool | Decimal:
    if "absent" in rule:                                           # “nothing there” only counts on a page that we know
        one(page, rule["beside"])
        return not page.select(rule["absent"])
    text = text_of(page, rule)
    if "yes" in rule:
        if text not in (rule["yes"], rule["no"]):
            raise Unread(f"neither yes nor no: {text[:40]!r}")
        return text == rule["yes"]
    if rule.get("kind") == "money":
        numbers = NUMBER.findall(text)
        if len(numbers) != 1:
            raise Unread(f"{len(numbers)} numbers in {text[:40]!r}")
        value, (low, high) = Decimal(numbers[0].replace(",", "")), rule["between"]
        if not low <= value <= high:
            raise Unread(f"{value} is not between {low} and {high}")
        return value
    if not text:
        raise Unread("empty")
    return text


def read(html: str, shop: str) -> tuple[dict, dict[str, str]]:
    """({field: value}, {field: why it could not be read})"""
    page, values, unread = BeautifulSoup(html, "html.parser"), {}, {}
    for field, rule in SHOPS[shop]["fields"].items():
        try:
            values[field] = value_of(page, rule)
        except Unread as error:
            unread[field] = str(error)
    return values, unread`, { show: 1 }),
    C(B('`reread.py`: أعد القراءة من الملفات، بلا أي طلب', '`reread.py`: read again from the files, without a request'), `"""reread.py: reads the pages that crawl.py has saved. Not one request, so repair shops.toml and try again as often as you like.
python reread.py palm crawl/8402"""
import sys
from collections import Counter
from pathlib import Path

from reading import SHOPS, read


def alarms(pages: int, unread: Counter, usual: dict[str, float], fields: list[str], drop: float = 0.1) -> list[str]:
    """Which fields were read worse than usual? With fewer than 10 pages a rate says nothing."""
    if pages < 10:
        return []
    return [f"{field}: {1 - unread[field] / pages:.0%}, and it is {usual.get(field, 1.0):.0%} as a rule"
            for field in fields if 1 - unread[field] / pages < usual.get(field, 1.0) - drop]


if __name__ == "__main__":
    shop, folder = sys.argv[1], Path(sys.argv[2])
    files, unread, reasons = sorted(folder.glob(SHOPS[shop]["files"])), Counter(), Counter()
    for file in files:
        values, problems = read(file.read_text(encoding="utf-8"), shop)
        unread.update(problems.keys())
        reasons.update(f"{field}: {why}" for field, why in problems.items())
        if file in files[:3]:
            print(file.name, values)
    fields = list(SHOPS[shop]["fields"])
    print(f"{len(files)} pages   " + "   ".join(f"{field} {1 - unread[field] / max(1, len(files)):.0%}" for field in fields))
    for reason, count in reasons.most_common(5):
        print(f"{count:5} × {reason}")
    for line in alarms(len(files), unread, {}, fields):
        print("ALARM", line)`, { show: 1 })
  ],
  words: [
    W('parse rate', 'نسبة الصفحات التي قُرئ منها الحقل', 'the share of pages from which a field was read', 'The parse rate of the price fell to 60%.'),
    W('layout change', 'تغيّر شكل صفحات الموقع', 'when the pages of a site get a new look', 'A layout change broke our price on Sunday.'),
    W('html.parser', 'قارئ HTML الذي يأتي مع Python', 'the HTML parser that comes with Python', 'We name html.parser, so the tree is always the same.'),
    W('raw html', 'الصفحة كما وصلت، قبل أي قراءة', 'a page as it came, before any reading', 'The raw HTML stays for seven days.'),
    W('JSON-LD', 'بيانات في الصفحة كُتبت للآلات', 'data on a page that is written for machines', 'The price is in the JSON-LD, too.'),
    W('quarantine', 'مكان لما لم نثق به بعد، حتى ينظر فيه أحد', 'a place for what we do not trust yet, until somebody has looked', 'Forty pages are in quarantine tonight.')
  ],
  read: [
    R('schema.org: Product', 'https://schema.org/Product', 'انزل إلى الأمثلة في آخر الصفحة، واختر JSON-LD. هذه هي الأسماء التي ستجدها في المتاجر.', 'Go down to the examples at the end, and pick JSON-LD. These are the names that you will find in shops.'),
    R('Beautiful Soup: Differences between parsers', 'https://www.crummy.com/software/BeautifulSoup/bs4/doc/#differences-between-parsers', 'مثال قصير: النص نفسه، وثلاثة قراء، وثلاث أشجار.', 'A short example: the same text, three parsers, and three trees.')
  ],
  challenge: B('أضف إلى `reread.py` سؤالي «هل يعقل هذا؟»: قيمة واحدة في أكثر من نصف الصفحات، وأكثر من ثلث الأسعار تغيّر منذ قراءة أمس (احفظ قراءة كل ليلة في ملف JSON). ثم جرّبه على وصف خاطئ عن قصد: اقرأ من الشكل الجديد `s.was` بدل `b.now`. أي السؤالين اكتشفه؟',
    'Add the two questions “does that make sense?” to `reread.py`: one value on more than half of the pages, and more than a third of the prices changed since the reading of yesterday (save the reading of each night in a JSON file). Then try it with a description that is wrong on purpose: read `s.was` of the new look in place of `b.now`. Which of the two questions found it?'),
  quiz: [
    Q(B('لماذا نضع محددات كل متجر في ملف TOML؟', 'Why do we put the selectors of each shop into a TOML file?'), [B('متجر جديد يصير وصفاً، لا كوداً', 'A new shop is a description, and no code'), B('TOML أسرع في القراءة من Python', 'TOML is faster to read than Python'), B('الموقع يسمح بالملفات ولا يسمح بالكود', 'Sites allow files, and do not allow code'), B('لكي لا يراها أحد من الزملاء', 'So that no colleague can see them')], B('الذي يختلف بين المتاجر هو المكان، والطريقة واحدة. والإصلاح في الطريقة يصل إلى الأربعين متجراً معاً.', 'What differs between shops is the place, and the way is the same. A repair of the way gets to all forty shops at once.')),
    Q(B('محدد السعر وجد عنصرين. ما الأسلم؟', 'The selector of the price found two elements. What is safest?'), [B('لم يُقرأ، والسبب: اثنان', 'Not read, and the reason: two'), B('الأول، فهو الأعلى في الصفحة', 'The first, as it is higher on the page'), B('الأصغر، فالخصم أصغر دائماً', 'The smaller, as a discount is smaller'), B('المتوسط بين الاثنين', 'The average of the two')], B('الأول قد يكون السعر القديم، والأصغر قد يكون سعر التوصيل. سعر غائب تراه في النسبة، وسعر خاطئ لا يراه أحد.', 'The first may be the old price, and the smaller one that of the delivery. A missing price shows in the rate, and nobody sees a wrong one.')),
    Q(B('تقرأ التوفر هكذا: «لا توجد كلمة Not available، إذن متوفر». غيّر الموقع شكله. ماذا يصير؟', 'You read the stock like this: “there is no ‘Not available’, so it is in stock”. The site gets a new look. What happens?'), [B('كل شيء متوفر، بلا أي خطأ', 'All is in stock, and no error'), B('كل شيء نفد، مع إنذار واضح', 'All is sold out, with a clear alarm'), B('يرفع Python خطأً في كل صفحة', 'Python raises an error on each page'), B('لا شيء، فالكلمة لا تتغير', 'Nothing, as that word never changes')], B('الغياب له سببان: متوفر، أو لسنا في الصفحة التي نعرفها. اشترط وجود شيء آخر معه.', 'There are two reasons for nothing being there: it is in stock, or this is not the page that we know. Ask for something else to be there, too.')),
    Q(B('التقييم يُقرأ من 38% من الصفحات. هل هذا إنذار؟', 'The rating is read from 38% of the pages. Is that an alarm?'), [B('يتوقف على المعتاد', 'It depends on what is usual'), B('نعم، كل ما تحت 90% إنذار', 'Yes, all below 90% is an alarm'), B('لا، فالتقييم لا يهم أحداً', 'No, as nobody cares about ratings'), B('نعم، والسعر خاطئ أيضاً', 'Yes, and the price is wrong, too')], B('إن كان المعتاد 40% فالمنتجات الباقية بلا تقييم أصلاً. وإن كان 95% فقد تغيّر شيء.', 'If 40% is usual, the other products have no rating at all. If it was 95%, something has changed.')),
    Q(B('كل الحقول 100%، ونصف الأسعار 25.00 بالضبط. ما الأقرب؟', 'All of the fields are at 100%, and half of the prices are exactly 25.00. What is most likely?'), [B('المحدد يقرأ شيئاً آخر', 'The selector reads something else'), B('المتجر وحّد أسعاره الليلة', 'The shop has made all prices equal'), B('القراءة سليمة، فالنسبة 100%', 'All is well, as the rate is 100%'), B('الدلو أبطأ مما يجب', 'The bucket is slower than it should be')], B('النسبة تقول إن شيئاً قُرئ، لا إنه السعر. ربما هو سعر التوصيل. افتح ثلاث صفحات وانظر.', 'The rate says that something was read, and not that it is the price. It may be that of the delivery. Open three pages and look.')),
    Q(B('الموقع غيّر شكله الليلة. ما الذي يجعل الإصلاح صباحاً بلا طلبات؟', 'A site got a new look tonight. What lets you repair it in the morning without requests?'), [B('الصفحات المحفوظة كما وصلت', 'The pages, saved as they came'), B('جدول أسعار أمس كله', 'The whole table with the prices of yesterday'), B('البصمات (`ETag`) المحفوظة', 'The fingerprints (`ETag`) that were saved'), B('نسخة أقدم من `shops.toml`', 'An older version of `shops.toml`')], B('فيها أسعار هذه الليلة، ولا أحد غيرك يستطيع أن يعطيك إياها غداً. والبصمة تقول هل تغيّرت الصفحة، لا ما فيها.', 'The prices of this night are in them, and nobody else can give them to you tomorrow. A fingerprint tells whether a page has changed, and not what is on it.')),
    T(B('200 صفحة منتج، قُرئ السعر من 174. ما نسبة القراءة؟ اكتبها رقماً بلا علامة %.', 'There are 200 pages of products, and the price was read from 174. What is the parse rate? Write the number without the % sign.'), ['87', '87%'], B('174 ÷ 200. مع معتاد 97% هذا نزول بعشر نقاط: انظر في أسباب الـ26.', '174 ÷ 200. If 97% is usual, it has fallen by ten points: look at the reasons of the other 26.'), null, 'print(round(174 / 200 * 100))'),
    T(B('ما قيمة `@type` التي تبحث عنها في JSON-LD لصفحة منتج؟ كلمة واحدة.', 'Which value of `@type` do you look for in the JSON-LD on the page of a product? One word.'), ['Product', '"Product"'], B('ومعها غالباً `BreadcrumbList` و`Organization`، وهي ليست ما تريد.', 'There is often a `BreadcrumbList` and an `Organization` as well, and these are not what you want.')),
    O(B('رتّب ما تفعله بعد إنذار «palm: السعر 0%».', 'Put in order what you do after the alarm “palm: the price is at 0%”.'), [B('أفتح صفحة واحدة من الحجر', 'Open one page out of the quarantine'), B('أجد مكان السعر الجديد', 'Find the new place of the price'), B('أغيّر سطراً في `shops.toml`', 'Change a line in `shops.toml`'), B('أشغّل `reread.py` على الملفات', 'Run `reread.py` on the files'), B('أقارن عشرة أسعار بعيني', 'Compare ten prices with my own eyes'), B('أكتب الأسعار في الجدول', 'Write the prices into the table')], B('المقارنة بالعين قبل الكتابة: الوصف الجديد كتبته الآن على عجل، وقد يقرأ السعر المشطوب.', 'Your own eyes come before the writing: you have written the new description in a hurry, and it may read the price that is crossed out.'))
  ]
};
