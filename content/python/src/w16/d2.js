// Python week 16, day 2 — Beautiful Soup: bytes and encodings, select, texts and attributes, what may be missing, cleaning prices, full links, tables.
// Checked 2026-12-29 on Python 3.14 with beautifulsoup4 4.15.0 and requests 2.34.2; the examples marked run: 1 also run in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من HTML إلى بيانات: Beautiful Soup', 'From HTML to data: Beautiful Soup'),
  goal: B('تحول صفحة إلى قائمة سجلات نظيفة: نصوص كاملة، وأسعار أعداداً، وروابط تعمل، ولا قيمة ناقصة توقف البرنامج.',
    'You turn a page into a clean list of records: full texts, prices as numbers, links that work, and no missing value that stops the program.'),
  learn: [
    L(B('الشجرة والمحددات', 'The tree and the selectors'),
      B('في الأسبوع 14 قرأت HTML بـ `html.parser` وحدها، وكان ذلك عملاً كثيراً. **Beautiful Soup** تبني شجرة كاملة، وتبحث فيها بمحددات CSS التي تعرفها. وتصلح أيضاً الوسوم الناقصة كما يفعل المتصفح.\n\nثبتها مرة: `python -m pip install beautifulsoup4`. والاسم عند الاستيراد `bs4`.\n\n```\nsoup = BeautifulSoup(html, "html.parser")\n```\n\n- `soup.select(".product")` كل ما يطابق، في قائمة.\n- `soup.select_one("h1")` أول ما يطابق، أو `None`.\n- وتبحث داخل عنصر: `card.select_one(".price")`.\n\n**ومن العنصر تأخذ:**\n\n- النص: `el.get_text(" ", strip=True)`. و`strip` تحذف المسافات والأسطر، والأولى ما يوضع بين الأجزاء.\n- الخاصية: `a["href"]`، أو `a.get("title")` إذا كانت قد تنقص.\n- `el["class"]` قائمة، لأن الأصناف قد تكون كثيرة.\n\n**الطريقة دائماً:** حلقة على الصناديق، ثم بحث داخل كل صندوق. لا تأخذ كل الأسماء وحدها وكل الأسعار وحدها ثم تجمعهما: منتج واحد دون سعر يزحزح ما بعده كله.',
        'In week 14 you read HTML with `html.parser` alone, and it was much work. **Beautiful Soup** builds a whole tree, and searches it with the CSS selectors that you know. It also repairs missing tags, as a browser does.\n\nInstall it once: `python -m pip install beautifulsoup4`. The name to import is `bs4`.\n\n```\nsoup = BeautifulSoup(html, "html.parser")\n```\n\n- `soup.select(".product")` is all that match, in a list.\n- `soup.select_one("h1")` is the first that matches, or `None`.\n- You can search inside an element: `card.select_one(".price")`.\n\n**From an element you take:**\n\n- The text: `el.get_text(" ", strip=True)`. The `strip` drops spaces and new lines, and the first value is what goes between the parts.\n- An attribute: `a["href"]`, or `a.get("title")` if it may be missing.\n- `el["class"]` is a list, as there may be many classes.\n\n**The way is always:** a loop over the boxes, and then a search inside each box. Do not take all of the names alone and all of the prices alone and then join them: one product with no price moves all that follow it.'),
      `from bs4 import BeautifulSoup

html = """<main>
<article class="product"><h3><a href="../item/1.html" title="Notebook A5">Notebook</a></h3><p class="price">SAR 17.50</p></article>
<article class="product"><h3><a href="../item/7.html" title="Stapler">Stapler</a></h3></article>
<article class="product sale"><h3><a href="../item/4.html" title="Desk lamp">Desk lamp</a></h3><p class="price"><b>SAR</b>
 55.00</p></article>
</main>"""
soup = BeautifulSoup(html, "html.parser")

for card in soup.select(".product"):
    link, price = card.select_one("h3 a"), card.select_one(".price")
    print(link["title"], "|", link["href"], "|", price.get_text(" ", strip=True) if price else None, "|", card["class"])

names = [a["title"] for a in soup.select("h3 a")]          # the wrong way
prices = [p.get_text(" ", strip=True) for p in soup.select(".price")]
print("wrong:", list(zip(names, prices)))`,
      B('`zip` على قائمتين مختلفتي الطول لا تخطئ، بل تقف عند الأقصر. في المثال أخذت الدباسة سعر المصباح.', 'A `zip` of two lists of different lengths raises no error; it stops at the shorter. In the example the stapler took the price of the lamp.'), { run: 1 }),
    L(B('مرّر `content` لا `text`', 'Pass `content`, not `text`'),
      B('قد تفتح الصفحة فتجد `Ø¯ÙØªØ±` مكان «دفتر». السبب في سطر واحد:\n\n`BeautifulSoup(r.text, ...)`\n\n`r.text` تحول البايتات إلى نص، فتحتاج إلى معرفة الترميز. وتأخذه من رأس الرد `Content-Type`. فإذا كان الرأس `text/html` دون `charset`، وهو كثير، افترضت `requests` الترميز القديم `ISO-8859-1`، فتخرب العربية، ويصير `£` هو `Â£`.\n\n**العلاج: `BeautifulSoup(r.content, "html.parser")`.** تعطيها البايتات، فتقرأ هي `<meta charset="utf-8">` من داخل الصفحة. و`soup.original_encoding` تقول لك ما وجدته.\n\nوإذا كان الموقع يكذب في الاثنين، فقلها أنت: `BeautifulSoup(r.content, "html.parser", from_encoding="windows-1256")`، وهو ترميز مواقع عربية قديمة.\n\nوالمثال يبين الفرق دون إنترنت.',
        'You may open a page and find `Ã©` in place of “é”, and all of the Arabic spoiled. The cause is in one line:\n\n`BeautifulSoup(r.text, ...)`\n\n`r.text` turns the bytes into text, so it has to know the encoding. It takes that from the `Content-Type` header. If the header is `text/html` with no `charset`, which is common, `requests` takes the old encoding `ISO-8859-1`, Arabic is spoiled, and `£` becomes `Â£`.\n\n**The cure: `BeautifulSoup(r.content, "html.parser")`.** You give it the bytes, and it reads the `<meta charset="utf-8">` inside the page. `soup.original_encoding` tells you what it found.\n\nIf the site is wrong in both, say it yourself: `BeautifulSoup(r.content, "html.parser", from_encoding="windows-1256")`, the encoding of old Arabic sites.\n\nThe example shows the difference with no internet.'),
      `from bs4 import BeautifulSoup

content = '<html><head><meta charset="utf-8"></head><body><p class="price">£47.82 – café</p></body></html>'.encode("utf-8")

as_requests_text = content.decode("iso-8859-1")            # what r.text does when the header has no charset
print(repr(BeautifulSoup(as_requests_text, "html.parser").p.get_text()))

soup = BeautifulSoup(content, "html.parser")               # what you should do
print(repr(soup.p.get_text()), "|", soup.original_encoding)

old = "سعر خاص".encode("windows-1256")
print(BeautifulSoup(old, "html.parser", from_encoding="windows-1256").get_text() == "سعر خاص")`,
      B('إصلاح النص الخراب بـ `replace("Â", "")`. تصلح الجنيه، وتبقى العربية خراباً. أصلح القراءة لا الناتج.', 'Repairing the spoiled text with `replace("Â", "")`. It cures the pound sign, and the other letters stay spoiled. Repair the reading and not the result.'), { run: 1 }),
    L(B('ما قد يكون ناقصاً', 'What may be missing'),
      B('أشهر خطأ في هذا العمل:\n\n> `AttributeError: \'NoneType\' object has no attribute \'get_text\'`\n\nومعناه أن `select_one` لم تجد، فأعادت `None`. وله سببان مختلفان تماماً:\n\n1. **القيمة ناقصة فعلاً** في هذا المنتج: «السعر عند الطلب». وهذا طبيعي، والسجل يبقى وفيه `None`.\n2. **المحدد خاطئ** أو تغير الموقع. وهذا خطأ يجب أن يُسمع.\n\nفلا تكتب `try/except` حول كل شيء، لأنها تخفي الثاني. اكتب دالة صغيرة تقول أي حقل واجب:\n\n- `text(card, ".price")` تعيد `None` إذا لم توجد.\n- `text(card, "h3 a", need=True)` ترفع خطأ فيه اسم المحدد.\n\nوبعد القراءة **عُد**: كم منتجاً؟ وكم بلا سعر؟ منتج من عشرين شيء عادي. وعشرون من عشرين تعني أن الموقع تغير. وستبني هذا الفحص في اليوم الخامس.',
        'The best known error in this work:\n\n> `AttributeError: \'NoneType\' object has no attribute \'get_text\'`\n\nIt means that `select_one` found nothing and returned `None`. It has two very different causes:\n\n1. **The value really is missing** in this product: “Price on request”. This is normal, and the record stays with a `None` in it.\n2. **The selector is wrong**, or the site has changed. This is a mistake that has to be heard.\n\nSo do not write a `try/except` around everything, as it hides the second. Write a small function that says which field has to be there:\n\n- `text(card, ".price")` returns `None` if it is not there.\n- `text(card, "h3 a", need=True)` raises an error with the selector in it.\n\nAfter reading, **count**: how many products? How many with no price? One of twenty is normal. Twenty of twenty means that the site has changed. You will build this check on day five.'),
      `from bs4 import BeautifulSoup

class LayoutChanged(Exception):
    """A field that must be there is not."""

def text(box, selector, need=False):
    found = box.select_one(selector)
    if found is None:
        if need:
            raise LayoutChanged(f"no {selector!r} in: {box.get_text(' ', strip=True)[:40]!r}")
        return None
    return found.get_text(" ", strip=True)

soup = BeautifulSoup("""
<article class="product"><h3><a>Pen</a></h3><p class="price">SAR 5.00</p></article>
<article class="product"><h3><a>Clock</a></h3></article>""", "html.parser")

rows = [{"name": text(c, "h3 a", need=True), "price": text(c, ".price")} for c in soup.select(".product")]
print(rows)
print("no price:", sum(r["price"] is None for r in rows), "of", len(rows))

try:
    text(soup.select(".product")[0], "h3 .title", need=True)
except LayoutChanged as e:
    print("stop:", e)`,
      B('`except: price = 0`. الصفر سعر، وسيصير هذا المنتج أرخص منتج في تقريرك. القيمة الناقصة `None`.', '`except: price = 0`. A zero is a price, and this product becomes the cheapest in your report. A missing value is a `None`.'), { run: 1 }),
    L(B('تنظيف القيم وإكمال الروابط', 'Cleaning values and completing links'),
      B('ما يخرج من الصفحة نصوص كُتبت للعين: `SAR 1,249.00` و`(22 available)` و`٤٥٫٥٠ ر.س`. حوّلها في دالة واحدة، قبل أن تدخل قائمتك:\n\n- اسحب العدد بتعبير نمطي كما في الأسبوع العاشر، واحذف فاصلة الآلاف.\n- **المال `Decimal` لا `float`.**\n- إذا لم يوجد عدد فالناتج `None`، لا خطأ ولا صفر.\n- الأرقام العربية: `\\d` في بايثون تقبلها، و`int("٤٥")` أيضاً. والفاصلة العشرية العربية `٫` استبدلها بنقطة.\n\nواحذر الفاصلة الأوروبية: `1.249,00` عندهم هي `1,249.00` عندنا. انظر إلى موقعك مرة، واكتب الدالة له.\n\n**الروابط** داخل الصفحات ناقصة غالباً: `../item/1.html`. و`urljoin(page_url, href)` تكملها، بشرط أن تعطيها عنوان **الصفحة التي وجدت فيها الرابط**. وخذه من `r.url`، لأن الموقع ربما حولك إلى عنوان آخر.',
        'What comes out of a page is text that was written for the eye: `SAR 1,249.00`, `(22 available)`. Turn it in one function, before it goes into your list:\n\n- Take out the number with a regular expression, as in week 10, and drop the thousands comma.\n- **Money is a `Decimal` and not a `float`.**\n- If there is no number the result is `None`, not an error and not a zero.\n- Arabic digits: `\\d` in Python takes them, and so do `int` and `Decimal`. The Arabic decimal sign is another character: put a dot in its place.\n\nTake care with the European comma: their `1.249,00` is our `1,249.00`. Look at your site once, and write the function for it.\n\n**Links** in a page are mostly not whole: `../item/1.html`. A `urljoin(page_url, href)` completes them, if you give it the address of **the page where you found the link**. Take that from `r.url`, as the site may have sent you on to another address.'),
      `import re
from decimal import Decimal
from urllib.parse import urljoin

def to_price(text):
    if text is None:
        return None
    found = re.search(r"\\d[\\d,]*(\\.\\d+)?", text.replace("٫", "."))
    return Decimal(found[0].replace(",", "")) if found else None

for sample in ["SAR 1,249.00", "Now only 95 SAR!", "Price on request", "٤٥٫٥٠", None]:
    print(ascii(sample), "->", to_price(sample))

page = "http://127.0.0.1:8200/catalogue/page-2.html"
for href in ["../item/9.html", "page-3.html", "/cart", "?sort=price", "https://other.example/x", "//cdn.example/a.png"]:
    print(f"{href:<26}{urljoin(page, href)}")`,
      B('`base + href`: تعمل مع `/cart` وتعطي عنواناً خاطئاً مع `../item/9.html`. استعمل `urljoin` دائماً.', '`base + href`: it works for `/cart`, and gives a wrong address for `../item/9.html`. Always use `urljoin`.'), { run: 1 }),
    L(B('الجداول، ودالة واحدة للصفحة', 'Tables, and one function for the page'),
      B('**الجدول** أسهل ما تقرؤه، لأن `<th>` تسمي القيم. ولجدول مواصفات فيه اسم وقيمة في كل صف، القاموس سطر واحد. ولجدول فيه عناوين فوق وصفوف تحت:\n\n```\nheads = [th.get_text(strip=True) for th in table.select("thead th")]\nrows = [dict(zip(heads, [td.get_text(strip=True) for td in tr.select("td")], strict=True))\n        for tr in table.select("tbody tr")]\n```\n\nو`strict=True` ترفع خطأ إذا اختلف العدد، وهذا يحدث مع خلايا مدموجة بـ `colspan`.\n\n**وقسم برنامجك قسمين لا يختلطان:**\n\n1. دالة **تجلب**: عنوان يدخل، وبايتات تخرج.\n2. دالة **تقرأ**: بايتات تدخل، وسجلات تخرج. لا إنترنت فيها.\n\nفالثانية تختبرها على ملف HTML محفوظ على جهازك: سريعة، وتعمل دون اتصال، ولا تزعج الموقع في كل تجربة. احفظ صفحة واحدة في `samples/page-1.html` في أول ساعة من العمل.',
        '**A table** is the easiest thing to read, as the `<th>` name the values. For a table of details, with a name and a value in each row, the dictionary is one line. For a table with headings above and rows under them:\n\n```\nheads = [th.get_text(strip=True) for th in table.select("thead th")]\nrows = [dict(zip(heads, [td.get_text(strip=True) for td in tr.select("td")], strict=True))\n        for tr in table.select("tbody tr")]\n```\n\nThe `strict=True` raises an error when the counts differ, which happens with cells joined by a `colspan`.\n\n**Split your program into two parts that do not mix:**\n\n1. A function that **gets**: an address goes in, and bytes come out.\n2. A function that **reads**: bytes go in, and records come out. There is no internet in it.\n\nYou test the second on an HTML file saved on your computer: it is quick, works with no connection, and does not trouble the site at each try. Save one page in `samples/page-1.html` in the first hour of the work.'),
      `# first run shop_site.py in another window
import re
from decimal import Decimal
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

def read_products(content, page_url):
    """The products of one page. No internet here: easy to test on a saved file."""
    products = []
    for card in BeautifulSoup(content, "html.parser").select(".product"):
        link, price = card.select_one("h3 a"), card.select_one(".price")
        number = re.search(r"\\d[\\d,]*\\.?\\d*", price.get_text()) if price else None
        products.append({"name": link["title"], "url": urljoin(page_url, link["href"]),
                         "price": Decimal(number[0].replace(",", "")) if number else None,
                         "in_stock": "in" in card.select_one(".stock")["class"]})
    return products

def read_details(content):
    rows = BeautifulSoup(content, "html.parser").select("table tr")
    return {row.th.get_text(strip=True): row.td.get_text(strip=True) for row in rows}

r = requests.get("http://127.0.0.1:8200/catalogue/page-1.html", timeout=10)
r.raise_for_status()
products = read_products(r.content, r.url)
print(len(products), "products,", sum(p["price"] is None for p in products), "with no price")
print(products[3])
print(read_details(requests.get(products[3]["url"], timeout=10).content))

# prints
# 8 products, 1 with no price
# {'name': 'Desk lamp', 'url': 'http://127.0.0.1:8200/item/4.html', 'price': Decimal('55.00'), 'in_stock': True}
# {'SKU': 'SH-004', 'Stock': '1', 'Weight': '160 g'}`,
      B('طلب الصفحة من الموقع في كل تجربة للمحدد. احفظها مرة، وجرّب مئة مرة على الملف.', 'Asking the site for the page at each try of a selector. Save it once, and try a hundred times on the file.'), {})
  ],
  practice: [
    P('ثبّت المكتبة: `python -m pip install beautifulsoup4`، ثم `python -c "import bs4; print(bs4.__version__)"`.', 'Install the library: `python -m pip install beautifulsoup4`, and then `python -c "import bs4; print(bs4.__version__)"`.', 'رقم مثل `4.15.0`. ثبتها داخل بيئة المشروع، كما في الأسبوع التاسع.', 'A number such as `4.15.0`. Install it inside the environment of the project, as in week 9.'),
    P('احفظ الصفحة الأولى من موقعنا في ملف: `Path("samples/page-1.html").write_bytes(r.content)`.', 'Save the first page of our site to a file: `Path("samples/page-1.html").write_bytes(r.content)`.', 'ملف تفتحه بالمتصفح وترى العربية سليمة. `write_bytes` تحفظ ما وصل كما هو.', 'A file that you can open in the browser with the Arabic whole. `write_bytes` keeps what came as it is.'),
    P('في نافذة بايثون، على الملف: جرّب `soup.select(".product")` ثم `len(...)`، ثم محدداً خاطئاً.', 'In the Python window, on that file: try `soup.select(".product")`, then `len(...)`, and then a wrong selector.', '8، ثم 0 دون أي خطأ. لهذا نعد النتائج.', '8, and then 0 with no error at all. This is why we count the results.'),
    P('اطبع `card.prettify()` لصندوق واحد.', 'Print `card.prettify()` for one box.', 'HTML مرتب بإزاحة. هذه أسرع طريقة لترى ما بداخله.', 'Neat, indented HTML. It is the quickest way to see what is inside.'),
    P('بدّل `r.content` بـ `r.text` في مثال الدرس الخامس، واطبع أول اسم.', 'Put `r.text` in place of `r.content` in the example of lesson 5, and print the first name.', 'اسم خراب، لأن رأس الرد دون `charset`.', 'A spoiled name, as the header of the response has no `charset`.'),
    P('افتح صفحة فيها جدول تعرفه، واحفظها ملفاً، واقرأ جدولها إلى قائمة قواميس.', 'Open a page with a table that you know, save it as a file, and read its table into a list of dictionaries.', 'صف لكل سطر. وإذا رفعت `strict=True` خطأ، ففي الجدول خلايا مدموجة.', 'A dictionary for each row. If `strict=True` raises an error, the table has joined cells.')
  ],
  drills: [
    D(B('اكتب `to_price(text)`: `Decimal` من نص مثل `"SAR 1,249.00"` أو `"95 only"`. وإذا كان `None` أو لا عدد فيه فأعد `None`. وإذا كان فيه سعران، مثل `"was 120.00 now 95.00"`، فخذ **الأخير**.', 'Write `to_price(text)`: a `Decimal` from a text such as `"SAR 1,249.00"` or `"95 only"`. If it is `None` or has no number, return `None`. If it has two prices, such as `"was 120.00 now 95.00"`, take the **last**.'),
      'import re\nfrom decimal import Decimal\n\n\ndef to_price(text):\n    return Decimal(re.search(r"\\d+", text)[0])\n',
      { test: 'from decimal import Decimal as X\nassert to_price("SAR 1,249.00") == X("1249.00")\nassert to_price("95 only") == X(95) and isinstance(to_price("95 only"), X)\nassert to_price("was 120.00 now 95.00") == X("95.00")\nassert to_price("Price on request") is None and to_price(None) is None and to_price("") is None\nassert to_price("Total: 12.50.") == X("12.50"), "a full stop at the end"' },
      [B('`re.findall(r"\\d[\\d,]*(?:\\.\\d+)?", text or "")` تعطي كل الأعداد نصوصاً.', '`re.findall(r"\\d[\\d,]*(?:\\.\\d+)?", text or "")` gives all of the numbers as text.'), B('المجموعة `(?:...)` لا تُلتقط، فتعيد `findall` النص كاملاً.', 'A `(?:...)` group is not captured, so `findall` returns the whole text.')],
      'import re\nfrom decimal import Decimal\n\n\ndef to_price(text):\n    numbers = re.findall(r"\\d[\\d,]*(?:\\.\\d+)?", text or "")\n    return Decimal(numbers[-1].replace(",", "")) if numbers else None\n'),
    D(B('اكتب `full_links(page_url, hrefs)`: الروابط كاملة، دون تكرار، بترتيب ظهورها، ومن **الموقع نفسه فقط**. وتتجاهل `mailto:` و`#top` و`None`، وتحذف ما بعد `#`.', 'Write `full_links(page_url, hrefs)`: whole links, none twice, in the order they appear, and only from **the same site**. It passes over `mailto:`, `#top` and `None`, and drops what follows a `#`.'),
      'from urllib.parse import urljoin\n\n\ndef full_links(page_url, hrefs):\n    return [urljoin(page_url, h) for h in hrefs]\n',
      { test: 'page = "http://shop.example/catalogue/page-1.html"\nhrefs = ["../item/1.html", "page-2.html", "mailto:a@shop.example", "#top", None, "../item/1.html#reviews", "https://other.example/x", "/cart", ""]\nassert full_links(page, hrefs) == ["http://shop.example/item/1.html", "http://shop.example/catalogue/page-2.html", "http://shop.example/cart"]\nassert full_links(page, []) == []' },
      [B('`urldefrag(url).url` تحذف ما بعد `#`.', '`urldefrag(url).url` drops what follows the `#`.'), B('قارن `urlsplit(link).netloc` بصفحتك، واستبعد الصفحة نفسها، فإليها يصير `#top` والنص الفارغ.', 'Compare `urlsplit(link).netloc` with your page, and leave out the page itself, which is what `#top` and an empty text become.')],
      'from urllib.parse import urldefrag, urljoin, urlsplit\n\n\ndef full_links(page_url, hrefs):\n    links = []\n    for href in hrefs:\n        link = urldefrag(urljoin(page_url, href or "")).url\n        same_site = urlsplit(link).netloc == urlsplit(page_url).netloc\n        if same_site and link != page_url and link not in links:\n            links.append(link)\n    return links\n'),
    D(B('اكتب `pair_up(cards)`: كل بطاقة قاموس فيه `name`، وقد يكون فيه `price` نصاً. تعيد `(rows, missing)`: الصفوف أزواج `(name, price)` ومعها `None` للناقص، والعدد الناقص. البطاقة التي ليس لها `name` ترفع `ValueError` فيها رقمها من 1.', 'Write `pair_up(cards)`: each card is a dictionary with a `name`, and maybe a `price` text. It returns `(rows, missing)`: the rows are pairs `(name, price)` with `None` for a missing one, and the number of missing ones. A card with no `name` raises a `ValueError` with its number, from 1.'),
      'def pair_up(cards):\n    names = [c["name"] for c in cards]\n    prices = [c["price"] for c in cards if "price" in c]\n    return list(zip(names, prices)), 0\n',
      { test: 'assert pair_up([{"name": "Pen", "price": "5"}, {"name": "Clock"}, {"name": "Lamp", "price": "55"}]) == ([("Pen", "5"), ("Clock", None), ("Lamp", "55")], 1)\nassert pair_up([]) == ([], 0)\ntry:\n    pair_up([{"name": "Pen"}, {"price": "5"}])\nexcept ValueError as e:\n    assert "2" in str(e), e\nelse:\n    raise AssertionError("a card with no name")' },
      [B('حلقة واحدة على البطاقات، لا قائمتان.', 'One loop over the cards, and not two lists.'), B('`enumerate(cards, start=1)`', '`enumerate(cards, start=1)`')],
      'def pair_up(cards):\n    rows = []\n    for number, card in enumerate(cards, start=1):\n        if not card.get("name"):\n            raise ValueError(f"card {number} has no name")\n        rows.append((card["name"], card.get("price")))\n    return rows, sum(price is None for _, price in rows)\n'),
    D(B('اكتب `read_bytes(content, header)`: نص الصفحة من بايتاتها. الترميز من `charset=` في الرأس إذا كان موجوداً، وإلا فمن `<meta charset="...">` في أول 1024 بايت، وإلا `utf-8`. والبايتات الخاطئة تصير علامة استفهام خاصة (`errors="replace"`)، ولا يتوقف.', 'Write `read_bytes(content, header)`: the text of a page from its bytes. The encoding is from `charset=` in the header if there is one, or else from the `<meta charset="...">` in the first 1024 bytes, or else `utf-8`. Wrong bytes become a special mark (`errors="replace"`), and it does not stop.'),
      'def read_bytes(content, header):\n    return content.decode("iso-8859-1")\n',
      { test: 'word = "\\u0633\\u0639\\u0631"\nassert read_bytes(word.encode("windows-1256"), "text/html; charset=windows-1256") == word\nassert read_bytes(b\'<meta charset="utf-8">\' + word.encode(), "text/html").endswith(word)\nassert read_bytes(b"<meta charset=windows-1256>" + word.encode("windows-1256"), "text/html").endswith(word)\nassert read_bytes(word.encode(), "") == word\nassert read_bytes(b"a\\xffb", "text/html") == "a\\ufffdb"' },
      [B('النمط `charset=["\']?([\\w-]+)` يصلح للاثنين.', 'The pattern `charset=["\']?([\\w-]+)` fits both.'), B('أول البايتات تُقرأ `ascii` بـ `errors="ignore"` للبحث فقط.', 'Read the first bytes as `ascii` with `errors="ignore"`, only for the search.')],
      'import re\n\n\ndef read_bytes(content, header):\n    start = content[:1024].decode("ascii", errors="ignore")\n    found = re.search(r"charset=[\\"\']?([\\w-]+)", header) or re.search(r"<meta charset=[\\"\']?([\\w-]+)", start)\n    return content.decode(found[1] if found else "utf-8", errors="replace")\n'),
    { kind: 'css', html: '<main><article class="product"><h3><a href="1.html">Pen</a></h3><p class="price">5.00</p></article><article class="product sale"><h3><a href="2.html">Lamp</a></h3><p class="price old">55.00</p><p class="price">44.00</p></article></main><aside><p class="price">9.00</p></aside>',
      task: B('اكتب محدداً يأخذ السعر **الحالي** لكل منتج: داخل `.product` فقط (لا الإعلان الجانبي)، ودون السعر القديم `.old`.', 'Write a selector that takes the **current** price of each product: only inside a `.product` (not the advert on the side), and without the `.old` price.'),
      starter: '.price', solution: '.product .price:not(.old)',
      hints: [B('المسافة تعني «داخل».', 'A space means “inside”.'), B('`:not(.old)` تستبعد، وBeautiful Soup تفهمها أيضاً.', '`:not(.old)` leaves out, and Beautiful Soup understands it too.')] }
  ],
  code: [
    C(B('قارئ جداول عام', 'A general reader of tables'), `from bs4 import BeautifulSoup

def read_table(content, selector="table"):
    """The rows of one table as dictionaries. The first row with only <th> gives the names."""
    table = BeautifulSoup(content, "html.parser").select_one(selector)
    if table is None:
        raise ValueError(f"no table for {selector!r}")
    heads, rows = None, []
    for number, tr in enumerate(table.select("tr"), start=1):
        cells = [c.get_text(" ", strip=True) for c in tr.select("th, td")]
        if heads is None:
            heads = cells
        elif len(cells) != len(heads):
            raise ValueError(f"row {number} has {len(cells)} cells, not {len(heads)}")
        else:
            rows.append(dict(zip(heads, cells)))
    return rows

html = """<table><tr><th>City</th><th>Orders</th></tr>
<tr><td>Riyadh</td><td>14</td></tr><tr><th>Abha &amp; Khamis</th><td>3</td></tr></table>"""
print(read_table(html))
try:
    read_table(html.replace("<td>14</td>", ""))
except ValueError as e:
    print("stop:", e)`),
    C(B('اختبار القارئ على صفحة صغيرة في الكود', 'Testing the reader on a small page inside the code'), `from bs4 import BeautifulSoup

CARD = '<article class="product"><h3><a href="{id}.html" title="{name}">x</a></h3>{price}</article>'

def read_names_and_prices(html):
    result = []
    for card in BeautifulSoup(html, "html.parser").select(".product"):
        price = card.select_one(".price")
        result.append((card.select_one("h3 a")["title"], price.get_text(strip=True) if price else None))
    return result

page = CARD.format(id=1, name="Pen &lt;blue&gt;", price='<p class="price">5.00</p>') + CARD.format(id=2, name="Clock", price="")
assert read_names_and_prices(page) == [("Pen <blue>", "5.00"), ("Clock", None)]
assert read_names_and_prices("<main></main>") == []
print("tests passed")`)
  ],
  words: [
    W('parse', 'أن تقرأ نصاً له قواعد وتخرج منه بيانات', 'to read a text that has rules and get data out of it', 'Parse the page and return the products.'),
    W('missing value', 'قيمة ليست موجودة في السجل', 'a value that is not there in the record', 'Keep a missing value as None.'),
    W('to extract', 'أن تستخرج شيئاً من شيء', 'to take something out of something else', 'Extract the number from the text.'),
    W('raw', 'كما وصل، دون تنظيف', 'as it came, not cleaned', 'Save the raw page first.'),
    W('sample', 'ملف أو جزء صغير تجرب عليه', 'a small file or part to try things on', 'Keep a sample page in the project.')
  ],
  read: [
    R('Beautiful Soup documentation', 'https://www.crummy.com/software/BeautifulSoup/bs4/doc/', 'اقرأ أقسام CSS selectors و`get_text` و`Encodings`.', 'Read the parts on CSS selectors, `get_text` and encodings.'),
    R('Python: urllib.parse', 'https://docs.python.org/3/library/urllib.parse.html', 'فيها `urljoin` و`urldefrag` و`urlsplit`.', 'It has `urljoin`, `urldefrag` and `urlsplit`.')
  ],
  challenge: B('احفظ ثلاث صفحات من موقع التدريب ملفات، واكتب `read_products` مع اختبارات تعمل على الملفات وحدها. ثم غيّر في أحدها اسم الصنف `price` بيدك، وتأكد أن برنامجك يقول ما الذي تغير، ولا يعطي قائمة فارغة بصمت.',
    'Save three pages of the practice site as files, and write `read_products` with tests that work on the files alone. Then change the class name `price` by hand in one of them, and make sure that your program says what has changed, and does not give an empty list in silence.'),
  quiz: [
    Q(B('ماذا تعيد `soup.select(".prise")` إذا أخطأت في الاسم؟', 'What does `soup.select(".prise")` return when you misspell the name?'), [B('قائمة فارغة دون خطأ', 'An empty list, with no error'), 'None', B('خطأ `KeyError` باسم الصنف', 'A `KeyError` with the name'), B('أقرب اسم موجود', 'The nearest name')], B('لذلك تعد النتائج. البرنامج الذي يقرأ صفراً يبدو كأنه نجح.', 'So you count the results. A program that reads nothing looks as if it worked.')),
    Q(B('الأسماء العربية تظهر رموزاً غريبة. ما أول ما تغيره؟', 'Names with special letters come out as strange symbols. What do you change first?'), [B('`r.text` إلى `r.content`', '`r.text` to `r.content`'), B('`html.parser` إلى `lxml`', '`html.parser` to `lxml`'), B('`select` إلى `find_all`', '`select` to `find_all`'), B('ترميز ملف بايثون نفسه', 'The encoding of the Python file')], B('فتقرأ المكتبة الترميز من داخل الصفحة، ولا تخمنه `requests` من رأس ناقص.', 'The library then reads the encoding inside the page, and `requests` does not guess it from a poor header.')),
    Q(B('جمعت الأسماء في قائمة والأسعار في أخرى ثم `zip`. منتج واحد بلا سعر. ما النتيجة؟', 'You gathered the names in one list and the prices in another, and then used `zip`. One product has no price. What is the result?'), [B('كل ما بعده يأخذ سعر غيره', 'All after it get the price of another'), B('المنتج وحده يأخذ `None`', 'That product alone gets a `None`'), B('خطأ لأن الطولين مختلفان', 'An error, as the lengths differ'), B('يُحذف هذا المنتج وحده', 'That product alone is dropped')], B('ولا رسالة تخبرك. اقرأ كل صندوق وحده، فيبقى السعر مع صاحبه.', 'No message tells you. Read each box by itself, and the price stays with its owner.')),
    Q(B('`price.get_text()` رفعت `\'NoneType\' object has no attribute`. ما الذي حدث؟', '`price.get_text()` raised `\'NoneType\' object has no attribute`. What happened?'), [B('`select_one` لم تجد شيئاً', '`select_one` found nothing'), B('العنصر موجود ونصه فارغ', 'The element is there, with no text'), B('السعر ليس عدداً صحيحاً', 'The price is not a whole number'), B('الصفحة لم تصل كاملة', 'The page came only in part')], B('اسأل: ناقص في هذا المنتج فقط، أم في الجميع؟ الثاني يعني أن المحدد خاطئ.', 'Ask: is it missing in this product alone, or in all? The second means that the selector is wrong.')),
    Q(B('المنتج بلا سعر. ما الذي تحفظه؟', 'A product has no price. What do you keep?'), ['None', '0', '"0.00"', B('لا تحفظ المنتج', 'Leave the product out')], B('الصفر سعر، فيصير أرخص منتج. وحذفه يجعلك تظن أنه اختفى من الموقع.', 'A zero is a price, and makes it the cheapest. Leaving it out makes you think that it is gone from the site.')),
    Q(B('الصفحة `http://s.example/a/b.html` فيها `href="../c.html"`. ما العنوان الكامل؟', 'The page `http://s.example/a/b.html` has `href="../c.html"`. What is the whole address?'), ['http://s.example/c.html', 'http://s.example/a/c.html', 'http://s.example/a/../c.html', 'http://c.html'], B('`..` تصعد مجلداً. و`urljoin` تحسبها، فلا تكتبها بيدك.', 'The `..` goes up a folder. `urljoin` works it out, so do not do it by hand.'), 'from urllib.parse import urljoin; print(urljoin("http://s.example/a/b.html", "../c.html"))'),
    T(B('ما الدالة التي تعيد أول عنصر يطابق محدد CSS، أو `None`؟', 'Which method returns the first element that matches a CSS selector, or `None`?'), ['select_one', 'select_one()', 'soup.select_one', '.select_one', '.select_one()'], B('أما `select` فتعيد قائمة دائماً، ولو فارغة.', 'A `select` always returns a list, even an empty one.')),
    T(B('ما ناتج `BeautifulSoup(\'<p class="a b">x</p>\', "html.parser").p["class"]`؟', 'What does `BeautifulSoup(\'<p class="a b">x</p>\', "html.parser").p["class"]` give?'), ["['a', 'b']", '["a", "b"]', "['a','b']", '["a","b"]'], B('قائمة، فاكتب `"in" in el["class"]`، ولا تقارنها بنص.', 'A list, so write `"in" in el["class"]`, and do not compare it with a text.'), null, 'from bs4 import BeautifulSoup; print(BeautifulSoup(\'<p class="a b">x</p>\', "html.parser").p["class"])'),
    O(B('رتّب رحلة سعر من الصفحة إلى قائمتك.', 'Put in order the way of a price from the page to your list.'), [B('بايتات الصفحة `r.content`', 'The bytes of the page, `r.content`'), B('شجرة `BeautifulSoup`', 'The tree of `BeautifulSoup`'), B('صندوق المنتج `.product`', 'The box of the product, `.product`'), B('نص السعر داخل الصندوق', 'The text of the price in the box'), B('العدد `Decimal`', 'The number, a `Decimal`')], B('والتحويل إلى عدد آخر خطوة، في دالة وحدها تختبرها بنصوص غريبة.', 'Turning it into a number is the last step, in a function of its own that you test with odd texts.'))
  ]
};
