// n8n week 15 — Scraping and HTML.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('الـ Scraping وHTML', 'Scraping and HTML'),
  goal: B('تقرأ صفحات الويب بـ n8n بشكل محترم وقانوني: تفهم HTML، وتستخرج البيانات بـ CSS selectors، وتجد الـ API المخفي في المواقع الديناميكية، وتراقب تغيّر الأسعار والصفحات.',
          'Read web pages with n8n respectfully and legally: understand HTML, extract data with CSS selectors, find the hidden API behind dynamic sites, and monitor prices and page changes.'),
  days: [
    { title: B('HTML بسرعة', 'HTML in a hurry'),
      goal: B('تقرأ بنية صفحة HTML وتجد العنصر الذي تحتاج إليه بـ DevTools.', 'Read the structure of an HTML page and find the element you need with DevTools.'),
      learn: [
        { h: B('العناصر والخصائص', 'Elements and attributes'),
          p: B('الصفحة شجرة عناصر: `<div class="product"><h2>Name</h2><span class="price">99</span></div>`. كل عنصر له tag وقد تكون له attributes مثل class وid وhref.', 'A page is a tree of elements: `<div class="product"><h2>Name</h2><span class="price">99</span></div>`. Each element has a tag and may have attributes such as class, id and href.'),
          ex: '<a href="/p/42" class="title">Laptop</a>\ntag: a · attributes: href, class · text: Laptop' },
        { h: B('Inspect', 'Inspect'),
          p: B('في المتصفح: انقر بالزر الأيمن على الشيء ← Inspect. سترى العنصر في الـ HTML والـ class الخاص به. هذه أول خطوة في أي scraping.', 'In the browser: right-click the thing → Inspect. You\'ll see the element in the HTML and its class. That\'s the first step of any scraping.'),
          ex: 'Right-click price → Inspect → <span class="price">' },
        { h: B('class وid', 'class and id'),
          p: B('id فريد في الصفحة (#main)، وclass يتكرر لعناصر كثيرة (.product). الـ scraping غالباً يستهدف class المتكرر لكي يحضر قائمة.', 'An id is unique on the page (#main); a class repeats across many elements (.product). Scraping usually targets the repeated class to get a list.'),
          ex: '#header (one)   .product (many)' }
      ],
      practice: [
        B('افتح صفحة منتجات ونفّذ Inspect على الاسم والسعر والصورة.', 'Open a product page and Inspect the name, price and image.'),
        B('اكتب الـ tag والـ class لكل واحد.', 'Write down the tag and class of each.'),
        B('حل أول 10 مستويات في CSS Diner.', 'Complete the first 10 levels of CSS Diner.'),
        B('نزّل HTML صفحة بـ HTTP Request وشاهده.', 'Fetch a page\'s HTML with HTTP Request and look at it.')
      ],
      words: ['tag / element', 'attribute',
        { t: 'DOM tree', m: B('بنية الصفحة كشجرة عناصر متداخلة', 'the page structure as a tree of nested elements'), ex: 'html > body > div > span' },
        { t: 'class / id', m: B('أسماء للعناصر: class يتكرر، وid فريد', 'element names: a class repeats, an id is unique'), ex: '.product, #main' },
        { t: 'Inspect (DevTools)', m: B('أداة المتصفح التي ترى بها HTML أي عنصر', 'the browser tool that shows an element\'s HTML'), ex: 'Right-click → Inspect' }],
      read: ['lib:CSS Diner', 'lib:MDN: Structuring content with HTML'],
      challenge: B('اختر 3 مواقع مختلفة واكتب لكل واحد: العنصر الذي فيه القائمة، والـ selectors للاسم والسعر والرابط.', 'Pick 3 different sites and write for each: the element containing the list, and the selectors for name, price and link.'),
      quiz: [
        { q: B('هل class يتكرر أم فريد؟', 'Does a class repeat or is it unique?'), o: [B('يتكرر', 'it repeats'), B('فريد', 'unique'), B('ممنوع', 'forbidden')], a: 0, why: B('id هو الفريد.', 'id is unique.') },
        { q: B('أول خطوة في scraping:', 'The first step of scraping:'), o: [B('Inspect للعنصر', 'Inspect the element'), B('تكتب regex', 'write a regex'), B('تشتري API', 'buy an API')], a: 0, why: B('تعرف الـ HTML.', 'Learn the HTML.') },
        { q: B('في `<a href="/p/42">`، href هو:', 'In `<a href="/p/42">`, href is:'), o: ['an attribute', 'a tag', 'text'], a: 0, why: B('خاصية.', 'An attribute.') }
      ] },

    { title: B('CSS selectors وHTML node', 'CSS selectors and the HTML node'),
      goal: B('تستخرج قائمة بيانات من صفحة بـ HTML node وselectors.', 'Extract a list of data from a page with the HTML node and selectors.'),
      learn: [
        { h: B('الـ selectors', 'Selectors'),
          p: B('`.product` كل عناصر هذا الـ class، `.product h2` العنوان داخل كل منتج، `a[href]` الروابط، `li:nth-child(2)` ثاني عنصر، `#price` بالـ id.', '`.product` every element with that class, `.product h2` the heading inside each product, `a[href]` links, `li:nth-child(2)` the second item, `#price` by id.'),
          ex: '.product .price\n.product a::attr(href) → in n8n: Attribute = href' },
        { h: B('HTML node: Extract HTML Content', 'HTML node: Extract HTML Content'),
          p: B('HTTP Request يحضر الصفحة ← HTML node ← Extract HTML Content: لكل حقل key وselector وReturn Value (Text أو Attribute أو HTML) وReturn Array إذا كانت هناك عدة نتائج.', 'HTTP Request fetches the page → HTML node → Extract HTML Content: for each field a key, a selector, a return value (Text, Attribute or HTML) and Return Array for multiple results.'),
          ex: 'names:  .product h2   Text      Return Array\nprices: .product .price Text   Return Array\nlinks:  .product a     Attribute href  Return Array' },
        { h: B('من arrays إلى items', 'From arrays to items'),
          p: B('ستظهر arrays (أسماء، أسعار، روابط). حوّلها إلى items: Code مع map على الـ index، أو Split Out إذا كانت array واحدة من objects.', 'You get arrays (names, prices, links). Turn them into items: a Code node mapping by index, or Split Out when it\'s one array of objects.'),
          ex: 'return $json.names.map((n, i) => ({ json: { name: n, price: $json.prices[i], link: $json.links[i] } }));' }
      ],
      practice: [
        B('اسحب قائمة من books.toscrape.com (موقع للتدريب): العنوان والسعر.', 'Scrape a list from books.toscrape.com (a practice site): title and price.'),
        B('استخرج الروابط كـ Attribute href.', 'Extract links as the href attribute.'),
        B('حوّل الـ arrays إلى items.', 'Turn the arrays into items.'),
        B('نظّف السعر (أزل العملة وحوّله إلى رقم).', 'Clean the price (remove the currency and make it a number).')
      ],
      words: ['CSS selector', 'HTML node',
        { t: 'Extract HTML Content', m: B('عملية HTML node تستخرج بيانات بـ selectors', 'the HTML node operation that extracts data with selectors'), ex: 'key + selector + return value' },
        { t: 'Return Array', m: B('خيار يرجع كل النتائج وليس أول واحدة', 'an option that returns every match, not just the first'), ex: 'All product names' },
        { t: 'nth-child', m: B('selector لعنصر حسب ترتيبه', 'a selector for an element by its position'), ex: 'li:nth-child(2)' }],
      read: [{ t: 'Books to Scrape (practice site)', url: 'https://books.toscrape.com/', what: B('موقع مصمم خصيصاً للتدريب على الـ scraping.', 'A site built specifically for scraping practice.') }, 'lib:CSS Diner'],
      challenge: B('أنشئ scraper لـ books.toscrape.com يحضر كل الصفحات (pagination)، ويحفظ العنوان والسعر والتقييم والتوفر في Sheet.', 'Build a scraper for books.toscrape.com that goes through every page (pagination) and saves title, price, rating and availability to a sheet.'),
      quiz: [
        { q: B('العنوان داخل كل منتج:', 'The heading inside each product:'), o: ['.product h2', 'h2.product.all', '#product'], a: 0, why: B('المسافة = داخل.', 'A space = inside.') },
        { q: B('تستخرج رابط من <a>:', 'Extract a link from <a>:'), o: ['Attribute: href', 'Text', 'HTML'], a: 0, why: B('الرابط في href.', 'The link is in href.') },
        { q: B('تريد كل النتائج وليس أول واحدة:', 'You want every result, not the first:'), o: ['Return Array', 'Execute Once', 'Limit'], a: 0, why: B('array.', 'An array.') }
      ] },

    { title: B('الأخلاق والقانون', 'Ethics and legality'),
      goal: B('تنفّذ scraping بشكل محترم: تقرأ robots.txt والشروط، ولا تضغط على الموقع، ولا تأخذ بيانات شخصية.', 'Scrape respectfully: check robots.txt and the terms, don\'t overload the site, and don\'t take personal data.'),
      learn: [
        { h: B('قبل ما تبدأ', 'Before you start'),
          p: B('هل يوجد API رسمي؟ استخدمه. اقرأ robots.txt (`/robots.txt`) والشروط (Terms of Service). مواقع كثيرة تمنع الـ scraping، وهذا قد يعرّضك أو يعرّض عميلك لمشاكل.', 'Is there an official API? Use it. Check robots.txt (`/robots.txt`) and the Terms of Service. Many sites forbid scraping, and that can cause trouble for you or your client.'),
          ex: 'User-agent: *\nDisallow: /checkout\nCrawl-delay: 10' },
        { h: B('لا تضغط', 'Be gentle'),
          p: B('طلب كل عدة ثوانٍ وليس 100 في الثانية. Wait بين الصفحات، وأحضر ما تحتاج إليه فقط، وفي أوقات الهدوء. عرّف نفسك بـ User-Agent واضح.', 'One request every few seconds, not 100 a second. Wait between pages, fetch only what you need, at quiet times. Identify yourself with a clear User-Agent.'),
          ex: 'User-Agent: MyPriceBot/1.0 (contact@example.com)' },
        { h: B('البيانات الشخصية', 'Personal data'),
          p: B('لا تجمع إيميلات وأرقام هاتف وبيانات أشخاص من المواقع. هذا غالباً مخالف لقوانين الخصوصية (مثل GDPR) ولشروط المواقع. اسحب بيانات عامة (أسعار، منتجات، أخبار).', 'Don\'t collect people\'s emails, phones and data from sites. That usually violates privacy laws (such as GDPR) and site terms. Scrape public data (prices, products, news).'),
          ex: '✓ product prices   ✗ user profiles and emails' }
      ],
      practice: [
        B('افتح robots.txt لـ 5 مواقع مشهورة واكتب المسموح والممنوع.', 'Open robots.txt for 5 well-known sites and write what\'s allowed and not.'),
        B('أضف Wait 3 ثوانٍ بين الصفحات في الـ scraper الخاص بك.', 'Add a 3-second Wait between pages in your scraper.'),
        B('ضع User-Agent واضحاً في HTTP Request.', 'Set a clear User-Agent in HTTP Request.'),
        B('اكتب «scraping policy» لنفسك في 5 قواعد.', 'Write your own 5-rule "scraping policy".')
      ],
      words: ['scraping', 'robots.txt',
        { t: 'Terms of Service', m: B('شروط استخدام الموقع', 'a site\'s rules of use'), ex: 'Check them before scraping.' },
        { t: 'User-Agent', m: B('header يعرّف البرنامج الذي يطلب', 'a header identifying the program making the request'), ex: 'MyPriceBot/1.0' },
        { t: 'crawl delay', m: B('مدة الانتظار بين الطلبات حتى لا تضغط على الموقع', 'the pause between requests so you don\'t overload a site'), ex: 'Crawl-delay: 10' }],
      read: [{ t: 'Google: Introduction to robots.txt', url: 'https://developers.google.com/search/docs/crawling-indexing/robots/intro', what: B('اقرأ كيف يعمل robots.txt.', 'Read how robots.txt works.') }],
      challenge: B('قبل أي scraper لعميل، أنشئ «checklist» فيها: API رسمي؟ robots.txt؟ الشروط؟ بيانات شخصية؟ السرعة؟ واستخدمها على مشروع.', 'Before any scraper for a client, make a checklist — official API? robots.txt? terms? personal data? speed? — and apply it to a project.'),
      quiz: [
        { q: B('للموقع API رسمي:', 'The site has an official API:'), o: [B('استخدم الـ API', 'use the API'), B('نفّذ scraping رغم ذلك', 'scrape anyway'), B('اسأل Google', 'ask Google')], a: 0, why: B('أكثر أماناً وثباتاً.', 'Safer and more stable.') },
        { q: B('100 طلب في الثانية لموقع صغير:', '100 requests per second to a small site:'), o: [B('خطأ وضاغط', 'wrong and harmful'), B('عادي', 'fine'), B('الأسرع أفضل', 'faster is better')], a: 0, why: B('Wait بين الطلبات.', 'Wait between requests.') },
        { q: B('تجمع إيميلات أشخاص من المواقع:', 'Collecting people\'s emails from sites:'), o: [B('غالباً مخالف للخصوصية', 'usually breaks privacy rules'), B('مسموح دائماً', 'always allowed'), B('فكرة كويسة', 'a good idea')], a: 0, why: B('GDPR والشروط.', 'GDPR and terms.') }
      ] },

    { title: B('المواقع الديناميكية', 'Dynamic sites'),
      goal: B('تتعامل مع مواقع تحمّل بياناتها بـ JavaScript: تجد الـ API المخفي، أو تستخدم متصفحاً.', 'Handle sites that load their data with JavaScript: find the hidden API, or use a browser.'),
      learn: [
        { h: B('الصفحة فارغة؟', 'An empty page?'),
          p: B('إذا أرجع HTTP Request HTML ليست فيه البيانات التي تراها في المتصفح، فالموقع يحمّلها بـ JavaScript لاحقاً.', 'If HTTP Request returns HTML without the data you see in the browser, the site loads it later with JavaScript.'),
          ex: 'Browser: 20 products\nHTTP Request HTML: <div id="app"></div>' },
        { h: B('الـ API المخفي', 'The hidden API'),
          p: B('DevTools ← Network ← Fetch/XHR ← حدّث الصفحة. ستجد طلباً يرجع JSON فيه البيانات. انسخه كـ cURL ونفّذ له Import في HTTP Request. أسهل وأنظف من HTML.', 'DevTools → Network → Fetch/XHR → reload. You\'ll find a request returning JSON with the data. Copy it as cURL and import it into HTTP Request. Easier and cleaner than HTML.'),
          ex: 'GET /api/products?page=1 → { "items": [ … ] }' },
        { h: B('متصفح headless', 'A headless browser'),
          p: B('إذا لم يوجد API واضح، تحتاج إلى متصفح يشغّل JavaScript (headless) مثل Browserless أو Puppeteer في Docker، وn8n يتصل به بـ HTTP. ثقيل ومكلّف، فهو آخر حل.', 'If there\'s no clear API, you need a browser that runs JavaScript (headless), such as Browserless or Puppeteer in Docker, called from n8n over HTTP. Heavy and costly, so a last resort.'),
          ex: 'n8n → HTTP Request → Browserless /content → rendered HTML → HTML node' }
      ],
      practice: [
        B('افتح موقعاً ديناميكياً وابحث عن طلب JSON في Network.', 'Open a dynamic site and find a JSON request in Network.'),
        B('انسخه كـ cURL ونفّذ له Import في n8n.', 'Copy it as cURL and import it into n8n.'),
        B('نفّذ pagination على الـ API المخفي.', 'Paginate the hidden API.'),
        B('اكتب مقارنة: HTML scraping مقابل hidden API مقابل headless browser.', 'Write a comparison: HTML scraping vs. hidden API vs. headless browser.')
      ],
      words: [
        { t: 'JavaScript-rendered page', m: B('صفحة تُملأ بالبيانات بعد أن يعمل JavaScript', 'a page filled with data after JavaScript runs'), ex: '<div id="app"></div>' },
        { t: 'Network tab', m: B('تبويب DevTools الذي يعرض كل الطلبات', 'the DevTools tab listing every request'), ex: 'Filter: Fetch/XHR' },
        { t: 'hidden API', m: B('API داخلي يستخدمه الموقع لبياناته', 'an internal API a site uses for its own data'), ex: '/api/products?page=1' },
        { t: 'headless browser', m: B('متصفح من غير شاشة يشغّل JavaScript', 'a browser without a window that runs JavaScript'), ex: 'Browserless, Puppeteer' },
        { t: 'Copy as cURL', m: B('خيار في DevTools ينسخ الطلب كأمر curl', 'a DevTools option that copies a request as a curl command'), ex: 'Right-click the request → Copy → Copy as cURL' }],
      read: [{ t: 'Chrome DevTools: Network', url: 'https://developer.chrome.com/docs/devtools/network', what: B('اقرأ «Inspect network activity».', 'Read "Inspect network activity".') }],
      challenge: B('اختر موقعاً ديناميكياً (عاماً ومسموحاً) وابحث عن الـ API المخفي الخاص به، وأنشئ workflow يحضر البيانات بـ pagination ويحفظها.', 'Pick a dynamic site (public and allowed), find its hidden API, and build a workflow that fetches the data with pagination and saves it.'),
      quiz: [
        { q: B('يرجع HTML خالياً من البيانات:', 'The HTML comes back without the data:'), o: [B('الموقع يحمّل بـ JavaScript', 'the site loads it with JavaScript'), B('الموقع متوقف', 'the site is down'), B('الـ selector خاطئ', 'the selector is wrong')], a: 0, why: B('ابحث عن الـ API.', 'Look for the API.') },
        { q: B('أسهل حل لموقع ديناميكي:', 'The easiest fix for a dynamic site:'), o: [B('الـ API المخفي من Network', 'the hidden API from Network'), B('headless browser دائماً', 'always a headless browser'), B('regex', 'regex')], a: 0, why: B('JSON نظيف.', 'Clean JSON.') },
        { q: B('headless browser:', 'A headless browser is:'), o: [B('آخر حل لأنه ثقيل', 'a last resort because it is heavy'), B('أول حل', 'the first choice'), B('مجاني وخفيف', 'free and light')], a: 0, why: B('موارد كثيرة.', 'Uses many resources.') }
      ] },

    { title: B('مراقبة الصفحات والأسعار', 'Monitoring pages and prices'),
      goal: B('تراقب تغيّر صفحة أو سعر وتبلّغ فقط عندما يحدث تغيير حقيقي.', 'Watch a page or price and alert only on a real change.'),
      learn: [
        { h: B('اكتشاف التغيير', 'Detecting change'),
          p: B('خزّن آخر قيمة (السعر، أو hash للجزء المهم من الصفحة) في Sheet أو Postgres. وقارن كل مرة: إذا تغيّرت، فبلّغ وحدّث القيمة المخزنة.', 'Store the last value (the price, or a hash of the important part of the page) in a sheet or Postgres. Each time, compare: if it changed, alert and update the stored value.'),
          ex: 'last_price 1200 → now 999 → alert "Price dropped 17%"' },
        { h: B('hash للمحتوى', 'Hashing content'),
          p: B('بدلاً من تخزين الصفحة كلها، احسب hash (Crypto node، SHA256) للجزء المهم فقط. إذا تغيّر الـ hash، فقد تغيّر المحتوى. واستبعد الأجزاء التي تتغيّر كل مرة (الوقت، الإعلانات).', 'Instead of storing the whole page, hash (Crypto node, SHA256) only the important part. If the hash changes, the content changed. Exclude parts that change every time (the time, ads).'),
          ex: 'HTML node (#terms) → Crypto SHA256 → compare with stored hash' },
        { h: B('التنبيه الذكي', 'Smart alerts'),
          p: B('لا تبلّغ عن أي تغيير صغير: ضع حداً (انخفض السعر أكثر من 10%)، واذكر القيمة القديمة والجديدة والفرق والرابط.', 'Don\'t alert on every tiny change: set a threshold (the price dropped more than 10%), and state the old and new value, the difference and the link.'),
          ex: '📉 Laptop X: 1,200 → 999 (−17%) · link' }
      ],
      practice: [
        B('أنشئ price tracker لـ 3 منتجات (من موقع تدريب أو API).', 'Build a price tracker for 3 products (from a practice site or an API).'),
        B('خزّن آخر سعر وقارن كل ساعة.', 'Store the last price and compare hourly.'),
        B('راقب جزءاً نصياً من صفحة بـ hash.', 'Watch a text section of a page with a hash.'),
        B('أضف حد 10% للتنبيه.', 'Add a 10% threshold for alerts.')
      ],
      words: [
        { t: 'change detection', m: B('اكتشاف أن صفحة أو قيمة تغيّرت', 'noticing that a page or value changed'), ex: 'Compare with the stored value.' },
        { t: 'content hash', m: B('بصمة قصيرة للمحتوى تتغيّر إذا تغيّر', 'a short fingerprint of content that changes when it does'), ex: 'SHA256 of #terms' },
        { t: 'price tracker', m: B('workflow يراقب الأسعار ويبلّغ', 'a workflow that watches prices and alerts'), ex: 'Alert when the price drops.' },
        { t: 'threshold', m: B('حد يجب أن يتجاوزه التغيير لكي تبلّغ', 'a limit a change must pass before alerting'), ex: '> 10% drop' },
        { t: 'stored state', m: B('آخر قيمة محفوظة لكي تقارن بها', 'the last saved value used for comparison'), ex: 'last_price in Postgres' }],
      read: [{ lib: 'n8n Workflow Templates', what: B('ابحث عن «price monitoring» أو «website change» وحلّل template.', 'Search for "price monitoring" or "website change" and study a template.') }],
      challenge: B('أنشئ «competitor watch»: 5 صفحات منتجات منافسين (مسموح بها)، كل 6 ساعات، تنبيه إذا تغيّر السعر أكثر من 5% أو نفد المنتج، وتقرير أسبوعي بالرسم البياني للأسعار.', 'Build a "competitor watch": 5 competitor product pages (where allowed), every 6 hours, alerting when a price moves more than 5% or a product sells out, plus a weekly report charting the prices.'),
      quiz: [
        { q: B('لكي تعرف أن الصفحة تغيّرت من غير أن تخزّنها كلها:', 'To know a page changed without storing all of it:'), o: ['a content hash', 'a screenshot', 'nothing'], a: 0, why: B('بصمة.', 'A fingerprint.') },
        { q: B('تنبيه على تغيير 0.1%:', 'Alerting on a 0.1% change:'), o: [B('ضوضاء؛ ضع threshold', 'noise; set a threshold'), B('ممتاز', 'excellent'), B('إجباري', 'required')], a: 0, why: B('alert fatigue.', 'alert fatigue.') },
        { q: B('stored state يُحفظ في:', 'Stored state is saved in:'), o: ['a sheet or Postgres', 'the browser', 'the HTML'], a: 0, why: B('للمقارنة.', 'For comparison.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. الأسبوع 16 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 16 opens when you score 70% or more.'),
      review: [
        B('tags وattributes وclass/id وInspect.', 'Tags, attributes, class/id and Inspect.'),
        B('CSS selectors وHTML node وReturn Array.', 'CSS selectors, the HTML node and Return Array.'),
        B('API رسمي أولاً، robots.txt، الشروط، الهدوء، ولا بيانات شخصية.', 'Official API first, robots.txt, terms, gentleness, and no personal data.'),
        B('المواقع الديناميكية: hidden API، Copy as cURL، headless.', 'Dynamic sites: hidden API, Copy as cURL, headless.'),
        B('المراقبة: stored state، hash، threshold.', 'Monitoring: stored state, hash, threshold.')
      ],
      project: B('ابنِ «market monitor» محترماً: يسحب بيانات عامة (أسعاراً أو أخباراً) من 3 مصادر مسموحة (واحد HTML، وواحد hidden API، وواحد RSS)، بهدوء وUser-Agent واضح، ويخزّنها في Postgres، ويبلّغ بالتغيير المهم فقط، مع تقرير أسبوعي. ومعه «scraping policy» في README.',
                 'Build a respectful "market monitor": it collects public data (prices or news) from 3 permitted sources (one HTML, one hidden API, one RSS), gently and with a clear User-Agent, stores it in Postgres, alerts only on important changes, and sends a weekly report. Include a "scraping policy" in the README.'),
      test: [
        { q: B('`#main` يختار:', '`#main` selects:'), o: [B('عنصر id=main', 'the element with id main'), B('كل class main', 'every main class'), B('tag main', 'the main tag')], a: 0, why: B('# = id.', '# = id.') },
        { q: B('`.product .price` يختار:', '`.product .price` selects:'), o: [B('السعر داخل كل منتج', 'the price inside each product'), B('المنتج فقط', 'only products'), B('أول سعر', 'the first price')], a: 0, why: B('داخل.', 'Inside.') },
        { q: B('Return Value للرابط:', 'The return value for a link:'), o: ['Attribute: href', 'Text', 'HTML'], a: 0, why: B('href.', 'href.') },
        { q: B('HTML node يحتاج قبله إلى:', 'The HTML node needs before it:'), o: [B('HTML من HTTP Request', 'HTML from HTTP Request'), B('Postgres', 'Postgres'), B('Wait', 'Wait')], a: 0, why: B('يقرأ HTML.', 'It reads HTML.') },
        { q: B('أين robots.txt؟', 'Where is robots.txt?'), o: ['/robots.txt', '/api', '/admin'], a: 0, why: B('جذر الموقع.', 'The site root.') },
        { q: B('User-Agent الواضح يفعل:', 'A clear User-Agent:'), o: [B('يعرّف البوت الخاص بك', 'identifies your bot'), B('يخفيك', 'hides you'), B('يسرّع', 'speeds up')], a: 0, why: B('شفافية.', 'Transparency.') },
        { q: B('البيانات المسموح لك بسحبها غالباً:', 'Data you may usually scrape:'), o: [B('أسعار ومنتجات عامة', 'public prices and products'), B('إيميلات الأشخاص', 'people\'s emails'), B('بيانات حسابات', 'account data')], a: 0, why: B('عامة وغير شخصية.', 'Public, not personal.') },
        { q: B('البيانات تظهر في المتصفح لكن ليست في HTML:', 'Data shows in the browser but not in the HTML:'), o: [B('JavaScript-rendered؛ ابحث عن API', 'JavaScript-rendered; look for an API'), B('الموقع يكذب', 'the site lies'), B('غيّر الـ selector', 'change the selector')], a: 0, why: B('Network tab.', 'The Network tab.') },
        { q: B('Copy as cURL يفيد في:', 'Copy as cURL helps to:'), o: [B('نقل الطلب لـ HTTP Request بسرعة', 'move the request into HTTP Request quickly'), B('حذف الطلب', 'delete the request'), B('تشفيره', 'encrypt it')], a: 0, why: B('Import cURL.', 'Import cURL.') },
        { q: B('headless browser:', 'A headless browser:'), o: [B('يشغّل JavaScript من غير شاشة', 'runs JavaScript without a screen'), B('ينفّذ OCR', 'does OCR'), B('قاعدة بيانات', 'is a database')], a: 0, why: B('Puppeteer.', 'Puppeteer.') },
        { q: B('تكتشف تغيير صفحة بكفاءة:', 'Detect a page change efficiently:'), o: ['hash the important part', 'store the whole page each time', 'guess'], a: 0, why: B('بصمة.', 'A fingerprint.') },
        { q: B('threshold في التنبيه:', 'A threshold in alerts:'), o: [B('حد يجب أن يتجاوزه التغيير', 'a limit the change must exceed'), B('موعد', 'a time'), B('كلمة المرور', 'a password')], a: 0, why: B('تقليل الضوضاء.', 'Less noise.') }
      ] }
  ]
};
