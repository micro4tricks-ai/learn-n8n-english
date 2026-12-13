// Python week 34 — Scraping at scale, and its ethics.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const R = { run: 1 };
const T = { lang: 'text' };
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('الـ scraping على نطاق كبير وأخلاقياته', 'Scraping at scale, and its ethics'),
  goal: B('تجمع البيانات من آلاف الصفحات بمسؤولية: تحترم القانون والقواعد والسيرفر، وتزحف بأدب وبطابور منظم، وتقرأ بثبات وتكتشف عندما يتغير الموقع، وتخزّن وتعيد الزحف بذكاء.',
          'Collect data from thousands of pages responsibly: respect the law, the rules and the server, crawl politely with an organised queue, parse reliably and detect when the site changes, and store and recrawl smartly.'),
  days: [
    { title: B('القانون والأخلاق أولاً', 'Law and ethics first'),
      goal: B('تعرف متى يكون الـ scraping مسموحاً وكيف تنفّذه بمسؤولية.', 'Know when scraping is allowed and how to do it responsibly.'),
      learn: [
        L(B('أسئلة قبل البداية', 'Questions before starting'),
          B('(1) هل يوجد API رسمي؟ استخدمه. (2) هل تمنع شروط الموقع؟ احترمها. (3) هل في البيانات **personal data**؟ تنطبق القوانين (مثل GDPR وقانون حماية البيانات المصري). (4) هل على المحتوى **copyright**؟ جمع الحقائق ≠ نسخ المقالات والصور ونشرها. (5) هل ستضغط على سيرفر صغير؟ خفّف.', '(1) Is there an official API? Use it. (2) Do the site’s terms forbid it? Respect them. (3) Does the data contain **personal data**? Laws (like the GDPR and Egypt’s data protection law) apply. (4) Is the content under **copyright**? Collecting facts ≠ copying and republishing articles and images. (5) Will you strain a small server? Go gently.'),
          'API? → ToS? → personal data? → copyright? → server load? → then decide', T),
        L(B('robots.txt في الكود', 'robots.txt in code'),
          B('`urllib.robotparser` يقرأ robots.txt ويخبرك هل المسار مسموح لـ User-Agent الخاص بك أم لا، وفيه **crawl-delay** (الانتظار المطلوب بين الطلبات). robots.txt ليس قانوناً، لكن احترامه أقل ما يقتضيه الأدب.', '`urllib.robotparser` reads robots.txt and tells you whether a path is allowed for your User-Agent, and any **crawl-delay** (the requested wait between requests). robots.txt is not law, but respecting it is basic courtesy.'),
          'from urllib.robotparser import RobotFileParser\nrules = """User-agent: *\nDisallow: /admin/\nDisallow: /search\nCrawl-delay: 2\n"""\nrp = RobotFileParser()\nrp.parse(rules.splitlines())\nfor path in ["/products/1", "/admin/users", "/search?q=tea"]:\n    print(path, "allowed" if rp.can_fetch("MyShopBot/1.0", path) else "blocked")\nprint("crawl delay:", rp.crawl_delay("MyShopBot/1.0"))', R),
        L(B('عرّف نفسك', 'Identify yourself'),
          B('ضع User-Agent واضحاً فيه اسم البوت ووسيلة تواصل: `MyShopBot/1.0 (+mailto:you@example.com)`. إذا كانت لدى صاحب الموقع مشكلة يمكنه التواصل معك بدلاً من حظرك. ولا تتنكر كمتصفح عادي لتتهرب من الحظر.', 'Use a clear User-Agent with the bot’s name and a contact: `MyShopBot/1.0 (+mailto:you@example.com)`. If the site owner has a problem they can contact you instead of blocking you. And do not disguise yourself as a normal browser to dodge blocks.'),
          'HEADERS = {"User-Agent": "PriceWatchBot/1.0 (+mailto:ops@example.com)"}', T)
      ],
      practice: [
        B('طبّق الأسئلة الخمسة على موقع تريد الجمع منه.', 'Apply the five questions to a site you want to collect from.'),
        B('اقرأ robots.txt لـ 3 مواقع واختبر المسارات بـ robotparser.', 'Read the robots.txt of 3 sites and test paths with robotparser.'),
        B('اكتب User-Agent لبوتك.', 'Write a User-Agent for your bot.'),
        B('اكتب سياسة scraping لمشروعك في 6 نقاط.', 'Write a 6-point scraping policy for your project.')
      ],
      words: [
        W('robotparser', 'موديول يقرأ قواعد robots.txt', 'a module that reads robots.txt rules', 'Check every URL with robotparser.'),
        W('crawl-delay', 'الانتظار المطلوب بين الطلبات', 'the requested wait between requests', 'The crawl-delay is two seconds.'),
        W('copyright', 'حقوق الملكية للمحتوى', 'ownership rights over content', 'Do not republish articles under copyright.'),
        W('personal data', 'بيانات تُعرّف بشخص', 'data identifying a person', 'Avoid collecting personal data.'),
        W('bot identity', 'اسم البوت ووسيلة التواصل في الطلب', 'the bot’s name and contact in the request', 'State your bot identity in the User-Agent.')
      ],
      read: ['lib:Google: robots.txt introduction', { lib: 'The Python Standard Library', what: B('اقرأ urllib.robotparser.', 'Read urllib.robotparser.') }],
      challenge: B('اكتب «فاحص أهلية» يأخذ موقعاً ومسارات: يقرأ robots.txt، ويطبّق crawl-delay، ويطبع checklist الأسئلة الخمسة لتملأها قبل أي زحف.', 'Write an «eligibility checker» that takes a site and paths: it reads robots.txt, applies the crawl-delay, and prints the five-question checklist for you to fill in before any crawl.'),
      quiz: [
        Q(B('يوجد API رسمي للبيانات:', 'There is an official API for the data:'), [['استخدمه', 'use it'], ['نفّذ scraping رغم ذلك', 'scrape anyway'], ['تجاهله', 'ignore it']], 0, B('أنظف وأثبت.', 'Cleaner and steadier.')),
        Q(B('crawl-delay: 2:', 'crawl-delay: 2:'), [['انتظر ثانيتين بين الطلبات', 'wait two seconds between requests'], ['طلبان في الثانية', 'two requests per second'], ['مساران ممنوعان', 'two blocked paths']], 0, B('أدب.', 'Courtesy.')),
        Q(B('User-Agent يتنكر كمتصفح ليتهرب من الحظر:', 'A User-Agent posing as a browser to dodge blocks:'), [['ممارسة سيئة', 'bad practice'], ['أفضل ممارسة', 'best practice'], ['مطلوب', 'required']], 0, B('عرّف نفسك.', 'Identify yourself.'))
      ] },

    { title: B('الزحف المؤدب', 'Polite crawling'),
      goal: B('تحضر آلاف الصفحات دون أن تضغط على السيرفر أو تُحظر.', 'Fetch thousands of pages without straining the server or getting blocked.'),
      learn: [
        L(B('حد لكل دومين', 'A limit per domain'),
          B('**polite crawling**: حد للطلبات لكل دومين (مثلاً طلب كل ثانية أو حسب crawl-delay)، وتوازٍ قليل (2–4) للدومين نفسه. **token bucket** طريقة جيدة: «رصيد» طلبات يمتلئ بمعدل ثابت، وكل طلب يأخذ واحداً.', '**Polite crawling**: a request limit per domain (e.g. one request per second, or by crawl-delay), and low concurrency (2–4) for the same domain. A **token bucket** is a neat method: a «balance» of requests refills at a steady rate, and each request spends one.'),
          'import time\n\nclass TokenBucket:\n    def __init__(self, rate, capacity):\n        self.rate, self.capacity = rate, capacity\n        self.tokens, self.last = capacity, time.monotonic()\n    def take(self):\n        while True:\n            now = time.monotonic()\n            self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.rate)\n            self.last = now\n            if self.tokens >= 1:\n                self.tokens -= 1\n                return\n            time.sleep((1 - self.tokens) / self.rate)\n\nbucket, start = TokenBucket(rate=5, capacity=2), time.monotonic()\nfor i in range(8):\n    bucket.take()\nprint(f"8 requests took {time.monotonic() - start:.1f}s at ~5/s")', R),
        L(B('الطلبات الشرطية', 'Conditional requests'),
          B('إذا لم تتغير الصفحة، فلا تنزّلها مرة أخرى: احفظ `ETag` و`Last-Modified` من الرد، وفي المرة التالية أرسل `If-None-Match` / `If-Modified-Since`. يرد السيرفر **304 Not Modified** بدون body — توفير لك وله.', 'If a page has not changed, do not download it again: save `ETag` and `Last-Modified` from the reply, and next time send `If-None-Match` / `If-Modified-Since`. The server answers **304 Not Modified** with no body — a saving for you and for it.'),
          'headers = {"If-None-Match": cache[url]["etag"]} if url in cache else {}\nr = client.get(url, headers=headers)\nif r.status_code == 304:\n    html = cache[url]["html"]           # unchanged, use the stored copy\nelse:\n    cache[url] = {"etag": r.headers.get("ETag"), "html": r.text}', T),
        L(B('علامات أنك بالغت', 'Signs you went too far'),
          B('429، أو 503 كثيرة، أو CAPTCHA، أو صارت الصفحات أبطأ = **توقف وخفّف**. استخدم backoff (أسبوع 27) واحترم Retry-After. ولا تحاول كسر CAPTCHA أو الالتفاف على الحظر بـ proxies كثيرة — هذه إشارة إلى أن الموقع لا يريدك.', '429s, many 503s, a CAPTCHA, or pages getting slower = **stop and slow down**. Use backoff (week 27) and respect Retry-After. Do not try to break CAPTCHAs or rotate many proxies to get round blocks — that is a sign the site does not want you.'),
          '429 / CAPTCHA → pause the domain 30 min → halve the rate → if it repeats, stop and reconsider', T)
      ],
      practice: [
        B('شغّل token bucket وغيّر المعدل.', 'Run the token bucket and change the rate.'),
        B('أنشئ كاش بـ ETag لـ 10 صفحات وقِس الـ 304.', 'Build an ETag cache for 10 pages and count the 304s.'),
        B('اكتب قاعدة «توقف وخفّف» لـ 429.', 'Write a «stop and slow down» rule for 429.'),
        B('أنشئ حداً بطلبين (2) متزامنين لكل دومين.', 'Limit concurrency to 2 requests per domain.')
      ],
      words: [
        W('polite crawling', 'زحف يحترم السيرفر وقواعده', 'crawling that respects the server and its rules', 'Polite crawling keeps you unblocked.'),
        W('token bucket', 'طريقة تحديد معدل برصيد يمتلئ', 'a rate-limiting method with a refilling balance', 'The token bucket allows 5 requests a second.'),
        W('per-domain limit', 'حد طلبات لكل موقع', 'a request limit per website', 'Set a per-domain limit of one per second.'),
        W('conditional request', 'طلب يقول «أرسل فقط إذا تغيّر»', 'a request saying «send only if changed»', 'A conditional request returned 304.'),
        W('etag', 'بصمة نسخة الصفحة من السيرفر', 'the server’s fingerprint of a page version', 'Store the ETag with the HTML.')
      ],
      read: [{ t: 'MDN: HTTP conditional requests', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests', what: B('اقرأ ETag و304.', 'Read about ETag and 304.') }, 'lib:Requests documentation'],
      challenge: B('أنشئ «جالباً مؤدباً»: token bucket لكل دومين، وcrawl-delay من robots.txt، وكاش ETag، وbackoff على 429، وتقرير (طلبات، 304، أخطاء) بعد 100 صفحة من books.toscrape.com.', 'Build a «polite fetcher»: a token bucket per domain, crawl-delay from robots.txt, an ETag cache, backoff on 429, and a report (requests, 304s, errors) after 100 pages of books.toscrape.com.'),
      quiz: [
        Q(B('304 Not Modified معناها:', '304 Not Modified means:'), [['الصفحة لم تتغير؛ استخدم نسختك', 'unchanged; use your copy'], ['الصفحة حُذفت', 'the page was deleted'], ['ممنوع', 'forbidden']], 0, B('توفير.', 'A saving.')),
        Q(B('ظهر CAPTCHA:', 'A CAPTCHA appeared:'), [['توقف وخفّف وراجع', 'stop, slow down and reconsider'], ['اخترقه', 'break it'], ['غيّر proxy', 'switch proxies']], 0, B('الموقع لا يريدك.', 'The site does not want you.')),
        Q(B('token bucket يضمن:', 'A token bucket ensures:'), [['معدل طلبات ثابت', 'a steady request rate'], ['بدون أخطاء', 'no errors'], ['كاش', 'caching']], 0, B('معدل.', 'A rate.'))
      ] },

    { title: B('معمارية الزاحف', 'Crawler architecture'),
      goal: B('تنظّم زحف آلاف الروابط دون تكرار ولا ضياع.', 'Organise a crawl of thousands of links without repeats or wandering.'),
      learn: [
        L(B('طابور الروابط', 'The URL frontier'),
          B('**URL frontier** = طابور الروابط التي لم تزرها بعد، و**visited set** = التي زرتها. كل صفحة تُنتج روابط جديدة ← تُنظَّف ← إذا لم تكن في visited تدخل الطابور. وحدّد **crawl depth** (عمق) ودومينات مسموحة حتى لا يضيع الزاحف في الإنترنت كله.', 'The **URL frontier** = the queue of links still to visit, and the **visited set** = those already visited. Each page yields new links → they are normalised → if not visited, they join the queue. Set a **crawl depth** and allowed domains so the crawler does not wander across the whole web.'),
          'from collections import deque\nfrom urllib.parse import urljoin, urlparse\n\nsite = {"/": ["/a", "/b", "https://other.com/x"], "/a": ["/b", "/c"], "/b": ["/"], "/c": []}\nfrontier, visited = deque([("/", 0)]), set()\nwhile frontier:\n    url, depth = frontier.popleft()\n    if url in visited or depth > 2:\n        continue\n    visited.add(url)\n    for link in site.get(url, []):\n        absolute = urljoin("https://shop.example", link)\n        if urlparse(absolute).netloc == "shop.example":\n            frontier.append((urlparse(absolute).path, depth + 1))\nprint(sorted(visited))', R),
        L(B('تنظيف الروابط', 'Normalising URLs'),
          B('للصفحة الواحدة أشكال كثيرة: `?utm_source=fb`، `#reviews`، `/Products/1` و`/products/1/`. **url normalization**: احذف الـ fragment وبارامترات التتبع، ورتّب البقية، ووحّد الـ slash. بدون ذلك لن يمنع الـ visited set التكرار.', 'The same page has many forms: `?utm_source=fb`, `#reviews`, `/Products/1` and `/products/1/`. **URL normalisation**: drop the fragment and tracking parameters, sort the rest, and unify the slash. Without it the visited set will not stop repeats.'),
          'from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode\n\ndef normalize(url):\n    s = urlsplit(url)\n    query = sorted((k, v) for k, v in parse_qsl(s.query) if not k.startswith("utm_"))\n    path = s.path.rstrip("/") or "/"\n    return urlunsplit((s.scheme, s.netloc.lower(), path, urlencode(query), ""))\n\nfor u in ["https://Shop.example/p/1/?utm_source=fb&b=2&a=1#reviews", "https://shop.example/p/1?a=1&b=2"]:\n    print(normalize(u))', R),
        L(B('sitemaps وScrapy', 'Sitemaps and Scrapy'),
          B('قبل أن تزحف، انظر `sitemap.xml`: قائمة رسمية بكل الصفحات وتاريخ تعديلها — أسهل وأكثر أدباً من الزحف. وإذا كان المشروع كبيراً، فإن **Scrapy** إطار عمل فيه كل هذا جاهزاً: طابور، وحدود، وإعادة محاولة، و**item pipeline** للتنظيف والحفظ.', 'Before crawling, check `sitemap.xml`: an official list of every page with its modification date — easier and more polite than crawling. For a big project, **Scrapy** is a framework with all of this built in: a queue, limits, retries and an **item pipeline** for cleaning and saving.'),
          'import scrapy\n\nclass BooksSpider(scrapy.Spider):\n    name = "books"\n    start_urls = ["https://books.toscrape.com/"]\n    custom_settings = {"DOWNLOAD_DELAY": 1, "CONCURRENT_REQUESTS_PER_DOMAIN": 2, "ROBOTSTXT_OBEY": True}\n\n    def parse(self, response):\n        for book in response.css("article.product_pod"):\n            yield {"title": book.css("h3 a::attr(title)").get(), "price": book.css(".price_color::text").get()}\n        yield from response.follow_all(css="li.next a", callback=self.parse)', T)
      ],
      practice: [
        B('شغّل مثال الطابور وغيّر العمق.', 'Run the frontier example and change the depth.'),
        B('اكتب normalize لـ 6 أشكال روابط.', 'Write normalize for 6 link variants.'),
        B('اقرأ sitemap.xml لموقع وأخرج عدد الصفحات.', 'Read a site’s sitemap.xml and count its pages.'),
        B('شغّل spider Scrapy البسيط على books.toscrape.com.', 'Run the simple Scrapy spider on books.toscrape.com.')
      ],
      words: [
        W('url frontier', 'طابور الروابط التي لم تُزَر بعد', 'the queue of links still to visit', 'The URL frontier holds 3,000 links.'),
        W('visited set', 'مجموعة الروابط التي زيرت', 'the set of links already visited', 'Check the visited set before fetching.'),
        W('url normalization', 'توحيد أشكال الروابط', 'turning link variants into one form', 'URL normalization removed utm_ parameters.'),
        W('crawl depth', 'عدد الخطوات من صفحة البداية', 'the number of steps from the start page', 'Limit the crawl depth to 3.'),
        W('scrapy', 'إطار عمل scraping متكامل في بايثون', 'a full scraping framework in Python', 'Scrapy obeys robots.txt when configured.')
      ],
      read: [{ t: 'Scrapy tutorial', url: 'https://docs.scrapy.org/en/latest/intro/tutorial.html', what: B('اقرأ أول spider والـ settings.', 'Read the first spider and the settings.') }, 'lib:Books to Scrape'],
      challenge: B('ابنِ زاحفاً صغيراً: frontier بعمق 3، وnormalize، وvisited set، ودومين واحد، وrobots.txt، وtoken bucket — أو الشيء نفسه بـ Scrapy — على books.toscrape.com، وصدّر الكتب إلى CSV.', 'Build a small crawler: a frontier with depth 3, normalise, a visited set, one domain, robots.txt and a token bucket — or the same with Scrapy — on books.toscrape.com, exporting the books to CSV.'),
      quiz: [
        Q(B('بدون normalize:', 'Without normalisation:'), [['تُزار الصفحة نفسها عدة مرات', 'the same page is visited several times'], ['أسرع', 'faster'], ['لا يوجد فرق', 'no difference']], 0, B('أشكال كثيرة.', 'Many forms.')),
        Q(B('crawl depth يمنع:', 'Crawl depth prevents:'), [['ضياع الزاحف', 'the crawler wandering off'], ['الأخطاء', 'errors'], ['الكاش', 'caching']], 0, B('حدود.', 'Limits.')),
        Q(B('قبل الزحف انظر:', 'Before crawling, check:'), [['sitemap.xml', 'sitemap.xml'], ['favicon', 'the favicon'], ['الإعلانات', 'the ads']], 0, B('قائمة رسمية.', 'An official list.'))
      ] },

    { title: B('قراءة ثابتة ومراقبة التغيير', 'Robust parsing and change detection'),
      goal: B('لا يُنتج الـ parser بيانات خاطئة بصمت عندما يتغيّر الموقع.', 'Stop the parser from quietly producing wrong data when the site changes.'),
      learn: [
        L(B('تحقق من العناصر', 'Validate the items'),
          B('كل item جُمع يمر على تحقق (dataclass أو Pydantic): هل السعر رقم موجب؟ هل العنوان غير فارغ؟ هل شكل الرابط صحيح؟ الـ item الفاشل يذهب إلى quarantine مع الـ HTML الخاص به لكي تفهم السبب.', 'Every collected item passes validation (a dataclass or Pydantic): is the price a positive number? the title not empty? the link well formed? A failing item goes to quarantine with its HTML so you can see why.'),
          'from html.parser import HTMLParser\n\nclass PriceParser(HTMLParser):\n    def __init__(self):\n        super().__init__(); self.in_price = False; self.prices = []\n    def handle_starttag(self, tag, attrs):\n        self.in_price = ("class", "price_color") in attrs\n    def handle_data(self, data):\n        if self.in_price and data.strip():\n            self.prices.append(data.strip()); self.in_price = False\n\nhtml = \'<p class="price_color">£51.77</p><p class="price_color">£ —</p><p class="price_color">£13.99</p>\'\np = PriceParser(); p.feed(html)\nfor raw in p.prices:\n    try:\n        print("ok", float(raw.lstrip("£ ")))\n    except ValueError:\n        print("quarantine", repr(raw))', R),
        L(B('نسبة النجاح', 'The parse rate'),
          B('**parse rate** = نسبة الصفحات التي قُرئت كلها بشكل صحيح. إذا كانت 99% وأصبحت 40% فجأة، فقد غيّر الموقع شكله — نبّه وأوقف بدلاً من أن تملأ قاعدة البيانات بالفراغات. هذا أهم مقياس في أي scraper.', 'The **parse rate** = the share of pages parsed fully and correctly. If it was 99% and suddenly drops to 40%, the site changed its layout — alert and stop instead of filling the database with blanks. This is the most important metric of any scraper.'),
          'pages 500 · parsed ok 205 → parse rate 41% (normal 99%) → ALERT "layout changed?" → pause', T),
        L(B('اكتشاف التغيير', 'Detecting change'),
          B('**change detection**: احسب **content hash** للجزء المهم من الصفحة (السعر، الوصف)، وقارنه بالمرة السابقة. إذا تغير، فسجّل التغيير (السعر من كم إلى كم). هذا أساس أدوات «تتبّع الأسعار».', '**Change detection**: compute a **content hash** of the important part of the page (price, description), and compare it with last time. If it changed, record the change (the price from what to what). This is the basis of «price watch» tools.'),
          'import hashlib, json\n\ndef fingerprint(item):\n    return hashlib.sha256(json.dumps(item, sort_keys=True).encode()).hexdigest()[:12]\n\nold = {"title": "Tea 250g", "price": 51.77}\nnew = {"title": "Tea 250g", "price": 49.99}\nif fingerprint(old) != fingerprint(new):\n    print(f"changed: price {old[\'price\']} → {new[\'price\']}")', R)
      ],
      practice: [
        B('أنشئ validation لكل item واعزل الفاشل.', 'Validate every item and quarantine failures.'),
        B('احسب parse rate لكل تشغيل واحفظه.', 'Compute the parse rate per run and save it.'),
        B('أنشئ تنبيهاً إذا نزل parse rate تحت 90%.', 'Alert when the parse rate drops below 90%.'),
        B('ابنِ change detection للأسعار بـ hash.', 'Build price change detection with a hash.')
      ],
      words: [
        W('parse rate', 'نسبة الصفحات التي قُرئت بشكل صحيح', 'the share of pages parsed correctly', 'The parse rate fell to 41%.'),
        W('layout change', 'تغيير شكل صفحة الموقع', 'a change in a site’s page structure', 'A layout change broke the price selector.'),
        W('change detection', 'اكتشاف أن المحتوى تغيّر', 'noticing that content has changed', 'Change detection found 12 new prices.'),
        W('content hash', 'بصمة لمحتوى معيّن', 'a fingerprint of some content', 'Compare the content hash with yesterday’s.'),
        W('html.parser', 'parser HTML في المكتبة القياسية', 'the HTML parser in the standard library', 'html.parser needs no installation.')
      ],
      read: ['lib:Beautiful Soup documentation', { lib: 'Quotes to Scrape', what: B('جرّب الـ parser على صفحاته.', 'Try your parser on its pages.') }],
      challenge: B('أضف إلى الزاحف: validation وquarantine، وparse rate لكل تشغيل بتنبيه تحت 90%، وchange detection للأسعار — وجرّب تغيير HTML صفحة محفوظة عمداً وانظر التنبيه.', 'Add to the crawler: validation and quarantine, a parse rate per run with an alert below 90%, and price change detection — then deliberately change a saved page’s HTML and see the alert.'),
      quiz: [
        Q(B('parse rate نزل فجأة:', 'The parse rate suddenly dropped:'), [['غالباً تغيّر الموقع؛ نبّه وأوقف', 'the site probably changed; alert and pause'], ['طبيعي', 'normal'], ['زد السرعة', 'speed up']], 0, B('أهم مقياس.', 'The key metric.')),
        Q(B('item فشل في التحقق:', 'An item failed validation:'), [['quarantine مع HTML', 'quarantine with its HTML'], ['احفظه بشكل عادي', 'save it anyway'], ['تجاهل', 'ignore it']], 0, B('للفهم.', 'To understand why.')),
        Q(B('content hash يُستخدم لـ:', 'A content hash is used for:'), [['اكتشاف التغيير', 'detecting change'], ['التشفير', 'encryption'], ['الدخول', 'logging in']], 0, B('بصمة.', 'A fingerprint.'))
      ] },

    { title: B('التخزين وإعادة الزحف', 'Storage and recrawling'),
      goal: B('تخزّن بشكل صحيح وتعيد زحف ما تغيّر فقط.', 'Store properly and recrawl only what changed.'),
      learn: [
        L(B('خزّن الخام', 'Store the raw HTML'),
          B('مثل ETL: احفظ الـ HTML الخام (مضغوطاً) بالتاريخ والرابط، والبيانات المستخرجة في جدول. إذا حسّنت الـ parser، تعيد الاستخراج من الخام دون زحف جديد. وهذا يقلل الضغط على الموقع.', 'Like ETL: save the raw HTML (compressed) with the date and URL, and the extracted data in a table. If you improve the parser, re-extract from the raw copies without crawling again. This also reduces load on the site.'),
          'import gzip, hashlib\nfrom pathlib import Path\n\ndef save_raw(url, html, day="2026-10-03"):\n    name = hashlib.sha1(url.encode()).hexdigest()[:16] + ".html.gz"\n    path = Path("raw") / day / name\n    path.parent.mkdir(parents=True, exist_ok=True)\n    path.write_bytes(gzip.compress(html.encode()))\n    return path\n\np = save_raw("https://books.toscrape.com/", "<html>…</html>" * 100)\nprint(p.as_posix(), p.stat().st_size, "bytes")', R),
        L(B('جدولة إعادة الزحف', 'Scheduling recrawls'),
          B('**recrawl** ذكي: الصفحات التي تتغير كثيراً (الأسعار) كل يوم، والثابتة (صفحة «من نحن») كل شهر. احسب لكل رابط «آخر تغيير» وعدّل المعدل تلقائياً: إذا لم تتغير 5 مرات، فقلّل الزيارات.', 'A smart **recrawl**: pages that change often (prices) daily, stable ones (an «about» page) monthly. Track each URL’s «last change» and adjust its rate automatically: if it did not change 5 times in a row, visit less often.'),
          'next_visit = last_visit + interval\nchanged → interval = max(1 day, interval / 2)\nunchanged → interval = min(30 days, interval * 1.5)', T),
        L(B('التصدير والتسليم', 'Exporting and delivering'),
          B('العميل يريد النتيجة لا الـ scraper: صدّر CSV/XLSX أو جدول Postgres أو Google Sheet، بأعمدة واضحة وتاريخ الجمع والمصدر. وتقرير التغييرات («12 سعراً انخفض، 3 منتجات اختفت») غالباً هو أهم شيء بالنسبة إليه.', 'The client wants results, not the scraper: export CSV/XLSX, a Postgres table or a Google Sheet, with clear columns, the collection date and the source. A change report («12 prices dropped, 3 products disappeared») is often what matters most to them.'),
          'price_changes_2026-10-03.csv: product, old_price, new_price, change_pct, url, collected_at', T)
      ],
      practice: [
        B('احفظ HTML خام مضغوط لـ 50 صفحة.', 'Save compressed raw HTML for 50 pages.'),
        B('أعد الاستخراج من الخام بعد تعديل الـ parser.', 'Re-extract from the raw copies after changing the parser.'),
        B('أنشئ جدولة إعادة زحف متكيفة.', 'Implement adaptive recrawl scheduling.'),
        B('صدّر تقرير تغييرات CSV.', 'Export a change report as CSV.')
      ],
      words: [
        W('raw html', 'نص الصفحة كما وصل', 'the page source exactly as received', 'Keep the raw HTML for re-parsing.'),
        W('recrawl', 'زيارة صفحة مرة أخرى بعد فترة', 'visiting a page again later', 'Recrawl price pages daily.'),
        W('adaptive interval', 'فترة تتغير حسب تغيّر الصفحة', 'an interval that adapts to how often a page changes', 'The adaptive interval grew to 20 days.'),
        W('change report', 'تقرير بالأشياء التي تغيرت', 'a report of what changed', 'The client reads the change report every morning.'),
        W('gzip', 'ضغط ملفات شائع', 'a common file compression format', 'gzip shrinks HTML by 80%.')
      ],
      read: [{ lib: 'The Python Standard Library', what: B('اقرأ gzip وhashlib.', 'Read gzip and hashlib.') }, 'lib:Books to Scrape'],
      challenge: B('أكمل «متابع الأسعار»: خام مضغوط، واستخراج قابل للإعادة، وchange detection، وإعادة زحف متكيفة، وتقرير تغييرات يومي يُرسل على تليجرام أو البريد.', 'Finish the «price watcher»: compressed raw storage, repeatable extraction, change detection, adaptive recrawling, and a daily change report sent by Telegram or email.'),
      quiz: [
        Q(B('لماذا نخزّن الـ HTML الخام؟', 'Why store the raw HTML?'), [['نعيد الاستخراج دون زحف', 'to re-extract without crawling again'], ['للزينة', 'for decoration'], ['مطلوب قانوناً', 'it is legally required']], 0, B('أقل ضغط.', 'Less load.')),
        Q(B('صفحة لا تتغير أبداً:', 'A page that never changes:'), [['قلّل زيارتها', 'visit it less often'], ['زرها كل دقيقة', 'visit every minute'], ['احذفها', 'delete it']], 0, B('adaptive.', 'Adaptive.')),
        Q(B('ما يريده العميل غالباً:', 'What the client usually wants:'), [['تقرير التغييرات', 'the change report'], ['كود الزاحف', 'the crawler code'], ['الـ logs', 'the logs']], 0, B('نتيجة.', 'Results.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('جمع بيانات كبير ومسؤول وموثوق.', 'Large, responsible, reliable data collection.'),
      review: [
        B('القانون والأخلاق: API، الشروط، البيانات الشخصية، الحقوق، robots.txt، والهوية.', 'Law and ethics: APIs, terms, personal data, copyright, robots.txt and identity.'),
        B('الزحف المؤدب: token bucket، الطلبات الشرطية، وعلامات التوقف.', 'Polite crawling: the token bucket, conditional requests and signs to stop.'),
        B('المعمارية: frontier، normalize، العمق، sitemaps، وScrapy.', 'Architecture: the frontier, normalisation, depth, sitemaps and Scrapy.'),
        B('القراءة الثابتة: validation، parse rate، وchange detection.', 'Robust parsing: validation, the parse rate and change detection.'),
        B('التخزين الخام وإعادة الزحف المتكيفة والتقارير.', 'Raw storage, adaptive recrawling and reports.')
      ],
      project: B('ابنِ «متابع أسعار» مسؤولاً لموقع تدريب (books.toscrape.com): فاحص أهلية، وزاحف مؤدب (robots، token bucket، ETag)، وfrontier وnormalize، وvalidation وparse rate بتنبيه، وخام مضغوط، وchange detection، وإعادة زحف متكيفة، وتقرير تغييرات يومي — مع README فيه سياسة الـ scraping.', 'Build a responsible «price watcher» for a practice site (books.toscrape.com): an eligibility checker, a polite crawler (robots, token bucket, ETag), a frontier and normalisation, validation and a parse rate with alerts, compressed raw storage, change detection, adaptive recrawling and a daily change report — with a README stating your scraping policy.'),
      test: [
        Q(B('أول سؤال قبل الـ scraping:', 'The first question before scraping:'), [['هل يوجد API رسمي؟', 'is there an official API?'], ['أسرع لغة؟', 'which language is fastest?'], ['كم proxy؟', 'how many proxies?']], 0, B('أنظف.', 'Cleaner.')),
        Q(B('robots.txt:', 'robots.txt:'), [['قواعد الموقع للبوتات؛ احترمها', 'the site’s rules for bots; respect them'], ['ملف سري', 'a secret file'], ['قانون دولي', 'international law']], 0, B('أدب.', 'Courtesy.')),
        Q(B('User-Agent جيد:', 'A good User-Agent:'), [['اسم البوت ووسيلة تواصل', 'the bot’s name and a contact'], ['متصفح متنكر', 'a disguised browser'], ['فارغ', 'empty']], 0, B('شفافية.', 'Transparency.')),
        Q(B('token bucket:', 'A token bucket:'), [['يحدد معدل الطلبات', 'limits the request rate'], ['يخزّن الصفحات', 'stores pages'], ['يكسر CAPTCHA', 'breaks CAPTCHAs']], 0, B('معدل.', 'A rate.')),
        Q(B('If-None-Match مع ETag:', 'If-None-Match with an ETag:'), [['يُرجع 304 إذا لم يوجد تغيير', 'returns 304 if nothing changed'], ['يحذف الصفحة', 'deletes the page'], ['يسجّل الدخول', 'logs in']], 0, B('توفير.', 'A saving.')),
        Q(B('429 متكرر:', 'Repeated 429s:'), [['توقف وخفّف', 'pause and slow down'], ['زد التوازي', 'increase concurrency'], ['غيّر الـ IP', 'change IP']], 0, B('احترام.', 'Respect.')),
        Q(B('visited set يمنع:', 'The visited set prevents:'), [['زيارة الصفحة نفسها مرة أخرى', 'visiting the same page again'], ['الأخطاء', 'errors'], ['البطء', 'slowness']], 0, B('مع normalize.', 'With normalisation.')),
        Q(B('utm_source في الرابط:', 'utm_source in a link:'), [['يُحذف في normalize', 'is removed during normalisation'], ['مهم للصفحة', 'is essential to the page'], ['يتضاعف', 'is doubled']], 0, B('تتبع.', 'Tracking.')),
        Q(B('Scrapy يوفّر:', 'Scrapy provides:'), [['طابور وحدود وإعادة وpipelines جاهزة', 'a queue, limits, retries and pipelines built in'], ['متصفح ظاهر', 'a visible browser'], ['قاعدة بيانات', 'a database']], 0, B('إطار عمل.', 'A framework.')),
        Q(B('parse rate 40% بعد 99%:', 'A parse rate of 40% after 99%:'), [['تغيّر الموقع غالباً', 'the site probably changed'], ['كل شيء جيد', 'fine'], ['أسرع', 'faster']], 0, B('نبّه.', 'Alert.')),
        Q(B('change detection يستخدم:', 'Change detection uses:'), [['content hash', 'a content hash'], ['كلمة سر', 'a password'], ['screenshot فقط', 'only screenshots']], 0, B('بصمة.', 'A fingerprint.')),
        Q(B('إعادة الزحف الذكية:', 'Smart recrawling:'), [['حسب سرعة تغيّر الصفحة', 'based on how often a page changes'], ['كل صفحة كل دقيقة', 'every page every minute'], ['مرة في السنة', 'once a year']], 0, B('adaptive.', 'Adaptive.'))
      ] }
  ]
};
