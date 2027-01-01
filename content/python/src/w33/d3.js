// Python week 33, day 3 — forms, "exactly once", files up and down, questions, new tabs and frames, and the plan before the browser opens.
// Checked 2026-12-31 with Playwright 1.63.0 and Microsoft Edge against portal.py; enter.py was stopped in the middle three times, and each order was saved once.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نماذج وملفات، ومرة واحدة فقط', 'Forms and files, and only once'),
  goal: B('تملأ نموذجاً من ملف وتتأكد مما فيه، ولا تُدخل طلباً مرتين مهما انقطع التشغيل، وتحمّل الملفات وترفعها، وتجيب على أسئلة المتصفح بوعي.',
    'You fill in a form from a file and check what is in it, never enter an order twice however often a run breaks off, download and upload files, and answer the questions of the browser with care.'),
  learn: [
    L(B('املأ، ثم اقرأ ما كتبته', 'Fill it in, and then read what you wrote'),
      B('لكل نوع من الحقول أمر:\n\n- نص ورقم وتاريخ: `fill(value)`. تمسح القديم وتكتب الجديد.\n- قائمة: `select_option(label="Abha")`، بالنص الذي يراه الإنسان.\n- مربع اختيار: `set_checked(True)`. أما `click()` فتقلب الحالة، فإن كان مختاراً من قبل ألغته.\n\nوالتاريخ يُكتب دائماً `2027-01-12`، مهما كان شكله على الشاشة. والرقم بلا فواصل. انظر إلى المثال: `1,200` و`12/01/2027` يُرفضان فوراً، وهذا حسن. الخطر في الصفحة التي **تقبل** وتغيّر: حقل يقطع بعد 20 حرفاً، أو يحوّل `012` إلى `12`.\n\nلذلك اقرأ النموذج قبل الحفظ: `input_value()` و`is_checked()`، وقارن بما في الملف. سطر واحد، ويمنع أسوأ نوع من الأخطاء: رقم خطأ محفوظ بنجاح.\n\nثم الحفظ، ومعه السؤال نفسه كأمس: ما الذي يظهر إن نجح، وما الذي يظهر إن رُفض؟',
        'Each kind of field has a command of its own:\n\n- A text, a number or a date: `fill(value)`. It clears the old value, and writes the new one.\n- A list: `select_option(label="Abha")`, with the text that a person sees.\n- A checkbox: `set_checked(True)`. A `click()` turns it around, so a box that was ticked before is now empty.\n\nA date is always written as `2027-01-12`, whatever it looks like on the screen. A number has no commas. See the example: `1,200` and `12/01/2027` are refused at once, and that is good. The danger is a page that **accepts** a value and changes it: a field that cuts after 20 letters, or makes `12` of `012`.\n\nSo read the form before you save it, with `input_value()` and `is_checked()`, and compare it with the file. It is one line, and it prevents the worst kind of error: a wrong number, saved with success.\n\nThen you save it, with the same question as yesterday: what shows up if it worked, and what if it was refused?'),
      `from playwright.sync_api import Error, expect, sync_playwright

from session import signed_in

order = {"Customer": "Sara B.", "City": "Abha", "Quantity": "12", "Delivery date": "2027-01-12", "Express": True, "Your reference": "PO-2001"}


def fill(page, order: dict) -> None:
    page.goto("/orders/new")
    for label in ("Customer", "Quantity", "Delivery date", "Your reference"):
        page.get_by_label(label).fill(order[label])
    page.get_by_label("City").select_option(label=order["City"])   # by the text that a person sees
    page.get_by_label("Express").set_checked(order["Express"])     # not click(): that would turn it around


def read_back(page) -> dict:
    seen = {label: page.get_by_label(label).input_value() for label in order if label != "Express"}
    return seen | {"Express": page.get_by_label("Express").is_checked()}


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        page.set_default_timeout(3000)
        fill(page, order)
        print("the form holds what the file says:", read_back(page) == order)

        for label, value in (("Quantity", "1,200"), ("Delivery date", "12/01/2027"), ("City", "Abhaa")):
            try:
                field = page.get_by_label(label)
                field.select_option(label=value) if label == "City" else field.fill(value)
            except Error as error:
                print(f"{label} = {value}:", str(error).splitlines()[0])

        fill(page, order | {"Customer": ""})
        page.get_by_role("button", name="Save order").click()
        print("the portal answers:", page.get_by_role("alert").inner_text())
    browser.close()

# prints
# the form holds what the file says: True
# Quantity = 1,200: Locator.fill: Error: Cannot type text into input[type=number]
# Delivery date = 12/01/2027: Locator.fill: Error: Malformed value
# City = Abhaa: Locator.select_option: Timeout 3000ms exceeded.
# the portal answers: Please fill in: customer`,
      B('كان حقل الاسم يقطع الأسماء الطويلة بلا رسالة. حُفظت 400 فاتورة باسم «شركة النور للتجارة والمقاولات ال»، ورفضتها المحاسبة كلها بعد شهر.', 'The field for the name cut long names, without a message. 400 invoices were saved for “Al Noor Trading and Contracting Co”, without the rest of the name, and a month later all of them were sent back.'), { show: 1 }),
    L(B('مرة واحدة، مهما حدث', 'Once, whatever happens'),
      B('ضغطت «احفظ»، ثم انقطع الخط. هل حُفظ الطلب؟ **لا أحد يعرف، إلا البوابة.** إن أعدت الضغط فقد يصير طلبين، وإن لم تعده فقد لا يكون هناك طلب.\n\nالحل أن يكون لكل طلب **مرجع** منك أنت (`PO-3001`)، يُكتب في حقل `Your reference`. وقبل كل إدخال اسأل البوابة: هل عندك هذا المرجع؟\n\n- عندها: لا تفعل شيئاً.\n- ليس عندها: أدخل، ثم اسأل مرة أخرى لتتأكد.\n\nهذا كل شيء، ولا تحتاج إلى ملف «ما أدخلته». الملف عندك يقول ما ظننته، والبوابة تقول ما حدث.\n\nانظر إلى المثال: انقطع الخط بعد الضغط مباشرة، ثم عمل البرنامج مرتين، والطلب واحد.\n\n**وتفصيلان مهمان:**\n\n- البحث عن `PO-1` يجد `PO-10` أيضاً. قارن المرجع كله بـ `==`.\n- إن لم يكن في النموذج حقل للمرجع، فاكتبه في الملاحظات. وإن لم توجد فابحث بالعميل والتاريخ والمبلغ معاً، وعند الشك اسأل إنساناً.',
        'You pressed “Save”, and the line went down. Was the order saved? **Nobody knows, except for the portal.** If you press again, there may be two orders, and if you do not, there may be none.\n\nThe way out is that each order has a **reference** from you (`PO-3001`), which goes into the field `Your reference`. Before you enter anything, ask the portal: do you have this reference?\n\n- It does: do nothing.\n- It does not: enter the order, and then ask once more to be sure.\n\nThat is all, and you do not need a file of “what I have entered”. Your file says what you thought, and the portal says what has happened.\n\nSee the example: the line went down straight after the click, the program ran two more times, and there is one order.\n\n**There are two details that matter:**\n\n- A search for `PO-1` finds `PO-10`, too. Compare the whole reference with `==`.\n- If the form has no field for a reference, put it into the notes. If there are none, look for the customer, the date and the amount together, and when in doubt ask a person.'),
      `from playwright.sync_api import expect, sync_playwright

from session import signed_in


def number_of(page, reference: str) -> int | None:
    """Is there an order with exactly this reference? The answer of the portal, and not of our memory."""
    found = page.request.get("/api/orders", params={"search": reference})
    expect(found).to_be_ok()
    numbers = [o["number"] for o in found.json()["items"] if o["reference"] == reference]
    if len(numbers) > 1:
        raise RuntimeError(f"{reference} is there {len(numbers)} times: {numbers}. A person has to look")
    return numbers[0] if numbers else None


def enter(page, reference: str, customer: str, line_breaks: bool = False) -> int:
    if number := number_of(page, reference):
        print(f"{reference}: already there as {number}")
        return number
    page.goto("/orders/new")
    page.get_by_label("Customer").fill(customer)
    page.get_by_label("City").select_option("Taif")
    page.get_by_label("Quantity").fill("4")
    page.get_by_label("Delivery date").fill("2027-01-12")
    page.get_by_label("Your reference").fill(reference)
    page.get_by_role("button", name="Save order").click(no_wait_after=True)
    if line_breaks:
        page.wait_for_timeout(100)
        raise ConnectionError("the line is down, and nobody knows whether it was saved")
    expect(page.get_by_role("status")).to_have_text(f"Order {number_of(page, reference)} saved")
    print(f"{reference}: entered as {number_of(page, reference)}")
    return number_of(page, reference)


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        before = page.request.get("/_state").json()["counts"]["saved"]
        for line_breaks in (True, False, False):                   # the first try is cut off, then the program runs again, and again
            try:
                enter(page, "PO-3001", "Omar D.", line_breaks)
            except ConnectionError as error:
                print("PO-3001:", error)
                page.wait_for_timeout(1000)
        print("saved in the portal:", page.request.get("/_state").json()["counts"]["saved"] - before)
    browser.close()

# prints
# PO-3001: the line is down, and nobody knows whether it was saved
# PO-3001: already there as 1024
# PO-3001: already there as 1024
# saved in the portal: 1`,
      B('أعاد البرنامج كل طلب «انتهت مهلته»، وكانت البوابة بطيئة فقط. وصلت إلى المستودع شحنتان من كل صنف، ودفعت الشركة أجرة الإرجاع.', 'The program sent each order again that had “run out of time”, and the portal had only been slow. The warehouse got two of everything, and the company paid to send it back.'), { show: 1 }),
    L(B('ملفات تنزل، وملفات تصعد', 'Files that come down, and files that go up'),
      B('**التحميل:** ابدأ بالانتظار، ثم اضغط:\n\n```\nwith page.expect_download() as coming:\n    page.get_by_role("button", name="Download").click()\ncoming.value.save_as(path)\n```\n\nإن ضغطت أولاً فقد يأتي الملف قبل أن تنتظره، وستنتظر شيئاً مضى. انظر إلى آخر سطر في المثال.\n\nوالملف يُحذف حين يُغلق المتصفح، فاحفظه باسمك أنت. ضع فيه التاريخ والمدينة: `orders.csv` وحده يكتب فوق ملف أمس.\n\n**ثم افتحه.** «نزل الملف» ليست النهاية: قد يكون فارغاً، أو صفحة خطأ اسمها `orders.csv`، أو بيانات مدينة أخرى. ثلاثة أسئلة: هل فيه صفوف؟ هل الأعمدة هي نفسها؟ هل هو ما طلبته؟\n\n**الرفع:** `set_input_files(path)` على حقل الملف، بلا فتح نافذة ويندوز. ويمكن أن تعطيها بايتات مباشرة كما في المثال. وبعد الإرسال اقرأ ما تقوله الصفحة: `2 lines read`. هل أرسلت سطرين؟',
        '**Downloading:** begin to wait, and then click:\n\n```\nwith page.expect_download() as coming:\n    page.get_by_role("button", name="Download").click()\ncoming.value.save_as(path)\n```\n\nIf you click first, the file may come before you wait for it, and you will wait for something that has passed. See the last line of the example.\n\nThe file is deleted when the browser closes, so save it under a name of your own. Put the date and the city into it, as a plain `orders.csv` writes over the one of yesterday.\n\n**Then open it.** “The file is here” is not the end: it may be empty, or an error page with the name `orders.csv`, or the data of another city. Ask three questions. Are there rows in it? Are the columns the same? Is it what I asked for?\n\n**Uploading:** a `set_input_files(path)` on the field for the file, without any window of Windows. You can also hand it the bytes, as in the example. After sending it, read what the page says: `2 lines read`. Did you send two lines?'),
      `import csv
from pathlib import Path

from playwright.sync_api import Page, TimeoutError, expect, sync_playwright

from session import signed_in


def download(page: Page, city: str, folder: Path) -> list[dict]:
    page.goto("/reports")
    page.get_by_label("City").select_option(city)
    with page.expect_download() as coming:                         # begin to listen first, and then click
        page.get_by_role("button", name="Download").click()
    file = coming.value
    path = folder / f"2027-01-12-{city.lower()}-{file.suggested_filename}"
    file.save_as(path)                                             # the browser deletes its own copy when it closes
    with path.open(encoding="utf-8-sig", newline="") as text:
        rows = list(csv.DictReader(text))
    if not rows or {row["city"] for row in rows} != {city}:
        raise ValueError(f"{path.name}: {len(rows)} rows, and not only from {city}")
    return rows


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        folder = Path("reports")
        rows = download(page, "Riyadh", folder)
        print(len(rows), "orders of Riyadh in", [path.name for path in folder.iterdir()])

        page.goto("/upload")
        page.get_by_label("Price list (CSV)").set_input_files({"name": "prices.csv", "mimeType": "text/csv", "buffer": b"code,price\\nP-100,12.50\\nP-101,8.00\\n"})
        page.get_by_role("button", name="Send file").click()
        expect(page.get_by_role("status")).to_have_text("2 lines read")
        print("the portal says:", page.get_by_role("status").inner_text())

        page.goto("/reports")
        page.get_by_role("button", name="Download").click()        # and what if we listen too late?
        page.wait_for_timeout(2000)
        try:
            with page.expect_download(timeout=1500):
                pass
        except TimeoutError as error:
            print("too late:", str(error).splitlines()[0])
    browser.close()

# prints
# 6 orders of Riyadh in ['2027-01-12-riyadh-orders.csv']
# the portal says: 2 lines read
# too late: Timeout 1500ms exceeded while waiting for event "download"`,
      B('حمّل البرنامج `report.xlsx` كل ليلة ثلاثة أشهر، فوق الملف نفسه. وحين انتهت الجلسة صار الملف صفحة دخول بحجم 2 كيلوبايت، ولم يبق شيء من الأشهر الثلاثة.', 'The program downloaded a `report.xlsx` each night for three months, over the same file. When the session ended, that file became a sign-in page of 2 KB, and nothing was left of the three months.'), { show: 1 }),
    L(B('أسئلة، ونوافذ جديدة، وإطارات', 'Questions, new tabs and frames'),
      B('ثلاثة أشياء تخدع المبتدئ، لأن الصفحة تبدو سليمة:\n\n**1. نافذة السؤال** (`confirm`). بلا تعليمات يجيب Playwright عنك «لا». تضغط Cancel ولا يحدث شيء، ولا يظهر خطأ. ضع الجواب **قبل** الضغط: `page.once("dialog", ...)`. ولا تكتب «نعم» لكل سؤال: قارن النص كاملاً، ففيه رقم الطلب. هذه آخر فرصة قبل الحذف.\n\n**2. رابط يفتح تبويباً جديداً.** ‏`page` ما زالت الصفحة القديمة. التبويب الجديد يأتي من `page.expect_popup()`، بالطريقة نفسها كالتحميل.\n\n**3. صفحة داخل صفحة** (`iframe`): شروط، أو نموذج دفع، أو خريطة. الزر أمامك على الشاشة، و`count()` تقول 0. ادخل الإطار أولاً: `page.frame_locator("iframe[title=Terms]")`.\n\nوقبل زر يحذف أو يدفع أو يرسل اسأل نفسك: هل يجب أن يضغطه برنامج؟ اجعل البرنامج يحضّر كل شيء، ويترك الضغطة الأخيرة لإنسان. كثيراً ما يكون هذا هو القرار الصحيح.',
        'Three things fool beginners, as the page looks fine:\n\n**1. The window with a question** (`confirm`). Without orders, Playwright answers “no” for you. You click Cancel, nothing happens, and there is no error. Put the answer in place **before** the click: `page.once("dialog", ...)`. Do not say “yes” to every question: compare the whole text, as the number of the order is in it. It is the last chance before something is deleted.\n\n**2. A link that opens a new tab.** Your `page` is still the old one. The new tab comes from a `page.expect_popup()`, in the same way as a download.\n\n**3. A page inside the page** (`iframe`): terms, a form for paying, a map. The button is on your screen, and a `count()` says 0. Go into the frame first: `page.frame_locator("iframe[title=Terms]")`.\n\nBefore a button that deletes, pays or sends, ask yourself: should a program press it at all? Let the program prepare everything, and leave the last click to a person. Often that is the right decision.'),
      `from playwright.sync_api import expect, sync_playwright

from session import signed_in

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
        row = page.get_by_role("row").filter(has=page.get_by_role("cell", name="1002", exact=True))
        row.get_by_role("button", name="Cancel").click()           # a question comes up, and Playwright says "no" for you
        page.wait_for_timeout(500)
        print("1002 is still there:", row.count() == 1)

        def yes_only_to(question: str):
            return lambda dialog: dialog.accept() if dialog.message == question else dialog.dismiss()

        page.once("dialog", yes_only_to("Cancel order 1002?"))
        row.get_by_role("button", name="Cancel").click()
        expect(row).to_have_count(0)
        print("1002 is gone:", page.get_by_role("status").inner_text())

        page.goto("/reports")
        with page.expect_popup() as opened:                        # a link that opens a new tab
            page.get_by_role("link", name="Open the last invoice").click()
        invoice = opened.value
        print("the new tab:", invoice.get_by_role("heading").inner_text(), "| the old one:", page.get_by_role("heading").first.inner_text())
        invoice.close()

        button = "I have read them"
        print("in the page:", page.get_by_role("button", name=button).count(), "| in the frame:", page.frame_locator("iframe[title=Terms]").get_by_role("button", name=button).count())
        page.frame_locator("iframe[title=Terms]").get_by_role("button", name=button).click()
    browser.close()

# prints
# 1002 is still there: True
# 1002 is gone: 23 orders, page 1 of 3
# the new tab: Invoice 1024 | the old one: Reports
# in the page: 0 | in the frame: 1`,
      B('كان في الكود `dialog.accept()` لكل سؤال. ثم أضاف الموقع سؤالاً جديداً: «هل تريد حذف كل الطلبات المحددة؟». أجاب البرنامج نعم.', 'The code had a `dialog.accept()` for every question. Then the site got a new one: “Do you want to delete all of the selected orders?” The program said yes.'), { show: 1 }),
    L(B('الخطة قبل المتصفح', 'The plan comes before the browser'),
      B('الجزء الذي يفكر لا يحتاج إلى متصفح. افصله: دالة تأخذ ما في الملف وما في البوابة، وتعيد **ثلاث قوائم**:\n\n- `enter`: جديد، أدخله.\n- `done`: موجود كما هو، اتركه.\n- `ask`: موجود بالمرجع نفسه وبيانات أخرى. هل تغيّر الطلب، أم أخطأ أحد في المرجع؟ لا يعرف البرنامج، فلا يقرر.\n\nوتقف كل العملية في حالتين: مرجع مكرر في الملف، وعدد أكبر من المعقول. ملف فيه 600 طلب جديد في شركة تطلب 20 هو غالباً ملف خطأ.\n\n**والفائدة:** هذه الدالة تختبرها في ثانية، بكل الحالات الغريبة، بلا متصفح ولا بوابة. وما بقي للمتصفح قصير: اضغط، اكتب، اقرأ.\n\nوهي أيضاً ما ترسله إلى زميلك قبل أول تشغيل حقيقي: «سأدخل هذه الستة، وأترك هذين، وأسألك عن هذا».',
        'The part that thinks does not need a browser. Take it apart: a function that gets what is in the file and what is in the portal, and returns **three lists**:\n\n- `enter`: it is new, enter it.\n- `done`: it is there as it should be, leave it.\n- `ask`: it is there with the same reference and other data. Has the order changed, or did somebody use the wrong reference? The program cannot know, so it does not decide.\n\nIn two cases all of it stops: a reference that is twice in the file, and a number that makes no sense. 600 new orders, in a company that has 20, are most likely the wrong file.\n\n**What you gain:** you test this function in a second, with all of the strange cases, without a browser and without a portal. What is left for the browser is short: click, type, read.\n\nIt is also what you send to a colleague before the first real run: “I will enter these six, leave these two, and have a question about this one”.'),
      `from collections import Counter

FIELDS = ("customer", "city", "quantity")


def plan(wanted: list[dict], there: list[dict], most: int = 50) -> dict[str, list[str]]:
    """What has to be done today? No browser yet: this can be tested in a second."""
    times = Counter(order["reference"] for order in wanted)
    if twice := [reference for reference, n in times.items() if n > 1]:
        raise ValueError(f"twice in the file: {', '.join(twice)}")
    known = {order["reference"]: order for order in there}
    todo = {"enter": [], "done": [], "ask": []}
    for order in wanted:
        old = known.get(order["reference"])
        if old is None:
            todo["enter"].append(order["reference"])
        elif all(old[field] == order[field] for field in FIELDS):
            todo["done"].append(order["reference"])
        else:
            todo["ask"].append(order["reference"])                 # the same reference, and something else in it
    if len(todo["enter"]) > most:
        raise ValueError(f"{len(todo['enter'])} new orders in one night, and {most} are allowed: is this the right file?")
    return todo


def order(reference, customer="Sara B.", city="Abha", quantity=12):
    return {"reference": reference, "customer": customer, "city": city, "quantity": quantity}


there = [order("PO-1"), order("PO-2", quantity=5)]
print(plan([order("PO-1"), order("PO-2", quantity=50), order("PO-3")], there))
for wanted in ([order("PO-7"), order("PO-7", city="Taif")], [order(f"PO-{n}") for n in range(100, 700)]):
    try:
        plan(wanted, there)
    except ValueError as error:
        print("stop:", error)

# prints
# {'enter': ['PO-3'], 'done': ['PO-1'], 'ask': ['PO-2']}
# stop: twice in the file: PO-7
# stop: 600 new orders in one night, and 50 are allowed: is this the right file?`,
      B('أُعيدت تسمية ملفين، فقرأ البرنامج طلبات السنة الماضية وأدخل 900 طلب في ليلة. لم يكن في الكود خطأ واحد، ولم يكن فيه سؤال واحد أيضاً.', 'Two files had been renamed, so the program read the orders of last year, and entered 900 of them in one night. There was not a single error in the code, and not a single question either.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول ضع `click()` مكان `set_checked`، ونادِ `fill` مرتين بلا `page.goto`.', 'In the first example, put a `click()` in place of `set_checked`, and call `fill` two times without its `page.goto`.', 'في المرة الثانية انقلب المربع، و`read_back` هي من كشفته.', 'The second time, the box has turned around, and it is `read_back` that finds it.'),
    P('افتح البوابة بيدك، وأدخل طلباً بالمرجع `PO-3001` نفسه، ثم شغّل المثال الثاني.', 'Open the portal by hand, enter an order with the same reference `PO-3001`, and run the second example.', 'البوابة تقبل التكرار، والبرنامج يقف: `is there 2 times`. لا يختار واحداً منهما.', 'The portal lets you have two, and the program stops: `is there 2 times`. It does not choose one of them.'),
    P('في المثال الثالث اطلب مدينة `All`.', 'In the third example, ask for the city `All`.', 'الملف نزل وفيه كل الطلبات، والفحص يرفضه. اكتب الفحص الصحيح لهذه الحالة.', 'The file has come with all orders in it, and the check refuses it. Write the right check for this case.'),
    P('في المثال الرابع غيّر النص إلى `Cancel order 1003?` وأنت تضغط على 1002.', 'In the fourth example, change the text to `Cancel order 1003?` while you click on 1002.', 'الجواب «لا»، والطلب باقٍ. هكذا ينقذك النص الكامل من صف خطأ.', 'The answer is “no”, and the order stays. This is how the whole text saves you from a wrong row.'),
    P('شغّل `enter.py` على ملفك، وأوقفه بـ Ctrl+C في المنتصف، ثم شغّله ثانية.', 'Run `enter.py` on your file, stop it in the middle with Ctrl+C, and run it again.', '`already there as` لما دخل، و`entered as` للباقي. افتح البوابة وعدّ: كل مرجع مرة.', '`already there as` for what is in, and `entered as` for the rest. Open the portal and count: each reference is there once.'),
    P('صحّح `Abhaa` والاسم الناقص في `to_enter.csv`، وشغّله مرة ثالثة.', 'Put `Abhaa` and the missing name right in `to_enter.csv`, and run it a third time.', 'دخل الاثنان فقط، ورمز الخروج صار 0. لا تحتاج إلى ملف جديد لما فشل.', 'Only these two go in, and the exit code is now 0. You do not need a new file for the ones that failed.')
  ],
  drills: [
    D(B('اكتب `for_the_form(row)`: تحوّل صفاً من ملف إلى ما يقبله المتصفح. ‏`quantity` مثل `"1,200"` أو `" 12 "` تصير `"1200"` و`"12"`، و`date` مثل `"12/01/2027"` (يوم/شهر/سنة) أو `"2027-01-12"` تصير `"2027-01-12"`، و`express` تصير `True` لـ `"yes"` بأي حالة وإلا `False`. كمية ليست عدداً صحيحاً موجباً، أو تاريخ غير موجود: ‏`ValueError`.', 'Write `for_the_form(row)`: it turns a row of a file into what the browser accepts. A `quantity` like `"1,200"` or `" 12 "` becomes `"1200"` and `"12"`, a `date` like `"12/01/2027"` (day/month/year) or `"2027-01-12"` becomes `"2027-01-12"`, and `express` becomes `True` for a `"yes"` in any case, otherwise `False`. A quantity that is not a whole number above 0, or a date that does not exist: a `ValueError`.'),
      `def for_the_form(row):
    return {"quantity": row["quantity"], "date": row["date"], "express": bool(row["express"])}`,
      { test: `ok = for_the_form({"quantity": "1,200", "date": "12/01/2027", "express": "Yes"})
assert ok == {"quantity": "1200", "date": "2027-01-12", "express": True}, ok
assert for_the_form({"quantity": " 12 ", "date": "2027-01-12", "express": "no"}) == {"quantity": "12", "date": "2027-01-12", "express": False}
assert for_the_form({"quantity": "012", "date": "2027-02-28", "express": ""})["quantity"] == "12"
for bad in ({"quantity": "0"}, {"quantity": "-3"}, {"quantity": "1.5"}, {"quantity": ""}, {"date": "30/02/2027"}, {"date": "soon"}):
    try:
        for_the_form({"quantity": "1", "date": "2027-01-12", "express": ""} | bad)
    except ValueError:
        continue
    raise AssertionError(f"{bad} was taken")` },
      [B('جرّب الشكلين بالترتيب: `datetime.strptime(text, "%Y-%m-%d")` ثم `"%d/%m/%Y"`.', 'Try the two forms in turn: a `datetime.strptime(text, "%Y-%m-%d")`, and then `"%d/%m/%Y"`.'), B('`int(text.replace(",", ""))` ترفع `ValueError` وحدها للنص الفارغ و`1.5`.', '`int(text.replace(",", ""))` raises a `ValueError` by itself for an empty text and for `1.5`.')],
      `from datetime import datetime

def for_the_form(row):
    quantity = int(row["quantity"].replace(",", ""))
    if quantity < 1:
        raise ValueError(f"quantity {quantity}")
    text = row["date"].strip()
    form = "%d/%m/%Y" if "/" in text else "%Y-%m-%d"
    return {"quantity": str(quantity), "date": datetime.strptime(text, form).date().isoformat(), "express": row["express"].strip().lower() == "yes"}`),
    D(B('اكتب `differences(wanted, seen)`: ما الذي لا يطابق في النموذج؟ الاثنان قاموسان من اسم الحقل إلى قيمته. أعد قائمة نصوص بترتيب `wanted`: `"City: wanted Abha, the form holds Taif"`. وإن لم يوجد الحقل في `seen` أصلاً: `"City: not in the form"`. لا يهم ما زاد في `seen`.', 'Write `differences(wanted, seen)`: what does not fit in the form? Both are dictionaries from the name of a field to its value. Return a list of texts in the order of `wanted`: `"City: wanted Abha, the form holds Taif"`. If the field is not in `seen` at all: `"City: not in the form"`. More fields in `seen` do not matter.'),
      `def differences(wanted, seen):
    return [] if wanted == seen else ["something is wrong"]`,
      { test: `wanted = {"Customer": "Sara B.", "City": "Abha", "Express": True}
assert differences(wanted, {"Customer": "Sara B.", "City": "Abha", "Express": True, "Notes": ""}) == []
assert differences(wanted, {"Customer": "Sara B.", "City": "Taif", "Express": True}) == ["City: wanted Abha, the form holds Taif"]
assert differences(wanted, {"Express": False, "City": "Abha"}) == ["Customer: not in the form", "Express: wanted True, the form holds False"]
assert differences({"Quantity": "12"}, {"Quantity": ""}) == ["Quantity: wanted 12, the form holds "], "an empty field is in the form"` },
      [B('حلقة على `wanted.items()`، وأول سؤال `if name not in seen`.', 'A loop over `wanted.items()`, and the first question is `if name not in seen`.')],
      `def differences(wanted, seen):
    found = []
    for name, value in wanted.items():
        if name not in seen:
            found.append(f"{name}: not in the form")
        elif seen[name] != value:
            found.append(f"{name}: wanted {value}, the form holds {seen[name]}")
    return found`),
    D(B('اكتب `enter_once(portal, order)`: ‏`portal.find(reference)` تعيد كل الطلبات التي **تحتوي** النص، و`portal.save(order)` تحفظ، وقد ترفع `ConnectionError` **بعد** أن تحفظ أو قبله. أعد رقم الطلب `number`. لا تحفظ إن كان المرجع نفسه موجوداً. وبعد `ConnectionError` ابحث: إن وُجد فأعد رقمه، وإلا فدع الخطأ يخرج. طلبان بالمرجع نفسه: ‏`ValueError`.', 'Write `enter_once(portal, order)`: `portal.find(reference)` returns all orders that **contain** the text, and `portal.save(order)` saves, and may raise a `ConnectionError` **after** it has saved, or before. Return the `number` of the order. Do not save if the same reference is there. After a `ConnectionError`, look: if it is there, return its number, and if not, let the error out. Two orders with the same reference: a `ValueError`.'),
      `def enter_once(portal, order):
    portal.save(order)
    return portal.find(order["reference"])[0]["number"]`,
      { test: `class Portal:
    def __init__(self, *references, breaks=None):
        self.orders, self.breaks, self.saves = [{"number": 1000 + i, "reference": r} for i, r in enumerate(references)], breaks, 0
    def find(self, text):
        return [o for o in self.orders if text in o["reference"]]
    def save(self, order):
        self.saves += 1
        if self.breaks == "before":
            raise ConnectionError("down")
        self.orders.append({"number": 1000 + len(self.orders), "reference": order["reference"]})
        if self.breaks == "after":
            raise ConnectionError("down")
po = {"reference": "PO-1"}
p = Portal("PO-10", "PO-1"); assert enter_once(p, po) == 1001 and p.saves == 0
p = Portal("PO-10"); assert enter_once(p, po) == 1001 and p.saves == 1, "PO-10 is another order"
p = Portal(breaks="after"); assert enter_once(p, po) == 1000 and p.saves == 1, "it was saved: do not save again"
p = Portal(breaks="before")
try:
    enter_once(p, po)
except ConnectionError:
    assert p.saves == 1
else:
    raise AssertionError("it was not saved, and nobody was told")
try:
    enter_once(Portal("PO-1", "PO-1"), po)
except ValueError:
    pass
else:
    raise AssertionError("two orders, and you chose one")` },
      [B('اكتب دالة داخلية `there()` تعيد الرقم أو `None`، ونادها قبل الحفظ وبعده.', 'Write an inner function `there()` that returns the number or `None`, and call it before and after the saving.'), B('في `except ConnectionError`: إن كانت `there()` هي `None` فاكتب `raise` وحدها.', 'In the `except ConnectionError`: if `there()` is `None`, write a plain `raise`.')],
      `def enter_once(portal, order):
    def there():
        same = [o["number"] for o in portal.find(order["reference"]) if o["reference"] == order["reference"]]
        if len(same) > 1:
            raise ValueError(f"{order['reference']} is there {len(same)} times")
        return same[0] if same else None

    if (number := there()) is not None:
        return number
    try:
        portal.save(order)
    except ConnectionError:
        if there() is None:
            raise
    return there()`),
    D(B('اكتب `check_download(data, columns, city)`: ‏`data` بايتات ملف CSV بترميز `utf-8-sig`. أعد عدد الصفوف، أو ارفع `ValueError` فيها: `"a web page"` إن بدأ المحتوى بـ `<` بعد الفراغات، و`"columns"` إن لم يكن السطر الأول هو `columns` بالترتيب، و`"empty"` إن لم توجد صفوف، و`"another city"` إن كان في عمود `city` غير `city`.', 'Write `check_download(data, columns, city)`: `data` holds the bytes of a CSV file in `utf-8-sig`. Return the number of rows, or raise a `ValueError` that has in it: `"a web page"` if the content begins with a `<` after any spaces, `"columns"` if the first line is not `columns` in this order, `"empty"` if there are no rows, and `"another city"` if the column `city` has anything but `city`.'),
      `def check_download(data, columns, city):
    return len(data.decode().splitlines()) - 1`,
      { test: `cols = ["number", "city"]
good = "\\ufeffnumber,city\\r\\n1001,Abha\\r\\n1002,Abha\\r\\n".encode()
assert check_download(good, cols, "Abha") == 2
assert check_download(b'number,city\\n1001,"Abha"\\n', cols, "Abha") == 1, "without the mark at the start, too"
for data, word in ((b"\\n <!doctype html><h1>Sign in</h1>", "a web page"), (b"city,number\\nAbha,1\\n", "columns"), (b"", "columns"), (b"number,city\\r\\n", "empty"), (b"number,city\\n1,Abha\\n2,Taif\\n", "another city")):
    try:
        check_download(data, cols, "Abha")
    except ValueError as error:
        assert word in str(error), (word, str(error))
    else:
        raise AssertionError(f"taken: {data}")` },
      [B('`text = data.decode("utf-8-sig")` ثم `csv.DictReader(io.StringIO(text))`، وأسماء الأعمدة في `reader.fieldnames` (وقد تكون `None`).', 'A `text = data.decode("utf-8-sig")`, then a `csv.DictReader(io.StringIO(text))`. The names of the columns are in `reader.fieldnames` (which may be `None`).')],
      `import csv
import io

def check_download(data, columns, city):
    text = data.decode("utf-8-sig")
    if text.lstrip().startswith("<"):
        raise ValueError("a web page, and not a CSV file")
    reader = csv.DictReader(io.StringIO(text))
    if list(reader.fieldnames or []) != columns:
        raise ValueError(f"other columns: {reader.fieldnames}")
    rows = list(reader)
    if not rows:
        raise ValueError("the file is empty")
    if {row["city"] for row in rows} != {city}:
        raise ValueError("rows of another city")
    return len(rows)`),
    D(B('اكتب `answer(message, allowed)`: ‏`allowed` قاموس من نمط إلى رقم مسموح، مثل `{"Cancel order {}?": 1002}`. أعد `"accept"` فقط إن كانت الرسالة هي النمط وفيه الرقم مكان `{}` بالضبط، وإلا `"dismiss"`. ونمط بلا `{}` يُقارن كما هو.', 'Write `answer(message, allowed)`: `allowed` is a dictionary from a pattern to the number that is allowed, like `{"Cancel order {}?": 1002}`. Return `"accept"` only if the message is exactly the pattern with the number in place of the `{}`, otherwise `"dismiss"`. A pattern without `{}` is compared as it is.'),
      `def answer(message, allowed):
    return "accept" if "Cancel" in message else "dismiss"`,
      { test: `allowed = {"Cancel order {}?": 1002, "Leave this page?": None}
assert answer("Cancel order 1002?", allowed) == "accept" and answer("Leave this page?", allowed) == "accept"
assert answer("Cancel order 1003?", allowed) == "dismiss"
assert answer("Cancel order 10021?", allowed) == "dismiss" and answer("Cancel order 1002? And all others?", allowed) == "dismiss"
assert answer("Cancel all orders?", allowed) == "dismiss" and answer("Cancel order {}?", allowed) == "dismiss"
assert answer("anything", {}) == "dismiss"` },
      [B('`pattern.format(number)` تعطي النص المتوقع، ثم `==`.', '`pattern.format(number)` gives the text that you expect, and then `==`.')],
      `def answer(message, allowed):
    expected = {pattern.format(number) for pattern, number in allowed.items()}
    return "accept" if message in expected else "dismiss"`)
  ],
  code: [
    C(B('`enter.py`: يدخل طلبات ملف، كل واحد مرة، مهما أعدت تشغيله', '`enter.py`: enters the orders of a file, each of them once, however often you run it'), `"""enter.py: enters the orders of a file into the portal, each of them once, however often you run it.
Needs session.py next to it, and PORTAL_USER and PORTAL_PASSWORD.     python enter.py to_enter.csv      (--look: fills in the first form, and saves nothing)"""
import argparse
import csv
import sys

from playwright.sync_api import Error, Page, expect, sync_playwright

from session import signed_in


def there(page: Page, reference: str) -> dict | None:
    """The order with exactly this reference, as the portal has it now."""
    answer = page.request.get("/api/orders", params={"search": reference})
    expect(answer).to_be_ok()
    data = answer.json()
    if data["pages"] > 1:
        raise ValueError(f"{reference!r} fits {data['total']} orders: such a reference is too short to look for")
    found = [order for order in data["items"] if order["reference"] == reference]
    if len(found) > 1:
        raise ValueError(f"{reference} is there {len(found)} times: a person has to look")
    return found[0] if found else None


def fill(page: Page, order: dict) -> None:
    page.goto("/orders/new")
    fields = {"Customer": order["customer"], "Quantity": order["quantity"], "Delivery date": order["date"], "Your reference": order["reference"]}
    for label, value in fields.items():
        page.get_by_label(label).fill(value)
    page.get_by_label("City").select_option(label=order["city"], timeout=3000)
    page.get_by_label("Express").set_checked(order["express"] == "yes")
    for label, value in fields.items():
        expect(page.get_by_label(label)).to_have_value(value)      # what does the form really hold?


def enter(page: Page, order: dict) -> str:
    old = there(page, order["reference"])
    if old and (old["customer"], old["city"]) != (order["customer"], order["city"]):
        raise ValueError(f"already there as {old['number']}, but for {old['customer']} in {old['city']}")
    if old:
        return f"already there as {old['number']}"
    fill(page, order)
    page.get_by_role("button", name="Save order").click()
    saved, refused = page.get_by_role("status"), page.get_by_role("alert").filter(has_text="Please")
    expect(saved.or_(refused)).to_be_visible()
    if refused.is_visible():
        raise ValueError(refused.inner_text())
    if (new := there(page, order["reference"])) is None:           # "saved" is what the page says. Is it there?
        raise ValueError("the portal said that it was saved, and it is not there")
    return f"entered as {new['number']}"


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("file")
    parser.add_argument("--look", action="store_true")
    args = parser.parse_args()
    with open(args.file, encoding="utf-8-sig", newline="") as text:
        orders = [{name: value.strip() for name, value in row.items()} for row in csv.DictReader(text)]
    problems = 0
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge", headless=not args.look)
        with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
            if args.look:
                fill(page, orders[0])
                input("The first order is in the form, and nothing is saved. Press Enter to close it. ")
                return 0
            for order in orders:
                try:
                    print(order["reference"], enter(page, order), flush=True)
                except (ValueError, AssertionError, Error) as error:
                    problems += 1
                    print(order["reference"], "NOT entered:", str(error).splitlines()[0], flush=True)
        browser.close()
    print(f"{len(orders)} orders in the file, {problems} for a person")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())`, { show: 1 }),
    C(B('`to_enter.csv`: خمسة طلبات، اثنان منها فيهما خطأ', '`to_enter.csv`: five orders, two of them with a mistake'), `reference,customer,city,quantity,date,express
PO-4001,Sara B.,Abha,12,2027-01-12,yes
PO-4002,Omar D.,Taif,4,2027-01-13,no
PO-4003,Huda A.,Abhaa,7,2027-01-13,no
PO-4004,,Jeddah,3,2027-01-14,no
PO-4005,Majed C.,Riyadh,20,2027-01-14,no`, { show: 1 })
  ],
  words: [
    W('dialog', 'نافذة سؤال صغيرة يفتحها المتصفح', 'a small window with a question', 'The dialog asks: cancel order 1002?'),
    W('to dismiss', 'يغلق السؤال بالإجابة لا', 'to close a question with a no', 'Playwright dismisses every dialog unless you say otherwise.'),
    W('popup', 'تبويب أو نافذة جديدة يفتحها رابط', 'a new tab or window that a link opens', 'The invoice opens in a popup.'),
    W('iframe', 'صفحة داخل صفحة', 'a page inside another page', 'The button is in an iframe, so count() says 0.'),
    W('dropdown', 'قائمة تختار منها قيمة واحدة', 'a list from which you choose one value', 'Choose the city in the dropdown.'),
    W('to tick a box', 'يضع علامة في مربع الاختيار', 'to switch a checkbox on', 'Tick the box for express delivery.')
  ],
  read: [
    R('Playwright: Actions', 'https://playwright.dev/python/docs/input', 'كل أنواع الحقول، وUpload files في آخرها.', 'All kinds of fields, with “Upload files” at the end.'),
    R('Playwright: Dialogs', 'https://playwright.dev/python/docs/dialogs', 'صفحة قصيرة. اقرأ ماذا يحدث إن لم تجب.', 'A short page. Read what happens if you do not answer.')
  ],
  challenge: B('خذ نموذجاً تملؤه كل أسبوع في عملك. اكتب جدولاً من ثلاثة أعمدة: الحقل، ومن أين تأتي قيمته، وكيف تعرف بعد الحفظ أنه محفوظ مرة واحدة. ثم اكتب دالة `plan` له، واختبرها بخمس حالات غريبة، قبل أن تفتح المتصفح.',
    'Take a form that you fill in each week at work. Write a table with three columns: the field, where its value comes from, and how you know after saving that it was saved once. Then write a `plan` function for it, and test it with five strange cases, before you open the browser.'),
  quiz: [
    Q(B('لماذا `set_checked(True)` وليس `click()` على مربع الاختيار؟', 'Why a `set_checked(True)`, and not a `click()`, on a checkbox?'), [B('لأن `click()` تقلب الحالة الموجودة', 'A `click()` turns the present state around'), B('لأن `click()` لا تعمل على المربعات', 'A `click()` does not work on checkboxes'), B('لأنها أسرع في الصفحات الكبيرة', 'It is faster on large pages'), B('لأنها تحفظ النموذج بعدها مباشرة', 'It saves the form straight after')], B('إن كان المربع مختاراً من قبل، فالضغطة تلغيه. وset_checked تصف النتيجة التي تريدها، لا الحركة.', 'If the box was ticked already, a click clears it. The other one describes the result that you want, and not the movement.')),
    Q(B('انقطع الخط بعد الضغط على «احفظ» مباشرة. ما الخطوة التالية؟', 'The line went down straight after the click on “Save”. What comes next?'), [B('أبحث عن الطلب بمرجعه في البوابة', 'Look for the order in the portal, by its reference'), B('أضغط على الزر مرة أخرى', 'Press the button once more'), B('أفترض أنه حُفظ وأكمل', 'Take it that it was saved, and go on'), B('أحذف آخر طلب في البوابة', 'Delete the newest order in the portal')], B('البوابة وحدها تعرف. وكل جواب آخر تخمين: طلبان، أو لا طلب.', 'Only the portal knows. Any other answer is a guess: two orders, or none.')),
    Q(B('البحث عن `PO-1` أعاد طلباً واحداً مرجعه `PO-10`. ماذا يعني؟', 'A search for `PO-1` returns one order, with the reference `PO-10`. What does it mean?'), [B('أن `PO-1` لم يدخل بعد', 'That `PO-1` has not been entered yet'), B('أن `PO-1` دخل باسم آخر', 'That `PO-1` was entered under another name'), B('أن البحث في البوابة معطل', 'That the search of the portal is broken'), B('أن المرجع كُتب مرتين', 'That the reference was written twice')], B('البحث يجد ما يحتوي النص. قارن المرجع كله، وإلا بقي PO-1 خارج البوابة إلى الأبد.', 'The search finds whatever contains the text. Compare the whole reference, or PO-1 will never get into the portal.'), 'found = ["PO-10"]\nprint("That PO-1 has not been entered yet" if "PO-1" not in found else "That PO-1 was entered under another name")'),
    Q(B('لماذا يأتي `expect_download` قبل الضغط على الزر؟', 'Why does `expect_download` come before the click on the button?'), [B('كي لا يأتي الملف قبل أن أنتظره', 'So that the file does not come before I wait for it'), B('كي يعرف المتصفح اسم الملف', 'So that the browser knows the name of the file'), B('كي يصير التحميل أسرع', 'So that the download is faster'), B('كي لا يطلب الموقع كلمة المرور', 'So that the site does not ask for the password')], B('الانتظار يبدأ قبل السبب. والأمر نفسه مع التبويب الجديد ومع جواب السؤال.', 'The waiting begins before the cause. It is the same for a new tab, and for the answer to a question.')),
    Q(B('ضغطت Cancel في برنامجك، ولم يُلغ الطلب، ولا يوجد خطأ. ما السبب الأرجح؟', 'Your program clicked Cancel, the order is still there, and there is no error. What is the most likely reason?'), [B('سؤال ظهر، وPlaywright أجابه بلا', 'A question came up, and Playwright said no'), B('الزر في صفحة أخرى من الجدول', 'The button is on another page of the table'), B('المتصفح أقدم من الموقع', 'The browser is older than the site'), B('الطلب مدفوع فلا يُلغى', 'The order is paid, so it cannot be cancelled')], B('بلا page.once("dialog", ...) يرفض Playwright كل سؤال بصمت. ضع الجواب قبل الضغط.', 'Without a page.once("dialog", ...), Playwright refuses each question in silence. Put the answer in place before the click.')),
    Q(B('الطلب موجود في البوابة بالمرجع نفسه، لكن بكمية أخرى. ماذا يفعل البرنامج؟', 'The order is in the portal with the same reference, but another quantity. What does the program do?'), [B('يضعه في قائمة لإنسان', 'It puts it on a list for a person'), B('يدخله مرة ثانية بالكمية الجديدة', 'It enters it again, with the new quantity'), B('يحذف القديم ويدخل الجديد', 'It deletes the old one and enters the new one'), B('يتجاهله، فالمرجع موجود', 'It ignores it, as the reference is there')], B('تغيّر الطلب أو أخطأ أحد في المرجع، ولا يعرف البرنامج أيهما. فيسأل.', 'Either the order has changed, or somebody took the wrong reference. The program cannot know which, so it asks.')),
    T(B('أكمل، لتدخل إلى الزر داخل الإطار: ‏`page.____("iframe[title=Terms]").get_by_role("button")`', 'Complete it, to reach the button inside the frame: `page.____("iframe[title=Terms]").get_by_role("button")`'), ['frame_locator'], B('بدونها يبحث في الصفحة الخارجية، ويقول count() صفر.', 'Without it, the search is in the outer page, and count() says zero.')),
    T(B('بأي شكل يكتب `fill` تاريخ 5 مارس 2027 في حقل تاريخ؟ اكتب التاريخ فقط.', 'In which form does a `fill` write 5 March 2027 into a date field? Write only the date.'), ['2027-03-05'], B('السنة ثم الشهر ثم اليوم، دائماً، مهما كان ما تعرضه الشاشة.', 'The year, then the month, then the day, always, whatever the screen shows.')),
    O(B('رتّب إدخال طلب واحد بأمان.', 'Put the steps of entering one order safely in order.'), [B('أسأل البوابة: هل المرجع موجود؟', 'Ask the portal: is the reference there?'), B('أملأ النموذج من الملف', 'Fill in the form from the file'), B('أقرأ النموذج وأقارنه بالملف', 'Read the form, and compare it with the file'), B('أضغط «احفظ»', 'Press “Save”'), B('أسأل البوابة عن المرجع ثانية', 'Ask the portal for the reference again')], B('السؤال الأول يمنع التكرار، والأخير يمنع أن تصدّق كلمة «تم» وحدها.', 'The first question prevents a second order, and the last one keeps you from believing the word “saved” alone.'))
  ]
};
