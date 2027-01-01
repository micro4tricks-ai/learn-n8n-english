// Python week 34, day 3 — the list of what is still to be visited: a queue and a set, one form for each address, traps without an end, redirects, and a list in a file that lives through a power cut.
// Checked 2027-01-01 with Python 3.14.10 and SQLite 3.50 against shops.py: crawl.py stopped after 25 pages and started again, and each page was asked for once.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ما بقي لأزوره: قائمة لا تنسى ولا تكرر', 'What is left to visit: a list that forgets nothing and repeats nothing'),
  goal: B('تمشي في موقع كامل فتزور كل صفحة مرة واحدة، مهما كُتب عنوانها، ولا تضيع في صفحات بلا نهاية، وتكمل بعد انقطاع الكهرباء من حيث وقفت.',
    'You walk through a whole site and visit each page once, however its address is written. You do not get lost in pages without an end, and after a power cut you go on from where you were.'),
  learn: [
    L(B('قائمتان: ما بقي، وما رأيت', 'Two lists: what is left, and what I have seen'),
      B('الزاحف كله حلقة من أربعة أسطر:\n\n1. خذ عنواناً من قائمة **ما بقي** (URL frontier).\n2. اقرأ الصفحة.\n3. من روابطها أضف ما لم تره من قبل.\n4. ارجع إلى 1 حتى تفرغ القائمة.\n\n«ما لم تره» يحتاج إلى قائمة ثانية: **ما رأيت** (visited set)، وهي `set` لأن السؤال فيها فوري مهما كبرت.\n\nوفي المثال سطران يخطئ فيهما كثيرون:\n\n- **متى تضيف إلى `seen`؟** حين يدخل العنوان القائمة، لا حين تزوره. لو انتظرت الزيارة لدخل الرابط نفسه من خمسين صفحة قبل أن يأتي دوره.\n- **`popleft` أم `pop`؟** ‏`popleft` تأخذ الأقدم، فتزور القريب من الباب أولاً ثم الأبعد. و`pop` تأخذ الأحدث، فتغوص في أول فرع حتى قاعه، وقد يكون القاع فخاً.\n\nوقد تكتبها دالة تنادي نفسها لكل رابط. هذا يعمل مع عشرين صفحة، ومع ألف خطوة يقف Python: `RecursionError`. والحلقة لا حد لها.',
        'All of a crawler is a loop with four lines:\n\n1. Take an address from the list of **what is left** (the URL frontier).\n2. Read the page.\n3. From its links, add those that you have not seen.\n4. Go back to 1 until the list is empty.\n\n“Not seen” needs a second list: **what I have seen** (the visited set). It is a `set`, as it answers at once however large it grows.\n\nTwo lines in the example are where many go wrong:\n\n- **When do you add to `seen`?** When an address goes onto the list, and not when you visit it. If you wait for the visit, the same link comes in from fifty pages before its turn.\n- **`popleft` or `pop`?** `popleft` takes the oldest one: first you visit what is near the door, and then what is further away. `pop` takes the newest one: you dive into the first branch down to its bottom, and that may be a trap.\n\nYou might write a function that calls itself for each link. That works with twenty pages, and after a thousand steps Python stops: `RecursionError`. A loop has no such limit.'),
      `from collections import deque

SITE = {"/": ["/list", "/about"], "/list": ["/a", "/b", "/list?page=2"], "/list?page=2": ["/c", "/a", "/list"],
        "/about": ["/"], "/a": ["/b", "/"], "/b": ["/a"], "/c": ["/list"]}

todo, seen, order = deque(["/"]), {"/"}, []
while todo:                                                 # a loop with a list, and no function that calls itself
    page = todo.popleft()
    order.append(page)
    for link in SITE[page]:
        if link not in seen:
            seen.add(link)                                  # when it goes onto the list, and not when it is visited
            todo.append(link)
print(order)
print(f"{sum(map(len, SITE.values()))} links, {len(order)} visits")`,
      B('أضاف البرنامج العنوان إلى «ما رأيت» بعد الزيارة. رابط «اتصل بنا» موجود في أسفل كل صفحة، فدخل القائمة 4,000 مرة، وزاره البرنامج 4,000 مرة.', 'A program added an address to what it had seen after the visit. There was a link “Contact us” at the bottom of each page. It got onto the list 4,000 times, and was visited 4,000 times.'), { run: 1 }),
    L(B('صفحة واحدة، وثمانية عناوين', 'One page, and eight addresses'),
      B('`set` تقارن النص. والموقع يكتب عنوان الصفحة نفسها بأشكال كثيرة، فتراها أنت صفحات. الحل: دالة واحدة تعطي لكل العناوين **شكلاً واحداً** (URL normalization)، ولا يدخل القائمة شيء إلا بعدها.\n\nما هو آمن دائماً:\n\n- رابط ناقص يصير كاملاً: `urljoin(الصفحة التي هو فيها، الرابط)`.\n- ما بعد `#` يُحذف: هو مكان داخل الصفحة.\n- اسم المضيف بحروف صغيرة. أما **المسار فلا**: ‏`/A` و`/a` قد تكونان صفحتين.\n- ترتيب ما بعد `?` يوحَّد.\n- الحروف العربية في المسار تُكتب بطريقة واحدة: `/عسل` و`/%D8%B9%D8%B3%D9%84` عنوان واحد.\n\nوما تقرره بعد أن تنظر:\n\n- `utm_source` و`gclid` و`ref` تقول من أين جاء الزائر. احذفها.\n- **لا تحذف ما لا تعرفه.** ‏`page=3` و`size=5` يغيّران الصفحة. حذف واحد منهما يعني صفحات لن تراها أبداً، ولن يخبرك أحد.\n\nالخطآن ليسا سواء: شكل زائد يكلفك طلباً، وشكل محذوف يكلفك بيانات. فعند الشك اترك العنوان كما هو.',
        'A `set` compares text. A site writes the address of the same page in many ways, and to you they are many pages. The answer: a single function that gives **one form** to all of them (URL normalization), and nothing gets onto the list without it.\n\nWhat is always safe:\n\n- An incomplete link becomes a whole one: `urljoin(the page it is on, the link)`.\n- What comes after the `#` goes: it is a place within the page.\n- The name of the host in small letters. **Not so the path**: `/A` and `/a` may be two pages.\n- One order for what comes after the `?`.\n- One way to write letters that are not English in the path. The same Arabic word may come as letters or as `%D8%B9…`.\n\nWhat you decide after you have looked:\n\n- `utm_source`, `gclid` and `ref` say where a visitor comes from. Take them out.\n- **Do not take out what you do not know.** `page=3` and `size=5` change the page. Without one of them there are pages that you never see, and nobody will tell you.\n\nThe two mistakes are not equal: one form too many costs you a request, and one form too few costs you data. If in doubt, leave the address as it is.'),
      `from urllib.parse import parse_qsl, urlencode, urljoin, urlsplit, urlunsplit

NOISE = {"utm_source", "utm_medium", "gclid", "fbclid", "ref"}


def clean(url, base):
    parts = urlsplit(urljoin(base, url))
    query = sorted((n, v) for n, v in parse_qsl(parts.query) if n not in NOISE)
    return urlunsplit((parts.scheme, parts.netloc.lower(), parts.path or "/", urlencode(query), ""))


base = "https://dune.example/products?page=2"
links = ["/product/7", "product/7", "https://DUNE.example/product/7#reviews", "/product/7?utm_source=list",
         "/product/7?ref=home&gclid=x1", "/product/7?size=5&colour=red", "/product/7?colour=red&size=5", "?page=3"]
for link in links:
    print(f"{link:42} {clean(link, base)}")
print(len(links), "links,", len({clean(link, base) for link in links}), "pages")`,
      B('حذف المبرمج كل ما بعد `?` ليتخلص من `utm`. اختفت التكرارات، وفرح. وبعد شهر لاحظ العميل أن في الجدول 20 منتجاً من كل قسم فقط: ‏`?page=2` صارت هي `?page=1`.', 'A programmer took out everything after the `?`, to get rid of the `utm`. The doubles were gone, and he was happy. A month later the client noticed that the table had only 20 products of each category: `?page=2` had become the same as `?page=1`.'), { run: 1 }),
    L(B('مواقع بلا نهاية', 'Sites without an end'),
      B('بعض المواقع لا تنتهي، بلا قصد من أحد:\n\n- **تقويم** فيه زر «الشهر التالي»: هناك دائماً شهر تالٍ.\n- **رابط ناقص** في كل صفحة: `sale` بدل `/sale`، فيصير `/sale/sale/sale`، والموقع يجيب عنها كلها.\n- **مرشحات**: لون × مقاس × ترتيب × سعر: ألف منتج، ومليون عنوان.\n- **رقم جلسة** في العنوان، يتغير كل مرة.\n\nلا تستطيع أن تعرف الفخاخ كلها، لكنك تستطيع أن تضع حدوداً:\n\n1. **العمق** (crawl depth): كم خطوة من الباب. أكثر ما يفيدك قريب.\n2. **طول العنوان**: فوق 300 حرف، شيء ما ينمو.\n3. **كم صفحة من شكل واحد**: ضع `#` مكان كل جزء فيه رقم، وعُدّ.\n4. **كم صفحة من الموقع كله**: السقف الأخير.\n\nوالشكل هو أفضل تقرير عن زحفك: سطر `/product/#` فيه 40، وسطر `/events?month=#` فيه 9,000. تراه في ثانية.\n\n**وانتبه: القوائم نفسها طويلة.** صفحة القائمة رقم 50 تبعد 50 خطوة عن الباب، وحد العمق 5 يقطعها. لذلك في `crawl.py` رابط «التالي» في قائمة **لا يزيد العمق**.\n\nوكل حد تصله يجب أن **يُكتب**. زحف توقف عند السقف بصمت يشبه تماماً زحفاً اكتمل.',
        'Some sites do not end, and nobody meant it:\n\n- **A calendar** with a button “next month”: there is always a next month.\n- **An incomplete link** on each page: `sale` in place of `/sale`. It becomes `/sale/sale/sale`, and the site answers to all of them.\n- **Filters**: colour × size × order × price. A thousand products, and a million addresses.\n- **The number of a session** in the address, another one each time.\n\nYou cannot know all traps, but you can set limits:\n\n1. **The depth** (crawl depth): how many steps from the front door. Most of what you need is near.\n2. **The length of an address**: above 300 characters, something is growing.\n3. **How many pages of one form**: put a `#` in place of each part with a digit, and count.\n4. **How many pages of the whole site**: the last ceiling.\n\nThe forms are also the best report about your crawl: one line says `/product/#` 40, and the next `/events?month=#` 9,000. You see it in a second.\n\n**Mind that lists are long themselves.** Page 50 of a list is 50 steps from the door, and a depth of 5 cuts it off. So in `crawl.py` the link to the next page of a list **adds no depth**.\n\nEach limit that you reach has to be **written down**. A crawl that has stopped at a ceiling in silence looks just like one that is complete.'),
      `import re
from collections import Counter


def form(url):
    return re.sub(r"[^/?&=]*\\d[^/?&=]*", "#", url)


def links(page):                                            # a shop with two traps
    if page.startswith("/events"):
        month = int(page.split("=")[1])
        return [f"/events?month={month + 1}"]                # there is always a next month
    if page.startswith("/sale"):
        return [page + "/sale"]                              # a mistake in a link: it grows and grows
    return [f"/product/{n}" for n in range(1, 41)] + ["/events?month=1", "/sale"] if page == "/" else []


todo, seen, forms, refused = [("/", 0)], {"/"}, Counter(), Counter()
while todo:
    page, depth = todo.pop(0)
    forms[form(page)] += 1
    for link in links(page):
        if link in seen:
            continue
        if depth + 1 > 5:                                   # five steps from the front door are enough
            refused[form(link)] += 1
            continue
        seen.add(link)
        todo.append((link, depth + 1))
print(forms.most_common(4))
print("refused:", dict(refused))`,
      B('ترك البرنامج يعمل في عطلة نهاية الأسبوع على موقع فيه 600 منتج. يوم الأحد وجد 212,000 صفحة محفوظة، منها 211,000 شهر من تقويم المناسبات، حتى سنة 19,000 تقريباً.', 'A program was left running over the weekend, on a site with 600 products. On Sunday there were 212,000 saved pages. 211,000 of them were months in a calendar of events, up to about the year 19,000.'), { run: 1 }),
    L(B('طريقان إلى الصفحة نفسها', 'Two ways to the same page'),
      B('نظّفت العناوين، وما زالت الصفحة تأتي مرتين. السبب أن الموقع وحده يعرف أن `/p/7` و`/old-sugar` هما الصفحة نفسها، ولا يخبرك إلا حين تطلبهما:\n\n**التحويل.** تطلب `/p/7` فتصل إلى `/item/7-sugar`. **العنوان الأخير هو اسم الصفحة**: به تحفظ، وبه تسأل «هل عندي هذه؟». إن كانت عندك فلا تقرأها ثانية ولا تعدّها مرتين. واحفظ أيضاً أن `/p/7` تقود إليها، فلا تطلبه غداً.\n\n**`canonical`.** في رأس الصفحة أحياناً سطر: «عنواني الأصلي هو هذا». الموقع يكتبه لمحركات البحث، ويفيدك أيضاً. لكنه **قول، لا حقيقة**: مواقع كثيرة تكتب في كل صفحاتها أن عنوانها هو الصفحة الرئيسية، من قالب قديم. لو صدّقتها لصار عندك صفحة واحدة. انظر إلى المثال: نصدّقه إن كان من النوع نفسه، ونتجاهله إن كان يقول إن الدقيق هو الباب.\n\nوإن لم يكن هناك لا هذا ولا ذاك، فقد يكون للمنتج **رقم** في الصفحة. الرقم أفضل اسم: يبقى حين يتغير العنوان والاسم معاً.',
        'The addresses are clean, and the page still comes twice. Only the site knows that `/p/7` and `/old-sugar` are the same page, and it tells you no sooner than when you ask for them:\n\n**A redirect.** You ask for `/p/7` and arrive at `/item/7-sugar`. **The last address is the name of the page**: save it under this name, and ask with it whether you have the page. If you do, do not read it again and do not count it twice. Save, too, that `/p/7` leads there, and you need not ask for it tomorrow.\n\n**`canonical`.** At the head of a page there is sometimes a line: “this is my real address”. A site writes it for search engines, and it helps you as well. But it is **a claim, and no fact**: many sites say on all of their pages that they are the home page, out of an old template. If you believed that, you would have a single page. Look at the example: we believe it if it is of the same kind, and not if it says that the flour is the front door.\n\nIf there is neither, the product may have a **number** on its page. A number is the best name: it stays when the address and the name both change.'),
      `import re
from urllib.parse import urljoin

MOVED = {"/p/7": "/item/7-sugar", "/old-sugar": "/item/7-sugar"}
PAGES = {"/item/7-sugar": "<h1>Sugar</h1>", "/item/7-sugar?from=menu": '<link rel="canonical" href="/item/7-sugar"><h1>Sugar</h1>',
         "/item/8-flour": '<link rel="canonical" href="/"><h1>Flour</h1>', "/": "<h1>Palm</h1>"}
saved, requests = {}, 0
for url in ["/p/7", "/old-sugar", "/item/7-sugar", "/item/7-sugar?from=menu", "/item/8-flour", "/"]:
    final = MOVED.get(url, url)
    if final in saved:
        print(f"{url:26} we have it: {final}")
        continue
    html = PAGES[final]
    asks = re.search(r'rel="canonical" href="(.*?)"', html)
    name = urljoin(final, asks[1]) if asks else final
    if name != final and name.split("/")[1] != final.split("?")[0].split("/")[1]:
        print(f"{url:26} it says that it is {name!r}. I do not believe that.")
        name = final
    print(f"{url:26} {'the same as' if name in saved else 'saved as'} {name}")
    saved[name] = html
print(len(saved), "pages")`,
      B('غيّر المتجر أسماء كل الأقسام، وترك العناوين القديمة تحوّل إلى الجديدة. البرنامج يحفظ بالعنوان الذي طلبه، فصار كل منتج صفين: قديماً وجديداً. وقال التقرير إن المتجر ضاعف بضاعته في ليلة.', 'A shop renamed all of its categories, and let the old addresses lead to the new ones. The program saved under the address that it had asked for, and each product became two rows, an old one and a new one. The report said that the shop had doubled its goods overnight.'), { run: 1 }),
    L(B('القائمة في ملف', 'The list in a file'),
      B('زحف يأخذ ست ساعات سينقطع يوماً: كهرباء، أو تحديث، أو خطأ في الصفحة رقم 3,812. إن كانت القائمتان في الذاكرة فقد ضاعتا، وستطلب 3,811 صفحة من جديد، والموقع يدفع معك.\n\nضعهما في جدول واحد في SQLite: العنوان، وحالته: `new` أو `done`. فـ«ما بقي» هو `state = \'new\'`، و«ما رأيت» هو الجدول كله. ومفتاح الجدول هو العنوان، فلا يدخل مرتين.\n\n**الترتيب هو كل شيء:**\n\n1. احفظ الصفحة.\n2. أضف روابطها.\n3. **ثم** اكتب `done`.\n\nإن انقطع التيار بين 1 و3 فستُطلب صفحة واحدة مرتين. هذا ثمن مقبول. ولو كتبت `done` أولاً لضاعت صفحة، ولن تعرف أيها.\n\nوللقائمة ترتيب آخر: **ما الأهم؟** عمود `rank`: القوائم 0، والمنتجات 1، والباقي 2. فإن توقف الزحف في منتصفه يكون الأهم عندك.\n\n**وإن صارت العناوين مئة مليون؟** عندها لا تكفي الذاكرة لمجموعة، ويستعمل الناس **مرشح Bloom**: جدول صغير يقول «لم أره قطعاً» أو «غالباً رأيته». قد يخطئ في الثانية فتفوتك صفحة نادرة. مع مليون عنوان لا تحتاج إليه: ملف SQLite يكفي ويزيد.',
        'A crawl of six hours will be cut off some day: by the power, by an update, or by an error on page 3,812. If the two lists were in memory they are gone. You will ask for 3,811 pages again, and the site pays, too.\n\nPut both into one table in SQLite: the address, and its state, `new` or `done`. “What is left” is `state = \'new\'`, and “what I have seen” is the whole table. The address is the key, so it cannot get in twice.\n\n**The order is everything:**\n\n1. Save the page.\n2. Add its links.\n3. **Then** write `done`.\n\nIf the power fails between 1 and 3, one page is asked for twice. That is a fair price. Had you written `done` first, a page would be lost, and you would not know which.\n\nThere is another order in the list: **what matters most?** The column `rank`: 0 for lists, 1 for products, 2 for the rest. If the crawl stops halfway, you have what matters.\n\n**And with a hundred million addresses?** Then there is not enough memory for a set, and people use a **Bloom filter**: a small table that says “I have certainly not seen it” or “I have probably seen it”. It may be wrong about the second, and now and then you miss a page. With a million addresses you do not need it: a file with SQLite is more than enough.'),
      `import sqlite3
from pathlib import Path

Path("night.sqlite").unlink(missing_ok=True)


def crawl(most):
    db = sqlite3.connect("night.sqlite", isolation_level=None)       # each line is safe at once
    db.execute("CREATE TABLE IF NOT EXISTS page (url TEXT PRIMARY KEY, rank INTEGER, state TEXT DEFAULT 'new')")
    add = "INSERT INTO page (url, rank) VALUES (?, ?) ON CONFLICT DO NOTHING"
    db.execute(add, ("/list?page=1", 0))
    for _ in range(most):
        row = db.execute("SELECT url FROM page WHERE state = 'new' ORDER BY rank, rowid LIMIT 1").fetchone()
        if row is None:
            break
        url = row[0]
        if url.startswith("/list"):
            page = int(url[-1])
            db.executemany(add, [(f"/product/{n}", 1) for n in range(page * 3 - 2, page * 3 + 1)])
            if page < 3:
                db.execute(add, (f"/list?page={page + 1}", 0))
        db.execute("UPDATE page SET state = 'done' WHERE url = ?", (url,))    # the last step
        print(url, end="  ")
    print("\\n  ", dict(db.execute("SELECT state, count(*) FROM page GROUP BY state")))
    db.close()


crawl(most=5)                                                        # the power fails here …
crawl(most=100)                                                      # … and in the morning we go on`,
      B('كتب البرنامج «تم» ثم حفظ الصفحة. امتلأ القرص في الثالثة صباحاً: 900 صفحة مكتوب عليها «تم»، وملفاتها فارغة. ولأنها «تمت» لم يعد إليها في الليلة التالية، ولا التي بعدها.', 'A program wrote “done”, and saved the page after that. At three in the morning the disk was full: 900 pages were “done”, and their files were empty. As they were done, nobody came back to them the next night, nor the night after.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول انقل سطر `seen.add(link)` إلى ما بعد `page = todo.popleft()`، واجعله `seen.add(page)`.', 'In the first example, move the line `seen.add(link)` to after `page = todo.popleft()`, and make it `seen.add(page)`.', 'صارت الزيارات أكثر من الصفحات، والأسماء تتكرر في القائمة. كل رابط دخل مرتين قبل أن يأتي دوره زير مرتين.', 'There are more visits than pages now, and names come twice in the order. Each link that got in twice before its turn was visited twice.'),
    P('شغّل `crawl.py` على المتجر الثاني مع `--most 25`، ثم شغّله ثانية بلا حد.', 'Run `crawl.py` with the second shop and `--most 25`, and then again without a limit.', 'في الأولى: ‏`still to do: 31`. وفي الثانية: صفر. وفي `/_state` القائمة `twice` ليس فيها أي صفحة منتج من هذا الزحف.', 'The first time: `still to do: 31`. The second time: zero. In `/_state`, no page of a product is in the list `twice` because of this crawl.'),
    P('شغّله على المتجر الثالث، واقرأ سطر `refused`.', 'Run it with the third shop, and read the line `refused`.', '`/events?month=#`: خمس صفحات ثم رفض. غيّر `most_depth` إلى 50 وانظر كم دقيقة يأخذ الفخ مع ثانية بين كل صفحتين.', '`/events?month=#`: five pages, and then no more. Change `most_depth` to 50, and see how long the trap takes with a second between two pages.'),
    P('أوقف `crawl.py` في منتصفه بـ Ctrl+C، وافتح `frontier.sqlite` بأي برنامج SQLite، واكتب: `SELECT state, count(*) FROM page GROUP BY state`.', 'Stop `crawl.py` halfway with Ctrl+C, open `frontier.sqlite` with any SQLite program, and write: `SELECT state, count(*) FROM page GROUP BY state`.', 'ترى `new` و`done` و`moved`. هذه هي ذاكرة الزاحف كلها، وتستطيع أن تسألها أي سؤال بلغة SQL.', 'There are `new`, `done` and `moved`. This is all of the memory of the crawler, and you can ask it any question in SQL.'),
    P('في المثال الثاني أضف `"page"` إلى `NOISE`.', 'In the second example, add `"page"` to `NOISE`.', 'الرابط الأخير صار `/products`، وهو الصفحة الأولى. كل القوائم صارت صفحة واحدة، ولم يظهر أي خطأ. هذا أخطر سطر في الزاحف.', 'The last link has become `/products`, which is the first page. All lists are now a single page, and there was no error. This is the most dangerous line of a crawler.'),
    P('خذ خمسة روابط لمنتج واحد من متجر تعرفه: من القائمة، ومن البحث، ومن إعلان، ومن واتساب، ومن الصفحة الرئيسية.', 'Take five links to one product in a shop that you know: from the list, the search, an advertisement, WhatsApp, and the home page.', 'مرّرها على `clean`. إن بقي أكثر من شكل فانظر ما الذي يختلف، وجرّب: هل تفتح الصفحة نفسها بلا هذا الجزء؟', 'Put them through `clean`. If more than one form is left, see what differs, and try whether the same page opens without that part.')
  ],
  drills: [
    D(B('اكتب `clean(url, base)` بهذه القواعد فقط: اجعل العنوان كاملاً، واحذف ما بعد `#`، والمضيف بحروف صغيرة، والمسار الفارغ `/`، واحذف من الاستعلام الأسماء التي تبدأ بـ `utm_` ورتّب الباقي بالاسم. وما ليس `http` أو `https` يعيد `None`.', 'Write `clean(url, base)` with these rules only: make the address whole, take out what comes after the `#`, the host in small letters, an empty path becomes `/`, take the names that begin with `utm_` out of the query and sort the rest by name. For what is neither `http` nor `https`, return `None`.'),
      `from urllib.parse import urljoin

def clean(url, base):
    return urljoin(base, url).lower().split("?")[0]`,
      { test: `base = "https://Dune.example/list/tea?page=2"
assert clean("../product/A7?utm_source=x#top", base) == "https://dune.example/product/A7", "the path keeps its capital letters"
assert clean("?page=3", base) == "https://dune.example/list/tea?page=3", "a page of a list is a page of its own"
assert clean("/s?b=2&utm_medium=mail&a=1", base) == clean("/s?a=1&b=2", base) == "https://dune.example/s?a=1&b=2"
assert clean("https://PALM.example", base) == "https://palm.example/"
assert clean("mailto:a@dune.example", base) is None and clean("javascript:void(0)", base) is None
assert clean("//cdn.example/a?q=", base) == "https://cdn.example/a?q=", "an empty value is a value"` },
      [B('`urlsplit` ثم `urlunsplit` بخمسة أجزاء، والأخير نص فارغ.', '`urlsplit`, and then `urlunsplit` with five parts. The last one is an empty text.'), B('`parse_qsl(query, keep_blank_values=True)` ثم `urlencode(sorted(…))`', '`parse_qsl(query, keep_blank_values=True)`, and then `urlencode(sorted(…))`')],
      `from urllib.parse import parse_qsl, urlencode, urljoin, urlsplit, urlunsplit

def clean(url, base):
    parts = urlsplit(urljoin(base, url))
    if parts.scheme not in ("http", "https"):
        return None
    query = sorted((n, v) for n, v in parse_qsl(parts.query, keep_blank_values=True) if not n.startswith("utm_"))
    return urlunsplit((parts.scheme, parts.netloc.lower(), parts.path or "/", urlencode(query), ""))`),
    D(B('اكتب `walk(links, start, most)`: ‏`links(page)` تعيد روابط الصفحة. زر الأقرب أولاً، وكل صفحة مرة، ولا تنادِ `links` أكثر من `most` مرة. أعد `(الصفحات التي زرتها بالترتيب، كم بقي في القائمة)`.', 'Write `walk(links, start, most)`: `links(page)` returns the links of a page. Visit the nearest first, each page once, and do not call `links` more than `most` times. Return `(the pages you visited, in order, how many are left on the list)`.'),
      `def walk(links, start, most):
    todo, order = [start], []
    while todo:
        page = todo.pop()
        order.append(page)
        todo += links(page)
    return order, 0`,
      { test: `site = {"/": ["/a", "/b"], "/a": ["/c", "/"], "/b": ["/c", "/d"], "/c": ["/a"], "/d": []}
asked = []
def links(page):
    asked.append(page)
    return site[page]
assert walk(links, "/", 99) == (["/", "/a", "/b", "/c", "/d"], 0) and len(asked) == 5, asked
assert walk(links, "/", 2) == (["/", "/a"], 2), "/b and /c are left"
assert walk(links, "/", 0) == ([], 1)
order, left = walk(lambda n: [n + 1], 0, 5000)
assert len(order) == 5000 and left == 1, "a site without an end"` },
      [B('`deque` و`popleft`، و`seen` تبدأ وفيها `start`.', 'A `deque` with `popleft`, and a `seen` that begins with `start`.'), B('شرط الحلقة: `while todo and len(order) < most`', 'The condition of the loop: `while todo and len(order) < most`')],
      `from collections import deque

def walk(links, start, most):
    todo, seen, order = deque([start]), {start}, []
    while todo and len(order) < most:
        page = todo.popleft()
        order.append(page)
        for link in links(page):
            if link not in seen:
                seen.add(link)
                todo.append(link)
    return order, len(todo)`),
    D(B('اكتب `traps(urls, most)`: ضع `#` مكان كل جزء فيه رقم (الأجزاء تفصلها `/` و`?` و`&` و`=`)، وعُدّ كم عنواناً **مختلفاً** من كل شكل. أعد قاموساً بالأشكال التي زادت على `most`، من الأكثر إلى الأقل.', 'Write `traps(urls, most)`: put a `#` in place of each part with a digit in it (the parts are divided by `/`, `?`, `&` and `=`), and count how many **different** addresses there are of each form. Return a dictionary of the forms with more than `most`, the largest first.'),
      `from collections import Counter

def traps(urls, most):
    return dict(Counter(urls))`,
      { test: `urls = [f"/events?month={n}" for n in range(30)] + [f"/product/{n}-honey" for n in range(12)] * 2 + ["/about"] * 50 + ["/v2/list?page=a1", "/v2/list?page=2"]
assert traps(urls, 10) == {"/events?month=#": 30, "/product/#": 12}, traps(urls, 10)
assert list(traps(urls, 1)) == ["/events?month=#", "/product/#", "/#/list?page=#"], traps(urls, 1)
assert traps(urls, 12) == {"/events?month=#": 30} and traps([], 0) == {}` },
      [B('`re.sub(r"[^/?&=]*\\d[^/?&=]*", "#", url)`', '`re.sub(r"[^/?&=]*\\d[^/?&=]*", "#", url)`'), B('`Counter(form(url) for url in set(urls)).most_common()` مرتبة من الأكثر.', '`Counter(form(url) for url in set(urls)).most_common()` has the largest first.')],
      `import re
from collections import Counter

def traps(urls, most):
    forms = Counter(re.sub(r"[^/?&=]*\\d[^/?&=]*", "#", url) for url in set(urls))
    return {form: count for form, count in forms.most_common() if count > most}`),
    D(B('اكتب `pages(answers)`: قائمة `(العنوان المطلوب، العنوان الأخير، الصفحة)` بالترتيب. أعد `(saved, leads)`: ‏`saved` من العنوان الأخير إلى الصفحة، **أول** ما وصلت فقط. و`leads` من كل عنوان مطلوب يختلف عن الأخير إلى العنوان الأخير. وصفحة قيمتها `None` لم تصل: لا تُحفظ، ولا يُكتب أنها تقود إلى شيء.', 'Write `pages(answers)`: a list of `(the address asked for, the last address, the page)`, in order. Return `(saved, leads)`: `saved` goes from the last address to the page, and only the **first** that came. `leads` goes from each address asked for that is not the last one to the last one. A page that is `None` did not come: do not save it, and do not write that it leads anywhere.'),
      `def pages(answers):
    saved = {asked: page for asked, final, page in answers}
    return saved, {}`,
      { test: `got = pages([("/p/7", "/item/7", "one"), ("/old", "/item/7", "two"), ("/item/8", "/item/8", "eight"), ("/p/9", "/item/9", None), ("/q/9", "/item/9", "nine")])
assert got == ({"/item/7": "one", "/item/8": "eight", "/item/9": "nine"}, {"/p/7": "/item/7", "/old": "/item/7", "/q/9": "/item/9"}), got
assert pages([("/a", "/a", "")]) == ({"/a": ""}, {}), "an empty page did come"
assert pages([]) == ({}, {})` },
      [B('`if page is None: continue`، لا `if not page`.', '`if page is None: continue`, and not `if not page`.'), B('`saved.setdefault(final, page)` تترك الأول.', '`saved.setdefault(final, page)` leaves the first one.')],
      `def pages(answers):
    saved, leads = {}, {}
    for asked, final, page in answers:
        if page is None:
            continue
        saved.setdefault(final, page)
        if asked != final:
            leads[asked] = final
    return saved, leads`),
    D(B('جدول `page` فيه `url` (المفتاح) و`rank` و`state`. اكتب `step(db, read)`: خذ أول صفحة `new` بأصغر `rank` ثم الأقدم. نادِ `read(url)`، وهي تحفظ الصفحة وتعيد قائمة `(رابط، rank)`. أضف الجديد منها، **ثم** اجعل الصفحة `done`. أعد العنوان، أو `None` إن لم يبق شيء. وإن رفعت `read` خطأً فليخرج، والصفحة تبقى `new`.', 'The table `page` has `url` (the key), `rank` and `state`. Write `step(db, read)`: take the first page that is `new`, with the smallest `rank`, and of these the oldest. Call `read(url)`, which saves the page and returns a list of `(link, rank)`. Add those that are new, and **then** make the page `done`. Return the address, or `None` if nothing is left. If `read` raises an error, let it out, and the page stays `new`.'),
      `def step(db, read):
    url = db.execute("SELECT url FROM page WHERE state = 'new'").fetchone()[0]
    db.execute("UPDATE page SET state = 'done' WHERE url = ?", (url,))
    for link, rank in read(url):
        db.execute("INSERT INTO page VALUES (?, ?, 'new')", (link, rank))
    return url`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:", isolation_level=None)
db.execute("CREATE TABLE page (url TEXT PRIMARY KEY, rank INTEGER, state TEXT DEFAULT 'new')")
db.execute("INSERT INTO page VALUES ('/', 0, 'new')")
site = {"/": [("/p/1", 1), ("/list", 0)], "/list": [("/p/2", 1), ("/p/1", 1), ("/", 0)], "/p/1": [], "/p/2": [("/list", 0)]}
broken = {"/p/1"}
def read(url):
    if url in broken:
        broken.discard(url)
        raise ConnectionError(url)
    return site[url]
assert step(db, read) == "/" and step(db, read) == "/list", "lists before goods"
try:
    step(db, read)
except ConnectionError:
    pass
else:
    raise AssertionError("the error has to come out")
assert db.execute("SELECT state FROM page WHERE url = '/p/1'").fetchone() == ("new",), "it did not come, so it is not done"
assert [step(db, read), step(db, read), step(db, read)] == ["/p/1", "/p/2", None]
assert db.execute("SELECT count(*) FROM page").fetchone() == (4,)` },
      [B('`ORDER BY rank, rowid LIMIT 1`، و`fetchone()` قد تعيد `None`.', '`ORDER BY rank, rowid LIMIT 1`, and `fetchone()` may return `None`.'), B('`INSERT … ON CONFLICT DO NOTHING` تترك ما كان موجوداً، حتى `done`.', '`INSERT … ON CONFLICT DO NOTHING` leaves alone what is there, `done` as well.')],
      `def step(db, read):
    row = db.execute("SELECT url FROM page WHERE state = 'new' ORDER BY rank, rowid LIMIT 1").fetchone()
    if row is None:
        return None
    found = read(row[0])
    db.executemany("INSERT INTO page (url, rank) VALUES (?, ?) ON CONFLICT DO NOTHING", found)
    db.execute("UPDATE page SET state = 'done' WHERE url = ?", row)
    return row[0]`)
  ],
  code: [
    C(B('`frontier.py`: قائمة ما بقي، في ملف', '`frontier.py`: the list of what is left, in a file'), `"""frontier.py: what is still to be visited, in a file. Each page once, however its address is written, and a limit for sites without an end."""
import re
import sqlite3
from collections.abc import Iterable
from urllib.parse import parse_qsl, quote, urlencode, urljoin, urlsplit, urlunsplit

NOISE = re.compile(r"utm_\\w+|gclid|fbclid|ref|sessionid", re.IGNORECASE)            # they say where a visitor comes from, and not which page it is


def clean(url: str, base: str = "") -> str:
    """One form for all the ways to write an address. Empty for what is no page: mailto:, tel:, javascript:."""
    parts = urlsplit(urljoin(base, url.strip()))
    if parts.scheme not in ("http", "https") or not parts.hostname:
        return ""
    port = f":{parts.port}" if parts.port and (parts.scheme, parts.port) not in (("http", 80), ("https", 443)) else ""
    pairs = [(name, value) for name, value in parse_qsl(parts.query, keep_blank_values=True) if not NOISE.fullmatch(name)]
    path = quote(parts.path or "/", safe="/%:@!$&'()*+,;=~")       # Arabic letters: one way to write them, too
    return urlunsplit((parts.scheme, parts.hostname + port, path, urlencode(sorted(pairs, key=lambda pair: pair[0])), ""))


def form(url: str) -> str:
    """/product/17 and /product/18-honey are pages of one form: /product/#"""
    parts = urlsplit(url)
    return re.sub(r"[^/?&=]*\\d[^/?&=]*", "#", parts.path + (f"?{parts.query}" if parts.query else ""))


class Frontier:
    def __init__(self, path: str, most_pages: int = 2000, most_depth: int = 5, most_of_a_form: int = 1000) -> None:
        self.most_pages, self.most_depth, self.most_of_a_form = most_pages, most_depth, most_of_a_form
        self.db = sqlite3.connect(path, timeout=30, isolation_level=None)
        self.db.execute("PRAGMA journal_mode = WAL")
        self.db.execute("""CREATE TABLE IF NOT EXISTS page (
            url TEXT PRIMARY KEY, form TEXT NOT NULL, rank INTEGER NOT NULL, depth INTEGER NOT NULL,
            state TEXT NOT NULL DEFAULT 'new', final TEXT) STRICT""")
        self.db.execute("CREATE INDEX IF NOT EXISTS by_form ON page (form)")
        self.db.execute("CREATE INDEX IF NOT EXISTS by_turn ON page (state, rank, depth)")
        self.refused: dict[str, str] = {}                          # a form, and why we take no more of it

    def count(self, where: str = "1", *values: str) -> int:
        return self.db.execute(f"SELECT count(*) FROM page WHERE {where}", values).fetchone()[0]

    def add(self, urls: Iterable[str], depth: int = 0, rank: int = 1) -> int:
        """Puts clean addresses on the list. A small rank goes first. Returns how many of them were new."""
        new = 0
        for url in urls:
            kind = form(url)
            if not url or self.count("url = ?", url):
                continue
            if len(url) > 300:
                self.refused[kind[:60]] = "longer than 300 characters"
            elif depth > self.most_depth:
                self.refused[kind] = f"deeper than {self.most_depth}"
            elif self.count("form = ?", kind) >= self.most_of_a_form:
                self.refused[kind] = f"more than {self.most_of_a_form} of them"
            elif self.count() >= self.most_pages:
                self.refused[kind] = f"the site has more than {self.most_pages} pages"
            else:
                self.db.execute("INSERT INTO page (url, form, rank, depth) VALUES (?, ?, ?, ?)", (url, kind, rank, depth))
                new += 1
        return new

    def next(self) -> tuple[str, int] | None:
        """The best page that is still to be visited. It stays on the list until you say \`done\`."""
        return self.db.execute("SELECT url, depth FROM page WHERE state = 'new' ORDER BY rank, depth, rowid LIMIT 1").fetchone()

    def done(self, url: str, final: str = "", state: str = "done") -> bool:
        """Call this when the page is safe with you. False: we already have the page that this address led to."""
        final = final or url
        known = final != url and self.count("url = ? AND state <> 'new'", final) > 0
        self.db.execute("UPDATE page SET state = ?, final = ? WHERE url = ?", (state if final == url else "double" if known else "moved", final, url))
        if final != url and not known:
            self.db.execute("""INSERT INTO page (url, form, rank, depth, state, final) SELECT ?, ?, rank, depth, ?, ? FROM page WHERE url = ?
                ON CONFLICT (url) DO UPDATE SET state = excluded.state, final = excluded.final""", (final, form(final), state, final, url))
        return not known`, { show: 1 }),
    C(B('`crawl.py`: يمشي في متجر كامل، ويكمل إن أوقفته', '`crawl.py`: walks through a whole shop, and goes on if you stopped it'), `"""crawl.py: walks through one shop, and can be stopped at any moment and started again.        python crawl.py http://127.0.0.1:8402 [--most 30]"""
import argparse
import re
from pathlib import Path
from urllib.parse import urlsplit

from door import knock
from frontier import Frontier, clean, form
from polite import Caller, Closed

LISTS = re.compile(r"^/(products|shop)?(\\?(p|page)=#)?$")          # lists lead to the goods, so they go first


def links(html: str, base: str) -> dict[str, bool]:
    """Each address on a page, and whether it is the “next” of a list."""
    found = {}
    for tag in re.findall(r"<a\\s[^>]*>", html):
        if (href := re.search(r'href="([^"]*)"', tag)) and (url := clean(href[1].replace("&amp;", "&"), base)):
            found[url] = found.get(url, False) or 'rel="next"' in tag or bool(LISTS.match(form(url)))
    return found


def crawl(home: str, folder: Path, most: int = 10_000) -> Frontier:
    folder.mkdir(parents=True, exist_ok=True)
    door, frontier = knock(home), Frontier(str(folder / "frontier.sqlite"))
    if not door.open:
        raise SystemExit(f"{home}: we do not know the rules, so we stay outside")
    caller = Caller(door)
    frontier.add([home + "/"], rank=0)
    while most > 0 and (page := frontier.next()):
        (url, depth), most = page, most - 1
        answer = caller.get(url)
        final = clean(answer.url)
        if answer.status != 200:
            frontier.done(url, state=str(answer.status))
            continue
        for link, is_list in links(answer.html, final).items():
            if door.may(link):
                frontier.add([link], depth if is_list else depth + 1, rank=0 if is_list else 1)
        name = re.sub(r"\\W+", "_", urlsplit(final).path + "_" + urlsplit(final).query).strip("_") or "home"
        (folder / f"{name}.html").write_text(answer.html, encoding="utf-8")            # first the page is safe …
        frontier.done(url, final)                                                      # … and then it is done
    return frontier


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("home")
    parser.add_argument("--most", type=int, default=10_000)
    args = parser.parse_args()
    try:
        frontier = crawl(args.home, Path("crawl") / str(urlsplit(args.home).port or urlsplit(args.home).hostname), args.most)
    except Closed as error:
        raise SystemExit(f"stopped: {error}. Start me again later, and I go on from here.")
    for kind, state, count in frontier.db.execute("SELECT form, state, count(*) FROM page GROUP BY form, state ORDER BY 3 DESC, 1 LIMIT 12"):
        print(f"{count:5} {state:7} {kind}")
    for kind, why in frontier.refused.items():
        print(f"      refused {kind}: {why}")
    print("still to do:", frontier.count("state = 'new'"))`, { show: 1 })
  ],
  words: [
    W('url frontier', 'قائمة العناوين التي لم تُزر بعد', 'the list of addresses that are still to be visited', 'There are 31 pages left in the URL frontier.'),
    W('visited set', 'مجموعة كل العناوين التي رأيناها', 'the set of all addresses that we have seen', 'The visited set answers at once, however large it is.'),
    W('url normalization', 'شكل واحد لكل طرق كتابة العنوان', 'one form for all the ways to write an address', 'After URL normalization, eight links were three pages.'),
    W('crawl depth', 'عدد الخطوات من الصفحة الأولى', 'the number of steps from the first page', 'A crawl depth of five is enough for this shop.'),
    W('canonical', 'سطر في الصفحة يقول ما عنوانها الأصلي', 'a line on a page that says what its real address is', 'The canonical address has no question mark.'),
    W('Bloom filter', 'جدول صغير يقول: لم أره قطعاً، أو غالباً رأيته', 'a small table that says: certainly not seen, or probably seen', 'With a billion links they used a Bloom filter.')
  ],
  read: [
    R('Python docs: urllib.parse', 'https://docs.python.org/3/library/urllib.parse.html', '`urlsplit` و`urljoin` و`parse_qsl`. اقرأ أيضاً التحذير في آخر قسم «URL Parsing».', '`urlsplit`, `urljoin` and `parse_qsl`. Read the warning at the end of “URL Parsing”, too.'),
    R('Google Search Central: Managing crawl budget', 'https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget', 'الزحف من جهة صاحب الموقع: ما الذي يضيّع وقت الزاحف، ومن أين تأتي الفخاخ.', 'Crawling as the owner of a site sees it: what wastes the time of a crawler, and where the traps come from.')
  ],
  challenge: B('أضف إلى `crawl.py` خياراً `--dry`: يقرأ خريطة الموقع والقوائم فقط، ولا يفتح أي صفحة منتج، ويطبع كم منتجاً وجد وكم دقيقة سيأخذ الزحف الكامل. ثم قارن الرقم بالحقيقة في المتاجر الثلاثة.',
    'Add an option `--dry` to `crawl.py`: it reads only the sitemap and the lists, opens no page of a product, and prints how many products it found and how many minutes the whole crawl will take. Then compare that with the truth in the three shops.'),
  quiz: [
    Q(B('متى تضيف العنوان إلى «ما رأيت»؟', 'When do you add an address to what you have seen?'), [B('حين يدخل القائمة', 'When it goes onto the list'), B('بعد أن تُحفظ الصفحة', 'After the page is saved'), B('حين تجيب الصفحة بـ 200', 'When the page answers with a 200'), B('في آخر الزحف، دفعة واحدة', 'At the end of the crawl, all at once')], B('بين الإضافة والزيارة قد تمر ألف صفحة، وفي كل منها الرابط نفسه. ومن ينتظر الزيارة يزوره ألف مرة.', 'Between adding and visiting there may be a thousand pages, and each has the same link. Whoever waits for the visit makes it a thousand times.')),
    Q(B('في عنوان `?view=grid&page=4&utm_source=mail`، ما الذي تحذفه بلا أن تنظر إلى الموقع؟', 'In `?view=grid&page=4&utm_source=mail`, what do you take out without looking at the site?'), [B('`utm_source`', '`utm_source`'), B('`view` و`utm_source`', '`view` and `utm_source`'), B('كل ما بعد `?`', 'All that comes after the `?`'), B('`page`، لأنها رقم فقط', '`page`, as it is only a number')], B('`utm_source` تقول من أين جاء الزائر، في كل المواقع. و`view` تبدو شكلاً فقط، لكن جرّب أولاً: قد يكون في أحد الشكلين 100 منتج وفي الآخر 20.', '`utm_source` says where a visitor comes from, on all sites. `view` looks like mere style, but try it first: one may show 100 products and the other 20.')),
    Q(B('الزحف يقف كل ليلة عند 5 صفحات من قائمة فيها 60 صفحة. ما السبب الأقرب؟', 'Each night a crawl stops after 5 pages of a list that has 60. What is the most likely reason?'), [B('حد العمق، و«التالي» يزيده', 'The depth limit, and “next” adds to it'), B('الموقع يمنع البرنامج عند السادسة', 'The site blocks the program at the sixth'), B('امتلأت القائمة في SQLite', 'The list in SQLite is full'), B('العناوين أطول من 300 حرف', 'The addresses are longer than 300 characters')], B('الصفحة 6 تبعد ست خطوات عن الباب. اجعل «التالي» في القوائم لا يزيد العمق، واكتب كل رفض في التقرير لتراه من أول ليلة.', 'Page 6 is six steps from the door. Let the “next” of a list add no depth, and write each refusal into the report, so that you see it on the first night.')),
    Q(B('طلبت `/p/7` ووصلت إلى `/item/7-sugar`. بأي اسم تحفظ الصفحة؟', 'You asked for `/p/7` and arrived at `/item/7-sugar`. Under which name do you save the page?'), [B('العنوان الأخير', 'The last address'), B('العنوان الذي طلبته', 'The address you asked for'), B('الاثنين، في صفين', 'Both, in two rows'), B('الأقصر من الاثنين', 'The shorter of the two')], B('عناوين كثيرة تقود إلى الصفحة، والأخير واحد. احفظ معه أن `/p/7` تقود إليه، فتوفّر طلباً غداً.', 'Many addresses lead to a page, and the last one is the same for all. Save with it that `/p/7` leads there, and tomorrow you need one request less.')),
    Q(B('كل صفحات الموقع فيها `canonical` يشير إلى `/`. ماذا تفعل؟', 'Each page of a site has a `canonical` that points to `/`. What do you do?'), [B('أتجاهله، فهو خطأ في القالب', 'Ignore it: a mistake in the template'), B('أحفظ صفحة واحدة، كما يقول الموقع', 'Save a single page, as the site says'), B('أوقف الزحف، فالموقع يمنعني', 'Stop the crawl, as the site forbids it'), B('أزور `/` مرة مع كل صفحة', 'Visit `/` once for each page')], B('السطر قول من الموقع لا حقيقة. تصدّقه حين يكون معقولاً: من النوع نفسه، ومختلفاً من صفحة إلى أخرى.', 'The line is a claim of the site, and no fact. Believe it when it makes sense: of the same kind, and different from page to page.')),
    Q(B('ما الترتيب الصحيح لصفحة واحدة؟', 'What is the right order for a single page?'), [B('أحفظها، ثم أكتب «تم»', 'Save it, and then write “done”'), B('أكتب «تم»، ثم أحفظها', 'Write “done”, and then save it'), B('أكتب «تم» لكل الصفحات في الآخر', 'Write “done” for all of them at the end'), B('لا يهم، فكلاهما سريع', 'It makes no difference, as both are quick')], B('إن انقطع التيار بين الخطوتين: في الأول تُطلب صفحة مرتين، وفي الثاني تضيع صفحة إلى الأبد.', 'If the power fails between the two: with the first order a page is asked for twice, and with the second it is lost for good.')),
    T(B('ما الشكل الذي تعطيه `form` للعنوان `/product/17-honey?size=5`؟', 'What form does `form` give to the address `/product/17-honey?size=5`?'), ['/product/#?size=#'], B('كل جزء فيه رقم يصير `#`، والاسم مع رقمه جزء واحد.', 'Each part with a digit becomes a `#`, and the name together with its number is one part.'), null, 'import re\nprint(re.sub(r"[^/?&=]*\\d[^/?&=]*", "#", "/product/17-honey?size=5"))'),
    T(B('تطبع كم؟\n\n```python\nfrom urllib.parse import urljoin\nlinks = ["b", "/a/b", "../a/b", "/b"]\nprint(len({urljoin("https://x.example/a/c", u) for u in links}))\n```', 'What does this print?\n\n```python\nfrom urllib.parse import urljoin\nlinks = ["b", "/a/b", "../a/b", "/b"]\nprint(len({urljoin("https://x.example/a/c", u) for u in links}))\n```'), ['2'], B('الثلاثة الأولى كلها `/a/b`، والأخير `/b`.', 'The first three are all `/a/b`, and the last one is `/b`.'), null, 'from urllib.parse import urljoin\nprint(len({urljoin("https://x.example/a/c", u) for u in ["b", "/a/b", "../a/b", "/b"]}))'),
    O(B('رتّب رحلة رابط من لحظة رؤيته إلى نهايته.', 'Put in order the way of a link, from when it is seen to its end.'), [B('يُكتب بالشكل الواحد', 'It is written in the one form'), B('نسأل: هل رأيناه من قبل؟', 'We ask whether we have seen it before'), B('نسأل: هل هو داخل الحدود؟', 'We ask whether it is within the limits'), B('يدخل القائمة بحالة `new`', 'It goes onto the list as `new`'), B('تُقرأ الصفحة وتُحفظ', 'The page is read and saved'), B('يصير `done`', 'It becomes `done`')], B('الشكل الواحد أولاً، لأن السؤال «هل رأيناه؟» لا معنى له قبله.', 'The one form comes first, as asking whether we have seen it makes no sense before that.'))
  ]
};
