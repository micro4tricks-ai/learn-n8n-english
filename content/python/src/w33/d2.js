// Python week 33, day 2 — signing in: a saved session, a refused password, a session that ends in the middle, a code on the phone, and the permission that comes before all of it.
// Checked 2026-12-31 with Playwright 1.63.0 and Microsoft Edge against portal.py; the drills with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تسجيل الدخول، والجلسة، والإذن', 'Signing in, the session, and the permission'),
  goal: B('تدخل مرة وتحفظ الجلسة، وتتصرف بهدوء حين تُرفض كلمة المرور أو تنتهي الجلسة في منتصف العمل، وتترك رمز الهاتف لصاحبه، وتعرف قبل كل ذلك هل يحق لك.',
    'You sign in once and save the session, stay calm when a password is refused or a session ends in the middle of the work, leave the code on the phone to its owner, and know before all of that whether you may.'),
  learn: [
    L(B('ادخل مرة، واحفظ الجلسة', 'Sign in once, and save the session'),
      B('برنامجك يعمل كل ساعة. لو سجّل الدخول في كل مرة لصار 24 دخولاً في اليوم، وكثير من البوابات تظن هذا هجوماً وتقفل الحساب.\n\nبعد الدخول يعطيك الموقع ملف ارتباط (cookie) فيه رقم سري طويل. من يحمله فهو «أنت»، بلا كلمة مرور. و`context.storage_state(path=...)` تحفظ كل ذلك في ملف JSON، و`new_context(storage_state=...)` تبدأ به.\n\n**وثلاث قواعد لهذا الملف:**\n\n- **احفظه بعد أن تتأكد أنك دخلت**، لا بعد الضغط مباشرة. وإلا حفظت جلسة شخص لم يدخل. انظر إلى `expect` قبل الحفظ.\n- **عامله ككلمة مرور.** المجلد `state/` في `.gitignore`، ولا يُرسل في بريد، ولا يُطبع في سجل.\n- **ملف لكل حساب**، واسم الحساب في اسم الملف.\n\nولا تحاول أن تعرف من الملف هل ما زال صالحاً: تاريخ الانتهاء عندك، والقرار عند الخادم. جرّبه، وانظر أين وصلت.',
        'Your program runs each hour. If it signed in each time, that would be 24 times a day, and many portals take that for an attack and lock the account.\n\nAfter signing in, the site gives you a cookie with a long secret number. Whoever carries it is “you”, without a password. A `context.storage_state(path=...)` saves all of that in a JSON file, and a `new_context(storage_state=...)` begins with it.\n\n**There are three rules for this file:**\n\n- **Save it after you know that you are in**, and not straight after the click. Otherwise you save the session of somebody who has not signed in. See the `expect` before the saving.\n- **Treat it like a password.** The folder `state/` is in `.gitignore`, it goes into no email, and is never printed into a log.\n- **One file for each account**, with the name of the account in its name.\n\nDo not try to find out from the file whether it is still good: you have the date, but the server decides. Try it, and see where you end up.'),
      `import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

STATE = Path("state/portal-demo.json")                             # a key to the account: state/ belongs in .gitignore

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")

    context = browser.new_context(base_url="http://127.0.0.1:8300")
    page = context.new_page()
    page.goto("/login")
    page.get_by_label("User name").fill("demo")
    page.get_by_label("Password").fill("practice")
    page.get_by_role("button", name="Sign in").click()
    expect(page.get_by_role("heading", name="Orders")).to_be_visible()     # only now are we really in
    STATE.parent.mkdir(exist_ok=True)
    context.storage_state(path=STATE)
    context.close()

    saved = json.loads(STATE.read_text(encoding="utf-8"))
    print("what is in the file:", list(saved), "| the cookie:", saved["cookies"][0]["name"], "| only for:", saved["cookies"][0]["domain"])

    again = browser.new_context(base_url="http://127.0.0.1:8300", storage_state=STATE)
    page = again.new_page()
    page.goto("/orders")
    expect(page.get_by_role("status")).to_contain_text("orders, page 1")
    print("no password this time:", page.url)
    print("signed in so often:", page.request.get("/_state").json()["counts"]["sign_in"])
    browser.close()

# prints
# what is in the file: ['cookies', 'origins'] | the cookie: session | only for: 127.0.0.1
# no password this time: http://127.0.0.1:8300/orders
# signed in so often: 1`,
      B('رُفع ملف الجلسة إلى git مع الكود. غُيّرت كلمة المرور في اليوم نفسه، وبقي الملف يعمل ثلاثة أسابيع، لأن الجلسة لا تنتهي حين تتغير كلمة المرور في كل المواقع. سجّل الخروج من كل الأجهزة أيضاً.', 'The file with the session went into git, together with the code. The password was changed on the same day, and the file went on working for three weeks, as not every site ends its sessions with a new password. Sign out of all devices, too.'), { show: 1 }),
    L(B('حين يقول الموقع لا', 'When the site says no'),
      B('بعد الضغط على Sign in قد يحدث أحد شيئين: صفحة الطلبات، أو سطر أحمر. من ينتظر الأول وحده ينتظر عشر ثوان ثم يقول «انتهت المهلة»، ولا أحد يعرف أن كلمة المرور خطأ.\n\nانتظر الاثنين معاً: `expect(inside.or_(refused)).to_be_visible()`، ثم اسأل أيهما جاء.\n\nوهنا أهم قاعدة في هذا اليوم: **كلمة مرور مرفوضة لا تُعاد أبداً.** الشبكة المقطوعة تستحق محاولة ثانية. أما «كلمة المرور خطأ» فستبقى خطأ بعد دقيقة، والمحاولة الخامسة تقفل حساب القسم كله. لذلك لها نوع خطأ وحدها (`SignInFailed`)، لا يلتقطه أي كود يعيد المحاولة، ويصل إلى إنسان.\n\nوكلمة المرور من البيئة أو من مخزن أسرار، كما في الأسابيع السابقة. وانتبه إلى مكانين تتسرب منهما: صورة الشاشة وأنت تكتب، وسجل التتبع (trace) الذي ستراه بعد ثلاثة أيام: فيه كل ما كُتب في الحقول. لذلك ابدأ التتبع بعد الدخول.',
        'After the click on Sign in, one of two things may happen: the page with the orders, or a red line. Whoever waits only for the first waits for ten seconds and then says “time is up”, and nobody learns that the password is wrong.\n\nWait for both at once: `expect(inside.or_(refused)).to_be_visible()`, and then ask which one it was.\n\nHere is the most important rule of the day: **a refused password is never tried again.** A broken network is worth a second try. But a wrong password is still wrong a minute later, and the fifth try locks the account of the whole department. That is why it has a kind of error of its own (`SignInFailed`), which no code for second tries ever catches, and which reaches a person.\n\nThe password comes from the environment or from a secret store, as in earlier weeks. Take care of two places where it leaks: a screenshot while you type, and the trace that you will see in three days: all that was typed into the fields is in it. So begin the trace after signing in.'),
      `import os
import re

from playwright.sync_api import Page, expect, sync_playwright


class SignInFailed(Exception):
    """The portal said no. Trying once more would only lock the account."""


def sign_in(page: Page) -> None:
    page.goto("/login")
    page.get_by_label("User name").fill(os.environ["PORTAL_USER"])
    page.get_by_label("Password").fill(os.environ["PORTAL_PASSWORD"])
    page.get_by_role("button", name="Sign in").click()
    inside, refused = page.get_by_role("heading", name="Orders"), page.get_by_role("alert").filter(has_text=re.compile(r"\\w"))
    expect(inside.or_(refused)).to_be_visible()                    # one of the two will come: which one?
    if refused.is_visible():
        raise SignInFailed(refused.inner_text())


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    for password in ("Practice", "practice"):                      # from .env or a secret store in real life, and never in the code
        os.environ |= {"PORTAL_USER": "demo", "PORTAL_PASSWORD": password}
        page = browser.new_context(base_url="http://127.0.0.1:8300").new_page()
        try:
            sign_in(page)
            print("in:", page.url)
        except SignInFailed as error:
            print("refused:", error)
    browser.close()

# prints
# refused: Wrong user name or password
# in: http://127.0.0.1:8300/orders`,
      B('تغيّرت كلمة المرور يوم الخميس. كان البرنامج «قوياً» ويعيد كل خطأ عشر مرات، كل ساعة. صباح الأحد كان حساب الشركة مقفلاً، ولم يستطع أحد أن يطلب بضاعة.', 'The password changed on a Thursday. The program was “robust”, and tried each error ten times, each hour. On Sunday morning the account of the company was locked, and nobody could order any goods.'), { show: 1 }),
    L(B('الجلسة انتهت في منتصف العمل', 'The session ends in the middle of the work'),
      B('الطلب 60 من 200، وفجأة يعيدك الموقع إلى صفحة الدخول. وهذا **لا يبدو خطأ**: الصفحة فُتحت، والحالة 200. وبرنامجك يبحث عن جدول غير موجود، أو أسوأ: يقرأ «لا طلبات» ويصدّقها.\n\nالعلاج دالة واحدة تفتح الصفحات في كل البرنامج، وتسأل بعد كل فتح: هل أنا في صفحة الدخول؟ إن كانت الإجابة نعم:\n\n1. سجّل الدخول **مرة واحدة**.\n2. افتح الصفحة نفسها ثانية.\n3. إن عدت إلى صفحة الدخول مرة أخرى فارفع خطأ. لا حلقة بلا نهاية.\n\nفي المثال بوابة تنتهي جلستها بعد ثلاث ثوان. البرنامج يلاحظ ويعود، ولا يعرف بقية الكود شيئاً.\n\n**والحالة الصعبة:** انتهت الجلسة وأنت تضغط «احفظ». هل حُفظ الطلب أم لا؟ لا تضغط ثانية. ابحث أولاً عن الطلب بمرجعه. ستفعل هذا غداً.',
        'It is order 60 of 200, and all at once the site sends you back to the page for signing in. This **does not look like an error**: a page has opened, with a status of 200. Your program looks for a table that is not there or, worse, reads “no orders” and believes it.\n\nThe remedy is a single function that opens the pages in the whole program, and asks each time: am I on the page for signing in? If so:\n\n1. Sign in, **once**.\n2. Open the same page again.\n3. If you are back at the page for signing in, raise an error. There is no endless loop.\n\nThe example has a portal whose session ends after three seconds. The program notices it and comes back, and the rest of the code knows nothing about it.\n\n**The hard case:** the session ended while you pressed “Save”. Was the order saved, or not? Do not press again. First look for the order by its reference. That is what you will do tomorrow.'),
      `# in another window:  python portal.py --port 8302 --session 3        (you are signed out after three seconds)
from time import sleep

from playwright.sync_api import Page, expect, sync_playwright


def sign_in(page: Page) -> None:
    page.goto("/login")
    page.get_by_label("User name").fill("demo")
    page.get_by_label("Password").fill("practice")
    page.get_by_role("button", name="Sign in").click()
    expect(page.get_by_role("heading", name="Orders")).to_be_visible()


def open_page(page: Page, path: str) -> None:
    """Opens a page of the portal, and signs in again if it has sent us away. Once, and not for ever."""
    page.goto(path)
    if page.get_by_role("heading", name="Sign in").is_visible():
        print(f"  {path}: the session is over, I sign in again")
        sign_in(page)
        page.goto(path)
        expect(page.get_by_role("heading", name="Sign in")).to_have_count(0)


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    page = browser.new_context(base_url="http://127.0.0.1:8302").new_page()
    for wait, path in ((0, "/orders"), (0.5, "/reports"), (4, "/upload"), (0, "/orders/new")):
        sleep(wait)                                                # only to let the time go by here
        open_page(page, path)
        print(path, "->", page.get_by_role("heading").first.inner_text())
    browser.close()

# prints
#   /orders: the session is over, I sign in again
# /orders -> Orders
# /reports -> Reports
#   /upload: the session is over, I sign in again
# /upload -> Upload
# /orders/new -> New order`,
      B('كان التقرير الليلي فارغاً: «لا طلبات اليوم». كانت الصفحة صفحة الدخول، والبرنامج يعدّ الصفوف فيها: صفر. مرّت أربعة أيام قبل أن يسأل أحد.', 'The report of the night was empty: “no orders today”. The page was the one for signing in, and the program counted the rows on it: zero. Four days went by before anybody asked.'), { show: 1 }),
    L(B('رمز على الهاتف: عمل إنسان', 'A code on the phone: the work of a person'),
      B('كثير من البوابات تطلب بعد كلمة المرور رمزاً يصل إلى الهاتف. هذا اسمه المصادقة الثنائية (two-factor)، ومعناه: **يجب أن يكون هنا إنسان**. ولا يحق لبرنامجك أن يلتف حوله.\n\nلكنك لا تحتاج إلى الرمز كل ساعة. تحتاج إليه مرة، ثم تعمل بالجلسة المحفوظة حتى تنتهي:\n\n- برنامج صغير `renew.py` يفتح متصفحاً **ظاهراً** ويقف. الإنسان يكتب كلمة المرور والرمز بيده.\n- البرنامج ينتظر شيئاً واحداً: أن يظهر رابط `Sign out`. ثم يحفظ الجلسة.\n- والبرنامج الليلي يعمل بها. وحين تنتهي لا يحاول، بل يرسل: «افتح renew.py، يحتاج إلى دقيقة».\n\nوأرسل هذا التنبيه **قبل** الانتهاء بيوم إن استطعت، ففي الملف تاريخ (`expires`).\n\n**ولا تفعل:** لا تضع سر الرمز بجانب كلمة المرور، فيصير العاملان عاملاً واحداً في ملف واحد. وإن كان التشغيل يجب أن يكون بلا إنسان، فاطلب من الموقع حساباً للبرامج أو مفتاح API. وإن ظهر اختبار «لست روبوتاً» فقد قال الموقع لا.',
        'Many portals ask for a code that comes to a phone, after the password. This is two-factor authentication, and it means: **there has to be a person here**. Your program has no right to find a way around it.\n\nBut you do not need the code each hour. You need it once, and then you work with the saved session until it ends:\n\n- A small program, `renew.py`, opens a browser that is **visible**, and stops. The person types the password and the code by hand.\n- The program waits for a single thing: that the link `Sign out` shows up. Then it saves the session.\n- The program of the night works with it. When it has ended, it does not try anything, but sends a message: “please run renew.py, it takes a minute”.\n\nSend that message a day **before** the end, if you can, as there is a date in the file (`expires`).\n\n**What you do not do:** do not put the secret of the codes next to the password, as that makes one factor out of two, in one file. If it has to run without a person, ask the site for an account for programs, or an API key. And if there is an “I am not a robot” test, the site has said no.'),
      `# renew.py: a person signs in, once, in a window that they can see. The program only waits, and saves the session.
import sys
from pathlib import Path

from playwright.sync_api import TimeoutError as TooSlow
from playwright.sync_api import sync_playwright

STATE = Path("state/portal-omar.json")

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge", headless="--hidden" in sys.argv)
    context = browser.new_context(base_url="http://127.0.0.1:8300")
    page = context.new_page()
    page.goto("/login")
    print("Please sign in as omar. The code is in the window of portal.py. I wait for three minutes.")
    try:
        page.get_by_role("link", name="Sign out").wait_for(timeout=180_000)
    except TooSlow:
        raise SystemExit("Nobody has signed in. Nothing was saved.")
    STATE.parent.mkdir(exist_ok=True)
    context.storage_state(path=STATE)
    print("Saved:", STATE.as_posix(), "- close to nobody, and not in git")
    browser.close()`,
      B('كان الرمز يصل إلى هاتف موظف واحد. سافر، وانتهت الجلسة، فوقف الاستيراد خمسة أيام. اكتب في التنبيه من يستطيع أن يجدد، واجعلهما اثنين.', 'The code came to the phone of one employee. They went on a trip, the session ended, and the import stood still for five days. Write into the message who is able to renew it, and let there be two of them.'), { show: 1 }),
    L(B('هل يحق لي؟', 'May I?'),
      B('كل ما سبق عن «كيف». وقبله سؤال واحد: هل يُسمح به؟ اسأله لكل موقع، **قبل أول سطر**، واكتب الجواب في ملف بجانب الكود:\n\n1. **هل لهم API؟** اسأل الدعم، لا الموقع فقط.\n2. **ماذا تقول الشروط** عن البرامج؟ اكتب رقم الفقرة.\n3. **حساب من هذا؟** حسابك، أو إذن مكتوب من صاحبه، باسم وتاريخ.\n4. **أي صفحات؟** الإذن بالطلبات ليس إذناً بالفواتير.\n5. **بأي سرعة، ومتى؟**\n6. **هل فيها بيانات أشخاص؟** ماذا تحفظ منها، وإلى متى؟\n\nثم اجعل البرنامج يقرأ الملف ويرفض ما ليس فيه. هذا ليس شكاً في نفسك: بعد سنة سيضيف زميل صفحة أخرى، ولن يعرف بماذا وُعد المورد.\n\nانظر إلى `/ordersarchive` في المثال: يبدأ بـ `/orders`، وليس منها. المقارنة بالمسار الكامل أو بما بعد `/`.\n\nوكلام الدرس ليس فتوى قانونية. إن كان العمل كبيراً أو فيه بيانات ناس كثيرين، فاسأل من يعرف نظام حماية البيانات الشخصية في بلدك.',
        'All of this was about “how”. Before it there is one question: is it allowed? Ask it for each site, **before the first line**, and write the answer into a file next to the code:\n\n1. **Do they have an API?** Ask their support, and do not only look at the site.\n2. **What do the terms say** about programs? Write down the number of the section.\n3. **Whose account is it?** Your own, or with a written permission of its owner, with a name and a date.\n4. **Which pages?** A yes for the orders is not a yes for the invoices.\n5. **How fast, and when?**\n6. **Is there data about people?** What do you keep of it, and for how long?\n\nThen let the program read the file, and refuse what is not in it. This is no doubt about yourself: a year from now a colleague will add another page, and will not know what the supplier was promised.\n\nSee the `/ordersarchive` in the example: it begins with `/orders`, and does not belong to it. Compare the whole path, or up to a `/`.\n\nThis lesson is not legal advice. If the work is large, or has data about many people in it, ask somebody who knows the data protection law of your country.'),
      `from datetime import date
from urllib.parse import urlsplit

# what we asked before the first line of code, with who said it, and when
PERMISSION = {
    "portal.gulf.example": {"api": "none, asked on 2026-05-03", "terms": "programs allowed for customers, section 7", "said_by": "Mr. Rashid, by email", "until": date(2027, 5, 3), "per_minute": 20, "only": ["/orders", "/reports"]},
    "bank.example": {"api": "yes", "terms": "no programs", "said_by": "", "until": None, "per_minute": 0, "only": []},
}


def may_i(url: str, today: date) -> tuple[bool, str]:
    address = urlsplit(url)
    entry = PERMISSION.get(address.hostname or "")
    if entry is None:
        return False, "nobody has asked them yet"
    if not entry["said_by"]:
        return False, f"no: {entry['terms']}, and there is an API: {entry['api']}"
    if today > entry["until"]:
        return False, f"the yes was good until {entry['until']}: ask again"
    if not any(address.path == path or address.path.startswith(path + "/") for path in entry["only"]):
        return False, f"they said yes to {', '.join(entry['only'])}, and not to {address.path}"
    return True, f"yes, by {entry['said_by']}, up to {entry['per_minute']} a minute"


for url, day in (("https://portal.gulf.example/orders/1005", date(2026, 6, 1)), ("https://portal.gulf.example/ordersarchive", date(2026, 6, 1)), ("https://portal.gulf.example/orders", date(2027, 6, 1)),
                 ("https://bank.example/accounts", date(2026, 6, 1)), ("https://portal.najd.example/orders", date(2026, 6, 1))):
    print(url.removeprefix("https://"), "|", *may_i(url, day))

# prints
# portal.gulf.example/orders/1005 | True yes, by Mr. Rashid, by email, up to 20 a minute
# portal.gulf.example/ordersarchive | False they said yes to /orders, /reports, and not to /ordersarchive
# portal.gulf.example/orders | False the yes was good until 2027-05-03: ask again
# bank.example/accounts | False no: no programs, and there is an API: yes
# portal.najd.example/orders | False nobody has asked them yet`,
      B('«هم زبائننا، لن يمانعوا». قرأ برنامج صفحات المورد كلها في ليلة واحدة، فتوقف موقعه. كان بريد من سطرين يكفي، وكانوا سيعرضون ملفاً كل صباح.', '“They are our partners, they will not mind.” A program read all pages of a supplier in one night, and their site went down. An email of two lines would have been enough, and they would have offered a file each morning.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول افتح `state/portal-demo.json` بمحرر النصوص.', 'In the first example, open `state/portal-demo.json` in your editor.', 'اسم الملف، والقيمة السرية، و`expires`. تخيّل أنك أرسلته بالبريد إلى زميل: صار هو أنت.', 'There is the name, the secret value, and an `expires`. Imagine that you had sent it to a colleague by email: now they are you.'),
    P('أعد تشغيل `portal.py` ثم افتح الجلسة المحفوظة من جديد.', 'Restart `portal.py`, and open the saved session again.', 'أنت في صفحة الدخول، مع أن `expires` لم يأت بعد. الخادم نسي الجلسات. لذلك: جرّب، ولا تحسب.', 'You are at the page for signing in, although the `expires` has not come yet. The server has forgotten its sessions. So try it, and do not work it out.'),
    P('في المثال الثاني انتظر `inside` وحده، وشغّله بكلمة المرور الخطأ.', 'In the second example, wait only for `inside`, and run it with the wrong password.', 'خمس ثوان، ثم رسالة عن عنوان لم يظهر. قارنها بـ `Wrong user name or password`.', 'Five seconds, and then a message about a heading that did not show up. Compare it with `Wrong user name or password`.'),
    P('في المثال الثالث احذف السطر الأخير من `open_page`، وشغّل البوابة بـ `--session 0`.', 'In the third example, delete the last line of `open_page`, and start the portal with a `--session 0`.', 'البرنامج يطبع أن الصفحة هي `Sign in` ويكمل كأن شيئاً لم يحدث. السطر الأخير هو من يقول الحقيقة.', 'The program prints that the page is `Sign in`, and goes on as if nothing had happened. It is the last line that tells the truth.'),
    P('شغّل المثال الرابع وادخل باسم `omar`. الرمز في نافذة `portal.py`.', 'Run the fourth example, and sign in as `omar`. The code is in the window of `portal.py`.', 'أنت من يكتب، والبرنامج ينتظر فقط. ثم استعمل `state/portal-omar.json` في المثال الأول.', 'You do the typing, and the program only waits. Then use `state/portal-omar.json` in the first example.'),
    P('في المثال الخامس أضف موقعاً تستعمله أنت، واملأ كل الحقول.', 'In the fifth example, add a site that you use yourself, and fill in all of the fields.', 'ستتوقف عند حقل لا تعرف جوابه. هذا هو البريد الذي عليك أن ترسله اليوم.', 'You will stop at one of the fields. That is the email that you have to send today.')
  ],
  drills: [
    D(B('اكتب `seconds_left(state, name, now)`: ‏`state` هو قاموس ملف الجلسة، و`cookies` قائمة فيها `name` و`expires`. أعد كم ثانية بقيت (عدداً صحيحاً، ولا أقل من 0). إن كان `expires` هو `-1` فأعد `None` (حتى يُغلق المتصفح). وإن لم يوجد ملف ارتباط بهذا الاسم فأعد `0`.', 'Write `seconds_left(state, name, now)`: `state` is the dictionary of the session file, and its `cookies` is a list with a `name` and an `expires`. Return how many seconds are left (a whole number, never below 0). If the `expires` is `-1`, return `None` (until the browser closes). If there is no cookie with this name, return `0`.'),
      `def seconds_left(state, name, now):
    return state["cookies"][0]["expires"] - now`,
      { test: `state = {"cookies": [{"name": "lang", "expires": -1}, {"name": "session", "expires": 1500.75}], "origins": []}
got = seconds_left(state, "session", 1000)
assert got == 500 and isinstance(got, int), got
assert seconds_left(state, "session", 2000) == 0, "it is over, and not -500"
assert seconds_left(state, "lang", 1000) is None
assert seconds_left(state, "other", 1000) == 0
assert seconds_left({"cookies": [], "origins": []}, "session", 0) == 0` },
      [B('`next((c for c in state["cookies"] if c["name"] == name), None)`', '`next((c for c in state["cookies"] if c["name"] == name), None)`'), B('`max(0, int(expires - now))`', '`max(0, int(expires - now))`')],
      `def seconds_left(state, name, now):
    cookie = next((c for c in state["cookies"] if c["name"] == name), None)
    if cookie is None:
        return 0
    if cookie["expires"] == -1:
        return None
    return max(0, int(cookie["expires"] - now))`),
    D(B('اكتب `for_the_log(state)`: نسخة من ملف الجلسة يمكن طباعتها. كل `value` في `cookies`، وفي `localStorage` داخل `origins`، تصير `"***"` وبعدها طولها: `"***32"`. الباقي كما هو، والأصل لا يتغير.', 'Write `for_the_log(state)`: a copy of the session file that may be printed. Each `value` in the `cookies`, and in the `localStorage` inside the `origins`, becomes `"***"` with its length after it: `"***32"`. The rest stays, and the original does not change.'),
      `def for_the_log(state):
    for cookie in state["cookies"]:
        cookie["value"] = "***"
    return state`,
      { test: `state = {"cookies": [{"name": "session", "value": "a" * 32, "domain": "127.0.0.1"}, {"name": "x", "value": ""}], "origins": [{"origin": "http://127.0.0.1", "localStorage": [{"name": "token", "value": "secret"}]}]}
before = repr(state)
got = for_the_log(state)
assert repr(state) == before, "you changed the real session"
assert got["cookies"][0] == {"name": "session", "value": "***32", "domain": "127.0.0.1"} and got["cookies"][1]["value"] == "***0"
assert got["origins"][0]["localStorage"] == [{"name": "token", "value": "***6"}] and "secret" not in repr(got)
assert for_the_log({"cookies": [], "origins": []}) == {"cookies": [], "origins": []}` },
      [B('ابدأ بـ `copy.deepcopy(state)`، ثم غيّر النسخة.', 'Begin with a `copy.deepcopy(state)`, and then change the copy.')],
      `from copy import deepcopy

def for_the_log(state):
    clean = deepcopy(state)
    values = clean["cookies"] + [item for origin in clean["origins"] for item in origin["localStorage"]]
    for item in values:
        item["value"] = f"***{len(item['value'])}"
    return clean`),
    D(B('اكتب `may_try(history, now)`: ‏`history` محاولات سابقة `(وقت، نتيجة)` بالترتيب، والنتيجة `"ok"` أو `"wrong"` أو `"down"`. لا تحاول إن كانت **آخر** نتيجة `"wrong"`، مهما مضى من الوقت. ولا تحاول إن كانت آخر ثلاث نتائج كلها `"down"` وأحدثها قبل أقل من 600 ثانية. وإلا فحاول. أعد `True` أو `False`.', 'Write `may_try(history, now)`: `history` holds earlier tries `(time, result)` in order, with a result of `"ok"`, `"wrong"` or `"down"`. Do not try if the **last** result is `"wrong"`, however long ago it was. Do not try if the last three results are all `"down"`, and the newest is less than 600 seconds old. Otherwise try. Return `True` or `False`.'),
      `def may_try(history, now):
    return len(history) < 5`,
      { test: `assert may_try([], 0) is True
assert may_try([(0, "ok"), (10, "wrong")], 10**9) is False, "a wrong password stays wrong"
assert may_try([(0, "wrong"), (50, "ok")], 60) is True, "somebody has put it right"
down = [(0, "ok"), (100, "down"), (200, "down"), (300, "down")]
assert may_try(down[:3], 201) is True and may_try(down, 301) is False
assert may_try(down, 899) is False and may_try(down, 900) is True
assert may_try([(100, "down"), (200, "ok"), (300, "down"), (301, "down")], 302) is True` },
      [B('`last = [result for _, result in history[-3:]]`', '`last = [result for _, result in history[-3:]]`'), B('السؤال عن `"wrong"` أولاً، ثم `last == ["down"] * 3`.', 'The question about `"wrong"` comes first, and then `last == ["down"] * 3`.')],
      `def may_try(history, now):
    if not history:
        return True
    last = [result for _, result in history[-3:]]
    if last[-1] == "wrong":
        return False
    return not (last == ["down"] * 3 and now - history[-1][0] < 600)`),
    D(B('اكتب `open_page(portal, path)`: ‏`portal.goto(path)` تعيد اسم الصفحة التي وصلت إليها. إن كان `"Sign in"` فنادِ `portal.sign_in()` مرة واحدة ثم افتح المسار نفسه ثانية. إن كان `"Sign in"` مرة أخرى: ‏`PermissionError`. وإلا أعد اسم الصفحة. لا تسجّل الدخول بلا حاجة، ولا تلتقط أخطاء `sign_in`.', 'Write `open_page(portal, path)`: `portal.goto(path)` returns the name of the page that you reached. If it is `"Sign in"`, call `portal.sign_in()` once, and open the same path again. If it is `"Sign in"` once more: a `PermissionError`. Otherwise return the name of the page. Do not sign in without a need, and do not catch the errors of `sign_in`.'),
      `def open_page(portal, path):
    portal.sign_in()
    return portal.goto(path)`,
      { test: `class Portal:
    def __init__(self, inside, keeps=True, password="right"):
        self.inside, self.keeps, self.password, self.log = inside, keeps, password, []
    def goto(self, path):
        self.log.append(path)
        return path.strip("/").title() if self.inside else "Sign in"
    def sign_in(self):
        self.log.append("sign in")
        if self.password != "right":
            raise ValueError("Wrong user name or password")
        self.inside = self.keeps
p = Portal(True)
assert open_page(p, "/orders") == "Orders" and p.log == ["/orders"]
p = Portal(False)
assert open_page(p, "/reports") == "Reports" and p.log == ["/reports", "sign in", "/reports"]
p = Portal(False, keeps=False)
try:
    open_page(p, "/orders")
except PermissionError:
    assert p.log.count("sign in") == 1, "once, and not for ever"
else:
    raise AssertionError("we are not signed in, and nobody was told")
try:
    open_page(Portal(False, password="old"), "/orders")
except ValueError:
    pass` },
      [B('احفظ جواب `goto` في متغير، ثم `if` واحدة، لا حلقة.', 'Keep the answer of `goto` in a variable, and then a single `if`, and no loop.')],
      `def open_page(portal, path):
    name = portal.goto(path)
    if name == "Sign in":
        portal.sign_in()
        name = portal.goto(path)
        if name == "Sign in":
            raise PermissionError(f"signed in, and still not let in to {path}")
    return name`),
    D(B('اكتب `leaks(files, ignore)`: أي أسرار ستدخل git؟ الملف سر إن كان اسمه `.env`، أو يبدأ بـ `.env.` (إلا `.env.example`)، أو ينتهي بـ `.pem`، أو كان داخل مجلد اسمه `state` في أي مستوى. والسر محمي إن طابق سطراً في `ignore`: سطر ينتهي بـ `/` هو مجلد بهذا الاسم في أي مستوى، وغيره يُقارن باسم الملف بـ `fnmatch`. الأسطر الفارغة والتي تبدأ بـ `#` لا تعني شيئاً. أعد المكشوف مرتباً.', 'Write `leaks(files, ignore)`: which secrets would go into git? A file is a secret if its name is `.env`, or begins with `.env.` (but not `.env.example`), or ends in `.pem`, or if it is inside a folder with the name `state`, on any level. A secret is safe if it fits a line of `ignore`: a line that ends in `/` is a folder of that name on any level, and any other is compared with the name of the file by `fnmatch`. Empty lines and those that begin with `#` mean nothing. Return what is not safe, sorted.'),
      `def leaks(files, ignore):
    return [f for f in files if f.endswith(".env") and ".env" not in ignore]`,
      { test: `files = ["src/night.py", ".env", ".env.example", ".env.production", "state/portal-demo.json", "tools/state/omar.json", "keys/site.pem", "docs/state.md", "README.md"]
assert leaks(files, []) == [".env", ".env.production", "keys/site.pem", "state/portal-demo.json", "tools/state/omar.json"]
assert leaks(files, ["# secrets", "", "state/", ".env"]) == [".env.production", "keys/site.pem"]
assert leaks(files, [".env*", "*.pem", "state/"]) == []
assert leaks(files, ["#.env", "keys/"]) == [".env", ".env.production", "state/portal-demo.json", "tools/state/omar.json"]
assert leaks(["docs/state.md", ".env.example"], []) == []` },
      [B('`*folders, name = path.split("/")` تفصل المجلدات عن الاسم.', 'A `*folders, name = path.split("/")` takes the folders apart from the name.'), B('للسطر: `line[:-1] in folders if line.endswith("/") else fnmatch(name, line)`', 'For a line: `line[:-1] in folders if line.endswith("/") else fnmatch(name, line)`')],
      `from fnmatch import fnmatchcase

def leaks(files, ignore):
    lines = [line for line in ignore if line.strip() and not line.startswith("#")]
    found = []
    for path in files:
        *folders, name = path.split("/")
        secret = name == ".env" or (name.startswith(".env.") and name != ".env.example") or name.endswith(".pem") or "state" in folders
        safe = any(line[:-1] in folders if line.endswith("/") else fnmatchcase(name, line) for line in lines)
        if secret and not safe:
            found.append(path)
    return sorted(found)`)
  ],
  code: [
    C(B('`session.py`: صفحة أنت داخل فيها، بالجلسة المحفوظة إن كانت صالحة', '`session.py`: a page on which you are signed in, with the saved session if it is still good'), `"""session.py: a page of the portal on which you are signed in, with the saved session if it is still good.
Needs PORTAL_USER and PORTAL_PASSWORD in the environment.     python session.py"""
import os
import re
from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path

from playwright.sync_api import Browser, Page, expect, sync_playwright

STATE = Path("state")                                              # in .gitignore: whoever has these files is signed in as you


class SignInFailed(Exception):
    """The portal said no. Do not try again: a person has to look."""


def is_in(page: Page) -> bool:
    """Waits until it is clear: the menu of somebody who is signed in, or the page for signing in."""
    inside, outside = page.get_by_role("link", name="Sign out"), page.get_by_role("heading", name="Sign in")
    expect(inside.or_(outside)).to_be_visible()
    return inside.is_visible()


def sign_in(page: Page) -> None:
    page.goto("/login")
    page.get_by_label("User name").fill(os.environ["PORTAL_USER"])
    page.get_by_label("Password").fill(os.environ["PORTAL_PASSWORD"])
    page.get_by_role("button", name="Sign in").click()
    code, refused, inside = page.get_by_label("Code from your phone"), page.get_by_role("alert").filter(has_text=re.compile(r"\\w")), page.get_by_role("link", name="Sign out")
    expect(code.or_(refused).or_(inside)).to_be_visible()
    if code.is_visible():
        raise SignInFailed("this account asks for a code: a person has to run renew.py")
    if refused.is_visible():
        raise SignInFailed(refused.inner_text())


@contextmanager
def signed_in(browser: Browser, base_url: str, name: str) -> Iterator[Page]:
    path = STATE / f"{name}.json"
    context = browser.new_context(base_url=base_url, storage_state=path if path.exists() else None)
    page = context.new_page()
    try:
        page.goto("/orders")
        if not is_in(page):
            sign_in(page)
            STATE.mkdir(exist_ok=True)
            context.storage_state(path=path)
            path.chmod(0o600)                                      # only you can read it (on Linux and a Mac)
        yield page
    finally:
        context.close()


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        for _ in range(3):
            with signed_in(browser, "http://127.0.0.1:8300", "demo") as page:
                print(page.get_by_role("heading").first.inner_text(), "| signed in with a password so far:", page.request.get("/_state").json()["counts"]["sign_in"])
        browser.close()`, { show: 1 }),
    C(B('`permission.toml`: ما تسأل عنه قبل أول سطر', '`permission.toml`: what to ask before the first line of code'), `# permission.toml: one block for each site, filled in by a person before the first line of code.
# If you cannot fill in a line, you have found the next thing to ask.

["portal.gulf.example"]
api = "none: asked their support on 2026-05-03"            # an API is always better than a browser
terms = "section 7: programs are allowed for customers"   # read it yourself, and write down the section
account = "ours: purchasing@shop.example"                 # never the account of somebody else
said_by = "Mr. Rashid, by email of 2026-05-04"            # in writing, with a name
until = 2027-05-04                                         # then ask again
only = ["/orders", "/reports"]                             # what they said yes to
per_minute = 20                                            # fewer than a person could click
hours = "22:00-05:00"                                      # when nobody else needs it
personal_data = "names of customers: kept for 90 days"    # what do you store, and for how long?
stop = "purchasing manager, +966 5x xxx xxxx"              # who can stop the program, and how?`, { show: 1 })
  ],
  words: [
    W('storage state', 'حالة التخزين: ملفات الارتباط وما حفظه الموقع في المتصفح', 'the cookies and what a site has saved in the browser', 'The storage state is as secret as a password.'),
    W('two-factor authentication', 'مصادقة ثنائية: كلمة مرور، ثم رمز على هاتفك', 'a password, and then a code on your phone', 'Two-factor authentication needs a person.'),
    W('session expiry', 'انتهاء صلاحية الجلسة', 'the moment when you are no longer signed in', 'Session expiry sent the program back to the sign-in page.'),
    W('to lock out', 'يقفل الحساب بعد محاولات خاطئة', 'to close an account after too many wrong tries', 'Five wrong passwords lock you out.'),
    W('headed mode', 'تشغيل المتصفح ظاهراً على الشاشة', 'running the browser so that you can see it', 'Use headed mode when a person has to sign in.'),
    W('written permission', 'إذن مكتوب باسم وتاريخ', 'a yes in writing, with a name and a date', 'We have written permission for the orders page.')
  ],
  read: [
    R('Playwright: Authentication', 'https://playwright.dev/python/docs/auth', 'اقرأ Reusing signed in state، وتحذيرها عن git.', 'Read “Reusing signed in state”, and its warning about git.'),
    R('Bureau of Experts: Personal Data Protection Law (Saudi Arabia)', 'https://laws.boe.gov.sa/BoeLaws/Laws/LawDetails/b7cfae89-828e-4994-b167-adaa00e37188/1', 'النص الرسمي لنظام حماية البيانات الشخصية. افتحه حين تكون في الصفحات أسماء ناس أو هواتفهم.', 'The official text of the law. The button EN at the top shows it in English. Open it when there are names or phones of people on the pages.')
  ],
  challenge: B('املأ `permission.toml` لموقع واحد تريد أن تؤتمته في عملك. اكتب بريداً من خمسة أسطر إلى صاحب الموقع: من أنت، وماذا تريد أن تقرأ، وكم مرة في اليوم، وهل عندهم ملف أو API بدلاً من ذلك. ولا تكتب كوداً حتى يأتي الجواب. كثيراً ما يكون الجواب: «عندنا ملف جاهز، سنرسله كل صباح»، فتوفر أسبوعاً.',
    'Fill in `permission.toml` for one site that you would like to automate at work. Write an email of five lines to the owner of the site: who you are, what you want to read, how many times a day, and whether they have a file or an API instead. Write no code until the answer comes. It is often: “we have a file for that, you will get it each morning”, and you have saved a week.'),
  quiz: [
    Q(B('متى تحفظ حالة الجلسة في ملف؟', 'When do you save the storage state in a file?'), [B('بعد ظهور شيء لا يراه إلا من دخل', 'After something shows up that only a signed-in person sees'), B('مباشرة بعد الضغط على Sign in', 'Straight after the click on Sign in'), B('قبل كتابة كلمة المرور', 'Before the password is typed'), B('عند إغلاق المتصفح في آخر البرنامج فقط', 'Only when the browser is closed, at the end of the program')], B('الضغطة ليست الدخول. لو حفظت مبكراً لحفظت جلسة زائر، وبدأ كل تشغيل بصفحة الدخول.', 'The click is not yet the signing in. If you save too early, it is the session of a guest, and each run begins at the sign-in page.')),
    Q(B('وصل ملف الجلسة إلى git بالخطأ. ماذا تفعل أولاً؟', 'The session file went into git by mistake. What do you do first?'), [B('أنهي كل الجلسات من الموقع', 'End all sessions on the site'), B('أحذف الملف في commit جديد', 'Delete the file in a new commit'), B('أجعل المستودع خاصاً', 'Make the repository private'), B('أضيف المجلد إلى `.gitignore`', 'Add the folder to `.gitignore`')], B('الملف مفتاح يعمل الآن في يد من رآه. أبطله أولاً، ثم نظّف git. وتغيير كلمة المرور وحده قد لا يكفي.', 'The file is a key that works right now for whoever has seen it. Make it useless first, and then clean up git. A new password alone may not be enough.')),
    Q(B('قال الموقع: `Wrong user name or password`. كم مرة تعيد؟', 'The site says `Wrong user name or password`. How many times do you try again?'), [B('ولا مرة، وأخبر إنساناً', 'Not once, and I tell a person'), B('ثلاث مرات، بانتظار يتضاعف', 'Three times, with longer and longer waits'), B('مرة واحدة بعد دقيقة', 'Once, after a minute'), B('حتى تنجح، فالشبكة ضعيفة', 'Until it works, as the network is weak')], B('هذا جواب، لا عطل. وكل محاولة تقرّب الحساب من القفل.', 'This is an answer, and not a failure. Each further try brings the account nearer to being locked.')),
    Q(B('الجدول فارغ، والتقرير يقول «لا طلبات». ما أول شيء تتأكد منه؟', 'The table is empty, and the report says “no orders”. What do you check first?'), [B('أنني لست في صفحة الدخول', 'That I am not on the sign-in page'), B('أن المورد في إجازة اليوم', 'That the supplier has a holiday today'), B('أن الجدول له حدود ظاهرة', 'That the table has visible borders'), B('أن نسخة المتصفح حديثة', 'That the browser is up to date')], B('جلسة انتهت تعطي صفحة سليمة بحالة 200، وليس فيها أي صف. الصفر يحتاج إلى دليل.', 'A session that has ended gives a fine page with a status of 200, and with no rows. A zero needs proof.')),
    Q(B('البوابة تطلب رمزاً من الهاتف، والبرنامج يعمل ليلاً. ما الصواب؟', 'The portal asks for a code from a phone, and the program works at night. What is right?'), [B('إنسان يدخل مرة، والبرنامج يستعمل الجلسة', 'A person signs in once, and the program uses the session'), B('البرنامج يقرأ الرسائل من هاتف الموظف', 'The program reads the messages on the phone of the employee'), B('نضع سر الرموز بجانب كلمة المرور في الملف نفسه', 'The secret of the codes goes next to the password, in the same file'), B('نجرّب الرموز حتى يصح أحدها', 'We try codes until one of them is right')], B('الرمز يعني أن إنساناً هنا. وحين تنتهي الجلسة يطلب البرنامج من الإنسان أن يجددها.', 'The code means that a person is here. When the session ends, the program asks that person to renew it.')),
    Q(B('الإذن يقول `/orders`. هل يدخل فيه `/ordersarchive`؟', 'The permission says `/orders`. Does it cover `/ordersarchive`?'), [B('لا، هذه صفحة أخرى', 'No, that is another page'), B('نعم، لأنه يبدأ بالكلمة نفسها', 'Yes, as it begins with the same word'), B('نعم، فالأرشيف طلبات قديمة', 'Yes, as an archive is old orders'), B('نعم، إن قرأته ليلاً', 'Yes, if it is read at night')], B('قارن بالمسار كله، أو بما بعده `/`. و`startswith` وحدها توسّع إذناً لم يعطه أحد.', 'Compare the whole path, or up to a `/`. A `startswith` alone widens a permission that nobody gave.'), 'print("No, that is another page" if not ("/ordersarchive" == "/orders" or "/ordersarchive".startswith("/orders" + "/")) else "Yes")'),
    T(B('أكمل، لينتظر أي الاثنين جاء أولاً: ‏`expect(inside.____(refused)).to_be_visible()`', 'Complete it, to wait for whichever of the two comes: `expect(inside.____(refused)).to_be_visible()`'), ['or_'], B('بشرطة سفلية في آخرها، لأن or كلمة محجوزة في Python.', 'It ends with an underscore, as or is a word of Python itself.')),
    T(B('أكمل اسم الإعداد الذي يبدأ السياق بجلسة محفوظة: ‏`browser.new_context(____="state/demo.json")`', 'Complete the setting that lets a context begin with a saved session: `browser.new_context(____="state/demo.json")`'), ['storage_state'], B('الاسم نفسه للحفظ والقراءة: context.storage_state(path=...) تكتبه.', 'The same name is used for both: a context.storage_state(path=...) writes the file.')),
    O(B('انتهت الجلسة وأنت تفتح صفحة التقارير. رتّب.', 'The session has ended while you open the page of reports. Put the steps in order.'), [B('ألاحظ أن الصفحة هي صفحة الدخول', 'Notice that this is the sign-in page'), B('أسجّل الدخول مرة واحدة', 'Sign in, once'), B('أفتح صفحة التقارير ثانية', 'Open the page of reports again'), B('أرفع خطأ إن عدت إلى الدخول', 'Raise an error if I am back at the sign-in page')], B('مرة واحدة فقط. فإن لم ينفع الدخول الأول فلن ينفع العاشر.', 'Once, and no more. If the first signing in did not help, the tenth will not either.'))
  ]
};
