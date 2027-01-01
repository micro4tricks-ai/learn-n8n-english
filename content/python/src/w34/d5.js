// Python week 34, day 5 — keeping and coming back: the thing apart from what was seen on a day, what counts as a change, when to visit a page again, gone or only not seen, the morning report, and what Scrapy does for you.
// Checked 2027-01-01 with Python 3.14.10, SQLite, and Scrapy 2.20.0 against shops.py: the spider found the same 83 products. Its defaults: ROBOTSTXT_OBEY False, DOWNLOAD_DELAY 0, 8 requests at once for one site.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ماذا تحفظ، ومتى تعود؟', 'What do you keep, and when do you come back?'),
  goal: B('تحفظ تاريخ كل سعر بلا صفوف مكررة، وتعود إلى الصفحة التي تتحرك كل يوم وإلى الساكنة كل أسبوع، ولا تقول «اختفى» إلا بدليل، وترسل صباحاً تقريراً يُقرأ.',
    'You keep the history of each price without repeating rows, come back to a page that moves each day and to a quiet one each week, say “gone” only with proof, and send a report in the morning that somebody reads.'),
  learn: [
    L(B('الشيء، وما رأيته عنه', 'The thing, and what you saw of it'),
      B('أسهل جدول: صف لكل منتج كل ليلة. 40,000 منتج × 365 ليلة = 14 مليون صف في السنة، و97% منها يقول: «كما كان أمس».\n\nافصل بين نوعين:\n\n- **الشيء نفسه** (`product`): عنوانه واسمه، وأول يوم رأيناه، وآخر يوم. صف واحد، مهما طال الزمن.\n- **ما رأيناه في يوم** (`seen`): السعر والتوفر، ومعهما التاريخ. وصف جديد **فقط حين يختلف** عن آخر صف.\n\nانظر إلى المثال: أربع ليالٍ ومنتجان، وثلاثة صفوف. ولم يضع شيء: السعر يوم 2 هو آخر ما كُتب **قبله أو فيه**.\n\nوهنا يأتي سؤال صعب: لا صف للأرز بعد يوم 1. هل بقي سعره، أم توقف برنامجك؟ لذلك في الجدول الأول `last_seen`: رأيناه يوم 3، وكان كما هو. بلا هذا العمود لا تفرق بين الهدوء والعمى.\n\nوثلاث عادات للمال والزمن: السعر عدد صحيح بالهللات (8450)، واليوم نص `YYYY-MM-DD` فيُرتَّب وحده، والمفتاح `(product, day)` فلا يُكتب اليوم مرتين مهما أُعيد التشغيل.',
        'The easiest table: a row for each product each night. 40,000 products × 365 nights are 14 million rows a year, and 97% of them say: “as it was yesterday”.\n\nKeep two kinds of facts apart:\n\n- **The thing itself** (`product`): its address and name, the first day we saw it, and the last. One row, however long it lasts.\n- **What we saw on a day** (`seen`): the price and the stock, with the date. A new row **only when it differs** from the last one.\n\nLook at the example: four nights and two products, and three rows. Nothing is lost: the price on the 2nd is the last one that was written **on that day or before it**.\n\nNow there is a hard question: there is no row for the rice after the 1st. Has its price stayed, or has your program stopped? That is why the first table has a `last_seen`: we saw it on the 3rd, and it was as before. Without this column you cannot tell quiet from blind.\n\nThree habits with money and time: the price is a whole number of halalas (8450), the day is a text `YYYY-MM-DD` that sorts itself, and the key is `(product, day)`, so no day is written twice however often you run it.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE product (id INTEGER PRIMARY KEY, url TEXT UNIQUE, name TEXT, first_seen TEXT, last_seen TEXT);
CREATE TABLE seen (product INTEGER, day TEXT, halalas INTEGER, PRIMARY KEY (product, day));""")

nights = {"2027-01-01": {"/7": ("Honey", 8450), "/8": ("Rice", 3000)}, "2027-01-02": {"/7": ("Honey", 8450), "/8": ("Rice", 3000)},
          "2027-01-03": {"/7": ("Honey", 7990), "/8": ("Rice", 3000)}, "2027-01-04": {"/7": ("Honey", 7990)}}
for day, pages in nights.items():
    for url, (name, halalas) in pages.items():
        db.execute("""INSERT INTO product (url, name, first_seen, last_seen) VALUES (?, ?, ?, ?)
            ON CONFLICT (url) DO UPDATE SET name = excluded.name, last_seen = excluded.last_seen""", (url, name, day, day))
        product = db.execute("SELECT id FROM product WHERE url = ?", (url,)).fetchone()[0]
        last = db.execute("SELECT halalas FROM seen WHERE product = ? ORDER BY day DESC LIMIT 1", (product,)).fetchone()
        if last != (halalas,):                               # a new row only when it is different
            db.execute("INSERT INTO seen VALUES (?, ?, ?)", (product, day, halalas))

print(*db.execute("SELECT * FROM product"), sep="\\n")
print(*db.execute("SELECT * FROM seen"), sep="\\n")
price = "SELECT halalas FROM seen WHERE product = 1 AND day <= ? ORDER BY day DESC LIMIT 1"
print("honey on 2 January:", db.execute(price, ("2027-01-02",)).fetchone()[0] / 100)`,
      B('كان الجدول يحفظ آخر سعر فقط، ويكتب فوقه. بعد ستة أشهر سأل العميل: «كم كان سعرهم قبل رمضان؟». البرنامج زار المتجر 180 ليلة، ولا يعرف إلا ليلة أمس.', 'The table kept only the last price, and wrote over it. Six months later the client asked: “what was their price before Ramadan?” The program had visited the shop on 180 nights, and knew only the last one.'), { run: 1 }),
    L(B('ما الذي يُعدّ تغييراً؟', 'What counts as a change?'),
      B('«تغيّرت الصفحة» ليست «تغيّر السعر». في الصفحة ساعة، وإعلان، وعدد الزوار، فبصمة النص كله تتغير كل مرة، ولا تقول لك شيئاً.\n\nاحسب **بصمة ما يهمك** (content hash): القيم المقروءة، مرتبة بأسمائها، ثم `sha256`. إن بقيت فلا شيء يستحق الكتابة. وهي تنفع حين يكون عندك عشرون حقلاً، أو نص طويل كشروط عقد. أما مع سعر وتوفر فالمقارنة المباشرة أوضح.\n\nوبعد أن تعرف أنه تغيّر، يبقى سؤال آخر: **هل يستحق أن يُقال؟** في الكتاب يُكتب كل شيء. وفي الرسالة شرطان معاً:\n\n- **نسبة:** 2% أو أكثر، وإلا أرسلت خبراً عن 5 ريالات من 900.\n- **ومبلغ:** ريال أو أكثر، وإلا صار نصف ريال من أربعة «نزولاً 12%».\n\nالأرقام ليست قانوناً. اسأل من يقرأ التقرير: أي تغيير جعلك تفعل شيئاً في الشهر الماضي؟',
        '“The page has changed” is not “the price has changed”. There is a clock on the page, an advertisement, and a count of visitors. So the fingerprint of the whole text is another one each time, and tells you nothing.\n\nTake the **fingerprint of what matters** (a content hash): the values that you read, in the order of their names, and then `sha256`. If it is the same, there is nothing to write. It is useful with twenty fields, or with a long text such as the terms of a contract. With a price and the stock, comparing them directly is clearer.\n\nOnce you know that it has changed, one more question is left: **is it worth telling?** Everything goes into the book. For the message there are two conditions, and both must hold:\n\n- **A share:** 2% or more. Otherwise you send news about 5 riyals out of 900.\n- **And an amount:** a riyal or more. Otherwise half a riyal out of four is “12% down”.\n\nThe numbers are no law. Ask those who read the report: which change made you do something last month?'),
      `import json
from hashlib import sha256


def short(text):
    return sha256(text.encode()).hexdigest()[:8]


def fingerprint(values):                                    # only what matters to us, always in the same order
    return short(json.dumps(values, sort_keys=True, ensure_ascii=False))


monday = '<h1>Honey</h1><p class="price">84.50</p><i>12:00:01</i>'
tuesday = '<h1>Honey</h1><p class="price">84.50</p><i>12:00:07</i>'
print("the page:   ", short(monday), short(tuesday), short(monday) == short(tuesday))

a, b = {"price": "84.50", "stock": True}, {"stock": True, "price": "84.50"}
print("the values: ", fingerprint(a), fingerprint(b), fingerprint(a) == fingerprint(b))


def worth_telling(before, now, percent=2, riyals=1):
    return abs(now - before) >= riyals and abs(now - before) / before * 100 >= percent


for before, now in [(84.50, 84.45), (4.00, 3.50), (900.00, 905.00), (120.00, 96.00)]:
    print(f"{before:7.2f} -> {now:7.2f}  {'tell' if worth_telling(before, now) else 'write down, and say nothing'}")`,
      B('قارن البرنامج بصمة الصفحة كلها. كل صباح: «تغيّرت 4,000 صفحة». في الأسبوع الثاني صار أحدهم يحذف الرسالة قبل أن يفتحها، وفي الثالث خفّض المنافس أسعاره 30%، والخبر في الرسالة المحذوفة.', 'A program compared the fingerprint of the whole page. Each morning: “4,000 pages have changed”. In the second week people deleted the message without opening it. In the third the competitor went down by 30%, and the news was in a message that had been deleted.'), { run: 1 }),
    L(B('متى تعود إلى الصفحة؟', 'When do you come back to a page?'),
      B('في اليوم الثاني وفّرت التنزيل بالبصمة، ولم توفّر الطلب. الآن نوفّره: صفحة لم يتغير سعرها منذ شهرين لا تستحق سؤالاً كل ليلة.\n\n**الفترة تتبع الصفحة** (adaptive interval):\n\n- لم يتغير شيء: الفترة × 1.5، حتى حد أعلى.\n- تغيّر: الفترة ÷ 2، حتى حد أدنى.\n\nفالمنتج المتحرك يصل وحده إلى زيارة كل يوم، والساكن إلى زيارة كل أسبوع. لم تصنّف شيئاً بيدك.\n\nاقرأ أرقام المثال جيداً، فلا شيء مجاني:\n\n- كل يوم: 12,000 طلب، ولا تأخير.\n- كل 8 أيام: 1,600 طلب، وتعرف الخبر بعد 4 أيام.\n- حسب الصفحة: 3,000 طلب، ويوم واحد تقريباً.\n\n**الحد الأعلى قرار تجاري لا تقني:** كم يوماً يحتمل العميل أن يتأخر عنه خبر؟ إن قال «يومين» فهذا هو حدك، ولو كلّفك.\n\nوشيئان يغلبان الحساب: موسم معروف (رمضان، والجمعة البيضاء) تعود فيه كل ليلة. وصفحات القوائم تُزار كل ليلة دائماً، لأن منها تعرف المنتج **الجديد**، وهو لا فترة له بعد.',
        'On day 2 the fingerprint saved you the download, and not the request. Now we save that, too: a page whose price has not moved for two months is not worth a question each night.\n\n**The interval follows the page** (an adaptive interval):\n\n- Nothing has changed: the interval × 1.5, up to a longest one.\n- It has changed: the interval ÷ 2, down to a shortest one.\n\nSo a product that moves gets to one visit a day by itself, and a quiet one to one a week. You have sorted nothing by hand.\n\nRead the numbers of the example well, as nothing is free:\n\n- Every day: 12,000 requests, and never late.\n- Every 8 days: 1,600 requests, and you hear the news 4 days later.\n- As the page needs it: 3,000 requests, and about one day.\n\n**The longest interval is a decision of the business, and not a technical one:** how many days late may the news be for the client? If they say “two”, that is your limit, even if it costs.\n\nTwo things go before the sum. In a known season (Ramadan, White Friday) you come back each night. And the pages of the lists are visited each night, always, as they tell you of a **new** product, and that has no interval yet.'),
      `import random


def month(shortest, longest, days=60):
    """200 products, 1 in 10 of them restless. Returns the requests, and how late we were on average."""
    chance, requests, late, found = random.Random(7), 0, 0, 0
    for n in range(200):
        moves = 0.4 if n % 10 == 0 else 0.02                 # how likely the price moves on a day
        every, due, changed_on = shortest, 0, None
        for day in range(days):
            if chance.random() < moves and changed_on is None:
                changed_on = day
            if day < due:
                continue
            requests += 1
            if changed_on is None:
                every = min(longest, every * 1.5)             # nothing new: stay away a little longer
            else:
                late, found, changed_on = late + day - changed_on, found + 1, None
                every = max(shortest, every / 2)              # it moves: come back sooner
            due = day + int(every)
    return requests, late / found


for name, limits in {"every day": (1, 1), "every 8 days": (8, 8), "it depends": (1, 8)}.items():
    requests, late = month(*limits)
    print(f"{name:13} {requests:6,} requests   {late:.1f} days late")`,
      B('ضبط المبرمج الحد الأعلى على 30 يوماً، «لأن الأسعار لا تتغير». في أول يوم من رمضان غيّر المتجر كل أسعاره. عرف العميل بنصفها بعد العيد.', 'The programmer set the longest interval to 30 days, “as the prices do not change”. On the first day of Ramadan the shop changed all of its prices. The client heard of half of them after Eid.'), { run: 1 }),
    L(B('اختفى، أم لم نره؟', 'Is it gone, or have we not seen it?'),
      B('«المنافس أوقف 40 منتجاً» خبر كبير، قد يبني عليه أحدهم قراراً. وله أسباب أخرى كثيرة: الموقع كان واقعاً، أو أنت كنت محجوباً، أو القائمة انقطعت عند الصفحة 3.\n\nاسأل بالترتيب:\n\n1. **هل أجاب الموقع عن هذه الصفحة؟** ‏`503` و`429` وانقطاع الشبكة تعني: لا نعرف. ولا تزيد العدّاد.\n2. **ماذا قال؟** ‏`404`: ليست هنا. و`410`: كانت، وحُذفت عمداً.\n3. **هل قالها مرتين؟** ‏`404` واحدة قد تكون لحظة تحديث في الموقع. اسأل غداً، ثم صدّق.\n4. **كم اختفى معها؟** إن اختفى خُمس المتجر في ليلة فالأغلب أن عناوينه تغيّرت، أو أن شيئاً عندك انكسر. توقف، ولينظر إنسان.\n\nو«ليس في القائمة» أضعف من `404`: القائمة قد تخفي ما نفد. فاجعلها سبباً لتسأل عن صفحته، لا حكماً.\n\n**ولا تحذف الصف.** اكتب `gone_on`. تاريخ أسعاره ما زال لك، والمنتج قد يعود بعد شهر: وهذا أيضاً خبر.\n\nوالتقرير الصباحي (change report) يُبنى من هذا كله بترتيب واحد: **ما تعطّل**، ثم أكبر التغييرات، ثم الجديد والمختفي، ثم عدد التغييرات الصغيرة. وفي يوم هادئ يصل أيضاً: «142 منتجاً، ولا تغيير». فالصمت حينها له معنى واحد: البرنامج لم يعمل.',
        '“The competitor has dropped 40 products” is big news, and somebody may base a decision on it. There are many other reasons for it: the site was down, you were blocked, or the list broke off at page 3.\n\nAsk in this order:\n\n1. **Did the site answer about this page?** A `503`, a `429` and a broken line mean: we do not know. They do not count.\n2. **What did it say?** `404`: it is not here. `410`: it was here, and was taken away on purpose.\n3. **Did it say so twice?** One `404` may be a moment in which the site was being updated. Ask tomorrow, and then believe it.\n4. **How many went with it?** If a fifth of the shop is gone in one night, most likely its addresses have changed, or something has broken on your side. Stop, and let a person look.\n\n“It is not in the list” is weaker than a `404`: a list may hide what is sold out. Take it as a reason to ask for the page, and not as a verdict.\n\n**Do not delete the row.** Write a `gone_on`. The history of its prices is still yours, and the product may come back in a month: that is news as well.\n\nThe morning report (change report) is made from all this, in one order: **what broke**, then the largest changes, then what is new and what is gone, and then how many small changes there were. It comes on a quiet day, too: “142 products, and no change”. Then silence has a single meaning: the program did not run.'),
      `def what(status, missed, site_open=True, share_missing=0.0):
    """What a page that did not come means."""
    if not site_open or status in (0, 429) or status >= 500:
        return "we do not know", missed                       # nobody has said that it is gone
    if status == 410:
        return "gone", missed + 1
    if status == 404:
        if share_missing > 0.2:
            return "stop: a fifth of the shop cannot vanish in a night", missed
        return ("gone" if missed + 1 >= 2 else "ask again tomorrow"), missed + 1
    return "there", 0


for case in [(200, 1), (404, 0), (404, 1), (410, 0), (503, 1), (404, 1, False), (404, 1, True, 0.6)]:
    print(case, "->", *what(*case))`,
      B('تعطل المتجر ليلة واحدة، فأرسل البرنامج: «المنافس أغلق: اختفت 900 منتج». رفع المدير أسعاره في الصباح. وعند الظهر عاد المتجر، كما كان.', 'A shop was down for one night, and the program sent: “the competitor has closed: 900 products are gone”. The manager put the prices up in the morning. At noon the shop was back, just as before.'), { run: 1 }),
    L(B('Scrapy: كل هذا، جاهزاً', 'Scrapy: all of this, ready to use'),
      B('بنيت هذا الأسبوع قائمة انتظار، ودلواً، وقراءة لـ `robots.txt`، وإعادة محاولة. **Scrapy** إطار عمل فيه هذا كله منذ سنوات طويلة. تكتب أنت **عنكبوتاً** (spider): من أين يبدأ، وماذا يفعل بكل صفحة. والباقي عليه.\n\nفي المثال المتجر الأول في 30 سطراً. ‏`yield` رابطاً يعني: ضعه في القائمة، ونادِ هذه الدالة حين يصل. و`yield` قاموساً يعني: هذه نتيجة.\n\n**ما تعرفه أنت الآن هو ما يجعل إعداداته مفهومة:**\n\n- `ROBOTSTXT_OBEY` قيمتها الأصلية `False`. والقالب الذي ينشئه `scrapy startproject` يجعلها `True`. مع ملف واحد كهذا: اكتبها بنفسك.\n- `DOWNLOAD_DELAY` أصلها صفر، مع 8 طلبات معاً للموقع. هذا كثير على متجر صغير.\n- `JOBDIR` هو مجلد القائمة، ليكمل بعد التوقف. و`DEPTH_LIMIT` و`CLOSESPIDER_PAGECOUNT` أصلهما صفر، أي بلا حد.\n- وما **لا** يفعله عنك: أن يعرف أن السعر خاطئ، وأن `?utm_source` زائدة، ومتى يستحق المنتج زيارة أخرى، وهل يحق لك أصلاً.\n\n**متى تختاره؟** حين تكون المواقع كثيرة والصفحات عشرات الآلاف، ومعك فريق يعرفه. ولمتاجر قليلة كل ليلة، بضعة ملفات تفهم كل سطر فيها أسهل في الإصلاح في الثالثة صباحاً.',
        'This week you have built a list of what is left, a bucket, the reading of `robots.txt`, and second tries. **Scrapy** is a framework that has had all of that for many years. You write a **spider**: where it begins, and what it does with each page. The rest is up to it.\n\nThe example is the first shop in 30 lines. To `yield` a link means: put it onto the list, and call this function when it has come. To `yield` a dictionary means: this is a result.\n\n**What you know by now is what makes its settings clear:**\n\n- `ROBOTSTXT_OBEY` is `False` by default. The template of `scrapy startproject` makes it `True`. In a single file like this one, write it yourself.\n- `DOWNLOAD_DELAY` is zero by default, with 8 requests at once for a site. That is a lot for a small shop.\n- `JOBDIR` is the folder for the list, so that it can go on after a stop. `DEPTH_LIMIT` and `CLOSESPIDER_PAGECOUNT` are zero by default, which means no limit.\n- What it does **not** do for you: it does not know that a price is wrong, that `?utm_source` is one too many, when a product is worth another visit, or whether you may do this at all.\n\n**When do you choose it?** With many sites and tens of thousands of pages, and a team that knows it. For a few shops each night, a handful of files of which you understand every line are easier to repair at three in the morning.'),
      `"""spider.py: the first shop once more, with Scrapy.        pip install scrapy        scrapy runspider spider.py -O dune.jsonl"""
import scrapy


class Dune(scrapy.Spider):
    name = "dune"
    start_urls = ["http://127.0.0.1:8401/products?page=1"]
    custom_settings = {
        "USER_AGENT": "PriceBot/1.0 (+https://shop.example/bot)",
        "ROBOTSTXT_OBEY": True,                                    # it asks for the file, and leaves out what is closed
        "DOWNLOAD_DELAY": 0.2,                                     # for each site
        "CONCURRENT_REQUESTS_PER_DOMAIN": 1,
        "DEPTH_LIMIT": 60,
        "CLOSESPIDER_PAGECOUNT": 500,
        "LOG_LEVEL": "WARNING",
    }

    def parse(self, response):
        for link in response.css("li a::attr(href)"):
            yield response.follow(link, self.product)
        for link in response.css("a[rel=next]::attr(href)"):
            yield response.follow(link, self.parse)

    def product(self, response):
        yield {"url": response.url, "name": response.css("h1::text").get(), "price": response.css("p.price::text").re_first(r"[\\d.,]+")}`,
      B('كتب المبرمج عنكبوتاً في ملف واحد، ونسخ الإعدادات من مثال قديم. زار 8 صفحات معاً بلا انتظار، ودخل `/cart` و`/search`. كان متأكداً أن Scrapy «يحترم robots.txt وحده».', 'A programmer wrote a spider in a single file, with settings copied from an old example. It visited 8 pages at once without a wait, and went into `/cart` and `/search`. They had been sure that Scrapy “respects robots.txt by itself”.'), { show: 1 })
  ],
  practice: [
    P('في المثال الأول احسب `last_seen` للأرز، ثم أضف ليلة 5 يناير وفيها الأرز بسعر 3000 كما كان.', 'In the first example, look at the `last_seen` of the rice. Then add the night of 5 January, with the rice at 3000 as before.', 'لا صف جديد في `seen`، و`last_seen` صار 5 يناير. إذن غاب ليلة وعاد بالسعر نفسه، وهذا ما لا يقوله جدول الأسعار وحده.', 'There is no new row in `seen`, and `last_seen` is now 5 January. So it was away for a night and came back at the same price, and the table of the prices alone does not tell you that.'),
    P('شغّل `t = Book("try.sqlite")` في الطرفية، وسجّل منتجاً ثلاث ليالٍ بسعر واحد، ثم ليلة بسعر آخر.', 'In a terminal, make a `t = Book("try.sqlite")`, and write down a product for three nights at one price, and then a night at another.', '`t.saw(…)` تعيد `[\'new\']` ثم `[]` ثم `[]` ثم `[\'price\']`. وفي جدول `seen` صفان، لا أربعة.', '`t.saw(…)` returns `[\'new\']`, then `[]`, `[]`, and then `[\'price\']`. In the table `seen` there are two rows, and not four.'),
    P('في المثال الثالث غيّر الحد الأعلى إلى 2، ثم إلى 30.', 'In the third example, change the longest interval to 2, and then to 30.', 'مع 2: ضعف الطلبات تقريباً، وتأخير أقل من يوم. ومع 30: طلبات أقل، والتأخير يقفز. ارسم لنفسك النقطة التي تناسب عميلك.', 'With 2 there are about twice as many requests, and less than a day of delay. With 30 there are fewer requests, and the delay jumps. Find the point that suits your client.'),
    P('في المثال الثاني جرّب حد 10% بلا حد للمبلغ، ثم بلا حد للنسبة.', 'In the second example, try a limit of 10% without an amount, and then an amount without a share.', 'في الأولى يظهر نصف ريال كخبر، وفي الثانية تظهر 5 من 900. كل حد وحده يرسل ضجيجاً من نوع.', 'The first makes news of half a riyal, and the second of 5 out of 900. Each limit alone sends its own kind of noise.'),
    P('اكتب `report.text` لليلة هادئة: قائمة أحداث فارغة، و142 منتجاً.', 'Write the `report.text` of a quiet night: an empty list of events, and 142 products.', '`Nothing has changed.` رسالة قصيرة، لكنها تقول إن كل شيء عمل. ماذا كنت ستظن لو لم تصل؟', '`Nothing has changed.` It is a short message, and says that all of it ran. What would you have thought if none had come?'),
    P('إن ثبّت Scrapy: شغّل `spider.py`، وقارن `dune.jsonl` بما وجده `crawl.py`.', 'If you have installed Scrapy: run `spider.py`, and compare `dune.jsonl` with what `crawl.py` found.', '83 منتجاً في الاثنين. لكن العناوين هنا فيها `?utm_source=list`: لم يحذفها أحد، لأن أحداً لم يقل له.', '83 products in both. But the addresses here have a `?utm_source=list`: nobody took it out, as nobody told Scrapy to.')
  ],
  drills: [
    D(B('اكتب `on(rows, day)`: ‏`rows` قائمة `(يوم، سعر)` مرتبة، وصف جديد فقط حين تغيّر السعر. و`day` نص مثل `2027-01-05`. أعد السعر في ذلك اليوم، أو `None` إن كان قبل أول صف.', 'Write `on(rows, day)`: `rows` is a sorted list of `(day, price)`, with a new row only when the price changed. The `day` is a text such as `2027-01-05`. Return the price on that day, or `None` if it is before the first row.'),
      `def on(rows, day):
    return dict(rows)[day]`,
      { test: `rows = [("2027-01-01", 8450), ("2027-01-09", 7990), ("2027-02-01", 8200)]
assert on(rows, "2027-01-01") == 8450 and on(rows, "2027-01-08") == 8450
assert on(rows, "2027-01-09") == 7990 and on(rows, "2027-01-31") == 7990 and on(rows, "2030-01-01") == 8200
assert on(rows, "2026-12-31") is None and on([], "2027-01-01") is None` },
      [B('آخر صف يومه أصغر من `day` أو يساويه.', 'It is the last row whose day is not later than `day`.'), B('النصوص بهذا الشكل تُقارن كالتواريخ: `<=`.', 'Texts of this form compare like dates: `<=`.')],
      `def on(rows, day):
    before = [price for when, price in rows if when <= day]
    return before[-1] if before else None`),
    D(B('اكتب `fingerprint(values, ignore=())`: بصمة من 12 حرفاً للقيم، لا تتأثر بترتيب المفاتيح، ولا بالمسافات الزائدة في أول النصوص وآخرها وبين الكلمات، ولا بالمفاتيح المذكورة في `ignore`. لكن `"5"` و`5` قيمتان مختلفتان.', 'Write `fingerprint(values, ignore=())`: a fingerprint of 12 characters for the values. The order of the keys makes no difference to it, nor do extra spaces at the ends of a text and between its words, nor the keys that are in `ignore`. But `"5"` and `5` are different values.'),
      `from hashlib import sha256

def fingerprint(values, ignore=()):
    return sha256(str(values).encode()).hexdigest()[:12]`,
      { test: `a = fingerprint({"name": "Honey  Najd", "price": 84.5, "seen_at": "12:01"}, ignore=("seen_at",))
assert len(a) == 12 and a == fingerprint({"price": 84.5, "name": " Honey Najd\\n", "seen_at": "12:07"}, ignore=("seen_at",))
assert a == fingerprint({"price": 84.5, "name": "Honey Najd"})
assert a != fingerprint({"price": 84.0, "name": "Honey Najd"})
assert fingerprint({"n": "5"}) != fingerprint({"n": 5})
assert fingerprint({"a": "b", "c": ""}) != fingerprint({"a": "", "c": "b"})` },
      [B('`" ".join(text.split())` تنظف المسافات كلها.', '`" ".join(text.split())` tidies all of the spaces.'), B('`json.dumps(…, sort_keys=True)` تفرق بين `"5"` و`5`.', '`json.dumps(…, sort_keys=True)` tells `"5"` from `5`.')],
      `import json
from hashlib import sha256

def fingerprint(values, ignore=()):
    tidy = {name: " ".join(value.split()) if isinstance(value, str) else value for name, value in values.items() if name not in ignore}
    return sha256(json.dumps(tidy, sort_keys=True).encode()).hexdigest()[:12]`),
    D(B('اكتب `visits(changed_on, days, longest)`: في أي أيام نزور الصفحة من اليوم 0 حتى `days` (غير داخل)؟ الفترة تبدأ يوماً. في كل زيارة: إن كان هناك تغيير منذ الزيارة السابقة فالفترة ÷ 2 (لا تقل عن 1)، وإلا × 2 (لا تزيد على `longest`). والزيارة التالية بعد الفترة. `changed_on` مجموعة الأيام التي تغيّر فيها السعر، والتغيير يُرى في يومه. والزيارة الأولى لا تُعدّ تغييراً. الفترات كلها أعداد صحيحة.', 'Write `visits(changed_on, days, longest)`: on which days do we visit a page, from day 0 up to `days` (not included)? The interval begins at one day. At each visit: if there was a change since the visit before, the interval ÷ 2 (not below 1), and else × 2 (not above `longest`). The next visit is that many days later. `changed_on` is the set of the days on which the price changed, and a change can be seen on its own day. The first visit counts as no change. All intervals are whole numbers.'),
      `def visits(changed_on, days, longest):
    return list(range(0, days, longest))`,
      { test: `assert visits(set(), 40, 8) == [0, 2, 6, 14, 22, 30, 38], visits(set(), 40, 8)
assert visits(set(range(40)), 6, 8) == [0, 2, 3, 4, 5], visits(set(range(40)), 6, 8)
assert visits({7}, 30, 8) == [0, 2, 6, 14, 18, 26], "seen on day 14: eight days become four"
assert visits({14}, 30, 8) == [0, 2, 6, 14, 18, 26], "a change can be seen on its own day"
assert visits({0}, 10, 4) == [0, 2, 6] and visits({3}, 0, 8) == []` },
      [B('احفظ يوم الزيارة السابقة: التغيير بين `last + 1` و`day` داخل الاثنين.', 'Keep the day of the last visit: a change lies between `last + 1` and `day`, both included.'), B('الأولى: `changed = last is not None and any(…)`', 'For the first: `changed = last is not None and any(…)`')],
      `def visits(changed_on, days, longest):
    found, day, every, last = [], 0, 1, None
    while day < days:
        changed = last is not None and any(last < when <= day for when in changed_on)
        every = max(1, every // 2) if changed else min(longest, every * 2)
        found.append(day)
        last, day = day, day + every
    return found`),
    D(B('اكتب `verdict(answers)`: أجوبة الموقع عن صفحة واحدة، ليلة بعد ليلة. أعد `"gone"` إن انتهت بـ `410`، أو بـ `404` مرتين **دون `200` أو `304` بينهما**. الليالي التي لا نعرف فيها شيئاً (`0` و`429` و`5xx`) لا تُحسب ولا تقطع العد. و`"there"` إن كان آخر جواب معروف `200` أو `304`. وإلا `"ask again"`.', 'Write `verdict(answers)`: what a site has said about one page, night after night. Return `"gone"` if it ends with a `410`, or with a `404` twice **and no `200` or `304` between them**. Nights on which we know nothing (`0`, `429` and `5xx`) do not count, and do not break the count. Return `"there"` if the last answer that we know is a `200` or a `304`. Else return `"ask again"`.'),
      `def verdict(answers):
    return "there" if answers[-1] == 200 else "gone"`,
      { test: `assert verdict([200, 304, 200]) == "there" and verdict([200, 503]) == "there", "a tired site has not said that it is gone"
assert verdict([200, 404]) == "ask again" and verdict([200, 404, 404]) == "gone"
assert verdict([404, 503, 0, 404]) == "gone" and verdict([404, 200, 404]) == "ask again"
assert verdict([200, 410]) == "gone" and verdict([404, 404, 304]) == "there"
assert verdict([]) == "ask again" and verdict([429, 500]) == "ask again"` },
      [B('احذف أولاً ما لا يُحسب: `[a for a in answers if a and a != 429 and a < 500]`', 'First take out what does not count: `[a for a in answers if a and a != 429 and a < 500]`'), B('ثم انظر إلى آخر واحد، وآخر اثنين.', 'Then look at the last one, and at the last two.')],
      `def verdict(answers):
    known = [a for a in answers if a and a != 429 and a < 500]
    if known[-1:] == [410] or known[-2:] == [404, 404]:
        return "gone"
    if known and known[-1] in (200, 304):
        return "there"
    return "ask again"`),
    D(B('اكتب `news(before, now, percent=2, riyals=1)`: قاموسان من الاسم إلى السعر. أعد قائمة `(الاسم، التغيّر بالمئة بخانة واحدة)` للمنتجات الموجودة في الاثنين التي تغيّرت بـ `percent` على الأقل **و** `riyals` على الأقل، الأكبر أولاً (بلا إشارة)، وعند التساوي بالاسم.', 'Write `news(before, now, percent=2, riyals=1)`: two dictionaries from a name to a price. Return a list of `(name, the change in percent with one digit)` for the products that are in both and have changed by at least `percent` **and** at least `riyals`, the largest first (whatever its sign), and by name if two are equal.'),
      `def news(before, now, percent=2, riyals=1):
    return [(name, (now[name] - before[name]) / before[name]) for name in before]`,
      { test: `before = {"Honey": 120.0, "Rice": 30.0, "Tea": 10.0, "Oil": 900.0, "Nuts": 4.0, "Salt": 50.0, "Dates": 40.0}
now = {"Honey": 96.0, "Rice": 30.0, "Tea": 15.0, "Oil": 905.0, "Nuts": 3.5, "Dates": 48.0, "New": 9.0}
assert news(before, now) == [("Tea", 50.0), ("Dates", 20.0), ("Honey", -20.0)], news(before, now)
assert news({"a": 100.0}, {"a": 102.0}) == [("a", 2.0)], "at least 2 is enough"
assert news({"a": 3.0}, {"a": 4.0}) == [("a", 33.3)] and news({}, now) == []
assert news(before, now, percent=0, riyals=0.4)[-1] == ("Oil", 0.6)` },
      [B('`for name in before.keys() & now.keys()`', '`for name in before.keys() & now.keys()`'), B('رتّب بـ `(-abs(change), name)`، وقارن الحدود قبل التقريب.', 'Sort by `(-abs(change), name)`, and compare with the limits before you round.')],
      `def news(before, now, percent=2, riyals=1):
    found = []
    for name in before.keys() & now.keys():
        moved = now[name] - before[name]
        change = moved / before[name] * 100
        if moved and abs(moved) >= riyals and abs(change) >= percent:
            found.append((name, round(change, 1)))
    return sorted(found, key=lambda pair: (-abs(pair[1]), pair[0]))`)
  ],
  code: [
    C(B('`book.py`: المنتجات، وما رأيناه، ومتى نعود', '`book.py`: the products, what we saw, and when we come back'), `"""book.py: what we know about each product, what we saw on which day, and when it is worth coming back."""
import sqlite3
from dataclasses import dataclass
from datetime import date, timedelta
from decimal import Decimal

SCHEMA = """
CREATE TABLE IF NOT EXISTS product (                               -- the thing: one row for as long as we know it
    id INTEGER PRIMARY KEY, shop TEXT NOT NULL, url TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
    first_seen TEXT NOT NULL, last_seen TEXT NOT NULL, missed INTEGER NOT NULL DEFAULT 0, gone_on TEXT,
    etag TEXT NOT NULL DEFAULT '', every REAL NOT NULL DEFAULT 1, due TEXT NOT NULL) STRICT;
CREATE TABLE IF NOT EXISTS seen (                                  -- what we saw: a new row only when something was different
    product INTEGER NOT NULL REFERENCES product (id), day TEXT NOT NULL, halalas INTEGER NOT NULL, stock INTEGER NOT NULL,
    PRIMARY KEY (product, day)) STRICT;
CREATE TABLE IF NOT EXISTS event (
    day TEXT NOT NULL, product INTEGER NOT NULL REFERENCES product (id), what TEXT NOT NULL, before TEXT, now TEXT,
    PRIMARY KEY (day, product, what)) STRICT;
"""
SOONEST, LATEST, NIGHTS_TO_BE_GONE = 1, 8, 2                       # days between two visits, and how often a page must be missing


@dataclass(frozen=True)
class Event:
    shop: str
    name: str
    what: str
    before: str | None
    now: str | None


class Book:
    def __init__(self, path: str) -> None:
        self.db = sqlite3.connect(path, timeout=30)
        self.db.executescript(SCHEMA)

    def due(self, shop: str, today: date) -> dict[str, str]:
        """{address: fingerprint} of the pages that are worth a question today."""
        return dict(self.db.execute("SELECT url, etag FROM product WHERE shop = ? AND gone_on IS NULL AND due <= ? ORDER BY due, id", (shop, today.isoformat())))

    def knows(self, url: str) -> bool:
        return self.db.execute("SELECT 1 FROM product WHERE url = ? AND gone_on IS NULL", (url,)).fetchone() is not None

    def saw(self, shop: str, url: str, values: dict, etag: str, today: date) -> list[str]:
        """A page was read. Returns what is different: new, back, price, stock, or nothing."""
        day, halalas, stock = today.isoformat(), int(Decimal(values["price"]) * 100), int(values["stock"])
        with self.db:                                              # all of it, or none of it
            row = self.db.execute("SELECT id, gone_on, every FROM product WHERE url = ?", (url,)).fetchone()
            if row is None:
                product = self.db.execute("INSERT INTO product (shop, url, name, first_seen, last_seen, due) VALUES (?, ?, ?, ?, ?, ?)", (shop, url, values["name"], day, day, day)).lastrowid
                changes, every, last = [("new", None, f"{halalas / 100:.2f}")], 2.0, None
            else:
                (product, gone_on, every), changes = row, []
                last = self.db.execute("SELECT halalas, stock FROM seen WHERE product = ? ORDER BY day DESC LIMIT 1", (product,)).fetchone()
                if gone_on:
                    changes.append(("back", gone_on, day))
                if last[0] != halalas:
                    changes.append(("price", f"{last[0] / 100:.2f}", f"{halalas / 100:.2f}"))
                if last[1] != stock:
                    changes.append(("stock", str(last[1]), str(stock)))
            if last != (halalas, stock):
                self.db.execute("INSERT INTO seen VALUES (?, ?, ?, ?) ON CONFLICT DO UPDATE SET halalas = excluded.halalas, stock = excluded.stock", (product, day, halalas, stock))
            for what, before, now in changes:
                self.db.execute("INSERT INTO event VALUES (?, ?, ?, ?, ?) ON CONFLICT DO UPDATE SET now = excluded.now", (day, product, what, before, now))
            self._again(product, every, bool(changes), today, etag, values["name"])
        return [what for what, _, _ in changes]

    def same(self, url: str, today: date) -> None:
        """A 304: the page is as it was."""
        with self.db:
            product, every, etag, name = self.db.execute("SELECT id, every, etag, name FROM product WHERE url = ?", (url,)).fetchone()
            self._again(product, every, False, today, etag, name)

    def _again(self, product: int, every: float, changed: bool, today: date, etag: str, name: str) -> None:
        every = max(SOONEST, every / 2) if changed else min(LATEST, every * 1.5)
        self.db.execute("UPDATE product SET last_seen = ?, missed = 0, gone_on = NULL, etag = ?, name = ?, every = ?, due = ? WHERE id = ?",
                        (today.isoformat(), etag, name, every, (today + timedelta(days=int(every))).isoformat(), product))

    def missing(self, url: str, today: date) -> bool:
        """A 404. Once may be an accident: ask again tomorrow. True: now it is gone."""
        with self.db:
            product, missed = self.db.execute("SELECT id, missed + 1 FROM product WHERE url = ?", (url,)).fetchone()
            gone = missed >= NIGHTS_TO_BE_GONE
            self.db.execute("UPDATE product SET missed = ?, due = ?, gone_on = ? WHERE id = ?", (missed, (today + timedelta(days=1)).isoformat(), today.isoformat() if gone else None, product))
            if gone:
                self.db.execute("INSERT OR IGNORE INTO event VALUES (?, ?, 'gone', NULL, NULL)", (today.isoformat(), product))
        return gone

    def events(self, day: date) -> list[Event]:
        return [Event(*row) for row in self.db.execute("""SELECT shop, name, what, before, now FROM event JOIN product ON product.id = event.product
            WHERE day = ? ORDER BY shop, what, name""", (day.isoformat(),))]`, { show: 1 }),
    C(B('`report.py`: رسالة الصباح', '`report.py`: the message of the morning'), `"""report.py: what somebody reads in the morning: first what went wrong, then the large changes, and never an empty message.
python report.py book.sqlite 2027-01-02"""
import sys
from datetime import date

from book import Book, Event


def change(event: Event) -> float:
    """By how many percent did the price move? 0 for all other events."""
    return (float(event.now) / float(event.before) - 1) * 100 if event.what == "price" and event.before and event.now else 0.0


def worth_telling(event: Event, percent: float = 2, riyals: float = 1) -> bool:
    if event.what != "price":
        return True
    return abs(change(event)) >= percent and abs(float(event.now or 0) - float(event.before or 0)) >= riyals


def text(day: date, events: list[Event], checked: int, trouble: list[str]) -> str:
    lines = [f"Prices of {day.isoformat()}: {checked} products checked", *(f"! {line}" for line in trouble), ""]
    prices = sorted((e for e in events if e.what == "price" and worth_telling(e)), key=lambda e: -abs(change(e)))
    lines += [f"{change(e):+6.1f}%  {e.shop:6} {e.name:28} {e.before} -> {e.now}" for e in prices[:20]]
    if len(prices) > 20:
        lines.append(f"… and {len(prices) - 20} more")
    small = sum(e.what == "price" for e in events) - len(prices)
    if small:
        lines.append(f"{small} smaller changes are in the book.")
    for what, words in {"new": "new", "back": "back again", "gone": "gone"}.items():
        found = [f"{e.shop} {e.name}" for e in events if e.what == what]
        if found:
            lines.append(f"{len(found)} {words}: " + ", ".join(found[:5]) + (" …" if len(found) > 5 else ""))
    stock = [f"{e.shop} {e.name}: {'in stock' if e.now == '1' else 'sold out'}" for e in events if e.what == "stock"]
    lines += stock[:10]
    if not events:
        lines.append("Nothing has changed.")                       # so that silence can only mean that the program did not run
    return "\\n".join(lines).rstrip() + "\\n"


if __name__ == "__main__":
    day = date.fromisoformat(sys.argv[2])
    book = Book(sys.argv[1])
    print(text(day, book.events(day), book.db.execute("SELECT count(*) FROM product WHERE last_seen = ?", (day.isoformat(),)).fetchone()[0], []))`, { show: 1 })
  ],
  words: [
    W('change detection', 'معرفة أن شيئاً يهمك قد تغيّر', 'finding out that something that matters to you has changed', 'Change detection compares the values, and not the page.'),
    W('content hash', 'بصمة القيم التي تهمك، لا الصفحة كلها', 'a fingerprint of the values that matter, and not of the page', 'The content hash is the same, so nothing is written.'),
    W('recrawl', 'زيارة صفحة عرفناها من قبل', 'visiting a page that we already know', 'We recrawl the lists each night.'),
    W('adaptive interval', 'فترة بين زيارتين تتبع حركة الصفحة', 'a time between two visits that follows how often a page moves', 'With an adaptive interval we send a quarter of the requests.'),
    W('change report', 'رسالة قصيرة بما تغيّر وما تعطّل', 'a short message about what has changed and what broke', 'The change report comes at seven, even on a quiet day.'),
    W('scrapy', 'إطار عمل في Python لزحف المواقع', 'a Python framework for crawling sites', 'The team uses Scrapy for its sixty shops.')
  ],
  read: [
    R('Scrapy: Scrapy at a glance', 'https://docs.scrapy.org/en/latest/intro/overview.html', 'عنكبوت كامل في صفحة، وقائمة بما يعطيك الإطار. قارنها بملفاتك الأربعة.', 'A whole spider on one page, and a list of what the framework gives you. Compare it with your own files.'),
    R('Scrapy: AutoThrottle extension', 'https://docs.scrapy.org/en/latest/topics/autothrottle.html', 'كيف يضبط السرعة من زمن الجواب. اقرأ «How it works» فقط.', 'How it sets the speed from the time an answer takes. Read only “How it works”.')
  ],
  challenge: B('أضف إلى `book.py` دالة `history(url)` تعيد سطراً لكل فترة سعر: «من 1 يناير إلى 8 يناير: 84.50». الفترة الأخيرة تنتهي بـ `last_seen` لا باليوم. ثم اسأل نفسك: ماذا تقول الدالة عن منتج اختفى ثم عاد؟',
    'Add a function `history(url)` to `book.py` that returns a line for each time a price lasted: “from 1 January to 8 January: 84.50”. The last one ends at `last_seen`, and not today. Then ask yourself: what does your function say about a product that was gone and came back?'),
  quiz: [
    Q(B('لا صف جديد لمنتج في جدول الأسعار منذ 20 يوماً. ما معنى ذلك؟', 'There has been no new row for a product in the table of prices for 20 days. What does that mean?'), [B('لا يُعرف إلا مع `last_seen`', 'You need `last_seen` to know'), B('سعره لم يتغير، بالتأكيد', 'Its price has not changed, for certain'), B('المنتج اختفى من المتجر', 'The product is gone from the shop'), B('الزحف متوقف منذ 20 يوماً', 'The crawl has been down for 20 days')], B('الثلاثة كلها ممكنة. إن كان `last_seen` أمس فقد نظرنا والسعر كما هو. وإن كان قبل 20 يوماً فنحن لا نعرف.', 'All three are possible. If `last_seen` is yesterday, we looked and the price was the same. If it is 20 days ago, we do not know.')),
    Q(B('بصمة الصفحة تتغير كل ليلة، والسعر ثابت. ماذا تفعل؟', 'The fingerprint of a page changes each night, and the price does not. What do you do?'), [B('أحسب بصمة القيم المقروءة', 'Take the fingerprint of the values'), B('أستعمل بصمة أطول من SHA', 'Use a longer kind of fingerprint'), B('أطلب الصفحة مرتين كل ليلة', 'Ask for the page twice each night'), B('أحذف هذا المنتج من القائمة', 'Take this product off the list')], B('في الصفحة ساعة أو إعلان. البصمة صادقة، لكنها تجيب عن سؤال لم تسأله.', 'There is a clock or an advertisement on the page. The fingerprint is right, but it answers a question that you did not ask.')),
    Q(B('من يقرر أطول فترة بين زيارتين؟', 'Who decides the longest time between two visits?'), [B('من يحتاج إلى الخبر', 'Whoever needs the news'), B('سرعة جهازك وذاكرته', 'The speed and memory of your computer'), B('عدد المنتجات في المتجر', 'How many products the shop has'), B('إعداد SQLite الأصلي', 'The default setting of SQLite')], B('الحد الأعلى هو أقصى تأخير للخبر. هذا سؤال عن العمل: كم يوماً يمكن أن يتأخر دون أن يضر؟', 'The longest interval is the greatest delay of the news. That is a question about the business: how many days late does no harm?')),
    Q(B('لماذا نزور صفحات القوائم كل ليلة، مهما كانت هادئة؟', 'Why do we visit the pages of the lists each night, however quiet they are?'), [B('منها نعرف المنتج الجديد', 'They tell us of new products'), B('أسعارها أدق من صفحة المنتج', 'Their prices are more exact than those of the products'), B('لا بصمة لها في أي موقع', 'They have no fingerprint on any site'), B('الموقع يطلب ذلك في `robots.txt`', 'The site asks for that in `robots.txt`')], B('المنتج الذي لا تعرفه لا فترة له ولا صف. القائمة وحدها تخبرك أنه ظهر.', 'A product that you do not know has no interval and no row. Only a list can tell you that it is there.')),
    Q(B('الليلة أجاب 35% من منتجات متجر بـ `404`. ماذا يفعل البرنامج؟', 'Tonight 35% of the products of a shop answered with a `404`. What should the program do?'), [B('يتوقف وينادي إنساناً', 'Stop, and call a person'), B('يكتب أنها اختفت، فهذا ما قاله الموقع', 'Write that they are gone, as the site said so'), B('يحذفها من الجدول ليخف', 'Delete them, to make the table lighter'), B('يعيد السؤال 20 مرة فوراً', 'Ask 20 times more, at once')], B('متجر لا يفقد ثلث بضاعته في ليلة. الأرجح أن العناوين تغيّرت، والمنتجات كلها هناك بأسماء جديدة.', 'A shop does not lose a third of its goods in a night. Most likely the addresses have changed, and all of the products are there under new ones.')),
    Q(B('كتبت عنكبوت Scrapy في ملف واحد بلا إعدادات. ماذا يفعل مع `robots.txt`؟', 'You wrote a Scrapy spider in a single file, without settings. What does it do about `robots.txt`?'), [B('لا يسأل عنه أصلاً', 'It does not even ask for it'), B('يقرؤه ويلتزم به دائماً', 'It always reads it and keeps to it'), B('يقرؤه، ويكتب تحذيراً فقط', 'It reads it, and only writes a warning'), B('يتوقف حتى تعطيه إذناً', 'It stops until you give permission')], B('القيمة الأصلية `False`. و`True` تأتي من قالب `startproject`، لا من الإطار. الأدب قرارك أنت.', 'The default is `False`. The `True` comes from the template of `startproject`, and not from the framework. Good manners are up to you.')),
    T(B('الفترة الآن 4 أيام، وتغيّر السعر، ثم مرت ثلاث زيارات بلا تغيير. القاعدة: تغيّر ÷ 2، وإلا × 2، والحد الأعلى 8. كم الفترة؟', 'The interval is 4 days. The price changes, and then there are three visits without a change. The rule: a change ÷ 2, else × 2, and the longest is 8. How many days is the interval now?'), ['8'], B('4 ← 2 ← 4 ← 8 ← 8. الأخيرة كانت ستصير 16 لولا الحد.', '4, 2, 4, 8, 8. The last one would have been 16 without the limit.'), null, 'e = 4\nfor changed in (True, False, False, False):\n    e = max(1, e // 2) if changed else min(8, e * 2)\nprint(e)'),
    T(B('ما رمز الحالة الذي يقول: كانت الصفحة هنا، وحُذفت عمداً؟', 'Which status code says that a page was here, and was taken away on purpose?'), ['410', '410 Gone'], B('ومعه لا تحتاج إلى سؤال ثانٍ. لكن أكثر المتاجر ترسل `404` في الحالتين.', 'With this one you need not ask again. But most shops send a `404` in both cases.')),
    O(B('رتّب أسطر تقرير الصباح من الأهم.', 'Put the lines of the morning report in order, the most important first.'), [B('متجر لم نستطع أن نزوره', 'A shop that we could not visit'), B('أكبر تغييرات الأسعار', 'The largest changes of prices'), B('منتجات جديدة ومختفية', 'New products, and those that are gone'), B('عدد التغييرات الصغيرة', 'How many small changes there were')], B('ما تعطّل أولاً، لأنه يغيّر معنى كل ما بعده: متجر غائب من القائمة ليس متجراً هادئاً.', 'What broke comes first, as it changes the meaning of all the rest: a shop that is not in the list is not a quiet shop.'))
  ]
};
