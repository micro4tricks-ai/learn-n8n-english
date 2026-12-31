// Python week 33, day 1 — finding an element as a person finds it: contexts, roles and names, one row of many, waiting for a state, and what appears without warning. The practice portal of the week.
// Checked 2026-12-31 with Playwright 1.63.0 and Microsoft Edge against portal.py; the drills with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أجد العنصر كما يجده إنسان', 'Find an element as a person finds it'),
  goal: B('تفتح متصفحاً من Python، وتصل إلى الزر والحقل والصف بما يراه الإنسان لا بما في الكود، وتنتظر ما يجب أن يحدث بدل أن تنتظر خمس ثوان.',
    'You open a browser from Python, reach the button, the field and the row by what a person sees and not by what is in the code, and wait for what has to happen instead of waiting for five seconds.'),
  learn: [
    L(B('موقع تدريب، ومتصفح، ونوافذ معزولة', 'A practice portal, a browser, and separate windows'),
      B('في الأسبوع 16 فتحت صفحة بمتصفح يقوده Python. هذا الأسبوع نعمل على ما هو أصعب: **بوابة مورد**، فيها تسجيل دخول وطلبات ونماذج وتقارير، وليس لها واجهة API.\n\nلا تتدرب على بوابة حقيقية. الملف الجاهز `portal.py` في هذا اليوم موقع كامل يعمل على جهازك: شغّله بـ `python portal.py`، وافتح `http://127.0.0.1:8300` بيدك أولاً. المستخدم `demo` وكلمة المرور `practice`.\n\nفي Playwright ثلاثة أشياء، كل منها داخل الآخر:\n\n- **المتصفح** (browser): بطيء الفتح، فافتحه مرة.\n- **السياق** (browser context): مثل نافذة خاصة، له ملفات ارتباط (cookies) وحده. سياق لكل حساب، فلا يختلطان.\n- **الصفحة** (page): لسان واحد.\n\nو`channel="msedge"` يستعمل المتصفح الموجود على جهازك، فلا تنزيل. وأضف `headless=False` لترى ما يحدث.\n\nو**قبل كل شيء السؤال القديم**: هل للموقع API؟ المتصفح آخر حل، لأنه الأبطأ والأسرع انكساراً.',
        'In week 16 you opened a page with a browser that Python drives. This week the work is harder: the **portal of a supplier**, with a sign-in, orders, forms and reports, and without any API.\n\nDo not practise on a real portal. The ready file `portal.py` of today is a whole site that runs on your own computer: start it with `python portal.py`, and open `http://127.0.0.1:8300` by hand first. The user is `demo`, and the password is `practice`.\n\nPlaywright has three things, each inside the other:\n\n- **The browser**: slow to open, so open it once.\n- **The browser context**: like a private window, with its own cookies. One context for each account, and they never mix.\n- **The page**: a single tab.\n\nA `channel="msedge"` uses the browser that is on your computer already, so there is nothing to download. Add a `headless=False` to watch it work.\n\nAnd **before anything else, the old question**: does the site have an API? A browser is the last resort, as it is the slowest way, and the first to break.'),
      `# first, in another window:  python portal.py
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")                  # one browser: slow to open. headless=False shows it
    demo = browser.new_context(base_url="http://127.0.0.1:8300")   # a context: its own cookies, as a private window
    guest = browser.new_context(base_url="http://127.0.0.1:8300")

    page = demo.new_page()                                         # a page: one tab
    page.goto("/orders")
    print("before:", page.url)
    page.get_by_label("User name").fill("demo")
    page.get_by_label("Password").fill("practice")
    page.get_by_role("button", name="Sign in").click()
    page.wait_for_url("**/orders")
    print("demo: ", page.get_by_role("heading").inner_text())

    other = guest.new_page()                                       # the same browser, and nobody is signed in here
    other.goto("/orders")
    print("guest:", other.get_by_role("heading").inner_text())
    browser.close()

# prints
# before: http://127.0.0.1:8300/login
# demo:  Orders
# guest: Sign in`,
      B('فتح برنامج متصفحاً جديداً لكل طلب: ثلاث ثوان في كل مرة، و400 طلب. متصفح واحد وسياق واحد أنجزا العمل في أربع دقائق بدل خمس وعشرين.', 'A program opened a new browser for each order: three seconds each time, and there were 400 orders. One browser with one context did the work in four minutes instead of twenty-five.'), { show: 1 }),
    L(B('الدور والاسم، لا الكود', 'The role and the name, and not the code'),
      B('كيف تصف زر الدخول لصديق على الهاتف؟ «الزر المكتوب عليه Sign in». لا تقول: «الثالث داخل div الثاني». قل الشيء نفسه لـ Playwright:\n\n| ما تراه | كيف تكتبه |\n|---|---|\n| زر أو رابط أو عنوان | `get_by_role("button", name="Sign in")` |\n| حقل وبجانبه اسمه | `get_by_label("Password")` |\n| نص في الصفحة | `get_by_text("Thank you")` |\n| لا شيء مما سبق | `get_by_test_id("order-1005")` |\n| آخر حل | `locator("tr.row")` |\n\nالمثال يفتح البوابة نفسها بتصميمين. في الجديد تغيّرت أسماء الأصناف (classes) ودخل كل شيء في صندوق آخر. البحث بالصنف وجد صفراً، **بلا خطأ**. والبحث بالدور لم يلاحظ شيئاً، لأن الزر بقي زراً.\n\nوكيف تعرف الدور والاسم؟ `aria_snapshot()` تطبع الصفحة كما يقرؤها قارئ الشاشة للمكفوفين. فالموقع السهل عليهم سهل على برنامجك.\n\nوانتبه: `name="Save"` يطابق أيضاً `Save order`، فالاسم جزء من النص ولا يهتم بحالة الحروف. وأضف `exact=True` حين يهمك.',
        'How would you describe the button for signing in to a friend on the phone? “The one that says Sign in.” You would not say “the third one in the second div”. Say the same to Playwright:\n\n| What you see | How you write it |\n|---|---|\n| a button, a link, a heading | `get_by_role("button", name="Sign in")` |\n| a field with its name next to it | `get_by_label("Password")` |\n| a text on the page | `get_by_text("Thank you")` |\n| none of these | `get_by_test_id("order-1005")` |\n| the last resort | `locator("tr.row")` |\n\nThe example opens the same portal in two designs. In the new one the classes have other names, and all of it is inside one more box. The search by class found nothing, **and there was no error**. The search by role noticed nothing at all, as a button is still a button.\n\nHow do you find out the role and the name? An `aria_snapshot()` prints the page as a screen reader reads it to a blind person. A site that is easy for them is easy for your program.\n\nTake care: a `name="Save"` fits a `Save order`, too, as it is a part of the text, and capital letters do not matter. Add an `exact=True` when that matters to you.'),
      `# in two windows:  python portal.py     and     python portal.py --port 8301 --layout 2
from playwright.sync_api import Page, expect, sync_playwright


def sign_in(page: Page, port: int) -> None:
    page.goto(f"http://127.0.0.1:{port}/login")
    page.get_by_label("User name").fill("demo")
    page.get_by_label("Password").fill("practice")
    page.get_by_role("button", name="Sign in").click()
    expect(page.get_by_role("status")).to_contain_text("23 orders")


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    for port in (8300, 8301):
        page = browser.new_context().new_page()
        sign_in(page, port)
        print(port, "| by its class:", page.locator("body > main > table tr.row").count(), "| by its role:", page.get_by_role("row").count(), "| by its test id:", page.get_by_test_id("order-1005").count())

    page = browser.new_context().new_page()
    page.goto("http://127.0.0.1:8300/login")
    print(page.locator("main").aria_snapshot())                    # the page as a screen reader reads it: roles and names
    browser.close()

# prints
# 8300 | by its class: 10 | by its role: 11 | by its test id: 1
# 8301 | by its class: 0 | by its role: 11 | by its test id: 1
# - main:
#   - heading "Sign in" [level=1]
#   - alert
#   - text: User name
#   - textbox "User name"
#   - text: Password
#   - textbox "Password"
#   - button "Sign in"`,
      B('نسخ مبرمج العنوان من المتصفح: `#app > div:nth-child(3) > div > button`. أضاف الموقع شريط إعلان في الأعلى، فصار الثالث رابعاً، وضغط البرنامج كل ليلة على «حذف المسودة».', 'Somebody copied the address out of the browser: `#app > div:nth-child(3) > div > button`. The site added a banner at the top, the third became the fourth, and each night the program pressed “Delete draft”.'), { show: 1 }),
    L(B('صف واحد من عشرة', 'One row of ten'),
      B('في الجدول عشرة أزرار `Cancel`. حين تضغط على «الزر Cancel» يرفض Playwright: `strict mode violation`. هذا الرفض **يحميك**: لا يريد أن يلغي طلباً لم تقصده.\n\nالطريق: أمسك بالصف أولاً، ثم بالزر الذي داخله.\n\n- `filter(has_text="Abha")`: الصفوف التي فيها هذا النص، في أي خلية.\n- `filter(has=...)`: الصفوف التي فيها **عنصر** تصفه أنت.\n\nوانظر إلى الفخ في المثال: `has_text="100"` وجد تسعة صفوف، لأن 100 جزء من 1001 و1002. ومن يبحث عن الطلب 100 بهذه الطريقة يلغي طلباً آخر. لذلك للأرقام: **الخلية التي نصها كله هو الرقم**، بـ `exact=True`.\n\nوتجنّب `.first` و`nth(3)` لتسكت الخطأ. هما صحيحان حين يعنيك الترتيب حقاً («أول صف»)، وخطر حين تستعملهما لأنك لا تعرف أيها تريد.\n\nو`count()` قبل الضغط سؤال رخيص: إن لم يكن الجواب 1 فتوقف.',
        'There are ten `Cancel` buttons in the table. When you press “the Cancel button”, Playwright refuses: `strict mode violation`. This refusal **protects you**: it does not want to cancel an order that you did not mean.\n\nThe way is to take hold of the row first, and then of the button inside it.\n\n- `filter(has_text="Abha")`: the rows with this text, in any of the cells.\n- `filter(has=...)`: the rows with an **element** that you describe.\n\nSee the trap in the example: a `has_text="100"` found nine rows, as 100 is a part of 1001 and 1002. Whoever looks for order 100 in this way cancels another one. So for numbers it is **the cell whose whole text is the number**, with an `exact=True`.\n\nDo not write a `.first` or an `nth(3)` to silence the error. They are right when you really mean the place (“the first row”), and dangerous when you use them because you do not know which one you want.\n\nA `count()` before the click is a cheap question: if the answer is not 1, stop.'),
      `from playwright.sync_api import Error, expect, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    page = browser.new_page(base_url="http://127.0.0.1:8300")
    page.set_default_timeout(3000)
    page.goto("/login")
    page.get_by_label("User name").fill("demo")
    page.get_by_label("Password").fill("practice")
    page.get_by_role("button", name="Sign in").click()

    rows = page.get_by_role("row")
    expect(page.get_by_test_id("order-1005")).to_be_visible()
    try:
        page.get_by_role("button", name="Cancel").click()
    except Error as error:
        print(str(error).splitlines()[0])

    print("has_text 100:   ", rows.filter(has_text="100").count())
    print("has_text Abha:  ", rows.filter(has_text="Abha").count())
    one = rows.filter(has=page.get_by_role("cell", name="1005", exact=True))
    print("the cell 1005:  ", one.count(), "|", one.get_by_role("cell").nth(1).inner_text())
    print("sent to Riyadh: ", rows.filter(has_text="Riyadh").filter(has_text="sent").count())
    print("the next button:", one.get_by_role("button", name="Cancel").count())
    browser.close()

# prints`,
      B('«كان الخطأ يظهر، فأضفت `.first`». ألغى البرنامج أول طلب في القائمة كل يوم لمدة أسبوع، والطلبات مرتبة من الأحدث.', '“There was this error, so I added a `.first`.” For a week the program cancelled the first order on the list each day, and the list began with the newest.'), { show: 1 }),
    L(B('انتظر حالة، لا وقتاً', 'Wait for a state, and not for a time'),
      B('ضغطت على «Next page» ثم قرأت الجدول، فحصلت على الصفحة **الأولى** مرة أخرى. لا خطأ، وعشرة طلبات مكررة في ملفك. لماذا؟ لأن الجدول القديم ما زال هناك حتى يصل الجديد.\n\nالأفعال (`click` و`fill`) تنتظر وحدها: حتى يظهر العنصر، ويثبت مكانه، ويصير قابلاً للضغط، ولا يغطيه شيء. أما **المعنى** فلا يعرفه إلا أنت: أن الصفحة 2 وصلت.\n\n- `expect(status).to_have_text("... page 2 of ...")` يسأل مرة بعد مرة حتى يصح، ثم يكمل فوراً. وإن لم يصح في 5 ثوان رفع خطأ يقول ماذا وجد.\n- `count()` و`all_inner_texts()` و`is_visible()` **لا تنتظر**. تقول ما هو موجود الآن.\n\nفالقاعدة: بعد كل فعل اسأل نفسك «كيف يعرف الإنسان أنه تم؟» وانتظر ذلك: رسالة، أو رقم صفحة، أو عنواناً، أو اختفاء «Loading…».\n\nو`sleep(5)` خطأ مرتين: بطيء في اليوم العادي، وقصير في اليوم البطيء.',
        'You pressed “Next page”, read the table, and got the **first** page once more. There was no error, and ten orders are in your file twice. Why? The old table is still there until the new one comes.\n\nActions (`click`, `fill`) wait by themselves: until the element is there, stands still, can be pressed, and nothing covers it. But only you know the **meaning**: that page 2 has arrived.\n\n- An `expect(status).to_have_text("... page 2 of ...")` asks again and again until it is true, and then goes on at once. If it is not true within 5 seconds, it raises an error that says what it found.\n- `count()`, `all_inner_texts()` and `is_visible()` **do not wait**. They say what is there now.\n\nSo here is the rule: after each action ask yourself “how would a person know that it is done?”, and wait for that: a message, the number of a page, a heading, or that a “Loading…” is gone.\n\nA `sleep(5)` is wrong twice: it is slow on a normal day, and too short on a slow one.'),
      `import re
from time import perf_counter, sleep

from playwright.sync_api import expect, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    page = browser.new_page(base_url="http://127.0.0.1:8300")
    page.goto("/login")
    page.get_by_label("User name").fill("demo")
    page.get_by_label("Password").fill("practice")
    page.get_by_role("button", name="Sign in").click()
    first = page.get_by_role("row").nth(1).get_by_role("cell").first
    print("page 1 begins with", first.inner_text())                # it waits until there is such a cell

    page.get_by_role("button", name="Next page").click()
    print("at once:          ", first.inner_text(), "  <- still the old page")

    expect(page.get_by_role("status")).to_have_text(re.compile("page 2 of"))
    print("after the expect: ", first.inner_text())

    began = perf_counter()
    page.get_by_role("button", name="Next page").click()
    expect(page.get_by_role("status")).to_contain_text("page 3 of")
    print(f"expect took {perf_counter() - began:.1f} s, and a sleep(5) takes 5.0 s on each page")
    print("the last page has", page.get_by_role("row").count() - 1, "orders, and next is enabled:", page.get_by_role("button", name="Next page").is_enabled())
    browser.close()

# prints`,
      B('كان في البرنامج 14 `sleep`، مجموعها 40 ثانية، وما زال يفشل مرة كل أسبوع. بعد أن صارت كلها `expect` صار يعمل في 6 ثوان، ولم يفشل بعدها في شهر.', 'There were 14 `sleep` in the program, 40 seconds in all, and it still failed once a week. With an `expect` for each of them it took 6 seconds, and did not fail in the month after that.'), { show: 1 }),
    L(B('ما يظهر بلا موعد', 'What appears without warning'),
      B('كل شيء يعمل شهراً، ثم يضع الموقع نافذة «ما الجديد» فوق الصفحة. الإنسان يغلقها دون أن يفكر. وبرنامجك يضغط على زر تحتها، وينتظر حتى تنتهي المهلة. اقرأ السبب في نص الخطأ: `intercepts pointer events`، أي أن شيئاً آخر استقبل الضغطة، ومعه اسم ذلك الشيء.\n\nوالعلاج ليس `force=True`، فهو يضغط من خلال النافذة على ما لا يراه أحد. العلاج أن تقول مرة واحدة: **إن ظهرت هذه النافذة في أي وقت، فأغلقها ثم أكمل**. هذا عمل `add_locator_handler`. ينتبه Playwright إليها قبل كل فعل.\n\nوالشيء نفسه لشريط ملفات الارتباط (cookies). واختر فيه الرفض، لا «قبول الكل»، فأنت تتصرف باسم صاحب الحساب.\n\nوحدد المهلة: `page.set_default_timeout(10_000)`. الافتراضي 30 ثانية لكل فعل. مع مئة صف ناقص تنتظر خمسين دقيقة لتعرف أن الصفحة تغيّرت.',
        'All is well for a month, and then the site puts a window “What is new” over the page. A person closes it without a thought. Your program presses a button below it, and waits until its time is up. Read the reason in the error: `intercepts pointer events` means that something else has caught the click, and it names that something.\n\nThe remedy is not a `force=True`, which presses through the window on something that nobody can see. The remedy is to say once: **if this window ever shows up, close it, and then go on**. That is the work of `add_locator_handler`. Playwright looks out for it before each action.\n\nIt is the same for a cookie banner. There, choose to reject, and not “accept all”, as you act in the name of the owner of the account.\n\nAnd set the limit: `page.set_default_timeout(10_000)`. As a default it is 30 seconds for each action. With a hundred rows missing, you wait for fifty minutes to learn that the page has changed.'),
      `# in another window:  python portal.py --port 8301 --layout 2
import re

from playwright.sync_api import Error, Page, expect, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")

    def open_orders() -> Page:
        page = browser.new_context(base_url="http://127.0.0.1:8301").new_page()
        page.set_default_timeout(3000)
        page.goto("/login")
        page.get_by_label("User name").fill("demo")
        page.get_by_label("Password").fill("practice")
        page.get_by_role("button", name="Sign in").click()
        expect(page.get_by_role("status")).to_contain_text("page 1 of")
        return page

    page = open_orders()
    try:
        page.get_by_role("row").nth(3).get_by_role("button", name="Cancel").click()
    except Error as error:
        print(str(error).splitlines()[0])
        print("why:", re.search(r'id="(\\w+)".*(intercepts pointer events)', str(error)).groups())

    page = open_orders()
    news = page.get_by_role("dialog", name="What is new")
    page.add_locator_handler(news, lambda: news.get_by_role("button", name="Close").click())
    page.get_by_role("button", name="Next page").click()           # if the news is in the way, the handler runs first
    expect(page.get_by_role("status")).to_contain_text("page 2 of")
    print("page 2 is open, news on the screen:", news.count())
    browser.close()

# prints`,
      B('أضاف `force=True` لأن الضغط كان يفشل. كان الزر معطلاً لأن الطلب ناقص، فأرسل البرنامج مئة طلب ناقص.', 'They added a `force=True`, as the click kept failing. The button was disabled because the order was not complete, and the program sent a hundred incomplete orders.'), { show: 1 })
  ],
  practice: [
    P('شغّل المثال الأول مع `headless=False` و`slow_mo=500`.', 'Run the first example with a `headless=False` and a `slow_mo=500`.', 'ترى المتصفح يكتب ويضغط، بنصف ثانية بين كل خطوتين. هكذا تبدأ أي برنامج جديد.', 'You see the browser type and click, with half a second between the steps. This is how you begin each new program.'),
    P('في المثال الثاني اطبع `aria_snapshot()` لصفحة الطلبات بدل صفحة الدخول.', 'In the second example, print the `aria_snapshot()` of the page with the orders instead of the one for signing in.', 'كل صف وكل خلية باسمها. ابحث فيه عن الاسم الذي ستكتبه في `get_by_role`.', 'Each row and each cell is there with its name. Look there for the name that you will write into a `get_by_role`.'),
    P('في المثال الثالث ابحث عن الطلب `1021` وأنت في الصفحة الأولى.', 'In the third example, look for order `1021` while you are on the first page.', '`count()` يعيد 0. الطلب موجود، لكن ليس هنا. فلا تقل «غير موجود» قبل أن تنظر في كل الصفحات أو في البحث.', 'The `count()` is 0. The order is there, but not here. Do not say “it does not exist” before you have looked at all pages, or used the search.'),
    P('في المثال الرابع احذف سطر `expect` الأول وشغّله مرتين.', 'In the fourth example, delete the first `expect` line, and run it twice.', 'يطبع 1001 بعد الضغط أيضاً: صفحة قديمة، بلا أي خطأ.', 'It prints 1001 after the click, too: an old page, without any error.'),
    P('شغّل البوابة بـ `--slow 5` وأعد المثال الرابع.', 'Start the portal with a `--slow 5`, and run the fourth example again.', 'كل شيء ينجح، وأبطأ فقط. الآن ضع `sleep(1)` مكان `expect` وانظر.', 'All of it works, only more slowly. Now put a `sleep(1)` in the place of the `expect`, and see.'),
    P('في المثال الخامس ضع `force=True` في الضغطة الأولى، بلا معالج.', 'In the fifth example, put a `force=True` into the first click, without the handler.', 'لا خطأ. لكن اقرأ عدد الطلبات بعدها: لم يُلغَ شيء، والبرنامج يظن أنه فعل.', 'There is no error. But read the number of orders after it: nothing was cancelled, and the program believes that it did it.')
  ],
  drills: [
    D(B('اكتب `the_row(rows, number)`: ‏`rows` قوائم نصوص خلايا. أعد الصف الذي **خليته الأولى كلها** هي الرقم (بعد حذف الفراغ حولها). إن لم يوجد أو وُجد أكثر من واحد: `LookupError`، وفي نصه العدد. و`number` قد يأتي عدداً أو نصاً.', 'Write `the_row(rows, number)`: `rows` holds lists of the texts of cells. Return the row whose **whole first cell** is the number (without the spaces around it). If there is none, or more than one: a `LookupError` with the count in its text. The `number` may come as a number or as a text.'),
      `def the_row(rows, number):
    for row in rows:
        if str(number) in " ".join(row):
            return row`,
      { test: `rows = [["1100", "Sara", "125.00"], [" 100 ", "Omar", "90.00"], ["1001", "Huda", "100"], ["7", "A", "1"], ["7", "B", "2"]]
assert the_row(rows, 100)[1] == "Omar"
assert the_row(rows, "1001")[1] == "Huda"
for number, count in ((10, "0"), (7, "2"), ("", "0")):
    try:
        the_row(rows, number)
    except LookupError as error:
        assert count in str(error), str(error)
    else:
        raise AssertionError(f"{number}: you gave a row, and it is not clear which one")` },
      [B('اجمع أولاً كل الصفوف المطابقة في قائمة، ثم انظر إلى طولها.', 'First collect all rows that fit into a list, and then look at its length.'), B('`row[0].strip() == str(number)`', '`row[0].strip() == str(number)`')],
      `def the_row(rows, number):
    found = [row for row in rows if row[0].strip() == str(number)]
    if len(found) != 1:
        raise LookupError(f"{len(found)} rows have the number {number!r}")
    return found[0]`),
    D(B('اكتب `wait_until(ask, seconds, clock, sleep)`: هذا قلب `expect`. نادِ `ask()` حتى تعيد قيمة صادقة وأعدها، وبين كل سؤالين `sleep(0.1)`. إن مضت `seconds` بلا جواب: `TimeoutError` وفيه آخر ما أعادته. اسأل مرة على الأقل، حتى مع `seconds=0`. الوقت من `clock()` فقط.', 'Write `wait_until(ask, seconds, clock, sleep)`: this is the heart of `expect`. Call `ask()` until it gives a true value, and return that value, with a `sleep(0.1)` between two questions. If `seconds` go by without one: a `TimeoutError` with the last thing that it gave. Ask at least once, even with `seconds=0`. The time comes only from `clock()`.'),
      `def wait_until(ask, seconds, clock, sleep):
    sleep(seconds)
    return ask()`,
      { test: `class Time:
    now = 100.0
    def clock(self): return self.now
    def sleep(self, s): self.now += s
def after(time, seconds, value, before=""):
    end = time.now + seconds
    return lambda: value if time.now >= end else before
t = Time()
assert wait_until(after(t, 1, "page 2"), 5, t.clock, t.sleep) == "page 2" and 100.9 < t.now < 101.3, "go on as soon as it is true"
t = Time()
assert wait_until(lambda: 7, 0, t.clock, t.sleep) == 7 and t.now == 100
t = Time()
try:
    wait_until(after(t, 9, "x", before=0), 2, t.clock, t.sleep)
except TimeoutError as error:
    assert "0" in str(error) and 101.9 < t.now < 102.3
else:
    raise AssertionError("it never became true")` },
      [B('احسب النهاية مرة: `end = clock() + seconds`، ثم حلقة `while True`.', 'Work out the end once: `end = clock() + seconds`, and then a `while True`.'), B('الترتيب في الحلقة: اسأل، ثم أعد إن صدقت، ثم انظر إلى الوقت، ثم نم.', 'The order inside the loop: ask, return if it is true, look at the time, and then sleep.')],
      `def wait_until(ask, seconds, clock, sleep):
    end = clock() + seconds
    while True:
        value = ask()
        if value:
            return value
        if clock() >= end:
            raise TimeoutError(f"after {seconds} s it was still {value!r}")
        sleep(0.1)`),
    D(B('اكتب `read_status(text)`: ‏`"1,204 orders, page 2 of 121"` تعطي `(1204, 2, 121)`. وأي نص آخر (`"Loading…"`، أو فراغ، أو `"0 results"`) يعطي `None`. النص كله يجب أن يطابق.', 'Write `read_status(text)`: `"1,204 orders, page 2 of 121"` gives `(1204, 2, 121)`. Any other text (a `"Loading…"`, an empty one, a `"0 results"`) gives `None`. The whole text has to fit.'),
      `def read_status(text):
    words = text.split()
    return int(words[0]), int(words[3]), int(words[5])`,
      { test: `assert read_status("1,204 orders, page 2 of 121") == (1204, 2, 121)
assert read_status("23 orders, page 1 of 3") == (23, 1, 3)
assert read_status("0 orders, page 1 of 1") == (0, 1, 1)
for text in ("Loading…", "", "0 results", "23 orders, page 1 of 3 (old)", "about 23 orders, page 1 of 3"):
    assert read_status(text) is None, text` },
      [B('`re.fullmatch(r"([\\d,]+) orders, page (\\d+) of (\\d+)", text)`', '`re.fullmatch(r"([\\d,]+) orders, page (\\d+) of (\\d+)", text)`')],
      `import re

def read_status(text):
    found = re.fullmatch(r"([\\d,]+) orders, page (\\d+) of (\\d+)", text)
    return tuple(int(part.replace(",", "")) for part in found.groups()) if found else None`),
    D(B('اكتب `read_all(page, most=50)`: ‏`page` فيه `status()` و`numbers()` و`can_go_on()` و`next()`. بعد `next()` تبقى الصفحة القديمة مدة، والحالة `"Loading"` ثم `"page 2"`. اجمع أرقام كل الصفحات بترتيبها. نادِ `page.tick()` بين سؤال وآخر عن الحالة. وإن لم تصل صفحة بعد 20 سؤالاً، أو زادت الصفحات على `most`: ‏`RuntimeError`.', 'Write `read_all(page, most=50)`: `page` has `status()`, `numbers()`, `can_go_on()` and `next()`. After a `next()` the old page stays for a while, and the status is `"Loading"` and then `"page 2"`. Collect the numbers of all pages in order. Call `page.tick()` between two questions about the status. If a page has not come after 20 questions, or there are more than `most` pages: a `RuntimeError`.'),
      `def read_all(page, most=50):
    found = page.numbers()
    while page.can_go_on():
        page.next()
        found += page.numbers()
    return found`,
      { test: `class Page:
    def __init__(self, pages, slow=3, endless=False):
        self.pages, self.slow, self.endless, self.at, self.wait = pages, slow, endless, 0, slow
    def tick(self):
        self.wait -= 1
    def shown(self):
        return self.at if self.wait <= 0 else self.at - 1
    def status(self):
        return f"page {self.at + 1}" if self.wait <= 0 else "Loading"
    def numbers(self):
        return list(self.pages[max(self.shown(), 0) % len(self.pages)]) if self.shown() >= 0 else []
    def can_go_on(self):
        return self.endless or self.at + 1 < len(self.pages)
    def next(self):
        self.at, self.wait = self.at + 1, self.slow
assert read_all(Page([[1, 2], [3, 4], [5]])) == [1, 2, 3, 4, 5], "somebody read an old page"
assert read_all(Page([[1]], slow=0)) == [1]
for page in (Page([[1], [2]], slow=99), Page([[1], [2]], slow=0, endless=True)):
    try:
        read_all(page, most=5)
    except RuntimeError:
        pass
    else:
        raise AssertionError("a page never came, or there is no end")` },
      [B('حلقة خارجية على رقم الصفحة `for number in range(1, most + 1)`، وداخلها انتظار الحالة `f"page {number}"`.', 'An outer loop over the number of the page, `for number in range(1, most + 1)`, and inside it the wait for the status `f"page {number}"`.'), B('الانتظار: `for _ in range(20)` مع `break` عند النجاح، و`else` يرفع الخطأ.', 'The wait: a `for _ in range(20)` with a `break` when it is there, and an `else` that raises the error.')],
      `def read_all(page, most=50):
    found = []
    for number in range(1, most + 1):
        for _ in range(20):
            if page.status() == f"page {number}":
                break
            page.tick()
        else:
            raise RuntimeError(f"page {number} never came")
        found += page.numbers()
        if not page.can_go_on():
            return found
        page.next()
    raise RuntimeError(f"more than {most} pages")`),
    D(B('اكتب `locator(element)`: يعيد أفضل سطر لوصف عنصر. الأولوية: `role` مع `name`، ثم `label`، ثم `text`، ثم `test_id`، ثم `css`. المفتاح الناقص أو الفارغ لا يُحسب، و`role` بلا `name` لا يكفي. النص داخل علامتي `"` كما تكتبه `json.dumps` (مع `ensure_ascii=False`). ولا شيء: `ValueError`.', 'Write `locator(element)`: it returns the best line to describe an element. The order: `role` with `name`, then `label`, then `text`, then `test_id`, then `css`. A key that is missing or empty does not count, and a `role` without a `name` is not enough. Texts stand between `"` as `json.dumps` writes them (with `ensure_ascii=False`). If there is nothing: a `ValueError`.'),
      `def locator(element):
    return f'page.locator("{element["css"]}")'`,
      { test: `assert locator({"role": "button", "name": "Save order", "css": "div > button"}) == 'page.get_by_role("button", name="Save order")'
assert locator({"role": "textbox", "name": "", "label": "كلمة المرور", "test_id": "pw"}) == 'page.get_by_label("كلمة المرور")'
assert locator({"text": 'Say "yes"', "test_id": "x"}) == 'page.get_by_text("Say \\\\"yes\\\\"")'
assert locator({"role": "row", "test_id": "order-1005", "css": "tr"}) == 'page.get_by_test_id("order-1005")'
assert locator({"css": "tr.row"}) == 'page.locator("tr.row")'
for nothing in ({}, {"role": "row"}, {"css": ""}):
    try:
        locator(nothing)
    except ValueError:
        continue
    raise AssertionError(nothing)` },
      [B('ابدأ بحالة `role` و`name` وحدها، ثم حلقة على `(مفتاح، اسم الدالة)`.', 'Begin with the case of `role` and `name`, and then loop over pairs of `(key, name of the method)`.'), B('`json.dumps(text, ensure_ascii=False)` تضع العلامات وتحمي ما في الداخل.', 'A `json.dumps(text, ensure_ascii=False)` puts the quotation marks around it, and protects those inside.')],
      `import json

def locator(element):
    quote = lambda text: json.dumps(text, ensure_ascii=False)
    if element.get("role") and element.get("name"):
        return f"page.get_by_role({quote(element['role'])}, name={quote(element['name'])})"
    for key, method in (("label", "get_by_label"), ("text", "get_by_text"), ("test_id", "get_by_test_id"), ("css", "locator")):
        if element.get(key):
            return f"page.{method}({quote(element[key])})"
    raise ValueError("there is nothing to find it by")`)
  ],
  code: [
    C(B('`portal.py`: البوابة التي تتدرب عليها هذا الأسبوع. لا تحتاج إلى قراءتها، بل إلى تشغيلها', '`portal.py`: the portal that you practise on this week. You do not have to read it, only to run it'), `"""portal.py: a practice portal of a supplier, only for your computer.     python portal.py     then open http://127.0.0.1:8300
User: demo, password: practice. A second user, omar (the same password), is asked for a code, too: it is printed in this window.
--layout 2: the same portal after a new design.   --session 20: you are signed out after 20 seconds.   --slow 3: a slow day.
For the project: --data portal.json keeps the orders in a file.   --visits 9: you are signed out after 9 requests.   --stuck 2: the second order is saved,
and the answer does not come.   --half: a report with half of the orders."""
import argparse
import csv
import html
import io
import json
import secrets
import sys
import time
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

parser = argparse.ArgumentParser()
parser.add_argument("--port", type=int, default=8300)
parser.add_argument("--layout", type=int, default=1)
parser.add_argument("--session", type=float, default=900)
parser.add_argument("--slow", type=float, default=1)
parser.add_argument("--data", type=Path)
parser.add_argument("--visits", type=int, default=10**9)
parser.add_argument("--stuck", type=int)
parser.add_argument("--half", action="store_true")
OPTIONS = parser.parse_args()
CITIES = ["Riyadh", "Jeddah", "Abha", "Taif"]
NAMES = ["Sara", "Omar", "Huda", "Fahad", "Noura", "Majed"]
orders = [{"number": 1001 + n, "customer": f"{NAMES[n % 6]} {'ABCD'[n % 4]}.", "city": CITIES[n % 4], "total": f"{(n * 37 % 90 + 10) * 12.5:,.2f}", "status": ["new", "sent", "paid"][n % 3], "reference": f"R-{n + 1:03}"} for n in range(23)]
if OPTIONS.data and OPTIONS.data.exists():
    orders = json.loads(OPTIONS.data.read_text(encoding="utf-8"))
sessions: dict[str, dict] = {}
counts = {"sign_in": 0, "wrong": 0, "requests": 0, "saved": 0}

STYLE = "body{font:16px system-ui;margin:0 auto;max-width:900px;padding:16px}nav a{margin-inline-end:16px}label{display:block;margin:10px 0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:6px;text-align:start}#news{position:fixed;inset:25% 20%;background:#fff;border:3px solid #246;padding:24px}"
NAV = '<nav><a href="/orders">Orders</a><a href="/orders/new">New order</a><a href="/reports">Reports</a><a href="/upload">Upload</a><a href="/logout">Sign out</a></nav>'
LOGIN = """<h1>Sign in</h1><p role="alert">{message}</p><form method="post" action="/login"><label>User name <input name="user"></label><label>Password <input name="password" type="password"></label><button>Sign in</button></form>"""
CODE = """<h1>One more step</h1><p role="alert">{message}</p><form method="post" action="/code"><label>Code from your phone <input name="code" autocomplete="one-time-code"></label><button>Continue</button></form>"""
ORDERS = """<h1>Orders</h1><label>Search <input id="search"></label><p role="status" id="count">Loading…</p>
<table><thead><tr><th>Order</th><th>Customer</th><th>City</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody id="rows"></tbody></table><button id="next">Next page</button>
<script>
let page = 1, timer;
const safe = text => String(text).replace(/[&<>"]/g, c => \`&#\${c.charCodeAt(0)};\`);
async function load() {
  document.querySelector("#count").textContent = "Loading…";
  const answer = await fetch(\`/api/orders?page=\${page}&search=\${encodeURIComponent(document.querySelector("#search").value)}\`);
  if (answer.status === 401) { location = "/login"; return; }
  const data = await answer.json();
  document.querySelector("#rows").innerHTML = data.items.map(o => \`<tr class="CLASS" data-testid="order-\${o.number}"><td>\${o.number}</td><td>\${safe(o.customer)}</td><td>\${safe(o.city)}</td><td>\${o.total}</td><td>\${safe(o.status)}</td><td><button onclick="cancel(\${o.number})">Cancel</button></td></tr>\`).join("");
  document.querySelector("#count").textContent = \`\${data.total} orders, page \${data.page} of \${data.pages}\`;
  document.querySelector("#next").disabled = data.page >= data.pages;
}
async function cancel(number) { if (confirm(\`Cancel order \${number}?\`)) { await fetch(\`/api/orders/\${number}\`, {method: "DELETE"}); load(); } }
document.querySelector("#next").onclick = () => { page++; load(); };
document.querySelector("#search").oninput = () => { clearTimeout(timer); timer = setTimeout(() => { page = 1; load(); }, 300); };
load();
</script><script src="/tracker.js" async></script>"""
NEW = """<h1>New order</h1><p role="alert">{message}</p><form method="post" action="/orders/new"><label>Customer <input name="customer"></label>
<label>City <select name="city"><option value="">Choose…</option>{cities}</select></label><label>Quantity <input name="quantity" type="number" min="1"></label><label>Delivery date <input name="date" type="date"></label>
<label><input name="express" type="checkbox"> Express</label><label>Your reference <input name="reference"></label><button>Save order</button></form>"""
REPORTS = """<h1>Reports</h1><label>City <select id="city"><option>All</option>{cities}</select></label><button id="get">Download</button> <a href="/invoice" target="_blank">Open the last invoice</a>
<iframe title="Terms" src="/terms" width="400" height="120"></iframe>
<script>document.querySelector("#get").onclick = () => {{ location = "/export.csv?city=" + document.querySelector("#city").value; }};</script>"""
UPLOAD = """<h1>Upload</h1><p role="status">{message}</p><form method="post" enctype="multipart/form-data" action="/upload"><label>Price list (CSV) <input type="file" name="file" accept=".csv"></label><button>Send file</button></form>"""
NEWS = """<div id="news" role="dialog" aria-label="What is new"><h2>What is new</h2><p>We have a new design.</p><button onclick="this.parentNode.remove()">Close</button></div>"""


def keep() -> None:
    if OPTIONS.data:
        OPTIONS.data.write_text(json.dumps(orders), encoding="utf-8")


class Portal(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args) -> None:
        pass

    def send(self, body: str | bytes, kind: str = "text/html; charset=utf-8", status: int = 200, **headers: str) -> None:
        data = body.encode() if isinstance(body, str) else body
        self.send_response(status)
        for name, value in {"Content-Type": kind, "Content-Length": str(len(data)), "Cache-Control": "no-store", **{k.replace("_", "-"): v for k, v in headers.items()}}.items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(data)

    def page(self, title: str, body: str, status: int = 200, **headers: str) -> None:
        if OPTIONS.layout == 2:                                    # new class names, one more wrapper, and the button on top
            body = f'<div class="x7f"><section>{body}</section></div>' + (NEWS if title == "Orders" else "")
        self.send(f'<!doctype html><html lang="en"><title>{title}</title><style>{STYLE}</style>{NAV if self.user() else ""}<main>{body.replace("CLASS", "row" if OPTIONS.layout == 1 else "r-9k2")}</main></html>', status=status, **headers)

    def go(self, where: str, **headers: str) -> None:
        self.send("", status=303, Location=where, **headers)

    def key(self) -> str:
        cookie = SimpleCookie(self.headers.get("Cookie", "")).get("session")
        return cookie.value if cookie else ""

    def user(self) -> str | None:
        session = sessions.get(self.key())
        return session["user"] if session and session["ready"] and session["until"] > time.time() and session["visits"] >= 0 else None

    def form(self) -> dict[str, str]:
        return {k: v[0] for k, v in parse_qs(self.body.decode(), keep_blank_values=True).items()}

    def do_GET(self) -> None:
        self.answer("GET")

    def do_POST(self) -> None:
        self.answer("POST")

    def do_DELETE(self) -> None:
        self.answer("DELETE")

    def answer(self, method: str) -> None:
        counts["requests"] += 1
        self.body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
        url = urlsplit(self.path)
        path, query = url.path, {k: v[0] for k, v in parse_qs(url.query).items()}
        if self.key() in sessions:
            sessions[self.key()]["visits"] -= 1
        cities = "".join(f"<option>{city}</option>" for city in CITIES)
        if path == "/_state":                                      # for your tests: what does the portal really have?
            self.send(json.dumps({"counts": counts, "orders": orders}), "application/json")
        elif path == "/tracker.js":
            time.sleep(2 * OPTIONS.slow)
            self.send("/* counts visitors */", "text/javascript")
        elif path == "/terms":
            self.send('<!doctype html><title>Terms</title><button onclick="this.textContent=\\'Thank you\\'">I have read them</button>')
        elif path == "/login":
            self.login(method)
        elif path == "/code":
            self.second_step(method)
        elif self.user() is None:
            self.send('{"error": "sign in"}', "application/json", 401) if path.startswith("/api/") else self.go("/login")
        elif path == "/logout":
            sessions.pop(self.key(), None)
            self.go("/login")
        elif path in ("/", "/orders"):
            self.page("Orders", ORDERS)
        elif path == "/api/orders":
            time.sleep(0.3 * OPTIONS.slow)
            found = [o for o in orders if query.get("search", "").casefold() in f"{o['number']} {o['customer']} {o['city']} {o['reference']}".casefold()]
            number, pages = int(query.get("page", 1)), max(1, -(-len(found) // 10))
            self.send(json.dumps({"items": found[(number - 1) * 10: number * 10], "page": number, "pages": pages, "total": len(found)}), "application/json")
        elif path.startswith("/api/orders/") and method == "DELETE":
            orders[:] = [o for o in orders if o["number"] != int(path.rsplit("/", 1)[1])]
            keep()
            self.send("{}", "application/json")
        elif path == "/orders/new" and method == "GET":
            self.page("New order", NEW.format(message="", cities=cities))
        elif path == "/orders/new":
            self.save(cities)
        elif path == "/orders/saved":
            self.page("Saved", f'<h1>Thank you</h1><p role="status">Order {html.escape(query["number"])} saved</p><a href="/orders/new">Another order</a>')
        elif path == "/reports":
            self.page("Reports", REPORTS.format(cities=cities))
        elif path == "/export.csv":
            time.sleep(0.8 * OPTIONS.slow)
            text = io.StringIO()
            writer = csv.DictWriter(text, list(orders[0]))
            writer.writeheader()
            writer.writerows(o for o in orders[: len(orders) // 2 if OPTIONS.half else None] if query.get("city") in ("All", o["city"]))
            self.send(text.getvalue().encode("utf-8-sig"), "text/csv", Content_Disposition='attachment; filename="orders.csv"')
        elif path == "/invoice":
            self.page("Invoice", f"<h1>Invoice {orders[-1]['number']}</h1><p>Total: {orders[-1]['total']} SAR</p>")
        elif path == "/upload":
            lines = [line for line in self.body.split(b"\\r\\n\\r\\n", 1)[-1].split(b"\\r\\n--")[0].splitlines() if line.strip()] if method == "POST" else []
            self.page("Upload", UPLOAD.format(message=f"{len(lines) - 1} lines read" if len(lines) > 1 else "The file is empty" if method == "POST" else ""))
        else:
            self.page("Not found", "<h1>Not found</h1>", 404)

    def login(self, method: str) -> None:
        if method == "GET":
            return self.page("Sign in", LOGIN.format(message=""))
        form = self.form()
        if counts["wrong"] >= 5:
            return self.page("Sign in", LOGIN.format(message="This account is locked. Please call us"), 423)
        if form.get("user") not in ("demo", "omar") or form.get("password") != "practice":
            counts["wrong"] += 1
            return self.page("Sign in", LOGIN.format(message="Wrong user name or password"), 401)
        key, code = secrets.token_hex(16), f"{secrets.randbelow(10**6):06}"
        sessions[key] = {"user": form["user"], "ready": form["user"] == "demo", "code": code, "until": time.time() + OPTIONS.session, "visits": OPTIONS.visits}
        counts["sign_in"] += 1
        if form["user"] == "omar":
            print(f"The code for omar: {code}", flush=True)
        self.go("/orders" if form["user"] == "demo" else "/code", Set_Cookie=f"session={key}; Path=/; HttpOnly; SameSite=Lax; Max-Age={int(OPTIONS.session)}")

    def second_step(self, method: str) -> None:
        session = sessions.get(self.key())
        if session is None:
            return self.go("/login")
        if method == "POST" and self.form().get("code") == session["code"]:
            session["ready"] = True
            return self.go("/orders")
        self.page("One more step", CODE.format(message="That is not the code" if method == "POST" else ""))

    def save(self, cities: str) -> None:
        form = self.form()
        time.sleep(0.4 * OPTIONS.slow)
        missing = [name for name in ("customer", "city", "quantity", "date") if not form.get(name)]
        if missing:
            return self.page("New order", NEW.format(message=f"Please fill in: {', '.join(missing)}", cities=cities), 422)
        number = max((o["number"] for o in orders), default=1000) + 1
        orders.append({"number": number, "customer": form["customer"], "city": form["city"], "total": f"{int(form['quantity']) * 12.5:,.2f}", "status": "express" if "express" in form else "new", "reference": form.get("reference", "")})
        keep()
        counts["saved"] += 1
        if counts["saved"] == OPTIONS.stuck:
            time.sleep(60)
        self.go(f"/orders/saved?number={number}")


class Server(ThreadingHTTPServer):
    def handle_error(self, *args) -> None:
        if not isinstance(sys.exc_info()[1], ConnectionError):     # that is only a browser that has closed the page
            super().handle_error(*args)


if __name__ == "__main__":
    print(f"The portal is open: http://127.0.0.1:{OPTIONS.port}   (stop it with Ctrl+C)", flush=True)
    Server(("127.0.0.1", OPTIONS.port), Portal).serve_forever()`, { show: 1 }),
    C(B('`orders.py`: يدخل ويقرأ كل الطلبات، ويتأكد أن العدد صحيح', '`orders.py`: signs in, reads all orders, and makes sure that the count is right'), `"""orders.py: signs in to the practice portal, and reads all of its orders, page after page.     python orders.py     (python orders.py --show to watch it)"""
import re
import sys
from collections.abc import Iterator
from contextlib import contextmanager

from playwright.sync_api import Locator, Page, expect, sync_playwright


@contextmanager
def portal(port: int = 8300, show: bool = False) -> Iterator[Page]:
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge", headless=not show, slow_mo=300 if show else 0)
        page = browser.new_context(base_url=f"http://127.0.0.1:{port}").new_page()
        page.set_default_timeout(10_000)
        news = page.get_by_role("dialog", name="What is new")
        page.add_locator_handler(news, lambda: news.get_by_role("button", name="Close").click())
        page.goto("/login")
        page.get_by_label("User name").fill("demo")
        page.get_by_label("Password").fill("practice")
        page.get_by_role("button", name="Sign in").click()
        expect(page.get_by_role("heading", name="Orders")).to_be_visible()
        yield page
        browser.close()


def row_of(page: Page, number: int) -> Locator:
    """The one row whose first cell is exactly this number."""
    return page.get_by_role("row").filter(has=page.get_by_role("cell", name=str(number), exact=True))


def read_rows(page: Page) -> list[list[str]]:
    return [row.get_by_role("cell").all_inner_texts()[:5] for row in page.get_by_role("row").all()[1:]]


def all_orders(page: Page, most: int = 50) -> list[list[str]]:
    status, rows = page.get_by_role("status"), []
    for number in range(1, most + 1):
        expect(status).to_have_text(re.compile(rf"\\d+ orders, page {number} of \\d+"))    # the state, and not a time
        rows += read_rows(page)
        if page.get_by_role("button", name="Next page").is_disabled():
            total = int(status.inner_text().split()[0])
            assert len(rows) == total, f"the portal says {total} orders, and we have read {len(rows)}"
            return rows
        page.get_by_role("button", name="Next page").click()
    raise RuntimeError(f"more than {most} pages")


if __name__ == "__main__":
    with portal(show="--show" in sys.argv) as page:
        orders = all_orders(page)
        print(len(orders), "orders, the first and the last:", orders[0], orders[-1])
        print("order 1005:", row_of(page, 1005).count(), "on this page, and order 1021:", row_of(page, 1021).count())`, { show: 1 })
  ],
  words: [
    W('browser context', 'سياق متصفح: نافذة معزولة لها ملفات ارتباط وحدها', 'a separate window of a browser, with its own cookies', 'Each account gets a browser context of its own.'),
    W('accessible name', 'الاسم الذي يقرؤه قارئ الشاشة للعنصر', 'the name that a screen reader reads for an element', 'The accessible name of the button is “Save order”.'),
    W('auto-waiting', 'انتظار تلقائي حتى يصير العنصر جاهزاً للفعل', 'waiting by itself until an element is ready for the action', 'Auto-waiting does not know when page 2 has arrived.'),
    W('test id', 'علامة في HTML وُضعت ليجدها البرنامج', 'a mark in the HTML that was put there for programs to find', 'Ask the developers for a test id on each row.'),
    W('overlay', 'نافذة أو طبقة تغطي ما تحتها', 'a window or layer that covers what is below it', 'An overlay caught the click.'),
    W('to resolve to', 'يطابق عدداً من العناصر', 'to fit a number of elements', 'The locator resolved to 10 elements.')
  ],
  read: [
    R('Playwright: Locators', 'https://playwright.dev/python/docs/locators', 'ابدأ بـ Quick Guide، ثم اقرأ Filtering Locators وStrictness.', 'Begin with the Quick Guide, and then read Filtering Locators and Strictness.'),
    R('Playwright: Auto-waiting', 'https://playwright.dev/python/docs/actionability', 'الجدول وحده: ما الذي ينتظره كل فعل قبل أن يحدث؟', 'Only the table: what does each action wait for before it happens?')
  ],
  challenge: B('افتح بيدك موقعاً تعمل عليه كل يوم (حسابك أنت)، ولا تكتب أي برنامج بعد. اختر عملاً واحداً تكرره، واكتب خطواته على ورقة هكذا: ماذا أضغط (الدور والاسم)، وكيف أعرف أنه تم. إن وجدت خطوة لا تعرف كيف تعرف أنها تمت، فتلك هي الخطوة التي ستنكسر. ثم ابحث: هل لهذا العمل زر «تصدير» أو API؟',
    'Open by hand a site that you work on each day (with your own account), and do not write any program yet. Choose one job that you do again and again, and write its steps on paper like this: what do I press (role and name), and how do I know that it is done? If there is a step where you cannot say how you know, that is the one that will break. Then look: is there an “Export” button or an API for this job?'),
  quiz: [
    Q(B('أي وصف يبقى صحيحاً بعد تصميم جديد للموقع؟', 'Which description is still right after a new design of the site?'), [B('`get_by_role("button", name="Save order")`', '`get_by_role("button", name="Save order")`'), B('`locator("#app > div:nth-child(3) > button")`', '`locator("#app > div:nth-child(3) > button")`'), B('`locator("button.btn-x7f")`', '`locator("button.btn-x7f")`'), B('`locator("button").nth(4)`', '`locator("button").nth(4)`')], B('التصميم يغيّر الأصناف والأماكن. أما الزر فيبقى زراً، ومكتوب عليه ما يفعله.', 'A design changes classes and places. A button is still a button, and still says what it does.')),
    Q(B('عشرة أزرار `Cancel`، وPlaywright يرفض الضغط. ما الصواب؟', 'There are ten `Cancel` buttons, and Playwright refuses to click. What is right?'), [B('أمسك بالصف أولاً ثم بزره', 'Take hold of the row, and then its button'), B('أضيف `.first` فيختفي الخطأ', 'Add a `.first`, and the error is gone'), B('أضيف `force=True` للضغطة', 'Add a `force=True` to the click'), B('ألتقط الخطأ وأكمل', 'Catch the error, and go on')], B('الرفض سؤال: أيها تقصد؟ والجواب هو الصف الذي رقمه كذا، لا أول ما وُجد.', 'The refusal is a question: which one do you mean? The answer is the row with that number, and not whatever comes first.')),
    Q(B('ضغطت «Next page» وقرأت الجدول فوراً. ماذا قرأت على الأغلب؟', 'You pressed “Next page”, and read the table at once. What have you probably read?'), [B('الصفحة القديمة، بلا خطأ', 'The old page, without an error'), B('جدولاً فارغاً', 'An empty table'), B('الصفحة الجديدة، فالضغط ينتظر', 'The new page, as the click waits'), B('خطأ يقول إن الصفحة لم تصل', 'An error that says that it has not come')], B('الضغطة انتظرت الزر، لا نتيجته. انتظر ما يقول إن الصفحة الثانية وصلت.', 'The click waited for the button, and not for its result. Wait for whatever says that page 2 is there.')),
    Q(B('أي هذه ينتظر حتى يصح الشيء؟', 'Which of these waits until something is true?'), [B('`expect(status).to_have_text("Saved")`', '`expect(status).to_have_text("Saved")`'), B('`status.is_visible()`', '`status.is_visible()`'), B('`rows.count()`', '`rows.count()`'), B('`rows.all_inner_texts()`', '`rows.all_inner_texts()`')], B('الثلاثة الأخرى صورة لهذه اللحظة. وexpect يسأل مرة بعد مرة حتى تنتهي المهلة.', 'The other three are a picture of this moment. The expect asks again and again until its time is up.')),
    Q(B('نص الخطأ فيه `intercepts pointer events`. ماذا حدث؟', 'The error says `intercepts pointer events`. What has happened?'), [B('شيء فوق الزر استقبل الضغطة', 'Something over the button caught the click'), B('الزر غير موجود في الصفحة', 'There is no such button on the page'), B('الماوس غير موصول بالجهاز', 'No mouse is connected to the computer'), B('الموقع كشف أنك برنامج', 'The site found out that you are a program')], B('نافذة أو شريط. والخطأ يذكر العنصر الذي في الطريق، فأضف له معالجاً يغلقه.', 'It is a window or a banner. The error names the element that is in the way, so add a handler that closes it.')),
    Q(B('حسابان لعميلين في برنامج واحد. كيف لا يختلطان؟', 'One program has two accounts of two customers. How do they not get mixed up?'), [B('سياق لكل حساب', 'A context for each account'), B('لسان لكل حساب', 'A tab for each account'), B('أسجّل الخروج بينهما دائماً', 'Always sign out between them'), B('متصفح جديد لكل صفحة تفتحها', 'A new browser for each page that you open')], B('الألسنة في سياق واحد تشترك في ملفات الارتباط. والسياق مثل نافذة خاصة، وفتحه سريع.', 'Tabs in one context share their cookies. A context is like a private window, and it is quick to open.')),
    T(B('أكمل، ليطابق الاسم كله لا جزءاً منه: ‏`get_by_role("cell", name="100", ____=True)`', 'Complete it, so that the whole name has to fit, and not a part of it: `get_by_role("cell", name="100", ____=True)`'), ['exact'], B('بدونها يطابق 100 الخلية 1001 أيضاً، لأنه جزء من نصها.', 'Without it, the 100 fits the cell 1001, too, as it is a part of its text.')),
    T(B('ماذا يطبع هذا؟\n\n```\nrows = ["1001 Sara", "1002 Omar", "100 Huda"]\nprint(sum("100" in row for row in rows), sum(row.split()[0] == "100" for row in rows))\n```', 'What does this print?\n\n```\nrows = ["1001 Sara", "1002 Omar", "100 Huda"]\nprint(sum("100" in row for row in rows), sum(row.split()[0] == "100" for row in rows))\n```'), ['3 1'], B('النص الجزئي يجد ثلاثة، والخلية الكاملة تجد واحداً. هذا هو الفرق بين has_text وexact.', 'The part of a text finds three, and the whole cell finds one. It is the difference between has_text and exact.'), null, 'rows = ["1001 Sara", "1002 Omar", "100 Huda"]\nprint(sum("100" in row for row in rows), sum(row.split()[0] == "100" for row in rows))'),
    O(B('رتّب إلغاء طلب واحد بأمان.', 'Put in order how to cancel a single order safely.'), [B('أجد الصف الذي خليته هي الرقم', 'Find the row whose cell is the number'), B('أتأكد أنه صف واحد بالضبط', 'Make sure that it is exactly one row'), B('أضغط الزر الذي داخل الصف', 'Press the button inside that row'), B('أنتظر أن ينقص العدد في الأعلى', 'Wait until the count at the top goes down')], B('السؤال الأخير هو ما ينساه الجميع: ضغطتُ لا تعني أنه تم.', 'The last one is what everybody forgets: “I pressed it” does not mean that it is done.'))
  ]
};
