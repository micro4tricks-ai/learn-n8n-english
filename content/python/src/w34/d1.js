// Python week 34, day 1 — before a large crawl: what it costs, which rules of robots.txt are for you, who you are, what you take, and better doors than the pages.
// Checked 2026-12-31 with Python 3.14.10 and requests 2.34.2 against shops.py. The same robots.txt gives other answers in 3.14.2 (first rule that fits) and 3.14.10 (longest rule, as in RFC 9309).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('آلاف الصفحات: كم تكلّف، وهل يحق لي؟', 'Thousands of pages: what do they cost, and may I?'),
  goal: B('تحسب وقت الزحف وحجمه قبل أول طلب، وتعرف أي قواعد `robots.txt` تخصك، وتعرّف بنفسك، وتأخذ الحقائق وتترك بيانات الناس، وتبحث عن باب أقصر من الصفحات.',
    'You work out the time and the size of a crawl before the first request, know which rules of `robots.txt` are for you, say who you are, take facts and leave the data of people, and look for a shorter way in than the pages.'),
  learn: [
    L(B('احسب قبل أن تبدأ', 'Work it out before you begin'),
      B('في الأسبوع 16 جمعت عشرات الصفحات من متجر واحد. هذا الأسبوع: آلاف، من متاجر كثيرة، كل يوم. وأول أداة ليست كوداً، بل ضرب وقسمة:\n\n- **الوقت** = الصفحات × الانتظار بين صفحتين.\n- **الحجم** = الصفحات × حجم الصفحة. وهذا يدفعه الموقع أيضاً.\n\nانظر إلى المثال: 40,000 صفحة بثانية بينها هي 11 ساعة. لا يصلح هذا كل ليلة، ولن يصلحه جهاز أسرع، لأن الانتظار ليس بطئاً في جهازك، بل هو الأدب.\n\nفالحل أن تطلب أقل. إن كان 3% من الصفحات يتغير كل يوم، وعرفت أيها، فالعمل 20 دقيقة. هذا هو موضوع الأسبوع كله: **كيف تصل إلى ما تغيّر، ولا تطلب الباقي.**\n\nومعك هذا الأسبوع `shops.py` (في الكود الجاهز): ثلاثة متاجر على جهازك، لكل منها قواعده وفخاخه. وكل متجر يعدّ زواره في `/_state`: من أسرع، ومن دخل حيث لا يحق له.',
        'In week 16 you collected dozens of pages from one shop. This week it is thousands, from many shops, each day. The first tool is not code. It is a multiplication:\n\n- **Time** = the pages × the wait between two of them.\n- **Size** = the pages × the size of a page. The site pays for that, too.\n\nLook at the example: 40,000 pages with a second between them are 11 hours. That will not do for each night, and no faster computer repairs it, as the wait is not your computer being slow. It is good manners.\n\nSo the answer is to ask for less. If 3% of the pages change in a day, and you know which, it is the work of 20 minutes. That is what this whole week is about: **how to get to what has changed, and leave the rest alone.**\n\nFor this week you have `shops.py` (in the ready code): three shops on your own computer, each with its own rules and traps. Each shop counts its visitors at `/_state`: who was too fast, and who went where they may not go.'),
      `# Before the first request: what will it cost us, and what will it cost them?
SITES = {"dune": (90, 1.2, 0.1), "a market": (40_000, 80, 1.0), "a big one": (2_000_000, 120, 1.0)}      # pages, KB for a page, seconds between two pages

for name, (pages, size, wait) in SITES.items():
    hours, gigabytes = pages * wait / 3600, pages * size / 1_000_000
    print(f"{name:10} {pages:>9,} pages  {hours:8.1f} hours  {gigabytes:7.2f} GB")

pages, wait = 40_000, 1.0
print("each night, if a night has 8 hours:", int(8 * 3600 / wait), "pages, so all of them take", int(-(-pages * wait // (8 * 3600))), "nights")
print("only what has changed (3% a day):", int(pages * 0.03 * wait / 60), "minutes")`,
      B('بدأ فريق زحفاً على مليون صفحة، «وسنرى متى ينتهي». بعد أسبوع كان عند 12%، والأسعار التي في أوله صارت قديمة. حساب من سطر واحد كان سيقول لهم كم أسبوعاً تحتاج كل دورة.', 'A team began to crawl a million pages, “and we will see when it is done”. After a week it was at 12%, and the first of the prices were already old. One line of arithmetic would have told them how many weeks each round takes.'), { run: 1 }),
    L(B('أي قسم لي؟ وأي قاعدة؟', 'Which part is for me, and which rule?'),
      B('قرأت `robots.txt` في الأسبوع 16. ومع مواقع كثيرة تظهر فيه ثلاثة أشياء تخدع:\n\n**1. القسم.** إن وُجد قسم باسم برنامجك فهو وحده لك، ولا يُضاف إليه شيء من قسم `*`. انظر إلى المثال: `Crawl-delay: 2` مكتوبة للجميع، وليست في قسم `PriceBot`. القانون يقول: لا انتظار مطلوب منك. والأدب يقول: خذ الأبطأ منهما.\n\n**2. القاعدة.** قد يناسب المسار قاعدتين: `Disallow: /private/` و`Allow: /private/press`. المعيار الرسمي (RFC 9309) يقول: **الأطول تفوز**. لكن نسخ Python القديمة تأخذ الأولى في الملف، ولا تفهم النجمة (`/*?sort=`). جرّبنا: 3.14.2 قديمة في هذا، و3.14.10 تتبع المعيار. فاعرف نسختك، واقرأ الملف بعينك مرة.\n\n**3. حين لا يصل الملف.** غير موجود (404): كل شيء مسموح. الخادم معطل (500 أو لا جواب): **لا شيء مسموح**، وتعود لاحقاً. أنت لا تعرف القواعد، فلا تدخل.\n\nوأكثر من ذلك في `door.py` في الكود الجاهز: يطرق الباب مرة، ويقول ما المسموح، وكم الانتظار، وكم صفحة في خريطة الموقع.',
        'You read a `robots.txt` in week 16. With many sites, there are three things in it that mislead:\n\n**1. The part.** If there is a part with the name of your program, it alone is for you, and nothing of the part for `*` is added to it. Look at the example: the `Crawl-delay: 2` is written for everybody, and is not in the part of `PriceBot`. The letter of the rule says that you need not wait. Good manners say: take the slower of the two.\n\n**2. The rule.** A path may fit two rules: `Disallow: /private/` and `Allow: /private/press`. The official standard (RFC 9309) says that **the longest one wins**. But older versions of Python take the first one in the file, and do not understand a star (`/*?sort=`). We tried it: 3.14.2 is old in this way, and 3.14.10 follows the standard. So know your version, and read the file once with your own eyes.\n\n**3. When the file does not come.** It is not there (404): everything is allowed. The server is broken (500, or no answer): **nothing is allowed**, and you come back later. You do not know the rules, so you do not go in.\n\nThe `door.py` in the ready code does all of this: it knocks once, and says what is allowed, how long to wait, and how many pages are in the sitemap.'),
      `from urllib.robotparser import RobotFileParser

TEXT = """User-agent: *
Disallow: /account/
Crawl-delay: 2

User-agent: PriceBot
Disallow: /account/
Disallow: /reviews/

Sitemap: https://palm.example/sitemap.xml
"""
rules = RobotFileParser()
rules.parse(TEXT.splitlines())

for path in ["/item/7", "/account/orders", "/reviews/7"]:
    print(f"{path:16} PriceBot: {rules.can_fetch('PriceBot', path)!s:6} others: {rules.can_fetch('OtherBot', path)}")
print("wait for PriceBot:", rules.crawl_delay("PriceBot"), "| for others:", rules.crawl_delay("OtherBot"))
print("sitemap:", rules.site_maps())`,
      B('كتب الموقع قسماً لبرنامجنا باسمه، ليسمح له بصفحة إضافية. فصار كل ما منعه قسم `*` مسموحاً له، ومنه سلة الشراء، وامتلأت سلات الموقع بمنتجات لا يشتريها أحد. اقرأ القسم كما كُتب، ثم اسأل: هل هذا ما قصدوه؟', 'A site wrote a part with the name of our program, to allow it one more page. So all that the part for `*` had closed was open to it, the shopping cart included, and the site was full of carts that nobody paid for. Read the part as it is written, and then ask: is this what they meant?'), { run: 1 }),
    L(B('من أنت؟', 'Who are you?'),
      B('صاحب الموقع يفتح سجله صباحاً ويرى 8,000 طلب من `python-requests/2.34.2`. لا يعرف من هذا، ولا ماذا يريد، ولا كيف يكلمه. فماذا يفعل؟ يمنعه.\n\nولو رأى `PriceBot/1.0 (+https://shop.example/bot)` لفتح الصفحة، وقرأ: من نحن، وماذا نقرأ ولماذا، وكم مرة، **وكيف توقفنا**، وبريداً. كثيرون سيتركونك، وبعضهم سيكتب: «خذوا ملفاً بدلاً من ذلك».\n\nقواعد الاسم:\n\n- اسم واحد في كل مكان: في `User-Agent`، وهو نفسه الذي تسأل به `can_fetch`.\n- عنوان صفحة، لا بريد شخص. الشخص يترك العمل، والصفحة تبقى.\n- ضعه في الجلسة (`session.headers`) مرة واحدة، فلا يخرج طلب بلا اسم.\n- **لا تتنكر في هيئة متصفح.** انظر إلى المثال: المتجر لا يعرف الفرق، وهذه هي المشكلة. حين يُكتشف ذلك لا يبقى لك ما تقوله.\n\nوإن طلب منك صاحب موقع أن تتوقف، فتوقف في اليوم نفسه، ثم تناقشا.',
        'In the morning the owner of a site opens the log, and there are 8,000 requests from `python-requests/2.34.2`. They do not know who that is, what it wants, or how to talk to it. What do they do? They block it.\n\nHad they seen `PriceBot/1.0 (+https://shop.example/bot)`, they would have opened that page and read who we are, what we read and why, how often, **how to stop us**, and an address to write to. Many will let you be, and some will write: “take a file instead”.\n\nThe rules for the name:\n\n- One name everywhere: in the `User-Agent`, and the same one when you ask `can_fetch`.\n- The address of a page, and not the email of a person. A person leaves the company, and a page stays.\n- Put it into the session (`session.headers`) once, and no request goes out without a name.\n- **Do not dress up as a browser.** Look at the example: the shop cannot tell the difference, and that is the problem. When it is found out, you have nothing left to say.\n\nIf the owner of a site asks you to stop, stop on the same day, and talk about it afterwards.'),
      `# shops.py is running in another window
import requests

HOME = "http://127.0.0.1:8401"
visitors = {
    "no name at all": {},
    "dressed as a browser": {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0"},
    "says who it is": {"User-Agent": "PriceBot/1.0 (+https://shop.example/bot)"},
}
for who, headers in visitors.items():
    answer = requests.get(f"{HOME}/about", headers=headers, timeout=10)
    print(f"{who:22} the shop reads: {answer.request.headers['User-Agent']}")

print("without a name:", requests.get(f"{HOME}/_state", timeout=10).json()["counts"]["without a name"])`,
      B('كان في الاسم بريد مبرمج ترك الشركة. كتب له صاحب متجر ثلاث مرات: «أنتم تبطئون موقعنا». لم يقرأ أحد. في الرابعة وصلت رسالة من محامٍ إلى المدير.', 'The name had the email of a programmer who had left the company. The owner of a shop wrote to it three times: “you are slowing us down”. Nobody read that. The fourth letter came from a lawyer, and went to the director.'), { show: 1 }),
    L(B('ماذا تأخذ من الصفحة؟', 'What do you take from a page?'),
      B('«احفظ كل شيء، وسنرى لاحقاً ما نحتاج» يبدو حذراً، وهو العكس. في الصفحة ثلاثة أنواع:\n\n1. **حقائق:** الاسم، والسعر، والتوفر. هذه ما جئت من أجله.\n2. **عمل شخص آخر:** الوصف، والصور، والمقالات. لها حقوق (copyright). تستطيع أن تقرأها، لا أن تنشرها عندك.\n3. **بيانات أشخاص:** اسم كاتب التقييم، وهاتفه. في السعودية نظام يحميها، وكونها ظاهرة على الصفحة لا يجعلها لك.\n\nوالطريقة الآمنة: قائمة قصيرة بما **تحفظه**، لا قائمة بما تحذفه. ما ليس فيها لا يُحفظ، حتى لو أضاف الموقع غداً حقلاً جديداً اسمه `buyer_phone`.\n\nوانظر إلى آخر سطر في المثال: حذفنا الهاتف والبريد من نص التقييم بنمط بحث، وبقي الاسم في آخره. البحث يجد ما له شكل، والأسماء لا شكل لها. لذلك أفضل حماية لبيانات الناس ألا تحفظها.\n\nوإن كنت تحتاج إلى الصفحة الأصلية لتصلح القارئ لاحقاً (بعد غد)، فاحفظها أياماً لا سنوات، واكتب متى تُمسح.',
        '“Save everything, and we will see later what we need” sounds careful, and is the opposite. There are three kinds of things on a page:\n\n1. **Facts:** the name, the price, whether it is in stock. That is what you came for.\n2. **The work of somebody else:** descriptions, pictures, articles. There is a right on them (copyright). You may read them, and not publish them yourself.\n3. **The data of people:** who wrote a review, and their phone number. In Saudi Arabia there is a law that protects it, and it is not yours because it can be seen on a page.\n\nThe safe way is a short list of what you **save**, and not a list of what you delete. What is not on it is not saved, even if the site gets a new field called `buyer_phone` tomorrow.\n\nLook at the last line of the example: we removed the phone and the email from a review with a pattern, and the name at its end is still there. A search finds what has a form, and names have none. So the best protection for the data of people is not to save it.\n\nIf you need the original page to repair your reader later (on day 4), keep it for days and not for years, and write down when it is wiped.'),
      `import re

page = {
    "name": "Honey Asir 1 kg", "price": "84.50", "stock": "In stock",
    "description": "Our beekeeper has written four paragraphs about this honey, and they are good to read. " * 4,
    "photo": "https://palm.example/img/77.jpg",
    "review": "Very good! Call me on 0551234567 or write to noura@mail.example. Noura",
    "seller": "Noura A.",
}
FACTS = {"name", "price", "stock"}                                 # this list is short on purpose: what is not in it is not saved
PEOPLE = re.compile(r"\\b05\\d{8}\\b|[\\w.+-]+@[\\w-]+\\.[\\w.]+")

record = {field: page[field] for field in page if field in FACTS}
print("saved:   ", record)
print("not saved:", sorted(page.keys() - FACTS))
print("and if you really need the text of the reviews:", PEOPLE.sub("[removed]", page["review"]))`,
      B('جمع برنامج صفحات متجر كاملة «للاحتياط». بعد سنة طلب عميل للمتجر حذف بياناته، ووجد اسمه وهاتفه عند شركة لم يسمع بها. لم يستعمل أحد تلك التقييمات مرة واحدة.', 'A program saved the whole pages of a shop, “to be safe”. A year later a customer of the shop asked for their data to be deleted, and found their name and phone at a company that they had never heard of. Nobody had used those reviews even once.'), { run: 1 }),
    L(B('باب أقصر من الصفحات', 'A shorter way than the pages'),
      B('قبل أن تزور ألف صفحة لتعرف ما في الموقع، ابحث عن القائمة التي كتبها الموقع بنفسه. بالترتيب:\n\n1. **API أو ملف** يُطلب بمفتاح أو بالبريد. فيه وعد: سيخبرونك قبل أن يتغير.\n2. **خريطة الموقع** (`sitemap.xml`). عنوانها في `robots.txt`. فيها كل الصفحات، وأحياناً تاريخ آخر تغيير (`lastmod`)، فتعرف ما تطلبه وما تتركه.\n3. **خلاصة** (RSS أو feed): آخر ما أُضيف.\n4. **قوائم الموقع**: عشرون منتجاً في صفحة، وفيها السعر غالباً. خمسون صفحة قائمة بدل ألف صفحة منتج.\n5. **صفحة كل منتج**، حين لا يوجد غيرها.\n\nانظر إلى المثال: المنتجات نفسها بطلب واحد بدل خمسة. وفي متجر فيه 40,000 منتج يصير الفرق ألفي طلب.\n\n**ولا تصدّق الخريطة وحدها:** قد تكون قديمة، أو ناقصة، أو يكون `lastmod` فيها تاريخ اليوم لكل الصفحات. قارنها بالقوائم مرة في الأسبوع.\n\nوباب ليس باباً: **صفحات نتائج البحث**، في Google أو غيرها. شروطها تمنع البرامج، ولأصحاب المواقع أداة رسمية مجانية لترتيبهم (Search Console).',
        'Before you visit a thousand pages to learn what a site has, look for the list that the site has written itself. In this order:\n\n1. **An API or a file**, which you get with a key or by asking. There is a promise in it: they will tell you before it changes.\n2. **The sitemap** (`sitemap.xml`). Its address is in `robots.txt`. It has all of the pages, and sometimes the date of the last change (`lastmod`), so you know what to ask for and what to leave alone.\n3. **A feed** (RSS): what was added last.\n4. **The lists of the site**: twenty products on a page, often with their prices. Fifty pages of lists in place of a thousand pages of products.\n5. **The page of each product**, when there is nothing else.\n\nLook at the example: the same products with one request in place of five. In a shop with 40,000 products the difference is two thousand requests.\n\n**Do not trust the sitemap alone:** it may be old, or not complete, or have the date of today as the `lastmod` of every page. Compare it with the lists once a week.\n\nThere is a door that is none: **the results of a search engine**, Google or any other. Their terms do not allow programs, and the owner of a site gets the official numbers for free in Search Console.'),
      `# shops.py is running in another window
import re
import time

import requests

HOME, session = "http://127.0.0.1:8401", requests.Session()
session.headers["User-Agent"] = "PriceBot/1.0 (+https://shop.example/bot)"


def by_lists() -> tuple[int, set[str]]:
    """Follows “Next” from list to list."""
    found, page, requests_made = set(), "/products?page=1", 0
    while page:
        text = session.get(HOME + page, timeout=10).text
        requests_made += 1
        found |= {f"{HOME}{path}" for path in re.findall(r'href="(/product/\\d+)', text)}
        after = re.search(r'rel="next" href="(.*?)"', text)
        page = after[1] if after else None
        time.sleep(0.2)
    return requests_made, found


def by_sitemap() -> tuple[int, set[str]]:
    return 1, set(re.findall(r"<loc>(.*?)</loc>", session.get(f"{HOME}/sitemap.xml", timeout=10).text))


for way in (by_lists, by_sitemap):
    count, found = way()
    print(f"{way.__name__:11} {count} requests, {len(found)} products")
print("the same products:", by_lists()[1] == by_sitemap()[1])`,
      B('زحف برنامج على 6,000 صفحة منتج كل ليلة ليقرأ السعر. وكان السعر نفسه في صفحات القوائم: 300 صفحة. لم ينظر أحد، لأن البرنامج الأول «كان يعمل».', 'A program went through 6,000 pages of products each night, to read the price. The same price was in the lists, on 300 pages. Nobody had looked, as the first program “worked”.'), { show: 1 })
  ],
  practice: [
    P('في المثال الأول ضع أرقام موقع تعرفه: كم منتجاً فيه تقريباً؟', 'In the first example, put in the numbers of a site that you know: about how many products has it got?', 'اعرف الحجم من F12، تبويب Network: مجموع ما ينزل لصفحة واحدة بلا صور. ثم اقرأ عدد الساعات، واسأل: هل هذا معقول كل ليلة؟', 'You get the size from F12, in the tab Network: what comes down for a single page, without the pictures. Then read the hours, and ask: does that make sense for each night?'),
    P('شغّل `shops.py` في نافذة، ثم `door.py` على المتاجر الثلاثة وعلى `http://127.0.0.1:8499`.', 'Run `shops.py` in one window, and then `door.py` with the three shops and with `http://127.0.0.1:8499`.', 'المتجر الثالث ينتظر ثانية كما يطلب. والعنوان الأخير لا يوجد عليه أحد، فكل شيء فيه «no»: لا نعرف القواعد، فلا ندخل.', 'The third shop has a wait of a second, as it asks for. At the last address nobody is at home, and so everything is “no”: we do not know the rules, and do not go in.'),
    P('في المثال الثاني غيّر `PriceBot` في السؤال إلى `pricebot/2.0`.', 'In the second example, change the `PriceBot` in the question to `pricebot/2.0`.', 'لا شيء يتغير: الحروف الكبيرة والصغيرة سواء، وما بعد `/` لا يُحسب. القسم للاسم، لا للنسخة.', 'Nothing changes: capital and small letters are the same here, and what comes after the `/` does not count. A part is for a name, and not for a version.'),
    P('اسأل Python عن `/private/press` بقواعد `coral`، ثم اكتب سطر `Allow` قبل `Disallow` واسأل ثانية.', 'Ask Python about `/private/press` with the rules of `coral`. Then write the `Allow` line before the `Disallow`, and ask again.', 'إن تغيّر الجواب فنسختك تأخذ القاعدة الأولى. وإن بقي `True` في الحالتين فهي تتبع المعيار. اعرف هذا قبل أن تعتمد عليها.', 'If the answer changes, your version takes the first rule. If it is `True` both times, it follows the standard. Know this before you rely on it.'),
    P('في المثال الرابع أضف إلى `page` حقلاً اسمه `buyer_phone`، ولا تغيّر شيئاً آخر.', 'In the fourth example, add a field called `buyer_phone` to the `page`, and change nothing else.', 'يظهر في سطر «not saved» وحده. لو كانت القائمة قائمة ممنوعات لحُفظ الهاتف من أول ليلة، ولم يلاحظ أحد.', 'It shows up only in the line “not saved”. With a list of what is forbidden, the phone would have been saved from the first night on, and nobody would have noticed.'),
    P('افتح `/robots.txt` لثلاثة متاجر سعودية، وابحث عن سطر `Sitemap`.', 'Open the `/robots.txt` of three Saudi shops, and look for a line with `Sitemap`.', 'افتح الخريطة في المتصفح. كثيراً ما تكون فهرساً لخرائط أخرى: للمنتجات، وللأقسام. وانظر هل فيها `lastmod`، وهل التواريخ مختلفة.', 'Open the sitemap in the browser. It is often a list of other sitemaps: one for products, one for categories. See whether there is a `lastmod`, and whether the dates differ.')
  ],
  drills: [
    D(B('اكتب `nights(pages, wait, hours)`: كم ليلة يحتاج زحف `pages` صفحة، وبين كل طلبين `wait` ثانية، والليلة `hours` ساعة؟ ليلة بدأت تُحسب كاملة. أعد عدداً صحيحاً. وبلا صفحات: 0.', 'Write `nights(pages, wait, hours)`: how many nights does it take to crawl `pages` pages, with `wait` seconds for each, if a night has `hours` hours? A night that has begun counts as a whole one. Return a whole number. With no pages: 0.'),
      `def nights(pages, wait, hours):
    return pages * wait / 3600 / hours`,
      { test: `assert nights(28800, 1, 8) == 1 and isinstance(nights(28800, 1, 8), int)
assert nights(28801, 1, 8) == 2, "one page too many is one more night"
assert nights(40000, 1.0, 8) == 2 and nights(40000, 0.5, 8) == 1
assert nights(0, 1, 8) == 0
assert nights(2_000_000, 1, 8) == 70` },
      [B('كم صفحة في الليلة؟ `hours * 3600 / wait`', 'How many pages fit in a night? `hours * 3600 / wait`'), B('`math.ceil` يقرّب إلى أعلى، ويعيد عدداً صحيحاً.', '`math.ceil` rounds up, and returns a whole number.')],
      `from math import ceil

def nights(pages, wait, hours):
    return ceil(pages * wait / (hours * 3600))`),
    D(B('اكتب `wait_for(delays, name, usual)`: ‏`delays` قاموس من اسم القسم في `robots.txt` إلى `Crawl-delay` (أو `None`)، ومفاتيحه بحروف صغيرة، وفيه ربما `"*"`. خذ الأبطأ من ثلاثة: انتظارك المعتاد `usual`، وقسم اسمك إن وُجد، وقسم `"*"` إن وُجد. و`name` قد يأتي هكذا: `PriceBot/1.0`.', 'Write `wait_for(delays, name, usual)`: `delays` is a dictionary from the name of a part in `robots.txt` to its `Crawl-delay` (or `None`). Its keys are in small letters, and there may be a `"*"`. Take the slowest of three: your `usual` wait, the part with your name if there is one, and the part `"*"` if there is one. The `name` may come like this: `PriceBot/1.0`.'),
      `def wait_for(delays, name, usual):
    return delays[name]`,
      { test: `assert wait_for({"*": 2, "pricebot": None}, "PriceBot/1.0", 0.2) == 2, "good manners: the slower of the two"
assert wait_for({"*": 1, "pricebot": 5}, "PriceBot/1.0", 0.2) == 5
assert wait_for({"*": 0.1}, "PriceBot", 0.5) == 0.5
assert wait_for({}, "PriceBot/2.3 (+https://shop.example/bot)", 0.3) == 0.3
assert wait_for({"otherbot": 60}, "PriceBot", 1) == 1, "that is for somebody else"` },
      [B('`name.split("/")[0].lower()`', '`name.split("/")[0].lower()`'), B('`delays.get(key) or 0` يحوّل `None` والغائب إلى صفر، ثم `max`.', '`delays.get(key) or 0` makes a zero of a `None` and of what is not there, and then take the `max`.')],
      `def wait_for(delays, name, usual):
    key = name.split("/")[0].strip().lower()
    return max(usual, delays.get(key) or 0, delays.get("*") or 0)`),
    D(B('اكتب `allowed(rules, path)` كما يقول المعيار: ‏`rules` قائمة `("allow" أو "disallow", بداية مسار)` بأي ترتيب. **أطول** قاعدة يبدأ بها المسار تفوز، وعند التساوي تفوز `allow`. ولا قاعدة تناسب: مسموح. وقاعدة مسارها فارغ لا تعني شيئاً.', 'Write `allowed(rules, path)` as the standard says: `rules` is a list of `("allow" or "disallow", beginning of a path)` in any order. The **longest** rule that the path begins with wins, and if two are equally long, `allow` wins. If no rule fits, it is allowed. A rule with an empty path means nothing.'),
      `def allowed(rules, path):
    for kind, start in rules:
        if path.startswith(start):
            return kind == "allow"
    return True`,
      { test: `rules = [("disallow", "/private/"), ("allow", "/private/press"), ("disallow", "/cart")]
assert allowed(rules, "/private/press/2027") is True, "the longest wins, and not the first"
assert allowed(rules[::-1], "/private/press") is True and allowed(rules, "/private/plans") is False
assert allowed(rules, "/products") is True and allowed([], "/") is True
assert allowed([("disallow", "/a"), ("allow", "/a")], "/a/1") is True, "equally long: allow"
assert allowed([("disallow", "")], "/a") is True, "an empty path closes nothing"
assert allowed([("disallow", "/")], "/a") is False` },
      [B('اجمع القواعد التي تناسب، ثم `max` بمفتاح.', 'Gather the rules that fit, and then take a `max` with a key.'), B('المفتاح: `(len(start), kind == "allow")`', 'The key: `(len(start), kind == "allow")`')],
      `def allowed(rules, path):
    fits = [(len(start), kind == "allow") for kind, start in rules if start and path.startswith(start)]
    return max(fits)[1] if fits else True`),
    D(B('اكتب `facts(page, keep)`: ‏`page` قاموس ما في الصفحة، و`keep` قاموس من اسم الحقل إلى أقصى طول. أعد الحقول المذكورة في `keep` **والموجودة** في الصفحة فقط، بترتيب `keep`. وقيمة نصية أطول من حدها ليست حقيقة قصيرة: اتركها. وارفع `ValueError` إن كان في نص محفوظ رقم جوال: `05` وبعدها 8 أرقام.', 'Write `facts(page, keep)`: `page` is a dictionary of what is on the page, and `keep` goes from the name of a field to its greatest length. Return only the fields that are in `keep` **and** on the page, in the order of `keep`. A text that is longer than its limit is no short fact: leave it out. Raise a `ValueError` if a text that would be saved has a mobile number in it: `05` and then 8 digits.'),
      `def facts(page, keep):
    return {name: page[name] for name in page}`,
      { test: `page = {"stock": True, "name": "Honey", "buyer_phone": "0551234567", "about": "long " * 50, "price": 84.5}
got = facts(page, {"name": 60, "price": 10, "stock": 5, "about": 80, "colour": 20})
assert got == {"name": "Honey", "price": 84.5, "stock": True} and list(got) == ["name", "price", "stock"], got
assert facts({"name": "x" * 60}, {"name": 60}) == {"name": "x" * 60}
try:
    facts({"name": "Honey, call 0551234567"}, {"name": 60})
except ValueError:
    pass
else:
    raise AssertionError("a phone number was saved")
assert facts({"name": "code 1055123456789"}, {"name": 60}), "that is no phone number"` },
      [B('`re.search(r"\\b05\\d{8}\\b", text)`', '`re.search(r"\\b05\\d{8}\\b", text)`'), B('الطول والهاتف يخصان النصوص فقط: `isinstance(value, str)`.', 'The length and the phone are only about texts: `isinstance(value, str)`.')],
      `import re

def facts(page, keep):
    found = {}
    for name, longest in keep.items():
        if name not in page:
            continue
        value = page[name]
        if isinstance(value, str):
            if len(value) > longest:
                continue
            if re.search(r"\\b05\\d{8}\\b", value):
                raise ValueError(f"there is a phone number in {name}")
        found[name] = value
    return found`),
    D(B('اكتب `compare(sitemap, lists)`: قائمتا عناوين، وقد يتكرر العنوان. أعد قاموساً: `both` كم عنواناً في الاثنتين، و`only_sitemap` و`only_lists` قائمتان مرتبتان، و`trust` تكون `True` إن كان في الخريطة 95% على الأقل من عناوين القوائم. والقوائم الفارغة لا تثبت شيئاً: `trust` تكون `False`.', 'Write `compare(sitemap, lists)`: two lists of addresses, and an address may be there more than once. Return a dictionary: `both` is how many addresses are in both, `only_sitemap` and `only_lists` are sorted lists, and `trust` is `True` if the sitemap has at least 95% of the addresses of the lists. Empty lists prove nothing: then `trust` is `False`.'),
      `def compare(sitemap, lists):
    return {"both": len(sitemap), "only_sitemap": [], "only_lists": [], "trust": True}`,
      { test: `got = compare(["/3", "/1", "/2", "/1"], ["/2", "/4", "/2", "/1"])
assert got == {"both": 2, "only_sitemap": ["/3"], "only_lists": ["/4"], "trust": False}, got
pages = [f"/{n}" for n in range(100)]
assert compare(pages[:95], pages)["trust"] is True and compare(pages[:94], pages)["trust"] is False
assert compare(pages, [])["trust"] is False, "no lists, no proof"
assert compare([], ["/1"]) == {"both": 0, "only_sitemap": [], "only_lists": ["/1"], "trust": False}` },
      [B('حوّلهما إلى `set` أولاً، ثم `&` و`-`.', 'Make a `set` of each first, and then use `&` and `-`.')],
      `def compare(sitemap, lists):
    a, b = set(sitemap), set(lists)
    return {"both": len(a & b), "only_sitemap": sorted(a - b), "only_lists": sorted(b - a), "trust": bool(b) and len(a & b) >= 0.95 * len(b)}`)
  ],
  code: [
    C(B('`shops.py`: ثلاثة متاجر للتدريب، على جهازك', '`shops.py`: three practice shops on your own computer'), `"""shops.py: three small shops on your own computer, to practise crawling on. Nobody is troubled if you make a mistake here.
python shops.py                 dune: http://127.0.0.1:8401     palm: http://127.0.0.1:8402     coral: http://127.0.0.1:8403
Options:  --day 3  the prices of the third day     --new-look  palm has a new design     --tired dune  this shop only answers with a 503
          --port 8401  the first of the three ports
Each shop counts its visitors: look at /_state. Whoever comes too fast gets a 429, and whoever goes where robots.txt says no is written down."""
import argparse
import json
import random
import time
from collections import Counter, deque
from hashlib import sha256
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Lock, Thread
from urllib.parse import parse_qs, urlsplit

parser = argparse.ArgumentParser()
parser.add_argument("--day", type=int, default=1)
parser.add_argument("--new-look", action="store_true")
parser.add_argument("--tired", default="")
parser.add_argument("--port", type=int, default=8401)
OPTIONS = parser.parse_args()

NAMES = ["Rice", "Dates", "Coffee", "Honey", "Tea", "Olive oil", "Lentils", "Sugar", "Flour", "Saffron"]
KINDS = ["Najd", "Hejaz", "Gulf", "Asir", "Tihama", "Qassim"]
ROBOTS = {
    "dune": "User-agent: *\\nDisallow: /cart\\nDisallow: /search\\n\\nSitemap: {home}/sitemap.xml\\n",
    "palm": "User-agent: *\\nDisallow: /account/\\nDisallow: /*?sort=\\n\\nUser-agent: BadBot\\nDisallow: /\\n",
    "coral": "User-agent: *\\nCrawl-delay: 1\\nDisallow: /private/\\nAllow: /private/press\\n",
}


class Shop:
    def __init__(self, name: str, port: int, size: int, most: int) -> None:
        self.name, self.home, self.most = name, f"http://127.0.0.1:{port}", most            # most: requests in a second
        self.size, self.lock, self.times, self.counts, self.paths = size, Lock(), deque(), Counter(), Counter()

    def product(self, n: int) -> dict | None:
        """Product n on this day. A price moves on some days, and a few products come and go."""
        chance = random.Random(f"{self.name} {n}")
        first, last = (chance.choice([1, 1, 1, 1, 1, 1, 1, 1, 3]), chance.choice([99, 99, 99, 99, 99, 99, 99, 99, 4]))
        if not 1 <= n <= self.size or not first <= OPTIONS.day <= last:
            return None
        price = chance.randrange(800, 24000, 25)
        name = f"{NAMES[n % 10]} {KINDS[n % 6]} {chance.choice(['250 g', '500 g', '1 kg', '5 kg'])}"
        for _ in range(2, OPTIONS.day + 1):
            if chance.random() < (0.5 if n % 10 == 0 else 0.05):                             # each tenth moves often, and the others hardly ever
                price = round(price * chance.uniform(0.85, 1.15) / 25) * 25
        stock = random.Random(f"{self.name} {n} {(OPTIONS.day + n) // 7}").random() < 0.9       # for a week at a time
        return {"n": n, "name": name, "price": price / 100, "stock": stock, "slug": name.lower().replace(" ", "-")}

    def listing(self, page: int) -> tuple[list[dict], bool]:
        there = [p for n in range(1, self.size + 1) if (p := self.product(n))]
        return there[(page - 1) * 20:page * 20], len(there) > page * 20


def dune(shop: Shop, path: str, query: dict) -> str | None:
    if path == "/":
        return '<h1>Dune</h1><a href="/products?page=1">All products</a> <a href="/cart">Cart</a> <a href="/about">About us</a>'
    if path == "/about":
        return "<h1>About us</h1><p>We sell food since 1994. Programs are welcome: up to 20 pages a second.</p>"
    if path == "/products":
        page = int(query.get("page", "1"))
        items, more = shop.listing(page)
        rows = "".join(f'<li><a href="/product/{p["n"]}?utm_source=list">{p["name"]}</a></li>' for p in items)
        return f'<h1>Products</h1><ul>{rows}</ul>' + (f'<a rel="next" href="/products?page={page + 1}">Next</a>' if more else "")
    if path.startswith("/product/") and (p := shop.product(int(path.rsplit("/", 1)[1]))):
        return f'<h1 class="title">{p["name"]}</h1><p class="price">SAR {p["price"]:,.2f}</p><p class="stock">{"In stock" if p["stock"] else "Sold out"}</p><a href="/product/{p["n"] % shop.size + 1}#top">You may also like</a>'
    return None


def palm(shop: Shop, path: str, query: dict) -> str | None:
    if path in ("/", "/shop"):
        page = int(query.get("p", "1"))
        items, more = shop.listing(page)
        links = "".join(f'<div class="card"><a href="/p/{p["n"]}">{p["name"]}</a></div>' for p in items)
        return f'<h1>Palm</h1><a href="/shop?sort=price">By price</a> <a href="/account/login">Sign in</a>{links}' + (f'<a href="/shop?p={page + 1}">More</a>' if more else "")
    if path.startswith("/item/") and (p := shop.product(int(path.split("/")[2].split("-")[0]))):
        whole, part = f'{p["price"]:.2f}'.split(".")
        if OPTIONS.new_look:
            return f'<main><h2 class="name">{p["name"]}</h2><b class="now">{whole}.{part}</b> <s class="was">{int(whole) + 10}.00</s><i>{"Available" if p["stock"] else "Not available"}</i></main>'
        return f'<h1>{p["name"]}</h1><div class="cost"><span class="riyals">{whole}</span><sup>{part}</sup></div>' + ("" if p["stock"] else '<em class="out">Not available</em>')
    return None


def coral(shop: Shop, path: str, query: dict) -> str | None:
    if path == "/":
        links = "".join(f'<a href="/goods/{p["n"]}">{p["name"]}</a> ' for p in shop.listing(1)[0])
        return f'<h1>Coral</h1>{links}<a href="/events?month=1">Events</a> <a href="/private/plans">Plans</a>'
    if path == "/events":                                          # a trap: there is always a next month
        month = int(query.get("month", "1"))
        return f'<h1>Month {month}</h1><p>Nothing yet.</p><a href="/events?month={month + 1}">Next month</a>'
    if path == "/private/press":
        return "<h1>For the press</h1>"
    if path.startswith("/goods/") and (p := shop.product(int(path.rsplit("/", 1)[1]))):
        data = {"@type": "Product", "name": p["name"], "offers": {"price": f'{p["price"]:.2f}', "priceCurrency": "SAR", "availability": "InStock" if p["stock"] else "OutOfStock"}}
        return f'<h1>{p["name"]}</h1><script type="application/ld+json">{json.dumps(data)}</script><p>Ask for the price in our branch.</p>'
    return None


SHOPS = {OPTIONS.port: (Shop("dune", OPTIONS.port, 90, 20), dune), OPTIONS.port + 1: (Shop("palm", OPTIONS.port + 1, 60, 10), palm), OPTIONS.port + 2: (Shop("coral", OPTIONS.port + 2, 8, 2), coral)}
FORBIDDEN = {"dune": lambda u: u.startswith(("/cart", "/search")), "palm": lambda u: u.startswith("/account/") or "?sort=" in u, "coral": lambda u: u.startswith("/private/") and not u.startswith("/private/press")}


class Visitor(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args) -> None:
        pass

    def send(self, status: int, body: str = "", kind: str = "text/html; charset=utf-8", **headers: str) -> None:
        data = body.encode()
        self.send_response(status)
        for name, value in {"Content-Type": kind, "Content-Length": str(len(data)), **headers}.items():
            self.send_header(name.replace("_", "-"), value)
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        shop, pages = SHOPS[self.server.server_address[1]]
        url = urlsplit(self.path)
        if url.path == "/_state":                                  # what the shop thinks of you
            return self.send(200, json.dumps({"counts": shop.counts, "twice": sorted(p for p, n in shop.paths.items() if n > 1), "paths": len(shop.paths)}), "application/json")
        with shop.lock:
            now = time.monotonic()
            shop.times.append(now)
            while shop.times[0] < now - 1:
                shop.times.popleft()
            fast = len(shop.times) > shop.most
            shop.counts["requests"] += 1
            shop.counts["too fast"] += fast
            shop.counts["forbidden"] += FORBIDDEN[shop.name](self.path)
            shop.counts["without a name"] += "+http" not in self.headers.get("User-Agent", "")
            shop.paths[self.path] += 1
        if fast:
            return self.send(429, "Too fast", Retry_After="2")
        if shop.name == OPTIONS.tired:
            return self.send(503, "Try again later", Retry_After="1")
        if url.path == "/robots.txt":
            return self.send(200, ROBOTS[shop.name].format(home=shop.home), "text/plain")
        if url.path == "/sitemap.xml" and shop.name == "dune":
            rows = "".join(f"<url><loc>{shop.home}/product/{n}</loc></url>" for n in range(1, shop.size + 1) if shop.product(n))
            return self.send(200, f'<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{rows}</urlset>', "application/xml")
        if shop.name == "palm" and url.path.startswith("/p/") and (p := shop.product(int(url.path[3:]))):
            return self.send(301, Location=f"/item/{p['n']}-{p['slug']}")
        text = pages(shop, url.path, {k: v[0] for k, v in parse_qs(url.query).items()})
        if text is None:
            return self.send(404, "<h1>Not found</h1>")
        etag = f'"{sha256(text.encode()).hexdigest()[:12]}"'
        if self.headers.get("If-None-Match") == etag:
            shop.counts["not changed"] += 1
            return self.send(304, ETag=etag)
        self.send(200, f"<!doctype html><html><body>{text}</body></html>", ETag=etag)


class Server(ThreadingHTTPServer):
    daemon_threads, request_queue_size = True, 64

    def handle_error(self, *args) -> None:                         # a visitor who hangs up is no news
        pass


if __name__ == "__main__":
    for port, (shop, _) in SHOPS.items():
        Thread(target=Server(("127.0.0.1", port), Visitor).serve_forever, daemon=True).start()
        print(f"{shop.name:6} {shop.home}", flush=True)
    print("Stop them with Ctrl+C.", flush=True)
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        pass`, { show: 1 }),
    C(B('`door.py`: ما المسموح في هذا الموقع، وكم صفحة فيه؟', '`door.py`: what does this site allow, and how many pages has it got?'), `"""door.py: before you crawl a site: what does it allow, and how large is it?        python door.py http://127.0.0.1:8401 …"""
import re
import sys
from dataclasses import dataclass
from urllib.parse import urlsplit
from urllib.robotparser import RobotFileParser

import requests

NAME = "PriceBot"
AGENT = f"{NAME}/1.0 (+https://shop.example/bot)"                 # a page that says who you are, what you read, and how to stop you


@dataclass
class Door:
    home: str
    open: bool                                                     # False: we do not know the rules, so we do not go in
    wait: float                                                    # seconds between two requests: the slowest of ours, theirs for us and theirs for all
    rules: RobotFileParser
    pages: list[str]                                               # from the sitemap, if there is one

    def may(self, url: str) -> bool:
        return self.open and url.startswith(self.home + "/") and self.rules.can_fetch(NAME, url)


def knock(home: str, usual: float = 0.2) -> Door:
    """Asks for robots.txt once. No such file: everything is allowed. A broken server: nothing is."""
    rules, answer = RobotFileParser(), None
    try:
        answer = requests.get(f"{home}/robots.txt", headers={"User-Agent": AGENT}, timeout=10)
    except requests.RequestException:
        pass
    if answer is None or answer.status_code == 429 or answer.status_code >= 500:
        return Door(home, False, usual, rules, [])
    rules.parse(answer.text.splitlines() if answer.ok else [])
    pages = []
    for address in rules.site_maps() or []:
        if urlsplit(address).netloc == urlsplit(home).netloc:
            pages += re.findall(r"<loc>\\s*(.*?)\\s*</loc>", requests.get(address, headers={"User-Agent": AGENT}, timeout=30).text)
    return Door(home, True, float(max(usual, rules.crawl_delay(NAME) or 0, rules.crawl_delay("*") or 0)), rules, pages)


if __name__ == "__main__":
    for home in sys.argv[1:]:
        door = knock(home)
        print(f"{home}  open: {door.open}   wait: {door.wait} s   in the sitemap: {len(door.pages)} pages, {len(door.pages) * door.wait / 60:.1f} minutes")
        for path in ("/", "/cart", "/account/login", "/shop?sort=price", "/private/plans", "/private/press"):
            print(f"    {path:18} {'yes' if door.may(home + path) else 'no'}")`, { show: 1 })
  ],
  words: [
    W('robotparser', 'وحدة في Python تقرأ قواعد `robots.txt`', 'the module of Python that reads the rules of `robots.txt`', 'Ask robotparser before each address.'),
    W('crawl-delay', 'الثواني التي يطلب الموقع أن تنتظرها بين صفحتين', 'the seconds that a site asks you to wait between two pages', 'The crawl-delay of this shop is one second.'),
    W('bot identity', 'اسم برنامجك، وصفحة تقول من أنت وكيف يوقفونك', 'the name of your program, with a page that says who you are and how to stop you', 'Our bot identity is in every request.'),
    W('copyright', 'حق صاحب النص أو الصورة في عمله', 'the right that the maker of a text or picture has', 'The photo is under copyright, and the price is not.'),
    W('personal data', 'كل ما يدل على شخص بعينه', 'all that leads to one certain person', 'A phone number is personal data, even on a public page.'),
    W('lastmod', 'تاريخ آخر تغيير لصفحة، كما تقوله خريطة الموقع', 'the date of the last change of a page, as the sitemap says it', 'Every lastmod is from today, so it is of no use.')
  ],
  read: [
    R('RFC 9309: Robots Exclusion Protocol', 'https://www.rfc-editor.org/rfc/rfc9309.html', 'المعيار الرسمي، وهو قصير. اقرأ 2.2.2 (أي قاعدة تفوز) و2.3.1 (حين لا يصل الملف).', 'The official standard, and it is short. Read 2.2.2 (which rule wins) and 2.3.1 (when the file does not come).'),
    R('sitemaps.org: Protocol', 'https://www.sitemaps.org/protocol.html', 'شكل خريطة الموقع: `loc` و`lastmod`، والفهرس الذي يجمع عدة خرائط.', 'The form of a sitemap: `loc`, `lastmod`, and the index that holds a number of sitemaps.')
  ],
  challenge: B('اكتب صفحة برنامجك: من أنت، وماذا تقرأ، ولماذا، وكم مرة، وكيف يوقفك صاحب الموقع في دقيقة، وبريد يقرؤه أكثر من شخص. لا تزد على 15 سطراً، وبالعربية والإنجليزية. ثم أرسلها إلى صديق لا يبرمج واسأله: لو رأيت هذا في سجل موقعك، هل ستمنعني؟',
    'Write the page of your program: who you are, what you read, why, how often, how the owner of a site can stop you within a minute, and an email that more than one person reads. Not more than 15 lines, in Arabic and in English. Then send it to a friend who does not program, and ask: if you saw this in the log of your site, would you block me?'),
  quiz: [
    Q(B('زحف يحتاج إلى 11 ساعة كل ليلة. ما أول شيء تجربه؟', 'A crawl takes 11 hours each night. What do you try first?'), [B('أطلب ما تغيّر فقط', 'Ask only for what has changed'), B('جهازاً أسرع على الخادم', 'A faster computer for the server'), B('عشرة برامج على الموقع نفسه', 'Ten programs on the same site'), B('انتظاراً أقصر بين الصفحات', 'A shorter wait between the pages')], B('الوقت كله انتظار، والانتظار أدب لا بطء. وعشرة برامج على موقع واحد هي زائر واحد أسرع عشر مرات.', 'All of that time is waiting, and the wait is good manners. Ten programs on one site are a single visitor who is ten times faster.')),
    Q(B('`robots.txt` فيه `Crawl-delay: 2` لقسم `*`، وقسم باسم برنامجك بلا هذا السطر. كم تنتظر؟', 'A `robots.txt` has a `Crawl-delay: 2` in the part for `*`, and a part with the name of your program without that line. How long do you wait?'), [B('ثانيتين، من باب الأدب', 'Two seconds, out of good manners'), B('لا أنتظر، فقسمي لا يطلب', 'Not at all, as my part asks for nothing'), B('ثانية، وهي نصف المطلوب', 'One second, half of what is asked'), B('أسأل `crawl_delay`، وآخذ ما تقوله', 'What `crawl_delay` says')], B('الحرف يقول إن قسمك وحده لك، و`crawl_delay` تعيد None. لكن الموقع قال للجميع كم يتحمل، وهذا يكفي.', 'By the letter, only your own part is for you, and `crawl_delay` returns None. But the site has told everybody how much it can bear, and that is enough.')),
    Q(B('طلبت `robots.txt` فجاء `503`. ماذا تفعل بهذا الموقع الليلة؟', 'You ask for `robots.txt`, and a `503` comes. What do you do with this site tonight?'), [B('لا أزوره، وأعود لاحقاً', 'Do not visit it, and come back later'), B('أزوره كله، فلا قواعد فيه', 'Visit all of it, as it has no rules'), B('أستعمل قواعد موقع يشبهه', 'Use the rules of a site like it'), B('أزور الصفحة الأولى فقط', 'Visit only the first page')], B('404 تعني: لا قواعد. و503 تعني: لا نعرف. وموقع لا يستطيع أن يرسل ملفاً صغيراً لا يحتاج إلى زائر مثلك الآن.', 'A 404 means that there are no rules, and a 503 that we do not know them. A site that cannot send a small file does not need a visitor like you right now.')),
    Q(B('ما أفضل ما يوضع بعد اسم البرنامج في `User-Agent`؟', 'What is best after the name of the program in a `User-Agent`?'), [B('عنوان صفحة تشرح من أنت', 'The address of a page that says who you are'), B('بريد المبرمج الذي كتب البرنامج أول مرة', 'The email of the programmer who first wrote the program'), B('نسخة Chrome الأخيرة، ليقبله الموقع', 'The newest version of Chrome, so that the site accepts it'), B('لا شيء، فالاسم وحده يكفي', 'Nothing, as the name is enough')], B('المبرمج قد يترك الشركة، والصفحة تبقى وتتغير. وفيها أهم سطر: كيف توقفوننا.', 'A programmer may leave the company. A page stays, and can be changed. It has the line that matters most: how to stop us.')),
    Q(B('أضاف الموقع حقلاً جديداً فيه هاتف المشتري. أي برنامج لن يحفظه؟', 'A site has a new field with the phone of the buyer. Which program does not save it?'), [B('الذي عنده قائمة بما يحفظه', 'One with a list of what it saves'), B('الذي عنده قائمة بما يحذفه', 'One with a list of what it deletes'), B('الذي يحفظ الصفحة كما هي', 'One that saves the page as it is'), B('الذي يحفظ كل حقل له اسم إنجليزي', 'One that saves each field with an English name')], B('قائمة الممنوعات تعرف ما كان أمس. وقائمة المسموح تبقى صحيحة مع كل ما سيُضاف غداً.', 'A list of what is forbidden knows what there was yesterday. A list of what is allowed stays right, whatever is added tomorrow.')),
    Q(B('خريطة الموقع فيها `lastmod` واحد لكل الصفحات: تاريخ اليوم. ماذا تستفيد منها؟', 'A sitemap has the same `lastmod` for all pages: today. What can you still use it for?'), [B('قائمة العناوين، لا التواريخ', 'The list of addresses, and not the dates'), B('لا شيء، فالخريطة كلها كذب', 'Nothing, as all of it is wrong'), B('أن كل الصفحات تغيّرت اليوم', 'That all pages have changed today'), B('أن الموقع افتُتح هذا الصباح', 'That the site has opened this morning')], B('كثير من المواقع تكتب تاريخ إنشاء الملف. العناوين تبقى مفيدة، أما ما تغيّر فستعرفه بطريقة أخرى غداً.', 'Many sites write the date on which the file was made. The addresses are still useful, and tomorrow you find out what has changed in another way.')),
    T(B('60,000 صفحة، ونصف ثانية بين كل صفحتين. كم ساعة؟ اكتب الرقم بخانة واحدة بعد الفاصلة.', '60,000 pages, with half a second between them. How many hours is that? Write it with one digit after the point.'), ['8.3'], B('30,000 ثانية على 3600. ليلة كاملة، بلا أي خطأ أو إعادة.', 'It is 30,000 seconds, divided by 3600. That is a whole night, without a single error or a second try.'), null, 'print(round(60000 * 0.5 / 3600, 1))'),
    T(B('أكمل اسم الدالة التي تسأل: هل يحق لبرنامجي هذا العنوان؟ ‏`rules.____("PriceBot", url)`', 'Complete the function that asks whether my program may have this address: `rules.____("PriceBot", url)`'), ['can_fetch'], B('الاسم أولاً ثم العنوان. واسألها قبل كل عنوان، لا مرة في أول البرنامج.', 'The name comes first, and then the address. Ask it before each address, and not once at the start of the program.')),
    O(B('رتّب ما تفعله مع موقع جديد فيه آلاف الصفحات.', 'Put in order what you do with a new site that has thousands of pages.'), [B('أسأل: هل عندهم API أو ملف؟', 'Ask whether they have an API or a file'), B('أقرأ الشروط و`robots.txt`', 'Read the terms and `robots.txt`'), B('أعدّ الصفحات من الخريطة', 'Count the pages in the sitemap'), B('أحسب الساعات والحجم', 'Work out the hours and the size'), B('أجرّب على خمسين صفحة', 'Try it with fifty pages')], B('كل خطوة قد توفر عليك التي بعدها. والكود يأتي في الآخر، حين تعرف أنه يستحق.', 'Each step may save you the ones after it. The code comes last, when you know that it is worth it.'))
  ]
};
