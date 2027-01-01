// Python week 33, day 5 — when it fails at night: evidence, one place for the names, which failure is it, the same browser on a server, and when to stop.
// Checked 2026-12-31 with Playwright 1.63.0 and Microsoft Edge against portal.py; the drills with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حين يفشل ليلاً', 'When it fails at night'),
  goal: B('تترك وراء كل فشل دليلاً يكفي لإصلاحه، وتجمع أسماء الأزرار في مكان واحد، وتعرف أي فشل يُعاد وأيها يحتاج إلى إنسان، وتشغّل المتصفح على خادم بلا مفاجآت.',
    'You leave enough evidence behind each failure to repair it, keep the names of the buttons in one place, know which failure to try again and which needs a person, and run the browser on a server without surprises.'),
  learn: [
    L(B('دليل من الليل', 'Evidence from the night'),
      B('السجل يقول: `Timeout 4000ms exceeded`. هل كانت الصفحة بطيئة، أم اختفى الزر، أم انتهت الجلسة؟ لا تعرف، والصفحة لم تعد موجودة. فاحفظ عند الفشل ثلاثة أشياء:\n\n- **صورة:** `page.screenshot(full_page=True)`. نظرة واحدة تكفي غالباً.\n- **نص:** العنوان، والخطأ، و`aria_snapshot()`: ما في الصفحة كما يراه الإنسان، سطراً سطراً. تستطيع أن تبحث فيه.\n- **أثر** (trace): فيلم كامل. كل خطوة، والصفحة قبلها وبعدها، والشبكة. تبدأه بـ `context.tracing.start(...)`، وتحفظه بـ `tracing.stop(path=...)`.\n\nلتشاهد الأثر: `playwright show-trace file.zip`. يحتاج هذا الأمر إلى Chromium الذي يثبّته `playwright install chromium`. أو افتح `trace.playwright.dev` وألق الملف فيه: يعمل كله داخل متصفحك.\n\n**وقاعدتان:**\n\n1. احفظ عند الفشل فقط، وارم الباقي. مئة ليلة ناجحة لا يحتاجها أحد.\n2. **ابدأ الأثر بعد الدخول.** انظر إلى آخر سطرين في المثال: الأثر الذي بدأ قبل الدخول فيه كلمة المرور. وفي كل أثر بيانات عملائك، فعامله مثلها.',
        'The log says `Timeout 4000ms exceeded`. Was the page slow, is the button gone, or has the session ended? You do not know, and the page is not there any more. So save three things when it fails:\n\n- **A picture:** `page.screenshot(full_page=True)`. One look is often enough.\n- **A text:** the address, the error, and an `aria_snapshot()`: what is on the page as a person sees it, line by line. You can search in it.\n- **A trace:** the whole film. Each step, the page before and after it, and the network. You begin it with `context.tracing.start(...)`, and save it with `tracing.stop(path=...)`.\n\nTo watch a trace: `playwright show-trace file.zip`. This command needs the Chromium that `playwright install chromium` installs. Or open `trace.playwright.dev` and drop the file there: all of it runs inside your browser.\n\n**There are two rules:**\n\n1. Save it only when something failed, and throw the rest away. Nobody needs a hundred good nights.\n2. **Begin the trace after signing in.** See the last two lines of the example: the trace that began before it has the password inside. And each trace holds the data of your customers, so treat it like that.'),
      `import os
import zipfile
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

from evidence import evidence
from session import signed_in

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        page.set_default_timeout(4000)
        try:
            with evidence(page, "order 1005"):
                page.goto("/orders")
                page.get_by_role("button", name="Send").click()    # there is no such button
        except Exception as error:
            print("the error:", str(error).splitlines()[0])
            files = sorted(Path("evidence").iterdir())[-3:]
            print("in the folder:", [path.suffix for path in files], "| the note:", error.__notes__[0][:9])
        text = files[1].read_text(encoding="utf-8")
        print("what the page was:", [line.strip() for line in text.splitlines() if "heading" in line or "status" in line])

    context = browser.new_context(base_url="http://127.0.0.1:8300")    # and what if the trace begins before the sign-in?
    context.tracing.start(screenshots=True, snapshots=True)
    page = context.new_page()
    page.goto("/login")
    page.get_by_label("User name").fill("demo")
    page.get_by_label("Password").fill(os.environ["PORTAL_PASSWORD"])
    page.get_by_role("button", name="Sign in").click()
    expect(page.get_by_role("heading", name="Orders")).to_be_visible()
    context.tracing.stop(path="early.zip")
    for name in (files[2], Path("early.zip")):
        with zipfile.ZipFile(name) as trace:
            print(name.name[-14:], "| the password is in it:", any(os.environ["PORTAL_PASSWORD"].encode() in trace.read(part) for part in trace.namelist()))
    Path("early.zip").unlink()
    browser.close()

# prints
# the error: Locator.click: Timeout 4000ms exceeded.
# in the folder: ['.png', '.txt', '.zip'] | the note: evidence:
# what the page was: ['- heading "Orders" [level=1]', '- status: 23 orders, page 1 of 3']
# order_1005.zip | the password is in it: False
# early.zip | the password is in it: True`,
      B('فشل البرنامج مرة كل أسبوع، ثلاثة أشهر، ولم يستطع أحد أن يكرر الفشل. أضافوا صورة عند الخطأ. في الصورة الأولى: «الموقع في صيانة حتى السادسة صباحاً».', 'The program failed once a week for three months, and nobody could make it fail again. They added a picture for each error. The first one said: “We are down for maintenance until 6 in the morning”.'), { show: 1 }),
    L(B('كل الأسماء في مكان واحد', 'All names in one place'),
      B('اسم زر الحفظ مكتوب في سبعة ملفات. غيّره الموقع من `Save order` إلى `Submit`، فأصلحت ستة. هذا سبب **كائن الصفحة** (page object): كلاس لكل صفحة، فيه الأسماء، وما تستطيع الصفحة أن تفعله.\n\nانظر كيف صار البرنامج يُقرأ:\n\n```\norders.open().find("PO-5001", orders=1).row(number)\n```\n\nلا أزرار ولا حقول، بل ما يريده العمل.\n\n**وما الذي يدخل في الكلاس؟**\n\n- المحددات، كلها، في `__init__`. لا تكلّف شيئاً: المحدد وصف، ولا يبحث حتى تستعمله.\n- الأفعال: `open`، `find`، `save`. وكل فعل **ينتظر نتيجته** قبل أن يعود، فلا ينتظر من يناديه.\n- ما تقوله الصفحة: رقم الطلب، أو `ValueError` بنصها.\n\n**وما الذي لا يدخل؟** قرارات العمل. «أدخل الطلب إن لم يكن موجوداً» مكانها دالة أخرى، تُختبر بلا متصفح.\n\nولا تبنِ عشرة كلاسات لبرنامج يضغط زرين. ابدأ به حين يتكرر الاسم الثاني.',
        'The name of the button for saving is in seven files. The site changed it from `Save order` to `Submit`, and you repaired six. This is the reason for a **page object**: a class for each page, with the names in it, and with what the page can do.\n\nSee how the program reads now:\n\n```\norders.open().find("PO-5001", orders=1).row(number)\n```\n\nThere are no buttons and no fields, but what the work wants.\n\n**What goes into the class?**\n\n- The locators, all of them, in `__init__`. They cost nothing: a locator is a description, and does not search until you use it.\n- The actions: `open`, `find`, `save`. Each action **waits for its result** before it returns, so whoever calls it does not wait.\n- What the page says: the number of the order, or a `ValueError` with its text.\n\n**What does not go in?** Decisions of the business. “Enter the order if it is not there” belongs in another function, that is tested without a browser.\n\nDo not build ten classes for a program that presses two buttons. Begin with it when a name shows up for the second time.'),
      `from playwright.sync_api import sync_playwright

from pages import NewOrderPage, OrdersPage
from session import signed_in

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        orders = OrdersPage(page).open()
        print("on the first page:", orders.rows.count(), "rows")
        orders.next.click()
        print("order 1015 is on page 2:", orders.on_page(2).row(1015).count() == 1)

        number = NewOrderPage(page).save({"customer": "Huda A.", "city": "Jeddah", "quantity": "2", "date": "2027-01-12", "reference": "PO-5001"})
        print("entered as", number, "| found:", orders.open().find("PO-5001", orders=1).row(number).get_by_role("cell").all_inner_texts()[:4])
        try:
            NewOrderPage(page).save({"customer": "", "city": "Jeddah", "quantity": "2", "date": "2027-01-12", "reference": "PO-5002"})
        except ValueError as error:
            print("refused:", error)
    browser.close()

# prints
# on the first page: 10 rows
# order 1015 is on page 2: True
# entered as 1024 | found: ['1024', 'Huda A.', 'Jeddah', '25.00']
# refused: Please fill in: customer`,
      B('كتب مبرمج كلاساً فيه `click_save()` و`fill_name()` و`click_ok()`: دالة لكل زر. لم يختف زر واحد من البرنامج، وصار عنده ملف زائد. الفعل هو `save(order)`.', 'A programmer wrote a class with `click_save()`, `fill_name()` and `click_ok()`: one function for each button. Not a single button had left the program, and there was one more file. The action is `save(order)`.'), { show: 1 }),
    L(B('أي فشل هذا؟', 'Which failure is it?'),
      B('«حدث خطأ، فلنعد المحاولة» جواب واحد لأسئلة مختلفة. اقرأ الخطأ أولاً، وفيه أربعة أنواع:\n\n| ما في الرسالة | معناه | ما العمل |\n|---|---|---|\n| `net::ERR_...` | لم نصل إلى الخادم | أعد بعد قليل |\n| `strict mode violation` | الاسم يناسب عنصرين | أصلح الكود |\n| `Timeout ... exceeded` | لم يحدث ما ننتظره | انظر إلى الدليل |\n| `SignInFailed` | قال الموقع لا | إنسان، ولا إعادة |\n\nوالمهلة تحديداً لها سجل صغير في آخرها. انظر إلى المثال: زر لم يوجد أبداً، وزر موجود ورمادي. السطر الأول واحد، والسبب في الأسطر التي بعده: `element is not enabled`. فاحفظ الرسالة **كاملة**، لا سطرها الأول.\n\n**وكم تنتظر؟** المهلة الافتراضية 30 ثانية. مع 200 طلب وصفحة تغيّرت تصير ساعة ونصف من الانتظار. اضبطها مرة: `page.set_default_timeout(10_000)`. وتذكّر أنها تشمل `goto` أيضاً، فإن كانت فتحة الصفحة أبطأ من الضغط فاضبطها وحدها: `set_default_navigation_timeout`.',
        '“There was an error, so try again” is one answer to several questions. Read the error first. There are four kinds:\n\n| What the message has | What it means | What to do |\n|---|---|---|\n| `net::ERR_...` | we did not reach the server | try again a little later |\n| `strict mode violation` | the name fits two elements | repair the code |\n| `Timeout ... exceeded` | what we wait for did not happen | look at the evidence |\n| `SignInFailed` | the site said no | a person, and no second try |\n\nA time limit has a small log at its end. See the example: a button that was never there, and one that is there and grey. The first line is the same, and the reason is in the lines after it: `element is not enabled`. So save the **whole** message, and not its first line.\n\n**How long do you wait?** The limit is 30 seconds, unless you change it. With 200 orders and a page that has changed, that is more than an hour and a half of waiting. Set it once: `page.set_default_timeout(10_000)`. Remember that it counts for `goto`, too. If opening a page is slower than a click, set that alone: `set_default_navigation_timeout`.'),
      `from playwright.sync_api import Error, TimeoutError, sync_playwright


def what_now(error: Exception) -> str:
    text = str(error)
    if "net::ERR_" in text:
        return "try again later: the network, or their server"
    if "strict mode violation" in text:
        return "repair the program: the name fits several elements"
    if isinstance(error, TimeoutError):
        return "look at the evidence: it is slow, or something has changed"
    return "a person has to look"


PAGE = "<h1>Orders</h1><button>Save</button><button>Save as</button><button disabled>Send</button>"
STEPS = {
    "a closed port": lambda page: page.goto("http://127.0.0.1:8399/"),
    "two buttons": lambda page: page.get_by_role("button", name="Save").click(),
    "a button that is not there": lambda page: page.get_by_role("button", name="Delete").click(),
    "a button that is grey": lambda page: page.get_by_role("button", name="Send").click(),
}

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    for name, step in STEPS.items():
        page = browser.new_page()
        page.set_default_timeout(1500)                             # 30 seconds is the default: far too long for a list of 200
        page.set_content(PAGE)
        try:
            step(page)
        except Error as error:
            print(f"{name}: {what_now(error)}")
            for line in str(error).splitlines():                   # the first line says what, and the rest says why
                if "net::" in line or "not enabled" in line or "resolved to 2" in line or line.endswith('name="Delete")'):
                    print("     ", line.strip(" -"))
                    break
    browser.close()

# prints
# a closed port: try again later: the network, or their server
#       Page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:8399/
# two buttons: repair the program: the name fits several elements
#       Locator.click: Error: strict mode violation: get_by_role("button", name="Save") resolved to 2 elements:
# a button that is not there: look at the evidence: it is slow, or something has changed
#       waiting for get_by_role("button", name="Delete")
# a button that is grey: look at the evidence: it is slow, or something has changed
#       element is not enabled`,
      B('كان البرنامج يحفظ `str(error)[:80]` في السجل، ليبقى السجل قصيراً. كل الأخطاء صارت `Locator.click: Timeout 30000ms exceeded.`، والسبب كان دائماً في السطر الخامس.', 'The program saved `str(error)[:80]`, to keep the log short. All of its errors were `Locator.click: Timeout 30000ms exceeded.`, and the reason was always in the fifth line.'), { show: 1 }),
    L(B('المتصفح نفسه، في مكان آخر', 'The same browser, in another place'),
      B('يعمل عندك، ولا يعمل على الخادم. السبب غالباً ليس الكود، بل ما حوله. انظر إلى المثال: الصفحة نفسها، وثلاثة أماكن:\n\n- **اللغة:** `1,234.5` تصير `1.234,5` أو `١٬٢٣٤٫٥`. و`float()` تفشل، أو أسوأ: تعطي رقماً آخر.\n- **المنطقة الزمنية:** طلب الثانية عشرة ونصف ليلاً في الرياض هو طلب أمس عند الخادم.\n- **عرض النافذة:** على شاشة ضيقة تختفي القائمة خلف زر، ولا يوجد رابط Reports.\n\nفاكتب هذه الثلاثة دائماً، ولا تتركها للمكان:\n\n```\nbrowser.new_context(locale="en-US",\n    timezone_id="Asia/Riyadh",\n    viewport={"width": 1280, "height": 900})\n```\n\n**وعلى خادم Linux:** ثبّت المتصفح مع مكتبات النظام: `playwright install --with-deps chromium`. وفي Docker توجد صورة جاهزة من Microsoft اسمها `mcr.microsoft.com/playwright/python`، ورقم نسختها يجب أن يساوي نسخة Playwright عندك.\n\nولا شاشة هناك، فابق مع `headless=True`. ولترى ما يحدث على جهازك: `headless=False, slow_mo=300`.\n\nوأعط البرنامج على الخادم مستخدماً وحده، لا يملك إلا مجلده: المتصفح يفتح صفحات كتبها غيرك. وأغلقه في آخر كل تشغيل، فمتصفح منسي كل ليلة يملأ الذاكرة بعد أسبوع.',
        'It works on your computer, and not on the server. Mostly the reason is not the code, but what is around it. See the example, with the same page in three places:\n\n- **The language:** `1,234.5` becomes `1.234,5` or `١٬٢٣٤٫٥`. A `float()` fails or, worse, gives another number.\n- **The time zone:** an order at half past one in the morning in Riyadh is one of yesterday for the server.\n- **The width of the window:** on a narrow screen the menu hides behind a button, and there is no link Reports.\n\nSo always write these three down, and do not leave them to the place:\n\n```\nbrowser.new_context(locale="en-US",\n    timezone_id="Asia/Riyadh",\n    viewport={"width": 1280, "height": 900})\n```\n\n**On a Linux server:** install the browser together with the libraries of the system: `playwright install --with-deps chromium`. For Docker there is a ready image from Microsoft, `mcr.microsoft.com/playwright/python`, and the number of its version has to be the same as that of your Playwright.\n\nThere is no screen, so stay with `headless=True`. To see what happens on your own computer: `headless=False, slow_mo=300`.\n\nOn the server, give the program a user of its own, who has nothing but its folder: a browser opens pages that others have written. And close it at the end of each run, as one forgotten browser a night fills the memory after a week.'),
      `from datetime import date

from playwright.sync_api import sync_playwright

PLACES = {
    "your computer": {"locale": "en-US", "timezone_id": "Asia/Riyadh"},
    "a server in Germany": {"locale": "de-DE", "timezone_id": "UTC"},
    "a server, set to Arabic": {"locale": "ar-SA", "timezone_id": "UTC"},
}
SHOW = "() => [new Intl.NumberFormat().format(1234.5), new Date('2027-01-11T22:30:00Z').toLocaleDateString('en-CA'), innerWidth]"

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    for name, options in PLACES.items():
        page = browser.new_context(**options).new_page()
        number, day, width = page.evaluate(SHOW)
        print(f"{name}: {number} | the order of {date.fromisoformat(day):%d %B} | {width} wide")
    small = browser.new_context(viewport={"width": 400, "height": 800}).new_page()
    small.set_content("<style>@media (max-width: 600px) { nav { display: none } }</style><nav><a href='/reports'>Reports</a></nav>")
    print("the link Reports, on a narrow window:", small.get_by_role("link", name="Reports").count(), "found")
    browser.close()

# prints
# your computer: 1,234.5 | the order of 12 January | 1280 wide
# a server in Germany: 1.234,5 | the order of 11 January | 1280 wide
# a server, set to Arabic: ١٬٢٣٤٫٥ | the order of 11 January | 1280 wide
# the link Reports, on a narrow window: 0 found`,
      B('قرأ الخادم الألماني `1.250` ريالاً، وفهمها Python واحداً وربعاً. كل الأسعار فوق الألف صارت أرخص ألف مرة، ولم يحدث خطأ واحد.', 'The server in Germany read `1.250` riyals, and Python took it for one and a quarter. All prices above a thousand became a thousand times cheaper, without a single error.'), { show: 1 }),
    L(B('متى أكمل، ومتى أتوقف؟', 'When do I go on, and when do I stop?'),
      B('طلب واحد فيه خطأ. هل تتوقف الليلة كلها؟ لا. لكن إن فشلت كل الطلبات، فهل تجرّبها كلها، 200 مرة، كل مرة 10 ثوان؟ لا أيضاً.\n\nالقاعدة: **فشل متفرق يخص الطلب، وفشل متتابع يخص الموقع.**\n\n- خطأ في طلب: سجّله، وأكمل. الذي بعده قد يكون سليماً.\n- ثلاثة متتابعة: توقف. شيء أكبر تعطل.\n- `SignInFailed`: توقف من أول مرة. كل محاولة أخرى تقرّب قفل الحساب.\n\nوانظر إلى ما يعود من الدالة: **أربع** قوائم، لا «نجح» أو «فشل»: ما تم، وما فشل ولماذا، وما لم نصل إليه (`left`)، وسبب التوقف. هذا هو تقرير الصباح.\n\n`left` هي التي ينساها الجميع. من يقرأ «فشل 3» يظن أن الباقي دخل.\n\nولأن الإدخال «مرة واحدة» (أمس)، فالإصلاح بسيط: شغّله مرة أخرى على الملف نفسه.',
        'One order has a mistake in it. Does the whole night stop? No. But if every order fails, do you try all of them, 200 times, for 10 seconds each? No again.\n\nThe rule is that **single failures belong to the order, and a row of failures belongs to the site.**\n\n- A mistake in an order: write it down, and go on. The next one may be fine.\n- Three in a row: stop. Something larger is broken.\n- A `SignInFailed`: stop at the first one. Each further try brings the account nearer to being locked.\n\nLook at what comes back from the function: **four** lists, and not “it worked” or “it failed”. What is done, what failed and why, what we did not get to (`left`), and why it stopped. This is the report of the morning.\n\nIt is `left` that everybody forgets. Whoever reads “3 failed” thinks that all the others are in.\n\nAs each order goes in only once (yesterday), the repair is simple: run it again on the same file.'),
      `class SignInFailed(Exception):
    pass


def night(orders: list[str], enter, most: int = 3) -> dict:
    """One bad order does not stop the night. Three in a row do: then it is not the orders."""
    report = {"done": [], "failed": {}, "left": [], "stopped": ""}
    row = 0
    for i, order in enumerate(orders):
        try:
            enter(order)
        except SignInFailed as error:
            report["stopped"] = f"not signed in: {error}"
        except Exception as error:
            report["failed"][order], row = str(error), row + 1
            if row == most:
                report["stopped"] = f"{most} failures in a row, the last: {error}"
        else:
            report["done"].append(order)
            row = 0
        if report["stopped"]:
            report["left"] = [o for o in orders[i:] if o not in report["failed"]]
            break
    return report


def portal(bad: set[str], down_from: str = "Z", ends_at: str = ""):
    def enter(order: str) -> None:
        if order == ends_at:
            raise SignInFailed("Wrong user name or password")
        if order in bad:
            raise ValueError("Please fill in: city")
        if order >= down_from:
            raise TimeoutError("the page did not open")
    return enter


orders = ["A", "B", "C", "D", "E", "F", "G"]
print(night(orders, portal(bad={"B", "E"})))
print(night(orders, portal(bad=set(), down_from="C")))
print(night(orders, portal(bad=set(), ends_at="C")))

# prints
# {'done': ['A', 'C', 'D', 'F', 'G'], 'failed': {'B': 'Please fill in: city', 'E': 'Please fill in: city'}, 'left': [], 'stopped': ''}
# {'done': ['A', 'B'], 'failed': {'C': 'the page did not open', 'D': 'the page did not open', 'E': 'the page did not open'}, 'left': ['F', 'G'], 'stopped': '3 failures in a row, the last: the page did not open'}
# {'done': ['A', 'B'], 'failed': {}, 'left': ['C', 'D', 'E', 'F', 'G'], 'stopped': 'not signed in: Wrong user name or password'}`,
      B('تعطل الموقع عند الطلب الرابع من 300. أكمل البرنامج بأمانة: 296 محاولة، نصف دقيقة لكل واحدة. وصل تقرير الثامنة صباحاً في العاشرة والنصف، وفيه 296 سطراً بالمعنى نفسه.', 'The site broke down at the fourth order of 300. The program went on faithfully: 296 tries, half a minute each. The report of eight in the morning came at half past ten, with 296 lines that all said the same.'), { run: 1 })
  ],
  practice: [
    P('شغّل `playwright codegen --channel msedge http://127.0.0.1:8300/login`، وادخل، وأدخل طلباً بيدك.', 'Run `playwright codegen --channel msedge http://127.0.0.1:8300/login`, sign in, and enter an order by hand.', 'يُكتب الكود أمامك: `get_by_label`، `get_by_role`. بداية جيدة، وينقصه كل `expect`. وفيه كلمة المرور، فاحذفها.', 'The code is written before your eyes: `get_by_label`, `get_by_role`. It is a good start, and every `expect` is missing. The password is in it, so delete that.'),
    P('افتح ملف `.zip` من مجلد `evidence` بـ `playwright show-trace`، أو في `trace.playwright.dev`.', 'Open a `.zip` from the folder `evidence` with `playwright show-trace`, or at `trace.playwright.dev`.', 'اضغط على كل خطوة: الصفحة قبلها، وبعدها، ومكان الضغطة. ابحث عن لحظة الفشل.', 'Click on each step: the page before it, after it, and where the click was. Look for the moment of the failure.'),
    P('في المثال الأول احذف كل ما بعد `page.screenshot`، واسأل نفسك: هل تكفي الصورة وحدها؟', 'In the first example, delete all that comes after the `page.screenshot`, and ask yourself: is the picture alone enough?', 'هنا نعم: ترى أنه لا يوجد زر Send. وحين يكون السبب في الشبكة، لا.', 'Here it is: you see that there is no button Send. When the reason is in the network, it is not.'),
    P('شغّل البوابة بـ `--layout 2`، ثم المثال الثاني بلا تغيير.', 'Start the portal with `--layout 2`, and run the second example as it is.', 'نافذة What is new تمنع الضغط. أين تصلحها؟ في `pages.py` وحده، بسطر من يوم 1.', 'The window “What is new” is in the way. Where do you repair it? In `pages.py` alone, with a line from day 1.'),
    P('شغّل المثال الرابع بعد أن تكتب `locale="ar-SA"` في السطر الأول، واقرأ الرقم بـ `float()`.', 'Write `locale="ar-SA"` into the first line of the fourth example, run it, and read the number with `float()`.', '`ValueError`: الفاصلة `٬` والعلامة العشرية `٫` ليستا ما يعرفه Python.', 'A `ValueError`: the separators `٬` and `٫` are not the ones that Python knows.'),
    P('في المثال الأخير اجعل `most=1`، ثم `most=100`.', 'In the last example, make it `most=1`, and then `most=100`.', 'مع 1 يوقف طلب سيئ واحد الليلة كلها، ومع 100 تجرّب موقعاً معطلاً حتى الصباح.', 'With 1, a single bad order stops the whole night, and with 100 you try a broken site until the morning.')
  ],
  drills: [
    D(B('اكتب `kind_of(message)`: صنّف خطأ المتصفح. أعد `"network"` إن كان فيه `net::ERR_`، و`"name"` إن كان فيه `strict mode violation`، و`"closed"` إن كان فيه `has been closed`، و`"grey"` إن كان خطأ مهلة (`Timeout` ثم رقم ثم `ms exceeded`) وفيه `not enabled`، و`"covered"` إن كان خطأ مهلة وفيه `intercepts pointer events`، و`"timeout"` لأي مهلة أخرى، وإلا `"other"`. الترتيب كما كُتب هنا.', 'Write `kind_of(message)`: sort the errors of the browser. Return `"network"` if it has `net::ERR_` in it, `"name"` for `strict mode violation`, `"closed"` for `has been closed`, `"grey"` for a time limit (`Timeout`, then a number, then `ms exceeded`) that has `not enabled` in it, `"covered"` for one with `intercepts pointer events`, `"timeout"` for any other time limit, and otherwise `"other"`. The order is the one written here.'),
      `def kind_of(message):
    return "timeout" if "Timeout" in message else "other"`,
      { test: `assert kind_of("Page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:9/") == "network"
assert kind_of("Locator.click: Error: strict mode violation: get_by_role(...) resolved to 2 elements") == "name"
assert kind_of("Locator.click: Target page, context or browser has been closed") == "closed"
assert kind_of("Locator.click: Timeout 1500ms exceeded.\\nCall log:\\n - element is not enabled") == "grey"
assert kind_of("Locator.click: Timeout 30000ms exceeded.\\n - <div id=news> intercepts pointer events") == "covered"
assert kind_of("Locator.click: Timeout 30000ms exceeded.\\n - waiting for get_by_role(...)") == "timeout"
assert kind_of("the button Timeout settings is not enabled") == "other", "the word alone is not a time limit"` },
      [B('`re.search(r"Timeout \\d+ms exceeded", message)`', '`re.search(r"Timeout \\d+ms exceeded", message)`')],
      `import re

def kind_of(message):
    for text, kind in (("net::ERR_", "network"), ("strict mode violation", "name"), ("has been closed", "closed")):
        if text in message:
            return kind
    if not re.search(r"Timeout \\d+ms exceeded", message):
        return "other"
    if "not enabled" in message:
        return "grey"
    return "covered" if "intercepts pointer events" in message else "timeout"`),
    D(B('اكتب `to_delete(names, keep, days, today)`: أي أدلة نحذف؟ الأسماء مثل `"20270112-233015-PO-4003.zip"`، وللفشل الواحد عدة ملفات بالاسم نفسه ولاحقات مختلفة. ابق على أحدث `keep` من **الفشل** (لا من الملفات)، بشرط ألا يكون أقدم من `days` يوماً من `today` (تاريخ `date`). أعد الأسماء التي تُحذف، مرتبة. اسم لا يبدأ بهذا الشكل لا تلمسه.', 'Write `to_delete(names, keep, days, today)`: which evidence do we delete? Names look like `"20270112-233015-PO-4003.zip"`, and one failure has several files with the same name and other endings. Keep the newest `keep` **failures** (and not files), as long as they are not more than `days` days older than `today` (a `date`). Return the names to delete, sorted. Do not touch a name that does not begin in this form.'),
      `def to_delete(names, keep, days, today):
    return sorted(names)[:-keep]`,
      { test: `from datetime import date
names = [f"{day}-010000-{what}{end}" for day, what in (("20270110", "A"), ("20270111", "B"), ("20270112", "C")) for end in (".png", ".txt", ".zip")] + ["README.md", "20261201-010000-old.png"]
gone = to_delete(names, 2, 30, date(2027, 1, 12))
assert gone == ["20261201-010000-old.png", "20270110-010000-A.png", "20270110-010000-A.txt", "20270110-010000-A.zip"], gone
assert to_delete(names, 10, 30, date(2027, 1, 12)) == ["20261201-010000-old.png"], "too old, even if there is room"
assert to_delete(names, 10, 1, date(2027, 1, 12))[-1] == "20270110-010000-A.zip"
assert len(to_delete(names, 0, 30, date(2027, 1, 12))) == 10 and to_delete(["README.md"], 0, 1, date(2027, 1, 12)) == []` },
      [B('اسم الفشل هو ما قبل آخر نقطة: `name.rsplit(".", 1)[0]`. اجمعه في `set`.', 'The name of the failure is what comes before the last dot: `name.rsplit(".", 1)[0]`. Collect them in a `set`.'), B('`re.match(r"(\\d{8})-\\d{6}-", name)`، ثم `datetime.strptime(..., "%Y%m%d").date()`. وانتبه: `[-0:]` تعيد كل شيء.', '`re.match(r"(\\d{8})-\\d{6}-", name)`, and then a `datetime.strptime(..., "%Y%m%d").date()`. Take care: `[-0:]` returns everything.')],
      `import re
from datetime import datetime

def to_delete(names, keep, days, today):
    ours = {name: name.rsplit(".", 1)[0] for name in names if re.match(r"\\d{8}-\\d{6}-", name)}
    newest = sorted(set(ours.values()), reverse=True)[:keep]
    safe = {failure for failure in newest if (today - datetime.strptime(failure[:8], "%Y%m%d").date()).days <= days}
    return sorted(name for name, failure in ours.items() if failure not in safe)`),
    D(B('اكتب `number(text)`: اقرأ رقماً من صفحة مهما كانت لغتها. الأرقام العربية `٠-٩` والفارسية `۰-۹` تُقبل. والفواصل: `1,234.5` و`1.234,5` و`١٬٢٣٤٫٥` و`1 234,5` (وبمسافة ضيقة `\\u202f` أو `\\u00a0`) كلها `1234.5`. حين يوجد فاصل واحد من نوع واحد فقط: إن كان بعده ثلاثة أرقام بالضبط فالمعنى غير معروف: ‏`ValueError`، وإلا فهو العلامة العشرية. وفاصل يتكرر هو للآلاف. وغير ذلك `ValueError`.', 'Write `number(text)`: read a number from a page, whatever its language. The digits `٠-٩` and `۰-۹` count, too. As for the separators, `1,234.5`, `1.234,5`, `١٬٢٣٤٫٥` and `1 234,5` (and with a narrow space, `\\u202f` or `\\u00a0`) are all `1234.5`. If there is a single separator, once: with exactly three digits after it nobody knows what it means, so raise a `ValueError`, and otherwise it is the decimal point. A separator that is there several times is for thousands. Anything else is a `ValueError`.'),
      `def number(text):
    return float(text.replace(",", ""))`,
      { test: `for text in ("1,234.5", "1.234,5", "\\u0661\\u066c\\u0662\\u0663\\u0664\\u066b\\u0665", "1 234,5", "1\\u202f234,5", " 1234.5 ", "\\u06f1\\u06f2\\u06f3\\u06f4.\\u06f5"):
    assert number(text) == 1234.5, text
assert number("1.234.567") == 1234567 and number("12,50") == 12.5 and number("7") == 7 and number("1,234,567.89") == 1234567.89
assert number("\\u0661\\u066c\\u0662\\u0663\\u0664") == 1234, "the Arabic sign for thousands is never a decimal point"
for bad in ("1.250", "1,250", "", "soon", "1,2,3", "1.2.3,4", "12,34.5"):
    try:
        got = number(bad)
    except ValueError:
        continue
    raise AssertionError(f"{bad!r} was read as {got}")` },
      [B('أولاً وحّد الشكل: `text.translate(...)` للأرقام، و`٫` علامة عشرية أكيدة، و`٬` والمسافات فواصل آلاف أكيدة.', 'First bring it into one form: a `text.translate(...)` for the digits. The `٫` is surely a decimal point, and `٬` and the spaces are surely for thousands.'), B('بعد أن تعرف العلامة العشرية `point` وفاصل الآلاف `group` افحص الشكل كله: `re.fullmatch(r"\\d{1,3}(G\\d{3})+|\\d+", whole)`.', 'When you know the decimal `point` and the `group` for thousands, check the whole form: `re.fullmatch(r"\\d{1,3}(G\\d{3})+|\\d+", whole)`.')],
      `import re

DIGITS = str.maketrans({chr(start + i): str(i) for start in (0x0660, 0x06F0) for i in range(10)})

def number(text):
    text = re.sub(r"[ \\u00a0\\u202f\\u066c]", "_", text.strip().translate(DIGITS))
    point = next((mark for mark in "\\u066b" if mark in text), "")
    marks = [mark for mark in ".," if mark in text]
    if not point and len(marks) == 2:
        point = max(marks, key=text.rindex)
    elif not point and len(marks) == 1 and text.count(marks[0]) == 1:
        if "_" not in text and re.search(r"[.,]\\d{3}$", text):
            raise ValueError(f"{text!r}: thousands, or a decimal point?")
        point = marks[0]
    whole, _, rest = text.partition(point) if point else (text, "", "")
    if not re.fullmatch(r"\\d+|\\d{1,3}(?:([.,_])\\d{3})(?:\\1\\d{3})*", whole) or not re.fullmatch(r"\\d*", rest):
        raise ValueError(f"not a number: {text!r}")
    return float(re.sub(r"[.,_]", "", whole) + "." + (rest or "0"))`),
    D(B('اكتب `run_all(jobs, do, most=3)`: نادِ `do(job)` لكل عمل بالترتيب. `PermissionError` توقف كل شيء فوراً. أي خطأ آخر يُسجّل، وبعد `most` أخطاء **متتابعة** توقف. أعد قاموساً: ‏`done` و`failed` و`left` قوائم من الأعمال. العمل الذي أوقف بـ `PermissionError` في `left`، فهو لم يُجرّب حقاً. كل عمل في قائمة واحدة بالضبط.', 'Write `run_all(jobs, do, most=3)`: call `do(job)` for each job, in order. A `PermissionError` stops everything at once. Any other error is noted, and after `most` errors **in a row** it stops. Return a dictionary with the lists of jobs `done`, `failed` and `left`. The job that stopped it with a `PermissionError` is in `left`, as it was not really tried. Each job is in exactly one list.'),
      `def run_all(jobs, do, most=3):
    done = []
    for job in jobs:
        do(job)
        done.append(job)
    return {"done": done, "failed": [], "left": []}`,
      { test: `def do(job):
    if job == "stop":
        raise PermissionError("signed out")
    if job.startswith("x"):
        raise ValueError(job)
assert run_all(["a", "x1", "b", "x2", "x3", "c"], do) == {"done": ["a", "b", "c"], "failed": ["x1", "x2", "x3"], "left": []}, "never three in a row"
assert run_all(["a", "x1", "x2", "x3", "b", "c"], do) == {"done": ["a"], "failed": ["x1", "x2", "x3"], "left": ["b", "c"]}
assert run_all(["a", "stop", "b"], do) == {"done": ["a"], "failed": [], "left": ["stop", "b"]}
assert run_all(["x1", "a", "x2"], do, most=1) == {"done": [], "failed": ["x1"], "left": ["a", "x2"]}
assert run_all([], do) == {"done": [], "failed": [], "left": []}` },
      [B('`for i, job in enumerate(jobs)`، وعدّاد يعود إلى 0 عند كل نجاح.', 'A `for i, job in enumerate(jobs)`, and a counter that goes back to 0 with each success.')],
      `def run_all(jobs, do, most=3):
    report, row = {"done": [], "failed": [], "left": []}, 0
    for i, job in enumerate(jobs):
        try:
            do(job)
        except PermissionError:
            report["left"] = list(jobs[i:])
            break
        except Exception:
            report["failed"].append(job)
            row += 1
            if row == most:
                report["left"] = list(jobs[i + 1:])
                break
        else:
            report["done"].append(job)
            row = 0
    return report`),
    D(B('اكتب كلاس `OrdersPage`، يأخذ `page` (وهمية). ‏`find(text)` تكتب النص بـ `page.fill("Search", text)`، ثم تنتظر بـ `page.wait_status()` التي تعيد نصاً مثل `"3 orders, page 1 of 1"` أو `"Loading…"`: أعد السؤال حتى يختفي `Loading`، و10 مرات على الأكثر ثم `TimeoutError`. وتعيد `find` الكائن نفسه، وتضع العدد في `self.count`. و`only()` تعيد `page.rows()[0]` إن كان العدد 1، وإلا `LookupError` فيها العدد.', 'Write a class `OrdersPage` that takes a (pretended) `page`. Its `find(text)` types the text with `page.fill("Search", text)`, and then waits with `page.wait_status()`, which returns a text like `"3 orders, page 1 of 1"` or `"Loading…"`: ask again until `Loading` is gone, 10 times at most, and then raise a `TimeoutError`. `find` returns the object itself, and puts the number into `self.count`. `only()` returns `page.rows()[0]` if the count is 1, and otherwise raises a `LookupError` with the count in it.'),
      `class OrdersPage:
    def __init__(self, page):
        self.page = page

    def find(self, text):
        self.page.fill("Search", text)
        self.count = int(self.page.wait_status().split()[0])`,
      { test: `class Page:
    def __init__(self, *says, rows=()):
        self.says, self._rows, self.log, self.asked = list(says), list(rows), [], 0
    def fill(self, name, text):
        self.log.append((name, text))
    def wait_status(self):
        self.asked += 1
        return self.says.pop(0) if len(self.says) > 1 else self.says[0]
    def rows(self):
        return self._rows
p = Page("Loading…", "Loading…", "1 orders, page 1 of 1", rows=["PO-1"])
found = OrdersPage(p).find("PO-1")
assert isinstance(found, OrdersPage) and found.count == 1 and found.only() == "PO-1" and p.log == [("Search", "PO-1")] and p.asked == 3
for says, number in (("0 orders, page 1 of 1", "0"), ("12 orders, page 1 of 2", "12")):
    try:
        OrdersPage(Page(says, rows=["PO-1"])).find("x").only()
    except LookupError as error:
        assert number in str(error)
    else:
        raise AssertionError("not one order, and you took the first")
slow = Page("Loading…")
try:
    OrdersPage(slow).find("x")
except TimeoutError:
    assert slow.asked == 10
else:
    raise AssertionError("it never came")` },
      [B('`for _ in range(10): ... else: raise TimeoutError(...)`: فرع `else` يعمل حين لا يحدث `break`.', '`for _ in range(10): ... else: raise TimeoutError(...)`: the `else` runs when there was no `break`.')],
      `class OrdersPage:
    def __init__(self, page):
        self.page, self.count = page, None

    def find(self, text):
        self.page.fill("Search", text)
        for _ in range(10):
            status = self.page.wait_status()
            if "Loading" not in status:
                break
        else:
            raise TimeoutError(f"still loading after looking for {text}")
        self.count = int(status.split()[0])
        return self

    def only(self):
        if self.count != 1:
            raise LookupError(f"{self.count} orders, and not one")
        return self.page.rows()[0]`)
  ],
  code: [
    C(B('`evidence.py`: صورة ونص وأثر، عند الفشل فقط', '`evidence.py`: a picture, a text and a trace, only when it fails'), `"""evidence.py: when a step fails, keep what a person needs in the morning: a picture, the page, and a trace.
with evidence(page, "PO-4003"): ...            look at a trace with:   playwright show-trace evidence/…-PO-4003.zip"""
import re
from collections.abc import Iterator
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path

from playwright.sync_api import Error, Page

FOLDER = Path("evidence")                                          # in .gitignore: it shows the data of your customers
KEEP = 20


@contextmanager
def evidence(page: Page, name: str) -> Iterator[None]:
    """Use it only after signing in: a trace holds all that is typed, passwords included."""
    tracing = page.context.tracing
    tracing.start(screenshots=True, snapshots=True)
    try:
        yield
    except Exception as error:
        FOLDER.mkdir(exist_ok=True)
        path = FOLDER / f"{datetime.now():%Y%m%d-%H%M%S}-{re.sub(r'[^A-Za-z0-9-]+', '_', name)}"
        try:
            page.screenshot(path=f"{path}.png", full_page=True)
            Path(f"{path}.txt").write_text(f"{page.url}\\n{error}\\n\\n{page.locator('body').aria_snapshot()}", encoding="utf-8")
        except Error:
            pass                                                   # the page itself may be gone: the first error is the one that counts
        tracing.stop(path=f"{path}.zip")
        error.add_note(f"evidence: {path}.png, .txt, .zip")
        for old in sorted(FOLDER.iterdir())[:-3 * KEEP]:
            old.unlink()
        raise
    else:
        tracing.stop()                                             # all is well: throw it away`, { show: 1 }),
    C(B('`pages.py`: كل أسماء البوابة، وما تستطيع صفحاتها أن تفعله', '`pages.py`: all names of the portal, and what its pages can do'), `"""pages.py: what the pages of the portal can do. All names of buttons and fields live here, and nowhere else."""
import re

from playwright.sync_api import Locator, Page, expect


class OrdersPage:
    def __init__(self, page: Page) -> None:
        self.page = page
        self.search, self.status = page.get_by_label("Search"), page.get_by_role("status")
        self.next, self.rows = page.get_by_role("button", name="Next page"), page.get_by_role("row").filter(has=page.get_by_role("cell"))

    def open(self) -> "OrdersPage":
        self.page.goto("/orders")
        return self.on_page(1)

    def on_page(self, number: int) -> "OrdersPage":
        expect(self.status).to_have_text(re.compile(rf"\\d+ orders, page {number} of \\d+"))
        return self

    def find(self, text: str, orders: int) -> "OrdersPage":
        self.search.fill(text)
        expect(self.status).to_have_text(re.compile(rf"{orders} orders, page 1 of \\d+"))
        return self

    def row(self, number: int) -> Locator:
        return self.rows.filter(has=self.page.get_by_role("cell", name=str(number), exact=True))


class NewOrderPage:
    def __init__(self, page: Page) -> None:
        self.page = page
        self.saved, self.refused = page.get_by_role("status"), page.get_by_role("alert").filter(has_text=re.compile(r"\\w"))

    def save(self, order: dict) -> int:
        """Enters one order, and returns its number. ValueError if the portal refuses it."""
        self.page.goto("/orders/new")
        for label, value in {"Customer": order["customer"], "Quantity": order["quantity"], "Delivery date": order["date"], "Your reference": order["reference"]}.items():
            self.page.get_by_label(label).fill(value)
        self.page.get_by_label("City").select_option(label=order["city"])
        self.page.get_by_role("button", name="Save order").click()
        expect(self.saved.or_(self.refused)).to_be_visible()
        if self.refused.is_visible():
            raise ValueError(self.refused.inner_text())
        return int(re.search(r"\\d+", self.saved.inner_text()).group())`, { show: 1 })
  ],
  words: [
    W('evidence', 'دليل: ما يُحفظ عند الفشل ليُفهم سببه', 'what you keep of a failure, to find its reason', 'The evidence shows an empty page.'),
    W('page object', 'كائن الصفحة: كلاس فيه أسماء صفحة واحدة وأفعالها', 'a class with the names and actions of one page', 'Only the page object knows the name of the button.'),
    W('to reproduce', 'يكرر المشكلة ليفهمها', 'to make a problem happen again', 'I cannot reproduce the failure of last night.'),
    W('viewport', 'مساحة العرض: الجزء الظاهر من الصفحة', 'the visible part of a page, with its width and height', 'In a narrow viewport the menu is hidden.'),
    W('greyed out', 'رمادي: ظاهر ولا يمكن ضغطه', 'visible, and not possible to press', 'The button is greyed out until the form is complete.'),
    W('maintenance window', 'وقت صيانة معلن يتوقف فيه الموقع', 'a planned time when a site is down', 'The portal has a maintenance window every Tuesday night.')
  ],
  read: [
    R('Playwright: Trace viewer', 'https://playwright.dev/python/docs/trace-viewer-intro', 'كيف تسجل الأثر وكيف تقرؤه، بالصور.', 'How to record a trace and how to read one, with pictures.'),
    R('Playwright: Docker', 'https://playwright.dev/python/docs/docker', 'الصورة الجاهزة، ولماذا يجب أن تتساوى النسختان.', 'The ready image, and why the two versions have to be the same.')
  ],
  challenge: B('خذ برنامجاً من برامجك فيه `except Exception: print("error")`. اكتب بدلاً منها: ماذا أحتاج في الصباح لأعرف السبب بلا تشغيل جديد؟ احفظ ذلك فقط. ثم اكسره بيدك ثلاث مرات بطرق مختلفة، وأعط الدليل وحده لصديق: هل يعرف السبب؟',
    'Take a program of yours with an `except Exception: print("error")` in it. Write down instead: what do I need in the morning to find the reason, without running it again? Save just that. Then break it by hand three times, in different ways, and give a friend only the evidence. Do they find the reason?'),
  quiz: [
    Q(B('لماذا يبدأ الأثر (trace) بعد تسجيل الدخول؟', 'Why does the trace begin after signing in?'), [B('لأنه يسجل كل ما يُكتب، ومنه كلمة المرور', 'It records all that is typed, passwords included'), B('لأن صفحة الدخول لا يمكن تسجيلها', 'The sign-in page cannot be recorded'), B('لأن الملف يصير بذلك أصغر من ميغابايت واحد', 'The file stays below one megabyte, and can be sent by email'), B('لأن الموقع يمنع التسجيل قبل الدخول', 'The site forbids recording before the sign-in')], B('رأيت ذلك في المثال: الملف الذي بدأ مبكراً فيه كلمة المرور نصاً.', 'You saw it in the example: the file that began early has the password in it as plain text.')),
    Q(B('الرسالة `strict mode violation`. من يصلحها؟', 'The message is `strict mode violation`. Who repairs it?'), [B('أنا، في الكود: الاسم يناسب عنصرين', 'I do, in the code: the name fits two elements'), B('لا أحد، فهي تنجح وحدها في المحاولة الثانية', 'Nobody, as it works by itself at the second try'), B('صاحب الموقع، فالخادم معطل', 'The owner of the site, as the server is down'), B('مدير الشبكة، فالخط بطيء', 'The network team, as the line is slow')], B('ستبقى كما هي في كل محاولة. حدد الصف أو المنطقة أولاً، أو استعمل exact=True.', 'It stays the same at each try. First choose the row or the area, or use exact=True.')),
    Q(B('ما الذي لا يوضع في كائن الصفحة؟', 'What does not belong in a page object?'), [B('قرار: هل ندخل هذا الطلب؟', 'The decision whether to enter this order'), B('اسم زر الحفظ', 'The name of the button for saving'), B('انتظار ظهور رقم الطلب', 'Waiting until the number of the order shows up'), B('نص الخطأ الذي تعرضه الصفحة', 'The text of the error that the page shows')], B('القرار يخص العمل، ويُختبر بلا متصفح. وكائن الصفحة يعرف الصفحة فقط.', 'A decision belongs to the business, and is tested without a browser. A page object knows only the page.')),
    Q(B('يعمل عندك، وعلى الخادم يقرأ `1.250` بدل `1,250`. ما العلاج؟', 'It works on your computer, and on the server it reads `1.250` in place of `1,250`. What is the remedy?'), [B('أكتب `locale="en-US"` في السياق', 'Write `locale="en-US"` into the context'), B('أنقل الخادم إلى بلدي', 'Move the server to my country'), B('أضرب كل الأسعار في ألف', 'Multiply all prices by a thousand'), B('أحذف النقطة من كل الأسعار التي قرأتها', 'Delete the dot from all prices that I have read')], B('الموقع يكتب الأرقام بلغة المتصفح. فاختر اللغة أنت، ولا تتركها للخادم.', 'The site writes numbers in the language of the browser. So choose the language yourself, and do not leave it to the server.')),
    Q(B('فشلت ثلاثة طلبات متتابعة من 200. ماذا يفعل البرنامج؟', 'Three orders of 200 have failed in a row. What does the program do?'), [B('يتوقف، ويكتب ما لم يصل إليه', 'It stops, and writes down what is left'), B('يكمل حتى آخر طلب', 'It goes on to the last order'), B('يبدأ من أول طلب من جديد', 'It begins again with the first order'), B('يحذف الطلبات الثلاثة من الملف', 'It deletes the three orders from the file')], B('الفشل المتتابع يخص الموقع لا الطلبات. والتقرير يقول ما بقي، وإلا ظُن أنه دخل.', 'A row of failures belongs to the site, and not to the orders. The report says what is left, or people will think that it is in.')),
    Q(B('التقرير: «دخل 40، وفشل 3». في الملف 200 طلب. ما الذي ينقص التقرير؟', 'The report says “40 entered, 3 failed”. The file has 200 orders. What is missing in it?'), [B('أن 157 طلباً لم يُجرّب', 'That 157 orders were not tried'), B('أن 3 طلبات فيها خطأ', 'That 3 orders have a mistake'), B('أن الملف قديم', 'That the file is old'), B('أن 40 طلباً دخلت مرتين', 'That 40 orders went in twice')], B('40 و3 مجموعها 43. اجمع الأعداد دائماً وقارنها بعدد ما في الملف.', '40 and 3 make 43. Always add the numbers up, and compare them with how many are in the file.'), 'print(f"That {200 - 40 - 3} orders were not tried")'),
    T(B('أكمل الأمر الذي يفتح ملف أثر: ‏`playwright ____ night.zip`', 'Complete the command that opens a trace: `playwright ____ night.zip`'), ['show-trace'], B('أو ضع الملف في trace.playwright.dev، ويبقى داخل متصفحك.', 'Or drop the file at trace.playwright.dev, where it stays inside your browser.')),
    T(B('أكمل، لتقرأ الصفحة كما يراها إنسان، نصاً: ‏`page.locator("body").____()`', 'Complete it, to get the page as a person sees it, as text: `page.locator("body").____()`'), ['aria_snapshot'], B('عناوين وأزرار وحالات، سطراً سطراً، بلا كود الصفحة.', 'Headings, buttons and states, line by line, without the code of the page.')),
    O(B('وجدت في الصباح أن الليلة فشلت. رتّب.', 'In the morning you find that the night has failed. Put the steps in order.'), [B('أقرأ نوع الخطأ كاملاً', 'Read the whole error, and see which kind it is'), B('أنظر إلى الصورة، ثم الأثر', 'Look at the picture, and then at the trace'), B('أكرر الفشل على بوابة التدريب', 'Reproduce the failure on the practice portal'), B('أصلح السبب، وأضيف له اختباراً', 'Repair the reason, and add a test for it'), B('أشغّل الملف نفسه مرة أخرى', 'Run the same file again')], B('التشغيل آخر خطوة، لا أولها. ولأن الإدخال مرة واحدة، لا يتكرر ما دخل.', 'Running it again is the last step, and not the first. As each order goes in once, nothing is entered twice.'))
  ]
};
