// Python week 16, day 3 — a whole site: following "next", limits on the walk, a cache of pages, detail pages with failures, going on after a stop, saving and checking.
// Checked 2026-12-29 on Python 3.14 with requests 2.34.2 and beautifulsoup4 4.15.0 against shop_site.py (page 13 of the details answers 500 on purpose).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('موقع كامل، صفحة بعد صفحة', 'A whole site, page after page'),
  goal: B('تتبع رابط «التالي» حتى ينتهي، ولا تطلب صفحة مرتين، وصفحة واحدة معطلة لا توقف العمل ولا تضيع بصمت.',
    'You follow the “next” link to its end, never ask for a page twice, and one broken page neither stops the work nor gets lost in silence.'),
  learn: [
    L(B('اتبع «التالي»', 'Follow “next”'),
      B('لا تكتب `for page in range(1, 51)`. غداً تصير الصفحات 60 فتفقد عشراً، أو 40 فتطلب عشراً لا وجود لها. اسأل الصفحة نفسها: هل فيها رابط «التالي»؟\n\n`soup.select_one("li.next a")`\n\nواكتبها **مولداً** كما في الأسبوع الثالث: `yield` لكل صفحة، ومن يستعملها يكتب `for` عادية.\n\n**وثلاثة حراس، لأن المواقع تفاجئك:**\n\n1. **حد أعلى** للصفحات. تقويم فيه رابط «الشهر التالي» لا ينتهي أبداً.\n2. **ما زرته من قبل** في `set`. موقع يعيدك من آخر صفحة إلى الأولى يجعلك تدور.\n3. **الموقع نفسه فقط.** رابط يخرج إلى موقع آخر لا تتبعه.\n\nوالوصول إلى الحد **يُقال**، ولا يُسكت عنه: ربما فاتك نصف المنتجات.\n\nوإذا كتب الموقع العدد، مثل «20 منتجاً» أو «صفحة 1 من 3»، فقارنه بما جمعت. هو مجموع الضبط الذي عرفته في الأسبوع 13.',
        'Do not write `for page in range(1, 51)`. Tomorrow there are 60 pages and you lose ten, or 40 and you ask for ten that are not there. Ask the page itself: does it have a “next” link?\n\n`soup.select_one("li.next a")`\n\nWrite it as a **generator**, as in week 3: a `yield` for each page, and whoever uses it writes a plain `for`.\n\n**And three guards, as sites surprise you:**\n\n1. **A limit** on the pages. A calendar with a “next month” link never ends.\n2. **What you have visited** in a `set`. A site that sends you from the last page to the first makes you turn around for ever.\n3. **The same site only.** You do not follow a link that goes out to another site.\n\nReaching the limit is **said**, and not passed over: you may have missed half of the products.\n\nIf the site writes the count, such as “20 products” or “page 1 of 3”, compare it with what you gathered. It is the control total that you know from week 13.'),
      `# first run shop_site.py in another window
import time
from urllib.parse import urljoin, urlsplit

import requests
from bs4 import BeautifulSoup

def pages(get, url, max_pages=100):
    """Each page as (address, soup), following the next link."""
    seen, site = set(), urlsplit(url).netloc
    while url:
        if len(seen) >= max_pages:
            raise RuntimeError(f"more than {max_pages} pages: raise the limit, or look at {url}")
        if url in seen:
            raise RuntimeError(f"the site leads back to {url}")
        seen.add(url)
        soup = BeautifulSoup(get(url), "html.parser")
        yield url, soup
        link = soup.select_one("li.next a")
        url = urljoin(url, link["href"]) if link else None
        if url and urlsplit(url).netloc != site:
            raise RuntimeError(f"the next link leaves the site: {url}")

def get(url):
    time.sleep(1)
    r = requests.get(url, timeout=15)
    r.raise_for_status()
    return r.content

total = 0
for address, soup in pages(get, "http://127.0.0.1:8200/catalogue/page-1.html"):
    found = len(soup.select(".product"))
    total += found
    print(address.rsplit("/", 1)[1], found, "|", soup.h1.get_text())
print("total:", total)

ring = {"/1": '<li class="next"><a href="/2">', "/2": '<li class="next"><a href="/1">'}
try:
    print([address for address, _ in pages(lambda u: ring[urlsplit(u).path], "http://ring.example/1")])
except RuntimeError as e:
    print("stopped:", e)

# prints
# page-1.html 8 | Products, page 1 of 3
# page-2.html 8 | Products, page 2 of 3
# page-3.html 4 | Products, page 3 of 3
# total: 20
# stopped: the site leads back to http://ring.example/1`,
      B('الاكتفاء بشرط «توقف عند صفحة فارغة». بعض المواقع تعيد **آخر صفحة** لأي رقم أكبر، فلا تفرغ أبداً.', 'Counting on “stop at an empty page” alone. Some sites return **the last page** for any bigger number, so it is never empty.'), {}),
    L(B('لا تطلب الصفحة مرتين', 'Never ask for a page twice'),
      B('وأنت تكتب البرنامج ستشغله خمسين مرة. خمسون مرة في عشرين صفحة ألف طلب، لتصحح فاصلة. احفظ كل صفحة في ملف، واقرأ منه إذا كان حديثاً.\n\n**اسم الملف من العنوان.** العنوان فيه `/` و`?` لا تصلح لاسم ملف. `hashlib.sha256(url.encode()).hexdigest()[:24]` تصنع منه نصاً ثابتاً قصيراً. العنوان نفسه يعطي الاسم نفسه في كل مرة. ولا تستعمل `hash(url)`: تتغير مع كل تشغيل.\n\n**ومتى يصير قديماً؟** قارن `path.stat().st_mtime` بالوقت الآن. اثنتا عشرة ساعة وأنت تطور، وساعة أو أقل حين يعمل البرنامج فعلاً.\n\n**ولا تحفظ إلا الجيد.** صفحة خطأ في المخزن تبقى تخدعك حتى الغد. احفظ بعد `raise_for_status()`، واكتب ملفاً مؤقتاً ثم `os.replace`، حتى لا يبقى نصف صفحة إذا انقطع التيار.\n\nوضع مجلد `cache/` في `.gitignore`: ليس من عملك، وفيه محتوى غيرك.',
        'While you write the program you will run it fifty times. Fifty times twenty pages is a thousand requests, to repair a comma. Keep each page in a file, and read from there if it is fresh.\n\n**The file name comes from the address.** An address has `/` and `?`, which do not fit in a file name. `hashlib.sha256(url.encode()).hexdigest()[:24]` makes a short steady text from it. The same address gives the same name every time. Do not use `hash(url)`: it changes with every run.\n\n**When is it old?** Compare `path.stat().st_mtime` with the time now. Twelve hours while you develop, and an hour or less when the program runs for real.\n\n**Keep only what is good.** An error page in the cache fools you until tomorrow. Save after `raise_for_status()`, and write a draft file and then `os.replace`, so that no half page is left if the power goes.\n\nPut the folder `cache/` in `.gitignore`: it is not your work, and it has the content of others.'),
      `# first run shop_site.py in another window
import hashlib
import os
import time
from pathlib import Path

import requests

def cached(get, folder="cache", max_age_hours=12):
    """The same get, but a fresh copy on the disk is used first."""
    folder = Path(folder)
    folder.mkdir(exist_ok=True)

    def get_or_read(url):
        path = folder / (hashlib.sha256(url.encode()).hexdigest()[:24] + ".html")
        if path.exists() and time.time() - path.stat().st_mtime < max_age_hours * 3600:
            return path.read_bytes()
        content = get(url)                               # an error here goes up: nothing is saved
        draft = path.with_suffix(".tmp")
        draft.write_bytes(content)
        os.replace(draft, path)
        return content
    return get_or_read

asked = []
def get(url):
    asked.append(url)
    time.sleep(1)
    r = requests.get(url, timeout=15)
    r.raise_for_status()
    return r.content

fetch = cached(get, "cache-trial")
BASE = "http://127.0.0.1:8200/catalogue/page-"
for round_number in (1, 2):
    sizes = [len(fetch(f"{BASE}{n}.html")) for n in (1, 2)]
    print("round", round_number, "- pages read:", len(sizes), "- requests so far:", len(asked))
try:
    fetch(BASE + "99.html")
except requests.HTTPError as e:
    print(e.response.status_code, "- files kept:", len(list(Path("cache-trial").iterdir())))

# prints
# round 1 - pages read: 2 - requests so far: 2
# round 2 - pages read: 2 - requests so far: 2
# 404 - files kept: 2`,
      B('نسيان المخزن حين تتساءل «لماذا لا أرى السعر الجديد؟». اطبع سطراً يقول من أين جاءت الصفحة: الملف أم الموقع.', 'Forgetting the cache when you wonder “why do I not see the new price?”. Print a line that says where the page came from: the file or the site.'), {}),
    L(B('صفحات التفاصيل، وصفحة معطلة', 'The detail pages, and a broken one'),
      B('القائمة فيها الاسم والسعر. والباقي، كرقم الصنف والوزن، في صفحة كل منتج. فتطلب صفحة لكل منتج، وهنا يكبر العدد: عشرون منتجاً عشرون طلباً، وألف منتج ربع ساعة أو أكثر. فاسأل أولاً: هل تحتاجها كلها؟ ربما تكفيك تفاصيل ما تغير سعره.\n\n**وصفحة واحدة معطلة لا توقف الباقي**، ولا تختفي أيضاً:\n\n```\ntry:\n    details = read_details(get(url))\nexcept requests.RequestException as e:\n    failed.append((url, str(e)))\n    continue\n```\n\nفي الآخر تقول: «19 نجحت، 1 فشلت: item/13».\n\n**لكن الفشل الكثير شيء آخر.** إذا فشلت خمس صفحات متتالية، فالموقع متعب أو منعك. توقف، ولا تكمل إلى الألف.\n\nوما تمسكه محدد: `RequestException` لمشاكل الشبكة. أما خطأ في كودك، مثل `KeyError`، فاتركه يوقفك لتصلحه.',
        'The list has the name and the price. The rest, such as the item number and the weight, is on the page of each product. So you ask for a page for each product, and here the count grows: twenty products are twenty requests, and a thousand are a quarter of an hour or more. So ask first: do you need them all? The details of those whose price changed may be enough.\n\n**One broken page does not stop the rest**, and does not vanish either:\n\n```\ntry:\n    details = read_details(get(url))\nexcept requests.RequestException as e:\n    failed.append((url, str(e)))\n    continue\n```\n\nAt the end you say: “19 worked, 1 failed: item/13”.\n\n**Many failures are another thing.** If five pages in a row fail, the site is tired or has blocked you. Stop, and do not go on to the thousandth.\n\nWhat you catch is exact: a `RequestException` for trouble on the network. A mistake in your own code, such as a `KeyError`, should stop you so that you repair it.'),
      `# first run shop_site.py in another window
import time

import requests
from bs4 import BeautifulSoup

class TooManyFailures(Exception):
    pass

def collect_details(get, urls, stop_after=5):
    """Details of each page, and the pages that failed."""
    done, failed, in_a_row = {}, [], 0
    for url in urls:
        try:
            soup = BeautifulSoup(get(url), "html.parser")
        except requests.RequestException as e:
            status = e.response.status_code if e.response is not None else type(e).__name__
            failed.append((url, status))
            in_a_row += 1
            if in_a_row == stop_after:
                raise TooManyFailures(f"{stop_after} failures in a row, the last: {failed[-1]}") from e
            continue
        in_a_row = 0
        done[url] = {tr.th.get_text(): tr.td.get_text() for tr in soup.select("table tr")}
    return done, failed

def get(url):
    time.sleep(1)
    r = requests.get(url, timeout=15)
    r.raise_for_status()
    return r.content

ITEM = "http://127.0.0.1:8200/item/{}.html"
done, failed = collect_details(get, [ITEM.format(n) for n in (12, 13, 14)])
for url, row in done.items():
    print(url.rsplit("/", 1)[1], row)
print("failed:", failed)
try:
    collect_details(get, [ITEM.format(n) for n in (101, 102, 103)], stop_after=2)
except TooManyFailures as e:
    print("stopped:", e)

# prints
# 12.html {'SKU': 'SH-012', 'Stock': '3', 'Weight': '480 g'}
# 14.html {'SKU': 'SH-014', 'Stock': '9', 'Weight': '560 g'}
# failed: [('http://127.0.0.1:8200/item/13.html', 500)]
# stopped: 2 failures in a row, the last: ('http://127.0.0.1:8200/item/102.html', 404)`,
      B('`except Exception: continue`. تخفي خطأ في كودك أنت، وتنهي ألف طلب بقائمة فارغة.', '`except Exception: continue`. It hides a mistake in your own code, and ends a thousand requests with an empty list.'), {}),
    L(B('أكمل من حيث توقفت', 'Go on from where you stopped'),
      B('بعد 700 صفحة من ألف انقطع الإنترنت. هل تبدأ من جديد؟ المخزن يحل نصف المشكلة: ما أخذته في الملفات. والنصف الثاني أن تعرف ماذا أنجزت.\n\n**سطر لكل سجل، فور الانتهاء منه.** ملف JSONL الذي عرفته في الأسبوع التاسع: كل سطر JSON مستقل، تضيفه في آخر الملف. إذا توقف البرنامج، فما كُتب باق. وعند البدء تقرأ الملف، وتبني `set` بما فيه، وتتجاوزه.\n\nوآخر سطر قد يكون ناقصاً إذا انقطع التيار في أثناء الكتابة. فالقارئ يتجاهل **السطر الأخير وحده** إذا كان خراباً. أما سطر خراب في الوسط فمشكلة تُقال.\n\n**وماذا عن ملف الفاشلة؟** اكتبها في ملف وحدها، وأعدها وحدها غداً.\n\nوالناتج النهائي، CSV أو Excel، يُصنع من JSONL في الآخر. فإذا أردت شكلاً آخر، لا تعود إلى الموقع.',
        'After 700 pages of a thousand the internet went. Do you start over? The cache solves half of the problem: what you took is in the files. The other half is to know what you have finished.\n\n**A line for each record, as soon as it is done.** The JSONL file that you know from week 9: each line is JSON by itself, and you add it at the end of the file. If the program stops, what was written stays. At the start you read the file, build a `set` of what is in it, and pass over that.\n\nThe last line may be cut if the power went during the writing. So the reader passes over **the last line alone** when it is broken. A broken line in the middle is a problem that has to be said.\n\n**What about the ones that failed?** Write them in a file of their own, and try them alone tomorrow.\n\nThe final result, a CSV or Excel file, is made from the JSONL at the end. If you want another form, you do not go back to the site.'),
      `import json
from pathlib import Path

def read_done(path):
    """The records already written. Only a last line that was cut is passed over."""
    path = Path(path)
    records = {}
    lines = path.read_text(encoding="utf-8").splitlines() if path.exists() else []
    for number, line in enumerate(lines, start=1):
        try:
            record = json.loads(line)
        except json.JSONDecodeError:
            if number == len(lines):
                path.write_text("".join(text + "\\n" for text in lines[:-1]), encoding="utf-8")
                break
            raise ValueError(f"{path}: line {number} is broken")
        records[record["url"]] = record
    return records

def work(urls, path, read, stop_at=None):
    done = read_done(path)
    todo = [u for u in urls if u not in done]
    print(f"{len(done)} done before, {len(todo)} to do")
    with open(path, "a", encoding="utf-8") as f:
        for url in todo:
            if url == stop_at:
                f.write('{"url": "/it')                    # the power goes in the middle of a line
                return
            f.write(json.dumps({"url": url, "size": read(url)}, ensure_ascii=False) + "\\n")
            f.flush()

urls = [f"/item/{n}" for n in range(1, 6)]
work(urls, "items.jsonl", len, stop_at="/item/4")
work(urls, "items.jsonl", len)
print(len(read_done("items.jsonl")), Path("items.jsonl").read_text(encoding="utf-8").count("\\n"))
work(urls, "items.jsonl", len)`,
      B('جمع كل شيء في قائمة في الذاكرة، والحفظ في آخر سطر من البرنامج. خطأ في المنتج 999 يضيع 998.', 'Gathering all of it in a list in memory, and saving in the last line of the program. A mistake in product 999 loses 998.'), { run: 1 }),
    L(B('افحص قبل أن تصدق', 'Check before you believe'),
      B('انتهى البرنامج دون خطأ، وعندك ملف. هل هو صحيح؟ خمسة أسئلة قبل أن تعطيه لأحد:\n\n1. **العدد**: قريب من المتوقع؟ ومساوٍ لما يقوله الموقع؟\n2. **التكرار**: هل يظهر عنوان مرتين؟ منتج انتقل من صفحة إلى التالية وأنت تقرأ يظهر مرتين، وجاره يضيع.\n3. **الناقص**: كم بلا سعر؟ قارنه بالأمس.\n4. **المعقول**: أقل سعر وأعلى سعر. سعر `0.01` أو `9999999` قيمة خاصة، أو خطأ في قراءتك.\n5. **العين**: خذ ثلاثة عشوائياً، وافتحها في المتصفح، وقارن.\n\nاجعل الأربعة الأولى دالة تطبع تقريراً صغيراً في آخر كل تشغيل. والخامس يدك.\n\nواحفظ مع البيانات **وقتها ومصدرها**: `taken_at` بتوقيت معلوم، والعنوان. سعر بلا تاريخ لا يفيد بعد شهر.',
        'The program ended with no error, and you have a file. Is it right? Five questions before you give it to anybody:\n\n1. **The count**: is it near what you expect? Is it equal to what the site says?\n2. **Repeats**: does an address show twice? A product that moved from one page to the next while you were reading shows twice, and its neighbour is lost.\n3. **Missing**: how many with no price? Compare it with yesterday.\n4. **Sense**: the lowest price and the highest. A price of `0.01` or `9999999` is a special value, or a mistake in your reading.\n5. **Your eyes**: take three at random, open them in the browser, and compare.\n\nMake the first four a function that prints a small report at the end of every run. The fifth is by hand.\n\nKeep with the data **its time and its source**: a `taken_at` in a known time zone, and the address. A price with no date is of no use after a month.'),
      `from collections import Counter
from decimal import Decimal

def report(rows, expected=None):
    """A short report, and the list of what looks wrong."""
    prices = [r["price"] for r in rows if r["price"] is not None]
    repeats = [url for url, count in Counter(r["url"] for r in rows).items() if count > 1]
    wrong = []
    if expected is not None and len(rows) != expected:
        wrong.append(f"{len(rows)} rows, the site says {expected}")
    if repeats:
        wrong.append(f"{len(repeats)} address(es) twice, such as {repeats[0]}")
    if len(prices) < 0.8 * len(rows):
        wrong.append(f"only {len(prices)} of {len(rows)} have a price")
    if prices and max(prices) > 100 * sorted(prices)[len(prices) // 2]:
        wrong.append(f"the highest price {max(prices)} is very far from the middle one")
    line = f"{len(rows)} rows, {len(prices)} with a price, from {min(prices)} to {max(prices)}" if prices else f"{len(rows)} rows, no prices"
    return line, wrong

good = [{"url": f"/item/{n}", "price": Decimal(n * 10)} for n in range(1, 10)]
print(*report(good, expected=9))
bad = good[:8] + [good[7] | {"price": Decimal("9999999")}]
line, wrong = report(bad, expected=10)
print(line)
for w in wrong:
    print(" -", w)
print(*report([], expected=20))`,
      B('الفحص بعد أن يصل التقرير إلى المدير. اجعله قبل الحفظ: تقرير فيه أخطاء لا يُكتب فوق الجيد.', 'Checking after the report has got to the manager. Put it before the saving: a report with mistakes is not written over the good one.'), { run: 1 })
  ],
  practice: [
    P('شغّل مثال الدرس الأول، ثم غيّر `max_pages` إلى 2.', 'Run the example of lesson 1, and then change `max_pages` to 2.', '20 منتجاً في 3 صفحات، ثم رسالة واضحة بدلاً من نتيجة ناقصة.', '20 products on 3 pages, and then a clear message in place of a result with parts missing.'),
    P('شغّل مثال المخزن مرتين، وراقب نافذة الموقع في الثانية.', 'Run the cache example twice, and watch the window of the site in the second.', 'في المرة الثانية طلب واحد فقط، هو `page-99`. احذف المجلد وأعد.', 'In the second run there is a single request, `page-99`. Delete the folder and run it again.'),
    P('أوقف موقع التدريب بـ Ctrl+C في منتصف مثال التفاصيل.', 'Stop the practice site with Ctrl+C in the middle of the example with the details.', '`ConnectionError` بين الفاشلة، ثم توقف بعد العدد الذي حددته.', 'A `ConnectionError` among the failed ones, and then a stop after the number that you set.'),
    P('افتح `items.jsonl` من الدرس الرابع في المحرر، واكسر سطراً في الوسط، وشغّل.', 'Open `items.jsonl` of lesson 4 in the editor, break a line in the middle, and run it.', '`ValueError` فيها رقم السطر. الأخير وحده يُتجاوز.', 'A `ValueError` with the number of the line. Only the last one is passed over.'),
    P('اجمع كل منتجات موقع التدريب في `products.jsonl`، ثم اصنع منه CSV و Excel.', 'Gather all products of the practice site in `products.jsonl`, and then make a CSV and an Excel file from it.', '20 صفاً، واحد منها بلا سعر. افتح CSV في Excel: هل العربية سليمة؟ (`utf-8-sig`)', '20 rows, one with no price. Open the CSV in Excel: is the Arabic right? (`utf-8-sig`)'),
    P('احسب: ألف منتج، وثانية بين الطلبات، وصفحات القائمة فيها 8. كم يحتاج برنامجك؟', 'Work it out: a thousand products, a second between requests, and 8 on each list page. How long does your program need?', '125 صفحة قائمة وألف صفحة تفاصيل، نحو 19 دقيقة. هل تحتاج التفاصيل كلها؟', '125 list pages and a thousand detail pages, about 19 minutes. Do you need all of the details?')
  ],
  drills: [
    D(B('اكتب المولد `walk(first, next_of, limit)`: يعيد العناوين بدءاً من `first`، و`next_of(url)` تعيد التالي أو `None`. ويرفع `RuntimeError` إذا عاد إلى عنوان زاره، أو إذا وُجد عنوان بعد `limit` عناوين.', 'Write the generator `walk(first, next_of, limit)`: it yields the addresses from `first` on, where `next_of(url)` returns the next one or `None`. It raises a `RuntimeError` if it comes back to an address it has visited, or if there is one more after `limit` addresses.'),
      'def walk(first, next_of, limit):\n    url = first\n    while url:\n        yield url\n        url = next_of(url)\n',
      { test: 'chain = {"a": "b", "b": "c", "c": None}\nassert list(walk("a", chain.get, 10)) == ["a", "b", "c"]\nassert list(walk("a", chain.get, 3)) == ["a", "b", "c"], "exactly the limit is fine"\nimport itertools\ndef ends(gen):\n    got = []\n    try:\n        for x in itertools.islice(gen, 50):\n            got.append(x)\n    except RuntimeError:\n        return got, True\n    return got, False\nassert ends(walk("a", chain.get, 2)) == (["a", "b"], True), "the limit"\nassert ends(walk("a", {"a": "b", "b": "a"}.get, 10)) == (["a", "b"], True), "a ring"' },
      [B('`seen = set()` قبل الحلقة، والفحصان قبل `yield`.', '`seen = set()` before the loop, and both checks before the `yield`.')],
      'def walk(first, next_of, limit):\n    seen, url = set(), first\n    while url:\n        if url in seen:\n            raise RuntimeError(f"back to {url}")\n        if len(seen) == limit:\n            raise RuntimeError(f"more than {limit} pages")\n        seen.add(url)\n        yield url\n        url = next_of(url)\n'),
    D(B('اكتب `cache_name(url)`: اسم ملف ثابت من العنوان، ينتهي بـ `.html`، فيه 24 حرفاً من `sha256`. وعنوانان يختلفان فيما بعد `#` فقط لهما الاسم نفسه.', 'Write `cache_name(url)`: a steady file name from the address that ends in `.html`, with 24 characters of the `sha256`. Two addresses that differ only after a `#` have the same name.'),
      'def cache_name(url):\n    return str(hash(url)) + ".html"\n',
      { test: 'import hashlib, re\nname = cache_name("http://a.example/x?page=2")\nassert re.fullmatch(r"[0-9a-f]{24}\\.html", name), name\nassert name == hashlib.sha256(b"http://a.example/x?page=2").hexdigest()[:24] + ".html"\nassert cache_name("http://a.example/x?page=2#top") == name\nassert cache_name("http://a.example/x?page=3") != name' },
      [B('`urldefrag(url).url` أولاً.', '`urldefrag(url).url` first.'), B('`hashlib.sha256(text.encode()).hexdigest()[:24]`', '`hashlib.sha256(text.encode()).hexdigest()[:24]`')],
      'import hashlib\nfrom urllib.parse import urldefrag\n\n\ndef cache_name(url):\n    clean = urldefrag(url).url\n    return hashlib.sha256(clean.encode()).hexdigest()[:24] + ".html"\n'),
    D(B('اكتب `collect(urls, read, stop_after)`: تنادي `read(url)` لكل عنوان، وتعيد `(done, failed)`: قاموس الناتج وقائمة العناوين الفاشلة. تمسك `OSError` فقط. وإذا فشل `stop_after` **على التوالي** ترفع `RuntimeError`.', 'Write `collect(urls, read, stop_after)`: it calls `read(url)` for each address, and returns `(done, failed)`: a dictionary of results and a list of the addresses that failed. It catches only `OSError`. If `stop_after` of them fail **in a row**, it raises a `RuntimeError`.'),
      'def collect(urls, read, stop_after):\n    done, failed = {}, []\n    for url in urls:\n        try:\n            done[url] = read(url)\n        except Exception:\n            failed.append(url)\n    return done, failed\n',
      { test: 'def read(url):\n    if "x" in url:\n        raise ConnectionError(url)\n    if url == "bug":\n        raise KeyError(url)\n    return len(url)\nassert collect(["a", "x1", "bb", "x2", "x3", "c"], read, 3) == ({"a": 1, "bb": 2, "c": 1}, ["x1", "x2", "x3"])\ntry:\n    collect(["a", "x1", "x2", "b"], read, 2)\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError("two in a row must stop it")\ntry:\n    collect(["a", "bug"], read, 2)\nexcept KeyError:\n    pass\nelse:\n    raise AssertionError("a KeyError is a mistake in the code: let it out")' },
      [B('عداد يعود إلى الصفر مع كل نجاح.', 'A counter that goes back to zero with each success.'), B('`ConnectionError` و`TimeoutError` من أبناء `OSError`.', '`ConnectionError` and `TimeoutError` are kinds of `OSError`.')],
      'def collect(urls, read, stop_after):\n    done, failed, in_a_row = {}, [], 0\n    for url in urls:\n        try:\n            done[url] = read(url)\n            in_a_row = 0\n        except OSError as e:\n            failed.append(url)\n            in_a_row += 1\n            if in_a_row == stop_after:\n                raise RuntimeError(f"{stop_after} failures in a row") from e\n    return done, failed\n'),
    D(B('اكتب `resume(lines, urls)`: `lines` أسطر ملف JSONL، في كل منها `url`. تعيد العناوين الباقية من `urls` بترتيبها. السطر الأخير الخراب يُتجاوز، والخراب في الوسط يرفع `ValueError` فيها رقم السطر.', 'Write `resume(lines, urls)`: `lines` are the lines of a JSONL file, each with a `url`. It returns the addresses of `urls` that are left, in their order. A broken last line is passed over, and one in the middle raises a `ValueError` with the number of the line.'),
      'import json\n\n\ndef resume(lines, urls):\n    done = {json.loads(line)["url"] for line in lines}\n    return [u for u in urls if u not in done]\n',
      { test: 'a, b = \'{"url": "/1"}\', \'{"url": "/2", "n": 5}\'\nurls = ["/1", "/2", "/3"]\nassert resume([a, b], urls) == ["/3"]\nassert resume([], urls) == urls\nassert resume([a, \'{"url": "/2\'], urls) == ["/2", "/3"]\ntry:\n    resume([a, "{", b], urls)\nexcept json.JSONDecodeError as e:\n    raise AssertionError("say which line") from e\nexcept ValueError as e:\n    assert "2" in str(e), e\nelse:\n    raise AssertionError("a broken line in the middle")' },
      [B('`enumerate(lines, start=1)`، و`number == len(lines)` تعني الأخير.', '`enumerate(lines, start=1)`, where `number == len(lines)` is the last.'), B('`JSONDecodeError` من أبناء `ValueError`، فارفع خطأ جديداً برقم السطر.', 'A `JSONDecodeError` is a kind of `ValueError`, so raise a new one with the number of the line.')],
      'import json\n\n\ndef resume(lines, urls):\n    done = set()\n    for number, line in enumerate(lines, start=1):\n        try:\n            done.add(json.loads(line)["url"])\n        except json.JSONDecodeError:\n            if number < len(lines):\n                raise ValueError(f"line {number} is broken") from None\n    return [u for u in urls if u not in done]\n'),
    D(B('اكتب `problems(rows, expected)`: قائمة نصوص بما يبدو خاطئاً. `"count"` إذا اختلف العدد عن `expected`، و`"repeats"` إذا تكرر `url`، و`"prices"` إذا كان أقل من نصف الصفوف له `price` غير `None`. بهذا الترتيب. والقائمة الفارغة مع `expected` صفر سليمة.', 'Write `problems(rows, expected)`: a list of texts for what looks wrong. `"count"` if the number is not `expected`, `"repeats"` if a `url` is there twice, and `"prices"` if less than half of the rows have a `price` that is not `None`. In this order. An empty list with an `expected` of zero is fine.'),
      'def problems(rows, expected):\n    return []\n',
      { test: 'row = lambda n, price=5: {"url": f"/{n}", "price": price}\nassert problems([row(1), row(2)], 2) == []\nassert problems([], 0) == []\nassert problems([row(1), row(1)], 2) == ["repeats"]\nassert problems([row(1), row(2, None)], 2) == [], "exactly half is enough"\nassert problems([row(1, None), row(2, None), row(3, 0)], 5) == ["count", "prices"], "a price of 0 is a price"' },
      [B('`len({r["url"] for r in rows}) < len(rows)` تكشف التكرار.', '`len({r["url"] for r in rows}) < len(rows)` finds a repeat.'), B('`priced * 2 < len(rows)` بلا قسمة على الصفر.', '`priced * 2 < len(rows)` has no division by zero.')],
      'def problems(rows, expected):\n    found = []\n    if len(rows) != expected:\n        found.append("count")\n    if len({r["url"] for r in rows}) < len(rows):\n        found.append("repeats")\n    priced = sum(r["price"] is not None for r in rows)\n    if priced * 2 < len(rows):\n        found.append("prices")\n    return found\n')
  ],
  code: [
    C(B('زائر كامل: انتظار ومخزن وإعادة محاولة', 'A whole visitor: a wait, a cache and new tries'), `"""visitor.py: the only place in the project that asks a site for a page."""
import hashlib
import os
import time
from pathlib import Path
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

import requests
from requests.adapters import HTTPAdapter
from urllib3.util import Retry


class Visitor:
    """visitor = Visitor(base, agent); visitor.get(url) gives the bytes of a page."""
    def __init__(self, base, agent, wait=1.0, cache="cache", max_age_hours=12.0):
        self.agent, self.folder, self.max_age = agent, Path(cache), max_age_hours * 3600
        self.session = requests.Session()
        self.session.headers["User-Agent"] = agent
        tries = Retry(total=3, backoff_factor=2, status_forcelist=(429, 502, 503, 504), respect_retry_after_header=True)
        self.session.mount("http://", HTTPAdapter(max_retries=tries))
        self.session.mount("https://", HTTPAdapter(max_retries=tries))
        self.rules = RobotFileParser(urljoin(base, "/robots.txt"))
        self.rules.read()
        self.wait, self.last, self.asked = max(wait, self.rules.crawl_delay(agent) or 0), 0.0, 0

    def get(self, url):
        path = self.folder / (hashlib.sha256(url.encode()).hexdigest()[:24] + ".html")
        if path.exists() and time.time() - path.stat().st_mtime < self.max_age:
            return path.read_bytes()
        if not self.rules.can_fetch(self.agent, url):
            raise PermissionError(f"robots.txt closes {url}")
        time.sleep(max(0.0, self.last + self.wait - time.monotonic()))
        response = self.session.get(url, timeout=15)
        self.last, self.asked = time.monotonic(), self.asked + 1
        response.raise_for_status()
        self.folder.mkdir(exist_ok=True)
        draft = path.with_suffix(".tmp")
        draft.write_bytes(response.content)
        os.replace(draft, path)
        return response.content


if __name__ == "__main__":                       # a trial on the practice site
    visitor = Visitor("http://127.0.0.1:8200", "price-watch/1.0 (+https://example.com/bot)")
    for page in (1, 2, 1):
        print(page, len(visitor.get(f"http://127.0.0.1:8200/catalogue/page-{page}.html")) > 500, "requests:", visitor.asked)`, {}),
    C(B('من JSONL إلى CSV يفتحه Excel', 'From JSONL to a CSV that Excel opens'), `import csv
import json
from pathlib import Path

def to_csv(source, target, columns):
    """Writes the chosen columns. A missing value is an empty cell, never a zero."""
    rows = [json.loads(line) for line in Path(source).read_text(encoding="utf-8").splitlines()]
    with open(target, "w", encoding="utf-8-sig", newline="") as f:       # -sig: Excel shows the Arabic
        out = csv.DictWriter(f, columns, extrasaction="ignore")
        out.writeheader()
        out.writerows(rows)
    return len(rows)

Path("p.jsonl").write_text('{"name": "Pen", "price": "5.00", "url": "/1"}\\n{"name": "Clock", "price": null, "url": "/2"}\\n', encoding="utf-8")
print(to_csv("p.jsonl", "p.csv", ["name", "price"]))
print(Path("p.csv").read_text(encoding="utf-8-sig"))`)
  ],
  words: [
    W('crawler', 'برنامج ينتقل من صفحة إلى أخرى عبر الروابط', 'a program that goes from page to page through the links', 'The crawler follows the next link.'),
    W('page cache', 'مجلد تحفظ فيه الصفحات لتقرأها ثانية دون طلب', 'a folder that keeps pages, to read them again with no request', 'The text came from the page cache.'),
    W('fresh', 'حديث، لم يمض عليه وقت طويل', 'recent, not old yet', 'The copy is still fresh.'),
    W('to resume', 'أن تكمل من حيث توقفت', 'to go on from where you stopped', 'Resume the work after the cut.'),
    W('in a row', 'واحد بعد الآخر دون فاصل', 'one after another with nothing between', 'Five failures in a row stop the program.'),
    W('detail page', 'صفحة عنصر واحد فيها كل بياناته', 'the page of one item with all of its data', 'The weight is on the detail page.')
  ],
  read: [
    R('Python: hashlib', 'https://docs.python.org/3/library/hashlib.html', 'بصمات النصوص والملفات.', 'Fingerprints of texts and files.'),
    R('Books to Scrape', 'https://books.toscrape.com/', 'موقع صُنع للتدريب، فيه ألف كتاب في 50 صفحة. بهدوء: ثانية بين الطلبات.', 'A site made for practice, with a thousand books on 50 pages. Go gently: a second between requests.')
  ],
  challenge: B('اجمع منتجات موقع التدريب كلها مع تفاصيلها في `products.jsonl`، وأوقف برنامجك بـ Ctrl+C في منتصف العمل مرتين. في الآخر: 20 منتجاً بلا تكرار، و19 لها تفاصيل، وواحد في `failed.jsonl`. واطبع عدد الطلبات: هل طلبت صفحة مرتين؟',
    'Gather all of the products of the practice site with their details in `products.jsonl`, and stop your program twice with Ctrl+C in the middle of the work. At the end: 20 products with no repeats, 19 with details, and one in `failed.jsonl`. Print the number of requests: did you ask for any page twice?'),
  quiz: [
    Q(B('لماذا لا نكتب `for page in range(1, 51)`؟', 'Why do we not write `for page in range(1, 51)`?'), [B('عدد الصفحات يتغير', 'The number of pages changes'), B('الحلقة أبطأ من رابط «التالي»', 'The loop is slower than the next link'), B('الخادم يرفض الأرقام المتتالية', 'The server refuses numbers in a row'), B('تبدأ الصفحات من صفر دائماً', 'Pages always start from zero')], B('الصفحة نفسها تعرف إن كان بعدها شيء. اتبع رابطها.', 'The page itself knows if there is something after it. Follow its link.')),
    Q(B('البرنامج يتبع «التالي»، ولم ينته منذ ساعة، والموقع صغير. ما السبب الأقرب؟', 'The program follows “next” and has not ended for an hour, on a small site. What is the likely cause?'), [B('آخر صفحة تعيده إلى صفحة زارها', 'The last page leads to an old one'), B('الانتظار ثانية بين الطلبات أبطأه', 'The wait of a second slowed it'), B('المخزن امتلأ فأعاد كل الصفحات', 'The cache is full, so it starts over'), B('الموقع يرسل صفحات كبيرة جداً', 'The site sends very big pages')], B('`set` بما زرته، وحد أعلى للصفحات. واحد منهما يكفي لهذا الخطأ، والاثنان لغيره.', 'A `set` of what you visited, and a limit on the pages. One is enough for this mistake, and both for others.')),
    Q(B('لماذا لا يصلح `hash(url)` اسماً لملف المخزن؟', 'Why does `hash(url)` not work as a name in the cache?'), [B('يتغير مع كل تشغيل للبرنامج', 'It changes with every run'), B('يعطي نصاً طويلاً جداً', 'It gives a very long text'), B('لا يقبل العناوين الطويلة', 'It takes no long addresses'), B('فيه رموز ممنوعة في الأسماء', 'It has signs not allowed in names')], B('بايثون تبدل بذرة `hash` للنصوص في كل تشغيل. أما `sha256` فثابتة دائماً.', 'Python changes the seed of `hash` for texts at each run. A `sha256` is always the same.')),
    Q(B('صفحة 500 حُفظت في المخزن. ما أثر ذلك؟', 'A 500 page was saved in the cache. What does it do?'), [B('تقرأ صفحة الخطأ حتى تنتهي مدتها', 'You read the error page till it is old'), B('يعيد البرنامج طلبها كل مرة وحده', 'The program asks for it again each time'), B('يحذفها المخزن عند أول قراءة', 'The cache deletes it on the first reading'), B('لا أثر، فحجمها صغير جداً', 'Nothing, as it is very small')], B('فاحفظ الصفحة بعد `raise_for_status()` فقط، حين تعرف أنها سليمة.', 'So save only after `raise_for_status()`, when the page is known to be good.')),
    Q(B('خمس صفحات متتالية أعطت 503. ما الأفضل؟', 'Five pages in a row gave a 503. What is best?'), [B('التوقف، والمحاولة لاحقاً', 'Stop, and try later'), B('تجاوزها وإكمال الباقي', 'Skip them and go on'), B('تقليل الانتظار لتنتهي أسرع', 'Wait less, to finish sooner'), B('تشغيل نسخة ثانية معه', 'Run a second copy beside it')], B('الموقع متعب. وإكمال ألف طلب يزيده تعباً، ولا يعطيك شيئاً.', 'The site is tired. A thousand more requests make it worse, and give you nothing.')),
    Q(B('جمعت 20 منتجاً، وواحد منها مكرر. ما الذي حدث على الأغلب؟', 'You gathered 20 products, and one is there twice. What most likely happened?'), [B('تغيرت القائمة أثناء القراءة', 'The list moved while you read it'), B('قرأ `select` العنصر نفسه مرتين', '`select` read one element twice'), B('أرسل المخزن صفحة لم تطلبها', 'The cache sent a page you did not ask for'), B('كُتب السطر نفسه مرتين في JSONL', 'JSONL writes each line twice')], B('دخل منتج جديد فانزاح الباقي: واحد يظهر مرتين، وآخر يضيع. فالتكرار إشارة إلى نقص.', 'A new product came in and the rest moved: one shows twice, and another is lost. So a repeat is a sign that something is missing.')),
    T(B('ما صيغة الملف الذي فيه JSON مستقل في كل سطر؟', 'What is the format of a file with a separate JSON on each line?'), ['jsonl', '.jsonl', 'json lines', 'jsonlines'], B('تضيف سطراً في آخره دون قراءة ما قبله، فيبقى ما كُتب إذا توقفت.', 'You add a line at its end without reading what is before, so what was written stays if you stop.')),
    T(B('ما الدالة في `os` التي تضع الملف المؤقت مكان الأصلي في خطوة واحدة؟', 'Which function in `os` puts a draft file in the place of the real one in one step?'), ['replace', 'os.replace', 'os.replace()', 'replace()'], B('فلا يرى أحد نصف ملف، ولو انقطع التيار في أثناء الكتابة.', 'So nobody sees half a file, even if the power goes during the writing.')),
    O(B('رتّب ما تفعله `get` مع كل عنوان.', 'Put in order what `get` does with each address.'), [B('تنظر في المخزن', 'Looks in the cache'), B('تسأل `robots.txt`', 'Asks `robots.txt`'), B('تنتظر دورها', 'Waits for its turn'), B('تطلب الصفحة', 'Asks for the page'), B('تفحص الرد', 'Checks the response'), B('تحفظ نسخة', 'Keeps a copy')], B('ما في المخزن لا يحتاج إلى انتظار ولا إذن، لأنك لا تزور الموقع أصلاً.', 'What is in the cache needs no wait and no permission, as you do not visit the site at all.'))
  ]
};
